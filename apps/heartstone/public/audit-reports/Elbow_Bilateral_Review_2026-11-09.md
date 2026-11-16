# Elbow–forearm: bilateral source patches and a named frame proposal

Date: 9 November 2026, America/Phoenix. Baseline source: `f6e17c81679bf407d46ed216e4fcab6a876a485e`, private hosted version66. This Researcher/BodaLantern increment adds source-bound review evidence only. No accepted landmark, source vertex, standing registration, motion axis or tissue-motion rule is changed. The original project remains **6/12 completed gates**.

## What advanced this turn

The previous single right-radius draft now has a compatible **bilateral candidate packet with four exact geometric patches**: one proximal radius and one broader distal ulna patch on each side. Each patch has source node/mesh IDs, exact vertex IDs, construction, evidence and review limits. The packet also preserves a separate distal ulna protrusion comparator, a named reporting-frame proposal and an explicit missing-neutral-reference decision. These distinguish what we can capture from what we can accept.

Open `body3d/review-drafts/bilateral-source-review-2026-11-09.json`. It uses the existing `svobodaverse-forearm-annotation-packet/1` schema, so current structural checking and draft recovery can consume its twelve annotation rows. Its optional `reviewSummary` contains detailed coordinates, decoded face diagnostics, individual review dispositions and authored movement meaning; current workspace recovery retains the ordinary annotation fields, not this extra summary. Retain the original JSON/report when reviewing that extra evidence.

## Actual source inspection

I decoded the six pinned bone nodes through the repository's bundled Draco decoder, then rendered and inspected X/Y, Z/Y and X/Z projections of both proximal radii and distal ulnae with source vertex indices. The skeleton hash remains `2d159eddbc12de45d84195fc56957b274e7086b00224c245f22ea9d8ea6409eb`. Each side still contains humerus909 vertices/1802 faces, radius167/330, ulna192/380. The nodes declare no local transform; all recorded positions use the original source metre frame (+Y superior, +Z anterior, negativeX anatomical right).

| Candidate | Exact node → mesh | Vertex IDs | Connected decoded faces | Disposition |
| --- | --- | --- | --- | --- |
| Right proximal radial expansion | Radius.r.001 → Radius.001 | 21,16,24 | 20 | Needs refinement: cap floor/rim unresolved |
| Left proximal radial expansion | Radius.l.001 → Radius.002 | 16,19,31 | 36 | Needs refinement: cap floor/rim unresolved |
| Right broad distal ulnar flare | Ulna.r.001 → Ulna.001 | 59,60,74,75,88 | 104,105,131 | Needs refinement: head/dome label unaccepted |
| Left broad distal ulnar flare | Ulna.l.001 → Ulna.002 | 0,2,7,6,23 | 6,7,30 | Needs refinement: head/dome label unaccepted |

Decoded face numbers are diagnostic ordinals, not a promise about a different loader's triangle ordering. Retain the source hash and node/mesh/vertex identities. Both radial candidates are actual contiguous triangles visible in the gross proximal expansion. The left triangle was located in the actual left decode and inspected in its own projections; reusing right-side vertex numbers would have selected different geometry. A reflected-nearest-coordinate comparison was used as a navigation aid and is not independent anatomical evidence.

Both distal ulnae show a broader flare and a more distal protruding feature. The recorded flare patches exclude the comparator sets right `[70,71,84,85,86,96]` and left `[12,13,27,26,25,39]`. Separating these geometric sets avoids silently using the lowest source-Y band as the dome center. It does **not** establish that the comparator is the styloid tip, that the flare patch is the articular dome, or that any arithmetic centroid is an anatomical center. Those labels remain unresolved by this review.

## Decisions against the six requirements

