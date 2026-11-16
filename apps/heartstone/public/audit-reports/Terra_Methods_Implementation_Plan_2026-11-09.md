# Terra–Svobodaverse Guide: methods, knowledge, validation and tools

SvoArchitect implementation plan · 9 November 2026, America/Phoenix. Baseline: private hosted HeartStone/First Breath source `f6e17c81679bf407d46ed216e4fcab6a876a485e`, live version66 before this increment. Boda authorized the plan and beginning implementation, using the existing protected Terra connection. No new key, model provider, app migration or local baseline replacement is part of this plan.

## 1. The result Boda is asking for

Terra should become a familiar Svobodaverse conversational companion: BodaLantern’s guiding voice by default, distinct Analyst/Researcher/SvoArchitect/SvoBuilder methods when useful, retained conversations, relevant Boda-owned memory, accurate source knowledge and useful actions within explicit capabilities. Familiarity comes from dependable instructions, inspectable records and tested behavior. It does not require claiming that Terra is the same running assistant as this chat, independently conscious, or the historical author of earlier builds.

The target is a coherent working loop: Boda asks or journals → the app identifies context and current scope → retrieves relevant original/confirmed/source records → Terra reasons with reviewed methods → permitted code/tools run → the answer names supporting records and limits → Boda can return, correct, confirm or continue. A saved response remains generated until a separate confirmation makes a particular personal meaning or preference accepted. “Everything goes with everything” invites relationships while preserving their actual types and evidence.

We will keep the existing application/service architecture. The current Responses-based Guide, private typed records, protected key, owner authentication, saved chat turns, duplicate-request protections and source-memory adapters already form a useful base. A wholesale agent-platform or database migration would add another unfinished project without establishing better memory or source truth.

## 2. Four implementation layers

| Layer | What it does | What it cannot establish | First implementation |
| --- | --- | --- | --- |
| Reviewed instructions | Gives Terra identity, role methods, scope and response habits on each request | Complete recall, tools, hidden ChatGPT history or independent approval | Versioned compact method modules selected by topic and chosen role |
| Retrieved knowledge | Supplies exact source records, excerpts, metadata and provenance | Truth merely because a record exists; access to unconnected files | Allowlisted reference library with exact IDs and source/derived-text hashes |
| Executable validation | Checks deterministic identities, shapes, bounds and equality | Anatomical validity, spiritual meaning, clinical effect or canon activation | Atlas144/78, pinned source-witness, exact palette-role and typed-crosswalk declaration checks |
| Authorized tools | Lets code perform a named bounded operation and return evidence | Permission to do unrelated work or proof that an operation succeeded | Read-only `read_svobodaverse_reference` by exact advertised ID |

The model may request a tool; the server decides whether the name, arguments, scope and request budget permit execution. Neither prose in a reference nor a previous generated answer grants permissions. Tool outputs are data; they cannot revise the system contract. Code must check the result before Terra says it succeeded.

## 3. What is implemented in this source increment

The compact library has14 method entries: nine specialty methods plus five role profiles. It has17 allowlisted reference records and18 pinned source-material files. It covers TriBodasLens coordination and all five role profiles; Svobodaverse foundation; Threefold/Twelvefold; Brightfield Suite; exact Color Ledger identity/profile rules; Brightfield Visual; Radiant Svobodaverse; Color Skin; and TriBodasVibrancy. Exact numerical data preserves both `ledger-v1.1` and `uploaded-2026-10-25` profiles. No profile is silently averaged or remapped.

The source coverage statement is deliberately precise: the nine specialty main guidance files, five role profiles, Svobodaverse foundation, Color Ledger conflicts and exact ledger JSON were read for this transfer. This is **not** a fresh read of every ancestral document, original image, book or research source cited by those skills. Compact reference prose is authored working guidance derived from those materials. Exact palette records are source-derived data. Source material SHA-256 values and byte lengths are preserved separately from each compact instruction/reference body’s SHA-256.

`lib/terra-methods.mjs` selects two shared governing methods, the requested role method, and at most two relevant topic methods. It supplies at most three compact reference bodies. Exact palette records remain available by named tool ID rather than silently cutting a large color table into an incomplete profile. A metadata-only receipt records library version, selected methods and actual supplied reference IDs. It makes no all-files or training claim.

`readTerraReference({id})` accepts exactly one advertised ID, returns an immutable-copy static record, and rejects paths, URLs, unknown/prototype IDs, extra arguments and malformed types. It performs no network, database or arbitrary file access. The first action surface is therefore a narrow reference reader, not a browser, app editor, image generator or unrestricted file tool.

