# Hearth-by-hearth color/contrast sweep and scoped app health — P26

9 November 2026, America/Phoenix. SvoBuilder source review of the owner-private hosted HeartStone source at `b60e853d0aa7a34dcdc7ee7efc085c319092f819` (private version74 at opening). The parent owns integration, hosted browser acceptance, publication and final dated audit registration. Laptop baseline, GitHub main, separate SvobodeX, runtime secrets and saved journal data are outside this patch.

## A finite sweep, with explicit progress

Boda asked for a systematic pass from Hearth1 through Hearth12. The versioned checklist is `hearth-sweep/status.json`; it records the actual `SVO_HEARTH_MAP` routes rather than assuming that each hearth is a single screen. A source review does not mark a live room complete. Begin with Home/Governance, open nested cards and linked documents deliberately, then move to the next hearth. Keep a concrete list of unvisited rooms instead of restarting the full app every turn.

For every route and its owned subrooms:

1. Classify reading surfaces separately from scientific images, source illustrations, color diagrams, status markers and protected wheel/geometry identity.
2. Inspect the active Crystal Clarity and Vibrant Hue treatments and preserve Original/reset. Check a light card's actual ink/backplate pair before calling it a bug: White/Crystalline family identity and a correctly paired light action can be intentional.
3. Replace unintended white reading backplates or incompatible foreground rules with the existing home-family tokens. Keep distinct gradients/partial borders, meaningful state and source labels. Do not apply a saturation filter to content ancestors.
4. Check expanded/nested cards, controls/focus, narrow layout, navigation/return and existing reduced-motion/offscreen behavior. Source arithmetic and DOM/CSS checks are separate from actual composited rendering.
5. Record exact routes, changes, validation, remaining rooms and next resumption point in Governance. Advance only after the named acceptance checks, rather than claiming all12 hearths complete from a global selector.

| Order | Hearth and existing family | Actual root routes | P26 status / next coverage |
| --- | --- | --- | --- |
| 1 | Home & Governance · Blue | `#home`, `#matrix`, `#audit-trail` | Source reviewed; one real Home reading-card defect fixed; parent live acceptance pending. Linked Matrix/correspondence/evidence documents need separate live readback. |
| 2 | Sacred-Scientific Classrooms · Yellow | `#classroom` | Queued; inventory all23 classroom chamber routes and their tools/subrooms. |
| 3 | 144 Heart-Field Atlas · Pink | `#heartfield`, `#twelve` | Queued; include Pulse cards and expanded reading panels, retain domain/Pulse meanings. |
| 4 | First Breath · White | `#firstbreath` | Queued; daily ledger/tag cards, Ray Day, memory and response panels; standalone is a separate acceptance surface. |
| 5 | Plant Kingdom · Green | `#plants`, `#animal-kingdom`, `#totems` | Queued; plant/oil reading cards and source profiles, preserve natural specimen colors. |
| 6 | Meridians & Five Elements · Purple | `#meridians`, `#field` | Queued; retain Five Phase, yin/yang and meridian data colors. |
| 7 | Chakra Room · Violet | `#chakras` | Queued; retain body-center source mapping and chakra colors within Violet framing. |
| 8 | Cosmic Clock · Crystalline | `#cosmic-clock`, `#realm-observatory`, `#star-lab` | Queued; clock/Spiral controls, source coordinate tables and star lab; keep calendar/time-scale identities distinct. |
| 9 | Holy Oil Room · Peach | `#oils` | Queued; encyclopedia, expanded source/library and safety reading panels. |
| 10 | HeartStone Body · Ruby Palm | `#body`, `#reflexology` | Queued; Scientific/Sacred controls, independent study viewers and point/attachment panels; keep anatomy/meridian scientific colors. |
| 11 | LAPIDIS & Mineral Earth · Seafoam | `#lapidis`, `#periodic`, `#structures`, `#phenomenal`, `#chromophores`, `#refraction`, `#gem-cuts`, `#remote-sensing`, `#earth-processes` | Queued; each named root and its child readers/viewers. Protected images/chemical diagrams retain source colors. |
| 12 | Find & Connect · Turquoise | `#master-index`, `#explorer`, `#viewer-hub`, `#field-lens`, `#northstar`, `#image-studio` | Queued; search/Field Lens output, directory cards, guide interactions and image-study provenance. |

Current measured scope: **Hearth1 in progress, eleven hearths queued**. This is not12/12 runtime coverage. The selected appearance is the existing Hearth-map Crystal Clarity/Vibrant Hue adaptation, not a new migration between `ledger-v1.1` and `uploaded-2026-10-25` canonical profiles.

