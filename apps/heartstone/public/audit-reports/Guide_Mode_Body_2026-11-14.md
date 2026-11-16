# Svobo-Guide Mode · Body point and conversation organization

14 November 2026 · HeartStone hosted source recovery baseline `8110a847314e9184c04083470d3c0d4f796d4587` (version 95). This record describes the next source increment; live acceptance is separate.

## Guide and Body

The HeartStone embedded Guide now has a bounded explicit point action: a single named catalog point, with an explicit left or right side, resolves through the current Body directory. It opens the Body, waits for the standing 3D viewer and checks the viewer's selection and camera target against the registered point. The available Undo control restores the previous selected point, side, channels, camera and history only while the same viewer and its post-action state remain unchanged. A missing viewer or registration, stale selection, or manual camera/view change is reported rather than asserted as success. The implementation does not move joints, infer anatomy, support middle-line points, change active region/structure studies, or offer arbitrary app control.

The reply-context card uses actual available source title fields and safe identity/path fallback rather than an undifferentiated label where those fields exist. It continues to describe supplied context, not model reasoning. A subject organizer for saved conversations adds optional labels and title/subject search on the current device; it does not change or duplicate saved conversation records, and its labels do not sync across devices.

The project planner preserves the ledger's 17/20 baseline, records the Clock live slice and holds the anatomical elbow at 6/12. New checklist steps are additive for previously saved private plans. The remaining live ledger gates include the SvobodeX adapter, cross-app conflicts/interruption and recovery, and a complete journal → response → feedback → Body study → original-source return.

## Guide consultation and review

A real agent-authored consultation was saved in the subject-focused Body avatar / Guide Mode conversation `bfc35cd6-2a07-4199-b686-9206909b4dc5`, complete revision 3. Svobo-Guide recommended separate confirmation of selected target and camera focus, retaining a prior camera snapshot, checking the same viewer, refusing stale undo after a manual move, and preserving a typed journal return. It explicitly said it could not see or control the live viewer. Its receipt listed four selected methods, three supplied references, and zero executed reference-tool calls. This advice is not anatomical validation or proof of a viewer action.

A separate source review found the LU5-to-Lung-channel and coarse-arm links already recorded. No duplicate or unsupported relationship rows were added; unresolved native anatomy and lavender links were not promoted. The selected-point action remains a display/study feature, not a clinical finding.

## Verification and limits

Fifty-nine focused Guide, Body, subject, planner, and integration tests passed in the current source. Forty additional isolated ledger/recovery fixture tests passed: 11 route, 15 UI, and 14 linked-service checks, including simulated conflicts, interruption, recovery and duplicate protection. These tests do not close real-device or cross-app gates. A previously reported live conflict-count discrepancy still needs real-device investigation. This pass does not certify all four apps' health, viewer lifecycle or Guide behavior. Anatomical elbow work was paused; the educational handoff remains separate from anatomical validation.

The rebuild used the current inspected SvobodeX v36 checkout (`1c8c4f9123f50227df977a433fc7f3fe2fac4b53`). The app-knowledge inventory includes 1,879 shipped files, 8,456 bounded excerpts, zero extraction errors and 17 clipped sources; content-derived version is recorded in the manifest. Private journals and runtime credentials are not in the static inventory.
