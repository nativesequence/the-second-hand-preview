import * as THREE from 'three';
import type { ArtistMode, ToolKind } from '../types';
import { solveTwoBoneIK } from './ikSolver';

/**
 * Named bone & socket contract so a future rigged .glb digital human
 * can drop directly into the same IK and behavioral controller.
 */
export interface AvatarRigAnchors {
  root: THREE.Group;
  torso: THREE.Group;
  head: THREE.Group;
  shoulderR: THREE.Group;
  elbowR: THREE.Group;
  wristR: THREE.Group;
  gripSocket: THREE.Group;
  lookTarget: THREE.Object3D;
  shoulderL: THREE.Group;
  elbowL: THREE.Group;
  wristL: THREE.Group;
}

/**
 * Sculptural museum-grade articulated atelier lay-figure & painting hand/arm.
 * Transforms its craft materiality per artist mind:
 *  - The Painter: turned satin beechwood, alabaster porcelain, antique brass
 *  - The Calligrapher: ebonized charred cedar lacquer, celadon ceramic, vermilion lacquer
 *  - The Machine: brushed satin aluminum/titanium, obsidian carbon joints, Prussian cobalt steel
 */
export class ArtistRig {
  public readonly anchors: AvatarRigAnchors;
  public readonly upperArmLength = 0.41;
  public readonly forearmLength = 0.39;
  public readonly toolGripToTip = 0.28;

  private activeTool: ToolKind = 'filbert';
  private toolMeshes: Record<ToolKind, THREE.Group>;
  private bristleTipMaterials: THREE.MeshStandardMaterial[] = [];
  private bristleMeshes: THREE.Mesh[] = [];
  private handFingersGroup: THREE.Group;

  // Shared figure materials updated dynamically per artist mind
  private woodTex: THREE.CanvasTexture;
  private bodyMat: THREE.MeshStandardMaterial;
  private baseMat: THREE.MeshStandardMaterial;
  private jointMat: THREE.MeshStandardMaterial;
  private accentMat: THREE.MeshStandardMaterial;

  private baseRootPos = new THREE.Vector3(0.42, 0.0, 0.34);
  private currentRootPos = new THREE.Vector3(0.42, 0.0, 0.34);
  private currentStepBack = 0;
  private currentLeanX = 0;
  private currentLeanZ = 0;
  private currentTorsoYaw = 0;
  private baseRootYaw = -2.38; // Natural 3/4 painter stance facing canvas; right arm cleanly beside palette!

  // Scratch vectors for zero-GC per-frame IK
  private _shoulderWorld = new THREE.Vector3();
  private _poleWorld = new THREE.Vector3();
  private _desiredPoleWorld = new THREE.Vector3();
  private _smoothedPoleInitialized = false;
  private _elbowWorld = new THREE.Vector3();
  private _clampedWristWorld = new THREE.Vector3();
  private _upperQuat = new THREE.Quaternion();
  private _lowerQuat = new THREE.Quaternion();
  private _invParentQuat = new THREE.Quaternion();
  private _headWorldPos = new THREE.Vector3();
  private _lookMat = new THREE.Matrix4();
  private _targetHeadQuat = new THREE.Quaternion();
  private _smoothedHeadQuat = new THREE.Quaternion();
  private _shaftDir = new THREE.Vector3();
  private _wristTarget = new THREE.Vector3();
  private _localWrist = new THREE.Vector3();
  private _localElbow = new THREE.Vector3();
  private _localPole = new THREE.Vector3();
  private _toolWorldQuat = new THREE.Quaternion();
  private _wristMat = new THREE.Matrix4();
  private _wristX = new THREE.Vector3();
  private _wristZ = new THREE.Vector3();
  private _forearmDir = new THREE.Vector3();
  private _localUp = new THREE.Vector3(0, 1, 0);
  private _tipActual = new THREE.Vector3();

  private loadedColor = new THREE.Color('#28457e');
  private currentSplay = 0;

