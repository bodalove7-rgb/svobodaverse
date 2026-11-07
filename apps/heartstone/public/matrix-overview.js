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
          <p>${escapeHtml(sheet.summary)}</p>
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
        <p>${registry.sheets.length} governed sheet summaries and one Twelvefold Grand Plan. This page is a readable snapshot; the Excel workbook remains the living source of truth.</p>
        <div class="matrix-hero-actions">
          <a class="matrix-workbook-link" href="${escapeHtml(registry.workbookRoute)}">Open the exact living workbook (.xlsx)</a>
          <button type="button" data-view="home">Return to Svobodaverse Home</button>
        </div>
        <div class="matrix-truth-band">
          <strong>One workbook, many views.</strong>
          <span>Reviewed ${escapeHtml(registry.reviewedOn)} · ${escapeHtml(registry.sourceOfTruth)}</span>
          <small>The workbook doorway is intentionally available on this laptop through localhost only. Update V0.4 in place and record material changes in 07_CHANGELOG. These cards do not create build authority.</small>
        </div>
      </header>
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
      <section class="matrix-review-panel" aria-labelledby="matrix-current-review-title">
        <p class="eyebrow">Dated reconciliation / ${escapeHtml(registry.reviewedOn)}</p>
        <h2 id="matrix-current-review-title">Current reality and next complete steps</h2>
        <p>${escapeHtml(registry.workbookSnapshot.note)} Reviewed counts: ${registry.workbookSnapshot.sheetCount} sheets, ${registry.workbookSnapshot.sourceCount} source records, ${registry.workbookSnapshot.currentStateCount} current-state records and ${registry.workbookSnapshot.buildCount} build records.</p>
        <p>These updates reconcile the workbook with later source checks and Boda's reports. They do not edit the workbook, certify the file currently served by the laptop link, or promote a proposal to canon.</p>
        <div class="matrix-review-grid">${registry.currentReview.map(item=>`<article><h3>${escapeHtml(item.title)}</h3><strong>${escapeHtml(item.status)}</strong><p>${escapeHtml(item.text)}</p><small class="review-evidence">${escapeHtml(item.evidence)}</small></article>`).join("")}</div>
      </section>
      ${governanceMarkup(registry)}
      <section class="matrix-card-field" aria-label="Svobodaverse Matrix sheet summaries">
        ${registry.sheets.map((sheet) => renderSheetCard(sheet, registry)).join("")}
      </section>
      <footer class="matrix-footer-boundary">
        <strong>Build the Breath, not the Universe.</strong>
        <span>Excel is the authoritative editor. HeartStone provides a calm, read-only doorway.</span>
      </footer>`;
  }

  root.SVOBODAVERSE_MATRIX_APP = Object.freeze({ render });
})(typeof window !== "undefined" ? window : globalThis);
