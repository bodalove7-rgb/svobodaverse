# HeartStone live review and Svobodaverse master mapping

**For Boda and future Svobodaverse builders**  
**Review date:** October 29, 2026, Phoenix MST; final browser check October 30 UTC.  
**Scope:** installed HeartStone review, source research, and a new master Excel workbook. **No app build, source edit, runtime import, deployment, or search-engine upgrade was performed this turn.**

The new workbook brings the original Brightfield inventory, current HeartStone catalogs, the 78 Pulse identities, and relevant source workbooks into one reviewable research model. It is a substantial foundation for a more connected Field Lens. Its proposed relationships remain visible as proposals; the existing search does not yet use this workbook.

## 1. What is delivered

`Svobodaverse_Master_Correlations_2026-10-29.xlsx` contains **40 worksheets, 36 filterable data tables, 53,072 source/mapping rows, seven editable charts, and 471 formulas**. It is approximately 2.7 MB. Original tags, source IDs, source wording and competing mapping axes are retained. The workbook is a new file; the source workbooks are unchanged.

Start with **Overview**, then **Lens Planner**, **Relationship Atlas**, and **Inputs**. Inputs lists the data tables and their purposes. The worksheet names are navigation aids, not clickable workbook hyperlinks. On Lens Planner, yellow cells are editable study choices; changing the Element updates resource counts. The Pulse selector shows the chosen Pulse's current spine and preserved draft Elements. Neither control assigns a personal condition or changes HeartStone.

The six Overview charts show draft Pulse anchors, source-native channel points, Body record families, selected resource families, Body mapping axes and vocabulary coverage. Lens Planner supplies the seventh chart. Relationship Atlas provides a 78-by-five Element membership heatmap; a value of 1 means membership on the named axis, not a strength or probability.

Brightfield Visual, Bright and Radiant Svobodaverse / Image Resonance, and Svobodavibrancy Color Skin were applied together: a readable pearl field, dark text, cyan, jewel violet and pink accents, and distinct editable-input coloring. These appearance colors do not replace canonical rays, Elements, category assignments or the approved Memory Hearth wheel.

## 2. Live installed-app inspection

The selected browser was verified as Edge. Testing used the existing HeartStone tab at `http://127.0.0.1:4173/`, corresponding to the recovered 0.13.0 build. This was a targeted acceptance review of the recent integration, not a new certification of every control, graphics driver, pose or possible combination throughout the app.

| Check | Observed result | Assessment |
| --- | --- | --- |
| Home navigation | Svobodasearch and the current room headers were present. | Passed sampled check. |
| Rainbow Globe fullscreen | Fullscreen opened; the luminous globe remained visible; exit returned to the page. | Passed. |
| Deep navigation | Searching the fullscreen globe for “lattice” exposed the Lattice Walk doorway. The search and layer choices were restored afterward. | Passed sampled discovery check. |
| Field Lens source loading | The 595-row draft language table became available when the Field Lens was opened. | Passed; no journal history was opened. |
| Boda's mixed entry | “I have issues in my shoulders and my legs, but my mood is happy and I had a good day at work.” retained separate shoulder and leg doors and the positive context. | Passed separation check. The observed Fire 7 / Earth 2 values were draft word weights, not measured balance. |
| GlobalState | With no explicit choice, no personal GlobalState was assigned. | Passed. |
| Twelve-field compass | Explicit HEART + FIELD selection opened the existing connection-32 context. | Passed identity handoff. |
| Body handoff | The right-shoulder doorway loaded the anatomical 3D Body and regional study context. LU9 remained visible with a clear note that it had not been selected from the entry. | Passed sampled handoff; not a claim that LU9 treats the shoulder. |
| Qi quiet return | Started flow, observed Lung → Large Intestine and two visible balls, left for LAPIDIS, then returned. The control read **Paused**, with **Play qi flow** available. Two retained balls were stationary. | Passed. Playback did not automatically restart in this test. |
| First Breath doorway | The existing memory / Daily Entry draft choices were visible. | Inspect-only; no personal journal read, saved entry, or AI call. |
| Negated emotion and named subjects | “I am not sad. I want to study tiger, amethyst, and lavender.” did not assign sadness or an Element, but generic “study” wording crowded the ranked results. | Negation passed; relevance issue remains. |
| Exact named subjects | “tiger amethyst lavender” returned 13 records across animal/totem, mineral, structure, color, plant and oil families. All three named subjects appeared. | Passed retrieval; duplicate representations need consolidation. |
| Unknown entry | “zqxvplumbloom” returned no known signals or records, without a default Element or state. | Passed. |
| Cleanup and logs | Test entry/results and compass choices were cleared, qi remained paused, and the tab was returned to Home. The captured warning/error log sample was empty. | Passed sampled cleanup. |

