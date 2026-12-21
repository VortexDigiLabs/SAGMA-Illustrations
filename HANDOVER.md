# SAGMA Machine Illustrations: Master Handover (5-Machine Factory Edition)

Updated: 2026-12-21 | Service Worker cache: `sagma-shell-v16` | Completed: 27 / 71 (44 queued in `BATCH_QUEUE.json`)

## 1. Verified Paths on Disk
- **Main PWA Repo:** `C:\Users\PC 1\.gemini\antigravity\scratch\sagma-illustration-library-pwa`
- **GitHub Remote:** `https://github.com/VortexDigiLabs/SAGMA-Illustrations.git` (branch `main`)
- **Live Vercel URL:** https://sagma-illustrations.vercel.app/
- **Arena R3F Sandbox (React 18):** `C:\Users\PC 1\.gemini\antigravity\scratch\sagma-arena-sandbox`
- **Local Reference Archive:** `C:\Users\PC 1\Desktop\Interactive Content\`
- **Technical Reference Inventory PDF:** `C:\Users\PC 1\Desktop\Interactive Content\SAGMA_Technical_Reference_Inventory.pdf`
- **Master Build Skill:** `C:\Users\PC 1\.gemini\config\skills\sagma-inside-things\SKILL.md`
- **Audit Script:** `C:\Users\PC 1\.gemini\config\skills\sagma-inside-things\scripts\audit-poster.mjs`
- **Arena Generator Script:** `C:\Users\PC 1\.gemini\antigravity\scratch\sagma-arena-sandbox\scripts\generate-machine.mjs` (reads `provider.arena.options.apiKey` at runtime from `C:\Users\PC 1\.config\opencode\opencode.json`; never hardcode or commit API keys)

## 2. Completed & Verified Machines (27 Complete)
Full catalogue status lives in [machines-manifest.json](./machines-manifest.json).

| Ep | Code | Machine (OEM Reference) | Arena Component | Poster Path | Local Reference Folder |
| --- | --- | --- | --- | --- | --- |
| EP-01 | `SAGMA-DS-300` | Buhler Dry Destoner / Vibrostoner (`MTSD-120/120`) | `DryDestoner.jsx` | `/interactive-poster/dry-destoner/index.html` | `Destoner Gravity  Pressure Destoner\` |
| EP-02 | `SAGMA-BE-150` | Industrial Bucket Elevator (`LBEB 400/225`) | `BucketElevator.jsx` | `/interactive-poster/bucket-elevator/index.html` | `Elavetor Bucket\` |
| EP-03 | `SAGMA-CC-200` | Horizontal Chain Conveyor (`LBCB 400P / RFKG / Dia 90`) | `ChainConveyor.jsx` | `/interactive-poster/chain-conveyor/index.html` | `Chain Conveyor\` |
| EP-04 | `SAGMA-PF-305` | Semolina Purifier (`Buhler Puromat MQRF-46/200`) | `SemolinaPurifier.jsx` | `/interactive-poster/purifier/index.html` | `Grain Purifier\` |
| EP-05 | `SAGMA-WC-210` | Worm / Screw Conveyor (`NFAT / Cimbria CU300 / Dia 71`) | `ScrewConveyor.jsx` | `/interactive-poster/screw-conveyor/index.html` | `Screw Conveyor (Auger)\` |
| EP-06 | `SAGMA-RM-400` | Four-Roller Mill (`Buhler Dolomit MDDP / Diorit MDDY`) | `RollerMill.jsx` | `/interactive-poster/roller-mill/index.html` | `Roller Mill\` |
| EP-07 | `SAGMA-PS-820` | 8-Section Square Plansifter (`Buhler MPAJ / MPAV`) | `Plansifter.jsx` | `/interactive-poster/plansifter/index.html` | `Plansifter\` |
| EP-08 | `SAGMA-DG-110` | Horizontal Maize Degerminator (`Buhler MHXL / MHXK`) | `Degerminator.jsx` | `/interactive-poster/degerminator/index.html` | `Degerminator\` |
| EP-09 | `SAGMA-AS-210` | Air-Recycling Aspirator (`Buhler MVST / Cimbria CR163`) | `Aspirator.jsx` | `/interactive-poster/aspirator/index.html` | `Aspirator\` |
| EP-10 | `SAGMA-HM-500` | Industrial Hammer Mill (`Buhler Granulex / Pulverex 5`) | `HammerMill.jsx` | `/interactive-poster/hammer-mill/index.html` | `Hammer Mill\` |
| EP-11 | `SAGMA-SP-400` | Combi Separator (`Buhler MTRD / Cimbria DELTA 146`) | `CombiSeparator.jsx` | `/interactive-poster/combi-separator/index.html` | `Combi Separator (Screen Cleaner)\` |
| EP-12 | `SAGMA-IC-250` | Indented Cylinder (`Buhler LADB / Cimbria HSR`) | `IndentedCylinder.jsx` | `/interactive-poster/indented-cylinder/index.html` | `Indented Cylinder\` |
| EP-13 | `SAGMA-RM-410` | Roller Mill 1st Break (Coarse Flutes, 0.55 mm) | `RollerMill.jsx` (variant) | `/interactive-poster/roller-mill-1st-break/index.html` | `Roller Mill\` |
| EP-14 | `SAGMA-RM-420` | Roller Mill 2nd Break (7 to 10 flutes/cm, 0.32 mm) | `RollerMill.jsx` (variant) | `/interactive-poster/roller-mill-2nd-break/index.html` | `Roller Mill\` |
| EP-15 | `SAGMA-RM-430` | Roller Mill 3rd Break (9 to 11 flutes/cm, 0.16 mm) | `RollerMill.jsx` (variant) | `/interactive-poster/roller-mill-3rd-break/index.html` | `Roller Mill\` |
| EP-16 | `SAGMA-RM-440` | Roller Mill 4th Break (11 to 13 flutes/cm, 0.09 mm) | `RollerMill.jsx` (variant) | `/interactive-poster/roller-mill-4th-break/index.html` | `Roller Mill\` |
| EP-17 | `SAGMA-RM-450` | Reduction Mill C1 (Smooth Matte, 1.25:1, 0.06 mm) | `RollerMill.jsx` (variant) | `/interactive-poster/reduction-mill-c1/index.html` | `Roller Mill\` |
| EP-18 | `SAGMA-RM-460` | Reduction Mill C2 (Smooth Matte, 1.25:1, 0.05 mm) | `RollerMill.jsx` (variant) | `/interactive-poster/reduction-mill-c2/index.html` | `Roller Mill\` |
| EP-19 | `SAGMA-RM-470` | Reduction Mill C3 (Smooth Matte, 1.25:1, 0.04 mm) | `RollerMill.jsx` (variant) | `/interactive-poster/reduction-mill-c3/index.html` | `Roller Mill\` |
| EP-20 | `SAGMA-RM-480` | Sizing Roll (10 to 12 flutes/cm, 1.5:1, 0.14 mm) | `RollerMill.jsx` (variant) | `/interactive-poster/sizing-roll/index.html` | `Roller Mill\` |
| EP-21 | `SAGMA-MD-200` | Maize Break Mill (Coarse 3 to 4 flutes/cm, 0.65 mm) | `RollerMill.jsx` (variant) | `/interactive-poster/maize-break-mill/index.html` | `Roller Mill\` |
| EP-22 | `SAGMA-MD-220` | Maize Reduction Mill (7 to 9 flutes/cm, 2.0:1, 0.18 mm) | `RollerMill.jsx` (variant) | `/interactive-poster/maize-reduction-mill/index.html` | `Roller Mill\` |
| EP-23 | `SAGMA-PS-620` | 6-Section Square Plansifter (`MPAJ / MPAV-6`) | `Plansifter.jsx` (variant) | `/interactive-poster/plansifter-6-section/index.html` | `Plansifter\` |
| EP-24 | `SAGMA-PS-420` | 4-Section Square Plansifter (`MPAJ / MPAV-4`) | `Plansifter.jsx` (variant) | `/interactive-poster/plansifter-4-section/index.html` | `Plansifter\` |
| EP-25 | `SAGMA-PF-205` | Purifier Twin Deck (`W4 Diagram 59`) | `SemolinaPurifier.jsx` (variant) | `/interactive-poster/purifier-twin-deck/index.html` | `Grain Purifier\` |
| EP-26 | `SAGMA-DM-140` | Intensive Dampener (`Buhler Turbolizer MOZL`) | `IntensiveDampener.jsx` | `/interactive-poster/intensive-dampener/index.html` | `Intensive Dampener & Moisture\` |
| EP-27 | `SAGMA-OS-500` | Optical Sorter (`SORTEX A / SEA.IQ PLUS`) | `OpticalSorter.jsx` | `/interactive-poster/optical-sorter/index.html` | `Optical Sorter\` |

## 3. Dark Industrial Studio Stage & Colab T4 Hero Cutouts
- All 71 unit modals in `src/components/Portal.tsx` render over `.machine-hero-stage` (`#163d31` to `#0b1f18` radial gradient, subtle 32px/128px blueprint grid, faint `+` corner crosshairs, and soft floor glow).
- Studio-render heroes (`DS-300`, `BE-150`, `PF-305`, `RM-400`, `PS-820`) use RGBA transparent WebP cutouts in `public/assets/hero-cutouts/` (`heroCutout: true`) generated on **Google Colab T4 GPU** using `rembg` (`birefnet-general`). Original Cloudinary URLs stay on `cardImage` for directory grid cards.
- Labelled flat-paper curriculum diagrams (`CC-200`, `WC-210`) remain neatly framed inside `.machine-hero-showcase` so text stays sharp.
- Always **stop** any Colab VM (`colab_session(action="stop", ...)`) immediately after downloading cutouts.

