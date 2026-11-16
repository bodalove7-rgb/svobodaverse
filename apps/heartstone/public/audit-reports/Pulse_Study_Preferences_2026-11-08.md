# Pulse study preferences and optional Terra context

8 November 2026 · hosted HeartStone source increment from 553e271eaa5281ab5e293af026857f0b3209f3e9. Implementation and automated checks; publication and live observations belong to the enclosing build record.

## Exact identities and content readiness

The generated server catalog joins all 78 current `public/correspondence/pulses.json` rows to the 7 November Pulse census by exact trusted ID, title and category pair. No numeric fragment, prototype Pulse ID or color is used as an identity join. The generator refuses mismatches, duplicates or an unexpected census. Study suggestions currently use only the 21 chapters whose authored prose is present in that reviewed baseline. This does not promote new review drafts, increase the completed census, independently validate the prose, or turn research projection records into treatment recommendations. The existing Field Lens adapter and research projection eligibility rules remain unchanged.

## Separate explicit feedback

Guide-response feedback remains a judgment about a response. It is never treated as a like/dislike of an individual Pulse. The new owner-private Pulse study choices name the exact trusted Pulse ID: Helpful, Less like this, Not now or Clear choice, with an optional note. Managed routes enforce the registry, bounds, same-origin writes, owner identity, conflict revisions and duplicate protection. Clear removes the current effect and note while retaining previous record revisions. A separate current-choice list includes excluded/deferred studies so they remain reviewable and clearable.

Offered and opened records are neutral study events. They do not imply liking, acceptance, illness, a recorded emotion or a belief. Their server timestamps are private; stable event IDs make retries idempotent and refuse a different action under the same ID. The laptop 0.34 feed does not acquire these hosted-only record types.

## Explainable deterministic selection

Selection is read-only until a distinct feedback/event action. Its `usePreferences` and `useRecent` inputs default to false and require strict true. The query is limited to 12,000 characters; only literal title/domain/overview token matches enter the candidate pool. A title token contributes 8, otherwise a domain-pair token 3, otherwise an overview token 1. Matching terms and each adjustment are returned.

Helpful adds 3. Less like this excludes that study until changed or cleared. Not now defers it for seven days from its saved timestamp, then becomes neutral. To renew an unchanged expired Not now choice, clear it and select Not now again. Over the last 14 days, recorded offers subtract 1 each up to 3, while opens subtract 2 each up to 6. These bounded variety adjustments are not dislike signals. Future/invalid timestamps are ignored. Each memory kind reads at most the 500 most recently saved current records, so counts are explicitly bounded rather than claims of complete lifetime history.

There is no unrelated backfill when a query has no authored match or every match is explicitly excluded/deferred. The response supplies matching/excluded counts, exact reasons and an empty-state explanation. A deterministic title/domain/overview retrieval rule is not semantic understanding, a clinical recommendation, a spiritual measurement or a trained preference model. Matching and feedback do not change protected Pulse content, IDs, waves or blessing rankings.

## Optional Terra request context

A separate `includePulseStudy` request choice defaults to false. When explicitly enabled, the server applies the same rule to the current shared journal's sanitized main event, need/prayer and reflection. Body-signal text is included only when the separate `includeBodySignal` choice is also true. It reads current-owner explicit Pulse choices/recent neutral events and supplies at most three exact titles, pairs, IDs, source-status labels and reasons to Terra. Private preference notes and chapter prose are not sent. Past journal retrieval remains a separate choice.

The Guide instructions identify these as optional study doorways, forbid invented chapter contents/quotations/clinical or chakra associations, preserve source-to-verify wording and prohibit changing the deterministic Triune Blessing. The application retains context; neither this ranking nor an API call trains model weights. No neutral offer/open event is inferred from supplying metadata to the model. The completed durable job saves its exact returned study selection for later review and recovery. False/omitted settings retain previous job identity; enabling the choice makes a distinct request.

## API contract

- `POST /api/linked/pulse-study/rank`: `{query, limit?, usePreferences?, useRecent?}`. Returns candidates, term/reason weights, policy, source date, scope, counts/exclusions and empty reason. No provider call or record write.
- `GET /api/linked/pulse-study/preferences`: current explicit private choices with trusted titles/pairs and revisions, including Clear.
- `GET /api/linked/pulse-study/preference/:trustedId`: current choice or null, plus revision.
- `POST /api/linked/pulse-study/preference/:trustedId`: `{choice, note?, baseRevision}`; conflict/readback and reversible current choice.
- `POST /api/linked/pulse-study/event`: `{id, pulseId, eventType:"offered"|"opened"}`; server timestamp and immutable idempotent action.
- Direct Guide and durable job requests accept optional `includePulseStudy:true`. Direct JSON/SSE metadata and completed saved jobs expose `pulseStudy`.

## Verification

Twelve new backend tests cover exact registry/census, authored-content filtering, strict opt-in, helpful/exclude/defer/clear behavior, temporal boundaries, neutral deduplicated repetition, empty alternatives, owner isolation, conflict/idempotency/history, unknown/prototype identity rejection, cross-origin rejection, managed writes, no model call during ranking/feedback, no write during ranking, model payload boundaries, separate body sharing and durable job recovery. Combined with existing Guide job/feedback/linked-record checks, 33 backend tests pass. Model payload tests use a stub provider; no real key or paid request is used by these tests. Browser/UI validation and real Terra request validation remain separate observations to be recorded by the enclosing release audit.