| Requirement | Current decision on both sides | Next evidence needed |
| --- | --- | --- |
| Radial-head articular region | Candidate captured; refine | Compare cap floor/rim and neighboring surfaces in the source viewer against an attributed anatomical reference; record a center construction only if defensible |
| Ulnar-head dome region | Candidate flare plus separate protrusion captured; refine | Establish dome versus styloid identities and a surface-based construction, without relabeling a distal band |
| Radius and ulna styloids | Unresolved; no paired anatomical annotation supplied | Identify each tip on its own bone, side and context views |
| Humeral epicondyles | Unresolved; prior humerus face tool remains available | Review medial/lateral identities and any hinge approximation explicitly |
| Frame plane/side convention | Named proposal supplied; no numeric frame | Review source witnesses and source-to-frame transform under the chosen reporting convention |
| Neutral reference | Not acquired | Record the chosen reference posture and radius-relative-to-ulna relation; source reset is not proof of neutral |

No requirement receives anatomical acceptance in this file. The existing structural validator correctly returns `incomplete` with12 remaining structural issues: styloids/epicondyles lack descriptions and witnesses, while frame and neutral lack witnesses. The four captured patch rows satisfy their structural descriptions/witness fields, but that is not anatomical validation.

## Explicit frame proposal

Use **ISB2005 elbow §§3.3–3.4** as the proposed reporting basis for this elbow/forearm calibration; keep the wrist convention separate. That elbow definition requires stated reference postures, including a90° sagittal elbow and neutral forearm for the radius. The source export has not been shown to meet them. The standard itself distinguishes segment-coordinate axes from actual joint axes, so a reported frame cannot certify a functional hinge or pronation axis [R1]. This proposal names the future basis; it computes or applies no frame and imports no wrist articular-center definition.

## BodaLantern: form, motion and meaning

The function being studied is still concrete: elbow bend changes reach distance, while forearm turn helps reorient the hand in coordinated action. Boda may choose to reflect on drawing something near, making room, offering or receiving. Those are optional authored Svobodaverse meanings, not hidden emotions revealed by a movement, anatomical mechanisms, or clinical recommendations.

The current movement atlas already links `movement:elbow` to LU5, LI11, HT3, SI8, PC3 and TE10, and `movement:forearm` to PC6, TE5, LU5 and LI11. Preserve those logical traditional-point references and their existing skin-surface registration limits. Neither the new bone candidate patches nor their visual proximity transfers those points from skin to bone or creates a new emotional correspondence. The packet's meaning field is labelled authored, optional and unaccepted as anatomy.

## Source support and remaining limits

**R1 — Primary reporting standard, high support for its own definitions; indirect for our source asset.** Wu et al.,2005, *Journal of Biomechanics*38:981–992, DOI10.1016/j.jbiomech.2004.05.042. https://media.isbweb.org/images/documents/standards/isb_jcs_part_ii.pdf . Read elbow §§3.3–3.4 and preceding humerus options; current review downloaded the scanned PDF and inspected/OCR-read the relevant pages. The standard supplies definitions and qualifications, not coordinates or anatomical acceptance for this skeleton.

**S1 — Actual reproducible geometry evidence.** Pinned GLB, `forearm-source-manifest.json`, bundled Draco decoder and the exact candidate packet. Scratch decode/projections were used to inspect both sides; they were not substituted for a live calibrated motion test.

**S2 — Current authored correspondence evidence.** `movement-system/atlas.json`, existing elbow and forearm records. These are project study/reflection mappings with their own evidence limits, not clinical validation of traditional points during movement.

Andrew Biel's *Trail Guide to the Body* remains Boda's preferred anatomical/palpation reference. No book copy or edition/page was available for this review; no new passage or drawing is represented as consulted. No new calibrated motion, soft-tissue sliding, measured anatomical accuracy or professional clinical sign-off is established here.

The finite next step is to refine/review the captured surfaces, complete styloid/epicondyle witnesses and acquire the named reference posture. Then test a predefined combined-pose set, tissue/point following and reset/return. The four-patch packet advances the review evidence while preserving the uncompleted gate.