Two browser inspection requests timed out during reconnection. A smaller DOM-based read recovered the same tab and the final named-subject test completed. Those timeouts are recorded; they are not sufficient evidence of an app rendering defect.

### Live findings to carry into the next build

1. **Rank explicit entities and regions above generic prose.** “Study” should not independently pull unrelated study cards into a small result cap.
2. **Consolidate records by identity.** Lavender appeared in both Holy Oil Room and Oil families. One canonical oil result can expose multiple destinations without consuming two top-result slots. Its plant must remain a distinct linked identity.
3. **Keep mixed context.** Shoulder and leg concerns, happy mood, a chosen totem and a manually selected GlobalState can coexist. None should erase another.
4. **Keep the source-truth boundary visible.** The live app correctly withholds automatic Pulse recommendations while its older prototype identity references await resolution. This workbook supplies review material for that resolution, not an invisible override.

No frame-rate, memory-allocation, all-view WebGL, full-app contrast or exhaustive pose benchmark was performed this turn. No improvement to loading speed is claimed from a research-only workbook.

## 3. Sources reviewed and preservation

Relevant OneDrive searches, the recovered app files, original Brightfield source, and selected Library workbooks were reviewed. Search result caps mean this is a broad relevant source selection, not a census of every OneDrive file or every earlier chat attachment.

The selected workbook sources were:

- Phase 5A Data Dictionary / App Bridge schema: all 16 source sheets.
- Phase 5B Svobodasearch expansion: including the original 595-row lexicon and 85 support rows.
- Phase 2.4 Pulse × Five Element master table: all 78 records, retaining “Working / Not Canon” status.
- Phase 2.5 Five Element dashboard: all eight source sheets.
- Corrected Phase A dataset and its 78-row identity crosswalk.
- Cosmic Clock / Chakra / Meridian Phase 2 workbook: six previously extracted source sheets.
- Octablet recovered codex, First Breath map, SvobodäVerse Sheets 44–49, and First Breath MVP Module-2: relevant provider-extracted workbook parts.
- The Phase A crosswalk CSV and membership registry v0.4 CSV.
- The 144 Heart-Field Complete Project Archive and current imported Pulse writings.

The four freshly materialized source workbooks were read from their actual XLSX cells. Provider text from the other workbooks does not preserve original formatting or exact cell coordinates; those records are labeled by provider part and row instead of inventing Excel addresses. Raw source rows and formula text are retained in **Source Workbook Rows**. Source formatting was studied for the new workbook, not cloned into a false facsimile.

Saved First Breath journals, private notes and entry histories were not imported. The daily-journal source part contributes its schema header only. Failed or empty provider fetches were not cited as read evidence.

The original Brightfield reference is pinned to v20, commit `a112f754abc3c049ad7e64c71f3c4856f10ff4ec`. It supplies the inventory baseline; live public Brightfield was not re-audited point by point in this review. The two app source sets were read without modification.

## 4. The complete recovered Body inventory

| Record family | Original records | Interpretation |
| --- | ---: | --- |
| Classical point identities | 361 | 309 in the twelve principal channels; 52 in Ren and Du. Bilateral logical identities are not counted twice here. |
| Extra points / groups | 14 | Some records represent a group rather than one isolated site. |
| Auricular zones | 22 | Source Chinese-convention ear zones. |
| Foot reflex zones | 34 | Traditional reflex-study records. |
| Anatomy glossary / landmark records | 104 | Includes bony landmarks, tendons and study terminology. |
| Named anatomical mesh records | 2,743 | Mesh pieces, sides and source layers remain distinct. |
| Personal chakra overlays | 12 | Boda's source placements, kept separate from physical anatomy. |
| **Total** | **3,290** | **Source records, not 3,290 independent clinical points.** |

