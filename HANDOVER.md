# SAGMA Machine Illustrations: Master Handover (5-Machine Factory Edition)

Updated: 2026-12-25 | Git branch: `main` (Batches 6 to 14 committed & pushed) | SW cache: `sagma-shell-v17` | Wired & QA-passed: **71 / 71 (100% COMPLETE, 0 remaining!)**

> **ALL 71 MACHINES COMPLETE (`EP-01` to `EP-71`):**
> - **Batch 14 (`EP-67` to `EP-71`, QA Lab Suite):** `$5.2804` Arena, all 5 passed `audit-poster.mjs` with `0` issues.
> - **Runtime Status:** Local preview server on port `5173` is stopped; Colab VMs: none running (`$0`).
> - **Deployment:** SW cache bumped to `sagma-shell-v17` and Batches 6 to 14 pushed to `origin/main` (Vercel auto-deploy).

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

## 2. Completed & Verified Machines (71 / 71 Complete, Batches 1 to 14)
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
| EP-28 | `SAGMA-SC-160` | Drum Pre-cleaner (`Buhler LAKA / Cimbria DS1250`) | `DrumPreCleaner.jsx` | `/interactive-poster/drum-pre-cleaner/index.html` | `Drum Pre-cleaner (Scalperator)\` |
| EP-29 | `SAGMA-SR-180` | Horizontal Scourer (`Buhler MHXS / Cimbria CB-181`) | `Scourer.jsx` | `/interactive-poster/scourer/index.html` | `Scourer (Brush Machine)\` |
| EP-30 | `SAGMA-MS-120` | Magnetic Separator (`Buhler MMUN / MMUA`) | `MagneticSeparator.jsx` | `/interactive-poster/magnetic-separator/index.html` | `Magnetic Separator\` |
| EP-31 | `SAGMA-IP-100` | Intake Pit Grid (`Buhler MAYK / Exhaust Pit`) | `IntakePitGrid.jsx` | `/interactive-poster/intake-pit-grid/index.html` | `Intake Systems & Valves\` |
| EP-32 | `SAGMA-DC-320` | Dust Cyclone (`Buhler MVRT / Dia 11`) | `DustCyclone.jsx` | `/interactive-poster/dust-cyclone/index.html` | `Dust Cyclone & Bag Filter\` |
| EP-33 | `SAGMA-DT-100` | Impact Detacher (`Buhler MJZE / MJZF`) | `ImpactDetacher.jsx` | `/interactive-poster/impact-detacher/index.html` | `Impact Detacher & Entoleter\` |
| EP-34 | `SAGMA-ET-120` | Entoleter (`Simon / Buhler Vertical`) | `Entoleter.jsx` (local `$0`) | `/interactive-poster/entoleter/index.html` | `Impact Detacher & Entoleter\` |
| EP-35 | `SAGMA-BB-150` | Bran Finisher (`Buhler MKLA / MKLD`) | `BranFinisher.jsx` | `/interactive-poster/bran-finisher/index.html` | `Bran Finisher\` |
| EP-36 | `SAGMA-AL-310` | Airlock Valve (`Buhler MPSH / MPSJ`) | `AirlockValve.jsx` | `/interactive-poster/airlock-valve/index.html` | `Airlock Valve & Pneumatics\` |
| EP-37 | `SAGMA-BF-700` | Bag Filter (`Buhler MVRU / Air-Jet`) | `BagFilter.jsx` | `/interactive-poster/bag-filter/index.html` | `Dust Cyclone & Bag Filter\` |
| EP-38 | `SAGMA-RS-900` | Raw Grain Silo (`2 500 t Corrugated`) | `GrainSilo.jsx` | `/interactive-poster/raw-grain-silo/index.html` | `Raw Grain Silo\` |
| EP-39 | `SAGMA-TB-600` | Tempering Bin (`400 t FIFO`) | `GrainSilo.jsx` (variant) | `/interactive-poster/tempering-bin/index.html` | `Raw Grain Silo\` |
| EP-40 | `SAGMA-BS-500` | Blending Bin (`Twin Inlet + Fluidised`) | `GrainSilo.jsx` (variant) | `/interactive-poster/blending-bin/index.html` | `Raw Grain Silo\` |
| EP-41 | `SAGMA-FS-240` | Flow Balancer (`Buhler MZAL / Rivus`) | `FlowScale.jsx` | `/interactive-poster/flow-balancer/index.html` | `Scales & Flow Balancers\` |
| EP-42 | `SAGMA-FW-200` | Flow Scale (`Buhler MSDT / Akrivis`) | `FlowScale.jsx` (variant) | `/interactive-poster/flow-scale/index.html` | `Scales & Flow Balancers\` |
| EP-43 | `SAGMA-BG-400` | Open-Mouth Bagger (`CHRONOS OML / OMP`) | `OpenMouthBagger.jsx` | `/interactive-poster/open-mouth-bagger/index.html` | `Bagging & Packing\` |
| EP-44 | `SAGMA-BG-250` | Valve Bagger (`Impeller / Air-Packer`) | `ValveBagger.jsx` | `/interactive-poster/valve-bagger/index.html` | `Bagging & Packing\` |
| EP-45 | `SAGMA-PK-100` | Retail Packer (`VFFS 1 to 5 kg`) | `RetailPacker.jsx` | `/interactive-poster/retail-packer/index.html` | `Bagging & Packing\` |
| EP-46 | `SAGMA-FD-100` | Micro-Ingredient Feeder (`MSDF / MZMO`) | `MicroFeeder.jsx` | `/interactive-poster/micro-ingredient-feeder/index.html` | `Micro-Feeder & Dosing\` |
| EP-47 | `SAGMA-MD-300` | Metal Detector (`Transitect 2808`) | `MetalDetector.jsx` | `/interactive-poster/metal-detector/index.html` | `CANVA MW6\` |
| EP-48 | `SAGMA-CS-110` | Check Sifter (`Buhler MKZA / MKZG`) | `CheckSifter.jsx` | `/interactive-poster/check-sifter/index.html` | `CANVA W4\` |
| EP-49 | `SAGMA-CS-210` | Centrifugal Sifter (`MKZ / Turbostar`) | `CentrifugalSifter.jsx` | `/interactive-poster/centrifugal-sifter/index.html` | `CANVA W4\` |
| EP-50 | `SAGMA-VS-240` | Vibro Separator (`Buhler MTLC`) | `VibroSeparator.jsx` | `/interactive-poster/vibro-separator/index.html` | `CANVA M4 / W4\` |
| EP-51 | `SAGMA-AS-260` | Air Classifier (`Dynamic Protein Shift`) | `AirClassifier.jsx` | `/interactive-poster/air-classifier/index.html` | `CANVA W3 / W4\` |
| EP-52 | `SAGMA-MX-250` | Batch Blender (`Double Helical Ribbon`) | `BatchBlender.jsx` | `/interactive-poster/batch-blender/index.html` | `CANVA MW6 / MW8\` |
| EP-53 | `SAGMA-TS-260` | Tempered Grain Scale (`500 kg Batch`) | `FlowScale.jsx` (variant) | `/interactive-poster/tempered-grain-scale/index.html` | `Scales & Flow Balancers\` |
| EP-54 | `SAGMA-CW-150` | Check-Weigher (`Inline 2 500 g +/-5 g`) | `CheckWeigher.jsx` | `/interactive-poster/check-weigher/index.html` | `CANVA Adv 8\` |
| EP-55 | `SAGMA-MC-220` | Moisture Controller (`MYFC / MYFD`) | `MoistureController.jsx` | `/interactive-poster/moisture-controller/index.html` | `Intensive Dampener & Moisture\` |
| EP-56 | `SAGMA-WS-130` | Water Flow Meter (`0-800 L/h Mag-Flow`) | `WaterFlowMeter.jsx` | `/interactive-poster/water-flow-meter/index.html` | `CANVA W3 / Adv 8\` |
| EP-57 | `SAGMA-SM-330` | Steam Conditioner (`8 t/h Low-Pressure`) | `SteamConditioner.jsx` | `/interactive-poster/steam-conditioner/index.html` | `CANVA Adv 4\` |
| EP-58 | `SAGMA-PN-300` | Pneumatic Fan (`W4 Diagrams 97 & 98`) | `PneumaticFan.jsx` | `/interactive-poster/pneumatic-fan/index.html` | `CANVA W4\` |
| EP-59 | `SAGMA-RG-100` | Roll Gap Controller (`Airtronic / Simon Taper`) | `RollGapController.jsx` | `/interactive-poster/roll-gap-controller/index.html` | `CANVA W4\` |
| EP-60 | `SAGMA-BD-130` | Bran Duster (`MKLA Family`) | `BranFinisher.jsx` (variant) | `/interactive-poster/bran-duster/index.html` | `Bran Finisher\` |
| EP-61 | `SAGMA-SG-180` | Semolina Grader (`3-Deck W4 Dia 62`) | `SemolinaPurifier.jsx` (variant) | `/interactive-poster/semolina-grader/index.html` | `CANVA W4\` |
| EP-62 | `SAGMA-GR-140` | Grits Aspirator (`Closed-Circuit M4 PG78`) | `Aspirator.jsx` (variant) | `/interactive-poster/grits-aspirator/index.html` | `CANVA M4\` |
| EP-63 | `SAGMA-FC-200` | Flour Collector (`Adv 7 Dia 36 Cyclone`) | `DustCyclone.jsx` (variant) | `/interactive-poster/flour-collector/index.html` | `CANVA Adv 7\` |
| EP-64 | `SAGMA-SV-300` | Sieve Cleaner Set (`Nova W4 Dia 48 & 54`) | `SieveCleanerSet.jsx` | `/interactive-poster/sieve-cleaner-set/index.html` | `CANVA W4\` |
| EP-65 | `SAGMA-SW-220` | Bag Sewing Unit (`MW6 Dia 17 Auto Station`) | `BagSewingUnit.jsx` | `/interactive-poster/bag-sewing-unit/index.html` | `CANVA MW6\` |
| EP-66 | `SAGMA-PL-500` | Robotic Palletiser (`OCME / 4-Axis MW6 Dia 22`) | `RoboticPalletiser.jsx` | `/interactive-poster/robotic-palletiser/index.html` | `CANVA MW6\` |
| EP-67 | `SAGMA-NI-100` | NIR Analyser (`Model 860 / Infratec`) | `NirAnalyser.jsx` | `/interactive-poster/nir-analyser/index.html` | `CANVA Adv 3\` |
| EP-68 | `SAGMA-FN-110` | Falling Number Tester (`Hagberg-Perten`) | `FallingNumberTester.jsx` | `/interactive-poster/falling-number-tester/index.html` | `CANVA Adv 3\` |
| EP-69 | `SAGMA-GL-120` | Gluten Washer (`Model 6000 / 2000`) | `GlutenWasher.jsx` | `/interactive-poster/gluten-washer/index.html` | `CANVA Adv 3\` |
| EP-70 | `SAGMA-MY-130` | Mycotoxin Reader (`Lateral-Flow UV/LED`) | `MycotoxinReader.jsx` | `/interactive-poster/mycotoxin-reader/index.html` | `CANVA Adv 3\` |
| EP-71 | `SAGMA-FS-140` | Farinograph (`Brabender W5 Dia 30a`) | `Farinograph.jsx` | `/interactive-poster/farinograph/index.html` | `CANVA W5\` |

## 3. Dark Industrial Studio Stage & Colab T4 Hero Cutouts
- All 71 unit modals in `src/components/Portal.tsx` render over `.machine-hero-stage` (`#163d31` to `#0b1f18` radial gradient, subtle 32px/128px blueprint grid, faint `+` corner crosshairs, and soft floor glow).
- Studio-render heroes (`DS-300`, `BE-150`, `PF-305`, `RM-400`, `PS-820`) use RGBA transparent WebP cutouts in `public/assets/hero-cutouts/` (`heroCutout: true`) generated on **Google Colab T4 GPU** using `rembg` (`birefnet-general`). Original Cloudinary URLs stay on `cardImage` for directory grid cards.
- Labelled flat-paper curriculum diagrams (`CC-200`, `WC-210`) remain neatly framed inside `.machine-hero-showcase` so text stays sharp.
- Always **stop** any Colab VM (`colab_session(action="stop", ...)`) immediately after downloading cutouts.

