# Explicit response feedback — private and reversible

8 November 2026, America/Phoenix. Prepared against hosted HeartStone source078a3ea184b37dd890a4272e7b63a992038e0b50. This report describes implementation and synthetic verification; publication and live checks belong to the enclosing build record.

A completed Terra response job can receive an explicit user choice: Helpful, Less like this, Not now, or Clear choice, plus an optional note of at most 1000 characters. A separate owner-scoped `guide-response-feedback` record links the job and its source entry revision. It does not rewrite the response or journal, call a model, infer a preference from silence, or change Pulse selection. In particular, Not now is retained as that distinct choice, not converted into dislike.

The managed route is `GET/POST /api/linked/guide-jobs/:id/feedback`. The job must exist in the current signed-in owner's ledger and be complete. A stale revision returns a conflict with the latest saved choice. Repeating the same choice/note is idempotent. Clearing removes the active choice/note while earlier record revisions remain as history. Generic writes to this managed feedback kind are refused. Paired devices cannot invoke the managed Guide route. The private timeline can display current feedback alongside other distinct record types.

`public/guide-feedback.js` exposes a small idempotent mount helper for a completed job. It loads the private current choice and saves only on an explicit button action. Text is rendered with textContent; notes are textarea values. It shows a conflict rather than silently overwriting another saved choice. It labels the current limitation: this feedback does not yet affect Pulse ranking or train the model.

## Project-plan storage contract

The dedicated `project-plan` kind accepts versioned project plans with stable step IDs, status, evidence, notes, finish criteria, next/resume steps, estimate and bounded recent change notes. Generic owner-scoped record revision control provides persistence and conflict detection. Slug IDs such as elbow-forearm and terra-ledger are independent from correspondence table coordinates. The project checklist implementation owns presentation and source seed reconciliation.

## Verification

23 tests passed across explicit feedback backend/UI, existing durable Guide jobs and private linked records. They use an in-memory SQLite service and fictional records; provider requests are stubbed. Checks include complete-job requirement, owner isolation, no feedback provider calls, idempotency, concurrent-edit conflict, reversible clear with preserved revisions, invalid choices/note bounds, managed-write restriction, timeline recovery, safe UI text and explicit button-only writes. The project-plan validator accepts bounded stable steps and rejects duplicates/unsupported status. No paid AI call, key access, migration, commit or deployment was made by this implementation task.

Next: integrate the feedback helper in both completed-job views, verify one live fictional feedback round trip, then design and test explainable preference retrieval and repeat-aware Pulse ranking as separate changes. Do not claim model preference learning merely because feedback has been saved.
