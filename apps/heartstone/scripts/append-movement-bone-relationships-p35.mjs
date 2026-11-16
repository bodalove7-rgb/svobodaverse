// Quote exact skeletal inventory identities shared by the transferred studies and the proposed walking pilot.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import {structureCatalog} from '../public/body3d/structure-catalog.js';

const baseline = '82d0f0f20ddf7bfdea91ff32944ad956c887e141';
const registryPath = 'public/study-memory/relationships.json';
const modulePath = 'lib/relationship-evidence.mjs';
const coveragePath = 'public/study-memory/coverage.json';
const orientationPath = 'lib/terra-orientation.mjs';
const inventoryPath = 'public/correspondence/body-inventory.json';
const contractPath = 'public/body3d/brightfield-movement.json';
const read = path => fs.readFileSync(path);
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const objectHash = value => hash(JSON.stringify(value));
const prior = JSON.parse(execFileSync('git', ['show', `${baseline}:${registryPath}`], {maxBuffer: 20_000_000}));
const current = JSON.parse(read(registryPath));
assert.equal(prior.edges.length, 3466);
assert.deepEqual(current.edges.slice(0, prior.edges.length), prior.edges);

const inventoryRaw = read(inventoryPath);
const contractRaw = read(contractPath);
const inventoryHash = hash(inventoryRaw);
const contractHash = hash(contractRaw);
const contract = JSON.parse(contractRaw);
assert.equal(inventoryHash, '6d83cf9b0abb17b038cda74e4ed125921eee67e0475b04268908d4f96cd8c4eb');
assert.equal(contract.source.commit, 'a112f754abc3c049ad7e64c71f3c4856f10ff4ec');
const inventory = JSON.parse(inventoryRaw);
const boneNames = new Set(contract.bindings.map(([name]) => name));
const bones = new Map(structureCatalog
  .filter(item => /^(Femur|Tibia|Fibula|Talus|Calcaneus|Patella)\.[rl]$/.test(item.rawName))
  .map(item => [item.id, item]));
assert.equal(bones.size, 12);
const catalog = new Map(structureCatalog.map(item => [item.id, item]));
const priorIds = new Set(prior.edges.map(edge => edge.id));
const chosen = inventory.rows.flatMap((cells, index) => bones.has(cells[1]) ? [{cells, index}] : []);
assert.deepEqual(chosen.map(({index}) => index + 1), [878, 879, 880, 937, 939, 940, 994, 995, 996, 1052, 1054, 1055]);

const boundary = 'Exact published bone-mesh identity and membership in the transferred source bindings. This quotation establishes neither gait, contact, point attachment nor anatomical axes.';
const additions = chosen.map(({cells, index}) => {
  const native = catalog.get(cells[1]);
  assert.deepEqual(cells.slice(3, 7), ['mesh', 'bone', 'skeleton', native.side]);
  assert.equal(native.layer, 'skeleton');
  assert.ok(boneNames.has(native.rawName));
  assert.equal(native.name, cells[2]);
  const rowOrdinal = index + 1;
  const row = rowOrdinal + 1;
  const id = `body-inventory:row-${row}`;
  assert(!priorIds.has(`table:${id}`));
  return {
    id: `table:${id}`,
    from: {kind: 'table-row', id},
    to: {kind: 'source-row', id: `body-inventory:${row}`},
    label: cells[2],
    relation: 'quoted-table-record',
    evidenceClass: 'source-record-with-own-status',
    sourceStatus: 'Quoted native bone-mesh identity; educational movement and gait acceptance remain separate',
    source: {sheet: 'body-inventory', path: inventoryPath, sha256: inventoryHash, rowCount: inventory.rows.length,
      row, rowOrdinal, rowLocator: 'rowOrdinal is 1-based; row retains legacy ordinal+1 convention.'},
    boundary,
    summary: `Brightfield transfer lower-limb source identity: ${cells[2]}`,
    quotedCells: inventory.headers.map((header, columnIndex) => ({columnIndex, header, value: cells[columnIndex] ?? null})),
    openPath: `/correspondence/?sheet=body-inventory&q=${encodeURIComponent(native.id)}`
  };
});

