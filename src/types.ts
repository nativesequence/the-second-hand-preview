export type ArtistMode = 'painter' | 'calligrapher' | 'machine';

export type InterpretationStance = 'refine' | 'shared' | 'reimagine';

export type RenderTier = 'webgpu' | 'webgl' | 'poster';

export type PaceMode = 'contemplative' | 'studio' | 'accelerated';

export type CameraPreset = 'studio' | 'overShoulder' | 'macro' | 'palette' | 'reveal';

export type PaintingStage =
  | 'idle'
  | 'observing'
  | 'charcoal'
  | 'underpainting'
  | 'modeling'
  | 'impasto'
  | 'complete';

export type ToolKind =
  | 'charcoal'
  | 'filbert'
  | 'sable'
  | 'knife'
  | 'bamboo'
  | 'silverpoint';

export type PigmentId =
  | 'titaniumWhite'
  | 'yellowOchre'
  | 'cadmiumRed'
  | 'ultramarine'
  | 'viridian'
  | 'burntUmber'
  | 'ivoryBlack';

export interface SketchPoint {
  x: number; // 0..1 left to right
  y: number; // 0..1 top to bottom
  pressure: number; // 0..1
  t: number; // ms relative to stroke start
}

export interface SketchStroke {
  id: string;
  points: SketchPoint[];
  addedMidSession?: boolean;
}

export interface VisitorSketch {
  strokes: SketchStroke[];
  title: string;
  description?: string;
  stance?: InterpretationStance;
  presetId?: string;
  rasterDataUrl?: string;
}

export interface StrokeControlPoint {
  u: number; // 0..1 left to right on canvas
  v: number; // 0..1 bottom to top (WebGL UV)
  pressure: number; // 0..1
  color?: [number, number, number]; // optional local sRGB target along stroke
}

export interface PlannedStroke {
  id: number;
  stage: 1 | 2 | 3 | 4 | 5;
  tool: ToolKind;
  points: StrokeControlPoint[];
  color: [number, number, number]; // sRGB 0..1
  width: number; // normalized UV radius/width
  opacity: number; // 0..1
  impasto: number; // 0..1
  wetness: number; // 0..1
  bristleRoughness: number; // 0..1
  capillaryBleed: number; // 0..1 (for Calligrapher)
  pigmentId: PigmentId;
  pigmentCluster: number;
  speed: number; // relative units/sec multiplier
  dipBefore?: boolean;
  rinseBefore?: boolean;
  wipeBefore?: boolean;
  pauseBefore?: number;
  pauseAfter?: number;
  isIntervention?: boolean;
  isSignature?: boolean;
}

export interface PaletteSwatch {
  name: string;
  hex: string;
  pigmentId: PigmentId;
  rgb: [number, number, number];
}

export interface InterpretationResult {
  subject: string;
  mood: string;
  imagePrompt?: string;
  lightDirection: [number, number, number];
  observationNote: string;
  palette: PaletteSwatch[];
  horizonY: number; // 0..1 top-to-bottom
  focalPoint: [number, number]; // 0..1
  structuralFidelity: number; // percentage 0..100
  stance: InterpretationStance;
  source: 'local' | 'live-ai';
}

export interface ComposedTarget {
  width: number;
  height: number;
  rgba: Uint8ClampedArray;
  dataUrl: string;
  depthMap: Float32Array; // 0 far -> 1 near
  saliencyMap: Float32Array; // 0..1
  maskMap: Float32Array; // 0..1 visitor mark influence
}

export type CoSignatureChoice = 'together' | 'artist' | 'visitor';

export interface ExhibitionTelemetry {
  strokeCount: number;
  completedStrokes: number;
  paletteUsed: PaletteSwatch[];
  structuralFidelity: number;
  elapsedSeconds: number;
  artistMode: ArtistMode;
  observationNote: string;
  subject: string;
  source: 'local' | 'live-ai';
}

export interface ArchivedWork {
  id: string;
  createdAt: number;
  title: string;
  artistMode: ArtistMode;
  sketchDataUrl: string;
  paintingDataUrl: string;
  observationNote: string;
  strokeCount: number;
  structuralFidelity: number;
  durationSeconds: number;
  coSignature: CoSignatureChoice;
  paletteHexes: string[];
  sketch: VisitorSketch;
}

export interface AppConfig {
  requestedTier: RenderTier | 'auto';
  resolvedTier: RenderTier;
  calm: boolean;
  isMobile: boolean;
  maxDpr: number;
  paintWidth: number;
  paintHeight: number;
  apiBaseUrl: string;
  debug: boolean;
}

export const PACE_MULTIPLIERS: Record<PaceMode, number> = {
  contemplative: 0.6,
  studio: 1.0,
  accelerated: 2.5,
};

export const ARTIST_META: Record<
  ArtistMode,
  {
    name: string;
    subtitle: string;
    medium: string;
    paperLabel: string;
    description: string;
    accentHex: string;
  }
> = {
  painter: {
    name: 'The Painter',
    subtitle: 'Atelier Oil on Primed Linen',
    medium: 'Oil Impasto & Charcoal',
    paperLabel: 'Belgian Linen',
    description:
      'Warm north-studio oil painter. Charcoal gesture, translucent underpainting, sculptural impasto ridges, deliberate step-backs.',
    accentHex: '#b8843b',
  },
  calligrapher: {
    name: 'The Calligrapher',
    subtitle: 'Sumi Ink on Xuan Rice Paper',
    medium: 'Diluted Sumi & Bamboo Brush',
    paperLabel: 'Xuan Paper',
    description:
      'Meditative ink master. Long poised breaths before decisive, irreversible bamboo strokes with capillary ink bloom and flying-white dry brush.',
    accentHex: '#3d4548',
  },
  machine: {
    name: 'The Machine',
    subtitle: 'Silverpoint & Prussian Wash on Cotton Rag',
    medium: 'Drafting Stylus & Cobalt Wash',
    paperLabel: 'Cotton Rag',
    description:
      'Analytical draftsman. Crisp sightlines, proportional bounding ticks, and disciplined Prussian washes discovering expressive tonal structure.',
    accentHex: '#2b4d8c',
  },
};

export const STUDIO_PIGMENTS: Record<
  PigmentId,
  { name: string; hex: string; rgb: [number, number, number] }
> = {
  titaniumWhite: { name: 'Titanium White', hex: '#f4f0e6', rgb: [0.957, 0.941, 0.902] },
  yellowOchre: { name: 'Yellow Ochre', hex: '#c89238', rgb: [0.784, 0.573, 0.22] },
  cadmiumRed: { name: 'Cadmium Red', hex: '#b93c2a', rgb: [0.725, 0.235, 0.165] },
  ultramarine: { name: 'Ultramarine Blue', hex: '#28457e', rgb: [0.157, 0.271, 0.494] },
  viridian: { name: 'Viridian Green', hex: '#2f6553', rgb: [0.184, 0.396, 0.325] },
  burntUmber: { name: 'Burnt Umber', hex: '#543524', rgb: [0.329, 0.208, 0.141] },
  ivoryBlack: { name: 'Ivory Black', hex: '#1e1c1a', rgb: [0.118, 0.11, 0.102] },
};
