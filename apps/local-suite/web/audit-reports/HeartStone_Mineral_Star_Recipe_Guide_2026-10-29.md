# HeartStone mineral-star visual recipe ·2026-10-29

Captured from Boda’s live2D HeartStone Body in Edge. This is an appearance reference,not anatomical placement.

## Reproduce the source first

- Pearl core `#fffdf4`.
- Normal radius2.3–4.0 source units,deterministically hashed from mineral ID; selected5.8.
- First mineral hue rims the core at1.4 units;selected rim3.
- Second mineral hue forms a round-capped1-unit cross,extending±2.4×radius.
- Core CSS filters: `drop-shadow(0 0 3px #fff) drop-shadow(0 0 7px PRIMARY) drop-shadow(0 0 12px SECONDARY)`.
- Cross filter: `drop-shadow(0 0 5px PRIMARY)`.
- Selected core uses6/14/24px shadows.
- Animate the whole star with ease-in-out;6.6s normal,2.8s selected/hover/focus;index stagger−0.07s.

| Phase | Opacity | Brightness | Saturation |
|---|---:|---:|---:|
|0% |0.28 |0.90 |1.10 |
|46% |1.00 |1.42 |1.75 |
|72% |0.56 |1.08 |1.35 |
|100% |0.28 |0.90 |1.10 |

Preserve the ordered shadow chain. It differs from a single blur. Hue pairs come from the existing400-mineral catalog,not newly assigned ray colors. The full400-record capture is in the accompanying JSON and update records.

## Compare live

Install0.11.0,then Home → bottom → Svobodaverse Test Page. A reuses the exact SVG star recipe on synthetic lines. B changes its shape/light controls. C is an optional3D raster/shader candidate and needs actual Edge/GPU approval.

Use46% frozen phase at≈1.450931 screen pixels per source unit to compare the bright crest. Then play the staggered field. Test source-dark,pale,white and black backgrounds. The simple translucent strip is not the actual2D body;context and overlap affect perceived vibrancy.

| Preset | Core size | Glow | Cross | Rim | Brightness | Saturation | Twinkle depth | Seconds |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Source match |1.00 |1.00 |1.00 |1.4 |1.00 |1.00 |1.00 |6.6 |
| Compact anatomy point |0.80 |0.65 |0.45 |1.4 |1.00 |1.00 |0.65 |9.0 |
| Radiant pinpoint |0.90 |1.35 |0.75 |1.6 |1.08 |1.12 |0.80 |8.0 |

These are test alternatives,not approved production defaults. Save/export Boda’s preferred recipe and note. The source Body and Memory Hearth are not restyled.

## Translate to3D only after comparison

Keep the actual registered anchor fixed. Represent the luminous core/rim/cross/halo separately from the anchor and picking radius. Preserve skin-depth,normal-facing,occlusion and section behavior. Use the existing renderer,shared textures/instances and demand-frame lifecycle. Do not make rear markers always visible merely to preserve glow. Keep canonical channel colors distinct from optional mineral hue trials. Dense hand/foot/head views need explicit visual review.

Brightfield Visual supplies subject clarity;Bright and Radiant Svobodaverse/Image Resonance supplies White-Fire origin and balanced spectral context;Svobodavibrancy supplies paired hue/chroma/edge glow. Readable text,factual geometry and existing mappings remain protected.

Harmony is never broken.
