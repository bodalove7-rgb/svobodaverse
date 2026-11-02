# SvobodeX flagship architecture — Globe + Global Guide

Status: approved direction, implementation in progress  
Date: 2026-07-16  
Governing phrase: **Build the breath, not the universe. Harmony is never broken.**

## Product shape

SvobodeX has two equal flagship systems:

1. **The Globe** is the visual, spatial family home.
2. **Global Guide** is the app-wide intelligence that helps the family explore,
   understand, plan, create, and connect.

The twelve rooms, family records, and future tools surround these two systems.
The Guide is integrated with the Globe but is not embedded in either renderer.
That separation keeps the map usable when AI is unavailable and prevents an AI
failure from breaking the family world.

## Globe architecture

### Cosmic Globe

- Svobodaverse visual ancestry: deep `#030416`, indigo/plum/cosmic blue,
  NASA Blue Marble, restrained cyan/violet atmosphere, and filmic contrast.
- Custom Three.js Earth for the whole-world experience.
- Astronomy Engine supplies the current Sun direction and Moon information.
- The visible Sun and Earth lighting must use the same calculated vector.
- The day/night boundary is astronomically calculated; the imagery itself is
  not described as live satellite imagery.
- The first star dome is a deterministic aesthetic field and is labeled as
  symbolic, not as Gaia, a satellite feed, or a 100-year catalog.
- The twelve SvobodeX rooms remain a separate peripheral application layer.
- Craig's Star remains a gentle family memorial overlay, not a catalog object.
- Runtime asset and library provenance is maintained in
  `THIRD_PARTY_ASSETS.md`; notices and source credits remain with every
  distribution.

### Scientific coordinate contract

The reviewed implementation baseline is Astronomy Engine `2.1.19` and Three.js
`0.185.1`. The lockfile, rather than a floating package range, determines the
resolved production versions. A dependency upgrade requires a separate visual,
astronomy, performance, and license review.

At a UTC `Date`, the Earth-fixed Sun direction is calculated as follows:

1. `GeoVector(Body.Sun, date, true)` returns the aberration-corrected
   geocentric Sun vector in Astronomy Engine's J2000 mean-equator frame (EQJ).
2. `RotateVector(Rotation_EQJ_EQD(date), vectorEqj)` applies precession and
   nutation to obtain equator-of-date coordinates (EQD).
3. `SiderealTime(date) * 15` gives Greenwich apparent sidereal angle in degrees.
   Rotate EQD by the negative of that angle about the north-pole axis:
   `x = cos(t)*eqd.x + sin(t)*eqd.y`,
   `y = -sin(t)*eqd.x + cos(t)*eqd.y`, and `z = eqd.z`.
4. Normalize the result. Subsolar latitude is `asin(z)` and east-positive
   longitude is `atan2(y, x)`, normalized to `[-180, 180)`.
5. The current Three.js scene convention maps that Earth-fixed vector to
   `(x, z, -y)` because Greenwich is `+X`, geographic north is `+Y`, and east
   is `-Z` on the textured sphere.

The same scene-space vector drives both the visible Sun marker and the shader.
For a normalized world-space surface normal, `dot(normal, sunDirection) = 0`
is the geometric solar terminator; positive values are the day side. Only the
camera/view rotates during exploration. The Earth-fixed texture and calculated
Sun vector must not receive a second compensating rotation.

### Ground Map

- One stable Google `Map3DElement` supplies detailed geographic exploration.
- Named camera levels: World, Arizona, City/Region, Near, and Place.
- Google camera movement uses native camera properties and gestures, never CSS
  scale transforms.
- Four primary family pins are accessible and tied to geographic coordinates.
- Street View and directions begin as explicit Google Maps handoffs; close 3D
  zoom is not mislabeled as Street View.
- Google attribution and controls always remain visible and unobstructed.
- Google imagery is not described as having a live solar terminator because the
  API exposes no simulation-time or Sun-lighting control.

### One-heavy-renderer rule

