# P33 · Wrist ownership, seams and coupled-motion specification

10 November 2026, America/Phoenix. HeartStone source baseline `33232c1a038efdb55b32d5a727aef5ee401c7c83`, hosted version89. **Status: executable educational specification and source review; not a mounted wrist rig, anatomical acceptance or validated tissue motion.** Mineral and Periodic Temple work remains paused. Root owns planner integration, report indexing, catalog regeneration, build, publication and live acceptance.

## Finite decision

The next planning gate is complete: moving hand scope, source owners, missing-tissue visibility, two-axis signs/order and separate parent forearm construction now have one reproducible specification. Wrist may advance **3/8 → 4/8 planning gates**. The next deliverable is one isolated educational wrist copy built from this contract, followed by independent source/owner/reset/disposal checks. No further inventory-only round is required first.

The original anatomical elbow remains **6/12**. Its frozen educational handoff remains intact. We reuse its source provenance, owner-preservation and reset method; we do not reuse its elbow pivot as a wrist axis or change its existing radius-only forearm trial.

## Durable artifacts

- `/body3d/wrist-ownership-coupling-p33.json`: exact bilateral moving/fixed bone IDs, all22 skin owners and82 point contracts, source-pinned frames/signs/order, visibility and next gate.
- `scripts/wrist-ownership-coupling-p33.mjs`: reproduces the contract from the real pinned source, validates critical identities and implements the source-relative transform arithmetic for inspection.
- `scripts/wrist-ownership-coupling-p33.test.mjs`: independent quaternion comparison, inverse/source-zero tests, exact scope/owner checks, negative cases and byte-preservation receipts.
- `/body3d/wrist-plan.html`: readable current handoff and downloads, linked from the existing Body movement doorway.

The JSON is a construction specification, not a signed anatomical calibration. Its source values remain untransformed originals. A proposed future viewer would use copies and must show the construction's limitations.

## Exact bone scope and hand/finger boundary

| Side | Rigid hand-as-unit IDs | Wrist-only forearm context | Optional parent-trial subgroup |
| --- | --- | --- | --- |
| Right | `mesh-skeleton-120` through `mesh-skeleton-146` | Radius149, Ulna150 | Radius149 and the27 hand bones move; Ulna150 stays fixed |
| Left | `mesh-skeleton-236` through `mesh-skeleton-262` | Radius264, Ulna265 | Radius264 and the27 hand bones move; Ulna265 stays fixed |

Each side's27 hand bones are eight carpals, five metacarpals and fourteen hand phalanges. Every mesh is decoded from the pinned skeleton and has an exact source name, ID, vertex/triangle count and bounded center in the receipt. Hand names are matched explicitly; similarly named **foot** phalanges are excluded. The Analyst's36 new exact native-identity quotation rows cover the18 remaining hand bones per side; P32 already covered the other9 hand bones per side and4 forearm bones across both sides.

All thumb and finger bones retain their exported rest articulation relative to the rigid hand. This trial has no thumb opposition, finger flexion, grip, individual carpal articulation or tendon solver. They are deliberately separate later movement projects. The gross hand-as-unit construction is a teaching simplification, not a claim that all carpals form one physiological rigid group.

## Source frame, signs and composition

P32's source/frame receipt must reproduce exactly before this contract can be generated. Each side independently retains its capitate bounding-box origin, capitate-to-third-metacarpal distal direction, projected source-anterior direction and transverse direction. These are proposed construction values; anatomical axes and neutral remain unresolved.

1. **Flexion/extension specimen:** rotate about the retained transverse direction. Positive setting moves a distal source probe toward the declared anterior/palmar direction. This sign is verified independently for each source side.
2. **Deviation specimen:** derive the thumb-side sign from the actual first-metacarpal center relative to that side's capitate origin. Positive setting moves the distal probe toward the projected thumb side. The source sign is +1 on the right and −1 on the left; the resulting deviation axis is minus that sign times the retained anterior direction.
3. **Fixed-axis order:** apply FE first, deviation second. Both wrist axes are fixed in their original source-relative frame. A different order changes the result and is rejected rather than silently treated as equivalent.
4. **Separate parent:** apply the optional source-band forearm trial last to the completed hand transform. It remains disabled at zero by default, using the existing8mm radius/ulna band construction and existing right/left side-sign convention. Its positive setting is a legacy software trial direction, not accepted clinical pronation or supination.

For column vectors the declared order is `P(theta) · T(origin) · Rdev(delta) · Rfe(phi) · T(-origin) · p`. The inverse removes the parent first, deviation second, FE last. Zero means the exact exported source geometry; it does not establish a person's neutral wrist or forearm posture. The proposed parent Radius-plus-hand subgroup is new isolated teaching scope; it does not modify the preserved elbow lab or establish physiological radius/ulna coupling.

## Skin, seams and the points that must stay honest

Default future display is **bones only**, with skin and traditional markers off. Optional source-skin rendering must be labeled a **rigid attachment illustration**, and each marker's visibility follows its recorded owner.

| Per-side owners | Per-side points | Future illustrative rule |
| --- | ---: | --- |
| Palm, dorsum of hand, palmar digits, dorsal digits:4 owners |14 | Follow the same rigid hand matrix; no finger articulation is added |
| Anterior wrist, posterior wrist, radial foveola:3 owners |7 | Source reference only; owner AND markers visible only when wrist and parent angles are all zero |
| Anterior/posterior/medial/lateral forearm:4 owners |20 | Fixed context for wrist-only motion; withhold owner AND markers during nonzero parent forearm turn |
| **Total:11 owners per side** | **41** | **22 owners/82 contracts bilaterally remain in the receipt** |

