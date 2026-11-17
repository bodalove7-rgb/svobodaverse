# Requested follow-up: meridian and point alignment

Boda reports pathways and acupuncture point markers visibly outside the body from certain angles and zoom levels. Audit the exact latest deployed source of the existing owner-private Brightfield Meridian Explorer. Preserve owner-only access.

Site: https://brightfield-meridian-explorer-boda.bodalove7.chatgpt.site
Project: appgprj_6acefb0513f48191b274646f96dbdc7b

## Scope

Check all twelve principal channels bilaterally, Ren/Du, surface branches and marker/source/transfer placements. Assess full-body, regional and hand/foot/head close-up zooms; front, back, left/right, oblique, elevated and low camera angles. Include skin, muscles, skeleton and combined layers, plus surface-clarity / natural-occlusion / see-through modes and the new geometric sections.

Separate anatomy registration from traditional TCM pathway content and clinical point localization. The app's authored coordinates are approximate; it must not be certified as clinically calibrated from visual inspection alone. Internal dashed overviews are intentionally schematic and should be evaluated separately from surface routes.

## Evidence

1. Read public/atlas-data.js authored anchors, viewer.js projectToSurface/registerPoints, and meridian-layer.js prepare/routeCache/segmentFacing. Measure marker and sampled-route distance to the reference skin; report millimeter-scale distributions and worst cases. Distinguish the current intentional 3.5 mm marker offset / 3 mm fallback, mesh sphere radius and screen-space halo width from genuine registration failures. Identify failed ray hits, incorrect projection normals, straight chords across anatomy gaps, source seams, branch shortcuts and rear-side visibility leaks.
2. Use a reproducible orbit grid and multiple camera distances / viewport sizes. Check silhouette edge behavior and zoom-dependent apparent floating. Capture representative failures if the supported browser/GPU capability is available. Otherwise state which visual checks are blocked and provide the geometric evidence that can be collected. Never substitute CPU tests for a claimed visual pass.
3. Preserve the distinction between exterior skin-reference points and the newly exposed deep anatomy. Do not shift an acupuncture point onto a deep muscle, vessel or organ merely because that layer is shown.
4. Report channel, point/segment, body side, camera angle, zoom, visibility mode, measured error, likely cause and a reproducible example for each important failure. Prioritize fixes and propose a small set of quantitative regression checks.

Deliver a candid audit report in the conversation. This task requests an audit; do not silently certify exactness or publish an unreviewed anatomical rewrite. Harmony is never broken.
