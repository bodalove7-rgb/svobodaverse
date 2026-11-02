(function (root) {
  "use strict";

  let selectedChamberId = null;
  let selectedGuideArticleId = null;
  let selectedHistoryRecordId = null;
  let historyOriginChamberId = null;
  let historyFilter = "all";

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function chamberCard(chamber) {
    if (chamber.developmentStatus === "placeholder_card_only") {
      return `<article class="classroom-chamber-card is-placeholder" data-classroom-placeholder="${escapeHtml(chamber.id)}" data-visual-key="${escapeHtml(chamber.visualKey)}" aria-label="${escapeHtml(chamber.name)} placeholder">
        <div class="classroom-chamber-number">${String(chamber.displayOrder).padStart(2, "0")}</div>
        <div class="classroom-chamber-card-copy">
          <p>${escapeHtml(chamber.shortTitle)}</p>
          <h3>${escapeHtml(chamber.name)}</h3>
          <span>${escapeHtml(chamber.summary)}</span>
        </div>
        <div class="classroom-chamber-card-footer">
          <span>Placeholder card only</span>
          <small>Future review required</small>
        </div>
      </article>`;
    }
    return `<div class="rb-door-card" data-rb-id="classroom:${escapeHtml(chamber.id)}"><button type="button" class="classroom-chamber-card" data-classroom-card="${escapeHtml(chamber.id)}" data-visual-key="${escapeHtml(chamber.visualKey)}" aria-label="Open ${escapeHtml(chamber.name)}">
      <div class="classroom-chamber-number">${String(chamber.displayOrder).padStart(2, "0")}</div>
      <div class="classroom-chamber-card-copy">
        <p>${escapeHtml(chamber.shortTitle)}</p>
        <h3>${escapeHtml(chamber.name)}</h3>
        <span>${escapeHtml(chamber.summary)}</span>
      </div>
      <div class="classroom-chamber-card-footer">
        <span>${root.SVO_CLASSROOM_GLOSSARIES?.[chamber.id]?.entries.length || 100}-term glossary · chamber study</span>
        <small>Open studies →</small>
      </div>
    </button>${root.SVO_RAINBOW?.button("classroom:"+chamber.id,chamber.shortTitle)||""}</div>`;
  }

  function familySection(family, chambers) {
    return `<section class="classroom-family" data-classroom-family="${escapeHtml(family.id)}" aria-labelledby="classroom-family-${escapeHtml(family.id)}">
      <header>
        <div>
          <p>Family ${String(family.displayOrder).padStart(2, "0")}</p>
          <h2 id="classroom-family-${escapeHtml(family.id)}">${escapeHtml(family.name)}</h2>
        </div>
        <span>${escapeHtml(family.summary)}</span>
      </header>
      <div class="classroom-card-grid">${chambers.map(chamberCard).join("")}</div>
    </section>`;
  }

  function renderGateway() {
    root.SVO_CLASSROOM_EXPANSION?.prepare();
    root.SVO_GEO_LAB?.stop();
    const host = document.querySelector("#classroom-gateway");
    const registry = root.SVOBODAVERSE_CLASSROOM;
    if (!host || !registry) return;
    if (root.location?.hash === "#classroom/history") {
      renderHistoryLanding();
      return;
    }
    const historyRouteId = root.location?.hash?.match(/^#classroom\/history\/([a-z0-9-]+)$/)?.[1] || null;
    if (historyRouteId && root.SVOBODAVERSE_CLASSROOM_HISTORY?.recordById?.[historyRouteId]) {
      renderHistoryRecord(root.SVOBODAVERSE_CLASSROOM_HISTORY.recordById[historyRouteId]);
      return;
    }
    if (root.location?.hash === "#classroom/guide") {
      renderGuide();
      return;
    }
    const guideRouteId = root.location?.hash?.match(/^#classroom\/guide\/([a-z0-9-]+)$/)?.[1] || null;
    if (guideRouteId && root.SVOBODAVERSE_CLASSROOM_GUIDE?.articleById?.[guideRouteId]) {
      renderGuideArticle(root.SVOBODAVERSE_CLASSROOM_GUIDE.articleById[guideRouteId]);
      return;
    }
    const routeId = root.location?.hash?.match(/^#classroom\/([a-z0-9-]+)$/)?.[1] || null;
    const requestedChamber = routeId ? registry.getChamber(routeId) : null;
    if (requestedChamber?.developmentStatus === "placeholder_card_only") selectedChamberId = null;
    else if (requestedChamber) selectedChamberId = routeId;
    if (!routeId) selectedChamberId = null;
    if (selectedChamberId) {
      renderOrientation(registry.getChamber(selectedChamberId));
      return;
    }

    const families = root.SVO_RAINBOW?.ui.groupMode === "pulse" ? root.SVO_RAINBOW.groupedMarkup(registry,chamberCard) : registry.families.map((family) => {
      const chambers = registry.chambers.filter((chamber) => chamber.family === family.id);
      return familySection(family, chambers);
    }).join("");

    host.innerHTML = `
      <header class="classroom-gateway-hero">
        <div>
          <p class="classroom-kicker">Svobodäverse Classroom / Study Edition</p>
          <h1 id="classroom-title">Sacred Scientific Classroom</h1>
          <p>${registry.counts.chambers} doors into science, history, relationship, and careful wonder. Begin broadly. Follow evidence. Keep the future visible without pretending it is already built.</p>
        </div>
        <aside aria-label="Classroom foundation status">
          <strong>${registry.counts.chambers}</strong>
          <span>visible foundation chambers</span>
          <small>${registry.counts.pathways} preserved pathways · ${registry.counts.relationships} relationships</small>
        </aside>
      </header>
      <section class="classroom-foundation-note" aria-label="Classroom evidence boundary">
        <strong>Evidence remains visible.</strong>
        <span>Sourced fact, interpretation, tradition, personal reflection, and unresolved inquiry are not collapsed into one voice.</span>
      </section>
      <section class="classroom-guide-entry" aria-label="Svobodäverse Guide doorway">
        <div>
          <p class="classroom-kicker">Read-only knowledge foundation</p>
          <h2>Svobodäverse Guide</h2>
          <p>${root.SVOBODAVERSE_CLASSROOM_GUIDE.articles.length} local, non-AI explanations of HeartStone, its principal rooms, and the Sacred-Scientific Classroom. Nothing is sent, generated, remembered, or changed when you open the Guide.</p>
        </div>
        <button type="button" data-classroom-guide-open>Open the Svobodäverse Guide →</button>
      </section>
      ${root.SVO_RAINBOW?.groupingToggle()||""}
      <nav class="classroom-family-index" aria-label="Classroom families">
        ${registry.families.map((family) => `<a href="#classroom-family-${escapeHtml(family.id)}">${escapeHtml(family.name)}</a>`).join("")}
      </nav>
      <div class="classroom-family-list">${families}</div>
      <footer class="classroom-gateway-footer">
        <strong>Build the breath, not the universe.</strong>
        <span>The ${registry.counts.chambers} doors are present. Deeper chamber orientations arrive through reviewed checkpoints.</span>
      </footer>
    `;
    root.SVO_RAINBOW?.decorateView("classroom");
    root.SVO_RAINBOW?.decorateView("classroom");
  }

  function guideCard(article) {
    return `<div class="rb-door-card"><button type="button" class="classroom-guide-card" data-classroom-guide-article="${escapeHtml(article.id)}">
      <small>Guide ${String(article.displayOrder).padStart(2, "0")}</small>
      <h2>${escapeHtml(article.title)}</h2>
      <p>${escapeHtml(article.simpleExplanation)}</p>
      <span>Read explanation →</span>
    </button>${root.SVO_RAINBOW?.button("guide:"+article.id,article.title)||""}</div>`;
  }

  function renderGuide() {
    root.SVO_CLASSROOM_EXPANSION?.prepare();
    const host = document.querySelector("#classroom-gateway");
    const guide = root.SVOBODAVERSE_CLASSROOM_GUIDE;
    if (!host || !guide) return;
    selectedChamberId = null;
    selectedGuideArticleId = null;
    host.innerHTML = `
      <div class="classroom-guide">
        <button type="button" class="classroom-return" data-classroom-return>← Return to the Classroom Gateway</button>
        <header class="classroom-guide-hero">
          <p class="classroom-kicker">HeartStone Help / Foundation V0.1</p>
          <h1 id="classroom-title">${escapeHtml(guide.canonicalName)}</h1>
          <p>A permanent, structured knowledge surface for learning what the established Svobodäverse rooms are, how to use them, how they connect, and where their claims stop.</p>
          <span class="classroom-guide-status">Deterministic · non-AI · read-only</span>
        </header>
        <section class="classroom-foundation-note" aria-label="Guide action boundary">
          <strong>No model request occurs here.</strong>
          <span>These ${guide.articles.length} source-labeled articles are local application content. They do not use API credits, save a conversation, or perform an action.</span>
        </section>
        <div class="classroom-guide-grid">${guide.articles.map(guideCard).join("")}</div>
        <div class="classroom-guide-actions">
          <button type="button" class="classroom-guide-back" data-classroom-return>Return to all ${root.SVOBODAVERSE_CLASSROOM.counts.chambers} chambers</button>
        </div>
      </div>`;
  }

  function renderGuideArticle(article) {
    root.SVO_CLASSROOM_EXPANSION?.prepare();
    const host = document.querySelector("#classroom-gateway");
    const guide = root.SVOBODAVERSE_CLASSROOM_GUIDE;
    if (!host || !guide || !article) return;
    selectedChamberId = null;
    selectedGuideArticleId = article.id;
    host.innerHTML = `
      <article class="classroom-guide-article">
        <button type="button" class="classroom-return" data-classroom-guide-return>← Return to the Svobodäverse Guide</button>
        <header class="classroom-guide-article-hero">
          <p class="classroom-kicker">${escapeHtml(guide.canonicalName)} / ${String(article.displayOrder).padStart(2, "0")}</p>
          <h1 id="classroom-title">${escapeHtml(article.title)}</h1>
          <p>${escapeHtml(article.simpleExplanation)}</p>
          <span class="classroom-guide-status">${escapeHtml(article.evidenceStatus.replaceAll("_"," "))} · non-AI</span>
        </header>
        <div class="classroom-guide-article-layout">
          <div class="classroom-guide-article-main">
            <section><h2>Deeper explanation</h2><p>${escapeHtml(article.deeperExplanation)}</p></section>
            <section><h2>How to use it</h2><p>${escapeHtml(article.howToUse)}</p></section>
            ${(article.sections||[]).map(section=>`<details class="sc-lab"><summary>${escapeHtml(section.title)}</summary><p>${escapeHtml(section.text)}</p></details>`).join("")}
            <p class="sc-source-note">Source record: ${escapeHtml(article.sourceNote||"Existing trusted HeartStone source; expanded Builder explanation.")}</p>
          </div>
          <aside class="classroom-guide-article-side">
            <section><h2>Connections</h2>${list(article.connections, "classroom-guide-connections")}</section>
            <section><h2>Related routes</h2><div class="sc-room-links">${article.relatedRoutes.map(route=>`<button type="button" data-sc-route="${escapeHtml(route)}">${escapeHtml(route.replace("#classroom/","Classroom · ").replace(/^#/,"Open ").replaceAll("-"," "))}</button>`).join("")}</div></section>
          </aside>
        </div>
        <section class="classroom-guide-boundary"><h2>Non-claim boundary</h2><p>${escapeHtml(article.nonClaimBoundary)}</p></section>
        <div class="classroom-guide-actions">
          <button type="button" class="classroom-guide-back" data-classroom-guide-return>Return to the Guide</button>
          <button type="button" class="classroom-guide-open" data-classroom-return>Return to the Classroom Gateway</button>
        </div>
      </article>`;
  }

  function openGuide(options = {}) {
    selectedGuideArticleId = null;
    if (options.updateHash !== false && !root.SVO_NAV?.restoring) root.history.pushState(null, "", "#classroom/guide");
    renderGuide();
    root.SVOBODAVERSE_FIELD_LIGHTNING?.notifyRoute("classroom:guide");
    root.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openGuideArticle(id, options = {}) {
    const article = root.SVOBODAVERSE_CLASSROOM_GUIDE?.articleById?.[id];
    if (!article) return false;
    if (options.updateHash !== false && !root.SVO_NAV?.restoring) root.history.pushState(null, "", `#classroom/guide/${id}`);
    renderGuideArticle(article);
    root.SVOBODAVERSE_FIELD_LIGHTNING?.notifyRoute(`classroom:guide:${id}`);
    root.scrollTo({ top: 0, behavior: "smooth" });
    return true;
  }

  function historyStatusLabel(status) {
    return String(status || "source_to_verify").replaceAll("_", " ");
  }

  function historyCard(record) {
    return `<button type="button" class="classroom-history-card" data-classroom-history-record="${escapeHtml(record.id)}">
      <div><small>${escapeHtml(record.recordType)}</small><span>${String(record.displayOrder).padStart(2, "0")}</span></div>
      <h2>${escapeHtml(record.title)}</h2>
      <p>${escapeHtml(record.shortSummary)}</p>
      <footer><span>${escapeHtml(historyStatusLabel(record.sourceStatus))}</span><strong>Short depth available →</strong></footer>
    </button>`;
  }

  function renderHistoryLanding() {
    root.SVO_CLASSROOM_EXPANSION?.prepare();
    const host = document.querySelector("#classroom-gateway");
    const history = root.SVOBODAVERSE_CLASSROOM_HISTORY;
    if (!host || !history) return;
    selectedChamberId = null;
    selectedGuideArticleId = null;
    selectedHistoryRecordId = null;
    const recordTypes = ["all", ...new Set(history.records.map((record) => record.recordType))];
    const records = historyFilter === "all"
      ? history.records
      : history.records.filter((record) => record.recordType === historyFilter);
    host.innerHTML = `
      <div class="classroom-history">
        <button type="button" class="classroom-return" data-classroom-return>← Return to the Classroom Gateway</button>
        <header class="classroom-history-hero">
          <p class="classroom-kicker">Classroom ancestry / Foundation V0.1</p>
          <h1 id="classroom-title">${escapeHtml(history.canonicalName)}</h1>
          <p>The scientific page teaches what is presently understood. The History Chamber traces how people, cultures, instruments, experiments, methods, and competing explanations helped that understanding develop.</p>
          <span>One history record · many entry points · no duplicated truth</span>
        </header>
        <section class="classroom-history-boundary">
          <strong>All seven records await source review.</strong>
          <p>Foundation summaries reserve honest research paths. They do not establish dates, priority claims, cultural attribution, quotations, or a finished chronology.</p>
        </section>
        <nav class="classroom-history-filters" aria-label="Filter history records by type">
          ${recordTypes.map((type) => `<button type="button" data-history-filter="${escapeHtml(type)}" class="${historyFilter === type ? "is-active" : ""}" aria-pressed="${historyFilter === type}">${escapeHtml(type === "all" ? "All records" : type)}</button>`).join("")}
        </nav>
        <div class="classroom-history-grid">${records.map(historyCard).join("")}</div>
        <section class="classroom-history-depth-map">
          <p class="classroom-panel-label">Shared depth architecture</p>
          <div>${history.depthModel.map((depth) => `<span class="${depth.status === "architecture_only" ? "is-future" : ""}"><strong>${escapeHtml(depth.label)}</strong><small>${depth.status === "architecture_only" ? "architecture preserved" : "shown only when available"}</small></span>`).join("")}</div>
        </section>
      </div>`;
    root.SVO_CLASSROOM_EXPANSION?.mountRoom("history-knowledge-discovery");
  }

  function historyFutureList(items, emptyMessage) {
    return items.length ? list(items, "classroom-history-list") : `<p class="classroom-history-empty">${escapeHtml(emptyMessage)}</p>`;
  }

  function renderHistoryRecord(record) {
    root.SVO_CLASSROOM_EXPANSION?.prepare();
    const host = document.querySelector("#classroom-gateway");
    const history = root.SVOBODAVERSE_CLASSROOM_HISTORY;
    const registry = root.SVOBODAVERSE_CLASSROOM;
    if (!host || !history || !registry || !record) return;
    selectedChamberId = null;
    selectedGuideArticleId = null;
    selectedHistoryRecordId = record.id;
    const relatedChambers = record.relatedChambers.map((id) => registry.getChamber(id)).filter(Boolean);
    host.innerHTML = `
      <article class="classroom-history-record">
        <button type="button" class="classroom-return" data-history-return-origin>${historyOriginChamberId ? "← Return to originating chamber" : "← Return to History"}</button>
        <header class="classroom-history-record-hero">
          <p class="classroom-kicker">${escapeHtml(history.canonicalName)} / ${String(record.displayOrder).padStart(2, "0")}</p>
          <h1 id="classroom-title">${escapeHtml(record.title)}</h1>
          <p>${escapeHtml(record.historicalScope)}</p>
          <div><span>${escapeHtml(record.recordType)}</span><span>${escapeHtml(historyStatusLabel(record.sourceStatus))}</span><span>${escapeHtml(record.developmentStatus.replaceAll("_", " "))}</span></div>
        </header>

        <nav class="classroom-history-depth-selector" aria-label="Available history depths">
          ${history.depthModel.map((depth) => record.availableDepths.includes(depth.id)
            ? `<button type="button" class="is-active" aria-pressed="true">${escapeHtml(depth.label)}</button>`
            : `<span aria-label="${escapeHtml(depth.label)} depth architecture preserved; content not yet available">${escapeHtml(depth.label)} · future</span>`).join("")}
        </nav>

        <div class="classroom-history-record-grid">
          <section class="classroom-history-narrative">
            <h2>Short foundation</h2>
            <p>${escapeHtml(record.shortSummary)}</p>
            <h2>Current research boundary</h2>
            <p>${escapeHtml(record.evidenceNotes)}</p>
          </section>
          <aside>
            <section><h2>Time and place</h2><p>${record.timeRange ? escapeHtml(record.timeRange) : "Time range awaits source review."}</p>${historyFutureList(record.geographicScope, "Geographic scope awaits source review.")}</section>
            <section><h2>People, cultures, communities</h2>${historyFutureList(record.importantPeopleOrCommunities, "No names or priority claims are established at foundation depth.")}</section>
          </aside>
        </div>

        <section class="classroom-history-timeline" aria-label="History timeline region">
          <h2>Chronology lane</h2>
          <p>A timeline region is architected, but no dates appear until reviewed sources establish the sequence and the status of each claim.</p>
        </section>

        <div class="classroom-history-record-grid classroom-history-method-grid">
          <section><h2>Instruments and methods</h2>${historyFutureList(record.importantInstruments, "Instrument and method records await source review.")}</section>
          <section><h2>Competing accounts</h2>${historyFutureList(record.competingAccounts, "Competing accounts and disputed claims await source review.")}</section>
        </div>

        <section class="classroom-history-sources">
          <header><div><h2>Evidence and sources</h2><p>Status: <strong>${escapeHtml(historyStatusLabel(record.sourceStatus))}</strong></p></div><span>Last verified: ${record.lastVerified ? escapeHtml(record.lastVerified) : "not yet verified"}</span></header>
          <div><article><h3>Primary sources</h3>${historyFutureList(record.primarySources, "No reviewed primary source linked yet.")}</article><article><h3>Secondary sources</h3>${historyFutureList(record.secondarySources, "No reviewed secondary source linked yet.")}</article></div>
        </section>

        <section class="classroom-history-non-inference"><h2>Non-inference boundary</h2><p>${escapeHtml(record.nonInferenceBoundary)}</p></section>

        <section class="classroom-history-related">
          <h2>Related chambers</h2>
          <div>${relatedChambers.map((chamber) => `<button type="button" data-history-related-chamber="${escapeHtml(chamber.id)}">${escapeHtml(chamber.name)}</button>`).join("")}</div>
          <p>Related HeartStone surfaces: ${record.relatedObjects.map(escapeHtml).join(" · ")}</p>
        </section>

        <div class="classroom-history-actions">
          <button type="button" data-history-return-origin>${historyOriginChamberId ? "Return to originating chamber" : "Return to History"}</button>
          <button type="button" data-classroom-return>Return to the Classroom Gateway</button>
        </div>
      </article>`;
  }

  function openHistory(options = {}) {
    selectedHistoryRecordId = null;
    if (!options.preserveOrigin) historyOriginChamberId = null;
    if (options.updateHash !== false && !root.SVO_NAV?.restoring) root.history.pushState(null, "", "#classroom/history");
    renderHistoryLanding();
    root.SVOBODAVERSE_FIELD_LIGHTNING?.notifyRoute("classroom:history");
    root.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openHistoryRecord(id, options = {}) {
    const record = root.SVOBODAVERSE_CLASSROOM_HISTORY?.recordById?.[id];
    if (!record) return false;
    if (options.originChamberId) historyOriginChamberId = options.originChamberId;
    if (options.updateHash !== false && !root.SVO_NAV?.restoring) root.history.pushState(null, "", `#classroom/history/${id}`);
    renderHistoryRecord(record);
    root.SVOBODAVERSE_FIELD_LIGHTNING?.notifyRoute(`classroom:history:${id}`);
    root.scrollTo({ top: 0, behavior: "smooth" });
    return true;
  }

  function returnFromHistory() {
    const origin = historyOriginChamberId;
    historyOriginChamberId = null;
    if (origin) return selectChamber(origin);
    return openHistory();
  }

  function list(items, className) {
    return `<ul class="${className}">${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  }

  function relationshipCards(chamber, registry) {
    return registry.getRelationshipsForChamber(chamber.id).slice(0, 8).map((relationship) => {
      const otherId = relationship.sourceChamberId === chamber.id ? relationship.targetChamberId : relationship.sourceChamberId;
      const other = registry.getChamber(otherId);
      return `<button type="button" class="classroom-connection-card" data-classroom-link="${escapeHtml(otherId)}">
        <strong>${escapeHtml(other?.shortTitle || otherId)}</strong>
        <span>${escapeHtml(relationship.summary)}</span>
      </button>`;
    }).join("");
  }

  function lightningSourceLinks(sourceIds) {
    const sourceRegistry = root.SVOBODAVERSE_CLASSROOM_SOURCES;
    return sourceIds.map((sourceId) => sourceRegistry?.getSource?.(sourceId)).filter(Boolean).map((source) =>
      `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer"><strong>${escapeHtml(source.organization)}</strong><span>${escapeHtml(source.title)}</span></a>`
    ).join("");
  }

  function renderLightningChamber(chamber) {
    root.SVO_CLASSROOM_EXPANSION?.prepare();
    const host = document.querySelector("#classroom-gateway");
    const atlas = root.SVOBODAVERSE_LIGHTNING_ATLAS;
    const sourceRegistry = root.SVOBODAVERSE_CLASSROOM_SOURCES;
    if (!host || !atlas || !sourceRegistry) return;

    const sectionMarkup = atlas.sections.map((section) => {
      const phenomena = atlas.phenomena.filter((item) => item.sectionId === section.id);
      const records = atlas.records.filter((item) => item.sectionId === section.id);
      const media = atlas.media.filter((item) => item.sectionId === section.id);
      return `<article id="lightning-field-${escapeHtml(section.id)}" class="lightning-field" style="--lightning-accent:${escapeHtml(section.accent)}">
        <header><span>${String(section.number).padStart(2, "0")}</span><div><p>${escapeHtml(section.subtitle)}</p><h2>${escapeHtml(section.title)}</h2></div></header>
        <p class="lightning-field-summary">${escapeHtml(section.summary)}</p>
        <ul class="lightning-facts">${section.facts.map((fact) => `<li>${escapeHtml(fact)}</li>`).join("")}</ul>
        ${phenomena.length ? `<section class="lightning-phenomena" aria-label="${escapeHtml(section.title)} examples"><h3>Field portraits</h3><div>${phenomena.map((item) => `<article style="--phenomenon-color:${escapeHtml(item.color)}"><span>${escapeHtml(item.range)}</span><strong>${escapeHtml(item.name)}</strong><p>${escapeHtml(item.summary)}</p></article>`).join("")}</div></section>` : ""}
        ${records.length ? `<section class="lightning-records"><h3>Measured and documented landmarks</h3><div>${records.map((record) => `<article><span>${escapeHtml(record.label)}</span><strong>${escapeHtml(record.value)}</strong><p>${escapeHtml(record.context)}</p></article>`).join("")}</div></section>` : ""}
        ${media.length ? `<section class="lightning-media"><h3>Reviewed visual evidence</h3><div>${media.map((item) => `<figure><img src="${escapeHtml(item.path)}" alt="${escapeHtml(item.alt)}" loading="lazy" /><figcaption><strong>${escapeHtml(item.title)}</strong><span>${escapeHtml(item.caption)}</span><small>${escapeHtml(item.credit)} - ${escapeHtml(item.rights)}</small></figcaption></figure>`).join("")}</div></section>` : ""}
        ${section.id === "thunder" ? `<section class="lightning-sound-door"><div><p>Independent local instrument</p><h3>Thunder &amp; Electrical Sound Studio</h3><span>Explore eighteen thunder families, eighteen electrical-field soundscapes, six rain textures, scene recipes, and the optional Resonance Orb.</span></div><button type="button" data-open-thunder-library>Open Sound Studio</button></section>` : ""}
        ${section.id === "history" ? `<section class="lightning-history-door"><div><p>Shared History Chamber</p><h3>History of Lightning Study</h3><span>Open the source-aware timeline record while preserving this Lightning Atlas as your place of return.</span></div><button type="button" data-classroom-history-context="history-lightning-study" data-history-origin="lightning-chamber">Open history record</button></section>` : ""}
        <footer class="lightning-field-sources"><span>Reviewed sources</span><div>${lightningSourceLinks(section.sourceIds)}</div></footer>
      </article>`;
    }).join("");

    host.innerHTML = `<div class="lightning-atlas">
      <button type="button" class="classroom-return" data-classroom-return>Return to all ${root.SVOBODAVERSE_CLASSROOM.counts.chambers} chambers</button>
      <header class="lightning-atlas-hero"><div><p class="classroom-kicker">Atmospheric science / Lightning Chamber V0.2A</p><h1 id="classroom-title">${escapeHtml(atlas.canonicalName)}</h1><p>${escapeHtml(atlas.subtitle)}</p></div><aside><strong>12 sourced fields</strong><span>${atlas.phenomena.length} phenomenon portraits - ${atlas.records.length} record landmarks</span><small>No live weather, AI, or external runtime calls.</small></aside></header>
      <section class="lightning-safety-banner"><strong>Safety first</strong><p>${escapeHtml(atlas.safetyBoundary)}</p><a href="https://www.weather.gov/safety/lightning-safety" target="_blank" rel="noopener noreferrer">Current National Weather Service guidance</a></section>
      <nav class="lightning-twelvefold" aria-label="Twelvefold Lightning Atlas fields">${atlas.sections.map((section) => `<button type="button" data-lightning-field="${escapeHtml(section.id)}" style="--lightning-accent:${escapeHtml(section.accent)}"><span>${String(section.number).padStart(2, "0")}</span><strong>${escapeHtml(section.title)}</strong><small>${escapeHtml(section.subtitle)}</small></button>`).join("")}</nav>
      <main class="lightning-field-stack">${sectionMarkup}</main>
      <section class="lightning-source-cabinet"><header><div><p>Evidence trail</p><h2>Lightning Source Cabinet</h2></div><span>${sourceRegistry.sources.length} reviewed official, primary, or peer-reviewed sources</span></header><div>${sourceRegistry.sources.map((source) => `<a href="${escapeHtml(source.url)}" target="_blank" rel="noopener noreferrer"><span>${escapeHtml(source.sourceClass.replaceAll("_", " "))}</span><strong>${escapeHtml(source.title)}</strong><small>${escapeHtml(source.organization)} - reviewed ${escapeHtml(source.reviewedOn)}</small></a>`).join("")}</div></section>
      <section class="classroom-boundary-grid lightning-boundaries"><article><strong>Evidence boundary</strong><p>${escapeHtml(atlas.evidenceBoundary)}</p></article><article><strong>Experience boundary</strong><p>The sound studio and Resonance Orb are locally synthesized educational experiences. They are labeled separately from measured records, photographs, and physical explanations.</p></article></section>
      <button type="button" class="classroom-return classroom-return-bottom" data-classroom-return>Return to the Classroom Gateway</button>
    </div>`;
    root.SVO_CLASSROOM_EXPANSION?.mountRoom("lightning-chamber");
  }

  function renderBrightfieldResonanceChamber(chamber) {
    root.SVO_CLASSROOM_EXPANSION?.prepare();
    const host = document.querySelector("#classroom-gateway");
    const foundation = root.SVOBODAVERSE_BRIGHTFIELD_RESONANCE;
    if (!host || !foundation) return renderOrientation(chamber);

    host.innerHTML = `<div class="brightfield-resonance">
      <button type="button" class="classroom-return" data-classroom-return>Return to all ${root.SVOBODAVERSE_CLASSROOM.counts.chambers} chambers</button>
      <header class="brightfield-resonance-hero">
        <div><p class="classroom-kicker">Sacred scientific sound / Tone Lab V0.2A</p><h1 id="classroom-title">${escapeHtml(foundation.canonicalName)}</h1><p>${escapeHtml(foundation.subtitle)}</p></div>
        <aside><strong>Model chamber</strong><span>${escapeHtml(foundation.modelRole)}</span><small>Local synthesis · muted startup · no microphone · no AI</small></aside>
      </header>
      <section class="brightfield-resonance-mandala" aria-label="Twelvefold resonance study foundation">
        <div class="brightfield-resonance-core"><small>White-Fire Center</small><strong>One clear tone</strong><span>Listen before expansion</span></div>
        <div class="brightfield-resonance-fields">${foundation.studyFields.map((field) => `<article class="brightfield-resonance-field" style="--resonance-order:${field.displayOrder}"><small>${String(field.displayOrder).padStart(2, "0")}</small><h2>${escapeHtml(field.title)}</h2><p>${escapeHtml(field.summary)}</p><span>Readable foundation</span></article>`).join("")}</div>
      </section>
      <section class="brightfield-resonance-laws"><header><p class="classroom-panel-label">Brightfield visual governance</p><h2>Six laws shaping the chamber</h2><span>These rules will be reusable; Resonance content will not be copied blindly into other rooms.</span></header><div>${foundation.visualLaws.map((law) => `<article><small>Law ${String(law.displayOrder).padStart(2, "0")}</small><h3>${escapeHtml(law.title)}</h3><p>${escapeHtml(law.interfaceTranslation)}</p></article>`).join("")}</div></section>
      <section class="brightfield-resonance-arc"><header><p class="classroom-panel-label">First Breath interaction rhythm</p><h2>Enter · Listen · Expand · Reflect · Return</h2></header><div>${foundation.interactionArc.map((step) => `<article><small>${String(step.displayOrder).padStart(2, "0")}</small><strong>${escapeHtml(step.title)}</strong><span>${escapeHtml(step.summary)}</span></article>`).join("")}</div></section>
      <section class="brightfield-resonance-instruments"><header><p class="classroom-panel-label">Local instruments</p><h2>One active lab; one preserved future studio</h2></header><div>${foundation.futureInstruments.map((instrument) => instrument.status === "v0.2a_active_local" ? `<article class="is-active"><span>Active V0.2A · local only</span><h3>${escapeHtml(instrument.title)}</h3><p>${escapeHtml(instrument.summary)}</p><button type="button" data-open-resonance-tone-lab>Open Tone &amp; Resonance Lab</button></article>` : `<article class="is-parked"><span>Parked · no runtime</span><h3>${escapeHtml(instrument.title)}</h3><p>${escapeHtml(instrument.summary)}</p></article>`).join("")}</div></section>
      <section class="classroom-boundary-grid"><article><strong>Knowledge boundary</strong><p>${escapeHtml(foundation.knowledgeBoundary)}</p></article><article><strong>Sound and action boundary</strong><p>${escapeHtml(foundation.safetyBoundary)}</p><small>${escapeHtml(foundation.actionBoundary)}</small></article></section>
      <button type="button" class="classroom-return classroom-return-bottom" data-classroom-return>Return to the Classroom Gateway</button>
    </div>`;
    root.SVO_CLASSROOM_EXPANSION?.mountRoom("resonance-chamber");
  }

  function renderOrientation(chamber) {
    root.SVO_CLASSROOM_EXPANSION?.prepare();
    const host = document.querySelector("#classroom-gateway");
    const registry = root.SVOBODAVERSE_CLASSROOM;
    const orientation = root.SVOBODAVERSE_CLASSROOM_ORIENTATIONS?.orientationByChamberId?.[chamber.id] || null;
    if (!host || !registry || !chamber) return;
    if (chamber.id === "sri-yantra-room" && root.SVOBODAVERSE_SRI_YANTRA) {
      root.SVOBODAVERSE_SRI_YANTRA.mount(host, chamber);
      root.SVO_CLASSROOM_EXPANSION?.mountRoom(chamber.id);
      return;
    }
    if (chamber.id === "resonance-chamber" && root.SVOBODAVERSE_BRIGHTFIELD_RESONANCE) {
      renderBrightfieldResonanceChamber(chamber);
      return;
    }
    if (chamber.id === "lightning-chamber" && root.SVOBODAVERSE_LIGHTNING_ATLAS && root.SVOBODAVERSE_CLASSROOM_SOURCES) {
      renderLightningChamber(chamber);
      return;
    }
    const pathways = registry.getPathwaysForChamber(chamber.id);
    const family = registry.families.find((item) => item.id === chamber.family);
    const studyFocus = orientation?.studyFocus || [chamber.summary, "Core terms, methods, evidence, and relationships", "Future instruments preserved for reviewed development"];
    const firstQuestions = orientation?.firstQuestions || ["What does this chamber study?", "How does its evidence become trustworthy?", "Which other chambers help explain the wider system?"];
    const instruments = orientation?.instrumentIdeas || chamber.futureInstruments;
    const surfaceConnections = orientation?.svobodaverseConnections || ["Scientific Instrumentation & Measurement", "History, Knowledge & Discovery", family?.name || "Classroom"];
    const historyRecord = orientation?.historyRecordId ? root.SVOBODAVERSE_CLASSROOM_HISTORY?.recordById?.[orientation.historyRecordId] : null;

    host.innerHTML = `
      <div class="classroom-orientation">
        <button type="button" class="classroom-return" data-classroom-return>← Return to all ${root.SVOBODAVERSE_CLASSROOM.counts.chambers} chambers</button>
        <header class="classroom-orientation-hero">
          <div>
            <p class="classroom-kicker">${escapeHtml(family?.name || "Classroom")} / ${String(chamber.displayOrder).padStart(2, "0")}</p>
            <h1 id="classroom-title">${escapeHtml(chamber.name)}</h1>
            <p>${escapeHtml(chamber.summary)}</p>
          </div>
          <aside>
            <strong>${orientation ? "Deeper foundation" : "Foundation chamber"}</strong>
            <span>Orientation established</span>
            <small>Open the glossary and available local instruments below.</small>
          </aside>
        </header>

        <div class="classroom-orientation-grid">
          <section class="classroom-study-panel">
            <p class="classroom-panel-label">What this science studies</p>
            ${list(studyFocus, "classroom-study-list")}
          </section>
          <section class="classroom-study-panel">
            <p class="classroom-panel-label">First questions</p>
            ${list(firstQuestions, "classroom-study-list")}
          </section>
          <section class="classroom-study-panel">
            <p class="classroom-panel-label">Future instruments and experiences</p>
            ${list(instruments, "classroom-study-list")}
          </section>
          <section class="classroom-study-panel">
            <p class="classroom-panel-label">Svobodäverse connections</p>
            ${list(surfaceConnections, "classroom-study-list")}
          </section>
        </div>

        ${historyRecord ? `<section class="classroom-history-context-link"><div><p class="classroom-panel-label">History of Knowledge & Discovery</p><strong>${escapeHtml(historyRecord.title)}</strong><span>Trace this chamber's documented ancestry through one shared, source-aware record.</span></div><button type="button" data-classroom-history-context="${escapeHtml(historyRecord.id)}" data-history-origin="${escapeHtml(chamber.id)}">Explore its history →</button></section>` : ""}

        ${root.SVO_TEMPLE?.classroomCards(chamber.id) || ""}
        ${chamber.id === "geology-mineralogy" ? '<div id="geology-lab-mount"></div>' : ""}
        ${chamber.id === "plant-realm" ? '<button type="button" data-open-plant-kingdom>Open Plant Kingdom · 100 profiles</button>' : ""}
        <section class="classroom-pathway-panel">
          <header>
            <p class="classroom-panel-label">Preserved future study pathways</p>
            <span>These names are intentionally readable and non-clickable until reviewed routes exist.</span>
          </header>
          <div class="classroom-pathway-list">
            ${pathways.map((pathway) => `<span class="classroom-pathway-name">${escapeHtml(pathway.name)}</span>`).join("")}
          </div>
        </section>

        <section class="classroom-connections-panel">
          <header>
            <p class="classroom-panel-label">Everything goes with everything</p>
            <span>Open another established chamber orientation through a recorded relationship.</span>
          </header>
          <div class="classroom-connection-grid">${relationshipCards(chamber, registry)}</div>
        </section>

        <section class="classroom-boundary-grid">
          <article><strong>Evidence boundary</strong><p>${escapeHtml(chamber.evidenceBoundary)}</p></article>
          <article><strong>Safety boundary</strong><p>${escapeHtml(chamber.safetyBoundary)}</p></article>
        </section>
        <button type="button" class="classroom-return classroom-return-bottom" data-classroom-return>Return to the Classroom Gateway</button>
      </div>
    `;
    root.SVO_RAINBOW?.decorateView("classroom");
    if (chamber.id === "geology-mineralogy") root.SVO_GEO_LAB?.mount(host.querySelector("#geology-lab-mount"));
    root.SVO_CLASSROOM_EXPANSION?.mountRoom(chamber.id);
  }

  function selectChamber(id, options = {}) {
    root.SVO_GEO_LAB?.stop();
    const registry = root.SVOBODAVERSE_CLASSROOM;
    const chamber = registry?.getChamber(id);
    if (!chamber || chamber.developmentStatus === "placeholder_card_only") return false;
    if (id === "history-knowledge-discovery") {
      openHistory(options);
      return true;
    }
    if (id === "resonance-chamber") {
      selectedChamberId = id;
      if (options.updateHash !== false && !root.SVO_NAV?.restoring) root.history.pushState(null, "", `#classroom/${id}`);
      renderBrightfieldResonanceChamber(chamber);
      root.SVOBODAVERSE_FIELD_LIGHTNING?.notifyRoute(`classroom:${id}`);
      root.scrollTo({ top: 0, behavior: "smooth" });
      return true;
    }
    selectedChamberId = id;
    if (options.updateHash !== false && !root.SVO_NAV?.restoring) root.history.pushState(null, "", `#classroom/${id}`);
    renderOrientation(chamber);
    root.SVOBODAVERSE_FIELD_LIGHTNING?.notifyRoute(`classroom:${id}`);
    root.scrollTo({ top: 0, behavior: "smooth" });
    return true;
  }

  function returnToGateway(options = {}) {
    root.SVOBODAVERSE_RESONANCE_AUDIO?.close();
    root.SVOBODAVERSE_SRI_YANTRA?.unmount();
    selectedChamberId = null;
    selectedGuideArticleId = null;
    selectedHistoryRecordId = null;
    historyOriginChamberId = null;
    if (options.updateHash !== false && !root.SVO_NAV?.restoring) root.history.pushState(null, "", "#classroom");
    renderGateway();
    root.SVOBODAVERSE_FIELD_LIGHTNING?.notifyRoute("classroom:gateway");
    root.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.addEventListener("click", (event) => {
    const historyContext = event.target.closest("[data-classroom-history-context]");
    if (historyContext) {
      openHistoryRecord(historyContext.dataset.classroomHistoryContext, { originChamberId: historyContext.dataset.historyOrigin });
      return;
    }
    const historyRecord = event.target.closest("[data-classroom-history-record]");
    if (historyRecord) {
      openHistoryRecord(historyRecord.dataset.classroomHistoryRecord);
      return;
    }
    const historyFilterButton = event.target.closest("[data-history-filter]");
    if (historyFilterButton) {
      historyFilter = historyFilterButton.dataset.historyFilter || "all";
      renderHistoryLanding();
      return;
    }
    const relatedHistoryChamber = event.target.closest("[data-history-related-chamber]");
    if (relatedHistoryChamber) {
      historyOriginChamberId = null;
      selectChamber(relatedHistoryChamber.dataset.historyRelatedChamber);
      return;
    }
    if (event.target.closest("[data-history-return-origin]")) {
      returnFromHistory();
      return;
    }
    if (event.target.closest("[data-classroom-guide-open]")) {
      openGuide();
      return;
    }
    const guideArticle = event.target.closest("[data-classroom-guide-article]");
    if (guideArticle) {
      openGuideArticle(guideArticle.dataset.classroomGuideArticle);
      return;
    }
    if (event.target.closest("[data-classroom-guide-return]")) {
      openGuide();
      return;
    }
    const card = event.target.closest("[data-classroom-card]");
    if (card) {
      selectChamber(card.dataset.classroomCard);
      return;
    }
    const connection = event.target.closest("[data-classroom-link]");
    if (connection) {
      selectChamber(connection.dataset.classroomLink);
      return;
    }
    const lightningField = event.target.closest("[data-lightning-field]");
    if (lightningField) {
      document.querySelector(`#lightning-field-${lightningField.dataset.lightningField}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    if (event.target.closest("[data-open-thunder-library]")) {
      document.querySelector(".thunder-audio-library-open")?.click();
      return;
    }
    const resonanceToneLab = event.target.closest("[data-open-resonance-tone-lab]");
    if (resonanceToneLab) {
      root.SVOBODAVERSE_RESONANCE_AUDIO?.open(resonanceToneLab);
      return;
    }
    if (event.target.closest("[data-classroom-return]")) returnToGateway();
  });

  root.addEventListener("popstate", () => {
    if(root.SVO_NAV)return;
    if (root.location.hash === "#classroom") returnToGateway({ updateHash: false });
    if (root.location.hash === "#classroom/history") return openHistory({ updateHash: false });
    const historyId = root.location.hash.match(/^#classroom\/history\/([a-z0-9-]+)$/)?.[1];
    if (historyId) return openHistoryRecord(historyId, { updateHash: false });
    if (root.location.hash === "#classroom/guide") return openGuide({ updateHash: false });
    const guideId = root.location.hash.match(/^#classroom\/guide\/([a-z0-9-]+)$/)?.[1];
    if (guideId) return openGuideArticle(guideId, { updateHash: false });
    const id = root.location.hash.match(/^#classroom\/([a-z0-9-]+)$/)?.[1];
    if (id) selectChamber(id, { updateHash: false });
  });

  document.addEventListener("click", e=>{if(e.target.closest("[data-open-plant-kingdom]")) root.dispatchEvent(new CustomEvent("svo-temple-navigate",{detail:{view:"plants"}}));});
  root.SVOBODAVERSE_CLASSROOM_APP = Object.freeze({
    renderGateway,
    renderOrientation,
    renderLightningChamber,
    renderBrightfieldResonanceChamber,
    renderSriYantraChamber(chamber) {
      return root.SVOBODAVERSE_SRI_YANTRA?.mount(document.querySelector("#classroom-gateway"), chamber) || false;
    },
    selectChamber,
    returnToGateway,
    renderGuide,
    renderGuideArticle,
    openGuide,
    openGuideArticle,
    renderHistoryLanding,
    renderHistoryRecord,
    openHistory,
    openHistoryRecord,
    returnFromHistory,
  });
})(typeof window !== "undefined" ? window : globalThis);