Thus28 bilateral hand points have a specified copied-owner rigid transform,14 seam points are deliberately withheld during movement, and40 forearm-context points do not acquire an invented tissue-following rule. Hidden points are not deleted, remapped or transferred to a nearby bone. The future viewer must display the withheld counts and reason; it must not hide the missing-tissue limitation behind a filled bridge or a smooth-looking morph.

**HT9:right retains palmar-digit skin, while HT9:left retains dorsal-digit skin.** Both follow their own exact source owner, face, barycentric weights, normal, clearance, source anchor and source position. Neither side's source owner was corrected or mirrored. All82 contracts retain those identities. Rounded source barycentric values stay unchanged; a later transformed-triangle check must separately account for their small affine translation residual rather than renormalizing source data or calling it physiological sliding.

No muscle, ligament, tendon, fascia, contact or skin-sliding model is supplied by this contract. A visual gap between a fixed forearm and a rigid hand is an explicitly unmodeled seam, not evidence of anatomical discontinuity. Source-zero skin/marker viewing remains possible; nonzero-motion withholding prevents unvalidated wrist-site motion from being presented as accepted behavior.

## Scientific sources and claim-specific limits

The dated ISB wrist/hand proposal distinguishes gross wrist movement from component-bone movement, requires declared segment frames and reference posture, and treats thumb/phalangeal articulations separately. It supports explicit coordinate and neutral conventions; it does not validate this app's bounding-center frame or prescribe this simplified rotation order. Support: **high for reporting distinctions; no direct support for our proxy's anatomical accuracy**. Source: [Werner and Buchholz, Wrist and hand,1 March 1994](https://www.isbweb.org/standards/wrist.html), global motion, segmental frames and relative-attitude sections.

Akhbari and colleagues describe gross FE/RU while modeling individual carpal motion from registered neutral scans. Their radius-relative coordinate system uses anatomical landmarks, unlike this source-bounds construction. This is why the rigid all-hand trial and exported zero remain separately labeled; their results cannot calibrate our source mesh or establish skin motion. Support: **high for separating gross and component kinematics; no direct validation of this proposed rigid group**. Source: [Predicting Carpal Bone Kinematics…](https://pmc.ncbi.nlm.nih.gov/articles/PMC7376386/), DOI [10.1002/jor.24435](https://doi.org/10.1002/jor.24435), Methods: Data Analysis and Carpal Bones Motion in the RCS. The PMC direct open returned a browser check this turn; indexed primary-article text was retrieved through search. The ISB source was opened and read directly. No source quotation was needed.

## Verification actually performed

Commands:

```sh
node scripts/wrist-ownership-coupling-p33.mjs
node scripts/wrist-ownership-coupling-p33.test.mjs
```

The saved contract reproduced exactly from the pinned source. Tests passed for54 native hand meshes,4 forearm-context bones,22 skin owners and82 retained point contracts. Source-relative positive FE and deviation signs were checked bilaterally. A wrong-order comparison established that swapping the wrist transforms is detectable.

The finite arithmetic specimens use FE−15/0/+15°, deviation−10/0/+10° and parent turn−30/0/+30°: **54 software settings** across two sides. These are not adopted viewer limits or recommended human ranges. **2,214 probe transformations**—27 hand mesh centers plus14 hand marker positions per side, through27 settings each—matched an independent quaternion implementation and inverse return. Maximum independent difference was `3.3794621717392113e-16 m`; maximum inverse return difference was `3.4443763524657653e-16 m`, below the declared software check tolerance `1e-10 m`.

Fifteen negative cases rejected stale pins/receipts, a foot-bone substitution, a changed owner or source coordinate, mirrored-left sign, altered rotation order, moving seam classification, parent Ulna inclusion, nonzero default parent, anatomical-acceptance promotion, missing skin owner, out-of-specimen/nonfinite angles and an altered P32 frame receipt. Eight protected files were byte-identical before/after: skeleton, skin, registration, both regional manifests, P32 source/frame receipt, frozen P29 elbow decision and preserved elbow ZIP. No source geometry, registration, existing rig or handoff was rewritten.

**These are executable specification/source arithmetic checks, not actual mounted wrist poses, deformation tests, clinical registration or live control acceptance.** Step 5 construction, step 6 runtime/source/reset, step 7 disposal/return/meaning and step 8 teaching acceptance remain open. Root's integrated build and publication are separate gates.

## Optional authored movement meaning

Physical function asks how the hand is oriented for a chosen task, distinct from how the forearm brings it there and how the digits later grasp or touch. Optional sacred reflection can invite Boda to consider receiving, offering and changing how a hand meets the world. The same source transforms, point owners and withheld-seam limitations apply in scientific and sacred views; an angle does not reveal emotion, diagnosis or spiritual attainment.

## Recovery and next complete step

Remove only the new P33 specification/generator/test/report and restore the wrist handoff page to recover the prior3/8 planning state. Protected sources and the existing educational elbow remain unchanged. Root will update the source planner without overwriting private saved plans, register this proposal by bytes/hash and regenerate App Knowledge before the release.

| Project | Current verified state | Finish line | Next complete step |
| --- | --- | --- | --- |
| Wrist | Ownership/seam/coupling specification reproducible; supports4/8 planning gates | One bounded educational wrist release with declared limits | Build the isolated copied hand using this exact contract; independent source/owner/zero checks |
| Educational elbow | Preserved, reusable and unchanged | Keep the frozen teaching method stable | Reuse provenance/ownership/reset checks; do not inherit anatomical acceptance |
| Anatomical elbow |6/12 unchanged | Compatible calibration and tissue evidence | Keep unresolved gates explicit; no arbitrary patch expansion |
| Mineral/Periodic Temple |Paused | Boda's later direction | No work in this increment |
