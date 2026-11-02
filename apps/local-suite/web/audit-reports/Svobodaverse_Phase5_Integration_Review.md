# Svobodäverse: Phase 5 review and integration recommendations

Prepared for Boda, 21 October 2026. Review only; no application source changes or deployment.

## Conclusion

HeartStone can remain the home of Svobodäverse, Brightfield can supply its detailed interactive body, and Svobodasearch can become the journal-to-study connection between them. The seven new files provide much of the vocabulary and intent needed. They do not yet provide a consistent, tested integration contract.

The immediate obstacle is not a shortage of features or records. It is that several identifiers, matching rules, clock associations, and status labels disagree. Repairing those foundations will make the existing material more useful than immediately expanding it.

The recommended first Ascension Spiral is the Skin Pilot's clock, personal-history panel, and linked details. It should record Boda's chosen reflections and spiritual framework. It should not infer spiritual attainment, physiological condition, or “mastery” from a journal mood.

## Scope and evidence

Reviewed the supplied HTML source and embedded data, all three workbook datasets, and the text and tables of all three Word documents. Compared them with the previously inspected HeartStone source and the locally available Brightfield source. Read the Brightfield Visual guidance for the visual-language review.

The HTML's actual script was executed in a Node VM with a minimal document stub to test its matching and event-handler behavior. Referential-integrity checks covered its datasets. All 595 core lexicon rows were compared with the expansion workbook. The Matrix's 12 cached dashboard formulas were independently checked against their source rows; all 12 matched. That is an independent count check, not a native Excel recalculation or a visual workbook review.

No live HeartStone browser interaction was completed. The earlier ngrok URL was blocked by the browser environment's URL policy. The uploaded standalone prototype was independently available for local review, but the local browser test could not launch because no Chromium executable was installed. Therefore this report does not certify rendered layouts, contrast, pointer behavior, mobile usability, GPU performance, or live API connectivity. Code-level tests are not a visual pass.

No comprehensive clinical, botanical, mineralogical, or religious-source verification was performed across every record. Source labels in a workbook are claims of provenance until the underlying citations are checked.

## 1. What each supplied file contributes

| Supplied file | Contribution | Assessment and next use |
|---|---|---|
| 01 — Svobodasearch Field Lens Phase5C v0.2 HTML | Runnable journal-analysis prototype with embedded datasets and result cards | A useful working demonstration. Correct matching and record resolution before connecting it to the body or history. |
| 02 — Data Expansion Phase5B v0.1 workbook | 595 signals, 53 families, support candidates, scoring rules, templates and review flags | Substantial authored vocabulary. Preserve its draft status and review flags; distinguish subset sheets from additional records. |
| 03 — Data Dictionary / App Bridge Schema Phase5A v0.1 workbook | Shared entity definitions, five states, five elements, twelve centers/channels, 78 Pulse identities and candidate relationships | Best starting point for an explicit identifier registry. It still needs adapters for real app IDs and anatomy references. |
| 04 — Deep Architecture Codex | Meaning, spiritual cosmology, center stack, principles, and provenance categories | Valuable conceptual constitution. Its symbolic claims should not become unqualified scientific descriptions or automatic personal scores. |
| 05 — Integration Audit Plan Phase5D | Inspect-first approach, independent analysis functions, adapter, laboratory route, preservation constraints | Strongest implementation guide in the packet. Follow its sequence while adapting its example filenames/framework to the existing plain-JavaScript app. |
| 06 — Skin Pilot Cosmic Clock | Brightfield palette, three-page skin pilot, three-zone clock dashboard, proposed line mappings | Concrete visual/product brief. Active-line calculation and several quality/ray/chakra associations still require reconciliation. |
| 07 — SVOBODAVERSE MATRIX v0.2.5 | Source authority, decision gates, crosswalks, current-state claims, parked ideas | Useful governance record, dated July. Refresh against October source evidence before treating its implementation statuses as current. |

### The prototype and expansion workbook

The prototype contains 595 unique signals: 118 emotion, 58 body-signal, 59 mindset/context, and 360 phrase-pattern records. It contains 85 support records: 20 oils, 20 crystals, 20 plant/herb entries, 20 touch/reflex entries, and five mantras. These are 85 support objects, not 85 unique scientifically identified substances.

