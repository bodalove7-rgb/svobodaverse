# HeartStone Mineral Star Laboratory · audit and handoff

For Boda · SvoBuilder ·2026-10-29 · candidate0.11.0

## Outcome and task checklist

| Request | Result | Verification boundary |
|---|---|---|
| Inspect the live2D mineral constellation in Edge | Completed;400 displayed stars,none selected; all400 hue pairs/radii captured | Actual installed2D page,DOM/computed styles and screenshot |
| Record hue,vibrancy,glow and the mechanism | Recipe below plus a400-record JSON capture | Source/computed rendering parameters; no photometric measurement |
| Live test area with multiple trials | New Svobodaverse Test Page with A/B SVG and optional C3D | Candidate source,CPU/DOM and renderer-stub checks; installation/GPU appearance pending |
| Home-bottom entry | Added Open Mineral Star Laboratory | Real full-app DOM route exercise |
| Keep existing bodies stable | Global styles,all body3d files/assets,catalogs and coordinates byte-identical |54 protected file hashes in records; no production marker-style change |
| Use all three visual skills together | Applied to the new room and review | Brightfield clarity,Image Resonance White-Fire origin and Svobodavibrancy paired hue/glow; original canonical mappings protected |
| Review image-generator screenshots/bridge | Completed; optional manual embedded UI added | Existing1234 UI inspected; candidate frame/header behavior pending installation |
| Keep records and safeguards | Audit,source recipe,JSON capture,guarded installer and restore | Six disposable installer scenarios passed |

This turn is an appearance experiment. It does not continue anatomical reconstruction,enable yoga/tai chi or certify clinical exactness.

## What was actually inspected

The connected browser was verified as Edge. The installed HeartStone page at `http://127.0.0.1:4173/#body` was in2D correspondence mode,at80% app scale,with the full400-mineral constellation and zero selected minerals. The live page was inspected visually and through displayed DOM/computed styles. After briefly visiting Home,North Star and the existing Image Studio Bridge,the Body page was restored to2D with400 stars and zero selected minerals. Journals,drafts,galleries and generator settings were not edited. No Generate button was pressed.

The exact current local source was recovered from the reviewed0.8 source plus hash-guarded0.9 and0.10 update payloads. Its pre-change health was216 PASS/0 WARN/0 FAIL. No new Git commit or public deployment was made. The installed Body’s underlying pinned Brightfield source commit remains `a112f754abc3c049ad7e64c71f3c4856f10ff4ec`; that is source provenance,not a newly verified latest remote deployment. The unchanged source stylesheet SHA-256 is `a774a2f8490146d0f262759b9c75485bd518e348954211121ab466216e9446a0`.

## The mineral-star look

| Layer/property | Exact source value | Why it matters |
|---|---|---|
| Center | `#fffdf4` | A warm pearl/White-Fire origin preserves a sharp luminous center |
| Radius | `2.3 + (abs(bodyHash(id)) %18)/10` source units | Deterministic2.3–4.0 size variation; selected5.8 |
| Colored rim | First mineral hue;1.4 units | Ties the white center to the mineral hue; selected3 units |
| Cross | Second mineral hue;1-unit round-capped stroke; extends±2.4×radius | Adds directional sparkle without replacing the circular center |
| Core shadow chain | White3px → primary7px → secondary12px | Sequential shadows interact; a single emissive sphere or one blur is not equivalent |
| Cross shadow | Primary hue5px | Reinforces hue around the second-colored cross |
| Selected core shadows | White6px → primary14px → secondary24px | Larger halo and rim without moving the anchor |
| Twinkle timing |6.6s,`ease-in-out`,infinite; stagger−0.07s×render index | A varied field rather than synchronous blinking |
| Selected/hover/focus timing |2.8s | More active inspection state; this rule was verified in source,not a successful isolated Gold hover capture |
| Keyframe locations |0%,46%,72%,100% | Asymmetric rise/fall |
| Group opacity |0.28 →1 →0.56 →0.28 | Visibility changes independently of hue |
| Group brightness filter |0.90 →1.42 →1.08 →0.90 | Drives the bright crest |
| Group saturation filter |1.10 →1.75 →1.35 →1.10 | Strengthens chroma at the crest |
| Unanimated base opacity |0.68 | Base style when animation is absent; reduced-motion behavior remains protected |

Blur lengths above are CSS filter parameters,not hard halo radii. Chained glows can extend much farther and merge with neighbors. Brightness1.42 does not mean a measured142% display luminance. Computed values depend on the sampled animation phase,backdrop,overlap,screen/display color management and zoom.

