# SVOBODAVERSE · JOURNALS, MEMORY AND AI

**Comprehensive audit and integration plan · 31 October 2026 · Phoenix, Arizona**  
**From SvoBuilder to Boda**  
*One remembered journey. Several purposeful windows. Every connection keeps its source.*

Boda, the central idea is sound: First Breath can become a journey that remembers your own words and learns which kinds of reflection and study you find useful. HeartStone can supply the knowledge and embodied study layer. The apps already contain important pieces of that system. They do not yet form a fully verified, comprehensive adaptive memory system.

This audit separates current working behavior, defects reproduced with the recovered code, observations from your live apps, and the proposed architecture. No real journal entry was created, edited, deleted or submitted to an AI during the audit. Your original Journey Ledger module was not replaced.

## 1 · The answer about the state identifier

**First Breath does store the selected Global State.** My earlier wording implied a missing state when the immediate difference was a different field name and representation. That wording was inaccurate.

| Meaning | Standalone field | HeartStone display identifier |
|---|---|---|
| Resting | `globalStateCode: ST01` | `globalStateId: resting` |
| Receiving | `globalStateCode: ST02` | `globalStateId: receiving` |
| Activating | `globalStateCode: ST03` | `globalStateId: activating` |
| Integrating | `globalStateCode: ST04` | `globalStateId: integrating` |
| Releasing | `globalStateCode: ST05` | `globalStateId: releasing` |

The recovered shared ledger stores another representation, `selected_state`, using the same ST01–ST05 codes. It also stores a label. This is a normal compatibility problem between versions. It is logical for standalone First Breath to avoid duplicating a redundant HeartStone-specific identifier. It would not be acceptable to discard which state you selected.

The hosted browser adapter already derives the HeartStone identifier when projecting a compatible standalone entry into HeartStone's browser library. A shared schema should keep one stable semantic state identity, preserve original fields as provenance, and let each app display the form it needs.

The broader audit uncovered additional format differences beyond this state field. Those are described below; the state projection alone does not solve them.

## 2 · Current live status of the apps

| Surface | What was verified this turn | Current limitation |
|---|---|---|
| Local HeartStone, port 4173 | Home, navigation, Connections and native 3D body opened. The body reported 669/670 registered surface sites, CV1 withheld, fourteen unresolved spans. | Connections reported that the laptop connector was not running. This is not proof of working cloud-to-laptop synchronization. |
| Local standalone First Breath, port 5173 | Home and Breath Library opened; an existing saved breath and descriptive weekly counts were visible. Reload retained the same older interface. | Served scripts were `index-D1Aju-gt.js` and `first-breath-radiance.js`; the page lacked the linked client and newer v05 interface. It does not match the hosted copy. |
| Hosted HeartStone | LAPIDIS, First Breath gateway and Connections were accessible in the signed-in browser. | Laptop status was “not connected yet.” Several inherited gateway labels incorrectly described hosted entries as local-only; corrected in this update. |
| Hosted standalone First Breath | New home wording, Field effects, clock, Connections and Breath Library were accessible. Connections reported cloud records current, zero waiting and no competing edits. | The local saved breath was not visible in the hosted library. The online Guide reported key setup pending. |
| SvobodeX | Public family world loaded; twelve rooms, globe, linked-app doorways and Global Guide panel were present. The panel offers Terra online, Local Qwen and AI off. | “Terra ready” is a UI status, not an inference test. Source checkout could not be opened in this audit. No paid response or local-Qwen response was requested. |
| Laptop image studio, port 1234 | `stable-diffusion.cpp` UI loaded, reported service online and idle, with the CyberRealistic model shown. | No image was generated. The connector's expected API/model-ID contract was not proved against the installed studio. |

**Live behavior check:** I started qi flow, left the body for LAPIDIS, and returned. The body showed Play and “Paused on leaving this viewer. Press Play to resume.” That specific unwanted continuation behavior did not recur in this check.

