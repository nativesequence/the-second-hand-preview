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
  // Tier A: Optional live Cloudflare Worker multimodal VLM endpoint
  if (apiBaseUrl && sketch.rasterDataUrl) {
    try {
      const res = await fetch(`${apiBaseUrl.replace(/\/$/, '')}/api/interpret`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageDataUrl: sketch.rasterDataUrl,
          title: sketch.title,
          artistMode: mode,
          strokeCount: sketch.strokes.length,
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as Partial<InterpretationResult>;
        if (data.observationNote && data.subject) {
          const features = analyzeSketchGeometry(sketch);
          return {
            subject: data.subject,
            mood: data.mood || 'Sunlit studio interpretation',
            lightDirection: data.lightDirection || [-0.72, 0.52, 0.44],
            observationNote: data.observationNote,
            palette: data.palette && data.palette.length >= 3 ? data.palette : selectPaletteForMode(mode, features),
            horizonY: data.horizonY ?? features.horizonY,
            focalPoint: data.focalPoint ?? features.centroid,
            structuralFidelity: data.structuralFidelity ?? 86,
            source: 'live-ai',
          };
        }
      }
    } catch {
      // Seamless zero-error fallback to built-in Local Atelier Vision
    }
  }

  // Tier B: Built-in Local "Atelier Vision" Engine (zero API key required)
  const curated = getCuratedShowcase(sketch.presetId);
  const features = analyzeSketchGeometry(sketch);

  if (curated) {
    const extraMarks = sketch.strokes.filter((s) => s.addedMidSession || s.id.startsWith('user-')).length;
    const noteBase = curated.observationNotes[mode];
    const observationNote =
      extraMarks > 0
        ? `${noteBase} I also wove your ${extraMarks} additional studio mark${extraMarks > 1 ? 's' : ''} directly into the wet pigment architecture.`
        : noteBase;
    return {
      subject: curated.subject,
      mood: curated.mood,
      lightDirection: mode === 'calligrapher' ? [-0.45, 0.65, 0.6] : [-0.74, 0.52, 0.42],
      observationNote,
      palette: selectPaletteForMode(mode, features, curated.palette),
      horizonY: curated.horizonY,
      focalPoint: curated.focalPoint,
      structuralFidelity: Math.min(96, 86 + Math.min(8, sketch.strokes.length)),
      source: 'local',
    };
  }

  // Genuine custom drawing geometry analysis
  const palette = selectPaletteForMode(mode, features);
  const { subject, mood, observationNote } = buildCustomObservation(sketch, features, mode);
  const fidelity = Math.round(
    Math.max(76, Math.min(95, 80 + features.closedRegions.length * 2.5 + (features.hasExplicitHorizon ? 5 : 0) + Math.min(6, features.strokeCount * 0.8)))
  );

  return {
    subject,
    mood,
    lightDirection: mode === 'calligrapher' ? [-0.45, 0.65, 0.6] : [-0.74, 0.52, 0.42],
    observationNote,
    palette,
    horizonY: features.horizonY,
    focalPoint: features.centroid,
    structuralFidelity: fidelity,
    source: 'local',
  };
}

function selectPaletteForMode(
  mode: ArtistMode,
  features: SketchGeometryFeatures,
  preferred?: PaletteSwatch[]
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

  // Painter custom palette adapted to sketch geometry
  if (features.upperOrb) {
    return [
      { ...STUDIO_PIGMENTS.yellowOchre, pigmentId: 'yellowOchre' },
      { ...STUDIO_PIGMENTS.ultramarine, pigmentId: 'ultramarine' },
      { ...STUDIO_PIGMENTS.cadmiumRed, pigmentId: 'cadmiumRed' },
      { ...STUDIO_PIGMENTS.viridian, pigmentId: 'viridian' },
      { ...STUDIO_PIGMENTS.titaniumWhite, pigmentId: 'titaniumWhite' },
    ];
  }
  if (features.verticalStructures >= 2) {
    return [
      { ...STUDIO_PIGMENTS.ultramarine, pigmentId: 'ultramarine' },
      { ...STUDIO_PIGMENTS.yellowOchre, pigmentId: 'yellowOchre' },
      { ...STUDIO_PIGMENTS.burntUmber, pigmentId: 'burntUmber' },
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
  mode: ArtistMode
): { subject: string; mood: string; observationNote: string } {
  const titleHint = sketch.title?.trim();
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
    : 'floating in an atmospheric studio plane';
  const orbDesc = f.upperOrb ? ' illuminated by the celestial orb you placed above' : '';
  const vertDesc =
    f.verticalStructures >= 2
      ? ` with ${f.verticalStructures} rising vertical anchors`
      : f.verticalStructures === 1
      ? ' anchored by a strong upright silhouette'
      : '';

  const subject = titleHint
    ? `"${titleHint}" — ${regionDesc}${vertDesc}`
    : `Custom study of ${regionDesc}${vertDesc} in the ${posWord} field`;

  if (mode === 'calligrapher') {
    return {
      subject,
      mood: 'Contemplative Xuan rice paper negative space and decisive sumi ink cadence',
      observationNote: `Your ${f.strokeCount} marks establish ${regionDesc} ${horizonDesc}${orbDesc}. I distilled your gesture into poised sumi washes and deliberate dry-brush accents while letting the open paper breathe.`,
    };
  }
  if (mode === 'machine') {
    return {
      subject,
      mood: 'Precision architectural drafting with Prussian cobalt washes and silverpoint sightlines',
      observationNote: `Parsed ${f.strokeCount} vector paths (symmetry ${Math.round(f.symmetryScore * 100)}%, focal anchor ${f.centroid[0].toFixed(2)}, ${f.centroid[1].toFixed(2)}), resolving ${regionDesc} ${horizonDesc}${orbDesc}.`,
    };
  }
  return {
    subject,
    mood: 'Sunlit atelier chiaroscuro with warm ochre raking light and cool ultramarine shadow',
    observationNote: `I read your ${f.strokeCount} strokes as ${regionDesc}${vertDesc} ${horizonDesc}${orbDesc}. I preserved your exact spatial scaffold in charcoal before modeling volumetric light and sculptural impasto around every contour.`,
  };
}
