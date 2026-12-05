import * as THREE from 'three';
import type {
  ArtistMode,
  PaintingStage,
  PlannedStroke,
  ToolKind,
} from '../types';
import { PACE_MULTIPLIERS } from '../types';
import type { PaceMode } from '../types';
import type { PaintEngine } from '../paint/PaintEngine';
import type { StudioScene } from '../engine/StudioScene';
import type { ArtistRig } from './ArtistRig';
import type { StudioAudio } from '../audio/StudioAudio';
import { evalHermite, minimumJerk } from './ikSolver';

export type ArtistBehaviorState =
  | 'idle'
  | 'observing'
  | 'rinsing'
  | 'dipping'
  | 'mixing'
  | 'approaching'
  | 'hesitating'
  | 'painting'
  | 'steppingBack'
  | 'responding'
  | 'complete';

export interface ArtistStatusSnapshot {
  behavior: ArtistBehaviorState;
  stage: PaintingStage;
  completedStrokes: number;
  totalStrokes: number;
  progress: number;
  elapsedSeconds: number;
  activeTool: ToolKind;
  paused: boolean;
  brushInContact: boolean;
}

export class ArtistController {
  private rig: ArtistRig;
  private studio: StudioScene;
  private paintEngine: PaintEngine;
  private audio: StudioAudio;

  private mode: ArtistMode = 'painter';
  private pace: PaceMode = 'studio';
  private paused = false;

  private behavior: ArtistBehaviorState = 'idle';
  private stage: PaintingStage = 'idle';
  private queue: PlannedStroke[] = [];
  private cursor = 0;
  private activeStroke: PlannedStroke | null = null;
  private pendingInterventionStrokes: PlannedStroke[] = [];

  private stateTimer = 0;
  private stateDuration = 1.0;
  private elapsedSeconds = 0;
  private lastStageNum = 0;

  // Live physical brush trajectory & contact state
  private currentTip = new THREE.Vector3(0.32, 1.15, 0.16);
  private trajStart = new THREE.Vector3(0.32, 1.15, 0.16);
  private trajEnd = new THREE.Vector3(0.32, 1.15, 0.16);
  private trajTan0 = new THREE.Vector3();
  private trajTan1 = new THREE.Vector3();

  private currentShaftDir = new THREE.Vector3(0.28, 0.18, 0.94).normalize();
  private targetShaftDir = new THREE.Vector3(0.28, 0.18, 0.94).normalize();
  private currentGaze = new THREE.Vector3(-0.18, 1.38, -0.22);
  private targetGaze = new THREE.Vector3(-0.18, 1.38, -0.22);

  // Active stroke spline progress
  private strokeLengths: number[] = [];
  private strokeTotalLen = 0.1;
  private strokeDist = 0;
  private lastStampDist = -1;
  private lastStampU = 0.5;
  private lastStampV = 0.5;
  private currentPaintLoad = 1.0;
  private currentPressure = 0.0;
  private strokeSeed = 0.1;
  private activeTool: ToolKind = 'filbert';

  // Capillary diffusion tick accumulator for Calligrapher mode
  private capillaryTimer = 0;

  // Callbacks
  public onStageChange?: (stage: PaintingStage) => void;
  public onComplete?: () => void;
  public onInterventionAcknowledged?: () => void;

  private _canvasNormal = new THREE.Vector3();
  private _canvasRight = new THREE.Vector3();
  private _tmpTip = new THREE.Vector3();
  private _prevTip = new THREE.Vector3();

  constructor(
    rig: ArtistRig,
    studio: StudioScene,
    paintEngine: PaintEngine,
    audio: StudioAudio
  ) {
    this.rig = rig;
    this.studio = studio;
    this.paintEngine = paintEngine;
    this.audio = audio;
    this.setIdlePose();
  }

