import type {
  ArtistMode,
  ComposedTarget,
  InterpretationResult,
  PigmentId,
  PlannedStroke,
  SketchStroke,
  StrokeControlPoint,
  ToolKind,
  VisitorSketch,
} from '../types';
import { STUDIO_PIGMENTS } from '../types';

interface OrientationField {
  width: number;
  height: number;
  tx: Float32Array; // tangent X in UV space
  ty: Float32Array; // tangent Y in UV space (bottom-up)
  coherence: Float32Array;
  gradMag: Float32Array;
}

const PIGMENT_LIST: Array<{ id: PigmentId; rgb: [number, number, number] }> = (
  Object.keys(STUDIO_PIGMENTS) as PigmentId[]
).map((id) => ({ id, rgb: STUDIO_PIGMENTS[id].rgb }));

function nearestPigment(rgb: [number, number, number]): PigmentId {
  let bestId: PigmentId = 'yellowOchre';
  let bestDist = Infinity;
  for (const p of PIGMENT_LIST) {
    const dr = rgb[0] - p.rgb[0];
    const dg = rgb[1] - p.rgb[1];
    const db = rgb[2] - p.rgb[2];
    const d = dr * dr * 1.1 + dg * dg * 1.3 + db * db * 0.9;
    if (d < bestDist) {
      bestDist = d;
      bestId = p.id;
    }
  }
  return bestId;
}

function pigmentClusterIndex(id: PigmentId): number {
  const order: PigmentId[] = [
    'ultramarine',
    'viridian',
    'burntUmber',
    'yellowOchre',
    'cadmiumRed',
    'ivoryBlack',
    'titaniumWhite',
  ];
  return Math.max(0, order.indexOf(id));
}

function sampleTargetColor(
  target: ComposedTarget,
  u: number,
  v: number
): [number, number, number] {
  const x = Math.max(0, Math.min(target.width - 1, Math.round(u * (target.width - 1))));
  // WebGL v=1 is top (y=0), v=0 is bottom (y=height-1)
  const y = Math.max(0, Math.min(target.height - 1, Math.round((1 - v) * (target.height - 1))));
  const i = (y * target.width + x) * 4;
  return [target.rgba[i] / 255, target.rgba[i + 1] / 255, target.rgba[i + 2] / 255];
}

function sampleFieldValue(
  arr: Float32Array,
  w: number,
  h: number,
  u: number,
  v: number
): number {
  const x = Math.max(0, Math.min(w - 1, Math.round(u * (w - 1))));
  const y = Math.max(0, Math.min(h - 1, Math.round((1 - v) * (h - 1))));
  return arr[y * w + x];
}

/**
 * Computes a 2D Structure Tensor & Edge Tangent Flow (ETF) orientation field on a downsampled grid.
 * Brushstrokes follow these tangents so paint flows naturally along contours, clouds, hills, and silhouettes.
 */
