# HeartStone Primary App and Multi-Viewer Astronomy Review

**For Boda · 24 October 2026, Phoenix · SvoBuilder**

## Decisions and current state

Boda wants the 23-classroom HeartStone worktree to become the permanent everyday HeartStone app. Boda has approved WorldWide Telescope for Svobodex and now wants multiple astronomy programs connected, with synchronization where their capabilities permit.

The classroom application is now accessible in connected Edge at `http://127.0.0.1:4182/#classroom`. Its Home page includes a Sacred Scientific Classroom doorway. This is the full HeartStone application with classroom additions, not an isolated collection of lesson pages.

A primary-app launcher is prepared for port 4173. It has not yet been run on the laptop. No server was stopped, no live source was replaced, no Git branch was merged, and no astronomy engine was installed during this review.

## 1. Folder, worktree, branch and port

| Term | Meaning for Boda's app |
|---|---|
| Source folder | The actual HTML, JavaScript, styles and assets that make up a particular app copy |
| Git worktree | A separate working folder attached to the same repository/history, with its own checked-out files |
| Branch | A named line of saved development history; its name does not determine which app a browser displays |
| Port | The local server address number, such as 4173 or 4182; it does not identify a fixed version forever |

A worktree is not inherently temporary and does not expire. Editing its files does not automatically edit another worktree's files. For a stable everyday launch, the important immediate choice is which source folder the server runs from.

The chosen primary folder is:

`C:\Users\Boda's Book\Documents\Svobodaverse_Git\HeartStoneAtlas-Classroom-Foundation-v0.1`

The existing older HeartStone occupies port 4173. The classroom copy currently runs on 4182. Stop the old 4173 server, then start the classroom folder's own server on 4173. This makes the classroom build the app at the familiar address without copying an old folder over it. Its historical folder name can remain unchanged.

The prepared `OPEN_HEARTSTONE_PRIMARY.cmd` does that starting step. It checks whether 4173 is occupied and refuses to displace another process. It binds to `127.0.0.1`, leaves the older source folders intact, and does not install an automatic Windows startup service. It reuses the same Node lookup that worked in the earlier launcher.

Use that launcher for daily work. After a laptop restart, run it again. Static source changes generally require a browser refresh; changes to the server require a server restart. A later reviewed Git checkpoint can record the chosen baseline, but no immediate branch rename or merge is needed to serve this copy.

### Data preservation

Browser storage belongs to an origin: protocol, host and port. Ports 4173 and 4182 therefore have separate browser-local storage, even when they serve identical code. Keep the same host spelling—`127.0.0.1`—for the established 4173 origin; `localhost` is a different hostname.

Returning the classroom build to 4173 preserves access to that origin's existing storage, subject to application compatibility. It does not import browser-only entries or Guide Memory created at 4182. Preserve those through the app's available exports before any desired migration. The inspected Guide Memory cabinet exposes export; do not assume every cabinet already has an import control.

The supplied server source uses a per-user `Svobodaverse_Shared/journey-ledger.cjs` module. That backend location is separate from browser-local storage. The launcher changes neither ledger files nor their contents. No live private journal records were inspected or copied during this review.

## 2. What was checked live

- The gateway displayed **23 classroom doors**, **157 preserved pathways** and **48 relationships**.
- Home contained a doorway into the classroom gateway.
- The Astronomy Observatory opened. Its Physics relationship opened Physics Lab, and return navigation reached the gateway.
- The Observatory remains a foundation page. The separately prepared ten-card astronomy reference update has not yet been applied to the live laptop copy.
- Lightning opened its Twelvefold Lightning Atlas. Its four evidence images all loaded after the relevant content came into view; the initial unloaded images were lazy-loaded, not established broken files.
- The Fulgurites and Lightning Geology section was visually inspected, including the macro specimen and microscopy figure.
- Sri Yantra opened Dynamic Studio V0.3A. Its interface identifies nine parent triangles, four upward and five downward, while explicitly holding independent forty-three-face validation as pending. That interface claim was observed; this was not an independent geometry certification.
- Brightfield Resonance opened its twelve-field foundation and identified Tone Lab V0.2A. No tone, thunder or microphone activity was started.
- The captured console entries contained a Three.js Clock deprecation warning. It is a future maintenance item, not evidence of a failed classroom render.

This was representative live inspection, not an exhaustive pass over every classroom interaction or anatomical function. The floating Field Effects panel overlaps part of the media reading area when expanded; its minimize control is available. Future layout polish should keep reading and study images clear.

