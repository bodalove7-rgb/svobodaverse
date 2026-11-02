# Local Suite startup repair 0.25.1

October 31, 2026 · Phoenix · Repair candidate, Windows acceptance pending.

## Observed problem

Boda's screenshot shows that 0.25.0 copied the suite into the intended installed folder and created a backup, then timed out waiting for local readiness at Start-Suite.ps1 line 22. The screenshot contains the launcher's timeout, not the underlying Node failure. It is not evidence of a missing hosted connection or a need to reinstall Node.

Read-only live Edge checks then found that `127.0.0.1:4173/suite/` and `/api/suite/health` both returned **Not found**, while `/` rendered the older HeartStone home interface. At that check, an older/different server was answering on the intended port. This establishes interference at the intended address, but does not establish the full cause of the earlier Node exit; that console error was not retained by the original launcher.

## Changes

- The launcher recognizes the actual old HeartStone HTML and the matching Node `server.js` command, including a short relative command that lacks an absolute project path. Known old app roots and connector paths are still recognized. An identified Node watcher can be stopped with its identified old child. An unidentified process is not killed.
- Readiness checks make direct localhost requests without a system proxy. A responding service is accepted only when its JSON identifies the Local Suite.
- A dedicated PowerShell server window remains open on failure. A Node bootstrap records the selected Node path/version, SQLite capability, loading stage and safe failure code in `logs/startup-latest.log`. It does not print private configuration values or journal text.
- The waiting launcher reads a durable startup result, detects an early failure and shows its saved report. It otherwise allows a longer startup period. The Windows runner explicitly uses 4173, the installed data folder and the legacy migration doorway on 5173.
- The actual main server entry point is now tested, alongside the existing factory and ledger tests. An optional malformed legacy source or private configuration no longer prevents the local apps from becoming available. Source files remain unchanged, startup notices identify the paused step, and optional synchronization stays paused while those notices need review.
- Windows UTF-16 and UTF-8 BOM text are accepted for relevant JSON/environment sources. Exact imported bytes remain recoverable. Corrupt SQLite data is never replaced with a blank database as a supposed repair.
- `CONNECT_HOSTED.cmd` now explains its optional purpose before opening the file picker. It is a script for importing the private hosted connection JSON; it is not the local startup command and is not an `.exe`.

## Scope and preservation

The small repair overlays startup code, its directly affected reader, the suite notice interface, package metadata and regression tests. The installer backs up each replaced file. It does not replace the data directory, private configuration, environment files, original ledger files, model installation, registered anatomy, meridian data or visual mappings. Starting the server may resume the already-authorized legacy import when those sources are valid.

HeartStone, First Breath and local SvobodeX retain their existing app roles. Personal and local family records remain separate in the shared database. Hosted SvobodeX family history is not silently merged. No API key, private connection, user journal, model download or paid AI request is part of this repair package.

The four selected skills were used to preserve stable identities, source truth, user choice and visual continuity. No doctrinal mappings or Body placements were changed for a startup repair.

## Verification

Twenty-three isolated tests pass: the original fifteen suite tests plus eight startup regressions. New coverage includes the actual main entry point, a path containing an apostrophe and spaces, malformed optional JSON, preservation of private configuration, UTF-16 decoding, partial-source review, a real bootstrap failure with a corrupt database, a read-only doctor, and a real competing HTTP server producing a persistent port-busy result. Tests verify that originals are not erased and sensitive fixture text is not printed.

Executable JavaScript syntax and Windows script structure are checked. The Windows scripts are not represented as executed on Boda's laptop. Applying the repair, automatic identification of the actual Windows port owner and successful live loading remain to be confirmed after Boda runs it. If the server still cannot start, the retained startup report provides the missing diagnostic evidence.

## Apply

Extract this small ZIP and run **REPAIR_SUITE_STARTUP.cmd**. It locates the existing installed suite and starts it after patching. No repeat installation of the large app ZIP is required. If it still fails, run **SHOW_STARTUP_LOG.cmd** from the installed folder and share that startup report, rather than a private connection or environment file.

Harmony is never broken, only understood more deeply.
