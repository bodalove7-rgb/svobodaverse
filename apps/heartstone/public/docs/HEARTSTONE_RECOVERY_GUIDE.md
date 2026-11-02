# HeartStone Recovery Guide

## Recovery Order

1. Prefer Git commit history for the curated HeartStone Atlas build source.
2. Use `checkpoints/` for local timestamped snapshots created after a passing health gate.
3. Use OneDrive checkpoints only as protected ancestry. Do not overwrite them.
4. Return to the Packet 01C-R1 governance record if the Git transfer boundary is ever unclear.

## Create A Checkpoint

Double-click:

```text
CREATE_ATLAS_CHECKPOINT.cmd
```

Or run:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File .\CREATE_ATLAS_CHECKPOINT.ps1
```

The checkpoint script runs `ATLAS_HEALTH_CHECK.js` first. If health fails, checkpoint creation aborts.

## What A Checkpoint Contains

When Git is available, the checkpoint copies tracked files only. It does not copy `.git`, `node_modules`, browser QA screenshots, temporary files, or prior checkpoints.

Each checkpoint includes `CHECKPOINT_SHA256_MANIFEST.csv`, and the root `LATEST_CHECKPOINT.txt` records the newest checkpoint path.

## Platform Boundary

HeartStone Atlas remains separate from the First Breath standalone MVP. The First Breath page inside HeartStone is a gateway/reference surface, not a replacement for the standalone ritual engine.
