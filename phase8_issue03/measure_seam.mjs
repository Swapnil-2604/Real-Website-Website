import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const playwrightPath = 'file:///C:/Users/swapn/.gemini/antigravity/brain/dd45a780-13fd-45ac-ae69-7eb3c88bf19a/scratch/node_modules/playwright/index.mjs';
const { chromium } = await import(playwrightPath);

const mode = process.argv.includes('--after') || process.argv.includes('after') ? 'after' : 'before';
const rootDir = 'd:/internship data/real estate/website';
const distDir = path.join(rootDir, 'prototype/dist');
const outDir = path.join(rootDir, 'phase8_issue03', mode);
fs.mkdirSync(outDir, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.json': 'application/json',
};

function startServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const urlPath = (req.url || '/').split('?')[0];
      let filePath = path.join(distDir, urlPath === '/' ? 'index.html' : urlPath);
      if (!fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
        filePath = path.join(distDir, 'index.html');
      }
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      fs.createReadStream(filePath).pipe(res);
    });
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, url: `http://127.0.0.1:${addr.port}` });
    });
  });
}

function decodePng(buf) {
  let offset = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 8;
  let colorType = 6;
  const idatChunks = [];
  while (offset < buf.length) {
    const len = buf.readUInt32BE(offset);
    const type = buf.toString('ascii', offset + 4, offset + 8);
    const data = buf.subarray(offset + 8, offset + 8 + len);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
    } else if (type === 'IDAT') {
      idatChunks.push(data);
    } else if (type === 'IEND') {
      break;
    }
    offset += 12 + len;
  }
  if (bitDepth !== 8 || (colorType !== 2 && colorType !== 6)) {
    throw new Error(`Unsupported PNG format: bitDepth=${bitDepth}, colorType=${colorType}`);
  }
  const bpp = colorType === 6 ? 4 : 3;
  const raw = zlib.inflateSync(Buffer.concat(idatChunks));
  const stride = width * bpp;
  const pixels = Buffer.alloc(height * stride);
  const paeth = (a, b, c) => {
    const p = a + b - c;
    const pa = Math.abs(p - a);
    const pb = Math.abs(p - b);
    const pc = Math.abs(p - c);
    if (pa <= pb && pa <= pc) return a;
    if (pb <= pc) return b;
    return c;
  };
  let inPos = 0;
  for (let y = 0; y < height; y++) {
    const filter = raw[inPos++];
    const rowStart = y * stride;
    const prevStart = (y - 1) * stride;
    for (let x = 0; x < stride; x++) {
      const val = raw[inPos++];
      const left = x >= bpp ? pixels[rowStart + x - bpp] : 0;
      const up = y > 0 ? pixels[prevStart + x] : 0;
      const upLeft = y > 0 && x >= bpp ? pixels[prevStart + x - bpp] : 0;
      let recon = val;
      if (filter === 1) recon = (val + left) & 0xff;
      else if (filter === 2) recon = (val + up) & 0xff;
      else if (filter === 3) recon = (val + ((left + up) >> 1)) & 0xff;
      else if (filter === 4) recon = (val + paeth(left, up, upLeft)) & 0xff;
      pixels[rowStart + x] = recon;
    }
  }
  return { width, height, bpp, pixels };
}

function scanSeamBand(pngBuf, yStart, yEnd) {
  const { width, height, bpp, pixels } = decodePng(pngBuf);
  const ys = Math.max(0, Math.min(height - 1, Math.floor(yStart)));
  const ye = Math.max(0, Math.min(height - 1, Math.floor(yEnd)));
  const xs = Math.floor(width * 0.14);
  const xe = Math.floor(width * 0.86);
  let total = 0;
  let darkCount = 0;
  let whiteCount = 0;
  for (let y = ys; y <= ye; y++) {
    const rowStart = y * width * bpp;
    for (let x = xs; x <= xe; x++) {
      const idx = rowStart + x * bpp;
      const r = pixels[idx];
      const g = pixels[idx + 1];
      const b = pixels[idx + 2];
      total++;
      if (r <= 40 && g <= 40 && b <= 40) darkCount++;
      if (r >= 250 && g >= 250 && b >= 250) whiteCount++;
    }
  }
  return {
    yRange: [ys, ye],
    total,
    darkCount,
    whiteCount,
    darkPct: total ? Number(((darkCount / total) * 100).toFixed(2)) : 0,
    whitePct: total ? Number(((whiteCount / total) * 100).toFixed(2)) : 0,
  };
}

async function wheelTo(page, targetY) {
  for (let i = 0; i < 60; i++) {
    const curY = await page.evaluate(() => window.scrollY);
    const diff = targetY - curY;
    if (Math.abs(diff) <= 12) break;
    const step = Math.sign(diff) * Math.min(Math.abs(diff), 180);
    await page.mouse.wheel(0, step);
    await page.waitForTimeout(45);
  }
  await page.waitForTimeout(380);
}

