import type { ArtistMode, PaletteSwatch, SketchStroke, VisitorSketch } from '../types';
import { STUDIO_PIGMENTS } from '../types';

export interface CuratedShowcase {
  id: 'castle' | 'pears' | 'lighthouse' | 'vessel';
  title: string;
  shortTitle: string;
  tagline: string;
  horizonY: number;
  focalPoint: [number, number];
  subject: string;
  mood: string;
  observationNotes: Record<ArtistMode, string>;
  palette: PaletteSwatch[];
  buildSketch: () => VisitorSketch;
  renderTarget: (
    ctx: CanvasRenderingContext2D,
    w: number,
    h: number,
    mode: ArtistMode,
    depthOut: Float32Array,
    saliencyOut: Float32Array
  ) => void;
}

function makeStroke(
  id: string,
  pts: Array<[number, number]>,
  wobble = 0.004
): SketchStroke {
  let seed = 0;
  for (let i = 0; i < id.length; i++) seed = (seed * 31 + id.charCodeAt(i)) % 9973;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed % 1000) / 1000 - 0.5;
  };

  const out: SketchStroke['points'] = [];
  for (let i = 0; i < pts.length; i++) {
    const [x0, y0] = pts[i];
    if (i > 0) {
      const [px, py] = pts[i - 1];
      const dist = Math.hypot(x0 - px, y0 - py);
      const steps = Math.max(1, Math.ceil(dist / 0.025));
      for (let s = 1; s < steps; s++) {
        const t = s / steps;
        out.push({
          x: px + (x0 - px) * t + rand() * wobble,
          y: py + (y0 - py) * t + rand() * wobble,
          pressure: 0.65 + rand() * 0.2,
          t: out.length * 16,
        });
      }
    }
    out.push({
      x: x0 + rand() * wobble * 0.6,
      y: y0 + rand() * wobble * 0.6,
      pressure: 0.72,
      t: out.length * 16,
    });
  }
  return { id, points: out };
}

function circlePoints(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  steps = 20,
  startA = 0,
  endA = Math.PI * 2
): Array<[number, number]> {
  const pts: Array<[number, number]> = [];
  for (let i = 0; i <= steps; i++) {
    const a = startA + ((endA - startA) * i) / steps;
    pts.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
  }
  return pts;
}

