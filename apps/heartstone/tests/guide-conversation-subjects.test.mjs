import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { JSDOM } from 'jsdom';

const code = fs.readFileSync(new URL('../public/terra-chat/conversation-subjects.js', import.meta.url), 'utf8');
const threads = [
 { id: 'thread-a', title: 'Cosmic Clock', createdAt: '2026-11-14T12:00:00Z' },
 { id: 'thread-b', title: 'Elbow study', createdAt: '2026-11-13T12:00:00Z' },
];

function setup() {
 const dom = new JSDOM('<div id="host"></div><select id="thread"><option value="">Choose a conversation</option></select>', {
  url: 'https://heartstone.example/terra-chat/', runScripts: 'outside-only',
 });
 const window = dom.window;
 window.eval(code);
 const host = window.document.getElementById('host');
 const select = window.document.getElementById('thread');
 const organizer = window.SVO_CONVERSATION_SUBJECTS.mount({ host, select });
 organizer.update(threads);
 return { dom, window, host, select, organizer, inputs: host.querySelectorAll('input'), save: host.querySelector('button') };
}

test('subject labels group existing conversations without changing their IDs or text', () => {
 const { dom, window, host, select, organizer, inputs, save } = setup();
 select.value = 'thread-a';
 select.dispatchEvent(new window.Event('change'));
 inputs[1].value = '  My   studies ';
 save.click();
 assert.equal(select.value, 'thread-a');
 assert.equal(host.querySelector('[role=status]').textContent, 'Subject saved on this device.');
 assert.equal(select.querySelector('optgroup[label="My studies"] option').value, 'thread-a');
 assert.match(select.querySelector('option[value="thread-a"]').textContent, /^Cosmic Clock/);
 assert.equal(select.querySelector('optgroup[label="Unsorted"] option').value, 'thread-b');
 organizer.dispose();
 dom.window.close();
});

test('search keeps the active conversation and restoring the query recovers all options', () => {
 const { dom, window, select, organizer, inputs } = setup();
 select.value = 'thread-a';
 inputs[0].value = 'elbow';
 inputs[0].dispatchEvent(new window.Event('input'));
 assert.equal(select.value, 'thread-a');
 assert.equal(select.querySelectorAll('option').length, 3);
 select.value = 'thread-b';
 select.dispatchEvent(new window.Event('change'));
 inputs[0].value = 'missing';
 inputs[0].dispatchEvent(new window.Event('input'));
 assert.equal(select.value, 'thread-b');
 assert.equal(select.querySelectorAll('option').length, 2);
 inputs[0].value = '';
 inputs[0].dispatchEvent(new window.Event('input'));
 assert.equal(select.querySelectorAll('option').length, 3);
 organizer.dispose();
 dom.window.close();
});

test('subjects persist per device and clear explicitly', () => {
 const first = setup();
 first.select.value = 'thread-a';
 first.select.dispatchEvent(new first.window.Event('change'));
 first.inputs[1].value = '<Clock>';
 first.save.click();
 assert.equal(first.select.querySelector('optgroup').label, '<Clock>');
 assert.equal(first.select.querySelector('clock'), null);
 first.organizer.dispose();
 const second = first.window.SVO_CONVERSATION_SUBJECTS.mount({ host: first.host, select: first.select });
 second.update(threads);
 assert.equal(first.host.querySelectorAll('input')[1].value, '<Clock>');
 first.host.querySelectorAll('input')[1].value = '';
 first.host.querySelector('button').click();
 assert.equal(first.select.querySelector('optgroup[label="Unsorted"] option').value, 'thread-a');
 second.dispose();
 first.dom.window.close();
});

test('unavailable storage leaves the conversation selection and visible labels unchanged', () => {
 const { dom, window, host, select, organizer, inputs, save } = setup();
 select.value = 'thread-a';
 select.dispatchEvent(new window.Event('change'));
 inputs[1].value = 'Clock';
 const storage = Object.getPrototypeOf(window.localStorage);
 const original = storage.setItem;
 storage.setItem = () => { throw Error('Storage unavailable'); };
 save.click();
 storage.setItem = original;
 assert.equal(select.value, 'thread-a');
 assert.equal(select.querySelector('optgroup[label="Unsorted"] option').value, 'thread-a');
 assert.match(host.querySelector('[role=status]').textContent, /could not be saved/);
 organizer.dispose();
 dom.window.close();
});

test('a busy chat disables subject saving without losing a typed subject', async () => {
 const { dom, window, select, organizer, inputs, save } = setup();
 select.value = 'thread-a';
 select.dispatchEvent(new window.Event('change'));
 inputs[1].value = 'Unfinished subject';
 select.disabled = true;
 await new Promise(resolve => window.setTimeout(resolve, 0));
 assert.equal(save.disabled, true);
 select.disabled = false;
 await new Promise(resolve => window.setTimeout(resolve, 0));
 assert.equal(save.disabled, false);
 assert.equal(inputs[1].value, 'Unfinished subject');
 organizer.dispose();
 dom.window.close();
});
