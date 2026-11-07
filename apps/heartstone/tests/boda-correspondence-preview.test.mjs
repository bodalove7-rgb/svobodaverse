import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';

test('governance introduction preserves the existing workbook doorway and labels the map as a preview', () => {
  const dom = new JSDOM('<div id="svobodaverse-matrix-overview"></div>', {runScripts:'outside-only'});
  try {
    dom.window.SVOBODAVERSE_MATRIX = {version:'0.4', workbookRoute:'/original.xlsx', reviewedOn:'test', sourceOfTruth:'test', sheets:[], grandPlan:[], currentReview:[], workbookSnapshot:{note:'test',sheetCount:0,sourceCount:0,currentStateCount:0,buildCount:0}};
    dom.window.eval(fs.readFileSync(new URL('../public/matrix-overview.js',import.meta.url),'utf8'));
    dom.window.SVOBODAVERSE_MATRIX_APP.render();
    const doc=dom.window.document;
    assert.match(doc.querySelector('#body-map-intro-title').textContent,/Body & language map/);
    assert.equal(doc.querySelectorAll('[aria-labelledby="body-map-intro-title"] tbody tr').length,4);
    assert.match(doc.querySelector('[aria-labelledby="body-map-intro-title"]').textContent,/read-only preview/);
    assert.equal(doc.querySelector('.matrix-workbook-link').getAttribute('href'),'/original.xlsx');
  } finally {dom.window.close();}
});
