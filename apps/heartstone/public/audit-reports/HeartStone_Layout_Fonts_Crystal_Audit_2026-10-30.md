# HeartStone · Workspace Comfort and Crystal Rhythm

**Build:** 0.19.0, following Compact Navigation 0.18.0  
**Date:** 30 October 2026 · America/Phoenix  
**Scope:** installed-build review; 144 layout containment; movable/resizable Field effects; adjustable text and saved page fonts; optional restored crystal heartbeat.

## Boda's request list

1. Inspect the installed HeartStone and standalone First Breath updates.
2. Fix the 144 page's wheel/study-column overlap and the Field effects/outline collision.
3. Make Field effects draggable and manually resizable at all edges and corners.
4. Add adjustable app text size and font families, with font choices saved by page.
5. Research the original lub-dub, seal and TriBodas crystal; reenliven the crystal.
6. Preserve the three visual skills, approved mappings, existing content and application lifecycle.

First Breath's stronger atmosphere, 400-mineral sky, state visibility and orb-only Home are documented separately in the companion First Breath audit.

## Live review: installed 0.18

Connected Edge showed HeartStone on **127.0.0.1:4173** and standalone First Breath on **127.0.0.1:5173**. The standalone loaded a versioned index-D1Aju-gt.js bundle and its current appearance file, confirming that the prior launcher resolved the old-served-build problem. Bounded console inspection returned no captured warning/error entries for the inspected tabs. This is not a claim that every historic console message or every app action was inspected.

HeartStone's compact navigation, moved View controls and page outline were present. The 144 page retained 144 matrix placements, 78 unique pulses and separate category studies. The outline and original View buttons remained operational.

The wheel overlap was reproduced rather than inferred from text size. In the 1,362-CSS-pixel view, the first map panel expanded to about 879.5 px while its grid track was only about 712.9 px. Its intrinsic content size therefore crossed the adjoining study column. The decorative perspective on the wheel extended its visual bounds further.

| Existing app scale | Measured map-panel overlap into study column |
|---|---:|
| 50% | 0 px |
| 60% | 0 px |
| 70% | 0 px |
| 80% | 0 px |
| 90% | about 22.7 px |
| 100% | about 150.7 px |

These are **before-patch** readings, not installed 0.19 results. Scale was returned to 100%, View was closed and HeartStone was returned to its First Breath gateway after inspection. Browser zoom was not changed.

## Layout repair

The 144 map stack, its panel and the sidebar now have explicit zero minimum widths and 100% maximum widths. The wheel fits inside its panel at no more than 92% width, leaving room for its edge. Its decorative tilt is removed on this page. Sector data, colors, category positions, labels and pulse identities are unchanged.

The requested study-column width is bounded relative to available space. At a narrow container width, map and study column stack into full-width rows, even when desktop browser width would otherwise keep the old two-column breakpoint. The matrix retains its own horizontal scrolling. This treats the panel's actual available space, including the stationary outline, rather than assuming that browser width equals content width.

The original Home and Memory Hearth wheels are untouched. No 3D body geometry, camera registration, meridian placements or renderer is added by this layout patch.

## Field effects: movement and resizing

The existing Field effects control is reused. Its original lightning, rain, sound and View controls keep their existing nodes and handlers.

- Drag the dotted grip to move it.
- Drag any of its eight edges/corners to resize. Collapsed mode keeps its content-driven height; width remains adjustable. Open controls can be resized vertically too.
- The grip and resize edges also accept arrow keys; Shift uses a larger step.
- Saved coordinates are clamped to the current viewport, including after a window resize.
- Reset position and size remains available in Text & fonts.

The initial position avoids the open left outline. A manually moved panel can deliberately overlap content, so the reset control and persistent minimize function remain important. Native mouse/touch appearance still needs the installed check; simulated pointer events do not establish native capture behavior on the laptop.

## Text and fonts

**Field effects → Text & fonts** contains app text sizes **75, 80, 85, 90, 95, 100, 110, 120 and 135%**. The first-use default is 90%. This is independent of the original 50–100% application View scale and browser zoom.

The reading typography follows root/body sizing. Fixed utility minima and text painted into SVG/canvas retain their native sizes. This protects touch targets and factual diagrams; this control does not assert that every pixel-based viewer label scales identically.

