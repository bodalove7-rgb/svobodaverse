# Clock context and Boda Vibe memory — P27

Date: 9 November 2026, America/Phoenix (executor 10 November UTC).
Opening hosted source: f1442289f3f4fc7931557e4a708a6637b3af05df.
Role: SvoArchitect implementation with BodaLantern/root integration. This report records source implementation and fixtures; parent release report owns actual publication and browser acceptance.

## Problem and finite increment

Boda wants the same Qi/Cosmic context visible around the apps and retained with the event that produced a journal/chat response. Displaying a clock alone does not save its state. Recalculating an old journal at response-processing time would attach today's channel to older words. A symbolic aura also needs a retained, inspectable rendering receipt rather than an AI assertion about Boda's health or inner state.

This increment adds one portable pure clock calculation, pins that calculation on hosted journal-response jobs and new chat turns, supplies the same receipt to Svobo-Guide, and allows deliberately kept Boda Vibe snapshots to enter bounded owner-private Guide retrieval. It preserves original journal JSON and existing journal identities/hashes. It does not claim all four independently hosted apps now share one database, automatic OneDrive ingestion, a measured aura or completion of the elbow study.

## Architecture and exact contracts

`public/svobo-clock-context.mjs` exports `clockContext(value, {dailyHours, eventSource})`, `journalClockContext(payload, recordedAt)`, `CLOCK_CONTEXT_VERSION` and a short orientation boundary. Current contract/version: `svobodaverse-clock-context/1`, `svobodaverse-clock-context/2026-11-09.1`. The pure module has no DOM, storage, network or paid requests, and can be imported by the mini clock as well as Worker code.

The context contains an ISO `eventAt`, `America/Phoenix`, an event-time basis, current TCM Qi channel/element and start/end interval, and four separate Cosmic layers: annual age line/twelve-year turn; decade line in the original first-120-year teaching diagram; birthday month/yearly quadrant; and personal daily slot. All intervals are start-inclusive and end-exclusive. Personal daily period is 24 hours by default and respects an explicitly supplied saved journal reflection's 12-hour choice.

The Cosmic calculations reproduce the current `cosmic_time_layers.js` algorithm: fixed Phoenix MST birth anchor 18 January 1984 at 6:06 AM, calendar month anniversaries rather than fixed 30-day months, and no invented decade doctrine at or beyond age 120. The Qi sequence reproduces `app.js`/`data.js`: Gallbladder at 11 PM–1 AM, then Liver, Lung, Large Intestine, Stomach, Spleen, Heart, Small Intestine, Bladder, Kidney, Pericardium and Triple Burner, in two-hour windows. Kidney remains Water. No five-phase clock element is silently substituted for a Cosmic four-element quadrant.

Journal-response job creation derives its clock from the exact saved source entry's `createdAt`/`created_at`; when neither is usable, it uses a clearly labeled ledger-record timestamp. The job stores the receipt alongside its existing exact `sourceEntry` kind/id/revision/hash. Processing and GET recovery preserve it. A legacy queued job without a receipt can calculate from its **exact original source revision and hash**, never from a later edited journal or the current processing time. If that original cannot be established, its historical receipt stays null.

New chat turns pin their clock to the server-generated queued `createdAt`. The same receipt accompanies the provider context, saved record and public recovery view. Same-thread replay retains available dated clock receipts. Duplicate requests recover their original turn and do not generate a new clock or paid call. Manual unsaved Guide requests use request-received time, clearly labeled separately from durable journal event context.

`event_clock_context` is supplied in the Guide input and a validator-oriented instruction explains its boundaries. Original journals are not rewritten. The existing selected Ascension reflection and its manually selected study-date snapshot remain distinct; the new receipt is the calendar at the event's recorded time.

## Boda Vibe retention and retrieval

The existing owner-private `field-lens-study` route supports an optional `bodaVibe` payload using the root's `svobodaverse-boda-vibe/1` contract and `boda-vibe/2026-11-09.1` rules. Validation requires a dated symbolic-reflection classification, exact source revision/hash references, bounded five-element scores, bounded literal lexicon matches, optional lexicon SHA-256, valid named-region IDs, bounded renderer values, and uniform/unlocated spatial rendering with fixed evenness. It does not accept a health/diagnosis classification, invented spatial imbalance or altered clock math. An optional `withdrawn` flag is preserved.