Its Pulse array has 90 rows: 78 base records plus 12 appended alias rows. Because two IDs repeat, there are 88 unique IDs. This does not represent 90 distinct canonical Pulses.

The 5B workbook's body-signal, mindset/context, and phrase sheets are subsets of the 595-record lexicon. Its 150 JSON-ready signal records are also a subset. They should not be added to the total again. All 595 compared core signal rows agree with the HTML on ID, term, type, primary/secondary element and state.

Some support records are blends, practices, fungi, or broad symbolic objects: examples include lavender–rose, mineral broth, reishi, vision journaling, and an “emerald tone stone.” A scientific encyclopedia needs specific identity and classification; a reflection-support library can point to these entries without pretending they are all species, minerals, or essential oils.

Ten scoring rules and five result templates are embedded in the HTML but not used by the executing logic. This is a significant specification-versus-implementation gap.

### The data dictionary

5A supplies a workable entity vocabulary but not yet a universal identity system. Its organ records mix anatomical organs with TCM functional concepts. San Jiao should not be rendered as a newly invented anatomical organ. Anatomical, traditional-functional, and personal-symbolic relationships need distinct types.

The dictionary also needs explicit references for acupuncture points, laterality, Ren/Du, anatomical landmarks, mesh objects, and geometry versions if it is to address the full Brightfield viewer. These are additions to the bridge, not reasons to replace the existing anatomy model.

Its left-receiving/right-giving distinction is explicitly a Boda operational interpretation. Preserve that attribution. Many chakra–meridian relationships are candidates, not established classical TCM correspondences.

### Deep Architecture and the Matrix

The Deep Architecture's cycle, spiral, Alpha/Omega, initiation and co-creation principles can guide the experience. Its center stack—from Mother/White Fire and Bindu through Threefold Flame, Secret Heart, Crystal Cord, I AM Presence, Sri Boda Yantra, Cosmic Clock and Ascension Spiral—describes a spiritual cosmology. It is not an anatomical layer stack.

Its source-grounded, source-resonant, Svobodäverse-expression, TriBodas-created, Boda-direct and pending-verification categories are useful. Preserve them at the level of each relationship or assertion, rather than placing one evidence badge on an entire mixed-content screen.

The Matrix correctly separates verified availability, authority/canon status, workflow status and permission to implement. A verified file is not automatically canon; a canon concept is not automatically an approved feature. Its 7-profile/12-center crosswalk and privacy/Ascension gates remain relevant. Its “not implemented” historical entries cannot override newer source evidence: the inspected HeartStone source already contains Classroom content.

The referenced Pulse membership seal distinguishes 78 identities, 21 located writings and 57 writings not located. That is compatible with the earlier source finding of only one fully implemented Pulse experience: identity, available writing and implemented experience are different counts. The underlying seal document was not supplied here, so its contents were not independently audited.

The Matrix should coordinate decisions; it should not become a runtime database that silently activates every row. Its fixed formula ranges through row 250 and inconsistent status spellings are maintenance issues for future expansion, not current calculation failures.

## 2. Reproducible prototype findings

