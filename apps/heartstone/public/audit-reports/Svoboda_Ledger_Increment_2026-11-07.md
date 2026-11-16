# Svoboda-ledger: one private reader and movement observations

7 November 2026, America/Phoenix. Source reviewed: hosted HeartStone Site v38, commit `3cc7b272175fe2cd8d51e14c592526d4d16bfe7f`. Implementation and isolated tests; publication and live verification belong to the owning build.

## Current architecture and gap

HeartStone and hosted First Breath already send journey records through the versioned linked-record service. The stored identity is owner + record kind + record ID, with revisions and conflict handling. Body studies, images and Field Lens studies have separate record kinds. Existing Connections displayed several of these as separate lists; journal entries did not have a common private reader alongside them.

The new Svoboda-ledger section in Connections is a reader of existing private cloud records. It is loaded only when expanded and supports filters for journal entries, journey completions, Guide transcripts, body studies, image studies, Field Lens studies and movement observations. These types retain their separate identities. It does not fabricate one event from several records or infer a relationship merely because dates, words or colors match.

## Implemented reader

`GET /api/linked/timeline` is restricted to the authenticated browser owner. It excludes the paired laptop endpoint and excludes Matrix/correspondence sheet and canonical configuration records. Page size defaults to 12 and is bounded to 25.

Rows use each typed identity's latest revision at a fixed saved-change snapshot. Stable `snapshot` and `before` cursors avoid shifting earlier pages when a record is edited while browsing. Ordering is explicitly latest saved change, not the date of the original journal event. Refresh starts a new snapshot. It is read-only and does not modify a journal, call a Guide or begin an image job.

The browser keeps previously displayed records after a failed refresh and provides a retry. Original saved payloads can be inspected without normalization. Existing saved Body studies can restore their source, selection, side and viewing controls through the existing Body restore path. Movement records only link to the Body reference; they do not claim to restore a lab session. Kept image rows link to their owner-protected image.

## Explicit movement observations

The forearm lab may explicitly call `SVO_LINKED.saveMovementStudy` with a `svobodaverse-movement-study/1` payload. It uses the existing durable queue and revision conflict machinery. The UI receives true only when no queued or conflicted copy remains; an offline result is unconfirmed, with the queued record retained. A movement observation never becomes a journal session automatically.

The record preserves source version and commit, left/right side, authored observation and a source-bound lab snapshot. The contract checks the 0–70 degree elbow setting, ±60 degree forearm trial, finite vector data, a 5–500 mm candidate-axis span, nested source identity, assessment endpoint/axis/length consistency and the exact generated `geometric-check-only; anatomical-landmarks-unvalidated` status. It requires an explicit unvalidated anatomical-axis flag and the soft-tissue model description. These checks establish software consistency, not physiological accuracy. The existing laptop change-feed whitelist is unchanged, so movement observations are browser-hosted records for now.

## Tests and limits

The combined linked-service and client suite passed 20 tests after adding the reader and movement save. Tests exercise the real hosted service with isolated SQLite-backed fixtures and the browser client with isolated IndexedDB. They cover owner isolation, blocked paired-laptop reader access, full unknown journal metadata preservation through the hosted writer/reader, stable pagination during revisions, typed filtering, malformed movement records, offline waiting, lazy loading, refresh failure, explicit saved Body selection restoration and no automatic Guide/image calls. Contract strengthening for nested source/axis checks was followed by a passing 14-test service rerun. The mounted lab producer with actual decoded bone geometry also passed the real server record validator in the integrated control regression. The final combined source/client/body/audit run passed 45 tests.

The actual Daily Breath normalizer still reconstructs a defined subset of fields and defaults absent/invalid energy to five. The standalone writer is bundled separately. The hosted writer/reader metadata test does not prove those normalizers preserve all metadata. No existing entries were migrated, rewritten or reclassified. This increment does not establish four-app parity, laptop synchronization, shared AI memory or automatic journal-to-body correspondence.

## Next complete increment

1. Test one explicitly identified fixture entry through the actual Daily Breath and standalone writers, recording exact original words, selected tags, realm, optional energy and generated response fields.
2. Define a lossless canonical envelope plus named legacy projections before repairing normalization. Preserve source entry IDs and unknown metadata instead of silently reconstructing old records.
3. Add explicit source-entry references when Boda elects to connect a Body or movement study to that entry. A saved study and its original journal remain separately inspectable.
4. Verify cloud save/read/edit/conflict and return behavior in the hosted apps, then separately test the unchanged paired laptop contract. SvobodeX app-facing integration remains parked.

## Hosted verification

A technical forearm observation at 45° elbow flexion and 30° candidate rotation was saved from the actual lab, then read through the movement filter in HeartStone and hosted standalone First Breath. Its own note explicitly identifies software verification rather than a personal symptom. This checks one real hosted save/read route; it does not validate journal normalization or four-app/laptop parity. The paired-laptop status reported two unresolved competing edits, left preserved for separate review.
