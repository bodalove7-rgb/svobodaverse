# Articulated anatomy: implementation and validation record

Updated 22 October 2026. Baseline: private Site version 10, commit
`3633fe0b9452a34e622cca5deff2f7204fa46623`.

## What is available

Open **Pose & movement → Individual joints & movement focus**. The rig now has
82 transform joints and 129 independent control axes. The body-part filter makes
the larger control list manageable; **Close-up of this joint** frames the selected
joint in the detail viewer. Angles are offsets from the model's reference posture,
not measurements of a person's clinical range of motion. Jaw translation uses mm.

- Major limb, pelvis, trunk, neck and head controls from the first release.
- Separate bilateral finger MCP/PIP/DIP controls; the thumbs have MCP/IP plus
  CMC flexion, abduction and opposition-rotation controls.
- Separate bilateral toe MTP/PIP/DIP controls; great toes have MTP/IP.
- Separate radioulnar rotation. Radius and hand rotate around a model-derived
  proximal-radius/distal-ulna axis; the ulna is not rotated with the radius.
- Jaw opening, lateral excursion and protraction/retraction. Opening includes an
  illustrative forward/downward translation. Mandible and lower teeth are
  separated from the skull and upper teeth.
- Independent scapular controls and optional shoulder-girdle assistance during
  arm elevation. Assisted motion is an authored approximation, not a universal
  scapulohumeral ratio or measured patient kinematics.
- Movement focus: amber displaced muscle meshes, blue other displaced structures.
  Selected-joint scope includes descendants. This is geometric displacement,
  not muscle activation, force, EMG, recruitment or strain measurement.

Saved study views include the joint controls and shoulder-assistance setting.
Reference standing restores the original mesh coordinates and point positions.
Pointer interaction pauses movement; reduced-motion preferences preserve still
inspection. There is no automatic playback on saved-view restoration.

## Encyclopedia movement study and responsiveness

Updated 23 October 2026. The version 11 encyclopedia study borrowed the detail
canvas and initialized both anatomical rigs. Profiling on this executor measured
about 9.8 seconds of synchronous preparation for one rig and 1.3 seconds for a
first posed update. Preparing two rigs back to back could leave a slower device
unresponsive. No additional anatomical download was needed for this work; much
of the delay was CPU binding and surface processing.

Yoga and tai chi article studies now open the existing full-screen workspace,
with the main body beside the article notes and movement controls. Neither canvas
is moved into the article, and no extra renderer or anatomy model is created.
Only the main viewer is prepared and posed for that study. Closing restores the
previous main pose and camera without initializing the detail rig. Existing
prepared rigs are reused. Article switching and closing while preparation is
pending invalidate stale requests.

Cold rig binding yields to the event loop in small batches, with progress text.
Pose deformation and route updates also yield. Rendering waits until the posed
geometry and its point/route attachments form a complete update; picking waits
while these data are changing. This improves responsiveness without changing
skinning weights or anatomical coordinates. Some individual stages, especially
surface-index construction/refit, remain synchronous. Continuous animation still
has CPU limits; no universal frame-rate or device performance guarantee is made.

## Further performance and missing studies (23 October 2026)

Baseline for this pass: private version 12, source
`accbb3706f8a42502a7d980fa9e3ce6c0052c8ee`.

All 24 yoga posture entries and the 24 numbered tai chi entries now expose a
movement-study action. History and tradition articles do not. Yoga entries use
named static posture studies, with cat–cow animated; existing raised-arm and
shallow-chair movement studies remain available. Crocodile uses a prone body and
folded arms; Tree uses an approximate two-segment leg target. All tai chi entries
use labeled **stationary, limited-range motifs** with a smooth return. They do
not reconstruct traveling footwork, full hand forms, martial application, the
24-form performance, or balance/contact mechanics. Repeated Single Whip entries
share the endpoint motif and retain their distinct article sequence records.
Floor poses open at an elevated oblique angle and frame the full 3D bounds.
Authored shapes are grounded using the lowest deformed skin vertex, not a
validated pressure/contact solution. They need GPU and practitioner review.

