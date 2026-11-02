# SvobodeX connector and plugin audit

Status: read-only capability audit; no calendar events, media jobs, deployments,
or third-party project changes were made.  
Prepared: 2026-07-15

## Priority summary

### Use in the first SvobodeX build

- OpenAI Developers
- Outlook Calendar
- Google Calendar
- SharePoint / OneDrive
- GitHub
- Sites
- Computer Use foundation (disabled until isolated safety testing)

### Use now when a matching task appears

- Fal for optional cloud image enhancement, upscaling, or very short video
- Descript for tutorial, narration, transcription, and video editing
- Visualize for interactive planning comparisons and diagrams
- Documents, PDF, Presentations, and Spreadsheets for project artifacts
- Chrome/Computer Use for bounded inspection and verification

### Keep available but do not force into the project

- Google Drive
- Slack
- Lovable

## Connector status and best use

### Outlook Calendar — connected and responding

Best use: the likely primary family calendar because Boda already uses the
Microsoft ecosystem. Codex can read schedules, find availability, and—with
explicit authorization—create or update events. No event was changed in this
audit.

Standard Microsoft Graph APIs are generally included with the user's Microsoft
license within documented limits; some specialized Graph services are metered.
SvobodeX calendar integration still needs its own OAuth registration and family
consent rather than inheriting Codex's connector session.

### Google Calendar — connected and responding

Best use: an optional second calendar for family members who already have Google
accounts or want an easy shared calendar. No event was changed in this audit.

