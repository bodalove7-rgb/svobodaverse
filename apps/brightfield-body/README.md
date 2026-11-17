# Brightfield Meridian & Anatomy Explorer

Private owner-only educational Sites app. Existing project identity and URL are retained in `.openai/hosting.json`. Runtime is static and self-hosted: no analytics or remote APIs.

## Use

- Begin with Lung; step or play the traditional twelve-channel flow. Inspect bilateral surface routes, schematic internal connections and sourced transition descriptions. Ren and Du have separate controls outside the primary sequence.
- Rotate the real reference-body geometry with drag, zoom with scroll/pinch, or focus the canvas and use arrow keys. Switch skin, muscles, bones, organs, arteries, veins, brain and major nerves. Close-ups isolate anatomical hands, feet, outer ears and head.
- Search 361 classical point names (309 primary-channel + 52 Ren/Du), 14 selected extra-point/group records, 22 selected auricular zones or 34 traditional foot reflex regions. These are distinct systems. Extra groups are not expanded into every individual site.
- Acupressure shares TCM body points; this edition contains two clinically sourced self-care guides, PC6 and LI4, including the LI4 pregnancy restriction. Other points are study references, not self-treatment protocols.
- Browse 60 oils with botanical identity and provenance. Six oils have published point examples; 16 have practitioner meridian associations, with overlap. Channel-based point links are explicitly navigation, not direct pairings. Oils without a verified link remain unverified.
- Browse 60 gem/mineral/rock entries. Five have verified PolyU materia-medica affiliations; black onyx has a separately sourced Franks/Yuen lineage interpretation. All other TCM pairings remain unverified. The optional color-to-phase lens is an original Brightfield artistic convention and defaults off. It is not evidence of a medical correspondence.
- Save and remove personal oil/gem study links to any atlas point or zone; export as JSON. These notes are local to the browser and always marked personal. No data is transmitted.

## Build

`npm ci` then `npm run build`. Esbuild bundles Three.js and application data into `dist/app.js`; static assets are copied to `dist/`. The hosting archive contains `.openai/hosting.json` and `dist/` from the pushed source commit.

## Interpretation and limits

The model is an adult reference anatomy, built from individually named regions. Skin seams may remain visible. Meridian lines and markers are manually registered estimates, not clinically calibrated point locations or anatomical structures. Internal routes are an overview; fine branches, inaccessible sites, facial loops and proportions are simplified. No needling or clinical placement use is supported.

Reflexology correspondence claims are unproven; the 34-zone explorer is an educational starter, not a complete treatment suite. Auricular codes vary by school; only the stated selection is included. Aromatherapy associations and crystal interpretations are not established clinical efficacy. No universal oil dilution, ingestion, gem elixir, disease diagnosis or automatic treatment recommendations are supplied.

See the app's sources section and `public/licenses/ATTRIBUTION.html` for attribution and licensing. General anatomy layers retain CC BY-SA 4.0, with credited component exceptions. The organ layer includes Lissie Cowley’s kidney model under CC BY-NC 4.0 for this private, non-commercial study app; it must not be silently treated as a commercially licensed asset.

## v4 — Light, pathways and personal study centers

The main explorer now has screen-space meridian widths (1–12 px), global and per-channel brightness/width controls, individually selectable channels, point marker size/light, point labels, anatomical opacity and pearl/cosmic fields. Three visibility modes make the distinction explicit: surface clarity displays facing paths above anatomy; natural occlusion uses the depth buffer; see-through displays both sides. A contrast edge supports pearl/white meridians over skin and bone. Route samples are projected toward the skin surface between the authored anchors, while their underlying point registrations remain approximate.

The qi ball now actually travels along the selected channel, bilaterally, with pause/resume and 1–120 seconds per channel. Global speed changes preserve progress. Brightness and size are independent. Auto-switching front/back views is optional; inspection camera position is preserved during light-control changes. The twelve-channel sequence stays independent of the personal chakra wheel.

Twelve optional chakra centers follow Boda's explicit requested placements and confirmed seven-ray resolution: root white, sacral violet, solar plexus purple/gold, heart pink, throat blue, brow emerald and crown gold; left palm white crystal, right palm ruby, left sole seafoam, right sole turquoise and thymus peach. Each center has an enable switch and editable color; size/brightness/name controls apply globally. Their meridian links are personal study correspondences, with source differences noted. These visual centers are not added to the classical acupuncture point count.