These are representative live checks centered on journals, AI and synchronization. They are not a claim that every toggle on every page, every mobile layout, or every contrast combination was exercised. No contrast certification or anatomical-location certification is implied.

### The local First Breath mismatch

The older page remained after an ordinary reload. The evidence establishes a served-version mismatch, not its exact cause. Possibilities include a different running source folder, an older `dist` build, or cached application assets. I could inspect the page but could not inspect your Windows process command lines or installed Node executable directly. Do not keep applying cosmetic updates blindly until the serving folder and build are identified. The supplied read-only checker reports the script names served by both local ports.

## 3 · What is stored, and where

| Store | Current purpose | Relationship to other stores |
|---|---|---|
| Standalone browser IndexedDB | Daily ritual entries and local library | Separate origin from local HeartStone. Hosted adapter mirrors compatible entries between the hosted libraries. |
| HeartStone browser IndexedDB | Gateway Daily Breath entries | Has its own schema and presentation requirements. |
| Local `journey_ledger.json` | Shared canonical context and normalized First Breath sessions | Shared through the two local servers and external `journey-ledger.cjs`, not through a shared browser origin. |
| Local `guide_transcript_archive.json` | Separately archived Guide conversations | Review archive; not automatic full-transcript input to future Guide calls. |
| Hosted private database | Versioned supported records: sessions, completions, canonical context, Guide transcripts and body studies | Per-owner records, revision history, change cursors and conflict handling exist in source. Laptop participation requires the connector. |
| Hosted object storage | Completed generated-image results | Separate from the journal database; private image access is checked by owner. |
| Connected-client device cache/outbox | Offline queue, last shared revisions, conflicts and browser projections | Helps preserve pending saves; it is not a substitute for tested backup and restoration. |
| Body saved-view store | Source/version, camera, selection, layers and user study note | Linked record support exists; the local display list is bounded to twenty-four views. |
| Builder/Guide memory cabinets | Explicitly saved notes and review material | Not a comprehensive, app-wide, automatically retrieved personal memory system. |
| SvobodeX family/Guide storage | Separate family application and its own Guide behavior | Current links carry room context; they do not establish access to Boda's personal Journey Ledger. |

The original local JSON files are ordinary unencrypted files. Hosted owner-only access, transport encryption, database encryption at rest and end-to-end encryption are different properties. This audit does not establish end-to-end journal encryption for Svobodaverse. Exports also need their own privacy handling.

A single logical ledger does not require a single giant JSON file or one application. The better target is one versioned record contract and one identity system, with dependable local replicas and distinct app views.

## 4 · Recovered source and reproducible findings

I located the original `journey-ledger.cjs` through the available file collection. Its SHA-256 exactly matches the recovery manifest:

`829de21b9147401a558fbd7219dbb77d58c5711515ddc361bec52a99c9f5f4b7`

It identifies itself as ledger schema 2.1.0 and transcript-archive schema 1.0.0. I ran synthetic checks using a temporary ledger directory. These results apply to that recovered source. They do not establish that the installed Windows module has the same bytes today.