Google currently says standard Calendar API use is available at no additional
cost, while also announcing planned charges later in 2026 for quota overages:
[Google Calendar API usage limits](https://developers.google.com/workspace/calendar/api/guides/quota).

### SharePoint / OneDrive — high value now

Best use: canon and Motherload discovery, document review, bounded retrieval,
and later a deliberate family-file area. It is already the most immediately
useful data connector for Boda's existing ecosystem.

Do not let Global Guide search all of OneDrive by default. Give it an approved
SvobodeX folder or explicit document allowlist.

### Google Drive — optional

Best use: family documents only if family behavior shifts toward Google. Because
the family does not currently rely heavily on Google Calendar/Drive, keep this
available without making it a first-build dependency.

### GitHub — high value for code safety

Best use: version history, branches, review, rollback, and preserving a clear
source of truth for SvobodeX and Svobodaverse. Use it before involving another
app builder so competing copies do not become ambiguous.

### Sites — required for this prototype's eventual hosting workflow

`svobodex-prototype/.openai/hosting.json` exists, so the Sites workflow is the
appropriate deployment path when Boda authorizes private hosting. It is not
needed for the current planning-only state.

### OpenAI Developers — high value at AI build time

Best use: current API documentation, API-key setup, Responses API integration,
tool definitions, troubleshooting, and later evaluation of Global Guide.

### Slack — installed but not currently useful

Slack is valuable for work teams, but Boda's family is not using Slack as its
communication home. Adding it would duplicate the very message fragmentation
SvobodeX is meant to solve. Keep it parked.

## Creative tools

### Fal — useful optional cloud companion

Fal exposes current cloud models for images, video, upscaling, audio, 3D, and
other media. It does not make the local Stable Diffusion installation faster and
it is not offline. Its best role is optional finishing or experimentation after
the private local image exists.

Live catalog recommendations returned during this audit:

- **SeedVR2 image upscale:** $0.001 per megapixel.
- **FLUX.2 Klein 9B generation:** $0.011 per megapixel.
- **Kling v3 Standard image-to-video:** $0.14 per generated second; a five-second
  clip is approximately $0.70 before any other applicable charges.

Good uses:

- Upscale a selected guardian-tiger or geology image.
- Compare one cloud render against the local Stable Diffusion result.
- Make a short crystal-shimmer image-to-video experiment without asking the
  Surface Book 2 to perform the generation locally.

Privacy rule: never upload family photographs, private images, or OneDrive files
to Fal without an explicit confirmation naming the exact file and destination.

### Descript — connected; no projects currently present

Descript can edit audio and video by editing the transcript, create captions,
clean sound, remove filler words, and use its Underlord editing agent. Its best
uses are:

- a friendly SvobodeX instruction video for Mom and Uncle;
- a narrated Svobodaverse tour;
- editing Stable Diffusion test videos or screen recordings;
- transcribing family-approved recordings.

The connector is cloud-based. Imports and AI edits consume Descript media
minutes and AI credits, so it is not automatically free:
[Descript connector usage](https://help.descript.com/hc/en-us/articles/46215649218445-Connect-Descript-to-ChatGPT).

### Visualize — useful and local to the Codex conversation

Visualize is not an outside service account. It is best for interactive
comparisons, diagrams, simulations, maps, and adjustable planning tools inside a
Codex conversation. Near-term uses include:

- comparing candidate twelve-gate structures;
- showing how Global Guide connects to rooms, memory, search, and calendars;
- exploring Terra usage and monthly cost scenarios;
- testing family navigation concepts before product code is built.

It does not become a production SvobodeX component automatically; approved
visual ideas must still be implemented in the app.

### Lovable — installed by Boda but not callable in this open task yet

Lovable's official MCP can create, inspect, iterate, and deploy Lovable projects,
but it is a research preview. The newly installed connector has not surfaced a
callable Lovable tool in this already-open task. A new task or connector refresh
may be required before Codex can call it directly.

Best use: an isolated visual concept experiment if Boda specifically wants to
compare another builder's interpretation.

Not recommended: making Lovable a second live source of truth for the existing
SvobodeX project. Its GitHub integration can create two-way synchronization, so
using it casually could produce parallel builds and continuity confusion. The
current local Codex + GitHub + Sites path is more direct.

Lovable has a free credit allowance, but building and hosted AI consume credits:
[Lovable pricing](https://lovable.dev/pricing).

## Artifact and control capabilities

- **Documents / PDF / Presentations:** create and revise instruction manuals,
  family onboarding packets, canon reviews, and presentations with visual QA.
- **Spreadsheets:** useful for structured content audits, feature ledgers,
  calendars, and migration data; do not make spreadsheets the family-facing UI.
- **Chrome:** useful when a task depends on an existing Chrome login or browser
  state. Prefer narrower connectors for calendar, Drive, or GitHub data.
- **Computer Use:** useful for testing the visible local app and performing
  bounded Windows tasks. It should not be the Global Guide's default way to
  access data when a narrow API connector exists.
- **Image generation:** useful for Brightfield concept art and interface assets;
  Stable Diffusion remains Boda's offline private generator.

## Cost translation for GPT-5.6 Terra

A token is a small piece of text. Roughly, one million tokens is hundreds of
thousands of words. Boda is not charged $2.50 or $15 for every question; those
prices apply only after accumulating a full million input or output tokens.

At the current Terra rates:

- A normal short exchange might cost about **1–3 cents**.
- A longer, cited research answer might cost about **5–15 cents**, depending on
  how much history and source material is read.
- Web search currently adds **1 cent per search call** ($10 per 1,000 calls),
  plus the model cost for reading search content.

Illustrative monthly ranges for all four family members combined:

- **Light use:** roughly $2–$5 per month.
- **Regular family use:** roughly $15–$30 per month.
- **Heavy daily research:** roughly $50–$100+ per month.

These are planning estimates, not a guaranteed bill. Long conversations, large
documents, frequent web searches, computer use, media generation, and inefficient
context handling increase cost. The first pilot should use $20 prepaid credit,
automatic recharge off, compact context, caching, and visible usage reporting.

Official current pricing:

- [GPT-5.6 Terra model](https://developers.openai.com/api/docs/models/gpt-5.6-terra)
- [OpenAI API tool pricing](https://developers.openai.com/api/docs/pricing)

## Avoiding underuse without creating scope creep

Use a connector when it is the narrowest trusted path to information or an
authorized action. Do not insert every installed connector into SvobodeX.

Recommended first-build connection order:

1. OpenAI Responses API and cited web search.
2. Read-only SvobodeX data functions.
3. Outlook Calendar, with Google Calendar optional per member.
4. Approved OneDrive folder retrieval.
5. GitHub and Sites for build safety and private deployment.
6. Descript or Fal only for a specific approved media task.
7. Lovable only as an isolated experiment.