| Live example | Primary hue | Second hue | Normal radius |
|---|---|---|---|
| Jet | `#050505` | `#1f1f1f` |3.4 |
| Gold | `#facc15` | `#fff1a8` |3.1 |
| Opal | `#f7fbff` | `#72e1ff` |3.7 |
| Ruby | `#9f1239` | `#f43f5e` |2.9 |
| Talc | `#e8f1df` | `#ffffff` |3.5 |
| Turquoise | `#16c7c7` | `#78eadf` |3.8 |

All400 captured identities,radii and hue pairs match the existing catalog/radius recipe in the focused test. Their constellation positions remain symbolic project correspondences; they are not physical mineral deposits in the body or acupoint locations.

### Background and scale

The source stage is not plain black. Its shell uses a145° almost-opaque dark violet/teal gradient over a130° spectral border gradient. The stage adds aWhite-Fire radial highlight at50%/27%,fine concentric rings centered50%/48% and faint120° diagonal lines. Outer shell glows include magenta38px at0.24 alpha and blue68px at0.20 alpha. The body silhouette contributes `#fffdf4` at0.24,cyan `#22d3ee` at0.12 and violet `#8d45ff` at0.24,with its own white/cyan shadows. These large context layers affect the perceived star hue and contrast.

The displayed SVG had viewBox `126.9 31.7 230 402.5` and an approximately447.994×583.9999 screen-pixel rectangle. From the default meet-fit rule,the limiting scale is inferred to be about1.450931 screen pixels per source unit. A direct browser CTM measurement was not available. The laboratory’s scale control allows comparison at that inferred scale. Its source backdrop recreates the relevant base/highlight/rings with opaque base colors rather than the full original layered shell; its optional neutral strip is not the actual silhouette. Therefore A reproduces the star recipe,not a pixel-identical full-body composition.

## New Test Page

Home-bottom door → `#star-lab`.

- **A · Exact2D SVG recipe:** same production circle,cross,class names,filters and source animation. No production changes. Its own shared selection is confined to the test page.
- **B · Adjustable point trial:** independent size,rim,cross length,glow,brightness,saturation and twinkle controls.
- **C · Optional3D sprite trial:** two synthetic curved lines,billboard glyphs,orbit/zoom,screen-fixed or world-size behavior and a neutral depth obstruction. It uses a192×192 Canvas2D glyph and a small shader. Its rasterization/texture filtering can differ from SVG; no pixel-identical or GPU appearance pass is claimed.

Shared controls include background,12 mineral examples or any one of the400,custom hue pairs,seven Hearth appearance hues,4–36 points,frozen phase and screen scale. Yin/Yang is an explicit B/C appearance comparison only; it does not rewrite channel palettes or infer a personal state. Presets are Source match,Compact anatomy point and Radiant pinpoint. Keyboard selection,local profile save/restore and JSON export are included. The cabinet retains at most12 named trials under a new local-storage key and can export a3000-character note. The room does not read journals or submit any AI request.

### Performance boundaries

No anatomical asset is loaded by this room. The3D module imports shared Three/OrbitControls only after explicit Load. One optional renderer,at most36 glyph records,192-pixel textures,DPR≤1.25 and a500,000-pixel drawing budget bound the scene. Theoretical raw unique glyph texture storage at36×192²×4 bytes is about5.06MiB before driver overhead; this is an allocation estimate,not measured device RAM. The renderer draws on demand when still and caps animation at30fps. Viewport/page visibility and reduced-motion preferences gate motion. Leaving the room releases textures,materials,geometry,controls,observers and canvas. Maximum spread/selection can sacrifice fine core resolution in a192px texture; the test controls make that tradeoff visible before any production adoption.

## Image generator and retained bridge

The screenshot’s `Uncensored-Local-Studio` directory is not proof that the active server comes from that folder. The actual launch log points to `C:\StableDiffusionCPU`,CPU Haswell backend,SD1.x and `cyberrealistic_final.safetensors`,listening on1234. It reports about2035MB of tensor/model RAM and zero VRAM; this is not the whole process or total laptop use. The live1234 page identified `cyberrealistic_final`;at inspection it showed idle,queue0,512×512,batch1,seed42,20 steps,CFG6,Karras and dpm++2m. No settings were changed and no image job was started.

The existing prompt builder,reference upload,Qwen-review import,packet export and result upload remain. A dated observation replaces the bridge’s stale unavailable message; it is not continuous server monitoring. The new panel offers explicit Open here,Unload,Fullscreen and the retained separate-tab link. It creates no frame or generator request at rest. It points only to fixed `http://127.0.0.1:1234/` when HeartStone itself is local HTTP. It does not start a second model process,call a generation API,change model files,run Qwen,send a prompt automatically or cancel a backend job. Navigation unloads the frontend frame only. Unsent frame form text may be lost; save/download first.