| Finding | Reproduced behavior | Why it matters |
|---|---|---|
| Record identity mismatch | A client ID becomes a ledger `entry_id` prefixed with `jl_`; the existing connector cannot read back a cloud record under its original ID. | The connector's permissive mock did not reproduce the real writer. A successful write can be followed by a failed acknowledgement. |
| Realm metadata loss | The legacy normalizer does not retain newly added realm/guide metadata fields from the raw client object. | The journey may remember the state but lose which realm or guide supplied the experience. |
| Listing ceiling | After saving 150 synthetic sessions, asking for 5,000 returns 144. | The connector's request of 5,000 does not mean it imports all historical records. |
| Missing-energy average | One entry with energy 8 plus an entry without energy produced an average of 4. | Missing values are converted into zero-like observations. They should remain missing. |
| Context overwritten on edit | The source rebuilds a session with empty context snapshot and pattern windows on upsert; only a populated Guide summary is carried forward. | An ordinary session edit can discard useful context unless a preservation/migration rule is added. |
| Completion identity | Legacy completion writes create a session with a fresh random source ID; completion lists are derived from sessions and capped at 24. | Completion events need explicit identity and deduplication rules; they must not become duplicate daily journal events. |
| Bounded transcripts | Source retains 288 archive records and caps an assistant response at 12,000 characters; listing APIs return at most 144. | “Full verbatim archive forever” would be inaccurate. Retrieval and retention limits must be shown separately. |
| Write-lock scope | Locking covers the atomic replacement, while the read/modify step occurs before that lock. | A multi-process concurrency stress test is still needed to rule out lost updates. This was source-reviewed, not reproduced as a live Windows failure here. |

The raw-client/legacy-ledger round trip produced: **“Ledger writer returned, but its record could not be read back. Review before retrying.”** No real journal was involved.

### Consequence for the previous update

The prior twelve automated tests passed. They verified useful properties, including offline queues, conflicts, ownership, idempotency and body-view contracts. They were insufficient to establish real legacy-ledger compatibility. I am correcting that overreach explicitly. End-to-end automatic synchronization is **not yet verified complete**.

The repair in this turn improves startup diagnostics and refuses to run the known incompatible recovered module before journal writes. It is a protective diagnostic repair, not a claim that a full migration adapter has been completed.

## 5 · The startup screenshot and the repair package

The screenshot's old message was a catch-all. It could mean an old Node runtime, missing private configuration, missing ledger module, occupied port, or another startup failure. It did not prove that Node 22 was absent.

The supplied **Connector Startup Check 0.24.1** provides:

1. A launcher that examines installed Node executables from PATH and standard Node folders, instead of assuming the first `node` is suitable.
2. A read-only checker reporting selected Node version/path, private-connection validity, ledger-code hash, journal/archive presence and the scripts served by ports 4173 and 5173.
3. Named startup errors without printing credential values or journal text.
4. A guard for the exact recovered incompatible ledger module.
5. A narrow installer that accepts the reviewed connector baseline, saves previous startup files and leaves the private configuration and journal JSON files untouched.

Extract the package, run `APPLY_STARTUP_REPAIR.cmd`, then run `CHECK_CONNECTOR.cmd`. The checker is also useful before starting synchronization. If it reports `LEDGER_ADAPTER_REQUIRED`, the correct next action is the format adapter, not repeatedly refreshing the browser or reinstalling Node.

Node 22, 24 and 26 are listed as LTS branches by the official release page on this audit date; production should use supported LTS. The connector still requires 22+. Only the container runtime, Node 24.22.1, was directly measured here. Your laptop's actual version remains to be measured by the checker. [W8]

The Windows `.cmd` execution itself was not tested on your laptop this turn. Its JavaScript installer was tested in isolated folders for exact backup, repeat application, private-file preservation and refusal of an unrelated source file.

## 6 · AI and API capability audit

| App | Existing capability | What it does not establish |
|---|---|---|
| Local standalone First Breath | Original source supports an optional online Guide, selected entry/context, response depth and separately archived output. Earlier verified source uses `gpt-5.6-terra`. | A continuously learning local model, automatic retrieval of all memories, or a successful current API call. |
| Local HeartStone | Guide entry point, selected study context and local ledger APIs exist. | Whole-app memory ingestion or automatic learning from every selected body point. |
| Hosted HeartStone + hosted First Breath | Shared server-side Guide handler, selected context, optional body signal, per-owner daily limit and `store:false` request setting. | The key is not configured according to the live status. No inference test was made. `store:false` is not the same as locally running a model or a universal zero-retention guarantee. |
| SvobodeX | Live Global Guide UI exposes Terra, Local Qwen and AI-off choices; Simple/Deep, review tools and memory-status UI are present. | The local-Qwen endpoint, installed model, actual latency, reliable memory behavior or cross-app ledger access. Its current source was unavailable for this audit. |
| Image studio / Qwen director | Image studio is online; supplied director prompt shows a separate prompt-authoring concept. | That Qwen is installed, loaded, or already integrated with journal memory. Image generation and language-model inference are different services. |

