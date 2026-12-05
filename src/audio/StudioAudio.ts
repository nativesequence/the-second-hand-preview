import type { ToolKind } from '../types';

/**
 * Procedural Web Audio spatial studio foley synthesizer.
 * Zero external MP3/WAV dependencies — driven directly by live brush physics telemetry.
 */
export class StudioAudio {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private roomGain: GainNode | null = null;

  // Continuous bristle friction chain
  private frictionGain: GainNode | null = null;
  private frictionFilter: BiquadFilterNode | null = null;
  private resonanceFilter: BiquadFilterNode | null = null;

  // Charcoal granular scrape chain
  private charcoalGain: GainNode | null = null;
  private charcoalFilter: BiquadFilterNode | null = null;

  private enabled = false;
  private initialized = false;

  public isEnabled(): boolean {
    return this.enabled;
  }

  public setEnabled(on: boolean): void {
    this.enabled = on;
    if (on) {
      this.ensureInit();
      if (this.ctx && this.ctx.state === 'suspended') {
        void this.ctx.resume().catch(() => {});
      }
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(0.65, this.ctx.currentTime, 0.08);
      }
    } else if (this.masterGain && this.ctx) {
      this.masterGain.gain.setTargetAtTime(0.0, this.ctx.currentTime, 0.06);
    }
  }

  private ensureInit(): void {
    if (this.initialized) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      this.ctx = ctx;

      const master = ctx.createGain();
      master.gain.value = 0.0;
      master.connect(ctx.destination);
      this.masterGain = master;

      // Create reusable 3-second pink/brown noise buffer
      const sr = ctx.sampleRate;
      const len = sr * 3;
      const pinkBuf = ctx.createBuffer(1, len, sr);
      const data = pinkBuf.getChannelData(0);
      let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
      for (let i = 0; i < len; i++) {
        const white = Math.random() * 2 - 1;
        b0 = 0.99886 * b0 + white * 0.0555179;
        b1 = 0.99332 * b1 + white * 0.0750759;
        b2 = 0.96900 * b2 + white * 0.1538520;
        b3 = 0.86650 * b3 + white * 0.3104856;
        b4 = 0.55000 * b4 + white * 0.5329522;
        b5 = -0.7616 * b5 - white * 0.0168980;
        data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
        b6 = white * 0.115926;
      }

      // 1. Quiet warm studio room tone
      const roomSrc = ctx.createBufferSource();
      roomSrc.buffer = pinkBuf;
      roomSrc.loop = true;
      const roomFilter = ctx.createBiquadFilter();
      roomFilter.type = 'lowpass';
      roomFilter.frequency.value = 210;
      const roomGain = ctx.createGain();
      roomGain.gain.value = 0.045;
      roomSrc.connect(roomFilter);
      roomFilter.connect(roomGain);
      roomGain.connect(master);
      roomSrc.start();
      this.roomGain = roomGain;

      // 2. Bristle-on-linen friction + wooden easel stretcher-bar resonance
      const fricSrc = ctx.createBufferSource();
      fricSrc.buffer = pinkBuf;
      fricSrc.loop = true;

      const fricFilter = ctx.createBiquadFilter();
      fricFilter.type = 'bandpass';
      fricFilter.frequency.value = 980;
      fricFilter.Q.value = 1.6;

      const resFilter = ctx.createBiquadFilter();
      resFilter.type = 'peaking';
      resFilter.frequency.value = 172; // Wooden stretcher bar resonance
      resFilter.Q.value = 3.2;
      resFilter.gain.value = 5.5;

      const fricGain = ctx.createGain();
      fricGain.gain.value = 0.0;

      fricSrc.connect(fricFilter);
      fricFilter.connect(resFilter);
      resFilter.connect(fricGain);
      fricGain.connect(master);
      fricSrc.start();

      this.frictionFilter = fricFilter;
      this.resonanceFilter = resFilter;
      this.frictionGain = fricGain;

      // 3. Crisp charcoal / silverpoint granular scrape
      const charSrc = ctx.createBufferSource();
      charSrc.buffer = pinkBuf;
      charSrc.loop = true;
      const charFilter = ctx.createBiquadFilter();
      charFilter.type = 'bandpass';
      charFilter.frequency.value = 2850;
      charFilter.Q.value = 3.4;
      const charGain = ctx.createGain();
      charGain.gain.value = 0.0;

      charSrc.connect(charFilter);
      charFilter.connect(charGain);
      charGain.connect(master);
      charSrc.start();

      this.charcoalFilter = charFilter;
      this.charcoalGain = charGain;

      this.initialized = true;
    } catch {
      this.initialized = false;
    }
  }

  /**
   * Modulates real-time brush friction sound from live canvas contact physics.
   */
  public updateBrushContact(
    inContact: boolean,
    velocity: number,
    pressure: number,
    wetness: number,
    paintLoad: number,
    tool: ToolKind
  ): void {
    if (!this.enabled || !this.ctx || !this.frictionGain || !this.frictionFilter || !this.charcoalGain || !this.charcoalFilter) {
      return;
    }
    const now = this.ctx.currentTime;
    if (!inContact || velocity < 0.01) {
      this.frictionGain.gain.setTargetAtTime(0.0, now, 0.03);
      this.charcoalGain.gain.setTargetAtTime(0.0, now, 0.025);
      return;
    }

    const vNorm = Math.min(1.0, velocity * 1.4);
    const dryness = Math.max(0, Math.min(1, 1 - wetness * 0.65 - paintLoad * 0.35));

    if (tool === 'charcoal' || tool === 'silverpoint') {
      const freq = tool === 'charcoal' ? 2450 + vNorm * 1100 : 3400 + vNorm * 900;
      this.charcoalFilter.frequency.setTargetAtTime(freq, now, 0.03);
      this.charcoalGain.gain.setTargetAtTime(vNorm * pressure * 0.16, now, 0.025);
      this.frictionGain.gain.setTargetAtTime(vNorm * pressure * 0.04, now, 0.03);
    } else {
      // Drier brush = scratchier canvas tooth (higher frequency & Q); wet oil = lush warm glide
      const centerFreq = 680 + dryness * 1450 + vNorm * 420;
      this.frictionFilter.frequency.setTargetAtTime(centerFreq, now, 0.03);
      this.frictionFilter.Q.setTargetAtTime(1.1 + dryness * 2.1, now, 0.04);
      const level = vNorm * (0.06 + pressure * 0.14) * (tool === 'knife' ? 1.2 : 1.0);
      this.frictionGain.gain.setTargetAtTime(level, now, 0.025);
      this.charcoalGain.gain.setTargetAtTime(dryness * vNorm * 0.04, now, 0.03);
    }
  }

  public playPaletteMix(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(160, now);
    osc.frequency.exponentialRampToValueAtTime(95, now + 0.16);
    filter.type = 'lowpass';
    filter.frequency.value = 420;
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.06, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.22);
    osc.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.24);
  }

  public playTurpentineClink(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    for (const freq of [1920, 3140]) {
      const osc = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq + (Math.random() - 0.5) * 40, now);
      g.gain.setValueAtTime(0.001, now);
      g.gain.linearRampToValueAtTime(0.035, now + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0005, now + 0.28);
      osc.connect(g);
      g.connect(this.masterGain);
      osc.start(now);
      osc.stop(now + 0.30);
    }
  }

  public playFloorboardCreak(): void {
    if (!this.enabled || !this.ctx || !this.masterGain) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const filter = this.ctx.createBiquadFilter();
    const g = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(124, now);
    osc.frequency.exponentialRampToValueAtTime(78, now + 0.32);
    filter.type = 'bandpass';
    filter.frequency.value = 240;
    filter.Q.value = 4.5;
    g.gain.setValueAtTime(0.001, now);
    g.gain.linearRampToValueAtTime(0.045, now + 0.08);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 0.36);
    osc.connect(filter);
    filter.connect(g);
    g.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.38);
  }

  public dispose(): void {
    if (this.ctx) {
      void this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
