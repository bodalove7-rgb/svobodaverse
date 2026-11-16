import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {JSDOM} from 'jsdom';
import {IDBFactory} from 'fake-indexeddb';
import {webcrypto} from 'node:crypto';
import {validateRecord} from '../lib/record-contract.mjs';
import {sanitizeGuideContext} from '../lib/guide-contract.mjs';

const code = fs.readFileSync(new URL('../public/first_breath_daily.js', import.meta.url), 'utf8');
const aiCode = fs.readFileSync(new URL('../public/first_breath_ai.js', import.meta.url), 'utf8');
const plain = value => JSON.parse(JSON.stringify(value));
function dailyModule() {
  const dom = new JSDOM('<body></body>', {url: 'https://fixture.test/', runScripts: 'outside-only'});
  const w = dom.window;
  w.indexedDB = new IDBFactory();
  Object.defineProperty(w, 'crypto', {value: webcrypto});
  w.SVO_JOURNAL_FIELDS = {realms: {RL09: 'Meridian Realm'}};
  w.eval(code);
  return {dom, daily: w.FIRST_BREATH_DAILY};
}
function fixture() {
  return {
    id: 'fictional-metadata-study', createdAt: '2026-11-07T16:00:00Z',
    globalStateId: 'resting', subState: 'physical-rest', energyLevel: null,
    bodySignal: '  Fictional right arm study.\nNo actual symptom report.  ',
    mainEvent: '  A source fixture, not Boda’s entry.\n', needPrayer: '  Study only  ',
    freeReflection: '\nExact words and spacing stay here.  ',
    cosmicClockPosition: '  source clock note  ', ascensionSpiralNote: '\nsource spiral note\n',
    realmId: 'RL09', realmOfferingId: 'fixture-offering',
    rayDay: {name: 'Fixture ray', quality: 'Fixture quality', color: '#fffdf4', weekday: 'Saturday', source: 'test-only'},
    journalTermIds: ['physical-arm', 'mental-focus'], moodTags: ['curious'],
    studyContext: {side: 'right', region: 'forearm', sourceVersion: 'fixture', coordinate: [1, 2, 3]},
    sourceExtra: {literal: '<script>not executed</script>', unknown: null, flags: [false, true]},
    resonanceFeedback: {score: null, category: '', note: '', source: 'unrated'}
  };
}

test('actual Daily Breath normalizer retains original words, realm/point metadata and missing energy', () => {
  const {dom, daily} = dailyModule();
  try {
    const raw = fixture(), original = plain(raw), entry = daily.normalizeEntry(raw);
    for (const key of ['id', 'createdAt', 'bodySignal', 'mainEvent', 'needPrayer', 'freeReflection', 'cosmicClockPosition', 'ascensionSpiralNote', 'realmOfferingId']) assert.equal(entry[key], raw[key]);
    for (const key of ['rayDay', 'journalTermIds', 'studyContext', 'sourceExtra', 'resonanceFeedback']) assert.deepEqual(plain(entry[key]), raw[key]);
    assert.equal(entry.energyLevel, null);
    assert.match(entry.generatedBlessing.power, /move naturally/);
    assert.equal(entry.realmName, 'Meridian Realm');
    assert.equal(daily.isValidEntry(entry), true);
    assert.equal(JSON.parse(validateRecord('first-breath-session', entry.id, entry)).energyLevel, null);
    assert.deepEqual(raw, original);
    entry.sourceExtra.flags.push('new');
    assert.deepEqual(raw.sourceExtra.flags, [false, true]);
  } finally { dom.window.close(); }
});

test('daily values preserve valid numeric energy and do not invent a midpoint when absent', () => {
  const {dom, daily} = dailyModule();
  try {
    for (const value of [undefined, null, '', '   ', 'not recorded']) assert.equal(daily.normalizeEntry({energyLevel: value}).energyLevel, null);
    for (const [value, expected] of [['7', 7], [5, 5], [1, 1], [10, 10], [0, 1], ['0', 1], [20, 10], [-3, 1]]) assert.equal(daily.normalizeEntry({energyLevel: value}).energyLevel, expected);
    const blessed = {power: 'Existing power', wisdom: 'Existing wisdom', love: 'Existing love'};
    assert.deepEqual(plain(daily.normalizeEntry({generatedBlessing: blessed}).generatedBlessing), blessed);
  } finally { dom.window.close(); }
});

