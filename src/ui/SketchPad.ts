import type { SketchPoint, SketchStroke, VisitorSketch } from '../types';

export interface SketchPadOptions {
  canvas: HTMLCanvasElement;
  baseStrokes?: SketchStroke[]; // Existing strokes shown underneath in mid-session intervention mode
  interventionMode?: boolean;
  onChange?: (strokes: SketchStroke[]) => void;
}

/**
 * Tactile 2D drawing pad supporting mouse, touch, and stylus pressure.
 * Records clean normalized vector polylines (0..1) in 4:5 canvas aspect ratio.
 */
export class SketchPad {
  private canvas: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D;
  private baseStrokes: SketchStroke[];
  private strokes: SketchStroke[] = [];
  private currentStroke: SketchStroke | null = null;
  private drawing = false;
  private strokeStartMs = 0;
  private interventionMode: boolean;
  private onChange?: (strokes: SketchStroke[]) => void;
  private strokeSeq = 1;

  constructor(options: SketchPadOptions) {
    this.canvas = options.canvas;
    const ctx = this.canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Could not initialize 2D context for SketchPad.');
    }
    this.ctx = ctx;
    this.baseStrokes = options.baseStrokes ? options.baseStrokes.map((s) => ({ ...s, points: [...s.points] })) : [];
    this.interventionMode = Boolean(options.interventionMode);
    this.onChange = options.onChange;

    this.canvas.width = 480;
    this.canvas.height = 600;

    this.bindEvents();
    this.redraw();
  }

  private bindEvents(): void {
    this.canvas.addEventListener('pointerdown', this.handlePointerDown);
    window.addEventListener('pointermove', this.handlePointerMove);
    window.addEventListener('pointerup', this.handlePointerUp);
    window.addEventListener('pointercancel', this.handlePointerUp);
  }

  public destroy(): void {
    this.canvas.removeEventListener('pointerdown', this.handlePointerDown);
    window.removeEventListener('pointermove', this.handlePointerMove);
    window.removeEventListener('pointerup', this.handlePointerUp);
    window.removeEventListener('pointercancel', this.handlePointerUp);
  }

  private toNormalizedPoint(ev: PointerEvent): SketchPoint {
    const rect = this.canvas.getBoundingClientRect();
    const x = Math.max(0.01, Math.min(0.99, (ev.clientX - rect.left) / Math.max(1, rect.width)));
    const y = Math.max(0.01, Math.min(0.99, (ev.clientY - rect.top) / Math.max(1, rect.height)));
    const pressure = ev.pressure && ev.pressure > 0 ? Math.max(0.25, Math.min(1, ev.pressure)) : 0.72;
    return { x, y, pressure, t: performance.now() - this.strokeStartMs };
  }

  private handlePointerDown = (ev: PointerEvent): void => {
    if (ev.button !== 0 && ev.pointerType === 'mouse') return;
    ev.preventDefault();
    this.drawing = true;
    this.strokeStartMs = performance.now();
    const pt = this.toNormalizedPoint(ev);
    this.currentStroke = {
      id: `user-${Date.now()}-${this.strokeSeq++}`,
      points: [pt],
      addedMidSession: this.interventionMode,
    };
    this.strokes.push(this.currentStroke);
    this.redraw();
  };

  private handlePointerMove = (ev: PointerEvent): void => {
    if (!this.drawing || !this.currentStroke) return;
    const pt = this.toNormalizedPoint(ev);
    const pts = this.currentStroke.points;
    const prev = pts[pts.length - 1];
    if (Math.hypot(pt.x - prev.x, pt.y - prev.y) < 0.004) return;
    pts.push(pt);
    this.redraw();
  };

  private handlePointerUp = (): void => {
    if (!this.drawing) return;
    this.drawing = false;
    if (this.currentStroke && this.currentStroke.points.length === 1) {
      // Turn single tap into a tiny expressive dab
      const p0 = this.currentStroke.points[0];
      this.currentStroke.points.push({
        x: Math.min(0.99, p0.x + 0.008),
        y: Math.min(0.99, p0.y + 0.004),
        pressure: p0.pressure,
        t: p0.t + 20,
      });
    }
    this.currentStroke = null;
    this.redraw();
    this.onChange?.(this.getAllStrokes());
  };

  public loadPresetSketch(sketch: VisitorSketch): void {
    this.baseStrokes = [];
    this.strokes = sketch.strokes.map((s) => ({
      ...s,
      points: s.points.map((p) => ({ ...p })),
    }));
    this.redraw();
    this.onChange?.(this.getAllStrokes());
  }

  public addProgrammaticStroke(pts: Array<[number, number]>): void {
    const stroke: SketchStroke = {
      id: `user-prog-${this.strokeSeq++}`,
      addedMidSession: this.interventionMode,
      points: pts.map(([x, y], idx) => ({ x, y, pressure: 0.76, t: idx * 16 })),
    };
    this.strokes.push(stroke);
    this.redraw();
    this.onChange?.(this.getAllStrokes());
  }

  public undo(): void {
    if (this.strokes.length === 0) return;
    this.strokes.pop();
    this.redraw();
    this.onChange?.(this.getAllStrokes());
  }

  public clear(): void {
    this.strokes = [];
    this.redraw();
    this.onChange?.(this.getAllStrokes());
  }

  public getNewStrokes(): SketchStroke[] {
    return this.strokes.filter((s) => s.points.length >= 2);
  }

  public getAllStrokes(): SketchStroke[] {
    return [...this.baseStrokes, ...this.strokes].filter((s) => s.points.length >= 2);
  }

  public toDataUrl(): string {
    return this.canvas.toDataURL('image/png');
  }

  public redraw(): void {
    const w = this.canvas.width;
    const h = this.canvas.height;
    const ctx = this.ctx;

    ctx.fillStyle = '#fbf8f1';
    ctx.fillRect(0, 0, w, h);

    // Subtle sketchbook drafting margin lines
    ctx.strokeStyle = 'rgba(20, 19, 17, 0.05)';
    ctx.lineWidth = 1;
    ctx.strokeRect(18, 18, w - 36, h - 36);

    // Render existing base strokes softly when in mid-session intervention mode
    if (this.baseStrokes.length > 0) {
      this.drawStrokeList(this.baseStrokes, 'rgba(20, 19, 17, 0.28)', 2.4);
    }

    // Render active strokes
    const activeColor = this.interventionMode ? '#a85a1c' : '#1b1917';
    this.drawStrokeList(this.strokes, activeColor, this.interventionMode ? 3.8 : 3.2);
  }

  private drawStrokeList(list: SketchStroke[], color: string, lineWidth: number): void {
    const w = this.canvas.width;
    const h = this.canvas.height;
    const ctx = this.ctx;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = lineWidth;

    for (const stroke of list) {
      const pts = stroke.points;
      if (pts.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(pts[0].x * w, pts[0].y * h);
      for (let i = 1; i < pts.length; i++) {
        const prev = pts[i - 1];
        const curr = pts[i];
        const mx = ((prev.x + curr.x) * 0.5) * w;
        const my = ((prev.y + curr.y) * 0.5) * h;
        ctx.quadraticCurveTo(prev.x * w, prev.y * h, mx, my);
      }
      const last = pts[pts.length - 1];
      ctx.lineTo(last.x * w, last.y * h);
      ctx.stroke();
    }
    ctx.restore();
  }
}