  public setMode(mode: ArtistMode): void {
    this.mode = mode;
    const defaultTool: ToolKind =
      mode === 'calligrapher' ? 'bamboo' : mode === 'machine' ? 'silverpoint' : 'filbert';
    this.activeTool = defaultTool;
    this.rig.setTool(defaultTool);
  }

  public setPace(pace: PaceMode): void {
    this.pace = pace;
  }

  public setPaused(paused: boolean): void {
    this.paused = paused;
    if (paused) {
      this.audio.updateBrushContact(false, 0, 0, 0, 0, this.activeTool);
    }
  }

  public isPaused(): boolean {
    return this.paused;
  }

  public getBehavior(): ArtistBehaviorState {
    return this.behavior;
  }

  public getStage(): PaintingStage {
    return this.stage;
  }

  public getStatus(): ArtistStatusSnapshot {
    const total = this.queue.length;
    const completed = Math.min(this.cursor, total);
    return {
      behavior: this.behavior,
      stage: this.stage,
      completedStrokes: completed,
      totalStrokes: total,
      progress: total > 0 ? completed / total : 0,
      elapsedSeconds: this.elapsedSeconds,
      activeTool: this.activeTool,
      paused: this.paused,
      brushInContact: this.behavior === 'painting',
    };
  }

  public setIdlePose(): void {
    this.behavior = 'idle';
    this.setStage('idle');
    this.queue = [];
    this.cursor = 0;
    this.activeStroke = null;
    this.pendingInterventionStrokes = [];
    this.elapsedSeconds = 0;
    this.studio.setRevealFraming(false);
    this.currentTip.set(0.32, 1.12, 0.16);
    this.targetGaze.set(-0.18, 1.38, -0.22);
  }

  /**
   * Immediately kicks off authentic Observation & Preparation studio choreography
   * while local or cloud interpretation runs asynchronously (zero loading spinners!).
   */
  public beginObservationBeat(mode: ArtistMode): void {
    this.mode = mode;
    this.paused = false;
    this.queue = [];
    this.cursor = 0;
    this.activeStroke = null;
    this.pendingInterventionStrokes = [];
    this.elapsedSeconds = 0;
    this.lastStageNum = 0;
    this.studio.setRevealFraming(false);

    const startTool: ToolKind =
      mode === 'calligrapher' ? 'bamboo' : mode === 'machine' ? 'silverpoint' : 'charcoal';
    this.activeTool = startTool;
    this.rig.setTool(startTool);

    this.behavior = 'observing';
    this.stateTimer = 0;
    this.stateDuration = 2.1;
    this.setStage('observing');
    this.targetGaze.copy(this.studio.sketchWorldCenter);
    this.beginTrajectoryTo(this.studio.getMixWellWorldPos().add(new THREE.Vector3(-0.08, 0.16, 0.04)), 1.1);
  }

  /**
   * Loads the planned 5-stage brushstroke sequence once ready.
   */
  public startCommissionPlan(strokes: PlannedStroke[]): void {
    this.queue = strokes.slice();
    this.cursor = 0;
    this.activeStroke = null;
    this.lastStageNum = 0;
    if (this.behavior !== 'observing') {
      this.beginObservationBeat(this.mode);
      this.stateDuration = 1.4;
    }
  }

  /**
   * Mid-Creation Dialogue ("Two Minds, One Canvas"):
   * Enqueues responsive strokes that the artist pauses to study and weave into the wet canvas
   * right after finishing its active stroke.
   */
  public queueIntervention(newStrokes: PlannedStroke[]): void {
    if (newStrokes.length === 0) return;
    this.pendingInterventionStrokes.push(...newStrokes);
    // If already complete or idle, immediately wake the artist to respond
    if (this.behavior === 'complete' || this.behavior === 'idle') {
      this.studio.setRevealFraming(false);
      this.flushInterventionIntoQueue();
    }
  }

