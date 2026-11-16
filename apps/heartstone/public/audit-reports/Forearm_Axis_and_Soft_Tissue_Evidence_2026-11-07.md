# Forearm axis, moving points and soft-tissue evidence

7 November 2026, America/Phoenix. Research support for HeartStone’s educational elbow/forearm study. Source reviewed: hosted v38 ancestry, `public/body3d/forearm-turn.js` as supplied at the start of this task. No source coordinates, mesh, skin weights or clinical point locations were changed by this review.

## What the evidence changes in our implementation plan

Keep the model’s proximal-radius to distal-ulna line as a **candidate fixed axis**. Testing its geometry and rigid rotation can validate the software transform. Those checks cannot establish that its endpoints are the true joint centres, or that a fixed line reproduces living forearm motion. Radius, ulna, muscle/tendon, membrane, skin and traditional surface points need separate ownership and motion policies.

Do not make all skin/traditional points children of the radius to make them appear to follow the arm. A radius-owned bone attachment can follow the radius’s rigid transform. A skin point needs a measured or explicitly approximate surface-deformation rule; a symbolic marker needs its own declared rule. Record which rule was used and keep the original registration visible.

## Claim-level evidence register

The summaries below paraphrase primary reports. They support design constraints rather than patient-specific calibration. Public abstracts and available figure descriptions were inspected; attempts to read some full-text pages encountered access checks or publisher failures. No restricted full text was represented as read.

| ID | Evidence and support | Design consequence | What it does not validate |
|---|---|---|---|
| F01 | Nakamura et al. (1999), MRI of 20 healthy right forearms in five positions. The reported movement includes radius rotation/translation and some ulna rotation. High support for the claim that a single rigid radius rotation is incomplete. [1] | Name the fixed-axis model as an approximation; distinguish the forearm frame from wrist/hand angles. | This model’s endpoint landmarks, individual radius/ulna trajectory or point locations. |
| F02 | Shiode et al. (2024), biplane fluoroscopy/CT registration of 20 upper limbs from 10 healthy volunteers. The study reports changing radius axial position and different length behaviour among IOM components. High support for coupled motion and component-specific behaviour. [2] | Keep rotation and translation as separate future parameters; do not infer one uniform membrane stretch from the ghost-bone transform. | A universal translation curve, force law, material stiffness or model-specific calibration. |
| F03 | Russell et al. (2009), volunteer skin-circle distortion measurements. Skin-tension direction and deformation vary with forearm position and region, with notable radial/distal changes. High support for nonuniform skin behaviour; the abstract alone does not provide a usable deformation field. [3] | Skin should not be represented as one rigid radius-owned surface. Keep a future approximation visibly labelled and compare regional displacement. | Skin-vertex weights, fascia sliding, muscle bulging or acupoint displacement on HeartStone’s mesh. |
| F04 | Ono et al. (2024), MRI of 17 healthy forearms at three static rotation positions, with shoulder abducted and externally rotated at 90°. Reported IOM shape differs with rotation. High support for position-dependent morphology in that setup; limited transfer to dynamic or other-position motion. [4] | Treat IOM as a distinct structure; compare pronation, neutral and supination before generalising. | Real-time tissue dynamics, all ages/positions, a continuous mesh-deformation function or clinical treatment. |
| F05 | Kulesh et al. (2015), cadaveric soft-tissue displacement study for external fixation. The abstract reports regional displacement at 10°, 30° and 70°. Moderate support for layer/bone-relative displacement as a design concern; it is a different experimental setting. [5] | Track skin, fascia and muscle relative to both bones; keep source context when selecting future checkpoints. | Living-person tissue parameters, safe self-treatment locations or a universal point-following rule. |

No study above independently validates the current end-band algorithm. Cohort averages must not be inserted as “correct” millimetre offsets for this generic anatomy source.

## Next bounded implementation and acceptance checks

### A. Axis and rigid-point study

1. Record source model/hash, side, coordinate frame, endpoint selection rule and band width with the trial axis. Refuse missing/nonfinite/near-coincident endpoints.
2. Display the candidate axis with neutral radius/ulna references. Show an endpoint/landmark confidence label; do not call a bounding-box centre a validated anatomical centre.
3. Add explicitly experimental, labelled ghost markers tied to **radius-owned** and **ulna-owned** reference locations. Keep source clinical/traditional markers unchanged.
4. Test both sides at zero and representative positive/negative rotations, with selected elbow flexions. Preserve rigid distances, finite values, identities, side and source. Require exact return to the reference state within numerical tolerance.
5. Show the difference between an unchanged reference marker and its rigid ghost, and state the policy in the observation. A displacement value is a software transform result, not a clinical error.
6. Save/reopen a complete study, including axis provenance and motion policy, without overwriting the source registration.