## 3. Astronomy alternatives: what is stronger for which task?

There is no single meaningful 'largest astronomy program' ranking. An object catalogue, an image survey, a mission trajectory and a procedural universe are different kinds of content. Rendering capacity is also different from the amount of data installed or currently loaded.

| Platform | Strength | Fit with Svobodex | Main qualification |
|---|---|---|---|
| WorldWide Telescope | Telescope imagery, teaching tours and multiple astronomical viewing modes | Strong first embedded viewer; a reusable WebGL engine is documented | Verify the selected web build's features; do not assume every desktop feature transfers unchanged |
| Aladin Lite / CDS | Survey overlays, catalogue cross-reference, sky positions and footprints | Strong second embedded research view | It is primarily an observational sky atlas, not a physically orbitable Solar System simulator |
| Stellarium | Local night sky, atmosphere, constellations, cultural sky traditions and observing tools | A useful planetarium mode; its separate Web Engine is embeddable | Desktop catalogue counts and features are not automatically the web product's feature set |
| OpenSpace | Planetary surfaces, missions, heliophysics and large-scale scientific catalogues | Strong candidate for an optional desktop observatory connected to the app | It is a separate, relatively demanding graphics application, not a drop-in browser widget |
| Gaia Sky | Very large scientific stellar datasets, motions, galaxy exploration and VR | Strong optional desktop stellar-data view | Dataset size and performance depend on what is downloaded and the hardware |
| NASA Eyes | Browser-based Solar System, mission, asteroid, Earth and exoplanet experiences | Useful linked specialist activities | Treat as external experiences unless a supported integration interface is established |
| SpaceEngine | Immersive exploration mixing known objects with generated worlds | Optional visual exploration companion | Procedural worlds are not measured catalogue discoveries; preserve that distinction |

OpenSpace deserves serious consideration for the broad desktop experience. Its official minimum lists a GTX 1060-class GPU and 4 GB VRAM, with higher recommended specifications. We have not verified which GPU and memory configuration this Surface Book 2 has, nor benchmarked the application on it.

Gaia Sky explicitly supports large catalogues, proper motions and radial velocities where available, and a dataset manager. Its advertised capacity is not a promise that a laptop can load the largest collection at maximum quality. Aladin's progressive survey approach is particularly attractive for expanding scientific content without downloading a full-resolution sky at startup.

My recommendation remains WWT as the first Svobodex viewer, with Aladin Lite as the first complementary viewer. Stellarium can follow for the local observing experience. Evaluate OpenSpace or Gaia Sky as a separate connected desktop instrument when the embedded experience is stable and the laptop's capabilities are checked.

## 4. Yes: multiple viewers can work together

The app should own one shared study selection and pass it to viewer-specific connectors. The connectors translate the common selection into each program's supported controls. This is more useful than a row of unrelated embedded websites.

### Shared controls

| Shared study information | Intended behavior | Qualification |
|---|---|---|
| Object identity | Selecting M31, Mars or a named star opens the corresponding target in supported viewers and the same study card | Use catalogue IDs and aliases; report when a viewer lacks the target |
| Sky center and field of view | A sky image viewer and a planetarium can center on the same region | Convert units and coordinate frames explicitly; match angular coverage rather than raw zoom numbers |
| Simulation instant | Dynamic viewers use the chosen date/time | Static telescope images retain their actual observation date; a time slider does not create new images |
| Playback rate and pause | Compatible simulations follow the shared clock | Different engines have different accuracy, date ranges and time semantics |
| Observing location | Compatible horizon views use the chosen observer | A survey atlas is not automatically a local horizon simulation |
| Study notes and sources | One card remains available while switching viewers | Keep notes in the app's own storage; external viewers need only the selected astronomical context |
| Saved study view | Restore target, clock and each viewer's appropriate framing | A 2D sky camera and a 3D spacecraft camera cannot be made identical pixel for pixel |

For example: select **Andromeda/M31** once; WWT opens an astronomical view, Aladin shows a chosen survey and catalogue overlays, and the app keeps the M31 study card open. A connected desktop universe viewer can focus on M31 if its loaded dataset supplies it. Each view explains whether it shows observed light or a reconstructed spatial model.

