import type {
  ArtistMode,
  InterpretationResult,
  PaletteSwatch,
  SketchStroke,
  VisitorSketch,
} from '../types';
import { STUDIO_PIGMENTS } from '../types';
import { getCuratedShowcase } from './curatedShowcases';

export interface SketchGeometryFeatures {
  strokeCount: number;
  totalLength: number;
  centroid: [number, number];
  bounds: { minX: number; maxX: number; minY: number; maxY: number };
  horizonY: number;
  hasExplicitHorizon: boolean;
  closedRegions: Array<{
    cx: number;
    cy: number;
    rx: number;
    ry: number;
    area: number;
    strokeIndex: number;
  }>;
  verticalStructures: number;
  upperOrb: { cx: number; cy: number; r: number } | null;
  symmetryScore: number;
  gestureEnergy: number;
}

export function analyzeSketchGeometry(sketch: VisitorSketch): SketchGeometryFeatures {
  const strokes = sketch.strokes.filter((s) => s.points.length >= 2);
  let minX = 1, maxX = 0, minY = 1, maxY = 0;
  let sumX = 0, sumY = 0, count = 0;
  let totalLength = 0;
  let horizonY = 0.65;
  let hasExplicitHorizon = false;
  let bestHorizSpan = 0;
  let verticalStructures = 0;
  let curvatureSum = 0;
  let curvatureCount = 0;

  const closedRegions: SketchGeometryFeatures['closedRegions'] = [];
  let upperOrb: SketchGeometryFeatures['upperOrb'] = null;

  strokes.forEach((stroke, strokeIndex) => {
    const pts = stroke.points;
    let sMinX = 1, sMaxX = 0, sMinY = 1, sMaxY = 0;
    let len = 0;
    let sSumX = 0, sSumY = 0;

    for (let i = 0; i < pts.length; i++) {
      const p = pts[i];
      if (p.x < minX) minX = p.x;
      if (p.x > maxX) maxX = p.x;
      if (p.y < minY) minY = p.y;
      if (p.y > maxY) maxY = p.y;
      if (p.x < sMinX) sMinX = p.x;
      if (p.x > sMaxX) sMaxX = p.x;
      if (p.y < sMinY) sMinY = p.y;
      if (p.y > sMaxY) sMaxY = p.y;
      sumX += p.x;
      sumY += p.y;
      sSumX += p.x;
      sSumY += p.y;
      count++;

      if (i > 0) {
        const dx = p.x - pts[i - 1].x;
        const dy = p.y - pts[i - 1].y;
        len += Math.hypot(dx, dy);
      }
      if (i > 1) {
        const ax = pts[i - 1].x - pts[i - 2].x;
        const ay = pts[i - 1].y - pts[i - 2].y;
        const bx = p.x - pts[i - 1].x;
        const by = p.y - pts[i - 1].y;
        const la = Math.hypot(ax, ay);
        const lb = Math.hypot(bx, by);
        if (la > 1e-4 && lb > 1e-4) {
          const cos = Math.max(-1, Math.min(1, (ax * bx + ay * by) / (la * lb)));
          curvatureSum += Math.acos(cos);
          curvatureCount++;
        }
      }
    }

    totalLength += len;
    const spanX = sMaxX - sMinX;
    const spanY = sMaxY - sMinY;
    const cx = sSumX / pts.length;
    const cy = sSumY / pts.length;

    // Detect horizontal ground / horizon line
    if (spanX > 0.36 && spanY < 0.19 && cy > 0.38 && cy < 0.88) {
      if (spanX > bestHorizSpan) {
        bestHorizSpan = spanX;
        horizonY = cy;
        hasExplicitHorizon = true;
      }
    }

    // Detect upright vertical structures (towers, trees, figures, buildings)
    if (spanY > 0.16 && spanY > spanX * 1.45) {
      verticalStructures++;
    }

    // Detect closed or nearly-closed loops
    const start = pts[0];
    const end = pts[pts.length - 1];
    const closeDist = Math.hypot(end.x - start.x, end.y - start.y);
    const diag = Math.hypot(spanX, spanY);
    if (len > 0.10 && diag > 0.035 && closeDist < Math.max(0.11, diag * 0.42)) {
      const rx = Math.max(0.025, spanX * 0.5);
      const ry = Math.max(0.025, spanY * 0.5);
      const area = Math.PI * rx * ry;
      closedRegions.push({ cx, cy, rx, ry, area, strokeIndex });
      if (cy < 0.38 && Math.abs(rx - ry) < Math.max(rx, ry) * 0.5 && rx < 0.18) {
        if (!upperOrb || cy < upperOrb.cy) {
          upperOrb = { cx, cy, r: (rx + ry) * 0.5 };
        }
      }
    }
  });

  if (count === 0) {
    return {
      strokeCount: 0,
      totalLength: 0,
      centroid: [0.5, 0.5],
      bounds: { minX: 0.25, maxX: 0.75, minY: 0.25, maxY: 0.75 },
      horizonY: 0.65,
      hasExplicitHorizon: false,
      closedRegions: [],
      verticalStructures: 0,
      upperOrb: null,
      symmetryScore: 0.5,
      gestureEnergy: 0.4,
    };
  }

  const centroidX = sumX / count;
  const centroidY = sumY / count;
  const symmetryScore = Math.max(0, 1 - Math.abs(centroidX - 0.5) * 2.4);
  const gestureEnergy = Math.min(1, (curvatureCount > 0 ? curvatureSum / curvatureCount : 0.2) * 1.35 + totalLength * 0.12);

  if (!hasExplicitHorizon) {
    horizonY = Math.max(0.54, Math.min(0.76, maxY * 0.88 + 0.06));
  }

  return {
    strokeCount: strokes.length,
    totalLength,
    centroid: [centroidX, centroidY],
    bounds: { minX, maxX, minY, maxY },
    horizonY,
    hasExplicitHorizon,
    closedRegions,
    verticalStructures,
    upperOrb,
    symmetryScore,
    gestureEnergy,
  };
}

