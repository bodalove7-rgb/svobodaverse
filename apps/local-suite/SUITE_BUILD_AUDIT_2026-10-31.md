# Svobodaverse Local Suite · build and migration audit

**Version:** 0.25.0 · **Date:** October 31, 2026 · **Status:** packaged candidate; laptop installation and acceptance pending.

Boda approved one local suite for HeartStone, standalone First Breath, SvobodeX and the existing image generator, plus one command for the three hosted editions. This release implements that structure. It does not claim that a Windows installation, real journal migration, model inference or cross-device synchronization has already happened.

## 1. What is included

| Door | Current local route | Responsibility |
|---|---|---|
| Local Suite | `http://127.0.0.1:4173/suite/` | Current apps, health, migration, export and competing edits |
| HeartStone | `/` | Knowledge and study; existing 3D Body, Atlas and Field Lens |
| First Breath | `/first-breath/` | Current compiled journey and realm interface |
| SvobodeX | `/svobodex/` | Current Family World client, Cosmic Earth and local owner data |
| Image Studio | `/image-studio/` | Wrapper around the existing generator service on port 1234, with a direct-opening fallback |

There is one application server process on 4173. The same process can temporarily listen on 5173 to copy old browser records and redirect old links. The generator remains its own existing process: two programs cannot independently own the same port. Model files remain in the working installation and are not copied or downloaded.

`START_LOCAL_SUITE.cmd` starts or reuses the suite and opens its home plus the three app tabs. It also launches the configured generator if that service is absent. `OPEN_BROWSER_SUITE.cmd` opens the three existing hosted addresses. The hosted apps already run on their hosting service; this command opens them rather than starting three more laptop servers.

## 2. Sources and present truth

HeartStone is based on hosted-source commit `59b0d5d2392a8581a0e4fed73f002b1bb9000fc7` (hosted version 4). The First Breath assets are the current v05 interface bundled with that source. SvobodeX is based on its actual version 25 source, commit `56bd4032db976e08eb4c033d63a4e554c8b75336`. A local SPA is built from those client components, with explicit local API routes and an owner-edition notice. The hosted repositories remain unchanged.

The recovered legacy Journey Ledger module has SHA-256 `829de21b9147401a558fbd7219dbb77d58c5711515ddc361bec52a99c9f5f4b7`, matching Boda's screenshot. It is included as a test/reference source, not installed as the new writer. Isolated tests execute this actual module to create legacy fixtures.

Read-only live Edge observations confirmed the existing HeartStone Body interface, its controls and its paused qi-flow status. The old standalone First Breath tab at 5173 was still rendering an older home screen with “Saturday.” Its visible page alone does not prove which server or service-worker cache supplied it. The new suite uses the latest packaged assets at the new subpath and retires old service workers after the history copy.

## 3. Installation and keeping versions clear

The installer puts the active suite at `%USERPROFILE%\Svobodaverse_Local_Suite`, outside OneDrive-managed Documents by default. This keeps a live SQLite database out of a file-sync folder while gathering the current apps in one user-visible folder. Desktop shortcuts provide local and hosted launch doors.

Before replacing known launch commands, it backs them up under `%USERPROFILE%\Svobodaverse_Backups\Local-Suite-DATE-TIME`. Original app source folders and JSON ledgers remain intact. Known HeartStone and First Breath launch commands are redirected to the suite. This does not rewrite arbitrary downloads, every `.cmd` file, unrelated shortcuts or unknown app folders.

Private local environment files, when found in the documented app roots, are copied into the installed suite's private configuration directory. No environment file, API key, private connection or actual journal is included in this release ZIP. Existing connection configuration is referenced or can be renewed using `CONNECT_HOSTED.cmd`.

The launcher identifies known old processes before stopping them. If another process owns 4173 and cannot be identified safely, it explains that the old server window must be closed. It never stops every Node process. No task is added to Windows automatic login startup.

## 4. One database, distinct records

The active database is `data/svobodaverse.sqlite`. SQLite transactions protect complete writes. One stable event ID identifies each active personal session. Revision history preserves prior versions, and import snapshots preserve exact source bytes. This is deliberate recovery history, rather than multiple competing active ledger files.

Personal sessions, completion markers, canonical orientation, body studies and Guide transcripts share the personal namespace. SvobodeX local notes, plans, profiles and hearth cards occupy a separate `family-local` namespace in the same database. Family rows do not enter the personal cloud change stream. Sharing a local origin is not permission to publish personal journals to a family or public surface.

The adapter derives HeartStone's `globalStateId` from the authoritative `ST01`–`ST05` code, while retaining that code. These are compatible projections of one selected state. The selected state is not inferred from mood, anatomy, a ray or an AI reflection.

## 5. Legacy and browser migration

The importer reads complete original JSON files directly. A fixture of 150 sessions demonstrates the difference: the old module returns only 144 through its listing API; this importer retains all 150. It preserves realm/guide fields when present in browser originals, unknown future fields and linked study metadata. It cannot restore metadata already discarded before a source was saved.

