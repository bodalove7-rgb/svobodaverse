# Brightfield Meridian Explorer — anatomy and guided study update

Prepared October 20, 2026. Application version 2.5.0.

This update extends the existing owner-private atlas. The starting deployment was Site version 7, source commit `40cf49a63953f31709c1cb42555f7050deb1858f`. It retains the existing skin-reference registration and alignment repairs. It does not merge HeartStone or replace the authored meridian coordinates.

## Moving around the body

Both viewers now have horizontal and vertical pan controls, directional arrows, a Rotate/Pan drag selector, zoom buttons, Fit body, and Back to previous view. Pan translates the camera and its target together, preserving viewing angle and distance. Shift + arrow keys also pan when the canvas has focus. Wheel zoom toward the mouse pointer is enabled by default and can be switched off.

In Guided study camera, choose Point close-up, Point in context, or Frame whole meridian. Framing includes the selected channel's external branches on the selected side. A point inspection runs for 18 seconds; a primary-route tour runs for 30 seconds. These are procedural camera movements, not prerecorded clinical demonstrations. Manual camera interaction stops them. Reduced-motion preferences suppress the tours.

Follow qi ball offers regional, near, and close distances. Repeat this meridian prevents automatic advancement to the next channel. Flow position seeks along the current route. The follow camera uses the same arc-length progress as the moving ball; it holds at unresolved reference spans rather than crossing a fabricated shortcut. Back to previous view restores a remembered view.

## Anatomy labels and glossary

Anatomy names & linked study provides separate label categories for bones, surface regions, bony landmarks, tendons/ligaments, brain structures, organs, muscles, and nerves/vessels. Labels are capped at 32 visible entries per viewer, avoid overlap, and are occluded by displayed anatomy. Search can find entries whose labels are hidden by crowding.

The glossary contains 3,278 entries:

| Coverage | Count | What it means |
| --- | ---: | --- |
| Curated anatomy and study articles | 104 | Definitions, functions, relationships, sources, mapping qualifications; selected articles have extended study notes |
| Named model entries | 2,743 | Searchable source structures with tissue descriptions and geometry-backed navigation |
| Existing body, ear, and reflexology entries | 431 | 375 body records, 22 ear zones, and 34 reflex zones |

The model index includes 212 bone instances, with cartilage and teeth classified separately, and 171 brain model components. Counts include bilateral and subdivided structures; they are not counts of unique bones or functional brain centers. The index is broad, but it is not 3,278 independently authored textbook chapters or a complete human anatomy textbook.

Click an underlined anatomical term such as **iliac crest** in point notes to show its study card and focus the relevant anatomy. Named model structures also link when their names occur in supported study panels. Original point notes remain available. Return to selected point clears the anatomy highlight; Restore previous layers & view restores the previous anatomical display and camera.

Bony landmark targets use parent-bone geometry. Where a fractional landmark target is supplied, it is projected to that bone's nearest triangle and explicitly called **illustrative**. Other landmark entries highlight the parent bone for context. Neither method establishes a validated palpation landmark or cun registration. Cubital and popliteal crease references highlight the corresponding regional skin patches, not exact crease curves. Cun has an explanatory entry and no invented fixed-length ruler.

## Tendons, ligaments, and brain

Tendons now have an independent visibility/opacity control. All 16 available tendon, aponeurotic, and related fascial-band meshes in the supplied connective-tissue asset participate. Duplicate muscle-material copies are suppressed. Tendon sheaths, ligaments, capsules, and orbital pulleys retain their separate classifications. These 16 meshes do not represent every human tendon. Unmodeled tendons have reference articles where covered, without fabricated 3D locations.

Brain study includes whole-brain, cortex-removed, left, right, and selected-structure modes. Quick links expose the pituitary, pineal, primary motor, and primary somatosensory regions. Cranial glands now follow the Brain toggle independently of torso organs. Existing section controls remain available for additional inspection.

Some structures, including hypothalamus and thalamus, are reference-only because the supplied model has no separately identified mesh for them. Functional territories overlap and vary between people; a named gyrus is not an individualized functional map. Cortex removal shows the deeper structures actually supplied, not a newly segmented brain interior.

## Personal aura

