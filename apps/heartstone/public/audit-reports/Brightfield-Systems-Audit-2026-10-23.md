# Brightfield Meridian Explorer — systems and movement audit

23 October 2026 · Boda’s owner-private study atlas

## Result

Performance fixes were deployed privately as version 14. The automated geometry and interaction suites pass. Edge now supports live WebGL inspection and rendered the detailed anatomical body, a Crocodile study, cloud-hands movement, and qi playback. This is **not an exhaustive visual pass**: a combined-use stress sequence eventually produced a blank 3D canvas with HTML labels still visible. Reload restored the body. That rendering fault remains open and prevents a clean visual sign-off.

## Version and access record

- Baseline: version 13, source commit `adef8e1098b36b81c33fcc54655d8fc89639b1e3`.
- Baseline deployment: `appgdep_6adb43dcc8f08191a359798d35a180d9`, succeeded.
- Updated source: `d92e1d882a9d5905ced8fd8621d0edb435451f2b`.
- Updated version: 14 (`appgprj_6acefb0513f48191b274646f96dbdc7b~appgver_4748dced0244819192e2a7f49593184e`).
- Updated deployment: `appgdep_6adb60952fd481918995f2c799762cfb`, succeeded, 23 October 2026 at 13:26:56 UTC.
- Site: https://brightfield-meridian-explorer-boda.bodalove7.chatgpt.site
- Access rechecked after deployment: current user is owner; custom access allows the owner only; no groups. No public publication or new access grants were made.

## Implemented improvements

1. Qi playback stages the ball and follow camera before drawing each visible viewer once. Follow-camera control updates no longer cause an additional automatic draw followed by another explicit draw.
2. Stationary-camera flow reuses marker transforms, label layout and static occlusion results. Camera/projection changes, pose revisions and ordinary visual, section and layer renders refresh them.
3. Offscreen close-ups receive the current flow position without drawing their canvas on every qi tick. Returning to the view draws the current state.
4. Moving orb positions do not accumulate in the static visibility cache. Static cache entries are bounded.
5. Related visual/layer updates are batched into one final render rather than drawing intermediate settings repeatedly.
6. Cold rig preparation defers previously loaded optional anatomy that is currently hidden. Core skin, muscles and bones remain available. Revealing a deferred optional structure binds it to the current pose. Initial activation of a detailed optional layer can still be expensive.
7. Small joint edits refit only changed skin meshes. Tree bounds remain exact. Incremental results were compared with full refits of vertices, normals, triangle bounds and every hierarchy box for finger edits, cloud hands, a grounded floor posture and neutral restoration.

No point coordinates, authored meridian definitions, skinning weights or clinical-location claims were rewritten.

## Measurements and their limits

The flow microbenchmark uses the production viewer and the actual decoded skin, with GPU submissions counted rather than executed. For 695 valid body markers and 60 stationary-camera frames, the full-refresh path performed 41,700 marker checks in approximately 1,617 ms. The optimized stationary-overlay path performed zero repeated marker checks in approximately 0.29 ms. **These timings exclude GPU rendering and the moving orb, so they are not browser FPS or end-to-end speedup claims.**

A warm finger edit reread 10,856 of 128,594 skin triangles, approximately 8.4% of the full set. The complete 81-pose CPU run ranged from 80 to 552 ms per pose update in this execution. Whole-body animation remains substantially more expensive than stationary qi playback. Initial preparation, optional layers, all-channel overlays and natural occlusion still carry costs. Playback speed controls change movement progression, not download or preparation time.

The static build is approximately 27 MB on disk. Three core compressed GLB assets total approximately 3.9 MB, with approximately 1.3 MB of compressed prepared weights; optional anatomy and reference photographs add more. This is disk size, not measured transfer size or GPU memory. No browser GPU-memory or frame-time profile was available through the supported controls.

## Coverage

