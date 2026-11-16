# Svobo-Guide and Image Resonance · P28

Date: 10 November 2026 (America/Phoenix). Source baseline: HeartStone `d7dfc26b50ae399add90eaf510882bf5264fc1d6`, hosted v79. Scope: one retained conversation for image planning, a reviewable prompt handoff and honest renderer receipts. This record describes implemented source and fixture verification; the publication/live result belongs in the parent P28 build record.

## Result and current boundary

Svobo-Guide now has an explicit **Prepare an image prompt** conversation task. It prepares a structured, validated proposal containing a positive prompt, negative prompt, inspectable objectives and recommended settings. The proposal remains a saved owner-private conversation turn, with its original model text and completion/source receipts preserved. A completed validated proposal links to the exact turn revision and hash in Image Resonance. Opening that link does not replace an unsent prompt: Boda explicitly chooses **Use this Guide draft in my editable prompt**, then separately **Send one image request**.

The hosted Image Resonance adapter currently queues **the positive prompt only**. It does not apply a negative prompt, steps, sampler, scheduler, CFG, seed, resolution or checkpoint selection from this new proposal. The screen, export packet and queued-source metadata state that boundary. My image jobs now discloses the paired worker's reported model, step/steps, status and receipt time when those fields exist; that receipt is not proof that the proposal's recommendations were applied.

The existing local Qwen director/reviewer remains a distinct helper. Stable Diffusion remains the renderer. Chat drafting neither calls Qwen secretly nor starts an image job. No new provider, API key, model download, local installation or access-protection change is required for this implemented workflow.

## Reviewed source and what it means

| Shipped source | Finding | Implementation consequence |
| --- | --- | --- |
| `public/assets/image-resonance/samplers-schedulers-lora-guide.html` and its original DOCX | Supplied historical SD1.x guidance includes dpm++2m/Karras, roughly 20–28 steps and CFG 5.5–7 for a photographic starting point. | Proposal starts at 512×512, 24 steps, CFG 6, fixed seed 42 and batch 1. It explicitly requires loaded-model and installed-option verification; it is not a universal quality preset. |
| `public/assets/image-studio/QWEN_ORIENTATION_README.md` | The local Qwen setup is an offline director/reviewer, distinct from rendering and training model weights. | Preserve its role; present it as a future bounded helper behind the same Guide interface, rather than claim models have merged. |
| `public/assets/image-studio/QWEN_IMAGE_DIRECTOR_SYSTEM_PROMPT.md` | Review should cite visible evidence, preserve successes and limit revisions; PASS/PARTIAL/FAIL/NOT ASSESSABLE describe observations. | New draft carries concrete inspectable objectives. A later Qwen review should use the actual image and those objectives, not declare correctness from a prompt alone. |
| `public/image-resonance-studio.js` | Earlier workshop preview packets can use 384×384 and 12 steps. | Distinguish a quick preview proposal from a final structural-quality evaluation. Do not describe a 24-step recommendation as applied to a 12-step worker. |
| `lib/linked-service.mjs` image queue/worker progress routes | Queue accepts prompt/source; worker reports a limited progress receipt. | Keep that protocol intact and show only allowlisted receipt fields. |

The Analyst's P28 app-knowledge catalog makes the shipped Image Resonance/Qwen source guides discoverable through the existing bounded source-search tool. Exact source/chunk IDs, version and hash remain available for orientation and follow-up. This is retrieval from published app material, not a claim that the model holds every source document in its current context.

## Contracts and data flow

1. Boda selects `image-prompt` in full chat, or chooses **Chat with Svobo-Guide about this image** in the Studio. The transient dock reuses its existing conversation iframe and sends a same-origin authenticated workflow change. It does not replace the active unsent message or selected role. The SvobodeX embedded shell instead opens Body study doors in an independent HeartStone tab; it does not send a navigation message to a different-origin parent or accept that parent’s study context. The source-app marker is preserved in conversation URLs for reload continuity.
2. Existing managed chat calls the existing Guide once. The saved turn includes the selected workflow. A repeated nonce with the same request recovers the turn rather than charging again; reusing that identity with a different workflow conflicts.
3. Only a provider-completed turn can offer a validated `svobodaverse-image-prompt-draft/1`. Partial, invalid or prose-only outputs remain saved and clearly labeled; they cannot become renderer handoffs and do not automatically retry.
4. The exact source link contains only kind/id/revision/hash. Studio recovers the owner-private completed turn through the existing authenticated record endpoint and verifies its identity before displaying it. It renders proposal strings as text, not HTML.
5. Explicit **Use** copies the proposal into the editable form. Explicit **Send** queues one positive prompt plus the compact source reference. The server independently verifies owner, revision, hash, completion and valid proposal. Imported recommendations remain unapplied.
6. The existing My image jobs and **Keep in Svoboda-ledger** paths remain intact. The worker receipt is shown read-only when available. An explicit JSON export preserves the edited positive/negative prompt, recommendations and provenance for a direct local workflow.

