# Journal response context — bounded ledger memory

7 November 2026, America/Phoenix. Source implementation prepared for HeartStone's existing private Guide endpoint. It supports Boda's intended workflow: save a First Breath entry, optionally ask Terra for a supplementary reflective response, and let that request include selected prior ledger entries. The deterministic Triune Blessing remains separate and unchanged.

## Implemented server contract

`POST /api/first-breath-guide` accepts explicit `includeJournalHistory: true` and optional `sourceEntryId`. Default requests include no journal history. The server reads the latest revisions of at most 500 journal-session records for the authenticated owner and selects at most five projected entries by shared recorded words/state, then recency. Future and invalid dates are excluded, and a supplied source entry ID is excluded. This is deterministic retrieval, not learned preferences or comprehensive recall.

The projection includes bounded journal prose, recorded state, tags and energy, the original timestamp and record ID/revision. It omits unknown extension metadata, whole source forms, transcripts and other record types. Prior body-signal fields are included only with the existing explicit body-signal choice. Missing energy remains null. Record provenance returned to the same owner is sufficient to explain which prior entries supplied the context. No history records are rewritten by a Guide request.

JSON responses retain `text` and add `journalHistory` with enabled/count/source identities. HeartStone's SSE response adds the same metadata to its existing meta event. The model instructions identify supplied history as private application data, preserve quoted-data boundaries, and prohibit claiming complete recall, trained preferences or a saved memory just from the request. No web-search tool is enabled on this Guide path.

## Verification and limitations

22 tests passed across `journal-context.test.mjs`, `linked.test.mjs` and `daily-metadata.test.mjs`. Synthetic SQLite records and a stubbed API request test owner isolation, latest revisions, default-off behavior, current/future/invalid exclusions, bounded projection, body-field exclusion and JSON/SSE compatibility. No personal journal data or live paid model call was used.

The live HeartStone Connections review reported key setup pending; SvobodeX has a separate working Guide configuration. This increment does not copy that credential, establish a shared provider, or prove that a live Terra response can be generated in HeartStone. It also does not implement an unattended background job, cross-app SvobodeX adapter, learned preferences, feedback-driven Pulse ranking or automatic retry. Frontend selection, entry save and successful cloud sync must remain explicit and independently reported. The local First Breath blessing is preserved if online reflection fails.
