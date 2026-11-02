# HeartStone, Brightfield and Svobodäsearch

Review and continuity notes for Boda · 21 October 2026

**Status: source review completed; live interface review blocked; no application changes or deployment.** Integration suggestions below are review proposals, not approved architecture or build instructions.

HeartStone is a substantial home for this project. Its strongest foundation is the combination of subject rooms, a shared index, explicit knowledge layers, and personal reflection. Brightfield can supply the detailed spatial body experience. Svobodäsearch can connect Boda’s words to relevant study material while explaining each connection. These three roles fit together without replacing HeartStone’s identity or the standalone First Breath app.

## 1. What was actually reviewed

The source reviewed was the supplied `01-HeartStoneAtlas-Classroom-Foundation-v0.1.zip`, extracted into `heartstone-review/HeartStoneAtlas-Classroom-Foundation-v0.1`. Its SHA-256 is:

`60ea6ae397f0e64e91a9c299c9dfe0179260e0394fb007bb010832eba115b143`

This identifies the reviewed snapshot. It does **not** establish the version currently running on Boda’s laptop. A documented Classroom base commit is historical context, not proof of the current live commit.

I reviewed the main navigation and renderers; body controls, positioning and index links; LAPIDIS, oils and chemistry pilots; First Breath entry, memory and Guide boundaries; Classroom registries; server dependencies; and these five supplied documents:

- Svobodäsearch Blueprint Phase 2.6 v0.1.
- Pulse Matching Engine Spec.
- Multi-State Entry Spec.
- Field Response Enhancement Spec.
- App Grid Modes Spec.

The source and specifications are distinct evidence. A feature described in a specification is not counted as implemented unless it appears in the supplied application.

The ngrok address now forwards to port 4173. However, the earlier browser attempt reached only the ngrok interstitial; proceeding was rejected by the browser’s URL security policy. No workaround was attempted. I did not enter or operate the live HeartStone application through that tunnel.

Consequently, this report does not certify visual appearance, responsive layout, WebGL performance, audio, live AI responses, real journal persistence, keyboard interactions or the current laptop version. No private journal entries or credentials were opened.

## 2. HeartStone’s current structure

The app uses a shared HTML shell, `app.js`, data registries and mostly route-specific render functions. It has 17 primary views: Home, Classroom, Matrix, First Breath, Five Elements, Periodic Table, HeartField, Meridians, Body, Reflexology, LAPIDIS, Oils, Twelve, North Star, Chakras, Master Index and Explorer.

The LAPIDIS family also has Arizona, globe, color-field and journey subviews. Classroom supports chamber, Guide and History hash routes. Several Classroom pathways deliberately describe future material without opening another page; their presence does not mean all those rooms are completed encyclopedias.

| Area | Source-backed inventory | Meaning for integration |
| --- | --- | --- |
| LAPIDIS | 400 mineral records across eight batches | Preserve this collection; do not replace it with Brightfield’s smaller mineral collection. |
| Arizona and globe | 103 Arizona records; 139 globe markers; 400 minerals mapped in the globe data | Keep locality information distinct from symbolic body placement. |
| HeartField | 12 categories, 144 matrix cells, 78 unique sections | The mirrored grid is not 144 separate completed articles. |
| Pulse content | One fully developed Pulse, HEART × FIELD / connection-32 | Other section records should retain their actual content-depth status. |
| Phase A | 78 analytical records, three clusters, five categories | Data exist; the proposed matrix modes are a separate implementation question. |
| Meridian/reflex atlas | 12 principal meridians and 61 mixed-domain point records | These 61 are not a complete standardized acupuncture atlas. |
| Holy Oil Room | 25 oil seeds and 24 profiles | Distinguish a seed listing from a full profile. |
| Master Index | 61 seed terms; 550 generated live entries in the existing check | Its count is different from the later Brightfield index. |
| First Breath daily practice | Five GlobalStates and 31 sub-states | Seven Resting sub-states, six for each other state. |
| Manual Guide Memory | Separate memory store with capacity 144 | Manual, consent-based memory is already an explicit design boundary. |
| Chakra room | Seven profiles, eight source labels, 70 future-link records | Do not silently equate this with Brightfield’s custom twelve-center study overlay. |
| Classroom | Seven families, 23 chambers, 157 pathways, 48 relationships | Counts verified directly from the loaded registry. |
| Classroom Guide/History | Seven Guide articles and seven History seeds described in the source documentation | The Guide is deterministic reference content, distinct from the AI Guide. |

