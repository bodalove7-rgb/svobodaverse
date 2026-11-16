# Mineral integration map and reusable per-entry checklist

10 November 2026 · P30 · HeartStone baseline version84 / `b0b9050ce2ae391016fd751070ed6dd0cd526706`.

Scope: a full static first-party dependency scan across `public`, `lib`, `app` and `scripts`, followed by inspection of the mineral data flows below. Vendor code, generated App Knowledge chunks, stored governance originals and table payloads were excluded from keyword discovery; relevant table payloads were counted separately. The initial scan covers324 first-party source files,109 with mineral/related keywords. [Exact discovery receipt](/mineral-expansion-review/p30-static-scan.json). This is source coverage, not a claim that every card, GPU mode, room and responsive viewport was opened live.

## Entry contract

Before any batch, record stable ID, material kind, species parent/variety/locality-case identity, source ordinal, chemical class, formula and element-role provenance, crystal system/structural order, physical facts with missing values, UI palette versus observed color, exact sources, and typed authored associations with rationale/status. The proposed16-family and24-room identifiers are additional versioned facets, not replacements for chemical classes or twelve Brightfield hearth colors.

## Surface-by-surface map

| Surface / route | Current owning source | Per-entry treatment |
|---|---|---|
| Runtime mineral identities, aliases and batches | `data.js`, `mineral_batch_06/07/08.js`, `mineral_batch_09*.js`, `index.html` | Required stable append, collision check and script order; preserve old IDs/order/cohorts |
| LAPIDIS library, cards/tiles, paged lists and detail | `app.js`: renderLapidisList/Detail/Subpages, renderMineralList/Detail | Derived from catalog fields; test each required field/fallback and selection |
| Mineral color mandala and field inspector | `app.js`: MINERAL_FIELD_FAMILIES, colorFieldMinerals, renderMineralColorField | Derived by classGroup/palette; do not confuse chemical filters with new themed family IDs |
| Batches and curated expeditions | `atlas.lapidis.mineralBatches`, `lapidis_v11.js` | Required cohort bookkeeping; a custom immersive expedition is optional and separately authored |
| Mineral/Periodic Temple,118 element profiles, working-family filter | `temple_catalog_data.js`, `mineral-temple.js` | Required mirrored registration; element-token bridge derived from checked symbols/formula; preserve element identity |
| Formula / element bridges from LAPIDIS | `app.js`: renderMineralFormulaBridge; mineral library symbols | Derived where formula grammar is supported; explicit symbol list when justified; no token-to-concentration claim |
| Older three-profile periodic pilot | `periodic_table_pilot.js` | Historical secondary object; do not mistake it for the active118-element Temple or rebuild118 profiles for each mineral |
| Atomic / host structure directory | `mineral-structure-catalog.js`: links/models | Required explicit exact/host-series/nonunique/pending status; no invented coordinates |
| On-demand atomic viewer and CIF/source links | `mineral-structure-library.js`, `classroom-structure.js`, `assets/mineral-models/` | Reuse a justified source model or source a new one; verify cell/composition/sample/conditions and return; retain bounded cache and explicit viewer lifecycle |
| Crystal growth/lattice/geometry tools | `crystal-growth.js`, structure library, classroom geometry links | Conditional source/model support; an empirical lattice/habit is not automatically a macroscopic specimen model |
| Chromophore cards and color research | `chromophore-data.js`, `chromophores.js` | Required profile or explicit research gap; formula/UI hue alone cannot establish color mechanism |
| Phenomenal gems and optical showcases | `phenomenal-data.js`, `phenomenal.js`, `phenomenal-media.js` | Optional material-specific phenomenon/media assignment; do not fill all records by assumption |
| Refractive-index and spectroscopy cabinets | `spectroscopy_cabinet.js`, app refraction study data | Optional cited optical records; preserve actual wavelength/conditions and measurements; missing is acceptable |
|2D Body constellation, mineral index, focused detail | `app.js`: renderBodyIndexMinerals, renderBodyMap/Focus | Derived from catalog and authored channel fields; selection must remain a symbolic relationship, not an anatomical deposit |
|3D Body constellation and mineral reading | `body3d/mineral-constellation.js`, `body3d-runtime.js` | Derived list/count; bounded star display. Explicit selection/notes and LAPIDIS return need verification; authored route stars are not acupoints |
| Body → Field Lens / First Breath study handoff | `body-study-links.js`, `portable-study.js`, movement/Body contracts | Preserve explicit study context and return. A new native Guide target type is a separate capability, not implied by one catalog row |
| Master Index, search and related rooms | `app.js`: master-index entries/search; `research-search.js`, `rainbow-bridge.js`, `classroom-expansion.js` | Mostly derived from catalog; verify name/alias results and stable direct selection; no separate page per keyword |
| Correspondence resource rows | `correspondence/resources.json`, `resource-elements.json`, `resource-categories.json`, `sources.json`, `sheets.json` | Required additive typed rows and source IDs; retain original source-workbook rows as history |
| Current workbook/CSV download | `correspondence/index.html`, `spreadsheet-export.mjs` | Derived from published JSON plus private overlays. Test current export path; original upstream OneDrive workbook is not silently edited |
| Full table retrieval for Svobo-Guide | `terra-methods/source-index.json`, `scripts/generate-terra-source-index.mjs` | Required rebuild, full-row coverage and query smoke; a table quote is not a verified correspondence |
| Reviewed source quotation registry | `study-memory/relationships.json`, `lib/relationship-evidence.mjs`, compatibility records | Add source-backed quotations deliberately; preserve old objects/private annotations and version compatibility |
| Source coverage/orientation | `study-memory/coverage.json`, `lib/terra-orientation.mjs` | Refresh exact totals and remaining gaps; keep historical receipts dated |
| Field Lens candidate pools and Pulse-resource links | `correspondence/pulse-resource-pools.json`, source/ranking contracts | Optional explicit curated association; do not add a new mineral to all78 Pulses or infer personal suitability from shared phase |
| First Breath hosted/standalone mineral sky | `shared-field/mineral-sky-v03.json`, `first-breath/mineral-sky-v03.json`, active v05 renderer/lifecycle | Required stable ID/count parity for included entries; no duplicate markers or private journal migration. Retained v03 renderer has an old400 guard and is not the current scalable path |
| App Knowledge and documentation download | `scripts/generate-app-knowledge.py`, `app-knowledge/` | Rebuild inventory/quotes, explicit clipping and version; distinguish candidate source content from approved facts |
| Governance/planners/audits | `audit-reports/index.json`, project plans | Dated report, exact UTF-8 bytes/hash, recovery point and remaining limits; proposal stays labeled |
| Local laptop edition and installer | GitHub `apps/local-suite/web`, manifest/updater | Separate parity/checksum/install task; hosted publication does not update the laptop automatically |
| SvobodeX and Image Resonance | Shared study links / current protected Guide connection | No automatic duplicate catalog/renderer/key needed. Additional native mineral actions need explicit adapters; unchanged by this pilot |

