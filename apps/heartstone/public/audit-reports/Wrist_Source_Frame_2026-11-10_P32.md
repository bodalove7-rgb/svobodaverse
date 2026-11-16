# Wrist source and frame review — P32

Date: 10 November 2026. Role: Researcher. Edition: hosted HeartStone source checkout, recovery baseline `633c04cdbb487d3e262945cfcb5ebfe0b4882b9a` (v87). Mineral Temple and Periodic Temple remain paused. This increment inspects source geometry and records a construction proposal; it adds no viewer or adopted wrist motion.

## Decision and finite finish line

**Sufficient for one isolated educational construction; anatomical calibration unresolved; tissue ownership/motion needs the next bounded specification.** The requested native wrist source exists and can support a reproducible hand-as-unit teaching proposal. No additional arbitrary triangle patches are needed to finish this source-inspection gate. Bounding centers, the low-Y inspection bands and an orthonormal frame do not establish anatomical joint centers or axes.

The source/frame/neutral review supplies evidence for wrist planning step 3, allowing the integrating planner to advance from 2/8 to 3/8. It does not complete step 4 (tissue ownership and coupled-motion limits), create a rig, run a wrist pose grid or accept a live release. The preserved educational elbow remains closed within its teaching scope, and the original anatomical elbow remains **6/12**.

## What was inspected

The existing local Draco decoder read both pinned GLBs. The review inspected both sides independently: Radius, Ulna, all eight carpals and third metacarpal. Every selected native bone and skin node is a separate untransformed scene-root mesh with one primitive. Source coordinates are retained: **metres; +Y superior, +Z anterior, -X anatomical right**.

| Native source per side | Right ID | Left ID | Vertices each | Triangles each |
| --- | --- | --- | ---: | ---: |
| Radius | mesh-skeleton-149 | mesh-skeleton-264 | 167 | 330 |
| Ulna | mesh-skeleton-150 | mesh-skeleton-265 | 192 | 380 |
| Scaphoid | mesh-skeleton-143 | mesh-skeleton-259 | 152 | 300 |
| Lunate | mesh-skeleton-141 | mesh-skeleton-257 | 441 | 878 |
| Triquetrum | mesh-skeleton-146 | mesh-skeleton-262 | 90 | 176 |
| Pisiform | mesh-skeleton-142 | mesh-skeleton-258 | 353 | 702 |
| Trapezium | mesh-skeleton-144 | mesh-skeleton-260 | 152 | 300 |
| Trapezoid | mesh-skeleton-145 | mesh-skeleton-261 | 152 | 300 |
| Capitate | mesh-skeleton-139 | mesh-skeleton-255 | 152 | 300 |
| Third metacarpal | mesh-skeleton-136 | mesh-skeleton-252 | 152 | 300 |
| Hamate | mesh-skeleton-140 | mesh-skeleton-256 | 152 | 300 |
| **Total per side** | **11 meshes** | **11 meshes** | **2,155** | **4,266** |

Across both sides this is **22 bones, 4,310 vertices and 8,532 triangles**. Counts describe this source's tessellation; they are not a measure of anatomical accuracy. Radius and Ulna were also inspected in reproducible source bands selected by `Y <= min(Y) + 0.008 m`: **28 Radius vertices and 19 Ulna vertices per side**. Their coordinates are recorded in the JSON. Those bands are geometric inspection aids; articular boundaries and compatible anatomical landmarks have not been identified.

## Proposed source-relative educational frame

The exact bilateral values, bounds and methods are in [the source-frame receipt](/body3d/wrist-source-frame-p32.json). These are construction values, not calibrated anatomical values.

1. Origin: each side's capitate bounding-box center.
2. Distal direction: unit vector from that center to the same side's third-metacarpal bounding-box center.
3. Anterior direction: source +Z projected perpendicular to the distal direction, then normalized.
4. Transverse direction: `cross(distal, anterior)`. Columns `(transverse, distal, anterior)` form a right-handed frame. The transverse direction is deliberately not labeled anatomical radial on either side.

| Source-relative value | Right | Left |
| --- | --- | --- |
| Origin, metres | (-0.2648548484, 0.8435847759, 0.0179578089) | (0.2648543119, 0.8435847759, 0.0179578089) |
| Distal unit vector | (-0.1434553978, -0.9677787132, 0.2069418061) | (0.1434886959, -0.9677740126, 0.2069407034) |
| Transverse unit vector | (-0.9891914905, 0.1466294483, 0) | (-0.9891864501, -0.1466634482, 0) |
| Anterior unit vector | (0.0303437629, 0.2047050737, 0.9783532536) | (-0.0303506371, 0.2047029398, 0.9783534869) |
| Determinant | approximately +1 | approximately +1 |

The candidate is sufficient to specify a future isolated rigid hand-as-unit trial: one educational rotation about the transverse direction and a separate educational deviation rotation about the anterior direction. Bilateral signs, order and actual moving-bone scope must be declared and checked before mounting anything. Forearm pronation/supination stays a separate parent movement; the elbow axis is not reused as a wrist axis.

**Zero is the exact exported source pose. Anatomical neutral is unresolved.** An identity/reset transform means return to the source, not proof of a human's neutral wrist posture. Neither frame has been applied to the standing Body.

## Skin and point owners preserved

For each side the review inspected seven wrist/hand skin owners: anterior wrist, posterior wrist, radial foveola, palm, palmar digits, dorsal digits and dorsum of hand. Four forearm owners were inspected as seam context: anterior, posterior, lateral border and medial border. This is **22 skin meshes** across both sides, with **42 wrist/hand registered points and 40 forearm-context points**.

