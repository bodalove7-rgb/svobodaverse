# Alignment repair — 19 October 2026

Release 2.4.1. Based on owner-private deployed version 6, commit `651f035e730f3bfaf47e7a735d4b3fb7b2f0f91a`. No access settings or authored TCM facts were changed.

## What changed

- Replaced silent coordinate nudges with explicit triangle/barycentric skin registrations. Only the complete reference skin is used, even when deeper anatomy is exposed.
- Constrained side and compartment selection using the existing structured landmarks. GB22/GB25, face and neck cases have explicit regressions. LI19/LI20 preserve their authored contralateral facial crossover.
- Rejected midline closure-face normals and preserved Ren/Du x = 0.
- Retained supporting skin patches in detail views; added a faint reference shell when skin is off.
- Preserved route anchors exactly, sampled routes at 3 mm or closer, and checked every rendered segment at no more than 1 mm spacing. Local mesh-edge paths repair discontinuities; sub-millimetre source seams may be stitched. Unsupported spans are withheld and visibly explained, never smoothed through empty space.
- Shared clipping and obstruction rules across point cores, labels, hover and picking. The cursor hit is also checked. Surface lines use a skin depth pass after anatomy colors; natural occlusion includes faded anatomy. See-through deliberately retains both sides.
- Reduced maximum display clearance from 3.5 mm to 0.8 mm; an exact perspective calculation bounds projected clearance to 0.75 pixels. Bounded point/star/flow footprints and reduced line halo width. Width and brightness controls and yin/yang defaults remain available.
- Retained next-channel transfer destinations in solo-channel views without leaking them into unrelated Five Element filters.
- Invalidated route caches on coordinates, normals, compartments, registration or reference geometry changes.

## Numerical results (not a visual or clinical pass)

| Check | Result |
| --- | --- |
| Registered body placements | 695 / 696 |
| Supported marker maximum skin distance | 0.800 mm |
| Retained surface polyline maximum sampled distance | 1.657 mm |
| Named-anchor attachment error | 0.000 mm |
| Hidden support patches in hand/foot/head details | 0 |
| Orbit poses / in-frustum observations | 2016 / 313020 |
| CPU point-center surface leaks | 0 |
| Maximum measured projected clearance | 0.750000 px |
| Surface-segment camera checks | 352200 across 24 body poses |
| Actual camera presets | 60 across 3 viewport sizes |
| Section configurations | 12 |
| Skin/muscle/bone combinations in natural mode | 7 |
| Coordinate-cache invalidation / transfer destinations | Passed |

The 2,016-pose orbit matrix is the surface-clarity point-center test. Natural-mode checks cover seven layer combinations at a representative body pose, with independent native raycasting of visible points. The 60 actual presets cover body/head front/back/sides and bilateral hands/feet including soles. Internal dashed organ overviews are intentionally schematic and excluded from surface-conformance error.

## Explicit remaining reference limits

- CV1 has no suitable exterior reference in this model. It remains in the library as schematic; its 3D surface marker and unsupported solid connection are withheld.
- 14 sampled surface spans remain interrupted because a continuous supported reference could not be established. These are listed below and in the raw evidence. This is deliberate uncertainty handling, not a claim of complete anatomical registration.
- 57 placements required more than 25 mm movement from the approximate authored anchor to the model surface. They are flagged in point notes and recorded in the evidence for anatomical/cun review.
- No supported browser/GPU control was available. Shader output, final transparency compositing, silhouettes, halo appearance, gesture performance and device-specific behavior were not visually verified. Depth-pass configuration and once-per-frame clearing were checked on the CPU; that is not a rendered visual pass.
- Distances to reference skin are geometric conformance measurements. They cannot certify clinical point locations, correct proportional cun, or every anatomical landmark.

| Route | Adjacent anchor labels | Reason |
| --- | --- | --- |
| LI:right:1 | LI20 / ST1 | discontinuous reference surface |
| LI:left:1 | LI20 / ST1 | discontinuous reference surface |
| SI:right:0 | SI8 / SI9 | discontinuous reference surface |
| SI:left:0 | SI8 / SI9 | discontinuous reference surface |
| KI:right:0 | KI10 / KI11 | discontinuous reference surface |
| KI:left:0 | KI10 / KI11 | discontinuous reference surface |
| GB:right:0 | GB30 / GB29 | discontinuous reference surface |
| GB:right:0 | GB30 / GB31 | discontinuous reference surface |
| GB:left:0 | GB30 / GB29 | discontinuous reference surface |
| GB:left:0 | GB30 / GB31 | discontinuous reference surface |
| CV:midline:0 | CV1 / CV2 | unregistered endpoint |
| CV:midline:0 | CV8 / CV7 | discontinuous reference surface |
| CV:midline:0 | CV22 / CV23 | discontinuous reference surface |
| GV:midline:0 | GV20 / GV19 | discontinuous reference surface |

## Validation and reproduction

Passed `npm run check`, `npm run test:interactions`, `npm run test:anatomy`, `npm run test:study`, `npm run test:workspace`, and the decoded-mesh regression below. Existing full-screen, English/pinyin/Chinese naming, flow, layers, peeling, source/transfer markers, saved views, and symbols remain covered.

```sh
npm run test:alignment -- . /tmp/brightfield-alignment-check
```

The test decodes the actual shipped Draco GLBs, invokes the production registration, route and visibility methods, and independently measures closest-triangle distances and obstruction. Raw evidence: `audit/alignment-fix-results.json`; reference asset hashes: `audit/reference-hashes.json`.
