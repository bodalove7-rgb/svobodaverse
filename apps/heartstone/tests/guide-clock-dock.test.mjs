import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { JSDOM } from 'jsdom';

const source = fs.readFileSync(new URL('../public/svobo-guide-dock.js', import.meta.url), 'utf8');
const id = 'ca761232-ed42-11ce-bacd-00aa0057b223';

function fixture({ mounted = true } = {}) {
  const dom = new JSDOM('<body data-active-view="body"><button class="tab-button" data-view="body"></button><button class="tab-button" data-view="cosmic-clock"></button></body>', {
    url: 'https://fixture.test/#body', runScripts: 'outside-only', pretendToBeVisual: true,
  });
  const w = dom.window;
  const d = w.document;
  let scheduled = [];
  w.requestAnimationFrame = fn => { scheduled.push(fn); return scheduled.length; };
  w.SVO_COSMIC_TIME_LAYERS = { ui: { dailyHours: 24 }, snapshot() { return {}; } };
  w.SVO_COSMIC_CLOCK = { ui: { date: new Date('2026-11-14T15:03:00Z') } };
  d.querySelector('[data-view="cosmic-clock"]').onclick = () => {
    d.body.dataset.activeView = 'cosmic-clock';
    if (mounted) {
      const section = d.createElement('section');
      section.id = 'cosmic-time-layers';
      section.scrollIntoView = () => {};
      d.body.append(section);
    }
  };
  d.querySelector('[data-view="body"]').onclick = () => { d.body.dataset.activeView = 'body'; };
  w.eval(source);
  w.SVO_GUIDE_DOCK.open();
  const frame = d.querySelector('iframe');
  const messages = [];
  frame.contentWindow.postMessage = (data, origin) => messages.push({ data, origin });
  const event = (data, origin = w.location.origin, sender = frame.contentWindow) => {
    w.dispatchEvent(new w.MessageEvent('message', { origin, source: sender, data }));
  };
  event({ type: 'svobo-guide:ready' });
  return { dom, w, d, frame, messages, event, flush() { for (const fn of scheduled.splice(0)) fn(); } };
}

test('clock request opens the real page, provides the selected study instant and can return', () => {
  const f = fixture();
  try {
    f.event({ type: 'svobo-guide:clock-open', requestId: id });
    const result = f.messages.find(m => m.data.type === 'svobo-guide:clock-result');
    assert.equal(result.data.status, 'completed');
    assert.equal(result.data.currentPage.route, 'cosmic-clock');
    assert.equal(result.data.currentPage.instant, '2026-11-14T15:03:00.000Z');
    assert.equal(result.data.currentPage.dailyHours, 24);
    f.w.SVO_COSMIC_CLOCK.ui.date = new Date('2026-11-14T16:03:00Z');
    f.event({ type: 'svobo-guide:refresh-context', requestId: id });
    assert.equal(f.messages.at(-1).data.currentPage.instant, '2026-11-14T16:03:00.000Z');
    assert.equal(f.messages.at(-1).data.requestId, id);
    assert.equal(f.d.querySelector('iframe'), f.frame);
    const back = [...f.d.querySelectorAll('button')].find(b => b.textContent === 'Return to previous page');
    assert.equal(back.hidden, false);
    back.click();
    assert.equal(f.d.body.dataset.activeView, 'body');
    assert.equal(back.hidden, true);
    assert.equal(f.messages.at(-1).data.currentPage, null);
    f.flush();
  } finally { f.dom.window.close(); }
});

test('clock requests require the trusted child and report failure when the page did not mount', () => {
  const f = fixture({ mounted: false });
  try {
    f.event({ type: 'svobo-guide:clock-open', requestId: id }, 'https://other.test');
    f.event({ type: 'svobo-guide:clock-open', requestId: 'bad' });
    assert.equal(f.messages.filter(m => m.data.type === 'svobo-guide:clock-result').length, 0);
    f.event({ type: 'svobo-guide:clock-open', requestId: id });
    assert.equal(f.messages.at(-1).data.status, 'failed');
    assert.equal(f.messages.at(-1).data.currentPage, null);
  } finally { f.dom.window.close(); }
});

test('an explicit request for now refreshes the study time and an invalid scope fails closed', () => {
  const f = fixture();
  try {
    const before = Date.now();
    f.event({ type: 'svobo-guide:clock-open', requestId: id, scope: 'now' });
    const result = f.messages.find(m => m.data.type === 'svobo-guide:clock-result');
    assert.equal(result.data.status, 'completed');
    assert.ok(Date.parse(result.data.currentPage.instant) >= before);
    assert.ok(Date.parse(result.data.currentPage.instant) <= Date.now());
    f.event({ type: 'svobo-guide:clock-open', requestId: id, scope: 'unrecognized' });
    assert.equal(f.messages.at(-1).data.status, 'failed');
  } finally { f.dom.window.close(); }
});
