# SvobodeX Family Sky: verified foundation and next steps

Research date: 1 November 2026. Scope: source and documentation review, catalog preparation. No installed laptop program, Gaia native launch, browser GPU performance or deployment was exercised by this research task.

## Current build truth

| Component inspected | What is implemented | What is still absent or misleading |
|---|---|---|
| `app/components/CosmicGlobe.tsx` | Earth; Sun/Moon marker directions; solar day/night shading; capped rendering at 16 fps and device pixel ratio 1; a deterministic decorative star dome | The dome is 650 random directions, explicitly named aesthetic, not catalog stars. Planet positions, real star selection, deep-sky profiles and observer horizon are absent. |
| `app/lib/astronomy/earth-sky.ts` | Astronomy Engine geocentric Sun and Moon, Moon phase/illumination; J2000-equatorial to true-equator-of-date to Earth-fixed conversion | No planets returned by the state contract yet. Observer latitude/longitude and altitude/azimuth are not part of this view. |
| `app/components/FamilySkyPanel.tsx` | An illustrative room with Live Now, 100-Year Journey, Deep Sky, Family Viewpoints headings | The “live position planned” text is stale relative to the globe Sun/Moon. Cards are placeholders rather than selected real objects. |
| Suite `web/classroom_astronomy_registry.js` | Primary astronomy references, including Gaia DR3 reference epoch | A reference entry is not a native Gaia launcher or data integration. |
| Current Suite files | Prior astronomy reviews and mineral-sky work | No Gaia-specific `.cmd` or `.ps1` launcher, executable, or real star-catalog asset was located. Prior Gaia “100 destinations working” note explicitly records a user report, not a fresh probe. |

The relevant old audits are `Svobodex_Astronomy_and_Researcher_Review_2026-10-24_1_.md`, `HeartStone_Primary_App_and_Multi_Viewer_Astronomy_Review_2026-10-24_1_.md` and `HeartStone_Classroom_Study_Update_2026-10-28__AUDIT_AND_REVIEW.md` in the Suite's `web/audit-reports/`. They already recommend WWT first and Gaia as a separate desktop instrument.

## Recommended increment for this build

Make Family Sky a full hearth page with three useful layers, keeping the Home globe's visual budget small:

1. **Real sky now:** replace or accompany the random dome with 512 verified bright stars. Extend the existing Astronomy Engine state to Mercury, Venus, Mars, Jupiter, Saturn, Uranus and Neptune; Pluto is an optional dwarf-planet study marker. Preserve the existing Sun/Moon and terminator calculations. Show “Computed for [UTC time]” and the coordinate/display limitations below. Decorative mineral stars remain a separately labeled optional layer.
2. **Study catalog:** searchable/filterable cards for the Sun, Moon, planets, 14 named stars and 12 deep-sky targets. Selecting a card can highlight its directional marker, display its source identity and offer a web-viewer doorway. Catalog identities travel with bookmarks; display names are not primary keys.
3. **Explore further:** visible buttons for WWT, Stellarium Web, Aladin Lite and “Open installed Gaia Sky.” A button that hands off to a desktop application must say so. Deep survey imagery loads only on request, so Bonnie's phone is not rendering the Home globe and several other WebGL engines together.

A later increment can add an observer horizon with a manually chosen place, azimuth/altitude, below-horizon indicators and rise/set events. It needs its own observer/time-zone contract. A geocentric Earth view alone is not “what is above your house now.” Exact location collection is unnecessary for the first increment.

## Coordinate and time contract

The app already uses the appropriate shared transform:

- `GeoVector(Body.<body>, date, true)` returns an Earth-centered vector in Astronomy Engine's EQJ/J2000 mean-equatorial orientation, with light-travel correction and requested aberration correction.
- `Rotation_EQJ_EQD(date)` and `RotateVector` apply precession and nutation into true equator of date.
- Rotate by negative Greenwich apparent sidereal time to Earth-fixed axes, then use the existing `earthFixedToScene` convention. Reuse exactly one mapping for stars, deep-sky directions, Sun/Moon and planets. Do not rotate catalog stars by Earth spin in one direction and planets in another.
- Use one shared `Date` per update, refreshing ephemerides approximately once per minute and on document visibility changes. Update transforms rather than rebuilding geometry. Pause expensive rendering in hidden pages.
- Static catalog RA/Dec becomes a unit EQJ vector: `(cos(dec) cos(ra), cos(dec) sin(ra), sin(dec))`; RA and Dec must both be converted from degrees to radians first. The supplied JSON has **RA in degrees**; HYG's original RA was hours and was explicitly multiplied by 15.
- A future horizon view can use Astronomy Engine's `Observer`, `Equator(..., ofdate=true, aberration=true)` and `Horizon` APIs with explicit elevation and optional refraction. Do not feed degrees into an API field that expects RA hours.