- Cosmic Globe and Ground Map share one stage but only one is active at a time.
- The Google map loads lazily on first use and remains stable after loading.
- The Cosmic renderer pauses when inactive, hidden, minimized, or offscreen.
- Target 30 fps with a 24 fps graceful floor and device-pixel ratio capped at
  1.25 on the Surface Book 2.

## Global Guide architecture

Global Guide is one app-wide GPT assistant with contextual entry points.
Opening it from the Globe supplies only approved context:

- current globe mode;
- selected family alias or broad region;
- selected camera level or sky layer;
- current time and approved astronomy summary;
- the active SvobodeX room.

It does not automatically receive exact addresses, contact details, health
records, or whole family archives.

### One persona, server-side model registry

The family encounters one assistant identity, voice, memory boundary, and
conversation surface: **Global Guide**. Changing an inference route does not
create a second assistant or silently change that relationship.

The server-side model registry begins with these governed entries:

- **Terra**: active default route for the first private family pilot.
- **Luna**: installed as an inactive configuration option. It cannot receive
  traffic until a separate documented test, safety/cost review, and Boda's
  explicit approval.
- **Sol**: installed as an inactive configuration option under the same gate.

Here, *installed* means that a server-side registry entry and policy seam exist;
it does not mean that a model is downloaded to the laptop, enabled for family
use, or guaranteed to the project by a provider. `Terra`, `Luna`, and `Sol` are
SvobodeX route aliases. Raw provider/model identifiers, credentials, rollout
flags, and fallback rules remain server-only and are verified against official
provider documentation before activation.

Each registry entry records its logical alias, provider/model identifier,
activation state, allowed capabilities, cost/latency limits, evaluation
version, and rollout flag. Browser input cannot select a raw model identifier.
If an approved route is unavailable, routing fails closed to Terra when safe or
returns a clear safe error; it never silently activates Luna, Sol, or an
unreviewed substitute.

Specialized media or task models live in a separate **capability registry**.
They may be selected only for an explicit, narrowly scoped capability such as
image assistance or document preparation. They do not become new personas,
inherit unrelated family context, or replace the Global Guide conversation.

### Model routing, tools, and delegated workers

These are separate architectural layers and must remain visibly distinct:

- **Model routing** chooses which approved inference model generates a bounded
  response for the Global Guide or a registered specialist capability.
- **Tools** are typed, allowlisted operations the Guide may request, such as
  cited web search, deterministic time/weather, or read-only SvobodeX search.
  Each call has validated arguments, permissions, and confirmation rules.
- **Delegated workers** are future bounded job runners that may execute a
  visible multi-step task. A worker is not a model alias and is not merely a
  tool call.

### Future worker seam; no workers in the first pilot

The first family pilot activates no delegated workers. It may use approved,
bounded tool calls through the Global Guide. Computer-use and worker support
remain disabled interface seams and feature flags, not active capabilities.

A future worker contract may be implemented with job ID, owner, explicit goal,
allowed tools, data scope, time/cost budget, status, progress events, source
trail, result preview, cancellation, timeout, and failure state. Before any
worker is activated, it must satisfy all of the following:

- every running job is visible to its initiating family member;
- every job is immediately cancellable and stops at its stated boundary;
- scope, tools, data, duration, and cost are bounded before execution;
- progress, sources, tool calls, partial results, and errors are reviewable;
- no worker autonomously writes, saves, sends, schedules, purchases, uploads,
  navigates, changes permissions, creates recurring work, spawns another
  worker, or expands its own scope;
- any future write is presented as a reviewable proposal and requires an
  explicit, narrowly scoped Apply approval;
- cancellation, timeout, or failure preserves safe partial evidence and fails
  closed.

Global Guide remains the single conversational presenter. A worker never
impersonates another family member or introduces an unannounced assistant
persona.

### First live capabilities