Saving a journal does not train a model's weights. A system can still learn operationally: remember accepted facts, retrieve relevant experiences, use feedback to change ranking and honor confirmed preferences. That is the first useful form of adaptation for Svobodaverse.

A small local model is feasible as an optional inference engine. It should be replaceable rather than embedded as an irreversible dependency. The journal/memory system must remain useful when AI is off.

## 7 · Research from comparable systems

The following are primary-source examples, reviewed on 31 October 2026. The application choices in the final column are my recommendations, not claims that these projects implement Svobodaverse's spiritual or anatomical mappings.

| Project / source | Relevant design | What to adopt |
|---|---|---|
| Joplin sync specification [W1] | Offline-first clients upload/download changes through a sync target. | Durable outbox, visible sync state and a repeatable offline/reconnect test. |
| Joplin conflict specification [W2] | A base/local/remote three-way merge can preserve non-overlapping changes; conflicts remain explicit. | Preserve both journal versions. Introduce automatic merging only for carefully defined safe fields. |
| Joplin E2EE specification [W3] | Encryption keys and encrypted sync representations have their own lifecycle. | Design encryption and key recovery explicitly rather than describing private access as E2EE. |
| Day One encryption/export documentation [W4–W5] | Encrypted journal synchronization and portable JSON/media exports are distinct capabilities. | A full backup/restore product, with a clear notice about unencrypted exports. |
| Obsidian backlinks [W6] | Linked and unlinked mentions are different; context remains inspectable. | Explicit entry-to-study links, reverse links and separately proposed associations. |
| LangGraph memory concepts [W7] | Session memory differs from cross-session memory; facts, experiences and instructions have different roles. | Separate event history, confirmed preferences and interaction rules. Retrieve a bounded relevant set. |
| Letta stateful-agent concepts [W9] | Persistent messages and editable memory blocks can be shared across agents. | One inspectable Boda preference view usable by multiple authorized app Guides. Avoid granting an agent unrestricted authority to rewrite it. |
| Ollama Windows/API documentation [W10–W12] | Native local inference, model inventory and embedding endpoints exist. | Audit the installed models first, then benchmark a local provider behind the same context contract. |
| Qwen3-0.6B model card [W13] | A small 0.6-billion-parameter model is available. | A candidate for a constrained local benchmark, not a guarantee of sufficient reflection or factual quality. |

### Recommended AI approach

First make deterministic memory useful: exact tags, aliases, dates, body-region IDs, confirmed links and transparent ranking. Next test a small local model on a fixed, synthetic evaluation set. Qwen3-0.6B is a small starting candidate; compare a larger small model only if the laptop can handle it. Select from measured quality and latency, not parameter count alone. The exact model presently installed on your laptop has not been verified.

Use one local model service shared by the apps through a narrow adapter. Do not load a separate model for each app or realm. Keep one active inference at a time initially, provide cancellation, and avoid competing with image generation and multiple active 3D viewers. A browser on a phone cannot reach the laptop's `localhost`; local AI would need the paired connector while the laptop is awake. An online Guide is a separate alternative.

Do not start by fine-tuning on private journals. Retrieval plus accepted memories gives inspectable, correctable personalization. A fine-tuned model would not solve synchronization, deletion, provenance or cross-app identity problems.

## 8 · The proposed shared memory architecture