## 4. 5-Machine Factory Toolkit (Low-Token Workflow)
- **Batch Queue:** [BATCH_QUEUE.json](./BATCH_QUEUE.json) maps all 64 remaining machines (43 Arena heroes + 21 `$0` parameterised family variants) into Batches 3 to 14.
- **Zero-Token Spec Digest:** `scripts/specs-digest.json` (regenerated via `python scripts/extract-specs-digest.py`) holds concise OEM summaries, PDF lists, and curriculum PNG matches so future chats do not open multi-page PDFs into context. Known mismatched patents (`US9821310B2`, `US8408398B2`) are auto-skipped.
- **Parallel Arena & Multi-Slug Builder:** `C:\Users\PC 1\.gemini\antigravity\scratch\sagma-arena-sandbox\scripts\batch-generate.mjs`
  - `node scripts/batch-generate.mjs generate <jobs.json>` (capped at `ARENA_CONCURRENCY=2` to prevent parallel `HTTP 402` pre-auth holds + auto-audits).
  - `node scripts/batch-generate.mjs build <slug1> [slug2 ...]` (builds and mirrors into `public/interactive-poster/<slug>/`).
- **Colab T4 Batch Cutouts:** `scripts/batch-cutouts-colab.py` (reads `/content/cutout_jobs.json`, outputs RGBA WebPs to `/content/cutouts/`).
- **Automated Visual QA Contact Sheet:** `node scripts/qa-contact-sheet.mjs <out.png> <code:slug> ...` opens a fresh browser tab per machine (`30s` cold-start timeouts) to release WebGL contexts cleanly.
- **Local Preview Binding:** Always launch `npx vite preview --host 0.0.0.0 --port 5173 --strictPort` so both `http://127.0.0.1:5173/` and `http://localhost:5173/` load cleanly (press `Ctrl+Shift+R` if stale `sagma-shell-v17` SW cache shows a blank page).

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