`public/reference-data.js` aligns 132 point records/classifications and all twelve channel summaries to the supplied Complete TCM Reference, retaining source conflicts in a fourteen-note ledger. The DOCX/PDF are companion editions; the reconstructed TXT summarizes a separate older booklet and is not an exact duplicate. Legacy Bladder numbers are never blindly substituted for modern BL codes. The manuscript's anatomical hypotheses stay distinct from established anatomy. Brightfield color families and motion guidance are drawn from Brightfield Canon and First Eight Canon Principles v1.5; application choices are identified as adaptations, not newly sealed canon.

Checks: `npm run check` for data/syntax; `npm run test:interactions` for DOM interactions and real Three.js overlay CPU tests. Final GPU/browser visual verification is unavailable under this managed preview environment because the required control-browser capability is not exposed. This limit is not represented as a passed visual test.

### Polarity light defaults
Yang channels default to 1.15× width / 130% light; Yin channels default to 0.9× width / 80% light. These relative display settings also affect body/close-up point size and radiance, point-label treatment, channel rail, library rows and point chips throughout oil/gem/reference views. Source points retain violet identity and flow landmarks retain white identity. A dedicated restore button returns the yin/yang baseline. These are sacred-scientific visual metaphors for study, not measured qi intensities.

### Sacred floor study symbols
Four mutually exclusive optional horizontal floor textures sit 4 cm below the figure: yin–yang, complete Sri Yantra, Later Heaven bagua, and Threefold Flame. Size, brightness and rotation are adjustable and saved in the browser. Enabling a symbol frames the figure and floor; a separate frame button is available. Close-up viewers never show the floor.

Sri Yantra retains Bhimlochan’s source vector (CC BY-SA 4.0), with 43 triangular polygons and nine major triangle borders (four up/five down), 8/16-petal lotus rings and four gateways. Inline styles preserve its rendering; credits and an accessible adapted vector are provided in the floor controls. Bagua uses the King Wen / Later Heaven order from Legge’s 1882 Plate II, south at the diagram top. The threefold flame is original art informed by The Summit Lighthouse’s I AM Presence teaching: blue Power at diagram left, yellow/gold Wisdom at center, pink Love at right. The source places the flame in the heart; placement below the figure is explicitly a personal visualization. None of the floor symbols changes the TCM data.

## v5 — Organs, circulation, nervous anatomy and muscle uncovering

Additional source GLBs use the same body coordinates and source commit (`28912432581accd7a1c62129d55f0e9758221d48`): 297 organ/central-tissue meshes, 417 arteries, 226 veins and 255 nerves. Their original files add approximately 5.1 MB and load only when enabled. Failed layer loads leave the core atlas usable and can be retried by toggling the affected layer off/on. Brain and spinal tissue are grouped out of the organ asset; brain has an independent switch, while spinal tissue accompanies the nerve switch. Duplicate vascular pieces and duplicate exterior eyes are suppressed, and the liver’s whole-organ envelope is used instead of overlapping segment meshes.

Anatomy controls provide separate layer opacity sliders, an optional fade for skin/muscles over deeper layers, 16 individual organ groups with Focus/Solo, and presets for organs, blood vessels, brain/nerves and surface anatomy. Vessel colors identify artery/vein type; they are not literal blood color. This is a major-structure reference atlas, not a complete capillary or microscopic neural network.

Muscle uncover mode prioritizes the visible anatomical surface over point markers. Clicking/tapping a muscle hides the actual same-side group (for example, all three trapezius or deltoid parts); the opposite side stays visible. Hidden groups synchronize between body/detail views, persist across camera, region, layer and lighting changes, and have Undo, individual restore chips and Restore All. Disabling the mode restores ordinary point picking. Viewing preferences and hidden groups are saved locally.

Study This Channel reveals the named/paired organ context and its dashed internal overview; organ and meridian selections link in both directions. Internal anchors use the source organ geometry’s bounding-box centers, with actual bilateral lung/kidney positions and a single shared position for unpaired organs. They are simplified traditional teaching connections, not clinically registered channels. Pericardium has no separate sac mesh in this source, so Heart geometry provides context. San Jiao has no one-organ mesh and retains its functional three-region overview.