The pure shared contract bounds prompt/title/objective lengths; allows only fixed renderer-setting names and finite numeric ranges; fixes batch to one; and rejects unknown setting fields. It does not accept executable commands, model paths or arbitrary tool endpoints. This validation is a proposal contract, not a newly implemented renderer adapter.

## Local service access and Qwen integration finish line

Parent live testing observed browser-control timeouts and a local response of `Cross-site access is not allowed.` Navigating a hosted origin through browser tooling is not equivalent to a successful direct local session. The Studio therefore provides an explicit laptop address-bar doorway to `http://127.0.0.1:1234/` while the local service is running. No CORS, CSRF or origin restriction was weakened. This record does not claim a successful live Qwen call or completed render; the parent live-test record must carry those observations.

| Work item | Current state | Defensible completion gate |
| --- | --- | --- |
| One Guide interface for image planning | Implemented and fixture-tested | Published live Guide produces a valid complete draft and Studio recovers the exact source. |
| One explicit hosted image request | Existing queue retained; source validation added | Parent explicitly submits one reviewed prompt and verifies the actual worker receipt/result. |
| Exact negative/settings application | Not implemented in hosted adapter | Version the paired laptop protocol, validate actual capabilities and allowlisted settings, then verify the renderer's applied-settings receipt before claiming control. |
| Qwen under the same Guide interface | Plan established; no hidden call | Inspect the actual local Qwen bridge/capabilities in a direct local session, then expose a bounded prompt-director/review action with provenance, timeout and no automatic render/retry. |
| Quality review | Objectives supported | Inspect the actual generated telescope against its tube, objective, mounting and tripod objectives; preserve successes and propose at most three targeted corrections. |

A single interface can coordinate the distinct tools without blending their identities: Guide holds the conversation and draft; Qwen can review a supplied draft/image when reachable; Stable Diffusion renders only an explicit request. Each step should store the actual input source, completion and tool receipt so later questions can explain what happened.

## Verification

Source tests use a fixture key and stub provider; they make no live provider or renderer calls.

- Eleven P28 tests cover strict contracts; once-only managed Guide completion; owner/hash queue-source checks; invalid/partial output preservation; exact Studio recovery with unsent-prompt protection; explicit submission; text-safe chat cards; one retained dock frame; authenticated workflow messages; and bounded worker receipt disclosure.
- Existing chat, selected-Body integration, dock and image-ledger provenance regressions are included in the combined verification command below. They cover preserved threads, partial reply recovery, selected study context, original blessing provenance and no automatic paid retries.
- `node --check` and `git diff --check` verify edited client modules and patch formatting.

```sh
node --test tests/image-guide-p28.test.mjs tests/terra-chat.test.mjs tests/image-ledger-provenance.test.mjs tests/svobo-guide-dock.test.mjs tests/svobo-guide-integration-p26.test.mjs
```

The final combined run passed **34/34**, including all eleven P28 tests. Client syntax checks and `git diff --check` also passed. Live Guide/queue/render/Qwen observations remain separate from these source tests.

## Compiled runtime correction before final P28 acceptance

The first P28 publication (`44f450b91a64a13b7266cfd9c37c71a42cf1b2aa`) exposed a module-initialization regression: the build converted the browser UMD contract to CommonJS, assigning `module.exports` while the server side-effect import still expected `globalThis.SVO_IMAGE_DRAFT`. The resulting undefined `.clean` access prevented all linked routes from initializing. Source tests had passed because their module handling differed from the production bundle. The parent restored the prior production version while the correction was verified.

The server now exports its validator directly from a pure ESM module, with no browser-global or UMD import dependency. Browser behavior remains unchanged, and an explicit browser/server parity test guards the two bounded contracts. The full framework rebuild passes. `scripts/test-built-linked-route.mjs` evaluates the actual compiled route in a VM with a stub Cloudflare environment, verifies that an unauthenticated request reaches the 401 authentication gate, and verifies authenticated read-only methods and bounded shipped image-guide quotation search. No provider call, real database mutation or render job is used by this smoke test. The corrected final combined contract/chat/dock/provenance test run passes 34/34.

```sh
node --experimental-vm-modules scripts/test-built-linked-route.mjs
```