Body Inventory retains original ID, name, type, layer, side, region, channel, native Element where present, Five-Shu Element where present, source description, registration limit, and current HeartStone presence. This includes skin, eyes, muscles, bones, tendons, ligaments, brain tissue, glands, organs, arteries, veins, nerves and lymphatic records available in the source.

The current HeartStone mesh index contains 2,740 rows. Seventeen original IDs differ: twelve tendon/aponeurosis records are represented under current muscle-layer identities and five vascular records under their current vessel layers. Exact-name counterparts were found. The three-row net difference and seventeen changed IDs must not be reported as seventeen absent anatomical structures. Full geometry and rig equivalence still require their own Body build acceptance tests.

**690 Body records have no supported single-Element assignment in this master map.** They remain searchable by source type, region and named anatomy. These include records for which imposing one Element would invent a source fact. Keeping an unassigned record is preferable to silently manufacturing completeness.

## 5. Keep the mapping axes distinct

| Axis | Example | What it supports |
| --- | --- | --- |
| Current category–meridian spine | PSYCHE → Lung → Metal | Existing app category navigation. |
| Draft Pulse anchor / companion | Phase 2.4 PSYCHE self-portrait → Water + Metal | Preserved reflective interpretation from that workbook. |
| Native channel Element | LU9 belongs to the Metal Lung channel | Source point/channel classification. |
| Five-Shu point Element | LU9 has an Earth Five-Shu classification | A different traditional classification of the same point. |
| Tissue-family correspondence | Muscle → Earth; sinew → Wood; bone → Water | Traditional comparative study, labeled by source and rule. |
| Regional anatomy | Shoulder → named shoulder structures | Anatomical retrieval independent of Element. |
| Personal chakra mapping | A source-authored chakra/channel link | Boda's project correspondence, not universal TCM anatomy. |
| Plant inheritance or ally metaphor | Linked oil's placement, or an explicitly proposed totem lens | New optional organizational proposal requiring review. |

For brain/marrow extensions, tooth/cartilage analogies, reflex-zone organ names and other extrapolations, the workbook marks the new rule or proposal explicitly. It does not convert a correspondence into a neural connection, a physiological mechanism, or a personal diagnosis.

**68 of the 78 Pulses have different current-spine and draft reflective Element sets.** These are retained as parallel interpretations. No source axis was overwritten to make them appear consistent.

The current category spine and preserved self-field draft values are:

| Category | Trinity | Current meridian | Current spine Element | Draft anchor | Draft companion |
| --- | --- | --- | --- | --- | --- |
| COSMOS | I - Source | Gallbladder (GB) | Wood | Wood | Fire |
| SACRED | I - Source | Liver (LV) | Wood | Fire | Metal |
| PSYCHE | I - Source | Lung (LU) | Metal | Water | Metal |
| HEART | II - Soul | Heart (HT) | Fire | Fire | Water |
| BREATH, AIR & WATER | II - Soul | Small Intestine (SI) | Fire | Metal | Water |
| FIELD | II - Soul | Bladder (BL) | Water | Fire | Metal |
| LIFE | III - Garden | Kidney (KD) | Water | Wood | Fire |
| PLANT KINGDOM | III - Garden | Pericardium (PC) | Fire | Wood | Earth |
| TOUCH | III - Garden | Triple Warmer (TW) | Fire | Earth | Metal |
| BODY | IV - Foundation | Stomach (ST) | Earth | Earth | Water |
| EARTH | IV - Foundation | Spleen (SP) | Earth | Earth | Metal |
| MATTER | IV - Foundation | Large Intestine (LI) | Metal | Metal | Earth |

The four Sacred Trinities organize the twelve content fields. Form–Motion–Meaning is a separate threefold design framework. Chakra, breath, ray and Cosmic Clock numbering are likewise not collapsed into one numerical identity. The accepted God-Harmony placement at the six o'clock line was not changed.

## 6. Detailed Pulse–Body–resource connections

The 78 identities comprise twelve self-portraits and 66 unique cross-connections. They were matched by category membership, not by trusting an old sequence number. **Pulses**, **Categories** and **Pulse Writing** preserve current portraits, domain context, rays, meridians, draft rationale and original long-form text where available.