async function waitForPreloader(page) {
  await page.waitForSelector('#hero', { state: 'attached' });
  await page.waitForTimeout(400);
  const skipBtn = page.locator('button:has-text("Skip")');
  if (await skipBtn.count()) {
    try {
      if (await skipBtn.first().isVisible()) {
        await skipBtn.first().click();
        await page.waitForTimeout(600);
      }
    } catch {
      // already dismissed
    }
  }
  await page.waitForTimeout(900);
}

async function getGeometry(page) {
  return page.evaluate(() => {
    const hero = document.querySelector('#hero');
    const story = document.querySelector('#storytelling');
    const pinSpacer = hero?.parentElement?.classList.contains('pin-spacer') ? hero.parentElement : null;
    const heroRect = hero?.getBoundingClientRect();
    const storyRect = story?.getBoundingClientRect();
    const spacerRect = pinSpacer?.getBoundingClientRect();
    const scrollY = window.scrollY;
    const pinRunway = pinSpacer
      ? Math.max(1, pinSpacer.offsetHeight - window.innerHeight)
      : Math.max(1, (story ? story.getBoundingClientRect().top + scrollY : window.innerHeight) - window.innerHeight);
    return {
      scrollY,
      vh: window.innerHeight,
      vw: window.innerWidth,
      heroTop: heroRect?.top ?? 0,
      heroBottom: heroRect?.bottom ?? 0,
      storyTop: storyRect?.top ?? 0,
      storyAbsTop: (storyRect?.top ?? 0) + scrollY,
      spacerHeight: spacerRect?.height ?? 0,
      pinRunway,
      overflowX: document.documentElement.scrollWidth > window.innerWidth,
    };
  });
}

async function runViewport(browser, vp, dpr = 1, recordVid = false) {
  const ctxOpts = {
    viewport: { width: vp.w, height: vp.h },
    deviceScaleFactor: dpr,
  };
  if (recordVid) {
    ctxOpts.recordVideo = { dir: outDir, size: { width: vp.w, height: vp.h } };
  }
  const context = await browser.newContext(ctxOpts);
  const page = await context.newPage();
  const consoleErrors = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') consoleErrors.push(msg.text());
  });
  page.on('pageerror', (err) => consoleErrors.push(String(err)));

  await page.goto(serverUrl, { waitUntil: 'networkidle' });
  await waitForPreloader(page);

  const g0 = await getGeometry(page);
  const results = [];

  // Target hero progresses + storytelling positions
  const targets =
    vp.w >= 1024
      ? [
          { label: 'p76', y: Math.round(g0.pinRunway * 0.76) },
          { label: 'p84', y: Math.round(g0.pinRunway * 0.84) },
          { label: 'p92', y: Math.round(g0.pinRunway * 0.92) },
          { label: 'p98', y: Math.round(g0.pinRunway * 0.98) },
          { label: 'p100', y: Math.round(g0.pinRunway * 1.0) },
          { label: 'story_1', y: Math.round(g0.pinRunway + 45) },
          { label: 'story_2', y: Math.round(g0.pinRunway + 180) },
        ]
      : [
          { label: 'hero_bottom', y: Math.max(0, Math.round(g0.storyAbsTop - vp.h)) },
          { label: 'seam_mid', y: Math.max(0, Math.round(g0.storyAbsTop - vp.h * 0.45)) },
          { label: 'story_1', y: Math.round(g0.storyAbsTop - 20) },
          { label: 'story_2', y: Math.round(g0.storyAbsTop + 120) },
        ];

  for (const t of targets) {
    await wheelTo(page, t.y);
    const g = await getGeometry(page);
    const png = await page.screenshot({ type: 'png' });
    // Compute seam band in CSS pixels, then scale by dpr for PNG pixel coords
    let cssYStart, cssYEnd;
    if (g.storyTop >= g.vh - 10) {
      cssYStart = g.vh - 60;
      cssYEnd = g.vh - 1;
    } else {
      cssYStart = Math.max(0, g.storyTop - 40);
      cssYEnd = Math.min(g.vh - 1, g.storyTop + 55);
    }
    const scan = scanSeamBand(png, cssYStart * dpr, cssYEnd * dpr);
    results.push({
      label: t.label,
      scrollY: Math.round(g.scrollY),
      storyTop: Math.round(g.storyTop),
      overflowX: g.overflowX,
      ...scan,
    });
    if (dpr === 1 && (vp.w === 1440 || vp.w === 390)) {
      fs.writeFileSync(path.join(outDir, `${vp.w}x${vp.h}_${t.label}.png`), png);
    }
  }

  // Reverse scroll test back across seam
  if (vp.w >= 1024) {
    await wheelTo(page, Math.round(g0.pinRunway * 0.92));
    const gRev = await getGeometry(page);
    const pngRev = await page.screenshot({ type: 'png' });
    const scanRev = scanSeamBand(pngRev, (gRev.vh - 60) * dpr, (gRev.vh - 1) * dpr);
    results.push({
      label: 'reverse_p92',
      scrollY: Math.round(gRev.scrollY),
      storyTop: Math.round(gRev.storyTop),
      overflowX: gRev.overflowX,
      ...scanRev,
    });
  }

  let videoPath = null;
  if (recordVid) {
    const vid = page.video();
    await context.close();
    if (vid) {
      const origPath = await vid.path();
      const destPath = path.join(outDir, `${mode}_${vp.w}x${vp.h}.webm`);
      fs.renameSync(origPath, destPath);
      videoPath = destPath;
    }
  } else {
    await context.close();
  }

  return {
    viewport: `${vp.w}x${vp.h}`,
    dpr,
    consoleErrors,
    videoPath,
    steps: results,
  };
}

