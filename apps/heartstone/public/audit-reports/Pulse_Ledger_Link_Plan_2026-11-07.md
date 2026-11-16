# Pulse writing library and shared-ledger link plan

**Date:** 7 November 2026, America/Phoenix. **Inspected edition:** private hosted HeartStone v42, source `64cb1bb2b07fa54b08f6fe6e78cce77fc8fa3779`. This is a source implementation and architecture record. Publication and live observations belong to the integrating build report.

## One study, several chosen doorways

A journal entry, an anatomical selection and a chosen Pulse can be related without becoming interchangeable claims. The original words remain intact. A suggested reading explains its match. Boda chooses whether that relationship is useful. A saved link records the exact Pulse identity and edition so another authorized app can reopen the same study rather than constructing a competing copy of it.

The Atlas is the home of Pulse identities and writing. The Svoboda-ledger can hold references to those readings alongside a journal record, body study or image study. Reading a chapter, generating a Field Lens draft, and saving a study are three separate events. A match is an invitation to study; it is not a diagnosis or measurement of Boda's spiritual state.

## Current source behavior

| Area | Inspected behavior | Implication |
| --- | --- | --- |
| Atlas identity | `public/app.js` exposes `SVO_HEART_LAB_API`, including `atlas`, `sectionId`, `pulse`, `pulseMarkup` and explicit `select(id)`. | Reuse the protected IDs. Never join a legacy document number to a current ID by numeric resemblance. |
| Three reading depths | `public/heartfield_pulses.js` retains Pulse 32. `public/heartfield_wave_import.js` supplies the other written chapters. | Preserve the original data while reviewing a new edition. |
| Existing study surface | `public/heartfield-study.js` supplies the navigator and selected study panels. | The source/draft card supplements these controls; it does not replace the Atlas. |
| Field Lens catalogue | `public/svobodasearch-adapter.js` excludes `Heart-Field pulse` and `Pulse category` node kinds. | Adding tags alone will not make these chapters eligible for Field Lens results. A deliberate adapter change and tests are needed. |
| Explicit saved interpretation | `public/private-memory-lens.js` offers a separate `field-lens-study` save action that preserves source journal identities. | Reading a Pulse should not silently create or overwrite an entry. |
| Shared timeline | `lib/ledger-timeline.mjs` recognizes First Breath sessions/completions, Guide transcripts, body, image, Field Lens and movement studies. | Typed storage exists. That does not prove Pulse relationships or every requested app doorway is implemented. |

The corpus review reconciles 21 complete unique baseline writings and 57 remaining. The earlier 22-row inventory includes a reused chapter. A rewrite adds an edition, not a new identity; a newly authored review pilot does not automatically increment the installed or accepted count.

## What the writing-library build provides

The 144 page receives a minimizable Pulse project card with a concise method, source library, review findings and downloadable identity inventories. The method and documents load on expansion rather than being fetched together at startup.

Seven original Word/text files are retained unchanged, including the supplied master **Pulse Wave Status** and the recovered full **Heart X Field Pulse 32(2).docx**. The reader checks byte length and SHA-256 before extracting body text through the existing document-reader module. It preserves Word body order and table text; formatting, pictures, headers and comments remain in the original download. One supplied Researcher text contains corrupt spans. The library labels that limitation; byte verification is not a certificate of complete readable text.

Two separate candidates load on selection: HEART × FIELD (`connection-32`) and PSYCHE × EARTH (`connection-29`). Each must declare the same section ID requested by its button and contain exactly the three distinct depth IDs `fieldPortrait`, `deepStudy` and `immersive`, with string paragraphs. Candidate text is escaped. External source links accept HTTPS only. A mismatched or malformed record is refused with a retry state.

Pulse 32 provides an original installed-reading switch. The new pilot has no fabricated original full chapter. Opening the current Atlas section requires a distinct explicit action; simply reading a draft does not change the selected section, mutate installed prose, alter ranking, write a journal or save to the ledger. Markdown downloads are labeled review drafts.

## The proposed correspondence vocabulary

Build a curated, versioned many-to-many registry. A table and its JSON export should come from the same records so the visible vocabulary and the app do not become separate authorities.

