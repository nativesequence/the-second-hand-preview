import type {
  ArchivedWork,
  ArtistMode,
  CameraPreset,
  CoSignatureChoice,
  ExhibitionTelemetry,
  InterpretationStance,
  PaceMode,
  PaintingStage,
  SketchStroke,
  VisitorSketch,
} from '../types';
import { ARTIST_META } from '../types';
import { CURATED_SHOWCASES } from '../ai/curatedShowcases';
import { triggerFileDownload } from '../engine/ExportManager';
import { SketchPad } from './SketchPad';

export interface UIHandlers {
  onCommission: (sketch: VisitorSketch, mode: ArtistMode) => void;
  onPreviewMode: (mode: ArtistMode) => void;
  onWatchShowcase: () => void;
  onAddMidSessionMarks: (newStrokes: SketchStroke[]) => void;
  onCameraPreset: (preset: CameraPreset) => void;
  onPaceChange: (pace: PaceMode) => void;
  onTogglePause: () => void;
  onToggleSound: () => void;
  onToggleCalm: () => void;
  onXrayChange: (value: number) => void;
  onApplyCoSignature: (
    choice: CoSignatureChoice,
    visitorSigStrokes: Array<Array<[number, number]>>
  ) => void;
  getPaintingPng: () => string;
  onExportDiptych: () => void;
  onDownloadFilm: () => void;
  onReplayFilm: () => void;
  onRecommissionMode: (mode: ArtistMode) => void;
  onOpenArchive: () => Promise<ArchivedWork[]>;
  onDeleteArchived: (id: string) => Promise<void>;
  onCompareWorlds: () => void;
}

const STAGE_STEPS: Array<{ key: PaintingStage; label: string }> = [
  { key: 'observing', label: 'Observing' },
  { key: 'charcoal', label: 'Charcoal Gesture' },
  { key: 'underpainting', label: 'Underpainting' },
  { key: 'modeling', label: 'Form Modeling' },
  { key: 'impasto', label: 'Impasto & Light' },
  { key: 'complete', label: 'Complete' },
];

export class MuseumUI {
  private root: HTMLElement;
  private handlers: UIHandlers;

  private activeSketchPad: SketchPad | null = null;
  private selectedMode: ArtistMode = 'painter';
  private selectedStance: InterpretationStance | 'original' = 'shared';
  private selectedPresetId: string | undefined;
  private activeCamera: CameraPreset = 'studio';
  private activePace: PaceMode = 'studio';
  private activeStage: PaintingStage = 'idle';
  private paused = false;
  private soundOn = false;
  private calmOn = false;
  private arrivalMode = true;

  private currentTelemetry: ExhibitionTelemetry | null = null;
  private currentSketch: VisitorSketch | null = null;
  private coSigChoice: CoSignatureChoice = 'together';
  private coSigApplied = false;
  private xrayValue = 0;
  private hasFilm = false;
  private worldVersionsCount = 0;

  // Signature mini-pad state
  private sigStrokes: Array<Array<[number, number]>> = [];

  // Persistent DOM containers
  private topBarEl!: HTMLElement;
  private bottomBarEl!: HTMLElement;
  private drawerSlotEl!: HTMLElement;
  private modalSlotEl!: HTMLElement;
  private toastEl!: HTMLElement;
  private toastTimer = 0;

  constructor(container: HTMLElement, handlers: UIHandlers, initialCalm: boolean) {
    this.root = container;
    this.handlers = handlers;
    this.calmOn = initialCalm;
    this.buildShell();
    this.renderTopBar();
    this.renderBottomBar();
  }

  private buildShell(): void {
    this.root.innerHTML = '';

    this.topBarEl = document.createElement('div');
    this.topBarEl.className = 'top-bar';

    this.bottomBarEl = document.createElement('div');
    this.bottomBarEl.className = 'bottom-bar';

    this.drawerSlotEl = document.createElement('div');
    this.drawerSlotEl.className = 'overlay-slot';
    this.modalSlotEl = document.createElement('div');
    this.modalSlotEl.className = 'overlay-slot';

    this.toastEl = document.createElement('div');
    this.toastEl.className = 'studio-toast';
    this.toastEl.setAttribute('role', 'status');

    this.root.append(
      this.topBarEl,
      this.bottomBarEl,
      this.drawerSlotEl,
      this.modalSlotEl,
      this.toastEl
    );
  }

  private async shareArtwork(png: string, title: string): Promise<void> {
    const filename = (title.trim() || 'Second Hand artwork') + '.png';
    try {
      if (navigator.share && navigator.canShare) {
        const bytes = Uint8Array.from(atob(png.split(',')[1]), char => char.charCodeAt(0));
        const file = new File([bytes], filename, { type: 'image/png' });
        const payload = { files: [file] };
        if (navigator.canShare(payload)) {
          await navigator.share(payload);
          return;
        }
      }
    } catch (error) {
      if (error instanceof DOMException && error.name === 'AbortError') return;
    }
    triggerFileDownload(png, filename);
    this.showToast('Attach the downloaded PNG to your message or social post.', 5000);
  }

  public showToast(msg: string, ms = 2600): void {
    this.toastEl.textContent = msg;
    this.toastEl.classList.add('visible');
    window.clearTimeout(this.toastTimer);
    this.toastTimer = window.setTimeout(() => {
      this.toastEl.classList.remove('visible');
    }, ms);
  }

