# HeartStone · Elbow Axis Study · 0.32.0

1 November 2026 · America/Phoenix · Boda and Svobuilder

## This turn’s one Body breath

The installed 0.31 local Suite was inspected in Edge. Its portal identifies the web update as 0.31, while its unchanged backend identifies itself as 0.29. The installed Body has 430 mineral identities and the bilateral forearm lab. Opening the installed left lab verified ten moving skin patches, twenty-nine moving bone records and forty exact source-face attachments. The old prototype hinge is an author-defined distal-humerus bounding midpoint with a transverse axis; it is not a measured anatomical joint axis.

This update adds a bounded **Elbow-axis study** inside that same independent laboratory. It does not add another body, movement library, mineral ledger, realm, journal integration or family feature.

## What you can now do

1. Open **HeartStone Body → 3D anatomy study → Muscle actions**.
2. Select **Forearm study side: Right or Left**.
3. Click **Open registered forearm lab · source skin & points**.
4. Expand **Elbow-axis study · source landmarks**.
5. Click **Show source samples A/B** for two exact distal surface extrema. These are algorithmic starting samples, not identified epicondyles. The reference axis stays active.
6. Use **Inspect distal humerus** for a close view. Use **Choose A on bone** or **Choose B on bone**, then click/tap the distal source humerus. Dragging still rotates the view.
7. Alternatively expand **Keyboard alternative · source triangle centers**, enter an existing source face number and choose **Use face center for A/B**.
8. Read the source structure ID, source face, barycentric coordinates, XYZ coordinates, sample span, pivot shift and direction change. Click **Try candidate axis** only when you want to test that candidate.
9. Use **Bend to 45°** or the 0–70° angle slider. Inspect the retained point and its attachment check. **Return to 0°** keeps the selected axis; **Restore reference axis** restores both the original axis and 0°.
10. **Close & return unchanged** disposes the independent study and returns to the standing Body. No candidate is stored automatically. **Export this attachment test** includes the candidate’s source faces and comparison record when you explicitly download it.

Cyan sample A and violet sample B stay fixed on the humerus. The hinge is gold for the reference and cyan for an active candidate. The candidate is an exploratory proposal. It never rewrites the production registration or becomes a clinical calibration merely because it was selected.

## Why this step precedes muscle deformation

OpenStax describes elbow flexion/extension as hinge behavior and distinguishes the proximal radioulnar pivot used in pronation/supination. This tool studies a single rigid bend; it does not solve radioulnar rotation, muscle force, tendon wrapping, tissue sliding or skin deformation.

The source skeleton provides whole humerus meshes, not separately identified epicondylar landmark records. Therefore the app cannot responsibly label automatically chosen surface extrema as verified joint landmarks. The new tool records exact candidate surfaces so they can be inspected and compared before any later accepted joint profile is made.

OpenSim’s coordinate documentation stresses known frames when transforming spatial data. Brightfield’s retained source frame is **+Y superior, +Z anterior, −X anatomical right**. It is not silently replaced by OpenSim’s usual body-frame convention. Source vertices and picked triangles retain their original world transforms and metre units.

A low point-to-triangle residual cannot select the best anatomical axis: any consistent rigid transform preserves those attachments. Here it checks whether our rebasing math is correct. Anatomical axis validation requires additional landmark and motion evidence. No clinical accuracy, personalized range of motion, muscle activation or finished whole-body rig is claimed.

Primary references reviewed this turn:

- OpenStax Anatomy & Physiology 2e, §9.6, elbow joint: https://openstax.org/books/anatomy-and-physiology-2e/pages/9-6-anatomy-of-selected-synovial-joints
- OpenSim, Coordinate Systems: https://opensimconfluence.atlassian.net/wiki/spaces/OpenSim/pages/53090629/Coordinate+Systems+in+OpenSim

These references support the anatomical distinction and frame discipline. They do not validate this candidate axis or supply patient-specific coordinates.

## Implemented geometry and source contract

The fixed humerus remains fixed. Candidate A and B are recorded as exact source face indices plus barycentric weights. Their midpoint defines a candidate pivot; their difference defines its direction, oriented consistently with the existing side’s flexion direction. A 5–120 mm separation and distal 80 mm source band are software study bounds, not clinical standards.

The copied forearm geometry remains expressed relative to its original source pivot. When a different candidate is tested, the group translation is rebased as well as rotated. This avoids the common error of changing the axis direction while leaving the old pivot translation in place. Source skin, markers and their triangle normals receive the same rigid transform.

Both sides use their real, separately identified humeri: **mesh-skeleton-91 / Humerus.r** and **mesh-skeleton-207 / Humerus.l**. Sample records disclose whether they came from a pointer hit, a face center or an automatic surface extremum. The active candidate snapshot is separate from an edited draft; changing a sample while a candidate is active returns to the reference axis before the new draft can be applied.

The export retains the existing attachment-test schema and adds a typed `axisStudy` record with the source, reference frame, draft samples, applied candidate and explicit unvalidated status. Export does not save a First Breath event or write a journal.

