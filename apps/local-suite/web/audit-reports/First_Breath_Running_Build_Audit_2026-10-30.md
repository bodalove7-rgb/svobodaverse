# First Breath · Verify the Running Build & Launch the Updated Folder

**Build:** verified launcher 0.2.2, following Easy Update 0.2.1  
**Date:** 30 October 2026 · America/Phoenix  
**Scope:** distinguish a successful file update from the build actually serving port 5173; preserve the existing origin, ritual and journal.

## Evidence from Boda and Edge

Boda's command-window screenshot reports the documented Svobodaverse_Git/FirstBreathMVP folder, 15 source/appearance updates and “First Breath 0.2.1 complete.” That is evidence that the source/build transaction completed on the laptop.

The live Edge page still had no realm chooser and loaded /assets/app.js and /assets/app.css. The new source build produces versioned /assets/index-… bundle names. A separate temporary tab with a fresh query also showed the old app.js entry and zero realm cards, then was closed. No private journal or Guide entry was submitted.

This establishes a mismatch between the expected new build and the observed live page. A different/older server working folder or an older in-memory static setup is the leading explanation. The exact running process path was not exposed through the permitted browser surface. Browser caching cannot be ruled out from DOM evidence alone. The new direct local HTTP check distinguishes those possibilities without clearing site data.

## New tools

- **CHECK_RUNNING_FIRST_BREATH.cmd:** identifies the remembered updated source folder and compares the live HTTP entry and each referenced JavaScript/CSS file with that folder's current dist output.
- **OPEN_UPDATED_FIRST_BREATH.cmd:** reuses an already-matching server, or starts the existing server.js from the updated folder on the same local 5173 origin. If another build occupies the port, it asks Boda to close only that old standalone First Breath command window and press Enter. It never kills processes or closes HeartStone.

The successful Easy Update 0.2.1 installation remains in place. The delivered launcher package does not change its source patches, build helper, installer transaction or restore behavior.

The running check reports READY, DIFFERENT, OFFLINE or UNAVAILABLE separately from source-install status. It first requires the new built-output shape, appearance references and realm-chooser marker in the selected folder. An old build on disk is rejected with instructions to rerun the prior source update. It then compares served file contents as well as names, so a same-name stale script is not accepted. Its requests are bounded to loopback GETs for the app entry and JS/CSS, with no journal or AI endpoints. Requests bypass a browser service worker because they are made by the local launcher process.

The launcher opens Edge with a build-specific query after verification. Host and port stay http://127.0.0.1:5173, preserving the browser storage origin. It does not clear IndexedDB, localStorage, service workers, caches, cookies or site data. The launcher is local-only; the existing separate Tailscale/phone command remains available in the source folder.

The existing server, shared runtime and Guide code are not replaced. The launcher inherits its command environment and does not read, display or change API key values. Guide availability after relaunch depends on those existing settings; a credential set only inside a previous command window is not automatically recovered. No online Guide request was tested.

## What Boda should do now

1. Extract First_Breath_Verified_Launcher_0.2.2.zip.
2. Double-click OPEN_UPDATED_FIRST_BREATH.cmd. The 0.2.1 source update has already succeeded, so applying it again is not the first required step.
3. If the launcher says a different build occupies 5173, close only the old standalone First Breath server command window. Keep HeartStone and the browser open. Return to the launcher and press Enter.
4. Keep the newly started server window open. Edge opens only after its files match the updated folder.
5. Confirm the seven-realm chooser and expanded light/color controls. If a source build is missing, rerun the APPLY command from the earlier Easy Update 0.2.1 package first.

No app-folder copy, new port, reinstall, administrator mode or site-data reset is required by this method.

## Validation and limits

| Check | Result |
|---|---|
| Local HTTP running-build contract | 7 cases passed: old local built output rejected, matching build, old served entry, stale content, missing stylesheet, offline server and launcher boundaries |
| Launcher source syntax | Passed |
| Source-discovery module | Unchanged from the previously validated 13-case discovery contract |
| App source, realm/radiance payload and installer | Not modified by this delivered package |
| Native Windows launcher/process transition | Awaits execution on Boda's laptop |
| Online Guide and live journal save | Not exercised |

An experimental rebuild/recovery revision was explored during verification and was not included in the delivered package. The final repair uses the already installed source and adds only running-build verification and a launcher. Historical installer tests stay attached to their original 0.2.1 release rather than being relabeled as new launcher tests.

The launcher never terminates an unknown process. If its existing server exits because a required shared module or launch setting is missing, it leaves the error visible and stops. If a different app still occupies 5173, it refuses to replace it. Actual server reconciliation cannot be certified until the launcher runs on the laptop; this report does not relabel the current old live page as updated.

Brightfield Visual, Bright and Radiant Svobodaverse / Image Resonance, and Svobodavibrancy Color Skin remain applied through the unchanged 0.2 appearance payload. This repair adds no new realm content, color mapping or ritual transition. The prior application and easy-updater audits remain in their earlier release packages for continuity.

Harmony is never broken, only understood more deeply.