  public setState(partial: {
    arrivalMode?: boolean;
    stage?: PaintingStage;
    camera?: CameraPreset;
    pace?: PaceMode;
    paused?: boolean;
    soundOn?: boolean;
    calmOn?: boolean;
    mode?: ArtistMode;
    sketch?: VisitorSketch | null;
    telemetry?: ExhibitionTelemetry | null;
    hasFilm?: boolean;
    worldVersionsCount?: number;
  }): void {
    if (partial.arrivalMode !== undefined) this.arrivalMode = partial.arrivalMode;
    if (partial.stage !== undefined) this.activeStage = partial.stage;
    if (partial.camera !== undefined) this.activeCamera = partial.camera;
    if (partial.pace !== undefined) this.activePace = partial.pace;
    if (partial.paused !== undefined) this.paused = partial.paused;
    if (partial.soundOn !== undefined) this.soundOn = partial.soundOn;
    if (partial.calmOn !== undefined) this.calmOn = partial.calmOn;
    if (partial.mode !== undefined) this.selectedMode = partial.mode;
    if (partial.sketch !== undefined) this.currentSketch = partial.sketch;
    if (partial.telemetry !== undefined) this.currentTelemetry = partial.telemetry;
    if (partial.hasFilm !== undefined) this.hasFilm = partial.hasFilm;
    if (partial.worldVersionsCount !== undefined) this.worldVersionsCount = partial.worldVersionsCount;

    this.renderTopBar();
    this.renderBottomBar();
  }

  private renderTopBar(): void {
    const compact = !this.arrivalMode;
    const modeLabel = ARTIST_META[this.selectedMode].name;

    this.topBarEl.innerHTML = `
      <header class="museum-plate interactive ${compact ? 'compact' : ''}">
        <div class="museum-kicker">Things Unimagined · Collection 04</div>
        <h1 class="museum-title">THE SECOND HAND</h1>
        <p class="museum-subtitle">Draw anything. Watch another intelligence bring it to life, brushstroke by brushstroke.</p>
        ${
          this.arrivalMode
            ? `
          <div class="arrival-actions">
            <button class="btn btn-primary" data-action="open-sketch">Draw Your Imagination</button>
            <button class="btn" data-action="watch-commission">Watch a Commission</button>
          </div>
        `
            : `<div style="font-family:var(--mono);font-size:10px;color:var(--ink-muted);margin-top:4px;letter-spacing:0.06em;">
                ${modeLabel.toUpperCase()} · ${ARTIST_META[this.selectedMode].paperLabel.toUpperCase()}
              </div>`
        }
      </header>
      <div class="top-utilities interactive">
        <button class="btn btn-mono ${this.soundOn ? 'btn-active' : ''}" data-action="toggle-sound" aria-pressed="${this.soundOn}">
          ${this.soundOn ? 'Sound On' : 'Sound Off'}
        </button>
        <button class="btn btn-mono ${this.calmOn ? 'btn-active' : ''}" data-action="toggle-calm" aria-pressed="${this.calmOn}">
          Calm${this.calmOn ? ' · On' : ''}
        </button>
        <button class="btn btn-mono" data-action="open-archive">Archive</button>
      </div>
    `;

    this.topBarEl.querySelector('[data-action="open-sketch"]')?.addEventListener('click', () => {
      this.openSketchDrawer();
    });
    this.topBarEl.querySelector('[data-action="watch-commission"]')?.addEventListener('click', () => {
      this.closeDrawer();
      this.handlers.onWatchShowcase();
    });
    this.topBarEl.querySelector('[data-action="toggle-sound"]')?.addEventListener('click', () => {
      this.handlers.onToggleSound();
    });
    this.topBarEl.querySelector('[data-action="toggle-calm"]')?.addEventListener('click', () => {
      this.handlers.onToggleCalm();
    });
    this.topBarEl.querySelector('[data-action="open-archive"]')?.addEventListener('click', () => {
      void this.openArchiveModal();
    });
  }

