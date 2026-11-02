# HeartStone Body · Point Clarity 0.9.0

October 29, 2026 · Prepared for Boda · Body-only local update

## Outcome

The next standing-body layer is built: English-first point hover, camera-aware point labels, arm/leg framing and clearer regional selection. The installed 0.8.0 was inspected in Edge. The new 0.9.0 source has passed CPU, DOM, projection and installer checks; it has **not yet been installed or visually rendered in Boda’s Edge**. This report does not certify every angle, zoom, layer combination or anatomical/cun exactness.

This is a reversible local source update, not a public Site deployment. No Git branch, commit or push was made. Owner-private access was not changed. Yoga, tai chi, mudras and independent joint motion remain paused.

## Authorization and design

Boda accepted the previous updates and explicitly authorized the next 3D HeartStone Body steps. The accepted roadmap put regional interaction and point clarity next. Brightfield Visual, Bright and Radiant Svobodaverse / Image Resonance and Svobodavibrancy Color Skin were read and applied together. This layer uses pearl text on opaque navy reading surfaces, source-colored edges, softer yin / clearer yang accents and visible keyboard focus. The approved whole-page visual system and Memory Hearth wheel remain unchanged.

The source is the retained accepted 0.8.0. The pinned Brightfield comparison is version 20, commit `a112f754abc3c049ad7e64c71f3c4856f10ff4ec`; this is not a new assertion about the latest deployed Site commit.

## Installed live review: 0.8.0 in Edge

The user’s localhost HeartStone tab at `http://127.0.0.1:4173/#body` showed study 0.8.0, native standing anatomy, LU9/right, readable study notes and docked quick controls. Review stayed on localhost.

| Check | Observed result |
|---|---|
| Yin–yang, Sri Yantra, Later Heaven Bagua, Threefold Flame | Each selected symbol reached the visible ready state. |
| Floor release | Off/release returned the floor controls to the original disabled state. |
| Crystal cord | Descending cord entered its playing state. |
| Leave Body → Home → Body | Cord returned paused and required explicit Play. |
| Procedural lotus display | The native body and lotus diagrams were visibly rendered together; the head remained unobstructed by the docked controls. |
| Reference status | 669/670 valid sites, CV1 withheld, 14 unresolved spans remained visible in the status. |

Floor, cord and chakra test settings were returned to their starting disabled/orb/off states. No journal was read, saved view written or app update installed through the browser. Navigation added Home → Body to the session trail, and inspection scrolled the page. This was representative review, not a complete installed-app or GPU performance audit. The 0.8.0 inspection screenshot remains separate from the 0.9.0 candidate evidence.

## Point interaction

The old point label list used the first 36 records. At close zoom that could exclude the actual region under study. The replacement projects the **currently enabled, registered marker records** into the current camera view. It rejects off-screen, rear-facing and clipped candidates, then performs bounded occlusion checks and places non-overlapping labels around points. Existing anatomy labels, the selected-point badge and inside-canvas quick controls are treated as obstacles.

- Text modes: code, English name, or code plus English name.
- Scope: enabled markers, selected meridian, source/flow landmarks, or selected point only.
- Size: 10–18; maximum label count: 8–64, default 24.
- Hover names: independently switchable, with a 4–16 screen-pixel capture radius, default 9.
- Hover cards retain Chinese/Pinyin names and side, polarity, Five Phase and existing source/entry/end/transfer tags. English stays primary.
- Near-marker clicks use the same hit target as hover. Existing 3D marker picking remains a fallback; mineral picking retains priority.
- Screen coordinates account for the app/browser CSS scale. Keyboard focus follows the same point if labels reorder.
- Reading preferences are included in saved views, schema 4. Restore retains explicit paused playback.

These controls do not create markers for disabled channels or hidden marker modes. To inspect ordinary points, choose the desired marker mode in Points. At crowded views, labels are deliberately suppressed rather than stacked. Zoom, reduce scope or increase the label budget. Label width is estimated and text may ellipsize; full names remain in accessible titles, hover cards and notes. Screen capture radius is a pointer aid, not an anatomical distance.

## Regional study

Added arm and leg camera regions. Their framing derives from the existing valid regional point bounds plus a 35 mm framing margin; it does not move any point. Both sides are checked with actual camera matrices. Region lists now follow Lung-first channel order, with Ren/Du after the twelve principal channels, then numeric point order.

If an external selection falls outside the current regional filter, the directory explicitly says so instead of suggesting a different selected point. **Match filter to selected point** aligns the local region/side filters without silently changing selection or camera. Source, entry, end and transfer actions use existing authored facts only. Internal-only connections stay textual when no surface coordinate exists.

