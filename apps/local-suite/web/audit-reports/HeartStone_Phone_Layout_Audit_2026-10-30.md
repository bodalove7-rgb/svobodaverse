# HeartStone Phone Layout · build audit · 0.15.0

Boda / SvoBuilder · October 30, 2026 · America/Phoenix

## Scope and outcome

Boda authorized phone layout, performance and preference upgrades while protecting the laptop experience. This increment adds a phone-specific presentation controlled by Auto / Phone / Original, retained in browser-local preferences. It reuses the existing navigation and study controls, and adds no catalog copies, new renderer, image, anatomy asset, inference engine or network service.

The source package is cumulative over reviewed 0.14.3 or 0.14.4. It includes the previously authorized 0.14.4 aura sizing, camera support and Boda-accepted 57 placement records when those are still pending. No body coordinates are moved or duplicated. Do not install the older 0.14.4 full-file updater after this patch; it would correctly stop on changed source. Future body patches should preserve these phone hooks.

## Baseline evidence

The preceding live narrow-screen review sampled Home, LAPIDIS,2D/3D Body,144 Atlas, Master Index and First Breath at measured 360–433CSS-pixel widths. The main navigation occupied about595 vertical pixels. The body tool strip occupied about 350pixels before the viewer. Portions of 144 Atlas exceeded the reading width. First Breath fit, but some text areas were small. These are baseline observations, not after-install measurements.

During this build, the connected Edge browser was checked at its normal 1513-pixel viewport: 20 navigation tabs, 113-pixel header, phone layer absent. A read timed out once; tab discovery and a subsequent read succeeded without changing browser family or connection settings. The new candidate was not installed on the laptop by the browser. No claim of physical-phone or new-candidate GPU verification is made.

## Implemented behavior

| Area | Phone behavior | Original / laptop protection |
|---|---|---|
| Activation | Auto uses a primary coarse pointer and width up to 960CSSpx. Phone permits manual activation at narrow widths. Original disables it. | Wide layouts remain original even when Phone was saved. Narrow mouse-first layouts stay original under Auto. |
| Navigation | Pages folds the existing twenty buttons; quick Home, Body, Search and Previous. Escape closes menus. Current page is shown. | Same button instances and app routing. Navigation returns to its original location on Original. |
| Preferences | Local saved mode and Economy choice; reset; explicit session-only message if storage fails. | Only the new preference key is written. No journal, image, ledger, view or other preference is read or cleared. |
| Filters | Evidence, mineral filters and mineral browsing fold on phone. Hidden sub-panels keep their hidden state. | Original controls and their values remain single instances. Wrappers are removed when phone mode stops. |
| Catalog navigation | Swipeable LAPIDIS sub-tabs and Index category/alphabet strips; contained mineral browsing. | Catalog records and scientific meanings unchanged. |
|144 Atlas | Reading columns shrink correctly; full matrix scrolls inside its own panel. List/card widths are contained. | Matrix geometry, pulse identities and wheel layout are preserved. No 144-cell diagram is compressed into tiny illegible tiles. |
| Body tools | A labeled select exposes all 20 existing groups. Quick toggles start collapsed; notes read below the canvas. | Original tool buttons and quick-control state are restored when phone mode stops. |
| Touch study | Phone-specific rotate/pinch/pan instructions, larger main controls, normal page scroll beside canvas. | Original desktop hint remains. Model, points, routes and camera mechanics stay intact. |
| Traveling study | Fixed bottom panel, accessible minimize/close controls, safe-area spacing; phone header dragging disabled. | Desktop floating/resizing/corner behavior is retained. Existing independence and playback lifecycle remain. |
| Economy | Body-canvas pixel ratio capped at1× and budget at 750000 pixels; panel backdrop blur removed and body’s decorative CSS drift kept still. | Inactive/Original returns the chosen drawing-quality budget and ratio unchanged. No layer, mesh, color, qi ball or user-authored light setting is deleted. |

The canvas cap is a limit on drawn pixels, not a measured RAM or frame-rate improvement. At a previous ratio of 1.5, changing to 1× means about 56% fewer drawing pixels at the same CSS dimensions; actual savings depend on the prior budget and viewport. It does not reduce the size of anatomical GLBs, catalog scripts or other viewers’ asset downloads. Phone Economy is a first performance foundation, not an exhaustive optimization of every instrument.

The phone bottom panel temporarily hides the floating field-effect launcher while expanded to avoid overlap; it does not stop or reconfigure those effects. The launcher returns when the viewer minimizes or closes. No automatic qi/light playback was added.

## Visual and accessibility direction

