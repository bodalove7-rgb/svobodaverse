# App health and SvobodeX shared Guide — P28

Date:10 November2026, America/Phoenix. Source implementation by SvoBuilder; the root release record supplies publication and live-browser acceptance.

## Baselines and scope

- HeartStone recovery source:`d7dfc26b50ae399add90eaf510882bf5264fc1d6`.
- SvobodeX recovery source:`1449f47058265bb5b8bb6c8155308497f3dbc79b`.
- User requested a current Svobo-Guide interface in SvobodeX while preserving its useful older controls/history. The screenshot shows the old Global Guide, Simple/Deep, Terra/Local Qwen/AI off, reviewed document/image prompt tools, separate archive and a temporary-memory notice.
- Scope is the owner-private hosted apps. No key, provider configuration, audience, database schema, journal, archive record, local install or source geometry is migrated by this change.

## Findings

The old SvobodeX Guide is a distinct client of `/api/guide`. Its streamed replies, reviewed globe/document proposals and Guide Archive are useful existing capabilities. The Local Qwen option is staged: its composer is disabled unless engine is Terra, and it is not the working Image Resonance Qwen prompt bridge. Rebranding that old screen alone would not connect it to HeartStone's shared conversation memory.

The new default doorway therefore uses HeartStone's existing Svobo-Guide conversation rather than a duplicate AI implementation. The former Guide remains available under an explicit legacy-tools disclosure. Its stored archive, pending/accepted memory proposals and reviewed actions are unchanged. Local Qwen's staged boundary is stated visibly.

## Implemented interaction

`app/page.tsx` now uses `app/components/SvoboGuide.tsx`. Clicking Guide opens a readable Blue drawer headed **Svobo-Guide**. The shared conversation is loaded lazily, only after this explicit opening, from the fixed URL `https://svobodaverse-heartstone.bodalove7.chatgpt.site/terra-chat/?sourceApp=svobodex&embedded=1`. Closing/reopening retains the iframe rather than replaying messages or starting another model request. A permanent full-chat link opens the same hosted service independently if embedded authentication or framing is unavailable. Image Resonance has a direct doorway alongside it.

No user text, key, journal, family profile, sky location or selected-body claim is encoded in these URLs. No cross-origin `postMessage` handler or context writer is added. The shared chat uses HeartStone's actual saved threads and protected connection; the old SvobodeX archive remains separate. This is one working doorway, not automatic ledger migration or proof that Svobo-Guide can inspect the SvobodeX sky viewport.

The legacy disclosure opens the existing Guide controls and archive. Existing ordinary histories are not deleted or relabeled as new shared threads. The legacy GlobalGuide component receives one type export for the wrapper; its request and archive behavior is retained. The shared drawer has a close button, Escape listener, keyboard focus outline, mobile sizing and an independent full-chat fallback. While it is open, the mini rhythm dock is hidden to avoid covering the composer. The old archive can still take visual precedence after legacy Guide close.

## Scoped maintenance review

Hearth1 stays **in progress**. This source pass inspected Governance library archived-document controls, original/verbatim readers and action/status ink, plus the project planner's source/history and evidence/checklist controls. Their existing dark Blue backplates and light text remain appropriate; no new all-white reading card was found in this source subset. `public/hearth-sweep/status.json` records the exact source cards reviewed without marking live/narrow/theme acceptance complete.

SvobodeX's CosmicGlobe already has active/visibility scheduling and disposal paths in source. The new Guide adds no drawing loop, generation loop, polling or model request on open. Its iframe persists while hidden so unsent chat and running response state are not discarded. The existing clock timer remains unchanged. No GPU, full-device-memory or every-room performance certification follows from this inspection.

The tested shared-drawer reading pair `#EEF5FF` on `#14385D` has calculated contrast10.916:1. The actual browser's composited rendering, iframe sign-in, short-height layout and same conversation recovery require the root live gate. Source images, astronomy/catalog colors and Body point geometry are not recolored.

## Validation

- `npm run build` passed for the separate SvobodeX source.
-23 tests passed:21 existing rendered-app, Guide, provider/privacy, archive/proposal tests;2 new fixed-doorway and lazy server-render tests.
- Shared Guide server output contains no embedded iframe before explicit opening. The fixed route contains only the public source-app label and optional embedded flag.
- Existing Local Qwen staging, Guide off/review controls, provider safety identifier, sensitive-content web boundary, archive storage and reviewed globe actions retained their regression results.
- `node --check app/lib/ai/shared-guide-doorway.mjs` and `git diff --check` passed.
- Build warns about existing client chunks larger than500kB; this is retained as a future code-splitting candidate, not represented as a new frame-performance failure.

## Root release acceptance

1. Publish the exact separately packaged SvobodeX source while retaining owner-only access and existing runtime settings.
2. Open Guide on the live sky page; verify the new default heading, shared composer, full-chat fallback and Image Resonance doorway.
3. Verify closing/reopening retains an unsent draft and opening the window makes no provider call. Confirm that the archive remains reachable through legacy controls.
4. If cross-origin framing/authentication blocks the embedded chat, preserve the full-chat fallback and report that limit; do not claim all-app memory access.
5. Continue Hearth1 nested/opened cards in both active appearances and narrow layouts. Do not advance the whole hearth from these bounded checks.

## Root live acceptance addendum

SvobodeX v36 was privately published with environment revision8. The default Guide drawer visibly loaded the shared saved conversation inside its iframe. Legacy controls remained accessible; Local Qwen selected a staged/disabled composer, then Terra online was restored. HeartStone v80 revealed an API module initialization regression; root restored v79, corrected the server validator to pure ESM, and published corrected v81 after compiled-route smoke. The paid Guide call, source handoff and one actual CyberRealistic render then completed. Resource primary/helper navigation worked; a scoped label-subtitle contrast repair is included. Remaining health limits: local studio origin restriction, browser download-helper timeout, full narrow/both-appearance coverage, old archive context migration, all-app journal adapters and source-body anatomical acceptance. These are scoped checks, not every-card certification.