## Hearth1 source finding and bounded fix

The Home realm key was omitted from previous family reading adapters. `styles.css` paints `.home-realm-key button` with `rgba(255,255,255,.86)` while the later readability stylesheet supplies pale `--ink` and `--muted`. This creates a real light-on-light reading risk; a hex search alone was not used to classify it. The key is an ordinary navigation reading backplate; the separate multicolor Home wheel and each realm identity are protected content.

`hearth-variation.css` now scopes the repair to `body.hearth-profiles #home .home-realm-key button`. Its backplate uses the existing Governance depth, panel and edge tokens, with three deterministic gradient directions. Text uses the active readable Hearth ink. Each realm's colored leading border remains `var(--realm)`; the multicolor wheel, geometry, coordinates, existing effects and saved appearance selection are unchanged. Original navigation retains the legacy treatment.

The exact input tokens remain the current Home/Governance mapping: depth `#0A1D3F`; Crystal Clarity panel `#0A1D3F`, ink `#69AEFF`, edge `#418BFB`; Vibrant Hue panel `#075CFF`, ink `#FFFFFF`, edge `#4181FB`. Derivative fields mix only the selected mapping's edge/panel with its depth (12–18%). Endpoint source-color contrast is at least **5.738:1 Crystal Clarity** and **13.453:1 Vibrant Hue**. These calculations do not assert pixel-sampled live contrast.

Governance's planner, dashboard, source/import library, historical reconciliation readers and sheet cards already have dark/navy or family-token reading surfaces in the inspected CSS. The Matrix's pale workbook action deliberately pairs dark ink with its light background; it is not the all-white-card defect and was preserved. P25's archive-owned Blue adapter also remains unchanged. Open/nested live acceptance still belongs to the parent browser sweep rather than this source-only review.

## Scoped health checks in this active turn

| App/surface | Actually checked | Result / limit |
| --- | --- | --- |
| HeartStone | Navigation dock and independent Body view regression; source lifecycle of exact-source forearm witness; Hearth1 owned styles and direct document assets | Navigation/return and async view restoration/disposal tests pass. Witness rendering checks document visibility/intersection and disposes owned source/decoder/geometry/materials. No GPU frame-time or all-room live pass is claimed. |
| First Breath standalone | Shipped `sky-lifecycle.js` ownership contract and shared linked-client scheduling | Replacement generation tokens dispose previous/late sky instances. Shared 20-second polling skips hidden documents; Web Locks serialize state when available and page fallback has weaker cross-tab coordination. No sacred journey replay or new entry submitted. |
| Image Resonance | Image-ledger provenance regression, hosted studio explicit submission and saved-image-study source path | Four provenance tests pass; source IDs remain explicit. No image queued, no model downloaded or generator run. Manual job refresh and full-document lifetime are not evidence of a continuous image poll. |
| SvobodeX | Separate deployment boundary retained | Its current Guide/Qwen/astronomy runtime and source were not opened by this subtask. Parent may add actual read-only observations; no4-app health claim is inferred from common naming. |
| Svobo-Guide / existing Terra engine | Provider-loop regression at test execution and current finite tool-budget source | Incomplete/unknown provider states, interruption, invalid/repeated tools and budget exhaustion remain explicit. No automatic paid retry. Architect's active journal completion work is validated separately after integration. |

### Verification evidence

**24 scoped regressions passed**, zero failures:

- `tests/navigation-dock.test.mjs` —3.
- `tests/body-view-continuity.test.mjs` —7.
- `tests/image-ledger-provenance.test.mjs` —4.
- `tests/terra-response-runner.test.mjs` —7.
- `tests/governance-dashboard.test.mjs` —3.

The direct-asset scan parsed **15 shipped HTML documents and229 direct local script/image/iframe/source/stylesheet references**, with zero missing files. This does not cover dynamically fetched assets, remote URLs or every classroom route. The syntax snapshot parsed **248 nonvendor public JavaScript and lib modules**, zero syntax errors; the parent will rerun relevant checks after other agents finish. `git diff --check` and the unchanged material script's `node --check` passed. No implementation-mirroring test was added solely for a reversible CSS rule.

## Resume and completion

Next: parent live-checks Home realm-key reading cards in both selected modes and Original/reset, Governance expanded/nested panels and the preserved archive. Then record any linked-document gaps as named Hearth1 follow-ups; move to Hearth2 only after Hearth1's actual coverage is resolved. Keep a rotating small lifecycle/performance sample alongside the color sweep, with exact pages and failures. Root source and dated audit are the recovery record; no private data migration is part of this patch.