function computeStructureTensorETF(target: ComposedTarget): OrientationField {
  const fw = 96;
  const fh = 120;
  const lum = new Float32Array(fw * fh);

  for (let y = 0; y < fh; y++) {
    const sy = Math.min(target.height - 1, Math.floor((y / fh) * target.height));
    for (let x = 0; x < fw; x++) {
      const sx = Math.min(target.width - 1, Math.floor((x / fw) * target.width));
      const i = (sy * target.width + sx) * 4;
      lum[y * fw + x] =
        (0.299 * target.rgba[i] + 0.587 * target.rgba[i + 1] + 0.114 * target.rgba[i + 2]) / 255;
    }
  }

  const jxx = new Float32Array(fw * fh);
  const jxy = new Float32Array(fw * fh);
  const jyy = new Float32Array(fw * fh);
  const gradMag = new Float32Array(fw * fh);

  // Sobel gradients -> raw structure tensor
  for (let y = 1; y < fh - 1; y++) {
    for (let x = 1; x < fw - 1; x++) {
      const tl = lum[(y - 1) * fw + (x - 1)];
      const t = lum[(y - 1) * fw + x];
      const tr = lum[(y - 1) * fw + (x + 1)];
      const l = lum[y * fw + (x - 1)];
      const r = lum[y * fw + (x + 1)];
      const bl = lum[(y + 1) * fw + (x - 1)];
      const b = lum[(y + 1) * fw + x];
      const br = lum[(y + 1) * fw + (x + 1)];

      const gx = (tr + 2 * r + br) - (tl + 2 * l + bl);
      // Invert gy so tangent aligns with WebGL bottom-up UV space
      const gy = -((bl + 2 * b + br) - (tl + 2 * t + tr));
      const idx = y * fw + x;
      jxx[idx] = gx * gx;
      jxy[idx] = gx * gy;
      jyy[idx] = gy * gy;
      gradMag[idx] = Math.hypot(gx, gy);
    }
  }

  // Smooth the structure tensor (2 separable box passes) for coherent ETF flow
  const smooth = (src: Float32Array): Float32Array => {
    const tmp = new Float32Array(fw * fh);
    const dst = new Float32Array(fw * fh);
    const r = 2;
    for (let y = 0; y < fh; y++) {
      for (let x = 0; x < fw; x++) {
        let s = 0, c = 0;
        for (let dx = -r; dx <= r; dx++) {
          const xx = x + dx;
          if (xx >= 0 && xx < fw) {
            s += src[y * fw + xx];
            c++;
          }
        }
        tmp[y * fw + x] = s / c;
      }
    }
    for (let y = 0; y < fh; y++) {
      for (let x = 0; x < fw; x++) {
        let s = 0, c = 0;
        for (let dy = -r; dy <= r; dy++) {
          const yy = y + dy;
          if (yy >= 0 && yy < fh) {
            s += tmp[yy * fw + x];
            c++;
          }
        }
        dst[y * fw + x] = s / c;
      }
    }
    return dst;
  };

  const sxx = smooth(smooth(jxx));
  const sxy = smooth(smooth(jxy));
  const syy = smooth(smooth(jyy));

  const tx = new Float32Array(fw * fh);
  const ty = new Float32Array(fw * fh);
  const coherence = new Float32Array(fw * fh);

  for (let i = 0; i < fw * fh; i++) {
    const a = sxx[i];
    const b = sxy[i];
    const c = syy[i];
    const trace = a + c;
    const diff = a - c;
    const disc = Math.sqrt(Math.max(0, diff * diff + 4 * b * b));
    const l1 = 0.5 * (trace + disc);
    const l2 = 0.5 * (trace - disc);

    // Minor eigenvector is the Edge Tangent (perpendicular to gradient!)
    let vx = -b;
    let vy = a - l2;
    const len = Math.hypot(vx, vy);
    if (len > 1e-5) {
      vx /= len;
      vy /= len;
    } else {
      // Flat region -> gentle classical painterly diagonal/horizontal flow
      vx = 0.94;
      vy = 0.34;
    }
    // Keep tangent consistently oriented left-to-right when mostly horizontal
    if (vx < -0.15) {
      vx = -vx;
      vy = -vy;
    }
    tx[i] = vx;
    ty[i] = vy;
    coherence[i] = trace > 1e-5 ? (l1 - l2) / trace : 0;
  }

  return { width: fw, height: fh, tx, ty, coherence, gradMag };
}

function sampleTangent(
  etf: OrientationField,
  u: number,
  v: number
): [number, number, number] {
  const x = Math.max(0, Math.min(etf.width - 1, Math.round(u * (etf.width - 1))));
  const y = Math.max(0, Math.min(etf.height - 1, Math.round((1 - v) * (etf.height - 1))));
  const i = y * etf.width + x;
  return [etf.tx[i], etf.ty[i], etf.coherence[i]];
}

function traceETFStreamline(
  target: ComposedTarget,
  etf: OrientationField,
  startU: number,
  startV: number,
  stepLen: number,
  maxSteps: number,
  colorTolerance: number,
  seedColor: [number, number, number],
  basePressure = 0.8
): StrokeControlPoint[] {
  const traceDir = (sign: number): Array<[number, number]> => {
    const pts: Array<[number, number]> = [];
    let u = startU;
    let v = startV;
    let prevDx = 0;
    let prevDy = 0;
    for (let s = 0; s < maxSteps; s++) {
      let [dx, dy] = sampleTangent(etf, u, v);
      dx *= sign;
      dy *= sign;
      if (s > 0 && dx * prevDx + dy * prevDy < 0) {
        dx = -dx;
        dy = -dy;
      }
      prevDx = dx;
      prevDy = dy;
      const nu = u + dx * stepLen;
      const nv = v + dy * stepLen * 0.8; // compensate 4:5 aspect
      if (nu < 0.025 || nu > 0.975 || nv < 0.025 || nv > 0.975) break;
      const col = sampleTargetColor(target, nu, nv);
      const cd = Math.hypot(
        col[0] - seedColor[0],
        col[1] - seedColor[1],
        col[2] - seedColor[2]
      );
      if (cd > colorTolerance && s > 1) break;
      pts.push([nu, nv]);
      u = nu;
      v = nv;
    }
    return pts;
  };

  const back = traceDir(-1).reverse();
  const fwd = traceDir(1);
  const combined: Array<[number, number]> = [...back, [startU, startV], ...fwd];

  return combined.map(([u, v], idx) => {
    const t = combined.length > 1 ? idx / (combined.length - 1) : 0.5;
    // Taper entry and exit pressure like a real hand lifting smoothly off linen
    const env = Math.sin(t * Math.PI);
    return {
      u,
      v,
      pressure: Math.max(0.28, basePressure * (0.45 + 0.55 * env)),
    };
  });
}

