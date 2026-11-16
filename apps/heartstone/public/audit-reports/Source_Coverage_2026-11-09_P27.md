# Source coverage and Svobo-Guide library access — P27

Date: 9 November 2026, America/Phoenix. Affected edition: private hosted HeartStone and the shared Guide backend. Opening source: `f1442289f3f4fc7931557e4a708a6637b3af05df`. This report records source implementation and local tests; publication and live UI checks are recorded by the P27 integration report.

## Outcome and finite finish line

The full existing published correspondence/Matrix corpus is now available to the read-only source-search tool: **53,757 nonblank rows across all 66 table sheets**. The former foundation-only search covered 6,072 rows across 41 sheets, leaving 47,685 rows unavailable to that tool. All 47,685 are included in this increment. The 2,102 completely blank formatting rows remain excluded. Coverage is of these exact published snapshots, not all OneDrive originals, private table edits, future files or empirical facts.

The separate evidence registry gains **968 exact resource table quotations**, a complete useful unit for mineral, oil, plant and other resource references. Registry totals are **2,596 records**, comprising **1,827 quoted table rows** plus the existing 769 channel/inventory/authored movement links. All **1,628 previous edge objects retain their exact JSON and order**, and unchanged-source compatibility proofs preserve original eligible private notes and kept studies without rewriting or reconfirming them.

| Measure | Before | P27 source result |
|---|---:|---:|
| Searchable nonblank published rows | 6,072 | 53,757 |
| Searchable sheets | 41 | 66 |
| Published rows unavailable to source search | 47,685 | 0 |
| Separate relationship registry records | 1,628 | 2,596 |
| Quoted table source rows in registry | 859 | 1,827 |
| Foundation rows awaiting quotation registration | 5,213 | 4,245 |
| Full-corpus rows awaiting quotation registration | 52,898 | 51,930 |

The last two counts are **not missing source access**: all those rows are now searchable. Quotation registration is a separate provenance catalog task. It does not need to block useful Guide retrieval, and it is not proof that the quoted therapeutic, symbolic or draft claims have been accepted.

## Faster methodology

The improved route separates three jobs. Bulk source access is generated deterministically across every named published table, with exact file SHA-256, sheet identity, unchanged cell values and 1-based JSON row ordinal. Reviewed relationship records remain small enough to inspect and annotate; new personal meanings remain explicitly confirmed owner records. Domain validation remains claim-specific and does not become complete simply because a row was copied.

The index uses normalized term postings encoded as compact base36 strings. A search decodes only requested terms. It no longer allocates a persistent token Set for each full-corpus row. Ranking considers matched terms and title columns, then a modest source-type preference so thousands of mechanically expanded membership rows do not swamp named core records. That preference is navigation relevance, not a claim that a source is empirically true. Exact source-ID requests resolve only that ID: an unknown exact ID returns no substitute.

The tool still accepts at most 600 query characters, 32 useful normalized terms and four requested rows. Its entire JSON response remains limited to 6,000 UTF-8 bytes. Individual excerpts are clipped with explicit markers and omitted-column lists; complete original cells remain in their named published tables. Every result retains its source file, SHA, sheet, JSON ordinal, source note and table-opening route. Retrieval is authenticated and read-only; no AI call, private journal write or relationship acceptance is performed by a source search.

Generated index: `source-corpus/aa0f90d5e5d56cb5`, content SHA-256 `aa0f90d5e5d56cb53f04d0370a331e2d47081173db22d6b4e499739e4d220d03`. Its hash covers sources, rows and term postings. The precise generated SHA should be read from `public/terra-methods/source-index.json` if this report's copied value and a later generation differ.

Current evidence registry: `relationships/38608d3928058e6c`. Its full hash and compatibility proofs are preserved in `public/study-memory/relationships.json`. Body target catalogue data is unchanged. Resource quotations preserve original status and source wording; they do not establish oil dosage, a physical application site, therapeutic efficacy or a new canonical Element association.

## What a source-folder URL can and cannot do

