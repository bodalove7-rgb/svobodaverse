# Brightfield encyclopedia expansion · 2.6.0

Prepared 20 October 2026. Base: deployed Site version 8, commit `462ede47564fbe6490854707564babd556746835`. The publishing workflow records the exact new commit and version. Owner-only access is retained.

## Delivered scope

- 100 essential-oil product profiles, 100 mineral/gem/rock and related material profiles, and 100 botanical profiles.
- Every oil links to its source-plant profile. There are 92 distinct source taxa because several products share a species; eight additional culturally significant plants bring the Plant Room to 100 profiles.
- 32 yoga records (24 poses and eight history/tradition entries) and 30 tai chi records (24-form sequence entries and six history/style entries).
- 362 encyclopedia articles integrated with the complete 3,640-entry study index. Anatomy model subdivisions and bilateral structures count as separate index entries.
- A searchable card view and A–Z alphabetical list view, opening at A. Each letter shows all matching names; filters and search remain available. Selecting an entry opens its existing study panel.
- Facts, descriptions, history, source links and scientific names. No new meridian, chakra or Five Element association fields are added to these encyclopedias. Earlier correspondence data remain separately identified.

## Images and capacity

222 locally hosted reference images: all 100 mineral materials, 98 plants and all 24 yoga poses. Elemi (`Canarium luzonicum`) and blue tansy (`Tanacetum annuum`) explicitly show that no reference image is available in this edition. A questionable taxonomic match was removed rather than presented as a confirmed plant photograph.

Images include photographs, specimens and historical botanical illustrations. They retain original descriptions, author attribution, license and source links; resizing and WebP conversion are disclosed. Source descriptions are not independent botanical or mineralogical authentication. Several false automated search matches (places, a horse and another ginseng species) were replaced with explicit source files after image review.

Images have a maximum dimension of 640 pixels and total 9,356,522 bytes. Public source assets total 23,409,442 bytes, versus 13,108,857 bytes before this expansion. These are asset totals, not a browser memory measurement or a hosting quota estimate. Article images are lazy-loaded; oil articles reuse the relevant plant image. The final bundled deployment may differ in size from public source assets.

## Movement limitation

The existing anatomy GLBs have no joint skin rigs or embedded animations. This edition therefore provides a separate, explicitly schematic articulated movement viewer: 14 yoga shapes and seven tai chi movement motifs, with play/pause, speed, seek, orbit, pan and cursor-oriented zoom. Transitions are illustrative; tai chi previews are not the complete 24-form sequence or validated motion capture.

The detailed anatomical body and its meridians are not posed or animated into these shapes. The existing qi flow, camera and anatomical registration remain on the original reference body. Anatomical rigging and shared deformation of surface points, routes and deep anatomy are still required to fulfill that optional extension safely and honestly.

## Source coverage

Scientific and historical references are provided in the articles. Mineral sources include the Mineralogical Society of America, GIA, USGS and NPS. Movement sources include AYUSH, UNESCO, NCCIH, SOAS and tradition-specific institutions.

Botanical and oil entries expose source-coverage qualifications. Twenty oil profiles have selected chemistry or product distinctions checked against retrieved studies; remaining profiles include editorial outlines and Kew/PubMed discovery links. This is not an exhaustive, sentence-by-sentence verification of 362 articles or all external URLs. Composition, yield and physical properties are not presented as universally fixed values. Historical use is distinguished from established therapeutic effectiveness.

## Validation and remaining limits

- Existing data/syntax, interaction, studio/index and contrast checks passed during implementation.
- Interaction regression checks verify that automatic qi channel changes preserve the open encyclopedia article, while manual channel/point selection returns to anatomy.
- Catalog checks verify counts and unique IDs, all legacy oil/mineral names, oil-to-plant links, article schemas, HTTPS source syntax, absence of new association fields, search, pagination and real delegated link clicks.
- Schematic movement coordinates are checked for finite values throughout sampled poses; the seated forward fold is specifically checked.
- Computed encyclopedia text/fact/image-credit contrast passes 4.5:1 in both themes and fullscreen (observed minimum 7.57:1). Existing control contrast checks observed a minimum 5.61:1.
- Every referenced image is checked for an existing local file, dimensions, attribution and licensing metadata. Contact sheets were visually reviewed; this is distinct from browser rendering review.
- A rendered browser/GPU pass remains unavailable in this environment; the earlier deployed-site visit encountered the owner sign-in wall. CPU/JSDOM and computed-color checks are not a visual pass. No clinical or anatomical exactness is certified by this release.

## Using the update

Choose Aromatherapy, Minerals, Plant Room, Yoga or Tai chi in the library tabs. Open the complete study index and choose **Alphabetical lists** to browse A–Z. Entries with supported schematic motion have an **Open 3D movement study** button. The anatomical atlas remains available through Body and the existing point/channel controls.
