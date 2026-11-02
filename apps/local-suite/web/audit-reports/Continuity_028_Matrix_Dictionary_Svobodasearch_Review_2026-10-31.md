# Correspondence Matrix and Data Dictionary Review

Boda / SvoBuilder · 31 October 2026 in Phoenix · 0.28 integration research

The Master Correlations workbook is a strong research and relationship source for Svobodasearch. It is suitable for a controlled, typed study-graph projection. It is not a replacement for the current app catalog, journal ledger, anatomy registration, or approval records. The Data Dictionary is useful as schema ancestry and a namespace crosswalk; it should not be installed as a new set of runtime identities.

This was a read-only review. Neither original workbook was edited or exported. The app source was inspected at commit `34d42b37c3b8417aaa6d39efaeee8c7af177e42d`. The counts below describe the recovered workbook snapshots, not a claim that today's entire app has exactly those counts. Live browser appearance and laptop performance were outside this bounded review.

## Verified sources

| Source | Exact file | Size | SHA-256 |
|---|---|---:|---|
| Master matrix | Svobodaverse_Master_Correlations_2026-10-29.xlsx | 2,731,210 bytes | 16b08c20bcb335e06385e6bbb6238b0c61d5f9048a0e846fe678b25148ce187c |
| Dictionary | Svobodaverse_Data_Dictionary_App_Bridge_Schema_Phase5A_v0.1(2).xlsx | 121,248 bytes | ce2d29d4509d8d0a1b4a84628d54acb91d7fe146bf831ad5b2ddcf625d8f5e49 |

The matrix's Sources sheet row 11 identifies PH5A with exactly the same dictionary SHA-256. Therefore the selected dictionary is the source version already archived by the master, not an additional independent source.

The latest Library upload of the dictionary was selected. Older (1) and unnumbered uploads have the same reported byte size, but their bytes were not downloaded or compared in this review. No claim of byte identity is made for those unselected uploads. The separate SVOBODAVERSE_MATRIX_V0.4 governance workbook was not substituted for the correspondence matrix.

Identifiers and local review paths are in `matrix_dictionary_source_inventory.json`.

## Workbook structure and scale

The matrix has 40 sheets and 471 formula cells, concentrated in its planner, visual summaries and check sheets. Counts in this review were independently reconstructed from actual populated data rows, rather than assuming worksheet formatting dimensions equal record counts. Formula recalculation in desktop Excel was not performed.

| Matrix table | Logical rows | Role |
|---|---:|---|
| Pulses | 78 | Current trusted Pulse identities, separate current/draft attributes |
| Categories | 12 | Four Sacred Trinities and current meridian/Clock/ray context |
| Pulse Writing | 774 | Source text segments with paths and status |
| Pulse Elements | 290 | 134 current spine rows, 78 draft anchors, 78 draft companions |
| Pulse ID Crosswalk | 78 | Category-membership reconciliation |
| Pulse Perspectives | 78 | New questions and proposed study processes |
| Body Inventory | 3,290 | Typed source records, not independent clinical points |
| Body Elements | 2,664 | Mapping rows retaining different axes |
| Body Groups | 84 | Factorized group definitions |
| Group Members | 12,843 | Unique group/body memberships |
| Point Anatomy | 198 | Named textual landmark relations |
| Pulse Groups | 2,530 | Symbolic/group study joins |
| Pulse Points | 17,776 | Expanded point study joins with axes retained |
| Study Sets | 35 | Named educational sequences |
| Resources | 968 | Catalog snapshot across several record families |
| Resource Elements | 606 | Current placements and separately marked proposals |
| Resource Categories | 1,821 | Subject/domain navigation |
| Original Signals | 595 | Original Phase5B lexicon rows |
| Original Supports | 85 | Prototype supports preserved as source |
| State Routes | 733 | 595 original language signals plus 138 added study terms |
| Pulse Resource Pools | 645 | Candidate pools containing 18,491 listed memberships |
| Dictionary Records | 208 | Archived original dictionary records, including Dashboard material |
| Source Workbook Rows | 5,024 | Source values/formula text archive |
| Prototype IDs | 88 | 90 original objects represented by 88 unique prototype IDs |
| Tag Alias Proposals | 13 | Eleven membership reconciliations and two unapproved proposals |
| Signal Target Review | 595 | Identity crosswalks with recommendation boundary |
| Support Target Review | 85 | Exact-name reconciliation and unresolved items |
| Review Queue | 766 | All explicitly Open |
| Field Lens Rules | 16 | Intended future engine constraints |
| Integrated Study Examples | 12 | Proposed patterns, not executable behavior |
| Sources | 23 | Status and locator spine |

