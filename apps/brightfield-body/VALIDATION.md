# v4 validation — October 2026

## Passed

- Production esbuild bundle and syntax checks for app, viewer, meridian layer and configuration.
- Existing atlas counts and references preserved: 361 classical / 375 total body records, 22 auricular zones, 34 reflex zones, 60 oils and 60 gems/minerals.
- Exactly twelve personal chakra centers, at the seven confirmed central placements plus two palms, two soles and thymus. All point/channel links resolve.
- Reference alignment: twelve channel summaries, 132 point classifications/landmark records and fourteen conflict notes. Source references include the complete DOCX/PDF, reconstructed TXT, scientific manuscript, Brightfield Canon, First Eight technical specification and the personal correlation wheel. The extra Phase 2.1 table was checked for its conflicting Ray 8/9/center assignments; it does not silently override the selected wheel.
- DOM checks with a rendering adapter: width/brightness controls reach both views, per-meridian visibility/width/light, names toggle, visibility modes, bone toggle, global chakra controls, individual enable/color, correspondence highlighting, speed from one second to two minutes, moving progress, correct LU→LI order, pause/resume, document code aliases, reference categories, and existing ear/reflex/oil/gem behavior.
- Real Three.js overlay CPU checks: wide-line material receives pixel width, three contrast/glow/core layers are built, the actual qi sprite moves along the route, labels format LI 9 · Shanglian at projected positions, twelve chakra sprites are built, facing-side culling rejects rear routes and see-through preserves them.
- Source code and built assets are packaged from the pushed commit through the Sites workflow. Private publication preserves owner-only access.

- Polarity checks: Yang default light/width exceeds Yin, every primary-channel point has its correct polarity, and polarity styling extends to rail, point chips, labels and library rows.

- Sacred-floor DOM and real Three.js CPU checks: four selections and previews, size/light/rotation, persistence, horizontal orientation below the soles, off state, texture switching/cache and exclusion from anatomical close-ups. Source SVG checks preserve 43 Sri Yantra regions/nine major triangles, eight Later Heaven trigrams in order, and three distinct flame plumes. Standalone vector assets were rendered with Sharp and visually inspected. Their full GPU placement under the body remains subject to the browser limit below.

## Verification limits

The required control-browser capability is unavailable in this managed Sites environment. A fresh GPU shader-compilation, screenshot and responsive visual browser pass was therefore not performed. The DOM adapter and real Three.js CPU checks validate logic and geometry, not the final GPU appearance. Earlier v3 WebGL screenshots established that the anatomy itself renders, but they do not validate the new overlay appearance.

The 3D point registrations remain approximate and are not clinically calibrated to individual anatomy or cun measurements. Point locations stay referenced to the exterior skin model while bones/muscles are exposed. Surface clarity is intentionally a visual overlay; natural occlusion remains selectable. Chakra and wheel links are Boda's personal study framework, not classical TCM anatomy or verified treatment claims.

## v5 anatomy update — passed

- All 1,195 new organ/vessel/nerve mesh payloads decompress with the exact shipped Draco WASM decoder; positions are finite and agree with the source GLB bounds. Source coordinates align with the existing reference body.
- Real Three.js CPU raycasting prioritizes a muscle surface over an overlaid instanced point in uncover mode, hides all three source trapezius parts on the clicked side, preserves the opposite side, and restores normal point picking when the mode is off. Hidden geometry survives view and layer changes.
- Brain visibility is independent of the organ master switch. Individual organ visibility affects real meshes. Brain focus remains available after an organ-solo filter. Bladder anchor uses the pelvic bladder, not the ureter union. Bilateral kidney anchors retain correct sides.
- DOM interactions validate all five added layer switches in both viewers, organ focus/solo, opacity, channel/organ context, unmirrored liver connections, muscle history/restore, nervous-system presets, ear isolation and surface reset. Previous point, modality, light and sacred-overlay checks continue to pass.
- Optional assets are loaded on demand with retry support; anatomy visibility and muscle changes stay local to the browser. The owner-private audience is retained.

The prior GPU/browser verification limit still applies. Vessel trees and neural anatomy are major reference structures, not exhaustive microanatomy. Surface acupuncture coordinates have not acquired clinical calibration from these additions. Internal route segments are teaching interpretations.

## Expanded connective, section and study tools — passed

- All 314 unique connective/lymphatic mesh payloads decode with the shipped WASM decoder. Repacked assets retain all 565 named node instances and original world transforms. All 476 muscle names match the existing body reference; median center difference is 0.35 mm.
- All 32 Five Element combinations have correct, nonduplicated channel membership. DOM checks verify 1, 2, 3, 4 and 5 phases together, empty filters, organ emphasis and channel-mode return.
- Section half-spaces and slab thickness pass geometric tests for all three axes and reverse direction. Real Three.js anatomical materials receive matching clipping planes; clipped surfaces are excluded from picking and point overlays. The saved camera restores its exact position. Final GPU clipping appearance remains unverified.
- Saved-view DOM checks preserve section state, multiple selected elements, a hidden muscle group and a personal note; restore and delete work. Export-envelope parsing, bounds, camera validation, corrupt JSON recovery and escaped note text pass.

Reported floating pathway/point artifacts are explicitly pending the scheduled multi-angle audit. These checks do not validate clinical point exactness or prove that every route hugs the skin from every camera angle.
