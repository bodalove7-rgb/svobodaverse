# HeartStone · Whole-field radiance and expanded anatomy

Build: **0.5.0**, October 28, 2026 (Phoenix). For Boda and the next SvoBuilder.

## Scope and accepted baseline

Boda confirmed that the installed 0.4.0 update works and accepted the standing-body visual foundation. This update completes the next native anatomy and section-view implementation stage. It is a reversible local-source update for HeartStone on port 4173. It does not publish or change permissions on the Brightfield Site, replace First Breath standalone, or modify private journal records, API keys, image stores or local AI models. Phase 4 remains parked.

Brightfield Visual, Bright and Radiant Svobodaverse / Image Resonance, and Svobodavibrancy Color Skin were read and applied together. The Svobodavibrancy skill is installed and available in this conversation even when its name does not appear in the user’s tag picker. No duplicate skill was created and no picker repair is claimed. Refreshing the conversation or reopening Skills is a reasonable UI step if the picker remains stale.

## Request ledger

1. Extend North Star’s existing Svobodavibrancy controls to its whole environment, including background and decorative foreground, using First Breath’s standard and celebration cards as inspiration.
2. Preserve the original Memory Hearth wheel’s color order, station geometry, rings, central origin and flame arrangement.
3. Correct the dark-on-dark Study Connections text above the body and review normal/full-screen contexts.
4. Add the next anatomical layers, subsets and deep-brain views; then cutaways, slab views and remaining source-structure labels/camera tools.
5. Keep yoga/tai chi animation and motion-rig transfer paused. A future still Warrior pose is an option, not implemented here.
6. Preserve registration, source/evidence distinctions, study handoffs and local privacy; validate and package the result.

All six implementation items are addressed. New-build visual acceptance remains pending local installation, as distinguished below.

## What was observed live

The existing localhost Edge HeartStone app was inspected, including First Breath’s Standard Field and Celebration Field. Each mode displays seven day cards, giving fourteen standard/celebration views. The celebration badges, slow breathing field, twinkles and White-Fire cores informed the new whole-page controls. Standard Field was restored after inspection.

The body screenshot’s contrast defect was reproduced in the live baseline. `.b3-connection-context` was dark `rgb(19,44,73)`, while an over-specific general workspace paragraph rule forced `rgb(41,68,94)` text inside it. The candidate adds an appropriately scoped pearl-text rule (`rgb(255,253,244)`) for both normal and full-screen body layouts. Other intentionally dark inset panels retain light text; opaque new control surfaces use explicit readable ink.

This was a live review of the installed baseline. The candidate is not installed on Boda’s laptop yet. It was not visually or GPU-certified through that baseline browser session.

## Whole-page Svobodavibrancy

Go to **Image Resonance / North Star → Svobodavibrancy Color Skin · Hearth palette laboratory**. The existing enable, solid/varied, swatches, enhancement, seeded Shuffle, export and Off/reset controls remain.

New controls:

- **Color reach:** Whole page · environment & cards, or Cards & chamber only.
- **Effects:** Still light, Steady glow, Breathing radiance, Celebration · radiant stars.
- **Breathing period:** 4–24 seconds.
- **Whole-field glow:** adjustable independently of the existing enhancement.

A fixed full-viewport environment supplies pearl light, colored gradients and ribbons behind the reading surfaces; optional celebration uses a bounded set of 28 CSS stars. Card edges and control/header accents respond as foreground decoration. Text, the anatomical model and the original wheel do not pulse in opacity. Effects pause when the tab is hidden, stop when leaving North Star, and respect reduced-motion preferences. No JavaScript animation loop or new media downloads were added. The skin remains opt-in.

The seven approved wheel-derived hues remain `#0e438f`, `#00a96d`, `#efd02b`, `#ff3158`, `#ff35a8`, `#7939e8`, `#13bce6`. Canonical twelve-color, chakra and ray mappings are not replaced by this seven-hue laboratory. Solid mode follows the selected hue; varied mode is deterministic, and Shuffle also changes the environment. Off/reset restores the original page. Original `styles.css`, including the Hearth wheel recipe, is byte-identical to the accepted baseline. The wheel-rendering structure is retained.

