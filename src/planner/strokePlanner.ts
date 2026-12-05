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
 * Lightweight 96x120 residual canvas estimator (Hertzmann coarse-to-fine painterly rendering).
 * Tracks where the painting still differs from the target so fine brushes target real detail!
 */
class ResidualCanvasTracker {
  public readonly w = 96;
  public readonly h = 120;
  public readonly targetRgb: Float32Array;
  public readonly currentRgb: Float32Array;

  constructor(target: ComposedTarget, groundRgb: [number, number, number]) {
    this.targetRgb = new Float32Array(this.w * this.h * 3);
    this.currentRgb = new Float32Array(this.w * this.h * 3);

    for (let y = 0; y < this.h; y++) {
      const sy = Math.min(target.height - 1, Math.floor(((y + 0.5) / this.h) * target.height));
      for (let x = 0; x < this.w; x++) {
        const sx = Math.min(target.width - 1, Math.floor(((x + 0.5) / this.w) * target.width));
        const ti = (sy * target.width + sx) * 4;
        const oi = (y * this.w + x) * 3;
        this.targetRgb[oi + 0] = target.rgba[ti + 0] / 255;
        this.targetRgb[oi + 1] = target.rgba[ti + 1] / 255;
        this.targetRgb[oi + 2] = target.rgba[ti + 2] / 255;

        this.currentRgb[oi + 0] = groundRgb[0];
        this.currentRgb[oi + 1] = groundRgb[1];
        this.currentRgb[oi + 2] = groundRgb[2];
      }
    }
  }

  public pixelError(x: number, y: number): number {
    const i = (y * this.w + x) * 3;
    const dr = this.targetRgb[i + 0] - this.currentRgb[i + 0];
    const dg = this.targetRgb[i + 1] - this.currentRgb[i + 1];
    const db = this.targetRgb[i + 2] - this.currentRgb[i + 2];
    return Math.sqrt(dr * dr * 0.30 + dg * dg * 0.59 + db * db * 0.11);
  }

  public splatStroke(stroke: PlannedStroke): void {
    const rPx = Math.max(1.2, stroke.width * this.w * 0.95);
    const rCeil = Math.ceil(rPx);
    const alpha = Math.min(0.92, stroke.opacity * 0.85);
    const pts = stroke.points;

    for (let p = 0; p < pts.length; p++) {
      const pt = pts[p];
      const col = pt.color || stroke.color;
      const cx = pt.u * (this.w - 1);
      const cy = (1 - pt.v) * (this.h - 1);
      const x0 = Math.max(0, Math.floor(cx - rCeil));
      const x1 = Math.min(this.w - 1, Math.ceil(cx + rCeil));
      const y0 = Math.max(0, Math.floor(cy - rCeil));
      const y1 = Math.min(this.h - 1, Math.ceil(cy + rCeil));
      const r2 = rPx * rPx;

      for (let y = y0; y <= y1; y++) {
        const dy = y - cy;
        for (let x = x0; x <= x1; x++) {
          const dx = x - cx;
          const d2 = dx * dx + dy * dy;
          if (d2 > r2) continue;
          const falloff = 1 - Math.sqrt(d2) / Math.max(rPx, 0.5);
          const a = alpha * (0.45 + 0.55 * falloff);
          const i = (y * this.w + x) * 3;
          this.currentRgb[i + 0] = this.currentRgb[i + 0] * (1 - a) + col[0] * a;
          this.currentRgb[i + 1] = this.currentRgb[i + 1] * (1 - a) + col[1] * a;
          this.currentRgb[i + 2] = this.currentRgb[i + 2] * (1 - a) + col[2] * a;
        }
      }
    }
  }
}

