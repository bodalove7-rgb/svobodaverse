# SvoboDex project decisions

## Pending name decision

- Working name: **SvoboDex**
- Candidate name to revisit before branding is finalized: **SvobeeDex**
- Do not finalize the logo, app title, or public name until Boda chooses.

## People in the first prototype

- Boda
- Boda's mother
- Boda's brother
- Boda's uncle
- Boda's brother's fiancee is a possible future member, but is not included now.

## Brightfield prototype authorization

On 2026-07-15, Boda explicitly chose to skip the remaining preference review
and begin building the first prototype. Stage A is therefore authorized with a
provisional twelve-fold gate structure. The earlier opaque White-Fire center
has been superseded: Boda asked that the globe remain visible, with only an
unobtrusive SvobodeX/Global Guide entry point. The gate names remain editable
after visual review; implementation does not make them final canon.

The provisional first twelve are:

1. Family Board
2. Calendar & Plans
3. Family Rooms
4. Photo Hive
5. Search & Archive
6. Time & Weather
7. Books & Stories
8. Music & Harmony
9. Insects & Nature
10. Rocks & Discovery
11. Health & Care
12. Knowledge Share

Stage A includes:

- A flagship 3D Globe with coordinated Cosmic Globe and Ground Map modes.
- Family locations remain private. Boda authorized a precise private family
  home pin for himself and a place-level Haigler Creek pin for Uncle; precise
  addresses must stay server-side and outside model prompts and client source.
- Gate 11 expands into **Health & Care**, with HeartStone Body ancestry retained
  for the later anatomy explorer.
- Health features organize family-provided notes and link to authoritative
  references; they do not diagnose, prescribe, or replace professional care.

## Privacy gate

Use fictional sample messages, contact details, books, images, and events unless
Boda explicitly authorizes a specific private record. Never put passwords,
credentials, or private family records into source code, sample prompts, or
public pages. Precise location and future family-photo records require
authenticated, server-side storage and explicit audience controls.

## Governing purpose

- SvoboDex, Svobodaverse, and related tools exist to help Boda and his family
  better themselves through vitality, learning, reflection, care, connection,
  and beneficial life experiences.
- AI must serve family life and strengthen human-to-human connection. It must
  not replace family relationships, secretly judge people, or expand merely
  because a technical feature is available.
- Motherload rule for this work: preserve the breath, keep the first loop simple,
  and treat future capability as parked ancestry rather than automatic scope.

## AI planning gate

- AI chat and the Globe are the two flagship SvoboDex systems. Boda elevated
  both on 2026-07-16 and asked that their orchestration be exceptional.
- A project-scoped OpenAI API key named `Svobodex` has been securely provisioned
  to the local server environment. Its plaintext must never be exposed. API
  billing and usage remain separate from the ChatGPT subscription.
- Working assistant name: **Global Guide**. It is the connective center/context
  layer, not one of the final twelve gates.
- Global Guide is the only family-facing assistant persona. Model routing may
  change behind its server boundary only under an approved policy; it does not
  create a second assistant identity, voice, or memory boundary.
- The server-side model registry starts with **Terra** as the active default.
  **Luna** and **Sol** are installed only as inactive configuration options.
  Either requires its own documented test, safety/cost review, and Boda's
  explicit approval before it can receive traffic.
- `Terra`, `Luna`, and `Sol` are SvoboDex route aliases. Raw provider/model IDs,
  credentials, evaluation versions, limits, rollout flags, and fallback rules
  remain server-only. An inactive route cannot be activated by prompt text,
  browser parameters, or tool output.
- *Installed* means a registry/policy entry exists; it does not mean a model is
  downloaded locally, enabled for family use, or guaranteed by a provider.
- Specialized media and task models are registered by capability and may be
  invoked only for an explicit, narrowly scoped job. They remain subordinate to
  the single Global Guide persona and receive only the minimum relevant context.
- Keep three layers distinct: model routing chooses an approved inference
  route; tools perform typed, allowlisted operations; delegated workers are
  future visible multi-step job runners. A model is not a worker, and a worker
  is not merely a tool call.
- No delegated worker is activated in the first family pilot. Prepare only the
  interfaces and disabled feature flags needed for a later reviewed addition.
  Any future worker must be visible, immediately cancellable, bounded by goal,
  tools, data, time, and cost, and expose progress, sources, partial results,
  errors, and final preview.
- A worker may not autonomously write, save, send, schedule, purchase, upload,
  navigate, change permissions, recur, spawn another worker, or expand its own
  scope. Any future write requires a separately reviewable, narrowly scoped
  Apply approval and must fail closed on cancellation, timeout, or error.