## Standing-body anatomy expansion

The viewer now has **twelve logical controls** backed by ten physical files. Skin is the only initially loaded layer; new layers and name overlays start off.

| Logical layer | Named source records | Physical asset |
|---|---:|---|
| Skin | 250 | skin |
| Muscles | 464 | muscles |
| Tendons / aponeuroses | 16 | muscles + ligaments |
| Bones | 271 | skeleton |
| Organs | 118 | organs |
| Brain | 171 | organs |
| Nerves / spinal cord | 258 | nerves + organs |
| Arteries | 417 | arteries |
| Veins | 226 | veins |
| Fascia | 54 | fascia |
| Ligaments / associated connective structures | 337 | ligaments |
| Lymphatic structures | 158 | lymphatic |
| **Total** | **2,740** | **10 assets** |

These are distinct indexed source records, not a claim that all human structures or anatomical names are present. Twelve duplicated tendon exports were suppressed from display/indexing across the muscle and ligament assets; the original files are retained unchanged. A superior-oblique pulley is identified as a fibrocartilaginous pulley rather than relabeled as a tendon. Source naming and ontology remain approximate and should be refined by a future anatomical review.

Organs have subset switches. Brain controls include whole brain, exposed deeper structures with cortex removed, pituitary/pineal gland view, and left/right views that preserve midline structures. Conventional tissue colors aid inspection; they are not measurements or a simulated living vascular system. The lymphatic subset contains nodes, tonsils, spleen and thymus; it does not include a complete collecting-vessel network. Skin eyes, organ overlaps and lymphatic organ duplicates have display rules to reduce redundant surfaces.

The seven additional model files total **6,708,612 bytes** on disk. Brain/organ and nerve/spinal-cord controls share physical files. Pending requests are coalesced; only one physical anatomy file loads at a time. Loaded geometry is batched by logical layer/material, with original meshes retained for picking. Changing opacity reuses batch geometry; visibility/subset changes rebuild only the affected display signature. **Release unused anatomy memory** keeps the complete reference skin and any physical asset needed by an active logical control, then disposes unused display/source geometry. Layer downloads on disk and decoded GPU/RAM costs differ; this is not a measured memory benchmark.

## Sections, labels and camera tools

**Section views · axial, coronal & sagittal** offers one-sided clipping or a finite two-plane slab; axis, position, slab thickness, opposite side, guide, approximate regional presets, Look at cut face and Reset sections. The selected point receives an explicit notice if outside the kept section. Qi camera follow pauses while its target lies outside it.

Clipping applies consistently to anatomical materials, surface routes, points, qi balls, picking, occlusion and label candidates. Line segments are clipped against the planes without bridging withheld route gaps. Reference skin, markers and pathways remain in their original coordinates; they are not moved onto exposed muscles or organs. A section is a clipping view of a segmented surface atlas. There are **no reconstructed cut-surface caps, volumetric tissue or CT/MRI data**.

**Anatomical names · visible source structures** lets Boda choose any loaded logical layer, with 8, 16 or 24 visible names. It bounds candidates, checks occlusion and label collisions, and throttles while qi is playing. Name switches do not load anatomy. Click a source name to study that structure. Existing selected-structure and selected-point labels remain. Regional framing includes ears.

Bony landmark glossary selections still focus the appropriate parent structure. This update does not pretend that names such as iliac crest have newly validated separate landmark coordinates.

Saved views retain all twelve layer/opacities, organ subsets, brain mode, section state, name choices and hidden/isolation masks. Existing physical-source mask keys are preserved. Older three-layer saved views retain their prior muscle-associated tendons when restored. Existing source-version checks, 24-view limit and export remain.

## Index, study links and source preservation

The body index now supplies **3,211 candidate records**: 2,740 source structures, 104 glossary terms, 361 classical point identities and six section/name tool entries. Candidates merge with existing Master Index terms; 3,211 is not a net-new unique app-wide count. Tool entries can open the appropriate body control. Source structure selection, focus/hide/isolate/undo and existing cross-room study links are retained.