Body Inventory families are 361 classical identities, 14 extra point/group records, 22 auricular zones, 34 reflex zones, 104 glossary terms, 2,743 original mesh records and 12 personal chakra centers. These add to 3,290. The workbook explicitly records a difference between 2,743 original mesh rows and a then-current 2,740-row index, with 17 reclassified IDs. That historical transfer note needs reconciliation against the current Body registry; it must not generate three invented anatomical omissions.

Resources contain 400 mineral/material records, 100 oils, 100 plants, 48 animals, 38 animal allies, 2 mythic allies, 10 plant allies, 23 classrooms, 48 guides, 69 bodywork studies, 118 chemical elements and 12 Cosmic Clock studies. These sum to 968. The workbook also records that 100 oil records link to 92 distinct plant identities, with 8 additional plant studies. Product and species identity should remain distinct.

## Integrity findings

The following core first-column IDs are unique and nonblank: all 78 Pulses, 12 categories, 3,290 Body records, 968 resources, 595 signals, 85 supports, 84 Body groups and 733 State Routes.

Twenty-two foreign-key checks resolved every checked reference. They covered Pulse, Body, group, resource, category and reviewed target joins, including all 17,776 Pulse Points, 12,843 Group Members, 18,491 listed pool memberships and 34,026 State Route Pulse candidates. This establishes internal referential integrity of those selected columns. It does not establish runtime target availability or relevance.

Seven checked composite-key sets contain no duplicated rows: Group Members, Pulse Elements, Body Elements, Pulse Points, Pulse Groups, Resource Elements and Resource Categories. All 84 declared group member counts match actual membership row counts.

The original 78 Pulse crosswalk rows resolve to 78 trusted identities through category membership. Two title differences are typographic: MATTER's dash and CO₂ versus CO2. The 90 prototype objects reduce to 88 IDs because HEART self and MATTER self each appear twice. Their recorded pair memberships are unambiguous, but the duplicate source objects are still retained in the Open review queue.

All 595 Signal Target Review rows have no unresolved Pulse tags after the workbook's recorded candidate crosswalk. Every row still says identity crosswalk only; symbolic recommendation not approved. Of 13 tag aliases, two are explicitly new proposals requiring Boda review: `connection_05_plant_touch` → `connection-57` and `connection_14_cosmos_plant` → `connection-07`. The other eleven reconcile explicit source membership; they do not grant therapeutic or personal relevance.

Only 13 of 85 prototype supports have exact current resource matches. Seventy-two remain unmatched. Fuzzy similarity must not silently merge species, oil products, mineral varieties or rituals.

Every checked mapping/source table retains a nonblank source field. Nineteen of 23 Sources rows lack a SHA-256. Many are external publications or source-code/archival locators rather than attached files, so a missing checksum is not itself corruption. A runtime projection should add the current source version/commit and local row locator where the source can be pinned.

## Mapping axes are the essential feature

The master separates relationships that look alike numerically but have different meanings:

- Current category–meridian spine.
- Phase2.4 anchor and companion Elements.
- Native meridian Element.
- Five-Shu point classification.
- Tissue, marrow analogy and organ-name correspondence.
- Personal chakra links.
- Current LAPIDIS and aroma placements.
- Proposed oil-to-plant inheritance.
- New personal ally metaphors.

