import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';

test('reply card uses actual saved receipts and treats source names as text', () => {
  const dom = new JSDOM('<!doctype html><body></body>', {url: 'https://example.test', runScripts: 'outside-only'});
  dom.window.eval(fs.readFileSync(new URL('../public/terra-chat/why-reply.js', import.meta.url), 'utf8'));
  const card = dom.window.SVO_WHY_REPLY({
    state: 'complete',
    currentStudy: {side: 'right', kind: 'point', id: 'LU9'},
    currentPage: {route: 'cosmic-clock', instant: '2026-11-14T15:00:00.000Z', dailyHours: 24},
    journalHistory: {enabled: true, count: 1, coverage: {complete: false}, sources: [{id: '<script>bad</script>', revision: 2}]},
    personalMemory: {enabled: true, annotations: [{id: 'note-1', revision: 3}], studies: []},
    sourceContext: {sources: [{id: 'source:abc:r1', title: '<b>Visible source</b>', source: {sheetId:'sheet-a',rowOrdinal:1}}]}
  });
  assert.match(card.textContent, /right point LU9/);
  assert.match(card.textContent, /2026-11-14T15:00:00.000Z/);
  assert.match(card.textContent, /scan partial/);
  assert.match(card.textContent, /note-1 · revision 3/);
  assert.equal(card.querySelector('script'), null);
  assert.match(card.textContent, /<b>Visible source<\/b> · source:abc:r1/);
  assert.equal(card.querySelector('b'), null);
  assert.equal(card.querySelector('a').getAttribute('href'), '/study-memory/');
  assert.equal(dom.window.SVO_WHY_REPLY({state: 'running'}), null);
  assert.match(dom.window.SVO_WHY_REPLY({state: 'complete'}).textContent, /receipts are unavailable/);
  dom.window.close();
});