| Area | Evidence obtained | Limit |
| --- | --- | --- |
| Principal channels and Ren/Du | All 12 principal selectors and both vessel selectors operated in Edge; source/transfer destinations checked in data/geometry tests | Every channel was not individually inspected from every angle on the GPU |
| Body points | 361 classical names, 375 body records, 696 expanded body instances; 695 have valid skin registration | CV1 remains withheld; authored anatomical/cun accuracy is not established |
| Neutral camera matrix | 2,016 reproducible camera poses, 313,020 marker observations and 352,200 route-camera checks | CPU geometry and visibility calculations; not 2,016 rendered screenshots |
| Camera matrix construction | Seven region/side targets, three viewports, three distances, eight yaw positions and four elevations | Continuous camera space cannot be exhausted |
| Neutral visibility and anatomy | Surface, natural-occlusion and see-through policies; 12 section configurations; seven nonempty skin/muscle/bone combinations | Optional-layer combinations are covered by asset/interaction tests and representative live views, not every binary combination |
| Rigged movement | 82 joints, 129 independent control axes, 1,003 core meshes, 473,932 core vertices; 81 pose samples including every authored preset ID and representative phases/custom combinations | Full independent camera matrix was not crossed with all 81 poses |
| Fine joints | Actual-geometry checks for forearm rotation, adjacent-digit independence, jaw/upper-tooth independence, finite bounded control extremes and neutral restoration; jaw slider operated live | Joint limits, muscle recruitment, contact, tissue sliding and clinical natural motion remain approximate |
| Live 3D review | Neutral front/back/right/left actions; representative all-channel surface views; exposed anatomy; Crocodile static view including an oblique/elevated zoom; cloud hands at 0.025×; qi and movement together; qi-follow near mode reported following | Not all movements or complete cycles visually reviewed; no quantitative GPU FPS measurement |
| Libraries | Live counts: 375 body records; 2 acupressure guidance records; 22 ear zones; 34 reflex zones; 100 oils; 100 minerals; 100 plants; 32 yoga and 30 tai chi entries | Counts and navigation are not a new scientific verification of all encyclopedia prose |
| Index, notes and workspace | Interaction tests cover search aliases, A–Z index, linked landmarks, source-point filters, saved-view validation, export content, fullscreen entry/exit and denied-fullscreen fallback | Personal notes or saved views were not edited/deleted on the live account |
| Anatomy and visual controls | Actual optional assets decode; visibility/picking, brain isolation, peeling, label occlusion, section clipping, marker tooltip behavior, yin/yang controls and all four floor symbols checked by relevant suites | Extensive combinations remain unreviewed visually |
| Contrast | Computed CSS tests across the configured study fields, note panels and fullscreen states; minimum tested contrast 5.61:1 | Not a pixel-by-pixel visual contrast pass |

## Alignment findings

The neutral reference audit found no rear-side marker leakage in its tested surface-visibility observations. Maximum marker clearance was 0.8000000000002072 mm. Maximum retained neutral route clearance was 1.6570870848682204 mm; the worst retained posed-route chord in the 81-pose suite was 1.7936728973713454 mm. The largest posed marker-clearance deviation from the intended clearance was approximately 0.00546 mm.

The **current intended projection clearance is 0.8 mm**, not the older approximately 3.5 mm request. Display clearance is capped at approximately 0.75 screen pixels. Point spheres, outlines, source stars and line halos have their own visible radii/widths. Their glow can extend beyond the silhouette even when the registered anchor is on the reference skin. That is distinct from a displaced anchor. See-through mode intentionally exposes rear-side overlays. When skin is hidden, markers remain on the reference skin above deeper anatomy; they are not moved onto exposed organs or bones.

Internal dashed routes are schematic traditional teaching connections. They are assessed as separate overviews rather than surface routes or literal anatomical structures.

### Retained interruptions needing anatomical/source review

These spans are intentionally interrupted rather than joined by an unsupported free-space shortcut. Segment indices refer to the current prepared route arrays, not numbered acupoints.

| Channel / side | Segment | Nearby point identifiers | Reason |
| --- | ---: | --- | --- |
| LI:right:1 | 8 | LI20, ST1 | discontinuous reference surface |
| LI:left:1 | 8 | LI20, ST1 | discontinuous reference surface |
| SI:right:0 | 175 | SI8, SI9 | discontinuous reference surface |
| SI:left:0 | 175 | SI8, SI9 | discontinuous reference surface |
| KI:right:0 | 293 | KI10, KI11 | discontinuous reference surface |
| KI:left:0 | 293 | KI10, KI11 | discontinuous reference surface |
| GB:right:0 | 798 | GB30, GB29 | discontinuous reference surface |
| GB:right:0 | 799 | GB30, GB31 | discontinuous reference surface |
| GB:left:0 | 798 | GB30, GB29 | discontinuous reference surface |
| GB:left:0 | 799 | GB30, GB31 | discontinuous reference surface |
| CV:midline:0 | 0 | CV1, CV2 | unregistered endpoint |
| CV:midline:0 | 60 | CV8, CV7 | discontinuous reference surface |
| CV:midline:0 | 225 | CV22, CV23 | discontinuous reference surface |
| GV:midline:0 | 323 | GV20, GV19 | discontinuous reference surface |

