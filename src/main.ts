import './ui/styles.css';
import * as THREE from 'three';
import type {
  ArchivedWork,
  ArtistMode,
  CameraPreset,
  CoSignatureChoice,
  ExhibitionTelemetry,
  InterpretationResult,
  PaceMode,
  SketchStroke,
  VisitorSketch,
} from './types';
import { ARTIST_META } from './types';
import { detectAppConfig } from './engine/config';
import { PaintEngine } from './paint/PaintEngine';
import { StudioScene } from './engine/StudioScene';
import { ArtistRig } from './artist/ArtistRig';
import { ArtistController } from './artist/ArtistController';
import { StudioAudio } from './audio/StudioAudio';
import { StudioArchive } from './engine/StudioArchive';
import {
  CreationFilmRecorder,
  generateExhibitionPlatePng,
  triggerFileDownload,
} from './engine/ExportManager';
import { interpretSketch } from './ai/interpreter';
import { composeTargetPainting, renderSketchToCanvas } from './ai/composer';
import { CURATED_SHOWCASES } from './ai/curatedShowcases';
import {
  buildPainterlyStrokePlan,
  planArtistSignatureStrokes,
  planInterventionStrokes,
} from './planner/strokePlanner';
import { MuseumUI } from './ui/MuseumUI';

class SecondHandExhibition {
  private config = detectAppConfig();
  private renderer!: THREE.WebGLRenderer;
  private paintEngine!: PaintEngine;
  private studio!: StudioScene;
  private rig!: ArtistRig;
  private controller!: ArtistController;
  private audio = new StudioAudio();
  private archive = new StudioArchive();
  private filmRecorder = new CreationFilmRecorder(720, 450);
  private ui!: MuseumUI;

  private activeMode: ArtistMode = 'painter';
  private activeSketch: VisitorSketch | null = null;
  private activeInterpretation: InterpretationResult | null = null;
  private activeTelemetry: ExhibitionTelemetry | null = null;
  private activeCoSignature: CoSignatureChoice = 'together';
  private activeSketchDataUrl = '';

  // Tracks versions of the SAME sketch across different artist minds ("One Drawing, Many Worlds")
  private worldVersions = new Map<
    ArtistMode,
    { mode: ArtistMode; paintingDataUrl: string; observationNote: string }
  >();

  // Interactive direct-on-canvas painting/signing support
  private raycaster = new THREE.Raycaster();
  private pointerNdc = new THREE.Vector2();
  private manualPainting = false;
  private manualPrevUv: THREE.Vector2 | null = null;
  private manualBrushEnabled = false;

  private clock = new THREE.Clock();
  private elapsedTime = 0;
  private commissionSeq = 0;
  private archivedCurrentCommission = false;
  private isArrivalDemo = true;
  private renderLoopPaused = false;