  /**
   * Queues artist corner monogram strokes during the Co-Signature ritual.
   */
  public runSignatureStrokes(sigStrokes: PlannedStroke[]): void {
    if (sigStrokes.length === 0) return;
    this.studio.setRevealFraming(false);
    this.queue.push(...sigStrokes);
    this.paused = false;
    this.advanceToNextStroke();
  }

  /**
   * Verification / testing helper: cleanly advances simulation deterministically to a target stage or completion
   * by depositing strokes through the EXACT same PaintEngine physical path (never skipping/fading!).
   */
  public fastForwardTo(target: 'palette' | 'stage1' | 'mid' | 'complete'): void {
    const dtStep = 0.055;
    let guard = 0;
    const maxSteps = 9000;
    while (guard++ < maxSteps) {
      this.update(dtStep, guard * dtStep, false);
      if (target === 'palette' && (this.behavior === 'dipping' || this.behavior === 'mixing')) {
        break;
      }
      if (target === 'stage1' && this.stage === 'charcoal' && this.cursor >= Math.min(4, Math.max(2, this.queue.length))) {
        break;
      }
      if (target === 'mid' && (this.stage === 'modeling' || this.stage === 'impasto') && this.behavior === 'painting') {
        break;
      }
      if (target === 'complete' && this.behavior === 'complete') {
        break;
      }
    }
  }

  public update(rawDt: number, time: number, calm: boolean): void {
    const clampedDt = Math.min(rawDt, 0.06);
    const paceMult = PACE_MULTIPLIERS[this.pace];
    const dt = this.paused ? 0 : clampedDt * paceMult;

    if (this.behavior !== 'idle' && this.behavior !== 'complete' && !this.paused) {
      this.elapsedSeconds += clampedDt;
    }

    this._prevTip.copy(this.currentTip);
    this.studio.getCanvasNormalWorld(this._canvasNormal);
    this.studio.getCanvasRightWorld(this._canvasRight);

    // Step back posture target
    const desiredStepBack =
      this.behavior === 'complete'
        ? 1.0
        : this.behavior === 'steppingBack'
        ? 0.58
        : this.behavior === 'observing' || this.behavior === 'responding'
        ? 0.25
        : 0.0;
    this.rig.setStepBackOffset(desiredStepBack, clampedDt);

    // Calligrapher capillary ink bloom on Xuan rice paper while active
    if (this.mode === 'calligrapher' && !this.paused && this.behavior !== 'idle' && this.behavior !== 'complete') {
      this.capillaryTimer += dt;
      if (this.capillaryTimer > 0.14) {
        this.capillaryTimer = 0;
        this.paintEngine.stepDryingAndCapillary(0.985, 0.24);
      }
    }

    if (!this.paused) {
      this.stepBehavior(dt, time);
    }

    // Smoothly blend shaft direction and head gaze
    const k = Math.min(1, clampedDt * (calm ? 4.5 : 8.5));
    this.currentShaftDir.lerp(this.targetShaftDir, k).normalize();
    this.currentGaze.lerp(this.targetGaze, Math.min(1, clampedDt * (calm ? 3.0 : 5.5)));

    // Solve analytical 2-bone IK + hard contact constraint on ArtistRig
    this.rig.updatePose(
      time,
      clampedDt,
      calm,
      this.currentTip,
      this.currentShaftDir,
      this.currentGaze,
      this.currentPressure
    );

    // Live audio friction telemetry
    const speed = clampedDt > 1e-4 ? this.currentTip.distanceTo(this._prevTip) / clampedDt : 0;
    const wetness = this.activeStroke?.wetness ?? 0.5;
    this.audio.updateBrushContact(
      this.behavior === 'painting' && !this.paused,
      speed,
      this.currentPressure,
      wetness,
      this.currentPaintLoad,
      this.activeTool
    );
  }

