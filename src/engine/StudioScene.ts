import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import type { ArtistMode, CameraPreset, PigmentId } from '../types';
import { STUDIO_PIGMENTS } from '../types';
import type { PaintEngine } from '../paint/PaintEngine';

export interface CameraPose {
  position: THREE.Vector3;
  target: THREE.Vector3;
}

const CAMERA_PRESETS: Record<CameraPreset, CameraPose> = {
  studio: {
    position: new THREE.Vector3(-0.08, 1.44, 1.98),
    target: new THREE.Vector3(-0.02, 1.26, -0.14),
  },
  overShoulder: {
    position: new THREE.Vector3(0.04, 1.56, 0.86),
    target: new THREE.Vector3(-0.22, 1.35, -0.22),
  },
  macro: {
    position: new THREE.Vector3(-0.06, 1.40, 0.36),
    target: new THREE.Vector3(-0.22, 1.37, -0.24),
  },
  palette: {
    position: new THREE.Vector3(1.12, 1.28, 0.88),
    target: new THREE.Vector3(0.82, 0.92, 0.14),
  },
  reveal: {
    position: new THREE.Vector3(-0.04, 1.37, 1.32),
    target: new THREE.Vector3(-0.04, 1.36, -0.22),
  },
};

export class StudioScene {
  public readonly scene: THREE.Scene;
  public readonly camera: THREE.PerspectiveCamera;
  public readonly controls: OrbitControls;

  public readonly canvasMesh: THREE.Mesh;
  public readonly canvasWidth = 0.72;
  public readonly canvasHeight = 0.90;
  private easelGroup: THREE.Group;
  private easelBaseRotY = 0.08;

  private sketchBoardMesh: THREE.Mesh;
  private sketchTexture: THREE.CanvasTexture;
  public readonly sketchWorldCenter = new THREE.Vector3(-0.92, 1.24, 0.04);

  // Palette & studio props
  private paletteGroup: THREE.Group;
  private paletteMixCanvas: HTMLCanvasElement;
  private paletteMixCtx: CanvasRenderingContext2D | null;
  private paletteMixTexture: THREE.CanvasTexture;
  private pigmentPositions: Record<PigmentId, THREE.Vector3>;
  private mixWellWorldPos = new THREE.Vector3(0.80, 0.88, 0.16);
  private rinseWorldPos = new THREE.Vector3(1.02, 0.96, 0.04);
  private ragWorldPos = new THREE.Vector3(0.98, 0.88, 0.25);

  private inkstoneMesh: THREE.Group;
  private draftingDividersMesh: THREE.Group;
  private pigmentMoundsGroup: THREE.Group;

  // Lighting, room materiality & per-artist architectural backdrops
  private sunLight: THREE.DirectionalLight;
  private fillLight: THREE.DirectionalLight;
  private hemiLight: THREE.HemisphereLight;
  private lightShaftGroup: THREE.Group;
  private dustPoints: THREE.Points;
  private dustPositions: Float32Array;
  private dustSpeeds: Float32Array;
  private windowPaneMat: THREE.MeshBasicMaterial;
  private floorMat!: THREE.MeshStandardMaterial;
  private wallMat!: THREE.MeshStandardMaterial;
  private trimMat!: THREE.MeshStandardMaterial;
  private beamMat!: THREE.MeshBasicMaterial;
  private easelWoodMat!: THREE.MeshStandardMaterial;
  private easelDarkMat!: THREE.MeshStandardMaterial;
  private painterRoomGroup = new THREE.Group();
  private calligrapherRoomGroup = new THREE.Group();
  private machineRoomGroup = new THREE.Group();

  // Camera transition state
  private activePreset: CameraPreset = 'studio';
  private camTransitioning = false;
  private desiredCamPos = CAMERA_PRESETS.studio.position.clone();
  private desiredCamTarget = CAMERA_PRESETS.studio.target.clone();
  private userOrbiting = false;
  private revealTurn = 0;
  private targetRevealTurn = 0;

  private _tmpV = new THREE.Vector3();
  private _tmpN = new THREE.Vector3();
  private _tmpQ = new THREE.Quaternion();