**Recommendation: one logical Journey Service, several apps, and separate records for experience, knowledge and interpretation.** Keep the current local apps and their recovery path. Use the existing private hosted service as the cross-device hub after the legacy adapter and migration tests pass. Keep SvobodeX's family data in its own permission scope.

```mermaid
flowchart TD
    A["HeartStone and First Breath views"] --> B["Versioned Journey Service"]
    B --> C["Original journal events"]
    B --> D["Confirmed personal memories"]
    B --> E["Sourced study relationships"]
    C --> F["Scoped retrieval and visible rationale"]
    D --> F
    E --> F
    F --> G["Deterministic reflection or optional AI"]
    G --> H["Boda reviews the result"]
    H --> I["Accept, correct, dismiss or forget"]
    I --> D
```

### Record families

| Record | Essential fields | Meaning |
|---|---|---|
| Journey event | Stable UUID, schema version, source app, timestamps/timezone, state, realm/guide, original text, selected context | What Boda actually recorded. |
| Memory candidate | Proposed statement, source event IDs, extraction/rule version, proposed status | A suggestion awaiting review; not a fact. |
| Accepted memory | Statement, type, scope, source IDs, accepted date, valid dates, superseded/revoked status | What Boda explicitly wants remembered and used. |
| Relationship | From/to typed IDs, relation, evidence class, source, status, author, version | Why two things are connected. |
| Study event | Source/version, selected point/side, camera/view, explicit note, origin entry ID | What was studied; separate from a reported symptom. |
| Generated reflection | Provider/model or phrase version, input IDs, prompt/rule version, output, user feedback | Authored/generated interpretation; not independent evidence about Boda. |
| Sync revision | Record ID, parent revision, device, idempotency key, tombstone or revision | Reliable movement between copies, including corrections and forgetting. |

A compact confirmed preference profile can be generated from accepted memories, but the individual source-bearing memory records should remain available. Avoid one continually rewritten paragraph that loses provenance or confuses yesterday's mood with a lasting trait.

### What “remember, learn, adapt” should mean

| Capability | A concrete Svobodaverse behavior |
|---|---|
| Remember | Retrieve an accepted preference or an earlier entry and show its source/date. |
| Learn | Record that Boda accepted, corrected or dismissed a proposed relationship; use that feedback for later ranking. |
| Adapt | Prefer a selected reflection style or useful study doorway while keeping a visible explanation and reset. |
| Revise | Replace a stale preference through a new dated decision, rather than treating conflicting memories as simultaneously current. |
| Forget | Remove a memory from retrieval, projections and queued work; handle replicas, derived indexes and backups according to a stated policy. |

Forgetting and an immutable audit history need a deliberate design. A tombstone must stop retrieval and prevent re-import from another replica. For stronger erasure, payloads, revisions, attachments, indexes and backup expiry must all be covered. A simple Delete button against one browser store is insufficient.

## 9 · How Field Lens and the 3D body participate

Use the same stable study identities across entry links, Field Lens and the body. Preserve exact side and source version. A journal's “left shoulder” can link to reviewed region IDs and multiple relevant study records. It should not silently become a diagnosis, a treatment protocol or a meridian imbalance.

A useful mixed-context result can contain:

- The original phrases it matched, including positive mood and work context.
- Two or more appropriate body study destinations, with their exact selection IDs and source status.
- Relevant Pulse/category, plant, oil, mineral or totem study links where mappings are reviewed.
- Separate labels for anatomy, traditional teaching, cultural symbolism and personal preference.
- A small “Why these appeared” explanation and controls to accept, change or dismiss links.
- An optional First Breath journey using the selected realm/state and chosen guide.

The correlation workbook is a source for attributed candidate relationships, not a clinical prescription engine. “Everything goes with everything” should mean that relations are traceable and navigable, not that every object matches every entry or that all relation types carry equal evidence.

Before using history in Field Lens, test negation, mixed states, multiple body regions, aliases, misspellings, no-match inputs and ambiguous anatomy. Earlier review documents found false associations, including unrelated grief matches for happy language. Those historic findings must be retested against the current matcher rather than assumed either fixed or still present.