  private stepBehavior(dt: number, time: number): void {
    this.stateTimer += dt;

    switch (this.behavior) {
      case 'idle': {
        this.currentPressure = 0;
        this.currentTip.set(
          0.32 + Math.sin(time * 0.7) * 0.015,
          1.12 + Math.cos(time * 0.9) * 0.012,
          0.16
        );
        this.targetShaftDir.set(0.25, 0.52, 0.80).normalize();
        const lookAtSketch = Math.sin(time * 0.35) > 0.45;
        if (lookAtSketch) {
          this.targetGaze.copy(this.studio.sketchWorldCenter);
        } else {
          this.studio.canvasUvToWorld(0.5, 0.52, 0, this.targetGaze);
        }
        break;
      }

      case 'observing': {
        this.currentPressure = 0;
        const t = minimumJerk(Math.min(1, this.stateTimer / Math.max(0.2, this.stateDuration)));
        evalHermite(this.trajStart, this.trajTan0, this.trajEnd, this.trajTan1, t, this.currentTip);
        this.targetShaftDir.set(0.22, 0.65, 0.72).normalize();
        // Glance clearly at visitor's pinned sketch, then back to blank canvas
        if (this.stateTimer < this.stateDuration * 0.65) {
          this.targetGaze.copy(this.studio.sketchWorldCenter);
        } else {
          this.studio.canvasUvToWorld(0.5, 0.55, 0, this.targetGaze);
        }

        if (this.stateTimer >= this.stateDuration && this.queue.length > 0) {
          this.advanceToNextStroke();
        }
        break;
      }

      case 'responding': {
        // Mid-painting dialogue: artist turns head to study visitor's new sketch mark!
        this.currentPressure = 0;
        const t = minimumJerk(Math.min(1, this.stateTimer / Math.max(0.2, this.stateDuration)));
        evalHermite(this.trajStart, this.trajTan0, this.trajEnd, this.trajTan1, t, this.currentTip);
        this.targetShaftDir.set(0.18, 0.72, 0.66).normalize();
        this.targetGaze.copy(this.studio.sketchWorldCenter);

        if (this.stateTimer >= this.stateDuration) {
          this.onInterventionAcknowledged?.();
          this.advanceToNextStroke();
        }
        break;
      }

      case 'rinsing': {
        this.currentPressure = 0;
        const t = minimumJerk(Math.min(1, this.stateTimer / Math.max(0.15, this.stateDuration)));
        evalHermite(this.trajStart, this.trajTan0, this.trajEnd, this.trajTan1, t, this.currentTip);
        // Gentle swirl inside turpentine glass jar
        if (t > 0.65) {
          this.currentTip.x += Math.cos(this.stateTimer * 18) * 0.012;
          this.currentTip.z += Math.sin(this.stateTimer * 18) * 0.012;
        }
        this.targetShaftDir.set(0.12, 0.96, 0.24).normalize();
        this.targetGaze.copy(this.studio.getRinseWorldPos());

        if (this.stateTimer >= this.stateDuration) {
          this.enterDipping();
        }
        break;
      }

      case 'dipping': {
        this.currentPressure = 0;
        const t = minimumJerk(Math.min(1, this.stateTimer / Math.max(0.15, this.stateDuration)));
        evalHermite(this.trajStart, this.trajTan0, this.trajEnd, this.trajTan1, t, this.currentTip);
        this.targetShaftDir.set(0.18, 0.92, 0.34).normalize();
        this.targetGaze.copy(this.trajEnd);

        if (this.stateTimer >= this.stateDuration) {
          this.enterMixing();
        }
        break;
      }

      case 'mixing': {
        this.currentPressure = 0.35;
        const well = this.studio.getMixWellWorldPos();
        const swirlA = this.stateTimer * 11.5;
        const rad = 0.022 + 0.012 * Math.sin(this.stateTimer * 5.0);
        this.currentTip.set(
          well.x + Math.cos(swirlA) * rad,
          well.y + 0.004,
          well.z + Math.sin(swirlA) * rad
        );
        this.targetShaftDir.set(0.22, 0.88, 0.42).normalize();
        this.targetGaze.copy(well);

        if (this.stateTimer >= this.stateDuration) {
          if (this.activeStroke) {
            this.currentPaintLoad = 1.0;
            this.rig.setLoadedPigment(this.activeStroke.color, 1.0);
            this.studio.addPaletteSwirl(this.activeStroke.color);
          }
          this.enterApproaching();
        }
        break;
      }

      case 'approaching': {
        this.currentPressure = 0;
        const t = minimumJerk(Math.min(1, this.stateTimer / Math.max(0.1, this.stateDuration)));
        evalHermite(this.trajStart, this.trajTan0, this.trajEnd, this.trajTan1, t, this.currentTip);
        this.computePaintingShaftDirection(this.targetShaftDir);
        if (this.activeStroke) {
          const p0 = this.activeStroke.points[0];
          this.studio.canvasUvToWorld(p0.u, p0.v, 0, this.targetGaze);
        }

        if (this.stateTimer >= this.stateDuration) {
          const pauseBefore = this.activeStroke?.pauseBefore ?? 0;
          // Occasional organic mid-air hesitation beat (authentic artist contemplation)
          if (pauseBefore > 0.08 || (this.activeStroke && this.activeStroke.id % 31 === 0)) {
            this.behavior = 'hesitating';
            this.stateTimer = 0;
            this.stateDuration = Math.max(0.18, pauseBefore);
          } else {
            this.enterPaintingStroke();
          }
        }
        break;
      }

      case 'hesitating': {
        this.currentPressure = 0;
        // Subtle poised hover 3.5cm off the linen before committing the stroke
        this.currentTip.y += Math.sin(time * 4.2) * 0.00025;
        this.computePaintingShaftDirection(this.targetShaftDir);
        if (this.stateTimer >= this.stateDuration) {
          this.enterPaintingStroke();
        }
        break;
      }

      case 'painting': {
        if (!this.activeStroke) {
          this.advanceToNextStroke();
          break;
        }
        const st = this.activeStroke;
        // Traverse stroke at agile human brushwork speed (UV units / sec)
        const baseUvSpeed = this.mode === 'calligrapher' ? 0.82 : 1.38;
        const uvSpeed = baseUvSpeed * st.speed;
        const stepDist = uvSpeed * dt;
        const prevDist = this.strokeDist;
        this.strokeDist = Math.min(this.strokeTotalLen, this.strokeDist + stepDist);

        // Emit physical contact stamps evenly spaced along the traversed arc!
        const stampSpacing = Math.max(0.0038, st.width * 0.38);
        if (this.lastStampDist < 0) {
          this.emitContactStampAtDist(st, 0);
          this.lastStampDist = 0;
        }
        while (this.lastStampDist + stampSpacing <= this.strokeDist) {
          this.lastStampDist += stampSpacing;
          this.emitContactStampAtDist(st, this.lastStampDist);
        }
        if (this.strokeDist >= this.strokeTotalLen && prevDist < this.strokeTotalLen) {
          this.emitContactStampAtDist(st, this.strokeTotalLen);
        }

        // Update physical brush tip world position to exact live contact point!
        const sample = this.sampleStrokeAtDist(st, this.strokeDist);
        this.currentPressure = sample.pressure;
        const bristleFlexOffset = 0.002 - sample.pressure * 0.004;
        this.studio.canvasUvToWorld(sample.u, sample.v, bristleFlexOffset, this.currentTip);
        this.studio.canvasUvToWorld(sample.u, sample.v, 0, this.targetGaze);
        this.computePaintingShaftDirection(this.targetShaftDir);

        // Update bristle color fade as paint depletes
        this.rig.setLoadedPigment(sample.color, this.currentPaintLoad);

        if (this.strokeDist >= this.strokeTotalLen) {
          this.cursor++;
          this.activeStroke = null;
          this.currentPressure = 0;
          // Lift cleanly 3.5cm off canvas
          this.currentTip.addScaledVector(this._canvasNormal, 0.035);

          // Check if the visitor submitted a mid-painting intervention mark!
          if (this.pendingInterventionStrokes.length > 0) {
            this.flushInterventionIntoQueue();
          } else {
            this.advanceToNextStroke();
          }
        }
        break;
      }

      case 'steppingBack': {
        this.currentPressure = 0;
        const t = minimumJerk(Math.min(1, this.stateTimer / Math.max(0.2, this.stateDuration)));
        evalHermite(this.trajStart, this.trajTan0, this.trajEnd, this.trajTan1, t, this.currentTip);
        this.targetShaftDir.set(0.24, 0.56, 0.78).normalize();
        // Gaze sweeps gently across canvas during appraisal
        this.studio.canvasUvToWorld(
          0.5 + Math.sin(this.stateTimer * 2.2) * 0.16,
          0.52 + Math.cos(this.stateTimer * 1.7) * 0.10,
          0,
          this.targetGaze
        );

        if (this.stateTimer >= this.stateDuration) {
          if (this.cursor >= this.queue.length) {
            this.enterComplete();
          } else {
            this.startActiveStrokeSequence();
          }
        }
        break;
      }

      case 'complete': {
        this.currentPressure = 0;
        this.currentTip.set(
          0.58 + Math.sin(time * 0.65) * 0.012,
          1.06 + Math.cos(time * 0.85) * 0.01,
          0.38
        );
        this.targetShaftDir.set(0.26, 0.62, 0.74).normalize();
        this.studio.canvasUvToWorld(0.5, 0.52, 0, this.targetGaze);
        break;
      }
    }
  }