## 4. 5-Machine Factory Toolkit (Low-Token Workflow)
- **Batch Queue:** [BATCH_QUEUE.json](./BATCH_QUEUE.json) maps all 64 remaining machines (43 Arena heroes + 21 `$0` parameterised family variants) into Batches 3 to 14.
- **Zero-Token Spec Digest:** `scripts/specs-digest.json` (regenerated via `python scripts/extract-specs-digest.py`) holds concise OEM summaries, PDF lists, and curriculum PNG matches so future chats do not open multi-page PDFs into context. Known mismatched patents (`US9821310B2`, `US8408398B2`) are auto-skipped.
- **Parallel Arena & Multi-Slug Builder:** `C:\Users\PC 1\.gemini\antigravity\scratch\sagma-arena-sandbox\scripts\batch-generate.mjs`
  - `node scripts/batch-generate.mjs generate <jobs.json>` (runs all Arena `gpt-6.3-astra` jobs via `Promise.all` + auto-audits).
  - `node scripts/batch-generate.mjs build <slug1> [slug2 ...]` (builds and mirrors into `public/interactive-poster/<slug>/`).
- **Colab T4 Batch Cutouts:** `scripts/batch-cutouts-colab.py` (reads `/content/cutout_jobs.json`, outputs RGBA WebPs to `/content/cutouts/`).
- **Automated Visual QA Contact Sheet:** `node scripts/qa-contact-sheet.mjs <out.png> <code:slug> ...` renders Modal, 3D Light Cutaway, 3D Dark Mode, and 3D Exploded views for all machines in a batch into ONE labeled PNG contact sheet.

