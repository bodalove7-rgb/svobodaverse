# SvobodeX third-party assets and libraries

Status: reviewed baseline for the private prototype
Last reviewed: 2026-07-16

This file records the source, license, attribution, and runtime use of material
that SvobodeX did not create. It is a provenance record, not a claim of
endorsement by any source organization. Preserve this file and all upstream
license notices in source and distributed builds.

## NASA Blue Marble Earth image

- Runtime asset: `public/assets/earth/nasa-blue-marble-2048.png`
- Additional retained source/reference asset: `public/nasa-blue-marble.jpg`
- Work: *Blue Marble: Land Surface, Ocean Color and Sea Ice*
- Data/instrument: Terra/MODIS
- Credit: NASA Earth Observatory; image by Reto Stockli; render by Robert Simmon
- Source: <https://visibleearth.nasa.gov/images/57730/the-blue-marble-land-surface-ocean-color-and-sea-ice>
- Runtime use: equirectangular Earth texture in the custom Three.js Cosmic Globe

NASA imagery is generally available for informational or educational use, but
NASA identifiers, insignia, and logos have separate restrictions. SvobodeX does
not imply NASA endorsement. If the asset is replaced, cropped, resized, or
color-adjusted, retain the source credit and document the derived file here.
Review current NASA media-use guidance before any public or commercial release:
<https://www.nasa.gov/nasa-brand-center/images-and-media/>.

## Three.js

- Reviewed package baseline: `three` `0.185.1`
- Project/source: <https://github.com/mrdoob/three.js>
- License: MIT, <https://github.com/mrdoob/three.js/blob/dev/LICENSE>
- Runtime use: WebGL scene, textured Earth, camera/orbit interaction, atmosphere,
  celestial markers, and shader-based day/night lighting for the Cosmic Globe
- Attribution requirement: retain the MIT copyright and permission notice in
  distributions containing the library or substantial portions of it

The package lockfile pins the resolved production version. A future upgrade is
not automatic; it requires renderer, shader, device-performance, accessibility,
and license verification.

## Astronomy Engine

- Reviewed package baseline: `astronomy-engine` `2.1.19`
- Project/source: <https://github.com/cosinekitty/astronomy>
- License: MIT, <https://github.com/cosinekitty/astronomy/blob/master/LICENSE>
- Runtime use: geocentric Sun and Moon vectors, precession/nutation rotation,
  Greenwich apparent sidereal time, lunar phase, and lunar illumination
- Attribution requirement: retain the MIT copyright and permission notice in
  distributions containing the library or substantial portions of it

The Cosmic Globe uses Astronomy Engine to calculate geometry; it does not turn
the Blue Marble texture into live satellite imagery. The visible Sun and the
day/night shader must consume the same Earth-fixed calculated Sun vector. The
package lockfile pins the resolved production version. Any future upgrade
requires astronomy regression tests, date-range checks, and license review.

## Version and release procedure

- `package.json` may express a compatible range, but the committed lockfile is
  the production resolution authority.
- Before a release, verify that the resolved versions match the reviewed
  baseline or update this record after a deliberate review.
- Preserve upstream license texts/notices in the deployed artifact as required.
- Do not describe NASA imagery as live, current, or endorsed by NASA.
- Record any new catalog, texture, font, icon, map, or media source here before
  it becomes a production dependency.
