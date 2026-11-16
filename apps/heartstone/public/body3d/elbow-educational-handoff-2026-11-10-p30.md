# Elbow and forearm: preserved educational construction

Version `elbow-educational-handoff/2026-11-10.1` · 10 November 2026 · America/Phoenix.

**Educational increment closed within its frozen source-relative teaching scope. Anatomical project remains 6/12. Anatomical calibration is unresolved and soft-tissue following remains open.**

This is the durable handoff for continuing to the wrist, hand and later joint studies. It preserves the P29 construction, its real source inputs, deterministic checks, dated live observations and remaining limits. The bundle is an offline source-and-check preservation package, not a complete HeartStone installer or a substitute for the full application checkout.

## What is preserved

| Item | Preserved construction or observation | Meaning |
|---|---|---|
| Parent elbow hinge | Bounding-box center of the distal 40 mm of the source humerus; right axis `[-1,0,0]`, left `[1,0,0]`; existing 0–70° range | Author-defined teaching proxy; not an accepted anatomical joint axis |
| Forearm turn | Bounding centers of the superior 8 mm radius and inferior 8 mm ulna; existing right/left signs; separate radius-only trial | Not a physiological coupled radius/ulna model |
| Reference posture | Exported source pose at bend 0° / turn 0° | Simulation zero, not established anatomical neutral |
| Traditional point ownership | Existing skin mesh, face index, stored rounded barycentric weights, retained offset, clearance and side | No reassignment of skin points to nearby bones |
| Bone probes | Three exact source-radius vertices on each side | Bone-owned inspection aids, distinct from meridian points |
| Offline checks | 18 settings; 80 unique moving skin markers; 6 unique bone probes; 720 skin and 54 bone-probe evaluations | Independent arithmetic, offset, composition and inverse/reset checks |
| Dated live checks | Both 40-marker labs: bend 0→45→0, turn 0→+60→0, LU9 clearance 0.800 mm, close and unchanged return | Scoped connected-Edge UI observations from P29, not a new P30 live test |
| Protected states | No accepted anatomical landmarks or axis; no validated tissue model; standing Body and private records unchanged | These remain explicitly false in the preserved decision |

The engineering tolerance is `1e-10 m` for software arithmetic only. The largest checked arithmetic residual is below `4.9e-16 m`. Stored rounded barycentric weights also produce a separately disclosed affine translation drift, largest about `1.2704e-8 m` in this fixed experiment. The comparison accounts for that algebraic term; it neither rewrites the weights nor converts a software bound into anatomical accuracy.

The live receipt pins ten source/implementation files. The handoff manifest additionally preserves the regional rig implementation and the related frame, ownership and prior sensitivity evidence. A later changed source or implementation needs a new dated review; this bundle is a historical checkpoint, not permission to continue reporting a stale pass.

## Source identity

- HeartStone capture baseline: `b0b9050ce2ae391016fd751070ed6dd0cd526706`.
- Underlying anatomical reference: Brightfield source version 20, commit `a112f754abc3c049ad7e64c71f3c4856f10ff4ec`, registration `skin-v1-registration-2`.
- Source frame: metres; +Y superior, +Z anterior, −X anatomical right.
- Skeleton SHA-256: `2d159eddbc12de45d84195fc56957b274e7086b00224c245f22ea9d8ea6409eb`.
- Skin SHA-256: `829dc9d782b66c0d0cf40b07c70070b31e82d446507b1f52410705b508e2a639`.
- Decision: `elbow-source-relative-proxy/2026-11-10.1`, schema `svobodaverse-elbow-suitability-decision/1`.

Every preserved file has its byte count and SHA-256 in the adjacent handoff JSON. Preserve the bundled attribution and software notices with the assets. The anatomy files retain their existing licenses; this handoff does not relicense them.

## Reproduce the preserved checks

Download and extract the ZIP into a new folder. Open a terminal in that extracted folder. Use Node.js 22.13 or newer. The scoped verifier and four preserved P29 tests need no package installation, network connection, API key, journal entry or database.