## 5. Hard Project & Visual Standards
- **Language & Punctuation:** South African English (`colour`, `optimise`, `metres`, `catalogue`, `centre`, `fibreglass`). Zero em dashes (`U+2014`) or en dashes (`U+2013`) in any copy, comment, or commit message.
- **Grain Accuracy:** ALWAYS White Maize (`#F2EFE6`, never non-white or bright-gold maize) and Soft Wheat (`#E9E2CC` or durum `#E6D9B8`). Destoner stones: `#334155`. Purifier bran/beeswing: `#C4A47C`.
- **Unified 3D Machine Palette:** Neutral industrial finishes across all 3D meshes (`#AAB8BE` enamel, `#56717C` slate-blue drive, `#D0D8DC` brushed steel, `#647780` structural steel, `#485E69` chilled iron/bearing blocks, `#263036` rubber). Keep SAGMA Emerald (`#00382B`) and Grain Gold (`#FDB813`) for poster UI, safety-bay lines, callout pins, dado stripe, and wall logo.
- **Avatars:** Nadia Branwell (`nadia`), Thabo Maizewell (`thabo`), Aisha Wheatley (`aisha`), Caleb Millstone (`caleb`).
- **Images-Only Rule:** Compressed RGBA WebP hero cutouts and select detail diagrams live in `public/assets/` (served directly by Vercel CDN); Cloudinary hosts larger originals or user-supplied URLs.
- **Business Rules:** Keep SAGMA anonymous on Vortex Digi Labs public pages. No Moodle mentions. Zero watermarks or human avatars inside 3D scenes. Never use `opencode run` in non-TTY PowerShell.

## 6. Copy-Paste Launch Prompt for Next Fresh Chat (Batch 3+)
```text
Read ONLY `C:\Users\PC 1\.gemini\antigravity\scratch\sagma-illustration-library-pwa\HANDOVER.md`, `BATCH_QUEUE.json`, and the relevant entries of `scripts\specs-digest.json` (do NOT open full PDFs).
Run the next pending batch end-to-end using the Factory Toolkit:
1. Build all batch machines (parallel Arena `gpt-6.3-astra` via `sagma-arena-sandbox\scripts\batch-generate.mjs` for `"arena"` items, or `$0` parameterised variants for `"variant"` items).
2. Wire `src\machines\<slug>.js`, `vite.config.js`, `src\data\avatars.ts`, `src\data\portalMachines.ts`, `machines-manifest.json`, and `BATCH_QUEUE.json`.
3. Run `scripts\batch-cutouts-colab.py` on Colab T4 GPU for any new studio hero URLs (and immediately STOP the Colab VM after download).
4. Run `audit-poster.mjs`, `npm run build`, and `node scripts\qa-contact-sheet.mjs` to inspect all machines in ONE contact-sheet PNG, then pause for my push approval.
```