| Priority | Finding | Evidence | Recommended correction and acceptance check |
|---|---|---|---|
| P0 | Generic phrases dominate meaning | “I feel happy” returns Releasing as the highest state and matches grieving. “I am excited because I built a new part of my app” also returns Releasing. | Require meaningful content matches; do not score “I feel” as sufficient evidence for an unrelated emotional phrase. Positive examples must not acquire unrelated grief matches. |
| P0 | Negation and experiencer are ignored | “I am not sad” matches sadness; “My friend feels sad; I feel happy” mixes the friend's emotion into the user's result. | Track negation, subject and temporal context, or explicitly leave uncertain text unclassified. |
| P0 | No-match input gets confident-looking content | Empty input and “zxqv blorp” yield Earth/Integrating plus 12 supports. | Return “No clear match” with optional manual selection. Do not invent a state or support rationale. |
| P0 | Chakra references fail | All 2,821 chakra-reference occurrences use shortened IDs that do not match the twelve registry IDs. | Resolve aliases explicitly. Require zero unresolved references before release. |
| P0 | Pulse identity problems | 240 references unresolved; eight aliases contain source numbers inconsistent with their semantic pair; two duplicate IDs overwrite earlier records in the lookup. | Preserve the canonical 78-record registry and keep aliases separately. Review pair/title/ID together. |
| P0 | Symptom text can become an inappropriate symbolic recommendation | Synthetic “chest pain” produces no matches and falls back to Earth/Integrating/supports; “short of breath” produces a symbolic result. A general static warning remains, but no special handling exists. | Before offering wellbeing practices, add a separately reviewed response policy for potentially urgent symptom language. Do not market the matcher as medical triage. |
| P1 | Support references use a different concept than the resolver | All 1,190 references are group IDs such as support_water, while code looks for individual support IDs. | Model and resolve groups deliberately, or use reviewed individual links. Group references are not inherently invalid data; their interpretation is missing. |
| P1 | Support categories are crowded out | Category sorting and a 12-item limit produce twelve oils for the happy/excited tests. | Show relevant categories separately, explain inclusion, and allow no recommendation. |
| P1 | Bars imply distinctions they do not show | Width is capped at score × 5. All five element bars reach full width for “I feel happy.” | Normalize relative contributions and label them heuristic matches, not measured energy or probabilities. |
| P1 | Clear leaves stale results | Clear empties the input and summary but leaves scores, supports and other result areas. | Clear every result panel and selected-result state in one operation. |
| P1 | Written rules and code diverge | Embedded rules/templates are unused; mindset_context receives default type weight because the weight table uses other names. | Use one tested scoring specification and version it. |
| P2 | Accessibility and metadata need cleanup | Quick prompts are clickable spans; textarea lacks an associated label in source; title says v0.2 while embedded version says v0.1. | Use semantic controls, keyboard support, labels, focus behavior, live-result announcements and a single version manifest. Verify visually later. |

Additional checks: all 2,053 meridian references resolve within the prototype's own registry. This does not prove their authored associations are scientifically established. No signal references chakra_07/crown, although the crown exists in the registry; this is a coverage question, not a requirement to invent crown associations.

The code stores no journal history, performs no network request, exports no journal, and has no functioning body-selection API. Its computed organ scores are not displayed. It is an analysis demo, not yet the complete persistent Svobodasearch experience.

### Proposed Pulse alias reconciliation — review before applying

These candidates use the semantic pair in the alias and the 5A canonical registry. They are not silent corrections or approvals of renamed Pulse titles.

| Prototype alias | Canonical pair-matching ID |
|---|---|
| connection_41_heart_breath | connection-31 |
| connection_42_heart_life | connection-33 |
| connection_46_heart_matter | connection-38 |
| connection_04_breath_life | connection-40 |
| connection_13_life_body | connection-54 |
| connection_10_heart_earth | connection-37 |
| connection_06_life_earth | connection-55 |
| connection_11_breath_matter | connection-45 |
| connection_05_plant_touch — currently missing | connection-57 |
| connection_14_cosmos_plant — currently missing | connection-07 |

Some alias titles also differ from canonical titles. Retain alternative titles as attributed aliases where appropriate; do not use an attractive title as permission to change Pulse membership.

## 3. How the existing applications fit together

HeartStone already supplies the broader home: twelve Atlas fields, the 144-cell structure, Pulse navigation, Classroom, mineral content, index, daily states and First Breath boundaries. The earlier inspected source had 400 mineral records, 25 oil seeds/24 oil profiles, 550 live index entries, 61 mixed body points, twelve channels, 78 Pulse sections and one fully developed Pulse experience. These figures describe that source snapshot, not a fresh live-site audit.

Brightfield supplies the detailed body and study machinery. The available upgrade record reports 100 oils, 100 minerals, 100 plant entries, 32 yoga articles and 30 tai chi articles: 362 encyclopedia articles and 3,640 index entries. The 100 plant entries include 92 source-plant taxa plus eight additional plants; 100 oil products do not necessarily require 100 different source species.