const edges = prior.edges.concat(additions);
if (current.edges.length !== prior.edges.length) {
  assert.deepEqual(current.edges.slice(0, edges.length), edges, 'Historical P35 prefix must remain intact.');
  console.log('P35 lower-limb bone quotations already present; no files changed.');
  process.exit(0);
}
assert.deepEqual(current, prior, 'Unreviewed registry metadata changed.');

const sha256 = objectHash({bodyVersion: prior.bodyVersion, bodyCatalogSha256: prior.bodyCatalogSha256, tableVersion: prior.tableVersion, edges});
const version = `relationships/${sha256.slice(0, 16)}`;
const compatibility = {version: prior.version, registrySha256: prior.sha256, unchangedEdgeIds: prior.edges.map(edge => edge.id),
  bodyCatalogSha256: prior.bodyCatalogSha256, keptStudyCompatible: true,
  evidence: 'P35 append-only 12 exact lower-limb bone inventory quotations. All 3466 previous objects preserved.'};
const registry = {...prior, version, sha256, compatibleVersions: [...prior.compatibleVersions, compatibility], edges};

const coverage = JSON.parse(read(coveragePath));
const inventoryCoverage = coverage.sheets.find(sheet => sheet.id === 'body-inventory');
assert.equal(inventoryCoverage.proposedTranche, 'foundation');
assert.equal(inventoryCoverage.registeredQuotedRows, 80);
inventoryCoverage.registeredQuotedRows += additions.length;
inventoryCoverage.remainingQuotedRows -= additions.length;
const quotes = edges.filter(edge => edge.relation === 'quoted-table-record').length;
assert.equal(coverage.sheets.reduce((count, sheet) => count + sheet.registeredQuotedRows, 0), quotes);
coverage.asOf = '2026-11-12 America/Phoenix';
coverage.sourceCommit = baseline;
coverage.status = compatibility.evidence;
Object.assign(coverage.existingRegistry, {total: edges.length, quotedTableRows: quotes, version});
coverage.tableCorpus.registeredQuotedRows = quotes;
coverage.tableCorpus.remainingQuotedRows = coverage.tableCorpus.nonblankRows - quotes;
coverage.foundationTranche.alreadyRegistered += additions.length;
coverage.foundationTranche.remainingQuotedRows -= additions.length;
coverage.incrementP35 = {added: additions.length, priorObjectsPreserved: prior.edges.length, source: inventoryPath,
  sourceHash: inventoryHash, sourceRowOrdinals: chosen.map(({index}) => index + 1),
  scopeContract: contractPath, scopeContractSha256: contractHash, priorEdgesSha256: objectHash(prior.edges), boundary};

const replacements = [
  ["version:'2026-11-11.1'", "version:'2026-11-12.1'"],
  ['currentRegistryRecords:3466', `currentRegistryRecords:${edges.length}`],
  ['currentQuotedRows:2697', `currentQuotedRows:${quotes}`],
  ['foundationRowsRemaining:4070', `foundationRowsRemaining:${coverage.foundationTranche.remainingQuotedRows}`],
  ['fullPublishedRowsRemaining:51066', `fullPublishedRowsRemaining:${coverage.tableCorpus.remainingQuotedRows}`],
  ['separate3466-record snapshot', `separate${edges.length}-record snapshot`]
];
let orientation = read(orientationPath).toString('utf8');
for (const [original, replacement] of replacements) {
  assert(orientation.includes(original), `Expected orientation baseline: ${original}`);
  orientation = orientation.replaceAll(original, replacement);
}

fs.writeFileSync(registryPath, `${JSON.stringify(registry)}\n`);
fs.writeFileSync(modulePath, `// Versioned exact source quotations. P35 append: scripts/append-movement-bone-relationships-p35.mjs.\nexport const RELATIONSHIPS=${JSON.stringify(registry)};\n`);
fs.writeFileSync(coveragePath, `${JSON.stringify(coverage, null, 2)}\n`);
fs.writeFileSync(orientationPath, orientation);
console.log(JSON.stringify({version, records: edges.length, quotes, foundationRegistered: coverage.foundationTranche.alreadyRegistered,
  foundationRemaining: coverage.foundationTranche.remainingQuotedRows, fullRemaining: coverage.tableCorpus.remainingQuotedRows}));