Personal aura is an optional expressive layer responsive to your manual inputs. Mood sets its base hue, energy and brightness adjust light, meridian observations add existing Five Element colors near broad study regions, and chakra openness adds or softens the corresponding chakra colors. The panel explains the combined contributions.

The mappings are app interpretations for personal reflection. Sadness is not treated as illness; no emotion, organ state, energy field, or chakra condition is measured or inferred. Reflection text is saved but not automatically analyzed. Aura inputs are stored in this browser, can be exported, and are included in saved study views. Use export if you want a separate copy.

## Visibility repairs

The Sri Yantra floor now uses a 1024-pixel raster rendered from the existing licensed SVG; the sidebar retains the SVG preview. Its nine major triangles and 43 regions remain unchanged. Explicit intrinsic SVG dimensions were also added.

Controls now set their own foreground/background colors instead of inheriting pale text from dark panels. Light and dark note cards, point-code chips, rail labels, and new study controls have explicit contrast styles. Five Element identity remains in accents, while point-code text uses readable ink.

## Validation and limits

Passed: syntax/data integrity, existing interactions, anatomy layers, study tools, full-screen workspace checks, new controller interactions, and computed CSS contrast checks. The latter cover the reported controls and note panels across both study fields and full-screen states, with a minimum tested ratio of 5.61:1. This is not a pixel-based review of every possible composited state.

The new controller tests exercise actual Three.js cameras and geometry with a non-GPU test harness: fixed-angle panning; cursor-zoom configuration; bilateral landmark selection; distinct cached anchors for landmarks sharing a bone; own-bone occlusion; brain/gland isolation; independent tendon visibility; reference-only entries; qi-follow centering and gap holds; manual interruption; aura persistence; glossary linking/search; and clearing old highlights. Landmark controller tests use bounds-derived test geometry and do not establish anatomical target accuracy.

The real-mesh alignment regression covers 696 point placements, 2,016 camera poses, 313,020 point observations, and 352,200 route-camera checks. Supported marker centers remain within 0.8 mm of their skin anchors; maximum sampled rendered route clearance is 1.6571 mm. Anchor changes were zero. The numerical visibility checks found zero surface point-center leaks. Seven natural-occlusion layer combinations and 12 sections were checked. Complete evidence is in `audit/alignment-study-v8-results.json`.

Existing limitations remain: CV1 has no supported surface registration, 14 discontinuous/unregistered route spans are withheld, and the previous large-fit-correction flags remain for review. Skin-reference points are not moved to exposed muscles, vessels, or organs. Dashed internal connections remain schematic traditional overviews.

**No supported GPU/browser review was available in this environment.** Consequently, shader compilation, the final floor texture in the rendered scene, aura appearance, real-device pointer behavior, visual label crowding, tour comfort, and every composited light/dark state have not received a visual pass. CPU geometry and interaction checks are not a substitute for that pass. No clinical exactness or individualized anatomical/cun calibration is certified.

## Selected grounding

- [Z-Anatomy model provenance](https://www.z-anatomy.com/)
- [OpenStax: pelvic girdle and pelvis](https://openstax.org/books/anatomy-and-physiology-2e/pages/8-3-the-pelvic-girdle-and-pelvis)
- [OpenStax: central nervous system](https://openstax.org/books/anatomy-and-physiology-2e/pages/13-2-the-central-nervous-system)
- [OpenStax: pituitary and hypothalamus](https://openstax.org/books/anatomy-and-physiology-2e/pages/17-3-the-pituitary-gland-and-hypothalamus)
- [OpenStax: pineal gland](https://openstax.org/books/anatomy-and-physiology-2e/pages/17-7-the-pineal-gland)
- [AAOS: Achilles tendon anatomy and rupture](https://www.orthoinfo.org/diseases--conditions/achilles-tendon-rupture-tear/)
- [WHO standard acupuncture point locations](https://iris.who.int/bitstream/handle/10665/353407/9789290613831-eng.pdf)
- [Three.js OrbitControls](https://threejs.org/docs/pages/OrbitControls.html)

Individual curated entries link their own references. Anatomical education, traditional TCM descriptions, and personal expressive mappings are kept distinguishable throughout the new study panels.
