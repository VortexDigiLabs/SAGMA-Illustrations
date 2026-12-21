# SAGMA Machine Illustrations: Master Handover (Batch Continuation)

Updated: 2026-12-21 | Last pushed commit before handover: `76d5c4f` | Service Worker cache: `sagma-shell-v12`

## 1. Verified Paths on Disk
- **Main PWA Repo:** `C:\Users\PC 1\.gemini\antigravity\scratch\sagma-illustration-library-pwa`
- **GitHub Remote:** `https://github.com/VortexDigiLabs/SAGMA-Illustrations.git` (branch `main`)
- **Live Vercel URL:** https://sagma-illustrations.vercel.app/
- **Arena R3F Sandbox (React 18):** `C:\Users\PC 1\.gemini\antigravity\scratch\sagma-arena-sandbox`
- **Local Reference Archive:** `C:\Users\PC 1\Desktop\Interactive Content\` (note: not `SAGMA - Interactive Content\`)
- **Technical Reference Inventory PDF:** `C:\Users\PC 1\Desktop\Interactive Content\SAGMA_Technical_Reference_Inventory.pdf`
- **Master Build Skill:** `C:\Users\PC 1\.gemini\config\skills\sagma-inside-things\SKILL.md`
- **Audit Script:** `C:\Users\PC 1\.gemini\config\skills\sagma-inside-things\scripts\audit-poster.mjs`
- **Arena Generator Script:** `C:\Users\PC 1\.gemini\antigravity\scratch\sagma-arena-sandbox\scripts\generate-machine.mjs` (reads `provider.arena.options.apiKey` at runtime from `C:\Users\PC 1\.config\opencode\opencode.json`; never hardcode or commit API keys)

## 2. Completed & Verified Machines (5 Complete)
Full catalogue status lives in [machines-manifest.json](./machines-manifest.json).

| Ep | Code | Machine (OEM Reference) | Arena Component | Poster Path | Local Reference Folder |
| --- | --- | --- | --- | --- | --- |
| EP-01 | `SAGMA-DS-300` | Buhler Dry Destoner / Vibrostoner (`MTSD-120/120`) | `DryDestoner.jsx` | `/interactive-poster/dry-destoner/index.html` | `Destoner Gravity  Pressure Destoner\` |
| EP-02 | `SAGMA-BE-150` | Industrial Bucket Elevator (`LBEB 400/225`) | `BucketElevator.jsx` | `/interactive-poster/bucket-elevator/index.html` | `Elavetor Bucket\` |
| EP-03 | `SAGMA-CC-200` | Horizontal Chain Conveyor (`LBCB 400P / RFKG / Dia 90`) | `ChainConveyor.jsx` | `/interactive-poster/chain-conveyor/index.html` | `Chain Conveyor\` |
| EP-04 | `SAGMA-PF-305` | Semolina Purifier (`Buhler Puromat MQRF-46/200`) | `SemolinaPurifier.jsx` | `/interactive-poster/purifier/index.html` | `Grain Purifier\` |
| EP-05 | `SAGMA-WC-210` | Worm / Screw Conveyor (`NFAT / Cimbria CU300 / Dia 71`) | `ScrewConveyor.jsx` | `/interactive-poster/screw-conveyor/index.html` | `Screw Conveyor (Auger)\` |

## 3. Hard Project & Visual Standards
- **Language & Punctuation:** South African English (`colour`, `optimise`, `metres`, `catalogue`, `centre`). Zero em dashes (`U+2014`) or en dashes (`U+2013`) in any copy, comment, or commit message.
- **Grain Accuracy:** ALWAYS White Maize (`#F2EFE6`, never non-white or bright-gold maize) and Soft Wheat (`#E9E2CC` or durum `#E6D9B8`). Destoner stones: `#334155`. Purifier bran/beeswing: `#C4A47C`.
- **Unified 3D Machine Palette:** Neutral industrial finishes across all 3D meshes (`#AAB8BE` enamel, `#56717C` slate-blue drive, `#D0D8DC` brushed steel, `#647780` structural steel, `#263036` rubber). Keep SAGMA Emerald (`#00382B`) and Grain Gold (`#FDB813`) for poster UI, safety-bay lines, callout pins, dado stripe, and wall logo.
- **Symmetric Mill Studio:** `MillInterior` in `sagma-arena-sandbox/src/App.jsx` uses symmetric flanking silos (`[-5.6, 5.6]`), centred `src/assets/sagma-wall-logo.png` above the yellow dado line (warm-paper medallion + gold ring in Dark mode), and a legend-free header.
- **Viewport & Interaction UX:** `.viewport-wrap` defaults to `clamp(460px, 64vh, 640px)` and expands smoothly to `clamp(560px, 84vh, 880px)` on orbit/zoom/part-focus/`Explode (E)` with `ResizeObserver` camera sync and a `Reset View / Collapse` pill. `MachinePosterModal.tsx` listens for `sagma-poster-expanded`.
- **Business & Asset Rules:** Keep SAGMA anonymous on Vortex Digi Labs public pages. No Moodle mentions or integrations. Zero watermarks and no human avatars inside 3D scenes. Cloudinary hosts images/videos; GitHub + Vercel host code.
- **Avatars:** Nadia Branwell, Thabo Maizewell, Aisha Wheatley, Caleb Millstone.
- **Build Cost Gate:** Confirm before running paid Arena `gpt-6.3-astra` calls (~`$0.75` to `$0.83` per full machine via `generate-machine.mjs`). Never use `opencode run` in non-TTY PowerShell.

## 4. Mandatory Per-Machine Workflow
1. Read `SAGMA_Technical_Reference_Inventory.pdf` and the machine's local `Buhler/`, `Cimbria/`, `Patents/`, and curriculum diagram PNGs inside `C:\Users\PC 1\Desktop\Interactive Content\<Folder>\` (skip any mismatched patent PDFs after inspecting page 1).
2. Generate `src/components/machines/<Machine>.jsx` via `generate-machine.mjs` (or reuse `sagma-arena-sandbox` directly if editing visuals/colours).
3. Add `src/machines/<slug>.js` and register the slug in `vite.config.js` (`machineMap`).
4. Build with `$env:VITE_MACHINE="<slug>"; npm run build` and mirror `dist/*` into `public/interactive-poster/<slug>/`.
5. Update `src/data/portalMachines.ts` (`posterUrl`, `hotspots`, `technicalSpecs`, Cloudinary `diagrams`).
6. Run `audit-poster.mjs` (must exit `0` with `0` issues), rebuild PWA (`npm run build`), verify on `http://localhost:5173/` (Light, Dark, Exploded, Grain switch, narrow viewport, `0` errors), bump `SHELL_CACHE` in `public/sw.js`, commit, and push.

## 5. Suggested Next Batch (Batch 2 Candidates with Full Local OEM PDFs)
Wait for user confirmation of exact batch IDs before generating or editing any assets:
- `SAGMA-RM-400` (`Roller Mill\` - 10 Buhler PDFs, 1 Patent)
- `SAGMA-PS-820` (`Plansifter\` - 11 Buhler PDFs, 1 Patent)
- `SAGMA-DG-110` (`Degerminator\` - 3 Buhler PDFs, 1 Patent)
- `SAGMA-SP-400` (`Combi Separator (Screen Cleaner)\` - 42 Cimbria PDFs, 15 Buhler PDFs, 7 Ocrim PDFs)
- `SAGMA-AS-210` (`Aspirator\` - 8 Cimbria PDFs, 5 Buhler PDFs)