- Terra as the active server-side Responses API route for Global Guide.
- Simple and Deep response modes.
- Streaming text and citations.
- Optional current-source web search.
- Read-only globe context.
- Review-before-action proposals for a small allowlist:
  - switch Cosmic Globe / Ground Map;
  - focus a family alias;
  - choose World / Arizona / City / Near / Place camera level;
  - open Family Sky.
- No silent save, send, schedule, purchase, upload, navigation, or computer
  control.

The model proposes an action. SvobodeX validates its type and arguments, shows
the proposal to the person, and executes only after an explicit Apply action.

## Durable family state

SvobodeX, not the model provider, owns durable family state.

### Conversation history

- Conversations have an owner, title, timestamps, and explicit privacy scope.
- People can search, archive, export, and delete their conversations.
- The app sends only bounded recent history and retrieved relevant context to
  the model; it does not resend an unlimited transcript on every turn.

### Reviewed memory

- The Guide may propose a short memory, but a proposal is not a saved memory.
- Saving requires an explicit confirmation.
- Every saved memory exposes its owner, text, source, scope, created/updated
  time, and edit/pause/delete controls.
- Initial scope is private-to-member. Family-shared memory is enabled only when
  family identity and membership controls are complete.
- Exact addresses, credentials, contact details, and private medical content
  are excluded from automatic memory proposals.

### Storage

- D1 stores profiles, chat metadata/messages, memory proposals, confirmed
  memories, usage counters, and future upload metadata.
- R2 is reserved for future photos/documents and is not enabled merely for text
  chat.
- Browser storage is limited to temporary drafts and display preferences.

## Private family locations

- Boda has authorized a precise home pin for the private family map and a
  Haigler Creek place-level pin for Uncle.
- Precise addresses are not compiled into browser source or prompt templates.
- Server-side records return only the minimum coordinates and friendly labels
  needed by an authenticated family viewer.
- Route or Street View requests are explicit user actions.
- Until family membership is implemented, the deployed site remains private to
  the owner.

## Required quality gates

### Globe

- No multicolor center obscures Earth.
- No twelve center-to-label spokes remain.
- Twelve room labels remain usable and do not block map gestures.
- Cosmic and Ground modes are clearly named and truthfully described.
- Sun direction and Earth terminator agree in Cosmic mode.
- Google attribution remains visible in Ground mode.
- World, regional, city, near, and place camera levels work.
- Restore/maximize, fullscreen, dynamic viewport, and phone-size layout tests
  do not leave a stale canvas or blank lower field.
- Reduced-motion and renderer fallback paths work.

### Global Guide

- API key is server-only and absent from client bundles, logs, and source.
- The browser receives only approved route aliases and capability metadata,
  never raw provider credentials or unrestricted model identifiers.
- Terra is the only active conversational route in the first pilot; Luna and
  Sol remain technically and operationally inactive.
- Prompt text, browser parameters, or tool output cannot activate an inactive
  model registry entry or a specialist capability.
- A specialized capability cannot become the Global Guide persona or inherit
  unrelated family context.
- Delegated worker endpoints, queues, and execution flags are disabled in the
  first family pilot.
- Production requests require authenticated Sites identity and valid origin.
- Inputs, history, modes, tool choices, and output size are bounded.
- Responses use `store: false`; durable history lives in SvobodeX.
- Exact coordinates and addresses are never accepted from the browser chat
  request and never inserted into the model prompt by default.
- Proposed globe actions are validated and require Apply.
- Current-source answers show usable citations.
- Rate, daily usage, cancellation, timeout, and safe-error paths are tested.
- Saved memory always requires confirmation and can be edited, paused, or
  deleted.

## Deliberately later

- Sourced Gaia/IAU star catalog with proper motion and a 1926–2126 sky control.
- Registered constellations, deep-sky objects, comets, and satellites.
- In-app Street View panorama instead of a Google Maps handoff.
- Image generation, DOCX creation, and computer-use tools after the core Guide
  is proven safe and understandable.
- Separate evaluation and possible activation of Luna, Sol, specialist
  capability models, and delegated workers.
- Family-wide sharing until each member has authenticated and consented.