For example, LU9 is Metal on the native-channel axis and Earth on the Five-Shu axis. Neither value replaces the other. A matrix row linking a Pulse and LU9 through Earth is not another independent piece of evidence for the native Metal relationship.

There are 690 Body records without any Element row and 365 resources without any Element row. Keep them available through identity, region, tissue and subject routes. Missing symbolic assignment should remain missing.

Sixty-eight Pulses are flagged where current category-spine and draft reflective Elements differ. This is an intentional preserved distinction, not an error to fix by overwriting one with the other. Shared Element supports comparative study. It does not prove a causal link, a treatment, a personal state or an optimal resource choice.

## Data Dictionary findings

The dictionary has 16 sheets and no formulas. Its README explicitly labels it working architecture, not canon and not app integration. It provides:

| Dictionary table | Rows |
|---|---:|
| Entity types | 10 |
| Elements | 5 |
| GlobalStates | 5 |
| Chakras | 12 |
| Meridians | 12 |
| Organs / channel-organ concepts | 12 |
| Atlas Fields | 12 |
| Pulse index | 78 |
| Support tools | 15 |
| Keyword signals | 10 |
| Relationship types | 6 |
| App bridge examples | 3 |
| Review flags | 5 |
| Status vocabulary | 6 |

First-column IDs in all reviewed dictionary tables are unique. Its meridian→chakra and keyword→chakra/support/state references resolve within the selected dictionary. The previously recorded 5C prototype's dangling short tags should not be attributed automatically to the dictionary; the selected dictionary itself uses full chakra identifiers in these checked columns.

Its identity definitions are useful, but should remain in their original namespace. Some values differ from today's runtime:
- dictionary `state_01_resting`, Phase5B `ST01_Resting`, runtime `resting`;
- dictionary `meridian_lv` / LV and `meridian_tw` / TW versus current native LR / TE notation;
- dictionary `field_cosmos` versus current category `cosmos`;
- dictionary chakra ordering versus native/current overlay identities.

Use explicit five-state, category-membership, channel-alias and reviewed center crosswalks. Do not derive compatibility from matching sequence numbers.

The dictionary's proposed affinities are not the current category spine. For instance COSMOS is Metal + Fire in the dictionary but Wood in the master's current spine, while PLANT KINGDOM is Wood in the dictionary but Fire in the current spine. Both sets can be shown with their named axes; one cannot silently replace the other.

The dictionary organ table includes San Jiao / Triple Warmer as a regulatory field concept. It should not become an anatomical organ mesh identity simply because the table calls its row an organ.

## Fit with the existing Field Lens

Reviewed source:
- `public/svobodasearch-engine.js`
- `public/svobodasearch-adapter.js`
- `public/svobodasearch-signals.json`
- `public/svobodasearch.js`
- `public/rainbow-bridge.js`
- `public/audit-reports/Svobodasearch_Source_Review_and_Integration_2026-10-29.md`

The deterministic engine is pure: no DOM, storage, network or model. It matches complete tokens/phrases, favors longest nonoverlapping matches, suppresses repeated terms and applies limited local negation. The selected GlobalState remains explicit. Unknown text receives no default state or Element.

Its 595-signal runtime projection already matches every Master Original Signals record for ID, term, type, family, primary Element, companion Element and explicitly normalized state. There are zero mismatches and no runtime-only IDs. Importing these rows a second time would duplicate information.

The current read-only catalog adapter obtains typed Rainbow Bridge records, performs literal title/description retrieval and excludes Pulse/category recommendations. It opens current typed IDs, body-region framing and current Element doors. The UI loads only `svobodasearch-signals.json`; no master XLSX or full matrix graph is currently loaded.

