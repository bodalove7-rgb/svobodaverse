# Image Resonance research and Qwen trial readiness — 0.29

Inspected 2026-11-01 UTC / 2026-10-31 Phoenix. This is a read-only source and supplied-media review. No Qwen inference, render job, download of model weights or app edit was performed by this research agent.

## What the supplied media proves

The PNGs contain embedded `sdcpp.image.params/v1` metadata. Their settings are not inferred from their filenames.

| Item | First PNG | Second PNG |
|---|---|---|
| File | Svobodaverse_Image.png | Svobodaverse_Image (1).png |
| Dimensions | 384 × 384 | 512 × 512 |
| Steps | 12 | 18 |
| Sampler / scheduler | dpm++2m / karras | dpm++2m / karras |
| CFG / seed | 6 / 42 | 6 / 42 |
| Model | cyberrealistic_final.safetensors | cyberrealistic_final.safetensors |
| Prompt | Mountains with pine trees. blue sky with clouds. nature scene. photorealistic. | Same text |
| Negative prompt | Empty | Empty |
| RNG | CPU | CPU |
| Generator commit | b5d8120 | b5d8120 |

Both visibly satisfy the requested natural landscape: pine-like trees, distant snowy mountains, blue sky and clouds. The first emphasizes a central mountain and brighter saturated sky. The second has a broader meadow, stronger depth layers, more small foreground details and softer distant mountains. These are human visual observations, not a Qwen verdict, botanical identification or proof of a real location.

The second test changed **both resolution and step count**. It has about 78% more pixels and 50% more steps; these files alone cannot isolate what the extra six steps contributed. Matching seeds across different dimensions does not give a controlled comparison of the same composition. PNG metadata does not contain elapsed job time. Use job started/completed timestamps for that comparison. A useful next comparison holds dimensions, prompt, seed, model, sampler and scheduler fixed and changes only steps; no such additional job was started here.

| Animated still | Duration | Decoded frames | Picture | Audio |
|---|---:|---:|---|---|
| Svobodaverse_Animated_Still.webm | 7.900823 s | 191 | 640 × 640 VP9 | None |
| Svobodaverse_Animated_Still (2).webm | 7.246379 s | 162 | 640 × 640 VP9 | None |

The first animation uses the first landscape; the second uses the second landscape. The sampled contact sheets show gentle whole-image scale/light changes. Trees and clouds remain fixed relative to each other. This agrees with the existing Suite animated-still exporter, which animates a canvas view of one image. It is not evidence of a video diffusion model or newly synthesized scene motion. Nominal WebM `r_frame_rate=1000/1` is a timestamp/time-base artifact here and must not be described as 1,000 rendered frames per second. Frame count divided by duration is roughly 24.2 and 22.4 frames/s over these files, respectively. The second animation also has faint lettering-like marks near its lower edge; authorship or exact cause cannot be established from the supplied frames.

Originals were not changed. The research folder contains metadata with SHA-256 hashes, a comparison sheet, and four-frame contact sheets at 0, 2, 4 and 6.5 seconds.

## Choice labels and compatibility

`generator-choice-labels.json` supplies concise parenthetical descriptions for all 20 requested sampler IDs and 17 scheduler IDs, preserving the original values. Apply labels to **the running native server's returned choices only**. An unknown future choice should retain its original name. The dictionary must not turn an option into a compatibility or image-quality promise.

`normal` is an alias of `discrete` in upstream SD.cpp. LCM and TCD require appropriate trained models/adaptations for their intended few-step workflow. A FLUX or LTX-oriented schedule does not change the architecture or capability of the loaded SD1.x checkpoint. Retain the currently working `dpm++2m` / `karras` pairing as Boda's observed baseline.

The embedded PNG source commit is `b5d812008eb7082a238fc589444544b3278187ae` (2026-07-11). Its code has 18 sampler methods. The reviewed current upstream commit `c6dfa9def12fd0cb36ac7149ba30a75792bedbf0` (2026-10-31) adds later choices, including DPM++ SDE methods and LMS. The requested 20-name dictionary anticipates the two SDE names, but does **not** authorize adding them to an older running backend. `lms` and `llada_image` are excluded unless the native server itself advertises them.

The existing Suite already reads `/sdcpp/v1/capabilities`, builds dropdowns from `c.samplers` and `c.schedulers`, and validates submitted values against those lists. Decorating those display labels is a small compatible change; altering the submitted strings would break native validation.