The supplied fixed stars stay at their catalog epoch J2000.0 before the frame rotation. Their proper motion, annual parallax and aberration are **not** modeled by these JSON records. This is suitable for a coarse educational background with that limitation disclosed. A century-slider accuracy claim requires a separate proper-motion/uncertainty design; precession alone does not move stars physically through space. OpenNGC centroids are fixed deep-sky directions, not reconstructed 3D objects.

Astronomy Engine documentation: https://github.com/cosinekitty/astronomy/blob/master/source/js/README.md . Source library is already declared in SvobodeX at `^2.1.19`; the lockfile should remain authoritative for the installed version. This research did not compare outputs with JPL Horizons and does not certify a new angular-accuracy claim.

## Prepared catalog files

| File | Contents | Intended use |
|---|---|---|
| `svobodex-bright-stars-hyg-v41.json` | 512 brightest non-Sun HYG v4.1 records, ~69 KB | Default directional star layer |
| `svobodex-visible-stars-hyg-v41.json` | 5,070 non-Sun stars with visual magnitude ≤6, ~677 KB | Optional lazy-loaded richer sky; phone quality cap remains useful |
| `svobodex-astronomy-study-catalog.json` | 14 named stars, 12 OpenNGC objects, 10 live solar-system body keys; frame/epoch/source/license metadata | Study cards and stable bookmarks |
| `ASTRONOMY_SOURCE_MANIFEST.json` | Source URLs, commits, SHA-256 digests and derivation/validation notes | Reproducible audit trail |
| `astronomy-source/CC-BY-SA-4.0.txt` | Complete data license | Package alongside derived catalog data |

Star study doors: Sirius, Vega, Polaris, Betelgeuse, Rigel, Antares, Deneb, Arcturus, Altair, Capella, Aldebaran, Spica, Regulus, Procyon.

Deep-sky doors: M31/NGC0224, M42/NGC1976, M13/NGC6205, M57/NGC6720, M27/NGC6853, M51/NGC5194, M81/NGC3031, M82/NGC3034, M33/NGC0598, M1/NGC1952, M16/NGC6611 and NGC7000. The exact source type code and per-field source map are retained. M16 is labeled “Eagle Nebula region,” preserving the catalog's conventions instead of presenting its associated cluster and nebula as interchangeable.

Coordinates were extracted from the real downloaded CSV rows, not generated from object names. IDs are unique; RA/Dec ranges were validated. Source type, catalog text coordinate and decimal conversion remain available for inspection. This is not a claim of independent fresh astrometry.

### Data rights and attribution

HYG v4.1 and OpenNGC data are **CC BY-SA 4.0**. Keep the attribution, license link, upstream source and indication of subset/unit-conversion changes in an accessible Sources card and with the distributed derivatives. Keep these data derivatives under the same license. This data license does not automatically license unrelated application code, but do not remove the license from copied/modified catalog data. Do not treat source imagery as covered by a catalog license.

HYG: https://github.com/astronexus/HYG-Database/blob/main/hyg/README.md and https://github.com/astronexus/HYG-Database/blob/main/LICENSE . HYG states both epoch and equinox 2000.0. Its very large distance placeholder values are deliberately not exported. B−V is retained only as an approximate display-color input; current star glow/point sizes are not calibrated photometry.

OpenNGC: https://github.com/mattiaverga/OpenNGC/blob/master/README.md and https://github.com/mattiaverga/OpenNGC/blob/master/NGC_guide.txt . Coordinates are J2000 in the field guide; the GAVO table explicitly declares ICRS epoch J2000: https://dc.zah.uni-heidelberg.de/tableinfo/openngc.data . The per-object RA/Dec source in this selected subset is NASA/IPAC NED via OpenNGC. OpenNGC credits NED, HyperLEDA, SIMBAD, HEASARC and Harold Corwin; preserve its credit record when distributing the derivative.

## Gaia Sky: what family members can actually use

Gaia Sky on Boda's laptop does **not** automatically become a remotely usable web viewer. Family members visiting hosted SvobodeX receive the web application, not Boda's native application's GPU window, installed catalogs or local filesystem.

As of this review the official downloads page lists Gaia Sky **3.9.2, 27 October 2026**. Program installation and astronomy datasets are distinct. Downloaded datasets can be used by the native application; they are not thereby served by port 4173. Source: https://gaiasky.space/downloads/ . Boda's actual installed version and dataset set have not been checked here.

