# BodaLantern Review Packet - 12-Fold Sky Belt V1

Status: Builder implementation complete / Canon-Scope review requested.

## Build-Truth Summary

The trusted HeartStone Atlas Git app now includes an initial 12-Fold Sky Belt layer inside the existing Earth Globe view. This is a lightweight, offline-first visual layer that adds a tropical 12-sector ecliptic reference ring, visible Sun and Moon markers, and two globe controls:

- 12-Fold Sky Belt
- Symbolic Sky

The existing Sun & Moon horizon layer remains separate. The new Sky Belt does not replace the globe, mineral locality system, star field, or existing SunCalc-style horizon visuals.

## Toggle Clarity Finding

Builder inspection confirms the local Sun/Moon toggle controls one shared local horizon group containing both the Sun and Moon meshes/halos. It is not a Moon-only code path. If the visual change appears Moon-dominant, the likely cause is that the local Sun may be behind the globe, below the Phoenix horizon, or visually less obvious at the current camera angle while the Moon remains easy to see.

To distinguish the two sky systems, the former `Sun & Moon` button has been relabeled `Local Sun & Moon`, and the local readout now uses `Local Sun`, `Local Moon`, and `Phoenix local horizon layer`.

## Canon-Scope Boundary

This is educational and symbolic. It is not presented as predictive astrology, medical advice, sidereal zodiac, or IAU constellation boundary mapping.

The live readout explicitly labels the layer:

> Tropical 12-sector ecliptic reference. Educational and symbolic. Not sidereal zodiac, not IAU constellation boundary mapping, not predictive astrology.

## Files Involved

- `index.html` adds the Sky Belt and Symbolic Sky buttons plus readout container.
- `globe.js` adds tropical sign sectors, Sun/Moon ecliptic markers, and toggle behavior.
- `styles.css` adds compact Sky Belt readout styling.

## Verification

- `node --check globe.js` passed.
- `node ATLAS_HEALTH_CHECK.js` passed: 109 pass / 0 warn / 0 fail.
- Trusted server served updated `index.html` and `globe.js`.
- Live browser check confirmed one Globe canvas, visible Sky Belt controls, visible Symbolic Sky control, Sun/Moon sector readout, and no console errors during toggle testing.

## Builder Recommendation

Proceed to BodaLantern Canon/Scope review as a V1 symbolic-astronomy layer. Do not expand to sidereal zodiac, constellation boundaries, natal-chart logic, prediction, or deeper astronomy until a separate source packet is approved.