Performance changes:

- `scripts/bake-rig-bindings.mjs` creates `movement-bindings.bin.gz` (about 1.31 MB)
  with the exact Float32 weights and bone IDs for all 1,003 core meshes. Runtime
  checks the binding revision, mesh topology/position fingerprint and count;
  unmatched or unavailable data falls back to the original runtime binder.
  This file must be regenerated, with the revision changed, when weights,
  skeleton registration or source models change. Normals and deformed positions
  remain local to each viewer; read-only baked weights share one asset buffer.
- The same real-model preparation measured about 9.1 seconds before and about
  1.8–2.2 seconds using the baked asset here, excluding network transfer. Browser
  gzip decompression is available in current browsers; absence/failure triggers
  runtime preparation. The download is lazy and reused within the page.
- Route chord validation first checks the two attached endpoint skin triangles.
  A sufficient local match avoids a global nearest search; other cases retain
  the same global search and 1.8 mm discontinuity threshold. No clearance or
  route validity tolerance was loosened. First-time route binding no longer
  performs its posed update twice.
- Deformation builds local transforms only for the bones used by each mesh.
  Conservative bounding spheres come from the exact bounding boxes.
- The three line layers reuse their GPU geometry/buffers, with one coordinate
  assembly per route per camera update. No anatomy decimation is applied.
- A 19,244-sample route profile fell from roughly 321–331 ms per warm route
  update to 41–47 ms here. Deformation and refit still add CPU work. These are
  executor measurements, not laptop/GPU frame-rate claims.

Speed presets now run from 0.025× to 2×, with a fine slider and saved-view
restoration of intermediate values. The minimum target cycle is eight minutes,
ten times slower than the former 48-second minimum. The default is 0.25×.
Playback caps the phase advance per displayed frame, extends target cycles on
slow devices, and cancels stale playback loops when paused/restarted. Static
postures have Play disabled. Playback speed does not change initial load cost.

Tests compare every baked weight and bone ID against the runtime computation,
exercise all new shapes plus earlier fine-joint cases, verify skin clearance,
rigid bone lengths, floor height, zero-intensity and reference restoration, late
layers, shared buffer use, line buffer reuse, entry actions and fine speeds.
These remain geometric and DOM checks; CPU projection diagrams are not a WebGL
visual pass. The supported browser can show the new article buttons, but its
WebGL context is unavailable.

## Geometry and deformation

`scripts/build-rig-landmarks.mjs` derives digit segment end averages, forearm-axis
anchors, scapular centers and approximate mandibular condyle anchors from the
existing skeleton GLB. Its checked-in output is `public/rig-landmarks.json`.
These are reproducible model anchors, not clinically registered joint surfaces.

`public/fine-rig.js` adds articulated chains and name-based rigid bone bindings.
Soft digit weights follow nearby segments. Upper-arm influence uses the named
skin-region topology, short spatial adjacency across source seams and a smoothed
field, rather than relying solely on an x-coordinate boundary. This addresses
gross medial-arm/side-of-torso cross-influence exposed by elevated-arm checks.

Dual-quaternion blending reduces twist collapse in soft geometry. The shoulder
region blends toward linear skinning to limit dual-quaternion bulging. Neither
method models living tissue elasticity, fascial sliding or muscle contraction.
Neutral geometry is retained exactly, rather than reconstructed by inverse poses.

Markers and surface routes keep triangle/barycentric registration to the same
reference skin. Clearance remains 0.8 mm. A posed surface index is refitted for
visibility and route-chord checks. Problematic solid spans are withheld, not
bridged through space. Internal dashed connections remain schematic traditional
overviews. Showing deep layers never re-registers points onto them.

## Verification

Reproducible commands:

```sh
npm run check
npm run test:rig
npm run test:studio
npm run test:encyclopedia
npm run test:contrast
npm run build
git diff --check
```