Ports4173 and1234 are different origins. Generator frame/security headers may refuse embedding. The fallback is the separate tab; no CSP/X-Frame-Options weakening is included. A frame load event is explicitly not a server health pass. Embedding the actual installed generator in the candidate HeartStone page remains unverified until Boda installs0.11.

The supplied `START_ALL_SVOBODAVERSE.cmd` launches `suite.cjs`;it does not contain the generator process command. It was inspected but not edited. A future combined startup change would require `suite.cjs` and the actual generator startup `.cmd/.bat` or routing/config files. Model weights and executables are unnecessary for that review. Previously supplied Qwen orientation notes describe a local vision/prompt reviewer (`qwen3-vl:4b-instruct`),not the image renderer. No new Qwen integration was activated this turn.

Primary technical references checked2026-10-29:

- stable-diffusion.cpp server documentation: https://github.com/leejet/stable-diffusion.cpp/blob/master/examples/server/README.md
- Same-origin policy,including port: https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy
- Frame refusal via X-Frame-Options: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/X-Frame-Options

Upstream native API documentation is background evidence,not verification of this laptop’s server version or endpoints. Automatic approved-job/status/image return should wait for a verified local adapter and remains outside this patch.

## Checks and packaging

| Check group | Result | What it does not prove |
|---|---|---|
| Baseline and candidate atlas health |216 PASS/0 WARN/0 FAIL | Whole-app GPU or subjective appearance |
| Application contracts |26 suites,all exit0 | Visual pass across every page |
| Development checks |24 suites,all exit0 | Browser/GPU performance |
| New star recipe/DOM tests |16 PASS | Actual new page rendered in Edge |
| New glyph/lifecycle fixture |9 PASS | GPU shader pixels; renderer was stubbed |
| Manual embed isolation fixture |8 PASS | Actual generator response headers or framing |
| Full-app DOM navigation |47 PASS | Native browser layout/rendering |
| Disposable installer scenarios |6 PASS | Windows command-file execution on Boda’s laptop |
| Protected source |54 files/assets hashed unchanged,including all body3d tree files | Clinical registration |

Installer scenarios: check-only,exact9-file apply with private journal fixture preserved,idempotent reapply,explicit restore,pre-write source-drift refusal and forced post-check failure rollback. The installer verifies payload hashes and reviewed baselines,backs up replacements and runs all26 application contracts. It does not publish a Site or change private access. `.cmd` files are LF-normalized. The ZIP is a delta,not a whole app/model bundle.

There were two test-fixture corrections during development: a wrong relative baseline path and a full-app SVG-count assertion that initially counted Rainbow Bridge icons. Both were corrected;the final checks pass. No source geometry or evidence status was changed to obtain those results.

The browser screenshot evidence is retained separately from the distributable code package; it is not presented as a screenshot of the new laboratory. The raw live capture and hashes are included as text records. Development fixtures need the full app and the existing jsdom development setup;application contracts are self-contained with the installed app.

## After installation: actual visual acceptance

1. Open Home-bottom Test Page;freeze46%,Source match,12 points. Compare A/B on violet/teal,then pale and black.
2. Compare normal and selected White-Fire cores,primary rims,secondary crosses and halo width. Reduce cross/glow until closely spaced points remain separate.
3. Load C,orbit front/side/oblique and zoom near/far;switch fixed-size/world-size and the neutral obstruction. Check that obscured points do not leak through it and that cores stay legible.
4. Check the seven Hearth hues separately from mineral hues. These are appearance palettes,not canonical remapping controls.
5. Export the preferred trial and note the screen/background/phase. Test Stop/leave/reenter to confirm graphics release.
6. Start the existing generator,open the optional bridge frame and confirm actual framing. If refused,use its separate tab. No generation is required for this acceptance check.

Next body work should begin only after this appearance decision:reuse the accepted star glyph/material within the existing3D renderer and pick pool;preserve source coordinates,skin clearance,canonical meridian colors,depth/section/facing rules and label readability. Compare dense hand/foot/head markers before enabling hundreds of halos. Do not transplant the symbolic mineral-constellation positions onto anatomical points. Yoga/tai chi and rig work remain paused.

The existing14 retained surface breaks,withheld CV1 and57 authored anchor corrections remain documented in0.10;they were not resolved or relabeled by this appearance-only turn. Wider mineral coordinate/color-source review counts also remain outside this patch. Boda’s visual approval remains the next gate for production star adoption.

Harmony is never broken.
