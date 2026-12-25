#!/usr/bin/env node
/**
 * Automated Playwright visual QA contact-sheet generator.
 * Captures Modal, 3D Light Cutaway, 3D Dark Mode, and 3D Exploded View for
 * each code:slug pair, verifies 0 console/page errors and HTTP 200 images,
 * and stitches everything into one labeled PNG contact sheet via Python PIL.
 *
 * Usage:
 *   node scripts/qa-contact-sheet.mjs <outputPng> <code:slug> [code:slug ...]
 */
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { chromium } from 'playwright';

const BASE_URL = process.env.QA_BASE_URL || 'http://localhost:5173';
const [, , outPngArg, ...pairs] = process.argv;

if (!outPngArg || pairs.length === 0) {
  console.error('Usage: node scripts/qa-contact-sheet.mjs <outputPng> <code:slug> [code:slug ...]');
  process.exit(1);
}

const outPng = path.resolve(outPngArg);
const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'sagma-qa-'));

async function launchBrowser() {
  const hwArgs = [
    '--enable-webgl',
    '--ignore-gpu-blocklist',
    '--disable-gpu-vsync',
  ];
  const swArgs = [
    '--use-gl=angle',
    '--use-angle=swiftshader',
    '--enable-webgl',
    '--enable-unsafe-swiftshader',
    '--ignore-gpu-blocklist',
  ];
  const attempts = [
    { channel: 'chrome', args: hwArgs, label: 'chrome-hw' },
    { channel: 'msedge', args: hwArgs, label: 'msedge-hw' },
    { channel: 'chrome', args: swArgs, label: 'chrome-swiftshader' },
    { channel: undefined, args: swArgs, label: 'bundled-chromium-swiftshader' },
  ];
  for (const a of attempts) {
    try {
      const opts = a.channel ? { channel: a.channel, headless: true, args: a.args } : { headless: true, args: a.args };
      const browser = await chromium.launch(opts);
      console.log(`Launched browser channel: ${a.label}`);
      return browser;
    } catch {
      // Try next browser channel
    }
  }
  throw new Error('Could not launch Edge, Chrome, or Playwright Chromium.');
}

async function waitForImages(page, selector) {
  await page.evaluate(async (sel) => {
    const imgs = [...document.querySelectorAll(sel)];
    await Promise.all(
      imgs.map(async (img) => {
        if (!img.complete) {
          await new Promise((res) => {
            img.addEventListener('load', res, { once: true });
            img.addEventListener('error', res, { once: true });
            setTimeout(res, 6000);
          });
        }
        try {
          await img.decode();
        } catch {
          // Ignore decode errors; reported via naturalWidth
        }
      }),
    );
  }, selector);
}