The geometry test loads the actual compressed models: 1,003 initial meshes,
473,932 vertices, 86 routes, and 696 point side-instances. 695 points retain valid
skin attachments; CV1 retains its previously unresolved/withheld status.

The expanded suite checks 17 preset/custom combinations, including fine digits,
forearm rotation, jaw motion and scapular movement. It also checks every exposed
fine joint has bound geometry, and every fine-control endpoint yields finite
transforms. Independence checks verify radius movement with stable ulna, an
unchanged neighboring finger, and upper teeth remaining fixed during jaw opening.
Rigid bone lengths, neutral restoration, 297 late-loaded organ meshes, input
bounds and highlight restoration remain covered. Analytic tests check rigid
transform equivalence and resistance to twist collapse.

Current numerical results are written to `validation/rig-geometry.json` by the
suite. These are consistency measurements against this authored model. They do
not certify clinical point placement, physiological movement, joint contact,
collision freedom, or all combinations of controls.

DOM tests verify joint grouping, saved shoulder mode, main-view study scrubbing,
unchanged canvas parents, progress, closing during preparation, suppression of
stale poses, cleanup, unsupported-pose labeling, pausing and reduced motion.
Real-model checks additionally verify that cold preparation yields to event-loop
heartbeats, the prepared rig is reused, and asynchronous pose updates release
their render lock. They do not render WebGL.

**GPU/browser visual verification remains blocked.** The supported browser again
showed “The 3D atlas needs WebGL” on 23 October 2026. No rendered all-angle, layer,
point-picking or animation-smoothness pass is claimed. Separate plots of actual
deformed vertices were inspected for gross stretching and seams. Those plots
are geometry evidence, not screenshots of the live application.

## What is still not full anatomical motion

This is a substantially more articulated study rig, not a perfect biomechanical
human. Remaining work includes:

1. GPU inspection across poses, angles, close-ups and layer combinations.
2. Refining axillary/shoulder skin and muscle deformation; source patch joins and
   creases remain visible. Coupled scapular/clavicular movement remains approximate.
3. A proper facial deformation model: jaw bones move, but lip separation and oral
   soft tissues do not yet form a fully natural open mouth.
4. Articular-surface constraints and coupled translation at the wrist, thumb,
   knee, ankle and spine; current controls are bounded rotation approximations.
5. Collision/contact handling for fingers, limbs, floor and body; no automatic
   prevention of impossible combined poses or self-intersections is asserted.
6. Muscle contraction, tendon wrapping, tissue sliding and load-dependent motion.
7. Full/deep/seated yoga poses and complete tai chi sequences, with stable support
   and validated trajectories. Current presets remain modest studies.
8. Animation performance work: CPU deformation/visibility updates can produce
   stepped motion, especially with both viewers and many deep layers active.

Increasing slider limits alone will not solve those gaps. No clinical exactness
is inferred from geometric tests. Existing model licenses and owner-only access
are preserved.

## Primary references consulted

