# Movement study — elbow gate, wrist and hand handoff

Date: 8 November 2026, America/Phoenix. Role: Researcher. Baseline: private hosted HeartStone version 62, source `a596e6fec7a074e95cb83b1f528dad33a5931cc9`. This is a source review and implementation proposal. It does not accept anatomical landmarks, alter a rig, certify point positions or prescribe exercises.

## Boda's direction and the movement correction

The wrist is a useful next region because it connects directly to the current forearm source and the existing hand atlas. Its primary study pairs should be **flexion/extension** and **radial/ulnar deviation**. Pronation/supination is the radius–ulna forearm motion which reorients the hand; it should be retained as a distinct upstream control, not relabeled as a separate radiocarpal hinge. Thumb opposition/reposition and finger flexion/extension are subsequent, distinct joint studies. These distinctions are supported by OpenStax's movement descriptions and the ISB upper-limb coordinate-system recommendations [R1–R3].

The wrist is not a single rigid hinge. A primary MRI study of 24 healthy volunteers examined relative midcarpal bone movements and found coupled behavior across the carpus [R4]. That supports a staged global-hand demonstration followed by more detailed carpal work; it does not supply the missing coordinates or a calibrated rig for our current source.

## A concrete elbow-gate defect found this turn

The pinned `skeleton.glb` hash remains `2d159eddbc12de45d84195fc56957b274e7086b00224c245f22ea9d8ea6409eb`. Its GLB **node** names identify left/right; the corresponding GLB **mesh** names generally do not. The baseline packet manifest is keyed by mesh names, while `validateAnnotationPacket` looks for `.r`/`.l` in the witness mesh name. Consequently an actual forearm witness cannot satisfy that side test. This is a software contract defect independent of the unresolved anatomy.

| Side | Source node | Mesh resource | POSITION count |
| --- | --- | --- | ---: |
| Right | Humerus.r.001 | Humerus.001 | 909 |
| Right | Radius.r.001 | Radius.001 | 167 |
| Right | Ulna.r.001 | Ulna.001 | 192 |
| Left | Humerus.l.001 | Humerus.002 | 909 |
| Left | Radius.l.001 | Radius.002 | 167 |
| Left | Ulna.l.001 | Ulna.002 | 192 |

These six nodes declare no local translation, rotation or scale. The source contains 271 nodes. No separate nodes were found whose names identify radial head, ulnar head, styloid, epicondyle or coronoid landmarks. This absence of semantic labels is **not** proof that the surface is unusable; it means those regions have not been established by the export metadata.

Smallest useful Builder action: generate an explicit, hash-pinned source-node → mesh-resource → side → vertex-count map and validate witnesses against that mapping. A node identity is not interchangeable with a mesh resource label. Test both real forearm sides, a wrong-side witness, an out-of-bounds index, an unrelated bone, a stale hash and duplicate witnesses. Keep structural completeness, anatomical acceptance and axis application as separate states.

### Proposed structural bone categories

| Annotation | Eligible source bones on the chosen side | Additional structural requirement |
| --- | --- | --- |
| Radial-head articular region | Radius | Multiple distinct source witnesses and declared construction |
| Ulnar-head dome region | Ulna | Multiple distinct source witnesses; head/styloid distinction still requires review |
| Radial and ulnar styloids | Radius and Ulna | Both bones represented |
| Humeral epicondyles | Humerus | Distinct witnesses; labels do not prove medial/lateral correctness |
| Frame-plane witnesses | Radius, Ulna and/or Humerus | Explicit chosen frame and construction; no silent anatomical convention |
| Neutral reference | Radius and Ulna | Both represented, with radius-relative-to-ulna convention |

Bone-category validation rejects irrelevant skull/foot points but does not prove that a chosen vertex is an articular center. Non-collinearity and frame conditioning should be tested when actual geometric witness positions are available, not inferred from three different indices.

## What remains unresolved in elbow/forearm

The six bilateral annotation types remain unaccepted: radial-head region, ulnar-head dome, styloids, humeral epicondyles, frame plane and side convention, and neutral radius–ulna relationship. Radius and ulna meshes have 167 and 192 POSITION entries respectively; those counts alone neither prove nor disprove sufficient anatomical detail. No anatomical center can be responsibly certified from the named bounds or an end-band average.

A compatible surface review is now the deciding action. Inspect the six exact bone nodes, annotate candidate patches/vertices, state the construction and uncertainty, and compare them with an attributed reference. If those surfaces cannot distinguish the needed regions, record that specific failure and obtain a compatible higher-detail source with an explicit registration transform. Do not repeatedly add mathematical sensitivity studies and call the anatomical gate complete.

The ISB paper defines reporting conventions; it explicitly leaves source-marker/anatomical registration to the investigator [R2]. A standard coordinate system therefore does not grant source-specific landmark coordinates. The source anatomical pose also must not be assumed to equal neutral forearm rotation [R3].

## Finite handoff and acceptance plan

### Elbow/forearm finish gate — retain the existing 6/12 status

1. Repair and verify the source identity/side contract described above.
2. Review all six annotation types on each side and record accepted/unaccepted decisions, reviewer/method and uncertainty. A packet with complete fields remains only ready for anatomical review.
3. With accepted landmarks, verify one documented neutral reference and positive motion convention on both sides.
4. Validate coupled radius/ulna motion at a predefined small set of representative poses. Define educational tolerances before comparing results; software residuals are not clinical accuracy.
5. Validate tissue ownership and mapped-point following independently of the bone transform. A source skin point remains identified by its source face/barycentric registration, while its displayed position follows the adopted deformed surface; it must not become fixed in world coordinates or arbitrarily rigidly attached to the radius.
6. Test zero/reset, close/reopen and repeated regional entry without modifying the standing source. Document unsupported motions and hand off the reusable method.