Before accepting a new kept snapshot, the server verifies every source reference within the authenticated owner's ledger at its exact revision/hash. A supplied event time must agree with the referenced saved source's event time when known. This verifies source identity and calendar arithmetic. Client-authored signal/renderer receipts are still quoted generated app data; this increment does not claim a second independent server execution of the whole Field Lens algorithm.

On a Guide request, `boda_vibe_memory` searches at most the latest **20** owner-private Vibe study identities and supplies at most **three** valid, non-withdrawn snapshots. Each supplied snapshot includes up to eight source references and ten literal matches per source, source dates, clocks, selected rules/profile/lexicon version, aggregate element weights and an explicit generated/unconfirmed classification. This bounded query avoids loading 500 potentially 64 KB snapshots into a Worker. Latest withdrawn versions are omitted rather than resurrecting old kept revisions. Coverage states this limited scope; it does not pretend to scan every saved snapshot.

No raw private journal is duplicated by the Vibe projection. Original words, generated replies, calculated calendar context, personal meaning and retained renderings remain separate. The rendering is not a felt-state report, spiritual grade, medical assessment, treatment instruction or measured aura. Missing matched words remain unknown; a clock channel is calendar context rather than evidence of an emotional or bodily condition.

## Single-question navigation

Completed and partial saved Guide turn cards now offer `View Boda Vibe for this question`. The link carries the exact turn kind/id/revision/hash and opens the Body Vibe view independently. The root-owned view previews the original saved question, with a deliberate Keep action for retention. This link itself makes no new AI request, creates no journal, and does not treat generated reply text as a separate Boda observation. Turn cards also expose Event clocks and kept Vibe memory receipts for inspection.

## Source inspection finding

The screenshot's 18:13 Phoenix Qi clock and a personal daily Line 5 card need not be the same instant. The full Cosmic page can retain a chosen study date while its follow-now control is off. The existing calculation at 18:13 MST gives personal daily Line 6 because Line 5 ended at 18:06. The new live mini display uses actual now, while a saved event uses its own timestamp. This is explicit date provenance rather than a forced reconciliation of two independent UI states.

## Validation

New tests:

- `tests/clock-ledger-p27.test.mjs`: five tests. Exact old-engine parity across birth, annual/month boundaries, 12-/24-hour periods and age 120; Qi midnight/hour boundary checks; original journal event dates; durable job source preservation and owner isolation; chat duplicate recovery and paid-call suppression.
- `tests/boda-vibe-memory-p27.test.mjs`: three tests. Symbolic schema and bounds; invalid altered Qi arithmetic/diagnostic labels rejected; withdrawal and bounded original-signal projection; real in-memory D1-compatible source ownership/revision/hash checks; provider-context inclusion and no other-owner exposure.

Combined relevant run: **34 passed, 0 failed** across those two plus `guide-jobs`, `terra-chat`, `svobo-guide-integration-p26` and `ascension-terra-context`. Syntax checks passed for the new clock module and backend modules. Fixtures use fictional records and stub the provider; they are not paid live calls, browser observations or a four-app production acceptance result. Root is responsible for the real Guide consultation and the final native private deployment.

## Completion plan and next gates

1. Shared deterministic clock contract and exact parity: source complete.
2. Journal job and chat event-time retention, owner isolation and duplicate safety: source/fixture complete.
3. Kept Vibe schema, source ownership verification, bounded recall and withdrawal: source/fixture complete.
4. Root/Builder mini-clock and Body Vibe integration: integration owner verifies with this contract.
5. Live Guide consultation, saved receipt and original-question Vibe link: parent release verifies.
6. Cross-app finish line: individually accept HeartStone, hosted standalone First Breath, Image Resonance and the separate SvobodeX adapter. Do not mark this closed from shared hosted source alone.
7. Next useful increment: show a source-date warning when a journal's manually chosen study date differs from its event time; provide a user-visible daily-period preference across each app; add paginated snapshot-history navigation if Boda outgrows the latest-20 recall window. None requires changing spiritual canon or rewriting old entries.

## SvoArchitect perspective

A folder address is a useful orientation pointer, but the Guide needs a readable, versioned retrieval path to learn from its contents. The same principle now applies to clocks: a display only becomes reliable memory when it has a dated receipt tied to an exact source event. We have implemented that receipt and a separate generated-snapshot memory channel while preserving original journals. The finish line remains an accepted four-app loop, with each app's actual access and behavior verified rather than inferred from one hosted integration.