`npm run test:anatomy` decompresses every new GLB mesh with the shipped Draco decoder, checks finite coordinates/bounds and source grouping, then exercises actual Three.js muscle/point picking and organ/brain visibility without a WebGL renderer. DOM interactions are covered by `npm run test:interactions`. No fresh GPU/browser visual review is represented as passed.

## Expanded study tools — 2.3.0

- Fascia: 54 named structures / 28 unique meshes. Ligaments, tendons and joint capsules: 353 named structures / 186 unique meshes. Lymphatics: 158 named structures / 100 unique meshes, including selected node groups, tonsils and lymphoid organs; no collecting-vessel network. Source: nqwrc/3d-anatomy pinned commit `8ca3b7421bcfbe88b85859eb1983d5cf79f21749`, derived from Z-Anatomy / BodyParts3D, CC BY-SA 4.0. `scripts/extract-connective.mjs` preserves source world transforms and compressed geometry while repacking named subsets. All 476 shared muscle names match the reference body, with median bounding-center difference 0.35 mm. This checks reference-body registration, not clinical meridian registration.
- Cross-sections: axial, coronal and sagittal cutaways or thin slabs; position, slab thickness, reverse side, optional outline and a face-on camera. Anatomical materials, wide-line routes, points, qi balls, labels and chakra overlays use the same clipping planes. These are geometric cuts through surface meshes, not diagnostic imaging; cut surfaces may be open. The optional floor symbol remains a separate scene aid.
- Five Element lens: any subset of the five phases may be combined (32 combinations including none). Metal LU/LI, Water BL/KI, Wood GB/LR, Earth ST/SP, Fire HT/SI/PC/TE. Primary markers and routes obey the same filter. Related organ context is emphasized, with unrelated organs faded. Fire does not invent an anatomical San Jiao. Full flow play exits the filter; selecting a channel outside the filter returns to channel view.
- Saved study views: up to 30 local snapshots, each with a name and personal note. Restores body/detail cameras, selected meridian/point, layers, hidden muscles, element lens, sections, light, chakra colors/visibility, floor and flow position (paused). JSON export/import transfers snapshots between devices; imported settings are bounded and notes are text-escaped. Body PNG export captures the 3D canvas, excluding HTML text labels.
- Added `npm run test:study` for all Five Element combinations, section half-spaces/slab thickness and saved-view import validation. DOM tests cover combined phases, section controls, snapshot restore and safe notes. Anatomy tests decode the connective assets and exercise real material clipping, picking exclusion and camera restoration.

Known issue reported by Boda: some meridians/markers appear outside the skin at certain viewing angles or zooms. The requested follow-up alignment audit is specified in `ALIGNMENT_AUDIT.md`. Current coordinates and surface projection remain interpretive; no all-angle exactness certification is claimed.

## Full-screen study and English names — 2.4.0

Choose **Full-screen study** above the body. The body remains in view while the Selected panel scrolls independently; Library, Controls and Channels are available in the same workspace. The original close-up, notes, oil/gem forms and control nodes move into the workspace and return on exit, preserving camera state and preventing duplicate viewers. Small screens stack body and notes within one viewport. Exit or Escape restores the page. The native Fullscreen API is optional; unsupported or denied requests retain the full-viewport layout.

**Point abbreviations** displays codes beside visible points, with collision suppression. **Point names on hover** is independent. Full-name labels use English translations and retain the existing scope and size controls. Both settings persist locally and are captured by saved study views. Hovering does not select or move a point. The existing upper-left clicked-point badge is unchanged (code, pinyin, side).

English names are common renderings rather than a new standard. Pinyin and Chinese remain in smaller text; search supports English, pinyin, traditional/simplified Chinese and codes. Each imported English rendering links to its source. Existing geometric registrations and reference point classifications are unchanged.

`npm run test:workspace` covers live DOM restoration, native/full-viewport fallbacks, real Three.js hover raycasts, clipping/facing exclusions and the unchanged selection badge. Full browser/GPU layout review is unavailable in this environment and is not claimed.