function paintNoiseOverlay(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  strength: number,
  seedInit = 42
): void {
  let s = seedInit;
  const rand = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  for (let i = 0; i < 420; i++) {
    const x = rand() * w;
    const y = rand() * h;
    const r = 6 + rand() * 34;
    const light = rand() > 0.5;
    ctx.fillStyle = light
      ? `rgba(255, 246, 228, ${strength * (0.3 + rand() * 0.7)})`
      : `rgba(22, 18, 16, ${strength * (0.3 + rand() * 0.7)})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.4, r * 0.65, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
}

function applyModeColorGrade(
  ctx: CanvasRenderingContext2D,
  w: number,
  h: number,
  mode: ArtistMode
): void {
  if (mode === 'painter') return;
  const img = ctx.getImageData(0, 0, w, h);
  const d = img.data;

  if (mode === 'calligrapher') {
    // High-craft Sumi-e tonal translation: luminous warm Xuan rice paper + deep carbon ink + subtle pine-soot cool midtones
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i] / 255;
      const g = d[i + 1] / 255;
      const b = d[i + 2] / 255;
      let lum = 0.299 * r + 0.587 * g + 0.114 * b;
      // Push highlights toward open Xuan paper negative space, deepen ink accents
      lum = Math.pow(Math.max(lum, 0.001), 0.92);
      if (lum > 0.64) {
        lum = 0.64 + (lum - 0.64) * 1.38;
      } else {
        lum *= 0.86;
      }
      lum = Math.max(0.05, Math.min(0.97, lum));
      // Warm Xuan paper highlight -> cool slate-carbon sumi shadow
      const paperR = 244, paperG = 237, paperB = 223;
      const inkR = 20, inkG = 22, inkB = 25;
      d[i] = Math.round(inkR + (paperR - inkR) * lum);
      d[i + 1] = Math.round(inkG + (paperG - inkG) * lum);
      d[i + 2] = Math.round(inkB + (paperB - inkB) * lum);
    }
  } else if (mode === 'machine') {
    // Analytical Draftsman: cotton rag parchment + Prussian cobalt & warm sepia graphite tonal washes
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i] / 255;
      const g = d[i + 1] / 255;
      const b = d[i + 2] / 255;
      const lum = Math.max(0.04, Math.min(0.97, 0.299 * r + 0.587 * g + 0.114 * b));
      const warmth = Math.max(-1, Math.min(1, (r - b) * 1.4));
      // Cool shadows in Prussian cobalt, warm mid-accents in ochre-sepia, crisp rag paper highlights
      const prussianR = 26, prussianG = 48, prussianB = 88;
      const sepiaR = 132, sepiaG = 98, sepiaB = 64;
      const paperR = 241, paperG = 238, paperB = 230;
      const midMix = Math.max(0, warmth * 0.55);
      const baseR = prussianR * (1 - midMix) + sepiaR * midMix;
      const baseG = prussianG * (1 - midMix) + sepiaG * midMix;
      const baseB = prussianB * (1 - midMix) + sepiaB * midMix;
      const t = Math.pow(lum, 0.85);
      d[i] = Math.round(baseR + (paperR - baseR) * t);
      d[i + 1] = Math.round(baseG + (paperG - baseG) * t);
      d[i + 2] = Math.round(baseB + (paperB - baseB) * t);
    }
  }
  ctx.putImageData(img, 0, 0);
}

function fillDepthAndSaliency(
  w: number,
  h: number,
  horizonY: number,
  focalX: number,
  focalY: number,
  focalR: number,
  depthOut: Float32Array,
  saliencyOut: Float32Array,
  extraFocus?: Array<[number, number, number, number]>
): void {
  for (let y = 0; y < h; y++) {
    const ny = y / h;
    for (let x = 0; x < w; x++) {
      const nx = x / w;
      const idx = y * w + x;
      let depth = ny < horizonY ? 0.1 + 0.15 * (ny / Math.max(horizonY, 0.01)) : 0.35 + 0.55 * ((ny - horizonY) / Math.max(1 - horizonY, 0.01));
      const fd = Math.hypot((nx - focalX) * 0.85, ny - focalY);
      const fWeight = Math.max(0, 1 - fd / focalR);
      depth = Math.max(depth, 0.45 + fWeight * 0.5);
      let sal = 0.15 + fWeight * 0.85;
      if (extraFocus) {
        for (const [ex, ey, er, wgt] of extraFocus) {
          const ed = Math.hypot((nx - ex) * 0.85, ny - ey);
          const ew = Math.max(0, 1 - ed / er);
          depth = Math.max(depth, 0.5 + ew * 0.45);
          sal = Math.max(sal, ew * wgt);
        }
      }
      depthOut[idx] = Math.min(1, depth);
      saliencyOut[idx] = Math.min(1, sal);
    }
  }
}

export const CURATED_SHOWCASES: CuratedShowcase[] = [
  // 1. Stick-Figure Castle on a Stormy Hill
  {
    id: 'castle',
    title: 'Stick-Figure Castle on a Stormy Hill',
    shortTitle: 'Stormy Castle',
    tagline: 'A rough childlike fortress elevated into Turneresque tempest light',
    horizonY: 0.62,
    focalPoint: [0.52, 0.45],
    subject: 'A hillside stone bastion silhouetted beneath breaking amber storm clouds',
    mood: 'Dramatic chiaroscuro, storm-washed ochre light against slate ultramarine',
    observationNotes: {
      painter:
        'I read your stepped battlements and sweeping hillside ridge as an isolated stone keep braced against an Atlantic squall, catching a single break of warm yellow-ochre sunlight along its western towers.',
      calligrapher:
        'Your hillside arc and twin towers suggest a mountain citadel emerging from damp ink mist—I left the upper paper open to breathe like storm fog above decisive dry-brush cliffs.',
      machine:
        'Detected strong vertical architectural symmetry anchored on a convex horizon ridge (y = 0.62). Mapped structural towers and escarpment angles into Prussian storm washes and silverpoint sightlines.',
    },
    palette: [
      { ...STUDIO_PIGMENTS.ultramarine, pigmentId: 'ultramarine' },
      { ...STUDIO_PIGMENTS.yellowOchre, pigmentId: 'yellowOchre' },
      { ...STUDIO_PIGMENTS.burntUmber, pigmentId: 'burntUmber' },
      { ...STUDIO_PIGMENTS.titaniumWhite, pigmentId: 'titaniumWhite' },
      { ...STUDIO_PIGMENTS.viridian, pigmentId: 'viridian' },
    ],
    buildSketch: () => ({
      title: 'Castle on a Stormy Hill',
      presetId: 'castle',
      strokes: [
        // Sweeping hill
        makeStroke('hill', [[0.06, 0.78], [0.24, 0.66], [0.46, 0.60], [0.68, 0.62], [0.94, 0.75]]),
        // Left tower
        makeStroke('towerL', [[0.34, 0.61], [0.34, 0.36], [0.42, 0.36], [0.42, 0.60]]),
        makeStroke('roofL', [[0.32, 0.36], [0.38, 0.25], [0.44, 0.36]]),
        // Center keep + battlements
        makeStroke('keep', [[0.42, 0.44], [0.46, 0.44], [0.46, 0.40], [0.51, 0.40], [0.51, 0.44], [0.56, 0.44], [0.56, 0.40], [0.60, 0.40], [0.60, 0.61]]),
        // Right tall spire
        makeStroke('towerR', [[0.60, 0.61], [0.60, 0.31], [0.69, 0.31], [0.69, 0.62]]),
        makeStroke('roofR', [[0.58, 0.31], [0.645, 0.19], [0.71, 0.31]]),
        // Arched gate
        makeStroke('gate', [[0.48, 0.61], [0.48, 0.52], [0.51, 0.49], [0.54, 0.52], [0.54, 0.61]]),
        // Storm clouds & wind lines
        makeStroke('cloud1', [[0.10, 0.22], [0.22, 0.18], [0.32, 0.22]]),
        makeStroke('cloud2', [[0.68, 0.16], [0.80, 0.13], [0.90, 0.19]]),
        // Tiny stick figure traveler on path
        makeStroke('path', [[0.51, 0.62], [0.45, 0.72], [0.56, 0.85]]),
        makeStroke('figHead', circlePoints(0.26, 0.68, 0.018, 0.015, 10)),
        makeStroke('figBody', [[0.26, 0.70], [0.26, 0.77], [0.23, 0.82], [0.26, 0.77], [0.29, 0.82]]),
      ],
    }),
    renderTarget: (ctx, w, h, mode, depthOut, saliencyOut) => {
      // Dramatic stormy sky with golden-ochre raking cloud break
      const sky = ctx.createLinearGradient(0, 0, w * 0.25, h * 0.68);
      sky.addColorStop(0, '#1e2c44');
      sky.addColorStop(0.32, '#344968');
      sky.addColorStop(0.62, '#7d7a72');
      sky.addColorStop(0.84, '#d9ab62');
      sky.addColorStop(1, '#efd39e');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Luminous sunlit cloud break on left-center behind towers
      const sunGlow = ctx.createRadialGradient(w * 0.30, h * 0.46, w * 0.02, w * 0.34, h * 0.46, w * 0.42);
      sunGlow.addColorStop(0, 'rgba(255, 238, 194, 0.92)');
      sunGlow.addColorStop(0.45, 'rgba(224, 169, 92, 0.48)');
      sunGlow.addColorStop(1, 'rgba(40, 56, 84, 0)');
      ctx.fillStyle = sunGlow;
      ctx.fillRect(0, 0, w, h * 0.75);

      // Rolling storm cloud banks
      const clouds: Array<[number, number, number, number, string]> = [
        [0.18, 0.19, 0.28, 0.09, 'rgba(30, 41, 61, 0.82)'],
        [0.52, 0.14, 0.34, 0.11, 'rgba(24, 34, 52, 0.85)'],
        [0.82, 0.22, 0.28, 0.10, 'rgba(38, 49, 68, 0.78)'],
        [0.74, 0.36, 0.24, 0.08, 'rgba(65, 76, 94, 0.55)'],
        [0.24, 0.36, 0.22, 0.06, 'rgba(232, 190, 126, 0.52)'],
      ];
      for (const [cx, cy, rx, ry, col] of clouds) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(cx * w, cy * h, rx * w, ry * h, -0.14, 0, Math.PI * 2);
        ctx.fill();
      }

      // Distant misty ridge
      ctx.fillStyle = '#475361';
      ctx.beginPath();
      ctx.moveTo(0, h * 0.68);
      ctx.quadraticCurveTo(w * 0.28, h * 0.56, w * 0.58, h * 0.63);
      ctx.quadraticCurveTo(w * 0.82, h * 0.58, w, h * 0.65);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      // Castle architecture — stone masonry with warm western sunlit edges & deep cool shadow sides
      const drawStoneBlock = (x: number, y: number, bw: number, bh: number) => {
        const g = ctx.createLinearGradient(x, y, x + bw, y);
        g.addColorStop(0, '#d8b47c');
        g.addColorStop(0.28, '#8a7662');
        g.addColorStop(0.65, '#473e3b');
        g.addColorStop(1, '#26242b');
        ctx.fillStyle = g;
        ctx.fillRect(x, y, bw, bh);
      };

      // Left tower
      drawStoneBlock(w * 0.335, h * 0.355, w * 0.09, h * 0.26);
      // Center keep
      drawStoneBlock(w * 0.42, h * 0.435, w * 0.185, h * 0.19);
      // Battlements
      drawStoneBlock(w * 0.455, h * 0.398, w * 0.048, h * 0.042);
      drawStoneBlock(w * 0.545, h * 0.398, w * 0.048, h * 0.042);
      // Right tall spire tower
      drawStoneBlock(w * 0.595, h * 0.305, w * 0.098, h * 0.32);

      // Conical slate roofs with ochre rim light on left face
      const drawRoof = (x1: number, xTip: number, x2: number, yBase: number, yTip: number) => {
        ctx.fillStyle = '#293446';
        ctx.beginPath();
        ctx.moveTo(x1, yBase);
        ctx.lineTo(xTip, yTip);
        ctx.lineTo(x2, yBase);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = 'rgba(230, 182, 112, 0.55)';
        ctx.beginPath();
        ctx.moveTo(x1, yBase);
        ctx.lineTo(xTip, yTip);
        ctx.lineTo(xTip - (xTip - x1) * 0.15, yBase);
        ctx.closePath();
        ctx.fill();
      };
      drawRoof(w * 0.32, w * 0.38, w * 0.44, h * 0.36, h * 0.24);
      drawRoof(w * 0.58, w * 0.645, w * 0.71, h * 0.31, h * 0.185);

      // Warm lantern glow in gate & tower slits
      ctx.fillStyle = '#201815';
      ctx.beginPath();
      ctx.moveTo(w * 0.48, h * 0.62);
      ctx.lineTo(w * 0.48, h * 0.53);
      ctx.quadraticCurveTo(w * 0.51, h * 0.485, w * 0.54, h * 0.53);
      ctx.lineTo(w * 0.54, h * 0.62);
      ctx.closePath();
      ctx.fill();

      const lantern = ctx.createRadialGradient(w * 0.51, h * 0.56, 1, w * 0.51, h * 0.56, w * 0.04);
      lantern.addColorStop(0, 'rgba(255, 212, 118, 0.95)');
      lantern.addColorStop(1, 'rgba(200, 102, 42, 0)');
      ctx.fillStyle = lantern;
      ctx.fillRect(w * 0.46, h * 0.50, w * 0.10, h * 0.12);

      // Sweeping foreground stormy hill
      const hillGrad = ctx.createLinearGradient(w * 0.1, h * 0.58, w * 0.85, h * 0.98);
      hillGrad.addColorStop(0, '#8d7b46');
      hillGrad.addColorStop(0.28, '#4e5938');
      hillGrad.addColorStop(0.62, '#333b2a');
      hillGrad.addColorStop(1, '#1d201c');
      ctx.fillStyle = hillGrad;
      ctx.beginPath();
      ctx.moveTo(0, h * 0.77);
      ctx.bezierCurveTo(w * 0.24, h * 0.63, w * 0.42, h * 0.59, w * 0.64, h * 0.615);
      ctx.bezierCurveTo(w * 0.80, h * 0.63, w * 0.92, h * 0.70, w, h * 0.74);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.closePath();
      ctx.fill();

      // Sunlit ochre grass highlight on the hill crest
      const crestGlow = ctx.createLinearGradient(w * 0.16, h * 0.62, w * 0.56, h * 0.76);
      crestGlow.addColorStop(0, 'rgba(218, 174, 94, 0.55)');
      crestGlow.addColorStop(1, 'rgba(84, 72, 44, 0)');
      ctx.fillStyle = crestGlow;
      ctx.beginPath();
      ctx.ellipse(w * 0.34, h * 0.69, w * 0.26, h * 0.075, -0.18, 0, Math.PI * 2);
      ctx.fill();

      // Winding ochre dirt path from gate
      ctx.strokeStyle = '#a48758';
      ctx.lineWidth = w * 0.036;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(w * 0.51, h * 0.62);
      ctx.quadraticCurveTo(w * 0.44, h * 0.73, w * 0.56, h * 0.89);
      ctx.stroke();

      // Cloaked traveler echoing the visitor's stick figure
      ctx.fillStyle = '#7e2f24';
      ctx.beginPath();
      ctx.moveTo(w * 0.26, h * 0.69);
      ctx.lineTo(w * 0.228, h * 0.815);
      ctx.lineTo(w * 0.292, h * 0.815);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#e4c798';
      ctx.beginPath();
      ctx.arc(w * 0.26, h * 0.682, w * 0.015, 0, Math.PI * 2);
      ctx.fill();

      paintNoiseOverlay(ctx, w, h, 0.045, 101);
      applyModeColorGrade(ctx, w, h, mode);
      fillDepthAndSaliency(w, h, 0.62, 0.51, 0.45, 0.34, depthOut, saliencyOut, [
        [0.26, 0.74, 0.14, 0.92],
        [0.64, 0.34, 0.20, 0.95],
      ]);
    },
  },

  // 2. Still Life with Three Pears
  {
    id: 'pears',
    title: 'Still Life with Three Pears',
    shortTitle: 'Three Pears',
    tagline: 'Chardin-inspired studio stillness in warm ochre, viridian, and linen shadow',
    horizonY: 0.64,
    focalPoint: [0.50, 0.58],
    subject: 'Three Bartlett pears resting on a folded linen cloth atop a dark walnut table',
    mood: 'Quiet classical atelier light, rich warm ochre and umber chiaroscuro',
    observationNotes: {
      painter:
        'Your trio of clustered silhouettes beside a horizontal table edge recalls Dutch still-life cadence—I modeled the upright, leaning, and reclining pears under warm north-left light with cool bounced table reflections.',
      calligrapher:
        'Three quiet fruit forms resting on a single horizontal pause. Rendered with diluted tonal ink washes for roundness and brisk dark strokes for stems and resting shadows.',
      machine:
        'Identified three overlapping ovoid volumes anchored along horizontal plane y = 0.66. Constructed tangent proportion curves and layered sepia-cobalt tonal contours.',
    },
    palette: [
      { ...STUDIO_PIGMENTS.yellowOchre, pigmentId: 'yellowOchre' },
      { ...STUDIO_PIGMENTS.viridian, pigmentId: 'viridian' },
      { ...STUDIO_PIGMENTS.burntUmber, pigmentId: 'burntUmber' },
      { ...STUDIO_PIGMENTS.cadmiumRed, pigmentId: 'cadmiumRed' },
      { ...STUDIO_PIGMENTS.titaniumWhite, pigmentId: 'titaniumWhite' },
    ],
    buildSketch: () => ({
      title: 'Still Life with Three Pears',
      presetId: 'pears',
      strokes: [
        // Table edge
        makeStroke('table', [[0.06, 0.67], [0.94, 0.67]]),
        // Left upright pear
        makeStroke('pear1', [
          [0.32, 0.38], [0.27, 0.48], [0.22, 0.58], [0.25, 0.69], [0.34, 0.71],
          [0.41, 0.65], [0.40, 0.53], [0.35, 0.42], [0.32, 0.38],
        ]),
        makeStroke('stem1', [[0.32, 0.38], [0.33, 0.32]]),
        // Center tall pear
        makeStroke('pear2', [
          [0.54, 0.33], [0.48, 0.45], [0.44, 0.57], [0.47, 0.70], [0.57, 0.72],
          [0.64, 0.63], [0.62, 0.50], [0.57, 0.38], [0.54, 0.33],
        ]),
        makeStroke('stem2', [[0.54, 0.33], [0.56, 0.27]]),
        // Right reclining pear
        makeStroke('pear3', [
          [0.64, 0.62], [0.73, 0.57], [0.83, 0.61], [0.86, 0.69], [0.77, 0.74],
          [0.66, 0.72], [0.62, 0.66], [0.64, 0.62],
        ]),
        makeStroke('stem3', [[0.84, 0.63], [0.89, 0.60]]),
        // Cloth fold under pears
        makeStroke('cloth', [[0.14, 0.74], [0.44, 0.79], [0.86, 0.76]]),
      ],
    }),
    renderTarget: (ctx, w, h, mode, depthOut, saliencyOut) => {
      // Deep warm studio plaster backdrop with soft raking diagonal glow
      const bg = ctx.createLinearGradient(0, 0, w, h * 0.72);
      bg.addColorStop(0, '#5a4d3f');
      bg.addColorStop(0.45, '#3b332b');
      bg.addColorStop(1, '#201c18');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, w, h);

      // Soft warm sunlit falloff on left wall
      const wallGlow = ctx.createRadialGradient(w * 0.18, h * 0.28, w * 0.04, w * 0.24, h * 0.34, w * 0.58);
      wallGlow.addColorStop(0, 'rgba(218, 192, 152, 0.42)');
      wallGlow.addColorStop(1, 'rgba(42, 34, 28, 0)');
      ctx.fillStyle = wallGlow;
      ctx.fillRect(0, 0, w, h * 0.7);

      // Aged walnut tabletop
      const table = ctx.createLinearGradient(0, h * 0.65, 0, h);
      table.addColorStop(0, '#593e2b');
      table.addColorStop(0.45, '#3e291c');
      table.addColorStop(1, '#23160f');
      ctx.fillStyle = table;
      ctx.fillRect(0, h * 0.66, w, h * 0.34);

      // Folded ivory linen cloth draping over the tabletop
      const clothGrad = ctx.createLinearGradient(w * 0.12, h * 0.66, w * 0.88, h * 0.86);
      clothGrad.addColorStop(0, '#ebe2cf');
      clothGrad.addColorStop(0.55, '#cfc2a9');
      clothGrad.addColorStop(1, '#8c7e68');
      ctx.fillStyle = clothGrad;
      ctx.beginPath();
      ctx.moveTo(w * 0.12, h * 0.72);
      ctx.quadraticCurveTo(w * 0.36, h * 0.65, w * 0.64, h * 0.67);
      ctx.quadraticCurveTo(w * 0.84, h * 0.69, w * 0.90, h * 0.76);
      ctx.quadraticCurveTo(w * 0.64, h * 0.84, w * 0.34, h * 0.82);
      ctx.closePath();
      ctx.fill();

      // Deep cast shadows under the three pears
      ctx.fillStyle = 'rgba(24, 18, 14, 0.62)';
      ctx.beginPath();
      ctx.ellipse(w * 0.38, h * 0.72, w * 0.15, h * 0.032, 0.06, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(w * 0.60, h * 0.735, w * 0.17, h * 0.036, 0.04, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(w * 0.78, h * 0.745, w * 0.14, h * 0.028, 0.08, 0, Math.PI * 2);
      ctx.fill();

      const drawPear = (
        cx: number,
        cy: number,
        scaleX: number,
        scaleY: number,
        rot: number,
        baseHex: string,
        blushHex: string,
        shadowHex: string
      ) => {
        ctx.save();
        ctx.translate(cx * w, cy * h);
        ctx.rotate(rot);

        // Pear silhouette path
        ctx.beginPath();
        ctx.moveTo(0, -scaleY * h * 0.92);
        ctx.bezierCurveTo(
          scaleX * w * 0.42, -scaleY * h * 0.85,
          scaleX * w * 0.56, -scaleY * h * 0.18,
          scaleX * w * 0.86, scaleY * h * 0.28
        );
        ctx.bezierCurveTo(
          scaleX * w * 1.0, scaleY * h * 0.76,
          scaleX * w * 0.56, scaleY * h * 1.0,
          0, scaleY * h * 0.98
        );
        ctx.bezierCurveTo(
          -scaleX * w * 0.58, scaleY * h * 1.0,
          -scaleX * w * 1.0, scaleY * h * 0.74,
          -scaleX * w * 0.84, scaleY * h * 0.25
        );
        ctx.bezierCurveTo(
          -scaleX * w * 0.54, -scaleY * h * 0.22,
          -scaleX * w * 0.42, -scaleY * h * 0.85,
          0, -scaleY * h * 0.92
        );
        ctx.closePath();

        const pGrad = ctx.createRadialGradient(
          -scaleX * w * 0.34, -scaleY * h * 0.14, scaleX * w * 0.08,
          scaleX * w * 0.18, scaleY * h * 0.22, scaleX * w * 1.35
        );
        pGrad.addColorStop(0, '#f3dc98');
        pGrad.addColorStop(0.28, baseHex);
        pGrad.addColorStop(0.64, blushHex);
        pGrad.addColorStop(1, shadowHex);
        ctx.fillStyle = pGrad;
        ctx.fill();

        // Warm cheek blush
        const blush = ctx.createRadialGradient(
          -scaleX * w * 0.15, scaleY * h * 0.35, 2,
          -scaleX * w * 0.1, scaleY * h * 0.35, scaleX * w * 0.55
        );
        blush.addColorStop(0, 'rgba(186, 68, 42, 0.45)');
        blush.addColorStop(1, 'rgba(186, 68, 42, 0)');
        ctx.fillStyle = blush;
        ctx.fill();

        // Specular highlight dot
        ctx.fillStyle = 'rgba(255, 248, 224, 0.72)';
        ctx.beginPath();
        ctx.ellipse(-scaleX * w * 0.32, scaleY * h * 0.16, scaleX * w * 0.14, scaleY * h * 0.24, -0.25, 0, Math.PI * 2);
        ctx.fill();

        // Woody stem
        ctx.strokeStyle = '#3c2518';
        ctx.lineWidth = w * 0.014;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(0, -scaleY * h * 0.90);
        ctx.quadraticCurveTo(scaleX * w * 0.12, -scaleY * h * 1.15, scaleX * w * 0.20, -scaleY * h * 1.24);
        ctx.stroke();

        ctx.restore();
      };

      // Paint back-to-front: left pear, center pear, reclining right pear
      drawPear(0.32, 0.56, 0.105, 0.155, -0.08, '#95a149', '#6e7b36', '#333b1d');
      drawPear(0.54, 0.54, 0.115, 0.185, 0.05, '#d1a33f', '#a7652e', '#4b2d1a');
      drawPear(0.74, 0.66, 0.095, 0.135, 1.32, '#c89e48', '#8d6c2c', '#3c2e19');

      paintNoiseOverlay(ctx, w, h, 0.04, 202);
      applyModeColorGrade(ctx, w, h, mode);
      fillDepthAndSaliency(w, h, 0.66, 0.52, 0.57, 0.34, depthOut, saliencyOut, [
        [0.32, 0.56, 0.18, 0.92],
        [0.74, 0.66, 0.18, 0.94],
      ]);
    },
  },

  // 3. Solitary Lighthouse at Dusk
  {
    id: 'lighthouse',
    title: 'Solitary Lighthouse at Dusk',
    shortTitle: 'Dusk Lighthouse',
    tagline: 'A lone sea beacon piercing cobalt twilight and silver-crested swell',
    horizonY: 0.58,
    focalPoint: [0.62, 0.42],
    subject: 'A whitewashed coastal lighthouse perched on a dark basalt headland at twilight',
    mood: 'Deep cobalt twilight meeting a warm amber lantern beam and foaming surf',
    observationNotes: {
      painter:
        'Your vertical beacon tower and diagonal light rays anchor the composition cleanly over the headland—I answered the cool ultramarine sea and dusk horizon with thick titanium-ochre impasto along the lantern beam and crashing foam.',
      calligrapher:
        'A lone vertical pillar standing firm between heavy sea ink and the pale band of dusk. The lantern beam lives as an untouched breath of paper slicing through cool mist.',
      machine:
        'Isolated dominant vertical tower axis at x = 0.62 intersecting sea horizon y = 0.58, with radial light cone vectors extending west. Rendered optical projection lines over Prussian twilight washes.',
    },
    palette: [
      { ...STUDIO_PIGMENTS.ultramarine, pigmentId: 'ultramarine' },
      { ...STUDIO_PIGMENTS.titaniumWhite, pigmentId: 'titaniumWhite' },
      { ...STUDIO_PIGMENTS.yellowOchre, pigmentId: 'yellowOchre' },
      { ...STUDIO_PIGMENTS.cadmiumRed, pigmentId: 'cadmiumRed' },
      { ...STUDIO_PIGMENTS.ivoryBlack, pigmentId: 'ivoryBlack' },
    ],
    buildSketch: () => ({
      title: 'Solitary Lighthouse at Dusk',
      presetId: 'lighthouse',
      strokes: [
        // Sea horizon
        makeStroke('horizon', [[0.04, 0.59], [0.50, 0.59]]),
        // Rocky cliff headland
        makeStroke('cliff', [[0.42, 0.88], [0.49, 0.66], [0.58, 0.61], [0.78, 0.62], [0.96, 0.72]]),
        // Lighthouse tower
        makeStroke('tower', [[0.57, 0.61], [0.595, 0.28], [0.655, 0.28], [0.68, 0.61]]),
        // Lantern room & cap
        makeStroke('cap', [[0.58, 0.28], [0.625, 0.21], [0.67, 0.28]]),
        // Sweeping light beam rays
        makeStroke('beamTop', [[0.59, 0.26], [0.10, 0.16]]),
        makeStroke('beamBot', [[0.59, 0.29], [0.08, 0.36]]),
        // Sea waves
        makeStroke('wave1', [[0.08, 0.70], [0.22, 0.67], [0.36, 0.71]]),
        makeStroke('wave2', [[0.14, 0.81], [0.30, 0.78], [0.46, 0.83]]),
      ],
    }),
    renderTarget: (ctx, w, h, mode, depthOut, saliencyOut) => {
      // Twilight sky gradient: deep indigo zenith -> coral-ochre horizon
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.62);
      sky.addColorStop(0, '#13203b');
      sky.addColorStop(0.45, '#253d6a');
      sky.addColorStop(0.78, '#6f5c6c');
      sky.addColorStop(0.94, '#cc8458');
      sky.addColorStop(1, '#e8b57d');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h * 0.62);

      // Sweeping golden lantern beam cutting across twilight sky
      const beam = ctx.createLinearGradient(w * 0.62, h * 0.265, w * 0.06, h * 0.26);
      beam.addColorStop(0, 'rgba(255, 245, 200, 0.92)');
      beam.addColorStop(0.35, 'rgba(245, 212, 136, 0.45)');
      beam.addColorStop(1, 'rgba(232, 198, 128, 0.04)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(w * 0.615, h * 0.258);
      ctx.lineTo(w * 0.04, h * 0.14);
      ctx.lineTo(w * 0.04, h * 0.38);
      ctx.lineTo(w * 0.615, h * 0.285);
      ctx.closePath();
      ctx.fill();

      // Deep ocean twilight swell
      const sea = ctx.createLinearGradient(0, h * 0.58, 0, h);
      sea.addColorStop(0, '#364d74');
      sea.addColorStop(0.22, '#213657');
      sea.addColorStop(0.65, '#15253f');
      sea.addColorStop(1, '#0e1729');
      ctx.fillStyle = sea;
      ctx.fillRect(0, h * 0.58, w, h * 0.42);

      // Warm dusk reflection shimmer across the sea
      for (let i = 0; i < 14; i++) {
        const y = h * (0.60 + i * 0.025);
        const rw = w * (0.28 - i * 0.012);
        ctx.fillStyle = `rgba(236, 184, 128, ${0.38 - i * 0.022})`;
        ctx.fillRect(w * 0.16 + Math.sin(i * 1.9) * w * 0.04, y, rw, h * 0.008);
      }

      // Crashing white sea foam against the cliff base
      ctx.fillStyle = 'rgba(232, 236, 240, 0.72)';
      ctx.beginPath();
      ctx.ellipse(w * 0.41, h * 0.78, w * 0.12, h * 0.032, -0.25, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(w * 0.30, h * 0.83, w * 0.11, h * 0.024, 0.1, 0, Math.PI * 2);
      ctx.fill();

      // Dark volcanic headland cliff
      const cliff = ctx.createLinearGradient(w * 0.45, h * 0.60, w * 0.92, h * 0.95);
      cliff.addColorStop(0, '#463f3c');
      cliff.addColorStop(0.45, '#2b282b');
      cliff.addColorStop(1, '#16161b');
      ctx.fillStyle = cliff;
      ctx.beginPath();
      ctx.moveTo(w * 0.36, h);
      ctx.lineTo(w * 0.47, h * 0.68);
      ctx.lineTo(w * 0.56, h * 0.605);
      ctx.lineTo(w * 0.79, h * 0.615);
      ctx.lineTo(w, h * 0.71);
      ctx.lineTo(w, h);
      ctx.closePath();
      ctx.fill();

      // Lighthouse tapered whitewashed masonry tower
      const towerGrad = ctx.createLinearGradient(w * 0.57, h * 0.42, w * 0.68, h * 0.42);
      towerGrad.addColorStop(0, '#f4ecdc');
      towerGrad.addColorStop(0.42, '#d9d3ca');
      towerGrad.addColorStop(0.75, '#7e8699');
      towerGrad.addColorStop(1, '#434d63');
      ctx.fillStyle = towerGrad;
      ctx.beginPath();
      ctx.moveTo(w * 0.57, h * 0.61);
      ctx.lineTo(w * 0.596, h * 0.28);
      ctx.lineTo(w * 0.654, h * 0.28);
      ctx.lineTo(w * 0.68, h * 0.61);
      ctx.closePath();
      ctx.fill();

      // Crimson red warning band around the lighthouse
      const bandGrad = ctx.createLinearGradient(w * 0.58, 0, w * 0.67, 0);
      bandGrad.addColorStop(0, '#c24331');
      bandGrad.addColorStop(0.55, '#962e22');
      bandGrad.addColorStop(1, '#4d1b1b');
      ctx.fillStyle = bandGrad;
      ctx.fillRect(w * 0.586, h * 0.37, w * 0.078, h * 0.068);

      // Lantern house & glowing golden Fresnel core
      ctx.fillStyle = '#1f2633';
      ctx.fillRect(w * 0.584, h * 0.274, w * 0.082, h * 0.015);
      ctx.fillStyle = '#fff5cf';
      ctx.fillRect(w * 0.598, h * 0.244, w * 0.054, h * 0.032);
      ctx.fillStyle = '#202632';
      ctx.beginPath();
      ctx.moveTo(w * 0.584, h * 0.246);
      ctx.quadraticCurveTo(w * 0.625, h * 0.195, w * 0.666, h * 0.246);
      ctx.closePath();
      ctx.fill();

      // Intense lantern halo
      const halo = ctx.createRadialGradient(w * 0.625, h * 0.26, 2, w * 0.625, h * 0.26, w * 0.10);
      halo.addColorStop(0, 'rgba(255, 248, 214, 0.98)');
      halo.addColorStop(0.45, 'rgba(244, 198, 108, 0.42)');
      halo.addColorStop(1, 'rgba(244, 198, 108, 0)');
      ctx.fillStyle = halo;
      ctx.fillRect(w * 0.50, h * 0.15, w * 0.25, h * 0.22);

      paintNoiseOverlay(ctx, w, h, 0.04, 303);
      applyModeColorGrade(ctx, w, h, mode);
      fillDepthAndSaliency(w, h, 0.58, 0.625, 0.42, 0.30, depthOut, saliencyOut, [
        [0.625, 0.26, 0.16, 1.0],
        [0.36, 0.78, 0.22, 0.85],
      ]);
    },
  },

  // 4. The Impossible Winged Vessel
  {
    id: 'vessel',
    title: 'The Impossible Winged Vessel',
    shortTitle: 'Winged Vessel',
    tagline: 'A Da Vinci sky-ship drifting over luminous clouds in gilded ochre and cerulean',
    horizonY: 0.74,
    focalPoint: [0.50, 0.46],
    subject: 'A wooden airship hull buoyed by broad feathered canvas wings above sunlit cloud banks',
    mood: 'Renaissance invention meets luminous atmospheric blue and gilded ochre',
    observationNotes: {
      painter:
        'Your arched boat hull and wide outstretched wings evoked a dream of Renaissance flight—I shaped the hull in burnished walnut and ochre canvas sails soaring above sunlit cloud strata.',
      calligrapher:
        'A floating vessel suspended between sweeping wing strokes. Painted with bold rhythmic arcs for the ribs and pale, drifting sumi clouds below.',
      machine:
        'Recognized symmetrical airfoil spans flanking a curved keel hull (centroid 0.50, 0.46). Rendered radial wing-rib geometry, lift vectors, and Prussian-sepia structural shading.',
    },
    palette: [
      { ...STUDIO_PIGMENTS.ultramarine, pigmentId: 'ultramarine' },
      { ...STUDIO_PIGMENTS.yellowOchre, pigmentId: 'yellowOchre' },
      { ...STUDIO_PIGMENTS.titaniumWhite, pigmentId: 'titaniumWhite' },
      { ...STUDIO_PIGMENTS.burntUmber, pigmentId: 'burntUmber' },
      { ...STUDIO_PIGMENTS.cadmiumRed, pigmentId: 'cadmiumRed' },
    ],
    buildSketch: () => ({
      title: 'The Impossible Winged Vessel',
      presetId: 'vessel',
      strokes: [
        // Hull boat curve
        makeStroke('hullTop', [[0.28, 0.54], [0.50, 0.57], [0.72, 0.53]]),
        makeStroke('hullBot', [[0.28, 0.54], [0.38, 0.65], [0.62, 0.65], [0.72, 0.53]]),
        // Left wide wing
        makeStroke('wingL', [[0.42, 0.54], [0.22, 0.34], [0.08, 0.28], [0.16, 0.46], [0.35, 0.54]]),
        makeStroke('ribL1', [[0.38, 0.52], [0.16, 0.35]]),
        // Right wide wing
        makeStroke('wingR', [[0.58, 0.54], [0.78, 0.33], [0.92, 0.27], [0.84, 0.46], [0.65, 0.54]]),
        makeStroke('ribR1', [[0.62, 0.52], [0.84, 0.34]]),
        // Mast & pennant
        makeStroke('mast', [[0.50, 0.56], [0.50, 0.30], [0.58, 0.33], [0.50, 0.36]]),
        // Cloud banks below
        makeStroke('cloudB1', [[0.08, 0.78], [0.26, 0.73], [0.46, 0.78], [0.68, 0.72], [0.92, 0.78]]),
      ],
    }),
    renderTarget: (ctx, w, h, mode, depthOut, saliencyOut) => {
      // Luminous high-altitude cerulean-to-gold sky
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#224075');
      sky.addColorStop(0.42, '#4973a8');
      sky.addColorStop(0.70, '#a6bdd4');
      sky.addColorStop(0.88, '#eddac0');
      sky.addColorStop(1, '#d7c3a8');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Sunlit cloud sea at bottom
      const cloudSea: Array<[number, number, number, number, string]> = [
        [0.16, 0.80, 0.24, 0.085, '#f4ecdc'],
        [0.42, 0.83, 0.28, 0.095, '#efe4d0'],
        [0.72, 0.79, 0.28, 0.095, '#f6efe0'],
        [0.88, 0.86, 0.22, 0.08, '#dfd2bc'],
        [0.25, 0.89, 0.32, 0.09, '#c7b8a3'],
        [0.64, 0.92, 0.34, 0.09, '#b9aac0'],
      ];
      for (const [cx, cy, rx, ry, col] of cloudSea) {
        ctx.fillStyle = col;
        ctx.beginPath();
        ctx.ellipse(cx * w, cy * h, rx * w, ry * h, 0, 0, Math.PI * 2);
        ctx.fill();
      }

      // Left parchment/linen wing with golden backlight
      const drawWing = (flip: number) => {
        ctx.save();
        ctx.translate(w * 0.5, h * 0.54);
        ctx.scale(flip, 1);

        const wGrad = ctx.createLinearGradient(0, -h * 0.26, w * 0.42, h * 0.04);
        wGrad.addColorStop(0, '#f4e6c4');
        wGrad.addColorStop(0.55, '#d5ad68');
        wGrad.addColorStop(1, '#8c6334');
        ctx.fillStyle = wGrad;

        ctx.beginPath();
        ctx.moveTo(w * 0.06, -h * 0.01);
        ctx.quadraticCurveTo(w * 0.24, -h * 0.22, w * 0.43, -h * 0.27);
        ctx.quadraticCurveTo(w * 0.38, -h * 0.12, w * 0.32, -h * 0.06);
        ctx.quadraticCurveTo(w * 0.22, -h * 0.08, w * 0.12, 0);
        ctx.closePath();
        ctx.fill();

        // Timber wing ribs
        ctx.strokeStyle = '#563621';
        ctx.lineWidth = w * 0.01;
        ctx.beginPath();
        ctx.moveTo(w * 0.07, -h * 0.01);
        ctx.lineTo(w * 0.42, -h * 0.265);
        ctx.moveTo(w * 0.08, 0);
        ctx.lineTo(w * 0.34, -h * 0.16);
        ctx.moveTo(w * 0.09, 0);
        ctx.lineTo(w * 0.27, -h * 0.08);
        ctx.stroke();

        ctx.restore();
      };
      drawWing(-1);
      drawWing(1);

      // Center mast & crimson pennant
      ctx.strokeStyle = '#472c1a';
      ctx.lineWidth = w * 0.013;
      ctx.beginPath();
      ctx.moveTo(w * 0.50, h * 0.56);
      ctx.lineTo(w * 0.50, h * 0.29);
      ctx.stroke();

      ctx.fillStyle = '#bd3e2b';
      ctx.beginPath();
      ctx.moveTo(w * 0.50, h * 0.30);
      ctx.lineTo(w * 0.61, h * 0.33);
      ctx.lineTo(w * 0.50, h * 0.365);
      ctx.closePath();
      ctx.fill();

      // Sculpted walnut wooden boat hull with warm sunlit upper gunwale & deep shadowed keel
      const hullGrad = ctx.createLinearGradient(w * 0.32, h * 0.52, w * 0.64, h * 0.67);
      hullGrad.addColorStop(0, '#c48d4b');
      hullGrad.addColorStop(0.4, '#7c4c2a');
      hullGrad.addColorStop(0.78, '#462a19');
      hullGrad.addColorStop(1, '#261710');
      ctx.fillStyle = hullGrad;
      ctx.beginPath();
      ctx.moveTo(w * 0.27, h * 0.535);
      ctx.quadraticCurveTo(w * 0.50, h * 0.575, w * 0.73, h * 0.53);
      ctx.quadraticCurveTo(w * 0.66, h * 0.655, w * 0.50, h * 0.665);
      ctx.quadraticCurveTo(w * 0.34, h * 0.655, w * 0.27, h * 0.535);
      ctx.closePath();
      ctx.fill();

      // Brass trim highlight along hull rim
      ctx.strokeStyle = '#efd292';
      ctx.lineWidth = w * 0.008;
      ctx.beginPath();
      ctx.moveTo(w * 0.28, h * 0.54);
      ctx.quadraticCurveTo(w * 0.50, h * 0.575, w * 0.72, h * 0.534);
      ctx.stroke();

      paintNoiseOverlay(ctx, w, h, 0.038, 404);
      applyModeColorGrade(ctx, w, h, mode);
      fillDepthAndSaliency(w, h, 0.74, 0.50, 0.48, 0.38, depthOut, saliencyOut, [
        [0.24, 0.40, 0.20, 0.90],
        [0.76, 0.40, 0.20, 0.90],
      ]);
    },
  },
];

export function getCuratedShowcase(id?: string): CuratedShowcase | undefined {
  return CURATED_SHOWCASES.find((s) => s.id === id);
}