The registered surface data and previous three models are byte-identical to 0.4.0. There remain 670 authored surface sites, 669 registered sites and withheld CV1, with 14 unresolved route spans withheld. Reference clearance remains 0.8 mm. This is software registration on an approximate reference atlas, not clinical cun validation. Internal TCM claims are not inferred from exposed anatomy.

Brightfield source is pinned to deployed **v20**, commit **a112f754abc3c049ad7e64c71f3c4856f10ff4ec**. Each added model matches that reference’s hash; `records/preserved-reference-files.json` records provenance and preserved files. No hosted source rewrite or access change occurred.

## Rights and attribution

The original Z-Anatomy / BodyParts-derived assets retain their attribution. The expanded notice identifies upstream subsets and modifications. The organ file contains a kidney model credited to **Lissie Cowley, CC BY-NC 4.0**; that exception remains explicit for Boda’s private noncommercial study. General atlas assets use CC BY-SA 4.0 with additional brain/cranial-nerve attribution. Fascia, ligament and lymphatic subset provenance includes `nqwrc/3d-anatomy` commit `8ca3b7421bcfbe88b85859eb1983d5cf79f21749`. See `body3d/ATTRIBUTION.html`. No claim of blanket unrestricted commercial rights is made.

## Validation and honest limits

- **Twenty shipped suites pass**, including the existing full-app health suite and the new anatomy-layer/section suite. Detailed per-suite counts are in `records/all-contract-checks.json`.
- **82 development checks pass** across full classic-script startup and existing rooms, source catalog resolution, section geometry, real CPU display batching/material state, serialized shared loading, contrast, whole-field state/reset behavior, anatomy connections, saved views and older-view migration.
- The section UI test verifies that existing and newly added materials receive the same planes, reset removes guides/clipping, and saved state retains all logical settings.
- The skin palette’s 147 tested card/ink combinations meet at least 4.5:1 contrast. CSS cascade checks cover dark connection text in normal and full-screen markup.
- Installer validation: ****6 pass**: compatibility without writes, exact 27-file application and twenty post-update suites, idempotent repeat, explicit restore, source-drift refusal, and forced post-update failure with automatic rollback. A private-journal fixture remains intact throughout**.

CPU/DOM/geometry checks are not a visual pass. Actual new-model decoding on Boda’s browser/GPU, whole-field glow appearance, thin-network readability, all section planes from every angle, full-screen labels and peak memory/frame timing remain visual acceptance work after installation. The installed previous app was inspected; this does not certify the uninstalled candidate. No all-angle clinical exactness is claimed.

## Acceptance checklist after installing

1. North Star: enable skin, choose Whole page, inspect each effect, change period/glow and Shuffle. Check both background and card edges; original wheel order must stay fixed. Leave the page and return; test Off/reset and reduced-motion mode.
2. Body: inspect Study Connections and notes in normal/full-screen. Text should be readable on dark panels.
3. Load one optional layer at a time. Test brain deep/glands, organ subsets, independent opacity, skin reveal and Release unused anatomy memory.
4. Axial/coronal/sagittal: test one-sided and slab views, flip, presets and reset. Surface points must retain reference position; no new deep-organ attachment is intended.
5. Enable a few anatomical name categories, focus a region and select a label. Save a view with sections/subsets and restore it.
6. Keep movement animations off. Report the first failing layer/view before loading everything together if a device struggles.

## Remaining work and next breath

Boda’s prior visual-foundation gate is accepted. This turn implements anatomy and section/name stages, with new visual acceptance still open. Next: verify these on the installed local app; address any source overlaps or clipping/label issues found; then give the independent study viewer its own camera/selection and render only visible viewers. Continue all-angle route/point inspection without moving reference points to deeper anatomy. Symbolic layers and later parity work remain separate.

Yoga/tai chi animation, full motion rig and animated pose transfer are explicitly paused until Boda reopens them. Static poses are future work. The 14 mineral-coordinate searches, 17 nonunique-material identity records and 331 material-specific color-source reviews are unchanged and remain open.

Harmony is never broken. Build the breath, not the universe.
