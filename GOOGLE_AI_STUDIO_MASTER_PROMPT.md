# SAGMA "Inside Things" — Google AI Studio Master Prompt

Paste this prompt into **Google AI Studio** along with the machine's Canva diagrams and brochure PDF. It generates a single-file interactive HTML + Three.js cutaway poster in SAGMA's exact official brand palette that drops straight into your PWA.

---

## MASTER PROMPT (Copy & Paste into Google AI Studio)

```text
You are a senior Creative Technologist and Industrial 3D Technical Illustrator building an interactive "Inside Things — How It Works" Swiss technical poster for SAGMA (Southern African Grain Milling Academy).

Create a SINGLE, self-contained HTML file (using Tailwind CSS CDN + Three.js ES module CDN + OrbitControls) that renders a live 3D cutaway animation + synchronized telemetry poster for the attached machine.

### 1. OFFICIAL SAGMA BRAND PALETTE (STRICT)
- Editorial Poster Background: #F5F3EE (warm crisp technical paper)
- Primary Machine Enamel (Academy Emerald): #00382B
- Accent / Active Highlights / Motors (Grain Gold): #FDB813
- Dark Ink / Frame Steel (Boot Black): #212529
- Brushed Stainless Steel: #CBD5E1 / #64748B
- Wheat & Maize Grain Particles: Natural off-white #E9E2CC (NEVER bright yellow)
- High-Density Contaminants (Stones/Glass/Metal): #334155

### 2. REQUIRED POSTER LAYOUT (A4 / Portrait Swiss Editorial Grid)
1. Top Header Bar: `EP-XX · SAGMA INSIDE THINGS · HOW IT WORKS` (left) and `[MACHINE CODE] · LIVE 3D · 28S LOOP` (right).
2. Title & Intro: Bold machine name + color legend dots (left) + 1 concise technical paragraph explaining the operating principle (right).
3. Center 3D WebGL Cutaway Viewport (Three.js):
   - Procedural 3D cutaway of the machine with front section open so internal moving parts are clearly visible.
   - Real-time InstancedMesh particle physics showing exact material flow (grain, air stream, contaminants).
   - 6 choreographed camera stages that smoothly lerp between close-ups and full overview, with slow-motion badges (`SLOW MOTION ÷2` to `÷6`, `LIVE 1×`) and a 3D-projected floating callout pin.
   - Interactive controls bar: Play/Pause, Free 3D Orbit toggle, and Stage Jump buttons (1–6).
   - Support `?studio=1` URL parameter that hides the controls bar for clean 60fps MP4 recording.
4. Live Telemetry Strip: 6 real engineering metrics from the attached brochure/specs with subtle live counters.
5. Bottom Diagrams:
   - Left: Interactive 6-node process flow schematic (`FROM INLET TO DISCHARGE`) synced to the active camera stage.
   - Right: Live efficiency/purity readout + 4-item status checklist.
6. Bottom 6-Item Numbered Component Legend (`01` to `06`) that dynamically highlights the components active in the current camera stage.

### 3. MACHINE-SPECIFIC BRIEF (PILOT: BÜHLER MTSD DRY DESTONER)
- Machine: Bühler MTSD-120/120 Gravity / Dry Destoner (Cleaning Section)
- Verified Specs:
  - Screen Deck: 120 × 120 cm perforated stainless sieve fabric (inclined ~9°)
  - Negative Air Pressure: 12 mbar upward air stream through deck
  - Aspiration: 130 m³/min (70 m³/min on 65/120 model)
  - Drive: 2 × 0.3 kW eccentric vibro-motors
  - Throughput: up to 22 t/h soft wheat / 16.5 t/h maize
- Exact Operating Principle (ZERO cross-contamination):
  - Unstripped grain + stones enter at Product Inlet (A).
  - Upward 12 mbar air stream creates a fluidised air cushion above the separating screen.
  - Light off-white wheat/maize kernels float on the air cushion and glide DOWNHILL to Cleaned Product Outlet (B).
  - Heavy stones, glass, and metal sink through the air cushion onto the vibrating deck and hop UPHILL to High-Density Outlet (C).
- 6 Numbered Components (matching SAGMA diagram):
  01 Air stream | 02 Separating screen | 03 Air cushion | 04 Product motion | 05 High-density matter | 06 Table motion

Output ONLY the complete, runnable single-file HTML code with zero placeholders.
```
