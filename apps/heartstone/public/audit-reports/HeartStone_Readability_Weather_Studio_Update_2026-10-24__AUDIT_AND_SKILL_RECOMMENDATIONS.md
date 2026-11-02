# Svobodaverse · Readability, Weather Studio & Reusable Skills

Prepared for Boda · 24 October 2026, America/Phoenix.

## 1. What was inspected

The connected browser was verified as Edge. The live HeartStone app on 127.0.0.1:4173 was inspected through the supported browser connection. Its 23-classroom edition, 400-entry LAPIDIS library, original two lightning controls and existing Thunder/Electrical Sound Studio were present.

The uploaded OpenSpace-Hardware.txt was read locally. The supplied classroom source was reviewed, including AGENTS.md, the skin styles, field-lightning implementation, thunder generator and shared audio bus. The existing health check passed before editing: 216 PASS, 0 WARN, 0 FAIL.

Changes were implemented in an isolated copy of the classroom source. Browser access is not filesystem write access to the laptop. The delivered guarded installer makes the source update concrete without pretending the live laptop has already been modified.

## 2. Readability diagnosis and repair

The main problem was a partially completed skin transition: older white or pale surfaces remained while later cosmic-skin rules assigned white or pale text to their contents. There were also dark labels inherited onto newly dark controls. This was not evidence of a broken GPU or a failed 3D model.

The new atlas-readability.css loads last and pairs text with explicit surfaces. It repairs remaining paper panels, status chips, controls, source cards and selected states. Small backplates preserve colored diagram backgrounds while making their labels readable. Point, mineral, source-status and classroom text remains intact; no anatomical registration or scientific data was rewritten.

Coverage included the 17 registered top-level views through visible navigation, the Globe view and LAPIDIS sub-pages: Mineral Library, Mineral Color Field, Earth Globe, Journeys & Suit, Arizona and the batch ledger. All 23 classroom destinations were opened. The specialist Lightning, Resonance, History and Sri Yantra pages were rechecked after targeted repairs.

A DOM-based contrast screen inspected rendered text and inherited/composited flat background colors. It helped locate failures such as near-white text on pale source cards. Gradients and imagery cannot be fully certified by that calculation, so flagged decorative controls were reviewed and text/surface pairs or backplates made explicit. This is not a formal WCAG certification, a complete pixel analysis, or proof that every possible hover/focus/content combination is perfect. Tested pages used the current Brightfield skin; no separate global light/dark theme switch was found.

Selected screenshots and direct UI checks confirmed the repaired controls and new effects. No screenshots of Boda's private journal entries were included in the package.

## 3. Lightning changes

Field Lightning v0.2 retains the existing off/click-discharge model and route notifications. Its controls now expose viewport span, thickness, brightness, branching, duration and three bolt shapes. The twelve color toggles use the exact per-ray colors of Brightfield v20's personal body-study palette, including its repeated pearl and violet colors. Ray 6 can include its gold accent. This does not silently replace HeartStone's separate sealed ray ledger or assert a new traditional correspondence.

Geometry can be reproduced from a seed for testing. Full-screen span produces a larger actual route extent rather than only changing a label. Branches remain bounded by the viewport. Three active bolts maximum, bounded path counts and timer cleanup prevent accumulated effects from repeated clicking. No automatic storm loop or raw mousemove effect was added.

An initial visual test exposed dashed-looking strokes. Their reveal animation was replaced with a continuous-path clipping reveal. Browser DOM inspection confirmed white core strokes with no dash array, and a subsequent screenshot showed continuous full-screen branching paths. Strikes remain artistic visualizations, not physical simulations of atmospheric discharge.

## 4. Sound library and generator

All original twelve thunder and twelve electrical profiles are retained. New thunder profiles are Cloud-sheet roll, Anvil-crawler sequence, Desert peal, Canyon return, Coastal thunder swell and Approaching storm front. New electrical profiles are Spark ladder, Tesla-like chirp, Rain-static patter, Descending arc ribbon, Quiet field shimmer and Low field pulse.

The expanded library therefore contains 36 profiles. New electrical profiles include distinct sweep/pulse synthesis rather than only different names. The library search was tested: searching canyon returned exactly Canyon return, with a visible count of 1 of 36 sounds.

Original sound shaping remains. New controls add pitch/time scaling, post-strike delay, natural variation, randomized thunder-family choice and stereo drift. Source buffers are bounded to eight seconds; slow playback can extend their audible duration to sixteen seconds. Six rain textures and six scene recipes add atmosphere without automatically starting audio.

Rain and thunder share one audio owner so rain continues when a thunder strike plays. The existing shared bus still stops this instrument when another Classroom instrument claims the audio field. Pending thunder timers are cancelled by Stop. Keyboard Tab/Shift+Tab is contained within the open sound dialog; Escape closes it.

