(function (root) {
  "use strict";

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function renderGrandPlan(registry) {
    return registry.grandPlan.map((lane) => `
      <li>
        <span>${escapeHtml(lane.number)}</span>
        <div><strong>${escapeHtml(lane.name)}</strong><p>${escapeHtml(lane.purpose)}</p></div>
      </li>`).join("");
  }

  const currentNotes = {
 '00_README':'Phase 6 uses one chat with five working perspectives. Boda holds final felt direction. Hosted HeartStone is the active build; the laptop is the preserved baseline.',
 '01_DASHBOARD':'The live project dashboard and editable Matrix table share the 23_LIVE_PROJECTS sheet. Refresh after edits to see saved project revisions.',
 '02_SOURCE_MATRIX':'Retain the 35 historical source records. Current evidence also includes hosted build records and the November 7 point review and Matrix audit.',
 '03_DECISION_GATES':'Boda authorized this Governance dashboard, Matrix table, UI fixes and family-preserving visual updates. Future ideas remain marked planned.',
 '04_CROSSWALKS':'All 57 supplied point-review checkpoint IDs already exist in HeartStone. The register retains coordinates and records unresolved review subjects.',
 '05_PROJECTS_PHASES':'Shared Svoboda-ledger is the top integration priority. Color refinements and elbow/forearm study continue; standalone visual and SvobodeX changes are parked.',
 '06_GOVERNANCE':'Every app build adds a dated Audit Trail record with checks, recovery point and remaining limits. Historical records do not certify later builds.',
 '07_CHANGELOG':'The November 7 update preserves original sheets and adds dated current-state, project and orientation records. Source workbook and app edits remain distinguishable.',
 '17_GRAND_PLAN':'Twelve navigation hearths retain their family identity across child pages. Clock, ray, chakra and navigation numbers remain distinct systems.',
 '16_DEPENDENCIES_AND_HANDOFFS':'Use the dashboard, current Matrix and dated build records for handoffs. The GitHub review branch is partial and cannot represent a full deployed release.',
 '18_FILE_LINKS':'Use the Matrix table to search all original and added sheets, edit cells and export a current Excel snapshot.',
 '10_TRIBODASLENS_IDENTITY':'BodaLantern, SvoBuilder, SvoArchitect, Analyst and Researcher are five working perspectives in one collaborator; they do not manufacture independent approvals.',
 '12_CLAIMS_EVIDENCE':'Some hosted journal, body and image-study pathways share linked-record infrastructure. Four-app parity and actual laptop synchronization are not established.',
 '13_CURRENT_STATE':'Read the dated November 7 additions and live project sheet before interpreting older August and October status rows.',
 '14_FUTURE_IDEAS_PARKED':'Current scope is hosted Governance, Matrix table, navigation visibility, minimize controls and color materials. New roadmap entries alone do not implement features.',
 '15_GIT_AND_BUILD_STATUS':'GitHub main remains separate from current Site source. review/partial-hosted-heartstone-2026-11-07 contains selected v33/v34 code, excludes private data and is not deployable.',
 '19_ID_RECONCILIATION':'Open work includes shared-ledger completion, anatomical axis validation, registered attachment sites, full palpation coverage and remaining Pulse writing.',
 '11_SVOBODAVERSE_IDENTITY':'Anatomy, traditional correspondences and authored Brightfield meanings remain distinct. A proposed meaning is not a medical finding.',
 '08_OCTABLETS_REGISTER':'Preserve original Octablet identities and source status. Read the dated current project list alongside historical completion labels.',
 '00_CONTROLLED_VOCABULARY':'New orientation portals, readable hearth destinations, optional card materials and minimize controls support navigation without replacing factual specimen colors.',
 '00_MATRIX_CONTROL':'The current dashboard is an orientation and working-plan view. Build truth is recorded separately in the dated audit trail.',
 '09_RECOVERY_PASSKEYS':'Role profiles guide the five working perspectives in this chat. A passkey document is orientation, not a login secret or independent approval.'
 };
 function renderSheetCard(sheet, registry) {
    const isGrandPlan = sheet.kind === "grand-plan";
    return `
      <details class="matrix-sheet-card matrix-kind-${escapeHtml(sheet.kind)}" ${isGrandPlan ? "open" : ""}>
        <summary>
          <span class="matrix-sheet-order">${String(sheet.order).padStart(2, "0")}</span>
          <span><strong>${escapeHtml(sheet.title)}</strong><small>${escapeHtml(sheet.id)}</small></span>
          <span class="matrix-sheet-toggle" aria-hidden="true"></span>
        </summary>
        <div class="matrix-sheet-body">
          <p><strong>Historical workbook summary:</strong> ${escapeHtml(sheet.summary)}</p>
          ${`<div class="gov-sheet-current"><strong>Current orientation · November 7</strong><p>${escapeHtml(currentNotes[sheet.id] || "Open the updated Matrix table for this sheet and dated current project records. Earlier summaries below retain their historical date.")}</p><a href="/matrix-table/index.html">Open editable Matrix</a></div>`}
          ${isGrandPlan ? `<ol class="matrix-grand-plan">${renderGrandPlan(registry)}</ol>` : ""}
          ${root.SVO_CLASSROOM_GOVERNANCE?.sheetNotes[sheet.id]?`<p><strong>October 27 classroom reconciliation</strong><br>${escapeHtml(root.SVO_CLASSROOM_GOVERNANCE.sheetNotes[sheet.id])}</p>`:""}
        </div>
      </details>`;
  }

  function governanceMarkup(registry) {
    const g=root.SVO_CLASSROOM_GOVERNANCE;if(!g)return "";
    return `<section class="sc-governance-panel"><p class="eyebrow">Source-aware governance / ${escapeHtml(g.reviewedOn)}</p><h2>TriLens advises. TriBodas decides.</h2><p>This teaching view brings retrieved project records together with the present classroom build. A dated historical packet is not fresh approval, and these cards do not enact canon or change the workbook.</p><div class="sc-governance-grid">${[["Boda · Dreamer","Direction, felt review and final personal authority.","#fdd515"],["BodaLantern · Lantern","Meaning, canon alignment and continuity.","#fb6cab"],["SvoBuilder · Builder","Build truth, feasibility, scope and recovery.","#0767f8"]].map(([n,t,c])=>`<article class="sc-seat" style="--seat-color:${c}"><h3>${n}</h3><p>${t}</p></article>`).join("")}</div><details open><summary>Operating laws and evidence distinctions · ${g.principles.length}</summary><div class="sc-governance-grid">${g.principles.map(p=>`<article><h3>${escapeHtml(p.title)}</h3><p>${escapeHtml(p.text)}</p><small>${escapeHtml(p.status)}</small></article>`).join("")}</div></details><details><summary>Source-review record</summary>${g.sources.map(s=>`<article><strong>${escapeHtml(s.title)}</strong><p>${escapeHtml(s.status)}</p>${s.url?`<a href="${escapeHtml(s.url)}" target="_blank" rel="noopener">Authenticated source record (may require OneDrive sign-in)</a>`:""}</article>`).join("")}<p>Review covered these identified records and available uploaded extracts; it was not a complete sweep of every OneDrive document. No signed download URLs, private journal contents or credentials are embedded.</p></details><details><summary>Dated planning history</summary>${(registry.historicalReview||[]).map(h=>`<article><strong>${escapeHtml(h.date)} · ${escapeHtml(h.title)}</strong><p>${escapeHtml(h.text)}</p></article>`).join("")}</details><div class="sc-room-links"><button type="button" data-view="classroom">Open the 23 Classrooms</button><button type="button" data-view="heartfield">Heart-Field Atlas</button><button type="button" data-view="firstbreath">First Breath</button></div></section>`;
  }

  function render() {
    const element = document.getElementById("svobodaverse-matrix-overview");
    const registry = root.SVOBODAVERSE_MATRIX;
    if (!element || !registry) return;
    element.innerHTML = `
      <header class="matrix-hero">
        <p class="eyebrow">Builder Desk / Reviewed coordination view</p>
        <h1 id="matrix-overview-title">Tribodas Governance</h1>
        <p>Svobodaverse Matrix V${escapeHtml(registry.version)} · roles, evidence, current work and source ancestry</p>
        <p>Current project dashboard, editable Matrix and ${registry.sheets.length} preserved sheet summaries. Dated source history stays available below.</p>
        <div class="matrix-hero-actions">
          <a class="matrix-workbook-link" href="/matrix-table/Svobodaverse_Matrix_Reviewed_2026-11-07.xlsx" download>Download reviewed Matrix · Excel</a>
          <button type="button" data-view="home">Return to Svobodaverse Home</button>
        </div>
        <div class="matrix-truth-band">
          <strong>Matrix, dashboard and study tables.</strong>
          <span>Current review: November 7, 2026 · original V0.4 retained with dated additions</span>
          <small>Use the Matrix table to save private cell edits and download a current Excel snapshot. Excel files on your laptop do not automatically update the app.</small>
        </div>
      </header>
      <section class="gov-dashboard" data-governance-dashboard aria-label="Svobodaverse live dashboard"></section>
      <section class="matrix-review-panel" aria-labelledby="body-map-intro-title">
        <p class="eyebrow">First page · correspondence table</p>
        <h2 id="body-map-intro-title">Body &amp; language map</h2><p><a class="matrix-workbook-link" href="/correspondence/index.html">Open editable master correspondence table</a></p>
        <p>A starting doorway to the working body map and journal-language catalogue. This introduction is a read-only preview; it does not edit or replace the workbook.</p>
        <div style="overflow-x:auto"><table><thead><tr><th scope="col">Map</th><th scope="col">Current starting point</th><th scope="col">What comes next</th></tr></thead><tbody>
        <tr><th scope="row">Body sections</th><td>111 proposed section names</td><td>Review boundaries and register each section to the 3D body.</td></tr>
        <tr><th scope="row">Body inventory</th><td>3,290 source records of different types</td><td>Keep anatomical, traditional and symbolic layers distinct.</td></tr>
        <tr><th scope="row">Language</th><td>595 original signals and 209 new candidate terms</td><td>Review terms and connect them to chosen study journeys.</td></tr>
        <tr><th scope="row">First example</th><td>Right arm · the user's words and side</td><td>Open an optional Body study; ask before assuming a smaller area.</td></tr>
        </tbody></table></div>
      </section>
      <details class="gov-history"><summary>Historical current-reality review · October 27, 2026</summary><section class="matrix-review-panel" aria-labelledby="matrix-current-review-title">
        <p class="eyebrow">Dated reconciliation / ${escapeHtml(registry.reviewedOn)}</p>
        <h2 id="matrix-current-review-title">Current reality and next complete steps</h2>
        <p>${escapeHtml(registry.workbookSnapshot.note)} Reviewed counts: ${registry.workbookSnapshot.sheetCount} sheets, ${registry.workbookSnapshot.sourceCount} source records, ${registry.workbookSnapshot.currentStateCount} current-state records and ${registry.workbookSnapshot.buildCount} build records.</p>
        <p>These updates reconcile the workbook with later source checks and Boda's reports. They do not edit the workbook, certify the file currently served by the laptop link, or promote a proposal to canon.</p>
        <div class="matrix-review-grid">${registry.currentReview.map(item=>`<article><h3>${escapeHtml(item.title)}</h3><strong>${escapeHtml(item.status)}</strong><p>${escapeHtml(item.text)}</p><small class="review-evidence">${escapeHtml(item.evidence)}</small></article>`).join("")}</div>
      </section>
      </details>
      ${governanceMarkup(registry)}
      <section class="matrix-card-field" aria-label="Svobodaverse Matrix sheet summaries">
        ${registry.sheets.map((sheet) => renderSheetCard(sheet, registry)).join("")}
      </section>
      <footer class="matrix-footer-boundary">
        <strong>Build the Breath, not the Universe.</strong>
        <span>The app table stores private working edits. Export to Excel for a portable snapshot; keep original records and dated changes.</span>
      </footer>`;
  }

  root.SVOBODAVERSE_MATRIX_APP = Object.freeze({ render });
})(typeof window !== "undefined" ? window : globalThis);
