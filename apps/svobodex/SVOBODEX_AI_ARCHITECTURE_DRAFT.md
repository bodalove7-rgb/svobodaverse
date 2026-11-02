# SvobodeX AI architecture draft

Status: **exploration and decision material, not a build order**  
Prepared: 2026-07-15  
Working assistant name: **Global Guide** (chosen by Boda; capitalization remains
subject to final visual review)

## 1. Governing purpose

SvobodeX exists to help Boda's family better themselves: to support vitality,
learning, reflection, care, connection, and beneficial life experiences. The AI
must serve those human purposes. It must not become the center of family life,
replace family conversation, silently judge anyone, or expand merely because a
technical capability exists.

The assistant should help each person move through a simple living loop:

**Entry -> useful action -> understandable reflection -> return to family life**

## 2. Motherload alignment

This architecture follows the canonical Motherload instructions to use the
ancestry without turning ancestry into automatic scope, to preserve the breath,
and not to build prematurely. It also follows the interface lineage that favors
a clear entry, a repeatable action, visible feedback, and an easy return.

Practical consequences:

- Begin with a useful, transparent assistant rather than a hidden “intuitive
  mind.”
- Keep the first tool set narrow.
- Make every remembered fact visible, editable, and removable.
- Let warmth and personality live in the writing and visual presentation while
  permissions, sources, and actions remain structurally explicit.
- Treat future intelligence and computer use as parked gates, not missing MVP
  features.
- Evaluate success by clarity, emotional settling, useful movement, and the
  absence of pressure to keep clicking.

Canonical sources reviewed:

- `C:\Users\Boda's Book\OneDrive\SVOBODAVERSE_MAIN\#SVOBODAVERSE_Motherload_v2.3_Full_Chat_Archive_Tablet_BLUE_BUILDER_BREATH_MEMORY.docx`
- `C:\Users\Boda's Book\OneDrive\SVOBODAVERSE_MAIN\BODALANTERN_BOOK\PAGES_CANON_TREAT_AS_CANON\16_MOTHERLOAD\Motherload Genetic Map Overview.docx`
- `C:\Users\Boda's Book\OneDrive\SVOBODAVERSE_MAIN\BODALANTERN_BOOK\PAGES_CANON_TREAT_AS_CANON\16_MOTHERLOAD\#MODE_A_MOTHERLOAD_FULL_META_ANALYSES_2.docx`
- `C:\Users\Boda's Book\OneDrive\SVOBODAVERSE_MAIN\BODALANTERN_BOOK\PAGES_CANON_TREAT_AS_CANON\16_MOTHERLOAD\#ANALYST_MOTHERLOAD_PART_5_INTERFACE_APPLICATION_TRANSLATION.docx`
- `C:\Users\Boda's Book\OneDrive\SVOBODAVERSE_MAIN\BODALANTERN_BOOK\PAGES_CANON_TREAT_AS_CANON\16_MOTHERLOAD\#ANALYST_MOTHERLOAD_PART_6_CORE_LOOP_FINAL_INTEGRATION.docx`

## 3. Recommendation

Build one online, family-facing assistant using the OpenAI Responses API, with
**GPT-5.6 Terra** as the proposed first model. Keep the model behind a small
server-side provider interface so it can be replaced or supplemented later.

Why Terra first:

- It is the current OpenAI model intended to balance intelligence and cost.
- It supports text and image input plus web search, file search, structured
  function calls, computer use, MCP, and other hosted tools.
- Its stronger reasoning is appropriate for a single assistant that must move
  gracefully among books, insects, geology, music, family organization, and
  carefully bounded health education.
- Starting with one model is simpler to evaluate than building a router before
  the family has established real usage patterns.

Current published Terra pricing is $2.50 per million input tokens, $0.25 per
million cached input tokens, and $15.00 per million output tokens; tool calls can
have additional charges. API billing is separate from a ChatGPT subscription.
Before launch, use prepaid credits or a low project budget and visible usage
logging.

Official references:

- [GPT-5.6 Terra](https://developers.openai.com/api/docs/models/gpt-5.6-terra)
- [OpenAI API billing is separate from ChatGPT](https://help.openai.com/en/articles/8156019-how-can-i-move-my-chatgpt-subscription-to-the-api)
- [OpenAI API pricing](https://openai.com/api/pricing/)

### Later cost route, not MVP

GPT-5.6 Luna is a lower-cost candidate for scheduled weekly summaries or other
high-volume, routine jobs after the real workload is measured. Its published
token pricing is $1.00 input, $0.10 cached input, and $6.00 output per million
tokens. Do not add automatic model routing in the first build.

- [GPT-5.6 Luna](https://developers.openai.com/api/docs/models/gpt-5.6-luna)

### Provider portability

The application should call a local abstraction such as `aiProvider.respond()`
instead of importing provider-specific code throughout the UI and domain logic.
That lets a future Claude, Gemini, or local-model experiment be evaluated without
rewriting SvobodeX. Provider portability is a structural precaution, not a reason
to build several providers now.

## 4. What “intuitive” means

SvobodeX should become intuitive in visible levels:

### Level 1: contextual intuition — first build

The assistant knows:

- who is signed in;
- which room or topic is open;
- what the person just asked;
- explicit interests the person chose to add;
- which safe SvobodeX records the person allowed into this request.

It can offer a few context-aware starters such as “Find a reliable source about
this beetle” or “Help me compare these two books.”

### Level 2: remembered intuition — later, opt in

The assistant can use a small set of durable memories that the person approved.
Every memory has:

- its exact text;
- who it belongs to;
- whether it is private or family-shared;
- where it came from;
- when it was last used;
- edit, pause, and delete controls.

The assistant may suggest a memory, but it does not save it until the user
confirms.

### Level 3: reflective intuition — later pilot

With explicit permission, the assistant may notice patterns in user-entered
check-ins and make gentle suggestions. Every suggestion must offer **Why am I
seeing this?** and show the facts used. It should phrase patterns as possibilities,
not truths about the person.

### Explicit non-goals

“Intuitive” does not mean mind reading, diagnosis, secret personality scoring,
moral ranking, emotional manipulation, surveillance, or making important
decisions for a family member.

## 5. Family experience

The AI is a connective center, not one of the eventual twelve gates. That keeps
all twelve rooms available for family life while letting the Guide appear where
it is useful.

Proposed UI:

- A small luminous **Global Guide** center/orb, visually related to the White-Fire
  center but labeled in family language.
- A calm chat drawer that opens without leaving the current room.
- Three or fewer context-aware starter cards in each room.
- A visible mode control available to all four family members at any time:
  - **Simple**: short answer, large type, one next step; default for new users.
  - **Deep**: fuller comparison, sources, and follow-up paths.
- Source links are always visible and clickable when web research is used.
- A clear label distinguishes family information, app information, and internet
  information.
- The Guide periodically offers a human handoff such as “Would you like to share
  this with Mom?” It should strengthen family-to-family communication rather than
  monopolize attention.

Examples of respectful tailoring:

- **Mom:** reading discovery, book comparisons, reading lists, and carefully
  sourced health education that respects her nursing knowledge.
- **Uncle:** insect identification context, entomology and field sources, nature
  topics, and educational anatomy information related to questions such as the
  L3 vertebra.
- **Brother:** music and guitar learning, yoga and meditation resources, and
  event or message organization.
- **Boda:** geology, gemology, Brightfield/Svobodaverse material, image-prompt
  assistance, and family-system stewardship.

The UI must not stereotype people by these interests. They are editable starting
points, not permanent identities.

## 6. System shape

Proposed first architecture:

1. The existing React/Next interface sends a request to a private server route.
2. The server verifies the signed-in family member and loads only the permitted
   room context and approved profile facts.
3. A small context builder creates the minimum useful prompt.
4. The OpenAI Responses API runs GPT-5.6 Terra with only the tools allowed for
   that request.
5. Tool results and citations return to the chat drawer.
6. SvobodeX stores the family-visible message record and any user-approved
   memory in its own database.

The OpenAI API key remains server-side and is never shipped to a browser or
stored on a family member's device.

The planned SvobodeX database, not an AI provider's conversation object, is the
source of truth for membership, messages, preferences, memory, permissions, and
shared/private status.

## 7. Tool phases

### Phase 1 tools — first AI pilot

- **Search the web:** current research with visible citations. OpenAI's built-in
  `web_search` tool can do this; a separate browser plugin is not required.
- **Search SvobodeX:** narrow application functions for messages, events,
  profiles, approved notes, and archive entries.
- **Local time and weather:** deterministic APIs or functions, not free-form AI
  guesses.
- **Draft, never silently send:** the assistant can prepare a family message or
  calendar item, but the person reviews and confirms it.

Official web search guidance requires visible, clickable citations:
[Web search](https://developers.openai.com/api/docs/guides/tools-web-search).

### Phase 2 tools — after the pilot is trusted

- Approved document knowledge, using either SvobodeX-owned retrieval or OpenAI
  file search for explicitly selected, non-sensitive material.
- Weekly learning briefs for books, insects, music, and geology, with sources and
  an archive.
- User-approved durable memory.
- Image-prompt coaching and an explicit bridge to the local image generator.

OpenAI file search performs semantic and keyword retrieval over uploaded
knowledge bases: [File search](https://developers.openai.com/api/docs/guides/tools-file-search).

### First-build foundation, later activation — guided computer use

Computer use is technically possible. Boda has chosen to include its structural
foundation in the first build so the application will not require a redesign
later. The first build therefore includes a tool registry, permission model,
feature flag, action log, confirmation states, and interface placeholder for a
Guided Web Session. The action-capable browser remains disabled until its
isolated environment and safeguards pass a separate test. Web research itself
does not need computer use.

The safe future form is a **Guided Web Session**:

- It runs in an isolated browser or virtual machine, never as silent control of
  a family member's normal desktop.
- The first allowlist contains only public, low-risk information sites.
- It cannot access local files, passwords, email, banking, shopping, or health
  portals in the first pilot.
- It stops for confirmation before a login, upload, send, purchase, appointment,
  account change, health-portal action, or disclosure of personal information.
- A visible action log explains what it did.
- Page content is treated as untrusted, because a webpage can attempt to instruct
  an agent maliciously.

This matches OpenAI's recommendation to run computer use in an isolated browser
or VM and keep a human in the loop for high-impact actions:
[Computer use](https://developers.openai.com/api/docs/guides/tools-computer-use).

## 8. Privacy and memory

Recommended default:

- Send only the minimum context needed for each answer.
- Use Responses API requests with `store: false` where compatible with the
  selected workflow.
- Store SvobodeX chat history and family memory in the SvobodeX database under
  explicit access controls.
- Make health, contact, and personal-reflection data private by default.
- Let the author deliberately share an item with selected family members.
- Do not upload the entire family message history, addresses, medical records,
  or private canon into a provider vector store by default.
- Provide export and delete controls before calling the memory feature complete.

OpenAI states that API data is not used to train its models unless the customer
explicitly opts in. Its current data-control table also distinguishes default
Responses retention from objects retained until deletion. That is why SvobodeX
should own its durable state and use provider state sparingly:
[OpenAI data controls](https://developers.openai.com/api/docs/guides/your-data).

## 9. Health and medical boundary

The health room and assistant may provide educational anatomy and health
information, help a person prepare questions for a clinician, summarize a source,
or organize information the family entered. They must not diagnose, prescribe,
set treatment, or present the assistant as a doctor.

Health answers should prefer authoritative sources such as MedlinePlus, NIH,
CDC, and appropriate professional organizations, show citations, state important
uncertainty, and direct urgent or individualized decisions to a qualified medical
professional. A visible emergency notice should route emergencies to local
emergency services rather than the AI.

## 10. Connector preference

For Boda's work, Codex should proactively identify a relevant connector whenever
one could materially improve the task. It should say:

- which connector is applicable;
- what information or application it reaches;
- why it helps this task;
- whether installation, account sign-in, or permission is required;
- what privacy or write effects the connector may have.

The assistant should not install, authenticate, or write through a connector
without the authorization appropriate to that action. A connector is an option,
not a requirement.

This is also a SvobodeX design principle: use purpose-built, narrow connections
before general computer control.

## 11. Build sequence

### Stage A — AI experience prototype

- Use fictional family profiles and messages.
- Build the center/orb, chat drawer, Simple/Deep modes, and citation display.
- Make Simple/Deep a per-person toggle available to Boda, Mom, Uncle, and
  Brother.
- Include the visible memory controls and computer-use placeholder in the
  interface architecture.
- Add no external AI call yet; use scripted sample responses to approve the
  experience and wording.

### Stage B — private online pilot

- Add authenticated server route and GPT-5.6 Terra.
- Enable web search and a very small set of read-only SvobodeX functions.
- Enable opt-in memory from the first private pilot: no memory is saved until
  the person confirms the proposed memory.
- Add the disabled computer-use adapter, feature flag, allowlist configuration,
  action log, and confirmation contract. Do not grant it desktop or browser
  action rights yet.
- Add per-request context labels and logs.
- Pilot with Boda first, then one consenting family member.

### Stage C — memory refinement

- Add editable interests and response preferences.
- Refine the proposed-memory confirmation and memory-control screen after pilot
  feedback.
- Test private versus shared boundaries.

### Stage D — family learning tools

- Add approved knowledge sources and weekly learning briefs.
- Add message/event drafting with review-before-send.
- Evaluate whether routine background work should use GPT-5.6 Luna.

### Stage E — activate the isolated guided computer-use experiment

- Only after the family trusts the assistant and the lower-risk tools are
  insufficient.
- Separate approval and security review are required before this stage.

## 12. Acceptance criteria for the first AI pilot

The first pilot is ready only when:

- A new user can ask a question without instruction.
- The user can tell what information the answer used.
- Internet claims show visible, clickable sources.
- The assistant does not claim hidden intuition.
- No memory is saved without confirmation.
- Private information does not cross family-member boundaries.
- The assistant cannot send, purchase, upload, diagnose, or control a desktop.
- Boda, Mom, Uncle, and Brother can each find at least one genuinely useful path.
- The experience ends with a clear next step or an easy return, not pressure to
  continue.

## 13. Decisions requested before implementation

These decisions remain for Boda, but they do not need to be made today:

- Exact visual symbol and final capitalization of Global Guide.
- Whether all family members use individual accounts from the first pilot.
- Whether Boda wants API prepaid billing and what monthly cap feels comfortable.
- Which one or two SvobodeX rooms host the first pilot examples.
- Which canonical documents, if any, are approved for AI retrieval.
- Final twelve gates, deliberately deferred until the AI architecture is settled.

## 14. Parked possibilities

- A second provider such as Claude or Gemini.
- A local/offline fallback assistant.
- Voice conversation.
- Direct integration with the local image generator.
- Proactive notifications beyond user-created reminders.
- Computer use and authenticated browsing.
- Full reflective intuition based on long-term patterns.

These are preserved as future gates. They are not assumed requirements for the
first build.