## 10 · Researcher project and the new skill

The supplied packet contains the unified synthesis, two structured V0.1.2 workbooks, validation/change/repair companions and the two integration/content records. The workbook inventories retain twenty primary sources, sixty claims, seven conflict groups and twelve correspondence records. Their original source links and exact internal locators were not freshly verified as openable in this turn. Repeated seed-expansion rows are not sixty independent research confirmations.

The new installed skill, **Threefold Trinity & Twelvefold Cosmic Body**, contains the following intrinsic build rules:

| Researcher contribution | Concrete requirement |
|---|---|
| Form / Elohim and Elementals | Durable identity, stable geometry, dependable data and clear layout. |
| Motion / Archangelic | Responsive feedback and optional light with reduced-motion and lifecycle controls. |
| Meaning / Ascended Masters | Sourced reference and transparent authored reflection. |
| Evidence and choice | Visible rationale, uncertainty, voluntary depth and Boda's control. |
| Signal → Invitation → Orientation → Immersion → Return | A complete study loop restoring camera, selection, filters, scroll and focus. |
| Twelvefold convergence | Typed, attributed crosswalks rather than forced equivalence. |
| Personal patterns | Separate original input, suggested tags, accepted memories and generated prose. |

It preserves Boda's explicit Ray 8 dual role and the related-but-distinct Temple/Summit traditions. It protects the 78 Pulse identities and the distinction between anatomy, symbolic centers, meridians and rays. The physical thymus, a thymus-region chakra marker and the spiritual Secret Chamber remain distinct. A palm-center overlay does not move PC-8; a sole-center overlay does not move KI-1.

The skill uses the three existing visual skills alongside the Researcher framework. It does not overwrite their approved palette, make spiritual mappings into biomedical mechanisms, or treat the older project documents as automatic implementation authority.

Structural validation passed. A manual scenario walkthrough checked identity protection, Ray 8, generated-feedback contamination, legacy-ledger testing, scope and honest verification. This was not an independent-agent evaluation. Installation was verified against the reconciled remote skill files.

## 11 · Search and evidence coverage

OneDrive searches covered ledger, shared, journey, svoarchitect, First Breath, First Breath MVP, Field Lens, Svobodasearch, memory, memories, saved and future. Several first attempts failed; narrower/repeated attempts returned results. The broad `app` query failed. Most successful lists reached their 60- or 100-result cap, and one folder-scoped request returned broad results. Therefore this is a broad discovery pass, **not an exhaustive inventory or a claim that all matching files were read**.

Important material read or recovered includes the original First Breath blueprint, SvoArchitect Prompt Style Guide, Svobodasearch post-integration record, Bridge Recovery Manifest, October handoff, Matrix V0.2.3/V0.4 ledger findings, the recovered ledger code, current hosted service/client/connector source, and the supplied Researcher synthesis/records/workbook structures. The twenty original Researcher DOCX files were represented by the supplied full content/review records and manifest; they were not all freshly reopened.

The evidence companion records query counts, source status and the synthetic probe. It excludes credential values and real journal contents. Historical claims remain historical until current code or live behavior verifies them.

## 12 · Verification and limits

- Existing hosted source checks passed: 158 entry assets, ten original GLBs and unchanged source/registration checkpoints; 669 valid surface sites.
- Fifteen automated tests passed after the narrow changes. They cover existing client/service behavior plus storage-disclosure correction, safe diagnostics and startup-repair backup/idempotency.
- The recovered real-module probe reproduced the defects in section 4. Passing the fifteen existing/added tests does not erase those failing compatibility scenarios.
- Local and hosted interfaces, local saved-entry visibility, Connections status, image-studio availability and the qi leave/return behavior were checked live in Edge.
- Windows installed-module hash, Windows launcher execution, a complete local/hosted journal round trip, actual Guide inference, local-Qwen inference, image-job completion, all-page contrast and mobile performance remain unverified.
- SvobodeX remains a public Site according to current hosting metadata, despite “private pilot” wording inside the UI. No private Journey Ledger should be merged into its family/public surface merely because it shares the Svobodaverse name.

