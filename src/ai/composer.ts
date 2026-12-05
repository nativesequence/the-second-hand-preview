import type {
  ArtistMode,
  ComposedTarget,
  InterpretationResult,
  SketchStroke,
  VisitorSketch,
} from '../types';
import { getCuratedShowcase } from './curatedShowcases';
import { analyzeSketchGeometry } from './interpreter';

const TARGET_W = 384;
const TARGET_H = 480;

/**
 * Generates a rich painterly target image mathematically anchored to the visitor's actual sketch.
 * Supports Tier A (optional live AI sketch-conditioned image endpoint) and Tier B (local SDF volumetric composer).
 */
export async function composeTargetPainting(
  sketch: VisitorSketch,
  interpretation: InterpretationResult,
  mode: ArtistMode,
  apiBaseUrl = ''
): Promise<ComposedTarget> {
  const stance = sketch.stance || interpretation.stance || 'shared';
  const description = (sketch.description || sketch.title || '').trim();

  // Tier A: Live Cloudflare Workers AI FLUX.2 sketch-conditioned painting composer
  if (apiBaseUrl && sketch.rasterDataUrl) {
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 28000);
      const res = await fetch(`${apiBaseUrl.replace(/\/$/, '')}/api/compose`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          imageDataUrl: sketch.rasterDataUrl,
          subject: interpretation.subject,
          mood: interpretation.mood,
          description,
          imagePrompt: interpretation.imagePrompt,
          stance,
          artistMode: mode,
        }),
      });
      window.clearTimeout(timer);
      if (res.ok) {
        const payload = (await res.json()) as { imageDataUrl?: string };
        if (payload.imageDataUrl) {
          const loaded = await rasterizeRemoteTarget(payload.imageDataUrl, sketch, interpretation);
          if (loaded) return loaded;
        }
      }
    } catch {
      // Fall back smoothly to Local Atelier Vision Composer
    }
  }

  // Tier B: Built-in Local Atelier Vision Composer (zero API key / instant fallback)
  const canvas = document.createElement('canvas');
  canvas.width = TARGET_W;
  canvas.height = TARGET_H;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) {
    throw new Error('Could not acquire 2D canvas context for target composition.');
  }

  const depthMap = new Float32Array(TARGET_W * TARGET_H);
  const saliencyMap = new Float32Array(TARGET_W * TARGET_H);
  const maskMap = computeSketchMask(sketch, TARGET_W, TARGET_H);

  const curated = getCuratedShowcase(sketch.presetId);
  if (curated && (!description || description === curated.title)) {
    curated.renderTarget(ctx, TARGET_W, TARGET_H, mode, depthMap, saliencyMap);
    const extraStrokes = sketch.strokes.filter(
      (s) => s.addedMidSession || s.id.startsWith('user-')
    );
    if (extraStrokes.length > 0) {
      sculptCustomStrokesOntoCanvas(
        ctx,
        extraStrokes,
        TARGET_W,
        TARGET_H,
        mode,
        interpretation.horizonY,
        depthMap,
        saliencyMap
      );
    }
  } else {
    renderCustomAtelierComposition(
      ctx,
      sketch,
      interpretation,
      mode,
      TARGET_W,
      TARGET_H,
      depthMap,
      saliencyMap,
      maskMap
    );
  }

  const imgData = ctx.getImageData(0, 0, TARGET_W, TARGET_H);
  return {
    width: TARGET_W,
    height: TARGET_H,
    rgba: imgData.data,
    dataUrl: canvas.toDataURL('image/png'),
    depthMap,
    saliencyMap,
    maskMap,
  };
}

function computeSketchMask(sketch: VisitorSketch, w: number, h: number): Float32Array {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  const mask = new Float32Array(w * h);
  if (!ctx) return mask;

  ctx.clearRect(0, 0, w, h);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = Math.max(10, w * 0.045);

  for (const stroke of sketch.strokes) {
    if (stroke.points.length < 2) continue;
    ctx.beginPath();
    ctx.moveTo(stroke.points[0].x * w, stroke.points[0].y * h);
    for (let i = 1; i < stroke.points.length; i++) {
      ctx.lineTo(stroke.points[i].x * w, stroke.points[i].y * h);
    }
    ctx.stroke();
  }

  const data = ctx.getImageData(0, 0, w, h).data;
  for (let i = 0; i < w * h; i++) {
    mask[i] = data[i * 4 + 3] / 255;
  }
  return mask;
}