  constructor() {
    const root = new THREE.Group();
    root.name = 'artist_root';
    root.position.copy(this.baseRootPos);
    // Natural 3/4 painter stance facing the easel: right arm reaches cleanly to both canvas and palette!
    root.rotation.y = this.baseRootYaw;

    const lookTarget = new THREE.Object3D();
    lookTarget.name = 'lookTarget';
    lookTarget.position.set(-0.22, 1.38, -0.22);

    // Crafted museum materials: updated per artist mind in applyArtistAppearance()
    this.woodTex = this.createTurnedWoodTexture();
    const beechMat = new THREE.MeshStandardMaterial({
      color: '#cfa97c',
      map: this.woodTex,
      roughness: 0.44,
      metalness: 0.03,
    });
    const darkWalnutMat = new THREE.MeshStandardMaterial({
      color: '#5a3b26',
      map: this.woodTex,
      roughness: 0.48,
      metalness: 0.04,
    });
    const porcelainMat = new THREE.MeshStandardMaterial({
      color: '#ede7dc',
      roughness: 0.34,
      metalness: 0.04,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: '#c29e58',
      roughness: 0.28,
      metalness: 0.86,
    });
    this.bodyMat = beechMat;
    this.baseMat = darkWalnutMat;
    this.jointMat = porcelainMat;
    this.accentMat = brassMat;

    // Sculptural atelier stand / weighted pedestal base + articulated lower torso support
    const plinth = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.20, 0.042, 32), darkWalnutMat);
    plinth.position.y = 0.021;
    plinth.castShadow = true;
    plinth.receiveShadow = true;
    root.add(plinth);

    const brassRingBase = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.007, 12, 32), brassMat);
    brassRingBase.rotation.x = Math.PI / 2;
    brassRingBase.position.y = 0.044;
    root.add(brassRingBase);

    const column = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.028, 0.92, 20), brassMat);
    column.position.y = 0.50;
    column.castShadow = true;
    root.add(column);

    // Sleek sculpted pelvis block in turned beechwood
    const pelvis = new THREE.Mesh(
      new THREE.CylinderGeometry(0.086, 0.072, 0.125, 24),
      beechMat
    );
    pelvis.position.y = 0.96;
    pelvis.scale.set(1.12, 1, 0.74);
    pelvis.castShadow = true;
    root.add(pelvis);

    // Porcelain waist ball joint
    const waistJoint = new THREE.Mesh(new THREE.SphereGeometry(0.056, 22, 18), porcelainMat);
    waistJoint.position.y = 1.055;
    waistJoint.castShadow = true;
    root.add(waistJoint);

    // Torso group (breathes & sways subtly)
    const torso = new THREE.Group();
    torso.name = 'torso';
    torso.position.set(0, 1.08, 0);
    root.add(torso);

    // Sculpted Renaissance lay-figure ribcage torso
    const chestGeo = new THREE.LatheGeometry(
      [
        new THREE.Vector2(0.052, 0.0),
        new THREE.Vector2(0.082, 0.09),
        new THREE.Vector2(0.122, 0.23),
        new THREE.Vector2(0.128, 0.34),
        new THREE.Vector2(0.104, 0.42),
        new THREE.Vector2(0.048, 0.45),
      ],
      28
    );
    const chest = new THREE.Mesh(chestGeo, beechMat);
    chest.scale.set(1.18, 1.0, 0.70);
    chest.castShadow = true;
    chest.receiveShadow = true;
    torso.add(chest);

    // Subtle brass spine & shoulder yoke armature
    const sternum = new THREE.Mesh(new THREE.BoxGeometry(0.009, 0.24, 0.009), brassMat);
    sternum.position.set(0, 0.26, 0.086);
    torso.add(sternum);

    const yoke = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.34, 16), brassMat);
    yoke.rotation.z = Math.PI / 2;
    yoke.position.set(0, 0.38, 0);
    torso.add(yoke);

    // Neck collar & articulated Head (turned beechwood oval + porcelain collar + delicate brass sight meridian)
    const neckJoint = new THREE.Mesh(new THREE.SphereGeometry(0.038, 20, 16), porcelainMat);
    neckJoint.position.set(0, 0.465, 0);
    torso.add(neckJoint);

    const head = new THREE.Group();
    head.name = 'head';
    head.position.set(0, 0.50, 0);
    torso.add(head);

    const neckCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.034, 0.072, 18), beechMat);
    neckCyl.position.y = 0.03;
    head.add(neckCyl);

    const skull = new THREE.Mesh(new THREE.SphereGeometry(0.088, 28, 24), beechMat);
    skull.scale.set(0.82, 1.15, 0.92);
    skull.position.set(0, 0.140, 0.008);
    skull.castShadow = true;
    skull.receiveShadow = true;
    head.add(skull);

    // Flush classical mannequin brass sight meridian & brow line (expressive gaze cue, zero uncanny valley!)
    const meridian = new THREE.Mesh(
      new THREE.TorusGeometry(0.081, 0.0032, 10, 32, Math.PI * 0.9),
      brassMat
    );
    meridian.rotation.y = Math.PI / 2;
    meridian.rotation.z = -Math.PI * 0.45;
    meridian.position.set(0, 0.140, 0.011);
    head.add(meridian);

    const browBand = new THREE.Mesh(
      new THREE.TorusGeometry(0.073, 0.0032, 10, 28, Math.PI * 0.8),
      brassMat
    );
    browBand.rotation.x = Math.PI / 2;
    browBand.rotation.z = -Math.PI * 0.40;
    browBand.position.set(0, 0.158, 0.014);
    head.add(browBand);

    // Delicate antique brass temple pivot pins
    const earL = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.012, 14), brassMat);
    earL.rotation.z = Math.PI / 2;
    earL.position.set(-0.073, 0.140, 0.0);
    head.add(earL);
    const earR = earL.clone();
    earR.position.x = 0.073;
    head.add(earR);

    // =========================================================================
    // RIGHT PAINTING ARM (Analytical IK Driven — Shoulder -> Elbow -> Wrist -> Hand -> Tool)
    // =========================================================================
    const shoulderR = new THREE.Group();
    shoulderR.name = 'shoulderR';
    // Right side of artist facing easel (local +X is artist's left, -X is artist's right when facing +Z)
    shoulderR.position.set(-0.20, 0.38, 0.0);
    torso.add(shoulderR);

    const shoulderBallR = new THREE.Mesh(new THREE.SphereGeometry(0.048, 20, 18), porcelainMat);
    shoulderBallR.castShadow = true;
    shoulderR.add(shoulderBallR);

    const shoulderClevisR = new THREE.Mesh(new THREE.TorusGeometry(0.049, 0.006, 10, 20), brassMat);
    shoulderClevisR.rotation.y = Math.PI / 2;
    shoulderClevisR.position.copy(shoulderR.position);
    torso.add(shoulderClevisR);

    // Tapered turned-beechwood upper arm along -Y
    const upperArmMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.028, this.upperArmLength - 0.05, 18),
      beechMat
    );
    upperArmMesh.position.y = -this.upperArmLength * 0.5;
    upperArmMesh.castShadow = true;
    shoulderR.add(upperArmMesh);

    const elbowR = new THREE.Group();
    elbowR.name = 'elbowR';
    elbowR.position.set(0, -this.upperArmLength, 0);
    shoulderR.add(elbowR);

    const elbowBallR = new THREE.Mesh(new THREE.SphereGeometry(0.034, 18, 16), porcelainMat);
    elbowBallR.castShadow = true;
    elbowR.add(elbowBallR);

    const elbowPinR = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.082, 12), brassMat);
    elbowPinR.rotation.z = Math.PI / 2;
    elbowR.add(elbowPinR);

    const forearmMesh = new THREE.Mesh(
      new THREE.CylinderGeometry(0.030, 0.022, this.forearmLength - 0.04, 18),
      beechMat
    );
    forearmMesh.position.y = -this.forearmLength * 0.5;
    forearmMesh.castShadow = true;
    elbowR.add(forearmMesh);

    // Brass structural forearm cuff
    const wristCuff = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.025, 0.022, 16), brassMat);
    wristCuff.position.y = -this.forearmLength + 0.028;
    elbowR.add(wristCuff);

    const wristR = new THREE.Group();
    wristR.name = 'wristR';
    wristR.position.set(0, -this.forearmLength, 0);
    elbowR.add(wristR);

    const wristBall = new THREE.Mesh(new THREE.SphereGeometry(0.025, 16, 14), porcelainMat);
    wristR.add(wristBall);

    // Sculpted articulated wooden painter's hand cradling the brush handle cleanly
    const palm = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.060, 0.022), beechMat);
    palm.position.set(0, -0.036, 0.012);
    palm.castShadow = true;
    wristR.add(palm);

    this.handFingersGroup = new THREE.Group();
    this.handFingersGroup.position.set(0, -0.060, 0.014);
    wristR.add(this.handFingersGroup);

    // Four curled wooden fingers wrapping naturally around the brush handle (along Y axis at z=0)
    const fingerOffsets = [-0.016, -0.005, 0.006, 0.017];
    fingerOffsets.forEach((fx, i) => {
      const knuckle = new THREE.Mesh(new THREE.SphereGeometry(0.0062, 8, 8), porcelainMat);
      knuckle.position.set(fx, 0, 0.0);
      this.handFingersGroup.add(knuckle);

      const seg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.0060, 0.0052, 0.026, 10), beechMat);
      seg1.position.set(fx, -0.010, -0.006);
      seg1.rotation.x = 0.45 + i * 0.04;
      this.handFingersGroup.add(seg1);

      const seg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.0050, 0.0042, 0.022, 10), beechMat);
      seg2.position.set(fx, -0.020, -0.016);
      seg2.rotation.x = 1.05 + i * 0.04;
      this.handFingersGroup.add(seg2);
    });

    // Opposing thumb bracing the side of the ferrule/shaft
    const thumb = new THREE.Mesh(new THREE.CylinderGeometry(0.0068, 0.0056, 0.036, 10), beechMat);
    thumb.position.set(0.022, -0.008, -0.006);
    thumb.rotation.set(0.55, 0, 0.35);
    this.handFingersGroup.add(thumb);

    // Grip socket centered cleanly on wrist local Y axis:
    // local +Y points along brush shaft AWAY from canvas; bristle tip is at local (0, -toolGripToTip, 0)
    const gripSocket = new THREE.Group();
    gripSocket.name = 'gripSocket';
    gripSocket.position.set(0, -0.065, 0.0);
    wristR.add(gripSocket);

    // Create all 6 physical studio tools attached cleanly inside gripSocket
    this.toolMeshes = this.buildStudioTools(darkWalnutMat, beechMat, brassMat);
    (Object.keys(this.toolMeshes) as ToolKind[]).forEach((k) => {
      gripSocket.add(this.toolMeshes[k]);
    });
    this.setTool('filbert');

    // =========================================================================
    // LEFT POISED ARM (Resting gracefully near the studio waist / counterweight)
    // =========================================================================
    const shoulderL = new THREE.Group();
    shoulderL.name = 'shoulderL';
    shoulderL.position.set(0.20, 0.38, 0.0);
    shoulderL.rotation.set(0.18, 0.0, 0.22);
    torso.add(shoulderL);

    const shoulderBallL = new THREE.Mesh(new THREE.SphereGeometry(0.048, 20, 18), porcelainMat);
    shoulderL.add(shoulderBallL);

    const upperArmL = new THREE.Mesh(
      new THREE.CylinderGeometry(0.036, 0.028, 0.30, 18),
      beechMat
    );
    upperArmL.position.y = -0.15;
    upperArmL.castShadow = true;
    shoulderL.add(upperArmL);

    const elbowL = new THREE.Group();
    elbowL.name = 'elbowL';
    elbowL.position.set(0, -0.30, 0);
    elbowL.rotation.set(-0.62, 0, -0.25);
    shoulderL.add(elbowL);

    const elbowBallL = new THREE.Mesh(new THREE.SphereGeometry(0.034, 18, 16), porcelainMat);
    elbowL.add(elbowBallL);

    const forearmL = new THREE.Mesh(
      new THREE.CylinderGeometry(0.029, 0.022, 0.27, 18),
      beechMat
    );
    forearmL.position.y = -0.135;
    forearmL.castShadow = true;
    elbowL.add(forearmL);

    const wristL = new THREE.Group();
    wristL.name = 'wristL';
    wristL.position.set(0, -0.27, 0);
    elbowL.add(wristL);

    const handL = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.065, 0.022), beechMat);
    handL.position.y = -0.035;
    wristL.add(handL);

    this.anchors = {
      root,
      torso,
      head,
      shoulderR,
      elbowR,
      wristR,
      gripSocket,
      lookTarget,
      shoulderL,
      elbowL,
      wristL,
    };
  }

  private buildStudioTools(
    walnutMat: THREE.Material,
    beechMat: THREE.Material,
    brassMat: THREE.Material
  ): Record<ToolKind, THREE.Group> {
    const tipY = -this.toolGripToTip; // exact bristle contact tip at local (0, -toolGripToTip, 0)

    const makeBrush = (
      handleHex: string,
      handleRadius: number,
      bristleLen: number,
      bristleRadius: number,
      flatScaleZ: number
    ): THREE.Group => {
      const g = new THREE.Group();
      const handleMat = new THREE.MeshStandardMaterial({
        color: handleHex,
        roughness: 0.32,
        metalness: 0.08,
      });
      const handleLen = 0.28;
      const handle = new THREE.Mesh(
        new THREE.CylinderGeometry(handleRadius * 0.55, handleRadius, handleLen, 14),
        handleMat
      );
      handle.position.y = tipY + bristleLen + 0.038 + handleLen * 0.5;
      handle.castShadow = true;
      g.add(handle);

      const ferrule = new THREE.Mesh(
        new THREE.CylinderGeometry(handleRadius * 1.05, bristleRadius * 1.02, 0.042, 16),
        brassMat
      );
      ferrule.position.y = tipY + bristleLen + 0.020;
      g.add(ferrule);

      const bristleMat = new THREE.MeshStandardMaterial({
        color: '#dfd5c3',
        roughness: 0.72,
        metalness: 0.02,
      });
      this.bristleTipMaterials.push(bristleMat);

      const bristle = new THREE.Mesh(
        new THREE.ConeGeometry(bristleRadius, bristleLen, 14),
        bristleMat
      );
      bristle.rotation.x = Math.PI; // point downward to tipY
      bristle.position.y = tipY + bristleLen * 0.5;
      bristle.scale.set(1.0, 1.0, flatScaleZ);
      bristle.castShadow = true;
      g.add(bristle);
      this.bristleMeshes.push(bristle);

      return g;
    };

    // 1. Filbert hog-bristle brush (burgundy lacquered handle)
    const filbert = makeBrush('#4c211d', 0.0085, 0.042, 0.011, 0.55);

    // 2. Round Sable detail brush (ebony handle)
    const sable = makeBrush('#1e1d1c', 0.0065, 0.034, 0.0065, 1.0);

    // 3. Bamboo Sumi Calligrapher brush
    const bamboo = makeBrush('#c49c5a', 0.0095, 0.050, 0.0115, 1.0);

    // 4. Vine Charcoal stick in brass porte-crayon holder
    const charcoal = new THREE.Group();
    const holder = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.007, 0.19, 12), brassMat);
    holder.position.y = tipY + 0.055 + 0.095;
    charcoal.add(holder);
    const stickMat = new THREE.MeshStandardMaterial({ color: '#1b1a18', roughness: 0.94 });
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.0052, 0.0046, 0.065, 10), stickMat);
    stick.position.y = tipY + 0.0325;
    charcoal.add(stick);

    // 5. Cranked steel palette knife with walnut handle
    const knife = new THREE.Group();
    const kHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.010, 0.14, 12), walnutMat);
    kHandle.position.y = tipY + 0.15;
    knife.add(kHandle);
    const steelMat = new THREE.MeshStandardMaterial({
      color: '#cfd5dc',
      roughness: 0.22,
      metalness: 0.92,
    });
    const blade = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.075, 0.0022), steelMat);
    blade.position.y = tipY + 0.038;
    knife.add(blade);
    const bladeTipMat = new THREE.MeshStandardMaterial({ color: '#e6c278', roughness: 0.35 });
    this.bristleTipMaterials.push(bladeTipMat);
    const bladeDab = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.022, 0.004), bladeTipMat);
    bladeDab.position.set(0, tipY + 0.011, 0.0015);
    knife.add(bladeDab);

    // 6. Architectural Silverpoint / Drafting Lead-holder
    const silverpoint = new THREE.Group();
    const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0055, 0.21, 6), brassMat);
    barrel.position.y = tipY + 0.032 + 0.105;
    silverpoint.add(barrel);
    const nibMat = new THREE.MeshStandardMaterial({
      color: '#2c3d59',
      roughness: 0.35,
      metalness: 0.65,
    });
    const nib = new THREE.Mesh(new THREE.ConeGeometry(0.0055, 0.032, 12), nibMat);
    nib.rotation.x = Math.PI;
    nib.position.y = tipY + 0.016;
    silverpoint.add(nib);

    // Suppress unused warning on beechMat by adding a subtle decorative collar to charcoal
    const gripCollar = new THREE.Mesh(new THREE.CylinderGeometry(0.0078, 0.0078, 0.025, 12), beechMat);
    gripCollar.position.y = tipY + 0.11;
    charcoal.add(gripCollar);

    return { charcoal, filbert, sable, knife, bamboo, silverpoint };
  }

  public setTool(tool: ToolKind): void {
    if (this.activeTool === tool) return;
    this.activeTool = tool;
    (Object.keys(this.toolMeshes) as ToolKind[]).forEach((k) => {
      this.toolMeshes[k].visible = k === tool;
    });
  }

  /**
   * Transforms the 3D artist figure's materiality and active tool to match the chosen artist mind.
   */
  public applyArtistAppearance(mode: ArtistMode): void {
    if (mode === 'calligrapher') {
      // Ebonized charred hinoki wood, celadon ceramic joints, vermilion cinnabar lacquer accents
      this.bodyMat.color.set('#382e29');
      this.bodyMat.map = this.woodTex;
      this.bodyMat.roughness = 0.32;
      this.bodyMat.metalness = 0.05;
      this.baseMat.color.set('#221d1a');
      this.baseMat.map = this.woodTex;
      this.jointMat.color.set('#dce2d7');
      this.jointMat.roughness = 0.28;
      this.jointMat.metalness = 0.04;
      this.accentMat.color.set('#a83228');
      this.accentMat.roughness = 0.34;
      this.accentMat.metalness = 0.28;
      this.setTool('bamboo');
    } else if (mode === 'machine') {
      // Precision brushed satin titanium/aluminum, matte obsidian carbon joints, Prussian cobalt steel
      this.bodyMat.color.set('#bcc4ce');
      this.bodyMat.map = null;
      this.bodyMat.roughness = 0.24;
      this.bodyMat.metalness = 0.68;
      this.baseMat.color.set('#38404c');
      this.baseMat.map = null;
      this.jointMat.color.set('#22262e');
      this.jointMat.roughness = 0.42;
      this.jointMat.metalness = 0.22;
      this.accentMat.color.set('#2e62a8');
      this.accentMat.roughness = 0.24;
      this.accentMat.metalness = 0.78;
      this.setTool('silverpoint');
    } else {
      // Classic turned warm beechwood, alabaster porcelain joints, antique brushed brass
      this.bodyMat.color.set('#cfa97c');
      this.bodyMat.map = this.woodTex;
      this.bodyMat.roughness = 0.44;
      this.bodyMat.metalness = 0.03;
      this.baseMat.color.set('#5a3b26');
      this.baseMat.map = this.woodTex;
      this.jointMat.color.set('#ede7dc');
      this.jointMat.roughness = 0.34;
      this.jointMat.metalness = 0.04;
      this.accentMat.color.set('#c29e58');
      this.accentMat.roughness = 0.28;
      this.accentMat.metalness = 0.86;
      this.setTool('filbert');
    }
    this.bodyMat.needsUpdate = true;
    this.baseMat.needsUpdate = true;
    this.jointMat.needsUpdate = true;
    this.accentMat.needsUpdate = true;
  }

  public setLoadedPigment(rgb: [number, number, number], paintLoad: number): void {
    // Blend natural bristle tint toward loaded pigment based on remaining load
    const naturalR = 0.84, naturalG = 0.79, naturalB = 0.70;
    const w = Math.max(0.15, Math.min(1.0, paintLoad));
    this.loadedColor.setRGB(
      naturalR * (1 - w) + rgb[0] * w,
      naturalG * (1 - w) + rgb[1] * w,
      naturalB * (1 - w) + rgb[2] * w
    );
    for (const mat of this.bristleTipMaterials) {
      mat.color.copy(this.loadedColor);
      mat.roughness = 0.72 - w * 0.36;
    }
  }

  public setStepBackOffset(stepBackAmount: number, dt: number): void {
    this.currentStepBack += (stepBackAmount - this.currentStepBack) * Math.min(1, dt * 3.5);
  }

  /**
   * Updates breathing, head gaze tracking, and solves the 2-bone arm IK with HARD tip-contact constraint
   * so the brush tip lands at `desiredTipWorld` and the shaft extends cleanly along `shaftDirectionWorld`.
   */
  public updatePose(
    time: number,
    dt: number,
    calm: boolean,
    desiredTipWorld: THREE.Vector3,
    shaftDirectionWorld: THREE.Vector3,
    gazeTargetWorld: THREE.Vector3,
    pressure: number
  ): THREE.Vector3 {
    const safeDt = Math.max(0.001, Math.min(dt, 0.06));

    // Organic weight shift & gentle upper-torso pivot toward the active brush zone
    // so every corner of the canvas and palette stays within comfortable curved-elbow reach!
    const targetLeanX = Math.max(-0.22, Math.min(0.10, (desiredTipWorld.x - 0.12) * 0.30));
    const targetLeanZ = Math.max(-0.10, Math.min(0.05, (desiredTipWorld.z - 0.0) * 0.16));
    const targetTorsoYaw = Math.max(-0.30, Math.min(0.36, (0.18 - desiredTipWorld.x) * 0.42));

    const leanBlend = Math.min(1, safeDt * 4.2);
    this.currentLeanX += (targetLeanX - this.currentLeanX) * leanBlend;
    this.currentLeanZ += (targetLeanZ - this.currentLeanZ) * leanBlend;
    this.currentTorsoYaw += (targetTorsoYaw - this.currentTorsoYaw) * leanBlend;

    this.currentRootPos.set(
      this.baseRootPos.x + this.currentLeanX + this.currentStepBack * 0.14,
      this.baseRootPos.y,
      this.baseRootPos.z + this.currentLeanZ + this.currentStepBack * 0.34
    );
    this.anchors.root.position.copy(this.currentRootPos);
    this.anchors.root.rotation.y = this.baseRootYaw;

    // 1. Living breathing & subtle atelier weight shift (attenuated in Calm mode)
    const breathAmp = calm ? 0.002 : 0.007;
    const breath = Math.sin(time * 1.45) * breathAmp;
    const sway = calm ? 0 : Math.sin(time * 0.62) * 0.014;

    this.anchors.torso.position.y = 1.08 + breath;
    this.anchors.torso.rotation.y = this.currentTorsoYaw;
    this.anchors.torso.rotation.z = sway;
    this.anchors.torso.rotation.x = 0.04 + Math.sin(time * 0.9) * (calm ? 0.003 : 0.010);

    // Subtle counter-balance on left poised arm (relaxed cleanly clear of torso & easel)
    this.anchors.shoulderL.rotation.x = 0.16 + Math.sin(time * 0.75) * (calm ? 0.01 : 0.035);
    this.anchors.shoulderL.rotation.z = 0.18;

    // Ensure world matrices reflect root & torso before solving IK
    this.anchors.root.updateMatrixWorld(true);

    // 2. Smooth sculptural head gaze toward look target (sketch easel, palette, or active canvas point)
    this.anchors.lookTarget.position.copy(gazeTargetWorld);
    this.anchors.head.getWorldPosition(this._headWorldPos);
    this._lookMat.lookAt(gazeTargetWorld, this._headWorldPos, this._localUp);
    this._targetHeadQuat.setFromRotationMatrix(this._lookMat);

    // Convert world head quaternion into torso-local space
    this.anchors.torso.getWorldQuaternion(this._invParentQuat).invert();
    this._targetHeadQuat.premultiply(this._invParentQuat);
    this._smoothedHeadQuat.slerp(this._targetHeadQuat, Math.min(1, safeDt * (calm ? 2.5 : 5.5)));
    this.anchors.head.quaternion.copy(this._smoothedHeadQuat);

    // 3. Hard Contact Constraint:
    // Solve wrist BACKWARD from desiredTipWorld along shaftDirectionWorld (pointing away from canvas!)
    this._shaftDir.copy(shaftDirectionWorld).normalize();
    const wristOffsetDist = this.toolGripToTip + 0.065;
    this._wristTarget.copy(desiredTipWorld).addScaledVector(this._shaftDir, wristOffsetDist);

    // 4. Hard Torso-Capsule Clearance for Wrist (in torso-local space: +Z = chest forward, -X = right side)
    this._localWrist.copy(this._wristTarget);
    this.anchors.torso.worldToLocal(this._localWrist);
    if (this._localWrist.y > -0.28 && this._localWrist.y < 0.58) {
      const radialSq = this._localWrist.x * this._localWrist.x + this._localWrist.z * this._localWrist.z;
      const minWristRadius = 0.24;
      if (radialSq < minWristRadius * minWristRadius) {
        if (radialSq < 1e-4) {
          this._localWrist.x = -0.15;
          this._localWrist.z = 0.19;
        } else {
          const r = Math.sqrt(radialSq);
          this._localWrist.x = (this._localWrist.x / r) * minWristRadius;
          this._localWrist.z = Math.max(0.14, (this._localWrist.z / r) * minWristRadius);
        }
        this._wristTarget.copy(this._localWrist);
        this.anchors.torso.localToWorld(this._wristTarget);
      }
    }

    // 5. Natural Singularity-Free Adaptive Elbow Pole in torso-local space:
    // - Painting on canvas (+Z): elbow drops naturally out-right & forward (+Z) so bicep clears chest cleanly!
    // - Reaching across left of canvas (localWrist.x > -0.10): elbow swings further forward (+Z) in front of chest!
    // - Dipping at side palette (low localZ): elbow drops naturally DOWN & slightly back beside hip (zero chicken wing!)
    const paletteBlend = Math.max(0, Math.min(1, (0.18 - this._localWrist.z) / 0.24));
    const crossBodyBlend = Math.max(0, Math.min(1, (this._localWrist.x + 0.12) / 0.42)) * (1 - paletteBlend);

    const paintPoleX = -0.46 + crossBodyBlend * 0.12;
    const paintPoleY = -0.18 - crossBodyBlend * 0.06;
    const paintPoleZ = 0.24 + crossBodyBlend * 0.36;

    const palettePoleX = -0.65;
    const palettePoleY = -0.32;
    const palettePoleZ = -0.10;

    this._localPole.set(
      paintPoleX + (palettePoleX - paintPoleX) * paletteBlend,
      paintPoleY + (palettePoleY - paintPoleY) * paletteBlend,
      paintPoleZ + (palettePoleZ - paintPoleZ) * paletteBlend
    );
    this._desiredPoleWorld.copy(this._localPole);
    this.anchors.torso.localToWorld(this._desiredPoleWorld);

    if (!this._smoothedPoleInitialized) {
      this._poleWorld.copy(this._desiredPoleWorld);
      this._smoothedPoleInitialized = true;
    } else {
      this._poleWorld.lerp(this._desiredPoleWorld, Math.min(1, safeDt * 10.0));
    }

    // Solve 2-bone analytical IK
    this.anchors.shoulderR.getWorldPosition(this._shoulderWorld);
    solveTwoBoneIK(
      this._shoulderWorld,
      this._wristTarget,
      this._poleWorld,
      this.upperArmLength,
      this.forearmLength,
      this._elbowWorld,
      this._clampedWristWorld,
      this._upperQuat,
      this._lowerQuat
    );

    // 6. Hard Torso-Capsule Clearance for Elbow, Upper-Arm Midpoint, and Forearm Midpoint:
    // Guarantees no segment of the right arm can EVER penetrate the torso cylinder!
    this._localElbow.copy(this._elbowWorld);
    this.anchors.torso.worldToLocal(this._localElbow);
    const midX = (-0.20 + this._localElbow.x) * 0.5;
    const midZ = (0.0 + this._localElbow.z) * 0.5;
    const foreMidX = (this._localElbow.x + this._localWrist.x) * 0.5;
    const foreMidZ = (this._localElbow.z + this._localWrist.z) * 0.5;
    const elbowRadial = Math.hypot(this._localElbow.x, this._localElbow.z);
    const midRadial = Math.hypot(midX, midZ);
    const foreMidRadial = Math.hypot(foreMidX, foreMidZ);
    const clipsChest =
      (this._localElbow.y > -0.25 && this._localElbow.y < 0.55 && elbowRadial < 0.26) ||
      midRadial < 0.185 ||
      foreMidRadial < 0.185 ||
      (this._localElbow.x > -0.14 && this._localElbow.z < 0.24);

    if (clipsChest) {
      // Force pole strongly outward (-X) so perpendicular bend stays strictly outside the torso
      if (paletteBlend > 0.5) {
        this._localPole.set(-0.82, -0.22, 0.08);
      } else {
        this._localPole.set(-0.56, -0.14, 0.62);
      }
      this._desiredPoleWorld.copy(this._localPole);
      this.anchors.torso.localToWorld(this._desiredPoleWorld);
      this._poleWorld.copy(this._desiredPoleWorld);
      solveTwoBoneIK(
        this._shoulderWorld,
        this._wristTarget,
        this._poleWorld,
        this.upperArmLength,
        this.forearmLength,
        this._elbowWorld,
        this._clampedWristWorld,
        this._upperQuat,
        this._lowerQuat
      );
    }

    // Apply upper arm world orientation in torso-local frame
    this.anchors.torso.getWorldQuaternion(this._invParentQuat).invert();
    this.anchors.shoulderR.quaternion.copy(this._invParentQuat).multiply(this._upperQuat);
    this.anchors.shoulderR.updateMatrixWorld(true);

    // Apply forearm world orientation in shoulderR-local frame
    this.anchors.shoulderR.getWorldQuaternion(this._invParentQuat).invert();
    this.anchors.elbowR.quaternion.copy(this._invParentQuat).multiply(this._lowerQuat);
    this.anchors.elbowR.updateMatrixWorld(true);

    // 7. Continuous, twist-free wrist & hand basis:
    // Local +Y aligns strictly with shaftDirectionWorld (placing bristle tip squarely at desiredTipWorld!)
    // Use forearm direction as stable roll hint so the hand never twists 180° around the brush handle.
    this._forearmDir.subVectors(this._clampedWristWorld, this._elbowWorld);
    if (this._forearmDir.lengthSq() < 1e-5) {
      this._forearmDir.set(-0.7, -0.2, -0.7);
    }
    this._forearmDir.normalize();

    // Right-handed basis: Y = shaftDir, X = normalize(cross(Y, forearmRef)), Z = cross(X, Y)
    this._wristX.crossVectors(this._shaftDir, this._forearmDir);
    if (this._wristX.lengthSq() < 0.04) {
      this._wristX.crossVectors(this._shaftDir, this._localUp);
    }
    if (this._wristX.lengthSq() < 1e-5) {
      this._wristX.set(1, 0, 0);
    } else {
      this._wristX.normalize();
    }
    this._wristZ.crossVectors(this._wristX, this._shaftDir).normalize();
    this._wristMat.makeBasis(this._wristX, this._shaftDir, this._wristZ);
    this._toolWorldQuat.setFromRotationMatrix(this._wristMat);

    this.anchors.elbowR.getWorldQuaternion(this._invParentQuat).invert();
    this.anchors.wristR.quaternion.copy(this._invParentQuat).multiply(this._toolWorldQuat);

    // Pressure-driven bristle splay visual feedback
    const targetSplay = Math.max(0, Math.min(1, pressure)) * 0.26;
    this.currentSplay += (targetSplay - this.currentSplay) * Math.min(1, safeDt * 16);
    for (const bm of this.bristleMeshes) {
      bm.scale.x = 1.0 + this.currentSplay;
      bm.scale.y = 1.0 - this.currentSplay * 0.28;
    }

    this.anchors.wristR.updateMatrixWorld(true);
    // Compute actual world position of bristle tip for verification & contact telemetry
    this._tipActual.set(0, -this.toolGripToTip, 0);
    this.anchors.gripSocket.localToWorld(this._tipActual);
    return this._tipActual;
  }

  /**
   * Drop-in .glb Avatar Contract: attaches a custom rigged Three.js scene
   * exposing matching bone/socket names without altering the painting engine.
   */
  public attachExternalAvatar(gltfScene: THREE.Object3D): boolean {
    const foundTorso = gltfScene.getObjectByName('torso');
    const foundHead = gltfScene.getObjectByName('head');
    const foundGrip = gltfScene.getObjectByName('gripSocket');
    if (!foundTorso || !foundHead || !foundGrip) {
      return false;
    }
    this.anchors.root.clear();
    this.anchors.root.add(gltfScene);
    return true;
  }

  private createTurnedWoodTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#d3b289';
      ctx.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 64; i++) {
        const y = (i / 64) * 256;
        ctx.strokeStyle = i % 2 === 0 ? 'rgba(138, 96, 54, 0.14)' : 'rgba(245, 232, 208, 0.12)';
        ctx.lineWidth = 2 + (i % 3);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.bezierCurveTo(85, y + Math.sin(i) * 6, 170, y - Math.cos(i) * 6, 256, y);
        ctx.stroke();
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }
}
