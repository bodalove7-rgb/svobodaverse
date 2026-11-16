import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import fs from 'node:fs';
import test from 'node:test';
import {RELATIONSHIPS} from '../lib/relationship-evidence.mjs';
import {structureCatalog} from '../public/body3d/structure-catalog.js';

const registryPath = 'public/study-memory/relationships.json';
const coveragePath = 'public/study-memory/coverage.json';
const sourcePath = 'public/correspondence/body-inventory.json';
const contractPath = 'public/body3d/wrist-ownership-coupling-p33.json';
const baseline = '849873093daa86c6f1814e5611fd67fdc1314faa';
const read = path => JSON.parse(fs.readFileSync(path));
const hash = bytes => createHash('sha256').update(bytes).digest('hex');

test('P34 quotes every exact wrist skin owner and preserves prior records and compatibility receipts', () => {
  const prior = JSON.parse(execFileSync('git', ['show', `${baseline}:${registryPath}`], {maxBuffer: 20_000_000}));
  const current = read(registryPath);
  const coverage = read(coveragePath);
  const inventory = read(sourcePath);
  const contract = read(contractPath);
  const increment = coverage.incrementP34;
  const ownerEntries = contract.sides.flatMap(side => side.skinOwners.map(owner => [owner.id, {...owner, side: side.side}]));
  const remaining = new Map(ownerEntries);
  const sourceCatalog = new Map(structureCatalog.map(item => [item.id, item]));
  assert.deepEqual(current.edges.slice(0, 3444), prior.edges);
  assert.deepEqual(current.compatibleVersions.slice(0, prior.compatibleVersions.length), prior.compatibleVersions);
  assert.deepEqual(RELATIONSHIPS, current);
  const proof = current.compatibleVersions.find(entry => entry.version === prior.version);
  assert.equal(proof.keptStudyCompatible, true);
  assert.equal(proof.bodyCatalogSha256, prior.bodyCatalogSha256);
  assert.equal(proof.registrySha256, prior.sha256);
  assert.deepEqual(proof.unchangedEdgeIds, prior.edges.map(edge => edge.id));
  const additions = current.edges.slice(3444, 3466);
  assert.equal(additions.length, 22);
  assert.equal(increment.added, 22);
  assert.equal(increment.priorObjectsPreserved, 3444);
  assert.equal(increment.priorEdgesSha256, hash(JSON.stringify(prior.edges)));
  assert.equal(increment.scopeContractSha256, hash(fs.readFileSync(contractPath)));
  assert.equal(increment.sourceHash, hash(fs.readFileSync(sourcePath)));
  assert.deepEqual(increment.sourceRowOrdinals, additions.map(edge => edge.source.rowOrdinal));
  for (const edge of additions) {
    const cells = inventory.rows[edge.source.rowOrdinal - 1];
    const owner = remaining.get(cells[1]);
    assert(owner, 'One unique exact owner per quoted row');
    remaining.delete(cells[1]);
    assert.equal(owner.side, cells[6]);
    assert.equal(sourceCatalog.get(owner.id).rawName, owner.sourceName);
    assert.equal(edge.source.path, sourcePath);
    assert.equal(edge.source.sha256, increment.sourceHash);
    assert.equal(edge.source.row, edge.source.rowOrdinal + 1);
    assert.equal(edge.relation, 'quoted-table-record');
    assert.equal(edge.evidenceClass, 'source-record-with-own-status');
    assert.equal(edge.boundary, increment.boundary);
    assert.match(edge.sourceStatus, /unaccepted/);
    assert.deepEqual(edge.quotedCells, inventory.headers.map((header, columnIndex) => ({columnIndex, header, value: cells[columnIndex] ?? null})));
  }
  assert.equal(remaining.size, 0);
});

test('P34 rerun preserves exact current bytes', () => {
  const paths = [registryPath, coveragePath, 'lib/relationship-evidence.mjs', 'lib/terra-orientation.mjs'];
  const snapshot = () => paths.map(path => hash(fs.readFileSync(path)));
  const before = snapshot();
  const result = execFileSync('node', ['scripts/append-wrist-skin-relationships-p34.mjs'], {encoding: 'utf8'});
  assert.match(result, /already present; no files changed/);
  assert.deepEqual(snapshot(), before);
});
