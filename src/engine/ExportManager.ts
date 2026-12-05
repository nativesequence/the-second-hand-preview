import type { ArtistMode, CoSignatureChoice, ExhibitionTelemetry } from '../types';
import { ARTIST_META } from '../types';

/**
 * Records a smooth time-lapse Creation Film (.webm) via offscreen canvas + MediaRecorder
 * and builds museum-formatted Diptych Exhibition Plate PNG exports.
 */
export class CreationFilmRecorder {
  private offscreen: HTMLCanvasElement;
  private ctx: CanvasRenderingContext2D | null;
  private recorder: MediaRecorder | null = null;
  private chunks: Blob[] = [];
  private recording = false;
  private lastVideoUrl: string | null = null;
  private frameCounter = 0;

  constructor(width = 720, height = 450) {
    this.offscreen = document.createElement('canvas');
    this.offscreen.width = width;
    this.offscreen.height = height;
    this.ctx = this.offscreen.getContext('2d');
  }

  public start(): void {
    this.stop();
    this.chunks = [];
    this.frameCounter = 0;
    if (this.lastVideoUrl) {
      URL.revokeObjectURL(this.lastVideoUrl);
      this.lastVideoUrl = null;
    }

    if (typeof MediaRecorder === 'undefined' || typeof this.offscreen.captureStream !== 'function') {
      this.recording = false;
      return;
    }

    try {
      const stream = this.offscreen.captureStream(18);
      const mime = MediaRecorder.isTypeSupported('video/webm;codecs=vp9')
        ? 'video/webm;codecs=vp9'
        : MediaRecorder.isTypeSupported('video/webm')
        ? 'video/webm'
        : '';
      this.recorder = mime
        ? new MediaRecorder(stream, { mimeType: mime, videoBitsPerSecond: 1_800_000 })
        : new MediaRecorder(stream);

      this.recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) {
          this.chunks.push(ev.data);
        }
      };
      this.recorder.onstop = () => {
        if (this.chunks.length > 0) {
          const blob = new Blob(this.chunks, { type: 'video/webm' });
          this.lastVideoUrl = URL.createObjectURL(blob);
        }
      };
      this.recorder.start(500);
      this.recording = true;
    } catch {
      this.recording = false;
      this.recorder = null;
    }
  }

  public captureSourceFrame(sourceCanvas: HTMLCanvasElement): void {
    if (!this.recording || !this.ctx) return;
    this.frameCounter++;
    // Record every 10th animation frame for smooth accelerated time-lapse without GPU readback stalls
    if (this.frameCounter % 10 !== 0) return;

    const sw = sourceCanvas.width;
    const sh = sourceCanvas.height;
    if (sw <= 0 || sh <= 0) return;

    const dw = this.offscreen.width;
    const dh = this.offscreen.height;
    const scale = Math.max(dw / sw, dh / sh);
    const rw = sw * scale;
    const rh = sh * scale;
    const ox = (dw - rw) * 0.5;
    const oy = (dh - rh) * 0.5;
    this.ctx.drawImage(sourceCanvas, ox, oy, rw, rh);
  }

  public async stop(): Promise<string | null> {
    if (!this.recording || !this.recorder) {
      return this.lastVideoUrl;
    }
    this.recording = false;
    const rec = this.recorder;
    this.recorder = null;

    return new Promise((resolve) => {
      const prevOnStop = rec.onstop;
      rec.onstop = (ev) => {
        if (typeof prevOnStop === 'function') prevOnStop.call(rec, ev);
        resolve(this.lastVideoUrl);
      };
      try {
        if (rec.state !== 'inactive') {
          rec.stop();
        } else {
          resolve(this.lastVideoUrl);
        }
      } catch {
        resolve(this.lastVideoUrl);
      }
    });
  }

  public getVideoUrl(): string | null {
    return this.lastVideoUrl;
  }
}