/**
 * Computes a 2D Structure Tensor & Edge Tangent Flow (ETF) orientation field.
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

      const gx = tr + 2 * r + br - (tl + 2 * l + bl);
      const gy = -(bl + 2 * b + br - (tl + 2 * t + tr));
      const idx = y * fw + x;
      jxx[idx] = gx * gx;
      jxy[idx] = gx * gy;
      jyy[idx] = gy * gy;
      gradMag[idx] = Math.hypot(gx, gy);
    }
  }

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

    let vx = -b;
    let vy = a - l2;
    const len = Math.hypot(vx, vy);
    if (len > 1e-5) {
      vx /= len;
      vy /= len;
    } else {
      vx = 0.94;
      vy = 0.34;
    }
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
  const traceDir = (sign: number): Array<{ u: number; v: number; col: [number, number, number] }> => {
    const pts: Array<{ u: number; v: number; col: [number, number, number] }> = [];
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
      const nv = v + dy * stepLen * 0.8;
      if (nu < 0.015 || nu > 0.985 || nv < 0.015 || nv > 0.985) break;
      const col = sampleTargetColor(target, nu, nv);
      const cd = Math.hypot(
        col[0] - seedColor[0],
        col[1] - seedColor[1],
        col[2] - seedColor[2]
      );
      if (cd > colorTolerance) break;
      pts.push({ u: nu, v: nv, col });
      u = nu;
      v = nv;
    }
    return pts;
  };

  const back = traceDir(-1).reverse();
  const fwd = traceDir(1);
  const combined = [...back, { u: startU, v: startV, col: seedColor }, ...fwd];

  // Ensure every stroke has at least a tiny expressive dab length so small details always register cleanly
  if (combined.length === 1) {
    const [dx, dy] = sampleTangent(etf, startU, startV);
    const du = dx * stepLen * 0.45;
    const dv = dy * stepLen * 0.45 * 0.8;
    const u0 = Math.max(0.015, Math.min(0.985, startU - du));
    const v0 = Math.max(0.015, Math.min(0.985, startV - dv));
    const u1 = Math.max(0.015, Math.min(0.985, startU + du));
    const v1 = Math.max(0.015, Math.min(0.985, startV + dv));
    return [
      { u: u0, v: v0, pressure: basePressure * 0.72, color: seedColor },
      { u: u1, v: v1, pressure: basePressure * 0.84, color: seedColor },
    ];
  }

  return combined.map((p, idx) => {
    const t = combined.length > 1 ? idx / (combined.length - 1) : 0.5;
    const env = Math.sin(t * Math.PI);
    return {
      u: p.u,
      v: p.v,
      pressure: Math.max(0.35, basePressure * (0.52 + 0.48 * env)),
      color: p.col,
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

function simplifyPolyline(
  pts: Array<{ x: number; y: number; pressure?: number }>,
  maxPoints = 14
): StrokeControlPoint[] {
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
 * Generates a coarse-to-fine error-driven 5-stage semantic painterly brushstroke plan.
 * Preserves sharp silhouettes, facial/architectural details, and luminous museum brushwork!
 */
