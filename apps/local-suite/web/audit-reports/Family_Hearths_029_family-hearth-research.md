# SvobodeX 0.29: bounded family-room research

Researched 1 November 2026. This is source-linked implementation material, not evidence that features have been deployed or tested in Boda’s browser. Read-only app inspection: `/workspace/sites/svobodex-family`. No application files were changed, no browser was controlled, and no native Sites actions were taken.

## Current build truth

`app/page.tsx` contains three relevant hearths: **07 Books & Stories**, **08 Music & Harmony**, and **09 Insects & Nature**. Their existing cards are chiefly invitations/placeholders rather than complete room tools. The insect placeholder already uses `Dynastes grantii`; do not replace or rekey it casually. `app/components/FamilyRooms.tsx` currently renders a drawer/aside with saved bios, not full-page specialist rooms. Its boundary copy says photos are off. These findings support building the specialist tools as room pages rather than adding another drawer layer.

Stable member IDs are `boda`, `mom`, `brother`, and `uncle`. Display Bonnie, Mark and Tom as requested without changing those persisted identities. New notes should carry a stable record ID, member ID, timestamps and record type, and use the existing local/hosted persistence adapter rather than starting another isolated localStorage ledger. This is an architectural recommendation; the bounded research did not verify all adapter save paths.

## Mark: a useful instrument before an AI composer

The best first increment is an original **Web Audio chord, metronome and touch-piano lab**. It needs no API key, downloaded model or sound sample library. A synthesized keyboard tone is sufficient for hearing chord relationships; label it accordingly, rather than calling it realistic guitar audio or AI composition.

The JSON supplies eight ordinary open-chord voicings, standard tuning as MIDI note numbers, pitch classes and three practice progressions. Every supplied fret encoding was checked against its triad pitch classes. `null` means an unplayed string; finger numbers were deliberately omitted. The C-major progression includes F, for which no guitar fingering is supplied; a generic triad player can still play it on piano. These are original encodings of musical facts, not copied lesson material.

Prioritize these interactions:

1. Pick a root/major-or-minor chord; hear it and see its notes on the keyboard.
2. Show a supplied guitar shape alongside the same chord; keep string order visibly low E to high E.
3. Practice at 40–200 BPM, tap tempo, accent the first beat and stop immediately.
4. Save a four-bar idea with key, tempo, chord sequence and Mark’s own note.
5. Add a one-octave touch piano with an octave control and optional computer-key labels.

Create or resume the AudioContext from a click/tap. Schedule rhythm against AudioContext time, ramp gain to reduce clicks, expose volume and Stop, and clean up voices/timers on navigation. MDN specifically documents user-triggered audio startup. A unit check of chord pitch classes plus an actual browser listen/stop/navigation test is meaningful; do not claim audio timing or mobile feel is validated from source review alone.

Useful primary-source links, rather than unverified embeds:

| Resource | Role | Access and reuse |
|---|---|---|
| [JustinGuitar Beginner](https://www.justinguitar.com/beginner) | Structured guitar basics, chords and rhythm | Official free beginner website course; optional products/apps may cost. Link to lessons; do not copy videos or text. |
| [musictheory.net lessons](https://www.musictheory.net/lessons) and [exercises](https://www.musictheory.net/exercises) | Notes, notation, chord/ear exercises | Free online learning; no reproduction permission established. |
| [Ableton Learning Music](https://learningmusic.ableton.com/) | Browser exploration of beats, chords, melody and song structure | Official free learning project; link rather than import their audio/lessons. |
| [Chrome Music Lab Shared Piano](https://musiclab.chromeexperiments.com/Shared-Piano/) | Optional external collaborative piano | Direct endpoint reachable but not interactively tested. External sessions are not automatically linked to family identities. |
| [Chrome Music Lab Song Maker](https://musiclab.chromeexperiments.com/Song-Maker/) | Optional external sketching | Retrieval returned Chrome guidance. Do not promise Edge compatibility until tested. |

The core local lab should remain usable when external learning sites are offline. No model is needed for simple seeded chord suggestions. A later MIDI export is a sensible extension, but microphone analysis, transcription and full AI songwriting should not be implied by the first increment.

## Bonnie: physical books first, free ebooks as an option

Build **My Shelf**, a page bookmark and family recommendations around physical reading. Suggested fields: title, author, format, status, current/total pages, optional dates, own notes and optional loan/return details. A printable reading list and optional reading timer are useful additions; avoid making streaks or ratings mandatory.

The JSON includes four optional, verified official Project Gutenberg catalog entries: **Pride and Prejudice**, **Alice’s Adventures in Wonderland**, **The Secret Garden**, and **Anne of Green Gables**. Each catalog states public domain in the USA and offers free online reading/download options. These are reference suggestions, not assumed Bonnie favorites and not fake saved shelf records. Link to the catalog so Bonnie can choose a reader-compatible format; direct asset filenames need not be hard-coded.

A verified [Standard Ebooks edition of Pride and Prejudice](https://standardebooks.org/ebooks/jane-austen/pride-and-prejudice) provides an alternative. Its official source repository explicitly dedicates contributors’ work under **CC0 1.0**; underlying text/art is believed US public domain. Standard Ebooks’ general policy similarly dedicates its ebook production work to the public domain. This does not establish unrestricted reuse of every website asset.

Rights boundary: **US public domain is not a worldwide copyright determination.** Project Gutenberg’s packaged files also include trademark/license provisions. For this increment, supply official links and original short tags; bundle no book text or cover art. These choices keep the room useful without scraping copyrighted contemporary books. *The Hidden Life of Trees* may remain a family recommendation card, but it is not included as a free downloadable/public-domain book.

## Tom: observations, diagnostic evidence and explicit uncertainty

An entomologist-friendly notebook should retain observed date/time, broad locality, habitat/substrate, life stage, count, diagnostic features, behavior, observed host plant, photos, tentative name/rank, confidence, determination author/date and source trail. Preserve the original tentative determination when Tom later corrects it. Keep observation separate from inference. No generated decorative insect image should masquerade as a specimen photograph.

The JSON supplies **six source-linked Arizona/Sonoran study cards**: three source-reported species and three deliberate genus-level groups. No external taxon IDs or specimen identifications have been guessed. The University of Arizona monsoon article supports the first three reference profiles; the Arizona–Sonora Desert Museum’s entomologist-authored wasp chapter supports the genus-level cards. Exact locality is not required for the family view. A future optional export to iNaturalist or a specimen standard should preserve the evidence trail, rather than make the shared room a public location feed.

Taxonomy requires visible care. The JSON records the exact source spelling/name discrepancies and identifies entries still requiring a current revision/synonym check. Preserve existing app identities while Tom reviews them. The fig-beetle card was omitted pending verification. Tarantulas and millipedes belong in a separate other-arthropod comparison shelf, not the insect count.

[iNaturalist’s official license explanation](https://help.inaturalist.org/en/support/solutions/articles/151000175695) says contributors retain their content and describes default CC BY-NC licensing. Observation data and each photo/sound must be checked independently. No specimen media has been imported. [SCAN](https://scan-bugs.org/portal/) is a relevant specimen resource, but direct retrieval returned HTTP 403; do not label a SCAN integration functional. The UA article links its university insect collection; treat that as discovery/reference until its interface is tested.

## Applying all four Svobodaverse skills

The four requested skills were read in full. Their shared application here is concrete: a luminous subject-specific room with local dark-glass instrument surfaces, legible source labels, restrained pearl-centered radiance, and factual content preserved. Music can naturally use twelve chromatic pitch classes. Do not fabricate twelve insect species or assume twelve books merely to fill a symbolic frame.

Use Threefold **Form** for the saved identity/evidence, **Motion** for optional sound or interaction, and **Meaning** for source-linked study plus each person’s own words. Make Home return and stop/reset obvious. Member name and color should both identify authors; color alone is insufficient. Keep reduced motion and strong text/focus contrast. Actual specimen photos retain their colors; decorative Brightfield imagery is labeled illustrative. Private First Breath journals do not become public family content through this room upgrade.

## Deliverables and validation

- `family-hearth-content.json`: reusable room specifications, stable IDs, original chord facts, verified book metadata/official catalog links, insect study cards and 23-entry primary-source/rights register.
- JSON parses successfully; all eight supplied guitar shapes were checked against their defined tuning/triads.
- No app mutation, iframe test, mobile audio test, family save round trip, third-party login test or deployment was performed in this bounded subtask.

Key source evidence references for the parent: MDN `turn447search0`; JustinGuitar `turn449search0`/`turn449search1`; musictheory.net `turn430search0`/`turn430search1`; Ableton `turn449view1` plus official free announcement `turn430search27`; Gutenberg catalogs `turn437view1`/`turn437view2`/`turn437view3`/`turn448view3`; Gutenberg policy `turn430search26`; Standard Ebooks `turn449search8`/`turn449search10`/`turn449search11`; UA monsoon `turn437view0`; UA older landscape `turn435search5`; Desert Museum `turn449view0`; iNaturalist `turn447search1`/`turn447search5`; NCBI spelling `turn447search27`. Root should reopen a source before citing a child’s reference in its own final answer.