export async function interpretSketch(
  sketch: VisitorSketch,
  mode: ArtistMode,
  apiBaseUrl = ''
): Promise<InterpretationResult> {
  const stance = sketch.stance || 'shared';
  const description = (sketch.description || sketch.title || '').trim();

  // Tier A: Live Cloudflare Workers AI multimodal VLM endpoint (free 10k Neurons/day tier)
  if (apiBaseUrl && sketch.rasterDataUrl) {
    try {
      const controller = new AbortController();
      const timer = window.setTimeout(() => controller.abort(), 16000);
      const res = await fetch(`${apiBaseUrl.replace(/\/$/, '')}/api/interpret`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          imageDataUrl: sketch.rasterDataUrl,
          title: sketch.title,
          description,
          stance,
          artistMode: mode,
          strokeCount: sketch.strokes.length,
        }),
      });
      window.clearTimeout(timer);
      if (res.ok) {
        const data = (await res.json()) as Partial<InterpretationResult>;
        if (data.observationNote && data.subject) {
          const features = analyzeSketchGeometry(sketch);
          return {
            subject: data.subject,
            mood: data.mood || 'Sunlit studio interpretation',
            imagePrompt: data.imagePrompt,
            lightDirection: data.lightDirection || [-0.72, 0.52, 0.44],
            observationNote: data.observationNote,
            palette:
              data.palette && data.palette.length >= 3
                ? data.palette
                : selectPaletteForMode(mode, features, undefined, description),
            horizonY: data.horizonY ?? features.horizonY,
            focalPoint: data.focalPoint ?? features.centroid,
            structuralFidelity:
              data.structuralFidelity ?? (stance === 'refine' ? 92 : stance === 'reimagine' ? 68 : 84),
            stance,
            source: 'live-ai',
          };
        }
      }
    } catch {
      // Seamless zero-error fallback to built-in Local Atelier Vision
    }
  }

  // Tier B: Built-in Local "Atelier Vision" Engine (zero API key / offline fallback)
  const curated = getCuratedShowcase(sketch.presetId);
  const features = analyzeSketchGeometry(sketch);

  if (curated && (!description || description === curated.title)) {
    const extraMarks = sketch.strokes.filter((s) => s.addedMidSession || s.id.startsWith('user-')).length;
    const noteBase = curated.observationNotes[mode];
    const stanceSuffix =
      stance === 'refine'
        ? ' Held closely to your original outlines.'
        : stance === 'reimagine'
        ? ' Took bold atmospheric liberties with light and pigment.'
        : '';
    const observationNote =
      extraMarks > 0
        ? `${noteBase}${stanceSuffix} I also wove your ${extraMarks} additional studio mark${extraMarks > 1 ? 's' : ''} directly into the wet pigment architecture.`
        : `${noteBase}${stanceSuffix}`;
    return {
      subject: curated.subject,
      mood: curated.mood,
      lightDirection: mode === 'calligrapher' ? [-0.45, 0.65, 0.6] : [-0.74, 0.52, 0.42],
      observationNote,
      palette: selectPaletteForMode(mode, features, curated.palette, description),
      horizonY: curated.horizonY,
      focalPoint: curated.focalPoint,
      structuralFidelity:
        stance === 'refine'
          ? 94
          : stance === 'reimagine'
          ? 70
          : Math.min(96, 86 + Math.min(8, sketch.strokes.length)),
      stance,
      source: 'local',
    };
  }

  // Genuine custom drawing + description semantic analysis
  const palette = selectPaletteForMode(mode, features, undefined, description);
  const { subject, mood, observationNote } = buildCustomObservation(
    sketch,
    features,
    mode,
    description,
    stance
  );
  const baseFidelity =
    80 +
    features.closedRegions.length * 2.5 +
    (features.hasExplicitHorizon ? 5 : 0) +
    Math.min(6, features.strokeCount * 0.8);
  const stanceAdjust = stance === 'refine' ? 6 : stance === 'reimagine' ? -14 : 0;
  const fidelity = Math.round(Math.max(62, Math.min(96, baseFidelity + stanceAdjust)));

  return {
    subject,
    mood,
    lightDirection: mode === 'calligrapher' ? [-0.45, 0.65, 0.6] : [-0.74, 0.52, 0.42],
    observationNote,
    palette,
    horizonY: features.horizonY,
    focalPoint: features.centroid,
    structuralFidelity: fidelity,
    stance,
    source: 'local',
  };
}

