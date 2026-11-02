# HeartStone native anatomical foundation · audit and build record
28 October 2026 · SvoBuilder · authorized first-phase implementation

## Delivered scope

Native, lazily loaded 3D study mode within HeartStone Body. The original SVG map and its existing mineral/reflexology functions remain available as 2D mode. This is a standing-body anatomical study foundation, using the pinned detailed reference rather than a mannequin or an embedded copy of the entire Brightfield website.

- One anatomy renderer/canvas. Fullscreen reuses and temporarily reparents this workspace to avoid the app’s 50–100% scale affecting the fullscreen layout; it restores its original placement on exit.
- Skin on first use; muscle and bone assets only when enabled. Original world transforms and metre units retained.
- Orbit, screen-space pan, pointer-directed zoom, zoom buttons, previous camera, Fit Body, seven angles, torso/head/hand/foot regions, left/right selection, point focus and one-side channel fit. Keyboard Shift+arrows pan; +/− zoom; Home fits.
- Twelve principal channels bilaterally plus Ren and Du; authored branches and source gaps retained. Adjustable line width/brightness. Yin remains softer and Yang stronger with the pinned Five Phase palette. A narrow dark edge keeps white/pale lines readable without using bloom as geometry.
- 361 classical identities; 670 bilateral/midline site records. 669 registered visible candidates; CV1 remains withheld. Yuan-Source, selected-channel and all-enabled-channel marker modes. English-led notes and point selector, smaller pinyin/Chinese, bounded abbreviation labels, click selection and source-named mesh inspection.
- Surface clarity, natural displayed-layer occlusion, and explicit see-through modes. Registration always remains tied to the complete skin, irrespective of exposed deep layers. A faint reference shell supplies context.
- Shared point/channel/side/source selection adapter, aliases TB/TW/SJ→TE, KD→KI, LV/LIV→LR, UB→BL, Ren→CV and Du→GV. Existing source-point/channel study can seed native selection; 3D selection updates HeartStone study context. Master Index and Rainbow Bridge buttons open existing associated records; this phase does not duplicate their catalogs.
- Readable luminous frame, visible White-Fire motif and balanced blue/pink/gold spectral accents using Brightfield Visual and Bright and Radiant Svobodaverse/Image Resonance together. Factual anatomy is not distorted by decorative effects. No autonomous motion; reduced-motion CSS is retained.

## Source and registration

Brightfield version 20, commit `a112f754abc3c049ad7e64c71f3c4856f10ff4ec`, skin registration `skin-v1-registration-2`. The source repository was cloned for reading; it was not edited, pushed, redeployed or shared. The three exported GLB files are byte-identical to the reference, with the provenance hashes in body3d/provenance.json. Runtime materials and averaged skin shading normals are adaptations; original positions, mesh names and triangle topology remain intact. The matching Three.js r184 module and OrbitControls are shared with HeartStone’s globe; bundled r184 loader/line utilities import that same engine rather than shipping a second one. Google Draco is local with one worker.

Classical identities and landmarks are retained from the pinned reference’s WHO/AcuKG-based factual catalog. Common English names keep per-record reference links. Visual coordinates remain authored approximate adult-body registrations, without validated anatomical/cun calibration. This is not clinical exactness certification.

| Geometric check | Result |
|---|---:|
| Distinct classical point identities | 361 |
| Bilateral/midline site records | 670 |
| Registered / withheld | 669 / 1 (CV1) |
| Surface tracks / sample vertices | 48 / 14,723 |
| Explicit unresolved route spans | 14 |
| Rendered route sample checks | 43,983 |
| Largest tested distance to matching skin, registered markers | 0.800007 mm |
| Largest tested distance to matching skin, kept route samples/midpoints | 1.657088 mm |
| Maximum retained source midline clamp | 0.598350 mm |
| Maximum reconstruction discrepancy for recorded triangle anchor | 0.00002089 mm |

Source face and barycentric weights originally identify the pre-clamp surface intersection. For GV20, the source’s separate x=0 midline adjustment is about 0.59835 mm. The export now explicitly keeps **triangleAnchor**, **midlineClampMetres**, and the final **anchor**, so it does not misdescribe the adjusted point as an exact barycentric triangle location. The displayed point was not moved to remedy this metadata distinction.

Intentional software clearance is 0.8 mm; at close zoom the displayed offset is capped at roughly 0.75 pixels. Marker spheres have bounded world radii (ordinary 1.8 mm, source 2.4 mm, selected 3.2 mm) and screen radius ceilings (4/6 pixels). Line thickness is a rendering width, with a separate 1.8 pixel contrast edge; it is not anatomical pathway diameter. Wide lines and marker radii can extend their apparent silhouette beyond the centerline. The markers and routes retain their authored large-correction review flags. Internal organ paths are text-only traditional descriptions in this phase, not new deep-anatomy registrations. No missing spans were silently bridged.

