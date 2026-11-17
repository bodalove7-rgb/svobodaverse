# Independent study, mudras and crystal cord

Baseline: private version 16, commit 54eafb72765e75ed9bd83e201e43bf4d553ee80c.

Main-body selections copy once into the study viewer. Study point/structure selections, region and side controls, camera tours, seeking and qi playback have their own selection and clock. Main qi and ordinary main movement no longer animate or pose the detail viewer. Copy main view and send study point are explicit actions. Study can animate its selected channel or all twelve; the latter uses independent channel phases. Appearance settings remain shared. Selecting an anatomical structure in study pins its local layer configuration until another main selection or explicit copy. Previous camera controls are retained.

The mudra suite contains 18 selected yoga and Buddhist hand gestures. It is not a canonical complete list: traditions count and classify mudras differently, and classical yoga also uses the word for practices beyond hand forms. Cards document the named gesture, source tradition, anatomical inspection, pose compatibility and limitations. Body overlays preserve the trunk and legs, while choosing usual arm arrangements deliberately changes the arms. Load-bearing/contact-dependent poses reject these overlays and offer an independent hand preview. All meridian points and routes use the existing skin binding; no manual point relocation was introduced. Lotus and lotus-with-prayer are approximate posture studies.

Independent hand previews use their own skin-visible layers. Main anatomy layers are retained. Hand orientation uses a frame derived from the actual finger/metacarpal landmarks rather than assuming that the model hand lies in world XYZ. A regression check requires prayer fingers to point upward.

The thumb fit combines existing fine-joint flexion with a geometric CMC opposition swivel. Bone lengths are preserved; this is not a validated saddle-joint or soft-tissue contact model. The reported endpoint distances are between authored distal bone endpoints, not skin-contact measurements. Multi-finger Prana retains small residual gaps. Paired-hand alignment and wrist orientation need human visual judgment. The suite does not infer therapeutic meridian activation or map Indic elements automatically to Wu Xing.

Crystal cord controls are off by default and animate only the main viewer. Thickness, brightness, gentle pulse, tempo, root extension, hand/foot branches, an optional Heart-to-Lung entry diagram, five-point star/apex, figure eight, three paired rings, palm circle, foot envelope and outer circles are separately selectable. An optional synchronization switch uses the Lung channel clock while main qi is playing. Otherwise the light has its own cycle tempo. Three colored tours use a fixed shared buffer of at most 360 particles (12 channel colors × 10 particles × 3 tours). Core channel animation remains separately bounded at 240 particles. No new anatomical tubes are claimed. Ring and star geometry follows pose-dependent symbolic anchors; it may overlap in folded or prayer poses.

Seven chakra glyphs now offer original procedural lotus diagrams or the prior luminous orbs. Sourced petal counts are 4, 6, 10, 12, 16, 96 and 972, plus 8 for the secondary heart. Crown texture draws nine rings of 108 petals; brow draws two rings of 48. These are texture diagrams inspired by the supplied images, not scans or exact reproductions. Existing editable wheel colors and ray labels remain separate from chakra numbering. The document's secret heart/hands/feet numbering is explained in new index entries.

## Primary teaching and gesture sources

Reviewed 24 October 2026. Religious sources document their traditions, not scientific validation.

- Summit Lighthouse, I AM Presence: https://summitlighthouse.org/i-am-presence/
- Djwal Kul, Pearls of Wisdom 17:44, 3 November 1974: petal/color table and concentric light rings. https://pearls.tsl.org/1974pows/741103DK.html
- Djwal Kul, Pearls of Wisdom 17:47, 24 November 1974: figure-eight crossing at heart, base and crown. https://pearls.tsl.org/1974pows/741124DK.html
- Mighty Cosmos, Pearls of Wisdom 46:19, 11 May 2003, including editor notes: hands, feet, near-thymus/secondary-heart focus. https://pearls.tsl.org/2003pows/pw030511cs.html
- Summit Lighthouse, Heart Chakra Meditation: https://summitlighthouse.org/heart-chakra-meditation-djwal-kul/
- Jogye Order, Buddhist English excerpt on mudras and regional variants: https://jokb.org/bbs/board.php?bo_table=1020&page=2&wr_id=20
- Dharma Drum Mountain, symbolic Buddhist mudras: https://ddm.dharmadrum.org/content/printpage.aspx?sn=793&type=news
- Himalayan Institute, Swami Rama on Jnana: https://himalayaninstitute.org/online/bandhas-and-mudras/
- Arhanta Yoga, hand gesture descriptions: https://www.arhantayoga.org/blog/complete-guide-to-mudras-and-benefits/
- Gayatri Pariwar, Prana and Varuna hand forms: https://www.awgp.org/en/literature/akhandjyoti/2003/Mar_Apr/v1.YogaMudras
- Yoga Vidya Gurukul, Bhairava: https://www.yogapoint.com/mudras/bhairavi-mudra.aspx
- Indian Yoga Association, low lunge with Anjali: https://yogavani.info/2024/03/23/anjaneyasana-anjali-mudra-crescent-low-lunge-pose-prayer-hands/
- Yoga Flow with Kim, teacher demonstration of Warrior I with lotus hands: https://learn.yoga.org/videos/ahimsa-yoga-non-harmining-asana-mantra-mudra-practice-yoga-j6hvwsvwzyu
- Divine Life Society, Padmasana: https://www.sivanandaonline.org/?cmd=displaysection&section_id=1247

The supplied DOCX and two images were reviewed locally. Public excerpts were used for specific book teachings; the full copyrighted book and internal plates were not available. The cover alone does not establish precise internal circle-pair construction. Heart-to-Lung links, twelve meridian colors through the cord, star edge order, ring pairs, dimensions and timing are Boda's original visual study design.

## Verification

- DOM app tests: independent point/region selection; main selection copying; main playback leaves detail phase unchanged; old and new saved preferences; existing twelve-stream mode.
- Studio scene tests: main-only movement, 18 controls and complete index registration; bounded 360-particle light pool; line geometry reuse; star and figure-eight topology; source distinctions; off/reset and saved settings.
- Kinematic tests: all 18 gestures preserve rigid bone lengths and finite transforms; supported overlays, support-pose exclusions, neutral gesture reset and lotus prayer.
- Actual decoded reference-skin tests cover original movement/joint cases, new lotus poses and all 18 hand gestures, including bilateral point/sample attachment and route-chord withholding. A caught neutral-pose mudra bypass was corrected so continuity guards also apply in reference standing with a hand overlay.
- Contrast checks cover both study fields/full-screen states and new cards/panels. A light-card text conflict found during review was corrected.
- Live Edge review is recorded separately in the delivered audit, including explicit coverage limits. CPU geometry checks are not a GPU visual pass. No finite audit can exhaust all continuous joint, camera and slider combinations or certify clinical/cun accuracy.
