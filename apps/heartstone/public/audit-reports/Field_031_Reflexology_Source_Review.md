# Reflexology expansion: bounded source audit

1 November 2026 · Research handoff for Boda's HeartStone 0.31 work. This pass supplies study content and provenance; it does not alter the app or add point coordinates.

## Ready to implement

`reflexology-study-content.json` contains five toe-reading cards, five paired longitudinal-zone records (ten side-specific IDs), six palm-line glossary entries, nine mount/central-palm entries, three acupressure/shiatsu orientation cards, sixteen existing-record-to-registered-point crosswalk entries, per-region viewer guidance and ten first-party/historical sources.

The content distinguishes a traditional map, a named metaphysical teaching, historical symbolic interpretation, a generic authored diagram, native anatomy and retained registered points. New map display does not make a new anatomical, physiological or personal inference.

## Current source truth

The current `ATLAS_DATA.reflexologyAtlas` in `public/data.js` has 61 entries: 19 feet, 12 hands, 12 ears, 6 face and 12 Yuan-Source. The commonly reported 49 count excludes the separate twelve-source-point set. Keep all of those IDs stable.

The twelve Yuan-Source records have bilateral retained 3D registrations. The ID/code crosswalk deliberately retains `source-tb4` while resolving it to viewer code `TE4`, and retains `source-lv3` while resolving it to `LR3`. Four facial records likewise resolve to existing registrations. The extra-point records `face-yintang` and `face-taiyang` have no matching registered point and should stay in the schematic view until independently sourced/registered.

There are no source points whose region field is literally `ear`. Some head/channel records attach to auricular-region or lobule meshes, but they are not registrations of the twelve auricular reflex/organ entries. Render actual ear anatomy from the named source skin while keeping the auricular treatment map separate. Do not reinterpret a principal-channel marker as an organ-reflex marker simply because it is nearby.

The existing generic reflex profile text encourages comparison of pressure and tissue quality. This pass does not validate those prompts as location-specific pressure instructions; a new study viewer can show anatomy, names and correspondence without prescribing pressure, duration or treatment.

## Toe Reading: SWIHA's own approach

The source profile follows SWIHA's five-toe elemental teaching. It is a named metaphysical profile, not TCM's Five Phases. SWIHA's 2022 first-party article explicitly favors questions and compassionate inquiry over authoritative conclusions about a person. The new cards therefore provide clearly attributed teaching themes plus original, optional reflective questions. They do not identify a person's history from toe morphology.

The older SWIHA material includes claims that bodily form records a life story. Keep that as the school's stated metaphysical premise if discussed; do not restate it as biological cellular memory. This pass intentionally omits automatic shape-to-personality, trauma or diagnosis rules. Boda's own training can later supply an explicitly attributed custom profile without overwriting the source profile.

SWIHA's main site returned HTTP 502 for direct opens during this pass; the complete indexed Toe Elements page was retrievable in search. The full 2022 and 2017 SWIHA blog articles were read successfully. The source manifest records that access distinction.

## Zone Therapy: a useful historical correspondence layer

Fitzgerald and Bowers' 1917 primary text specifies ten longitudinal zones, five on either side, with the inner-to-outer digit ordering. The JSON captures paired left/right study identities. The original book's sweeping treatment assertions are historical assertions, not outcomes adopted by the app.

Use translucent numbered teaching bands if helpful, with an explicit schematic label and an unambiguous side selector. A zone strip should not be represented as a nerve, meridian, dermatome or a measured boundary on the retained mesh. No extra organ-to-zone matrix was invented.

## Palmistry: names and map before interpretations

The JSON provides a concise glossary based on Cheiro's 1916 primary manual. Diagram coordinates are original normalized teaching anchors, not a copy of its illustration and not individualized source-skin creases. Conventional symbolic themes are brief; no life expectancy, health, moral character or future-event computation is provided. The historical word “health” is retained only as a line-name alias.

For history, the National Library of Medicine explains medieval manuscript and Renaissance print circulation, and the Science History Institute catalogs a 1685 palm chart with planetary symbols and crease names. This is sufficient for a brief history panel without asserting an uncertain single ancient origin. Some historical manuals include offensive social judgments and clinical-looking claims; the new glossary does not carry those passages forward.

The 1685 chart is marked public domain and has a museum download link, if Boda later wants a primary-object comparison card. No image was downloaded in this pass, so this handoff contains no unreviewed asset or new attribution obligation.

## Acupressure and shiatsu: preserve school differences

The WHO page verifies the identity of its standard nomenclature reference, not a new location audit of every point. The 2008 location PDF was found but timed out; it is listed as a further reference, not as newly reviewed placement validation. Existing approximate source registrations keep their existing provenance and limitations.

The Namikoshi-lineage college describes a distinct anatomical tsubo framework; the professional association describes multiple styles and meridian-informed practice. This difference matters. Add a named style/context card rather than quietly declaring all standard TCM points to be a universal shiatsu point set. A dedicated future tsubo atlas needs its own accepted source profile and registration work.

## Primary source links

- SWIHA Toe Elements: https://swiha.edu/beatoereader/toe-elements/
- SWIHA, Lauren Miller, 2022: https://www.blog.swiha.edu/the-drastic-change-in-perspective-in-the-toe-reading-community?hs_amp=true
- Fitzgerald & Bowers, 1917: https://www.gutenberg.org/files/54553/old/54553-h/54553-h.htm
- Cheiro, 1916: https://www.gutenberg.org/files/20480/20480-h/20480-h.htm
- Science History Institute, 1685 chart: https://digital.sciencehistory.org/works/cj82k868t
- NLM historical essay: https://circulatingnow.nlm.nih.gov/2023/10/12/the-palmistry-entertainment-of-praetorius-1661/amp/
- WHO nomenclature: https://www.who.int/publications/i/item/9290611057
- WHO locations, further reference: https://iris.who.int/bitstream/handle/10665/353407/9789290613831-eng.pdf?isAllowed=y&sequence=1
- Canadian College of Shiatsu Therapy: https://www.shiatsuvancouver.ca/about/shiatsu
- Shiatsu Therapy Association of BC: https://www.shiatsutherapy.ca/frequently-asked-questions/

## Integration acceptance

1. Preserve all current source geometry, coordinates and point IDs.
2. Provide native anatomy and schematic correspondence as separately named layers/modes.
3. Never derive personal assertions from a photo, shape or marker selection.
4. Restore side, selection and return context; give keyboard/touch equivalents to hover.
5. Keep private observations separate from optional traditional interpretations and from First Breath events.
6. Label every future registration/tool proposal as future until implemented and verified.