  constructor(
    renderer: THREE.WebGLRenderer,
    paintEngine: PaintEngine,
    isMobile: boolean
  ) {
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color('#cfc6b8');
    this.scene.fog = new THREE.Fog('#d4cbbe', 4.5, 11.5);

    this.camera = new THREE.PerspectiveCamera(
      isMobile ? 52 : 38,
      window.innerWidth / Math.max(window.innerHeight, 1),
      0.08,
      25
    );
    this.camera.position.copy(CAMERA_PRESETS.studio.position);
    if (isMobile) {
      this.camera.position.set(-0.16, 1.38, 2.52);
    }

    this.controls = new OrbitControls(this.camera, renderer.domElement);
    this.controls.target.copy(CAMERA_PRESETS.studio.target);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.065;
    this.controls.maxDistance = 3.6;
    this.controls.minDistance = 0.35;
    this.controls.maxPolarAngle = Math.PI * 0.56;
    this.controls.minPolarAngle = Math.PI * 0.18;
    this.controls.minAzimuthAngle = -Math.PI * 0.42;
    this.controls.maxAzimuthAngle = Math.PI * 0.48;
    this.controls.addEventListener('start', () => {
      this.userOrbiting = true;
      this.camTransitioning = false;
    });
    this.controls.addEventListener('end', () => {
      this.userOrbiting = false;
    });
    this.controls.update();

    // =========================================================================
    // 1. STUDIO LIGHTING (Warm raking north-window sunlight + cool sky fill)
    // =========================================================================
    this.hemiLight = new THREE.HemisphereLight('#f5eee2', '#7a6855', 0.78);
    this.scene.add(this.hemiLight);

    this.sunLight = new THREE.DirectionalLight('#fff0d1', 2.45);
    this.sunLight.position.set(-3.2, 2.55, 1.55);
    this.sunLight.castShadow = true;
    this.sunLight.shadow.mapSize.set(1024, 1024);
    this.sunLight.shadow.camera.near = 0.5;
    this.sunLight.shadow.camera.far = 9.0;
    this.sunLight.shadow.camera.left = -2.2;
    this.sunLight.shadow.camera.right = 2.2;
    this.sunLight.shadow.camera.top = 2.4;
    this.sunLight.shadow.camera.bottom = -1.6;
    this.sunLight.shadow.bias = -0.0006;
    this.sunLight.shadow.normalBias = 0.02;
    this.scene.add(this.sunLight);

    this.fillLight = new THREE.DirectionalLight('#cfe0f5', 0.78);
    this.fillLight.position.set(2.2, 1.8, 2.4);
    this.scene.add(this.fillLight);

    // =========================================================================
    // 2. SUNLIT ATELIER ARCHITECTURE (Oak planks, lime plaster, mullioned window)
    // =========================================================================
    this.windowPaneMat = new THREE.MeshBasicMaterial({ color: '#fbf4e4' });
    this.lightShaftGroup = new THREE.Group();
    this.buildStudioArchitecture();
    this.scene.add(this.lightShaftGroup);

    // Drifting sunlit dust motes suspended in the window beam (soft circular glow sprites!)
    const dustCount = isMobile ? 55 : 110;
    this.dustPositions = new Float32Array(dustCount * 3);
    this.dustSpeeds = new Float32Array(dustCount * 3);
    for (let i = 0; i < dustCount; i++) {
      this.dustPositions[i * 3 + 0] = -1.75 + Math.random() * 2.9;
      this.dustPositions[i * 3 + 1] = 0.45 + Math.random() * 2.15;
      this.dustPositions[i * 3 + 2] = -0.95 + Math.random() * 1.95;
      this.dustSpeeds[i * 3 + 0] = (Math.random() - 0.5) * 0.014;
      this.dustSpeeds[i * 3 + 1] = 0.004 + Math.random() * 0.010;
      this.dustSpeeds[i * 3 + 2] = (Math.random() - 0.5) * 0.012;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute('position', new THREE.BufferAttribute(this.dustPositions, 3));
    const dustMat = new THREE.PointsMaterial({
      color: '#fff2cc',
      map: this.createSoftDustTexture(),
      size: 0.022,
      transparent: true,
      opacity: 0.42,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    this.dustPoints = new THREE.Points(dustGeo, dustMat);
    this.scene.add(this.dustPoints);

    // =========================================================================
    // 3. HERO BEECHWOOD H-FRAME EASEL & STRETCHED CANVAS
    // =========================================================================
    this.easelGroup = new THREE.Group();
    this.easelGroup.position.set(-0.22, 0.0, -0.28);
    this.easelGroup.rotation.y = this.easelBaseRotY;
    this.scene.add(this.easelGroup);

    this.canvasMesh = this.buildHeroEasel(paintEngine.surfaceMaterial);

    // =========================================================================
    // 4. VISITOR REFERENCE SKETCH EASEL / CLIPBOARD
    // =========================================================================
    const initSketch = document.createElement('canvas');
    initSketch.width = 512;
    initSketch.height = 640;
    const sctx = initSketch.getContext('2d');
    if (sctx) {
      sctx.fillStyle = '#f6f2e8';
      sctx.fillRect(0, 0, 512, 640);
    }
    this.sketchTexture = new THREE.CanvasTexture(initSketch);
    this.sketchTexture.colorSpace = THREE.SRGBColorSpace;
    this.sketchBoardMesh = this.buildReferenceSketchEasel(this.sketchTexture);

    // =========================================================================
    // 5. STUDIO TABORET, WALNUT PALETTE, LIVE MIXING WELL & PROPS
    // =========================================================================
    this.paletteMixCanvas = document.createElement('canvas');
    this.paletteMixCanvas.width = 256;
    this.paletteMixCanvas.height = 256;
    this.paletteMixCtx = this.paletteMixCanvas.getContext('2d');
    this.paletteMixTexture = new THREE.CanvasTexture(this.paletteMixCanvas);
    this.paletteMixTexture.colorSpace = THREE.SRGBColorSpace;

    this.paletteGroup = new THREE.Group();
    this.pigmentMoundsGroup = new THREE.Group();
    this.inkstoneMesh = new THREE.Group();
    this.draftingDividersMesh = new THREE.Group();
    this.pigmentPositions = {} as Record<PigmentId, THREE.Vector3>;

    this.buildTaboretAndPalette();
    this.resetPaletteMixingWell();

    // Sync initial lighting to PaintEngine canvas shader
    this.applyArtistAtmosphere('painter', paintEngine);
  }

  private buildStudioArchitecture(): void {
    // Aged oak plank floor (dynamically tinted per room)
    const floorTex = this.createOakFloorTexture();
    const floorMat = new THREE.MeshStandardMaterial({
      color: '#ffffff',
      map: floorTex,
      roughness: 0.64,
      metalness: 0.04,
    });
    this.floorMat = floorMat;
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(8.0, 8.0), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Lime-plaster walls (dynamically tinted per room)
    const plasterTex = this.createLimePlasterTexture();
    const wallMat = new THREE.MeshStandardMaterial({
      color: '#e5ddd0',
      map: plasterTex,
      roughness: 0.90,
      metalness: 0.01,
    });
    this.wallMat = wallMat;

    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(8.0, 4.8), wallMat);
    backWall.position.set(0, 2.4, -1.55);
    backWall.receiveShadow = true;
    this.scene.add(backWall);

    const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(8.0, 4.8), wallMat);
    rightWall.position.set(2.45, 2.4, 0.6);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.receiveShadow = true;
    this.scene.add(rightWall);

    // Architectural wooden baseboard moulding along back wall
    const trimMat = new THREE.MeshStandardMaterial({ color: '#6b4f39', roughness: 0.58 });
    this.trimMat = trimMat;
    const baseboard = new THREE.Mesh(new THREE.BoxGeometry(8.0, 0.14, 0.04), trimMat);
    baseboard.position.set(0, 0.07, -1.53);
    baseboard.receiveShadow = true;
    this.scene.add(baseboard);

    // Tall North-Facing Mullioned Studio Window on Left Wall (x = -2.15)
    const leftWallGroup = new THREE.Group();
    leftWallGroup.position.set(-2.15, 0, 0);
    this.scene.add(leftWallGroup);

    // Wall segments framing the tall studio window opening (y: 0.65..3.3, z: -0.95..1.15)
    const lowWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.68, 7.6), wallMat);
    lowWall.position.set(0, 0.34, 0.2);
    lowWall.receiveShadow = true;
    leftWallGroup.add(lowWall);

