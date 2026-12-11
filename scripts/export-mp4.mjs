/**
 * SAGMA Studio MP4 Exporter (Playwright + ffmpeg-static -> Cloudinary ready)
 *
 * Usage:
 *   1. Start dev server: npm run dev -- --port 5173
 *   2. Run: node scripts/export-mp4.mjs destoner-mtsd
 */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import ffmpegPath from "ffmpeg-static";

const machineId = process.argv[2] || "destoner-mtsd";
const durationSec = Number(process.argv[3] || 28);
const url = `http://localhost:5173/?studio=${machineId}`;
const outDir = path.resolve("exports");
fs.mkdirSync(outDir, { recursive: true });

console.log(`Recording ${machineId} from ${url} for ${durationSec}s...`);

const { chromium } = await import("playwright");
const browser = await chromium.launch({
  channel: "chrome",
  headless: true,
  args: ["--use-gl=angle", "--use-angle=swiftshader"],
});
const context = await browser.newContext({
  viewport: { width: 880, height: 1080 },
  recordVideo: { dir: outDir, size: { width: 880, height: 1080 } },
});
const page = await context.newPage();
await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(durationSec * 1000);

const videoPath = await page.video().path();
await context.close();
await browser.close();

const mp4Path = path.join(outDir, `${machineId}.mp4`);
execFileSync(
  ffmpegPath,
  [
    "-y",
    "-i",
    videoPath,
    "-c:v",
    "libx264",
    "-pix_fmt",
    "yuv420p",
    "-crf",
    "18",
    "-movflags",
    "+faststart",
    mp4Path,
  ],
  { stdio: "inherit" }
);
console.log(`Exported MP4 ready for Cloudinary: ${mp4Path}`);