The official 3.9 documentation provides an OS-registered `gaiasky://` URL protocol. An explicit “Open installed Gaia Sky → Mars” button can use `gaiasky://goto?name=Mars&pos_duration=5&ori_duration=3`; a family member needs Gaia Sky installed and the protocol registered on **their own** computer. Target names depend on loaded datasets. Browser/OS handoff prompts can appear. This is native launch/focus, not an embedded Gaia viewport. Avoid automatic launch on page load. Source: https://gaia.ari.uni-heidelberg.de/gaiasky/docs/3.9.0/URL-protocol.html .

The REST server is for scripting and multi-instance/planetarium setups, not a public browser rendering service. Current official docs default to loopback `127.0.0.1`; relaxing it exposes an unauthenticated API including dataset/file operations. Keep it loopback-only; do not publish port 34487, add an internet tunnel or claim the API streams the app. Some GET methods can mutate native state, so GET is not automatically a harmless diagnostic. Source: https://gaia.ari.uni-heidelberg.de/gaiasky/docs/3.9.0/REST-server.html .

A shared remote Gaia session would require an intentionally managed remote-desktop/video-streaming service, authentication, interaction arbitration and GPU hosting. That is a different project. The practical family solution now is **a real browser sky in SvobodeX plus optional native Gaia handoff**. Keep the Gaia doorway always visible, but do not auto-start a large native program with every Suite startup merely to make its button available.

## Browser viewer choices

| Option | Best role here | Integration and limits |
|---|---|---|
| Existing Three.js + Astronomy Engine | Lightweight offline-aware family sky, real-object bookmarks | Already in the app; add compact catalog and calculated planets. No survey imagery or precision observatory claim. |
| WorldWide Telescope | First rich astronomical imagery/solar-system exploration option | Official documentation recommends its prebuilt research app as the simplest embed. Start with a normal external web doorway; if embedding next, lazy-load one iframe and use documented JSON messages. Engine code MIT; image rights remain per-survey. |
| Aladin Lite | Detailed survey imagery and catalog overlays | CDS's embeddable HiPS viewer supports coordinate targeting and catalog sources. Pin a fixed version; keep its logo/link intact. Survey imagery remains network-dependent and has separate credits. |
| Stellarium Web | Familiar observer planetarium, constellations and horizon | A useful external web doorway immediately. Its embeddable engine is AGPL-3.0 and has a WebAssembly/build/data stack, so vendoring it is a deliberate later integration, not a casual extra dependency. |
| Gaia Sky | Boda's high-detail desktop instrument, optional each-family-machine launch | Native install/datasets required on the device; no implicit shared internet viewport. |

WWT primary references: https://docs.worldwidetelescope.org/webgl-reference/latest/getting-started/embedded-app-model/ ; https://github.com/WorldWideTelescope/wwt-webgl-engine ; web app https://worldwidetelescope.org/webclient/ . WWT's web client itself calls for a good internet connection. A script copied into a local Suite is not a complete offline imagery package.

Aladin primary references: https://cds-astro.github.io/aladin-lite/ ; https://virtualadin.cds.unistra.fr/AladinLite/doc/API/ ; public viewer https://aladin.cds.unistra.fr/AladinLite/ . The upstream explicitly recommends fixed releases and leaving its attribution mark in place.

Stellarium primary references: https://github.com/Stellarium/stellarium-web-engine ; https://github.com/Stellarium/stellarium-web-engine/blob/master/LICENSE-AGPL-3.0.txt ; hosted viewer https://stellarium-web.org/ .

## Honest visual labels and acceptance checks

Use the short label: **“Real catalog directions; enlarged study markers. Earth, star points and planetary icons are not to a common physical size or distance scale.”** If a log-distance mode is added later, explicitly label the distance transform and provide a linear/reference comparison. A globe backdrop sphere is an angular map, not a stellar distance model.

Keep actual astronomy, authored spiritual/reflective meaning and the creative mineral sky independently switchable. A moon phase is a calculated astronomical state; a suggested family reflection is an authored invitation. Do not silently generate scientific source IDs for reflective layers.

Before claiming the increment complete: check a known star direction and source units; verify Sun/Moon/planet directions share the same Earth-fixed transform; test a selected source at two UTC instants; confirm below-horizon claims only appear with an observer; check mobile pan, scroll, tap and keyboard source cards; preserve labels/attribution when expanded; cap star quality and unmount hidden WebGL viewers; verify every external/native doorway honestly labels its destination; inspect one laptop-native Gaia click only if installation is actually available. No phantom “Gaia ready” badge from a button being present.