  private flushInterventionIntoQueue(): void {
    const incoming = this.pendingInterventionStrokes.splice(0);
    // Splice responsive strokes directly ahead of the current cursor!
    this.queue.splice(this.cursor, 0, ...incoming);
    this.behavior = 'responding';
    this.stateTimer = 0;
    this.stateDuration = 1.15;
    this.audio.playFloorboardCreak();
    this.beginTrajectoryTo(new THREE.Vector3(0.24, 1.24, 0.14), 0.75);
  }

  private advanceToNextStroke(): void {
    if (this.cursor >= this.queue.length) {
      // Final deliberate appraisal step-back before reveal!
      if (this.stage !== 'complete' && this.behavior !== 'steppingBack') {
        this.enterStepBack(1.1);
      } else {
        this.enterComplete();
      }
      return;
    }

    const next = this.queue[this.cursor];
    const stageChanged = next.stage !== this.lastStageNum && this.lastStageNum !== 0;

    if (stageChanged) {
      // Stage transition: allow underpainting to set slightly (wetness decay) & artist steps back to appraise!
      this.paintEngine.stepDryingAndCapillary(
        this.mode === 'calligrapher' ? 0.78 : 0.68,
        this.mode === 'calligrapher' ? 0.35 : 0.0
      );
      this.lastStageNum = next.stage;
      this.updateStageLabel(next.stage);
      this.enterStepBack(0.95);
      return;
    }

    this.lastStageNum = next.stage;
    this.updateStageLabel(next.stage);
    this.startActiveStrokeSequence();
  }

