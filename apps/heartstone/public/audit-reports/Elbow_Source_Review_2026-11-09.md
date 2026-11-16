# Elbow–forearm: compatible source and landmark decision review

Date: 9 November 2026 (UTC). Researcher review for the current elbow/forearm build. Source baseline: `bb0326054caddd3f93d01c0795ea909804b5dafc`. Status: source inspection and bounded implementation handoff; **no anatomical landmark, motion axis or soft-tissue registration is accepted by this report**.

## Outcome

The existing pinned skeleton is suitable for a **candidate-region inspection workspace**. This conclusion is narrower than anatomical suitability for a calibrated motion rig. The source contains distinguishable gross proximal radius, proximal ulna, distal ulna and distal humerus forms. Low vertex counts and absent anatomical landmark labels do not establish a need to replace it. The next useful action is to inspect and label exact source surfaces, save their evidence, and accept or reject individual constructions; another general arithmetic sensitivity study would not supply that evidence.

The root build may implement that workspace. It must retain the existing standing model and the six open anatomical requirements until source-specific evidence is reviewed. A selectable patch is a candidate, not an accepted center. Boda's real project discussion with Terra may provide reasoning or a proposed sequence, but Terra's fluent explanation cannot supply missing mesh coordinates or anatomical validation.

## Actual source inspection this turn

The source asset is `public/body3d/models/skeleton.glb`, SHA-256 `2d159eddbc12de45d84195fc56957b274e7086b00224c245f22ea9d8ea6409eb`. I decoded the Draco triangle data with the repository's bundled decoder, using the node-to-mesh map already repaired in build 21. I rendered right-side proximal and distal source geometry in X/Y, Z/Y and X/Z orthographic projections with source vertex indices, and visually inspected those projections. Both sides were decoded and numerically checked; the left side was not independently judged anatomical merely because its shape resembles the right.

| Source nodes | Mesh resources | Vertices per side | Triangles per side |
| --- | --- | ---: | ---: |
| Humerus.r.001 / Humerus.l.001 | Humerus.001 / Humerus.002 | 909 | 1,802 |
| Radius.r.001 / Radius.l.001 | Radius.001 / Radius.002 | 167 | 330 |
| Ulna.r.001 / Ulna.l.001 | Ulna.001 / Ulna.002 | 192 | 380 |

Decoded edge-incidence checks found no boundary edges, non-manifold edges or near-zero-area triangles in either radius or ulna. Each humerus has ten boundary edges, confined to the proximal shoulder-area source band Y approximately 1.376–1.377 m; this is away from the inspected distal elbow. Consequently the whole humerus should not be described as watertight. These are software geometry checks, not anatomical accuracy or collision measurements.

The source coordinate frame remains +Y superior, +Z anterior and negative X anatomical right. These six nodes declare no local transform. A copied left/right vertex number must not be assumed to name the same feature: vertex ordering is not established as bilateral correspondence.

### What the projections resolve and do not resolve

- The proximal radius has a gross expanded head-like form, which can be isolated for a candidate patch review. An 8 mm superior end-band includes a rim/sidewall as well as upper surface; its average is not automatically the articular depression center.
- The distal ulna has a rounded form beside a protruding distal feature. A lowest-Y end-band can select parts of those different features together. The current end-band witness is therefore an inspection seed and must not be relabeled as the center of the ulnar-head dome.
- The distal humerus is visibly expanded and can be inspected with radius and ulna context. Two extreme world-X points do not establish the medial/lateral epicondyles or a functional flexion axis.
- These observations support trying the current source first. They do not prove that every articular feature needed for a named anatomical convention is resolvable. A specifically documented unresolved feature would justify a higher-detail compatible source; blanket replacement is premature.

## One source-specific decision for each of the six open requirements

| Requirement | Minimum useful evidence | Explicit rejection condition |
| --- | --- | --- |
| Radial-head articular region | Isolated radius cap shown in two independent views; named source surface witnesses, chosen construction and uncertainty | Patch is only a superior bounding band or mixes the shaft/rim without justification |
| Ulnar-head dome region | Head and styloid visibly distinguished; surface witnesses and stated center construction | Center comes from distal extrema or a mixed head/styloid band |
| Radial and ulnar styloids | Each tip labeled on its own source bone and side, with context views | Wrong bone/side, mirrored index assumption, or unlabeled extrema |
| Humeral epicondyles | Medial and lateral identities reviewed on distal humerus; proposed frame/axis approximation named | World-X axis adopted solely because it looks transverse |
| Frame plane and side | Non-collinear geometric witnesses plus an explicit named convention and source-to-frame transform | Geometric orthogonality used as proof of anatomical correctness |
| Neutral reference | Radius-relative-to-ulna pose, elbow posture, sign rule and preserved source pose | Export anatomical pose silently called neutral forearm rotation |

A review can end in **accepted**, **needs refinement** or **unresolvable on this source** for an individual requirement. Record reviewer/method, source hash, node/mesh/vertex or face/barycentric witnesses, construction, reference and uncertainty. “Fields complete” and “anatomically accepted” remain separate states. No new acceptance decision is made in this report.

## A small source-specific radial-head draft to capture

For the right radius only, a useful first **candidate cap-region triangle** is node `Radius.r.001`, mesh `Radius.001`, source vertex order `[21, 16, 24]`. These vertices form decoded triangle 20 (zero-based in this scratch Draco decode); retain node/mesh/vertex identities rather than relying on that face ordinal across unrelated loaders.

