import * as THREE from 'three';
import type { ArtistMode, ToolKind } from '../types';
import {
  CANVAS_SURFACE_FRAGMENT_SHADER,
  CANVAS_SURFACE_VERTEX_SHADER,
  COPY_SHADER,
  DRY_AND_DIFFUSE_ALBEDO_SHADER,
  DRY_STATE_SHADER,
  INIT_ALBEDO_SHADER,
  INIT_STATE_SHADER,
  QUAD_VERTEX_SHADER,
  STAMP_ALBEDO_SHADER,
  STAMP_STATE_SHADER,
} from './paintShaders';

export interface BrushStampParams {
  u: number;
  v: number;
  dirU: number;
  dirV: number;
  color: [number, number, number];
  detailBlend?: number;
  radius: number;
  aspect?: number;
  opacity: number;
  impasto: number;
  wetness: number;
  capillaryBleed?: number;
  pressure: number;
  paintLoad: number;
  bristleRoughness: number;
  tool: ToolKind;
  strokeSeed: number;
}

const TOOL_TO_ID: Record<ToolKind, number> = {
  charcoal: 0,
  filbert: 1,
  sable: 2,
  knife: 3,
  bamboo: 4,
  silverpoint: 5,
};

const MEDIUM_TO_ID: Record<ArtistMode, number> = {
  painter: 0,
  calligrapher: 1,
  machine: 2,
};

const MEDIUM_GROUND_COLORS: Record<ArtistMode, THREE.Color> = {
  painter: new THREE.Color('#efe8db'),
  calligrapher: new THREE.Color('#f4eedf'),
  machine: new THREE.Color('#f1efe8'),
};

export class PaintEngine {
  private renderer: THREE.WebGLRenderer;
  public readonly width: number;
  public readonly height: number;
  private medium: ArtistMode = 'painter';

  private quadScene: THREE.Scene;
  private quadCamera: THREE.OrthographicCamera;
  private quadMesh: THREE.Mesh;

