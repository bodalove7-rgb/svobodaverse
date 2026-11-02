# Batch 09, second ten: research evidence and integration handoff

Prepared 2026-11-01 for HeartStone 0.30. This is a bounded research handoff, with no app edits or publication. The candidate JSON retains the preceding `svobodaverse-mineral-candidates/1` shape so the existing converter can be adapted rather than replaced.

## Recommendation and verified baseline

Adopt ten additional identities into the existing **Inside the Spinel Architecture — Substitution & Symmetry** parent cohort after normal integration checks. This would produce **420 catalog records** and **20 of the planned 50 Batch 09 records**. It would not complete a new fifty-record ledger.

The catalog baseline was evaluated from `data.js` and mineral batches 06–09. It contains 410 records and nine cohort definitions. All candidate IDs, names and proposed aliases were checked against every baseline ID, name and alias with case, accents, punctuation and Unicode normalization. No collisions were found. No candidate is an alias-only duplicate. Existing related-record IDs in the JSON were restricted to verified IDs in that baseline.

The next ten continue a deliberate sequence: three chromium substitutions; two vanadium comparisons; copper ferrite and its unusual occurrence; titanium/germanium 4–2 members; then tetragonal symmetry and vacancy ordering. This extends the existing first ten rather than choosing unrelated specimens to reach a number.

| Candidate | Current ideal composition | System reported by Handbook | Mohs in Handbook | IMA status / row page |
|---|---|---|---|---|
| Cochromite | CoCr₂O₄ | Cubic | Undetermined | A 1978-049 · p48 |
| Manganochromite | Mn²⁺Cr₂O₄ | Cubic | Undetermined | A 1975-020 · p134 |
| Zincochromite | ZnCr₂O₄ | Cubic | 5.8 | A 1986-015 · p241 |
| Magnesiocoulsonite | MgV₂O₄ | Cubic | 6.5 | A 1994-034 · p131 |
| Vuorelainenite | Mn²⁺V³⁺₂O₄ | Cubic | Undetermined | A 1980-048 · p231 |
| Cuprospinel | Cu²⁺Fe³⁺₂O₄ | Cubic | Undetermined | A 1971-020 · p53 |
| Qandilite | TiMg₂O₄ | Cubic | Approximately 7 | A 1980-046 · p180 |
| Brunogeierite | Ge⁴⁺Fe²⁺₂O₄ | Cubic | 5 | Rd 1972-004 · p32 |
| Hetaerolite | ZnMn³⁺₂O₄ | Tetragonal | 6 | G 1877 · p93 |
| Maghemite | (Fe³⁺₀.₆₇□₀.₃₃)Fe³⁺₂O₄ | Cubic; commonly a tetragonal supercell | 5 | Rd 2018 s.p. · p130 |

Page numbers are one-based PDF pages in the official September 2026 IMA list. A = approved, G = grandfathered, Rd = redefined. Composition and nomenclature come from that list; physical properties and occurrences come from the individual Handbook entries. Eight candidates belong to the oxyspinel 2–3 subgroup; Qandilite and Brunogeierite belong to the 4–2 subgroup under Bosi, Biagioni and Pasero's IMA-approved classification.

## Important distinctions to retain in app projections

**Brunogeierite:** the older Handbook header contains a historical oxidation-state assignment. The JSON deliberately uses the current IMA Ge⁴⁺/Fe²⁺ composition. It sources physical fields and occurrence from the Handbook without copying the superseded chemistry into the app. Keep the discrepancy visible in a source or evidence card.

**Maghemite:** the vacancy symbol is part of the current ideal formula. The bulk shorthand γ-Fe₂O₃ does not describe that ordering. The Handbook's cubic label includes a tetragonal-supercell qualification. Preserve `crystalSystemNote` alongside any simple system field; a cube glyph must remain an illustrative family symbol, not a claimed natural atomic model.

**Unknown hardness:** Cochromite, Manganochromite, Vuorelainenite and Cuprospinel have no determined Mohs value in these entries. Their Vickers indentation values measure something else. The JSON retains null rather than converting or inventing a Mohs number. Preserve `hardnessMethodNote`.

**Context:** Cuprospinel's cited occurrence concerns oxidized mine-dump material affected by spontaneous burning. Its profile must not silently turn that into an igneous occurrence. Microscope reflected-light colors are qualified where used, particularly Manganochromite and Vuorelainenite. Hetaerolite is tetragonal despite sharing the wider spinel architecture.