57 expanded point instances needed more than 25 mm correction from their authored starting coordinates to the reference shell. This is a model-registration review signal, **not measured clinical point error** and not evidence that the final marker floats that distance off the skin. Largest examples are TE16 on both sides (~66.4 mm), LU2 (~50.9 mm), GB28 (~48.9 mm) and HT1 (~43.1 mm). Independent anatomical/cun registration is needed before asserting exact placement.

## Open findings and reproducible checks

| Priority | Finding | Reproduction / evidence | Next appropriate work |
| --- | --- | --- | --- |
| P1 | Intermittent blank 3D canvas after combined use | On version 14: prepare a Crocodile study, switch to cloud hands, play movement at 0.025× with qi flow, pause, operate jaw control, return to Crocodile, orbit/zoom, reset standing, traverse the nine library systems, enter/exit fullscreen and use near qi follow. Later the large canvas showed only its HTML labels on a pale background; Fit and skin off/on did not restore the body. No console error was captured. One occurrence; exact minimal trigger not isolated. | Reproduce a shorter sequence with explicit renderer/context/resource diagnostics. Do not assume context loss, GPU exhaustion or a camera error without evidence. Reload restored the body in this run. |
| P1 | Visual audit is incomplete under stress | Browser control intermittently timed out and its connection had to be recovered. Static screenshots and progress changes prove rendering/function activity, not continuous smoothness. | Capture frame-time/GPU-memory data on the device and repeat a stable movement × camera × layer matrix. |
| P2 | Cold movement preparation can still be slow | The earlier version spent minutes preparing previously visited anatomy and both viewers. Version 14 now defers hidden optional meshes; full preparation still took appreciable time during the live run. No reliable paired device timing was obtained. | Instrument preparation stages; investigate sharing immutable setup data and reducing work in a hidden detail viewer without breaking pose synchronization. |
| P2 | Unresolved reference spans and large authored-anchor corrections | CV1 plus the spans and correction records above, independently measured against the reference shell | Review source anatomy/coordinates; retain withholding until a validated replacement exists. |
| P2 | Deep poses and shoulder/soft-tissue behavior are approximate | CPU attachment checks pass; Crocodile and cloud hands rendered on the anatomical body. This does not validate contact, balance or tissue deformation. | Pose-by-pose anatomical/practitioner review, particularly deep hip/shoulder bends and floor contacts. |
| P3 | Dense fullscreen controls and labels reduce the useful body area | At the observed ~1390×718 viewport, toolbars and optional labels consume considerable space. Large glow/labels can obscure small anatomy. | Consider collapsible view controls and a focused-label preset; not added speculatively in this performance patch. |

## Regression commands

The following completed successfully against the published source changes: `npm run check`, `npm run test:flow`, `npm run test:interactions`, `npm run test:anatomy`, `npm run test:study`, `npm run test:workspace`, `npm run test:alignment`, `npm run test:studio`, `npm run test:contrast`, `npm run test:encyclopedia`, `npm run test:rig`, and the Sites production build.

Important added checks: zero repeated static marker uploads during stationary flow; camera/zoom/pose invalidation; clipping and see-through behavior; no static-cache growth across 1,000 moving orb positions; preserved offscreen phase; a single follow-camera draw; nested render batching; hidden optional binding on reveal; incremental/full hierarchy equivalence. These are functional and geometric regressions, not a clinical or exhaustive GPU certification.

## Interpretation and handoff

The app remains a personal educational atlas with traditional TCM descriptions and explicitly interpreted study layers. Reference-body geometry does not establish clinical exactness, and successful attachment to the mesh does not validate an authored acupoint location. No medical diagnosis, prescription or energy measurement is inferred by this audit.

The final browser view was recovered by reload and left showing reference standing with the selected Lung point and notes. Animations were paused. The open blank-canvas issue and incomplete cross-product visual review remain material limitations of this audit.

Harmony is never broken.
