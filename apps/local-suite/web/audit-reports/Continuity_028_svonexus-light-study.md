# SvoNexus light study — HeartStone home 0.28

## Evidence and scope

Reviewed the actual cosmic video `resonance-build/assets/svonexus-cosmic-seal.mp4` (1280 × 720, 30 fps, 8.011 seconds), its poster, and matching `svonexus-home-trial.webp`. The blue-sky quartz video is a separate archive item, not this style reference. Inspected current `public/resonance-home.css`, `navigation-health.css`, `connected-globe.css`, and `home-navigation.js`.

Applied all four requested skills and their relevant interactive-light, Hearth recipe, realm-composition, and journey/study references. This is a bounded home-page visual trial. Preserve registered 12-ray/category placements, the existing globe color order, protected Pulse identities, legible text, and user control. Atmospheric styling must not recolor source anatomy, mineral photographs, or factual wheels.

## Exact Rainbow Globe regression

The cosmic profile has this higher-specificity declaration in `resonance-home.css`:

```css
#home[data-home-profile=cosmic] .hn-globe {
  background:
    radial-gradient(circle at 50% 50%,#fffce724,transparent 25%),
    radial-gradient(circle at 50% 50%,#7939e837,#11203d);
}
```

The `background` shorthand replaces every original background layer, including the conic rainbow from `navigation-health.css`. This is why the embedded globe becomes indigo.

Fullscreen is not rendering a different globe: `fullscreen()` in `home-navigation.js` moves the same host into a dialog appended to `document.body`. It no longer descends from `#home[data-home-profile=cosmic]`, so that override stops matching and the rainbow returns.

**Smallest correct repair:** remove only that cosmic-profile background declaration. Preserve the existing `.hn-globe` rainbow, geometry, and registered destination colors. Add any new halo with `box-shadow`, `border`, or an isolated pseudo-element. Do not replace the globe gradient with a newly invented ray order. The separate `.cg-scene` connected-globe gradient is not the cause.

## What the reference actually looks like

| Layer | Observed character | Practical translation |
|---|---|---|
| Page frame in the trial snapshot | Warm ivory with pale lavender edges; very generous empty space; dark violet title and a gold entry button | Keep a bright, quiet frame available. The quality comes partly from contrast between the calm page and the luminous art |
| Cosmic artwork | Indigo/periwinkle space confined to a rounded 16:9 jewel; broad soft lavender shadow | Treat cosmic depth as a local stage or optional home profile, not as an unscoped app-wide filter |
| White-fire origin | Very bright pearl-white convergence at the heart; gold upper strand; blue left and rose right braided flame | Use white cores with colored light outside them. Do not make every bright object solid yellow |
| Crystal | Transparent polygonal volume; very fine white/pale-gold edge lines; blue and pink translucent facets; stars remain visible through it | Separate sharp SVG facet strokes, low-opacity facet fills, and a blurred copy of the geometry |
| Rings | Thin pale-gold/white concentric lines; small stationary point lights; occasional long cross flares | Use fine 0.8–1.4 px visible strokes at a 500 px stage, not thick opaque gold bands |
| Petals/outer glow | Lavender, violet, faint pink; translucent forms broader than the ring strokes | Keep large atmospheric shapes low-opacity so the white center and navigational controls remain distinct |
| Stars | Many tiny dim white points; a few larger pearl/gold crosses; irregular brightness | Vary size, phase, duration and maximum opacity deterministically; keep identity/count stable |
| Typography | Dark crisp title on pale page; no multicolor text glow; sparse gold eyebrow | Stable text surfaces and restrained title bloom; no blur/filter on text or controls |

Color structure is not an even rainbow wash: white holds the center, gold supplies fine structure and the upper flame, blue/cyan lives to the left, rose/pink to the right, lavender/violet surrounds both. The existing navigation globe should retain its own full-spectrum color identity.

### Recommended glow stack

These are implementation starting values derived from visual inspection, not measurements of physical light. Let `D` be the artwork/globe diameter:

1. **Core:** crisp pearl-white edge or point; radius/width about 0.15–0.35% D (0.75–1.75 px at D=500 px).
2. **Tight halo:** white/pale-gold glow with blur 0.8–1.6% D; opacity 0.45–0.7.
3. **Color halo:** cyan, rose or violet appropriate to that object; blur 2.5–5% D; opacity 0.18–0.35.
4. **Atmosphere:** very broad lavender/violet radial fill, 9–16% D; opacity 0.07–0.14.

Keep cores sharp over their blurred copies. Low-opacity broad light should not flatten every surface into a hazy white pane. Avoid adding all four halos at full strength to every UI card.

## Motion from the eight-second video

Created a 4 × 4 contact sheet sampled every 0.5 seconds at `svonexus-frames/contact-sheet.jpg`. Also decoded 10 fps at 320 × 180 and sampled Rec.709 luma by radial regions; results are in `svonexus-frames/luminance-samples.json`. These are comparative image values, not calibrated photometry.