function renderCustomAtelierComposition(
  ctx: CanvasRenderingContext2D,
  sketch: VisitorSketch,
  interpretation: InterpretationResult,
  mode: ArtistMode,
  w: number,
  h: number,
  depthMap: Float32Array,
  saliencyMap: Float32Array,
  maskMap: Float32Array
): void {
  const features = analyzeSketchGeometry(sketch);
  const hy = Math.max(0.32, Math.min(0.84, interpretation.horizonY));
  const desc = (sketch.description || sketch.title || '').toLowerCase();
  const stance = sketch.stance || interpretation.stance || 'shared';

  const isNight = /night|moon|star|space|galaxy|midnight|cosmic/.test(desc);
  const isSunset = /sunset|dusk|twilight|dawn|sunrise|fire|volcano|autumn|desert/.test(desc);
  const isSnow = /snow|winter|ice|arctic|frost|glacier/.test(desc);
  const isStorm = /storm|rain|thunder|tempest|lightning/.test(desc);
  const isOcean = /ocean|sea|wave|boat|ship|island|lighthouse|beach|whale/.test(desc);

  // 1. Atmospheric sky / studio wall backdrop aligned to detected horizon & semantic description
  const sky = ctx.createLinearGradient(0, 0, w * 0.35, h * hy);
  if (mode === 'calligrapher') {
    sky.addColorStop(0, isNight || isStorm ? '#9d9d9a' : '#ded8ca');
    sky.addColorStop(0.55, '#ede7d9');
    sky.addColorStop(1, '#f5efe0');
  } else if (mode === 'machine') {
    sky.addColorStop(0, isNight ? '#7a90b0' : '#c6d1de');
    sky.addColorStop(0.55, '#e2e4e4');
    sky.addColorStop(1, '#f0ede4');
  } else if (isNight) {
    sky.addColorStop(0, '#0f1930');
    sky.addColorStop(0.45, '#1e325c');
    sky.addColorStop(0.82, '#3d5178');
    sky.addColorStop(1, '#7c8ca6');
  } else if (isSunset) {
    sky.addColorStop(0, '#2c2952');
    sky.addColorStop(0.38, '#8a434a');
    sky.addColorStop(0.74, '#d97e48');
    sky.addColorStop(1, '#f4cb80');
  } else if (isSnow) {
    sky.addColorStop(0, '#4f6d8c');
    sky.addColorStop(0.5, '#9cb3c7');
    sky.addColorStop(1, '#e8eef2');
  } else if (isStorm) {
    sky.addColorStop(0, '#1e2736');
    sky.addColorStop(0.45, '#414f61');
    sky.addColorStop(0.8, '#8c8a82');
    sky.addColorStop(1, '#d6ba82');
  } else if (stance === 'refine') {
    // Calm studio linen backdrop that keeps focus squarely on the visitor's own forms
    sky.addColorStop(0, '#788ea6');
    sky.addColorStop(0.55, '#c4c9c8');
    sky.addColorStop(1, '#ece3d0');
  } else {
    sky.addColorStop(0, '#27426f');
    sky.addColorStop(0.38, '#5a7899');
    sky.addColorStop(0.76, '#cfa97a');
    sky.addColorStop(1, '#edd2a5');
  }
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Soft sunlit atmospheric glow / moonlight / reimagined drama
  const sunX = features.upperOrb ? features.upperOrb.cx * w : w * (stance === 'reimagine' ? 0.72 : 0.22);
  const sunY = features.upperOrb ? features.upperOrb.cy * h : h * 0.24;
  const sunGlow = ctx.createRadialGradient(sunX, sunY, w * 0.02, sunX, sunY, w * (stance === 'reimagine' ? 0.68 : 0.52));
  if (mode === 'calligrapher') {
    sunGlow.addColorStop(0, 'rgba(252, 248, 238, 0.92)');
    sunGlow.addColorStop(1, 'rgba(230, 224, 210, 0)');
  } else if (mode === 'machine') {
    sunGlow.addColorStop(0, 'rgba(248, 246, 238, 0.85)');
    sunGlow.addColorStop(1, 'rgba(180, 198, 220, 0)');
  } else if (isNight) {
    sunGlow.addColorStop(0, 'rgba(240, 244, 255, 0.92)');
    sunGlow.addColorStop(0.38, 'rgba(155, 185, 230, 0.36)');
    sunGlow.addColorStop(1, 'rgba(20, 32, 60, 0)');
  } else if (isSunset) {
    sunGlow.addColorStop(0, 'rgba(255, 238, 178, 0.96)');
    sunGlow.addColorStop(0.45, 'rgba(232, 126, 72, 0.48)');
    sunGlow.addColorStop(1, 'rgba(54, 34, 64, 0)');
  } else {
    sunGlow.addColorStop(0, 'rgba(255, 242, 200, 0.92)');
    sunGlow.addColorStop(0.42, 'rgba(232, 184, 108, 0.45)');
    sunGlow.addColorStop(1, 'rgba(46, 72, 110, 0)');
  }
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, w, h * (hy + 0.15));

  // Reimagine stance: expressive swirling atmospheric cloud ribbons
  if (stance === 'reimagine' && mode === 'painter') {
    ctx.fillStyle = isNight ? 'rgba(188, 208, 240, 0.22)' : 'rgba(242, 200, 134, 0.28)';
    ctx.beginPath();
    ctx.ellipse(w * 0.52, h * 0.22, w * 0.44, h * 0.08, -0.22, 0, Math.PI * 2);
    ctx.fill();
  }

  // Distant atmospheric hills / studio backdrop plane
  ctx.fillStyle =
    mode === 'calligrapher'
      ? 'rgba(145, 146, 142, 0.26)'
      : mode === 'machine'
      ? 'rgba(84, 106, 138, 0.22)'
      : isSnow
      ? 'rgba(165, 186, 204, 0.55)'
      : isNight
      ? 'rgba(24, 36, 58, 0.65)'
      : 'rgba(86, 98, 114, 0.48)';
  ctx.beginPath();
  ctx.moveTo(0, h * (hy + 0.02));
  ctx.bezierCurveTo(w * 0.25, h * (hy - 0.09), w * 0.55, h * (hy - 0.03), w * 0.78, h * (hy - 0.07));
  ctx.quadraticCurveTo(w * 0.92, h * (hy - 0.04), w, h * (hy + 0.02));
  ctx.lineTo(w, h);
  ctx.lineTo(0, h);
  ctx.closePath();
  ctx.fill();

  // 2. Ground / water / snow plane below detected horizon
  const ground = ctx.createLinearGradient(w * 0.15, h * hy, w * 0.85, h);
  if (mode === 'calligrapher') {
    ground.addColorStop(0, '#c8c3b8');
    ground.addColorStop(0.55, '#9d9a92');
    ground.addColorStop(1, '#5d5c58');
  } else if (mode === 'machine') {
    ground.addColorStop(0, '#d8d5cc');
    ground.addColorStop(0.55, '#9fa8b6');
    ground.addColorStop(1, '#4c5f7d');
  } else if (isOcean) {
    ground.addColorStop(0, '#3e6288');
    ground.addColorStop(0.45, '#244268');
    ground.addColorStop(1, '#122238');
  } else if (isSnow) {
    ground.addColorStop(0, '#edf1f5');
    ground.addColorStop(0.5, '#c4d2e0');
    ground.addColorStop(1, '#798da3');
  } else if (isNight) {
    ground.addColorStop(0, '#2a3748');
    ground.addColorStop(0.5, '#1d2633');
    ground.addColorStop(1, '#11161e');
  } else {
    ground.addColorStop(0, '#8d7d52');
    ground.addColorStop(0.4, '#565d3f');
    ground.addColorStop(0.75, '#3b3729');
    ground.addColorStop(1, '#211d18');
  }
  ctx.fillStyle = ground;
  ctx.fillRect(0, h * hy, w, h * (1 - hy));

  // Warm raking sunlight pool across the foreground ground plane
  const floorLight = ctx.createRadialGradient(w * 0.28, h * (hy + 0.12), w * 0.03, w * 0.36, h * (hy + 0.16), w * 0.48);
  floorLight.addColorStop(
    0,
    mode === 'calligrapher'
      ? 'rgba(246, 241, 228, 0.52)'
      : mode === 'machine'
      ? 'rgba(240, 236, 224, 0.48)'
      : 'rgba(222, 182, 108, 0.44)'
  );
  floorLight.addColorStop(1, 'rgba(30, 26, 22, 0)');
  ctx.fillStyle = floorLight;
  ctx.fillRect(0, h * hy, w, h * (1 - hy));

  // Initialize baseline depth & saliency
  for (let y = 0; y < h; y++) {
    const ny = y / h;
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      const baseDepth = ny < hy ? 0.12 + 0.14 * (ny / hy) : 0.34 + 0.44 * ((ny - hy) / (1 - hy));
      depthMap[idx] = Math.min(1, Math.max(baseDepth, maskMap[idx] * 0.88));
      saliencyMap[idx] = Math.min(1, 0.14 + maskMap[idx] * 0.86);
    }
  }

  // 3. Sculpt volumetric forms directly from the visitor's actual strokes & closed regions!
  sculptCustomStrokesOntoCanvas(
    ctx,
    sketch.strokes,
    w,
    h,
    mode,
    hy,
    depthMap,
    saliencyMap
  );
}