- First active route: **Terra**, accessed online through a private authenticated
  server route. Boda approved implementation; usage controls and billing
  visibility are required before wider family access.
- First tool set: cited web search, read-only SvoboDex search, deterministic time
  and weather, and review-before-save drafts.
- Simple and Deep modes are available as a toggle to all four initial family
  members; the app does not permanently assign a mode by age or identity.
- Durable conversation history and opt-in memory are included in the flagship
  private pilot. The assistant may
  propose a memory, but it saves nothing until the family member confirms. Every
  saved memory exposes its text, source, privacy scope, edit, pause, and delete
  controls.
- Include the computer-use foundation in the first build: tool registry,
  permissions, feature flag, allowlist, confirmation contract, action log, and
  interface placeholder. Keep action rights and delegated execution disabled
  until a later isolated browser safety test and separate approval. It must
  never begin as direct control of family desktops.
- SvoboDex owns durable family state in its database. Send minimum relevant
  context to the model and keep health/contact/reflection information private by
  default.
- Health assistance is educational and organizational only: no diagnosis,
  prescribing, treatment decisions, or presentation as a clinician.
- No “uncensored model” requirement applies to SvoboDex. That preference belonged
  to earlier, separate avatar/image exploration.
- Final selection of the twelve gates remains deliberately deferred until this
  AI architecture is reviewed.
- Full rationale and phased architecture:
  `SVOBODEX_AI_ARCHITECTURE_DRAFT.md`.

## Calendar connections

- Outlook Calendar and Google Calendar connectors are available and responding.
- No real calendar event has been created, modified, shared, or deleted during
  setup.
- Connector access helps Codex plan and test workflows. Shipping calendar access
  inside SvoboDex will still require explicit family sign-in, consent, and
  application-level OAuth design.

## Cost posture

- GPT-5.6 Terra uses separate pay-as-you-go API billing; it is not included in a
  ChatGPT subscription.
- Proposed starting control: $20 in prepaid API credit, automatic recharge off,
  and an in-app usage indicator. Boda must approve the actual purchase and
  billing setup before implementation.
- Cloud media tools such as Fal and Descript are optional and may consume their
  own credits. The local Stable Diffusion generator remains the no-per-image,
  offline default.
- Full connector and plugin audit: `CONNECTOR_PLUGIN_AUDIT.md`.

## Codex connector preference

- Proactively tell Boda when an available or installable connector could
  materially improve a task.
- Name the connector, explain what it reaches and why it helps, and state whether
  installation, sign-in, permissions, privacy exposure, or external writes are
  involved.
- Do not install, authenticate, or write through a connector without the
  authorization appropriate to that action.

## Prototype 02: family geography and sky

- The preview card is the visual contract: recognizable Earth, twelve jewel
  cells, warm-gold connections, a deep cyan-magenta star field, and a radiant
  SvobodeX center.
- The initial public-style preview used broad regions only. That decision is
  superseded for the private authenticated family map by the specific-location
  authorization above. Friendly labels, not street-address text, remain the
  normal visible treatment.
- The persistent clock uses `America/Phoenix`, includes seconds, and stays
  visible on every screen size.
- Google Maps JavaScript, Google Weather, and Maps Grounding Lite are approved
  planned services. Browser-map and server-tool credentials remain separate,
  restricted, and absent from source control. Billing/account/key creation is a
  later user-confirmed security step.
- Maps Grounding Lite covers places, weather questions, and route duration; it
  is not the provider for general local news. News requires a separate cited
  feed or web-search layer.
- The existing Svobodaverse star field is a visual reference, not an
  astronomical catalog. SvobodeX must label illustrative stars honestly.
- The scientific Family Sky path is WorldWide Telescope for zoomable sky
  imagery, Astronomy Engine for local Sun/Moon/planet calculations and the
  100-year time control, and NASA/JPL Horizons for comets and small bodies.
- Craig's Star is a quiet, editable family-sky bookmark in memory of Boda's dad,
  Craig. It is not presented as an official astronomical designation.

## Working procedure

- Use full-procedure builds and analyses: do not skip applicable design,
  implementation, security, licensing, accessibility, fallback, verification,
  or deployment steps merely because Boda did not enumerate each one.
- Take the time the work requires—sometimes fast, sometimes slow, never rushed.
- Full procedure does not mean uncontrolled scope. Prefer complete, testable
  increments: **build the breath, not the universe**.
- Current flagship acceptance contract:
  `SVOBODEX_FLAGSHIP_ARCHITECTURE_V4.md`.
