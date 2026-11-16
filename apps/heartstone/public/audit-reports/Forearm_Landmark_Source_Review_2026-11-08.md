# Forearm landmark source review — acceptance evidence and stop point

8 November 2026, America/Phoenix. Reviewed source baseline `078a3ea184b37dd890a4272e7b63a992038e0b50`; the exact skeleton asset SHA-256 is `2d159eddbc12de45d84195fc56957b274e7086b00224c245f22ea9d8ea6409eb`. This is a source-specific engineering review, not new anatomical calibration. No existing axis, point registration, or viewer behavior was changed.

## Outcome

The current geometry is sufficient for a reproducible attachment/transform prototype. It is **not yet sufficient evidence to accept the automatic endpoint estimates as anatomical joint centers**. The next useful step is a reviewed anatomical annotation of the radial head and ulnar head on a sufficiently detailed compatible source, not another generic sensitivity control.

The source has 167 decoded positions per radius and 192 per ulna. The inspected bone nodes name the whole bone; they do not identify radial-head center, ulnar-head center or the styloid as explicit source landmarks. An axis through a selected surface vertex or an extreme-Y bounding-band center is therefore a review candidate, not an accepted anatomical construction. The 8 mm inferior-ulna band includes the most-distal tip region; its relationship to the ulnar head versus styloid has not been anatomically resolved in this source.

## Reproducible handoff

[Source review dataset](../body3d/forearm-landmark-review.json) records exact decoded vertex IDs/coordinates, band center, end-region samples, asset hash, coordinate frame and `accepted:false` for each side. The reproducible generator is retained at `scripts/review-forearm-landmarks.mjs` in the source repository.

| Existing geometric witness | Vertex | Source position, metres | Anatomical status |
| --- | ---: | --- | --- |
| Radius.r superior band | 16 | −0.240389824, 1.093402028, −0.024682524 | Unaccepted inspection seed |
| Ulna.r inferior band | 68 | −0.246352300, 0.860095620, 0.011870373 | Unaccepted inspection seed |
| Radius.l superior band | 16 | 0.240388408, 1.093402028, −0.024682524 | Unaccepted inspection seed |
| Ulna.l inferior band | 9 | 0.246352136, 0.860095620, 0.011870373 | Unaccepted inspection seed |

Vertex ordering differs between the side meshes. Comparing matching numeric indices would produce a misleading mirror result. A symmetric nearest-vertex comparison after reflecting source X gives radius RMS/max distances of about 0.0156/0.137 mm and ulna RMS/max of 0.00112/0.0154 mm. This is near-mirror geometry; it does not establish the source-generation procedure or an anatomical error bound. Passing the same geometric tests on both sides cannot be treated as independent anatomical validation.

## Anatomical evidence and limits

OpenStax describes elbow bending at the hinge complex and forearm turning at a radioulnar pivot. That establishes distinct movement requirements, not this mesh's centers. [OpenStax 9.6](https://openstax.org/books/anatomy-and-physiology-2e/pages/9-6-anatomy-of-selected-synovial-joints).

Fu and colleagues studied five uninjured right-dominant male upper limbs with CT, fluoroscopy and 3D modeling. Their coordinate frames use anatomical head/styloid relationships, and their results support coupled motion and changing rotational behavior with elbow position. A fixed line between our two extreme bands is not a reproduction of those measured kinematics. This small study neither supplies coordinates for our source model nor validates our skin points. [Fu et al., 2009](https://pmc.ncbi.nlm.nih.gov/articles/PMC2730984/).

## Finite finish line

- **Engineering prototype:** retain the already tested reference frame, exact source-owned identities, unchanged original geometry, bend/turn/reset and uncertainty labels. This phase is usable as an educational prototype now.
- **Landmark acceptance:** identify the radial-head articular region and ulnar head separately from styloid. Record a reviewer, compatible source/version, explicit center/frame construction and the accepted/unaccepted decision for each side. Current witnesses can be replaced by a reviewed construction; they do not need to remain the final method.
- **Motion acceptance:** compare the intended coupled radius/ulna behavior at specified sample poses and define tolerances before adopting it. Do not infer calibration from a near-zero software transform residual.
- **Point ownership:** classify bone-owned versus skin/tissue-owned points; then validate their respective motion rules. Accurate source-triangle attachment alone does not settle moving soft tissue.
- **Stop and reuse:** once those named acceptance checks pass for the chosen educational scope, freeze the regional contract and carry its software tools to the next joint. A generic numerical study is not required for every point in the whole body. Other joints need their own mechanics and calibration.

No finish-time estimate is justified until the compatible anatomical annotation source and review scope are selected. The blocker and exact resume inputs above are the useful current state; no open-ended new lab controls are proposed.

## Verification

The dossier was generated from the four actual Draco-decoded meshes. The retained generator refuses unexpected node transforms, records the full asset hash and does not modify the asset. Existing 13 forearm/rig tests were rerun; they remain engineering checks. This review does not claim a live WebGL observation, clinical accuracy, a completed soft-tissue model or an accepted anatomical joint center.