function sculptCustomStrokesOntoCanvas(
  ctx: CanvasRenderingContext2D,
  strokes: SketchStroke[],
  w: number,
  h: number,
  mode: ArtistMode,
  horizonY: number,
  depthMap: Float32Array,
  saliencyMap: Float32Array
): void {
  const formPalettes: Record<ArtistMode, Array<{ lit: string; mid: string; shadow: string }>> = {
    painter: [
      { lit: '#e8c47a', mid: '#b67438', shadow: '#442619' }, // Golden Ochre & Sienna
      { lit: '#c96f52', mid: '#8e3528', shadow: '#331717' }, // Cadmium Terracotta
      { lit: '#9fb074', mid: '#486a52', shadow: '#1d2d28' }, // Viridian Sage
      { lit: '#9bb4d2', mid: '#3a5682', shadow: '#18243b' }, // Ultramarine Slate
      { lit: '#efe4cc', mid: '#b9a68b', shadow: '#4c4138' }, // Warm Alabaster
    ],
    calligrapher: [
      { lit: '#cbc5b8', mid: '#5d5f60', shadow: '#191b1d' },
      { lit: '#dcd6c8', mid: '#7c7b75', shadow: '#222426' },
      { lit: '#b5afa2', mid: '#46494b', shadow: '#141618' },
    ],
    machine: [
      { lit: '#d2dce6', mid: '#42618e', shadow: '#192a48' },
      { lit: '#e0d3be', mid: '#98754e', shadow: '#3a2c1e' },
      { lit: '#c7d2de', mid: '#314f7c', shadow: '#14223b' },
    ],
  };

  const palettes = formPalettes[mode];

  strokes.forEach((stroke, idx) => {
    const pts = stroke.points;
    if (pts.length < 2) return;

    let minX = 1, maxX = 0, minY = 1, maxY = 0;
    let len = 0;
    for (let i = 0; i < pts.length; i++) {
      minX = Math.min(minX, pts[i].x);
      maxX = Math.max(maxX, pts[i].x);
      minY = Math.min(minY, pts[i].y);
      maxY = Math.max(maxY, pts[i].y);
      if (i > 0) len += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].y - pts[i - 1].y);
    }
    const spanX = maxX - minX;
    const spanY = maxY - minY;
    const cx = (minX + maxX) * 0.5;
    const cy = (minY + maxY) * 0.5;
    const diag = Math.hypot(spanX, spanY);
    const closeDist = Math.hypot(pts[pts.length - 1].x - pts[0].x, pts[pts.length - 1].y - pts[0].y);
    const isClosed = len > 0.08 && diag > 0.03 && closeDist < Math.max(0.11, diag * 0.44);
    const pal = palettes[idx % palettes.length];

    // Cast ground shadow beneath foreground shapes
    if (maxY > horizonY * 0.72 && spanX > 0.04) {
      ctx.fillStyle = mode === 'calligrapher' ? 'rgba(26, 28, 30, 0.24)' : 'rgba(22, 18, 15, 0.36)';
      ctx.beginPath();
      ctx.ellipse(
        (cx + 0.035) * w,
        Math.min(0.95, maxY + 0.015) * h,
        Math.max(0.04, spanX * 0.55) * w,
        Math.max(0.014, spanY * 0.12) * h,
        0.05,
        0,
        Math.PI * 2
      );
      ctx.fill();
    }

    if (isClosed) {
      // Closed form: volumetric sunlit 3D shaded polygon!
      const isSunOrb = cy < 0.36 && Math.abs(spanX - spanY) < Math.max(spanX, spanY) * 0.55 && diag < 0.32;
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(pts[0].x * w, pts[0].y * h);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i].x * w, pts[i].y * h);
      }
      ctx.closePath();

      if (isSunOrb && mode === 'painter') {
        const orbGrad = ctx.createRadialGradient(
          cx * w, cy * h, w * 0.01,
          cx * w, cy * h, Math.max(spanX, spanY) * w * 0.75
        );
        orbGrad.addColorStop(0, '#fff7d8');
        orbGrad.addColorStop(0.55, '#e8b65e');
        orbGrad.addColorStop(1, '#c87e3c');
        ctx.fillStyle = orbGrad;
      } else {
        // Directional north-left studio lighting across the 2D shape
        const formGrad = ctx.createRadialGradient(
          (minX + spanX * 0.28) * w,
          (minY + spanY * 0.28) * h,
          Math.max(3, diag * w * 0.06),
          (minX + spanX * 0.65) * w,
          (minY + spanY * 0.68) * h,
          Math.max(18, diag * w * 0.95)
        );
        formGrad.addColorStop(0, pal.lit);
        formGrad.addColorStop(0.48, pal.mid);
        formGrad.addColorStop(1, pal.shadow);
        ctx.fillStyle = formGrad;
      }
      ctx.fill();

      // Sunlit rim highlight along the north-left contour
      ctx.strokeStyle = mode === 'calligrapher' ? 'rgba(24, 26, 28, 0.78)' : 'rgba(255, 242, 210, 0.55)';
      ctx.lineWidth = Math.max(2.5, w * 0.011);
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.stroke();
      ctx.restore();
    } else {
      // Open gestural stroke: volumetric sculpted brush body + directional shadow & rim highlight
      const thick = Math.max(w * 0.022, Math.min(w * 0.065, diag * w * 0.14));

      // Shadowed side slightly offset down-right
      ctx.save();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.strokeStyle = pal.shadow;
      ctx.lineWidth = thick * 1.12;
      ctx.beginPath();
      ctx.moveTo(pts[0].x * w + 4, pts[0].y * h + 4);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i].x * w + 4, pts[i].y * h + 4);
      }
      ctx.stroke();

      // Rich midtone body
      ctx.strokeStyle = pal.mid;
      ctx.lineWidth = thick * 0.88;
      ctx.beginPath();
      ctx.moveTo(pts[0].x * w, pts[0].y * h);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i].x * w, pts[i].y * h);
      }
      ctx.stroke();

      // Warm lit ridge on north-left side
      ctx.strokeStyle = pal.lit;
      ctx.lineWidth = Math.max(2, thick * 0.36);
      ctx.beginPath();
      ctx.moveTo(pts[0].x * w - 2.5, pts[0].y * h - 2.5);
      for (let i = 1; i < pts.length; i++) {
        ctx.lineTo(pts[i].x * w - 2.5, pts[i].y * h - 2.5);
      }
      ctx.stroke();
      ctx.restore();
    }

    // Boost depth & saliency around sculpted visitor region
    const x0 = Math.max(0, Math.floor((minX - 0.05) * w));
    const x1 = Math.min(w - 1, Math.ceil((maxX + 0.05) * w));
    const y0 = Math.max(0, Math.floor((minY - 0.05) * h));
    const y1 = Math.min(h - 1, Math.ceil((maxY + 0.05) * h));
    for (let y = y0; y <= y1; y++) {
      for (let x = x0; x <= x1; x++) {
        const i = y * w + x;
        depthMap[i] = Math.max(depthMap[i], 0.65 + (y / h) * 0.3);
        saliencyMap[i] = Math.max(saliencyMap[i], 0.82);
      }
    }
  });
}

