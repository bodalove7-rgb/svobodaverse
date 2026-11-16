# Durable Guide response jobs — bounded automatic-save foundation

8 November 2026, America/Phoenix. Prepared against hosted HeartStone version49/source88170c0164a7aaf278c6b8f2ce6b1c441aea36d8. This report describes source implementation; see the enclosing build record for publication and live tests.

## Behavior

A signed-in owner may create a response request only for an existing private cloud `first-breath-session`. The server snapshots its sanitized Guide fields and source ID/revision/hash. A stable request identity is derived from that source revision and the explicit mode/history/body-sharing choices. Repeating the same create operation returns the same existing job instead of creating another request. The request and result use the typed `guide-response-job` records in the existing private ledger; no new database table or destructive migration is needed.

`POST /api/linked/guide-jobs` accepts sourceEntryId, mode, includeJournalHistory and includeBodySignal; absent sharing flags are false. `POST /api/linked/guide-jobs/:id/run` atomically moves a queued request to running before contacting the configured Guide. Concurrent run calls, and repeated calls after completion or uncertainty, return the existing state and do not issue another provider request. `GET /api/linked/guide-jobs/:id` recovers state and any completed text. Results retain the actual selected history source metadata. Original journal text, source form and local Triune Blessing are not changed.

These endpoints require the signed-in browser; paired laptop devices cannot initiate jobs. Another owner cannot read or start the job. Direct general record writes to this managed kind are refused. The timeline can read the new type; the old laptop change feed continues excluding hosted-only records.

## Interruption boundaries

Processing uses a durable claim and its own provider timeout rather than the browser caller's cancellation signal. The hosting environment may still terminate interrupted work. A failed run becomes uncertain, and a running claim older than 130 seconds becomes uncertain when its status is checked. There is no automatic paid retry or retry endpoint in this increment; the message warns that a provider request might have been charged. A missing configured key leaves the request queued and returns a setup error before a provider call.

This is request/result orchestration for an explicitly chosen automatic-after-save browser action, not an autonomous scheduler. It does not promise that work survives every closed-tab or server restart case. The frontend must display status and use status recovery, not silently resubmit. Preference learning, repeat-aware Pulse selection, full source retrieval and SvobodeX cross-origin ledger integration remain separate open work. The job stores its response in the shared typed ledger; it is not automatically duplicated into the legacy Guide transcript archive.

## Verification

`node --test tests/guide-jobs.test.mjs tests/journal-context.test.mjs tests/linked.test.mjs` passed 19 tests. They exercise actual SQLite service code with fictional records and a stubbed provider: saved-entry prerequisite, owner isolation, source snapshots, revision-aware identities, omitted body/source-form data, concurrent claims, one provider call, completed-result recovery, missing key, interrupted and stale-running uncertainty, no silent retry, unchanged original entries, and existing ledger/connector behavior. No live AI call, key read/write, personal-record test, commit or deployment was performed by this implementation task.
