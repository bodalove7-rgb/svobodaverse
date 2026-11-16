# Elbow–forearm: more source coverage, center construction and two movement lenses

9 November 2026, America/Phoenix. Researcher review and reproducible source-geometry experiment. Hosted source baseline: `f8f996b0abb3d02ce94aef2faec13430272ed9a3`. No source mesh, movement axis, standing Body registration or anatomical-acceptance flag is changed. The elbow planner remains **6/12 complete**.

## Boda's question: do we only need more triangles?

**We need a better-defined anatomical region and a stated construction, not a larger triangle count alone.** I did expand the four existing inspection regions using their actual neighboring source triangles, then tested how a simple fitted center changes. This is selection of more existing source geometry, not subdivision: splitting one triangle into smaller triangles would add no new anatomical information.

The useful result is a source-specific decision. A center can be accepted for a **named simplified educational construction** once its target region, method, uncertainty, reference posture and intended use are recorded and tested. That still does not mean the model has measured the physiological rotation axis of a living arm. We should distinguish those two acceptance claims so that a finite educational build can finish honestly.

## The actual experiment

The pinned source remains `body3d/models/skeleton.glb`, SHA-256 `2d159eddbc12de45d84195fc56957b274e7086b00224c245f22ea9d8ea6409eb`. The bundled Draco decoder read the two radius and two ulna meshes with their exact side/node/mesh identities. For each original inspection seed, I expanded zero, one, two and three **vertex-adjacency rings**; each expansion uses a frozen previous selection, so one ring cannot flood through the mesh in a single pass.

A source triangle is included only when all three vertices are selected. Boundary edges occur in exactly one selected triangle. For each boundary I fitted a least-squares plane and then an algebraic circle to its projected source vertices. I also fitted all selected vertices as a method comparison. These circles are diagnostics, not a claim that a radial head is perfectly circular, a ulnar dome is planar, or that graph boundaries are articular boundaries.

### Right-side measurements

| Region and added rings | Selected vertices | Full source triangles | Area, mm² | Boundary-circle radius, mm | Radial fit RMS, mm | Boundary plane RMS, mm | Center shift from preceding ring, mm |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Proximal radius, original | 3 | 1 | 95.234 | 8.763 | 0.000 | 0.000 | — |
| Proximal radius, one ring | 15 | 17 | 363.523 | 10.567 | 0.386 | 0.792 | 1.674 |
| Proximal radius, two rings | 29 | 43 | 627.396 | 11.074 | 0.247 | 2.347 | 3.552 |
| Proximal radius, three rings | 43 | 71 | 1,107.332 | 12.931 | 4.162 | 3.329 | 11.915 |
| Distal ulna, original | 5 | 3 | 23.579 | 5.439 | 0.790 | 0.711 | — |
| Distal ulna, one ring | 16 | 19 | 240.443 | 7.977 | 1.870 | 2.799 | 3.980 |
| Distal ulna, two rings | 33 | 49 | 628.327 | 12.275 | 1.577 | 2.933 | 6.218 |
| Distal ulna, three rings | 50 | 87 | 1,682.053 | 23.751 | 5.456 | 1.686 | 26.476 |

The left side was decoded and evaluated separately; rounded values largely match this near-mirrored source. Full precision, both sides, exact vertex/face ordinals, coordinates, plane bases, fitted centers, residuals and source hashes are in the measurement JSON. Left/right similarity here is source symmetry, not a second independent anatomical experiment.

Three non-collinear vertices determine a circle exactly. Therefore the original radial triangle's zero fit residual is an overdetermined-looking number from an exactly determined construction, not independent validation. More coverage also does not make a construction monotonically better: at two radial rings the circle's radial residual decreases while its center still shifts 3.552 mm from the previous fit and the boundary becomes less planar. Blind expansion changes which surface is being modeled. In each ulna, the preserved distal-protrusion comparator has no overlap with the original or one-ring region, but two of its six vertices enter at two rings and all six enter at three rings. The comparator itself is not an accepted styloid; this still demonstrates that blind growth mixes previously separated source regions. These are observed sensitivities; none of the values is asserted to be a clinical pass/fail threshold.

**Disposition:** retain the original seeds, preserve the one-ring expanded packet as a comparison, and reject blind ring count or low circle residual as an acceptance rule. No fitted center in this experiment is adopted as a joint center or applied to the Body.

## What the primary evidence supports

| Source | Claim-specific support | Limit for HeartStone |
| --- | --- | --- |
| Wu et al. 2005, ISB recommendations, elbow §§3.3–3.4 | High support for separating reporting frames, reference posture and joint-axis approximations; the paper explicitly distinguishes segment axes from actual hinge axes | Does not identify this asset's landmarks or supply calibrated transforms |
| Deschrijver et al., published 2019 / issue 2020, *Positioning of longest axis of the radial head in neutral forearm rotation*, methods and discussion | CT study of 27 young volunteers marked the peripheral radial rim and used its plane/long and short axes; its chosen pronation–supination construction used fitted capitellar and ulnar spheres rather than treating a radial surface average as an axis endpoint | A particular imaging construction on left forearms; its assumptions and population do not validate our coarse mesh or require us to adopt the same profile |
| Zhang et al. 2024, *The role of radial head morphology in proximal radioulnar joint congruency during forearm rotation*, methods | Thirty CT datasets support treating radial-head morphology and local-axis construction explicitly; the study describes an elliptical head and a proximal-radius cross-section method | Cohort had distal humerus fractures with selected proximal radius/ulna exclusions; this is not our asset, a universal normative tolerance or living-motion calibration |
| OpenStax, *Anatomy and Physiology 2e*, §9.6, elbow/radioulnar sections | Textbook support for distinguishing elbow bending from forearm turning | Gross anatomy does not choose a mesh vertex, fit a center or validate soft-tissue behavior |

