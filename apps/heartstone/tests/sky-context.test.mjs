import {test} from 'node:test';
import assert from 'node:assert/strict';
import {dailySky, skyAt, calendarSkyEvents, withSky} from '../public/sky-context.mjs';
import {projectFlares} from '../lib/solar-flare-feed.mjs';

test('Phoenix noon and journal instants can land in different Moon signs on the same calendar date', () => {
  const day = dailySky('2026-11-15');
  assert.equal(day.at, '2026-11-15T19:00:00.000Z');
  assert.equal(day.sun.sign, 'Scorpio');
  assert.equal(day.sun.season, 'Autumn');
  assert.equal(day.moon.sign, 'Aquarius');
  assert.equal(day.moon.direction, 'waxing');
  const entry = skyAt('2026-11-15T07:00:00Z');
  assert.equal(entry.day, day.day);
  assert.equal(entry.moon.sign, 'Capricorn');
  assert.equal(dailySky('2026-02-30'), null);
  assert.equal(withSky(withSky({eventAt:entry.at})).sky.at, entry.at);
});

test('the year calendar contains four season boundaries and true eclipse and phase instants', () => {
  const events = calendarSkyEvents('2026-01-01', '2027-01-01');
  assert.equal(events.filter(event => event.kind === 'season').length, 4);
  assert.ok(events.some(event => event.kind === 'phase' && event.label === 'Full Moon'));
  assert.ok(events.some(event => event.kind === 'eclipse' && event.day === '2026-08-12'));
  const solstice = events.find(event => event.label === 'June solstice');
  assert.equal(skyAt(new Date(Date.parse(solstice.at) - 1000)).sun.season, 'Spring');
  assert.equal(skyAt(new Date(Date.parse(solstice.at) + 1000)).sun.season, 'Summer');
});

test('NOAA projection keeps completed reported peaks and surfaces unknown schemas', () => {
  const row = {begin_time:'2026-11-14T00:05:00Z',max_time:'2026-11-14T00:11:00Z',
    end_time:'2026-11-14T00:16:00Z',max_class:'M1.2',satellite:18};
  assert.deepEqual(projectFlares([row,row]), [{at:'2026-11-14T00:11:00.000Z',
    start:'2026-11-14T00:05:00.000Z',end:'2026-11-14T00:16:00.000Z',class:'M1.2',satellite:18}]);
  assert.throws(() => projectFlares([{time_tag:row.max_time}]));
  assert.deepEqual(projectFlares([]), []);
});
