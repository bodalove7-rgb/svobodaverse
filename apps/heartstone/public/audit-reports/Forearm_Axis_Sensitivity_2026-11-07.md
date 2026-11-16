# Forearm axis sensitivity — source-geometry study

7 November 2026, America/Phoenix. Prepared against hosted HeartStone source `5fe33cd4b349149d3e13b3e489fee363d793e10a`. This is an engineering study, not anatomical calibration, diagnosis, or a live deployment record. See the encompassing build record for publication and recovery.

The forearm lab's original trial axis connects two **estimated** source-geometry bounding-band centers: the proximal radius and distal ulna. Its default is an 8 mm band. The new expandable **How sensitive is the candidate axis?** section compares this same method at 4 mm and 12 mm, giving endpoint shifts and direction difference. When a surface point is selected it also compares where the separate rigid-radius *hypothesis* places that point under each candidate at the selected angle. None of these candidates is presented as the true joint axis; the existing drawn axis and source registrations are not modified.

## Measurements from checked source bone meshes

The same representative distal **bone vertex**, at a 60° trial turn, was examined on each side in automated tests. Results (rounded):

| Alternative compared with 8 mm | Proximal radius center shift | Distal ulna center shift | Direction change | Change in hypothetical bone-probe position |
| --- | ---: | ---: | ---: | ---: |
| 4 mm | 2.91 mm | 5.59 mm | 1.75° | 5.48 mm |
| 12 mm | 1.98 mm | 2.50 mm | 0.60° | 2.23 mm |

These values occurred on both sides of the source model. They illustrate the candidate's **sensitivity to a software modeling choice**, not an estimate of anatomical error or measured skin displacement. Exact values depend on the model, band algorithm, selected point and turn. A user's selected registered skin point will generally give a different hypothesis difference. At zero turn all tested candidates preserve point position within floating-point tolerance.

## Why this matters for the wider movement system

Because candidate-axis choices can affect the illustrative motion, selecting a named point or producing a mathematically stable transform does not by itself verify that point stays in its proper physical location. Next, review source-specific radial head and distal ulna landmark candidates against appropriately licensed anatomical sources; validate coordinate frames and both sides; then examine coupled radius/ulna motion and the independent skin and soft-tissue relationships. Those tasks remain open. The existing Svobodaverse Movement cards can retain their physical functions and optional authored reflections while this geometry is validated separately.

## Checks

`node --test tests/forearm-point-follow.test.mjs tests/forearm-turn-axis.test.mjs tests/regional-rig.test.mjs` passed **11 tests**, including real bilateral Draco-decoded bone meshes, finite comparisons, zero-turn equivalence, the live control's selected-point comparison, preserved source geometry and existing registration, transform probes, and cleanup. No person-specific measurement or live visual test is claimed in this record. The visual change is a small informational section inside the existing forearm laboratory.
