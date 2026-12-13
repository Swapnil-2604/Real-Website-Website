import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'file:///C:/Users/swapn/.gemini/antigravity/brain/dd45a780-13fd-45ac-ae69-7eb3c88bf19a/scratch/node_modules/playwright/index.mjs';

const distDir = 'd:/internship data/real estate/website/prototype/dist';
const beforeDir = 'd:/internship data/real estate/website/phase8_issue02/before';
fs.mkdirSync(beforeDir, { recursive: true });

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

await new Promise((resolve) => server.listen(4204, '127.0.0.1', resolve));
const baseUrl = 'http://127.0.0.1:4204/';
const browser = await chromium.launch({ channel: 'msedge' });

try {
  for (const [w, h] of [[1440,900],[1024,768],[768,1024],[390,844],[360,800]]) {
    const ctx = await browser.newContext({
      viewport: { width: w, height: h },
      hasTouch: w <= 768,
      recordVideo: { dir: beforeDir, size: { width: w, height: h } },
    });
    const page = await ctx.newPage();
    await page.goto(baseUrl, { waitUntil: 'networkidle' });
    await page.waitForTimeout(2300);
    await page.screenshot({ path: path.join(beforeDir, `before_${w}x${h}_00.png`) });

    for (let s = 1; s <= 12; s++) {
      await page.mouse.wheel(0, 140);
      await page.waitForTimeout(140);
      if (s === 4 || s === 8 || s === 12) {
        await page.screenshot({ path: path.join(beforeDir, `before_${w}x${h}_step${s}.png`) });
      }
    }
    const raw = await page.video()?.path();
    await ctx.close();
    const dst = path.join(beforeDir, `before_${w}x${h}.webm`);
    if (fs.existsSync(dst)) fs.unlinkSync(dst);
    if (raw && fs.existsSync(raw)) fs.renameSync(raw, dst);
  }
  console.log('Issue 02 5-viewport before baseline saved.');
} finally {
  await browser.close();
  server.close();
  process.exit(0);
}
