# THE SECOND HAND — An Experiment in Shared Imagination

**Things Unimagined · Collection 04: Mind & Intelligence**

> *"When another intelligence brings your imagination to life, whose art is it?"*

**THE SECOND HAND** is a standalone interactive web exhibition set inside a sunlit 3D artist's studio. Visitors draw any rough sketch — even a 5-second stick figure or hillside outline — and watch a sculpted, articulated physical presence study their drawing, mix real pigments on a walnut palette, and physically paint an interpretation **brushstroke by brushstroke** onto stretched Belgian linen, Xuan rice paper, or architectural cotton rag.

---

## Core Architecture

- **Physically Based Wet-Paint Canvas Engine (`src/paint/`):** Multi-buffer GPU ping-pong simulation (`1024×1280` desktop / `768×960` mobile) implementing subtractive **Kubelka-Munk** pigment mixing, impasto thickness, wetness decay, bristle directional grooves, dry-brush paint depletion, capillary sumi ink bloom, and analytical Sobel normal lighting under raking window sunlight.
- **Semantic Painterly Stroke Planner (`src/planner/strokePlanner.ts`):** Computes a 2D **Structure Tensor & Edge Tangent Flow (ETF)** orientation field and decomposes every artwork into 5 authentic stages (*Gesture & Sightlines → Atmospheric Underpainting → Form & Mass Modeling → Color Refinement & Pigment Clustering → Impasto Accents & Appraisal*).
- **Hybrid Intelligence Pipeline (`src/ai/`):**
  - **Zero-Key Default (Local "Atelier Vision"):** Runs 100% locally with zero API keys. Mathematically analyzes any custom visitor sketch (closed volumes, horizon line, focal center, vertical structures, symmetry) to synthesize a volumetric sunlit painterly composition and honest *Artist's Observation Note*, alongside **4 curated showcase commissions**.
  - **Optional Live AI Adapter (`worker/`):** Drop-in Cloudflare Worker supporting `/api/interpret` (multimodal VLM) and `/api/compose` (sketch-conditioned image synthesis).
- **Sunlit Studio & Analytical IK Artist Rig (`src/engine/StudioScene.ts`, `src/artist/`):** Beechwood H-frame easel, pinned reference sketch easel, walnut palette with 3D pigment mounds & live accumulating mixing well, sculpted beechwood/porcelain/brass articulated artist rig, and jitter-free 2-bone analytical IK with a hard brush-tip-to-canvas contact constraint.
- **Three Physical Artist Minds:**
  1. **The Painter** — Atelier oil impasto & vine charcoal on primed Belgian linen.
  2. **The Calligrapher** — Sumi ink & capillary bloom on Xuan rice paper with bamboo brush.
  3. **The Machine** — Silverpoint sightlines & Prussian cobalt / sepia washes on cold-press cotton rag.
- **Exhibition Features:** Mid-creation dialogue (*"Two Minds, One Canvas"*), Co-Signature Ritual (*Sign Together / Artist Only / Visitor Only*), Provenance X-Ray overlay, Creation Film (`.webm`) time-lapse recorder, Museum Exhibition Plate (`.png`) diptych export, *One Drawing Many Worlds* side-by-side comparison, procedural Web Audio studio foley, and privacy-first local `IndexedDB` Studio Archive.

---

## Local Development & Verification

```bash
npm install
npm run dev       # Local sunlit studio at http://127.0.0.1:4173
npm run build     # TypeScript strict check + Vite production bundle (dist/)
npm run verify    # Automated headless Chromium verification + 15 playthrough screenshots
```

### Runtime Query Switches
- `?tier=webgpu` — Requests WebGPU tier (with automatic WebGL2 fallback).
- `?tier=webgl` — Forces WebGL2 rendering tier.
- `?tier=poster` — Renders the static architectural poster edition (zero WebGL required).
- `?calm=1` — Enables Calm mode (reduced ambient motion, paused dust motes, gentle camera transitions).

---

## Optional Live AI Worker Setup

By default, the exhibition runs completely offline with zero API keys using the built-in Local Atelier Vision engine. To enable live multimodal VLM interpretation and sketch-conditioned image generation:

1. Deploy the included Cloudflare Worker:
   ```bash
   cd worker
   npx wrangler secret put GEMINI_API_KEY
   npx wrangler secret put OPENAI_API_KEY
   npx wrangler deploy
   ```
2. Point the frontend at your deployed Worker URL during build:
   ```bash
   VITE_API_BASE_URL=https://the-second-hand-api.<your-subdomain>.workers.dev npm run build
   ```

The frontend automatically falls back to Local Atelier Vision if the Worker is unreachable or unconfigured.

---

## Drop-In `.glb` Avatar Contract

`ArtistRig` (`src/artist/ArtistRig.ts`) isolates its procedural beechwood/porcelain/brass mannequin behind the `AvatarRigAnchors` contract so a rigged `.glb` digital human can drop directly into the same analytical IK & behavioral controller without modifying the painting engine.

Required named nodes/bones in your `.glb`:
- `torso` — Upper body root driven by breathing and subtle weight shifts.
- `head` — Oriented smoothly toward `lookTarget` (pinned sketch, palette, or active canvas point).
- `shoulderR`, `elbowR`, `wristR` — Right painting arm chain driven by the 2-bone analytical IK solver.
- `gripSocket` — Child of `wristR` whose local `+Y` points along the brush shaft away from the canvas and local `-Y` (`y = -0.25m`) defines the exact bristle contact tip.
- `lookTarget` — World-space gaze target updated every frame.

Attach via `rig.attachExternalAvatar(gltf.scene)` after loading with `GLTFLoader`.

---

## Static & Cloudflare Pages Deployment

`npm run build` outputs a fully static bundle in `dist/` with relative asset paths (`base: './'`).

- **Cloudflare Pages:** Connect the repository with build command `npm run build` and output directory `dist`.
- **Direct CLI preview deploy:**
  ```bash
  npx wrangler pages deploy dist --project-name the-second-hand
  ```