export async function generateExhibitionPlatePng(params: {
  title: string;
  artistMode: ArtistMode;
  sketchDataUrl: string;
  paintingDataUrl: string;
  coSignature: CoSignatureChoice;
  telemetry: ExhibitionTelemetry;
}): Promise<string> {
  const W = 1600;
  const H = 1140;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  // Museum Bone plate background (#f4f1ea)
  ctx.fillStyle = '#f4f1ea';
  ctx.fillRect(0, 0, W, H);

  // Subtle architectural outer hairline
  ctx.strokeStyle = 'rgba(20, 19, 17, 0.14)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(36, 36, W - 72, H - 72);

  // Top museum kicker & title
  ctx.fillStyle = '#6c665c';
  ctx.font = '500 13px "IBM Plex Mono", ui-monospace, monospace';
  ctx.fillText('THINGS UNIMAGINED  ·  COLLECTION 04: MIND & INTELLIGENCE  ·  EXHIBITION PLATE', 76, 84);

  ctx.fillStyle = '#141311';
  ctx.font = '400 34px "Cormorant Garamond", Georgia, serif';
  ctx.fillText(`THE SECOND HAND — ${params.title || 'Untitled Study'}`, 76, 130);

  // Hairline rule
  ctx.strokeStyle = 'rgba(20, 19, 17, 0.16)';
  ctx.beginPath();
  ctx.moveTo(76, 150);
  ctx.lineTo(W - 76, 150);
  ctx.stroke();

  const [sketchImg, paintImg] = await Promise.all([
    loadImg(params.sketchDataUrl),
    loadImg(params.paintingDataUrl),
  ]);

  // Diptych frames (4:5 aspect ratio side-by-side)
  const frameW = 540;
  const frameH = 675;
  const leftX = 116;
  const rightX = W - 116 - frameW;
  const topY = 186;

  // Frame 1: Visitor Sketch
  ctx.fillStyle = '#fbf9f4';
  ctx.fillRect(leftX - 10, topY - 10, frameW + 20, frameH + 20);
  ctx.strokeStyle = 'rgba(20, 19, 17, 0.18)';
  ctx.strokeRect(leftX - 10, topY - 10, frameW + 20, frameH + 20);
  if (sketchImg) ctx.drawImage(sketchImg, leftX, topY, frameW, frameH);

  // Frame 2: Finished Painting
  ctx.fillStyle = '#ebe5d8';
  ctx.fillRect(rightX - 10, topY - 10, frameW + 20, frameH + 20);
  ctx.strokeStyle = 'rgba(20, 19, 17, 0.24)';
  ctx.strokeRect(rightX - 10, topY - 10, frameW + 20, frameH + 20);
  if (paintImg) ctx.drawImage(paintImg, rightX, topY, frameW, frameH);

  // Frame captions
  ctx.fillStyle = '#5a544c';
  ctx.font = '500 12px "IBM Plex Mono", ui-monospace, monospace';
  ctx.fillText('01 / VISITOR IMAGINATION (ORIGINAL SKETCH)', leftX, topY + frameH + 34);
  ctx.fillText(
    `02 / ${ARTIST_META[params.artistMode].name.toUpperCase()} (${ARTIST_META[params.artistMode].medium.toUpperCase()})`,
    rightX,
    topY + frameH + 34
  );

  // Bottom Museum Provenance Plaque
  const plaqueY = 936;
  ctx.strokeStyle = 'rgba(20, 19, 17, 0.14)';
  ctx.beginPath();
  ctx.moveTo(76, plaqueY);
  ctx.lineTo(W - 76, plaqueY);
  ctx.stroke();

  ctx.fillStyle = '#141311';
  ctx.font = 'italic 21px "Cormorant Garamond", Georgia, serif';
  wrapText(ctx, `“${params.telemetry.observationNote}”`, 76, plaqueY + 38, 1020, 28);

  // Telemetry & Co-Signature provenance column
  const sigLabel =
    params.coSignature === 'together'
      ? 'Co-Signed (Visitor & Second Hand)'
      : params.coSignature === 'artist'
      ? `Signed by ${ARTIST_META[params.artistMode].name}`
      : 'Signed by Visitor Alone';

  ctx.fillStyle = '#4e4840';
  ctx.font = '500 12px "IBM Plex Mono", ui-monospace, monospace';
  const colX = 1140;
  ctx.fillText(`AUTHORSHIP:  ${sigLabel}`, colX, plaqueY + 34);
  ctx.fillText(`BRUSHSTROKES: ${params.telemetry.strokeCount}`, colX, plaqueY + 60);
  ctx.fillText(`STRUCTURAL FIDELITY: ${params.telemetry.structuralFidelity}%`, colX, plaqueY + 86);
  ctx.fillText(
    `CREATION TIME: ${Math.max(1, Math.round(params.telemetry.elapsedSeconds))}s`,
    colX,
    plaqueY + 112
  );

  // Pigment Swatches row
  let sx = 76;
  const sy = plaqueY + 106;
  for (const sw of params.telemetry.paletteUsed.slice(0, 6)) {
    ctx.fillStyle = sw.hex;
    ctx.beginPath();
    ctx.arc(sx + 8, sy, 8, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(20, 19, 17, 0.25)';
    ctx.stroke();
    sx += 26;
  }

  return canvas.toDataURL('image/png');
}

function loadImg(url: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    if (!url) return resolve(null);
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

function wrapText(
  ctx: CanvasRenderingContext2D,
  text: string,
  x: number,
  y: number,
  maxWidth: number,
  lineHeight: number
): void {
  const words = text.split(' ');
  let line = '';
  let cy = y;
  for (let i = 0; i < words.length; i++) {
    const test = line ? `${line} ${words[i]}` : words[i];
    if (ctx.measureText(test).width > maxWidth && line) {
      ctx.fillText(line, x, cy);
      line = words[i];
      cy += lineHeight;
    } else {
      line = test;
    }
  }
  if (line) ctx.fillText(line, x, cy);
}

export function triggerFileDownload(url: string, filename: string): void {
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}
