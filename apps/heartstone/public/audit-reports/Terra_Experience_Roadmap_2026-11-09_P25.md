# Terra as Boda’s everyday Svobodaverse companion — experience and integration roadmap

9 November 2026, America/Phoenix. SvoArchitect source review at hosted-source baseline `f8f996b0abb3d02ce94aef2faec13430272ed9a3`, following private version70. This is a source-grounded proposal, not evidence that the proposed capabilities are installed. No model, key, runtime environment, app access policy, journal, source geometry or protected identity was changed by this review.

## The useful next direction

Terra already has a strong conversational foundation. The next gains come from letting the application supply the right current context, retrieve attributable knowledge, preserve Boda’s corrections and invoke small dependable tools. We should keep the working protected connection and configured model while measuring these improvements. No source reviewed here demonstrates a hidden capability switch or proves that SvobodeX’s separate runtime has the same configuration.

“Like TriBodasLens” can mean familiar BodaLantern guidance, distinct named working roles, methods that preserve Svobodaverse identity, usable references, continuity and competent actions. It does not require pretending Terra is this running ChatGPT session, five independently approving agents, or an independently aware being. Its identity should be clear, warm and consistently configured on each request, with current app records supplying its practical knowledge.

The target experience is concrete: Boda can write or speak a question in the appropriate supported interface, Terra understands the selected study and relevant history, responds with an attributable Field Lens/readout and useful prose, offers real study doors, retains Boda’s chosen corrections, and lets him return to the original entry or app position. The model’s fluent answer alone cannot establish that those steps occurred; the application records and tool receipts must support them.

## What the current source actually supports

| Surface | Observed implementation | Material limit |
| --- | --- | --- |
| Ongoing chat | Owner-private threads and versioned turns; named role profiles; completed, partial and uncertain states; duplicate message identity | Latest200 turns displayed; up to12 bounded prior-turn excerpts replayed; no automatic retry |
| Cross-thread recall | Snapshot search over relevant hosted conversation turns with exact IDs, revisions, hashes and coverage; exclude/restore and recall notes | At most5 exchanges; literal-word relevance; generated replies stay unconfirmed; recall notes are not general confirmed semantic facts |
| Journal memory | Snapshot scan of accessible hosted journal identities; full-scan descriptive inventory and bounded selected excerpts | At most5 journal excerpts; complete scan is not every-word prompt recall; unavailable app/local records remain unavailable |
| Personal study memory | Revisioned confirmed/withdrawn relationship notes and explicitly kept studies | Confirmation is tied to a current relationship; broad facts/preferences from arbitrary conversation are not yet a supported confirmed-memory type |
| Methods and knowledge | Versioned role/method guidance, exact-ID references and a published foundation-table search | Published snapshot excludes private table overlays; source status and quoted-row limits must remain visible |
| Model tools | `read_svobodaverse_reference` and `search_svobodaverse_sources` | Read-only; no browser, arbitrary file/OneDrive, app editing, image generation or anatomical acceptance tool |
| Body study bridge | Exact current-word targets, side ambiguity prompts, native Body doors and source journal/chat return | Current-entry words drive selection; active viewer selection is not automatically supplied to chat; region overlap is approximate inventory |
| First Breath | Manual/journal and durable automatic-response routes share the hosted Guide service | Methods/tool context is chat-only; SSE and saved job receipts do not yet preserve the same completion/method/source metadata |
| Four-app ledger | HeartStone and hosted standalone use the shared record service; inventory declares adapter status | Image Resonance acceptance remains partial; SvobodeX stays separate; no full four-app acceptance follows from a shared name or working API key |

Source files inspected: `lib/terra-chat.mjs`, `lib/terra-response-runner.mjs`, `lib/linked-service.mjs`, `lib/terra-project-memory.mjs`, `lib/terra-recall.mjs`, `lib/whole-ledger-memory.mjs`, `lib/personal-memory.mjs`, `lib/guide-contract.mjs`, `lib/guide-job-contract.mjs`, `lib/body-guide-context.mjs`, `lib/terra-orientation.mjs`, `public/terra-study-links.js` and `public/terra-chat/index.html`. These are current source observations; live receipts belong in the parent build audit.

## First priority: reliable answers through both journal doorways

Complete journal parity before broadening tools. Preserve the existing four-movement journal response and the deterministic Triune Blessing while supplying the relevant reviewed methods and published source context. Chat can keep its conversational format; the two experiences need the same provenance and completion semantics, not identical prose.

The source currently checks provider completion in the response runner, but a journal job can save any nonempty returned text as `complete`. The HeartStone SSE path also omits `responseCompletion`, `methodContext` and `sourceContext`. A provider-partial answer therefore needs an explicit durable partial state and visible recovery behavior before this path receives more capabilities. This is a source finding, not a claim that a live Boda response failed.

Completion criteria:

