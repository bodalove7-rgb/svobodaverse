# Relationship registry increment P25 — named landmarks, movement sets and continuity

9 November 2026, America/Phoenix. Source baseline: `f8f996b0abb3d02ce94aef2faec13430272ed9a3`, hosted version 70. This is an additive published-source registration increment. It neither rewrites journal records nor accepts anatomical landmarks, axes, treatment relationships or optional sacred meanings.

## Exact addition and finish lines

| Measure | Before P25 | After P25 |
| --- | ---: | ---: |
| Registry records | 1,395 | 1,472 |
| Quoted table rows in that registry | 626 | 703 |
| Point→channel links | 361 | 361 |
| Point→coarse source-region links | 361 | 361 |
| Authored movement→point study links | 47 | 47 |
| Foundation quoted rows still to register | 5,446 | 5,369 |
| Full published-corpus quoted rows still to register | 53,131 | 53,054 |

The new registry is `relationships/d2d6cf6a1b73d7db`, content SHA-256 `d2d6cf6a1b73d7db0e82719e30b72f09710fbf6ff413b3b2a814304cb80e0b41`. Exactly 77 quoted records were added:

- **42 named-landmark rows** from `point-anatomy.json`, comprising all rows associated with LU,LI,HT,SI,PC and TE point IDs. These six upper-limb channel routes also contain trunk, neck or head portions; the selection is not asserted to consist solely of arm locations.
- **35 comparative study-set rows** from `study-sets.json`: channel entry/source/endpoint sets, paired Five-Phase source-point comparisons, and static muscle-action studies including elbow, forearm, wrist, fingers, shoulders, hips, knee, ankle, jaw, neck, trunk, thumb and eye.

Each new edge retains the complete source cells, file SHA-256, source status, explicit evidence limit and a 1-based ordinal within that file’s JSON `rows` array. The existing registry convention `row = ordinal + 1` is retained separately as a legacy export locator. For example, the LU5/biceps-tendon quotation is registry `table:point-anatomy:row-4`, JSON row ordinal 3; the P24 search index calls that same source row `source:correspondence:point-anatomy:r3`. These locators refer to one quoted source row, not two independent findings.

The source values are attributed quotations. The named-landmark table explicitly says that a source-text relation is not measured spatial registration. Study-set eligibility and its no-treatment-formula limits remain visible. Registration does not independently verify a source’s anatomical claims or attach a new moving point to a mesh.

The P24 **6,072-row/41-sheet retrieval index remains unchanged**, with 47,685 other published rows still unindexed. Retrieval indexing and relationship registration are separate inventories. This turn registers 77 rows already present in that searchable foundation; it does not claim 77 additional indexed rows. Published table JSON and its source hashes were not changed.

## Four-Pass findings and implementation

**Coherence:** The registry preserves all 1,395 prior edge objects exactly and appends two complete bounded source units. Current source rows can be inspected through the existing evidence desk and source-table links. The static client registry and generated server module carry identical records.

**Drift:** The previous personal-memory contract required exact equality with the global registry version. That would make an unchanged personal note or kept study stale whenever an unrelated quoted row was appended. This is an actual integration defect for an incrementally growing catalogue, not evidence that Boda’s saved meaning changed.

**Bounded implementation:** The generator now computes a prior-version proof listing only edge IDs whose entire edge JSON is unchanged. The old 1,395-edge content reconstructs the pinned previous registry hash, proving that the prior objects were preserved. A note from that prior version remains eligible only if its own relation has this proof, remains relevant and confirmed, and passes the existing date and withdrawal rules. The response metadata preserves its original sourceVersion and names the compatibility basis; the record is never migrated or reconfirmed automatically. New or edited confirmations still require the current version.

Kept studies use a separate condition: the exact Body target-catalogue data hash must remain unchanged. The P24 Body module was byte-compared against the pinned Git baseline; its module SHA-256 is `341c3fefb773d7debecf967c3151161a540fe0eed44ac0775ec091d7735ffeaa`, and parsed catalogue-data SHA-256 is `a0036eb288e62bf9d854705822bc554d4f5083e85be79fac64f0ae796cbce54c`. Unknown or changed contracts remain stale. This compatibility does not establish physiological accuracy.

The evidence desk distinguishes current source, proven unchanged prior source and changed/unknown source. Its source display distinguishes a JSON row ordinal from the legacy export row. New confirms, withdrawals and owner-private records retain their existing routes and revision/conflict checks.

**Silent gaps:** There are still 5,369 foundation quoted locators to register, and source rows do not by themselves define a useful typed semantic edge. Wider source-review and app-adapter gates remain open. This increment does not claim all past private notes exist, were read live, or were semantically reviewed; compatibility behavior is tested with fictional fixtures.

**Field pressure:** A bounded 77-record increment avoids expanding every model prompt with the whole corpus. Registry identity lookup now uses an exact-ID map rather than a full edge-array scan for every note. The existing relevance and maximum-five-note/study selection limits remain. Per-edge proof metadata grows with supported prior versions; its eventual compaction needs explicit retention rules rather than dropping old versions silently.

## Validation

Twelve targeted tests passed across the new P25 suite and existing personal-memory suite. They verify all 77 exact source rows and hashes; complete selection of the six-channel named-landmark units; identical client/server registry content; all 1,395 prior edge objects and their pinned hash; current and prior-version eligibility; changed/deleted/unknown edges; Body-hash mismatch; corrupted prior registry rejection; exact dates, relevance, withdrawals, owner isolation, current-version confirmation and no automatic record rewriting. Generator rerun preserved the same registry version and compatibility proof.

These are code/source checks. Root integration owns the final production build, publication, live readback and Governance registration of this report. No paid model request was initiated by this Analyst task.

## Next bounded increment

Complete the remaining 156 named-landmark rows or choose another complete source unit relevant to Boda’s next active work. Continue quotation provenance and type distinctions; add semantic edges only when their exact endpoints, relationship, evidence class and source support have been reviewed. Keep the 6,072-row index, quoted-record registry, private confirmed meaning and actual moving-point registration as four separately reported states.
