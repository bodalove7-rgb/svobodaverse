# HeartStone · Mineral Temple recovery

1 November 2026 · America/Phoenix

## Cause and scope

The hosted source already contains the 0.34 audit and 450 mineral records. The Temple renderer expected Temple-only fields such as `symbols`, `workingFamily` and `nameVerification` on every record. Batch 09 appends catalog records without those display fields. Searching the full collection called `.join()` on a missing `symbols` array before either tab could render; element relationships also assumed `.includes()` was available. The result was an empty Mineral Temple, not deletion of the mineral catalog.

The repair adapts optional display fields at read time, retains existing authored values, uses validated formula tokens for navigation, and labels unauthored helpers and pending identity review explicitly. The Temple count now follows the live collection (450 minerals, 118 elements). No source catalog, identifier, original profile, anatomy asset, journal, runtime database or local Windows installation is replaced.

## Verification

A regression check renders all 450 mineral cards and the 118-element table, follows an iron-to-Hercynite relationship, exercises search, pagination and selection of Titanomaghemite, and verifies byte-equivalent serialized catalog records before and after. The two existing 0.34 catalog checks also pass (three focused checks total).

Managed preview reported healthy, but the cloud browser could not reach its supplied URL (connection refused). Visual browser QA is therefore unverified. Build and broader check outcomes are reported in the completion message rather than inferred here.

## Hosted versus local

This is a focused hosted repair, not a claim that the interrupted 0.34 Windows ZIP was delivered or installed. The historical 0.34 report is preserved verbatim. Recovering or packaging a guarded local updater requires separately verifying the installed 0.33 baseline; refreshing the hosted Site does not install local files.