Browser verification confirmed a new Anvil-crawler profile playing while rain remained active. A separate test confirmed click-triggered thunder while visual lightning was off, again with rain continuing. The visual-rain canvas rendered at 1363 × 936 in the test viewport and had pointer-events:none. Test sound and rain were stopped afterwards.

These are local synthesized sounds, not new field recordings. Numerical waveform validation and successful UI playback are not a subjective listening assessment of the laptop speakers or headphones; Boda should choose comfortable levels on the actual device.

## 5. Performance measures

- Lightning remains capped at three active SVG bolts with at most twelve branches each.
- Rain is capped at 600 particles, thirty rendered frames per second, device pixel ratio 1.5, and approximately 2.2 million canvas pixels.
- Visual rain and transient lightning stop drawing while the page is hidden; explicitly started background rain audio may continue.
- Up to six recently used thunder buffers are cached. The cache avoids rebuilding the same shaped buffer for each click while keeping memory bounded.
- Idle weather audio contexts suspend when no rain or strike remains. Rain and thunder share a compressor to manage their combined signal peaks.
- The floating controls start minimized and do not block pointer events through the weather artwork.

These are implemented workload limits, not measured claims of a particular frame-rate improvement on the Surface Book 2. Native 3D body/globe performance, all movement combinations and native OpenSpace rendering were outside the verified scope of this local preview.

## 6. Validation record

| Check | Result |
| --- | --- |
| Existing Atlas health | 216 PASS, 0 WARN, 0 FAIL |
| Classroom foundation | 154 PASS, 0 FAIL |
| Lightning chamber | 42 PASS, 0 FAIL |
| Resonance chamber | 40 PASS, 0 FAIL |
| Sri Yantra chamber | 67 PASS, 0 FAIL |
| New waveform/geometry/weather tests | 9 PASS, 0 FAIL |
| Installer integration scenarios | 7 PASS, 0 FAIL |

The new tests exercise all 36 sound generators, finite amplitude and endpoint behavior, malformed duration bounds, six distinct reproducible rain textures, settings validation, twelve body-palette entries, seeded geometry across three aspect ratios/three styles/three spans/three branch counts, and actual half/full span changes.

Installer tests exercise actual installation and all six validation suites, an idempotent repeat without rewritten files, exact original-byte restoration, refusal to overwrite later edits, refusal of altered package payloads, automatic rollback after an injected validation failure, and an unrelated private-record fixture remaining unchanged.

The old source checks were updated only where authorized expansion made their exact version, duration or profile-count assertions obsolete. The pre-existing standalone browser-check script's expected profile count was also updated, but that raw browser-control script was not run. UI verification used the supported browser tools instead.

The existing Sri Yantra diagnostic HOLD on a verified 43-region enumeration is preserved. This update does not claim to resolve that separate geometry question. No medical/anatomical exactness certification is made.

## 7. Your laptop and astronomy viewers

Your report identifies Windows 11 Pro, an Intel i7-8650U, 15.9 GiB installed RAM, NVIDIA GTX 1060 and Intel UHD 620 adapters. DxDiag timed out, so the report did not directly measure dedicated VRAM or native OpenGL support. That timeout is not an OpenSpace incompatibility result.

OpenSpace's current published minimum includes an i5-class CPU, GTX 1060-class graphics, 8 GB RAM and 4 GB VRAM; v0.22.0 targets OpenGL 4.6. Your reported GPU class matches that minimum and system RAM exceeds it. Microsoft's official Surface Book 2 specification lists the GTX 1060 configuration with 6 GB dedicated graphics memory. That makes OpenSpace a reasonable candidate; it is not a substitute for a native launch/driver check on your particular machine.

I would keep OpenSpace as your selected first trial rather than abandon it based on the report. Begin with a modest profile and resolution on the NVIDIA adapter. The actual active adapter, current driver, available storage and runtime behavior still need verification. No OpenSpace installation or GPU-driver change was performed.

Gaia Sky is also a reasonable alternative. Its current published minimum is substantially lower: OpenGL 3.3, 1 GB VRAM and 4+ GB RAM, with four CPU cores recommended. Start with a small selected catalogue rather than loading every available dataset. Gaia Sky's program and datasets are separate downloads; selected downloaded datasets can support offline study. It is a native application, not a replacement WebGL component that has already been embedded in Svobodex.

Official sources checked 24 October 2026, Phoenix time:

- OpenSpace requirements: https://www.openspaceproject.com/install/download.html
- Microsoft Surface Book 2 specification: https://support.microsoft.com/en-us/surface/models/surface-book-2-specs-and-features
- Gaia Sky requirements and dataset downloads: https://gaiasky.space/downloads/