Twenty-one Pulses have imported long-form writings in the recovered app. The other 57 retain their existing overviews; missing Deep Study or Immersive essays were not invented. **Pulse Perspectives** adds a new question, proposed Body subjects, study process and interpretation boundary for each of all 78 identities. The 66 cross-connection questions address their particular paired domains rather than repeating one generic explanation.

The relationship model contains:

- **84 Body groups and 12,843 group memberships**, separating type, region, source family and Element axis.
- **2,530 Pulse-to-group mappings.** Joining these to Group Members resolves the anatomy without storing every possible Pulse-to-mesh pair repeatedly.
- **17,776 expanded Pulse-to-classical-point rows**, carrying the Pulse and Body mapping axes. Repeated membership through two axes is not two independent pieces of evidence.
- **198 source-text point/anatomy bridges**, including named landmarks and terminology. These follow source wording, not inferred 3D proximity or a new clinical coordinate measurement.
- **35 multi-subject study sets:** twelve channel entry/source/end sets, five same-Element source-point comparison sets, and eighteen static muscle-action studies.
- **645 Pulse/resource pool records**, **606 resource/Element records**, and **1,821 resource/category routes**. Broad pools are optional studies; user-named resources rank before a pool expansion.

The resource inventory includes 400 minerals/materials, 100 oils, 100 plants, 48 animal biology records, 50 animal/plant/mythic ally records, 118 chemical elements, 23 classrooms, 48 guide records, 69 bodywork-study records, and twelve Cosmic Clock studies: **968 records** in total.

The 100 oil products link to **92 unique source-plant identities**; eight plants are additional studies. Multiple products or plant parts can share one species. No plant was duplicated merely to force a one-product/one-species count.

Existing mineral and oil reflective placements are retained as source placements. Linked-plant inheritance and selected personal-ally metaphors are new proposals. Cultural meanings are not homogenized, and unassigned allies remain unassigned. Shared color, Element or metaphor does not establish a substance's action on a tissue.

## 7. Emotions, mental context and physical conditions

The workbook preserves **all 595 original lexicon rows and all 85 support rows verbatim**, including original candidate tags and status fields. The new **State Routes** table has **733 records: 595 source signals plus 138 added study/context/region/condition terms**. This is extensive starter vocabulary, not every possible mental state or medical condition.

New routes distinguish emotions, context, named anatomy, general physical terms, conditions and voluntary symbolic interests. A positive mood is preserved alongside a sore body region. Chosen GlobalState remains explicit. Fracture, arthritis and scoliosis are not converted into a single Element diagnosis or a Pulse/oil/crystal treatment bundle.

Traditional Five Phase tissue and emotion correspondences were checked against the VA Puget Sound teaching diagram, limited to printed page 3 / PDF page 4. Other pages mix traditions and were not imported as Five Phase rules. NCCIH, NIAMS and MedlinePlus references supply the separate evidence/condition boundaries listed in **Sources**. These references do not validate every proposed sacred-scientific bridge.

No oil dose, ingestion recommendation, mineral elixir, needling instruction or condition-specific pressure protocol was generated from these joins. The intended future output is an integrated **study response** with anatomical, reflective and evidence-based material labeled separately.

### An example of the intended richer response

For “My shoulders and legs are sore, but I am happy after work,” the next engine should:

1. Keep shoulder and leg regions as two distinct anatomical subjects.
2. Preserve happy mood and work context without inferring a spiritual or emotional imbalance.
3. Offer regional anatomy and relevant static muscle-action studies first.
4. Offer BODY × TOUCH or HEART × BODY as explicitly explained Pulse study choices.
5. Allow a chosen Earth muscle or Wood sinew lens without treating it as the cause of soreness.
6. Present optional source-labeled oil, plant, mineral or tiger-ally study doors only with a clear reason. Their appearance must not imply that they remedy the symptoms.

Twelve worked examples in **Integrated Study Examples** also cover exact point comparisons, fractures, named resources, several body areas, chosen states, unknown terms and source conflicts.

## 8. Prototype identity reconciliation

The 595 source signals reference thirteen distinct Pulse-candidate tag tokens. Eleven have explicit pair metadata in the saved prototype. Two tags lack a prototype object; their category names support new alias proposals, with their numeric suffixes ignored.

