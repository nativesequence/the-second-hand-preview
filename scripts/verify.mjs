import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright-core';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const distDir = path.join(rootDir, 'dist');
const outDir = path.join(rootDir, '.verification');

fs.mkdirSync(outDir, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
};

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const reqPath = (req.url || '/').split('?')[0];
      let filePath = path.join(distDir, reqPath === '/' ? 'index.html' : reqPath);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(distDir, 'index.html');
      }
      const ext = path.extname(filePath);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

function findChromeExecutable() {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
  ].filter(Boolean);
  for (const c of candidates) {
    if (fs.existsSync(c)) return c;
  }
  return undefined;
}

function computePngByteDelta(fileA, fileB) {
  const a = fs.readFileSync(fileA);
  const b = fs.readFileSync(fileB);
  const minLen = Math.min(a.length, b.length);
  let diff = Math.abs(a.length - b.length);
  for (let i = 0; i < minLen; i++) {
    if (a[i] !== b[i]) diff++;
  }
  return diff;
}

async function waitForAppReady(page) {
  await page.waitForFunction(() => Boolean(window.__SECOND_HAND__), { timeout: 15000 });
  await page.waitForTimeout(450);
}

async function snap(page, filename) {
  await page.evaluate(() => {
    window.__SECOND_HAND__.setLoopPaused(true);
    window.__SECOND_HAND__.renderNow();
  });
  await page.waitForTimeout(80);
  await page.screenshot({ path: path.join(outDir, filename), animations: 'disabled', timeout: 60000 });
  console.log(`Captured ${filename}`);
}