test('actual Daily Breath save, read, export and import retain extension metadata without migrating old rows', async () => {
  const {dom, daily} = dailyModule();
  try {
    const old = {...fixture(), id: 'preexisting-record', energyLevel: 5, schemaVersion: 1, generatedBlessing: {power: 'p', wisdom: 'w', love: 'l'}};
    await daily.saveEntry(old);
    const entry = daily.normalizeEntry(fixture());
    await daily.saveEntry(entry);
    assert.deepEqual(plain(await daily.getEntry(entry.id)), plain(entry));
    const exported = await daily.exportEntries();
    assert.deepEqual(plain(exported.entries.find(row => row.id === entry.id)), plain(entry));
    assert.deepEqual(plain(exported.entries.find(row => row.id === old.id)), old);
    const incoming = {...fixture(), id: 'imported-record', schemaVersion: 1, globalStateCode: 'ST01', localDate: '2026-11-07', energyLevel: null, generatedBlessing: {power: 'p', wisdom: 'w', love: 'l'}};
    await daily.importEntries({entries: [incoming]});
    const imported = await daily.getEntry(incoming.id);
    assert.deepEqual(plain(imported.studyContext), incoming.studyContext);
    assert.equal(imported.bodySignal, incoming.bodySignal);
    assert.equal(imported.energyLevel, null);
    assert.equal((await daily.getEntry(old.id)).energyLevel, 5);
  } finally { dom.window.close(); }
});

test('metadata cloning ignores inherited values and rejects pollution keys and unsupported values', () => {
  const {dom, daily} = dailyModule();
  try {
    const raw = Object.assign(Object.create({inherited: 'not a source field'}), fixture());
    assert.equal(Object.hasOwn(daily.normalizeEntry(raw), 'inherited'), false);
    for (const extra of [JSON.parse('{"__proto__":{"polluted":true}}'), {nested: {constructor: {polluted: true}}}, {callback: () => {}}, {nonfinite: Infinity}]) assert.throws(() => daily.normalizeEntry({...fixture(), sourceExtra: extra}), /metadata/);
    assert.equal({}.polluted, undefined);
  } finally { dom.window.close(); }
});

test('actual Guide projection preserves missing/null/blank ratings and existing numeric clamps', () => {
  for (const value of [undefined, null, '', '  ', 'invalid']) {
    const context = sanitizeGuideContext({energyLevel: value, resonanceFeedback: {score: value}}, false);
    assert.equal(context.energyLevel, null);
    assert.equal(context.resonanceFeedback.score, null);
  }
  for (const [value, energy, score] of [['7', 7, 7], [0, 1, 0], ['0', 1, 0], [99, 10, 10], [-3, 1, 0]]) {
    const context = sanitizeGuideContext({energyLevel: value, resonanceFeedback: {score: value}}, false);
    assert.equal(context.energyLevel, energy);
    assert.equal(context.resonanceFeedback.score, score);
  }
  assert.equal('bodySignal' in sanitizeGuideContext({bodySignal: 'Not consented'}, false), false);
});

test('actual browser Guide context through server sanitization does not fabricate missing ratings', () => {
  const {dom, daily} = dailyModule();
  try {
    dom.window.eval(aiCode);
    const project = entry => sanitizeGuideContext(plain(dom.window.FIRST_BREATH_AI.buildContext(entry, false)), false);
    for (const value of [undefined, null, '', '  ', 'invalid']) {
      const raw = {energyLevel: value, resonanceFeedback: {score: value}, bodySignal: 'Not shared'};
      const direct = project(raw);
      assert.equal(direct.energyLevel, null);
      assert.equal(direct.resonanceFeedback.score, null);
      assert.equal('bodySignal' in direct, false);
      const prepared = project(daily.normalizeEntry(raw));
      assert.equal(prepared.energyLevel, null);
      assert.equal(prepared.resonanceFeedback.score, null);
    }
    for (const [value, energy, score] of [[0, 1, 0], ['0', 1, 0], ['7', 7, 7], [5, 5, 5], [99, 10, 10], [-3, 1, 0]]) {
      const projected = project({energyLevel: value, resonanceFeedback: {score: value}});
      assert.equal(projected.energyLevel, energy);
      assert.equal(projected.resonanceFeedback.score, score);
    }
  } finally { dom.window.close(); }
});