Its recorded assets total about 23.4 MB, including roughly 9.36 MB of imagery and 222 images. This is not a hosting-quota or GPU-memory measurement. Lazy loading, asset reuse and separate loading of large anatomy resources remain sensible when moving into HeartStone.

Brightfield's anatomical GLBs are not rigged. Its separate schematic movement demonstration covers 14 yoga poses and seven tai chi motifs. It does not establish that the detailed anatomy and meridian geometry can already animate correctly in those poses.

Svobodasearch should connect journal language and manual selections to study material. It should offer a reviewable interpretation, let Boda revise it, and navigate to the selected record. It should not turn a keyword match into a diagnosis of meridian stagnation, organ dysfunction or spiritual attainment.

### Preserve different kinds of knowledge

| Content | Presentation |
|---|---|
| Anatomical, botanical, mineralogical facts | Scientific encyclopedia with specific sources, terminology and uncertainty |
| Classical or modern TCM relationships | Attributed traditional material, distinguished from anatomical or biomedical findings |
| Summit Lighthouse teachings | Named spiritual tradition with precise citations where verified |
| Boda's chakra/ray/meridian relationships | Personal study correspondence, editable and versioned |
| Journal interpretation | Tentative, explainable suggestion that Boda can accept, revise or decline |
| Aura/spiral visualization | Rendering of chosen inputs and authored rules, not a measurement of invisible physiology or spiritual worth |

This preserves the requested scientific encyclopedias while allowing optional personal reflection alongside them. An oil's chemical composition and a symbolic reason for considering it must not be stored as the same kind of claim.

### Identity bridge before visual merger

| Concept | Existing differences | Required approach |
|---|---|---|
| Element | element_wood versus wood | Explicit canonical ID plus aliases |
| Global State | state_01_resting, ST01_Resting, resting | One state identity; preserve original imported values |
| Channel | meridian_lu, LU, Lung; TW versus Brightfield TE; LV versus LR | Explicit channel crosswalk, no substring/pair guessing |
| Chakra | Long schema IDs versus root, brow, palm-left, thymus | Stable center identity separate from number, ray and clock line |
| Pulse | sp-04, connection-31 and compound aliases | Canonical 78 identities with separate alias table |
| Point or landmark | Different code/name/side conventions | Entity type, canonical code, side, source and geometry version |

The prior HeartStone source review identified six incorrect paired-channel index resolutions: LI→LU, SP→ST, SI→HT, KI→BL, TW→PC and LV→GB. Correct those exact-ID lookup failures before connecting navigation to the detailed body.

## 4. Body integration recommendation

Follow the 5D plan: inspect first, adapt second, integrate last. Keep HeartStone's existing body page available while a feature-flagged laboratory view receives the Brightfield viewer. A hidden route is a development convenience, not an access-control system; preserve real owner-only access.

The integration boundary should accept an entity selection and return selection changes. It should carry point/channel/landmark ID, side and requested view, rather than duplicating the viewer's geometry in HeartStone. Keep Brightfield responsible for anatomy rendering, point projection, camera operations and layers. Let HeartStone provide navigation, study text, index and journal context.

The available sources use different Three.js versions. Isolate the viewer's dependency boundary or deliberately reconcile it; do not load incompatible global copies and assume they share one scene. An iframe could be evaluated as a temporary isolation option, but authentication, embedding policies and communication must be tested before choosing it. A small module adapter is the preferred architectural candidate, not a completed design decision.

First integrated slice: select Lung from the HeartStone index, show bilateral Lung in Brightfield, select a point, keep the point and study notes visible together, and return to the originating journal result. Verify direct selection, browser back/forward, empty selections, camera control and keyboard behavior. Add the other channels and landmarks after that works.

Preserve yin/yang styling, labels, flow controls, point/source/transfer markers, Ren/Du, full-screen study layout, cross-sections and source distinctions. Surface points remain registered to the reference skin when deeper layers are exposed. Internal dashed connections remain schematic. Re-run geometric and visual alignment checks after any coordinate, model-transform or renderer change; a navigation merger alone is not proof of clinical exactness.