let serverObj;
let browser;
try {
  serverObj = await startServer();
  globalThis.serverUrl = serverObj.url;
  const execPath = 'C:/Users/swapn/AppData/Local/ms-playwright/chromium_headless_shell-1254/chrome-headless-shell-win64/chrome-headless-shell.exe';
  browser = await chromium.launch({ headless: true, executablePath: execPath });

  const report = { mode, runs: [] };

  const viewports = [
    { w: 1440, h: 900, dpr: 1, video: true },
    { w: 1440, h: 900, dpr: 1.25, video: false },
    { w: 1440, h: 900, dpr: 1.5, video: false },
    { w: 1440, h: 900, dpr: 2, video: false },
    { w: 1024, h: 768, dpr: 1, video: false },
    { w: 768, h: 1024, dpr: 1, video: false },
    { w: 390, h: 844, dpr: 1, video: true },
    { w: 360, h: 800, dpr: 1, video: false },
  ];

  for (const vp of viewports) {
    const res = await runViewport(browser, vp, vp.dpr, vp.video);
    report.runs.push(res);
  }

  // Additional checks in after mode
  if (mode === 'after') {
    const extra = {};
    // 1. Reduced motion
    const rmCtx = await browser.newContext({
      viewport: { width: 1440, height: 900 },
      reducedMotion: 'reduce',
    });
    const rmPage = await rmCtx.newPage();
    await rmPage.goto(serverObj.url, { waitUntil: 'networkidle' });
    await rmPage.waitForTimeout(800);
    const rmGeo = await getGeometry(rmPage);
    await wheelTo(rmPage, Math.max(0, rmGeo.storyAbsTop - 450));
    const rmGeo2 = await getGeometry(rmPage);
    const rmPng = await rmPage.screenshot({ type: 'png' });
    const rmScan = scanSeamBand(rmPng, Math.max(0, rmGeo2.storyTop - 40), Math.min(899, rmGeo2.storyTop + 55));
    fs.writeFileSync(path.join(outDir, 'reduced_motion_seam.png'), rmPng);
    extra.reducedMotion = { storyTop: Math.round(rmGeo2.storyTop), ...rmScan };
    await rmCtx.close();

    // 2. Refresh at seam & interactions
    const intCtx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const intPage = await intCtx.newPage();
    await intPage.goto(serverObj.url, { waitUntil: 'networkidle' });
    await waitForPreloader(intPage);
    // Toggle Evening theme on hero (during Dwell chapter where desktop toggle is visible)
    const gInt = await getGeometry(intPage);
    await wheelTo(intPage, Math.round(gInt.pinRunway * 0.55));
    const eveningBtn = intPage.locator('[data-testid="hero-mood-evening"]:visible').first();
    let eveningWorks = false;
    if (await eveningBtn.count()) {
      await eveningBtn.click();
      await intPage.waitForTimeout(250);
      eveningWorks = (await eveningBtn.getAttribute('aria-pressed')) === 'true';
    }
    // Scroll to seam and reload
    await wheelTo(intPage, Math.round(gInt.pinRunway * 0.96));
    await intPage.reload({ waitUntil: 'networkidle' });
    await waitForPreloader(intPage);
    const gReload = await getGeometry(intPage);
    const reloadPng = await intPage.screenshot({ type: 'png' });
    const reloadScan = scanSeamBand(
      reloadPng,
      gReload.storyTop >= gReload.vh - 10 ? gReload.vh - 60 : Math.max(0, gReload.storyTop - 40),
      gReload.storyTop >= gReload.vh - 10 ? gReload.vh - 1 : Math.min(gReload.vh - 1, gReload.storyTop + 55)
    );

    // Masterplan click -> PropertyDetailDrawer
    let drawerOpened = false;
    const unitBtn = intPage.locator('[data-unit-id="A-01"], button:has-text("A-01")').first();
    if (await unitBtn.count()) {
      await unitBtn.scrollIntoViewIfNeeded();
      await unitBtn.click();
      await intPage.waitForTimeout(400);
      drawerOpened = (await intPage.locator('[role="dialog"]').count()) > 0;
      await intPage.keyboard.press('Escape');
      await intPage.waitForTimeout(250);
    }

    extra.eveningWorks = eveningWorks;
    extra.reloadAtSeam = { storyTop: Math.round(gReload.storyTop), ...reloadScan };
    extra.drawerOpened = drawerOpened;
    await intCtx.close();
    report.extra = extra;
  }

  fs.writeFileSync(path.join(outDir, 'metrics.json'), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
} catch (err) {
  console.error(err);
  process.exitCode = 1;
} finally {
  if (browser) await browser.close();
  if (serverObj?.server) serverObj.server.close();
}
