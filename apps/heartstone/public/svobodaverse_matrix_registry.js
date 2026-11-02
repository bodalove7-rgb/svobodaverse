(function (root, factory) {
  const registry = factory();
  if (typeof module === "object" && module.exports) module.exports = registry;
  root.SVOBODAVERSE_MATRIX = registry;
})(typeof window !== "undefined" ? window : globalThis, function () {
  "use strict";

  const sheets = [
    ["00_README", "Matrix orientation", "Purpose, operating laws, update sequence, and the boundary between planning and authority.", "orientation"],
    ["01_DASHBOARD", "Live dashboard", "Formula-driven source, gate, crosswalk, project, and current-builder summary.", "current"],
    ["02_SOURCE_MATRIX", "Source register", "Thirty-five classified source records in the reviewed V0.4 workbook, with paths, status, decisions, and provenance.", "evidence"],
    ["03_DECISION_GATES", "Decision gates", "Questions that require explicit authority before status, scope, or implementation changes.", "governance"],
    ["04_CROSSWALKS", "Crosswalks", "Candidate and unresolved relationships kept visible without forcing identity joins.", "evidence"],
    ["05_PROJECTS_PHASES", "Projects and phases", "Current, checkpointed, planned, and parked work with dependencies and protected boundaries.", "current"],
    ["06_GOVERNANCE", "Governance", "Operating principles for canon, evidence, permission, privacy, and narrow builds.", "governance"],
    ["07_CHANGELOG", "Matrix changelog", "Material workbook updates recorded without making an unnecessary new workbook version.", "current"],
    ["08_OCTABLETS_REGISTER", "Octablets register", "Preserved Octablet records and their authority status.", "archive"],
    ["09_RECOVERY_PASSKEYS", "Recovery passkeys", "Named continuity and recovery artifacts; references only, never exposed credentials.", "archive"],
    ["10_TRIBODASLENS_IDENTITY", "TriBodasLens identity", "Role and boundary distinctions among Boda, Lantern, architects, builders, and lenses.", "identity"],
    ["11_SVOBODAVERSE_IDENTITY", "Svobodaverse identity", "Core identity statements, origins, principles, and protected meanings.", "identity"],
    ["12_CLAIMS_EVIDENCE", "Claims and evidence", "Unresolved or bounded claims separated from evidence and interpretation.", "evidence"],
    ["13_CURRENT_STATE", "Current state", "Verified application, room, bridge, workbook, and build reality as of the last review.", "current"],
    ["14_FUTURE_IDEAS_PARKED", "Future ideas", "Valuable ideas preserved without being mistaken for current build authority.", "planning"],
    ["15_GIT_AND_BUILD_STATUS", "Git and build status", "Checkout, branch, health, authorization, and checkpoint boundaries.", "current"],
    ["00_MATRIX_CONTROL", "Matrix control", "The living-file rule, active lane, next gates, and explicitly unauthorized actions.", "governance"],
    ["00_CONTROLLED_VOCABULARY", "Controlled vocabulary", "Preferred status and authority terms used across the workbook.", "language"],
    ["16_DEPENDENCIES_AND_HANDOFFS", "Dependencies and handoffs", "Owners, deliverables, blockers, inputs, gates, and next actions across builders.", "coordination"],
    ["17_GRAND_PLAN", "Twelvefold Grand Plan", "One coordinated view of twelve lanes, including its dated October review; historical rows remain distinct from the latest observations.", "grand-plan"],
    ["18_FILE_LINKS", "File and folder directory", "Direct file, folder and OneDrive references. Derived laptop paths do not establish that a file is currently synced or opens on this device.", "coordination"],
    ["19_ID_RECONCILIATION", "Preserved record identities", "Maps imported October IDs onto the maintained V0.4 IDs without deleting or renumbering the earlier records.", "evidence"]
  ].map(([id, title, summary, kind], index) => Object.freeze({ id, title, summary, kind, order: index + 1 }));

  const grandPlan = [
    ["01", "Matrix & coordination", "Keep evidence, canon, proposals, current code, and authority distinct."],
    ["02", "HeartStone Atlas core", "Protect trusted knowledge, navigation, Pulse, LAPIDIS, and body-reference layers."],
    ["03", "First Breath + Journey Bridge", "Connect bounded journey context across two distinct applications."],
    ["04", "Classroom Gateway", "Maintain the 23 implemented chambers; twenty-four rooms and a two-ring wheel remain a separate proposed increment."],
    ["05", "Lightning Chamber", "Maintain the sourced content model for later classrooms."],
    ["06", "Brightfield Resonance + Wind Chimes", "Maintain the visual and bounded local-instrument model."],
    ["07", "Sri Yantra & Sacred Geometry", "The supplied build includes the V0.3A Dynamic Studio. Preserve its locked construction and unresolved 43-region topology gate."],
    ["08", "Svobodaverse Library", "Build a twelvefold governed Library wheel and traceable orientation shelves."],
    ["09", "Cosmic Clock + Ascension Spiral", "Preserve temporal and journey architecture behind its evidence and privacy gates."],
    ["10", "Svobodasearch", "Recover or reauthorize an explainable, deterministic-first Field Lens."],
    ["11", "LAPIDIS + Mineral Temple + Pulse", "Keep geology and mineralogy as the grounding spine while protecting identity joins."],
    ["12", "SvobodeX and companion tools", "Develop the authorized astronomy classroom alongside the separate family-world records; maintain the Gaia Sky local bridge and its 100 user-reported working destinations. OpenSpace is the earlier superseded trial."]
  ].map(([number, name, purpose]) => Object.freeze({ number, name, purpose }));

  return Object.freeze({
    version: "0.4",
    reviewedOn: "2026-10-27 (America/Phoenix)",
    workbookRoute: "/svobodaverse-matrix.xlsx",
    workbookAccess: "localhost_only",
    sourceOfTruth: "OneDrive/Svobodäverse/SVOBODAVERSE_MATRIX_V0.4.xlsx",
    workbookSnapshot: Object.freeze({ sheetCount:22, sourceCount:35, currentStateCount:17, buildCount:13, grandPlanCount:12, note:"Reviewed maintained V0.4 including its dated October additions. The workbook retains older August rows as history." }),
    historicalReview: Object.freeze([{date:"2026-10-25",title:"Earlier OpenSpace trial",text:"The October 25 snapshot proposed an OpenSpace installation trial after a hardware report. Boda subsequently reported download failure and chose Gaia Sky. This historical proposal is preserved but no longer the current viewer selection."}]),
    currentReview: Object.freeze([
      Object.freeze({title:"Classroom and runtime",status:"Source checked / installation user-reported",text:"23 active chamber routes and 400 LAPIDIS entries are present in the supplied source. The prepared classroom increment adds 2,310 glossary entries, math and structure tools, and 42 Guide cards. Boda reports the preceding Mineral Temple / Heart-Field update installed successfully on port 4173; this new classroom release is not yet observed installed. Current laptop HEAD, branch and clean/dirty state have not been freshly verified.",evidence:"Workbook CS-009 / GB-007; Boda's 25 October installation report."}),
      Object.freeze({title:"Lightning, rain and readability",status:"Implemented source / scoped follow-up",text:"The weather release preserves 36 synthesized sound profiles, six rain textures, adjustable lightning and shared-audio handoffs. This follow-up repairs shared spectroscopy, mineral, Heart-Field, oil, First Breath and reflexology text surfaces. A source check is separate from laptop performance or listening verification.",evidence:"Weather audit and lifecycle follow-up, 24–25 October; current contrast screenshots."}),
      Object.freeze({title:"Sri Yantra and preserved history",status:"Implemented foundation / topology unresolved",text:"The older placeholder description is historical. The supplied app has the V0.3A Dynamic Studio and 67 passing source checks. Four-up/five-down construction is protected; a verified 43-region enumeration remains on HOLD. This page does not certify that topology.",evidence:"Workbook dated GP-07 review and GB-007; SRI_YANTRA_CHAMBER_CHECK.js."}),
      Object.freeze({title:"First Breath and shared ledger",status:"Separate protected app / defects recorded",text:"First Breath remains the standalone ten-step ritual, with its own records and optional Guide. The October source review recorded ledger issues involving context, missing-energy averages, time windows and retry/locking. An older verified-bridge summary must not hide those open findings.",evidence:"Workbook CS-013, CS-017 and GB-013."}),
      Object.freeze({title:"SvobodeX astronomy and Gaia Sky",status:"Working bridge / user-reported",text:"Boda moved from the unsuccessful OpenSpace download to Gaia Sky and reported the local focus/fly bridge with 100 destinations working. Native Gaia Sky and the browser study atlas remain separate apps. More datasets are paused by Boda’s direction. This page does not probe the live bridge or certify a current connection.",evidence:"Boda’s later Gaia Sky installation and 100-destination reports in this conversation. October 25 OpenSpace plan retained below as history."}),
      Object.freeze({title:"HeartStone body and builder handoff",status:"Native 3D planning / reciprocal review pending",text:"Build toward a HeartStone-native 3D body in a bounded milestone, using selected Brightfield lessons. Preserve the existing body until its replacement is validated. The reciprocal builder dialogue remains pending; no anatomy rewrite, movement expansion, journal migration or new skill installation is authorized by this overview itself.",evidence:"Workbook PR-016 / DG-007 / HO-011; Boda's current sequencing."})
    ]),
    sheets: Object.freeze(sheets),
    grandPlan: Object.freeze(grandPlan)
  });
});
