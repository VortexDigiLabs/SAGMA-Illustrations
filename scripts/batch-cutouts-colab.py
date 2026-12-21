#!/usr/bin/env python3
"""
Batch background-removal runner for Google Colab T4 GPU.
Reads /content/cutout_jobs.json (list of { "slug": "...", "url": "..." }),
removes backgrounds with rembg birefnet-general (fallback: isnet-general-use),
crops with 3% padding, caps max dimension at 1400px, and writes RGBA WebP
cutouts to /content/cutouts/<slug>.webp.
"""
import json
import os
import subprocess
import sys
import urllib.request

JOBS_PATH = os.environ.get("CUTOUT_JOBS_JSON", "/content/cutout_jobs.json")
OUT_DIR = "/content/cutouts"
SRC_DIR = "/content/src_heroes"

if not os.path.exists(JOBS_PATH):
    print(f"Missing jobs manifest: {JOBS_PATH}", file=sys.stderr)
    sys.exit(1)

print("Installing rembg[gpu] and pillow...", flush=True)
subprocess.check_call([sys.executable, "-m", "pip", "install", "-q", "rembg[gpu]", "pillow"])

import numpy as np
from PIL import Image
from rembg import new_session, remove

os.makedirs(OUT_DIR, exist_ok=True)
os.makedirs(SRC_DIR, exist_ok=True)

with open(JOBS_PATH, "r", encoding="utf-8") as f:
    jobs = json.load(f)

model_name = "birefnet-general"
try:
    print(f"Loading model: {model_name}...", flush=True)
    session = new_session(model_name)
except Exception as exc:
    print(f"Failed loading {model_name} ({exc}); falling back to isnet-general-use", flush=True)
    model_name = "isnet-general-use"
    session = new_session(model_name)

print(f"Active model: {model_name} ({len(jobs)} jobs)", flush=True)

for job in jobs:
    slug = job["slug"]
    url = job["url"]
    src_path = os.path.join(SRC_DIR, f"{slug}.png")
    out_path = os.path.join(OUT_DIR, f"{slug}.webp")

    if url.startswith(("http://", "https://")):
        req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
        with urllib.request.urlopen(req, timeout=60) as resp, open(src_path, "wb") as out:
            out.write(resp.read())
    else:
        src_path = url

    img = Image.open(src_path).convert("RGBA")
    cut = remove(img, session=session, alpha_matting=False)

    arr = np.array(cut)
    ys, xs = np.where(arr[:, :, 3] > 16)
    if len(xs) > 0 and len(ys) > 0:
        x0, x1 = int(xs.min()), int(xs.max())
        y0, y1 = int(ys.min()), int(ys.max())
        pad = int(round(max(x1 - x0 + 1, y1 - y0 + 1) * 0.03))
        cut = cut.crop((
            max(0, x0 - pad),
            max(0, y0 - pad),
            min(cut.width, x1 + pad),
            min(cut.height, y1 + pad),
        ))

    if max(cut.size) > 1400:
        cut.thumbnail((1400, 1400), Image.Resampling.LANCZOS)

    cut.save(out_path, "WEBP", quality=92, method=6)
    print(f"SAVED {slug}.webp: {cut.size} ({os.path.getsize(out_path) / 1024:.1f} KB)", flush=True)

print("ALL_BATCH_CUTOUTS_DONE", flush=True)