| Original tag | Trusted ID candidate | Method | Status |
| --- | --- | --- | --- |
| connection_04_breath_life | connection-40 | Explicit prototype pair membership | Identity reconciled; recommendation remains unapproved |
| connection_05_plant_touch | connection-57 | Category names encoded in tag; number ignored | New alias proposal; Boda review required |
| connection_06_life_earth | connection-55 | Explicit prototype pair membership | Identity reconciled; recommendation remains unapproved |
| connection_10_heart_earth | connection-37 | Explicit prototype pair membership | Identity reconciled; recommendation remains unapproved |
| connection_11_breath_matter | connection-45 | Explicit prototype pair membership | Identity reconciled; recommendation remains unapproved |
| connection_13_life_body | connection-54 | Explicit prototype pair membership | Identity reconciled; recommendation remains unapproved |
| connection_14_cosmos_plant | connection-07 | Category names encoded in tag; number ignored | New alias proposal; Boda review required |
| connection_41_heart_breath | connection-31 | Explicit prototype pair membership | Identity reconciled; recommendation remains unapproved |
| connection_42_heart_life | connection-33 | Explicit prototype pair membership | Identity reconciled; recommendation remains unapproved |
| connection_46_heart_matter | connection-38 | Explicit prototype pair membership | Identity reconciled; recommendation remains unapproved |
| pulse_32_heart_field | connection-32 | Explicit prototype pair membership | Identity reconciled; recommendation remains unapproved |
| sp_04_heart_self | sp-04 | Explicit prototype pair membership | Identity reconciled; recommendation remains unapproved |
| sp_12_matter_self | sp-12 | Explicit prototype pair membership | Identity reconciled; recommendation remains unapproved |

All 595 signals now have candidate Pulse identity crosswalks in the review material. This resolves an identity question, not whether a Pulse should be recommended for that phrase. Two duplicate prototype IDs are preserved explicitly. **Prototype IDs** contains 88 unique identities from 90 source objects; **Signal Target Review** and **Support Target Review** retain the per-row decisions.

Do not import all original candidate tags directly into the running app. Membership reconciliation, allowed relation types, review status, exact target identity and response relevance must all be checked. A support word such as a common plant or crystal variety must not be fuzzily converted into a different therapeutic identity.

## 9. Recommended next Field Lens build

The 16 rules in **Field Lens Rules** translate this research into a concrete next implementation sequence:

1. Add stable IDs and typed relations with source, axis, direction and review status. Preserve all original source tags alongside resolved IDs.
2. Prioritize exact named subjects and body regions; handle negation, multiple regions and explicit user focus. Reduce generic instructional-word matches.
3. Deduplicate canonical subjects while keeping multiple valid study destinations. Preserve plant, oil, mineral variety and anatomy identities separately.
4. Use exact anatomy and source-text landmark relations first. Enable approved category and Element expansions as visible, optional layers.
5. Let the user choose a Pulse or GlobalState; do not silently infer a personal state from a draft tag weight.
6. Build response sections with a visible “why”: entry/context, anatomy, Pulse studies, optional resources, source/evidence notes, and next doors.
7. Keep route indexes lightweight. Resolve Body groups on demand; fetch long-form prose, images and 3D assets only when a study card/viewer is requested.
8. Verify the twelve worked examples, unknown entries, mixed positive/negative context, aliases and route cleanup before enabling the new engine.

This can produce an organized, responsive, AI-like study experience through deterministic matching and templated explanations. An online AI can later be an optional narrator over approved retrieved records. The offline core does not need AI to preserve context, rank exact subjects and expose meaningful connected studies.

The master workbook is the review/data layer for that work. It has not been installed, and search results in today's app remain those of the existing build.

## 10. Verification and open work

