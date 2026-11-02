# HeartStone Local Runbook

## Purpose

This runbook makes the curated HeartStone Atlas Git folder usable without touching OneDrive source files.

## Open The Atlas

Preferred double-click path:

1. Double-click `OPEN_UNIFIED_FIELD_ATLAS.cmd`.
2. The script starts a local server at `http://127.0.0.1:4173/` and opens the browser.
3. Keep the command window open while reviewing.

PowerShell path:

```powershell
cd "C:\Users\Boda's Book\Documents\Svobodaverse_Git\HeartStoneAtlas"
node server.js
```

Then open `http://127.0.0.1:4173/`.

## Health Gates

Run structural health:

```powershell
node ATLAS_HEALTH_CHECK.js
```

Run content/citation audit:

```powershell
node ATLAS_CONTENT_AUDIT.js
```

The content audit reports unfinished sourcing honestly. Low citation coverage is not treated as a structural app failure.

## Browser QA

The full browser QA uses Microsoft Edge through the Chrome DevTools Protocol:

```powershell
$env:CDP_PORT = "9333"
node ATLAS_BROWSER_CHECK.js
```

Start Edge headless or visible with remote debugging enabled before running the script. Browser QA artifacts are intentionally ignored by Git under `qa-screenshots/` and `qa-*.png`.

## Boundary

This repository is curated build source. It is not the full canon library, not a chat archive, and not a OneDrive mirror.
