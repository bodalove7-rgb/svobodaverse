# P29 · Paired renderer settings and Qwen closure gates

Date:10 November2026 America/Phoenix. Baseline: HeartStone source46f0d95034787caf8408ec41987a07157c97d9d7, hosted v82. This increment changes the hosted receipt path only. The parent owns publication, current live browser checks and paid consultations. Historical local Suite source is inspected ancestry, not a certified current laptop installation.

## Concrete source finding

The inspected `phase6-source-review/Source/lib/image-worker.cjs` uses the existing outbound paired connection. It claims a hosted image, saves the native request identity before polling and does not repeat an uncertain submission. Its submit call fixes384×384,12steps,CFG6,dpm++2m andKarras; it does not read Guide-recommended settings or a negative prompt. It posts `settings:{width,height,steps}` alongside image progress. Before P29 the hosted image-progress route discarded that nested object, so actual reported values were absent from the browser even when supplied by the worker.

This difference explains why a512×512/24-step Guide proposal cannot be described as the actual render configuration. The positive prompt reaches the paired worker; the historical worker chooses its own settings. The source establishes that implementation, not that Boda's currently installed worker is byte-identical. A new live receipt is required before claiming the current settings.

## Bounded implementation

`lib/image-worker-receipt.mjs` provides pure ESM observation validators; it imports no browser-global contract. Image-progress now retains the paired worker's bounded reported width,height,steps and any supported CFG,sampler,scheduler,seed or negative-prompt-presence values. It does not coerce numeric strings, retain arbitrary fields, save negative-prompt text, execute commands or change a render request. Missing and invalid fields remain explicit. A later progress event without a settings object preserves the prior timestamped settings receipt for that same immutable job.

The record class is `paired-worker-reported-request-settings`, with `rendererVerified:false`. These values are neither Guide recommendations nor a native applied-settings attestation. The current historical worker reports only three fields; CFG,sampler,scheduler,seed and negative-prompt presence therefore remain unreported in a live receipt unless the installed worker actually supplies them. No values are filled from historical source or from the Guide's draft.

On a newly delivered PNG, the server separately reads bounded width/height from its IHDR header. This `delivered-png-header-observation` is a file observation, not evidence for sampling steps,seed,guidance,negative text,checkpoint identity or visual correctness. Existing completed jobs are not retroactively assigned settings or dimensions. Upload repetition keeps the original completed source and result.

Studio job cards show the stable job identity, the worker settings receipt and missing fields, its own report timestamp and delivered PNG dimensions when present. This lets a later saved image-study retain the actual receipt through the existing explicit Keep action. The new fields do not start a model request, render, local installation, migration or new background polling loop. Existing Guide prompt validation and source ownership checks remain unchanged.

## Local access observation and Qwen boundary

Parent P29 live observation: attaching the existing local studio tab again hit browser focus-emulation failure. Navigating a usable hosted tab to the known local studio address returned `Cross-site access is not allowed.` No origin,CSRF,host,authentication or network-exposure guard was weakened. Therefore this audit does not claim Qwen inference,installed-model inventory or direct local applied-settings inspection.

The inspected local `qwen-vision.cjs` is a distinct Ollama vision-review path. It lists installed local Qwen models, confirms vision capability, accepts an existing local Studio image identity or the supplied trial landscape, and returns a bounded JSON review with at most three corrections. It does not render images,install a model,train on preferences or run secretly as part of a hosted Guide turn. The SvobodeX legacy Local Qwen selector is a separate staged interface and is not this Image Resonance review path.

## Finite next acceptance

| Gate | Exact acceptance | Remaining limitation |
| --- | --- | --- |
| Hosted settings receipt | One deliberately queued image produces a paired-worker report; browser displays only supplied fields with missing values explicit. | Source tests do not establish the installed worker's actual report. Parent records live result separately. |
| Delivered artifact | New PNG output dimensions are recorded independently and agree with the displayed file. | Dimensions do not validate the telescope or any other depicted structure. |
| Direct local Qwen | In the normal laptop Studio, list installed vision models and review the existing generated telescope by stable local job ID; retain model,source-image hash,completion and actual review. | Currently blocked through the connected browser path. No new render is necessary for this Qwen gate. |
| Full reviewed settings | A compatible local adapter accepts an allowlisted exact settings packet and returns its native request/capability receipt, preserving no-auto-retry behavior. | Hosted-only changes cannot make the current fixed-settings worker apply a proposal. |
| One Guide interface | A versioned outbound review adapter returns the exact local Qwen review to the private shared conversation, distinguishing generated review from accepted correction. | Requires a verified compatible local worker update; not implemented or installed by P29. |

The next local adapter should extend the existing outbound connection rather than expose Ollama or the renderer to public origins. Capability discovery,explicit source selection,stable action identity,bounded timeouts,interrupted/uncertain state and a no-auto-repeat rule must precede any Qwen job transport. Source/destination rights remain those of the already paired owner. No new provider key or second hosted model is required for this architecture.

## Verification

Five P29 tests cover partial worker reports,unsupported or invalid fields,independent PNG dimensions,actual authenticated paired routes,foreign-device rejection,original provenance,receipt retention,idempotent result upload,owner privacy and safe text-only UI disclosure. The combined P29 receipt/P28 image/linked-service regression run passes30/30. Syntax checks pass for the new ESM module and Studio client; `git diff --check` passes. The parent runs a full build and actual compiled-route smoke before packaging.

Live status is not inferred from these fixtures. Publication,one controlled worker receipt and any actual Qwen result belong in the parent build report; the local protection block remains an explicit open gate.

## Root live result

One deliberate positive-only trial reused the exact saved P28 Guide draft. No new paid prompt call or automatic retry was made. Job b80a795f-eab6-4cdd-ad81-11aa3d5f32da reported model cyberrealistic_final, width 384, height 384 and 12 steps while generating, retaining those fields at completion on 2026-11-10T12:00:44.857Z. The delivered PNG header and the browser’s natural image dimensions independently read 384×384. The result was explicitly kept in Svoboda-ledger.

This differs from the Guide’s proposed 512×512 at 24 steps, confirming that the current worker retained its request preset. CFG, sampler, scheduler, seed and negative-prompt use remain unreported; native applied settings remain unverified. The local Studio still returned “Cross-site access is not allowed.” Qwen inference was not performed. The next gate is a compatible local adapter that accepts the reviewed settings and supports Qwen review with an actual receipt.