| Field | Purpose |
| --- | --- |
| `tagId` | Stable qualified identity, such as `experience:soreness`, `topic:cardiac-rhythm` or `practice:reflection`. |
| `label`, `aliases`, `language` | Human wording and explicit synonyms; preserve culturally specific terms and source names. |
| `domain` | Body region, structure, experience, action, scientific topic, practice, attributed teaching or authored metaphor. |
| `sectionId`, `editionId` | Exact Atlas identity and writing version; keep review candidates distinct from published original editions. |
| `relationship` | Distinguish `mentions`, `discusses`, `study-suggestion`, `traditional-correspondence` and `user-chosen-link`. |
| `evidenceClass` | Scientific source, attributed tradition, project-specific mapping or original reflection. |
| `sourceRef`, `locator`, `version` | Source artifact, supporting passage/table row and its exact revision. |
| `reviewStatus` | Candidate, source checked, reviewed by Boda, accepted for integration or retired, recording actual events only. |
| `constraints` | Negation, hypothetical/third-person context, ambiguity, exclusions and source limitations. |

Start from the actual written chapters and their checked sources. A shared word or color does not establish a physiological relationship. An explicitly selected user tag has different provenance from a guessed state. “My right arm hurts,” “my right arm feels better,” “my arm is not sore,” and a quotation about another person require different interpretations even when they mention the same body region.

Keep the 78 Pulse IDs, 144 positions, body-region IDs, meridian IDs, chakra placements, ray/color profiles, realms and global states distinct. Link them through explicit crosswalk records. Do not infer identity from a reused number, an emotional intensity, a symbol or an identical hue.

## The proposed saved-link contract

A chosen Pulse relationship should reference existing records instead of copying private prose or whole chapters into each app:

- Stable relationship ID, parent ledger record ID, creation time and originating app.
- Exact protected `sectionId`, chapter edition/version and candidate status where applicable.
- Relationship type, selected or matched words/tags, reason for the offer, and mapping source/version.
- Separate events for system suggestion, user selection and user decline.
- Optional body-study or movement-study IDs that retain the chosen side, region and selection.
- Owner scope, visible synchronization state and mutation identity for retry/conflict handling.

No new Pulse record kind or relationship writer was added by this build. Before implementation, inspect the server schema and authorization path to decide whether an explicit relationship object fits the existing study envelope or needs its own kind. A Pulse link does not authorize transmitting private journal prose to an AI service.

## Next complete breaths and finish line

1. **Review the source/candidate work.** Verify identity, three-depth continuity, source-to-claim fit and actual word counts. Let Boda read the candidates and record the real response. A longer edition does not certify a stronger claim.
2. **Accept a specific edition.** An expanded Pulse 32 retains the same identity and does not add another completed Pulse. A new accepted and verified-installed Pulse 29 may increase the complete count once. Preserve both ancestry and review decisions.
3. **Seed a small audited tag set.** Begin with accepted chapter passages and a few chosen body-region examples. Display why each study was offered. Keep uncertainty and ambiguity visible.
4. **Implement one explicit saved relationship.** Use a fictional journal example and chosen Pulse, save once, then reopen from another authorized doorway with the same record and section IDs.
5. **Test recovery and conflict behavior.** Check retries, offline return, user edits, competing versions and deletion. Preserve original text and distinguish a suggestion from a user choice.
6. **Extend Field Lens deliberately.** Add an opt-in Pulse suggestion adapter after the mapping and persistence contract work. A matching score is not a health probability, physiological value or measure of spiritual attainment.
7. **Extend the same contract across the suite.** HeartStone First Breath, standalone First Breath, body, image and other app doorways should read the same selected relationship and show honest sync state.

The integration finish line is concrete: a study entered once can be reopened through the named authorized app doorways with its original words, stable identity, chosen published Pulse and optional body selection, and consistent visible edit/delete results. Until that round trip is verified, the single shared ledger remains partially implemented.

## Tests, recovery and open limits

The focused module tests cover lazy loading, all seven original byte identities, card minimization, escaping, refusal of unsafe source URLs/directories, malformed depth/paragraph records, stable candidate IDs, original/candidate switching, no fabricated pilot original, no silent Atlas selection and no original-data mutation. Syntax and whitespace checks accompany them. These are source/UI-contract tests; they do not replace hosted visual verification, a real clinical source review or cross-app persistence tests.

Recovery is reversion of the isolated new module, stylesheet, index hooks, source library and report, or restoration of hosted version 42. No original Pulse text, private journal, ranking logic, laptop baseline or source document was changed by this component. Root records the final build outcome, source/recovery revision, remaining limits and audit-directory hashes.

Harmony is never broken. Only understood more deeply.
