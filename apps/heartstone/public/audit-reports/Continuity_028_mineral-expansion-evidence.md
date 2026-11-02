# Mineral expansion research — 1 November 2026

Research only. No application source, journal, canon mapping or live installation was changed by this review. The candidate JSON is a reviewable increment; it is not a claim that ten complete profiles have already been published across all apps.

## Recommendation

Begin with **10 sourced mineral-species profiles**, using the theme **Inside the Spinel Architecture — Substitution & Symmetry**. These extend the existing family-led geological architecture ledger and reconnect to Franklin zinc minerals, iron oxides, deep Earth and lunar basalt. After the catalog-to-sky/index/structure pipeline has a reliable validation step, increase to approximately 25 profiles per increment. A declared 50-record parent cohort can be completed through five ten-record increments; its displayed status and count should remain honest while work is in progress.

The cost is primarily evidence and integration, not typing fifty names. Each released profile needs identity checks, source links, careful distinctions among species/variety/rock/group, physical-property verification, an explicit correspondence decision, search/index inclusion and a truthful structure/spectrum availability state. Ten is manageable alongside the current UI, journal and body work. Fifty to one hundred at once would amplify existing sourcing debt.

## Baseline inspected

Evaluating `public/data.js` followed by `public/mineral_batch_06.js`, `_07.js` and `_08.js` in an isolated JavaScript context yielded **400 records with 400 unique IDs**, and eight cohort ledgers. The evaluation read data only. ID, name and alias comparison normalized Unicode accents and punctuation: none of the ten candidates collided.

The existing 400 are **catalog records, not 400 distinct accepted mineral species**. The catalog intentionally also includes varieties, groups, rocks and mineraloids. Examples include Amethyst, Ruby, Garnet, Lapis Lazuli and Obsidian. Several profiles explicitly retain seed/source-to-verify language. An exact-name hit in the IMA list does not verify every property in a profile.

No applicable `AGENTS.md` was found in the site root, its relevant ancestors or `public`. The Threefold/Twelvefold skill, integration decisions and relevant researcher guidance were consulted. Mineral identity, crystal geometry, authored correspondence and personal interpretation remain distinct.

### Existing intentional 50-record cohorts

| Ledger | Theme | Selection logic |
|---|---|---|
| 01 | The Founding Spectrum | Recognizable gems, rock-forming anchors, native elements and personal resonance establish the initial vocabulary. |
| 02 | Rarity, Transformation & Mineral Responsibility | Rare gems, unusual silicates and ores broaden study while retaining care and fragility. |
| 03 | Mineral Families & Geological Architecture | Families reveal substitution, crystal systems, metamorphic grade and environment. |
| 04 | Groundwork, Pegmatites & Arizona Copper | Common foundations lead to pegmatites and Arizona copper/locality memory. |
| 05 | Desert Waters, Silver Veins & Oxidation Fronts | Water concentration and ore alteration connect evaporites, silver history and stewardship. |
| 06 | Arizona Microcosms & Global Kinship | Twenty Arizona microminerals lead into thirty global family comparisons. |
| 07 | Light, Impact & Deep Earth | Franklin light, tellurides, pressure phases and meteorite minerals follow light inward. |
| 08 | Waters of Return & Soft Earth | Clays lead through hydration, zeolites, basin salts and hydrated phosphates. |

Source of this table: the actual cohort metadata in the four evaluated local files; full metadata and membership are preserved in `current-mineral-inventory.json`.

## Proposed ten-record study increment

