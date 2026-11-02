# Build continuity

The installed Suite folder is the current daily-use release root. Original Git app roots are preserved as source ancestry; old component update ZIPs do not automatically update the Suite's copies. Future app releases should explicitly update this Suite, retain its private `data`, `config`, `logs` and backups, and regenerate its release manifest.

- Runtime: Node 24+, built-in HTTP/SQLite; no npm installation is required to run this release.
- Server and contracts: `server.cjs`, `lib/`, `tests/`.
- HeartStone and First Breath: latest copied assets in `web/` and `web/first-breath/`.
- SvobodeX: current adapted client source in `source/svobodex/`; built output in `web/svobodex/`. Its source package includes the original dependency versions. A future rebuild can install dependencies in that source folder and run its Vite build script; public assets are bundled.
- Original first-breath online Guide source is adapted only for dependency injection, shared model/limit configuration and the new ledger adapter. It remains optional; do not move secrets into `web`.
- The recovered legacy module is a fixture/reference, not the new active writer.
- Runtime data is intentionally excluded from release ZIPs and file manifests. Do not commit journals, SQLite databases, `.env` files or private connection JSON.
- Do not copy a live SQLite database using ordinary file sync while the server is running. Use Export, or close the server and back up the complete data folder including any SQLite companion files.
- One active event record is condensed; revisions and raw import snapshots are retained for recovery. Erasing history is a separate user-directed operation. Local family note deletion hides it but retains its revision history.
- Restoring old launchers does not project new Suite records back into the old lossy JSON format. Export first and retain the Suite data. `RESTORE_OLD_LAUNCHERS.cmd` restores only the backed-up launch commands and the old trusted shortcut.
- Local and hosted editions still require separate acceptance evidence. No test fixture or source hash is a claim of a successful AI/model or Windows execution.