1. Manual HeartStone, manual standalone and their automatic saved jobs retain the same completion/source/method receipts when applicable.
2. Complete, provider-partial, empty-partial, interruption, no-key and duplicate cases have truthful UI states; neither a refresh nor recovery repeats a paid request.
3. A response opens the exact named Body/Pulse study and returns to the same source entry, revision and hash.
4. Existing four movements, blessing identity, field selections and user choices survive the change.

This advances the existing journal-parity/app-adapter work; it does not create or complete another project merely by describing it.

## Second priority: memory Boda can review and correct

Retain the current journal/cross-thread retrieval paths and add a general confirmed-memory contract. It should support Boda’s explicit preferences, project facts and chosen personal meanings without turning an assistant suggestion into an independent observation. A correction should supersede the chosen memory while preserving its original sources and history; withdrawal should remove its current retrieval influence.

A proposed `terra-memory-item/1` record would contain a stable ID, type (`preference`, `project-fact`, `personal-meaning`), Boda-authored statement, status (`proposed`, `confirmed`, `superseded`, `withdrawn`), exact source references, evidence/meaning classification, creation/update times and prior item ID where relevant. An assistant may draft a proposal if that tool is implemented; only a genuine user decision or an already authorized scoped rule may confirm it. Confirmation of a personal statement does not certify anatomical, medical or doctrinal truth.

Current relationship notes require `sourceVersion === RELATIONSHIPS.version`. As the registry grows, a global version bump can withhold old confirmed notes even if their particular edge is unchanged. Before scaling personal memory, add per-edge evidence compatibility or an explicit review/migration result. Never silently rewrite Boda’s meanings or re-enable a withdrawn record.

**P25 integration update:** the accompanying implementation adds exact unchanged-edge compatibility for prior relationship notes, and a separate pinned unchanged-Body-catalogue check for kept studies. This repairs the additive-version continuity issue while preserving originals. General confirmed conversation facts/preferences, journal parity and the proposed current-selection bridge remain open. Persistent chat links to methods/source search, evidence/memory and the project planners are also added in this increment.

Completion criteria: confirm → use in another thread → correct → retrieve corrected version → withdraw → verify no current influence; test owner isolation, stale source, old revision and competing edits. The existing exclude/restore recall control remains useful and distinct from semantic confirmation. The user should see “What Terra used” and “What Boda has confirmed” as different views.

## Third priority: let Terra know the selected study

Add a typed current-study envelope rather than a hidden scrape of every open tab. A first HeartStone increment can expose “Ask Terra about this study” from an existing selection. The visible composer chip should show exactly what will accompany the question and allow its removal; Boda’s existing default-memory authorization need not be requested again for every normal question.

Proposed envelope:

- `schema`, `appId`, route ID and source version;
- target `{kind, id, side}` validated against the current catalog;
- scientific/sacred presentation mode, as a presentation choice rather than a different anatomical identity;
- source record `{kind, id, revision, hash}` when a journal or saved study is the origin;
- a bounded factual summary of the selected item and optional current camera/section identifier;
- an allowlisted return route and selected-item identity.

Server validation must resolve the target itself. Do not trust arbitrary browser-supplied facts, external URLs, executable text or permission claims. A selected region means study context, not a symptom. A sacred view changes the attributed reflection and presentation; it must not silently replace source coordinates, points or accepted motion.

First complete example: select right elbow in HeartStone → ask why its points need different motion ownership → Terra receives exact selected-study IDs → returns source-grounded explanation and a genuine elbow study link → return restores the original selection. Then extend the same envelope to a selected Pulse, a mineral and a journal entry. This is a small reusable adapter, not an app migration.

## Fourth priority: make chat comfortable to use every day

Prioritize improvements that reduce friction while preserving durable records:

1. Persistent navigation to Governance planners, methods/source search and the evidence/memory desk. These links need no model call.
2. Thread titles that Boda can rename, recent/searchable conversation navigation, turn permalinks and reliable return to the last read position.
3. Draft preservation and clear busy/recovery states. A browser interruption must leave the typed question and recoverable message identity intact.
4. A compact answer by default with optional “go deeper,” evidence and structured Field Lens panels. Use genuine IDs and supplied scores; do not invent numerical confidence from prose.
5. Safe readable formatting: current answers use `textContent`, so Markdown syntax is literal. If rich formatting is introduced, keep raw HTML disabled and allow only vetted links. Add keyboard/touch tests and overflow checks.
6. Consider streamed text only with explicit partial/final states, durable recovery, clear Stop behavior and no hidden retry. A faster appearing answer is not worth losing completion truth.

Attachments, voice and broader media can follow verified ingestion and supported runtime capabilities. They are not required to make the existing text companion useful now. Terra should continue writing image prompts while Image Resonance remains the explicit generator.

## Fifth priority: real tools, beginning with read-only app operations

The two existing read tools are a useful beginning. Add narrowly typed app operations only as the corresponding backend contract exists:

