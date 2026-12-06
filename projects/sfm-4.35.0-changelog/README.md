# Super Factory Manager 4.35.0 Changelog Video

Programmatic 1080p @ 30fps release changelog video for **Super Factory Manager `4.35.0`**, built locally with **Motion Canvas 3.17.2**, **Playwright** (system Microsoft Edge), and **FFmpeg**, combining real Minecraft 1.21.1 GameTest visual captures with self-contained on-screen diffs, architecture diagrams, and verified test counts.

## Chapters

1. **Intro & Scope** — `4.35.0` release overview across 10 Minecraft targets (`1.19.2`–`26.1.2`), 1,590 unfiltered JUnit tests, and 2,355 GameTests.
2. **`#610` Quantity-Sensitive Energy Extraction Progress** — Before/after simulation, verbatim `OutputStatement.java:315–320` diff, live Minecraft 1.21.1 `sfm:release_energy_extraction_progress` captures, and observed multi-pass server FE figures.
3. **`#620` Tunnelled Cable Capability Cache Invalidation (MC 1.20.3–26.1.2 NeoForge)** — 3-hop `TunnelledBlockCapabilityRelay` invalidation wave diagram, verbatim relay code, all 5 wired block entities, and live Minecraft 1.21.1 `sfm:tunnelled_cable_cached_provider_appearance_removal_replacement` captures.
4. **`#621` / `#527` Recipe Namespace Cleanup & `#583` Buffer Loot Fix** — `data/minecraft/` → `data/sfm/` migration for all 12 recipes + 10 unlock advancements with datapack upgrade callout, plus removal of invalid `data/sfm/loot_tables/blocks/buffer.json`.
5. **`#493` Label Gun Chat Option & `#563` / `#627` Localizations** — `SFMClientConfig.showLabelGunPushPullMessages` toggle (`true` default / `false` quiet), new French (`fr_fr.json`, 276 entries), and updated Brazilian Portuguese (`pt_br.json`, 259 → 282 entries).
6. **Outro & 10-Target Release Matrix** — Per-target Forge/NeoForge verification summary.

## Local Reproduction

1. **Capture real Minecraft 1.21.1 GameTest orbit frames** using the SFM CLI:
   ```powershell
   sfm run client --projection sfm-dev/mc-1.21.1 --puppet game_test_orbit_capture --game-test sfm:release_energy_extraction_progress --width 1280 --height 720
   sfm run client --projection sfm-dev/mc-1.21.1 --puppet game_test_orbit_capture --game-test sfm:tunnelled_cable_cached_provider_appearance_removal_replacement --width 1280 --height 720
   ```
   Crop the bottom 720px viewport (`crop=1280:720:0:ih-720`) into `.captures/issue610/orbit-00..07.png` and `.captures/issue620/orbit-00..07.png` (gitignored).
   *(On a DWM-composited desktop session, add `--record-video <path.mp4> --record-fps 30` to record live Windows Graphics Capture video alongside the puppet screenshots.)*
2. **Install dependencies** (tested with `npm config set min-release-age 14`):
   ```powershell
   npm install --ignore-scripts
   ```
3. **Render final 1080p deliverables**:
   ```powershell
   node render.cjs
   ```
   Outputs gitignored deliverables to `deliverable/preview.mp4` and `deliverable/sfm-4.35.0-changelog.mkv`.

## Provenance & Licensing

- Original Motion Canvas scenes, theme, and scripts in this folder are licensed under **MPL-2.0** (see repository root [LICENSE](../../LICENSE)).
- Local Windows system fonts (`Segoe UI`, `Cascadia Code` / `Cascadia Mono`) are used at render time and are not redistributed in this repository.
- Minecraft 1.21.1 captures in `.captures/` and rendered outputs in `deliverable/` are intentionally gitignored so no third-party game textures or large binaries are committed.