function createRng(seedVal: number): () => number {
  let s = seedVal >>> 0 || 12345;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function simplifyPolyline(pts: Array<{ x: number; y: number; pressure?: number }>, maxPoints = 14): StrokeControlPoint[] {
  if (pts.length <= 2) {
    return pts.map((p) => ({
      u: Math.max(0.03, Math.min(0.97, p.x)),
      v: Math.max(0.03, Math.min(0.97, 1 - p.y)),
      pressure: p.pressure ?? 0.72,
    }));
  }
  const step = Math.max(1, Math.floor((pts.length - 1) / (maxPoints - 1)));
  const out: StrokeControlPoint[] = [];
  for (let i = 0; i < pts.length; i += step) {
    const p = pts[i];
    out.push({
      u: Math.max(0.03, Math.min(0.97, p.x)),
      v: Math.max(0.03, Math.min(0.97, 1 - p.y)),
      pressure: p.pressure ?? 0.72,
    });
  }
  const last = pts[pts.length - 1];
  const prev = out[out.length - 1];
  if (Math.hypot(prev.u - last.x, prev.v - (1 - last.y)) > 0.008) {
    out.push({
      u: Math.max(0.03, Math.min(0.97, last.x)),
      v: Math.max(0.03, Math.min(0.97, 1 - last.y)),
      pressure: last.pressure ?? 0.65,
    });
  }
  return out;
}

/**
 * Generates the complete 5-stage semantic painterly brushstroke plan for a commission.
 */
export function buildPainterlyStrokePlan(
  sketch: VisitorSketch,
  target: ComposedTarget,
  interpretation: InterpretationResult,
  mode: ArtistMode
): PlannedStroke[] {
  const etf = computeStructureTensorETF(target);
  const rng = createRng(
    sketch.strokes.length * 997 +
      mode.charCodeAt(0) * 131 +
      Math.round(interpretation.horizonY * 1000)
  );
  const strokes: PlannedStroke[] = [];
  let nextId = 1;

  // =========================================================================
  // STAGE 1: Gesture & Sightlines (Directly translating the visitor's drawing!)
  // =========================================================================
  const stage1Tool: ToolKind =
    mode === 'painter' ? 'charcoal' : mode === 'calligrapher' ? 'bamboo' : 'silverpoint';

  // For The Machine: add crisp drafting construction frame, horizon axis & proportional bounding ticks FIRST
  if (mode === 'machine') {
    const hyV = 1 - interpretation.horizonY;
    const fx = interpretation.focalPoint[0];
    const fyV = 1 - interpretation.focalPoint[1];
    const sightColor: [number, number, number] = [0.22, 0.30, 0.44];

    // Horizon datum line
    strokes.push({
      id: nextId++,
      stage: 1,
      tool: 'silverpoint',
      points: [
        { u: 0.05, v: hyV, pressure: 0.55 },
        { u: 0.50, v: hyV, pressure: 0.62 },
        { u: 0.95, v: hyV, pressure: 0.52 },
      ],
      color: sightColor,
      width: 0.0055,
      opacity: 0.45,
      impasto: 0.04,
      wetness: 0.2,
      bristleRoughness: 0.3,
      capillaryBleed: 0,
      pigmentId: 'ivoryBlack',
      pigmentCluster: 5,
      speed: 1.45,
    });

    // Vertical focal sightline
    strokes.push({
      id: nextId++,
      stage: 1,
      tool: 'silverpoint',
      points: [
        { u: fx, v: 0.08, pressure: 0.5 },
        { u: fx, v: fyV, pressure: 0.6 },
        { u: fx, v: 0.92, pressure: 0.5 },
      ],
      color: sightColor,
      width: 0.0048,
      opacity: 0.38,
      impasto: 0.04,
      wetness: 0.2,
      bristleRoughness: 0.3,
      capillaryBleed: 0,
      pigmentId: 'ivoryBlack',
      pigmentCluster: 5,
      speed: 1.5,
    });

    // Corner registration ticks
    const ticks: Array<[[number, number], [number, number]]> = [
      [[0.07, 0.91], [0.13, 0.91]],
      [[0.07, 0.91], [0.07, 0.85]],
      [[0.93, 0.09], [0.87, 0.09]],
      [[0.93, 0.09], [0.93, 0.15]],
    ];
    for (const [a, b] of ticks) {
      strokes.push({
        id: nextId++,
        stage: 1,
        tool: 'silverpoint',
        points: [
          { u: a[0], v: a[1], pressure: 0.6 },
          { u: b[0], v: b[1], pressure: 0.55 },
        ],
        color: [0.18, 0.26, 0.42],
        width: 0.005,
        opacity: 0.55,
        impasto: 0.04,
        wetness: 0.2,
        bristleRoughness: 0.25,
        capillaryBleed: 0,
        pigmentId: 'ultramarine',
        pigmentCluster: 0,
        speed: 1.65,
      });
    }
  }

  // Trace the visitor's actual vector strokes onto the studio canvas
  for (const vs of sketch.strokes) {
    if (vs.points.length < 2) continue;
    const simplified = simplifyPolyline(vs.points, mode === 'calligrapher' ? 10 : 14);
    if (simplified.length < 2) continue;

    const col: [number, number, number] =
      mode === 'painter'
        ? [0.22, 0.19, 0.16] // Warm vine charcoal
        : mode === 'calligrapher'
        ? [0.42, 0.42, 0.41] // Pale diluted guiding sumi wash
        : [0.22, 0.26, 0.34]; // Crisp silverpoint graphite

    strokes.push({
      id: nextId++,
      stage: 1,
      tool: stage1Tool,
      points: simplified,
      color: col,
      width: mode === 'calligrapher' ? 0.014 : mode === 'machine' ? 0.0065 : 0.011,
      opacity: mode === 'calligrapher' ? 0.42 : mode === 'machine' ? 0.62 : 0.56,
      impasto: 0.05,
      wetness: mode === 'calligrapher' ? 0.78 : 0.12,
      bristleRoughness: 0.65,
      capillaryBleed: mode === 'calligrapher' ? 0.55 : 0.0,
      pigmentId: 'ivoryBlack',
      pigmentCluster: 5,
      speed: mode === 'calligrapher' ? 0.85 : 1.15,
      pauseBefore: mode === 'calligrapher' ? 0.35 : 0.05,
    });
  }

  // =========================================================================
  // STAGE 2: Atmospheric Underpainting (Broad translucent washes)
  // =========================================================================
  const stage2Strokes: PlannedStroke[] = [];
  if (mode === 'calligrapher') {
    // Calligrapher: only 10–14 wide, watery ink-mist atmospheric washes — preserve luminous open Xuan paper!
    const rows = 5;
    const cols = 4;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const u = (c + 0.5 + (rng() - 0.5) * 0.35) / cols;
        const v = 1 - (r + 0.5 + (rng() - 0.5) * 0.3) / rows;
        const col = sampleTargetColor(target, u, v);
        const lum = 0.299 * col[0] + 0.587 * col[1] + 0.114 * col[2];
        // Leave very bright sky areas as untouched Xuan rice paper negative space!
        if (lum > 0.84) continue;

        const pts = traceETFStreamline(target, etf, u, v, 0.048, 5, 0.28, col, 0.72);
        if (pts.length < 2) continue;
        stage2Strokes.push({
          id: nextId++,
          stage: 2,
          tool: 'bamboo',
          points: pts,
          color: col,
          width: 0.068 + rng() * 0.024,
          opacity: 0.32 + (1 - lum) * 0.25,
          impasto: 0.06,
          wetness: 0.92,
          bristleRoughness: 0.45,
          capillaryBleed: 0.92,
          pigmentId: 'ivoryBlack',
          pigmentCluster: 5,
          speed: 0.72,
          pauseBefore: 0.22,
        });
      }
    }
  } else {
    // Painter & Machine: sweeping atmospheric sky + ground wash passes
    const rows = mode === 'painter' ? 5 : 5;
    const cols = mode === 'painter' ? 5 : 4;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const u = Math.max(0.05, Math.min(0.95, (c + 0.5 + (rng() - 0.5) * 0.38) / cols));
        const v = Math.max(0.05, Math.min(0.95, 1 - (r + 0.5 + (rng() - 0.5) * 0.35) / rows));
        const col = sampleTargetColor(target, u, v);
        const lum = 0.299 * col[0] + 0.587 * col[1] + 0.114 * col[2];
        // Machine leaves crisp bright cotton rag partially untouched
        if (mode === 'machine' && lum > 0.89 && rng() > 0.4) continue;

        const pts = traceETFStreamline(target, etf, u, v, 0.045, 5, 0.34, col, 0.78);
        if (pts.length < 2) continue;
        const pid = nearestPigment(col);
        stage2Strokes.push({
          id: nextId++,
          stage: 2,
          tool: mode === 'machine' ? 'silverpoint' : 'filbert',
          points: pts,
          color: col,
          width: mode === 'painter' ? 0.072 + rng() * 0.022 : 0.062 + rng() * 0.018,
          opacity: mode === 'painter' ? 0.54 : 0.36,
          impasto: mode === 'painter' ? 0.34 : 0.08,
          wetness: mode === 'painter' ? 0.86 : 0.72,
          bristleRoughness: mode === 'painter' ? 0.52 : 0.35,
          capillaryBleed: mode === 'machine' ? 0.22 : 0.0,
          pigmentId: pid,
          pigmentCluster: pigmentClusterIndex(pid),
          speed: mode === 'painter' ? 1.05 : 1.25,
        });
      }
    }
  }
  // Cluster Stage 2 washes by pigment so the artist paints sky blues together, then warm ochres, etc.
  stage2Strokes.sort((a, b) => a.pigmentCluster - b.pigmentCluster || b.points[0].v - a.points[0].v);
  strokes.push(...stage2Strokes);

  // =========================================================================
  // STAGE 3: Form & Mass Modeling (ETF-aligned back-to-front by regional depth)
  // =========================================================================
  interface CandidateStroke {
    stroke: PlannedStroke;
    depth: number;
  }
  const stage3Candidates: CandidateStroke[] = [];
  const s3GridX = mode === 'calligrapher' ? 6 : mode === 'machine' ? 8 : 9;
  const s3GridY = mode === 'calligrapher' ? 7 : mode === 'machine' ? 9 : 11;

  for (let r = 0; r < s3GridY; r++) {
    for (let c = 0; c < s3GridX; c++) {
      const u = Math.max(0.04, Math.min(0.96, (c + 0.5 + (rng() - 0.5) * 0.55) / s3GridX));
      const v = Math.max(0.04, Math.min(0.96, 1 - (r + 0.5 + (rng() - 0.5) * 0.55) / s3GridY));
      const depth = sampleFieldValue(target.depthMap, target.width, target.height, u, v);
      const sal = sampleFieldValue(target.saliencyMap, target.width, target.height, u, v);
      const col = sampleTargetColor(target, u, v);
      const lum = 0.299 * col[0] + 0.587 * col[1] + 0.114 * col[2];

      if (mode === 'calligrapher') {
        // Calligrapher focuses decisively on darker ink forms and salient contours
        if (lum > 0.72 && sal < 0.45) continue;
        if (rng() > 0.45 + sal * 0.55) continue;
      } else if (sal < 0.22 && rng() > 0.55) {
        continue;
      }

      const stepLen = mode === 'calligrapher' ? 0.038 : 0.028;
      const maxSteps = mode === 'calligrapher' ? 6 : 5;
      const pts = traceETFStreamline(target, etf, u, v, stepLen, maxSteps, 0.24, col, 0.82);
      if (pts.length < 2) continue;

      const pid = nearestPigment(col);
      stage3Candidates.push({
        depth,
        stroke: {
          id: nextId++,
          stage: 3,
          tool:
            mode === 'calligrapher'
              ? 'bamboo'
              : mode === 'machine'
              ? 'silverpoint'
              : 'filbert',
          points: pts,
          color: col,
          width:
            mode === 'calligrapher'
              ? 0.032 + (1 - lum) * 0.022
              : mode === 'machine'
              ? 0.026 + rng() * 0.012
              : 0.036 + rng() * 0.015,
          opacity: mode === 'calligrapher' ? 0.68 : mode === 'machine' ? 0.48 : 0.74,
          impasto: mode === 'painter' ? 0.62 : 0.10,
          wetness: mode === 'painter' ? 0.90 : mode === 'calligrapher' ? 0.85 : 0.55,
          bristleRoughness: mode === 'calligrapher' ? 0.68 : 0.58,
          capillaryBleed: mode === 'calligrapher' ? 0.75 : 0.0,
          pigmentId: pid,
          pigmentCluster: pigmentClusterIndex(pid),
          speed: mode === 'calligrapher' ? 0.68 : 1.0,
          pauseBefore: mode === 'calligrapher' ? 0.30 : 0.0,
        },
      });
    }
  }
  // Order back-to-front by regional depth, with pigment sub-clustering inside each depth band!
  stage3Candidates.sort((a, b) => {
    const bandA = Math.floor(a.depth * 3);
    const bandB = Math.floor(b.depth * 3);
    if (bandA !== bandB) return bandA - bandB;
    return a.stroke.pigmentCluster - b.stroke.pigmentCluster;
  });
  strokes.push(...stage3Candidates.map((c) => c.stroke));

  // =========================================================================
  // STAGE 4: Color Refinement & Palette Grouping (Focal anatomy & contrast)
  // =========================================================================
  const stage4Strokes: PlannedStroke[] = [];
  const s4TargetCount = mode === 'calligrapher' ? 18 : mode === 'machine' ? 48 : 68;
  let attempts = 0;

  while (stage4Strokes.length < s4TargetCount && attempts < s4TargetCount * 10) {
    attempts++;
    const u = 0.05 + rng() * 0.90;
    const v = 0.05 + rng() * 0.90;
    const sal = sampleFieldValue(target.saliencyMap, target.width, target.height, u, v);
    const [, , coh] = sampleTangent(etf, u, v);
    const gx = Math.floor(u * (etf.width - 1));
    const gy = Math.floor((1 - v) * (etf.height - 1));
    const edgeStrength = etf.gradMag[gy * etf.width + gx];

    // Bias strongly toward high-saliency regions & strong structural contours
    const score = sal * 0.65 + Math.min(1, edgeStrength * 1.4) * 0.35 + coh * 0.15;
    if (rng() > score) continue;

    const col = sampleTargetColor(target, u, v);
    const lum = 0.299 * col[0] + 0.587 * col[1] + 0.114 * col[2];
    if (mode === 'calligrapher' && lum > 0.62) continue;

    const pts = traceETFStreamline(
      target,
      etf,
      u,
      v,
      mode === 'calligrapher' ? 0.032 : 0.020,
      mode === 'calligrapher' ? 5 : 4,
      0.19,
      col,
      0.86
    );
    if (pts.length < 2) continue;

    const pid = nearestPigment(col);
    stage4Strokes.push({
      id: nextId++,
      stage: 4,
      tool:
        mode === 'calligrapher'
          ? 'bamboo'
          : mode === 'machine'
          ? 'silverpoint'
          : rng() > 0.38
          ? 'sable'
          : 'filbert',
      points: pts,
      color: col,
      width:
        mode === 'calligrapher'
          ? 0.016 + (1 - lum) * 0.014
          : mode === 'machine'
          ? 0.009 + rng() * 0.008
          : 0.019 + rng() * 0.012,
      opacity: mode === 'calligrapher' ? 0.88 : mode === 'machine' ? 0.68 : 0.84,
      impasto: mode === 'painter' ? 0.78 : 0.12,
      wetness: mode === 'painter' ? 0.94 : mode === 'calligrapher' ? 0.72 : 0.35,
      bristleRoughness: mode === 'calligrapher' ? 0.82 : 0.55,
      capillaryBleed: mode === 'calligrapher' ? 0.42 : 0.0,
      pigmentId: pid,
      pigmentCluster: pigmentClusterIndex(pid),
      speed: mode === 'calligrapher' ? 0.92 : 1.08,
      pauseBefore: mode === 'calligrapher' ? 0.28 : 0.0,
    });
  }

  // Cluster Stage 4 strictly by pigment proximity so the artist dips once and paints 4–10 related strokes!
  stage4Strokes.sort((a, b) => a.pigmentCluster - b.pigmentCluster);
  strokes.push(...stage4Strokes);

  // =========================================================================
  // STAGE 5: Impasto Accents, Crisp Highlights & Final Appraisal
  // =========================================================================
  const stage5Strokes: PlannedStroke[] = [];
  const s5Count = mode === 'calligrapher' ? 10 : mode === 'machine' ? 20 : 28;
  let s5Attempts = 0;

  while (stage5Strokes.length < s5Count && s5Attempts < s5Count * 16) {
    s5Attempts++;
    const u = 0.06 + rng() * 0.88;
    const v = 0.06 + rng() * 0.88;
    const col = sampleTargetColor(target, u, v);
    const lum = 0.299 * col[0] + 0.587 * col[1] + 0.114 * col[2];
    const sal = sampleFieldValue(target.saliencyMap, target.width, target.height, u, v);

    // Painter picks luminous sunlit highlights & rich dark focal accents; Calligrapher picks decisive darkest ink accents
    if (mode === 'calligrapher') {
      if (lum > 0.34 || sal < 0.42) continue;
    } else if (mode === 'machine') {
      const gx = Math.floor(u * (etf.width - 1));
      const gy = Math.floor((1 - v) * (etf.height - 1));
      if (etf.gradMag[gy * etf.width + gx] < 0.26) continue;
    } else {
      const isHighlight = lum > 0.66 && sal > 0.36;
      const isDeepAccent = lum < 0.22 && sal > 0.65;
      if (!isHighlight && !isDeepAccent) continue;
    }

    const pts = traceETFStreamline(target, etf, u, v, 0.017, 3, 0.22, col, 0.94);
    if (pts.length < 2) continue;

    // Slight luminous lift on sunlit impasto highlights for Painter
    const boostedCol: [number, number, number] =
      mode === 'painter' && lum > 0.64
        ? [
            Math.min(0.99, col[0] * 1.07 + 0.03),
            Math.min(0.99, col[1] * 1.06 + 0.025),
            Math.min(0.98, col[2] * 1.04 + 0.015),
          ]
        : col;

    const pid = nearestPigment(boostedCol);
    stage5Strokes.push({
      id: nextId++,
      stage: 5,
      tool:
        mode === 'calligrapher'
          ? 'bamboo'
          : mode === 'machine'
          ? 'silverpoint'
          : rng() > 0.45
          ? 'knife'
          : 'sable',
      points: pts,
      color: boostedCol,
      width:
        mode === 'calligrapher'
          ? 0.012 + rng() * 0.008
          : mode === 'machine'
          ? 0.0065
          : 0.016 + rng() * 0.010,
      opacity: mode === 'painter' ? 0.94 : 0.90,
      impasto: mode === 'painter' ? 1.0 : 0.18,
      wetness: mode === 'painter' ? 1.0 : 0.55,
      bristleRoughness: mode === 'calligrapher' ? 0.92 : 0.45,
      capillaryBleed: mode === 'calligrapher' ? 0.25 : 0.0,
      pigmentId: pid,
      pigmentCluster: pigmentClusterIndex(pid),
      speed: mode === 'calligrapher' ? 1.15 : 0.88,
      pauseBefore: mode === 'calligrapher' ? 0.35 : 0.08,
    });
  }
  stage5Strokes.sort((a, b) => a.pigmentCluster - b.pigmentCluster);
  strokes.push(...stage5Strokes);

  // Calligrapher traditional cinnabar red studio seal stamp in lower-left corner!
  if (mode === 'calligrapher') {
    strokes.push({
      id: nextId++,
      stage: 5,
      tool: 'knife',
      points: [
        { u: 0.11, v: 0.13, pressure: 0.92 },
        { u: 0.11, v: 0.115, pressure: 0.92 },
      ],
      color: [0.74, 0.21, 0.16],
      width: 0.017,
      opacity: 0.90,
      impasto: 0.25,
      wetness: 0.45,
      bristleRoughness: 0.35,
      capillaryBleed: 0.08,
      pigmentId: 'cadmiumRed',
      pigmentCluster: 4,
      speed: 0.65,
      pauseBefore: 0.45,
      dipBefore: true,
    });
  }

  // Assign authentic palette dip, rag wipe, and turpentine rinse choreography across pigment cluster transitions
  let lastPigment: PigmentId | null = null;
  let strokesSinceDip = 0;
  let lastStage = 0;
  for (let i = 0; i < strokes.length; i++) {
    const st = strokes[i];
    const stageChanged = st.stage !== lastStage;
    const pigmentChanged = lastPigment !== null && st.pigmentId !== lastPigment;
    const maxRun = mode === 'calligrapher' ? 3 : st.stage === 2 ? 5 : 7;

    if (st.stage >= 2) {
      if (stageChanged || pigmentChanged || strokesSinceDip >= maxRun) {
        st.dipBefore = true;
        if (pigmentChanged && st.stage >= 3 && i % 2 === 0) {
          st.rinseBefore = true;
        } else if (stageChanged && st.stage >= 3) {
          st.wipeBefore = true;
        }
        strokesSinceDip = 0;
      } else {
        strokesSinceDip++;
      }
    }
    lastPigment = st.pigmentId;
    lastStage = st.stage;
  }

  return strokes;
}