For Mars: a dynamic simulation can use a chosen date, an observing view can show its apparent position, and the study card can show geology and imagery. Aladin's survey background remains a dated observation, not a synthetic live camera for that same instant. Such differences are informative and should be visible.

### Documented integration support

- WWT exposes embeddable engine interfaces and view-state information including pointing, angular field of view and clock parameters.
- Aladin Lite exposes coordinate targeting, field-of-view controls and events for position, zoom and selection.
- OpenSpace documents JavaScript/TypeScript and Python APIs for external interfaces.
- Gaia Sky documents a REST server exposing its scripting API. Current documentation describes loopback-only access and host checks. A future bridge should retain those protections and expose only the app's narrow target/time controls, rather than forwarding arbitrary scripting requests.
- A public hosted Sites page should not be assumed to have unrestricted access to laptop applications. Any desktop connection needs an explicitly configured local component and testing against actual browser permissions. No new local control service has been enabled in this turn.
- For NASA Eyes and SpaceEngine, this review does not establish a supported synchronized embedded-control integration. Initially link to them as clearly separate companion experiences.

### Performance and interaction

Use one active heavy viewer by default. Inactive viewers retain a small state record and catch up when selected rather than continuing to draw in the background. Offer an intentional two-view comparison mode after profiling it on this laptop. This avoids repeating the unnecessary mirrored rendering that affected the body viewers earlier.

Let the user choose **linked** or **independent** viewing. Linked mode follows shared supported fields. Independent mode permits comparison at a different date, wavelength or camera position. A visible 'rejoin shared view' action returns it to synchronization.

The first implementation should keep selection flow simple: shared controls drive viewers, then carefully chosen viewer-selection events can update the shared target. Guard against feedback loops, unit mistakes and stale asynchronous results. Unsupported actions should be labelled unavailable rather than silently approximated.

## 5. Smallest complete multi-viewer build

1. WWT and Aladin tabs, one active renderer, one shared target and one persistent study card.
2. Known test targets: M31, M42, a named star with stable identifiers, and a Solar System object with clearly handled time dependence.
3. A saved view and a reliable Return action.
4. Explicit survey date, scientific source and model/observation labels.
5. Synchronize the fields supported by each adapter; leave unavailable fields visibly inapplicable.
6. Add a night-sky engine or a desktop connector only after that first pair is usable and measured.

Acceptance includes target agreement, correct degree/hour/radian conversion, date preservation, unavailable-target handling, no cross-view event loop, responsive keyboard controls, and no continued background rendering after switching. Document actual GPU/frame-time results rather than inferring them from successful source checks.

This is the agreed direction and a concrete proposed implementation scope. The multi-viewer controls are not already installed in Svobodex. This turn's delivered runnable change is the primary HeartStone launcher.

## Sources checked on 24 October 2026 (Phoenix)

- Git worktrees: https://git-scm.com/docs/git-worktree
- Browser origin: https://developer.mozilla.org/en-US/docs/Glossary/Origin
- Browser local storage: https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage
- WWT WebGL engine: https://docs.worldwidetelescope.org/webgl-reference/latest/
- WWT viewing modes: https://worldwidetelescope.org/use/everyone/
- WWT view-state interface: https://docs.worldwidetelescope.org/webgl-reference/latest/apiref/research-app-messages/interfaces/ViewStateMessage.html
- WWT offline/freestanding limitations: https://docs.worldwidetelescope.org/webgl-reference/latest/freestanding-mode/
- Aladin Lite: https://aladin.cds.unistra.fr/AladinLite/doc/
- Aladin controls/events: https://cds-astro.github.io/aladin-lite/Aladin.html
- HiPS progressive data: https://aladin.cds.unistra.fr/hips/
- Stellarium desktop: https://stellarium.org/
- Stellarium Web Engine: https://github.com/Stellarium/stellarium-web-engine
- OpenSpace catalogues: https://www.openspaceproject.com/features/catalogs.html
- OpenSpace requirements: https://www.openspaceproject.com/install/download.html
- OpenSpace API: https://docs.openspaceproject.com/latest/building-content/api/index.html
- Gaia Sky: https://gaiasky.space/
- Gaia Sky requirements: https://gaiasky.space/downloads/
- Gaia Sky local API: https://gaia.ari.uni-heidelberg.de/gaiasky/docs/master/REST-server.html
- NASA Eyes: https://science.nasa.gov/eyes/
- SpaceEngine known/generated distinction: https://spaceengine.org/manual/faq/

**Harmony is never broken.**