Boda's idea is feasible as an indexed reference library, but a folder URL alone gives a model neither the folder contents nor complete recall. Orientation now includes two **observed archival/reference pointers**, explicitly labeled so the Guide cannot mistake them for a current hosted source checkout:

- **HEARTSTONE_GIT**, under `SVOBODAVERSE_MAIN/BODALANTERN_BOOK/PAGES_CANON_TREAT_AS_CANON/20_TRIBODAS_GOVERNANCE`: <https://onedrive.live.com/?id=756e5d5e-0c6c-48f7-9974-b10bbb1d8c72&cid=f28336e9f522a7b4>. The parent inspection observed three June 24–25 transfer/handoff documents, not the current code tree.
- **Svobodäverse**: <https://onedrive.live.com?cid=f28336e9f522a7b4&id=F28336E9F522A7B4!sac9860bf03584d5888a7d7ee98b2cf43>. This is a broad reference folder with observed July source/codex work; it is not certified as the current hosted code folder.

The current hosted code is the versioned native Site repository. The Guide presently has no autonomous OneDrive connector. A future library adapter needs scoped file listing/read access, file/section IDs and hashes, extraction with version history, a changed-file refresh process and actual read receipts. Secret files, dependencies and build outputs should not be blindly added as conversational knowledge. Boda's relevant-data authorization is retained; it is distinct from whether that runtime adapter exists.

A practical default is: compact current orientation on every request; exact source retrieval for the question at hand; retained journal and chat continuity with scan coverage; and a traceable source-library import queue. This gives the Guide useful breadth without sending tens of thousands of rows into every paid prompt or pretending that application retrieval trains its model weights.

## Tests and performance inspection

`node --test tests/source-coverage-p27.test.mjs tests/terra-source-index.test.mjs tests/terra-retrieval-integration.test.mjs tests/relationship-increment-p25.test.mjs tests/relationship-increment-p26.test.mjs tests/personal-memory.test.mjs` passed **31 tests**. Assertions cover all current source hashes and full indexed row values, exact late-corpus locators, compact postings, unknown-ID empty behavior, bounded output, authenticated read-only tool dispatch with saved retrieval receipts, all 968 resource quotation values, prior registry reconstruction and unchanged Body compatibility. Syntax checks passed for the modified source-index and orientation modules.

Local Node inspection using `node --expose-gc scripts/benchmark-terra-source-index.mjs` observed approximately **133 ms** source-index cold load, **42.7 MiB** heap increase and sampled searches around **0.2–9.1 ms**. The full linked-service imports measured approximately **192 ms** cold load and **57.6 MiB** retained Node heap after collection. These are local process observations, **not a deployed Cloudflare isolate memory or latency certification**. The generated full index is about 23.4 MB uncompressed; actual build/publication health and deployed execution must be checked by integration. No full concurrent Worker stress test is claimed.

## Recovery and next complete steps

The opening source commit and historical audit reports remain available. Revert the P27 source-index/registry/orientation files together if recovery is needed; do not replace or rewrite private journal, annotation or kept-study records. The prior registry proof is an exact unchanged-edge proof, not blanket compatibility with hypothetical future changes.

1. Finish publication and open the source-search page in the running app; inspect an exact newly accessible late-corpus row and its provenance.
2. Make a real Guide consultation with a saved source-tool receipt to confirm deployed access, without manufacturing Boda symptoms or auto-repeating an uncertain paid call.
3. Keep adding bounded, useful quotation units and claim-specific reviewed crosswalks. Prioritize actual user questions and explicit domain joins instead of treating 51,930 unregistered quotations as an instruction to invent that many facts.
4. Prepare the OneDrive library adapter/import manifest separately. File changes need versioned refresh; merely storing another folder URL is not completion.

## Analyst perspective

The largest delay was treating source availability and reviewed relationship registration as one queue. The full published corpus can now be searched immediately, while the 968-resource increment gives relevant oil, plant and mineral rows their own exact quoted provenance. My next priority is the live retrieval receipt and Worker health gate, then useful typed crosswalks for real questions rather than undirected row accumulation. Folder-based knowledge remains a logical next library layer, but its actual connector, versioning and reading coverage must stay visible.
