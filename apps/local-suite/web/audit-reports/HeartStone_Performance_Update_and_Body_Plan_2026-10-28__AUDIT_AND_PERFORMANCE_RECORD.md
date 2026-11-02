# HeartStone health review and performance update
28 October 2026 · SvoBuilder · for Boda

## What was checked previously, and what changed today

The preceding update passed the core health gate, twelve existing automated suites, the added mineral/bridge suite, simulated interactions and guarded installer tests. It was not an exhaustive live visual/GPU audit. Today’s review adds direct inspection of the installed app in **Edge**, including all 21 top-level views, all 23 classrooms, the current HeartStone Body, mineral structures, color study and the live WebGL globe. It also implements the newly authorized LAPIDIS/globe fixes in a separate local source patch.

The installed app was inspected **before this performance patch**. The patch has not been installed on Boda’s laptop or published to Sites by this run. No live visual or laptop-memory performance pass is claimed for the newly patched code. The record distinguishes source evidence, simulated tests and actual browser observations.

## Live Edge findings

- The installed version contains the dedicated Mineral Structures and Chromophores rooms and Rainbow Bridge navigation.
- Home, First Breath, Five Elements, Heart-Field, Meridians, HeartStone Body, Reflexology, LAPIDIS, oils, plants, Mineral Temple, Chakras, Cosmic Clock, Governance, Master Index, Rainbow Bridge, Classroom, Twelve & 144, Image Resonance, Structures and Chromophores were opened or inspected.
- All **23 classrooms** opened, with the first **25 glossary terms** visible in each. No classroom error banner was observed. Paging, alphabet filters and all glossary records also remain covered by the data/interaction regression tests.
- The original classroom grouping has 23 cards. With secondary Pulse links enabled, it has 51 placements representing the **same 23 unique classrooms**. These are intentional cross-links, not duplicate rooms or duplicate catalogs.
- The Master Index reports **4,259 terms**. A user’s existing query/filter can legitimately show one result; this is not missing data.
- The 400-record structure selector loads source/host models. Quartz showed nine sites and an included CIF/source link. The reversible Fe-associated center lesson was inspected. The color room showed source links, 40 paginated records and its selective-absorption demonstration.
- The Earth globe rendered in Edge. Its live stage showed 400 mapped minerals, 139 locality beacons and regional anchors. Multiple locality relationships are intentional: a mineral can occur in several regions.
- Core pages checked for duplicate HTML IDs reported none. No visible failure banner was observed in those page checks. The captured console contained one **THREE.Clock deprecation warning**, with no captured errors. This was a maintenance warning, not evidence of a failed renderer.
- HeartStone Body remains a **2D SVG schematic**, not an anatomical 3D mesh. Its four views operated without NaN/infinite geometry attributes. The Meridian Study preset activated 12 channels. The Yuan-Source preset produced 12 point records and 24 bilateral markers. A point was clicked, then the page was returned to Quiet Body.
- The opened Brightfield reference page rendered its detailed anatomical body with main and close-up canvases; no loading/failure notice was visible. The user’s reference page was not edited.

`records/live-edge-review.json` preserves the structured observations. It excludes screenshots, journal content and private note exports. This review did not submit journal entries, call AI providers, play every sound sample, test every external service, or inspect every meridian/point from every possible 3D pose and angle. Those operations are not silently labeled passed.

## Findings fixed in the patch

### 1. Globe construction at app startup

Previously the globe module was an eager module script. It created the Three.js renderer, scene, stars, markers and texture request even when a different room was open.

The app now loads a small launcher first. The globe module and its graphics dependencies are imported on the first globe request. Concurrent requests share one import. Leaving during loading preserves the latest inactive state when initialization completes. An immediately canceled request can avoid importing at all. A failed import has an explicit retry path, a readable status message and an available mineral library. Globe controls are disabled during preparation/error so an early click is not mistaken for a completed action.

### 2. Hidden globe callbacks and sky timers

Previously `animate()` scheduled another animation callback before checking activity. Two separate minute timers also updated sky layers regardless of whether the globe was being used.

A single owned activity loop now controls drawing and sky updates. It owns **zero frames and zero sky timers** while inactive, off-screen or in a hidden browser tab. It refreshes sky state when resumed and keeps one minute timer while active. Repeated activation cannot accumulate timers. The normal drawing ceiling remains 30 fps. Frame failures pause the owner and report a recovery message. The deprecated Three.js Clock constructor is replaced by the animation timestamp for cosmetic pulse timing; astronomical rotation still uses its existing date-based calculation.

After its first use, the globe retains its warmed renderer and scene to avoid expensive reconstruction. **This is not GPU-memory disposal on every route change.** The improvement is deferred initial allocation and stopped inactive scheduling. A future optional unload/quality policy can be assessed together with the 3D body.

### 3. Generated mineral readers retained after switching tabs

Library, color field, Arizona, cohort ledger, journeys and globe reading content could accumulate in hidden panels. Their 400 records were not duplicate mineral identities, but many generated HTML controls were retained unnecessarily.

Generated inactive reader content is now released and rebuilt from canonical state when reopened. Static templates and IDs remain. Filters, selected material and reader scroll position are retained. The shared Geology/LAPIDIS doorway still moves the original nodes rather than copying another catalog. No mineral, note, journal, ledger or source record is removed.