/**
 * Generates responsive painterly strokes when the visitor adds a new mark mid-session ("Two Minds, One Canvas").
 */
export function planInterventionStrokes(
  newStrokes: SketchStroke[],
  mode: ArtistMode,
  startId: number
): PlannedStroke[] {
  const out: PlannedStroke[] = [];
  let id = startId;

  const accentColors: Record<ArtistMode, { shadow: [number, number, number]; mid: [number, number, number]; lit: [number, number, number]; pid: PigmentId }> = {
    painter: {
      shadow: [0.24, 0.18, 0.16],
      mid: [0.76, 0.38, 0.23], // Warm Cadmium-Ochre dialogue mark
      lit: [0.95, 0.84, 0.56], // Luminous gold impasto accent
      pid: 'cadmiumRed',
    },
    calligrapher: {
      shadow: [0.12, 0.13, 0.14],
      mid: [0.26, 0.27, 0.28],
      lit: [0.72, 0.22, 0.16],
      pid: 'ivoryBlack',
    },
    machine: {
      shadow: [0.16, 0.26, 0.48],
      mid: [0.25, 0.42, 0.72],
      lit: [0.88, 0.76, 0.48],
      pid: 'ultramarine',
    },
  };
  const pal = accentColors[mode];

  for (const s of newStrokes) {
    if (s.points.length < 2) continue;
    const basePts = simplifyPolyline(s.points, 14);
    if (basePts.length < 2) continue;

    // 1. Volumetric shadow anchor offset slightly down-right
    out.push({
      id: id++,
      stage: 3,
      tool: mode === 'calligrapher' ? 'bamboo' : mode === 'machine' ? 'silverpoint' : 'filbert',
      points: basePts.map((p) => ({
        u: Math.min(0.97, p.u + 0.008),
        v: Math.max(0.03, p.v - 0.008),
        pressure: p.pressure * 0.85,
      })),
      color: pal.shadow,
      width: mode === 'calligrapher' ? 0.022 : 0.028,
      opacity: 0.65,
      impasto: mode === 'painter' ? 0.55 : 0.12,
      wetness: 0.92,
      bristleRoughness: 0.58,
      capillaryBleed: mode === 'calligrapher' ? 0.68 : 0.0,
      pigmentId: 'burntUmber',
      pigmentCluster: 2,
      speed: 0.92,
      dipBefore: true,
      isIntervention: true,
    });

    // 2. Expressive body stroke directly along visitor's new mark
    out.push({
      id: id++,
      stage: 4,
      tool: mode === 'calligrapher' ? 'bamboo' : mode === 'machine' ? 'silverpoint' : 'filbert',
      points: basePts,
      color: pal.mid,
      width: mode === 'calligrapher' ? 0.018 : 0.024,
      opacity: 0.86,
      impasto: mode === 'painter' ? 0.82 : 0.14,
      wetness: 0.95,
      bristleRoughness: 0.52,
      capillaryBleed: mode === 'calligrapher' ? 0.48 : 0.0,
      pigmentId: pal.pid,
      pigmentCluster: 4,
      speed: 0.95,
      dipBefore: true,
      isIntervention: true,
    });

    // 3. Sunlit impasto rim highlight along the north-left edge
    out.push({
      id: id++,
      stage: 5,
      tool: mode === 'calligrapher' ? 'bamboo' : mode === 'machine' ? 'silverpoint' : 'sable',
      points: basePts.map((p) => ({
        u: Math.max(0.03, p.u - 0.005),
        v: Math.min(0.97, p.v + 0.005),
        pressure: p.pressure * 0.9,
      })),
      color: pal.lit,
      width: mode === 'painter' ? 0.013 : 0.010,
      opacity: 0.92,
      impasto: mode === 'painter' ? 0.98 : 0.18,
      wetness: 1.0,
      bristleRoughness: 0.4,
      capillaryBleed: 0.0,
      pigmentId: 'yellowOchre',
      pigmentCluster: 3,
      speed: 0.9,
      isIntervention: true,
    });
  }

  return out;
}

