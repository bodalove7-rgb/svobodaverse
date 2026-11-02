# BodaLantern Review Packet - Raman / Spectroscopy Cabinet V1

Status: Builder implementation complete / Canon-Scope review requested.

## Build-Truth Summary

The trusted HeartStone Atlas Git app now includes a small LAPIDIS spectroscopy pilot. It adds a generated brightfield-style Raman sketch chamber for 12 selected minerals:

- Quartz
- Diamond
- Calcite
- Fluorite
- Hematite
- Pyrite
- Malachite
- Azurite
- Turquoise
- Chrysocolla
- Vanadinite
- Wulfenite

The graphs are lightweight local SVG/HTML plots generated from structured peak data. No imported spectrum images are used.

## Canon-Scope Boundary

These are generated educational sketches, not citation-complete measured spectra. They are placeholders for future source-checked sample IDs, exact datasets, and source references.

The layer should be treated as:

- `scientific_evidence`
- `source_to_verify`
- generated local reference visualization

It should not yet be treated as verified laboratory output or a substitute for exact RRUFF/NIST/peer-reviewed source data.

## Files Involved

- `spectroscopy_cabinet.js` stores the 12-mineral pilot dataset.
- `app.js` renders the spectroscopy cabinet inside mineral detail views.
- `index.html` loads the spectroscopy cabinet script.
- `styles.css` adds the brightfield Raman plot styling.

## Placement Finding

Builder inspection confirms the Spectroscopy Cabinet is intentionally present in the full LAPIDIS Mineral Library detail profile, not the compact Globe Reading panel. This is acceptable for V1 because the Globe Reading should stay lightweight while the full mineral profile carries the richer scientific-visual material.

Possible future refinement: add a small `Spectrum available` chip or doorway inside Globe Reading when a mineral has a spectroscopy pilot entry, linking the user back to the full LAPIDIS profile.

## Verification

- `node --check spectroscopy_cabinet.js` passed.
- `node --check app.js` passed.
- `node ATLAS_HEALTH_CHECK.js` passed: 109 pass / 0 warn / 0 fail.
- Browser verification previously confirmed the Quartz cabinet rendered with generated Raman peaks and no console errors.

## Builder Recommendation

Proceed to BodaLantern review as a V1 scientific-visualization pilot. Next source step should be exact dataset anchoring before expansion beyond the pilot set.