| Vertex | X (m) | Y (m) | Z (m) | Source-geometric reason |
| ---: | ---: | ---: | ---: | --- |
| 21 | -0.24041876196861267 | 1.0893359184265137 | -0.04086027294397354 | Gives the triangle's more posterior extent |
| 16 | -0.24038982391357422 | 1.0934020280838013 | -0.02468252368271351 | Most-superior point among these witnesses |
| 24 | -0.2290017306804657 | 1.090942144393921 | -0.03191765397787094 | Gives less-negative-X extent and a non-collinear triangle |

This is one contiguous, predominantly superior-facing triangle in the gross proximal radial expansion. Its area is approximately 0.0000952335 m², and its unit normal in the decoded winding is approximately `[0.0544795, 0.9683727, -0.2434879]`. Its arithmetic centroid is `[-0.23660343885421753, 1.0912266969680786, -0.032486816868186]` m. The centroid is a triangle measurement only, **not an anatomical radial-head center or adopted motion-axis endpoint**.

Construction: mark this triangle, inspect its immediate neighbors in at least two source views, and refine the region while comparing an attributed anatomical reference. The current projections do not reliably establish the radial-head depression floor versus rim. Therefore this is a `needs-review` source-study starting draft, with neither floor/rim labels nor anatomical acceptance. It deliberately avoids using an automatic whole end-band mean as the construction. No matching left-side patch is inferred.

## Frame choice: an important distinction

ISB 2005 defines different radius/ulna frames in its elbow section (§3.3) and wrist section (§4.3). The elbow convention uses styloids and epicondylar references; the wrist convention additionally uses articular features. The paper warns that segment coordinate axes need not equal the physical joint axes. Therefore choose and name a convention before fitting coordinates; do not quietly combine the convenient parts of both. Its neutral forearm reference is distinct from the source anatomical posture [R1].

OpenStax's elbow description distinguishes the humeroulnar flexion/extension hinge from associated humeroradial and proximal radioulnar articulations. Forearm rotation therefore requires more than turning the whole forearm about the elbow hinge [R2].

A five-subject in-vivo CT/fluoroscopy study found forearm rotation and elbow position affected distal radius–ulna kinematics. This supports checking representative **combined** poses and being explicit about a simplified educational model. Its measurements do not calibrate this exported skeleton or validate a universal correction curve [R3].

## Finite next gate and end goal

The end goal remains a regional body whose source identities and surface registrations survive movement while displayed points follow their appropriate moving/deforming surfaces. A point should neither stay fixed in world space nor be assigned blindly to the radius. Bone attachments, muscle/ligament deformation and traditional skin-surface points are different ownership problems.

Proceed in this order: exact-source candidate picking and review → named neutral/frame decision → small predefined coupled-pose set → point/tissue ownership tests → reset, return and reusable handoff. Retain the current 6/12 planner status until actual acceptance evidence clears a gate. Do not expand to every joint at once. Wrist/hand work may reuse the source identity, picking, evidence and reset framework later, but not copy elbow axes or tissue ownership without its own check.

For Boda's movement meaning layer, reaching, drawing near, supporting and reorienting the hand are useful everyday function summaries. Reflective ideas such as choosing how to offer or receive are authored Svobodaverse prompts. They are not anatomical discoveries, diagnostic mechanisms, or confirmed facts about Boda; traditional channel and symbolic links must retain their own provenance.

## References and support

**R1 — High support for reporting conventions; indirect for this asset.** Wu et al. (2005), ISB recommendation on joint coordinate systems, Part II, *Journal of Biomechanics* 38, 981–992, DOI 10.1016/j.jbiomech.2004.05.042. Primary standards paper, read especially §§3.3–3.4 and §§4.2–4.4. https://media.isbweb.org/images/documents/standards/isb_jcs_part_ii.pdf . Supplies named conventions and qualifications; no coordinates for our mesh.

**R2 — High support for gross anatomical distinctions; no source calibration.** OpenStax, *Anatomy and Physiology 2e*, §9.6, “Elbow Joint,” figure 9.17. https://openstax.org/books/anatomy-and-physiology-2e/pages/9-6-anatomy-of-selected-synovial-joints . Educational anatomy reference rather than primary measurement data.

**R3 — Primary in-vivo evidence, limited external applicability.** Fu et al. (2009), “Elbow Position Affects Distal Radioulnar Joint Kinematics,” *Journal of Hand Surgery* 34(7), 1261–1268, PMID 19576700, DOI 10.1016/j.jhsa.2009.04.025. https://pmc.ncbi.nlm.nih.gov/articles/PMC2730984/ and https://pubmed.ncbi.nlm.nih.gov/19576700/ . Full text retrieved through search after the direct article open showed a browser check; five uninjured young male right-dominant subjects. Useful for coupled-motion caution, not population-wide or asset-specific accuracy.

**S1 — Reproducible source evidence.** Pinned GLB, bundled Draco decoder, `forearm-source-manifest.json`, `forearm-landmark-review.json`, `forearm-frame-review.json`, and `forearm-annotation-template.json` at the baseline above. Intermediate decoded coordinates and the inspection projection were produced in scratch only; no source asset or accepted packet was edited.

Boda's preferred Andrew Biel *Trail Guide to the Body* remains an appropriate reference to incorporate by available edition/page. No book copy was accessed for this turn, and no passage, drawing or palpation instruction is represented as reviewed. No live WebGL motion test, accepted landmark, rig calibration, soft-tissue deformation or clinical measurement is established by this Researcher subtask.