## Qwen: what works and what is still missing

The older `heartstone-kingdom-work/local-qwen-review/QWEN_REVIEW_IMAGE.ps1` is a genuine single-image vision-review helper. It:

1. Reads installed Ollama tags from `http://127.0.0.1:11434/api/tags` and offers installed names matching `qwen.*vl`; it never pulls a model.
2. Reads written objectives, optionally through a `svobodaverse-image-handoff/1` packet.
3. Reads one JPEG/PNG/WebP under 12 MB and sends its base64 bytes in the user message's **`images` array** to local Ollama `/api/chat`.
4. Requests one non-streaming answer (temperature 0.2, context 4096, output limit 800, timeout 900 seconds, `keep_alive:0`).
5. Saves a `svobodaverse-qwen-review/1` JSON with `imageSupplied`, exact model tag, objectives, review text and `renderSubmitted:false`.

Its tag regex is a useful inventory filter, not full proof that a model accepts vision. A newer UI can additionally read Ollama `/api/show` capabilities and require vision support. The orientation document names `qwen3-vl:4b-instruct`; this is an intended tag, not verification that the laptop currently has it installed.

The Suite's existing `/svobodex/api/guide` route calls the configured Ollama model but constructs text-only messages. It does not forward an `images` array. **Pasting an image filename or its prompt into this Guide would not be a genuine image review.** Image Resonance currently exports a handoff packet and imports a finished Qwen JSON; it has no direct live vision-review endpoint in 0.28.

A Qwen review does not edit the image itself. It can describe the supplied picture, compare it against objectives and suggest a revised prompt. Boda may then choose whether to generate another image. The current still-image adapter sends text-to-image requests; a prompt revision would create another image, not guarantee preservation of this image's composition. Genuine image-to-image editing needs a separately verified image-input/model path.

## Concrete bounded trial prepared

`qwen-landscape-review-packet.json` contains the second PNG's verified prompt and metadata, hash, and review objectives: check the five requested scene qualities, preserve successes, propose at most three corrections, state uncertainty and do not start a render. The older helper reads its subject/context/positive/negative fields, so essential objectives are also in `context`.

To claim a trial actually completed, root needs evidence of a reachable installed vision model, a request that includes the PNG bytes in `images`, and a nonempty returned review associated with this PNG hash. Use an available authorized local UI/helper; do not treat a text-only Guide answer as image inspection. If no usable route is reachable from this session, report the trial as prepared but not executed and expose a local one-review action in the upgrade. Do not silently download model weights or substitute a cloud provider.

A direct local review action can reuse the existing inventory and return schema, with the Suite's normal session/CSRF protection, explicit model choice, single upload, image/size checks, one running review, visible elapsed timer, fixed loopback Ollama destination and no auto-generation. Avoid forwarding family boards or journals as background context for this image-only trial.

## Sources and local evidence

- [SD.cpp generator commit — enum and implementation source](https://github.com/leejet/stable-diffusion.cpp/tree/b5d812008eb7082a238fc589444544b3278187ae)
- [SD.cpp current reviewed denoiser implementation](https://github.com/leejet/stable-diffusion.cpp/blob/c6dfa9def12fd0cb36ac7149ba30a75792bedbf0/src/runtime/denoiser.hpp)
- [SD.cpp current enum names and normal alias](https://github.com/leejet/stable-diffusion.cpp/blob/master/src/stable-diffusion.cpp)
- [SD.cpp native server API and runtime capability discovery](https://github.com/leejet/stable-diffusion.cpp/blob/master/examples/server/api.md)
- [Official Ollama vision API: image bytes alongside text](https://docs.ollama.com/capabilities/vision)
- [Official Ollama repository vision documentation](https://github.com/ollama/ollama/blob/main/docs/capabilities/vision.mdx)
- [Gradient estimation sampler authors' repository](https://github.com/ToyotaResearchInstitute/gradient-estimation-sampler)
- [Trajectory Consistency Distillation authors' repository](https://github.com/jabir-zheng/TCD)
- Local evidence: PNG metadata; decoded WEBM frames; `continuity-0.28/suite/lib/studio-engine.cjs`; `web/image-studio/studio.js`; `web/image-resonance-studio.js`; `server.cjs`; `heartstone-kingdom-work/local-qwen-review`.