The source ZIP lacks the external journey-ledger server file, and the reviewed origin restrictions suggest HTTPS tunnel requests may not reach all local APIs without a deliberate configuration change. That is a source-based inference, not a live network diagnosis. Keep First Breath independently functional and make journal persistence opt-in, inspectable, exportable and deletable.

## 5. The clock, rays, chakras and colors need separate identities

There are at least three different clocks: ordinary local civil time, the traditional TCM channel time windows, and the spiritual twelve-line Cosmic Clock. They can be shown together without sharing one calculation. The Skin Pilot does not define whether its active line changes by hour, two-hour period, day, birthday cycle or another rule. A working live pointer requires that decision; it must not be guessed from the number twelve.

The Skin Pilot's proposed channel placement is not the traditional Lung-first qi-flow sequence. Preserve it as an authored symbolic arrangement if Boda chooses it, while keeping the TCM flow view intact.

### Quality conflicts within the supplied documents

| Physical clock position | Deep Architecture quality | Skin Pilot primary quality |
|---|---|---|
| 12 | Power | Power / Faith / Will |
| 1 | Love | Love / Wisdom |
| 2 | Mastery | Mastery / Love |
| 3 | Control | Control / Purity |
| 4 | Obedience | Obedience / Healing |
| 5 | Wisdom | Harmony / Integration |
| 6 | Harmony | Victory / Transmutation |
| 7 | Gratitude | Justice |
| 8 | Justice | Reality |
| 9 | Reality | Vision |
| 10 | Vision | Vision |
| 11 | Victory | Victory |

The six-o'clock discrepancy is externally checkable: the official Summit Lighthouse encyclopedia's God Harmony entry places God-harmony on the six-o'clock line. That supports the Deep Architecture value for this specific line; it does not verify every other line or personal overlay. Source reviewed 21 October 2026: https://encyclopedia.summitlighthouse.org/w/God_Harmony/en .

Ray number, chakra number, physical center and clock position also differ. For example, schema center 8 is the thymus/Secret Heart; that does not mean it must use ray 8. Brightfield currently uses ray 9/peach for thymus and ray 8/white for the left palm, while 5A's Secret Ray ordering and the Skin Pilot's clock slots express other arrangements. Do not “repair” this by moving body centers to match a numbered spreadsheet row.

The palettes have related but nonidentical purposes: the Skin Pilot's twelve ray colors, 5A's chakra display colors, and Brightfield's yin/yang element colors. Use separate semantic color roles. Example: Metal's soft yin and brighter yang styling should survive a ray-palette update. The seven color roles requested for convergence cards are not fully defined by hexadecimal values in this packet; the corresponding ledger remains necessary for exact implementation.

HeartStone already contains Brightfield token values matching much of the Skin Pilot. Verify that existing application before repeating the skin migration. Contrast, gradients and combinations still require rendered testing.

## 6. A workable first Ascension Spiral

Use the Skin Pilot's three zones as the minimum complete experience:

1. **Clock:** twelve selectable lines, central Bindu, selected-line emphasis, legend, and optional local birthday marker. Show which clock mode is active. Until a time rule is approved, manual line selection is honest and useful.
2. **Personal history:** thirty days of entries with Boda's selected Global State and chosen spiral descriptor. Allow editing, gaps and multiple entries without treating missing data as decline.
3. **Line details:** attributed quality, ray/color roles when defined, explicitly labeled optional correspondences, linked Atlas/Pulse/body references, and the last three entries associated with that line.

Store the original journal, Boda's confirmed state, optional chosen clock line, selected interpretation, timestamp/timezone and mapping version separately. Retain the matcher suggestion as a suggestion rather than replacing Boda's words. Birth information should be optional local configuration, not embedded in URLs or public source.

The Skin Pilot uses ascending/plateau/descending/turning. Earlier work uses rising/cresting/turning/deepening. Preserve each vocabulary's version; do not silently equate “descending” with “deepening” or give the words numerical spiritual rankings.

A later three-dimensional spiral could use time for vertical progression and the selected clock position for angle, with entry colors representing explicitly chosen states. That would visualize a history without claiming to measure attainment. The Deep Architecture's “height = mastery” and twelve-year cycles need separate, explicit approval and definitions before becoming runtime calculations. A chosen twelve-year symbolic cycle can be displayed as such; it is not evidence of a measured developmental law.

