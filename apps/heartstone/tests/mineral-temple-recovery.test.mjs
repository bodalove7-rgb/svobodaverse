import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { JSDOM } from 'jsdom';
const read = p => fs.readFileSync(new URL('../public/'+p, import.meta.url), 'utf8');

test('Temple renders all 450 records, element links, search and paging without changing catalog data', () => {
  const dom = new JSDOM(read('index.html'), { runScripts:'outside-only', url:'https://example.test/#periodic' });
  try {
    const w = dom.window;
    for (const f of ['data.js','mineral_batch_06.js','mineral_batch_07.js','mineral_batch_08.js','temple_catalog_data.js','botanical_catalog_data.js','mineral-temple.js','mineral_batch_09.js','mineral_batch_09b.js','mineral_batch_09c.js','mineral_batch_09d.js','mineral_batch_09e.js']) w.eval(read(f));
    const records = w.SVO_TEMPLE_DATA.minerals;
    const before = JSON.stringify(records);
    const host = w.document.getElementById('periodic-table-pilot');
    w.SVO_TEMPLE.render();
    assert.equal(host.querySelectorAll('.temple-periodic button').length,118);
    assert.match(host.textContent,/450 LAPIDIS materials/);
    w.SVO_TEMPLE.select('elements','element-Fe');
    assert(host.querySelector('[data-temple-id="hercynite"]'));
    for (const row of records) {
      w.SVO_TEMPLE.select('minerals',row.id);
      assert.equal(host.querySelector('.temple-mineral-hero h2').textContent,row.name);
      assert(!/undefined|\[object Object\]/.test(host.textContent), row.id);
    }
    host.querySelector('[data-temple-page="1"]').click();
    assert.equal(w.SVO_TEMPLE.ui.page,1);
    const input = host.querySelector('[data-temple-search]');
    input.value='Titanomaghemite'; input.dispatchEvent(new w.Event('input',{bubbles:true}));
    assert.equal(host.querySelectorAll('.temple-list [data-temple-id]').length,1);
    host.querySelector('.temple-list [data-temple-id]').click();
    assert.equal(host.querySelector('.temple-mineral-hero h2').textContent,'Titanomaghemite');
    assert.match(host.textContent,/Source-record identity status/);
    assert.equal(JSON.stringify(records),before);
  } finally { dom.window.close(); }
});