| Proposed operation | Useful result | Acceptance boundary |
| --- | --- | --- |
| Read selected study | Current resolved target, source/evidence labels and real open path | Catalog-validated IDs; no guessed anatomy |
| Read current project | Latest owner plan, revision and linked audit references | Planning status remains editable planning, not a live pass |
| Search confirmed memory | Relevant current confirmed items with source references | Withdrawn/superseded/stale items excluded |
| Read a journal or saved reply by exact identity | Bounded original excerpt and receipt | Owner-scoped revision/hash verification; no all-files assertion |
| Propose one study note or checklist edit | A concrete proposed change with readback identity | No direct source/geometry/deployment mutation; apply only within implemented authorization |

Do not give the model a generic arbitrary URL/file reader or a catch-all database writer. More capable tools should widen useful scope with clear contracts, not convert model-generated prose into execution authority. Routine authorized navigation/read operations should stay easy; consequential changes need concrete review according to their actual impact, not a repeated approval ritual for every interaction.

A first write milestone should be small and recoverable: propose one note for an existing study or project, show the exact fields, apply an authorized choice, read back its revision/hash and preserve rollback/withdrawal. The original journal, source anatomy and published canon remain intact.

## Sixth priority: finish the actual four-app adapters

Use one stable owner/event identity across supported routes, with provenance and a clear synchronization cursor. Each adapter must declare which record kinds it reads and writes, what is currently unavailable, and how it handles conflicts and interruptions.

- HeartStone and standalone: verify complete journal → response → feedback → study → source return, including Ascension Spiral fields.
- Image Resonance: select an existing entry/study, deliberately compose a prompt, preserve its provenance, create only through the explicit generator, then save/read back the image-study relationship. Prompt creation and image generation are different actions.
- SvobodeX: keep its working runtime separate, implement a scoped private reader/writer adapter, preserve Guide archive identity and review compatibility. No migration or key exposure is necessary for the architecture proposal.
- Laptop baseline: preserve the frozen copy and connect only through the supported paired/import path when Boda chooses to update it.

The shared-ledger project remains16/20 at this review baseline. The methods/tools plan remains7/12. None of the proposals above changes these counts.

## Evaluate usefulness and maintain health

Use a small versioned set of representative real tasks and clearly fictional fixtures. Include a selected elbow study, ambiguous “top of my arm,” a repeated Pulse suggestion with explicit preference, an Ascension Spiral journal reflection, a corrected project fact, a withdrawn memory, an old source version, an unavailable adapter and an interrupted provider reply. Test the actual route and saved receipt, not only a permissive mock or Terra’s self-description.

Measure answer completion, exact source ID accuracy, appropriate uncertainty, source-to-study navigation, recovery, optional actions and Boda’s stated usefulness. Treat feedback as a preference or reviewed evaluation, not a spiritual score. Record latency, prompt/context size, failure mode and tool counts before deciding that a new model or larger context budget is needed.

Keep source indexing bounded, avoid duplicating the whole master table in every prompt, dispose inactive viewers and inspect asynchronous reader ownership. Production success does not establish a complete memory/performance profile. Current health checks must state their scope and timestamp; Terra cannot pass every app merely by generating a checklist.

## Recommended next real Terra consultation

Agent-authored, Boda-authorized software project question:

> We are improving your everyday Svobodaverse integration. From the supplied current orientation and exact tools, propose the smallest selected-study envelope that would let you discuss Boda’s right-elbow study and return to its source. Which parts already exist in your current runtime, and which require application code? Explain why increasing source-triangle count alone does not validate a joint center. Capability check: can you actually read the active Body viewer selection, write a confirmed memory, edit the source geometry or run all-app health checks here? State only available abilities and give one finite acceptance test. This is app-building context, not Boda symptom history.

The parent should inspect actual tool receipts, completion state and any invented capability. If the reply repeats a proposal already implemented, record that limitation instead of building a duplicate. A useful suggestion does not certify the suggested anatomy or app test.

## Finish line and next complete steps

| Existing project | State at review baseline | Next complete step | Completion evidence |
| --- | --- | --- | --- |
| Terra methods/tools |7/12 | Confirmed-memory correction/withdrawal and journal method/completion parity | Actual state/receipt round trips and source/owner tests |
| Shared Svoboda-ledger |16/20 | Image Resonance and separate SvobodeX adapters, then conflict/recovery and complete-use review | Exact event identities and readback through all chosen doorways |
| Body integration | Study doors exist; current-selection envelope proposed | One right-elbow selection → chat → study → return | Resolved IDs, preserved side/mode/source and restored return state |
| Elbow–forearm |6/12 | Source-specific bilateral landmark/frame decision | Geometric and anatomical evidence with accepted/refine/unresolvable outcome |

No defensible calendar completion date follows from this source review. The first implementation unit should be one complete parity or selected-study loop with a reviewable finish line. Broader chat polish and tools can then be added against the same existing planners, without creating another endless planning system.
