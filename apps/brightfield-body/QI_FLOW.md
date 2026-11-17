# Qi stream controls

The original serial flow remains the default. The main-view **All twelve qi streams** checkbox turns on the twelve principal channels and starts parallel playback. The **Qi streams · sequence & all twelve** panel in Controls contains the shared count, tempo, color, play/pause and restart controls. Counts are 1–10 for each main surface pathway on each anatomical side: 24–240 scheduled particles when all twelve are visible. Channel and Five Element filters can then isolate a subset. Ren/Du remain outside the twelve-channel mode.

The existing route order supplies direction: LU/HT/PC generally descend chest-to-hand; LI/SI/TE ascend hand-to-head; ST/BL/GB descend head-to-foot; SP/KI/LR ascend foot-to-torso. The simulation does not reorder authored points. Branches, transfer overviews and dashed internal connections remain separate from the main animated pathway. Unresolved spans and the normal surface/section visibility rules still withhold particles; no free-space bridge is fabricated. Particles restart at each channel's beginning after its end. This is an illustrative parallel-loop view of the traditional sequence, not a conserved current flowing through one literal anatomical wire.

Shared tempo is 1–120 seconds per channel traversal. Each channel has an independent 0.1×–4× speed multiplier and an optional count override. Zero in the profile means 'use shared count'; the UI names it accordingly. Clock phases accumulate separately so a speed change does not jump backward at another channel's wrap. Pause/resume preserves phase; restart resets it. The guided camera and seek control use the selected channel's phase in parallel mode.

Meridian-color mode uses the existing Brightfield Five Element/yin-yang palette; pearl light remains an option. Existing ball-size and brightness controls continue to apply. Colors use shared cached textures. A bounded sprite pool retains up to 240 objects per viewer; particles are not created/disposed every frame. Binary arc-length lookup replaces a repeated linear scan. Density/speed edits do not rebuild the line geometry. Dynamic orb positions do not enter the static occlusion cache.

## Personal study profiles

The editable **Excess · my input** preset uses eight balls at 2× speed. **Deficiency · my input** uses one at 0.25×. **Unspecified** restores shared count and 1× speed. These are visual design choices, not an assessment, measured qi state, diagnosis, or treatment recommendation. They are not inferred from journal text. Explicit counts/speeds can be changed after applying a preset.

Local view preferences and saved study views include the new settings. Saved views also retain the twelve parallel phases and restore paused. Old saved views receive default stream settings. Input values and imported settings are bounded and restricted to known identifiers.

## Future First Breath / Svobodasearch / Heartstone integration

A validated browser-side API is available; no external services, accounts or journal data are connected by this change. Integration code can explicitly submit study inputs rather than inventing diagnostic interpretations. By default, applying a profile pauses playback. Pass `{play:true}` only when the integration intends to start it.

```js
Brightfield.setQiFlowProfile({
  mode: 'all',
  colorMode: 'meridian',
  count: 1,
  seconds: 40,
  channels: {
    LU: {count: 8, speed: 2, study: 'excess'},
    BL: {count: 1, speed: 0.25, study: 'deficiency'}
  }
}, {play: true});

const profile = Brightfield.getQiFlowProfile();
```

Partial profile updates retain unspecified channels and global settings. Supported channel identifiers are LU, LI, ST, SP, HT, SI, BL, KI, PC, TE, GB and LR. Supported study labels are unspecified, excess, deficiency and custom. Unknown channels are ignored; unsafe/nonfinite values receive bounded defaults. The labels document the caller's personal study input, not a clinical conclusion.

## Validation

`npm run test:qi` uses the actual decoded reference skin, registered points and prepared routes to check all 24 main tracks, their overall ascending/descending directions, 240 maximum particles, per-channel counts, separate clocks, clipping/gap withholding, serial compatibility, palette selection and sprite/texture reuse. It measures positioning/CPU-occlusion work separately from GPU output. DOM interaction checks exercise both mode toggles, repeated loops without channel switching, independent multipliers, presets, profile application, saved-view restoration and the original Lung-to-Large-Intestine progression.

The managed browser preview verified the controls, shared density and all-twelve status, but its WebGL context is unavailable. No rendered 3D animation, GPU FPS or maximum-density visual pass is claimed for this update. The earlier intermittent blank-canvas stress fault remains pending device verification; version 15's redraw/recovery controls remain available.