export function buildPainterlyStrokePlan(
  sketch: VisitorSketch,
  target: ComposedTarget,
  interpretation: InterpretationResult,
  mode: ArtistMode
): PlannedStroke[] {
  const etf = computeStructureTensorETF(target);
  const groundRgb: [number, number, number] =
    mode === 'calligrapher'
      ? [0.955, 0.933, 0.875]
      : mode === 'machine'
      ? [0.945, 0.937, 0.910]
      : [0.937, 0.910, 0.859];
  const tracker = new ResidualCanvasTracker(target, groundRgb);

  const rng = createRng(
    sketch.strokes.length * 997 +
      mode.charCodeAt(0) * 131 +
      Math.round(interpretation.horizonY * 1000)
  );
  const strokes: PlannedStroke[] = [];
  let nextId = 1;

  // =========================================================================
  // STAGE 1: Gesture & Sightlines (Directly echoing the visitor's drawing!)
  // =========================================================================
  const stage1Tool: ToolKind =
    mode === 'painter' ? 'charcoal' : mode === 'calligrapher' ? 'bamboo' : 'silverpoint';

  if (mode === 'machine') {
    const hyV = 1 - interpretation.horizonY;
    const fx = interpretation.focalPoint[0];
    const fyV = 1 - interpretation.focalPoint[1];
    const sightColor: [number, number, number] = [0.22, 0.30, 0.44];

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
      width: 0.005,
      opacity: 0.42,
      impasto: 0.04,
      wetness: 0.2,
      bristleRoughness: 0.3,
      capillaryBleed: 0,
      pigmentId: 'ivoryBlack',
      pigmentCluster: 5,
      speed: 1.8,
    });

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
      width: 0.0045,
      opacity: 0.36,
      impasto: 0.04,
      wetness: 0.2,
      bristleRoughness: 0.3,
      capillaryBleed: 0,
      pigmentId: 'ivoryBlack',
      pigmentCluster: 5,
      speed: 1.8,
    });
  }

  for (const vs of sketch.strokes) {
    if (vs.points.length < 2) continue;
    const simplified = simplifyPolyline(vs.points, mode === 'calligrapher' ? 10 : 14);
    if (simplified.length < 2) continue;

    const col: [number, number, number] =
      mode === 'painter'
        ? [0.22, 0.19, 0.16]
        : mode === 'calligrapher'
        ? [0.42, 0.42, 0.41]
        : [0.22, 0.26, 0.34];

    strokes.push({
      id: nextId++,
      stage: 1,
      tool: stage1Tool,
      points: simplified,
      color: col,
      width: mode === 'calligrapher' ? 0.013 : mode === 'machine' ? 0.006 : 0.010,
      opacity: mode === 'calligrapher' ? 0.42 : mode === 'machine' ? 0.58 : 0.52,
      impasto: 0.04,
      wetness: mode === 'calligrapher' ? 0.78 : 0.12,
      bristleRoughness: 0.62,
      capillaryBleed: mode === 'calligrapher' ? 0.5 : 0.0,
      pigmentId: 'ivoryBlack',
      pigmentCluster: 5,
      speed: mode === 'calligrapher' ? 0.95 : 1.35,
      pauseBefore: mode === 'calligrapher' ? 0.25 : 0.04,
    });
  }

  // Helper: runs a Hertzmann residual-error-driven painterly pass at a chosen brush scale!
  const runErrorDrivenPass = (opts: {
    stage: 2 | 3 | 4 | 5;
    cellSize: number;
    errorThreshold: number;
    maxStrokes: number;
    radiusMin: number;
    radiusMax: number;
    stepLen: number;
    maxSteps: number;
    colorTolerance: number;
    tool: ToolKind;
    opacity: number;
    impasto: number;
    wetness: number;
    bristleRoughness: number;
    capillaryBleed: number;
    speed: number;
    skipBrightPaper?: number;
    onlyHighlightsOrDarks?: boolean;
    coverEntireCanvas?: boolean;
  }): PlannedStroke[] => {
    const candidates: Array<{ err: number; u: number; v: number; depth: number }> = [];
    const { w, h } = tracker;

    for (let gy = 0; gy < h; gy += opts.cellSize) {
      for (let gx = 0; gx < w; gx += opts.cellSize) {
        const yEnd = Math.min(h, gy + opts.cellSize);
        const xEnd = Math.min(w, gx + opts.cellSize);

        if (opts.coverEntireCanvas) {
          // Full-canvas oil underpainting block-in: guarantee every cell (including light skies) receives paint!
          const cx = gx + (xEnd - gx) * (0.34 + rng() * 0.32);
          const cy = gy + (yEnd - gy) * (0.34 + rng() * 0.32);
          const u = Math.max(0.02, Math.min(0.98, cx / w));
          const v = Math.max(0.02, Math.min(0.98, 1 - cy / h));
          const depth = sampleFieldValue(target.depthMap, target.width, target.height, u, v);
          candidates.push({ err: 1.0, u, v, depth });
          continue;
        }

        let bestErr = -1;
        let bestX = gx;
        let bestY = gy;
        let sumErr = 0;
        let count = 0;

        for (let y = gy; y < yEnd; y++) {
          for (let x = gx; x < xEnd; x++) {
            const e = tracker.pixelError(x, y);
            sumErr += e;
            count++;
            if (e > bestErr) {
              bestErr = e;
              bestX = x;
              bestY = y;
            }
          }
        }
        const meanErr = sumErr / Math.max(1, count);
        if (meanErr < opts.errorThreshold && bestErr < opts.errorThreshold * 1.45) continue;

        const u = (bestX + 0.5) / w;
        const v = 1 - (bestY + 0.5) / h;

        if (opts.skipBrightPaper !== undefined) {
          const col = sampleTargetColor(target, u, v);
          const lum = 0.299 * col[0] + 0.587 * col[1] + 0.114 * col[2];
          if (lum > opts.skipBrightPaper) continue;
        }
        if (opts.onlyHighlightsOrDarks) {
          const col = sampleTargetColor(target, u, v);
          const lum = 0.299 * col[0] + 0.587 * col[1] + 0.114 * col[2];
          const grad = sampleFieldValue(etf.gradMag, etf.width, etf.height, u, v);
          // Restrict impasto accents to true high-contrast highlights/edges, never flat sky pills
          if (grad < 0.045 && bestErr < 0.16) continue;
          if (lum > 0.24 && lum < 0.72 && bestErr < 0.15) continue;
        }

        const depth = sampleFieldValue(target.depthMap, target.width, target.height, u, v);
        candidates.push({ err: bestErr + meanErr * 0.5, u, v, depth });
      }
    }

    // Prioritize highest-error visual areas first (or take all cells for full underpainting)!
    if (!opts.coverEntireCanvas) {
      candidates.sort((a, b) => b.err - a.err);
    }
    const chosen = opts.coverEntireCanvas ? candidates : candidates.slice(0, opts.maxStrokes);

    const passStrokes: Array<{ stroke: PlannedStroke; depth: number }> = [];
    for (const c of chosen) {
      const col = sampleTargetColor(target, c.u, c.v);
      const pts = traceETFStreamline(
        target,
        etf,
        c.u,
        c.v,
        opts.stepLen,
        opts.maxSteps,
        opts.colorTolerance,
        col,
        0.82
      );
      if (pts.length < 2) continue;

      const pid = nearestPigment(col);
      const st: PlannedStroke = {
        id: nextId++,
        stage: opts.stage,
        tool: opts.tool,
        points: pts,
        color: col,
        width: opts.radiusMin + rng() * (opts.radiusMax - opts.radiusMin),
        opacity: opts.opacity,
        impasto: opts.impasto,
        wetness: opts.wetness,
        bristleRoughness: opts.bristleRoughness,
        capillaryBleed: opts.capillaryBleed,
        pigmentId: pid,
        pigmentCluster: pigmentClusterIndex(pid),
        speed: opts.speed,
        pauseBefore: mode === 'calligrapher' && opts.stage >= 3 ? 0.16 : 0,
      };
      tracker.splatStroke(st);
      passStrokes.push({ stroke: st, depth: c.depth });
    }

    // Order back-to-front by depth band & clustered by pigment so the artist paints like a human!
    passStrokes.sort((a, b) => {
      const bandA = Math.floor(a.depth * 3);
      const bandB = Math.floor(b.depth * 3);
      if (bandA !== bandB) return bandA - bandB;
      return a.stroke.pigmentCluster - b.stroke.pigmentCluster;
    });
    return passStrokes.map((p) => p.stroke);
  };

  if (mode === 'calligrapher') {
    // =========================================================================
    // THE CALLIGRAPHER (Sumi Ink on Xuan Paper — decisive, luminous negative space)
    // =========================================================================
    strokes.push(
      ...runErrorDrivenPass({
        stage: 2,
        cellSize: 16,
        errorThreshold: 0.08,
        maxStrokes: 20,
        radiusMin: 0.052,
        radiusMax: 0.068,
        stepLen: 0.040,
        maxSteps: 5,
        colorTolerance: 0.22,
        tool: 'bamboo',
        opacity: 0.36,
        impasto: 0.05,
        wetness: 0.92,
        bristleRoughness: 0.42,
        capillaryBleed: 0.90,
        speed: 1.05,
        skipBrightPaper: 0.85,
      })
    );
    strokes.push(
      ...runErrorDrivenPass({
        stage: 3,
        cellSize: 9,
        errorThreshold: 0.08,
        maxStrokes: 38,
        radiusMin: 0.024,
        radiusMax: 0.036,
        stepLen: 0.028,
        maxSteps: 5,
        colorTolerance: 0.16,
        tool: 'bamboo',
        opacity: 0.66,
        impasto: 0.08,
        wetness: 0.84,
        bristleRoughness: 0.62,
        capillaryBleed: 0.68,
        speed: 1.15,
        skipBrightPaper: 0.78,
      })
    );
    strokes.push(
      ...runErrorDrivenPass({
        stage: 4,
        cellSize: 5,
        errorThreshold: 0.09,
        maxStrokes: 42,
        radiusMin: 0.012,
        radiusMax: 0.020,
        stepLen: 0.018,
        maxSteps: 4,
        colorTolerance: 0.12,
        tool: 'bamboo',
        opacity: 0.86,
        impasto: 0.10,
        wetness: 0.68,
        bristleRoughness: 0.78,
        capillaryBleed: 0.35,
        speed: 1.25,
        skipBrightPaper: 0.66,
      })
    );
    // Traditional red cinnabar seal in lower-left corner
    strokes.push({
      id: nextId++,
      stage: 5,
      tool: 'knife',
      points: [
        { u: 0.11, v: 0.13, pressure: 0.92 },
        { u: 0.11, v: 0.115, pressure: 0.92 },
      ],
      color: [0.74, 0.21, 0.16],
      width: 0.015,
      opacity: 0.9,
      impasto: 0.22,
      wetness: 0.45,
      bristleRoughness: 0.35,
      capillaryBleed: 0.08,
      pigmentId: 'cadmiumRed',
      pigmentCluster: 4,
      speed: 0.85,
      pauseBefore: 0.3,
      dipBefore: true,
    });
  } else if (mode === 'machine') {
    // =========================================================================
    // THE MACHINE (Silverpoint & Prussian/Sepia Architectural Washes on Cotton Rag)
    // =========================================================================
    strokes.push(
      ...runErrorDrivenPass({
        stage: 2,
        cellSize: 14,
        errorThreshold: 0.06,
        maxStrokes: 36,
        radiusMin: 0.050,
        radiusMax: 0.064,
        stepLen: 0.036,
        maxSteps: 5,
        colorTolerance: 0.18,
        tool: 'silverpoint',
        opacity: 0.44,
        impasto: 0.04,
        wetness: 0.72,
        bristleRoughness: 0.32,
        capillaryBleed: 0.18,
        speed: 1.9,
        skipBrightPaper: 0.91,
      })
    );
    strokes.push(
      ...runErrorDrivenPass({
        stage: 3,
        cellSize: 8,
        errorThreshold: 0.065,
        maxStrokes: 80,
        radiusMin: 0.022,
        radiusMax: 0.032,
        stepLen: 0.024,
        maxSteps: 5,
        colorTolerance: 0.12,
        tool: 'silverpoint',
        opacity: 0.64,
        impasto: 0.07,
        wetness: 0.48,
        bristleRoughness: 0.40,
        capillaryBleed: 0.0,
        speed: 2.1,
      })
    );
    strokes.push(
      ...runErrorDrivenPass({
        stage: 4,
        cellSize: 5,
        errorThreshold: 0.065,
        maxStrokes: 110,
        radiusMin: 0.012,
        radiusMax: 0.019,
        stepLen: 0.016,
        maxSteps: 4,
        colorTolerance: 0.09,
        tool: 'silverpoint',
        opacity: 0.82,
        impasto: 0.09,
        wetness: 0.30,
        bristleRoughness: 0.34,
        capillaryBleed: 0.0,
        speed: 2.25,
      })
    );
    strokes.push(
      ...runErrorDrivenPass({
        stage: 5,
        cellSize: 4,
        errorThreshold: 0.075,
        maxStrokes: 38,
        radiusMin: 0.007,
        radiusMax: 0.012,
        stepLen: 0.012,
        maxSteps: 3,
        colorTolerance: 0.08,
        tool: 'silverpoint',
        opacity: 0.90,
        impasto: 0.12,
        wetness: 0.25,
        bristleRoughness: 0.25,
        capillaryBleed: 0.0,
        speed: 2.15,
        onlyHighlightsOrDarks: true,
      })
    );
  } else {
    // =========================================================================
    // THE PAINTER (Atelier Oil on Primed Linen — Coarse-to-Fine Museum Craft!)
    // =========================================================================
    // Stage 2: Full-canvas sweeping oil underpainting washes (100% linen coverage, zero raw sky gaps!)
    strokes.push(
      ...runErrorDrivenPass({
        stage: 2,
        cellSize: 14,
        errorThreshold: 0.0,
        maxStrokes: 80,
        radiusMin: 0.072,
        radiusMax: 0.092,
        stepLen: 0.044,
        maxSteps: 5,
        colorTolerance: 0.34,
        tool: 'filbert',
        opacity: 0.82,
        impasto: 0.06,
        wetness: 0.82,
        bristleRoughness: 0.28,
        capillaryBleed: 0.0,
        speed: 2.4,
        coverEntireCanvas: true,
      })
    );

    // Stage 3: Medium sculptural form modeling following flow lines & edges
    strokes.push(
      ...runErrorDrivenPass({
        stage: 3,
        cellSize: 8,
        errorThreshold: 0.045,
        maxStrokes: 86,
        radiusMin: 0.028,
        radiusMax: 0.040,
        stepLen: 0.026,
        maxSteps: 5,
        colorTolerance: 0.14,
        tool: 'filbert',
        opacity: 0.86,
        impasto: 0.15,
        wetness: 0.84,
        bristleRoughness: 0.36,
        capillaryBleed: 0.0,
        speed: 2.5,
      })
    );

    // Stage 4: Crisp fine sable brushwork (windows, stonework, foliage, portraits, reflections)
    strokes.push(
      ...runErrorDrivenPass({
        stage: 4,
        cellSize: 5,
        errorThreshold: 0.045,
        maxStrokes: 140,
        radiusMin: 0.015,
        radiusMax: 0.023,
        stepLen: 0.018,
        maxSteps: 4,
        colorTolerance: 0.10,
        tool: 'sable',
        opacity: 0.92,
        impasto: 0.21,
        wetness: 0.88,
        bristleRoughness: 0.30,
        capillaryBleed: 0.0,
        speed: 2.75,
      })
    );

    // Stage 5: Selective sunlit impasto accents & crisp micro-highlights!
    strokes.push(
      ...runErrorDrivenPass({
        stage: 5,
        cellSize: 4,
        errorThreshold: 0.055,
        maxStrokes: 42,
        radiusMin: 0.008,
        radiusMax: 0.015,
        stepLen: 0.012,
        maxSteps: 3,
        colorTolerance: 0.085,
        tool: 'sable',
        opacity: 0.94,
        impasto: 0.40,
        wetness: 0.95,
        bristleRoughness: 0.28,
        capillaryBleed: 0.0,
        speed: 2.6,
        onlyHighlightsOrDarks: true,
      })
    );
  }

  // Assign natural palette dip, rag wipe, and turpentine rinse choreography across pigment cluster runs
  let lastPigment: PigmentId | null = null;
  let strokesSinceDip = 0;
  let lastStage = 0;
  for (let i = 0; i < strokes.length; i++) {
    const st = strokes[i];
    const stageChanged = st.stage !== lastStage;
    const pigmentChanged = lastPigment !== null && st.pigmentId !== lastPigment;
    const maxRun = mode === 'calligrapher' ? 6 : st.stage >= 4 ? 20 : 13;

    if (st.stage >= 2) {
      if (stageChanged || (pigmentChanged && strokesSinceDip >= 6) || strokesSinceDip >= maxRun) {
        st.dipBefore = true;
        if (pigmentChanged && st.stage >= 3 && i % 7 === 0) {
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

  for (const s of newStrokes) {
    if (s.points.length < 2) continue;
    const basePts = simplifyPolyline(s.points, 14);
    if (basePts.length < 2) continue;

    if (mode === 'calligrapher') {
      // Load the bamboo at touchdown, then lift to a dry tip along the visitor's gesture.
      const points = basePts.map((p, i) => ({
        ...p,
        pressure: p.pressure * (1 - 0.88 * i / (basePts.length - 1)),
      }));
      out.push({
        id: id++, stage: 4, tool: 'bamboo', points,
        color: [0.12, 0.13, 0.14], width: 0.023, opacity: 0.86,
        impasto: 0.05, wetness: 0.82, bristleRoughness: 0.66, capillaryBleed: 0.68,
        pigmentId: 'ivoryBlack', pigmentCluster: 2, speed: 1.05,
        pauseBefore: 0.25, dipBefore: true, isIntervention: true,
      });
      continue;
    }

    if (mode === 'machine') {
      // Rule short chords through the gesture. Sampling interior anchors preserves closed outlines.
      const segments = Math.min(5, basePts.length - 1);
      const points = Array.from({ length: segments + 1 }, (_, i) => ({
        ...basePts[Math.round(i * (basePts.length - 1) / segments)],
        pressure: 0.64,
      }));
      out.push({
        id: id++, stage: 4, tool: 'silverpoint', points,
        color: [0.14, 0.25, 0.43], width: 0.008, opacity: 0.88,
        impasto: 0.04, wetness: 0.24, bristleRoughness: 0.28, capillaryBleed: 0,
        pigmentId: 'ultramarine', pigmentCluster: 2, speed: 2.1,
        dipBefore: true, isIntervention: true,
      });
      continue;
    }

    out.push({
      id: id++,
      stage: 3,
      tool: 'filbert',
      points: basePts.map((p) => ({
        u: Math.min(0.97, p.u + 0.008),
        v: Math.max(0.03, p.v - 0.008),
        pressure: p.pressure * 0.85,
      })),
      color: [0.24, 0.18, 0.16],
      width: 0.022,
      opacity: 0.65,
      impasto: 0.25,
      wetness: 0.90,
      bristleRoughness: 0.45,
      capillaryBleed: 0.0,
      pigmentId: 'burntUmber',
      pigmentCluster: 2,
      speed: 1.2,
      dipBefore: true,
      isIntervention: true,
    });

    out.push({
      id: id++,
      stage: 4,
      tool: 'sable',
      points: basePts,
      color: [0.76, 0.38, 0.23],
      width: 0.016,
      opacity: 0.86,
      impasto: 0.42,
      wetness: 0.92,
      bristleRoughness: 0.42,
      capillaryBleed: 0.0,
      pigmentId: 'cadmiumRed',
      pigmentCluster: 4,
      speed: 1.25,
      dipBefore: true,
      isIntervention: true,
    });

    out.push({
      id: id++,
      stage: 5,
      tool: 'sable',
      points: basePts.map((p) => ({
        u: Math.max(0.03, p.u - 0.004),
        v: Math.min(0.97, p.v + 0.004),
        pressure: p.pressure * 0.9,
      })),
      color: [0.95, 0.84, 0.56],
      width: 0.009,
      opacity: 0.92,
      impasto: 0.72,
      wetness: 0.98,
      bristleRoughness: 0.35,
      capillaryBleed: 0.0,
      pigmentId: 'yellowOchre',
      pigmentCluster: 3,
      speed: 1.2,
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
    width: 0.0055,
    opacity: 0.88,
    impasto: mode === 'painter' ? 0.42 : 0.1,
    wetness: 0.85,
    bristleRoughness: 0.3,
    capillaryBleed: mode === 'calligrapher' ? 0.15 : 0,
    pigmentId: mode === 'calligrapher' ? 'cadmiumRed' : 'burntUmber',
    pigmentCluster: 2,
    speed: 0.95,
    isSignature: true,
  };

  return [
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
