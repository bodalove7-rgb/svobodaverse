# Forearm landmark and frame gate — reviewed requirements

8 November 2026, America/Phoenix. **Review-only source increment; no anatomical calibration or new movement installed.** Hosted source baseline `553e271eaa5281ab5e293af026857f0b3209f3e9`. Recovery is the preceding source baseline; existing reference geometry, rig and registrations remain unchanged.

## What this gate resolved

The next stage requires a **complete oriented frame and a recorded neutral reference**, not merely two endpoint vertices. That requirement is now explicit in the source-bound [frame-review dataset](../body3d/forearm-frame-review.json). The previous [landmark dossier](../body3d/forearm-landmark-review.json) remains the unchanged evidence for the four actual radius/ulna meshes. Its head-center candidates are still unaccepted.

The ISB recommendation distinguishes the elbow's segment frames from its separate hand/wrist construction; mixing their origins and axis conventions would be invalid. Its radioulnar discussion distinguishes neutral rotation from the anatomical pose, which is already supinated, and records an intermediate frame. Side conventions also need explicit treatment. These are reporting conventions and modeling approximations, not coordinates for HeartStone's mesh. Source: [Wu et al., 2005, sections 3.3–3.4 and 4.3–4.4; figure 8](https://media.isbweb.org/images/documents/standards/Wu%20et%20al%20J%20Biomech%2038%20%282005%29%20981%E2%80%93992.pdf), DOI `10.1016/j.jbiomech.2004.05.042`. The official PDF text and figure were inspected during this review.

**Project implication:** the lab's source-relative 0° reset remains useful, but cannot be relabeled a clinical neutral forearm rotation. Left/right sign inversion alone cannot establish the full anatomical convention. The source's global `+Y superior, +Z anterior, -X anatomical right` coordinates must be explicitly transformed into whichever reviewed local convention is chosen.

The primary in-vivo study by Fu et al. measured motion using subject-specific image-based bone frames. It supports testing translations and elbow-angle dependence; its measurements do not identify our mesh's joint centers. [Fu et al., 2009, PMID 19576700](https://pubmed.ncbi.nlm.nih.gov/19576700/), DOI `10.1016/j.jhsa.2009.04.025`. The full PMC page was blocked during this turn; its prior source review is retained rather than represented as a fresh full-text read.

## Concrete annotation packet to finish next

| Required item | Record needed | Current status |
| --- | --- | --- |
| Proximal radial articular region | Source patch/vertices, center construction, reviewer and uncertainty | Not yet identified anatomically |
| Distal ulnar head | Reviewed dome/head patch and center, explicitly distinct from styloid | Not yet identified anatomically |
| Styloid witnesses | Named radial and ulnar source regions, without substituting them for head centers | Missing |
| Flexion frame | Reviewed humeral epicondylar/axis construction in the same source space | Existing world-axis hinge is illustrative |
| Frame plane and side convention | A third non-collinear witness/plane, named convention, proper handedness, positive-motion direction | Requirements now documented; not accepted |
| Neutral reference | Source-to-neutral radius/ulna relation and reset definition | Source-relative reset exists; anatomical neutral not calibrated |

The packet may use this compatible source if those regions can be resolved. Otherwise use a higher-detail compatible source and retain an explicit registration transform. Do not swap source assets or infer centers from general textbook proportions. No copy of Andrew Biel's *Trail Guide to the Body* was available in this checkout; no book-specific drawing or palpation text was reconstructed.

## Useful software work completed

The offline generator `scripts/forearm-frame-review.mjs` constructs a non-collinear, proper geometric inspection frame from the existing witnesses, round-trips actual bilateral source coordinates, and refuses an unexpected skeleton SHA-256. It writes the requirement packet while keeping `accepted:false`. It is **not imported by the viewer** and never changes the adopted axis.

The actual skeleton hash remains `2d159eddbc12de45d84195fc56957b274e7086b00224c245f22ea9d8ea6409eb`. Right/left frame determinants are numerically +1; maximum coordinate round-trip residuals are below `5e-16` metres. The acceptance threshold for this arithmetic check is `1e-10` metres. These numbers test reversible software coordinates, not anatomical accuracy, tissue movement or clinical error.

Two focused tests pass: known proper-frame coordinates and degeneracy rejection; exact-source bilateral round trip, unaccepted status and stale-source rejection. No live WebGL test was performed for this review-only increment.

## Finite finish line and resume location

1. Complete and review the six-item annotation packet above, choosing one coherent frame convention and educational scope. This remains the dependency.
2. Before adoption, define representative poses and educational tolerances; compare coupled radius/ulna motion, including neutral reference and both-side signs.
3. Keep bone-owned points distinct from registered skin/tissue points; validate those rules separately through bend/turn/reset.
4. Freeze the reusable region contract after the named checks pass and move to another representative joint. Do not multiply generic numerical controls or require the same exhaustive study for every body point.

Optional authored meaning remains alongside physical function: bringing the hand closer and turning the palm can invite reflection about drawing near, offering or receiving. That interpretation neither determines a joint center nor replaces the mechanical tests.

The frame-requirements increment is complete. Anatomical acceptance is still open. A reliable remaining calendar estimate depends on obtaining compatible reviewed landmarks; another generic sensitivity build will not remove that dependency.

## Independent next gate completed — exact point/tissue ownership inventory

The [bilateral ownership inventory](../body3d/forearm-ownership-review.json), generated by `scripts/review-forearm-ownership.mjs`, now records exact source mesh IDs/names, point IDs, source faces, barycentric coordinates, clearance and admission outcome. It decodes the actual copied bone/skin meshes and verifies source identities; it does not infer ownership from spatial proximity.

| Existing lab record class | Right | Left | What it means |
| --- | ---: | ---: | --- |
| Copied bone meshes | 30 | 30 | 1 fixed humerus; 29 rigid moving bones |
| Copied skin meshes | 14 | 14 | 4 fixed arm/elbow context meshes; 10 moving forearm/wrist/hand skin meshes |
| Eligible traditional surface markers | 40 | 40 | Skin-owned registered points admitted to current moving-point selector |
| Valid fixed-context surface points | 16 | 16 | Existing upper-arm/elbow registrations intentionally absent from the moving selector |
| Explicit source-radius vertex probes | 3 | 3 | Bone-owned geometric witnesses, not Atlas or anatomical landmark points |
| Muscle, tendon or ligament meshes loaded by this lab | 0 | 0 | Those source layers and deformation/attachment mechanics are outside the existing regional lab |

All 80 moving traditional surface markers pass the existing rest-triangle admission rule. The 32 fixed-context markers are accounted for, not missing. These traditional points retain their source skin owner; **none becomes bone-owned merely because the prototype can display a rigid-radius hypothesis**. The source registrations include side-specific skin choices, which remain unchanged.

Two new ownership tests verify the actual asset inventory, distinct bone-probe/skin-point classes, immutable source data, source-mismatch refusal and withholding of deliberately invalid surface evidence. Together with the frame test run, 17 relevant movement tests pass. Source ownership inventory is complete for this lab; physiological soft-tissue deformation is still open. Its explicit requirements are a reviewed skin/tissue rule, elbow seam treatment, updated normals/clearance and representative pose comparisons. No adopted motion rule, mesh, marker or private record changed in this follow-up.
