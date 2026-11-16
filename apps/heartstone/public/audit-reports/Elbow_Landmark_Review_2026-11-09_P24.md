# Elbow–forearm: source-patch decision and a finite calibration gate

9 November 2026. Hosted HeartStone source baseline: `66e47b87ea7916017aae860c5b7821eb0c6256fc`. This Researcher increment is an evidence review, with independently decoded geometric measurements. It changes no source mesh, accepted landmark, axis, standing Body point or tissue weight. The elbow project remains **6/12 complete** because the landmark/frame acceptance gate has not passed.

## What the four patches establish

The six original source bones were decoded again with the bundled Draco decoder and inspected in three orthographic projections. Their source identity remains `2d159eddbc12de45d84195fc56957b274e7086b00224c245f22ea9d8ea6409eb`. All values below derive from the current bilateral candidate packet; they are reproducible source geometry, not newly accepted anatomy.

| Side and candidate | Exact witness vertices | Fully supported faces | Area, mm² | Source XYZ span, mm |
| --- | --- | ---: | ---: | --- |
| Right proximal radius | 21,16,24 | 1 | 95.233526 | 11.4170,4.0661,16.1777 |
| Left proximal radius | 16,19,31 | 1 | 95.233526 | 11.4170,4.0661,16.1777 |
| Right distal ulna | 59,60,74,75,88 | 3 | 23.578872 | 6.6894,2.1362,11.0087 |
| Left distal ulna | 0,2,7,6,23 | 3 | 23.579035 | 6.6894,2.1362,11.0087 |

The durable measurement artifact is `body3d/review-drafts/bilateral-patch-diagnostics-2026-11-09-p24.json`. It records full-precision source coordinates, area, vertex-average location, selected-set spread, source hash and candidate-packet hash. A triangle counts only if all its vertices belong to the selected set. Face ordinals are diagnostics; the source hash and exact node/mesh/vertex identity remain the witness contract.

**Decision:** retain all four sets as inspection seeds; reject their arithmetic vertex averages as adopted joint centers. A single triangle demonstrates a source surface, but cannot by itself distinguish the radial articular depression from the surrounding rim or supply a fitted rotation center. Three small distal-ulna faces likewise do not define the complete ulnar head or prove exclusion of the styloid. Near-mirror left/right dimensions do not supply a second independent anatomical validation.

## Claim-specific anatomical support

**A1 — Gross feature identity: strong textbook support, indirect for our mesh.** OpenStax, *Anatomy and Physiology 2e*, §8.2 and figures8.5–8.6 distinguish the radial head's superior depression from its circumferential articulating margin, the distal ulnar head from its posterior projection, and medial/lateral epicondyles from the distal humeral articular surfaces. These distinctions justify comparing adjacent surfaces and retaining separate labels. They do not identify a vertex on this export. https://openstax.org/books/anatomy-and-physiology-2e/pages/8-2-bones-of-the-upper-limb

**A2 — Reporting convention: strong for its definitions, not source calibration.** Wu et al.,2005, *Journal of Biomechanics*38:981–992, DOI10.1016/j.jbiomech.2004.05.042, elbow §§3.3–3.4 (printed986–987). The ulnar frame uses US and the epicondyles at90° elbow flexion; the radius frame additionally specifies neutral forearm and uses RS,US,EL. The standard warns that segment axes need not coincide with joint axes. This is our proposed reporting convention, not evidence that the source pose already satisfies it. Wrist §4.3 remains separate. https://media.isbweb.org/images/documents/standards/isb_jcs_part_ii.pdf

**A3 — Coupled movement: direct small-sample evidence, indirect for this asset.** Fu et al.,2009, *Elbow Position Affects Distal Radioulnar Joint Kinematics*, PMID19576700, examined five uninjured right-dominant male upper limbs using CT, fluoroscopy and3D modeling. Their protocol combined three elbow positions with five forearm positions; their radius–ulna kinematics varied with elbow position. This supports testing combined poses instead of assuming one fixed turn axis solves every posture. It supplies neither this asset's coordinates nor general anatomical tolerances. https://pmc.ncbi.nlm.nih.gov/articles/PMC2730984/

Andrew Biel's *Trail Guide to the Body* remains Boda's preferred reference. No copy or edition/page was available in this turn, so no passage, drawing or palpation procedure is represented as consulted.

## The remaining landmark work is finite

