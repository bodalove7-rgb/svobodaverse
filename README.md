# Svobodaverse

Source for Boda’s HeartStone, First Breath, SvobodeX, and the Image Resonance Generator / local Suite.

## App locations

| Area | Source and status |
| --- | --- |
| `apps/heartstone` | Current hosted HeartStone source: 0.34 features plus the Mineral Temple recovery. Includes First Breath under `public/first-breath`. |
| `apps/first-breath` | Entry guide to the canonical hosted First Breath files and local Suite copy. |
| `apps/svobodex` | Current hosted SvobodeX Family World / astronomy source. |
| `apps/local-suite` | Complete reconstructed Windows Suite source, server, image engine, launchers and web bundle through the saved 0.33 updater. Backend reports its independent 0.29 version. |

## Run and develop

For hosted app development, open the selected app folder. Its package.json and lockfile are retained; use Node 24, `pnpm install`, then `pnpm dev` or `pnpm build`. The existing `.openai/hosting.json` records the corresponding Site; this GitHub import does not redeploy or reconnect hosting.

For local Suite development, open `apps/local-suite` and run `node --test tests/*.test.cjs`. Follow its `START_HERE.txt` and existing Windows launchers for installation. Copy `config.example.json` only as instructed by that app; keep real configuration and data outside Git. The image engine needs the separately installed renderer and model weights. No real image generation is required for tests.

## Version truth

The hosted HeartStone contains the 0.34 six-sided quartz habit, pinned forearm comparisons, 450 minerals and 160 oil/plant profiles. Its 0.34 report was published before the previous builder stopped. The original 0.34 Windows updater ZIP was not recovered. The source in `apps/local-suite/web` is the separately reconstructed 0.33 local baseline; do not treat this repository as proof that the laptop has 0.34 installed.

This is a source snapshot imported onto the existing README commit, not the original complete development history. See `SOURCE_MANIFEST.json` for exact source commits and file hashes, and `docs/034-LIVE-VERIFICATION.md` for evidence and remaining delivery gaps.

## Data and credentials

This repository retains source, authored catalog data, supplied reference assets, configuration examples and historical reports. It excludes runtime journals, personal family records, databases, private pairing/connection configuration, API keys, generated image galleries, renderer installations and model weights. A source repository is not a live-data backup. GitHub pushes do not automatically update Sites or your Windows installation.

Original scientific sources, asset licenses, attribution and evidence limits are retained alongside the app files. Educational anatomy, chemistry and authored correspondences keep their distinct evidence labels.

## Reconstructed local 0.34 update

`updates/local-heartstone-034/` contains the new guarded recovery updater, payload, backup/restore launchers, source hashes and test results. It installs the hosted 0.34 features plus the Mineral Temple recovery onto the reviewed local 0.33 baseline while retaining local connection and runtime data. This is a new reconstruction, not the missing original ZIP. Read its `START_HERE.txt` before applying. Stop port 4173, apply once, restart your normal Suite and hard-refresh Edge.

8 updater checks and 9 app integration checks pass; all 16 protected anatomy files remain unchanged. The baseline under `apps/local-suite` remains 0.33 so the recovery and its exact prior state are reproducible.