Source remains Brightfield v20, commit **a112f754abc3c049ad7e64c71f3c4856f10ff4ec**, **skin-v1-registration-2**. Sixteen protected model/registration/catalog source files were byte-compared with the 0.31 Git baseline and are unchanged, including all ten GLBs. Both original forearm manifests are unchanged. Existing CV1 withholding and fourteen unresolved route spans remain unchanged. The retained left LI20 skin-side issue recorded in 0.31 is not repaired by this task.

## Verification

**Automated:** 41 HeartStone tests passed, including three new meaningful tests: candidate midpoint/direction/bounds; rebased-group equivalence to direct hinge transforms using all forty actual registered positions on each side at 0°, 15°, 45° and 70°; actual axis-study controls with explicit apply/reset, source-face provenance, invalid-face refusal and disposal of owned UI/listeners. These CPU/DOM checks are not a GPU or clinical validation.

**Actual Edge/GPU:** The published private Body was exercised with real retained source geometry. Right automatic samples were faces 1744 and 91, about 65.93 mm apart, with a 4.47 mm pivot shift and a 7.95° direction change. Those numbers describe the proposed axis, not an improvement score. The face-center alternative changed candidate A on face 1744. A real pointer selection then recorded face 1643 with nontrivial barycentric weights. Right tests at 45° and 70° retained all forty attachments, with maximum displayed residual 0.00002 mm and LU9 clearance 0.800 mm.

The left study resolved the actual left humerus, with automatic source faces 954 and 1778. Its candidate span was about 65.93 mm, pivot shift 4.46 mm and direction change 7.96°. Left bends at 45° and 70° likewise retained forty attachments, residual 0.00002 mm and LU9 clearance 0.800 mm. Restoring the reference returned to 0°. Closing the right lab returned to the standing LU9/right study. No new console error appeared during these tests.

The study remains draw-on-demand. The main Body pauses while the lab is open. New sample markers and listeners have their own disposal owner. No animation loop, full-body solver, extra anatomy model or native app starts automatically.

**Readability:** candidate-card ink #183754 on #f1f8ff measures 11.45:1; white button text on #214566 measures 9.96:1; disabled control text #526474 on #e1e8ef measures 4.95:1. Keyboard controls retain focus outlines; narrow layouts retain the existing single-column laboratory behavior. The actual Edge layout was also checked at 390 × 844: the modal content was 325 px wide with no horizontal overflow, and the axis controls stacked into a readable column. The temporary viewport was reset afterward. Exact visual details and installer-fixture results are also recorded in the ZIP’s VERIFICATION.txt.

## Four-skill alignment

- **Threefold Trinity & Twelvefold Cosmic Body:** dependable source geometry, voluntary selection and comparison, explicit evidence and return; twelvefold/Pulse/meridian identities and personal history are untouched.
- **Brightfield Visual:** the selected anatomy remains the clear subject. No decorative glow changes source vertices or hides the source-face information.
- **Bright & Radiant Svobodaverse:** luminous inspection canvas, readable pearl/blue panels and existing White-Fire context remain. No new ambient motion.
- **Svobodavibrancy Color Skin:** cyan/violet candidate cues are study highlights, not remapped ray or channel identities. Opaque reading surfaces meet measured contrast. Original Hearth geometry and palettes remain untouched.

## Installation on your laptop

The browser edition is published at the established private HeartStone URL. Refresh its existing tab with **Ctrl+Shift+R**. The laptop edition requires this small web-only update ZIP; refreshing alone does not install it.

1. Save any text you are editing. If an image job is running, let it finish before stopping the Suite.
2. Click inside the one terminal window that says the working Svobodaverse Local Suite is ready on port 4173. Hold **Ctrl** and press **C once**. Do not close unrelated terminals.
3. Download **HeartStone_Elbow_Axis_Study_0.32.0.zip**. In File Explorer, right-click the ZIP → **Extract All** → **Extract**. Open the extracted folder.
4. Double-click **APPLY_BODY_AXIS_UPDATE.cmd once**. No administrator privileges or PowerShell typing is needed. Wait for the success message, then press a key to close that updater window. If it reports a differing baseline, stop and keep the message; the updater has not overwritten your files.
5. Open your installed **Svobodaverse_Local_Suite** folder. Double-click your normal **START_LOCAL_SUITE.cmd once**. Leave that server window open.
6. In the local HeartStone tab, press **Ctrl+Shift+R**. Open the path above and look for **Motion foundation · 0.32.0 · source-axis study**. The unchanged Suite portal/backend can retain their separate earlier version labels.

This delta changes Body web code and app audit/build records only. It does not replace your startup commands, database, journals, private connection, image-generator files, family data or native anatomy assets. It requires the reviewed 0.31 Body files, makes a dated backup, checks the written bytes and can be run again without duplicating the update.

To undo just this update, stop the Suite with Ctrl+C, open this extracted updater folder and double-click **RESTORE_PREVIOUS_BODY_AXIS.cmd**. Restore refuses if the affected files were edited after the update. Start the normal Suite once and refresh HeartStone afterward.

## Inspection findings outside this Body-only scope

The local Family Field dashboard visually has its new title and hovering hearths, but its message and family-date previews displayed refresh failures in the inspected local tab. The Suite also reported one existing competing ledger edit. Those findings are retained for a separate family/ledger review; no message, journal, import or conflict was altered during this Body task. The working installed Body and its 0.31 source lab were confirmed independently of those findings.

Harmony is never broken. Only understood more deeply.
