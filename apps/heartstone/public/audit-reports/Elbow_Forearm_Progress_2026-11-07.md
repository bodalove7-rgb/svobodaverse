# Elbow and forearm — selected-point study and progress

**Date:** 7 November 2026, America/Phoenix. **Edition:** private hosted HeartStone source, based on version 44 (`6c11fb818424bb10fc5da90ef2061acac6226d32`). This is a software and study increment; live installation and visual testing are recorded by the integrating build.

## What Boda can study

The registered forearm laboratory copies the existing source skin, humerus, radius, ulna, hand bones and matched meridian markers into an independent study. Elbow flexion moves the copied forearm and its source-attached skin markers as a rigid group. The original standing body and registrations are preserved. A separate forearm-turn trial rotates a translucent radius copy around an **unvalidated candidate axis** derived from 8 mm source-bone endpoint bands; three actual radius vertex probes move with the copy. Optional pink markers illustrate what would happen **if** surface points followed that radius rigidly. They are not adopted point placements or a skin-motion model.

The new **Selected point · source and trial comparison** section follows the lab's existing chosen source point. It displays that point's side, registered skin name and face index, its retained forearm-frame coordinate, the hypothetical rigid-radius coordinate, their difference and a numerical transform residual. Changing the selected source point or trial angle refreshes the comparison. Returning the turn to zero returns the hypothetical coordinate to the reference within floating-point tolerance. No point is reattached, no medical location or diagnosis is inferred, and merely reading the comparison does not write to the ledger.

The measured difference is **between two software hypotheses**, not a measurement of a person's skin movement or positioning error. Coordinates are relative to the copied forearm's reference elbow pivot, before the parent elbow bend. To compare actual attachment under bending, the lab's existing selected-point-to-source-triangle and clearance readout remains the relevant software check. Neither readout establishes clinical anatomical accuracy.

## What works, and what remains

| Milestone | Current status and evidence |
| --- | --- |
| Original source and return | Existing model and point registrations remain intact; the lab is independent and has an explicit return. |
| Elbow bend | Separate rigid reference/candidate hinge allows 0–70° in the lab, with source triangle/clearance checks. The axis is not anatomically calibrated. |
| Forearm turn | Separate rigid radius-copy trial allows −60° to +60°, with bilateral source geometry and three bone probes. The fixed axis is a geometric candidate, not confirmed radial-head/ulnar-head landmarks. |
| Regional point tracking | Forty retained surface references per side were previously checked through selected elbow/turn combinations; the new selected-point readout makes the specific comparison inspectable. The pink rotation remains hypothetical. |
| Soft tissue and coupled mechanics | Skin deformation, relative sliding, tendon wrapping, muscle motion, coupled radius/ulna translations and biologically validated point-follow are still open. |
| Whole-body movement | This regional experiment is preparation for a reliable wider rig; it does not implement or validate movement for all other joints, meridians or points. |
| Ledger | The earlier lab's explicit Save movement observation records its source, side and test settings. The new readout itself adds no new record fields or automatic saves. |

No reliable percentage or completion date can be inferred from the current tests. The useful finish condition for this stage is documented, source-specific landmark review; stable bone and point identities through suitable reference poses; realistic motion ownership and verified skin/soft-tissue treatment; bilateral movement checks; and a visually and anatomically reviewed test against appropriate references. Only after these checks can the method be adapted to other joints, which have different structures and motions.

## Physical function and optional meaning

The humeroulnar elbow primarily flexes and extends like a hinge. Forearm pronation and supination involve separate radioulnar rotation, with the radius turning relative to the ulna. Shoulder, elbow, forearm, wrist and hand can work together to bring a cup closer, turn a palm, place an object or offer a hug. This is an educational description, not a personalized assessment. See [OpenStax, Anatomy and Physiology 2e, section 9.6](https://openstax.org/books/anatomy-and-physiology-2e/pages/9-6-anatomy-of-selected-synovial-joints), elbow joint and proximal radioulnar descriptions.

A **Svobodaverse-authored, optional reflection** is: bending an elbow can invite a question about what we draw nearer or hold in reach; turning the forearm can invite a question about how we orient our hand toward offering or receiving. This is chosen meaning, not a scientifically established emotional cause, meridian diagnosis, mandated spiritual interpretation or a fact inferred from movement. The separately developed movement-system proposal can link such reflections to referenced anatomy, existing traditional map entries and Boda's own experience while retaining each type's provenance.

## Checks and limits

`node --test tests/forearm-point-follow.test.mjs tests/forearm-turn-axis.test.mjs tests/regional-rig.test.mjs`: **10 passed**. Checks include both real Draco-decoded radius and ulna geometries; source-selected points for both sides; selection changes; independent quaternion comparison; no source mutation; reset and cleanup; actual movement-record validation in an existing fixture; and prior checks across 40 registered surface references per side and selected elbow/turn settings. A representative zero residual is a software transform result, not validation of a joint axis or tissue model. No new live browser observation, real journal entry or clinical test is claimed here.

The next useful engineering breath is to review named source-specific joint landmarks against appropriately licensed anatomical references, identify which points belong to which moving tissue or bone, and then test a clearly labeled, reversible skin/point-follow experiment against those observations. A future whole-body system should use explicit identities and coordinate frames for each body region rather than assuming one forearm rule works for every joint.
