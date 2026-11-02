# BodaLantern Review Packet - Periodic Table Room Placeholder

Status: Placeholder doorway added / Canon-Scope review requested.

## Build-Truth Summary

The trusted HeartStone Atlas Git app now includes a placeholder for a future Periodic Table of the Elements room. This is intentionally not a full feature yet.

The placeholder reserves architecture for:

- the standard periodic table layout;
- alternative periodic table layouts;
- element profiles;
- spectroscopy links;
- mineral chemistry connections;
- source-labeled matter study.

## Canon-Scope Boundary

This is only a doorway. No full periodic table dataset, element encyclopedia, alternative layout engine, or chemistry claims have been added yet.

The top navigation was not expanded with a new main tab, preserving the current deliberate 12-door realm structure. The placeholder is reachable from the 5-Elements page through a secondary action button.

## Files Involved

- `index.html` adds the Periodic Table placeholder section and 5-Elements page doorway button.
- `app.js` includes `periodic` in hash/view routing.
- `styles.css` adds placeholder layout styling.

## Verification

- `node --check app.js` passed.
- `node ATLAS_HEALTH_CHECK.js` passed: 109 pass / 0 warn / 0 fail.
- Health check now counts 14 views while preserving the deliberate top-level realm structure.

## Builder Recommendation

Proceed to BodaLantern review as a parked-but-visible future room.

Builder agrees the safest next build packet is a small Periodic Table V1 pilot centered on Quartz / Si / O rather than a full 118-element encyclopedia. Recommended V1 scope:

- standard periodic table layout first;
- brightfield tile styling;
- element detail panel;
- formula chips;
- Quartz bridge using `SiO2`;
- highlight Silicon and Oxygen from the Quartz profile;
- reverse links from Silicon/Oxygen back to Quartz and related minerals;
- source-labeled chemistry only;
- explicit boundary between chemical elements and symbolic Five Elements.

Alternative periodic layouts should remain parked until the standard layout and one mineral-formula bridge are healthy.
