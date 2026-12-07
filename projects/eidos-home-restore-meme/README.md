# Eidos Backup / Backblaze Home-Directory Restore Meme

A 1080p meme edit pairing Tatsuya Shiba's *Self-Restoration Sequence* + sonic finger-snap counterattack (`S01E16`, *Nine Schools Competition Part IX*, `0:12:20`–`0:13:21`) from *The Irregular at Magic High School* with the December 5–6, 2026 `%USERPROFILE%` PowerShell `$home` wipe and 8:30 PM → 4:00 AM / 5:00 AM Backblaze Personal (`146.6 GB` / `375,087` files downloaded) + `teamy-mover` recovery.

## Design

- **Zero copyrighted media in Git:** Source Blu-ray MKVs, extracted clips (`.captures/`), and rendered videos (`deliverable/`) are strictly gitignored.
- **Frame-exact RGBA HUD overlay:** `render.cjs` drives headless Microsoft Edge via Playwright to render deterministic 1920×1080 transparent HTML/CSS/SVG CAD & terminal overlays (`overlay.html`) at `24000/1001` fps and streams them directly into FFmpeg `overlay` over the local 1080p source clip.
- **Dual-audio deliverables:**
  - `deliverable/eidos-home-restore-meme.mp4` — Japanese audio + stylized anime + recovery HUD overlays (default)
  - `deliverable/eidos-home-restore-meme-en-dub.mp4` — English dub audio + overlays
  - `deliverable/eidos-home-restore-meme.mkv` — Dual-audio MKV (`jpn` default + `eng` alternate)

## Re-render locally

```powershell
node render.cjs --source '<path-to-S01E16.mkv>'
```

Playwright is resolved from `../sfm-4.35.0-changelog/node_modules` (or local `node_modules` if installed).