**Unfilled fields:** across these ten, Mohs is null four times, luster five times, streak three times and cleavage eight times. Type localities, specimen-specific care/handling, individually cited atomic-coordinate models and species-specific therapeutic correspondences are not established by this work. Unknowns should stay visible. None of these gaps prevents an honestly labeled study profile.

## Authored association proposals

Each candidate includes `correspondences: null` and a separate `authoredAssociationProposal`. These are optional contemplative authoring choices for the existing body/channel projection, not statements derived from chemistry, traditional TCM or measured physiology. The proposed values use the established channel-ID sets: Earth (SP/ST), Metal (LU/LI), and Fire (HT/SI/PC/TE). The rationale and authority note must travel with any adopted value. The root integrator owns the adoption decision and app labeling.

## Integration readiness and limits

The existing `continuity-0.28/mineral_patch.py` is a useful converter, but must not be run unchanged: it hardcodes the first ten, range 400–410, baseline 400 and a Batch 09 guard that returns if the batch already exists. An update should preserve every existing record/ID and extend Batch 09 to range 400–420 with exactly twenty members.

The factual notes above need explicit projection; the old converter only copied `formulaNote` into the evidence block. Avoid losing the Maghemite system note or the four hardness notes. Do not choose a measured chromophore assignment solely from a transition-metal formula. Leave structure models unavailable until independently sourced.

Integration consumers to inspect: catalog and LAPIDIS cohort; Temple mineral copy; source/evidence metadata; chromophore-gap profile; structure-link record; both `first-breath` and `shared-field` mineral-sky JSON projections; body constellation selection/count; derived index/search and all display counts. Current research validates identity collisions and source coverage, not a completed cross-app integration or live rendering.

## Source index for root verification

Official identity/formula/status source: [IMA-CNMNC September 2026 list](https://cnmnc.units.it/files/editor/IMA_Master_List_(2026-09).pdf), web ref `turn463view1` (previous retrieval `turn455view0`). The JSON carries each exact row page and its retrieval ref.

| Handbook entry (each one-page PDF) | Retrieval reference |
|---|---|
| [Cochromite](https://www.handbookofmineralogy.org/pdfs/cochromite.pdf) | `turn455view1` |
| [Manganochromite](https://www.handbookofmineralogy.org/pdfs/manganochromite.pdf) | `turn455view2` |
| [Zincochromite](https://www.handbookofmineralogy.org/pdfs/zincochromite.pdf) | `turn462view2` |
| [Magnesiocoulsonite](https://www.handbookofmineralogy.org/pdfs/magnesiocoulsonite.pdf) | `turn456view2` |
| [Vuorelainenite](https://www.handbookofmineralogy.org/pdfs/vuorelainenite.pdf) | `turn456view3` |
| [Cuprospinel](https://www.handbookofmineralogy.org/pdfs/cuprospinel.pdf) | `turn455view3` |
| [Qandilite](https://www.handbookofmineralogy.org/pdfs/qandilite.pdf) | `turn462view1` |
| [Brunogeierite](https://www.handbookofmineralogy.org/pdfs/brunogeierite.pdf) | `turn461view1` |
| [Hetaerolite](https://www.handbookofmineralogy.org/pdfs/hetaerolite.pdf) | `turn462view0` |
| [Maghemite](https://www.handbookofmineralogy.org/pdfs/maghemite.pdf) | `turn461view0` |

Classification and A/B-versus-site distinction: Bosi, Biagioni & Pasero (2019), [Nomenclature and classification of the spinel supergroup](https://iris.uniroma1.it/retrieve/e3835324-215e-15e8-e053-a505fe0a3de9/Bosi_Nomenclature_2019.pdf), DOI [10.1127/ejm/2019/0031-2788](https://doi.org/10.1127/ejm/2019/0031-2788), PDF pp1–3 and Table1 on p3. Web refs `turn461view2` and `turn462view3`. The classification is constituent-based and does not assert measured tetrahedral/octahedral site occupancy for each specimen.

No full source documents were reproduced; the JSON contains short factual fields and original summaries. These are research files; final source cards should retain source attribution and the IMA list's stated license information where appropriate.