There are six annotation categories on each side. Four rows currently have candidate witnesses; eight rows still lack witnesses. The structural checker reports twelve issues because some rows also lack descriptions. That is not twelve new studies or a demand to test every joint or every point separately.

| Annotation category, both sides | Required next action | Completion evidence |
| --- | --- | --- |
| Radial head | Delimit superior articular patch and rim separately; exclude neck/shaft; state how a center is constructed | Exact source sets, contextual and close views, attribution, construction and residual/uncertainty |
| Ulnar head | Separate broader head surface from distal/posterior protrusion; keep the existing protrusion comparator visible | Named region boundaries and fit/construction that does not silently average head and styloid |
| Paired styloids | Identify one radial and one ulnar tip with their surrounding surfaces; do not choose a world-Y extreme alone | Two explicitly named bone-specific witnesses and visual context per side |
| Epicondyles | Identify medial and lateral humeral prominences; do not relabel the capitulum/trochlea or world-X endpoints | Named medial/lateral witnesses, two context views and stated hinge approximation |
| Frame plane | Construct a non-degenerate plane and a right-handed frame using the selected convention and explicit side mapping | Witness coordinates, orthonormality/determinant tests and source-to-frame transform |
| Neutral reference | State the elbow angle and radius-relative-to-ulna orientation; record transform from source pose | Recoverable reference-pose data; reset and anatomical neutral remain separately labelled |

Ordinary educational source review does not automatically require a new clinician-approval ceremony. It does require sufficient visible and attributed evidence for the precision claimed. If a feature cannot be resolved on this coarse asset after the targeted views, record **unresolvable on this source**, choose a compatible more detailed source or explicitly adopt a labelled simplified educational construction. Do not keep adding viewers or replace an unresolved feature with a guessed anatomical center.

## Proposed finite motion acceptance suite

Once the preceding source-specific decision is recorded, run a bounded bilateral suite: elbow0°,35°,70° and forearm−60°,0°,+60°, giving nine combined poses per side, plus neutral→pose→neutral return. These are proposed software test poses within the existing 0–70° elbow / ±60° forearm lab limits. The separate ISB 90° reporting reference is not automatically a supported lab pose. These test angles are not prescribed human ranges or a replication of Fu's measured extrema. Check the two sides independently and document any range excluded by source collision or unresolved anatomy.

For every pose, retain source hash, chosen landmarks, frame version and actual transforms. Check finite matrices, consistent side/sign, rigid segment distances, axis invariance where applicable, mapped-point ownership, selected-point identity and exact reset/source preservation. Numerical transform residuals establish software consistency. Surface penetration, visual plausibility and landmark uncertainty require separate evidence; a zero arithmetic residual cannot certify anatomical accuracy.

The actual point inventory remains80 moving skin-owned traditional points,32 fixed-context points and6 bone probes. Bone probes should follow their bone-local transform. Skin-owned points should follow their registered, deforming surface; nerves, tendons, muscles or organs need their own attachment/deformation rule when introduced. Holding every point fixed in world space would detach it from the moving arm, while assigning all skin points rigidly to the radius would hide soft-tissue motion. The lab currently has no muscle, tendon or ligament meshes, so those layers cannot pass a moving-tissue test yet.

## BodaLantern: why this study remains worthwhile

The physical end-goal is a reusable movement contract: identifiable structures, explicit ownership, controlled pose transforms and points that remain with their intended structures. We can reuse that contract at the wrist, hand, knee and other regions; each new region needs its own landmarks and selected motion, rather than repeating the entire elbow investigation. The wrist study should distinguish hand flexion/extension and radial/ulnar deviation from forearm pronation/supination.

The elbow complex also remains a meaningful Svobodaverse study. Bending changes reach; forearm rotation reorients the hand for grasping, offering, carrying and receiving. Boda may choose themes such as drawing near, adapting orientation or making room, while the existing LU5,LI11,HT3,SI8,PC3,TE10 elbow links and PC6,TE5,LU5,LI11 forearm links retain their attributed traditional-point identities. Those optional authored meanings do not reveal an emotion, prove a meridian mechanism or replace the anatomical motion contract.

The next complete step is the bilateral landmark/frame decision packet, followed by the eighteen-pose software suite and skin/point checks. The finish line remains a documented, recoverable educational movement method with explicit accuracy limits—not an endless requirement for perfect human biomechanics.