function selectPaletteForMode(
  mode: ArtistMode,
  features: SketchGeometryFeatures,
  preferred?: PaletteSwatch[],
  description = ''
): PaletteSwatch[] {
  if (mode === 'calligrapher') {
    return [
      { ...STUDIO_PIGMENTS.ivoryBlack, name: 'Pine Soot Sumi', pigmentId: 'ivoryBlack' },
      { ...STUDIO_PIGMENTS.burntUmber, name: 'Warm Tea Wash', pigmentId: 'burntUmber' },
      { ...STUDIO_PIGMENTS.titaniumWhite, name: 'Xuan Paper Ground', pigmentId: 'titaniumWhite' },
      { ...STUDIO_PIGMENTS.cadmiumRed, name: 'Cinnabar Seal', pigmentId: 'cadmiumRed' },
    ];
  }
  if (mode === 'machine') {
    return [
      { ...STUDIO_PIGMENTS.ultramarine, name: 'Prussian Cobalt Wash', pigmentId: 'ultramarine' },
      { ...STUDIO_PIGMENTS.ivoryBlack, name: 'Silverpoint Graphite', pigmentId: 'ivoryBlack' },
      { ...STUDIO_PIGMENTS.burntUmber, name: 'Architectural Sepia', pigmentId: 'burntUmber' },
      { ...STUDIO_PIGMENTS.titaniumWhite, name: 'Cotton Rag Highlight', pigmentId: 'titaniumWhite' },
    ];
  }
  if (preferred) return preferred;

  const d = description.toLowerCase();
  if (/night|moon|star|space|galaxy|cosmic|midnight/.test(d)) {
    return [
      { ...STUDIO_PIGMENTS.ultramarine, pigmentId: 'ultramarine' },
      { ...STUDIO_PIGMENTS.ivoryBlack, pigmentId: 'ivoryBlack' },
      { ...STUDIO_PIGMENTS.yellowOchre, pigmentId: 'yellowOchre' },
      { ...STUDIO_PIGMENTS.titaniumWhite, pigmentId: 'titaniumWhite' },
      { ...STUDIO_PIGMENTS.viridian, pigmentId: 'viridian' },
    ];
  }
  if (/sunset|dusk|fire|volcano|autumn|ember|red|desert/.test(d)) {
    return [
      { ...STUDIO_PIGMENTS.cadmiumRed, pigmentId: 'cadmiumRed' },
      { ...STUDIO_PIGMENTS.yellowOchre, pigmentId: 'yellowOchre' },
      { ...STUDIO_PIGMENTS.burntUmber, pigmentId: 'burntUmber' },
      { ...STUDIO_PIGMENTS.ultramarine, pigmentId: 'ultramarine' },
      { ...STUDIO_PIGMENTS.titaniumWhite, pigmentId: 'titaniumWhite' },
    ];
  }
  if (/forest|tree|jungle|meadow|garden|dragon|emerald|green|ocean|sea/.test(d)) {
    return [
      { ...STUDIO_PIGMENTS.viridian, pigmentId: 'viridian' },
      { ...STUDIO_PIGMENTS.ultramarine, pigmentId: 'ultramarine' },
      { ...STUDIO_PIGMENTS.yellowOchre, pigmentId: 'yellowOchre' },
      { ...STUDIO_PIGMENTS.burntUmber, pigmentId: 'burntUmber' },
      { ...STUDIO_PIGMENTS.titaniumWhite, pigmentId: 'titaniumWhite' },
    ];
  }
  if (features.upperOrb) {
    return [
      { ...STUDIO_PIGMENTS.yellowOchre, pigmentId: 'yellowOchre' },
      { ...STUDIO_PIGMENTS.ultramarine, pigmentId: 'ultramarine' },
      { ...STUDIO_PIGMENTS.cadmiumRed, pigmentId: 'cadmiumRed' },
      { ...STUDIO_PIGMENTS.viridian, pigmentId: 'viridian' },
      { ...STUDIO_PIGMENTS.titaniumWhite, pigmentId: 'titaniumWhite' },
    ];
  }
  return [
    { ...STUDIO_PIGMENTS.yellowOchre, pigmentId: 'yellowOchre' },
    { ...STUDIO_PIGMENTS.ultramarine, pigmentId: 'ultramarine' },
    { ...STUDIO_PIGMENTS.burntUmber, pigmentId: 'burntUmber' },
    { ...STUDIO_PIGMENTS.cadmiumRed, pigmentId: 'cadmiumRed' },
    { ...STUDIO_PIGMENTS.titaniumWhite, pigmentId: 'titaniumWhite' },
  ];
}