These checks can close the **software axis/rigid-marker milestone**. Anatomical endpoint review and physiological validation remain separate until supported by registered landmarks or suitable motion data.

### B. First soft-tissue milestone

The next useful tissue milestone is a separately toggleable **illustrative surface envelope**, only after A passes. It should use duplicated geometry and explicitly declared weights, retain the original skin alongside it, and expose the approximation in the UI and saved observation. Keep its parameters author-defined until fitted against appropriate data. Do not label interpolation weights as measured anatomy.

Acceptance should cover neutral identity; unchanged boundary vertices; finite vertex positions; bounded deformation; normal recomputation; source-mesh preservation; no triangle flips or collapse in the chosen test states; reproducible reset; visible comparison at proximal, middle and distal regions; and no migration of clinical/traditional points into the illustrative layer. These are proposed engineering criteria, not claims of physiological validation.

A calibrated skin/muscle/tendon simulation would additionally need geometry-specific attachments, tissue segmentation, boundary conditions, movement data and validation targets. The present studies do not supply those inputs for HeartStone. It is appropriate to leave physiological soft-tissue motion open while implementing a labelled comparison tool.

## Function, meaning and Boda’s study

Use four separately labelled fields when connecting movement to Svoboda-ledger:

- **Anatomical action:** elbow flexion/extension; forearm pronation/supination; the actual side and study setting.
- **Everyday capability:** reaching changes the hand’s position; forearm rotation changes palm orientation; a hug combines shoulder, elbow, forearm and hand actions.
- **Attributed tradition:** only a named tradition’s sourced correspondence. No automatic emotional or spiritual diagnosis from a joint or meridian.
- **Optional authored reflection:** for example, “What am I drawing closer?” or “How might I turn toward another way of offering?” These are proposed Svobodaverse prompts for Boda to accept or revise.

Andrew Biel’s *Trail Guide to the Body* remains Boda’s requested reference. No supplied edition, pages or illustrations were available for direct inspection here; this report does not claim to reproduce its attachment or palpation content.

## Sources and inspected scope

1. Nakamura T, Yabe Y, Horiuchi Y, Yamazaki N. *In vivo motion analysis of forearm rotation utilizing magnetic resonance imaging.* Clinical Biomechanics. 1999;14(5):315–320. DOI 10.1016/S0268-0033(98)90091-2. PubMed abstract: https://pubmed.ncbi.nlm.nih.gov/10521608/
2. Shiode R et al. *Reproduction of forearm rotation dynamic using intensity-based biplane 2D–3D registration matching method.* Scientific Reports. 2024;14:5518. DOI 10.1038/s41598-024-55956-z. PubMed abstract and figure descriptions: https://pubmed.ncbi.nlm.nih.gov/38448504/ ; full-text URL https://pmc.ncbi.nlm.nih.gov/articles/PMC10918057/ was not fully retrievable in this session.
3. Russell CJH et al. *Dynamic skin tension in the forearm: effects of pronation and supination.* Journal of Hand Surgery (American Volume). 2009;34(3):423–431. DOI 10.1016/j.jhsa.2008.10.029. PubMed abstract: https://pubmed.ncbi.nlm.nih.gov/19258138/ ; publisher methods snippet inspected at https://www.sciencedirect.com/science/article/pii/S0363502308009660 . No full-text deformation dataset was retrieved.
4. Ono T et al. *Morphological changes in the interosseous membrane of the forearm during forearm rotation.* Journal of Physical Therapy Science. 2024;36(11):739–744. DOI 10.1589/jpts.36.739. PubMed abstract and figure descriptions: https://pubmed.ncbi.nlm.nih.gov/39493683/ ; available full-text search extract described limitations, but full-text retrieval later encountered a browser check.
5. Kulesh PN, Fletcher MDA, Solomin LN. *Avoidance of external fixation pin induced rotational stiffness in the forearm; a cadaver study of soft tissue displacement relative to the varying position of radius and ulna fixation.* SICOT-J. 2015;1:3. DOI 10.1051/sicotj/2015005. PubMed abstract: https://pubmed.ncbi.nlm.nih.gov/27163059/ . The abstract and a full-text methods extract describe the sample differently; no new sample-size claim is used to calibrate this model.

This research report supplies evidence and proposed checks. It does not certify the current lab, correct anatomical coordinates, establish treatment efficacy, or prove actual soft-tissue motion on the hosted body.
