# Brightfield movement transfer · 12 November 2026

## Source and performance findings

Original Brightfield Body hosted v20, commit `a112f754abc3c049ad7e64c71f3c4856f10ff4ec`, contains executable movement presets and an articulated rig. The source preset catalogue defines 24 yoga and 21 tai chi studies, with additional base motifs in the rig. The encyclopedia has separate reference entries. Source files are `public/body-rig.js`, `public/movement-presets.js`, `public/movement-studio.js`, `public/movement-timing.js`, `public/models/movement-bindings.bin.gz` and `RIGGING.md`. The exact Brightfield and HeartStone skeleton and skin GLBs have matching SHA-256 values, recorded in the transfer data.

The legacy player prepares rig bindings, deforms skin and muscles on the CPU, refits the surface index and remaps points and routes as the pose changes. Its historical executor profile measured approximately 9.8 seconds for one synchronous rig preparation and 1.3 seconds for its first posed update. A later measurement with baked bindings reported 1.8–2.2 seconds of preparation excluding network, with deformation and route work still required. These are historical measurements from the source, with no extrapolation to Boda’s Edge device.

## HeartStone hosted transfer

HeartStone Body → Movement studies → Brightfield yoga and tai chi studies opens a separate opt-in viewer. Lotus, Downward-facing dog and Crocodile are original held yoga poses. Cloud Hands is the original base motif sampled over one full stationary cycle. The motion export preserves the original source preset amount of 100%, including the held poses' phase and the original floor correction derived from source skin. The browser loads the reviewed skeleton on demand, interpolates 82 transforms over the 271 rigid bone meshes, and offers orbit, camera presets, pause, scrub, speed and standing reset. Closing disposes the canvas, renderer, geometry and scheduler. The main standing Body, wrist and elbow remain separate.

`scripts/transfer-brightfield-movement.mjs` extracted 28 poses and compared 22,764 sampled vertex positions to the original source rig. Maximum difference was 0.0000000725 m, against a 0.000001 m tolerance. Cloud Hands endpoints and exported standing reset matched exactly. The source check used pinned skin for legacy floor calculations and omitted legacy muscle, route and point updates. Source extraction took approximately 3.3 seconds for setup in the executor, with 79–317 ms per sampled legacy pose in that run. Those numbers describe the extraction, separate from the browser viewer's load time. Automated tests cover exact asset hashes, wrong-source rejection, ownership, interpolation, loop closure, reset and disposal.

## Walking and elbow

Cloud Hands provides a playback, pose mapping, interpolation and lifecycle check. The authored motif has no alternating steps or declared foot contacts. A bounded next walking study needs a complete left–right cycle, timed contacts and release, a declared root and pelvis trajectory, limb ownership and a neutral return. Use one vetted clip or author one short educational cycle and check foot drift against its contact phases. The planner tracks this separately from later point following. A Guide-controlled pose would use a validated clip ID and explicit playback action after the underlying viewer passes.

The original rig and its authored poses offer elbow bend and forearm rotation examples to compare with the preserved educational elbow construction. Anatomical elbow remains 6/12, pending accepted bilateral articular regions, the additional landmark and frame witnesses, a declared neutral and uncertainty, and validation of tissue and moving points. Skin, muscles, meridian paths and mapped surface points are outside the new transfer renderer. Anatomical and sacred movement meanings may share a study ID and carry distinct source and evidence labels.

## Guide and source records

Saved project consultation: `/terra-chat/?thread=c781ff57-daa5-4ef2-adce-d80b25a41b56`. Svobo-Guide actually read `elbow-source-contract` v2026-11-09.1 through `read_svobodaverse_reference` (tool receipt: read). It recommended source identity, frame and reset evidence first, followed by a separately defined left–right gait and contact test. The Guide reported that it could not inspect the running skeleton or certify elbow axes, tissue, or gait. Its proposal informed the planner and software checks.

The versioned relationship registry adds 12 exact, bilateral femur, patella, tibia, fibula, talus and calcaneus mesh quotations from Body Inventory, preserving 3,466 previous records. Published table locators remain separate from accepted movement relationships. No journal content or private data is in the transfer. Recovery: HeartStone hosted v93, commit `82d0f0f20ddf7bfdea91ff32944ad956c887e141`. Brightfield v20, the other apps, and the public GitHub mirror were outside the release.