## Measured baseline and old gap

At the inspected baseline, runtime/Temple/chromophore profiles and structure links each cover450 entries. The344 available coordinate models serve318 exact-name links,51 host/endmember references and17 nonunique materials;64 entries have coordinates pending. These link statuses are not a blanket proof of composition fidelity. Pectolite's existing comparison model illustrates that limit.

Before the pilot the correspondence resource tables cover400 unique mineral IDs, not450: Resources968 total rows, Resource Elements606, Resource Categories1,821. The missing50 IDs are the existing Batch09 increment (`hercynite` through `titanomaghemite`), not newly missing pilot records. See the complete missing-ID list in [the reconciliation receipt](/mineral-expansion-review/p30-reconciliation.json). After Pectolite the corresponding counts are969/608/1,823 and401 mineral IDs; the50-ID gap persists.

Both active shared/standalone mineral-sky data files already cover450 before this pilot and451 after it. The original source-writing/workbook rows and old400-item versioned renderer remain historical; neither is silently relabeled as the current catalog.

## Reusable completion checklist

1. Select the reviewed source row and decide species/variety/material/locality-case identity. Diff against every existing ID/name/alias and relevant parent.
2. Verify specific facts and source locators; keep absent facts and contested identities explicit. Assign no invented crystal system, model, chakra, phase or health benefit.
3. Append the catalog and independent mirrored Temple record once; update cohort metadata without renumbering existing entries.
4. Supply a justified atomic link or an explicit pending/nonunique status and a color profile or research gap. Add optical/phenomenon records only when sourced.
5. Append Resources, authored phase/category rows and source records; regenerate current counts/export inputs, quoted registry compatibility and full table search.
6. Keep both active First Breath sky identity files in parity. Preserve positions/old IDs and pause/dispose ownership.
7. Exercise LAPIDIS search/card → element/structure/variety → Body reading → return. Check visible source/status boundaries and that a selected ID never silently becomes another mineral.
8. Rebuild App Knowledge and the app; run preservation/data/route checks, compiled linked-route smoke when server data changes, and scoped live UI acceptance.
9. Record exact additions, source/model coverage, open gaps and rollback. One successful species pilot does not certify every other material kind.

## Batch recommendation

Finish and review the one-entry Pectolite pilot first. Next use a small mixed set to cover an exact sourced new structure, a named locality/variety, an amorphous material, a meteorite/rock and an unresolved/nonunique model. Then use25–50 entries for reviewed metadata where the pipeline is repeatable; smaller batches for new model sourcing or long-form writing. Keep the original50-record thematic batch ledger as a viewing/progress convention, independent of engineering release size.

The static scan/map is complete for this source snapshot. Full live every-card/room/performance coverage is not claimed. Larger batches need measured source and model coverage before an honest completion-date estimate.