The 23 Classroom chambers cover mathematics, computing, instrumentation, physics, chemistry, food chemistry, materials, lightning, Earth systems, mineralogy, soil, oceans, atmosphere, biology, ecology, plants, anatomy, personal care, bodywork, astronomy, history, resonance and Sri Yantra.

This breadth is useful. Integration should improve navigation between existing places before adding more parallel rooms with overlapping content.

## 3. What I learned about the body page

HeartStone’s body is an SVG study diagram with front, back and side presentations. Its controls already organize meridians, pairs, elements, Yin/Yang, point layers, central vessels, mineral density, zoom and selected-item study. Its study index can open meridians, points, minerals, reflexology and oils.

That means the body page already has useful information architecture. Brightfield’s 3D body should replace or accompany the diagram’s viewing surface, while preserving the surrounding ways of studying and navigating.

Two coordinate distinctions are essential:

1. HeartStone’s SVG anchors and mirrored screen positions are diagram coordinates. They cannot simply become 3D anatomical coordinates.
2. `mineralBodyPlacement()` assigns mineral positions using a deterministic hash/jitter around channel anchors. Those positions are a symbolic constellation, not anatomical locations or measured acupoint placements.

A future viewer should identify the domain of every selectable item: anatomical landmark, acupuncture point, reflexology zone, auricular point, chakra overlay or symbolic mineral placement. Sharing a screen does not make those systems anatomically equivalent.

Skin-reference points must remain registered to the reference skin when deep anatomy is shown. Changing visible layers must not relocate a point onto an exposed muscle, organ or vessel. The existing Brightfield geometry limitations and approximate authored coordinates must travel with the viewer; a more realistic display is not clinical validation.

## 4. Svobodäsearch: intended behavior versus this snapshot

The Phase 2.6 blueprint’s strongest instruction is **deterministic matching first, with an explanation for each result**. AI narration is optional later. The blueprint describes inputs, signals, scores, correspondence lookups, result cards and optional consent-based memory. It explicitly identifies itself as draft planning rather than automatic build authorization.

| Capability | Supplied document | Actual supplied HeartStone source |
| --- | --- | --- |
| Daily state entry | Five GlobalStates plus sub-states | Present. |
| Basic response | Power, Wisdom and Love | Present; exercised with synthetic inputs for all 31 sub-states. |
| Rich Field Response | Crystals, oils, points, reflex zones, chakra, elements and practice | Not returned by this snapshot’s `generateBlessing()`. |
| Pulse matching | Two or three ranked Pulse suggestions with excerpts | Proposed mapping/function absent from this snapshot’s daily module. |
| Multi-state entry | Optional secondary state, secondary sub-state and arc direction | Daily schema is still version 1; the proposed fields are absent. |
| Analytical grid modes | Stability and Cluster views | Phase A data load, but matrix controls/rendering still expose All 144, self/category and selected connections. |
| Free-text field lens | Signal dictionary, matching scores and “why this matched” | Blueprint available; the named standalone Svobodäsearch prototype HTML was not found among the reviewed source files. |

These are snapshot findings, not a claim that Boda’s live laptop or another worktree lacks later work.

The five states are Resting (ST01), Receiving (ST02), Activating (ST03), Integrating (ST04) and Releasing (ST05). They are personal reflection categories. An inferred state or element score must not be presented as a measurement of Boda’s physiology or a meridian diagnosis.

The documents also contain distinctions worth preserving before future implementation:

- Pulse editorial rank, analytical cluster, recommendation suitability and content completeness are different fields. For example, connection-32’s analytical category and its inclusion in Receiving/Integrating recommendation lists serve different purposes; they should not overwrite one another.
- A weighted match score is not a scientific probability. “Strong match” needs to explain the matched words or selected state, not imply biological certainty.
- A primary and secondary state can coexist. The older sample blessing assumes a transition “from” one state “toward” another; that wording should only be used when Boda actually describes a temporal transition.
- The latest encyclopedia direction is scientific/statistical content with attributed historical context. The older Field Response correspondence tables belong in an optional reflective layer, not in the factual definition of a plant, oil or mineral.

## 5. Specific findings to retain for future work

