# HeartStone point register and movement study review

Reviewed 7 November 2026 (America/Phoenix). Research and source inspection only. No coordinate corrections, anatomy mesh changes, treatment guidance or live WebGL test were performed in this review.

## The attached point register

Input: `HeartStone_Point_Review_Register_2026-10-30(1).csv`. It has seven columns, 57 unique source IDs and 30 distinct point codes: 27 left, 27 right and three midline records. All 57 rows say **Unchanged; no adopted correction**. Ten rows concern five specific checkpoint subjects; the other 47 say **Source checkpoint pending**. The displacement values range from 25.370 to 66.399 mm.

All 57 source IDs already exist in the current hosted source file `public/body3d/anchor-review.json`. Code, side, retained-surface name and projection displacement match, allowing for the CSV's rounding to three decimal places. No CSV source ID is missing from that hosted review register, and that register contains no extra row. This comparison establishes existing review-data coverage, not anatomical correctness. I cannot establish whether this attachment was previously sent in another chat merely from its presence now.

The hosted JSON dates this software review to 29 October and binds its ancestry to the Brightfield source project version 20, commit `a112f754abc3c049ad7e64c71f3c4856f10ff4ec`, plus source-atlas and registration hashes. Its classification explicitly says the distances are a software comparison, **not clinical location errors or adopted corrections**. A displacement over 25 mm therefore does not by itself authorize moving a point. It also separately withholds CV1 from exterior placement because no suitable exterior reference was available. That withheld note is not an extra CSV row.

| Point codes | Existing review concern | Current disposition |
| --- | --- | --- |
| TE16, both sides | Retained submandibular surface versus posterior sternocleidomastoid landmark relation | Keep original and projected versions visible; resolve landmarks before correcting |
| LU2, both sides | Compatible infraclavicular region; precise coracoid/clavicle relation open | Region name does not certify point location |
| GB28, both sides | Broad hip region does not resolve relation to ASIS | Do not replace proportional cun with a fixed millimetre offset |
| HT1, both sides | Axillary centre, retained lateral-thorax surface and inherited artery wording need reconciliation | Preserve source variants pending review |
| ST7, both sides | Auricular lobule surface versus facial landmark mismatch | Compare source landmark wording and mesh registration |
| Remaining 47 rows | Source checkpoint pending | Keep backlog visible; no correction adopted |

**Useful next integration:** give Governance a point-review card with a link to the existing Body Point review tool and these honest counts. Link this CSV as a dated review snapshot. Do not append its 57 rows to the body atlas as new points.

## What the elbow and forearm study is testing

The elbow complex has three connected articulations. Ulnohumeral and radiocapitellar motion contributes to bending/straightening, while the radiocapitellar and proximal radioulnar articulations participate in forearm rotation. The distal radioulnar joint also belongs in a complete forearm study. Thus, 'the elbow bends in one direction' is a useful starting simplification for flexion, but not a complete description of the elbow–forearm system. [1]

The current `public/body3d/forearm-turn.js` rotates a wireframe copy of the radius around a **candidate** line estimated from the proximal radius and distal ulna, using 8 mm end bands. Its slider is a study setting of −60° to +60°. Skin and registered points continue to follow the original elbow-flexion rig; they do not yet follow physiological pronation/supination. The code already states this limitation. A wireframe rotation proves that a transform can be applied, not that the axis or moving points are anatomically validated.

Primary imaging research in 12 normal elbows found coupled radius and ulna motion and translations during forearm rotation; a single fixed-axis radius rotation is therefore an approximation, not a subject-specific reconstruction. [2] A separate study of 20 cadaveric upper extremities measured radius position over several elbow-flexion and forearm-rotation states and found rotation-dependent longitudinal change. Its measurements describe that experiment and should not be copied as a universal model offset. [3]

### A bounded endpoint for this study