  private startActiveStrokeSequence(): void {
    if (this.cursor >= this.queue.length) {
      this.enterComplete();
      return;
    }
    const next = this.queue[this.cursor];
    this.activeStroke = next;
    this.activeTool = next.tool;
    this.rig.setTool(next.tool);
    this.strokeSeed = (next.id * 0.6180339887) % 1.0;

    if (next.rinseBefore) {
      this.behavior = 'rinsing';
      this.stateTimer = 0;
      this.stateDuration = 0.36;
      this.audio.playTurpentineClink();
      this.beginTrajectoryTo(this.studio.getRinseWorldPos(), 0.32);
    } else if (next.dipBefore || this.currentPaintLoad < 0.25) {
      this.enterDipping();
    } else {
      this.enterApproaching();
    }
  }

  private enterDipping(): void {
    if (!this.activeStroke) {
      this.advanceToNextStroke();
      return;
    }
    this.behavior = 'dipping';
    this.stateTimer = 0;
    this.stateDuration = 0.28;
    const pigmentPos =
      this.mode === 'calligrapher'
        ? this.studio.getMixWellWorldPos()
        : this.studio.getPigmentWorldPos(this.activeStroke.pigmentId);
    this.beginTrajectoryTo(pigmentPos, 0.25);
  }

  private enterMixing(): void {
    this.behavior = 'mixing';
    this.stateTimer = 0;
    this.stateDuration = this.mode === 'calligrapher' ? 0.30 : 0.34;
    this.audio.playPaletteMix();
  }