```sh
node public/body3d/elbow-handoff-verify-p30.mjs
node --test tests/elbow-suitability-p29.test.mjs
```

The verifier first checks every bundled path, byte count and SHA-256, then imports the preserved P29 construction generator and compares its in-memory result with the exact preserved decision. It does not rewrite the decision or any source asset. A missing or changed file stops verification. The tests also exercise rejection of changed source hashes, frozen construction parameters, promoted anatomical status, stale live implementation and incomplete reset/return observations.

For the complete working HeartStone checkout, the existing broader regression set remains:

```sh
node --test tests/elbow-suitability-p29.test.mjs tests/elbow-construction-p26.test.mjs tests/forearm-frame-review.test.mjs tests/forearm-point-follow.test.mjs tests/forearm-ownership-review.test.mjs
```

That broader command uses the full checkout and its installed development dependencies; this focused ZIP contains only the first four-test file and the source needed to reproduce it. A passed offline check does not rerun a browser/GPU observation. Review the dated live receipt separately when changing the UI or runtime.

## Return and recovery contract

1. Work in an isolated copied regional lab. Do not mutate the standing Body's mesh, registered point coordinates, routes or saved views.
2. Use the existing Reset controls to restore bend 0° and forearm turn 0°. Return the chosen side to Right after a bilateral review.
3. Close the lab and confirm its dialog/resources are disposed, the standing Body is active and the page returns unchanged.
4. Keep any optional pink radius-follow ghost clearly labeled as a hypothesis; do not adopt it as a new skin location or describe its displacement as measured skin-motion error.
5. If a later change breaks source identity, ownership, signs, reset, disposal or unchanged return, stop adopting that increment. Revert that increment in the full checkout to the captured baseline or repair it in a new version, then rerun checks and record a new scoped live review. Do not copy the ZIP over a newer application or private data folder.

This package contains source assets and public authored records only. It contains no journals, private ledger databases, keys, connection secrets, saved user observations, model weights or local installations.

## Reuse for the wrist and every later joint

Reuse the **method**, not the elbow's arbitrary numbers:

| Reusable method | Must be supplied anew for each region |
|---|---|
| Exact asset and registration fingerprints | The new region's selected source assets, structures and tissue coverage |
| Explicit units, source/world/local frames and side signs | Region-specific anatomical landmark definitions and frame evidence |
| Separate geometry, motion, meaning and evidence | Each joint's actual motion types, reference posture and accepted scope |
| Skin, bone and other tissue ownership inventory | Explicit owners for each marker; no nearest-bone reassignment |
| Independent transform/attachment/inverse checks | Applicable motion model, sampled settings and relevant tolerances |
| Reset, disposal and unchanged-return check | The new UI controls, route and live return behavior |
| Named finish line and versioned receipt | The specific regional acceptance gates and unresolved limits |

Do **not** transfer the distal-40-mm humerus pivot, 8-mm forearm bands, transverse elbow axes, 0–70° range, 40-marker quota or LU9 selection as defaults for a different joint. Do not transfer a passed educational status into physiological validity. Wrist planning must distinguish wrist flexion/extension and radial/ulnar deviation from forearm pronation/supination. Thumb, finger and tendon mechanics require their own sources and ownership contracts.

Scientific and Sacred Body views share the same geometry, ownership and motion contract. Optional authored meanings—bringing something nearer, turning to reconsider its orientation—remain invitations for reflection, not physical explanations, health findings or a method for choosing axes.

## Remaining anatomical finish line

The original checklist remains **6/12**. Four candidate anatomical witness rows are unaccepted; eight required annotation rows and an anatomical neutral convention are still missing. Reopen calibration only with a specific complete feature/frame packet or an explicitly registered compatible source. Physiological coupled bone motion, skin sliding, elbow-seam deformation, muscle/tendon wrapping and new point-following behavior need separate acceptance before adoption.

The finite educational increment is preserved and closed. Future work should advance a named regional gate, not repeat unrestricted triangle growth or quietly expand this checkpoint's claims.