async function rasterizeRemoteTarget(
  imageDataUrl: string,
  sketch: VisitorSketch,
  interpretation: InterpretationResult
): Promise<ComposedTarget | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = TARGET_W;
      c.height = TARGET_H;
      const ctx = c.getContext('2d', { willReadFrequently: true });
      if (!ctx) return resolve(null);
      ctx.drawImage(img, 0, 0, TARGET_W, TARGET_H);
      const rgba = ctx.getImageData(0, 0, TARGET_W, TARGET_H).data;
      const maskMap = computeSketchMask(sketch, TARGET_W, TARGET_H);
      const depthMap = new Float32Array(TARGET_W * TARGET_H);
      const saliencyMap = new Float32Array(TARGET_W * TARGET_H);
      for (let y = 0; y < TARGET_H; y++) {
        const ny = y / TARGET_H;
        for (let x = 0; x < TARGET_W; x++) {
          const i = y * TARGET_W + x;
          depthMap[i] = Math.min(1, Math.max(ny * 0.7, maskMap[i] * 0.9));
          saliencyMap[i] = Math.min(1, 0.2 + maskMap[i] * 0.8);
        }
      }
      resolve({
        width: TARGET_W,
        height: TARGET_H,
        rgba,
        dataUrl: c.toDataURL('image/png'),
        depthMap,
        saliencyMap,
        maskMap,
      });
    };
    img.onerror = () => resolve(null);
    img.src = imageDataUrl;
  });
}

