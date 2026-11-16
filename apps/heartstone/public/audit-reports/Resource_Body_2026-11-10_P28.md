# Resource ↔ Body study map — P28 Researcher audit

Date: 10 November 2026. Baseline: `d7dfc26b50ae399add90eaf510882bf5264fc1d6`. Scope: shipped HeartStone oils/plants, existing master resource snapshot, actual Body study IDs, and a bounded institutional-source cohort. This is source implementation evidence; live deployment, composited browser review and Svobo-Guide paid-call checks are separate root acceptance gates.

## Result and coverage

The shipped catalogue contains **160 essential oils and 160 living plants**, not approximately 150 each. Every one of the 320 catalogue resources now has a complete inventory record and two explicitly authored study navigation anchors. The master correspondence resource snapshot contains only the earlier 100 oils and 100 plants; **120 expanded catalogue resources are outside that snapshot** and are marked individually. No resource or Body geometry was silently inserted into that older table.

| Item | Exact result | Acceptance class |
|---|---:|---|
| Oil catalogue records inventoried | 160 | Existing shipped identities retained |
| Plant catalogue records inventoried | 160 | Existing shipped identities retained |
| Named primary + helper study rows | 320 | Authored proposals; 640 typed anchors |
| Resource rows already in master resource snapshot | 200 | Source existence, not treatment validation |
| Resource rows outside that older master snapshot | 120 | Explicit coverage gap |
| Institutional research-topic doors | 7 | Preparation-specific topic navigation |
| Distinct resource rows with those new topic reviews | 7 | Limited first cohort |
| Further resource-specific placement reviews open | 313 | No fixed turnaround claimed |
| Accepted physiological or application placements | **0** | No organ/point efficacy inferred |
| Authored anchors using unknown Body IDs | 0 | Validated against actual catalog |

`public/resource-body/data.json` is the generated inventory, version `resource-body/2026-11-10.1`, schema `svobodaverse-resource-body-study/1`. Each row records stable resource ID, name, botanical identity, material distinction, existing authored primary/helper phases, both typed Body targets, status, evidence class, rationale, original source fields, master snapshot row (when present), identity reference URLs, relevant research topics and unresolved questions. The generated source manifest pins ten exact SHA-256 inputs. `scripts/generate-resource-body-study.mjs` reproducibly regenerates the map from the shipped catalogues and reviewed research notes.

## Construction and honest limits

Primary centers reuse the existing `oil-study-data.js` authored phase-to-chakra study bridge. For a living plant, that bridge remains organizational inheritance from its linked aromatic product; it does not transfer the concentrated oil's properties into the plant. The helper anchor is a new authored comparison between the resource's **existing helper phase** and one channel in that traditional Five-Phase family. The helper is a second question or viewpoint, not a measured polarity or established complementary treatment. Other channels in the same family remain visible alternatives in the rationale.

The helper defaults are Wood → LR (GB alternative), Fire → HT (SI, PC and TE alternatives), Earth → SP (ST alternative), Metal → LU (LI alternative), and Water → KI (BL alternative). Channel memberships come from the app's existing traditional map; choosing the first channel as a navigation default is our explicit construction. A color, phase name or spiritual center never establishes a physiological organ effect.

All 320 rows remain study proposals, even though their target IDs and provenance are verified. Specific organ, tissue, source-point, therapeutic, application and dose mappings remain unresolved unless separately sourced and reviewed. No primary/default study anchor is promoted to doctrinal canon or clinical efficacy. No homeopathic preparation is treated as an essential oil or living plant. No traditional reflex zone is treated as a validated anatomical projection.

## Source-reviewed first cohort

| Resource / exact material | Body topic door | Basis | Limit |
|---|---|---|---|
| Lavender oil / English lavender identity, *Lavandula angustifolia* | Head | Authored sensory-navigation frame alongside institutional aromatherapy discussion | The source does not validate an organ or chakra action; no effect is inferred for the living plant |
| Peppermint oil, *Mentha × piperita* | Abdomen | Specific enteric-coated preparations are discussed in digestive research | Does not validate arbitrary product use, skin placement or peppermint leaves |
| Rosemary oil, *Salvia rosmarinus* / *Rosmarinus officinalis* | Leg | EMA traditional-use monograph summary includes certain medicinal preparations and leg/muscle/joint contexts | Traditional use is not trial proof; direct page access returned HTTP 429, product-level follow-up open |
| Tea tree oil, *Melaleuca alternifolia* | Foot | Limited athlete's-foot research provides an inspectable topic | No diagnosis, application instruction or transfer to lemon tea tree |
| Ginger living-plant identity, *Zingiber officinale* | Abdomen; knee | Preparation-specific nausea and uncertain joint research | Does not transfer to distilled ginger oil or ginger lily |
| German chamomile living-plant identity, *Matricaria chamomilla* / *M. recutita* | Jaw-region proxy for mouth topic | Institution discusses distinct oral/mouth preparations and uncertain evidence | Jaw is an authored navigation proxy; no transfer to oil, Roman or Cape chamomile |

This is **seven topic records on seven distinct catalogue resource rows**; lavender's botanical identity discussion touches both oil and plant records. The sources were read for the exact claims above, not used as a blanket endorsement of the 640 authored anchors.