## 8. Recommended Svobodaverse skills

Recommend a small core plus separate specialist skills. Do not create one enormous skill containing the entire archive, all data libraries and every historical chat. Keep current app state in maintained source/status references; a skill supplies the reusable procedure for finding and updating that state.

### A. Svobodaverse Build Steward — create first

Use for continuing work, choosing the right app/worktree, packaging local updates, checking privacy/offline boundaries and updating the coordination record. Require verified source identity, review of local rules, a bounded scope, baseline checks, reversible changes, explicit data boundaries and a candid validation record. Keep an app/port map and task-specific checklists in short reference files. Distinguish what was built, installed, deployed, visually verified and merely proposed.

Example trigger: “Continue Svobodaverse work; identify the active classroom build and prepare a safe local update.”

### B. LAPIDIS Curator — high value for the next library expansion

Use for 400 → 1,000 records in reviewed increments of 25–50. Preserve stable IDs and existing records, distinguish recognized species from varieties, rocks, mineraloids and trade names, and avoid counting synonyms as newly discovered species. Check formula, crystal system, hardness, provenance, citations and image licenses. Separate measured mineral facts from historical or personal interpretive associations. Maintain batch manifests, duplicate checks and index links.

Example trigger: “Expand LAPIDIS from 400 to 450 with sourced records and licensed representative images.”

### C. Svobodex Observatory — create before major astronomy integration

Use for OpenSpace/Gaia Sky/WWT connections, scientific object profiles, ephemerides and catalogue expansion. Standardize object IDs, coordinate frames, units, time scales and dataset versions. Preserve source attribution and explicitly mark approximations. Test hardware and memory budgets, start with a small catalogue, keep viewer selection/time synchronization bounded, and record which assets are available offline. Distinguish a native-app connection from an embedded browser viewer.

Example trigger: “Add a sourced planetary study card and synchronize its selected object/time with the chosen astronomy viewer.”

### D. HeartStone Anatomy & Motion — use for the future body rebuild

Use when converting the current HeartStone body toward a detailed 3D anatomy system. Begin with one validated body/rig, shared coordinate conventions and reproducible camera views. Attach pathways and markers to the reference skin and the same deformation system. Validate rest pose, individual joints and a small pose set before adding many movements. Preserve source/copyright information and clearly distinguish illustrative registration from validated anatomical/cun location.

Example trigger: “Build the smallest HeartStone 3D body milestone with an arm movement and meridian/point alignment preserved.”

### E. Meridian Registration Audit — body specialist companion

Use independently for route/point audits or as a reference inside the Anatomy skill until it warrants a separate skill. Standardize bilateral channel coverage, reference skin, camera/orbit matrix, normals/projection checks, clearance versus rendering radius, route seams and pose/zoom regression records. Keep internal schematic connections separate and never certify clinical accuracy from visual geometry alone.

Example trigger: “Audit a hand point and its channel under wrist rotation, from oblique close-up views.”

### F. First Breath Ledger & Guide Guardian — create before new journal/Guide work

Use for shared JSON schemas, stable entry IDs, append-only histories, migration/version checks, backups, export and consent boundaries. Preserve the standalone ten-step ritual and deterministic blessing. Treat Guides as optional reflections; do not let generated text overwrite the original entry or the user's meaning. Retrieve only intentionally selected context, preserve source labels, and keep deterministic offline fallback separate from cloud AI availability. Do not store credentials or personal journal content in the skill itself.

Example trigger: “Extend the shared journey schema without losing existing entries, and give the Guide only the selected context.”

### How the skills should fit together

Keep the existing Brightfield Visual skill for art direction, white-core lightning, radiant color language and sacred-geometry constraints. Do not duplicate its visual rules in every new skill. Put accessibility, contrast and performance checklists under Build Steward rather than inventing more overlapping skills. Continue using the existing spreadsheet skill for the Matrix; add Svobodaverse-specific append-only/update rules as a short Build Steward reference.

Recommended starting set: **Build Steward + LAPIDIS Curator + Svobodex Observatory**. Add Anatomy/Motion and Ledger/Guide when their respective build phase begins. These are proposals only; no new skills were installed or pushed during this task.

## 9. What the package does not do

It does not merge Brightfield into HeartStone, expand LAPIDIS to 1,000 today, install OpenSpace/Gaia Sky, connect a new AI provider, change ray/chakra canon, migrate private records, update the Matrix workbook, change source data counts or publish a Site. It delivers the requested readability and weather/sound upgrade for the existing classroom app, with a reusable-skills plan for the next stages.

Harmony is never broken. Sometimes fast, sometimes slow. Never rush it.