| Verification | Result |
| --- | --- |
| XLSX package | 40 sheets, 36 tables, seven native chart parts; ZIP integrity passed. |
| Data preservation | 410,023 saved data cells compared against the compiled source/mapping model. |
| Original source tables | 595 lexicon and 85 support rows matched directly against the original Phase 5B XLSX values. |
| Formulas | 471 saved formulas; no cached Excel error cells; the workbook error scan found no formula-error matches. |
| Interactive recalculation | Changing Earth to Water changed the planner resource count from 227 to 113. An unknown Pulse returned “Unknown Pulse ID.” Inputs were restored. |
| Join integrity | Pulse, Body, group and resource foreign-key checks passed; 78 Pulse and 3,290 Body IDs are unique. |
| Count checks | All sixteen reconciliation differences are zero. These count checks do not imply medical or anatomical completeness. |
| Visual review | Representative ranges rendered for all forty sheets; all were inspected. Updated title strips, Overview, Planner and Relationship Atlas were rechecked after formatting corrections. |
| Source preservation | All 27 catalog-file hashes matched their initial values; four original workbook hashes are listed below. |
| Workbook safety | No macros or external workbook links. Original formula text is retained as text. |

Excel was not opened on Boda's Windows device during this task. Visual and formula checks used the workbook authoring/runtime renderer plus independent inspection of the exported XLSX package. Individual prose claims in imported source writings are preserved with their source status, not independently certified by a count or formula test.

The **766-row Review Queue** contains 690 unassigned Body records, 68 current/draft Element differences, two duplicate prototype identities, and six integration/source issues. Review fields are editable in the workbook; editing them does not modify the app.

Previously tracked Body route/registration gaps, CV1 withholding, mineral locality-coordinate searches and mineral color-source reviews were not resolved or relabeled complete by this research turn. The earlier outstanding mineral counts of fourteen coordinate searches and 331 color-source reviews remain a separate queue pending a fresh source pass.

### Original workbook byte-preservation record

| Workbook | SHA-256 |
| --- | --- |
| Svobodaverse_Data_Dictionary_App_Bridge_Schema_Phase5A_v0.1(2).xlsx | `ce2d29d4509d8d0a1b4a84628d54acb91d7fe146bf831ad5b2ddcf625d8f5e49` |
| Svobodaverse_Svobodasearch_Data_Expansion_Phase5B_v0.1(2).xlsx | `d57d52ba1b7de9653bcbedbb10bfb66029ddc33a0d926bc9c7736d244d9bb4a4` |
| Svobodaverse_78_Pulse_x_Five_Element_Master_Table_Phase2_4_v0.1(2).xlsx | `181a5454570ccb22a074fe335604a61a16eb39712976cd19654926b6fc82139d` |
| Svobodaverse_78_Pulse_Five_Element_Graph_Dashboard_Phase2_5_v0.1(2).xlsx | `e686a694b52b714c56d78af5f599983fb07f2a51c179095084a32f15222bda40` |

**Master workbook SHA-256:** `16b08c20bcb335e06385e6bbb6238b0c61d5f9048a0e846fe678b25148ce187c`.

## 11. Data-sheet directory

The four front worksheets are Overview, Lens Planner, Relationship Atlas and Inputs. The remaining 36 are:

| Worksheet | Data rows | Purpose / limit |
| --- | ---: | --- |
| Pulses | 78 | Current and draft mappings are separate columns. The original 78 identities remain unchanged. |
| Pulse Writing | 774 | Original imported Field Portrait / Deep Study / Immersion content where available. Overview retained for other records. |
| Pulse Elements | 290 | A role is a symbolic mapping axis, not a strength, diagnosis or recommendation. |
| Pulse ID Crosswalk | 78 | Do not join by sequence number alone. Membership-based reconciliation retains all original values. |
| Categories | 12 | The Four Sacred Trinities group content. Form/Motion/Meaning is a separate framework. |
| Pulse Perspectives | 78 | New SvoBuilder synthesis for each of the 78 Pulses. Questions identify research pathways; they do not establish the answers as scientific findings. |
| Body Inventory | 3,290 | 3,290 source records, not 3,290 independent clinical points. Logical points, group markers, glossary terms and mesh pieces retain separate identities. |
| Body Elements | 2,664 | Original values and newly proposed tissue/cross-system mappings are separate rows. Unassigned records remain in Body Inventory and Review Queue. |
| Study Sets | 35 | Multi-point or multi-tissue views support comparative learning. Sharing an Element does not validate a therapeutic combination. |
| Body Groups | 84 | Factorized membership avoids duplicating every anatomy piece against every Pulse. Join Pulse Groups to Group Members by Group ID. |
| Group Members | 12,843 | Every member resolves to a Body Inventory row. Different mapping axes may refer to the same anatomy. |
| Point Anatomy | 198 | Exact named-landmark bridges connect a channel point to bone or tendon study without claiming those records share one Element. |
| Pulse Groups | 2,530 | Full anatomy coverage is represented by group membership. An expansion joins these rows to Group Members; it is not independent evidence for every resulting pair. |
| Pulse Points | 17,776 | Expanded classical-point study links. The same pair may appear under distinct current and draft mapping axes; do not add those as independent confidence votes. |
| Resources | 968 | 400 materials, 100 oils, 100 plants, 48 animals, 50 allies and current classroom/guide/bodywork records. Unknown Elements are not filled by color or name. |
| Resource Elements | 606 | Plant inheritance and ally metaphors are new proposals. Mineral/oil source placements retain their own scientific-evidence boundaries. |
| Resource Categories | 1,821 | Exact subject identity / domain navigation is stronger than a shared symbolic Element. |
| Original Signals | 595 | Original 595 rows preserved verbatim. Candidate Pulse/support/chakra IDs may not be runtime-safe. Use reviewed crosswalks before future integration. |
| Original Supports | 85 | Original 85 support rows preserved for review. Their wording is not a newly endorsed medical recommendation. |
| State Routes | 733 | Extensive starter vocabulary, not all possible human states or a disease ontology. Proposed Pulse lists are shared-Element study candidates, not personal prescriptions. |
| Pulse Resource Pools | 645 | Candidates are not independent evidence. Favor exact user-named resources and approved preferences over broad symbolic pools. |
| Source Workbook Rows | 5,024 | Read-only values/formula archive. Original source files remain untouched. Large rendered ranges are avoided; use filters and the source row locators. |
| Dictionary Records | 208 | The full original dictionary records are retained separately from new mapping fields. |
| Prototype IDs | 88 | Duplicate IDs are preserved and assessed by membership. A source tag must still be eligible before any later automated recommendation. |
| Tag Alias Proposals | 13 | Eleven tags have explicit prototype pair records. Two absent tags can be proposed from their named categories; numerical sequence alone is never used. |
| Signal Target Review | 595 | Original candidate Pulse tags are reconciled by source object membership. Resolution validates identity only, not relevance or clinical use. |
| Support Target Review | 85 | Do not fuzzy-match an oil, species, crystal variety or ritual into a treatment identity. Unmatched support items remain explicit. |
| Review Queue | 766 | Original source statuses remain separate. Review fields are editable. Approval here does not change the app or establish clinical evidence. |
| Field Lens Rules | 16 | Design specification for the next authorized engine build, not executable instructions to the current app. |
| Integrated Study Examples | 12 | Examples are proposed response patterns for later Field Lens development. They do not run in the current app. |
| Five Phases | 5 | Traditional teaching correspondences and current project labels. A stated emotion does not diagnose an organ condition. |
| Channels | 14 | Twelve primary channels plus Ren and Du. Extraordinary vessels do not receive a single invented Five Phase affiliation. |
| Chakra Context | 12 | Original Brightfield personal placements. These do not collapse the current app ray, Breath, Clock and proposed twelve-center systems into one numbering scheme. |
| Checks | 16 | Counts compare recovered source records, not clinical completeness. Further ID and source-preservation checks are logged in the report. |
| Sources | 23 | Source locators and status definitions for all mapping axes. Private transfer URLs and journal contents are excluded. |
| Read Me | 12 | Methods and limitations needed to use and extend this master map. |

## 12. Builder handoff

Keep the source files unchanged. Use trusted unordered Pulse membership for identity, and retain source-native versus proposed axes separately. Do not turn row counts, shared Elements or draft weights into confidence scores, condition diagnoses or treatment efficacy. Preserve lazy media loading, pause animation on ordinary route exit, and keep explicit user choices visible.

The next useful breath is to review the mapping proposals and then implement the small deterministic Field Lens improvements above in a separately authorized app-build turn. The current workbook already gives Boda a substantial browsable map of the recovered system and a transparent record of what remains uncertain.

Harmony is never broken, only understood more deeply.