An aura could later use the same confirmed selections, with a visible legend and manual override. It should say which inputs drive each color or intensity. Journal text alone cannot establish that a liver meridian is stagnant or a chakra is closed.

Park automatic attainment scoring, predictions, AI spiritual narration, natal-chart logic, and additional hierarchy entities until their source, meaning and privacy decisions are resolved. These are not needed for the first useful clock/history experience.

## 7. Recommended sequence and review decisions

| Stage | Small complete outcome | Completion evidence |
|---|---|---|
| 1 — Reconcile | Reviewed identity/alias registry and explicit list of candidate mappings | Zero unresolved IDs; canonical 78 Pulse membership preserved; conflicting clock/chakra mappings remain visibly unresolved until decided |
| 2 — Repair Field Lens | Explainable text results with manual correction and honest no-match behavior | Positive, negative, negated, third-person, historical, empty and urgent-symptom synthetic examples reviewed; clear/reset and category diversity verified |
| 3 — Body laboratory | One end-to-end Lung/point journey in HeartStone using the Brightfield viewer | Browser/GPU inspection, bilateral selection, notes and camera visible together, no existing routes broken |
| 4 — Extend integration | All twelve channels, Ren/Du, glossary/landmarks and encyclopedias | Exact-ID routing and source/side provenance; alignment and accessibility regressions checked |
| 5 — Clock/history pilot | Three-zone dashboard with selected-line details and private editable history | Agreed clock calculation or explicit manual mode; correct timezone/date behavior; persistence/export/delete checks |
| 6 — Optional expansion | Richer spiral, aura and movement work | Separate requirements and evidence; no assumption that current anatomy is already rigged |

Before implementation, settle: which canonical IDs govern cross-app links; which clock qualities are source tradition versus Boda adaptations; what drives the active line; which chakra/ray palette version applies; which spiral vocabulary to retain; and where private journal data lives. These are concrete decisions to review, not claims that every named Svobodäverse role has already approved them.

The 5D laboratory-first plan and the Matrix's decision discipline are mutually supportive. They permit steady progress without rewriting HeartStone, replacing First Breath, losing Brightfield's working anatomy, or presenting draft spiritual correspondences as scientific facts.

## Appendix: reproducibility and source boundaries

Synthetic query examples used: empty string; zxqv blorp; I feel happy; I feel sad; I am not sad; I feel nothing; I feel calm; I am excited because I built a new part of my app.; chest pain; short of breath; My friend feels sad; I feel happy. The symptom examples were test strings, not reports from Boda.

Prototype matching currently retains the top 24 signals, uses permissive partial phrase matching, boosts the top five, aggregates weighted relationships, and caps bar width at score × 5. These mechanisms explain how common wording can overwhelm the intended meaning. The repair should remain deterministic and testable before adding any generative interpretation.

HTML SHA-256: c5e702fd9079adcb982d2462aa2b6b41e707371f422ba2118eee1f9fca71a8bc.

5B workbook SHA-256: d57d52ba1b7de9653bcbedbb10bfb66029ddc33a0d926bc9c7736d244d9bb4a4.

5A workbook SHA-256: ce2d29d4509d8d0a1b4a84628d54acb91d7fe146bf831ad5b2ddcf625d8f5e49.

Deep Architecture SHA-256: e1ba13976cdd5212cfc53ef6c91fd869ed225e070d2b304da793f01f84c62152.

5D plan SHA-256: da8344a56e3886d89bfc95287f5909c2200ec3dfec2351a730f32f14bb267dd3.

Skin Pilot SHA-256: b51823b8e5b61bf28879ee23f923b785573d3dc0205d5a0141fc9280834b21fd.

Matrix SHA-256: 572051634dc16e9059030aa6a0537a2677307efd23ebf701d0cc1d7642fae777.

The Brightfield comparison used available local source and its upgrade record, not a fresh deployed-version verification. The HeartStone comparison used the supplied source snapshot and prior source checks, not a successful live session. This report is a durable review record, not a claim of permanent memory or an implementation approval.

Harmony is never broken.
