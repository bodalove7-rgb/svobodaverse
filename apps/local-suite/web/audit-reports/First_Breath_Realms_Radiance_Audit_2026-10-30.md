# First Breath · Seven Realms, Natural 100% Layout & Radiance

**Build:** standalone update 0.2.0, following Home Radiance 0.1.0  
**Date:** 30 October 2026, America/Phoenix; host clock 31 October UTC  
**For:** Boda · TriBodas · future Svobuilders  
**Status:** candidate source update built and tested; installation and final felt visual review remain with Boda.

## What Boda asked for

1. Normalize the standalone app at browser zoom 100%.
2. Add Plant, Crystal, Master, Animal, Oil and Lightning baseline realms alongside Angel.
3. Give every realm the same five global-state cards with useful seed language and all existing sub-state names visible before selection.
4. Carry the approved Home direction across the ritual, Daily Return and Library, double the previous effect baseline and expose Home light/color controls.
5. Keep this platform separate and preserve its working ritual, journal, Guide and local server.

## Live inspection and the sizing cause

The connected Edge standalone app was inspected at http://127.0.0.1:5173/. Boda reported browser zoom 100%; computed document zoom was 1. The CSS root used height:100%, flex layout and vertical centering. A Home card approximately 1,198.6 px tall was centered in an approximately 804 px viewport, putting its top around -210 px. That is a fixed-height layout crop, rather than a hidden app zoom preset.

The new appearance stylesheet changes the root and stages to natural document height, starts Home at the top and permits ordinary page scrolling. It does not shrink the whole app with a transform or change browser zoom. Opening the realm chooser or appearance controls can make the page taller; the expected behavior is scrolling without losing the top. Reading widths, wrapping grids and 44 px controls are retained for smaller screens.

The live Home remembered a Wednesday/Emerald appearance preview while the real greeting was Friday. The preview preference is preserved; it does not change the ritual date. The development day override is hidden in production builds. The user's current live app does not yet contain this candidate source update.

## Seven realm foundations

| Stable ID | Realm | Reflective seed | HeartStone study doorway |
|---|---|---|---|
| RL01 | Angel | Presence, kindness, spaciousness | Chakra Room |
| RL02 | Plant | Rootedness, nourishment, growth | Plant Kingdom |
| RL03 | Crystal | Structure, clarity, steadiness | LAPIDIS |
| RL04 | Master | Learning, discernment, practice | Cosmic Clock / Ascension Spiral |
| RL05 | Animal | Attention, belonging, vitality | Animal Kingdom |
| RL06 | Oil | Scent, memory, atmosphere | Holy Oil Room |
| RL07 | Lightning | Illumination, change, release | Lightning Chamber |

Choose a realm on Home before beginning, or change it on the realm screen before choosing a state. The original ritual transitions and timings remain in the existing state machine. All seven realms use that same sequence; these are baseline reflective rooms, not seven new simulation engines. Angel remains the default and its five original reflection objects are returned unchanged. The six new realms have explicitly labeled reflective adaptations, not purported scientific mechanisms or messages from external beings.

The new HeartStone links use the current hostname and port 4173, supporting the same host name on laptop or Tailscale. They still require HeartStone to be running and reachable there. Existing unrelated companion links are not globally rewritten.

## Five global-state cards

| State | Seed words shown before selection |
|---|---|
| Resting | Pause · soften · recover · settle |
| Receiving | Listen · open · notice · welcome |
| Activating | Begin · create · move · choose |
| Integrating | Digest · connect · embody · make sense |
| Releasing | Let go · finish · loosen · return |

Each card also has a short invitation and chips naming its existing sub-states. All 31 names are visible: seven Resting sub-states and six each for Receiving, Activating, Integrating and Releasing. Their names and IDs are retained. This makes the choice easier to recognize without substituting new definitions for the existing state system.

Realm identity travels through the doorway, reflection, completion and Daily Return. New browser-local entries add optional realmId, realmName and realmContextSchema fields; existing state/date fields and backup schemaVersion 1 stay intact. Local JSON backup includes the extra fields. Older entries are not retrospectively assigned a realm. Library detail distinguishes “realm not recorded” from a recorded Angel choice.

