# Svobodaverse Matrix review and current-work update

7 November 2026, America/Phoenix. Reviewed input: `SVOBODAVERSE_MATRIX_V0.4(2).xlsx`. This review updates the maintained V0.4 content in a dated working export. The uploaded source remains unchanged.

## What was checked

The source has 22 worksheets, 442 populated rows, 2,938 populated cells and 360 formulas. Of those formulas, 257 include HYPERLINK. The package contains 17 native tables and 23 data-validation rules. No stored spreadsheet error values were found. No duplicate primary IDs were found within the existing source, decision, crosswalk, project, claim, state, future-idea, build or handoff registers. The identity-reconciliation sheet deliberately records relationships between older and maintained IDs; those are not duplicate authoritative records.

The original file includes mixed date representations: Excel dates, ISO strings and prose dates. They remain preserved because a blanket conversion could change historical meaning. New working entries carry an explicit 7 November 2026 Phoenix date label. The 22 source tabs remain in their original order.

## Current-state gaps in the source

The opening dashboard and many records describe the August or October state. Examples include the Sri Yantra placeholder, native HeartStone 3D planning, an older Classroom worktree and a family-world description of SvobodeX. These are useful historical records, but they do not describe the current hosted app merely because their status column says “verified current.”

Dated addenda in README, Dashboard, Projects, Current State, Git/Build Status, Future Ideas and Changelog now point to the new current registers. Historical values and decisions have not been silently overwritten. The original dashboard formulas and native-table ranges remain tied to their historical register populations. They should not be read as a total count of every new dated addendum. The `23_LIVE_PROJECTS` sheet is the current working project list.

## Added current working registers

| Worksheet | Purpose |
|---|---|
| 20_REVIEW_NOTES | Audit findings, evidence limits, authority and synchronization rules |
| 21_PAGE_ORIENTATION | Twelve hearths, family, capabilities, how-to, return/boundary and route |
| 22_LEDGER_MAP | Writers, record kinds, storage/readers, implemented paths and integration gaps |
| 23_LIVE_PROJECTS | Seventeen current projects with priority, status, reality, next step, completion check, destination and evidence |

The working picture keeps Svoboda-ledger as the highest priority. It includes Governance, color profiles, body crosswalk, elbow/forearm, complete attachments and palpation, 78-Pulse writing, Mineral/Periodic Temples, oils/plants, Image Resonance, source baseline, performance planning, how-to portals and the proposed recorded tutorial. First Breath visual enrichment and SvobodeX app-facing work stay parked in the current priority order.

The Pulse wording preserves Boda's confirmed 21 authored readings and 78 unique identities. The remaining 57 is arithmetic from that working count, not an independent re-audit of every authored reading. A relationship identity or mirrored Atlas cell is not automatically a completed prose reading.

The current prior-build source is hosted HeartStone v34, commit `42f0a70def6e09d5ddadff703c8a01baf44ff708`. The workbook records the current-turn dashboard and color materials as prepared, with publication and live checks pending at the time of this export. The current GitHub branch is a partial code-review snapshot, not a complete deployable hosted baseline. The local laptop installation is preserved; this review does not verify a new local runtime or install an update.

## Formula, data and native-feature preservation

After artifact-tool import/export, an OpenXML comparison found zero changes to the values of original non-formula cells and zero changes to the text of the 360 original formulas. All 22 original tabs remain. The 17 source native tables and 23 validation rules remain present. No named ranges or drawing objects were present in the source package. The artifact-tool recalculation and final error scan reported no formula-error matches.

New records use collision-free identifiers: CS-018 through CS-025, GB-014 through GB-017, PR-017 through PR-022, and FI-016 through FI-019. New project IDs are separate human-readable dashboard keys, not replacements for those maintained register IDs.

The output has 26 worksheets. New current sheets were rendered for visual review; the source Current State sheet was rendered before editing. These checks verify the generated file and data, not desktop Excel's handling of external links.

## Links and Excel behavior

The source contains 114 cells beginning with Windows paths and 7 cells beginning with HTTP(S) URLs, plus formula-composed links. A path recorded in a cell is not proof that it exists now on Boda's laptop. Local `file:///` and `C:/...` links are intended for desktop Excel with the correct synced files; a hosted browser cannot open arbitrary local files through them. The preserved HTTP links were not all revalidated against live OneDrive content in this review.

The reviewed authoring workbook preserves its formulas and formatting. The hosted table is a working representation of its cell values, with edits stored separately and explicitly. Downloading/opening the workbook in Excel does not send edits back to the hosted table. Keeping them synchronized requires an explicit export and reviewed re-import or a separately implemented OneDrive integration. No automatic overwrite, cloud-file identity match or write-back capability is claimed.

## App table export

The JSON export contains all 26 worksheets. Original sheets keep their full row positions and use A/B/C column labels so source titles and headers are retained. The four new current registers use meaningful column headers. The app-ready files are `data/sheets.json` and one `<id>.json` per sheet; the current project source is `23-live-projects.json` with the requested ten-column contract. Imported text is data, not executable formulas. Formula values in the browser do not replace the preserved authoring formulas in the downloadable XLSX.

The app table’s save/export/import, owner scope and version-conflict behavior require their own implementation tests. This workbook audit does not certify those live behaviors or cross-device synchronization.
