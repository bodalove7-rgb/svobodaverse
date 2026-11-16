// Quote exact wrist viewer skin-owner inventory identities. This adds no attachment claim.
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import {structureCatalog} from '../public/body3d/structure-catalog.js';

const baseline = '849873093daa86c6f1814e5611fd67fdc1314faa';
const registryPath = 'public/study-memory/relationships.json';
const modulePath = 'lib/relationship-evidence.mjs';
const coveragePath = 'public/study-memory/coverage.json';
const orientationPath = 'lib/terra-orientation.mjs';
const inventoryPath = 'public/correspondence/body-inventory.json';
const contractPath = 'public/body3d/wrist-ownership-coupling-p33.json';
const read = path => fs.readFileSync(path);
const hash = bytes => createHash('sha256').update(bytes).digest('hex');
const objectHash = value => hash(JSON.stringify(value));
const prior = JSON.parse(execFileSync('git', ['show', `${baseline}:${registryPath}`], {maxBuffer: 20_000_000}));
const current = JSON.parse(read(registryPath));
assert.equal(prior.edges.length, 3444);
assert.deepEqual(current.edges.slice(0, prior.edges.length), prior.edges);

const inventoryRaw = read(inventoryPath);
const contractRaw = read(contractPath);
const inventoryHash = hash(inventoryRaw);
const contractHash = hash(contractRaw);
assert.equal(inventoryHash, '6d83cf9b0abb17b038cda74e4ed125921eee67e0475b04268908d4f96cd8c4eb');
assert.equal(contractHash, '23ad67e9a263dc0563842df028b6f0b9c7f7607eabc91a886b730878b4732116');
const inventory = JSON.parse(inventoryRaw);
const contract = JSON.parse(contractRaw);
const owners = new Map(contract.sides.flatMap(side => side.skinOwners.map(owner => [owner.id, {...owner, side: side.side}])));
assert.equal(owners.size, 22);
const catalog = new Map(structureCatalog.map(item => [item.id, item]));
const priorIds = new Set(prior.edges.map(edge => edge.id));
const chosen = inventory.rows.flatMap((cells, index) => owners.has(cells[1]) ? [{cells, index}] : []);
assert.deepEqual(chosen.map(({index}) => index + 1), Array.from({length: 22}, (_, index) => index + 680));

const boundary = 'Exact published skin-mesh identity only. This quotation does not accept point attachment anatomy, skin sliding, tissue deformation, an anatomical axis, reference posture or therapeutic association.';
const additions = chosen.map(({cells, index}) => {
  const owner = owners.get(cells[1]);
  const native = catalog.get(owner.id);
  assert.deepEqual(cells.slice(3, 7), ['mesh', 'surface region', 'skin', owner.side]);
  assert.equal(native.layer, 'skin');
  assert.equal(native.side, owner.side);
  assert.equal(native.rawName, owner.sourceName);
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
    sourceStatus: 'Quoted native skin-mesh identity only; anatomical attachment and tissue behavior unaccepted',
    source: {sheet: 'body-inventory', path: inventoryPath, sha256: inventoryHash, rowCount: inventory.rows.length,
      row, rowOrdinal, rowLocator: 'rowOrdinal is 1-based; row retains legacy ordinal+1 convention.'},
    boundary,
    summary: `Wrist viewer skin-owner source identity: ${cells[2]}`,
    quotedCells: inventory.headers.map((header, columnIndex) => ({columnIndex, header, value: cells[columnIndex] ?? null})),
    openPath: `/correspondence/?sheet=body-inventory&q=${encodeURIComponent(owner.id)}`
  };
});

const edges = prior.edges.concat(additions);
if (current.edges.length !== prior.edges.length) {
  assert.deepEqual(current.edges.slice(0, edges.length), edges, 'Historical P34 prefix must remain intact.');
  console.log('P34 wrist skin-owner quotations already present; no files changed.');
  process.exit(0);
}
assert.deepEqual(current, prior, 'Unreviewed registry metadata changed.');