- The central white/flame region remains luminous throughout. Its average normalized luma is approximately 0.864–0.890 at half-second samples. It does not disappear between pulses.
- Two conspicuous rim-wave episodes crest at approximately **1.2 s and 4.4 s**. A broad annulus goes from roughly 0.59 baseline to 0.87–0.88. The wave appears to sweep around the ring and then spread outward.
- The outside background reaches its broad maxima later, around **2.5 s and 5.5 s**, consistent with a delayed outward cloud of light.
- The flame gently warps and the peripheral light shifts. The dominant geometry remains recognizable and approximately stationary.
- This source does **not** establish a canonical cardiac lub-dub cadence. Do not label its 3.2-second rim episodes as a measured heartbeat. Boda's earlier Ray Day heartbeat is a separate reference.
- A full rigid revolution of the whole seal was not demonstrated in this eight-second sample. Any added continuous rotation should be described as a new optional motion effect.
- The initial and final frames have similar composition, but perfect pixel-identical loop continuity is not established. Keep the currently approved video rather than re-encoding or changing its playback unnecessarily.

### Scoped CSS/SVG reproduction

Retain the approved video as the exact-quality anchor. For surrounding UI, reproduce its *light grammar*, not a raster screenshot stretched across the page.

- One isolated home-stage pseudo-element can carry lavender haze, with `pointer-events:none` and a clipped boundary.
- SVG crystalline line art can be rendered twice: one sharp stroke, one blurred low-opacity stroke behind it. A third layer can hold translucent blue/rose facets. Declare a small filter region and avoid a single filter on the entire home subtree.
- For a new rim-wave SVG: a faint baseline circle stays visible; a short illuminated dash/orb segment sweeps once, followed by a larger faint ripple. Two episodes per eight-second cycle at approximately 1.2 and 4.4 s resemble this source more closely than synchronized pulsing of every ring.
- Shared controls should use a 1 px white/lavender rim and a restrained two-color outer halo. Their labels should remain solid, unfiltered text.
- Optional low-cost twinkle: 3–7 second varied periods, seeded negative delays, scale roughly 0.8–1.2, opacity from about 0.35 to 0.95. Only a minority should reach bright peaks simultaneously. Reuse the existing mineral IDs and glyph cache; do not create extra mineral records to obtain more sparkles.

Example home-only treatment, with existing background definitions preserved:

```css
#home[data-home-profile="cosmic"] .hn-globe {
  /* Deliberately no background override. */
  border-color: #fffdf4;
  box-shadow:
    inset -18px -15px 45px #04031588,
    0 0 10px #fffdf4b3,
    0 0 28px #13bce65c,
    0 0 54px #b890ff42;
}
#home[data-home-profile="cosmic"] .resonance-seal-card {
  border-color: #e8dcffb3;
  box-shadow:
    0 0 1px 1px #fffdf488,
    0 0 24px #bca0ff40,
    0 18px 44px #15102b55;
}
```

This is a reference recipe only; apply in the real cascade with normal/fullscreen equivalence checked. A halo on the stage must not be positioned over text or consume pointer input.

## Readability, responsiveness, and controls

- Put long reading text on stable opaque or near-opaque surfaces. Background glow may animate; text contrast may not depend on animation.
- Required contrast: normal text 4.5:1, large text 3:1, controls/focus 3:1 against adjacent color.
- At 100%, higher browser zoom, and narrow width, a luminous illustration should shrink or reflow rather than push the next control outside the viewport.
- Keep a visible pause/reduce-motion option and honor `prefers-reduced-motion`. Paused state should retain the full white-core/facet design rather than vanish.
- Pause decorative video/canvas when offscreen or the document is hidden. Cache static stars/facets. Prefer opacity/transform animation over repeated large CSS blur/filter repaint.
- New styling is an optional home profile with reset. Shared-control tokens can be reused later, but app-wide profile changes need their own review.
- If a home-name/date control changes appearance, its actual text and value remain legible and unchanged unless the user requested a content change.

## Suggested next review

1. Restore normal-page/fullscreen rainbow equivalence.
2. Test subtle white-core, lavender-halo edges around the existing approved video, title region and home navigation stage.
3. Compare a quiet bright trial profile and the current cosmic trial profile against the supplied snapshot; do not silently turn the whole app dark.
4. Use four screenshots: desktop normal, fullscreen globe, 200% zoom, and narrow width. Include a reduced-motion frame and check that the video card's minimization does not leave an orphan halo or hit target.

## Source paths

- `/workspace/scratch/7e7caad71637/resonance-build/assets/svonexus-cosmic-seal.mp4`
- `/workspace/scratch/7e7caad71637/resonance-build/assets/svonexus-cosmic-seal-poster.jpg`
- `/workspace/scratch/7e7caad71637/resonance-build/assets/svonexus-home-trial.webp`
- `/workspace/sites/heartstone-resonance/public/resonance-home.css`
- `/workspace/sites/heartstone-resonance/public/navigation-health.css`
- `/workspace/sites/heartstone-resonance/public/home-navigation.js`

No application source was changed by this study.