The present source reads visible current-session drafts from First Breath, not saved journal history. Its export is a `svobodasearch-session/1` JSON envelope with `journalSaved:false`, `aiSent:false` and `recommendationEligible:false`. Thus the matrix does not itself enable memory, learning, automatic journal reading or cross-app saving. A personal-history adapter and explicit reviewed save contract are separate work.

Runtime namespaces need a host adapter. Matrix `mineral:<id>` aligns with the current Rainbow mineral namespace. Matrix `oil:<id>` differs from current `oils:<id>`; plants use current `plants:<id>`; animals/allies use typed `living:<kind>:<id>`; current Body targets use `body-study:<kind>:<id>`. Pulse nodes use `pulse:<trusted-id>` and categories `category:<id>`. A valid matrix foreign key is not yet proof of a live runtime doorway.

## Practical integration sequence

1. Keep the current pure engine and its already reconciled 595-row vocabulary. Add a source registry with workbook hash, sheet, original row, current catalog version and import version.
2. Generate a small JSON projection from immutable source rows, with a separate typed identity adapter. Check each proposed target against the current catalog before exposing an Open action. Keep missing targets visible in audit, not as broken buttons.
3. Start with exact named-resource and explicit category navigation. Reuse current records and the 78 trusted Pulse membership identities. Preserve aliases as aliases. Exclude speculative support prescriptions and global-state→Pulse assignment.
4. Add one-hop relationship browsing with the path shown: selected entity → named relation/axis → source → destination. Lazy-load larger Body membership sets. Do not load the full cross-product or count related rows as independent confidence votes.
5. Make mapping axes selectable. Current spine, draft anchor/companion, Five-Shu and personal symbolism need separate labels and controls. Retain unknown assignments.
6. Add matrix-derived educational study sets and Point Anatomy textual bridges only with their typed relation and registration limit. Textual mention is not spatial validation.
7. Add personal history separately. Read the suite's private shared ledger through a host adapter, preserving original entry ID, original text, chosen state, realm, timestamps and source app. Keep family-board/public data in its own scope. Historical patterns should show entries/dates and be correctable; they should not rewrite the user's declared state.
8. Save a Field Lens interpretation only as an explicitly linked derived study artifact. A First Breath journal entry remains the original entry. Use parent-entry ID, engine/schema version, cited source rows, accepted user choices and edit/delete lineage rather than a duplicate journal copy.
9. Expose optional AI narration only after the same typed retrieval contract. AI can explain retrieved paths; it should not invent crosswalks or upgrade a draft relationship's evidence status.

Useful acceptance cases are the workbook's own R16 set: multi-region + happy/sad, negation, fracture/condition study, unknown terms, exact named resources and conflicting axes. Add duplicate source IDs, missing runtime targets, selection changes, cleared results and a repeated save with the same parent-entry ID.

## What this review establishes

A compact read-only research projection was generated after the source review at the parent's request. It contains 1,046 named records: 968 source resources and 78 trusted Pulses. Current data registries were evaluated in an isolated Node VM and compared with each source identity. All 956 non-Clock resource IDs/names match exactly under punctuation/diacritic normalization, and all 78 Pulse IDs and unordered category memberships match. Thus 1,034 records have source-verified Rainbow targets. The 12 Cosmic Clock study records have no Open action in the projection because an exact record-level target was not verified. The projection also includes five explicit state-alias rows, source hashes, source sheet/row, status and review boundaries. It contains no journal data and none of the 595 already-loaded language signals. It is approximately 882 KB uncompressed and should be lazy-loaded. Its existence is not a claim of installation; the parent build owns integration and runtime checks.

The two workbooks are coherent and internally useful source architecture. The selected dictionary is already preserved by the matrix. The master provides the research graph and a much stronger provenance structure than appending loose keyword lists. The existing Field Lens already uses its narrow 595-signal ancestry, while most matrix relations remain research-only.

This review did not approve all 766 Open items, resolve current Body geometry, read private journals, install a model, edit a workbook, publish a graph, or certify a live synchronization connection. Those statuses must stay separate from the verified structural findings.