**Shared-ledger boundary:** the shared JourneyLedger module and schema are unchanged. Its server may ignore optional realm fields. Browser-local journal and its JSON backup are the authoritative realm record for this increment; shared-ledger realm round-trip is not certified. No real journal entry was created for testing.

## App-wide appearance suite

Brightfield Visual, Bright and Radiant Svobodaverse / Image Resonance, and Svobodavibrancy Color Skin are used together. The approved Gateway seven-ray triplets remain unchanged. White-Fire origin, luminous crystal, bright atmospheric field and strong spectral edges surround dark, readable study surfaces. Saturation and hue filters act on decoration, not text, source diagrams or a common parent of the reading content.

Home's minimized “Ray Day appearance · light & color controls” contains Standard, Celebration and Original modes; Today or any of seven visual previews; edge glow; field radiance; color vibrancy; glow strength, reach and period; star count; twinkle period and brightness; atmospheric hue; hue-cycle toggle and period; and Reset light & color.

Default glow and radiance are 2× the previous baseline. Standard stars increase from 28 to 56, and Celebration from 44 to 88. Star count is bounded at 500. The controls persist locally and carry through the native screens, Daily Return and Library. Original appearance switches off the new field while retaining the corrected document flow and accessible realm controls. OS reduced motion, the app's reduced-motion choice, document visibility and off-screen observation pause decorative animation. There is one shared decorative field; no new WebGL renderer, image request, animation-frame loop or polling timer.

The 2× setting describes the programmed effect parameters; it is not a measured doubling of display luminance. Boda's installed-browser review is the final visual checkpoint.

## Validation

| Check | Result |
|---|---|
| Realm/data and React render contract | 5 pass; seven IDs, all 31 sub-states, all 35 realm/state combinations, exact Angel records |
| Native React ritual round trips | 7 pass; one per realm, with accelerated timers in a disposable simulated DOM |
| Appearance contract | 6 pass; bounded controls, preview isolation, transitions, cleanup, motion, sizing mechanism and contrast |
| Installer/recovery fixture | 7 pass; dry run, real local build, repeat install, restore, failed-build rollback, source drift guard and restore drift guard |
| Production source compilation | Successful Vite 6.4.2 build from existing local React tooling |
| Real online Guide / journal submission | Not run |

Checks use disposable fixtures and do not inspect or publish private journal content. Owned reading combinations clear 4.5:1 contrast in the mathematical checks. Simulated DOM checks are not a pixel-layout, touch-device, GPU or every-form-state certificate. The old standalone full health command requires Boda's external shared-ledger installation, which is absent here; it is not reported as passed.

## Installation and recovery

Extract First_Breath_Realms_Radiance_0.2.0.zip and run APPLY_FIRST_BREATH_RADIANCE.cmd. Select the existing FirstBreathMVP source folder containing server.js, package.json, src and dist. This increment requires its already-installed local Vite/React dependencies. It does not download packages, replace the server, change API credentials or copy journals.

The installer plans recognizable source passages before writing, preserves unrelated installed links, backs up changed source, builds into a fresh staging directory and verifies the realm bundle. Only then does it retain the previous dist and swap in the new one. A failed build restores source and the previous built app. RESTORE_PREVIOUS_FIRST_BREATH.cmd restores the last successful installation if no affected files have been edited since. Added files and failed/new builds are retained in the backup rather than discarded.

Refresh First Breath with Ctrl+Shift+R. At browser 100%, check the title, seven realms, all state words, Daily Return, Library and each appearance preview. Home controls start minimized. This installer updates First Breath only; HeartStone has a separate patch.

## Next careful increments

1. Confirm the installed 100% layout and light levels on laptop and phone.
2. Give each new realm more authored content only after its baseline flow is accepted.
3. Decide an explicit shared-ledger realm schema before any cross-app synchronization of that field.
4. Review Library filtering and older-entry display as a separate small increment; a pre-existing reader can remain selected when a filter returns no matches.
5. Broaden screen-by-screen visual checks after this update is installed, without altering the protected ritual or Guide automatically.

Harmony is never broken, only understood more deeply.