Brightfield Visual, Bright and Radiant Svobodaverse / Image Resonance and Svobodavibrancy Color Skin were read and used together. The new controls use pearl-white surfaces, Builder-depth glass, crisp blue focus, white edges and a narrow cyan halo. Existing room colors, natural anatomy, scientific diagrams, canonical ray/Five Phase identities and the Memory Hearth gradient order remain unchanged.

Main phone controls target 44CSS-pixel touch height and width, while dense scientific point/diagram labels are deliberately excluded from blanket enlargement. New text/reading pairs exceed 4.5:1 in the source contrast check. Existing selected colors and reduced-motion behavior remain protected. These checks do not constitute a full WCAG audit of the whole app.

Design references: https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced (44×44 enhanced target guidance); https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/pointer (primary pointer detection); https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion (motion preferences).

## Verification record

| Verification | Result |
|---|---|
| Before behavior changes | ATLAS_HEALTH_CHECK: 216 pass, 0 warn, 0 fail |
| Actual updater on 0.14.4 fixture | All 31 application suites passed |
| Actual updater on 0.14.3 fixture | All 31 application suites passed; missing cumulative 0.14.4 additions handled without requiring a separate install |
| Phone policy/source contract | 8 checks passed: activation boundary, bad preference data, original quality, single control identity, body selector, chart containment, scoped CSS/contrast, local asset links |
| DOM/integration harness | 8 scenarios passed with real navigation nodes, actual workbench and actual viewer resize method, using synthetic DOM and renderer spies |
| Viewport/pointer cases |320/360/390/433/760/844/960 widths; coarse and fine pointer policy; wide961/1024/1513/2000 remain original |
| Preference behavior | Separate browser contexts, saved Original/Phone, storage failure and preservation of an unrelated journal fixture passed |
| Lifecycle and restore | Hidden filter synchronization, original nav/input identity, quick-control restoration and listener disposal passed |
| CSS syntax |74phone stylesheet rules parsed in the DOM stylesheet parser |
| Installer reapply | Idempotent on both baselines |
| Explicit restore | Exact original payload bytes restored on both baselines; added files retained in backup |
| Drift / failure | Source drift stopped before writing; forced post-write validation failure automatically restored originals |
| Package | Payload hashes and LF command files checked; test-machine install receipt excluded |

An initial0.14.3 compatibility attempt stopped before mutation because its cumulative placement-acceptance file was absent. The manifest was corrected to treat the two previously new 0.14.4 files as additions on that baseline, while retaining their known existing-file hash checks. The full0.14.3 install and all 31 suites then passed. This was an installer compatibility correction, not a bypass of source-drift protection.

The 31 suites cover the existing health/classroom/visual/science/body/navigation/Field Lens checks plus aura/placement and phone contracts. The synthetic DOM evidence script uses this workspace’s existing jsdom dependency; it is an internal QA harness, not a new laptop runtime dependency. The shipped PHONE_LAYOUT_CHECK.mjs uses built-in Node modules and existing source.

## Protected content and open gates

All ten native anatomy assets, registration, 361 classical identities / 670 records / 669 valid markers, 14 retained route gaps, withheld CV1, 400 mineral identities, 78 Pulse identities, canonical colors, original Hearth wheel, existing journals and standalone First Breath remain protected. Movement/rigging remains paused. The wider master mapping workbook and Field Lens correlations were not imported or changed.

This update writes application source on the laptop so that the same server can deliver the phone presentation. Its normal wide visual layout stays original; the phone preference is independent browser storage. HTTPS phone and HTTP localhost are different browser origins: this patch is not journal/saved-view/image synchronization.

Before calling phone parity complete, verify the installed update on Boda’s Android Edge in portrait and landscape, Pages and Original switches, virtual-keyboard text entry, chart swiping, 3D rotate/pinch/pan, qi leave-return pause, traveling study minimize/close and real frame/thermal behavior. Check every deep classroom/instrument progressively. Future phone work can add list-first 144-study navigation and instrument-specific canvas budgets after this foundation’s visual acceptance.

## Builder handoff

New files: phone-layout.js, phone-layout.css, PHONE_LAYOUT_CHECK.mjs. Existing integration: two links in index.html; phone tool selector and collapse/restore listener in body3d/workbench.js; phone-aware canvas budget/ratio, event invalidation and touch hint in body3d/viewer.js; phone dragging guard in portable-study.js. Preserve these in future full-file replacements. All phone styling is gated by the root data-svo-phone state or the new phone UI classes. No theme hue filter is applied to anatomy or photographs.

Harmony is never broken, only understood more deeply. Build the breath, not the universe.