Primary sources opened during this review:

- https://media.isbweb.org/images/documents/standards/Wu%20et%20al%20J%20Biomech%2038%20(2005)%20981%E2%80%93992.pdf
- https://pmc.ncbi.nlm.nih.gov/articles/PMC7545526/ — DOI `10.1177/1758573219831285`
- https://pmc.ncbi.nlm.nih.gov/articles/PMC11491982/ — DOI `10.1002/jeo2.70059`
- https://openstax.org/books/anatomy-and-physiology-2e/pages/9-6-anatomy-of-selected-synovial-joints

The full sources provide different constructions; they are not combined into an invented universal joint-center rule. Andrew Biel's *Trail Guide to the Body* remains Boda's preferred study reference, but no available copy/edition/page was consulted in this turn.

## A finite route to a usable construction

1. **Name the target separately.** Elbow flexion/extension needs a humeral/forearm hinge approximation; forearm pronation/supination needs a radius-relative-to-ulna construction. A single unspecified “elbow center” cannot silently stand for both.
2. **Delineate the anatomical feature.** Use the existing contextual and close views to mark a radial rim/cap boundary separately from the neck, and the ulnar head separately from its styloid. Review humeral epicondyles or articular construction under the selected profile. The expanded rings help compare the source; they are not the anatomical labels.
3. **Choose one reproducible profile.** For example, a reviewed peripheral radial rim with projected ellipse/circle diagnostics and a separately reviewed distal ulnar surface construction; or an explicitly sourced capitellum/ulnar-head sphere approximation. Record the selected assumption rather than mixing the alternatives. Fit residual and center/axis sensitivity accompany the chosen region.
4. **Make a bounded decision.** After the existing targeted views and this sensitivity series, classify the feature as sufficient for the named educational construction, needs one specific refinement, or unresolved on this asset. If unresolved, choose a compatible more detailed source or a clearly labelled gross educational approximation. Do not keep growing rings or adding viewers indefinitely.
5. **Record the frame and reference pose.** Keep the proposed ISB elbow reference distinct from the original exported pose and from the current lab's 0–70° flexion range. Define any new reference transform explicitly; the ISB 90° reporting posture is not automatically a supported lab pose.
6. **Run the already bounded motion suite.** Existing proposed tests remain elbow 0°/35°/70° × forearm −60°/0°/+60°, nine poses per side, then return-to-reference, source preservation and point ownership. A numerical transform pass and a physiological-motion claim remain distinct.

The planner's next gate is still the bilateral landmark/frame decision. The source experiment is now complete enough to answer the triangle question; the next work should make that decision, not repeat an unbounded triangle-density study. Later wrist/hand studies can reuse identity, ownership, fit-reporting, reset and recovery contracts, while supplying their own landmarks and motion-specific references.

## Scientific and Sacred Body: two readings of the same movement

Yes—dual movement meaning fits the current design. It should mean **one movement and registration system with two complementary reading modes**, rather than two incompatible skeletons or a sacred rig that moves differently. Scientific mode explains structure, task, range, muscles and evidence. Sacred mode may retain that explanation while adding Boda's chosen intention, reflective language, attributed traditional correspondences and optional effects.

The current `movement:elbow`, `movement:forearm` and `movement:wrist` records already separate anatomy, function, example, physical/mental/emotional/spiritual reflection and point references. This proposal develops those existing fields instead of inventing duplicate anatomy. Exact source hashes and point IDs should accompany the chosen movement; changing the reading mode must preserve side, angle, camera, selection and points.

| Movement | Scientific function / question | Optional Sacred Body reflection |
| --- | --- | --- |
| Elbow flexion | Contributes to bringing the hand nearer for a task; inspect what structures follow | “What am I choosing to draw near?” |
| Elbow extension | Contributes to reaching or making room; inspect the controlled return | “Where might I offer effort or make space?” |
| Forearm pronation | Reorients the hand toward a different task surface | “Can I meet this task from another orientation?” |
| Forearm supination | Reorients the palm for holding or receiving in a task | “What am I willing to hold, offer or receive?” |
| Coordinated bend and turn | Several joints cooperate; points follow their own registered structures | “How can intention and practical action move together?” |

These authored prompts are invitations, not statements that a particular bend reveals a mental, emotional or spiritual condition. Giving and receiving are not biologically fixed to one movement or side. Meridian channels, Five-Shu categories and symbolic centers retain their existing typed identities and attribution; a channel's route does not validate a joint axis or assign a feeling to Boda.

An eventual movement-study ledger event can retain the shared movement ID, source/frame version, side and angles, plus the chosen reading mode and a separately authored reflection. Terra may offer a question and explain its source links; Boda can keep, edit or decline the interpretation. Original movement measurements, generated prompts and confirmed personal meaning must remain separate records.

## Reproducible artifacts and recovery

- `body3d/review-drafts/center-patch-sensitivity-2026-11-09-p25.json`: 16 source-bound diagnostics, four regions × four ring sizes.
- `body3d/review-drafts/bilateral-expanded-comparison-2026-11-09-p25.json`: compatible six-part annotation packet containing four one-ring comparison sets; all acceptance flags false, other missing witness rows retained.
- `body3d/review-drafts/decode-center-source-2026-11-09-p25.mjs` and `generate-center-comparison-2026-11-09-p25.py`: reproducible decoder and NumPy calculation. Run the Node decoder and pipe its output to the Python script from the same checkout.

The preserved original packet and P24 report remain the recovery reference. Loading a comparison is a workspace action, never automatic replacement of a saved device draft. The original source hash, registered points and live motion axes remain unchanged.
