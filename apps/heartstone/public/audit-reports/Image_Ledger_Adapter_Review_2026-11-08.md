# Image Resonance ledger provenance and forearm asset review

8 November 2026, America/Phoenix. Recovered hosted source baseline: `8380c0bcdfb8a2ae82906bf30719e2fa36880a10`. This is the bounded Image Resonance continuation alongside the Ascension Spiral build. It records source and simulated-contract checks; it does not claim live image generation, completed four-app ledger acceptance or accepted anatomical motion. Recovery is the preceding saved hosted source/version. The laptop baseline, private audience and model/key configuration are unchanged.

## Existing Image Resonance flow

| Action | Reader/writer | Boundary |
| --- | --- | --- |
| Load saved blessing lines | Explicit chooser reads authenticated `GET /api/linked/image-response-lines` | Projects dates and the deterministic Triune Blessing only; does not expose the journal archive or Terra response text |
| Use one chosen excerpt | Editable preview then explicit Use | Selection/preview alone does not submit an image or save a record |
| Open hosted generator | Same-origin session draft handoff | Opens an editable prompt; no automatic render |
| Submit reviewed prompt | Explicit `POST /api/linked/images` | Owner-private queued job; a per-prompt request identity prevents duplicate submission within that page session |
| Process result | Paired laptop `image-claim`, `image-progress`, `image-result`; owner-private image route | Existing asynchronous local-renderer path; this review did not claim or execute a job |
| Refresh / Keep | `GET /api/linked/images`; explicit `POST /api/linked/record` with kind `image-study` | Refresh only reads; Keep writes the chosen completed job's study record |

## Localized gap repaired

Previously the chooser discarded record identity, so neither the submitted job nor its kept image study could identify the source blessing. The projection now returns the exact `first-breath-session` identity, revision and payload hash. The chooser keeps each option's identity separately, including when different journals contain identical text. Explicit Use supplies that reference, the `power`/`wisdom`/`love` field and whether the preview excerpt was edited. Legacy lines without exact metadata remain usable as unverified text; they do not receive fabricated references.

The workshop handoff and hosted generator carry the compact selection reference. The job's returned source metadata is retained when Keep writes its `image-study`. No extra journal quotation is duplicated in the metadata; the reviewed image prompt is the user-selected composition. The server validates that the exact source revision/hash and nonempty blessing field belong to the current owner. Source JSON is bounded as valid UTF-8 JSON instead of truncating a serialized string.

`edited` describes the excerpt at Use time. It does not certify that the final image prompt equals the original blessing, that later prompt edits preserve its wording, or that a generated image follows it. The current compact metadata records the latest chosen blessing reference; this is not a multi-source citation system. Terra's saved prose remains a distinct record and is not silently relabeled as a deterministic blessing.

## Verification and remaining acceptance

Four focused JSDOM tests pass in `tests/image-ledger-provenance.test.mjs`: duplicate-text identity; excerpt editing and unverified legacy metadata; explicit hosted submission plus returned source preservation on Keep; and draft handoff restoration with no automatic queue. Syntax checks pass for `image-ledger.js`, `image-studio/studio.js` and `image-resonance-studio.js`. Backend validation has separate contract tests in the companion Ascension build.

The Image adapter gate remains partial. Next: in the private hosted app, verify an explicitly chosen blessing handoff, a paired-device completed job, Keep and reopen with the same source revision, and interrupted-job recovery. No new generation was authorized by opening or refreshing the page, and none was executed in this review. Generic `image-study` records still use the existing record endpoint; this increment does not redesign its validation or the device adapter. A full reload does not restore an unsent in-memory submission identity. Those limits must not be represented as four-app completion.

## Forearm: exact asset context, unchanged acceptance gate

The current skeleton has 271 named nodes and SHA-256 `2d159eddbc12de45d84195fc56957b274e7086b00224c245f22ea9d8ea6409eb`. Nodes name the whole bilateral humerus, radius and ulna. No alternative more detailed registered skeleton, explicit radial-head center, distal-ulnar-head center, styloid witness or humeral epicondyle node was found among the shipped model assets.

The 353-node `ligaments.glb` provides useful adjacent source-specific inspection context on both sides: `Annular ligament of radius`, `Articular disc of distal radio-ulnar joint`, `Palmar radio-ulnar ligament`, `Ulnar collateral ligament` and `Ulnar collateral ligament of wrist joint`. Its SHA-256 is `0a534a7dbc1507e2e151b8ff101925a99d8a31414f1b6195e67cceebe667bd82`. These named tissues can help a reviewer locate regions, but their centers cannot substitute for a reviewed bone-articular center. Muscle node names such as radial head of flexor digitorum superficialis name a muscle head, not the radial bone head. Prose references in anatomy/attachment cards are not registered coordinates.

The six-item packet in [Forearm landmark and frame review](Forearm_Landmark_Frame_Review_2026-11-08.md) therefore remains the next dependency: proximal radial articular region, distal ulnar head, styloid witnesses, flexion frame, oriented frame/side convention and anatomical neutral reference. No axis, model, source vertex or body point was changed. No further generic sensitivity control or repeated study was added. Once that packet is reviewed, validate coupled motion and separate skin/point ownership through defined poses, then freeze the reusable contract for the next representative joint. A defensible calendar finish date depends on that anatomical evidence; source arithmetic alone cannot supply it.