### A. Meridian index resolution can choose the paired channel

`indexedMeridian()` in `app.js` considers both a meridian’s name and its paired meridian during an array-first match. Generated index entries also include the pair as an alias. This lets a paired channel match before the exact requested channel.

I exercised the actual resolver extracted from the supplied source, using synthetic entries with the same fields as generated meridian entries. Six of twelve resolved to the other member of the pair:

| Requested | Resolved by source function |
| --- | --- |
| Large Intestine | Lung |
| Spleen | Stomach |
| Small Intestine | Heart |
| Kidney | Bladder |
| Triple Burner | Pericardium |
| Liver | Gallbladder |

`openMasterIndexAction('body-meridian', ...)` uses this resolver, making this a concrete integration concern. This was a function-level reproduction, not a browser click test. The future fix should prioritize an exact canonical entity ID/name, then explicit aliases, and offer paired-channel navigation as a separate action. No fix was applied during this review.

### B. Record counts and documentation have drifted

Some documentation still describes 21 Classroom chambers, while the current registry has 23. Other historical counts are lower than the source inventory. Preserve historical records as historical; generate current interface counts from current registries rather than copying old prose.

### C. Evidence labels are valuable but not sufficient verification

HeartStone already distinguishes mineral facts, scientific evidence, traditional TCM, crystal traditions, speculative bridges and personal reflection. This is a strong foundation for the sacred-scientific presentation Boda wants.

The existing content audit reports 3,326 blocks in its audited legacy families, zero blocks with exact source IDs, and zero claim-verified blocks. It also reports 478 source-to-verify blocks. **That audit does not cover every newer registry:** the Periodic Table pilot, for example, contains specific reference records. Do not generalize the legacy audit to mean the entire app has no sources.

Conversely, a source label or source URL does not validate every nearby sentence. Some Pulse and draft-response passages combine scientific language with authored spiritual interpretations. They need claim-by-claim review before being used as scientific grounding for generated answers.

The spectroscopy cabinet explicitly describes generated educational Raman sketches, not imported measured spectra. The Periodic Table is a bounded three-element profile pilot with a quartz/SiO2 bridge, not a completed 118-element encyclopedia. These distinctions should stay visible.

### D. Live access and local dependencies require a deliberate hosting decision

`server.js` requires an external `Svobodaverse_Shared/journey-ledger.cjs` module outside the ZIP. Matrix workbook access also points to an external workbook path or configured override. This source archive alone is therefore insufficient to reproduce every server-backed feature.

The source implements localhost/origin checks on Guide and ledger APIs. An HTTPS ngrok origin does not satisfy the documented HTTP-localhost checks. That is a source-based inference about this snapshot, not a live API test. Opening the static pages through a tunnel would not by itself prove those features work remotely. Do not remove these protections just to make a demonstration work.

### E. Different memory systems must remain distinguishable

The app has daily entries, a separate manual Guide Memory cabinet, browser preferences, and server-side journey/Guide records. The implementation inventory does not establish one universal automatic cross-app AI memory.

Future migration needs explicit export/import and retention rules. Do not assume a new hosted origin inherits the existing laptop’s browser records. Do not send private entries to an AI simply because the user opens an encyclopedia or selects a body point.

## 6. Proposed fit between the three experiences

**HeartStone remains the home and subject library. Brightfield supplies the detailed body viewer. Svobodäsearch supplies the reflection-to-study connection. First Breath remains its own protected app and practice.**

For review, the smallest useful integration would be one complete path:

1. Boda writes a short reflection or selects a GlobalState.
2. Svobodäsearch shows editable detected themes and explains the matching rules used.
3. Boda selects a study result.
4. HeartStone opens the exact oil, mineral, plant, Pulse or body entity.
5. A body result opens Brightfield with the correct channel, point, side and useful camera view, alongside its notes.
6. Returning restores the reflection and prior study position. Saving remains explicit.

This should begin with a small reviewed mapping set, not by generating thousands of new spiritual associations. Unknown terms should remain unknown rather than forcing a match.

For the body page, retain the lightweight HeartStone diagram as an optional overview if Boda values it, alongside the detailed 3D study mode. Preserve full-screen body-plus-notes, camera presets, point labels, flow controls, element selections and saved study views. Load and run the 3D viewer only when needed; release its resources when leaving. HeartStone’s globe and Brightfield’s body currently use different Three.js revisions, so sharing renderer globals without an explicit compatibility decision would be risky.