/**
 * Renders the visitor's vector sketch cleanly onto a transparent or paper-toned 2D canvas
 * (used for the 3D pinned reference easel, Provenance X-Ray shader texture, and Exhibition Plate diptych).
 */
export function renderSketchToCanvas(
  sketch: VisitorSketch,
  width: number,
  height: number,
  options: { transparent?: boolean; strokeColor?: string; paperColor?: string; lineWidth?: number } = {}
): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = width;
  c.height = height;
  const ctx = c.getContext('2d');
  if (!ctx) return c;

  if (!options.transparent) {
    ctx.fillStyle = options.paperColor || '#f7f3ea';
    ctx.fillRect(0, 0, width, height);
    // Subtle paper grain dots
    ctx.fillStyle = 'rgba(20, 19, 17, 0.025)';
    for (let i = 0; i < 180; i++) {
      const gx = ((i * 73) % 100) * 0.01 * width;
      const gy = ((i * 137) % 100) * 0.01 * height;
      ctx.fillRect(gx, gy, 2, 2);
    }
  } else {
    ctx.clearRect(0, 0, width, height);
  }

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  for (const stroke of sketch.strokes) {
    if (stroke.points.length < 2) continue;
    ctx.strokeStyle = stroke.addedMidSession
      ? options.transparent
        ? '#f0c66c'
        : '#9c5a21'
      : options.strokeColor || '#1e1b18';
    ctx.lineWidth = options.lineWidth ?? Math.max(2.2, width * 0.0085);
    ctx.beginPath();
    ctx.moveTo(stroke.points[0].x * width, stroke.points[0].y * height);
    for (let i = 1; i < stroke.points.length; i++) {
      const prev = stroke.points[i - 1];
      const curr = stroke.points[i];
      const mx = ((prev.x + curr.x) * 0.5) * width;
      const my = ((prev.y + curr.y) * 0.5) * height;
      ctx.quadraticCurveTo(prev.x * width, prev.y * height, mx, my);
    }
    const last = stroke.points[stroke.points.length - 1];
    ctx.lineTo(last.x * width, last.y * height);
    ctx.stroke();
  }

  return c;
}
