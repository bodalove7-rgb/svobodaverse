import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {JSDOM} from 'jsdom';
const source = file => readFileSync(new URL('../public/'+file,import.meta.url),'utf8');
test('realm identities agree with formations and selected tags survive paging', () => {
 const {window:w}=new JSDOM('<form></form>',{runScripts:'outside-only'});
 w.FIRST_BREATH_DAILY={moodTags:['Calm']};
 w.eval(source('journal-terms.js')); w.eval(source('journal-fields.js'));
 const registry=JSON.parse(source('shared-field/realm-formations-v05.json'));
 for(const [id,label] of Object.entries(w.SVO_JOURNAL_FIELDS.realms)) assert.equal(label,registry[id]?.name,id);
 const form=w.document.querySelector('form'); form.append(w.document.createElement('journal-tag-picker'));
 const group=form.querySelector('details'); group.querySelector('[type=checkbox]').click();
 const before=new w.FormData(form).getAll('journalTermIds'); assert.ok(before.length);
 [...group.querySelectorAll('button')].find(b=>b.textContent==='Next').click();
 assert.deepEqual(new w.FormData(form).getAll('journalTermIds'),before);
 w.close();
});
test('only a selected edited line reaches the image draft',async()=>{
 const {window:w}=new JSDOM('<main><details data-image-ledger><button>Load</button><select></select><textarea></textarea><button data-use-excerpt></button><p role="status"></p></details></main>',{runScripts:'outside-only'});
 w.SVO_LINKED={history:async()=>[{id:'fiction',payload:{freeReflection:'PRIVATE FIXTURE',generatedBlessing:{wisdom:'study the stars'}}}]};
 let received=[];w.eval(source('image-ledger.js'));w.SVO_IMAGE_LEDGER.mount(w.document.querySelector('main'),x=>received.push(x));
 await w.document.querySelector('button').onclick();assert.equal(w.document.body.innerHTML.includes('PRIVATE FIXTURE'),false);
 const select=w.document.querySelector('select');select.selectedIndex=1;select.onchange();
 const area=w.document.querySelector('textarea');area.value='quartz under starlight';area.oninput();assert.deepEqual(received,[]);
 w.document.querySelector('[data-use-excerpt]').click(); assert.deepEqual(received,['quartz under starlight']);w.close();
});

test('each attachment study opens at least one specific muscle mesh', async () => {
 const {attachmentStudies,studyFor}=await import('../public/body3d/attachment-study.js');
 const {structureCatalog}=await import('../public/body3d/structure-catalog.js');
 for(const card of attachmentStudies) assert.ok(structureCatalog.some(entry=>studyFor(entry)===card),card[0]);
});

test('choosing a tag appends it to the existing draft, and all sizes remain selectable',()=>{
 const {window:w}=new JSDOM('<form><textarea name="freeReflection">Today</textarea></form>',{runScripts:'outside-only'});w.FIRST_BREATH_DAILY={moodTags:['Calm']};
 w.eval(source('journal-terms.js'));w.eval(source('journal-fields.js'));
 w.document.querySelector('form').append(w.document.createElement('journal-tag-picker'));
 const group=w.document.querySelector('details');group.querySelector('input[type=checkbox]').click();
 assert.equal(w.document.querySelector('textarea').value,'Today, Calm');assert.equal(group.querySelector('select').options.length,7);
 w.close();
});

test('a returned Field Lens draft restores tag ids and visual checks without appending words again',()=>{
 const {window:w}=new JSDOM('<form><textarea name="freeReflection">Fixture entry, Calm</textarea></form>',{runScripts:'outside-only'});
 w.FIRST_BREATH_DAILY={moodTags:['Calm']}; w.eval(source('journal-terms.js'));w.eval(source('journal-fields.js'));
 const form=w.document.querySelector('form'),picker=w.document.createElement('journal-tag-picker');form.append(picker);
 picker.restoreSelection(['sig_0001'],['Calm']);
 assert.equal(form.querySelector('textarea').value,'Fixture entry, Calm');
 assert.ok(new w.FormData(form).getAll('journalTermIds').includes('sig_0001'));
 assert.ok(new w.FormData(form).getAll('moodTags').includes('Calm'));
 assert.match(picker.querySelector('summary').textContent,/selected/);
 const checks=[...picker.querySelectorAll('input[type=checkbox]')].filter(x=>x.checked);assert.ok(checks.length>0);w.close();
});
