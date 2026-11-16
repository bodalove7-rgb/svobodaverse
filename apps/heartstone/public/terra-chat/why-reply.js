(function () {
  function make(tag, text) {
    const element = document.createElement(tag);
    element.textContent = text;
    return element;
  }

  function listRecords(container, label, records) {
    if (!Array.isArray(records) || !records.length) return;
    container.append(make('h4', label));
    const list = make('ul', '');
    for (const record of records) {
      const source = record.source || record;
      const title = record.title || (source.sheetId ? source.sheetId.replace(/[-_]/g, ' ') + (source.rowOrdinal ? ' · row ' + source.rowOrdinal : '') : '') || source.id || source.kind || record.id || 'Saved source';
      const identity = record.title && record.id ? ' · ' + record.id : '';
      const revision = Number.isInteger(source.revision) ? ' · revision ' + source.revision : '';
      list.append(make('li', title + identity + revision));
    }
    container.append(list);
  }

  window.SVO_WHY_REPLY = function (turn) {
    if (!turn || !['complete', 'partial'].includes(turn.state)) return null;
    const card = make('details', '');
    card.className = 'guide-why-reply';
    card.append(make('summary', 'Why this reply?'));
    card.append(make('p', 'This shows context supplied to Svobo-Guide. It does not determine how the model used each item.'));
    if (turn.currentStudy) {
      const study = turn.currentStudy;
      card.append(make('p', 'Selected Body study · ' + (study.side ? study.side + ' ' : '') + study.kind + ' ' + study.id));
    }
    if (turn.currentPage?.route === 'cosmic-clock') {
      card.append(make('p', 'Cosmic Clock study · ' + turn.currentPage.instant + ' · Phoenix · ' + turn.currentPage.dailyHours + '-hour daily period'));
    }
    if (turn.journalHistory?.enabled) {
      const coverage = turn.journalHistory.coverage;
      const count = Number.isInteger(turn.journalHistory.count) ? turn.journalHistory.count : 0;
      card.append(make('p', 'Journal excerpts supplied · ' + count + (coverage ? ' · scan ' + (coverage.complete ? 'complete' : 'partial') : '')));
      listRecords(card, 'Journal sources', turn.journalHistory.sources);
    }
    if (turn.personalMemory?.enabled) {
      const notes = turn.personalMemory.annotations || [];
      const studies = turn.personalMemory.studies || [];
      card.append(make('p', 'Confirmed notes supplied · ' + notes.length + ' · kept studies supplied · ' + studies.length));
      listRecords(card, 'Confirmed notes', notes);
      listRecords(card, 'Kept studies', studies);
    }
    if (turn.guideFeedback?.enabled) {
      const feedback = turn.guideFeedback;
      card.append(make('p', 'Explicit journal-response ratings supplied · ' + feedback.entries.length + ' · scan ' + (feedback.coverage?.complete ? 'complete' : 'partial') + '. Ratings are not Pulse preferences or confirmed personal facts.'));
      const list = make('ul', '');
      for (const item of feedback.entries) list.append(make('li', item.choice + ' · response ' + item.sourceJobId + ' · feedback revision ' + item.feedbackRevision));
      if (feedback.entries.length) card.append(list);
    }
    if (turn.guideFeedback && !turn.guideFeedback.enabled) card.append(make('p', 'Journal-response ratings were unavailable for this reply.'));
    listRecords(card, 'Published sources', turn.sourceContext?.sources);
    listRecords(card, 'Earlier conversation sources', turn.projectMemory?.sources);
    if (turn.journalResponseSource) listRecords(card, 'Journal response followed up', [turn.journalResponseSource]);
    if (!turn.currentStudy && !turn.currentPage && !turn.journalHistory && !turn.personalMemory && !turn.sourceContext && !turn.projectMemory) {
      card.append(make('p', 'Detailed context receipts are unavailable for this saved turn.'));
    }
    const memory = make('a', 'Review personal memory');
    memory.href = '/study-memory/';
    card.append(memory);
    return card;
  };
})();