Institutional references:

- [NCCIH — Lavender](https://www.nccih.nih.gov/health/lavender): preparation distinctions and uncertainty about aromatherapy benefits.
- [NCCIH — Peppermint Oil](https://www.nccih.nih.gov/health/peppermint-oil): formulation-specific digestive research and limited topical studies.
- [EMA — Rosmarini aetheroleum](https://www.ema.europa.eu/en/medicines/herbal/rosmarini-aetheroleum): official search-retrieved traditional-use monograph summary; direct page returned HTTP 429.
- [NCCIH — Tea Tree Oil](https://www.nccih.nih.gov/health/tea-tree-oil): identity and limited skin-condition research.
- [NCCIH — Ginger](https://www.nccih.nih.gov/health/ginger): specific preparations, evidence quality and scope.
- [NCCIH — Chamomile](https://www.nccih.nih.gov/health/chamomile): German chamomile identity and insufficient reliable evidence.
- [NCI — Aromatherapy with Essential Oils (PDQ)](https://www.cancer.gov/about-cancer/treatment/cam/patient/aromatherapy-pdq): routes and mixed research, without oil-to-organ validation.
- [NCCIH — Reflexology](https://www.nccih.nih.gov/health/reflexology/): hand/foot map beliefs and evidence limits, not a mechanism validating oil placements.
- [NCCIH — Ayurvedic Medicine](https://www.nccih.nih.gov/health/ayurvedic-medicine-in-depth): distinct traditional concepts/preparations need their own review.
- [NCCIH — Homeopathy](https://www.nccih.nih.gov/health/homeopathy): distinct preparations and little evidence of effectiveness for specific conditions.

The last three system-boundary sources were reviewed through the official retrieved page summaries. No verbatim quotations are required for this report. Full concise source records and material-specific limits are retained in `public/resource-body/research.json`.

## Boda's visible study loop

The directory at `/resource-body/` supports all 320 records, botanical/name/phase search, oil/plant filtering, paginated browsing, source details and explicit Body doors. A selected row's main card opens primary and helper studies and any material-specific research topics. Every target is one of the Body's actual typed centers, channels or regions.

Lavender's primary door is `/?studyKind=chakra&studyId=heart&resourceBody=oil%3Aoil-oil01&resourceBodyRole=primary#body`; the helper opens KI. The root `overlay.js` include adds an arrival card naming **Lavender** and stating why this exact Body target was selected. For the primary chakra study it also attaches a small named HTML label to the same existing illustrative heart-center position, following camera changes. The label is a separate interpretation overlay, not a new anatomical landmark, oil application point or modification of the center's coordinates.

The resource context is validated against the selected row, role and exact current Body target. A forged resource, mismatched target or unrelated research-topic ID is ignored. No remote target URL is accepted. Clearing resource context removes only its query parameters and overlay. Loading or opening these pages does not initiate a model call or write journal data. The Guide can cite the same row and its exact Body link; it must preserve status and material scope in any explanation.

## Health and implementation checks

`node --test scripts/test-resource-body-study.mjs`: **10 passing tests**, including exact catalogue counts, all 640 target IDs, stable local door round trips, lavender primary/helper identities, source hashes, deterministic regeneration, material/taxon non-transfer, forged-context rejection, botanical search, DOM source rendering and pagination. Syntax checks passed for the generator, directory module and overlay module.

The directory renders 20 rows initially, with 50/100-row choices. The Body overlay fetch is gated to an explicit resource query on the Body route; ordinary app navigation does not load the 320-row dataset through this module. Readiness uses a bounded 30-second MutationObserver, with no animation-frame loop or interval polling. The projected label updates only on existing camera-control changes, resize or visibility changes, and its listeners are removed when leaving the Body or clearing context. Existing anatomy, point registrations, controls, source numbers and phase colors are untouched. Directory identity framing reads the app's existing Ruby seed token; it does not recolor scientific imagery.

Root's live gates remain: directory readability at desktop/narrow sizes; lavender's arrival card, selected heart-center display and projected label; helper KI route; camera/resize response; leaving/returning cleanup; and the Guide's correct wording for the source status. Source tests alone do not certify rendered GPU geometry or all four deployed apps.

## Next complete steps

1. Verify the lavender directory → primary Body → helper Body → sources loop live.
2. Integrate the versioned map into the app source catalogue and retrieve exact records by stable resource ID; retain authored/candidate status and zero accepted treatment placements.
3. Choose the next bounded identity cohort for targeted organ/tissue/region review. Expand by an exact material/preparation/tradition question, never by distributing a quota of oils across organs.
4. Reconcile the 120 newer catalogue resources with a future master correspondence release, preserving current IDs and the older snapshot's provenance.
5. Add reviewed Ayurveda/reflexology/chakra source variants only when a named source supports that exact resource and concept. Keep alternatives side by side; do not collapse them into one clinical map.

The inventory/navigation finish line is source-complete this build. The physiological-placement project is not complete and has no defensible time estimate from the present evidence. A useful acceptance boundary is exact source-labeled visual study navigation now, followed by independently reviewed material-specific cohorts.