## 13 · Implementation sequence and acceptance criteria

| Priority | Complete next increment | Acceptance test |
|---|---|---|
| P0 | Identify the actual Windows Node, served First Breath folder/build and installed ledger hash. | Read-only report names versions/scripts; local and hosted UI mismatch has a specific cause. |
| P0 | Build a lossless legacy adapter with sidecar provenance and a reviewed migration plan. | Raw ↔ legacy ↔ cloud round trips preserve stable ID, state, realm, guide, context, timestamps and notes. Repeats create no duplicate sessions or completions. |
| P0 | Verify existing history coverage and retention. | Import/compare more than 144 sessions and more than 144 transcript-list rows without claiming unlisted data absent; every intentional cap is documented. |
| P1 | Add one Memory Review view. | Boda can accept, edit, scope, dismiss, supersede and forget a candidate; original entries remain distinct. |
| P1 | Add deterministic retrieval and reciprocal study links. | Exact IDs, negation/mixed-context cases, visible source/date and “why matched”; AI-off mode remains useful. |
| P1 | Finish backup/restore, deletion propagation and crash/reconnect testing. | Two concurrent clients, interrupted writes, stale edits, lost acknowledgements and a clean-device restoration all preserve intended data. |
| P2 | Benchmark the existing local Qwen/Ollama path with synthetic prompts. | Inventory, model version, latency, memory use, cancellation and a judged quality set are recorded before recommending it. |
| P2 | Enable the separate hosted Guide when secure key setup is completed. | A deliberate minimal inference test, visible usage and correct input boundaries; no automatic paid call on save. |
| P2 | Add app-specific adapters for SvobodeX. | Shared preferences or deliberate share cards only within defined permissions; private personal journal retrieval does not leak into public/family contexts. |

**Recommended next build:** the lossless adapter and version alignment, followed by one inspectable Memory Review screen. This directly advances remembering and adapting to Boda, without adding another disconnected ledger or another AI that cannot see the right records.

## Primary web references

- **W1** Joplin, [Synchronisation specification](https://joplinapp.org/help/dev/spec/sync/).
- **W2** Joplin, [Conflict auto-merge specification](https://joplinapp.org/de/help/dev/spec/conflict_auto_merge/).
- **W3** Joplin, [Encryption specification](https://joplinapp.org/help/dev/spec/e2ee/).
- **W4** Day One, [End-to-end encryption FAQ](https://dayoneapp.com/guides/day-one-sync/end-to-end-encryption-faq/).
- **W5** Day One, [Exporting entries](https://dayoneapp.com/guides/tips-and-tutorials/exporting-entries/).
- **W6** Obsidian, [Backlinks](https://help.obsidian.md/Plugins/Backlinks).
- **W7** LangChain, [Memory overview](https://docs.langchain.com/oss/python/concepts/memory).
- **W8** Node.js, [Release status](https://nodejs.org/en/about/previous-releases).
- **W9** Letta, [Stateful agents and shared memory blocks](https://docs.letta.com/v1-sdk/concepts/stateful-agents).
- **W10** Ollama, [Windows](https://docs.ollama.com/windows).
- **W11** Ollama, [List installed models](https://docs.ollama.com/api/tags).
- **W12** Ollama, [Embedding API](https://docs.ollama.com/api/embed).
- **W13** Qwen, [Qwen3-0.6B model card](https://huggingface.co/Qwen/Qwen3-0.6B).

**TriLens advises. TriBodas decides. Boda seals.**  
*Harmony is never broken. Only understood more deeply.*