`validateTerraInvariant` implements four explicit structural checks. Atlas counts require12 domains,144 cells,78 unique Pulses,12 self relationships and66 unordered cross relationships. Source witnesses require the pinned skeleton hash, an own-listed node, matching side/resource and an in-range integer vertex. Palette checks compare a named role/seed to its exact selected profile and line. Crosswalk declaration checks require typed endpoints, attribution and a candidate/source-reported status; they do not verify the cited source or canonize the relation. Every result retains `accepted:false` so structural success cannot masquerade as anatomical or meaning acceptance.

The public `/terra-methods/` desk lets Boda inspect the compact methods, exact reference records and pinned source metadata. It contains no personal journal data and does not call AI or grant new app permissions. Parent integration owns wiring the selected methods into Guide calls, bounded function-tool dispatch, chat receipts, response-length handling, publication and live acceptance. Source presence alone is not represented as a passed live call.

## 4. Twelve finite completion gates

This is a dedicated method/tool capability plan, separate from the existing20-step cross-app shared-ledger plan. Do not increase the old plan’s percentage merely because the new method layer exists. Each gate needs evidence and a recovery point; a checklist is an amendable plan rather than automatic certification.

| Gate | Finish condition | Owner and dependency | Status at plan creation |
| --- | --- | --- | --- |
| 1. Baseline and scope | Exact deployed source, stores, protected connection and current gaps recorded | Analyst + SvoArchitect | Baseline inspected |
| 2. Versioned method/reference library | Reviewed source manifest, compact instructions, reference IDs, exact dual-profile data and inspectable desk | SvoArchitect, with BodaLantern meaning review | Source implemented |
| 3. Relevant request routing and receipts | Selected methods and bounded reference bodies reach the actual request; receipt readback names versions and IDs | SvoBuilder after2 | Integration in this build; live evidence required |
| 4. First read-only tool | Exact-ID reference tool runs through real model/server flow; invalid paths/URLs/IDs rejected and actual result logged | SvoBuilder + Analyst after3 | Module implemented; dispatch/live evidence required |
| 5. Deterministic invariant checks | Positive/negative identity, palette, prototype and source-witness cases pass; no anatomical/canon acceptance implied | Analyst + SvoBuilder | Module tests implemented |
| 6. Honest response completion | Output limits, provider incomplete status, saved partial text and recovery are visible; no silent duplicate paid call | SvoBuilder | Existing truncation issue identified; repair targeted this turn |
| 7. Wider source retrieval | Prioritized source corpus indexed with exact locators, versions, correction/withdrawal semantics and coverage denominator | Researcher + Analyst after3 | Open; begin foundation tranche rather than all-file dump |
| 8. Useful long-term continuity | Confirmed preferences and project facts can be retrieved across threads, corrected and withdrawn; repeated suggestions adapt through explicit feedback | SvoArchitect + Analyst after7 | Open; current saved-thread replay is not this gate |
| 9. All four app adapters | HeartStone/First Breath, Image Resonance and separate SvobodeX round-trip IDs, ownership, conflicts and return paths are verified | SvoBuilder + SvoArchitect | Open; preserve current partial/unconnected labels |
| 10. First proposed write action | Dry-run action has a concrete reviewable diff, current authorization, idempotency, audit, rollback and verified readback | SvoArchitect + Boda + SvoBuilder after4/5 | Open; no write tool enabled by this library |
| 11. Resilience and quality evaluation | Adversarial references, stale source, empty results, truncation, duplicate calls, owner isolation and app failures preserve records and disclose uncertainty | Analyst + SvoBuilder, ongoing | Initial library negative cases only; broader suite open |
| 12. Boda’s complete-use acceptance | Real journal→memory→source/body/Pulse invitation→response→correction/return journey works through chosen doorways; limits and maintenance documented | All five working roles + Boda | Open; finish criterion, not an automatic seal |

The initial useful milestone is gates1–6 working together in the hosted chat and tested on a real project question. Gates7–9 form the knowledge/continuity/shared-ledger milestone. Gates10–12 form the controlled-action and complete-use milestone. This groups work into complete breaths without promising that every future agent feature is near completion.

## 5. Request and record contracts