All **82** scoped points retain their exact source skin name, face index, barycentric weights and clearance. The maximum reconstructed source-anchor residual was `1.2396856404160805e-8 m`, below the existing `0.0001 m` software admission bound. This checks source attachment arithmetic; it does not establish physiological skin sliding or clinical point accuracy. The scoped count is deliberately different from the preserved elbow lab's 80 moving markers: this inventory includes the actual wrist/hand skin owners instead of inheriting an elbow selector's scope.

One important source asymmetry was preserved: **HT9:right is registered to palmar digit skin; HT9:left to dorsal digit skin**. Both are inventoried as supplied. No source face, point position or owner was corrected or mirrored. The native side coordinates also differ slightly; the left frame was measured independently.

Skin pieces are segmented, but their names and bounds do not prescribe which piece should rotate or how a wrist seam should blend. A later teaching trial must explicitly retain or hide seam context and disclose any rigid skin illustration. Radius proximity cannot silently transfer traditional surface points to a bone owner. Muscle, ligament, tendon and contact mechanics were not validated here.

## Scientific support and its limits

Akhbari and colleagues distinguish gross wrist flexion/extension and radial/ulnar deviation from individual carpal motion. Their CT-based method declares distal-radius anatomical landmarks and a measured neutral posture; capitate and third metacarpal are related motion references. This supports keeping our educational hand proxy, anatomical frame and neutral convention distinct. Their study does not validate our bounding-box origin, register its participants to this asset or supply our source's skin behavior. Reference: [Predicting Carpal Bone Kinematics…](https://pmc.ncbi.nlm.nih.gov/articles/PMC7376386/), DOI [10.1002/jor.24435](https://doi.org/10.1002/jor.24435), Methods: Data Acquisition, Data Analysis and Carpal Bones Motion in the RCS.

## Reproduction, tests and recovery

Run:

```sh
node scripts/wrist-source-frame-p32.mjs
node scripts/wrist-source-frame-p32.test.mjs
```

The test passed. It independently checked GLB node uniqueness, scene membership, lack of transforms, single-primitive coverage, 22 exact bone IDs and counts, non-degenerate source bounds, both frame orthonormality/determinants, the real HT9 owner asymmetry, all 82 retained attachment contracts, saved JSON reproduction and unchanged protected source files. Four negative cases rejected a stale skeleton pin, non-finite coordinates, a degenerate capitate/metacarpal direction and a missing registered skin face. This is an offline source/frame check; there is no wrist pose, tissue or live UI acceptance claim.

Pinned source SHA-256 receipts:

| Source | SHA-256 |
| --- | --- |
| skeleton.glb | 2d159eddbc12de45d84195fc56957b274e7086b00224c245f22ea9d8ea6409eb |
| skin.glb | 829dc9d782b66c0d0cf40b07c70070b31e82d446507b1f52410705b508e2a639 |
| registration.json | b8f4fd864a46b86905cdd9bc600dc7e88f16da461e0b97c1b4e1efa57f44bbff |
| regional-rig.json | 1d22936422ac26af1d9b71a954494b8eecc0a737d662d42bddefa14cd56749b9 |
| regional-rig-left.json | c9057b8ea7b497cc7bc12b60824c358da53c46b5cdde2d88b74e5c57145b7c79 |

Owned additions:

| Artifact | UTF-8 bytes | SHA-256 |
| --- | ---: | --- |
| scripts/wrist-source-frame-p32.mjs | 12,744 | 70961c1992d28f61d13d8a5c2698e8ce67fb8c083ec4513cd51a34b28febd355 |
| scripts/wrist-source-frame-p32.test.mjs | 6,404 | 467dda7855cb4515eafdcb1bec073fb2e65a157cd2646cb627dd7cd1c17ec28a |
| public/body3d/wrist-source-frame-p32.json | 98,165 | 2eeec3647966822c0a623760c3d8d7fad7ef66ce4e6e06f640bf20051a739601 |

Recovery: remove these three additions and this dated report to recover the prior wrist source-review state. The source GLBs, registration, elbow manifests, standing rig, existing reports and original elbow gates were not changed. Planner, audit-index and App Knowledge registration belong to the integrating build; this report does not itself claim publication.

## Next complete gate

Make one finite specification of the moving hand-bone scope, wrist-skin seam/visibility rule, two-axis order/sign conventions, separate parent forearm rotation and retained point owners. Then implement one isolated educational construction and run bilateral composition/zero/reset checks. Request anatomical calibration again only when a specific compatible landmark and reference-posture packet exists; do not expand arbitrary patches indefinitely.

Optional authored meaning remains a proposal: the forearm can bring the hand toward a task, while wrist orientation prepares touch, work and care. This reflection does not infer emotional, medical or spiritual state from a joint axis, and scientific/sacred Body modes must retain the same source and attachment truth.

| Project | Current verified state | Finish line | Next complete steps |
| --- | --- | --- | --- |
| Wrist foundation | Source/frame/zero gate reproducible; supports step 3 of 8 | One bounded educational hand-as-unit release with stated limits | Specify tissue/seam and coupled-motion contract before construction |
| Educational elbow | Preserved and reusable; teaching scope closed | Keep the verified handoff stable | Reuse ownership, source-pin and reset checks for wrist |
| Anatomical elbow | 6/12 unchanged | Compatible accepted calibration and tissue evidence | Keep unresolved gates explicit; no patch-count promotion |
| Mineral/Periodic Temple | Paused | Resume only when Boda redirects | No work in this increment |
