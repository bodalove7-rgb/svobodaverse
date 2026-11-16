# Forearm landmark-review draft — finite calibration handoff

8 November 2026, America/Phoenix. Prepared against recovered hosted version 49/source `88170c0164a7aaf278c6b8f2ce6b1c441aea36d8`. This increment advances from reporting estimated endpoint witnesses to selecting and preserving a reviewable candidate. It does not claim anatomical calibration.

## What changed

Inside the existing forearm lab, **Review a source-landmark draft** accepts exact radius and ulna mesh vertex IDs. Defaults are the previously reported nearest witnesses. **Preview selected source vertices** shows a separate pink line and endpoint markers in the copied forearm reference frame, while retaining the original gold trial axis, source anatomy and registered points. Any changed input invalidates the prior draft until previewed. Invalid IDs, nonfinite coordinates and degenerate/out-of-bounds candidate lengths are refused.

**Export landmark review draft** creates a JSON file containing selected mesh IDs, coordinates, side, source names/version, coordinate-space explanation and `accepted:false`. The chosen review draft is also included in a user-chosen movement-observation snapshot. It is distinct from the experimental pink skin-point rigid-follow hypotheses, and is not applied as their rotation axis. No private record is saved automatically. Closing/disposal removes the temporary visuals and resources.

Vertex IDs depend on the decoded source asset; they are not universal anatomical identifiers. A source vertex nearest a geometric endpoint is an inspection aid. Anatomical joint centers need not be surface vertices. A selected surface vertex therefore remains a candidate/witness even if it visually looks plausible.

## Finish line and reusable parts

1. **Landmark review:** inspect and record model-specific bilateral radial-head/distal-ulna candidates and supporting reference evidence. This draft tool supplies an exact handoff; a qualified anatomical review and an accepted coordinate/center construction remain open.
2. **Coupled motion:** evaluate selected radius/ulna frames across the intended bend/turn range and reconcile differences before adopting the motion method. A stable software transform alone is insufficient.
3. **Surface ownership:** establish which mapped points belong to bone-owned structures versus deforming/sliding skin, then verify selected positions during motion. Current unchanged source skin is not a solved soft-tissue model.
4. **Regional completion:** adopt the reviewed regional contract, retain bend/turn/reset and ownership checks, and stop adding arbitrary sensitivity variants. Carry these tools to other body regions; calibrate their own joints rather than treating elbow results as evidence for neck, spine, hips or jaw.

Functional and optional Svobodaverse movement meaning remain in their own study layer. No diagnosis, treatment map, accepted new anatomical landmark or source-point rewrite is introduced.

## Validation

Thirteen targeted tests passed using bilateral Draco-decoded source bone meshes, an independent quaternion transform, actual selected-point fixtures, real record-contract validation and the mounted DOM controls. They verify exact vertex provenance, invalid-ID rejection, unchanged source arrays/reference axis, temporary preview state, reset, snapshot persistence and cleanup. Command: `node --test tests/forearm-point-follow.test.mjs tests/forearm-turn-axis.test.mjs tests/regional-rig.test.mjs`. This is source/runtime fixture verification; live WebGL visual review remains with release integration.