  private albedoRTs: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget];
  private stateRTs: [THREE.WebGLRenderTarget, THREE.WebGLRenderTarget];
  private readIdx = 0;

  private initAlbedoMat: THREE.ShaderMaterial;
  private initStateMat: THREE.ShaderMaterial;
  private copyMat: THREE.ShaderMaterial;
  private stampAlbedoMat: THREE.ShaderMaterial;
  private stampStateMat: THREE.ShaderMaterial;
  private dryAlbedoMat: THREE.ShaderMaterial;
  private dryStateMat: THREE.ShaderMaterial;

  public readonly surfaceMaterial: THREE.ShaderMaterial;
  private sketchTexture: THREE.DataTexture | THREE.CanvasTexture;
  private targetTexture: THREE.DataTexture;
  private totalStamps = 0;

  constructor(renderer: THREE.WebGLRenderer, width: number, height: number) {
    this.renderer = renderer;
    this.width = width;
    this.height = height;

    const useHalfFloat = this.supportsHalfFloatRenderTarget();
    const rtOptions: THREE.RenderTargetOptions = {
      type: useHalfFloat ? THREE.HalfFloatType : THREE.UnsignedByteType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      wrapS: THREE.ClampToEdgeWrapping,
      wrapT: THREE.ClampToEdgeWrapping,
      depthBuffer: false,
      stencilBuffer: false,
      generateMipmaps: false,
    };

    this.albedoRTs = [
      new THREE.WebGLRenderTarget(width, height, rtOptions),
      new THREE.WebGLRenderTarget(width, height, rtOptions),
    ];
    this.stateRTs = [
      new THREE.WebGLRenderTarget(width, height, rtOptions),
      new THREE.WebGLRenderTarget(width, height, rtOptions),
    ];

    this.quadScene = new THREE.Scene();
    this.quadCamera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const quadGeo = new THREE.PlaneGeometry(2, 2);
    this.quadMesh = new THREE.Mesh(quadGeo);
    this.quadScene.add(this.quadMesh);

    const neutralTarget = new Uint8Array([238, 232, 219, 255, 238, 232, 219, 255, 238, 232, 219, 255, 238, 232, 219, 255]);
    this.targetTexture = new THREE.DataTexture(neutralTarget, 2, 2, THREE.RGBAFormat);
    this.targetTexture.needsUpdate = true;

    this.initAlbedoMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX_SHADER,
      fragmentShader: INIT_ALBEDO_SHADER,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uGroundColor: { value: MEDIUM_GROUND_COLORS.painter.clone() },
        uMediumId: { value: 0 },
      },
    });

    this.initStateMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX_SHADER,
      fragmentShader: INIT_STATE_SHADER,
      depthTest: false,
      depthWrite: false,
    });

    this.copyMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX_SHADER,
      fragmentShader: COPY_SHADER,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uSrc: { value: null },
      },
    });

    this.stampAlbedoMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX_SHADER,
      fragmentShader: STAMP_ALBEDO_SHADER,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uPrevAlbedo: { value: null },
        uPrevState: { value: null },
        uTargetMap: { value: this.targetTexture },
        uCenter: { value: new THREE.Vector2(0.5, 0.5) },
        uDir: { value: new THREE.Vector2(1, 0) },
        uColor: { value: new THREE.Color('#28457e') },
        uDetailBlend: { value: 0.0 },
        uRadius: { value: 0.03 },
        uAspect: { value: 1.45 },
        uOpacity: { value: 0.65 },
        uWetness: { value: 0.9 },
        uPressure: { value: 0.8 },
        uPaintLoad: { value: 1.0 },
        uBristleRoughness: { value: 0.5 },
        uToolId: { value: 1 },
        uMediumId: { value: 0 },
        uStrokeSeed: { value: 0.1 },
      },
    });

    this.stampStateMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX_SHADER,
      fragmentShader: STAMP_STATE_SHADER,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uPrevState: { value: null },
        uCenter: { value: new THREE.Vector2(0.5, 0.5) },
        uDir: { value: new THREE.Vector2(1, 0) },
        uRadius: { value: 0.03 },
        uAspect: { value: 1.45 },
        uOpacity: { value: 0.65 },
        uImpasto: { value: 0.7 },
        uWetness: { value: 0.9 },
        uCapillaryBleed: { value: 0.0 },
        uPressure: { value: 0.8 },
        uPaintLoad: { value: 1.0 },
        uBristleRoughness: { value: 0.5 },
        uToolId: { value: 1 },
        uMediumId: { value: 0 },
        uStrokeSeed: { value: 0.1 },
      },
    });

    this.dryAlbedoMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX_SHADER,
      fragmentShader: DRY_AND_DIFFUSE_ALBEDO_SHADER,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uPrevAlbedo: { value: null },
        uPrevState: { value: null },
        uTexelSize: { value: new THREE.Vector2(1 / width, 1 / height) },
        uDiffuseStrength: { value: 0.0 },
        uMediumId: { value: 0 },
      },
    });

    this.dryStateMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VERTEX_SHADER,
      fragmentShader: DRY_STATE_SHADER,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        uPrevState: { value: null },
        uWetDecay: { value: 0.985 },
        uCapillaryDecay: { value: 0.94 },
      },
    });

    // Empty 2x2 transparent texture for initial sketch overlay
    const empty = new Uint8Array(16);
    this.sketchTexture = new THREE.DataTexture(empty, 2, 2, THREE.RGBAFormat);
    this.sketchTexture.needsUpdate = true;

    this.surfaceMaterial = new THREE.ShaderMaterial({
      vertexShader: CANVAS_SURFACE_VERTEX_SHADER,
      fragmentShader: CANVAS_SURFACE_FRAGMENT_SHADER,
      uniforms: {
        uAlbedoMap: { value: this.albedoRTs[0].texture },
        uStateMap: { value: this.stateRTs[0].texture },
        uSketchMap: { value: this.sketchTexture },
        uTexelSize: { value: new THREE.Vector2(1 / width, 1 / height) },
        uMediumId: { value: 0 },
        uXrayMix: { value: 0.0 },
        uTime: { value: 0.0 },
        uKeyLightDir: { value: new THREE.Vector3(-0.74, 0.52, 0.42).normalize() },
        uKeyLightColor: { value: new THREE.Color('#fff1d6').multiplyScalar(1.18) },
        uFillLightDir: { value: new THREE.Vector3(0.55, 0.35, 0.76).normalize() },
        uFillLightColor: { value: new THREE.Color('#cfdcf0').multiplyScalar(0.55) },
        uAmbientColor: { value: new THREE.Color('#e9dfcf').multiplyScalar(0.55) },
      },
    });

    this.reset('painter');
  }

  private supportsHalfFloatRenderTarget(): boolean {
    const gl = this.renderer.getContext();
    if (!this.renderer.capabilities.isWebGL2) return false;
    const ext = gl.getExtension('EXT_color_buffer_float');
    const extHalf = gl.getExtension('EXT_color_buffer_half_float');
    return Boolean(ext || extHalf);
  }

  public setLighting(
    keyDir: THREE.Vector3,
    keyColor: THREE.Color,
    fillDir: THREE.Vector3,
    fillColor: THREE.Color,
    ambientColor: THREE.Color
  ): void {
    this.surfaceMaterial.uniforms.uKeyLightDir.value.copy(keyDir).normalize();
    this.surfaceMaterial.uniforms.uKeyLightColor.value.copy(keyColor);
    this.surfaceMaterial.uniforms.uFillLightDir.value.copy(fillDir).normalize();
    this.surfaceMaterial.uniforms.uFillLightColor.value.copy(fillColor);
    this.surfaceMaterial.uniforms.uAmbientColor.value.copy(ambientColor);
  }

  public setXrayMix(value: number): void {
    this.surfaceMaterial.uniforms.uXrayMix.value = Math.max(0, Math.min(1, value));
  }

  public setTime(t: number): void {
    this.surfaceMaterial.uniforms.uTime.value = t;
  }

  public setSketchOverlayCanvas(canvas: HTMLCanvasElement): void {
    if (this.sketchTexture) {
      this.sketchTexture.dispose();
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.flipY = true;
    tex.needsUpdate = true;
    this.sketchTexture = tex;
    this.surfaceMaterial.uniforms.uSketchMap.value = tex;
  }

  public setTargetComposition(rgba: Uint8ClampedArray, width: number, height: number): void {
    if (this.targetTexture) {
      this.targetTexture.dispose();
    }
    // Flip rows explicitly so top of 2D canvas (y=0) maps cleanly to WebGL v=1 across all GPUs
    const flipped = new Uint8Array(width * height * 4);
    const rowBytes = width * 4;
    for (let y = 0; y < height; y++) {
      const srcOffset = (height - 1 - y) * rowBytes;
      flipped.set(rgba.subarray(srcOffset, srcOffset + rowBytes), y * rowBytes);
    }
    const tex = new THREE.DataTexture(flipped, width, height, THREE.RGBAFormat);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    tex.flipY = false;
    tex.needsUpdate = true;
    this.targetTexture = tex;
    this.stampAlbedoMat.uniforms.uTargetMap.value = tex;
  }

  public reset(medium: ArtistMode): void {
    this.medium = medium;
    this.totalStamps = 0;
    const mediumId = MEDIUM_TO_ID[medium];
    this.initAlbedoMat.uniforms.uGroundColor.value.copy(MEDIUM_GROUND_COLORS[medium]);
    this.initAlbedoMat.uniforms.uMediumId.value = mediumId;
    this.stampAlbedoMat.uniforms.uMediumId.value = mediumId;
    this.stampStateMat.uniforms.uMediumId.value = mediumId;
    this.dryAlbedoMat.uniforms.uMediumId.value = mediumId;
    this.surfaceMaterial.uniforms.uMediumId.value = mediumId;

    const prevTarget = this.renderer.getRenderTarget();
    const prevAutoClear = this.renderer.autoClear;
    this.renderer.autoClear = false;
    this.renderer.setScissorTest(false);

    for (let i = 0; i < 2; i++) {
      this.quadMesh.material = this.initAlbedoMat;
      this.renderer.setRenderTarget(this.albedoRTs[i]);
      this.renderer.render(this.quadScene, this.quadCamera);

      this.quadMesh.material = this.initStateMat;
      this.renderer.setRenderTarget(this.stateRTs[i]);
      this.renderer.render(this.quadScene, this.quadCamera);
    }

    this.readIdx = 0;
    this.syncSurfaceBindings();
    this.renderer.setRenderTarget(prevTarget);
    this.renderer.autoClear = prevAutoClear;
  }

  public depositStamp(p: BrushStampParams): void {
    const liveIdx = this.readIdx;
    const scratchIdx = 1 - liveIdx;
    const toolId = TOOL_TO_ID[p.tool];
    const aspect =
      p.aspect ??
      (p.tool === 'knife' ? 0.34 : p.tool === 'filbert' ? 1.55 : p.tool === 'bamboo' ? 1.75 : 1.15);

    // Scissor bounding box covering brush footprint + wet-smudge pull margin
    const padUv = Math.max(p.radius * (Math.max(aspect, 1.0) * 1.65 + 0.65), 0.014);
    const padX = Math.ceil((padUv / 0.8) * this.width) + 4;
    const padY = Math.ceil(padUv * this.height) + 4;
    const cx = Math.round(p.u * this.width);
    const cy = Math.round(p.v * this.height);
    const sx = Math.max(0, cx - padX);
    const sy = Math.max(0, cy - padY);
    const ex = Math.min(this.width, cx + padX);
    const ey = Math.min(this.height, cy + padY);
    const sw = ex - sx;
    const sh = ey - sy;
    if (sw <= 0 || sh <= 0) return;

    const prevTarget = this.renderer.getRenderTarget();
    const prevAutoClear = this.renderer.autoClear;
    this.renderer.autoClear = false;

    const liveAlbedo = this.albedoRTs[liveIdx];
    const scratchAlbedo = this.albedoRTs[scratchIdx];
    const liveState = this.stateRTs[liveIdx];
    const scratchState = this.stateRTs[scratchIdx];

    liveAlbedo.scissorTest = true;
    liveAlbedo.scissor.set(sx, sy, sw, sh);
    scratchAlbedo.scissorTest = true;
    scratchAlbedo.scissor.set(sx, sy, sw, sh);
    liveState.scissorTest = true;
    liveState.scissor.set(sx, sy, sw, sh);
    scratchState.scissorTest = true;
    scratchState.scissor.set(sx, sy, sw, sh);

    // 1. Copy only the scissored local patch from live -> scratch (includes smudge neighborhood)
    this.quadMesh.material = this.copyMat;
    this.copyMat.uniforms.uSrc.value = liveAlbedo.texture;
    this.renderer.setRenderTarget(scratchAlbedo);
    this.renderer.render(this.quadScene, this.quadCamera);

    this.copyMat.uniforms.uSrc.value = liveState.texture;
    this.renderer.setRenderTarget(scratchState);
    this.renderer.render(this.quadScene, this.quadCamera);

    // 2. Shade Kubelka-Munk pigment mixing from scratch -> live ONLY inside scissor patch
    const ua = this.stampAlbedoMat.uniforms;
    ua.uPrevAlbedo.value = scratchAlbedo.texture;
    ua.uPrevState.value = scratchState.texture;
    ua.uTargetMap.value = this.targetTexture;
    ua.uCenter.value.set(p.u, p.v);
    ua.uDir.value.set(p.dirU, p.dirV);
    ua.uColor.value.setRGB(p.color[0], p.color[1], p.color[2]);
    ua.uDetailBlend.value = p.detailBlend ?? 0.0;
    ua.uRadius.value = p.radius;
    ua.uAspect.value = aspect;
    ua.uOpacity.value = p.opacity;
    ua.uWetness.value = p.wetness;
    ua.uPressure.value = p.pressure;
    ua.uPaintLoad.value = p.paintLoad;
    ua.uBristleRoughness.value = p.bristleRoughness;
    ua.uToolId.value = toolId;
    ua.uStrokeSeed.value = p.strokeSeed;

    this.quadMesh.material = this.stampAlbedoMat;
    this.renderer.setRenderTarget(liveAlbedo);
    this.renderer.render(this.quadScene, this.quadCamera);

    // 3. Shade impasto height, wetness, bristle groove & capillary moisture from scratch -> live
    const us = this.stampStateMat.uniforms;
    us.uPrevState.value = scratchState.texture;
    us.uCenter.value.set(p.u, p.v);
    us.uDir.value.set(p.dirU, p.dirV);
    us.uRadius.value = p.radius;
    us.uAspect.value = aspect;
    us.uOpacity.value = p.opacity;
    us.uImpasto.value = p.impasto;
    us.uWetness.value = p.wetness;
    us.uCapillaryBleed.value = p.capillaryBleed ?? (this.medium === 'calligrapher' ? 0.85 : 0.0);
    us.uPressure.value = p.pressure;
    us.uPaintLoad.value = p.paintLoad;
    us.uBristleRoughness.value = p.bristleRoughness;
    us.uToolId.value = toolId;
    us.uStrokeSeed.value = p.strokeSeed;

    this.quadMesh.material = this.stampStateMat;
    this.renderer.setRenderTarget(liveState);
    this.renderer.render(this.quadScene, this.quadCamera);

    liveAlbedo.scissorTest = false;
    scratchAlbedo.scissorTest = false;
    liveState.scissorTest = false;
    scratchState.scissorTest = false;

    this.totalStamps++;
    this.renderer.setRenderTarget(prevTarget);
    this.renderer.autoClear = prevAutoClear;
  }

  public stepDryingAndCapillary(wetDecay = 0.985, diffuseStrength = 0.0): void {
    const writeIdx = 1 - this.readIdx;
    const prevTarget = this.renderer.getRenderTarget();
    const prevAutoClear = this.renderer.autoClear;
    this.renderer.autoClear = false;

    for (let i = 0; i < 2; i++) {
      this.albedoRTs[i].scissorTest = false;
      this.stateRTs[i].scissorTest = false;
    }

    if (diffuseStrength > 0.0005) {
      this.dryAlbedoMat.uniforms.uPrevAlbedo.value = this.albedoRTs[this.readIdx].texture;
      this.dryAlbedoMat.uniforms.uPrevState.value = this.stateRTs[this.readIdx].texture;
      this.dryAlbedoMat.uniforms.uDiffuseStrength.value = diffuseStrength;
      this.quadMesh.material = this.dryAlbedoMat;
      this.renderer.setRenderTarget(this.albedoRTs[writeIdx]);
      this.renderer.render(this.quadScene, this.quadCamera);
    } else {
      // Copy albedo reference? Easier: only swap state if no diffuse, or run trivial copy.
      // Let's pass diffuseStrength = 0 which immediately returns prevA cleanly.
      this.dryAlbedoMat.uniforms.uPrevAlbedo.value = this.albedoRTs[this.readIdx].texture;
      this.dryAlbedoMat.uniforms.uPrevState.value = this.stateRTs[this.readIdx].texture;
      this.dryAlbedoMat.uniforms.uDiffuseStrength.value = 0.0;
      this.quadMesh.material = this.dryAlbedoMat;
      this.renderer.setRenderTarget(this.albedoRTs[writeIdx]);
      this.renderer.render(this.quadScene, this.quadCamera);
    }

    this.dryStateMat.uniforms.uPrevState.value = this.stateRTs[this.readIdx].texture;
    this.dryStateMat.uniforms.uWetDecay.value = wetDecay;
    this.dryStateMat.uniforms.uCapillaryDecay.value = this.medium === 'calligrapher' ? 0.90 : 0.85;
    this.quadMesh.material = this.dryStateMat;
    this.renderer.setRenderTarget(this.stateRTs[writeIdx]);
    this.renderer.render(this.quadScene, this.quadCamera);

    this.readIdx = writeIdx;
    this.syncSurfaceBindings();

    this.renderer.setRenderTarget(prevTarget);
    this.renderer.autoClear = prevAutoClear;
  }

  public getStampCount(): number {
    return this.totalStamps;
  }

  public getCurrentAlbedoTexture(): THREE.Texture {
    return this.albedoRTs[this.readIdx].texture;
  }

  /**
   * Renders the lit canvas flat into a temporary 2D canvas for Exhibition Plate PNG export and Archive thumbnails.
   */
  public exportLitCanvasDataUrl(outWidth = 640, outHeight = 800): string {
    const prevTarget = this.renderer.getRenderTarget();
    const prevAutoClear = this.renderer.autoClear;
    const prevXray = this.surfaceMaterial.uniforms.uXrayMix.value;

    // Capture cleanly without X-ray overlay
    this.surfaceMaterial.uniforms.uXrayMix.value = 0.0;

    const exportRT = new THREE.WebGLRenderTarget(outWidth, outHeight, {
      type: THREE.UnsignedByteType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: false,
      stencilBuffer: false,
    });

    // Render a flat front-facing plane using our exact sunlit impasto surfaceMaterial
    const flatScene = new THREE.Scene();
    const flatCam = new THREE.OrthographicCamera(-0.4, 0.4, 0.5, -0.5, 0.1, 5);
    flatCam.position.set(0, 0, 1.5);
    flatCam.lookAt(0, 0, 0);
    const plane = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 1.0), this.surfaceMaterial);
    flatScene.add(plane);

    this.renderer.autoClear = true;
    this.renderer.setRenderTarget(exportRT);
    this.renderer.render(flatScene, flatCam);

    const pixels = new Uint8Array(outWidth * outHeight * 4);
    this.renderer.readRenderTargetPixels(exportRT, 0, 0, outWidth, outHeight, pixels);

    this.surfaceMaterial.uniforms.uXrayMix.value = prevXray;
    this.renderer.setRenderTarget(prevTarget);
    this.renderer.autoClear = prevAutoClear;
    exportRT.dispose();
    plane.geometry.dispose();

    const canvas = document.createElement('canvas');
    canvas.width = outWidth;
    canvas.height = outHeight;
    const ctx = canvas.getContext('2d');
    if (!ctx) return '';

    const imgData = ctx.createImageData(outWidth, outHeight);
    // Flip Y from WebGL bottom-up to Canvas top-down
    for (let y = 0; y < outHeight; y++) {
      const srcRow = (outHeight - 1 - y) * outWidth * 4;
      const dstRow = y * outWidth * 4;
      imgData.data.set(pixels.subarray(srcRow, srcRow + outWidth * 4), dstRow);
    }
    ctx.putImageData(imgData, 0, 0);
    return canvas.toDataURL('image/png');
  }

  private syncSurfaceBindings(): void {
    this.surfaceMaterial.uniforms.uAlbedoMap.value = this.albedoRTs[this.readIdx].texture;
    this.surfaceMaterial.uniforms.uStateMap.value = this.stateRTs[this.readIdx].texture;
  }

  public dispose(): void {
    this.albedoRTs.forEach((rt) => rt.dispose());
    this.stateRTs.forEach((rt) => rt.dispose());
    this.initAlbedoMat.dispose();
    this.initStateMat.dispose();
    this.stampAlbedoMat.dispose();
    this.stampStateMat.dispose();
    this.dryAlbedoMat.dispose();
    this.dryStateMat.dispose();
    this.surfaceMaterial.dispose();
    this.sketchTexture.dispose();
    this.targetTexture.dispose();
    this.quadMesh.geometry.dispose();
  }
}