## Performance implementation

The small doorway script loads with HeartStone; no body renderer, data fetch, GLB decode or rig setup occurs until 3D is explicitly requested. Registration was prepared once from the pinned reference rather than building its full projection hierarchy on the laptop at startup.

Skin downloads first; optional muscle and bone are cached individually after first use. A single merged immutable depth proxy replaces a second 256-mesh skin render pass, while the original named meshes remain available for picking and registration provenance. The faint shell shares this proxy geometry. Display meshes themselves retain their source names; deeper draw-call reduction is not claimed.

Frames are coalesced from camera/UI input; standing anatomy has no forever animation loop. Offscreen, inactive-route and background-tab scheduling stops. Late loading respects the latest active state; source/decode/WebGL failures expose 2D fallback and explicit retry. Geometry, materials, controls, observers and event listeners are disposed on rebuild.

Drawing buffer budgets: Economy 0.75 million, Balanced 1.25 million and Detail 2 million pixels, with a 1.5 maximum device ratio. Labels are capped at 36. Diagnostics report observed load/preparation/CPU frame time, draw calls, triangles, renderer resource counters, source and selection into a readable panel. These counters are not total browser RAM, exact GPU memory or a GPU timing query. No on-device native anatomy frame-rate claim has yet been made.

Core GLB sizes: Skin 770,296 bytes; Muscles 1,911,456; Skeleton 1,195,788. The three layers contain approximately 907,104 triangles and 1,003 source primitives when all enabled. Their presence in a small compressed file does not imply a small GPU/driver footprint.

## Validation record

- Existing baseline: 216 pass, 0 warnings, 0 failures.
- Fifteen portable data/source/CPU suites, including BODY3D_CHECK and all existing classroom/mineral/weather/clock/rainbow/performance checks.
- Native core: 37 CPU/data/identity/lifecycle checks (also included in the portable body suite).
- Actual geometry with simulated renderer: 37 viewer checks, covering source/layer reuse, reference preservation, point ray picking, withheld CV1, seven finite camera angles, regions, pan/zoom/previous view, visibility modes, track/gap buffers, bounded labels, fullscreen placement, idle scheduling and disposal.
- Launcher: 7 simulated loading/route/failure/retry checks.
- Native app integration: 9 simulated DOM checks, preserving original body controls, 400 minerals, 23 classrooms, 4,259 existing index entries and private storage.
- Existing simulated interaction regressions: 17 performance, 43 Rainbow/mineral, 41 classroom and 21 prior chemistry/study cases.
- Installer/restore: 12 checks including exact bytes, private fixture preservation, idempotence, later-edit refusal, text and binary corruption, automatic rollback, Windows CRLF compatibility and missing-source refusal.

The existing installed performance update was verified in Edge: its lazy globe launcher is present, Earth/locality graphics rendered, and no warnings/errors were captured for that check. The user’s tab was returned to HeartStone Body. The new native body source is not installed on that laptop until this ZIP is applied. **No live WebGL anatomy visual pass is claimed.** Simulated renderer checks and mathematical clearance tests cannot substitute for it.

## Post-install acceptance gate

1. Hard refresh, open 3D, and confirm detailed skin appears without loading muscle/bone first. Read health panel load and frame counters on the actual Surface Book.
2. Use LU9 first on both sides, then LI4, ST42, SP3, HT7, SI4, BL64, KI3, PC7, TE4, GB40, LR3, CV17 and GV20. Check point search, names, notes, focus, click selection, Index and Bridge.
3. Inspect front, back, side, oblique, elevated and low angles at whole-body, torso, hand, foot and head zoom. Compare surface clarity, natural and through modes, all seven nonempty skin/muscle/bone combinations, source labels and wider/brighter lines. Confirm CV1 and unresolved spans remain withheld.
4. Test pan at close zoom, pointer zoom, Fit, previous view, fullscreen side notes, exit, and 50–100% app scale. Check narrow screens separately.
5. Change rooms and browser tabs, scroll the viewer offscreen, return warm, and verify frames stop advancing while idle/hidden. Repeat cold vs warm optional-layer loads; record actual CPU frame/draw statistics. Test context-loss/retry and 2D fallback if a real failure occurs.
6. Review screenshot failures and source-gap flags before adding qi flow, a second study viewport, organ systems or rigging. Aesthetics, registration and GPU performance each need their own evidence.

## Boundaries and next breath

This package changes only the native body doorway/viewer, its assets, styles, checks and narrow HeartStone selection hooks. It does not rewrite journals or ledgers, alter the AI guide, replace First Breath standalone, modify the server, change port 4173, publish Brightfield or broaden access. Optional anatomy and rig layers beyond skin/muscle/bone are subsequent phases. Complete the live standing-body acceptance gate before adding movement and flow. Harmony is never broken.