## Playback lifecycle correction

The live main-view cord already paused correctly on leaving Body. Code review found that the traveling viewer’s default room-change path paused qi but did not explicitly pause cord playback. That path now pauses both. Opening the study viewer and starting qi/cord playback in either viewer also pauses both animation types in the other viewer. This extends the existing one-playback-owner policy; it does not mirror independent cameras or selections.

The explicit “keep travel playback” option remains an intentional opt-in exception. Minimize, hidden-page and disposal behavior retain their existing pause/release rules. The new traveling-cord case was verified with lifecycle tests, not claimed as a newly reproduced live GPU failure.

## Efficiency and preserved sources

- No new GLB, texture, renderer, animation loop, network request or anatomical coordinate was added.
- Labels reuse at most 64 DOM buttons and one hover card per viewer. Projection is refreshed with the existing camera/overlay invalidation path.
- Label occlusion checks are bounded at 80 per update, often lower; hover checks at most four nearest candidates per sample. Pointer movement is coalesced with one trailing 60 ms timer, canceled on hide/dispose.
- Toggling label display invalidates the reading overlay instead of rebuilding all channel geometry.
- All ten anatomy GLBs, registration JSON and global `styles.css` remain byte-identical to accepted 0.8.0. Additional pinned asset hashes also pass.
- CV1 remains withheld. The 14 unresolved route spans remain open; no shortcuts or deep-tissue snapping were introduced.

This is a bounded interaction improvement. No numeric FPS, loading-time or GPU-memory speedup is asserted without a laptop measurement. Geometry remains approximate study registration, not validated clinical/cun placement.

## Verification

Pre-edit health: **216 PASS, 0 WARN, 0 FAIL**. Final run: **24 application suites and 20 development suites, all exit 0**. The logs contain 580 and 207 PASS-prefixed lines respectively; these are logging counts, not a universal assertion count. The new point contract has 10 checks; its development suite has 18 CPU/DOM/projection checks. Standing overlays have 17 checks and portable lifecycle has 11. Source syntax and protected hashes are recorded separately.

Projection cases include full and regional camera fixtures, a selected record beyond the former first-36 cutoff, CSS scaling at 80%, hover/click agreement, near/far depth, rear-side suppression, occlusion, through mode, clipping planes, bounds/collision, keyboard focus, saved limits, independent viewers and disposal. Synthetic fixtures and actual Three.js CPU matrices are **not a visual/GPU pass**.

The disposable installer is tested for no-write compatibility, exact payload/private-fixture preservation, idempotence, explicit restore, drift refusal and automatic rollback on a deliberately failing candidate check. It runs the baseline health check before writing and all 24 application suites afterward. Local changed-source drift refuses before edits. These tests do not substitute for executing the Windows `.cmd` on Boda’s laptop.

## Post-install acceptance

1. Extract the entire ZIP, save unsaved study, run APPLY and hard-reload Edge. Confirm study 0.9.0 under Viewer health & source.
2. Enable the desired markers and labels. Try code/name/both, 8/24/64 labels, 10/18 text sizes and each scope. Check a hand, foot, arm and leg at close zoom and a full-body view, front/back/side/oblique. Verify hover and click select the same point at the normal app zoom and at 80%.
3. Rotate and use surface-clarity, natural-occlusion, see-through and section modes. Labels should clear when clipped or ineligible; a crowded view may show fewer than the chosen maximum. Compare skin/muscle/bone combinations without moving reference-skin points.
4. Select a point outside the regional filter, read the explicit message and try Match. Check both arm/leg sides and the source/transfer actions.
5. Open traveling study; select and rotate independently. Test default room-change pause for qi and cord, explicit keep-travel playback, minimize/restore, main/study playback handoff and saved-view restore. Playback must not resume unexpectedly.

## Next breaths

Accept this interaction layer, then investigate the remaining source/visibility gaps with evidence. Keep the 2D companion as the distinct reflexology/symbolic overview. Native 3D auricular/reflexology zones need their own cited mapping and anchors; aura/tube-of-light need explicit symbolic input rules. Laptop load/revisit/frame/memory measurements and representative native standing parity views remain open. No unrelated room, First Breath standalone, journal, Qwen/Image Studio, Totems or mineral research queue was changed.

See BODY_COMPLETION_ROADMAP.md, PARITY_LEDGER.md and TASKS.md. Harmony is never broken.