  private enterApproaching(): void {
    if (!this.activeStroke) {
      this.advanceToNextStroke();
      return;
    }
    const p0 = this.activeStroke.points[0];
    this.studio.canvasUvToWorld(p0.u, p0.v, 0.048, this._tmpTip);
    const travelDist = this.currentTip.distanceTo(this._tmpTip);
    this.behavior = 'approaching';
    this.stateTimer = 0;
    const baseHop = this.activeStroke.stage >= 4 ? 0.042 : 0.068;
    this.stateDuration = Math.max(0.038, Math.min(0.28, baseHop + travelDist * 0.24));
    this.beginTrajectoryTo(this._tmpTip, this.stateDuration);
  }

  private enterPaintingStroke(): void {
    if (!this.activeStroke) return;
    const pts = this.activeStroke.points;
    this.strokeLengths = [0];
    let total = 0;
    for (let i = 1; i < pts.length; i++) {
      total += Math.hypot(pts[i].u - pts[i - 1].u, pts[i].v - pts[i - 1].v);
      this.strokeLengths.push(total);
    }
    this.strokeTotalLen = Math.max(0.005, total);
    this.strokeDist = 0;
    this.lastStampDist = -1;
    this.lastStampU = pts[0].u;
    this.lastStampV = pts[0].v;
    this.behavior = 'painting';
    this.stateTimer = 0;
  }

  private enterStepBack(duration: number): void {
    this.behavior = 'steppingBack';
    this.stateTimer = 0;
    this.stateDuration = duration;
    this.audio.playFloorboardCreak();
    this.beginTrajectoryTo(new THREE.Vector3(0.46, 1.10, 0.32), duration * 0.8);
  }

  private enterComplete(): void {
    this.behavior = 'complete';
    this.setStage('complete');
    this.studio.setRevealFraming(true);
    this.audio.updateBrushContact(false, 0, 0, 0, 0, this.activeTool);
    this.onComplete?.();
  }

  private emitContactStampAtDist(st: PlannedStroke, dist: number): void {
    const sample = this.sampleStrokeAtDist(st, dist);
    const dirU = sample.dirU;
    const dirV = sample.dirV;

    // Organic paint depletion along long strokes -> produces authentic dry-brush linen tooth!
    const depletionRate =
      st.tool === 'charcoal' || st.tool === 'silverpoint'
        ? 0.08
        : st.tool === 'bamboo'
        ? 0.65
        : st.stage >= 4
        ? 0.22
        : 0.35;
    const frac = Math.min(1, dist / Math.max(0.01, this.strokeTotalLen));
    const localLoad = Math.max(0.32, this.currentPaintLoad - frac * depletionRate * 0.45);

    const detailBlend =
      st.isIntervention || st.isSignature || st.stage === 1
        ? 0.0
        : this.mode === 'calligrapher'
        ? st.stage === 2
          ? 0.16
          : st.stage === 3
          ? 0.44
          : st.stage === 4
          ? 0.68
          : 0.0
        : st.stage === 2
        ? 0.44
        : st.stage === 3
        ? 0.68
        : st.stage === 4
        ? 0.90
        : 0.65;

    this.paintEngine.depositStamp({
      u: sample.u,
      v: sample.v,
      dirU,
      dirV,
      color: sample.color,
      detailBlend,
      radius: st.width * (0.78 + 0.28 * sample.pressure),
      opacity: st.opacity,
      impasto: st.impasto,
      wetness: st.wetness,
      capillaryBleed: st.capillaryBleed,
      pressure: sample.pressure,
      paintLoad: localLoad,
      bristleRoughness: st.bristleRoughness,
      tool: st.tool,
      strokeSeed: this.strokeSeed,
    });

    this.lastStampU = sample.u;
    this.lastStampV = sample.v;
    this.currentPaintLoad = Math.max(0.28, this.currentPaintLoad - 0.0014 * depletionRate);
  }

