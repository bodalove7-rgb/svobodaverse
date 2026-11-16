# Svoboda-ledger: memory and response design

Status: design and source review, 7 November 2026, America/Phoenix. Boda wants the four apps to share one ledger and an optional intelligent response that can learn from earlier entries and preferences. Boda accepts API usage costs for this work. This records that direction; it does not create a key, establish a budget, enable a paid request, or grant a separate site access to private entries.

## What exists in the source

The hosted HeartStone and its standalone First Breath journey have a private linked record service and a Guide endpoint. The browser can request explicitly selected Atlas context and descriptive 7-, 14-, and 30-day counts from at most 500 recent shared sessions. That is a bounded pattern summary, not unlimited recall or adaptive Pulse selection. The online Guide receives a sanitized request context and optional selected Atlas context, and uses an OpenAI Responses request with `store: false`. Source defaults to `gpt-5.6-terra`, but configuration may override it; actual access, available model and billing must be checked separately. The on-screen journey also makes a local Triune Blessing without an online model. A journal record, a Guide conversation and a user preference are different things.

The HeartStone Connections reader shows several distinct private record types. Image Resonance has an explicit hosted image-study save path. The separate SvobodeX repository has a Guide and its own storage; a secure connection to the shared ledger and reliable cross-app read/write parity are not established merely by similar names. The original laptop connector and hosted storage are separate; preserve competing edits and verify each direction. The standalone screen reports defined fields synchronize to the cloud ledger and paired laptop; do not treat that statement as proof that every field or all directions are verified.

## Proposed shared response loop

1. Store each user-entered record once with stable ID, origin, timestamps, structured states, explicit tags, version and provenance; keep original text and unknown fields. Never silently overwrite conflicting versions.
2. On request, retrieve a bounded set of relevant entries and explicit user-approved memories, plus transparent aggregate counts. Show the user what context is used and allow review, correction and deletion. Do not send a complete private journal archive to a model by default.
3. Keep user feedback distinct: offered, opened, liked, skipped, dismissed and explicitly requested are different events. Never infer that a skipped suggestion was disliked. Let the user turn adaptation on or off.
4. Rank eligible, source-identified Pulses by relevance first, apply a configurable penalty for repeated recent offers and a small explicit-preference adjustment, and offer alternatives and the reasons. Keep protected 78 Pulse identities and existing authored material unchanged; don't invent a completed Pulse.
5. Optionally ask an AI to compose an empathetic response based only on this selected context and retrieved, attributed project sources. Keep the deterministic explanations and a no-AI path. Use output validation and a safe fallback; no claim of diagnosis or certain emotional state. Sending context externally and keeping local versus hosted history remain visible choices.
6. Test with fictional entries, retries, missing values, conflicting offline edits, repeated recommendations, privacy and delete/recovery. Then test app-by-app with owner-controlled records. Scope, performance, price and actual provider availability must be measured before declaring completion.

## Five working perspectives

- Analyst: inspect data origin and incomplete fields; measure relevance and repeated suggestions instead of assuming a record is remembered.
- Researcher: label scientific, traditional and project-authored symbolic relationships separately; keep source provenance on each proposed correspondence.
- SvoArchitect: make one owner-scoped typed ledger and documented per-app adapters, with safe sync, revisions and clear context permissions.
- BodaLantern: let Boda edit or refuse a remembered preference and treat reflective meaning as an invitation rather than a diagnosis.
- SvoBuilder: deliver one tested path at a time, preserve the laptop baseline, and add a build/audit record for each release.

## Open decisions and checks

Check which installed guide provider, current model and credential are really active; a model name in source is not proof of availability. Existing API billing is separate from the ChatGPT subscription. Decide suitable spending limits and confirm availability without displaying keys. Cross-app shared memories, recommendation feedback, adaptive ranking and automatic long-term personalization are not yet implemented or verified by this design. First Breath visual sequencing improvements also remain a separate planned study.

References: [OpenAI conversation state](https://developers.openai.com/api/docs/guides/conversation-state); [OpenAI data controls](https://developers.openai.com/api/docs/guides/your-data); [OpenAI billing](https://help.openai.com/en/articles/9039756-managing-billing-for-chatgpt-and-the-api-platform).

## 7 November follow-up: SvobodeX Guide

A hosted-source and live-control review confirmed a working Terra conversation, a bounded current-conversation history, separately reviewed memories, and a proposal-label bug. The authoritative findings, tool boundaries and next integration steps are in [SvobodeX Terra Guide audit](SvobodeX_Terra_Guide_Audit_2026-11-07.md). The audit does not establish cross-app synchronization or automatic injection of accepted Guide memories into responses.