  private renderBottomBar(): void {
    const stageIdx = STAGE_STEPS.findIndex((s) => s.key === this.activeStage);
    const canIntervene =
      !this.arrivalMode &&
      (this.activeStage === 'charcoal' ||
        this.activeStage === 'underpainting' ||
        this.activeStage === 'modeling');

    const ribbonHtml =
      this.activeStage !== 'idle'
        ? `
      <div class="stage-ribbon interactive" aria-label="Painting stage progress">
        ${STAGE_STEPS.map((st, idx) => {
          const cls = idx === stageIdx ? 'active' : idx < stageIdx ? 'done' : '';
          return `<span class="stage-step ${cls}">${st.label}</span>${
            idx < STAGE_STEPS.length - 1 ? '<span class="stage-sep">→</span>' : ''
          }`;
        }).join('')}
      </div>
    `
        : '';

    const cameras: Array<{ id: CameraPreset; label: string }> = [
      { id: 'studio', label: 'Studio' },
      { id: 'overShoulder', label: 'Over Shoulder' },
      { id: 'macro', label: 'Wet Paint Macro' },
      { id: 'palette', label: 'Palette & Hand' },
    ];

    const paces: Array<{ id: PaceMode; label: string }> = [
      { id: 'contemplative', label: '0.6×' },
      { id: 'studio', label: '1×' },
      { id: 'accelerated', label: '2.5×' },
    ];

    this.bottomBarEl.innerHTML = `
      ${ribbonHtml}
      <nav class="studio-dock interactive" aria-label="Studio controls">
        <div class="dock-group">
          <span class="dock-label">View</span>
          ${cameras
            .map(
              (c) =>
                `<button class="btn btn-mono ${this.activeCamera === c.id ? 'btn-active' : ''}" data-cam="${c.id}">${c.label}</button>`
            )
            .join('')}
        </div>
        <div class="dock-divider"></div>
        <div class="dock-group">
          <span class="dock-label">Pace</span>
          ${paces
            .map(
              (p) =>
                `<button class="btn btn-mono ${this.activePace === p.id ? 'btn-active' : ''}" data-pace="${p.id}">${p.label}</button>`
            )
            .join('')}
          <button class="btn btn-mono" data-action="toggle-pause">${this.paused ? 'Play' : 'Pause'}</button>
        </div>
        ${
          canIntervene
            ? `
          <div class="dock-divider"></div>
          <button class="btn btn-ochre" data-action="add-mark">Add a mark to your sketch</button>
        `
            : ''
        }
        ${
          !this.arrivalMode
            ? `
          <div class="dock-divider"></div>
          <button class="btn btn-mono" data-action="new-sketch">New Sketch</button>
        `
            : ''
        }
        ${
          this.activeStage === 'complete'
            ? `<button class="btn btn-ochre btn-mono" data-action="open-reveal">Reveal & Provenance</button>`
            : ''
        }
      </nav>
    `;

    this.bottomBarEl.querySelectorAll<HTMLButtonElement>('[data-cam]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const preset = btn.dataset.cam as CameraPreset;
        this.handlers.onCameraPreset(preset);
      });
    });

    this.bottomBarEl.querySelectorAll<HTMLButtonElement>('[data-pace]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pace = btn.dataset.pace as PaceMode;
        this.handlers.onPaceChange(pace);
      });
    });

    this.bottomBarEl.querySelector('[data-action="toggle-pause"]')?.addEventListener('click', () => {
      this.handlers.onTogglePause();
    });
    this.bottomBarEl.querySelector('[data-action="add-mark"]')?.addEventListener('click', () => {
      this.openInterventionDrawer();
    });
    this.bottomBarEl.querySelector('[data-action="new-sketch"]')?.addEventListener('click', () => {
      this.openSketchDrawer();
    });
    this.bottomBarEl.querySelector('[data-action="open-reveal"]')?.addEventListener('click', () => {
      this.openRevealDrawer();
    });
  }

  public closeDrawer(): void {
    if (this.activeSketchPad) {
      this.activeSketchPad.destroy();
      this.activeSketchPad = null;
    }
    this.drawerSlotEl.innerHTML = '';
  }

  public getActiveSketchPad(): SketchPad | null {
    return this.activeSketchPad;
  }

  /**
   * Opens the "Draw Your Imagination" side drawer.
   */
  public openSketchDrawer(): void {
    this.closeDrawer();
    this.selectedPresetId = undefined;

    const panel = document.createElement('aside');
    panel.className = 'drawer-panel interactive';
    panel.setAttribute('aria-label', 'Draw Your Imagination');
    panel.innerHTML = `
      <div class="drawer-header">
        <div>
          <h2 class="drawer-title">Draw Your Imagination</h2>
          <p class="drawer-note">Even a 5-second stick figure or hillside sketch becomes a live painting.</p>
        </div>
        <button class="btn btn-mono" data-action="close">Close</button>
      </div>

      <div class="sketch-canvas-frame">
        <canvas id="visitor-sketch-canvas"></canvas>
        <div class="sketch-hint" id="sketch-hint">Sketch here with pen, finger, or mouse…</div>
      </div>

      <div class="sketch-tools-row">
        <div class="dock-group">
          <button class="btn btn-mono" data-action="undo">Undo</button>
          <button class="btn btn-mono" data-action="clear">Clear</button>
        </div>
        <div class="dock-group">
          <span style="font-family:var(--mono);font-size:10px;color:var(--ink-muted);" id="stroke-counter">0 strokes</span>
          <button class="btn btn-mono" data-action="scroll-options">Options ↓</button>
        </div>
      </div>

      <div id="sketch-options-section" style="display:flex;flex-direction:column;gap:12px;">
        <div>
          <label class="field-label" for="sketch-title-input">Describe What You Drew (Optional)</label>
          <input id="sketch-title-input" class="text-input" type="text" maxlength="120" placeholder="e.g., A cozy cabin in falling snow at dusk…" />
        </div>

        <div>
          <span class="field-label">How Should The Artist Respond?</span>
          <div class="artist-cards">
            <button class="artist-card ${this.selectedStance === 'original' ? 'selected' : ''}" data-stance="original">
              <span class="artist-card-name">Original</span>
              <span class="artist-card-med">Save my drawing as a PNG</span>
            </button>
            <button class="artist-card ${this.selectedStance === 'refine' ? 'selected' : ''}" data-stance="refine">
              <span class="artist-card-name">Refine</span>
              <span class="artist-card-med">Elevate my lines</span>
            </button>
            <button class="artist-card ${this.selectedStance === 'shared' ? 'selected' : ''}" data-stance="shared">
              <span class="artist-card-name">Interpret</span>
              <span class="artist-card-med">Shared dialogue</span>
            </button>
            <button class="artist-card ${this.selectedStance === 'reimagine' ? 'selected' : ''}" data-stance="reimagine">
              <span class="artist-card-name">Reimagine</span>
              <span class="artist-card-med">Artist's own take</span>
            </button>
          </div>
        </div>

        <div data-artist-options>
          <span class="field-label">Choose The Second Hand</span>
          <div class="artist-cards">
            ${(['painter', 'calligrapher', 'machine'] as ArtistMode[])
              .map(
                (m) => `
              <button class="artist-card ${this.selectedMode === m ? 'selected' : ''}" data-mode="${m}">
                <span class="artist-card-name">${ARTIST_META[m].name.replace('The ', '')}</span>
                <span class="artist-card-med">${m === 'painter' ? 'Oil Atelier' : m === 'calligrapher' ? 'Ink Pavilion' : 'Drafting Lab'}</span>
              </button>
            `
              )
              .join('')}
          </div>
          <div id="artist-room-caption" style="font-size:11.5px;color:var(--ink-muted);margin-top:6px;line-height:1.35;">
            ${this.selectedMode === 'painter'
              ? 'Sunlit beechwood oil atelier · warm impasto brushwork on Belgian linen.'
              : this.selectedMode === 'calligrapher'
              ? 'Kyoto shoji & cedar ink pavilion · ebonized master with bamboo Sumi wash on Xuan paper.'
              : 'Bauhaus blueprint drafting studio · brushed-titanium draftsman with silverpoint & Prussian wash.'}
          </div>
        </div>

        <div>
          <span class="field-label">Or Start From a Curated Commission</span>
          <div class="preset-grid">
            ${CURATED_SHOWCASES.map(
              (s) => `
              <button class="preset-btn" data-preset="${s.id}">
                <span class="preset-btn-title">${s.shortTitle}</span>
                <span class="preset-btn-sub">${s.id === 'castle' ? 'Tempest Hill' : s.id === 'pears' ? 'Still Life' : s.id === 'lighthouse' ? 'Coastal Dusk' : 'Sky Vessel'}</span>
              </button>
            `
            ).join('')}
          </div>
        </div>
      </div>

      <div class="drawer-footer">
        <button type="button" class="scroll-options-callout" id="scroll-options-callout" data-action="scroll-options">
          <span class="scroll-callout-text" id="scroll-callout-text">Scroll down to describe your drawing &amp; choose style</span>
          <span class="scroll-callout-arrow" aria-hidden="true">↓</span>
        </button>
        <button type="button" class="btn" hidden data-action="share-original">Share original</button>
        <button class="btn btn-primary" style="padding:12px 16px;font-size:13.5px;width:100%;" data-action="commission">
          Begin Live Painting
        </button>
      </div>
    `;

    this.drawerSlotEl.appendChild(panel);

    const canvas = panel.querySelector('#visitor-sketch-canvas') as HTMLCanvasElement;
    const hint = panel.querySelector('#sketch-hint') as HTMLElement;
    const counter = panel.querySelector('#stroke-counter') as HTMLElement;
    const titleInput = panel.querySelector('#sketch-title-input') as HTMLInputElement;
    const optionsEl = panel.querySelector('#sketch-options-section') as HTMLElement;
    const scrollCallout = panel.querySelector('#scroll-options-callout') as HTMLButtonElement | null;
    const scrollCalloutText = panel.querySelector('#scroll-callout-text') as HTMLElement | null;
    const roomCaption = panel.querySelector('#artist-room-caption') as HTMLElement | null;

    const syncScrollCalloutVisibility = () => {
      if (!scrollCallout) return;
      const remainingScroll = panel.scrollHeight - panel.clientHeight - panel.scrollTop;
      const shouldHide = panel.scrollTop > 110 || remainingScroll < 70;
      scrollCallout.classList.toggle('hidden-cue', shouldHide);
    };

    this.activeSketchPad = new SketchPad({
      canvas,
      onChange: (all) => {
        hint.classList.toggle('hidden', all.length > 0);
        counter.textContent = `${all.length} stroke${all.length === 1 ? '' : 's'}`;
        if (scrollCallout && scrollCalloutText) {
          const hasStrokes = all.length > 0;
          scrollCallout.classList.toggle('has-strokes', hasStrokes);
          scrollCalloutText.textContent = hasStrokes
            ? 'Done sketching? Scroll down to describe it & pick style'
            : 'Scroll down to describe your drawing & choose style';
        }
        syncScrollCalloutVisibility();
      },
    });

    panel.addEventListener('scroll', syncScrollCalloutVisibility, { passive: true });
    requestAnimationFrame(syncScrollCalloutVisibility);

    panel.querySelector('[data-action="close"]')?.addEventListener('click', () => this.closeDrawer());
    panel.querySelectorAll('[data-action="scroll-options"]').forEach((btn) => {
      btn.addEventListener('click', () => {
        optionsEl?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });
    panel.querySelector('[data-action="undo"]')?.addEventListener('click', () => this.activeSketchPad?.undo());
    panel.querySelector('[data-action="clear"]')?.addEventListener('click', () => {
      this.selectedPresetId = undefined;
      titleInput.value = '';
      panel.querySelectorAll('.preset-btn').forEach((b) => b.classList.remove('selected'));
      this.activeSketchPad?.clear();
    });

    panel.querySelectorAll<HTMLButtonElement>('[data-preset]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const pid = btn.dataset.preset;
        const found = CURATED_SHOWCASES.find((s) => s.id === pid);
        if (!found || !this.activeSketchPad) return;
        this.selectedPresetId = found.id;
        titleInput.value = found.title;
        panel.querySelectorAll('.preset-btn').forEach((b) => b.classList.toggle('selected', b === btn));
        this.activeSketchPad.loadPresetSketch(found.buildSketch());
      });
    });

    const commissionButton = panel.querySelector<HTMLButtonElement>('[data-action="commission"]')!;
    const artistOptions = panel.querySelector<HTMLElement>('[data-artist-options]')!;
    const shareOriginal = panel.querySelector<HTMLButtonElement>('[data-action="share-original"]')!;
    shareOriginal.addEventListener('click', () => {
      const pad = this.activeSketchPad;
      if (!pad?.getAllStrokes().length) {
        this.showToast('Draw at least one stroke or pick a curated sketch first.');
        return;
      }
      void this.shareArtwork(pad.toDataUrl(), titleInput.value || 'Second Hand original');
    });
    const syncResponse = () => {
      const original = this.selectedStance === 'original';
      shareOriginal.hidden = !original;
      artistOptions.hidden = original;
      commissionButton.textContent = original ? 'Download original PNG' : 'Begin Live Painting';
      panel.querySelectorAll<HTMLButtonElement>('[data-stance]').forEach((card) => {
        const selected = card.dataset.stance === this.selectedStance;
        card.classList.toggle('selected', selected);
        card.setAttribute('aria-pressed', String(selected));
      });
    };
    syncResponse();

    panel.querySelectorAll<HTMLButtonElement>('[data-stance]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.selectedStance = btn.dataset.stance as typeof this.selectedStance;
        syncResponse();
      });
    });

    panel.querySelectorAll<HTMLButtonElement>('[data-mode]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const nextMode = btn.dataset.mode as ArtistMode;
        this.selectedMode = nextMode;
        panel
          .querySelectorAll('[data-mode]')
          .forEach((c) => c.classList.toggle('selected', c === btn));
        if (roomCaption) {
          roomCaption.textContent =
            nextMode === 'painter'
              ? 'Sunlit beechwood oil atelier · warm impasto brushwork on Belgian linen.'
              : nextMode === 'calligrapher'
              ? 'Kyoto shoji & cedar ink pavilion · ebonized master with bamboo Sumi wash on Xuan paper.'
              : 'Bauhaus blueprint drafting studio · brushed-titanium draftsman with silverpoint & Prussian wash.';
        }
        this.handlers.onPreviewMode(nextMode);
      });
    });

    panel.querySelector('[data-action="commission"]')?.addEventListener('click', () => {
      if (!this.activeSketchPad) return;
      const strokes = this.activeSketchPad.getAllStrokes();
      if (strokes.length === 0) {
        this.showToast('Draw at least one stroke or pick a curated sketch first.');
        return;
      }
      const desc = titleInput.value.trim();
      if (this.selectedStance === 'original') {
        const download = document.createElement('a');
        download.href = this.activeSketchPad.toDataUrl();
        download.download = (desc || 'Second Hand original') + '.png';
        download.click();
        return;
      }
      const sketch: VisitorSketch = {
        strokes,
        title: desc || 'Untitled Studio Study',
        description: desc || undefined,
        stance: this.selectedStance,
        presetId: this.selectedPresetId,
        rasterDataUrl: this.activeSketchPad.toDataUrl(),
      };
      this.closeDrawer();
      this.handlers.onCommission(sketch, this.selectedMode);
    });
  }

  /**
   * Mid-Creation Dialogue ("Two Minds, One Canvas") drawer.
   */
  public openInterventionDrawer(): void {
    this.closeDrawer();
    const baseStrokes = this.currentSketch?.strokes || [];

    const panel = document.createElement('aside');
    panel.className = 'drawer-panel interactive';
    panel.setAttribute('aria-label', 'Add a mark to your sketch');
    panel.innerHTML = `
      <div class="drawer-header">
        <div>
          <h2 class="drawer-title">Two Minds, One Canvas</h2>
          <p class="drawer-note">Add a new mark to your reference sketch. The artist will pause, glance back, mix fresh pigment, and weave a response into the wet paint.</p>
        </div>
        <button class="btn btn-mono" data-action="close">Cancel</button>
      </div>

      <div class="sketch-canvas-frame">
        <canvas id="intervention-sketch-canvas"></canvas>
      </div>

      <div class="drawer-footer">
        <div class="sketch-tools-row">
          <button class="btn btn-mono" data-action="undo">Undo Mark</button>
          <button class="btn btn-ochre" style="flex:1;" data-action="send-mark">Pin Updated Sketch</button>
        </div>
      </div>
    `;

    this.drawerSlotEl.appendChild(panel);
    const canvas = panel.querySelector('#intervention-sketch-canvas') as HTMLCanvasElement;
    this.activeSketchPad = new SketchPad({
      canvas,
      baseStrokes,
      interventionMode: true,
    });

    panel.querySelector('[data-action="close"]')?.addEventListener('click', () => this.closeDrawer());
    panel.querySelector('[data-action="undo"]')?.addEventListener('click', () => this.activeSketchPad?.undo());
    panel.querySelector('[data-action="send-mark"]')?.addEventListener('click', () => {
      if (!this.activeSketchPad) return;
      const added = this.activeSketchPad.getNewStrokes();
      if (added.length === 0) {
        this.showToast('Draw a new mark on the sketchpad first.');
        return;
      }
      this.closeDrawer();
      this.handlers.onAddMidSessionMarks(added);
    });
  }

  /**
   * Opens the Reveal, Co-Signature Ritual, Provenance X-Ray & Exports drawer on completion.
   */
  public openRevealDrawer(resetSig = false): void {
    this.closeDrawer();
    if (resetSig) {
      this.coSigApplied = false;
      this.sigStrokes = [];
      this.xrayValue = 0;
    }

    const tel = this.currentTelemetry;
    const panel = document.createElement('aside');
    panel.className = 'drawer-panel right-drawer interactive';
    panel.setAttribute('aria-label', 'Exhibition Reveal and Provenance');

    const otherModes = (['painter', 'calligrapher', 'machine'] as ArtistMode[]).filter(
      (m) => m !== this.selectedMode
    );

    panel.innerHTML = `
      <div class="drawer-header">
        <div>
          <div class="museum-kicker">Exhibition Reveal</div>
          <h2 class="drawer-title">${this.currentSketch?.title || 'Finished Commission'}</h2>
        </div>
        <button class="btn btn-mono" data-action="close">View Canvas</button>
      </div>

      <div class="dock-group">
        <button type="button" class="btn btn-primary" data-action="new-sketch">New painting</button>
        <button type="button" class="btn" data-action="share-painting">Share painting</button>
      </div>

      <div class="section-block" style="border-top:none;padding-top:0;">
        <p class="exhibition-question">“When another intelligence brings your imagination to life, whose art is it?”</p>
        <span class="field-label">Co-Signature Ritual</span>
        <div class="cosign-options">
          <button class="btn btn-mono ${this.coSigChoice === 'together' ? 'btn-active' : ''}" data-cosig="together">Sign Together</button>
          <button class="btn btn-mono ${this.coSigChoice === 'artist' ? 'btn-active' : ''}" data-cosig="artist">Artist Only</button>
          <button class="btn btn-mono ${this.coSigChoice === 'visitor' ? 'btn-active' : ''}" data-cosig="visitor">Visitor Only</button>
        </div>

        <div class="sign-pad-box" id="sig-pad-wrap" style="${this.coSigChoice === 'artist' ? 'display:none;' : ''}">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="field-label" style="margin:0;">Draw Your Signature</span>
            <button class="btn btn-mono" style="padding:3px 7px;font-size:10px;" data-action="clear-sig">Clear</button>
          </div>
          <canvas class="sign-pad-canvas" id="visitor-sig-canvas" width="320" height="84"></canvas>
        </div>

        <button class="btn btn-primary" data-action="apply-sig" ${this.coSigApplied ? 'disabled' : ''}>
          ${this.coSigApplied ? 'Signed on Canvas ✓' : 'Apply Signature to Canvas'}
        </button>
      </div>

      <div class="section-block">
        <div style="display:flex;justify-content:space-between;align-items:center;">
          <span class="field-label" style="margin:0;">Provenance X-Ray · Behind Every Artwork</span>
          <button class="btn btn-mono ${this.xrayValue > 0.1 ? 'btn-active' : ''}" data-action="toggle-xray">
            ${this.xrayValue > 0.1 ? 'X-Ray On' : 'Reveal Sketch'}
          </button>
        </div>
        <div class="xray-slider-row">
          <span style="font-family:var(--mono);font-size:10px;color:var(--ink-muted);">Paint</span>
          <input type="range" id="xray-slider" min="0" max="100" value="${Math.round(this.xrayValue * 100)}" />
          <span style="font-family:var(--mono);font-size:10px;color:var(--ink-muted);">Evidence</span>
        </div>

        ${
          tel
            ? `
          <blockquote class="observation-quote">“${tel.observationNote}”</blockquote>
          <div class="telemetry-grid">
            <div class="telemetry-cell">
              <span class="telemetry-val">${tel.strokeCount}</span>
              <span class="telemetry-key">Strokes</span>
            </div>
            <div class="telemetry-cell">
              <span class="telemetry-val">${tel.structuralFidelity}%</span>
              <span class="telemetry-key">Fidelity</span>
            </div>
            <div class="telemetry-cell">
              <span class="telemetry-val">${Math.max(1, Math.round(tel.elapsedSeconds))}s</span>
              <span class="telemetry-key">Duration</span>
            </div>
          </div>
          <div>
            <span class="field-label">Pigments Mixed · ${tel.source === 'live-ai' ? 'Cloudflare Workers AI' : 'Local Atelier Vision'}</span>
            <div class="swatch-row">
              ${tel.paletteUsed
                .map(
                  (p) =>
                    `<span class="swatch-dot" style="background:${p.hex};" title="${p.name}"></span>`
                )
                .join('')}
            </div>
          </div>
        `
            : ''
        }
      </div>

      <div class="section-block">
        <span class="field-label">One Drawing, Many Worlds</span>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          ${otherModes
            .map(
              (m) =>
                `<button class="btn btn-mono" data-recommission="${m}">Paint with ${ARTIST_META[m].name}</button>`
            )
            .join('')}
          ${
            this.worldVersionsCount >= 2
              ? `<button class="btn btn-ochre btn-mono" data-action="compare-worlds">Compare Worlds (${this.worldVersionsCount})</button>`
              : ''
          }
        </div>
      </div>

      <div class="section-block">
        <span class="field-label">Exhibition Keepsakes</span>
        <div style="display:flex;gap:6px;flex-wrap:wrap;">
          <button class="btn" data-action="export-plate">Exhibition Plate (.png)</button>
          <button class="btn" data-action="download-film" ${this.hasFilm ? '' : 'disabled'}>Creation Film (.webm)</button>
          ${this.hasFilm ? `<button class="btn btn-mono" data-action="replay-film">Replay Film</button>` : ''}
        </div>
      </div>
    `;

    this.drawerSlotEl.appendChild(panel);

    // Wire mini signature canvas
    const sigCanvas = panel.querySelector('#visitor-sig-canvas') as HTMLCanvasElement;
    this.setupSignatureCanvas(sigCanvas);

    panel.querySelector('[data-action="share-painting"]')?.addEventListener('click', () => {
      void this.shareArtwork(this.handlers.getPaintingPng(), this.currentSketch?.title || 'Second Hand painting');
    });
    panel.querySelector('[data-action="new-sketch"]')?.addEventListener('click', () => this.openSketchDrawer());
    panel.querySelector('[data-action="close"]')?.addEventListener('click', () => this.closeDrawer());

    panel.querySelectorAll<HTMLButtonElement>('[data-cosig]').forEach((btn) => {
      btn.addEventListener('click', () => {
        this.coSigChoice = btn.dataset.cosig as CoSignatureChoice;
        panel.querySelectorAll('[data-cosig]').forEach((b) => b.classList.toggle('btn-active', b === btn));
        const wrap = panel.querySelector('#sig-pad-wrap') as HTMLElement;
        wrap.style.display = this.coSigChoice === 'artist' ? 'none' : '';
      });
    });

    panel.querySelector('[data-action="clear-sig"]')?.addEventListener('click', () => {
      this.sigStrokes = [];
      this.redrawSigCanvas(sigCanvas);
    });

    panel.querySelector('[data-action="apply-sig"]')?.addEventListener('click', () => {
      if (this.coSigChoice !== 'artist' && this.sigStrokes.length === 0) {
        // Provide a refined calligraphic flourish if clicked immediately without drawing
        this.sigStrokes = [
          [
            [0.14, 0.72],
            [0.24, 0.28],
            [0.34, 0.68],
            [0.52, 0.36],
            [0.68, 0.62],
            [0.86, 0.44],
          ],
        ];
        this.redrawSigCanvas(sigCanvas);
      }
      this.coSigApplied = true;
      this.handlers.onApplyCoSignature(this.coSigChoice, this.sigStrokes);
      const btn = panel.querySelector('[data-action="apply-sig"]') as HTMLButtonElement;
      if (btn) {
        btn.disabled = true;
        btn.textContent = 'Signed on Canvas ✓';
      }
    });

    const slider = panel.querySelector('#xray-slider') as HTMLInputElement;
    const toggleBtn = panel.querySelector('[data-action="toggle-xray"]') as HTMLButtonElement;
    const syncXray = (v: number) => {
      this.xrayValue = Math.max(0, Math.min(1, v));
      slider.value = String(Math.round(this.xrayValue * 100));
      toggleBtn.classList.toggle('btn-active', this.xrayValue > 0.1);
      toggleBtn.textContent = this.xrayValue > 0.1 ? 'X-Ray On' : 'Reveal Sketch';
      this.handlers.onXrayChange(this.xrayValue);
    };

    slider.addEventListener('input', () => syncXray(Number(slider.value) / 100));
    toggleBtn.addEventListener('click', () => syncXray(this.xrayValue > 0.1 ? 0 : 0.88));

    panel.querySelectorAll<HTMLButtonElement>('[data-recommission]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.recommission as ArtistMode;
        this.closeDrawer();
        this.handlers.onRecommissionMode(mode);
      });
    });

    panel.querySelector('[data-action="compare-worlds"]')?.addEventListener('click', () => {
      this.handlers.onCompareWorlds();
    });
    panel.querySelector('[data-action="export-plate"]')?.addEventListener('click', () => {
      this.handlers.onExportDiptych();
    });
    panel.querySelector('[data-action="download-film"]')?.addEventListener('click', () => {
      this.handlers.onDownloadFilm();
    });
    panel.querySelector('[data-action="replay-film"]')?.addEventListener('click', () => {
      this.handlers.onReplayFilm();
    });
  }

  private setupSignatureCanvas(canvas: HTMLCanvasElement): void {
    let drawing = false;
    let current: Array<[number, number]> | null = null;

    const toPt = (ev: PointerEvent): [number, number] => {
      const r = canvas.getBoundingClientRect();
      return [
        Math.max(0.02, Math.min(0.98, (ev.clientX - r.left) / Math.max(1, r.width))),
        Math.max(0.05, Math.min(0.95, (ev.clientY - r.top) / Math.max(1, r.height))),
      ];
    };

    canvas.addEventListener('pointerdown', (ev) => {
      ev.preventDefault();
      drawing = true;
      current = [toPt(ev)];
      this.sigStrokes.push(current);
      this.redrawSigCanvas(canvas);
    });
    canvas.addEventListener('pointermove', (ev) => {
      if (!drawing || !current) return;
      current.push(toPt(ev));
      this.redrawSigCanvas(canvas);
    });
    const end = () => {
      drawing = false;
      current = null;
    };
    canvas.addEventListener('pointerup', end);
    canvas.addEventListener('pointerleave', end);
    this.redrawSigCanvas(canvas);
  }

  private redrawSigCanvas(canvas: HTMLCanvasElement): void {
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = '#fffdf8';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = 'rgba(20, 19, 17, 0.14)';
    ctx.beginPath();
    ctx.moveTo(16, canvas.height - 16);
    ctx.lineTo(canvas.width - 16, canvas.height - 16);
    ctx.stroke();

    ctx.strokeStyle = '#1c1814';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    for (const s of this.sigStrokes) {
      if (s.length < 2) continue;
      ctx.beginPath();
      ctx.moveTo(s[0][0] * canvas.width, s[0][1] * canvas.height);
      for (let i = 1; i < s.length; i++) {
        ctx.lineTo(s[i][0] * canvas.width, s[i][1] * canvas.height);
      }
      ctx.stroke();
    }
  }

  public async openArchiveModal(): Promise<void> {
    const works = await this.handlers.onOpenArchive();
    this.modalSlotEl.innerHTML = '';

    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop interactive';
    backdrop.innerHTML = `
      <div class="modal-sheet">
        <div class="drawer-header">
          <div>
            <div class="museum-kicker">Private Local Studio Archive (IndexedDB)</div>
            <h2 class="drawer-title">Studio Wall · ${works.length} Work${works.length === 1 ? '' : 's'}</h2>
          </div>
          <button class="btn btn-mono" data-action="close-modal">Close</button>
        </div>
        ${
          works.length === 0
            ? `<p class="drawer-note" style="padding:24px 0;text-align:center;">No completed artworks archived yet. Complete a painting and it will be preserved privately in this browser.</p>`
            : `
          <div class="gallery-grid">
            ${works
              .map(
                (w) => `
              <article class="gallery-card">
                <div class="gallery-thumbs">
                  <img src="${w.sketchDataUrl}" alt="Original visitor sketch for ${w.title}" />
                  <img src="${w.paintingDataUrl}" alt="Finished painting of ${w.title}" />
                </div>
                <strong style="font-family:var(--serif);font-size:17px;">${w.title}</strong>
                <span style="font-family:var(--mono);font-size:10px;color:var(--ink-muted);">
                  ${ARTIST_META[w.artistMode].name} · ${w.strokeCount} strokes · ${w.structuralFidelity}% fidelity
                </span>
                <p style="font-family:var(--serif);font-style:italic;font-size:13.5px;margin:0;color:var(--ink-muted);">${w.observationNote}</p>
                <div style="display:flex;justify-content:flex-end;">
                  <button class="btn btn-mono" data-delete-id="${w.id}">Remove</button>
                </div>
              </article>
            `
              )
              .join('')}
          </div>
        `
        }
      </div>
    `;

    this.modalSlotEl.appendChild(backdrop);
    backdrop.addEventListener('click', (ev) => {
      if (ev.target === backdrop) this.modalSlotEl.innerHTML = '';
    });
    backdrop.querySelector('[data-action="close-modal"]')?.addEventListener('click', () => {
      this.modalSlotEl.innerHTML = '';
    });
    backdrop.querySelectorAll<HTMLButtonElement>('[data-delete-id]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const id = btn.dataset.deleteId!;
        await this.handlers.onDeleteArchived(id);
        await this.openArchiveModal();
      });
    });
  }

  public openCompareWorldsModal(
    sketchDataUrl: string,
    versions: Array<{ mode: ArtistMode; paintingDataUrl: string; observationNote: string }>
  ): void {
    this.modalSlotEl.innerHTML = '';
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop interactive';
    backdrop.innerHTML = `
      <div class="modal-sheet">
        <div class="drawer-header">
          <div>
            <div class="museum-kicker">One Drawing, Many Worlds</div>
            <h2 class="drawer-title">Comparative Study Across Artist Minds</h2>
          </div>
          <button class="btn btn-mono" data-action="close-modal">Close</button>
        </div>
        <div class="compare-grid">
          <div class="compare-card">
            <img src="${sketchDataUrl}" alt="Original visitor sketch" />
            <strong style="font-family:var(--serif);font-size:18px;display:block;">Your Sketch</strong>
            <span style="font-family:var(--mono);font-size:10px;color:var(--ink-muted);">Original Geometry</span>
          </div>
          ${versions
            .map(
              (v) => `
            <div class="compare-card">
              <img src="${v.paintingDataUrl}" alt="${ARTIST_META[v.mode].name} interpretation" />
              <strong style="font-family:var(--serif);font-size:18px;display:block;">${ARTIST_META[v.mode].name}</strong>
              <span style="font-family:var(--mono);font-size:10px;color:var(--ink-muted);display:block;margin-bottom:6px;">${ARTIST_META[v.mode].medium}</span>
              <p style="font-family:var(--serif);font-style:italic;font-size:13.5px;margin:0;color:var(--ink-muted);text-align:left;">“${v.observationNote}”</p>
            </div>
          `
            )
            .join('')}
        </div>
      </div>
    `;
    this.modalSlotEl.appendChild(backdrop);
    backdrop.addEventListener('click', (ev) => {
      if (ev.target === backdrop) this.modalSlotEl.innerHTML = '';
    });
    backdrop.querySelector('[data-action="close-modal"]')?.addEventListener('click', () => {
      this.modalSlotEl.innerHTML = '';
    });
  }

  public openFilmReplayModal(videoUrl: string): void {
    this.modalSlotEl.innerHTML = '';
    const backdrop = document.createElement('div');
    backdrop.className = 'modal-backdrop interactive';
    backdrop.innerHTML = `
      <div class="modal-sheet" style="width:760px;">
        <div class="drawer-header">
          <div>
            <div class="museum-kicker">Creation Film · Time-Lapse</div>
            <h2 class="drawer-title">Studio Playback</h2>
          </div>
          <button class="btn btn-mono" data-action="close-modal">Close</button>
        </div>
        <video src="${videoUrl}" controls autoplay loop playsinline style="width:100%;border-radius:4px;border:1px solid var(--ink-line);background:#141311;"></video>
      </div>
    `;
    this.modalSlotEl.appendChild(backdrop);
    backdrop.addEventListener('click', (ev) => {
      if (ev.target === backdrop) this.modalSlotEl.innerHTML = '';
    });
    backdrop.querySelector('[data-action="close-modal"]')?.addEventListener('click', () => {
      this.modalSlotEl.innerHTML = '';
    });
  }
}