  private sampleStrokeAtDist(
    st: PlannedStroke,
    dist: number
  ): { u: number; v: number; pressure: number; dirU: number; dirV: number; color: [number, number, number] } {
    const pts = st.points;
    if (pts.length === 1) {
      return {
        u: pts[0].u,
        v: pts[0].v,
        pressure: pts[0].pressure,
        dirU: 1,
        dirV: 0,
        color: pts[0].color || st.color,
      };
    }
    let idx = 0;
    while (idx < this.strokeLengths.length - 2 && this.strokeLengths[idx + 1] < dist) {
      idx++;
    }
    const d0 = this.strokeLengths[idx];
    const d1 = this.strokeLengths[idx + 1];
    const segLen = Math.max(1e-5, d1 - d0);
    const t = Math.max(0, Math.min(1, (dist - d0) / segLen));
    const a = pts[idx];
    const b = pts[idx + 1];
    const du = b.u - a.u;
    const dv = b.v - a.v;
    const len = Math.hypot(du, dv) || 1;
    const ca = a.color || st.color;
    const cb = b.color || st.color;
    return {
      u: a.u + du * t,
      v: a.v + dv * t,
      pressure: a.pressure + (b.pressure - a.pressure) * t,
      dirU: du / len,
      dirV: dv / len,
      color: [
        ca[0] + (cb[0] - ca[0]) * t,
        ca[1] + (cb[1] - ca[1]) * t,
        ca[2] + (cb[2] - ca[2]) * t,
      ],
    };
  }

  private computePaintingShaftDirection(out: THREE.Vector3): THREE.Vector3 {
    // Always points cleanly AWAY from canvas front plane (+normal), angled gently right & slightly down
    // toward the artist's shoulder -> mathematically guarantees handle NEVER clips canvas!
    return out
      .copy(this._canvasNormal)
      .multiplyScalar(0.84)
      .addScaledVector(this._canvasRight, 0.42)
      .add(new THREE.Vector3(0, -0.18, 0))
      .normalize();
  }

  private beginTrajectoryTo(target: THREE.Vector3, duration: number): void {
    this.trajStart.copy(this.currentTip);
    this.trajEnd.copy(target);
    const midLift = Math.min(0.18, this.trajStart.distanceTo(this.trajEnd) * 0.35);
    this.trajTan0.set(0.06, midLift * 1.4, 0.12).multiplyScalar(Math.min(1.5, duration + 0.4));
    this.trajTan1.set(-0.04, -midLift * 0.9, -0.08).multiplyScalar(Math.min(1.5, duration + 0.4));
  }

  private updateStageLabel(stageNum: 1 | 2 | 3 | 4 | 5): void {
    const map: Record<1 | 2 | 3 | 4 | 5, PaintingStage> = {
      1: 'charcoal',
      2: 'underpainting',
      3: 'modeling',
      4: 'modeling',
      5: 'impasto',
    };
    this.setStage(map[stageNum]);
  }

  private setStage(next: PaintingStage): void {
    if (this.stage === next) return;
    this.stage = next;
    this.onStageChange?.(next);
  }
}