function buildCustomObservation(
  sketch: VisitorSketch,
  f: SketchGeometryFeatures,
  mode: ArtistMode,
  description: string,
  stance: 'refine' | 'shared' | 'reimagine'
): { subject: string; mood: string; observationNote: string } {
  const titleHint = description || sketch.title?.trim();
  const posWord =
    f.centroid[0] < 0.42 ? 'western' : f.centroid[0] > 0.58 ? 'eastern' : 'central';
  const regionDesc =
    f.closedRegions.length >= 2
      ? `${f.closedRegions.length} enclosed volumes`
      : f.closedRegions.length === 1
      ? 'a prominent enclosed form'
      : 'expressive open contours';
  const horizonDesc = f.hasExplicitHorizon
    ? `grounded by your horizontal line near ${Math.round(f.horizonY * 100)}% depth`
    : 'poised in an atmospheric studio plane';
  const orbDesc = f.upperOrb ? ' illuminated by the celestial orb you placed above' : '';
  const vertDesc =
    f.verticalStructures >= 2
      ? ` with ${f.verticalStructures} rising vertical anchors`
      : f.verticalStructures === 1
      ? ' anchored by a strong upright silhouette'
      : '';

  const subject = titleHint
    ? titleHint
    : `Custom study of ${regionDesc}${vertDesc} in the ${posWord} field`;

  const stancePhrase =
    stance === 'refine'
      ? 'staying closely faithful to every contour you drew'
      : stance === 'reimagine'
      ? 'taking bold interpretive liberties with light, atmosphere, and color temperature'
      : 'preserving your spatial scaffold while modeling volumetric light around every contour';

  const descLead = description
    ? `Guided by your note (“${description}”), I read your ${f.strokeCount} strokes as ${regionDesc}${vertDesc} ${horizonDesc}${orbDesc}.`
    : `I read your ${f.strokeCount} strokes as ${regionDesc}${vertDesc} ${horizonDesc}${orbDesc}.`;

  if (mode === 'calligrapher') {
    return {
      subject,
      mood: 'Contemplative Xuan rice paper negative space and decisive sumi ink cadence',
      observationNote: `${descLead} I distilled your gesture into poised sumi washes and deliberate dry-brush accents, ${stancePhrase}.`,
    };
  }
  if (mode === 'machine') {
    return {
      subject,
      mood: 'Precision architectural drafting with Prussian cobalt washes and silverpoint sightlines',
      observationNote: `${descLead} Resolved structural symmetry (${Math.round(f.symmetryScore * 100)}%) and focal balance (${f.centroid[0].toFixed(2)}, ${f.centroid[1].toFixed(2)}), ${stancePhrase}.`,
    };
  }
  return {
    subject,
    mood: 'Sunlit atelier chiaroscuro with rich oil impasto',
    observationNote: `${descLead} I began in vine charcoal before building pigment layers, ${stancePhrase}.`,
  };
}
