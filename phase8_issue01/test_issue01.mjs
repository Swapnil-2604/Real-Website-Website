import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'file:///C:/Users/swapn/.gemini/antigravity/brain/dd45a780-13fd-45ac-ae69-7eb3c88bf19a/scratch/node_modules/playwright/index.mjs';

const distDir = 'd:/internship data/real estate/website/prototype/dist';
const afterDir = 'd:/internship data/real estate/website/phase8_issue01/after';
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

await new Promise((resolve) => server.listen(4203, '127.0.0.1', resolve));
const baseUrl = 'http://127.0.0.1:4203/';
const browser = await chromium.launch({ channel: 'msedge' });

try {
  const viewports = [
    [1440, 900],
    [1024, 768],
    [768, 1024],
    [390, 844],
    [360, 800],
  ];

  const results = [];
  const allConsoleErrors = [];
  const allPageErrors = [];

  for (const [w, h] of viewports) {
    const ctx = await browser.newContext({
      viewport: { width: w, height: h },
      hasTouch: w <= 768,
      recordVideo: { dir: afterDir, size: { width: w, height: h } },
    });
    const page = await ctx.newPage();
    page.on('console', (m) => { if (m.type() === 'error') allConsoleErrors.push(`${w}x${h}: ${m.text()}`); });
    page.on('pageerror', (e) => allPageErrors.push(`${w}x${h}: ${e.message}`));

    // Frame-by-frame Preloader-to-Hero handoff check on 1440x900
    await page.goto(baseUrl, { waitUntil: 'domcontentloaded' });
    if (w === 1440) {
      for (const ms of [150, 500, 1000, 1500, 2300]) {
        await page.waitForTimeout(ms === 150 ? 150 : 450);
        await page.screenshot({ path: path.join(afterDir, `handoff_${w}x${h}_${ms}ms.png`) });
      }
    } else {
      await page.waitForTimeout(2400);
    }

    await page.screenshot({ path: path.join(afterDir, `after_${w}x${h}_hero_00.png`) });

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth);

    // Normal wheel scroll
    for (let i = 0; i < 4; i++) {
      await page.mouse.wheel(0, 140);
      await page.waitForTimeout(160);
    }
    await page.waitForTimeout(300);
    await page.screenshot({ path: path.join(afterDir, `after_${w}x${h}_arch.png`) });

    // Reverse wheel scroll
    for (let i = 0; i < 6; i++) {
      await page.mouse.wheel(0, -140);
      await page.waitForTimeout(120);
    }
    await page.waitForTimeout(350);
    const reverseY = await page.evaluate(() => Math.round(window.scrollY));

    // Rapid wheel scroll stress
    for (let i = 0; i < 5; i++) {
      await page.mouse.wheel(0, 500);
      await page.waitForTimeout(50);
    }
    await page.waitForTimeout(250);
    for (let i = 0; i < 6; i++) {
      await page.mouse.wheel(0, -500);
      await page.waitForTimeout(50);
    }
    await page.waitForTimeout(350);
    const rapidY = await page.evaluate(() => Math.round(window.scrollY));

    // Refresh at top
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForTimeout(2200);
    const refreshTopOk = await page.locator('#hero').isVisible();

    // Refresh mid-hero
    await page.mouse.wheel(0, 360);
    await page.waitForTimeout(250);
    await page.reload({ waitUntil: 'networkidle' });
    await page.waitForTimeout(2200);
    const refreshMidOk = await page.locator('#hero').isVisible();

    // Interactions: mobile nav on <= 768, or Day/Evening + Masterplan on desktop
    let interactionOk = true;
    if (w <= 768) {
      await page.getByTestId('nav-menu-btn').click();
      interactionOk = await page.getByTestId('nav-drawer').isVisible();
      await page.getByTestId('nav-close-btn').click();
    } else {
      await page.getByRole('button', { name: 'By Evening' }).last().click({ force: true });
      await page.locator('#masterplan').scrollIntoViewIfNeeded();
      await page.getByTestId('unit-A-01').click();
      interactionOk = await page.getByTestId('property-drawer').isVisible();
      await page.getByTestId('drawer-close').click();
    }

    const rawVid = await page.video()?.path();
    await ctx.close();
    const targetVid = path.join(afterDir, `after_${w}x${h}.webm`);
    if (fs.existsSync(targetVid)) fs.unlinkSync(targetVid);
    if (rawVid && fs.existsSync(rawVid)) fs.renameSync(rawVid, targetVid);

    results.push({ viewport: `${w}x${h}`, overflow, reverseY, rapidY, refreshTopOk, refreshMidOk, interactionOk });
  }

  // Reduced-motion check on 1440x900
  const rmCtx = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const rmPage = await rmCtx.newPage();
  await rmPage.goto(baseUrl, { waitUntil: 'networkidle' });
  await rmPage.waitForTimeout(500);
  await rmPage.screenshot({ path: path.join(afterDir, 'after_1440x900_reduced_motion.png') });
  const reducedHeroVisible = await rmPage.locator('#hero').isVisible();
  const reducedArchOp = await rmPage.locator('#hero > div').nth(2).evaluate((el) => getComputedStyle(el).opacity);
  await rmCtx.close();

  console.log(JSON.stringify({
    allConsoleErrors,
    allPageErrors,
    results,
    reducedHeroVisible,
    reducedArchOp,
  }, null, 2));
} finally {
  await browser.close();
  server.close();
  process.exit(0);
}