`selectTerraMethods(query,role)` returns reviewed instructions, bounded reference data, catalog metadata and a compact receipt. An unknown role falls back to BodaLantern. Query text is bounded and normalized solely for topic selection; it cannot create a module, reference ID or permission. Domain references are prioritized ahead of generic role descriptions to avoid starving useful knowledge. Role instructions remain present even when their source record is not among the three supplied references.

The model sees advertised reference IDs and titles. A function request must name `read_svobodaverse_reference` and contain only a valid `{id}`. The server caps rounds, calls, tool result bytes and elapsed request time, retaining provider output items required for the follow-up request. If a budget or unknown tool blocks a call, the returned observation names that limit. The server must never fetch a URL supplied in the message or tool arguments.

The saved chat turn should retain the original message, generated answer, provider completion/partial status, actual executed tool receipts and method/reference versions. Record only bounded metadata in the typed record, not duplicate full skill sources or large palette bodies into every turn. Source originals remain in their versioned library. A provider partial answer should not be labeled complete simply because it contains some text; the user should be able to ask for continuation without the app silently retrying or replacing the original.

A future write tool needs a separate proposal record. Suggested fields: proposalID, action type, owner scope, target IDs/revisions, source/evidence IDs, exact diff, preconditions, current user authorization, idempotency key, execution status, readback result and rollback pointer. A generated recommendation is not authorization. Existing explicit instructions may authorize a bounded action, but external sharing, new security-sensitive access or other consequential changes still require their applicable gates.

## 6. Memory and database expansion

The correspondence table is a source corpus, not a single unquestioned truth database. Preserve table row locators, field schemas, source classes, contradictory variants, publication state and private overlays. Index compact titles/terms/types for candidate retrieval, then supply selected exact rows or excerpts. Full source registration remains a measured separate project: the nearer previously proposed foundation tranche has5446 additional quoted-row registrations remaining at the reviewed baseline, and the full current published corpus has53131 additional rows. These row counts are not unique facts or new Body points.

Current journal-memory search, confirmed notes, kept studies, chat replay and method references are separate retrieval paths. Make their coverage visible. Saved chat history persists, but the existing bounded latest-turn replay does not by itself make all past conversations searchable. Build cross-thread project memory through attributed records that Boda can review, amend or withdraw, rather than treating every generated answer as fact. Never turn a source-study conversation into a symptom history.

Boda has authorized relevant access to his own app records and imported files, but an absent adapter remains absent. Connect source stores through owner authentication, stable IDs, version/conflict handling and deliberate synchronization. Keep SvobodeX separate unless a later explicit scope change asks otherwise. Image Resonance remains the image-generation surface; Terra may prepare prompts without claiming it generated an image.

## 7. Real project consultation rule

For every active build turn, select one real question arising from the work and one capability/boundary check. State whether it is project context or a personal report. Submit through the live protected Guide only when available, preserve the saved conversation identity and record actual context/tool receipts. Prefer a useful design choice or hard distinction over a trivial marker. A second short follow-up may check recall or resolve a limitation, without launching repetitive paid tests for their own sake.

Evaluate the answer against source and code. Record what helped, what was unsupported, which records were actually supplied/read, and whether the response was complete. A model’s fluent answer is not a test pass or a new source. If the Guide is unavailable, record the blocker and continue independent work; do not invent the conversation. This is an in-turn working practice, not an unattended scheduled automation.

## 8. Validation, recovery and estimates

Initial automated coverage checks library/public-copy parity, compact-body hashes, bounded relevant routing, exact-ID rejection, returned-copy isolation, protected counts, prototype-key rejection, wrong-side/hash/vertex cases, exact dual palettes and typed-crosswalk limits. Integration must additionally test real dispatch with provider fixtures, actual saved metadata, no duplicate paid calls, incomplete response recovery and owner separation. A bounded live test then proves only its actual behavior and observed sources/tools; it cannot establish that every module will always be followed.

Recover by restoring the prior source version while retaining immutable private records and source originals. Additive method receipts must tolerate old chat records without those fields. A library upgrade changes its version/hash; it does not silently rewrite past receipts or confirmed meaning. Keep existing runtime environment configuration and user audience unchanged.

The current implementation milestone is deliberately finite. Planning estimates should use remaining evidence gates and bounded build increments, not a guessed calendar finish for all possible agent abilities. After the initial live read-tool/receipt acceptance, the next complete breath is prioritized source indexing plus corrected cross-thread project memory. Broader tool actions follow only after their contracts, recovery and evaluations exist. Harmony is never broken—only understood more deeply.