1. **Declare scope:** an educational, source-bound elbow/forearm reference model, with fixed-axis approximation visibly identified. Clinical calibration and full soft-tissue simulation are separate work.
2. **Resolve geometry:** record source model/version, left/right side, frame, radial-head and distal-ulna landmark choices and why they define the candidate axis. Compare the line against the real bone geometry rather than just extremal vertices.
3. **Check transforms:** evaluate both sides at neutral and selected flexion/rotation combinations. Record invalid/coincident axis failures, rigid bone shape preservation, reset-to-reference and state restoration. Finite positions and repeatable transforms are required; they do not certify anatomy.
4. **Register intended moving points:** define a rule for each target type—bone attachment, skin/traditional surface point, muscle/tendon, symbolic marker. Verify point identity, side, parent transform and retained notes. Do not force every type to follow the radius identically.
5. **Visual acceptance:** inspect anterior/posterior/medial/lateral views and close-up, including both ends of the forearm. Confirm what follows motion and what remains the original reference. Capture known limits.
6. **One complete use:** select right forearm → identify a point → adjust movement → save study → reopen → return without losing source, side, point or angle.

The study can end when that declared scope and checklist pass with recorded limits. It does not require testing every joint before this elbow milestone can finish. It also cannot establish that shoulders, knees, neck, jaw or fingers are correct; each joint family needs its own bounded model and representative checks.

## Form, function and Boda's optional meaning layer

The functional question is: **how does this movement change what the hand can do?** A useful schema keeps four separate fields: anatomical action; everyday capability; attributed traditional correspondence; optional Boda-authored meaning. Connections may be many-to-many and user-confirmed. No emotion or pain location should be inferred as a fact from a motion alone.

| Region or study | Anatomical/function focus | Candidate reflective prompt, explicitly authored for Svobodaverse |
| --- | --- | --- |
| Elbow flexion/extension | Changes hand distance relative to the upper arm; works with shoulder and wrist during lifting or reaching | 'What am I drawing closer, and what am I reaching toward?' |
| Forearm pronation/supination | Changes palm orientation while the rest of the limb helps position the hand | 'How might I turn toward a different way of offering or receiving?' |
| Arm during a hug | A combined shoulder, elbow, forearm and hand activity; cannot be assigned to the elbow alone | 'How do I choose connection, care and welcome?' |
| Knee and leg, future study | Support and placement of the body during standing and movement; different mechanics from the arm | 'What supports my next step?' |
| Neck, future study | Orientation of the head in relation to the trunk, with motion distributed across cervical joints | 'What deserves my attention?' |

These prompts are proposals, not established anatomy, universal spiritual claims, meridian diagnoses or automatic system responses. Tradition-specific meridian/emotion relations require their own cited source, tradition label, version and confirmation before being linked. The same distinction should be carried into the master correspondence table and any First Breath reflection.

Andrew Biel's *Trail Guide to the Body* remains Boda's requested study reference. No copy or edition of its text/illustrations was supplied for this review. I did not claim to inspect or reproduce its specific drawings, attachment tables or palpation instructions. Precise book-derived additions should use Boda's lawful excerpt/edition with page citation, alongside independent anatomical sources.

## Sources inspected

1. AO Foundation, *Anatomy of the elbow*, section 4 (Elbow function). https://surgeryreference.aofoundation.org/orthopedic-trauma/pediatric-trauma/proximal-forearm/further-reading/anatomy-of-the-elbow — professional anatomical reference. Its pediatric context should remain visible when applying details.
2. Omori S, Miyake J, Oka K, et al. *In vivo three-dimensional elbow biomechanics during forearm rotation.* Journal of Shoulder and Elbow Surgery. 2016;25(1):112–119. DOI 10.1016/j.jse.2015.07.002. https://pubmed.ncbi.nlm.nih.gov/26422527/ — primary study; abstract inspected, 12 elbows.
3. Quigley RJ, Robicheaux GW, Lee TQ. *The proximal and distal position of the radius relative to the ulna through a full range of elbow flexion and forearm rotation.* Journal of Hand Surgery (European Volume). 2014;39(5):535–540. DOI 10.1177/1753193413489658. https://journals.sagepub.com/doi/10.1177/1753193413489658 — primary cadaveric study; public abstract inspected, 20 upper extremities. Full text is restricted.

The forearm lab's existing PubMed link https://pubmed.ncbi.nlm.nih.gov/11280154/ resolves to Kapandji's 2001 review, *Biomechanics of pronation and supination of the forearm*. It is a review reference, not a validation dataset for this specific rig.
