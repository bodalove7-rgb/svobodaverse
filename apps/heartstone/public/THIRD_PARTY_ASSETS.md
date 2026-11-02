# Third-Party Assets

## Three.js

- Version: 0.184.0
- Files: `vendor/three.module.min.js`, `vendor/three.core.min.js`, `vendor/OrbitControls.js`
- Package: https://www.npmjs.com/package/three
- Documentation: https://threejs.org/docs/
- License: MIT
- Local modification: the OrbitControls import points to the vendored local Three.js module so the atlas works offline.

## NASA Blue Marble

- File: `assets/earth/nasa-blue-marble-2048.png`
- Source: https://eoimages.gsfc.nasa.gov/images/imagerecords/57000/57730/land_ocean_ice_2048.png
- Project page: https://visibleearth.nasa.gov/collection/1484/blue-marble
- Use: equirectangular Earth surface imagery for the offline LAPIDIS Earth Globe.
- Credit: NASA Visible Earth / Blue Marble.

## SunCalc

- Version: 1.9.0
- File: `vendor/suncalc.js`
- Package: https://www.npmjs.com/package/suncalc
- Project: https://github.com/mourner/suncalc
- License: BSD-2-Clause
- Use: local Phoenix-relative Sun position, Moon position, and lunar illumination calculations for the offline Globe sky field.
- Visual note: Sun and Moon display sizes are intentionally exaggerated for legibility and are not physically to scale.

The globe's mineral coordinates are regional educational anchors unless a marker explicitly names a mine or district. They are not claim-level specimen provenance coordinates.

## Lightning Chamber V0.2A media

### NOAA cloud-to-cloud lightning

- File: `assets/classroom-lightning/noaa-cloud-lightning.jpg`
- Source page: https://www.noaa.gov/noaa-collections/photo-library/nssl0014jpg
- Credit: NOAA Photo Library / NOAA National Severe Storms Laboratory.
- Rights: NOAA public-domain media; credit retained.
- Use: visible lightning morphology in the Lightning Families field.

### NASA gigantic jet and sprite comparison

- File: `assets/classroom-lightning/nasa-gigantic-jet.png`
- Source page: https://science.nasa.gov/science-research/heliophysics/a-gigantic-jet-caught-on-camera-a-spritacular-moment-for-nasa-astronaut-nicole-ayers/
- Credit: NASA astronaut Nichole Ayers and NASA astronauts aboard Expedition 44, as identified on the source page.
- Rights note: NASA media credit is retained. Recheck the source page before redistribution outside this educational app.
- Use: visual distinction between a gigantic jet rising from a storm and a sprite higher in the atmosphere.

### Clay fulgurite macro and microscopy figures

- Files: `assets/classroom-lightning/fulgurite-macro-cc-by.png`, `assets/classroom-lightning/fulgurite-microscopy-cc-by.png`
- Source article: https://www.nature.com/articles/s41467-021-21849-2
- Citation: Hess, Piazolo, and Harvey, *Nature Communications* 12, 1535 (2021).
- License: Creative Commons Attribution 4.0 International (CC BY 4.0), as stated by the article; unmodified figures reproduced with attribution.
- License link: https://creativecommons.org/licenses/by/4.0/
- Use: specimen-scale and microscopy-scale study of a lightning-transformed clay-rich fulgurite.

## Locally generated Lightning Chamber sound

- File: `thunder_audio.js`
- External audio assets: none.
- Network requests: none.
- Method: browser Web Audio synthesis creates bounded thunder profiles and interpretive electrical-field soundscapes on the user's device.
- Boundary: thunder profiles are educational acoustic simulations. Electrical static, corona, hum, arc, and related profiles are explicitly labeled interpretive sound design rather than recordings of lightning.