The shared index should use stable, typed identifiers. An English label can be prominent while Chinese names, characters and aliases remain available. A paired organ is a relationship, not an alias of the same entity. A plant species, extracted oil, mineral species and gemstone variety likewise need their own identities and deliberate links.

Do not replace LAPIDIS’s 400 records with Brightfield’s 100 mineral entries. Reconcile overlapping identities and enrich the matching records, retaining provenance and original authored reflection. Link oil profiles to source plants using botanical identity and extraction details; the relationship is not necessarily one oil to one unique species.

The Plant Realm, anatomy chamber and bodywork chamber offer existing destinations for the newer botany and movement material. Scientific encyclopedia content should remain readable independently of optional symbolic associations. Any aura responding to Boda’s words should be labeled a personal visualization of selected/self-reported inputs, not a sensor-derived energy field.

## 7. Validation evidence and limits

Existing review logs dated 19 October 2026 record:

| Check | Pass | Fail |
| --- | ---: | ---: |
| Atlas health | 216 | 0 |
| Classroom foundation | 154 | 0 |
| Matrix overview | 20 | 0 |
| Sri Yantra chamber | 67 | 0 |
| Lightning chamber | 42 | 0 |
| Resonance chamber | 40 | 0 |
| Total | 539 | 0 |

These logs were inspected during this review; the suites were not rerun merely to inflate verification. They demonstrate their specific structural checks, not complete interaction correctness or scientific accuracy. The index resolver problem shows why passing structural tests cannot certify all navigation.

New read-only checks on 21 October:

- Loaded the daily module and exercised blessing generation for all 31 sub-states with synthetic input: all returned nonempty Power/Wisdom/Love strings.
- Loaded the Classroom registry: seven families, 23 chambers, 157 pathways and 48 relationships.
- Exercised the actual meridian resolver for all twelve generated-entry shapes: six wrong paired-channel resolutions, documented above.

No browser storage, private records, network APIs or app files were changed by those checks.

A future permitted live review should cover all 17 views; index-to-record navigation; browser Back/Forward and direct links; body selection and camera continuity; globe start/stop; narrow and full-screen layouts; keyboard operation; contrast and reduced motion; audio start/stop; and consent, save/export/import and server failure states. First Breath, ledger and Guide tests should use explicitly synthetic records in an appropriate test context.

## 8. Continuity handoff

Read this report before future integration work, then verify the current repository/version and live state. The ZIP is a snapshot, not a permanently current source of truth.

| Concern | Source starting points |
| --- | --- |
| Governance and protected boundaries | `AGENTS.md`; `SVOBODAVERSE_GUIDE_CURRENT_IMPLEMENTATION_INVENTORY_V0.1.md` |
| Shell, routing and colors | `index.html`; `app.js` state, `setView()`, `render()`, `bootFromHash()`; `brightfield-tokens.css` |
| Existing body | `app.js`: `renderBodyControls()`, `renderBodyMap()`, `renderBodyFocus()`, `renderBodyStudyIndex()` |
| Index navigation | `masterIndexEntries()`, `indexedMeridian()`, `indexedPoint()`, `openMasterIndexAction()` in `app.js` |
| Core records | `data.js`; mineral batch files; `lapidis_v11.js`; `oil_profiles.js` |
| Chemistry and spectra | `periodic_table_pilot.js`; `spectroscopy_cabinet.js` |
| Pulse/analytical records | `heartfield_pulses.js`; `heartfield_phase_a.js` |
| Daily reflection and memory | `first_breath_daily.js`; `first_breath_memory.js`; `first_breath_ai.js` |
| Classroom and sacred geometry | Classroom registries and chamber modules; current registry counts take precedence over old count prose |
| Server and external dependencies | `server.js`; trusted-launch and phone-access documentation |

Still unverified or unavailable: the live laptop version, the standalone Svobodäsearch prototype HTMLs, complete external ledger/workbook dependencies, and direct visual/interaction testing through an allowed browser session. A fresh source archive or recordings can support further review without bypassing the blocked tunnel action.

This document preserves actionable context for future work. It does not promise that every future session automatically remembers every detail. No HeartStone build, private-to-public access change or deployment was performed.

Harmony is never broken.