The [current official IMA-CNMNC list](https://cnmnc.units.it/files/editor/IMA_Master_List_(2026-09).pdf) was opened from the [commission's home page](https://cnmnc.units.it/), which identifies its September 2026 revision. The following names, ideal formulae and status codes were checked there. Each crystal system was checked in its individual Mineralogical Society of America *Handbook of Mineralogy* entry.

| Candidate | Ideal formula with valence where useful | Crystal system | IMA status | Handbook source |
|---|---|---|---|---|
| Hercynite | Fe²⁺Al₂O₄ | Cubic | G | [Entry](https://www.handbookofmineralogy.org/pdfs/hercynite.pdf) |
| Gahnite | ZnAl₂O₄ | Cubic | G | [Entry](https://www.handbookofmineralogy.org/pdfs/gahnite.pdf) |
| Galaxite | Mn²⁺Al₂O₄ | Cubic | G | [Entry](https://www.handbookofmineralogy.org/pdfs/galaxite.pdf) |
| Jacobsite | Mn²⁺Fe³⁺₂O₄ | Cubic | A | [Entry](https://www.handbookofmineralogy.org/pdfs/jacobsite.pdf) |
| Magnesioferrite | MgFe³⁺₂O₄ | Cubic | G | [Entry](https://www.handbookofmineralogy.org/pdfs/magnesioferrite.pdf) |
| Magnesiochromite | MgCr₂O₄ | Cubic | G | [Entry](https://www.handbookofmineralogy.org/pdfs/magnesiochromite.pdf) |
| Trevorite | NiFe³⁺₂O₄ | Cubic | G | [Entry](https://www.handbookofmineralogy.org/pdfs/trevorite.pdf) |
| Coulsonite | Fe²⁺V³⁺₂O₄ | Cubic | Rd | [Entry](https://www.handbookofmineralogy.org/pdfs/coulsonite.pdf) |
| Ulvöspinel | TiFe²⁺₂O₄ | Cubic | G | [Entry](https://www.handbookofmineralogy.org/pdfs/ulvospinel.pdf) |
| Hausmannite | Mn²⁺Mn³⁺₂O₄ | Tetragonal | G | [Entry](https://www.handbookofmineralogy.org/pdfs/hausmannite.pdf) |

G means grandfathered, A approved, and Rd redefined. These codes should remain precise rather than collapsing every valid species into an invented approval number. Official-list locations, using PDF page counts beginning at one: Hercynite 92; Gahnite/Galaxite 79; Jacobsite 103; Magnesioferrite/Magnesiochromite 131; Trevorite 220; Coulsonite 50; Ulvöspinel 224; Hausmannite 90. The Magnesiochromite row straddles a page boundary and was located by opening the nearby magnesium entries after the tool's direct text-find missed it.

[Bosi, Biagioni & Pasero (2019)](https://iris.uniroma1.it/retrieve/e3835324-215e-15e8-e053-a505fe0a3de9/Bosi_Nomenclature_2019.pdf), DOI [10.1127/ejm/2019/0031-2788](https://doi.org/10.1127/ejm/2019/0031-2788), provides the IMA-approved supergroup framework. All ten belong to the oxyspinel group. Ulvöspinel belongs to its 4–2 subgroup; the other nine belong to the 2–3 subgroup. Hausmannite deliberately closes the sequence because family membership does not make every member cubic. Formula constituents A and B should not be presented as a measured site-occupancy model.

The candidate JSON also records sourced hardness where available, habit, color, luster, streak and locality summaries. Null means **not verified**, never “none.” Natural-sample substitutions and older Handbook generalized formulae are distinguished from the newer official ideal formulae. Study localities are not relabeled type localities.

## Correspondences: proposal, separate from facts

No species-specific traditional TCM authority was established for these ten. The JSON therefore leaves `correspondences: null` and places optional authoring ideas in `authoredAssociationProposal` with a pending status, rationale and explicit evidence class. This prevents an attractive metaphor from silently becoming canon.

The tentative pattern uses Earth for steady form and geological foundations, Metal for discernment within related identities, and Fire for documented high-temperature/igneous origin. Those are **authored contemplative themes**, not clinical properties or a chemical inference. Existing phase-to-channel vocabulary can be reused if a proposal is adopted: Earth → SP/ST; Metal → LU/LI; Fire → HT/SI/PC/TE. Channel names and polarity are existing app data. Do not fabricate a unique meridian, ray, chakra, mineral deposit or anatomical point for a mineral to complete a table.

Stable candidate IDs have the form `pending:lapidis:spinel-architecture:hercynite`; proposed catalog IDs remain the plain stable mineral slugs. Existing records and saved links need no ID replacement.

## Current schema and integration dependencies

| Consumer / file | Current behavior | Requirement before publishing an enlarged catalog |
|---|---|---|
| `public/data.js`, batch 06/07/08 files | Compose the LAPIDIS array; later batches check ID/name collision before append. | Use stable IDs and stronger ID/name/alias collision checking. Keep new scientific facts and authored reflection separately sourced. |
| `public/app.js` around `renderLapidis` and cohort ledger | Browsing, filtering and count text generally derive from array length. Cohort cards display actual member count. | A ten-record reviewed increment is feasible; do not label it a completed 50-record ledger. Verify selection and deep links. |
| `public/first-breath/mineral-sky-v03.json` | A separate 400-record projection with `{id,name,system,element,channels}` and the twelve-channel palette. | Regenerate from the reviewed shared catalog; preserve existing IDs and every authored partner. Appending LAPIDIS alone does not refresh this snapshot. |
| `public/first-breath/mineral-sky-v05.js` | Strictly validates 400 records/IDs, loops to 400 and reports diagnostics as 400. Older v03 does the same. | Replace count literals with validated catalog metadata/data length. Keep the same identities in standard and celebration modes. |
| `public/first-breath/first-breath-radiance-v05.js` | Default/sanitizer star count and several labels are fixed at 400; old v03 also contains fixed text. | Update the active module and actual startup imports. Avoid an obsolete cache/module presenting different counts. |
| `public/body3d/mineral-constellation.js` | Reads the LAPIDIS array dynamically but allocates a 400-instance mesh and offers “up to 400.” It filters authored meridian matches and places deterministic symbolic anchors along existing routes. | Resize capacity safely and derive labels/counts. New catalog data does not require moving anatomy or adding acupoints. Preserve visibility filtering and route registration. |
| `public/temple_catalog_data.js` | Separate large Mineral Temple snapshot, currently 400 records; coverage text explicitly says most field-level auditing remains open. | Update through a shared projection/generator rather than hand-maintaining a second truth. Preserve field-level completeness flags. |
| `public/mineral-temple.js`, `public/rainbow-bridge.js` | Material Temple and structure/bridge records iterate the Temple snapshot. | Verify new IDs reach these consumers and that “structure unavailable” is truthful. LAPIDIS additions alone are insufficient. |
| `public/mineral-structure-library.js`, `public/navigation-catalog.js`, `public/phone-layout.js`, page headings | Several descriptions say “400-mineral” or “Browse 400.” | Derive current count where it describes the current catalog; preserve historical build reports as history. |
| Crystal models, chromophores, Raman spectra | Separate source-driven availability; existing mineral ID does not imply a cited coordinate/spectrum/model exists. | New entries may link known comparisons without inventing coordinates, spectra, optical mechanisms or reference data. |
| Journal / Field Lens links | Stable study IDs can connect entries to catalog subjects. | Add aliases/index records without migrating or duplicating journals. A viewed mineral is study context, not evidence of an imbalance or treatment need. |

The existing body currently colors its mineral marker from the first specimen palette color. First Breath uses the authored channel palette with yin/yang behavior. Any unification should keep **natural specimen color**, **channel color**, **ray halo** and **selection highlight** as separate roles. Adding a mineral must not flatten this distinction.

### Minimal release verification

1. Evaluate the composed catalog: unique stable IDs, unique normalized names/aliases, no orphan related IDs and an explicit actual count.
2. Verify a representative new profile is selectable in LAPIDIS, searchable in the master index and reachable from its stable link; returning restores context.
3. Generate every consumer projection from the same reviewed source; compare IDs, formula/system flags and correspondence provenance across snapshots.
4. Confirm new marker capacity, equal standard/celebration identity sets, preserved channel polarity, and no anatomy/point-coordinate change.
5. Confirm model/spectrum absences remain visible and are not replaced by a generic crystal glyph advertised as a sourced atomistic model.

## Deliverables

- `mineral-candidates-spinel-architecture-10.json` — ten structured, collision-checked research candidates, optional pending correspondence proposals and field-level sources.
- `mineral-expansion-schema-audit.json` — current cohort metadata, schema and phase/channel vocabulary.
- `current-mineral-inventory.json` — evaluated baseline identities/aliases and correspondence seeds, plus all cohort memberships.

These artifacts are deliberately useful before a publication decision. They do not claim a live app upgrade or any untested cross-app synchronization.
