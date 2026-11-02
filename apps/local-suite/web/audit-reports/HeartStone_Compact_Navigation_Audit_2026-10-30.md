# HeartStone · Compact Dock & Movable Page Outline

**Build:** 0.18.0, following 0.17.0 native bone groups  
**Date:** 30 October 2026 · America/Phoenix  
**Scope:** compact navigation/search, relocate view scaling, improve section discovery and preserve existing study content.

## Boda's requests

1. Combine and substantially condense the top navigation and Search the Atlas areas.
2. Move app scale controls into the lower-left Field effects box.
3. Add a Word-like outline that stays available while the page scrolls.
4. Clicking an outline entry should expand and jump to the existing card, retaining its original location and functioning.
5. Make the outline minimizable and placeable left, right or at the bottom; make the top dock minimizable too.
6. Make the deeply placed 78-pulse library easy to discover.

## Live review and layout finding

Connected Edge showed HeartStone 0.17 on port 4173. The previous turn confirmed its new group study, isolate and restore. In this turn's 1,362 CSS-pixel desktop view, the existing full header measured about 186.6 px high. Boda's screenshot also showed browser zoom 67% with the app at 70%; those two scales compound to about 47% for the app-shell area before Windows display scaling. Reducing zoom helped fit more content but made its text smaller.

Earlier overflow checks did not establish discoverability or comfortable density. The screenshots and the existing 144-page source show why: many controls occupy multiple rows, and the 78-pulse library is below the long matrix/category area. This update addresses space and orientation directly. It does not silently change Boda's browser zoom or saved app scale.

## New compact dock

The existing navigation and search nodes are moved into one top dock. Their IDs, event handlers, input values, destinations and evidence controls survive; they are not copied or recreated as duplicate functional controls. Desktop navigation uses 11 px labels, shorter controls and a bounded row area. Search occupies a compact second row; Evidence filters open in a small panel. The Field Lens doorway remains available.

Minimize collapses navigation/search into a compact brand/current-room row. Navigation & search reopens it. The previous-screen diamond remains available in a shorter row below the dock. Full-screen matrix mode retains its existing full-screen behavior.

All six existing app scale buttons are moved into a View menu in the lower-left Field effects heading. They keep their original data attributes and app handlers. Phone mode retains its responsive fit and original Phone options; desktop scale controls remain hidden there, as before.

## On this page

A stationary, independently scrollable text outline lists the current room's sections, with a second expandable group for study cards/details. It has a local section filter, left/right/bottom positioning, Minimize/Open outline and Reset workspace layout. Preferences stay in this browser. A minimized outline becomes a small floating tab. Narrow screens use a bottom presentation and start minimized when no preference exists.

Selecting an entry opens the necessary original details ancestors and scrolls to the existing heading/summary. It does not move a study card, duplicate content, switch the app route or replace a matrix record. Section labels refresh when the room or relevant rendered headings change.

For 144 Heart-Field, prominent shortcuts include Overview, Color wheel & four trines, 144 relationship matrix, Relationship lenses, 12 category studies, 78 pulse studies and Selected pulse reading. All 78 individual pulse headings are available in the outline's study-card group. The 12 category profiles and the 12 self-portrait pulses remain distinct.

The outline indexes up to 400 heading/summary destinations per active page. It uses text labels and references to current DOM nodes. It does not preload other rooms, create a renderer, duplicate catalogs or read journal input values. No new polling loop is added. A short mutation debounce ignores routine canvas/point-label updates.

## Visual specification

Brightfield Visual, Bright and Radiant Svobodaverse / Image Resonance, and Svobodavibrancy Color Skin were reviewed together, including the Hearth source recipe. The new outline uses pale luminous surfaces, dark blue reading text, a White-Fire mark and controlled cyan/violet edges. The dock uses local dark glass for stable utility contrast, with existing active colors retained. Builder blue, Dreamer yellow and Lantern pink remain accents.

The original Memory Hearth wheel and all canonical ray, meridian, chakra, mineral, image and chart colors remain untouched. There is no ancestor saturation filter on factual content. Keyboard focus, pressed evidence states and phone touch targets remain visible. Reduced motion uses immediate section jumps.

## Validation

| Check | Result |
|---|---|
| Pre-change ATLAS_HEALTH_CHECK | 216 pass, 0 warn, 0 fail |
| Application check suites after source changes | 34 suites passed |
| New source contract | 4 cases passed |
| Navigation DOM/contrast checks | 10 cases passed |
| Reversible installer fixture | 6 cases passed: read-only compatibility, full apply, repeat, edited-file restore guard, original-byte restore and unknown-source stop |
| Original report archive | Hash verification retained; grows from 61 to 63 records |

DOM checks cover node identity/no duplicate search or scale controls; retention of all page/evidence buttons; the 78-pulse shortcut and individual headings; folded-card jumps; form values/listeners across header collapse; saved outline positioning and actual hidden display in left/right/bottom modes; filtering without modifying content; room changes; existing phone navigation; and reading contrast above 4.5:1 for owned surfaces.

The checks use the source candidate and simulated DOM. They do not measure its final pixels, every expanded-card combination, native touch or GPU appearance on Boda's laptop. The new desktop dock height has not been measured in the installed browser yet. Start review at browser 100% and app 100%, then choose the comfortable scale in Field effects → View. Native phone behavior needs its own visual review after installation.

## Installation and preserved work

Apply the separate HeartStone_Compact_Navigation_0.18.0.zip with APPLY_HEARTSTONE_UPDATE.cmd, then refresh with Ctrl+Shift+R. The reviewed 0.17 baseline, protected-file hashes, package hashes, dated backup, validation and restore protections remain. RESTORE_PREVIOUS_FILES.cmd restores the prior layout if the installed patch files have not been edited since.

The original 61 report files remain byte for byte. Both current reports are appended and load only when opened. No new anatomy assets, point placements or movement rig are part of this update. The 669 valid surface sites, withheld CV1, 14 route breaks, accepted-placement distinctions and paused yoga/tai chi scope remain. Mineral queues remain 14 coordinate searches, 17 nonunique-material records and 331 color-source reviews.

Harmony is never broken, only understood more deeply.
