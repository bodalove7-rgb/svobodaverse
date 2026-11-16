# Guide Mode · Lung group live check and labels

14 November 2026 · HeartStone version 97 recovery baseline `f812fec5db1ad78efd93b3597d3bc57ab50c4435`.

In Edge, an agent-authored request to show right LU9 and two other Lung points opened HeartStone Body. The application reported right LU9, LU5 and LU7, prepared their registered markers and framed the group. Three source-name and location cards were observed both in the Guide and in the Body's selected-study pane. The generated Guide response received the application-reported group, while noting that it could not see the viewport or confirm card-open states.

The live screenshot showed only the LU9 label clearly. Source review found a one-label cap when ordinary abbreviations were disabled, including in a Guide group. This follow-up permits a group's eligible labels up to the group's size, while retaining camera, facing, collision and anatomical occlusion checks. It does not assert that occluded markers become anatomically visible. Scrolling over the viewer changed the camera during the live check; Undo then kept the changed view and reported that Body state changed, demonstrating the guard, not a successful unchanged-view undo.

The Guide's source-bound point locations are teaching registrations, not clinical measurements. Current single-side, same-meridian group bounds remain; an unambiguous side is required unless the immediately refreshed selected context already supplies right LU9 for the approved shortcut. The elbow remains paused at 6/12. The three outstanding shared-ledger gates remain open. Live acceptance after this label fix must be reported separately from software tests.

The follow-up also sends a bounded application-reported card-presence snapshot to the Guide when exact point identities match the Body and Guide card elements. The server does not observe the UI, and presence is not proof of screen visibility. Eighty focused source tests passed, including label eligibility, occlusion and action-receipt identity checks.

App Knowledge was regenerated using inspected SvobodeX v36 source `1c8c4f9123f50227df977a433fc7f3fe2fac4b53`. Coverage includes 1,881 shipped files, more than 8,400 bounded excerpts, zero extraction errors and 17 clipped sources. The content version is available in the manifest. Runtime journals and secrets are excluded.