const browser = await launchBrowser();
const summary = [];
const tileSpecs = [];

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });

  for (const pair of pairs) {
    const [code, slug] = pair.split(':');
    console.log(`[QA] Capturing ${code} (${slug})...`);
    const page = await context.newPage();
    try {
    const started = Date.now();
    const consoleErrors = [];
    const pageErrors = [];
    const brokenImages = [];

    const onConsole = (msg) => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    };
    const onPageError = (err) => pageErrors.push(err.message);
    page.on('console', onConsole);
    page.on('pageerror', onPageError);

    // 1. Unit Inspector Modal
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 30000 });
    const searchInput = page.locator('[data-testid="search"]');
    await searchInput.waitFor({ timeout: 30000 });
    await searchInput.fill(code);
    const card = page.locator('[data-testid="card"]', { hasText: code }).first();
    await card.waitFor({ timeout: 30000 });
    await card.click();
    const modal = page.locator('[data-testid="inspector-modal"]');
    await modal.waitFor({ timeout: 30000 });
    await waitForImages(page, '[data-testid="inspector-modal"] img');
    await page.waitForTimeout(1200);

    const imgReport = await page.evaluate(() =>
      [...document.querySelectorAll('[data-testid="inspector-modal"] img')].map((img) => ({
        src: img.currentSrc || img.src,
        ok: img.complete && img.naturalWidth > 0,
      })),
    );
    for (const item of imgReport) {
      if (!item.ok) brokenImages.push(item.src);
    }

    const modalPath = path.join(tmpDir, `${slug}-modal.png`);
    await page.screenshot({ path: modalPath, timeout: 60000 });
    tileSpecs.push({ path: modalPath, label: `${code} | Modal (${imgReport.length - brokenImages.length}/${imgReport.length} imgs)` });

    // 2. 3D Poster: Light Cutaway, Dark Mode, Exploded
    const posterUrl = `${BASE_URL}/interactive-poster/${slug}/index.html`;
    await page.goto(posterUrl, { waitUntil: 'networkidle' });
    await page.waitForFunction(() => document.body.classList.contains('ready') && Boolean(document.querySelector('canvas')), {
      timeout: 20000,
    });
    await page.waitForTimeout(3000);

    const lightPath = path.join(tmpDir, `${slug}-light.png`);
    await page.screenshot({ path: lightPath, timeout: 60000, animations: 'disabled' });
    tileSpecs.push({ path: lightPath, label: `${code} | 3D Light Cutaway` });

    const darkBtn = page.locator('button', { hasText: 'Dark Mode' });
    if (await darkBtn.count()) {
      await darkBtn.first().click();
      await page.waitForTimeout(900);
    }
    const darkPath = path.join(tmpDir, `${slug}-dark.png`);
    await page.screenshot({ path: darkPath, timeout: 60000, animations: 'disabled' });
    tileSpecs.push({ path: darkPath, label: `${code} | 3D Dark Mode` });

    const lightBtn = page.locator('button', { hasText: 'Light Mode' });
    if (await lightBtn.count()) {
      await lightBtn.first().click();
      await page.waitForTimeout(500);
    }
    const explodeBtn = page.locator('button', { hasText: 'Explode' });
    if (await explodeBtn.count()) {
      await explodeBtn.first().click();
      await page.waitForTimeout(1600);
    }
    const explodePath = path.join(tmpDir, `${slug}-explode.png`);
    await page.screenshot({ path: explodePath, timeout: 60000, animations: 'disabled' });
    tileSpecs.push({ path: explodePath, label: `${code} | 3D Exploded` });

    page.off('console', onConsole);
    page.off('pageerror', onPageError);

    summary.push({
      code,
      slug,
      elapsedSec: Number(((Date.now() - started) / 1000).toFixed(1)),
      modalImages: imgReport.length,
      brokenImages,
      consoleErrors,
      pageErrors,
      ok: brokenImages.length === 0 && consoleErrors.length === 0 && pageErrors.length === 0,
    });
    } finally {
      await page.close();
    }
  }
} finally {
  await browser.close();
}

// Stitch contact sheet using local Python Pillow
const specFile = path.join(tmpDir, 'tiles.json');
fs.writeFileSync(specFile, JSON.stringify({ outPng, tiles: tileSpecs }, null, 2), 'utf8');

const pyStitch = `
import json, math
from PIL import Image, ImageDraw
with open(r"${specFile.replace(/\\/g, '\\\\')}", "r", encoding="utf-8") as f:
    data = json.load(f)
tiles = data["tiles"]
cols = 4
rows = math.ceil(len(tiles) / cols)
tw, th, label_h, pad = 640, 400, 30, 12
sheet = Image.new("RGB", (cols * (tw + pad) + pad, rows * (th + label_h + pad) + pad), (11, 31, 24))
draw = ImageDraw.Draw(sheet)
for i, t in enumerate(tiles):
    r, c = divmod(i, cols)
    x = pad + c * (tw + pad)
    y = pad + r * (th + label_h + pad)
    draw.rectangle([x, y, x + tw, y + label_h], fill=(0, 56, 43))
    draw.text((x + 10, y + 8), t["label"], fill=(253, 184, 19))
    img = Image.open(t["path"]).convert("RGB").resize((tw, th), Image.Resampling.LANCZOS)
    sheet.paste(img, (x, y + label_h))
sheet.save(data["outPng"])
`;

fs.mkdirSync(path.dirname(outPng), { recursive: true });
execFileSync('python', ['-c', pyStitch], { stdio: 'inherit' });
fs.rmSync(tmpDir, { recursive: true, force: true });

console.log(JSON.stringify({ outPng, results: summary }, null, 2));
if (summary.some((s) => !s.ok)) process.exit(1);