### 4. Rebuilding the 400-row list on selection

The original full scrolling list is retained. It is not replaced with a smaller catalog or forced pagination. When the filtered record IDs are unchanged, selection updates reuse the same button nodes and preserve the scroll position. Structural changes rebuild the list; returning to a released reader reconstructs it from all matching source records.

### 5. Repeated Master Index assembly and normalization

The 4,259 static action records are now assembled once per page load and reused. Search normalization is cached by the original entry object. Category filters, aliases and action schemas remain. No journal text is indexed or inspected.

### 6. Secondary duplicate work and ownership mismatches

Rainbow Bridge no longer decorates empty or hidden reader placeholders. This prevents it from adding fresh buttons into containers just released for performance. The small suit and expedition previews are rendered in their actual library panel; the separate journey atelier remains in Journeys & Suit. The home doorway now uses **Rainbow Bridge** consistently while preserving the existing `#explorer` route. Decorative animations scoped to inactive views and hidden mineral panels are paused. App-wide weather/audio effects chosen by Boda remain independent.

## Reproducible retained-UI comparison

A simulated DOM loaded the same source data, visited color field → Arizona → cohorts → journeys → globe → library, then entered Body. This is a repeatable structural measurement, not a heap, GPU or laptop frame-rate measurement.

| Reader reached in sequence | Previous retained LAPIDIS buttons | Patched retained LAPIDIS buttons |
|---|---:|---:|
| color-field | 851 | 439 |
| arizona | 1172 | 348 |
| batches | 1580 | 435 |
| journeys | 1608 | 44 |
| globe | 1608 | 28 |
| library | 1608 | 449 |

The final library step changes **1,608 → 449 retained buttons** in that sequence, approximately 72% fewer retained controls. The active 400-row mineral list remains intact. On leaving for Body, the old version retained 400 list rows; the patch retains zero list rows while retaining all 400 canonical mineral records. The list node identity remains stable when only selection changes. These counts can vary with the selected profile and reader; they are not RAM savings in megabytes.

No dependable before/after laptop cold-load, frame-time or heap measurement was obtained. Removing eager globe work should reduce unrelated-room startup work, but opening the globe for the first time now explicitly waits for its module and texture. Subsequent globe visits reuse the warmed scene. The patch does not claim every room is uniformly faster in every state.

## Validation

- Core health baseline: **216 pass, 0 warn, 0 fail**.
- Fourteen data/source/geometry/lifecycle suites: **679 checks passing** (643 original checks, 15 mineral/bridge checks, 21 performance checks).
- **122 simulated interaction cases passing**: 41 classroom regressions, 43 mineral/bridge cases, 21 prior Mineral Temple/Heart-Field cases and 17 performance cases.
- **12 installer/restore checks passing**: compatibility dry-run, exact installed bytes, user-data fixture preservation, idempotence, protection of later edits, restoration, unexpected baseline refusal, corrupted payload refusal, corrupted globe module refusal, failed-check rollback, Windows line endings and missing required source.
- The lifecycle tests cover unopened/hidden/inactive frames and timers, duplicate activation, import coalescing, late completion, cancellation, retry and failure recovery. The reader tests cover all 400 IDs, filters, node reuse, scroll position, Geology portal reuse, index routing and canonical-data preservation.
- The Windows command wrapper was inspected; installer behavior was executed in disposable Node fixtures. This is not a claim that the patch was run on Windows on Boda’s laptop by the agent.

The new patch needs its own post-install live verification: hard-refresh, visit another room first, open Globe, search and select a locality, leave and return, exercise library/color/Arizona/cohort/journey switching, and confirm source/selection/scroll state. The deprecation warning should disappear from the patched globe after a fresh reload. Any other app or older tab could retain its own independent warning.

## Visual direction and scope

**Brightfield Visual** and **Bright and Radiant Svobodaverse / Image Resonance** were read and applied together. Brightfield supplies the luminous, clear subject treatment; Image Resonance supplies White-Fire origin, spectral balance and TriBodas anchors. Concrete factual geometry and readable text remain protected. The new loading/retry surface uses a small White-Fire point, a pale spectral field and dark readable text; it does not restyle approved rooms wholesale.

The future Body stage should make this pairing much more visible: luminous anatomy, a clear light origin, current palette values, softer yin/brighter yang and controlled glow that preserves landmarks. A dim local inspection surface can coexist with a bright surrounding environment when Boda chooses it. Neither artistic association nor a bright line establishes a biological mechanism.

## Remaining items

The 24 coordinate gaps, 17 nonunique-material records and 339 material-specific color-source reviews from the preceding mineral update remain explicitly open. This performance patch does not relabel them complete. All source-count and evidence distinctions remain intact.

HeartStone Body’s 3D upgrade is specified separately in `HEARTSTONE_3D_BODY_NEXT_BREATH.md`. No body mesh conversion or rig rewrite is silently included in this performance patch. The First Breath standalone engine, SvobodeX, Gaia Sky and Sites access settings were not changed.

Harmony is never broken. Build the breath, not the universe.