async function run() {
  if (!fs.existsSync(path.join(distDir, 'index.html'))) {
    throw new Error('dist/index.html missing. Run `npm run build` before `npm run verify`.');
  }

  const { server, url } = await startStaticServer();
  const executablePath = findChromeExecutable();
  const browser = await chromium.launch({
    executablePath,
    headless: true,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--use-gl=angle',
      '--use-angle=swiftshader',
      '--enable-unsafe-swiftshader',
      '--ignore-gpu-blocklist',
    ],
  });

  const errors = [];
  const shaderWarnings = [];

  const attachLoggers = (page, label) => {
    page.on('console', (msg) => {
      const text = msg.text();
      const type = msg.type();
      if (type === 'error') {
        if (text.includes('fonts.googleapis.com') || text.includes('fonts.gstatic.com')) return;
        errors.push(`[${label} console.error] ${text}`);
      } else if (
        type === 'warning' &&
        (text.includes('THREE.WebGLProgram') ||
          text.includes('Shader Error') ||
          text.includes('GL_INVALID') ||
          text.includes('WebGL:'))
      ) {
        shaderWarnings.push(`[${label} shader.warn] ${text}`);
      }
    });
    page.on('pageerror', (err) => {
      errors.push(`[${label} pageerror] ${err.message}`);
    });
  };

  try {
    // =========================================================================
    // 1. DESKTOP FULL END-TO-END PLAYTHROUGH (1440x900)
    // =========================================================================
    const desktopCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
    });
    const page = await desktopCtx.newPage();
    attachLoggers(page, 'desktop');

    await page.goto(`${url}/?local=1`, { waitUntil: 'domcontentloaded' });
    await waitForAppReady(page);
    await snap(page, '01_arrival_desktop.png');

    // Open SketchPad drawer & draw a scripted visitor landscape + house/tree/sun/stick-figure!
    await page.click('[data-action="open-sketch"]');
    await page.waitForTimeout(150);
    await page.evaluate(() => {
      window.__SECOND_HAND__.drawProgrammaticSketch(
        [
          // Rolling horizon hill
          [[0.06, 0.72], [0.28, 0.63], [0.54, 0.61], [0.78, 0.65], [0.94, 0.73]],
          // Hillside cottage / little house walls
          [[0.44, 0.62], [0.44, 0.43], [0.64, 0.43], [0.64, 0.62], [0.44, 0.62]],
          // Pitched roof
          [[0.41, 0.43], [0.54, 0.30], [0.67, 0.43], [0.41, 0.43]],
          // Sun orb upper-left
          [
            [0.24, 0.21], [0.28, 0.23], [0.29, 0.27], [0.26, 0.31],
            [0.21, 0.31], [0.18, 0.27], [0.19, 0.23], [0.24, 0.21],
          ],
          // Tall cypress / pine tree on right
          [[0.77, 0.65], [0.77, 0.45]],
          [[0.71, 0.54], [0.77, 0.35], [0.83, 0.54], [0.71, 0.54]],
          // Little stick figure on left hill
          [[0.26, 0.63], [0.28, 0.61], [0.30, 0.63], [0.28, 0.65], [0.26, 0.63]],
          [[0.28, 0.65], [0.28, 0.73], [0.25, 0.78], [0.28, 0.73], [0.31, 0.78]],
          [[0.24, 0.68], [0.32, 0.68]],
        ],
        'Hillside Cottage Under Morning Sun'
      );
    });
    await snap(page, '03_sketch_input.png');

    // Submit sketch -> start live commission!
    await page.click('[data-action="commission"]');
    await page.waitForTimeout(350);

    // 04_prep_palette.png — Artist studying sketch / dipping & mixing on walnut palette
    await page.evaluate(() => {
      window.__SECOND_HAND__.fastForwardTo('palette');
      window.__SECOND_HAND__.setCameraPreset('palette', true);
    });
    await snap(page, '04_prep_palette.png');

    // 05_stage1_charcoal.png — Crisp Stage 1 Charcoal echoing visitor drawing
    await page.evaluate(async () => {
      await window.__SECOND_HAND__.recommissionMode('painter');
      await new Promise((r) => setTimeout(r, 120));
      window.__SECOND_HAND__.fastForwardTo('stage1');
      window.__SECOND_HAND__.setCameraPreset('studio', true);
    });
    await snap(page, '05_stage1_charcoal.png');

    // 06_live_f1 .. 09_live_f4 — 4 consecutive animated frames during active painting proving real motion & growing paint!
    await page.evaluate(() => {
      window.__SECOND_HAND__.fastForwardTo('mid');
      window.__SECOND_HAND__.setCameraPreset('overShoulder', true);
    });
    const liveFrames = [];
    const stampCounts = [];
    for (let f = 1; f <= 4; f++) {
      await page.evaluate(() => {
        window.__SECOND_HAND__.stepFrames(18, 0.055);
      });
      const status = await page.evaluate(() => window.__SECOND_HAND__.getStatus());
      stampCounts.push(status.stampCount);
      const fname = `0${5 + f}_live_f${f}.png`;
      await snap(page, fname);
      liveFrames.push(path.join(outDir, fname));
      console.log(`  -> live frame ${f}: stamps=${status.stampCount}, stage=${status.stage}, behavior=${status.behavior}`);
    }

    for (let i = 1; i < liveFrames.length; i++) {
      const delta = computePngByteDelta(liveFrames[i - 1], liveFrames[i]);
      if (delta < 500) {
        throw new Error(`Live animation frame ${i} -> ${i + 1} showed insufficient pixel delta (${delta})`);
      }
    }
    if (stampCounts[stampCounts.length - 1] <= stampCounts[0]) {
      throw new Error(`Expected paint stamp accumulation across live frames, got ${stampCounts.join(' -> ')}`);
    }
    console.log(`Verified live brushstroke accumulation: stamps ${stampCounts.join(' -> ')}`);

    // 10_closeup_impasto.png — Wet Paint Macro camera proving weave, specular ridges & Kubelka-Munk texture
    await page.evaluate(() => {
      window.__SECOND_HAND__.stepFrames(45, 0.055);
      window.__SECOND_HAND__.setCameraPreset('macro', true);
    });
    await snap(page, '10_closeup_impasto.png');

    // 11_mid_intervention.png — Visitor adding a mark mid-painting and artist glancing & adapting!
    await page.evaluate(() => {
      window.__SECOND_HAND__.setCameraPreset('studio', true);
      window.__SECOND_HAND__.addInterventionMark([
        [0.62, 0.24], [0.68, 0.19], [0.75, 0.23], [0.82, 0.18], [0.87, 0.22],
      ]);
      window.__SECOND_HAND__.stepFrames(28, 0.055);
    });
    await snap(page, '11_mid_intervention.png');

    // 12_reveal_cosign.png — Complete painting, turn easel to visitor, apply Co-Signature via real UI!
    await page.evaluate(() => {
      window.__SECOND_HAND__.fastForwardTo('complete');
      window.__SECOND_HAND__.setCameraPreset('reveal', true);
    });
    await page.waitForTimeout(250);
    await page.evaluate(() => {
      window.__SECOND_HAND__.openRevealDrawer();
    });
    await page.waitForTimeout(120);
    await page.click('[data-action="apply-sig"]');
    await page.waitForTimeout(150);
    await snap(page, '12_reveal_cosign.png');

    // 13_provenance_xray.png — Click real Provenance X-Ray button showing aligned sketch + observation note + telemetry
    await page.click('[data-action="toggle-xray"]');
    await page.waitForTimeout(120);
    await snap(page, '13_provenance_xray.png');

    // 14_calligrapher_mode.png — Same sketch re-interpreted by The Calligrapher (Sumi Ink on Xuan paper)
    await page.evaluate(async () => {
      window.__SECOND_HAND__.closeDrawer();
      await window.__SECOND_HAND__.recommissionMode('calligrapher');
      await new Promise((r) => setTimeout(r, 120));
      window.__SECOND_HAND__.fastForwardTo('complete');
      window.__SECOND_HAND__.setCameraPreset('reveal', true);
    });
    await page.waitForTimeout(200);
    await page.evaluate(() => window.__SECOND_HAND__.closeDrawer());
    await snap(page, '14_calligrapher_mode.png');

    // 15_machine_mode.png — Same sketch re-interpreted by The Machine (Silverpoint & Prussian Wash on Cotton Rag)
    await page.evaluate(async () => {
      await window.__SECOND_HAND__.recommissionMode('machine');
      await new Promise((r) => setTimeout(r, 120));
      window.__SECOND_HAND__.fastForwardTo('complete');
      window.__SECOND_HAND__.setCameraPreset('reveal', true);
    });
    await page.waitForTimeout(200);
    await page.evaluate(() => window.__SECOND_HAND__.closeDrawer());
    await snap(page, '15_machine_mode.png');

    await desktopCtx.close();

    // =========================================================================
    // 2. MOBILE VIEWPORT CHECK (390x844) + ?tier=webgl CHECK
    // =========================================================================
    const mobileCtx = await browser.newContext({
      viewport: { width: 390, height: 844 },
      deviceScaleFactor: 2,
      isMobile: true,
      hasTouch: true,
    });
    const mPage = await mobileCtx.newPage();
    attachLoggers(mPage, 'mobile-webgl');
    await mPage.goto(`${url}/?tier=webgl`, { waitUntil: 'domcontentloaded' });
    await waitForAppReady(mPage);
    await snap(mPage, '02_arrival_mobile.png');
    await mobileCtx.close();

    // =========================================================================
    // 3. POSTER FALLBACK TIER CHECK (?tier=poster)
    // =========================================================================
    const posterCtx = await browser.newContext({ viewport: { width: 1280, height: 800 } });
    const pPage = await posterCtx.newPage();
    attachLoggers(pPage, 'poster');
    await pPage.goto(`${url}/?tier=poster`, { waitUntil: 'domcontentloaded' });
    await pPage.waitForSelector('.poster-fallback', { timeout: 8000 });
    await posterCtx.close();
    console.log('Verified ?tier=poster fallback cleanly.');

    if (errors.length > 0 || shaderWarnings.length > 0) {
      console.error('VERIFICATION FAILED — Runtime/Shader issues detected:');
      for (const e of errors) console.error('  ', e);
      for (const w of shaderWarnings) console.error('  ', w);
      process.exitCode = 1;
    } else {
      console.log('ALL VERIFICATION CHECKS PASSED (0 console errors, 0 page errors, 0 shader warnings, 15 screenshots captured).');
    }
  } finally {
    await browser.close();
    server.close();
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