  public async init(): Promise<void> {
    const stageEl = document.getElementById('stage-container')!;
    const uiEl = document.getElementById('ui-layer')!;

    if (this.config.resolvedTier === 'poster') {
      this.renderPosterFallback(stageEl);
      return;
    }

    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: 'high-performance',
      preserveDrawingBuffer: true,
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, this.config.maxDpr));
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    stageEl.appendChild(this.renderer.domElement);

    // Phase 1: Wet-Paint GPU Canvas Engine
    this.paintEngine = new PaintEngine(
      this.renderer,
      this.config.paintWidth,
      this.config.paintHeight
    );

    // Phase 3: Sunlit Studio Scene & Articulated Sculptural Artist Rig
    this.studio = new StudioScene(this.renderer, this.paintEngine, this.config.isMobile);
    this.rig = new ArtistRig();
    this.studio.scene.add(this.rig.anchors.root);

    this.controller = new ArtistController(
      this.rig,
      this.studio,
      this.paintEngine,
      this.audio
    );

    this.controller.onStageChange = (stage) => {
      this.ui.setState({ stage });
    };

    this.controller.onInterventionAcknowledged = () => {
      this.ui.showToast('The artist glanced at your new mark and is weaving a response.');
    };

    this.controller.onComplete = () => {
      void this.handlePaintingComplete();
    };

    // UI Layer
    this.ui = new MuseumUI(
      uiEl,
      {
        onCommission: (sketch, mode) => {
          this.isArrivalDemo = false;
          this.worldVersions.clear();
          void this.startCommission(sketch, mode);
        },
        onPreviewMode: (mode) => {
          this.activeMode = mode;
          this.studio.applyArtistAtmosphere(mode, this.paintEngine);
          this.rig.applyArtistAppearance(mode);
          this.ui.setState({ mode });
        },
        onWatchShowcase: () => {
          this.isArrivalDemo = false;
          this.worldVersions.clear();
          const showcase = CURATED_SHOWCASES[0];
          void this.startCommission(showcase.buildSketch(), this.activeMode);
        },
        onAddMidSessionMarks: (newStrokes) => {
          this.handleMidSessionIntervention(newStrokes);
        },
        onCameraPreset: (preset) => {
          this.studio.setCameraPreset(preset);
          this.ui.setState({ camera: preset });
        },
        onPaceChange: (pace) => {
          this.controller.setPace(pace);
          this.ui.setState({ pace });
        },
        onTogglePause: () => {
          const next = !this.controller.isPaused();
          this.controller.setPaused(next);
          this.ui.setState({ paused: next });
        },
        onToggleSound: () => {
          const next = !this.audio.isEnabled();
          this.audio.setEnabled(next);
          this.ui.setState({ soundOn: next });
          this.ui.showToast(next ? 'Spatial studio audio enabled.' : 'Studio audio muted.');
        },
        onToggleCalm: () => {
          this.config.calm = !this.config.calm;
          this.ui.setState({ calmOn: this.config.calm });
          this.ui.showToast(this.config.calm ? 'Calm mode enabled (reduced motion).' : 'Calm mode off.');
        },
        onXrayChange: (val) => {
          this.paintEngine.setXrayMix(val);
        },
        onApplyCoSignature: (choice, visitorSigStrokes) => {
          this.applyCoSignature(choice, visitorSigStrokes);
        },
        getPaintingPng: () => this.worldVersions.get(this.activeMode)?.paintingDataUrl
          ?? this.paintEngine.exportLitCanvasDataUrl(640, 800),
        onExportDiptych: () => {
          void this.exportExhibitionPlate();
        },
        onDownloadFilm: () => {
          const url = this.filmRecorder.getVideoUrl();
          if (url) {
            triggerFileDownload(url, `the-second-hand-${this.activeMode}.webm`);
            this.ui.showToast('Downloading Creation Film (.webm)…');
          }
        },
        onReplayFilm: () => {
          const url = this.filmRecorder.getVideoUrl();
          if (url) this.ui.openFilmReplayModal(url);
        },
        onRecommissionMode: (mode) => {
          if (!this.activeSketch) return;
          this.isArrivalDemo = false;
          void this.startCommission(this.activeSketch, mode);
        },
        onOpenArchive: () => this.archive.listWorks(),
        onDeleteArchived: (id) => this.archive.deleteWork(id),
        onCompareWorlds: () => {
          if (this.worldVersions.size >= 2) {
            this.ui.openCompareWorldsModal(
              this.activeSketchDataUrl,
              Array.from(this.worldVersions.values())
            );
          }
        },
      },
      this.config.calm
    );

    this.bindCanvasInteraction();
    window.addEventListener('resize', this.handleResize);
    this.studio.setCameraPreset('studio', true);

    this.clock.start();
    this.animate();

    // Living Studio Arrival: start quietly painting the opening exhibition study right after first paint!
    const arrivalShowcase = CURATED_SHOWCASES[1]; // Still Life with Three Pears
    await this.startCommission(arrivalShowcase.buildSketch(), 'painter', true);
    this.controller.fastForwardTo('stage1');
    this.studio.setCameraPreset('studio', true);
    this.exposeVerificationBridge();
  }

  private async startCommission(
    sketch: VisitorSketch,
    mode: ArtistMode,
    asArrivalDemo = false
  ): Promise<void> {
    const seq = ++this.commissionSeq;
    this.activeMode = mode;
    this.activeSketch = {
      ...sketch,
      strokes: sketch.strokes.map((s) => ({ ...s, points: s.points.map((p) => ({ ...p })) })),
    };
    this.archivedCurrentCommission = false;
    this.activeCoSignature = 'together';

    // Reset canvas, 3D artist appearance & room atmosphere for the selected artist mind
    this.paintEngine.reset(mode);
    this.paintEngine.setXrayMix(0);
    this.studio.resetPaletteMixingWell();
    this.studio.applyArtistAtmosphere(mode, this.paintEngine);
    this.rig.applyArtistAppearance(mode);
    this.studio.setRevealFraming(false);

    // Pin visitor's actual sketch onto the 3D reference easel AND upload transparent overlay for Provenance X-Ray!
    const refCanvas = renderSketchToCanvas(this.activeSketch, 512, 640, {
      transparent: false,
      paperColor: '#f6f1e6',
      strokeColor: '#1d1a17',
    });
    this.studio.updateReferenceSketchCanvas(refCanvas);
    this.activeSketchDataUrl = refCanvas.toDataURL('image/png');

    const xrayCanvas = renderSketchToCanvas(this.activeSketch, 512, 640, {
      transparent: true,
      strokeColor: '#f0c66c',
      lineWidth: 4.5,
    });
    this.paintEngine.setSketchOverlayCanvas(xrayCanvas);

    // Latency Choreography: IMMEDIATELY begin authentic studio Observation & Preparation motion (zero spinners!)
    this.controller.beginObservationBeat(mode);
    this.ui.setState({
      arrivalMode: asArrivalDemo,
      mode,
      stage: 'observing',
      sketch: this.activeSketch,
      telemetry: null,
      hasFilm: false,
      worldVersionsCount: this.worldVersions.size,
    });

    if (!asArrivalDemo) {
      this.filmRecorder.start();
    }

    // Run Hybrid Intelligence Pipeline:
    // Use Local Atelier Vision for the automatic arrival demo (zero neurons spent on page load!),
    // and live Cloudflare Workers AI (with automatic local fallback) when the visitor commissions a work.
    const effectiveApiUrl = asArrivalDemo ? '' : this.config.apiBaseUrl;
    const interpretation = await interpretSketch(this.activeSketch, mode, effectiveApiUrl);
    if (seq !== this.commissionSeq) return;
    this.activeInterpretation = interpretation;

    const target = await composeTargetPainting(
      this.activeSketch,
      interpretation,
      mode,
      effectiveApiUrl
    );
    if (seq !== this.commissionSeq) return;
    this.paintEngine.setTargetComposition(target.rgba, target.width, target.height);

    if (!asArrivalDemo && interpretation.source === 'live-ai') {
      this.ui.showToast('Second Hand studied your drawing via Cloudflare Workers AI.');
    }

    const plan = buildPainterlyStrokePlan(this.activeSketch, target, interpretation, mode);
    if (seq !== this.commissionSeq) return;

    this.activeTelemetry = {
      strokeCount: plan.length,
      completedStrokes: 0,
      paletteUsed: interpretation.palette,
      structuralFidelity: interpretation.structuralFidelity,
      elapsedSeconds: 0,
      artistMode: mode,
      observationNote: interpretation.observationNote,
      subject: interpretation.subject,
      source: interpretation.source,
    };

    this.controller.startCommissionPlan(plan);
  }

  private handleMidSessionIntervention(newStrokes: SketchStroke[]): void {
    if (!this.activeSketch || newStrokes.length === 0) return;

    // Append visitor's new marks to the living reference sketch
    const tagged = newStrokes.map((s) => ({ ...s, addedMidSession: true }));
    this.activeSketch.strokes.push(...tagged);

    // Re-pin updated reference sketch onto the 3D sketch easel & Provenance X-Ray texture!
    const refCanvas = renderSketchToCanvas(this.activeSketch, 512, 640, {
      transparent: false,
      paperColor: '#f6f1e6',
      strokeColor: '#1d1a17',
    });
    this.studio.updateReferenceSketchCanvas(refCanvas);
    this.activeSketchDataUrl = refCanvas.toDataURL('image/png');

    const xrayCanvas = renderSketchToCanvas(this.activeSketch, 512, 640, {
      transparent: true,
      strokeColor: '#f0c66c',
      lineWidth: 4.5,
    });
    this.paintEngine.setSketchOverlayCanvas(xrayCanvas);

    // Plan responsive strokes harmonized with the active artist medium and splice into live queue
    const status = this.controller.getStatus();
    const responseStrokes = planInterventionStrokes(
      tagged,
      this.activeMode,
      status.totalStrokes + 500
    );
    if (this.activeTelemetry) {
      this.activeTelemetry.strokeCount += responseStrokes.length;
    }
    this.controller.queueIntervention(responseStrokes);
    this.ui.showToast('Sketch updated — the artist will respond after this stroke.');
  }

  private async handlePaintingComplete(): Promise<void> {
    // If arrival background demo finished, quietly keep studio poised on reveal
    if (this.isArrivalDemo) {
      this.ui.setState({ stage: 'complete' });
      return;
    }

    const filmUrl = await this.filmRecorder.stop();
    const status = this.controller.getStatus();

    if (this.activeTelemetry) {
      this.activeTelemetry.completedStrokes = status.completedStrokes;
      this.activeTelemetry.elapsedSeconds = Math.max(1, status.elapsedSeconds);
    }

    const paintingDataUrl = this.paintEngine.exportLitCanvasDataUrl(640, 800);
    if (this.activeInterpretation) {
      this.worldVersions.set(this.activeMode, {
        mode: this.activeMode,
        paintingDataUrl,
        observationNote: this.activeInterpretation.observationNote,
      });
    }

    this.studio.setCameraPreset('reveal');
    this.ui.setState({
      stage: 'complete',
      camera: 'reveal',
      telemetry: this.activeTelemetry,
      hasFilm: Boolean(filmUrl),
      worldVersionsCount: this.worldVersions.size,
    });

    this.ui.openRevealDrawer(!this.archivedCurrentCommission);

    if (!this.archivedCurrentCommission && this.activeSketch && this.activeTelemetry) {
      this.archivedCurrentCommission = true;
      await this.saveCurrentToArchive(paintingDataUrl);
    }
  }

  private applyCoSignature(
    choice: CoSignatureChoice,
    visitorSigStrokes: Array<Array<[number, number]>>
  ): void {
    this.activeCoSignature = choice;

    // 1. Visitor signature painted directly onto lower-left/center-right corner of the wet linen
    if (choice === 'together' || choice === 'visitor') {
      const startU = choice === 'together' ? 0.56 : 0.68;
      const spanU = 0.22;
      const baseV = 0.048;
      const spanV = 0.062;

      const sigColor: [number, number, number] =
        this.activeMode === 'calligrapher'
          ? [0.16, 0.16, 0.17]
          : this.activeMode === 'machine'
          ? [0.15, 0.24, 0.44]
          : [0.18, 0.14, 0.11];

      for (const stroke of visitorSigStrokes) {
        for (let i = 1; i < stroke.length; i++) {
          const [x0, y0] = stroke[i - 1];
          const [x1, y1] = stroke[i];
          const u0 = startU + x0 * spanU;
          const v0 = baseV + (1 - y0) * spanV;
          const u1 = startU + x1 * spanU;
          const v1 = baseV + (1 - y1) * spanV;
          const dist = Math.hypot(u1 - u0, v1 - v0);
          const steps = Math.max(1, Math.ceil(dist / 0.0025));
          const du = (u1 - u0) / Math.max(dist, 1e-4);
          const dv = (v1 - v0) / Math.max(dist, 1e-4);

          for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            this.paintEngine.depositStamp({
              u: u0 + (u1 - u0) * t,
              v: v0 + (v1 - v0) * t,
              dirU: du,
              dirV: dv,
              color: sigColor,
              radius: 0.0052,
              opacity: 0.88,
              impasto: this.activeMode === 'painter' ? 0.52 : 0.12,
              wetness: 0.88,
              pressure: 0.82,
              paintLoad: 0.92,
              bristleRoughness: 0.35,
              tool: this.activeMode === 'calligrapher' ? 'bamboo' : 'sable',
              strokeSeed: 0.42,
            });
          }
        }
      }
    }

    // 2. Artist monogram painted physically in the lower-right corner
    if (choice === 'together' || choice === 'artist') {
      const sigPlan = planArtistSignatureStrokes(this.activeMode, 9000);
      for (const st of sigPlan) {
        for (let i = 1; i < st.points.length; i++) {
          const a = st.points[i - 1];
          const b = st.points[i];
          const dist = Math.hypot(b.u - a.u, b.v - a.v);
          const steps = Math.max(1, Math.ceil(dist / 0.0022));
          const du = (b.u - a.u) / Math.max(dist, 1e-4);
          const dv = (b.v - a.v) / Math.max(dist, 1e-4);
          for (let s = 0; s <= steps; s++) {
            const t = s / steps;
            this.paintEngine.depositStamp({
              u: a.u + (b.u - a.u) * t,
              v: a.v + (b.v - a.v) * t,
              dirU: du,
              dirV: dv,
              color: st.color,
              radius: st.width,
              opacity: st.opacity,
              impasto: st.impasto,
              wetness: st.wetness,
              pressure: 0.82,
              paintLoad: 0.94,
              bristleRoughness: 0.35,
              tool: st.tool,
              strokeSeed: 0.77,
            });
          }
        }
      }
    }

    this.ui.showToast(
      choice === 'together'
        ? 'Co-signed on the canvas — two minds, one work.'
        : choice === 'artist'
        ? `${ARTIST_META[this.activeMode].name} signed the work.`
        : 'Signed by you alone.'
    );

    // Refresh archive & Many Worlds thumbnail with the newly signed painting
    const updatedUrl = this.paintEngine.exportLitCanvasDataUrl(640, 800);
    if (this.activeInterpretation) {
      this.worldVersions.set(this.activeMode, {
        mode: this.activeMode,
        paintingDataUrl: updatedUrl,
        observationNote: this.activeInterpretation.observationNote,
      });
    }
    void this.saveCurrentToArchive(updatedUrl);
  }

  private async saveCurrentToArchive(paintingDataUrl: string): Promise<void> {
    if (!this.activeSketch || !this.activeTelemetry) return;
    const work: ArchivedWork = {
      id: `work-${this.commissionSeq}-${this.activeMode}`,
      createdAt: Date.now(),
      title: this.activeSketch.title || 'Untitled Studio Study',
      artistMode: this.activeMode,
      sketchDataUrl: this.activeSketchDataUrl,
      paintingDataUrl,
      observationNote: this.activeTelemetry.observationNote,
      strokeCount: this.activeTelemetry.strokeCount,
      structuralFidelity: this.activeTelemetry.structuralFidelity,
      durationSeconds: Math.max(1, Math.round(this.activeTelemetry.elapsedSeconds)),
      coSignature: this.activeCoSignature,
      paletteHexes: this.activeTelemetry.paletteUsed.map((p) => p.hex),
      sketch: this.activeSketch,
    };
    await this.archive.saveWork(work);
  }

  private async exportExhibitionPlate(): Promise<void> {
    if (!this.activeSketch || !this.activeTelemetry) return;
    const paintingDataUrl = this.paintEngine.exportLitCanvasDataUrl(640, 800);
    const pngUrl = await generateExhibitionPlatePng({
      title: this.activeSketch.title || 'Untitled Studio Study',
      artistMode: this.activeMode,
      sketchDataUrl: this.activeSketchDataUrl,
      paintingDataUrl,
      coSignature: this.activeCoSignature,
      telemetry: this.activeTelemetry,
    });
    if (pngUrl) {
      triggerFileDownload(pngUrl, `the-second-hand-plate-${this.activeMode}.png`);
      this.ui.showToast('Exhibition Plate (.png) exported.');
    }
  }

  /**
   * Optional interactive direct-on-canvas manual test brush (Hold Shift + Drag on 3D canvas).
   */
  private bindCanvasInteraction(): void {
    const dom = this.renderer.domElement;
    dom.addEventListener('pointerdown', (ev) => {
      if (!ev.shiftKey && !this.manualBrushEnabled) return;
      const uv = this.raycastCanvasUv(ev);
      if (!uv) return;
      this.manualPainting = true;
      this.manualPrevUv = uv.clone();
      this.studio.controls.enabled = false;
      this.paintEngine.depositStamp({
        u: uv.x,
        v: uv.y,
        dirU: 1,
        dirV: 0,
        color: [0.78, 0.56, 0.22],
        radius: 0.026,
        opacity: 0.85,
        impasto: 0.88,
        wetness: 0.95,
        pressure: 0.85,
        paintLoad: 0.95,
        bristleRoughness: 0.55,
        tool: 'filbert',
        strokeSeed: 0.31,
      });
    });

    dom.addEventListener('pointermove', (ev) => {
      if (!this.manualPainting) return;
      const uv = this.raycastCanvasUv(ev);
      if (!uv || !this.manualPrevUv) return;
      const du = uv.x - this.manualPrevUv.x;
      const dv = uv.y - this.manualPrevUv.y;
      const d = Math.hypot(du, dv);
      if (d < 0.003) return;
      this.paintEngine.depositStamp({
        u: uv.x,
        v: uv.y,
        dirU: du / d,
        dirV: dv / d,
        color: [0.16, 0.28, 0.52],
        radius: 0.026,
        opacity: 0.82,
        impasto: 0.90,
        wetness: 0.95,
        pressure: 0.85,
        paintLoad: 0.92,
        bristleRoughness: 0.55,
        tool: 'filbert',
        strokeSeed: 0.31,
      });
      this.manualPrevUv.copy(uv);
    });

    window.addEventListener('pointerup', () => {
      if (!this.manualPainting) return;
      this.manualPainting = false;
      this.manualPrevUv = null;
      this.studio.controls.enabled = true;
    });
  }

  private raycastCanvasUv(ev: PointerEvent): THREE.Vector2 | null {
    const rect = this.renderer.domElement.getBoundingClientRect();
    this.pointerNdc.set(
      ((ev.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1,
      -((ev.clientY - rect.top) / Math.max(1, rect.height)) * 2 + 1
    );
    this.raycaster.setFromCamera(this.pointerNdc, this.studio.camera);
    const hits = this.raycaster.intersectObject(this.studio.canvasMesh, false);
    if (hits.length > 0 && hits[0].uv) {
      return hits[0].uv;
    }
    return null;
  }

  private animate = (): void => {
    requestAnimationFrame(this.animate);
    if (this.renderLoopPaused) return;
    const dt = Math.min(this.clock.getDelta(), 0.05);
    this.elapsedTime += dt;

    this.paintEngine.setTime(this.elapsedTime);
    this.controller.update(dt, this.elapsedTime, this.config.calm);
    this.studio.update(dt, this.config.calm);
    this.renderer.render(this.studio.scene, this.studio.camera);
    this.filmRecorder.captureSourceFrame(this.renderer.domElement);
  };

  private handleResize = (): void => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    this.studio.resize(w, h);
    this.renderer.setSize(w, h);
  };

  private renderPosterFallback(stageEl: HTMLElement): void {
    const showcase = CURATED_SHOWCASES[0];
    const sketch = showcase.buildSketch();
    const sketchCanvas = renderSketchToCanvas(sketch, 420, 525);
    stageEl.innerHTML = `
      <div class="poster-fallback">
        <div class="poster-card">
          <div class="museum-kicker" style="justify-content:center;">Things Unimagined · Collection 04 · Poster Tier</div>
          <h1 class="museum-title" style="font-size:36px;margin-top:8px;">THE SECOND HAND</h1>
          <p class="museum-subtitle" style="margin-bottom:20px;">
            “When another intelligence brings your imagination to life, whose art is it?”
          </p>
          <img src="${sketchCanvas.toDataURL('image/png')}" alt="Exhibition study" style="width:240px;border:1px solid var(--ink-line);margin-bottom:16px;" />
          <p style="font-size:13px;color:var(--ink-muted);line-height:1.6;">
            You are viewing the static architectural poster edition (<code>?tier=poster</code> or WebGL2 unavailable).
            Open in a WebGL2/WebGPU browser to enter the live sunlit 3D studio and watch every brushstroke unfold in real time.
          </p>
        </div>
      </div>
    `;
  }

  /**
   * Clean inspection bridge used by scripts/verify.mjs for automated museum verification.
   */
  private exposeVerificationBridge(): void {
    const api = {
      getConfig: () => this.config,
      getStatus: () => ({
        ...this.controller.getStatus(),
        stampCount: this.paintEngine.getStampCount(),
        mode: this.activeMode,
      }),
      openSketchDrawer: () => this.ui.openSketchDrawer(),
      closeDrawer: () => this.ui.closeDrawer(),
      drawProgrammaticSketch: (strokes: Array<Array<[number, number]>>, title?: string) => {
        const pad = this.ui.getActiveSketchPad();
        if (!pad) return false;
        for (const s of strokes) pad.addProgrammaticStroke(s);
        if (title) {
          const inp = document.getElementById('sketch-title-input') as HTMLInputElement | null;
          if (inp) inp.value = title;
        }
        return true;
      },
      submitSketchDrawer: () => {
        const btn = document.querySelector<HTMLButtonElement>('[data-action="commission"]');
        btn?.click();
      },
      startCommissionDirect: async (sketch: VisitorSketch, mode: ArtistMode) => {
        this.isArrivalDemo = false;
        await this.startCommission(sketch, mode, false);
      },
      fastForwardTo: (target: 'palette' | 'stage1' | 'mid' | 'complete') => {
        this.controller.fastForwardTo(target);
        this.studio.update(0.016, this.config.calm);
        this.renderer.render(this.studio.scene, this.studio.camera);
      },
      stepFrames: (count: number, dt = 0.05) => {
        for (let i = 0; i < count; i++) {
          this.elapsedTime += dt;
          this.paintEngine.setTime(this.elapsedTime);
          this.controller.update(dt, this.elapsedTime, this.config.calm);
          this.studio.update(dt, this.config.calm);
        }
        this.renderer.render(this.studio.scene, this.studio.camera);
      },
      setCameraPreset: (preset: CameraPreset, instant = true) => {
        this.studio.setCameraPreset(preset, instant);
        this.ui.setState({ camera: preset });
        this.renderer.render(this.studio.scene, this.studio.camera);
      },
      addInterventionMark: (pts: Array<[number, number]>) => {
        this.handleMidSessionIntervention([
          {
            id: `user-mid-${Date.now()}`,
            addedMidSession: true,
            points: pts.map(([x, y], idx) => ({ x, y, pressure: 0.8, t: idx * 16 })),
          },
        ]);
      },
      applyCoSignature: (choice: CoSignatureChoice) => {
        this.applyCoSignature(choice, [
          [
            [0.12, 0.72],
            [0.24, 0.25],
            [0.36, 0.68],
            [0.52, 0.34],
            [0.72, 0.60],
            [0.88, 0.40],
          ],
        ]);
        this.renderer.render(this.studio.scene, this.studio.camera);
      },
      setXrayMix: (val: number) => {
        this.paintEngine.setXrayMix(val);
        this.renderer.render(this.studio.scene, this.studio.camera);
      },
      openRevealDrawer: () => this.ui.openRevealDrawer(false),
      recommissionMode: async (mode: ArtistMode) => {
        if (!this.activeSketch) return;
        this.isArrivalDemo = false;
        await this.startCommission(this.activeSketch, mode, false);
      },
      setLoopPaused: (paused: boolean) => {
        this.renderLoopPaused = paused;
      },
      renderNow: () => {
        this.renderer.render(this.studio.scene, this.studio.camera);
      },
    };
    (window as unknown as { __SECOND_HAND__: typeof api }).__SECOND_HAND__ = api;
  }
}

const app = new SecondHandExhibition();
void app.init();