### Wrist — the next regional project

The following are proposed project gates, not implemented results:

1. Inventory radius, ulna, eight carpals, metacarpals and current hand/wrist surface-point registrations on both sides. Preserve exact source IDs and note unavailable tissue ownership.
2. Declare a radius-relative hand frame, representative hand segment, neutral pose and sign conventions. Preserve the separate forearm frame [R2–R3].
3. Verify global hand flexion/extension with a clearly named simplified educational model.
4. Verify radial/ulnar deviation separately, then a combined motion path. Do not imply a rigid global-hand demonstration reproduces individual carpal mechanics.
5. Compose those controls with the already accepted forearm rotation. Verify changing forearm rotation does not accidentally add wrist flexion or move points to the opposite side.
6. Verify selected point following, visibility/click identity and source return through representative poses, plus reset/close/reopen. Set the pose list and engineering tolerances before acceptance rather than expanding the study indefinitely.
7. Record function, sources, optional Boda-authored meaning and unsupported mechanics; then close the wrist pilot and move to thumb/fingers.

Planning and source inventory for the thumb/hand can proceed alongside wrist work. The first movement increment should be thumb opposition/reposition with clear first-CMC ownership, followed by a representative finger's MCP/PIP/DIP flexion/extension. Test all articulated digits for identity, side, hierarchy and reset; reuse the framework, but do not copy one digit's axes indiscriminately to every other digit.

## Existing correspondences and voluntary meaning

The current `movement:wrist` record already carries LU9, HT7, PC6 and TE5 as study references. PC6 and TE5 describe distal-forearm locations in the current inventory; they must not be silently called wrist-joint points. The hand/finger record carries LI1, LU11, PC9, HT9, SI1, TE1 and LI4. These are existing traditional study identities, not proof of muscle activation, tissue ownership or symptom causation. Their current source descriptions and approximation limits should travel with any new viewer door.

Proposed Svobodaverse meaning layer: the elbow changes reach; forearm rotation changes orientation; the wrist makes fine adjustments for a task; the thumb and fingers shape contact, grasp and release. These are everyday function summaries. Reflective questions such as “What small adjustment helps me meet this task?” or “What do I choose to hold or release?” are optional authored prompts. They are not universal emotional truths, traditional diagnoses or automatically confirmed personal memories. Any meridian, Element, chakra or Pulse relationship must retain its own attributed evidence/status; shared color or proximity is not enough.

## Evidence register and limits

- **R1 — Anatomy terminology, high support for the named motion distinctions.** OpenStax, *Anatomy and Physiology 2e*, §9.5, Types of Body Movements, particularly flexion/extension, abduction/adduction, pronation/supination and opposition/reposition. https://openstax.org/books/anatomy-and-physiology-2e/pages/9-5-types-of-body-movements . Textbook authority, not source-specific coordinates or a treatment study.
- **R2 — Frame/reporting convention, high support for using explicit bone frames; no source calibration supplied.** Wu et al., 2005, ISB recommendations Part II, *Journal of Biomechanics* 38:981–992, DOI 10.1016/j.jbiomech.2004.05.042. Read the ISB-hosted paper, especially the elbow/forearm and wrist/hand sections. https://media.isbweb.org/images/documents/standards/Wu%20et%20al%20J%20Biomech%2038%20%282005%29%20981%E2%80%93992.pdf . This is a recommendation, not a measurement of our mesh.
- **R3 — Neutral/frame context, high support as an attributed ISB historical convention.** ISB Wrist Standard page, segmental frame and radioulnar sections. https://www.isbweb.org/standards/wrist.html . Preserve its edition and named convention; do not merge it silently with the 2005 paper or our source axes.
- **R4 — Coupled wrist mechanics, primary in-vivo evidence; applicability to this asset indirect.** Moritomo et al., 2006, *In vivo three-dimensional kinematics of the midcarpal joint of the wrist*, PMID 16510829, DOI 10.2106/JBJS.D.02885. https://pubmed.ncbi.nlm.nih.gov/16510829/ . Abstract read; 24 healthy volunteers, markerless MRI-based bone registration. It supports a warning against equating global motion with identical carpal motion, not a ready-to-install motion equation.
- **S1 — Reproducible app-source inspection.** Pinned GLB JSON node names, linked mesh resources and POSITION counts; `forearm-frame-review.json`, `forearm-annotation-template.json`, `forearm-packet-contract.mjs`, `forearm-source-manifest.json`, and `movement-system/atlas.json` at the baseline commit above. No source asset was changed by this review.

No copy of Andrew Biel's *Trail Guide to the Body* was available within this bounded review. It remains Boda's preferred study/palpation reference; no text, diagrams or palpation procedure from the book was reconstructed or represented as read. An attributed chapter/page can be added when an available edition is supplied or located through authorized files.

No browser/GPU motion test was performed by this Researcher subtask. The coordinating Builder owns any subsequent repair, tests, audit-index registration and live verification. Until those are recorded, the packet defect is a finding and the wrist checklist remains a proposal.