The source UUID is used rather than a second `jl_` identity. The old prefixed ID is retained as provenance. Compatible browser originals can enrich a lossy legacy projection when meaningful overlapping fields agree. Different words or states are preserved as competing versions; a newer timestamp alone does not win.

Browser storage belongs to an origin, so 5173's data does not automatically become 4173's data. The one-time copy screen reads the two known practice stores and the known connected-record cache, including queued and competing versions. It sends only these records to the local suite. It leaves old entries in place, waits for both data and the receiving window, and displays a receipt. The localhost and 127.0.0.1 spellings require separate copies if both were used.

An existing 4173 connection cache also needs a backend identity change: a cursor from the old cloud log must not skip a fresh local log. The client preserves its old cache, imports cached/queued/competing records, then resets its cursor for the new suite. A test specifically covers this transition.

New completion markers are idempotent by date/state and do not manufacture full empty sessions. Older ambiguous records with distinct IDs are not silently deleted as duplicates. Missing energy is excluded from averages. New transcript archives are not truncated at the old 12,000-character or 288-record boundaries; already-truncated sources cannot be reconstructed.

## 6. Hosted synchronization and image delivery

Personal records can synchronize outward through the existing private HeartStone connection. Revision checks preserve competing local and hosted edits. The database remains usable offline. Larger records that exceed the hosted record limit remain local with a visible pending status and export access. Authentication expiry pauses synchronization rather than preventing local saves.

Local family notes are **not** automatically merged with hosted SvobodeX's family database. Existing family sign-in, audience controls, online archive and cloud records stay with the hosted edition. This release does not change its hosting audience or claim an authenticated family replication contract has been completed.

Image delivery retains the reviewed-job model. Before claiming work, it verifies the installed studio's expected `/v1/models` contract. An interrupted generation receives a durable marker and is not automatically generated a second time. A completed local result can be retried for delivery without rerendering. Actual image generation was not run in this turn. The studio wrapper has a direct-opening link if the installed generator blocks embedding.

## 7. Guide and memory boundaries

The existing First Breath online Guide implementation is retained behind the shared local ledger adapter. It uses existing private configuration when present. An explicit configured limit is respected; the fallback shared daily request limit is eight. No provider request runs at startup.

Local SvobodeX begins with AI off. Its optional Local Qwen path can call an already installed Ollama model named in configuration. The model name and installation were not guessed, and no model was downloaded. Local Guide conversations are temporary in this release. Existing hosted Guide history remains online. Live Google maps and weather also remain online services; the local Cosmic Earth calculations and texture are bundled.

Saving, synchronization, retrieval, descriptive counts, accepted memory and model training remain separate capabilities. This release consolidates persistence and selected-context retrieval. It does not claim an AI has learned from every record or that saving changes model weights. Generated blessing text remains separate from user-reported mood evidence.

## 8. Four skills and unchanged Body

The build applies Brightfield Visual, Bright and Radiant Svobodaverse, Svobodavibrancy Color Skin and the installed Threefold Trinity/Twelvefold Cosmic Body skill. Form is expressed in stable identities and durable records; motion in clear save/copy feedback and optional services; meaning in source labels, chosen context and user-reviewed conflicts. Power, Wisdom and Love remain intact.

The suite shell uses the Memory Hearth appearance palette as decoration, not a replacement for canonical twelve-ray, meridian or mineral mappings. The registered anatomy, ten original GLB assets, registration data, source checkpoints and surface-review data are unchanged. This turn adds no rigging, movement or new body placements.

## 9. Verification and limits

Fifteen isolated tests pass: actual legacy migration, complete history, stable IDs, metadata retention, compatible enrichment, conflict preservation, atomic rollback, durable restart, missing-value handling, idempotent completion, full transcripts, separate family scope, all app entry assets, GLB byte ranges, host/origin/write protection, family editing, truthful unconfigured AI, export snapshots, outbound replication fixtures, browser-copy timing, image interruption handling and backend cursor adoption.

A production SvobodeX client build succeeds. Original hosted source checkouts remain clean. Source preservation, release file hashes and shell contrast are checked separately in the packaged verification record.

The managed development preview initially lacked the required preview bind setting. Correcting that produced a listening preview, but the browser then blocked the reload under its URL policy. No alternate browser or policy workaround was used. New-suite browser visual acceptance is therefore unverified.

The Windows installer has been reviewed and packaged but was not executed on Boda's computer. Windows process/shortcut/file-picker behavior, actual journal import receipts, live cloud round trips, live studio embedding and generation, GPU appearance, exports and phone/Tailscale access need acceptance after installation. Default binding is loopback; this release does not alter Tailscale, firewall or public access.

**Next concrete acceptance:** install the package; inspect the Suite version/health; copy old browser history and inspect its receipt; make one clearly named test entry in current First Breath and verify it in HeartStone; then verify the existing hosted connection. Keep original sources and backups until that acceptance is complete.

Harmony is never broken, only understood more deeply.