/**
 * Generates the artist's subtle calligraphic monogram in the lower-right corner ("II" / Second Hand cipher).
 */
export function planArtistSignatureStrokes(
  mode: ArtistMode,
  startId: number
): PlannedStroke[] {
  const sigColor: [number, number, number] =
    mode === 'calligrapher'
      ? [0.74, 0.21, 0.16]
      : mode === 'machine'
      ? [0.16, 0.26, 0.48]
      : [0.22, 0.16, 0.12];

  const base: Omit<PlannedStroke, 'id' | 'points'> = {
    stage: 5,
    tool: mode === 'calligrapher' ? 'bamboo' : mode === 'machine' ? 'silverpoint' : 'sable',
    color: sigColor,
    width: 0.0062,
    opacity: 0.88,
    impasto: mode === 'painter' ? 0.45 : 0.1,
    wetness: 0.85,
    bristleRoughness: 0.35,
    capillaryBleed: mode === 'calligrapher' ? 0.15 : 0,
    pigmentId: mode === 'calligrapher' ? 'cadmiumRed' : 'burntUmber',
    pigmentCluster: 2,
    speed: 0.85,
    isSignature: true,
  };

  return [
    // Stylized "II" atelier monogram + underline flourish at lower-right (u: 0.82..0.92, v: 0.05..0.11)
    {
      ...base,
      id: startId,
      dipBefore: true,
      points: [
        { u: 0.845, v: 0.102, pressure: 0.72 },
        { u: 0.840, v: 0.062, pressure: 0.78 },
      ],
    },
    {
      ...base,
      id: startId + 1,
      points: [
        { u: 0.875, v: 0.104, pressure: 0.75 },
        { u: 0.869, v: 0.060, pressure: 0.82 },
      ],
    },
    {
      ...base,
      id: startId + 2,
      points: [
        { u: 0.830, v: 0.058, pressure: 0.65 },
        { u: 0.865, v: 0.054, pressure: 0.72 },
        { u: 0.910, v: 0.062, pressure: 0.55 },
      ],
    },
  ];
}
