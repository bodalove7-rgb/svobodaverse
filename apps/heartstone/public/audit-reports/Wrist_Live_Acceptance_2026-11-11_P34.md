# P34 · Wrist live teaching acceptance

11 November 2026, America/Phoenix. Tested owner-private HeartStone version 92, source `4915a52b7d79b244fba7e61556be2fd9414ec1e0`. Publication of the existing saved version succeeded after the earlier D1 binding failures. This record closes the educational wrist plan at 8/8 within its bounded source-relative scope.

## Edge acceptance

Opened the wrist study from the preserved elbow handoff in the standing 3D Body. The study opened in a separate tab and rendered the source models in Edge. Bones-only was the default. With rigid skin and points enabled, both sides displayed 41 of 41 points at the exported pose, 34 during wrist bend and tilt, and 14 during the separate forearm turn. These are selected live specimens. The P34 source suite separately exercises 54 combinations and 2,214 point-binding comparisons.

| Edge observation | Right | Left |
| --- | --- | --- |
| HT9 at source | Palmar digit skin, mesh 160, triangle 315 | Dorsal digit skin, mesh 163, triangle 3867 |
| Wrist-only specimen | +15° bend, +10° tilt. LU9 retained mesh 152, triangle 164, withheld at seam | −15° bend, −10° tilt. LU9 retained mesh 155, triangle 164, withheld at seam |
| Added forearm turn | +30°. LU6 retained mesh 147, triangle 805, withheld during turn | −30°. LU6 retained mesh 151, triangle 789, withheld during turn |
| Reset | All three settings zero and 41 points visible | All three settings zero and 41 points visible |

Changing side from a nonzero bend restored all controls to zero. The lateral and fit cameras rendered and the optional reflection opened. Closing removed the wrist canvas and returned keyboard focus to Start. Reopening rendered a fresh right-side, bones-only source pose. The original tab remained on `#body` in 3D with one standing canvas and the handoff open. This verifies visible lifecycle and return behavior in Edge. The frozen source suite also verifies copied-resource release. Browser GPU memory was not measured.

## Practical application and stopping point

The study drives the regional 3D viewer with declared joint frames, side signs, transform order, exact bone and skin IDs, and original point ownership. Wrist bend and tilt move the teaching copy of the hand. The separate forearm turn moves the radius and hand while the ulna stays fixed. Skin can be shown as a rigid illustration. Regions without a motion rule are withheld so the viewer can retain the same source triangle for each point. These data support compare, inspect and reset in a regional viewer opened from Body. The standing Body remains its own viewer.

For future teaching work, the proposed faster route is to reuse the regional viewer and automated checks, and specify only the joints needed for a chosen movement. Each added joint needs its own source IDs, frame, pose controls and ownership rule. A short representative pose check on both sides plus reset and return can verify the browser experience while the shared tests cover permutations. Exact anatomical calibration can be revisited when it would change a study or when compatible evidence arrives. This proposal does not start another joint study.

The elbow handoff verifier passed for 33 preserved files and 18 settings with 80 skin markers and six bone probes. The elbow educational increment remains closed. Anatomical elbow is 6/12. The handoff still identifies unaccepted witnesses, eight missing annotation rows and an anatomical neutral convention as open. No new compatible source or accepted anatomical frame was established in this closeout. Individual wrist carpal motion, anatomical axes and tissue behavior remain open.

## Recovery and scope

Version 92 is the recovery point for this documentation and planner increment. The wrist viewer code and the prior audit stay in place. The reviewed checklist update is independent of any saved private planner revision. The live checks covered HeartStone Body and its wrist viewer. First Breath, SvobodeX and Image Resonance did not receive separate runtime acceptance here. This is the closeout of P34, whose recorded Svobo-Guide consultation and source relationship increment are in [the build report](/audit-reports/Wrist_Viewer_2026-11-11_P34.md).