Eight local font stacks are offered: Original/Inter, Segoe UI, Palatino, Georgia, Garamond, Verdana, Trebuchet and Consolas. Installed font availability determines the actual face; readable local fallbacks are provided. There are no web-font downloads.

A default font can be shared across pages. A separate page choice saves immediately by the active page route, including individual classroom subpages. Returning to Heart-Field can therefore restore Palatino while Plant Kingdom retains Verdana. Reset returns text to 100% and clears page font overrides. Code blocks keep a monospace face.

## Crystal source review

The OneDrive search covered **lub-dub**, **Svobodaverse seal** and **TriBodas crystal**. Reviewed sources included:

- **#04_EXCEL_BUILD_TRACKER.md.docx**, original v17 tracker, 21 May 2026. It records the introduction of lub-dub in v12 and a 1.8-second Bindu heartbeat cycle. Its phase-transition timings are historical references, not changes authorized in this patch.
- **TRIBODAS IDENTITY AND COLOR.md**, 22 May 2026. Builder blue, Dreamer gold-yellow and Lantern pink remain identity anchors with White Fire at their convergence.
- **svobodaverse-crystal-v7-nested-prism-field.html**, 24 May 2026. Outer field, inner TriBodas prism and White-Fire core remain distinct layers. Its 3.5-second breathing/8-second rotation examples are not the same animation as the recorded lub-dub.
- Current live Ray Day card circles: bloom 1.1 s, middle 1 s, inner 0.85 s and core 1 s. These are overlapping single-pulse rhythms in the current CSS, rather than one explicit two-peak keyframe.

The historical documents contain old parked-scope statements. They are preserved as source history; Boda's present explicit request authorizes this focused visual work. They do not authorize unrelated architecture changes.

The new **Crystal rhythm** choice, also in Text & fonts, offers the original overlaid Ray Day rhythms or a restored **1.8-second lub-dub**. The restored version has a stronger first peak, a smaller second peak and a longer rest. Two rings follow the core with short offsets. The SVG core centers remain correct for both the 80-unit Ray Day cube and 120-unit TriBodas crystal. Reduced motion stops the animation. Ritual-transition timers and physiological claims are unchanged.

## Visual and integrity review

Brightfield Visual, Bright and Radiant Svobodaverse/Image Resonance, and Svobodavibrancy Color Skin were applied together. Existing factual colors and palettes are protected. The new controls retain readable dark-glass text surfaces, clear focus states and luminous edges. The original Hearth gradient order and wheel geometry are unchanged.

| Check | Result |
|---|---|
| Pre-change Atlas health | Healthy; established 216-pass baseline |
| Existing application suites | 34 passed |
| Workspace comfort DOM/persistence/bounds/pointer checks | 12 passed |
| Reversible installer fixture | 6 passed |
| Original audit archive | 63 original reports retained byte for byte; two current reports appended |

The new layout is verified by source constraints, simulated DOM actions and bounds math. **Installed 0.19 pixels, all font/zoom combinations, native pointer capture, touch and GPU appearance remain post-installation checkpoints.** The old live measurements above are not presented as proof of the new layout.

## Installation and continuity

Extract **HeartStone_Workspace_Comfort_0.19.0.zip**, run **APPLY_HEARTSTONE_UPDATE.cmd**, then refresh with Ctrl+Shift+R. Begin at browser 100%, app View 100%; adjust text separately. The installer keeps its compatibility/hash guards, dated backup, application checks and restore command. Unknown source differences stop before writes.

Audit Trail & Build Records grows from 63 to 65 reports, loaded on demand. The current body, approved placements, unresolved surface gaps and mineral review queues are unchanged: 669 valid surface sites with CV1 withheld, 14 route breaks, and the existing accepted-placement distinctions; 14 coordinate searches, 17 nonunique-material records and 331 color-source reviews remain open. Movement work stays parked.

The standalone mineral sky reuses the pinned body meridian palette, but this patch does not replace the 3D body's current constellation rendering. Reuse there remains a focused future visual transfer, with anatomical placement and evidence distinctions protected.

Harmony is never broken, only understood more deeply.
