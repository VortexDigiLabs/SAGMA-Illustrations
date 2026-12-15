# SAGMA Illustration Library PWA - Workspace Rules

## 1. Language and Typography
- Use South African English spelling throughout (`colour`, `optimise`, `fluidised`, `metres`, `catalogue`, `centre`).
- Never use em dashes (`U+2014`) or en dashes (`U+2013`) or their HTML dash entities in any UI copy, labels, comments, documentation, or commit messages. Use commas, colons, parentheses, or plain ASCII hyphens `-`.
- Keep chat replies concise and direct with zero fluff while never omitting important findings, paths, or blockers.

## 2. Zero-Cost Tooling
- Use only free, zero-cost local or CDN open-source tools and existing project services.
- Stop and ask the user before taking any action that could incur a charge or overcharge.

## 3. SAGMA Technical Accuracy
- Grain streams must use **white maize** (`#F2EFE6`, never non-white or bright-gold maize) and **light natural wheat** (`#E9E2CC` or durum `#E6D9B8`).
- Ensure zero watermarks and no human figures or avatars inside 3D scenes.

## 4. 2026 Portal and 3D Poster Scope
- Keep all files, images, diagrams, and interactive 3D posters for each machine self-contained inside its own directory card and unit modal. Never add a global "Interactive 3D Models" CTA button.
- Blue architectural blueprints and the Blueprint Cutaway tab are retired. Every machine uses a single unobstructed Illustration View (`image`) plus optional `cardImage` and right-hand Technical Diagrams (`diagrams`).
- Every new 3D technical poster uses the **Clean 2026 5-part standard** (live 3D cutaway, 5 numbered part callouts, Play/Pause, Free 3D Orbit, Explode/Reassemble, Fullscreen, grain selector, 6-metric telemetry, 5-card component index, dark/light sync). Deep clickable VR sub-assemblies are reserved for 2027.
- Use the global `sagma-inside-things` skill whenever building or updating any 3D machine unit.

## 5. Colab GPU Boundary
- Keep procedural Three.js geometry, HTML/CSS, and browser QA local.
- Always ask the user before spinning up Colab GPU or Blender Cycles via `colab-bridge` MCP. Only use Colab when optional 4K Blender Cycles renders or `.glb` archive exports are requested, verify `colab_session(action="doctor")` first, and `stop` any named session immediately after downloading outputs.

## 6. Release Hygiene
- Run `audit-poster.mjs`, `npm run build`, and live localhost browser QA before any release.
- Pause and present localhost verification results for user approval before bumping `SHELL_CACHE` in `public/sw.js` and pushing to `origin/main`.
