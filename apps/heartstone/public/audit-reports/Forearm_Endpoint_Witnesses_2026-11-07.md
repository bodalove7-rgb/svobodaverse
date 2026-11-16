# Forearm endpoint source witnesses — calibration preparation

7 November 2026, America/Phoenix. A bounded source inspection increment inside the existing forearm lab. The goal remains a body that moves appropriately while each mapped point follows its correct owning structure, with anatomy and optional authored meaning keeping distinct evidence.

The new **Inspect endpoint source vertices** panel reports the nearest source-band vertex to each estimated axis endpoint, the exact source vertex ID and coordinate, distance from the estimated band center, and band x/y/z spans. This gives a reproducible mesh location to inspect when reviewing the radial head and distal ulna. It does not select or identify an anatomical joint center, replace the axis, move a registered skin point, or claim physiology is solved. The original center can fall between vertices; proximity to it does not prove anatomical suitability.

## Completion path and acceptance

1. Identify model-specific radial-head and distal-ulna landmark candidates, with inspected coordinates and source provenance on both sides. The witness vertices are inspection aids only.
2. Independently review candidate identities and frames against appropriate anatomical references; record disagreements and an explicit accepted landmark set before replacing the geometric estimate.
3. Evaluate coupled radius and ulna movement, including more than a single rigid fixed-axis turn, against the chosen reference constraints.
4. Establish separate skin and tissue rules and test mapped point ownership throughout the selected motion range. A source-triangle match in elbow flexion does not establish correct forearm skin motion.
5. Extend the verified method to further joints; keep functional and optional symbolic meaning alongside each body-region study.

No completed calibration, soft-tissue model, person-specific measurement or live WebGL test is claimed. In particular, vertex IDs refer to this decoded source mesh and cannot be treated as universal anatomical identifiers.

## Validation

12 targeted tests passed: real bilateral Draco-decoded radius/ulna meshes; nearest-witness identity and minimal-distance checks against all band vertices; preserved source arrays; existing axis sensitivity, zero return, bilateral transforms, selected-point inspection, ledger-compatible prototype saves and lifecycle behavior. Command: `node --test tests/forearm-point-follow.test.mjs tests/forearm-turn-axis.test.mjs tests/regional-rig.test.mjs`. The actual panel's text was exercised in JSDOM; live hosted visual verification remains with release integration.
