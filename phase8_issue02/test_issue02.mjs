import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'file:///C:/Users/swapn/.gemini/antigravity/brain/dd45a780-13fd-45ac-ae69-7eb3c88bf19a/scratch/node_modules/playwright/index.mjs';

const distDir = 'd:/internship data/real estate/website/prototype/dist';
const afterDir = 'd:/internship data/real estate/website/phase8_issue02/after';
fs.mkdirSync(afterDir, { recursive: true });

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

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

await new Promise((resolve) => server.listen(4205, '127.0.0.1', resolve));
const baseUrl = 'http://127.0.0.1:4205/';
const browser = await chromium.launch({ channel: 'msedge' });

try {
  const allConsoleErrors = [];
  const allPageErrors = [];

  // 1. Desktop 1440x900: Progress-specific screenshots (0.00, 0.20, 0.38, 0.55, 0.74, 0.76, 0.88, 1.00) + Day/Evening + CTA Lenis + Reverse + Refresh mid-hero
  const dCtx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    recordVideo: { dir: afterDir, size: { width: 1440, height: 900 } },
  });
  const page = await dCtx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') allConsoleErrors.push(`1440: ${m.text()}`); });
  page.on('pageerror', (e) => allPageErrors.push(`1440: ${e.message}`));

  await page.goto(baseUrl, { waitUntil: 'networkidle' });
  await page.waitForTimeout(2400);

  // Verify CTA is hidden/unfocusable at 0.00
  const ctaHiddenAt0 = await page.getByTestId('hero-cta-pill').evaluate((el) => getComputedStyle(el).visibility === 'hidden');

  const targets = [0.0, 0.2, 0.38, 0.55, 0.74, 0.76, 0.88, 1.0];
  const capturedProgresses = [];
  const totalPinPx = Math.round(2.4 * 900); // +=240% at 900px height = 2160px

  for (const t of targets) {
    const targetY = Math.round(t * totalPinPx);
    // Drive with page.mouse.wheel() in small steps
    let curY = await page.evaluate(() => window.scrollY);
    while (curY < targetY - 20) {
      const delta = Math.min(140, targetY - curY);
      await page.mouse.wheel(0, delta);
      await page.waitForTimeout(65);
      curY = await page.evaluate(() => window.scrollY);
    }
    await page.waitForTimeout(350);
    const actualProg = await page.evaluate(() => {
      const y = window.scrollY;
      return Number(Math.min(1, Math.max(0, y / (2.4 * window.innerHeight))).toFixed(2));
    });
    capturedProgresses.push({ target: t, actualProg });
    await page.screenshot({ path: path.join(afterDir, `after_1440x900_p${actualProg.toFixed(2)}.png`) });
  }

  // Reverse scroll back to 0.55 to test CTA click (Lenis) and Day/Evening
  for (let i = 0; i < 8; i++) {
    await page.mouse.wheel(0, -140);
    await page.waitForTimeout(90);
  }
  await page.waitForTimeout(450);

  // Refresh midway through hero (~0.5)
  await page.reload({ waitUntil: 'networkidle' });
  await page.waitForTimeout(2400);
  const midRefreshCardVisible = await page.getByTestId('hero-editorial-card').isVisible();

  // Test Day/Evening switcher + CTA click (Lenis scroll to #masterplan)
  const cardVis = await page.getByTestId('hero-editorial-card').isVisible();
  if (cardVis) {
    await page.getByRole('button', { name: 'By Evening' }).last().click({ force: true });
    await page.waitForTimeout(300);
    await page.getByTestId('hero-cta-pill').focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(1400);
  }
  const masterplanInView = await page.locator('#masterplan').evaluate((el) => {
    const r = el.getBoundingClientRect();
    return r.top < window.innerHeight && r.bottom > 0;
  });

  // Reverse scroll all the way back to top
  for (let i = 0; i < 36; i++) {
    await page.mouse.wheel(0, -250);
    await page.waitForTimeout(50);
  }
  await page.waitForTimeout(500);
  const reverseTopY = await page.evaluate(() => Math.round(window.scrollY));
  const ctaHiddenAfterReverse = await page.getByTestId('hero-cta-pill').evaluate((el) => getComputedStyle(el).visibility === 'hidden');

  const dRaw = await page.video()?.path();
  await dCtx.close();
  const dDst = path.join(afterDir, 'after_1440x900.webm');
  if (fs.existsSync(dDst)) fs.unlinkSync(dDst);
  if (dRaw && fs.existsSync(dRaw)) fs.renameSync(dRaw, dDst);

  // 2. Remaining 4 Viewports (1024x768, 768x1024, 390x844, 360x800) + Mobile Video
  const vpResults = [];
  for (const [w, h] of [[1024,768],[768,1024],[390,844],[360,800]]) {
    const ctx = await browser.newContext({
      viewport: { width: w, height: h },
      hasTouch: w <= 768,
      recordVideo: { dir: afterDir, size: { width: w, height: h } },
    });
    const vp = await ctx.newPage();
    vp.on('console', (m) => { if (m.type() === 'error') allConsoleErrors.push(`${w}x${h}: ${m.text()}`); });
    vp.on('pageerror', (e) => allPageErrors.push(`${w}x${h}: ${e.message}`));

    await vp.goto(baseUrl, { waitUntil: 'networkidle' });
    await vp.waitForTimeout(2300);
    const overflow = await vp.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);

    // Wheel scroll through hero
    for (let s = 1; s <= 10; s++) {
      await vp.mouse.wheel(0, 150);
      await vp.waitForTimeout(110);
      if (s === 6) {
        await vp.screenshot({ path: path.join(afterDir, `after_${w}x${h}_dwell.png`) });
      }
    }
    const afterOverflow = await vp.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);

    let navOrCtaOk = true;
    if (w <= 768) {
      await vp.getByTestId('nav-menu-btn').click();
      navOrCtaOk = await vp.getByTestId('nav-drawer').isVisible();
      await vp.getByTestId('nav-close-btn').click();
    }

    const vRaw = await vp.video()?.path();
    await ctx.close();
    const vDst = path.join(afterDir, `after_${w}x${h}.webm`);
    if (fs.existsSync(vDst)) fs.unlinkSync(vDst);
    if (vRaw && fs.existsSync(vRaw)) fs.renameSync(vRaw, vDst);

    vpResults.push({ viewport: `${w}x${h}`, overflow: overflow || afterOverflow, navOrCtaOk });
  }

  // 3. Reduced motion on 1440x900
  const rmCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const rmPage = await rmCtx.newPage();
  await rmPage.goto(baseUrl, { waitUntil: 'networkidle' });
  await rmPage.waitForTimeout(500);
  const rmCardVisible = await rmPage.getByTestId('hero-editorial-card').isVisible();
  const rmCtaVisible = await rmPage.getByTestId('hero-cta-pill').isVisible();
  await rmPage.screenshot({ path: path.join(afterDir, 'after_1440x900_reduced_motion.png') });
  await rmCtx.close();

  console.log(JSON.stringify({
    allConsoleErrors,
    allPageErrors,
    ctaHiddenAt0,
    capturedProgresses,
    midRefreshCardVisible,
    masterplanInView,
    reverseTopY,
    ctaHiddenAfterReverse,
    vpResults,
    rmCardVisible,
    rmCtaVisible,
  }, null, 2));
} catch (err) {
  console.error('TEST ERROR:', err);
  process.exitCode = 1;
} finally {
  await browser.close();
  server.close();
}