const sha256 = objectHash({bodyVersion: prior.bodyVersion, bodyCatalogSha256: prior.bodyCatalogSha256, tableVersion: prior.tableVersion, edges});
const version = `relationships/${sha256.slice(0, 16)}`;
const compatibility = {version: prior.version, registrySha256: prior.sha256, unchangedEdgeIds: prior.edges.map(edge => edge.id),
  bodyCatalogSha256: prior.bodyCatalogSha256, keptStudyCompatible: true,
  evidence: 'P34 append-only 22 exact wrist skin-owner inventory quotations. All 3444 previous objects preserved.'};
const registry = {...prior, version, sha256, compatibleVersions: [...prior.compatibleVersions, compatibility], edges};

const coverage = JSON.parse(read(coveragePath));
const inventoryCoverage = coverage.sheets.find(sheet => sheet.id === 'body-inventory');
assert.equal(inventoryCoverage.proposedTranche, 'foundation');
assert.equal(inventoryCoverage.registeredQuotedRows, 58);
inventoryCoverage.registeredQuotedRows += additions.length;
inventoryCoverage.remainingQuotedRows -= additions.length;
const quotes = edges.filter(edge => edge.relation === 'quoted-table-record').length;
assert.equal(coverage.sheets.reduce((count, sheet) => count + sheet.registeredQuotedRows, 0), quotes);
coverage.asOf = '2026-11-11 America/Phoenix';
coverage.sourceCommit = baseline;
coverage.status = compatibility.evidence;
Object.assign(coverage.existingRegistry, {total: edges.length, quotedTableRows: quotes, version});
coverage.tableCorpus.registeredQuotedRows = quotes;
coverage.tableCorpus.remainingQuotedRows = coverage.tableCorpus.nonblankRows - quotes;
coverage.foundationTranche.alreadyRegistered += additions.length;
coverage.foundationTranche.remainingQuotedRows -= additions.length;
coverage.incrementP34 = {added: additions.length, priorObjectsPreserved: prior.edges.length, source: inventoryPath,
  sourceHash: inventoryHash, sourceRowOrdinals: chosen.map(({index}) => index + 1),
  scopeContract: contractPath, scopeContractSha256: contractHash, priorEdgesSha256: objectHash(prior.edges), boundary};

const replacements = [
  ["version:'2026-11-10.13'", "version:'2026-11-11.1'"],
  ['currentRegistryRecords:3444', `currentRegistryRecords:${edges.length}`],
  ['currentQuotedRows:2675', `currentQuotedRows:${quotes}`],
  ['foundationRowsRemaining:4092', `foundationRowsRemaining:${coverage.foundationTranche.remainingQuotedRows}`],
  ['fullPublishedRowsRemaining:51088', `fullPublishedRowsRemaining:${coverage.tableCorpus.remainingQuotedRows}`],
  ['separate3444-record snapshot', `separate${edges.length}-record snapshot`]
];
let orientation = read(orientationPath).toString('utf8');
for (const [original, replacement] of replacements) {
  assert(orientation.includes(original), `Expected orientation baseline: ${original}`);
  orientation = orientation.replaceAll(original, replacement);
}

fs.writeFileSync(registryPath, `${JSON.stringify(registry)}\n`);
fs.writeFileSync(modulePath, `// Versioned exact source quotations. P34 append: scripts/append-wrist-skin-relationships-p34.mjs.\nexport const RELATIONSHIPS=${JSON.stringify(registry)};\n`);
fs.writeFileSync(coveragePath, `${JSON.stringify(coverage, null, 2)}\n`);
fs.writeFileSync(orientationPath, orientation);
console.log(JSON.stringify({version, records: edges.length, quotes, foundationRegistered: coverage.foundationTranche.alreadyRegistered,
  foundationRemaining: coverage.foundationTranche.remainingQuotedRows, fullRemaining: coverage.tableCorpus.remainingQuotedRows}));