- [OpenStax, Types of Body Movements](https://openstax.org/books/anatomy-and-physiology-2e/pages/9-5-types-of-body-movements): terminology for digit, forearm and jaw motion.
- [OpenStax, Selected Synovial Joints](https://openstax.org/books/anatomy-and-physiology-2e/pages/9-6-anatomy-of-selected-synovial-joints): radioulnar and TMJ relationships.
- [McQuade and Smidt, dynamic scapulohumeral rhythm](https://pubmed.ncbi.nlm.nih.gov/9475136/): measured variation under different conditions; a fixed universal ratio is inadequate.
- [Halilaj et al., thumb CMC kinematics](https://pmc.ncbi.nlm.nih.gov/articles/PMC3940759/): coupled thumb motion; the application remains a simplified illustration.
- [Kavan et al., dual-quaternion blending](https://users.cs.utah.edu/~ladislav/kavan08geometric/kavan08geometric.html): geometric skinning method, not a physiological tissue model.

## Systems audit and performance update · 23 October 2026

Qi playback now stages the orb and follow camera before a single draw per visible viewer. With a stationary camera, marker transforms, anatomical labels and static occlusion results are reused. Camera/projection changes, pose revisions and ordinary visual/layer/section updates invalidate that reuse. Moving orb positions are excluded from the persistent visibility cache; its static entries are bounded. Offscreen close-ups receive the current phase without a GPU draw. Nested visual/anatomical updates are batched into a final draw rather than rendering intermediate states.

Cold preparation always includes the skin, muscles and skeleton, but defers optional meshes that are already loaded and hidden. Revealing a deferred optional mesh binds it to the current pose through the existing anatomy visibility method. This removes a particularly expensive cold-start path after exploring many optional layers. Initial activation of a detailed optional layer can still cost time.

Small joint edits now reread only changed skin meshes when refitting the surface hierarchy. The hierarchy bounds remain exact. Regression checks compare incremental triangle vertices, normals and every hierarchy box against a full refit for finger edits, cloud hands, a grounded floor posture and reference restoration. A warm finger edit refits 10,856 of 128,594 reference triangles in the test model. This does not change anatomical anchors, skinning weights or the meaning of the study controls.

`npm run test:flow` exercises production viewer methods against the actual decoded skin. It verifies stationary marker reuse, cache invalidation, section/through behavior, offscreen phase preservation, bounded orb caching, one follow-camera draw and nested render batching. CPU overlay timings count GPU submissions rather than timing actual GPU output; they are not browser FPS claims. The separate rig tests still cover all authored preset IDs and representative phases/custom joint combinations. Exhaustive combinations of continuous joint angles and cameras, clinical registration, tissue contact and biomechanical correctness remain unverified. Live Edge WebGL inspection is now available; the turn's audit report distinguishes those visual observations from CPU geometry tests.

## Render interruption follow-up · 23 October 2026

The previous live Edge stress run left the canvas blank after combined movement, library, fullscreen and follow-camera use. Reload recovered it; the precise trigger remains unconfirmed.

A concrete buffer-clearing hazard is now covered: `WebGLRenderer.setSize` resets the canvas dimensions, including when the requested dimensions are unchanged. The viewer previously called it before checking the pose render lock. Resizing during a pose could therefore remove the last complete frame while drawing was deferred. Resize requests now wait for an allowed render, coalesce to the latest dimensions, avoid redundant same-size resets and do not shrink hidden views to 1×1. This prevents that verified code path; it does not establish that it was the sole cause of the earlier GPU symptom.

A separate resource-cleanup omission was fixed: overlay replacement now calls `InstancedMesh.dispose()` before releasing the marker material. The previous material-only cleanup did not invoke Three.js's instance matrix/color buffer removal path. A GL recorder driven by the actual Three.js `WebGLObjects` and `WebGLAttributes` code verified 361 allocations and 361 explicit `deleteBuffer` calls over repeated replacements, while retaining shared sphere geometry. This avoids relying on later garbage collection during intensive channel/library switching. It is a plausible contributor to resource pressure, not proof of the earlier device failure's cause.

Both viewers now observe actual WebGL context-loss/restoration events and draw exceptions. An interruption pauses qi, movement and camera tours. A clear status replaces floating labels while the view is interrupted. A restored graphics context requests a fresh draw. Controls → Rendering status & recovery provides a manual redraw without reloading notes or changing camera, layers or pose. The status report includes context-loss/error counts, completed draw count/age, draw-submission CPU time, camera state, layer visibility and Three.js resource counts; it excludes personal reflections and journal text. These values do not measure actual GPU FPS.

`npm run test:render` simulates resize, pose locks, nested batching, hidden panels, context events, restoration, a thrown draw and redraw. It verifies preservation of the last complete buffer until a new frame can be drawn and removal of listeners on disposal. The studio tests verify coordinated playback pause and both-view redraw controls. The existing flow, workspace, anatomy and interaction checks remain applicable.

Live Edge access was unavailable during this follow-up: the Browser connector required the originating connected browser context. No live visual pass or reproduction of the original stress failure is claimed for this update. The remaining device test is to repeat that sequence and inspect the new rendering report if the fault recurs.