    const topWall = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.3, 7.6), wallMat);
    topWall.position.set(0, 3.95, 0.2);
    leftWallGroup.add(topWall);

    const rearPillar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.65, 2.6), wallMat);
    rearPillar.position.set(0, 1.98, -2.25);
    leftWallGroup.add(rearPillar);

    const frontPillar = new THREE.Mesh(new THREE.BoxGeometry(0.14, 2.65, 2.8), wallMat);
    frontPillar.position.set(0, 1.98, 2.55);
    leftWallGroup.add(frontPillar);

    // Glowing north daylight window pane
    const windowGlass = new THREE.Mesh(new THREE.PlaneGeometry(2.15, 2.65), this.windowPaneMat);
    windowGlass.rotation.y = Math.PI / 2;
    windowGlass.position.set(-0.08, 1.98, 0.10);
    leftWallGroup.add(windowGlass);

    // Dark bronze mullion grid
    const mullionMat = new THREE.MeshStandardMaterial({
      color: '#2c2926',
      roughness: 0.45,
      metalness: 0.42,
    });
    for (const mz of [-0.95, -0.25, 0.45, 1.15]) {
      const vBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 2.68, 0.038), mullionMat);
      vBar.position.set(0.0, 1.98, mz);
      vBar.castShadow = true;
      leftWallGroup.add(vBar);
    }
    for (const my of [0.68, 1.55, 2.42, 3.28]) {
      const hBar = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.038, 2.15), mullionMat);
      hBar.position.set(0.0, my, 0.10);
      hBar.castShadow = true;
      leftWallGroup.add(hBar);
    }

    // Subtle volumetric sunlit beam planes slanting across the studio
    const beamMat = new THREE.MeshBasicMaterial({
      color: '#fff1cc',
      transparent: true,
      opacity: 0.042,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    this.beamMat = beamMat;
    for (let i = 0; i < 3; i++) {
      const beam = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.85), beamMat);
      beam.position.set(-0.65 + i * 0.22, 1.55 - i * 0.12, -0.35 + i * 0.34);
      beam.rotation.y = 0.28;
      beam.rotation.z = -0.52;
      this.lightShaftGroup.add(beam);
    }

    // =========================================================================
    // ROOM 1: THE PAINTER — Parisian Sunlit Oil Atelier (leaning spare canvases)
    // =========================================================================
    const spareLinenMat = new THREE.MeshStandardMaterial({ color: '#ede6d8', roughness: 0.88 });
    const stretcherWood = new THREE.MeshStandardMaterial({ color: '#b48a5c', roughness: 0.62 });
    const leaning1 = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.86, 0.032), [
      stretcherWood, stretcherWood, stretcherWood, stretcherWood, spareLinenMat, stretcherWood,
    ]);
    leaning1.position.set(-1.35, 0.43, -1.42);
    leaning1.rotation.set(-0.14, 0.12, 0);
    leaning1.castShadow = true;
    leaning1.receiveShadow = true;
    this.painterRoomGroup.add(leaning1);

    const leaning2 = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.68, 0.028), [
      stretcherWood, stretcherWood, stretcherWood, stretcherWood, spareLinenMat, stretcherWood,
    ]);
    leaning2.position.set(-1.26, 0.34, -1.34);
    leaning2.rotation.set(-0.17, 0.22, 0);
    leaning2.castShadow = true;
    this.painterRoomGroup.add(leaning2);
    this.scene.add(this.painterRoomGroup);

    // =========================================================================
    // ROOM 2: THE CALLIGRAPHER — Kyoto Shoji Lattice & Kakejiku Ink Pavilion
    // =========================================================================
    const cedarMat = new THREE.MeshStandardMaterial({ color: '#3b2e25', roughness: 0.56 });
    const washiMat = new THREE.MeshStandardMaterial({
      color: '#f3efe3',
      emissive: '#dfd8c4',
      emissiveIntensity: 0.18,
      roughness: 0.92,
    });
    const shojiW = 3.2;
    const shojiH = 2.45;
    const shojiPanel = new THREE.Mesh(new THREE.PlaneGeometry(shojiW, shojiH), washiMat);
    shojiPanel.position.set(0.15, 1.38, -1.50);
    shojiPanel.receiveShadow = true;
    this.calligrapherRoomGroup.add(shojiPanel);

    // Outer cedar frame + fine kumiko wooden lattice grid
    const topRail = new THREE.Mesh(new THREE.BoxGeometry(shojiW + 0.08, 0.055, 0.045), cedarMat);
    topRail.position.set(0.15, 1.38 + shojiH / 2, -1.49);
    this.calligrapherRoomGroup.add(topRail);
    const botRail = topRail.clone();
    botRail.position.y = 1.38 - shojiH / 2;
    this.calligrapherRoomGroup.add(botRail);

    for (let i = 0; i <= 8; i++) {
      const x = 0.15 - shojiW / 2 + (i / 8) * shojiW;
      const thick = i === 0 || i === 4 || i === 8 ? 0.042 : 0.016;
      const vBar = new THREE.Mesh(new THREE.BoxGeometry(thick, shojiH, 0.028), cedarMat);
      vBar.position.set(x, 1.38, -1.49);
      this.calligrapherRoomGroup.add(vBar);
    }
    for (let j = 1; j < 6; j++) {
      const y = 1.38 - shojiH / 2 + (j / 6) * shojiH;
      const hBar = new THREE.Mesh(new THREE.BoxGeometry(shojiW, 0.016, 0.024), cedarMat);
      hBar.position.set(0.15, y, -1.49);
      this.calligrapherRoomGroup.add(hBar);
    }

    // Hanging Kakejiku silk scroll + vermilion seal accent on left backdrop
    const scrollSilkMat = new THREE.MeshStandardMaterial({ color: '#6b6f63', roughness: 0.86 });
    const scrollMount = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.24, 0.014), scrollSilkMat);
    scrollMount.position.set(-1.35, 1.62, -1.48);
    this.calligrapherRoomGroup.add(scrollMount);
    const scrollPaper = new THREE.Mesh(new THREE.PlaneGeometry(0.32, 0.88), washiMat);
    scrollPaper.position.set(-1.35, 1.64, -1.47);
    this.calligrapherRoomGroup.add(scrollPaper);
    const scrollRodTop = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.48, 12), cedarMat);
    scrollRodTop.rotation.z = Math.PI / 2;
    scrollRodTop.position.set(-1.35, 2.24, -1.47);
    this.calligrapherRoomGroup.add(scrollRodTop);
    const scrollRodBot = scrollRodTop.clone();
    scrollRodBot.position.y = 1.0;
    this.calligrapherRoomGroup.add(scrollRodBot);
    const cinnabarSeal = new THREE.Mesh(
      new THREE.PlaneGeometry(0.052, 0.052),
      new THREE.MeshBasicMaterial({ color: '#b43528' })
    );
    cinnabarSeal.position.set(-1.42, 1.32, -1.468);
    this.calligrapherRoomGroup.add(cinnabarSeal);

    this.calligrapherRoomGroup.visible = false;
    this.scene.add(this.calligrapherRoomGroup);

    // =========================================================================
    // ROOM 3: THE MACHINE — Bauhaus Blueprint & Architectural Drafting Lab
    // =========================================================================
    const blueprintTex = this.createBlueprintWallTexture();
    const blueprintMat = new THREE.MeshStandardMaterial({
      map: blueprintTex,
      roughness: 0.72,
      metalness: 0.05,
    });
    const aluMat = new THREE.MeshStandardMaterial({
      color: '#aeb7c2',
      roughness: 0.28,
      metalness: 0.78,
    });
    const bpW = 2.65;
    const bpH = 1.62;
    const bpBoard = new THREE.Mesh(new THREE.PlaneGeometry(bpW, bpH), blueprintMat);
    bpBoard.position.set(0.16, 1.62, -1.50);
    this.machineRoomGroup.add(bpBoard);

    const frameT = 0.032;
    const topF = new THREE.Mesh(new THREE.BoxGeometry(bpW + frameT * 2, frameT, 0.036), aluMat);
    topF.position.set(0.16, 1.62 + bpH / 2 + frameT / 2, -1.495);
    this.machineRoomGroup.add(topF);
    const botF = topF.clone();
    botF.position.y = 1.62 - bpH / 2 - frameT / 2;
    this.machineRoomGroup.add(botF);
    const leftF = new THREE.Mesh(new THREE.BoxGeometry(frameT, bpH, 0.036), aluMat);
    leftF.position.set(0.16 - bpW / 2 - frameT / 2, 1.62, -1.495);
    this.machineRoomGroup.add(leftF);
    const rightF = leftF.clone();
    rightF.position.x = 0.16 + bpW / 2 + frameT / 2;
    this.machineRoomGroup.add(rightF);

    // Sleek architectural horizontal datum rail across the back wall
    const datumRail = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.022, 0.024), aluMat);
    datumRail.position.set(0, 0.72, -1.52);
    this.machineRoomGroup.add(datumRail);

    this.machineRoomGroup.visible = false;
    this.scene.add(this.machineRoomGroup);
  }

  private createBlueprintWallTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 320;
    const ctx = c.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#1b3559';
      ctx.fillRect(0, 0, 512, 320);
      // Technical drafting grid
      ctx.strokeStyle = 'rgba(182, 212, 248, 0.16)';
      ctx.lineWidth = 1;
      for (let x = 0; x <= 512; x += 16) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, 320);
        ctx.stroke();
      }
      for (let y = 0; y <= 320; y += 16) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(512, y);
        ctx.stroke();
      }
      // Architectural compass circles, golden-ratio rectangles & sightlines
      ctx.strokeStyle = 'rgba(225, 240, 255, 0.42)';
      ctx.lineWidth = 1.4;
      ctx.strokeRect(24, 24, 464, 272);
      ctx.beginPath();
      ctx.arc(165, 160, 86, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(348, 160, 62, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(24, 160);
      ctx.lineTo(488, 160);
      ctx.moveTo(165, 24);
      ctx.lineTo(165, 296);
      ctx.moveTo(348, 24);
      ctx.lineTo(348, 296);
      ctx.stroke();
      // Subtle isometric elevation lines
      ctx.strokeStyle = 'rgba(225, 240, 255, 0.28)';
      ctx.beginPath();
      ctx.moveTo(79, 246);
      ctx.lineTo(251, 74);
      ctx.moveTo(286, 222);
      ctx.lineTo(410, 98);
      ctx.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private buildHeroEasel(canvasMaterial: THREE.Material): THREE.Mesh {
    const beechMat = new THREE.MeshStandardMaterial({
      color: '#be915f',
      roughness: 0.52,
      metalness: 0.03,
    });
    const darkBeechMat = new THREE.MeshStandardMaterial({
      color: '#9b7146',
      roughness: 0.58,
    });
    this.easelWoodMat = beechMat;
    this.easelDarkMat = darkBeechMat;
    const brassMat = new THREE.MeshStandardMaterial({
      color: '#c49d56',
      roughness: 0.28,
      metalness: 0.85,
    });

    // H-Frame heavy floor base runners
    const runnerGeo = new THREE.BoxGeometry(0.065, 0.055, 0.72);
    const leftRunner = new THREE.Mesh(runnerGeo, beechMat);
    leftRunner.position.set(-0.31, 0.028, 0.02);
    leftRunner.castShadow = true;
    leftRunner.receiveShadow = true;
    this.easelGroup.add(leftRunner);

    const rightRunner = leftRunner.clone();
    rightRunner.position.x = 0.31;
    this.easelGroup.add(rightRunner);

    // Crossbars connecting runners
    const crossGeo = new THREE.BoxGeometry(0.68, 0.05, 0.065);
    const frontCross = new THREE.Mesh(crossGeo, darkBeechMat);
    frontCross.position.set(0, 0.05, 0.26);
    frontCross.castShadow = true;
    this.easelGroup.add(frontCross);

    const rearCross = frontCross.clone();
    rearCross.position.z = -0.26;
    this.easelGroup.add(rearCross);

    // Tilted H-Frame Mast Assembly (-7 degrees tilt back)
    const mastGroup = new THREE.Group();
    mastGroup.position.set(0, 0.05, 0.06);
    mastGroup.rotation.x = -0.115;
    this.easelGroup.add(mastGroup);

    // Twin vertical masts + central ratchet column
    const sideMastGeo = new THREE.BoxGeometry(0.05, 1.98, 0.045);
    const mastL = new THREE.Mesh(sideMastGeo, beechMat);
    mastL.position.set(-0.27, 0.99, -0.02);
    mastL.castShadow = true;
    mastGroup.add(mastL);

    const mastR = mastL.clone();
    mastR.position.x = 0.27;
    mastGroup.add(mastR);

    const centerMast = new THREE.Mesh(new THREE.BoxGeometry(0.068, 2.08, 0.048), darkBeechMat);
    centerMast.position.set(0, 1.04, -0.03);
    centerMast.castShadow = true;
    mastGroup.add(centerMast);

    // Horizontal mast braces
    for (const by of [0.36, 0.82, 1.88]) {
      const brace = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.045, 0.042), beechMat);
      brace.position.set(0, by, -0.02);
      brace.castShadow = true;
      mastGroup.add(brace);
    }

    // Rear angled support strut (tilts backward away from canvas so it NEVER clips the canvas!)
    const rearStrut = new THREE.Mesh(new THREE.BoxGeometry(0.048, 1.56, 0.045), darkBeechMat);
    rearStrut.position.set(0, 0.74, -0.34);
    rearStrut.rotation.x = -0.32;
    rearStrut.castShadow = true;
    this.easelGroup.add(rearStrut);

    // Sculpted canvas shelf / ledge tray
    const shelf = new THREE.Mesh(new THREE.BoxGeometry(0.80, 0.042, 0.095), beechMat);
    shelf.position.set(0, 0.855, 0.036);
    shelf.castShadow = true;
    shelf.receiveShadow = true;
    mastGroup.add(shelf);

    // Upper canvas clamp + brass wing-nut hardware
    const topClamp = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.042, 0.072), darkBeechMat);
    topClamp.position.set(0, 1.795, 0.025);
    mastGroup.add(topClamp);

    for (const bx of [-0.27, 0.27]) {
      const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.06, 12), brassMat);
      bolt.rotation.x = Math.PI / 2;
      bolt.position.set(bx, 0.855, 0.045);
      mastGroup.add(bolt);
    }

    // Stretched 4:5 Linen Canvas resting squarely on the ledge!
    // Center Y on mastGroup = 0.855 + 0.021 + 0.90/2 = 1.326
    const stretcherDepth = 0.032;
    const edgeMat = new THREE.MeshStandardMaterial({
      color: '#e6dfd0',
      roughness: 0.88,
    });
    const backingBox = new THREE.Mesh(
      new THREE.BoxGeometry(this.canvasWidth, this.canvasHeight, stretcherDepth),
      edgeMat
    );
    backingBox.position.set(0, 1.326, 0.022);
    backingBox.castShadow = true;
    backingBox.receiveShadow = true;
    mastGroup.add(backingBox);

    // Front active wet-paint canvas plane sitting 0.8mm proud of the stretcher front face
    const canvasPlane = new THREE.Mesh(
      new THREE.PlaneGeometry(this.canvasWidth, this.canvasHeight),
      canvasMaterial
    );
    canvasPlane.name = 'hero_paint_canvas';
    canvasPlane.position.set(0, 1.326, 0.022 + stretcherDepth * 0.5 + 0.0008);
    mastGroup.add(canvasPlane);

    return canvasPlane;
  }

  private buildReferenceSketchEasel(sketchTexture: THREE.CanvasTexture): THREE.Mesh {
    const group = new THREE.Group();
    group.position.set(this.sketchWorldCenter.x, 0, this.sketchWorldCenter.z);
    group.rotation.y = 0.54; // Angled gracefully toward both artist and visitor
    this.scene.add(group);

    const woodMat = new THREE.MeshStandardMaterial({ color: '#ab7e51', roughness: 0.54 });
    const brassMat = new THREE.MeshStandardMaterial({
      color: '#c29c56',
      roughness: 0.28,
      metalness: 0.86,
    });

    // Slender tripod legs terminating cleanly BELOW the clipboard ledge (y = 0..1.03) — ZERO paper occlusion!
    const legGeo = new THREE.CylinderGeometry(0.013, 0.011, 1.05, 12);
    const legL = new THREE.Mesh(legGeo, woodMat);
    legL.position.set(-0.11, 0.51, 0.03);
    legL.rotation.z = -0.14;
    legL.rotation.x = 0.06;
    legL.castShadow = true;
    group.add(legL);

    const legR = new THREE.Mesh(legGeo, woodMat);
    legR.position.set(0.11, 0.51, 0.03);
    legR.rotation.z = 0.14;
    legR.rotation.x = 0.06;
    legR.castShadow = true;
    group.add(legR);

    const legBack = new THREE.Mesh(legGeo, woodMat);
    legBack.position.set(0, 0.51, -0.15);
    legBack.rotation.x = -0.22;
    legBack.castShadow = true;
    group.add(legBack);

    // Horizontal cradle shelf beneath the clipboard
    const cradle = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.026, 0.055), woodMat);
    cradle.position.set(0, 1.035, 0.02);
    cradle.castShadow = true;
    group.add(cradle);

    // Backing wooden clipboard resting squarely above cradle
    const boardGroup = new THREE.Group();
    boardGroup.position.set(0, this.sketchWorldCenter.y, 0.015);
    boardGroup.rotation.x = -0.14;
    group.add(boardGroup);

    const backing = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.40, 0.016), woodMat);
    backing.castShadow = true;
    backing.receiveShadow = true;
    boardGroup.add(backing);

    // Brass spring binder clip holding the visitor's sheet
    const clip = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.028, 0.026), brassMat);
    clip.position.set(0, 0.188, 0.012);
    boardGroup.add(clip);

    // Visitor's pinned paper sheet (4:5 aspect ratio matching the hero canvas)
    const sheetMat = new THREE.MeshStandardMaterial({
      map: sketchTexture,
      roughness: 0.88,
      metalness: 0.0,
    });
    const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.28, 0.35), sheetMat);
    sheet.position.set(0, -0.005, 0.010);
    boardGroup.add(sheet);

    return sheet;
  }

  private buildTaboretAndPalette(): void {
    const tx = 0.84;
    const tz = 0.14;
    this.paletteGroup.position.set(tx, 0, tz);
    this.scene.add(this.paletteGroup);

    const walnutMat = new THREE.MeshStandardMaterial({
      color: '#5c3c27',
      roughness: 0.44,
      metalness: 0.05,
    });
    const darkWalnutMat = new THREE.MeshStandardMaterial({
      color: '#462c1c',
      roughness: 0.38,
      metalness: 0.06,
    });
    const brassMat = new THREE.MeshStandardMaterial({
      color: '#c29d56',
      roughness: 0.26,
      metalness: 0.86,
    });

    // Studio Taboret (wooden side table top at y = 0.855)
    const tableTop = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.032, 0.44), walnutMat);
    tableTop.position.set(0, 0.84, 0);
    tableTop.castShadow = true;
    tableTop.receiveShadow = true;
    this.paletteGroup.add(tableTop);

    const lowerShelf = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.024, 0.36), walnutMat);
    lowerShelf.position.set(0, 0.28, 0);
    lowerShelf.receiveShadow = true;
    this.paletteGroup.add(lowerShelf);

    for (const lx of [-0.23, 0.23]) {
      for (const lz of [-0.17, 0.17]) {
        const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.014, 0.84, 12), walnutMat);
        leg.position.set(lx, 0.42, lz);
        leg.castShadow = true;
        this.paletteGroup.add(leg);
      }
    }

    // Ergonomic Walnut Kidney Palette resting on taboret at y = 0.862
    const palShape = new THREE.Shape();
    palShape.absellipse(0, 0, 0.21, 0.16, 0, Math.PI * 2, false, 0);
    const palGeo = new THREE.ExtrudeGeometry(palShape, {
      depth: 0.010,
      bevelEnabled: true,
      bevelThickness: 0.003,
      bevelSize: 0.004,
      bevelSegments: 3,
    });
    const palBoard = new THREE.Mesh(palGeo, darkWalnutMat);
    palBoard.rotation.x = -Math.PI / 2;
    palBoard.position.set(-0.04, 0.857, 0.01);
    palBoard.castShadow = true;
    palBoard.receiveShadow = true;
    this.paletteGroup.add(palBoard);

    // Live Central Mixing Well decal plane (shows accumulating paint swirls!)
    const mixMat = new THREE.MeshStandardMaterial({
      map: this.paletteMixTexture,
      transparent: true,
      roughness: 0.26,
      metalness: 0.04,
    });
    const mixWell = new THREE.Mesh(new THREE.CircleGeometry(0.115, 32), mixMat);
    mixWell.rotation.x = -Math.PI / 2;
    mixWell.position.set(-0.04, 0.871, 0.02);
    this.paletteGroup.add(mixWell);
    this.mixWellWorldPos.set(tx - 0.04, 0.875, tz + 0.02);

    // 7 Realistic 3D Squeezed Pigment Mounds arranged along the palette outer rim
    const pigmentOrder: PigmentId[] = [
      'titaniumWhite',
      'yellowOchre',
      'cadmiumRed',
      'ultramarine',
      'viridian',
      'burntUmber',
      'ivoryBlack',
    ];
    pigmentOrder.forEach((pid, idx) => {
      const angle = -Math.PI * 0.86 + (idx / (pigmentOrder.length - 1)) * Math.PI * 1.18;
      const lx = -0.04 + Math.cos(angle) * 0.158;
      const lz = 0.01 + Math.sin(angle) * 0.116;

      const moundMat = new THREE.MeshStandardMaterial({
        color: STUDIO_PIGMENTS[pid].hex,
        roughness: 0.24,
        metalness: 0.02,
      });
      const mound = new THREE.Mesh(new THREE.SphereGeometry(0.019, 16, 12), moundMat);
      mound.scale.set(1.25, 0.56, 0.92);
      mound.rotation.y = -angle;
      mound.position.set(lx, 0.873, lz);
      mound.castShadow = true;
      this.pigmentMoundsGroup.add(mound);

      this.pigmentPositions[pid] = new THREE.Vector3(tx + lx, 0.884, tz + lz);
    });
    this.paletteGroup.add(this.pigmentMoundsGroup);

    // Calligrapher Sumi Inkstone (visible in Calligrapher mode)
    const slateMat = new THREE.MeshStandardMaterial({ color: '#242628', roughness: 0.58 });
    const stoneBody = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.022, 0.22), slateMat);
    stoneBody.position.set(-0.04, 0.878, 0.01);
    stoneBody.castShadow = true;
    this.inkstoneMesh.add(stoneBody);
    const inkPoolMat = new THREE.MeshStandardMaterial({ color: '#0d0e10', roughness: 0.08, metalness: 0.12 });
    const inkPool = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 0.004, 24), inkPoolMat);
    inkPool.position.set(-0.04, 0.889, -0.02);
    this.inkstoneMesh.add(inkPool);
    this.inkstoneMesh.visible = false;
    this.paletteGroup.add(this.inkstoneMesh);

    // Machine Brass Drafting Dividers (visible in Machine mode)
    const leg1 = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.001, 0.17, 8), brassMat);
    leg1.rotation.z = Math.PI / 2 - 0.14;
    leg1.position.set(0.08, 0.866, 0.14);
    this.draftingDividersMesh.add(leg1);
    const leg2 = new THREE.Mesh(new THREE.CylinderGeometry(0.003, 0.001, 0.17, 8), brassMat);
    leg2.rotation.z = Math.PI / 2 + 0.14;
    leg2.position.set(0.08, 0.866, 0.10);
    this.draftingDividersMesh.add(leg2);
    this.draftingDividersMesh.visible = false;
    this.paletteGroup.add(this.draftingDividersMesh);

    // Glass Turpentine Jar with liquid refraction/tint
    const jarX = 0.18;
    const jarZ = -0.10;
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: '#f2f5f2',
      roughness: 0.08,
      metalness: 0.0,
      transmission: 0.72,
      transparent: true,
      opacity: 0.42,
    });
    const jar = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.044, 0.115, 22), glassMat);
    jar.position.set(jarX, 0.915, jarZ);
    jar.castShadow = true;
    this.paletteGroup.add(jar);

    const liquidMat = new THREE.MeshStandardMaterial({
      color: '#c9a66b',
      transparent: true,
      opacity: 0.65,
      roughness: 0.12,
    });
    const liquid = new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.040, 0.072, 20), liquidMat);
    liquid.position.set(jarX, 0.896, jarZ);
    this.paletteGroup.add(liquid);
    this.rinseWorldPos.set(tx + jarX, 0.96, tz + jarZ);

    // Paint-smudged folded linen wipe rag
    const ragMat = new THREE.MeshStandardMaterial({
      color: '#dcd3c0',
      roughness: 0.92,
    });
    const rag = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.022, 0.10), ragMat);
    rag.position.set(0.16, 0.868, 0.11);
    rag.rotation.y = 0.34;
    rag.castShadow = true;
    this.paletteGroup.add(rag);
    const smudge = new THREE.Mesh(
      new THREE.CircleGeometry(0.026, 14),
      new THREE.MeshStandardMaterial({ color: '#395179', roughness: 0.78 })
    );
    smudge.rotation.x = -Math.PI / 2;
    smudge.position.set(0.155, 0.880, 0.115);
    this.paletteGroup.add(smudge);
    this.ragWorldPos.set(tx + 0.16, 0.885, tz + 0.11);

    // Ceramic Brush Caddy holding spare brushes at rear right corner
    const caddyMat = new THREE.MeshStandardMaterial({ color: '#ddd4c4', roughness: 0.42 });
    const caddy = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.032, 0.11, 18), caddyMat);
    caddy.position.set(0.21, 0.91, -0.005);
    caddy.castShadow = true;
    this.paletteGroup.add(caddy);
    const spareColors = ['#542620', '#2b2824', '#c59c5b'];
    spareColors.forEach((hex, idx) => {
      const stick = new THREE.Mesh(
        new THREE.CylinderGeometry(0.004, 0.005, 0.24, 8),
        new THREE.MeshStandardMaterial({ color: hex, roughness: 0.4 })
      );
      stick.position.set(0.21 + (idx - 1) * 0.012, 0.99, -0.005 + (idx - 1) * 0.008);
      stick.rotation.set(0.12 * (idx - 1), 0, -0.14 * (idx - 1));
      this.paletteGroup.add(stick);
    });
  }

  public resetPaletteMixingWell(): void {
    const ctx = this.paletteMixCtx;
    if (!ctx) return;
    ctx.clearRect(0, 0, 256, 256);
    // Subtle aged linseed oil sheen in center of walnut palette
    const grad = ctx.createRadialGradient(128, 128, 10, 128, 128, 118);
    grad.addColorStop(0, 'rgba(130, 96, 62, 0.16)');
    grad.addColorStop(1, 'rgba(90, 60, 36, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 256);
    this.paletteMixTexture.needsUpdate = true;
  }

  public addPaletteSwirl(rgb: [number, number, number]): void {
    const ctx = this.paletteMixCtx;
    if (!ctx) return;
    const r = Math.round(rgb[0] * 255);
    const g = Math.round(rgb[1] * 255);
    const b = Math.round(rgb[2] * 255);
    const cx = 104 + Math.random() * 48;
    const cy = 104 + Math.random() * 48;

    ctx.save();
    ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, 0.72)`;
    ctx.lineWidth = 10 + Math.random() * 12;
    ctx.lineCap = 'round';
    ctx.beginPath();
    const startA = Math.random() * Math.PI * 2;
    for (let i = 0; i <= 14; i++) {
      const a = startA + i * 0.42;
      const rad = 6 + i * 2.4;
      const px = cx + Math.cos(a) * rad;
      const py = cy + Math.sin(a) * rad;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.stroke();
    ctx.restore();
    this.paletteMixTexture.needsUpdate = true;
  }

  public updateReferenceSketchCanvas(canvas: HTMLCanvasElement): void {
    if (this.sketchTexture) {
      this.sketchTexture.dispose();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;
    this.sketchTexture = tex;
    const mat = this.sketchBoardMesh.material as THREE.MeshStandardMaterial;
    mat.map = tex;
    mat.needsUpdate = true;
  }

  public applyArtistAtmosphere(mode: ArtistMode, paintEngine: PaintEngine): void {
    this.painterRoomGroup.visible = mode === 'painter';
    this.calligrapherRoomGroup.visible = mode === 'calligrapher';
    this.machineRoomGroup.visible = mode === 'machine';

    if (mode === 'painter') {
      // Sunlit Parisian Oil Atelier: warm ochre lime plaster, honey oak, beechwood easel
      this.scene.background = new THREE.Color('#cfc6b8');
      if (this.scene.fog instanceof THREE.Fog) this.scene.fog.color.set('#d4cbbe');
      this.wallMat.color.set('#e5ddd0');
      this.floorMat.color.set('#ffffff');
      this.trimMat.color.set('#6b4f39');
      this.easelWoodMat.color.set('#be915f');
      this.easelWoodMat.metalness = 0.03;
      this.easelDarkMat.color.set('#9b7146');
      this.beamMat.color.set('#fff1cc');
      this.sunLight.color.set('#fff0d1');
      this.sunLight.intensity = 2.45;
      this.sunLight.position.set(-3.2, 2.55, 1.55);
      this.fillLight.color.set('#cfe0f5');
      this.fillLight.intensity = 0.78;
      this.hemiLight.color.set('#f5eee2');
      this.hemiLight.groundColor.set('#7a6855');
      this.windowPaneMat.color.set('#fbf4e4');
      this.lightShaftGroup.visible = true;
      this.pigmentMoundsGroup.visible = true;
      this.inkstoneMesh.visible = false;
      this.draftingDividersMesh.visible = false;

      paintEngine.setLighting(
        this.sunLight.position.clone().normalize(),
        new THREE.Color('#fff1d4').multiplyScalar(1.22),
        this.fillLight.position.clone().normalize(),
        new THREE.Color('#cedcf2').multiplyScalar(0.55),
        new THREE.Color('#eae0d0').multiplyScalar(0.56)
      );
    } else if (mode === 'calligrapher') {
      // Kyoto Shoji & Cedar Ink Pavilion: hushed celadon-stone walls, dark smoked cedar, shoji screen
      this.scene.background = new THREE.Color('#bcc2b6');
      if (this.scene.fog instanceof THREE.Fog) this.scene.fog.color.set('#c4c9be');
      this.wallMat.color.set('#cdd3c6');
      this.floorMat.color.set('#6a5a4a');
      this.trimMat.color.set('#2b221c');
      this.easelWoodMat.color.set('#46382e');
      this.easelWoodMat.metalness = 0.05;
      this.easelDarkMat.color.set('#2c221c');
      this.beamMat.color.set('#e6f2ec');
      this.sunLight.color.set('#eef4f0');
      this.sunLight.intensity = 2.20;
      this.sunLight.position.set(-2.6, 2.9, 1.8);
      this.fillLight.color.set('#dce5e1');
      this.fillLight.intensity = 0.85;
      this.hemiLight.color.set('#eef2ec');
      this.hemiLight.groundColor.set('#58544b');
      this.windowPaneMat.color.set('#f2f6f3');
      this.lightShaftGroup.visible = true;
      this.pigmentMoundsGroup.visible = false;
      this.inkstoneMesh.visible = true;
      this.draftingDividersMesh.visible = false;

      paintEngine.setLighting(
        this.sunLight.position.clone().normalize(),
        new THREE.Color('#f4f7f5').multiplyScalar(1.12),
        this.fillLight.position.clone().normalize(),
        new THREE.Color('#d7e3df').multiplyScalar(0.62),
        new THREE.Color('#e6e8e0').multiplyScalar(0.60)
      );
    } else {
      // The Machine: Bauhaus Architectural Blueprint Drafting Studio — cool slate walls, pale stone floor, steel easel
      this.scene.background = new THREE.Color('#b6c3d2');
      if (this.scene.fog instanceof THREE.Fog) this.scene.fog.color.set('#bcc8d6');
      this.wallMat.color.set('#c0ccd9');
      this.floorMat.color.set('#b4bec8');
      this.trimMat.color.set('#2c3542');
      this.easelWoodMat.color.set('#3d4654');
      this.easelWoodMat.metalness = 0.42;
      this.easelDarkMat.color.set('#272e38');
      this.beamMat.color.set('#d2e6ff');
      this.sunLight.color.set('#f2f7ff');
      this.sunLight.intensity = 2.35;
      this.sunLight.position.set(-3.0, 2.75, 1.85);
      this.fillLight.color.set('#b8d2f7');
      this.fillLight.intensity = 0.94;
      this.hemiLight.color.set('#eff5fc');
      this.hemiLight.groundColor.set('#636d7a');
      this.windowPaneMat.color.set('#f2f7ff');
      this.lightShaftGroup.visible = true;
      this.pigmentMoundsGroup.visible = true;
      this.inkstoneMesh.visible = false;
      this.draftingDividersMesh.visible = true;

      paintEngine.setLighting(
        this.sunLight.position.clone().normalize(),
        new THREE.Color('#f5f8ff').multiplyScalar(1.16),
        this.fillLight.position.clone().normalize(),
        new THREE.Color('#bfd4f2').multiplyScalar(0.64),
        new THREE.Color('#e5eaf2').multiplyScalar(0.58)
      );
    }
  }

  public getPigmentWorldPos(pid: PigmentId): THREE.Vector3 {
    return (this.pigmentPositions[pid] || this.mixWellWorldPos).clone();
  }

  public getMixWellWorldPos(): THREE.Vector3 {
    return this.mixWellWorldPos.clone();
  }

  public getRinseWorldPos(): THREE.Vector3 {
    return this.rinseWorldPos.clone();
  }

  public getRagWorldPos(): THREE.Vector3 {
    return this.ragWorldPos.clone();
  }

  /**
   * Projects normalized WebGL canvas coordinates (u: 0..1 left-to-right, v: 0..1 bottom-to-top)
   * plus surface offset along canvas normal into exact world coordinates.
   */
  public canvasUvToWorld(
    u: number,
    v: number,
    normalOffset = 0,
    out = new THREE.Vector3()
  ): THREE.Vector3 {
    this.canvasMesh.updateWorldMatrix(true, false);
    const lx = (u - 0.5) * this.canvasWidth;
    const ly = (v - 0.5) * this.canvasHeight;
    out.set(lx, ly, normalOffset);
    return this.canvasMesh.localToWorld(out);
  }

  public getCanvasNormalWorld(out = new THREE.Vector3()): THREE.Vector3 {
    this.canvasMesh.updateWorldMatrix(true, false);
    this.canvasMesh.getWorldQuaternion(this._tmpQ);
    return out.set(0, 0, 1).applyQuaternion(this._tmpQ).normalize();
  }

  public getCanvasRightWorld(out = new THREE.Vector3()): THREE.Vector3 {
    this.canvasMesh.updateWorldMatrix(true, false);
    this.canvasMesh.getWorldQuaternion(this._tmpQ);
    return out.set(1, 0, 0).applyQuaternion(this._tmpQ).normalize();
  }

  public setCameraPreset(preset: CameraPreset, instant = false): void {
    this.activePreset = preset;
    const targetPose = CAMERA_PRESETS[preset];
    this.desiredCamPos.copy(targetPose.position);
    this.desiredCamTarget.copy(targetPose.target);
    if (preset === 'studio' && window.innerWidth <= 768) {
      this.desiredCamPos.set(-0.18, 1.38, 2.58);
      this.desiredCamTarget.set(-0.18, 1.30, -0.18);
    }
    if (instant) {
      this.camera.position.copy(this.desiredCamPos);
      this.controls.target.copy(this.desiredCamTarget);
      this.controls.update();
      this.camTransitioning = false;
    } else {
      this.camTransitioning = true;
    }
  }

  public getActivePreset(): CameraPreset {
    return this.activePreset;
  }

  public setRevealFraming(active: boolean): void {
    this.targetRevealTurn = active ? 1 : 0;
  }

  public update(dt: number, calm: boolean): void {
    // Smooth easel turn on completion reveal
    this.revealTurn += (this.targetRevealTurn - this.revealTurn) * Math.min(1, dt * 2.5);
    this.easelGroup.rotation.y = this.easelBaseRotY * (1 - this.revealTurn);

    // Smooth camera preset interpolation
    if (this.camTransitioning && !this.userOrbiting) {
      const k = Math.min(1, dt * (calm ? 5.0 : 3.8));
      this.camera.position.lerp(this.desiredCamPos, k);
      this.controls.target.lerp(this.desiredCamTarget, k);
      if (
        this.camera.position.distanceTo(this.desiredCamPos) < 0.004 &&
        this.controls.target.distanceTo(this.desiredCamTarget) < 0.004
      ) {
        this.camTransitioning = false;
      }
    }
    this.controls.update();

    // Gentle sunlit dust motes (still in Calm mode)
    if (!calm) {
      const posAttr = this.dustPoints.geometry.getAttribute('position') as THREE.BufferAttribute;
      for (let i = 0; i < this.dustPositions.length; i += 3) {
        this.dustPositions[i] += this.dustSpeeds[i] * dt;
        this.dustPositions[i + 1] += this.dustSpeeds[i + 1] * dt;
        this.dustPositions[i + 2] += this.dustSpeeds[i + 2] * dt;
        if (this.dustPositions[i + 1] > 2.65) {
          this.dustPositions[i + 1] = 0.45;
        }
      }
      posAttr.needsUpdate = true;
    }
  }

  public resize(width: number, height: number): void {
    const isMobile = width <= 768;
    this.camera.fov = isMobile ? 48 : 38;
    this.camera.aspect = width / Math.max(height, 1);
    this.camera.updateProjectionMatrix();
  }

  private createOakFloorTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#8b6848';
      ctx.fillRect(0, 0, 512, 512);
      const planks = 8;
      const pw = 512 / planks;
      for (let i = 0; i < planks; i++) {
        const shade = 0.90 + ((i * 37) % 19) * 0.01;
        ctx.fillStyle = `rgb(${Math.round(140 * shade)}, ${Math.round(104 * shade)}, ${Math.round(72 * shade)})`;
        ctx.fillRect(i * pw + 1, 0, pw - 2, 512);
        // Subtle wood grain lines
        ctx.strokeStyle = 'rgba(54, 34, 20, 0.14)';
        ctx.lineWidth = 1;
        for (let g = 0; g < 10; g++) {
          const x = i * pw + 4 + (g / 10) * (pw - 8);
          ctx.beginPath();
          ctx.moveTo(x, 0);
          ctx.bezierCurveTo(x + 3, 170, x - 3, 340, x, 512);
          ctx.stroke();
        }
        // Dark plank seam
        ctx.fillStyle = 'rgba(42, 27, 16, 0.48)';
        ctx.fillRect(i * pw, 0, 2, 512);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(3.5, 3.5);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private createLimePlasterTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 512;
    c.height = 512;
    const ctx = c.getContext('2d');
    if (ctx) {
      const base = ctx.createLinearGradient(0, 0, 512, 512);
      base.addColorStop(0, '#ebe3d5');
      base.addColorStop(0.55, '#e0d6c6');
      base.addColorStop(1, '#d5cab9');
      ctx.fillStyle = base;
      ctx.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 90; i++) {
        const x = (i * 137) % 512;
        const y = (i * 211) % 512;
        const r = 65 + (i % 75);
        const g = ctx.createRadialGradient(x, y, 4, x, y, r);
        g.addColorStop(0, i % 2 === 0 ? 'rgba(255, 251, 244, 0.06)' : 'rgba(138, 122, 102, 0.055)');
        g.addColorStop(1, 'rgba(224, 214, 198, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(x - r, y - r, r * 2, r * 2);
      }
    }
    const tex = new THREE.CanvasTexture(c);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(1.5, 1.5);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }

  private createSoftDustTexture(): THREE.CanvasTexture {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    if (ctx) {
      const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
      g.addColorStop(0, 'rgba(255, 250, 232, 1)');
      g.addColorStop(0.35, 'rgba(255, 244, 212, 0.65)');
      g.addColorStop(1, 'rgba(255, 240, 200, 0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 64, 64);
    }
    return new THREE.CanvasTexture(c);
  }
}
