// Astronomy Engine 2.1.19, the same ephemeris SvobodeX uses for its calendar.
import {SunPosition, EclipticGeoMoon, MoonPhase, Seasons, SearchMoonPhase,
  SearchGlobalSolarEclipse, SearchLunarEclipse} from './vendor/astronomy-engine-2.1.19.mjs';

export const SKY_SOURCE = 'Astronomy Engine 2.1.19';
export const SKY_ZONE = 'America/Phoenix';
const signs = ['Aries', 'Taurus', 'Gemini', 'Cancer', 'Leo', 'Virgo', 'Libra', 'Scorpio',
  'Sagittarius', 'Capricorn', 'Aquarius', 'Pisces'];
const phases = ['Waxing Crescent', 'Waxing Gibbous', 'Waning Gibbous', 'Waning Crescent'];
function lunarPhase(elongation) {
  const quarter = Math.round(elongation / 90);
  const names = ['New Moon', 'First Quarter', 'Full Moon', 'Third Quarter'];
  if (Math.abs(elongation - quarter * 90) < 0.25) return names[quarter % 4];
  return phases[Math.floor(elongation / 90)];
}
const dayMs = 86400000;
const offset = new Intl.DateTimeFormat('en-US', {timeZone:SKY_ZONE, timeZoneName:'shortOffset'});
function phoenixInstant(day, time) {
  const candidate = new Date(day + 'T' + time + 'Z');
  if (!Number.isFinite(+candidate)) return candidate;
  const label = offset.formatToParts(new Date(day + 'T19:00:00Z')).find(part => part.type === 'timeZoneName').value;
  const hoursWest = Number(label.replace('GMT-', ''));
  return new Date(+candidate + hoursWest * 3600000);
}
const dayFormat = new Intl.DateTimeFormat('en-US', {
  timeZone: SKY_ZONE, year: 'numeric', month: '2-digit', day: '2-digit'
});
export const skyTime = new Intl.DateTimeFormat('en-US', {
  timeZone: SKY_ZONE, hour: 'numeric', minute: '2-digit'
});
const seasonCache = new Map();
function seasonsOf(year) {
  if (!seasonCache.has(year)) {
    if (seasonCache.size >= 8) seasonCache.delete(seasonCache.keys().next().value);
    const s = Seasons(year);
    seasonCache.set(year, [
      {kind:'season', label:'March equinox', season:'Spring', at:s.mar_equinox.date},
      {kind:'season', label:'June solstice', season:'Summer', at:s.jun_solstice.date},
      {kind:'season', label:'September equinox', season:'Autumn', at:s.sep_equinox.date},
      {kind:'season', label:'December solstice', season:'Winter', at:s.dec_solstice.date}
    ]);
  }
  return seasonCache.get(year);
}

export function phoenixSkyDay(date) {
  const parts = Object.fromEntries(dayFormat.formatToParts(date).map(p => [p.type, p.value]));
  return [parts.year, parts.month, parts.day].join('-');
}

export function skyAt(instant) {
  if (instant === null || instant === undefined) return null;
  const date = new Date(instant);
  if (!Number.isFinite(+date) || date.getUTCFullYear() < 1900 || date.getUTCFullYear() > 2100) return null;
  const sunLongitude = SunPosition(date).elon;
  const moonLongitude = EclipticGeoMoon(date).lon;
  const elongation = MoonPhase(date);
  const season = seasonsOf(date.getUTCFullYear()).findLast(event => date >= event.at)?.season || 'Winter';
  return {
    schema:'svobodaverse-sky-context/1', source:SKY_SOURCE, at:date.toISOString(),
    timezone:SKY_ZONE, day:phoenixSkyDay(date), zodiac:'tropical · geocentric ecliptic longitude of date',
    hemisphere:'Northern', sun:{sign:signs[Math.floor(sunLongitude / 30) % 12], season, longitude:sunLongitude},
    moon:{sign:signs[Math.floor(moonLongitude / 30) % 12], longitude:moonLongitude,
      elongation, phase:lunarPhase(elongation),
      direction:elongation < 180 ? 'waxing' : 'waning'}
  };
}

export function withSky(clock) {
  if (!clock || clock.sky) return clock;
  return {...clock, sky:skyAt(clock.eventAt)};
}

export function dailySky(day) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return null;
  const sky = skyAt(phoenixInstant(day, '12:00:00'));
  return sky?.day === day ? sky : null;
}

export function calendarSkyEvents(firstDay, endDay) {
  const start = phoenixInstant(firstDay, '00:00:00');
  const end = phoenixInstant(endDay, '00:00:00');
  const events = [];
  const add = (kind, label, at) => {
    if (at >= start && at < end) events.push({kind, label, at:at.toISOString(), day:phoenixSkyDay(at)});
  };
  for (let year = start.getUTCFullYear(); year <= end.getUTCFullYear(); year++) {
    for (const event of seasonsOf(year)) add(event.kind, event.label, event.at);
  }
  for (const [angle, label] of [[0,'New Moon'],[90,'First Quarter'],[180,'Full Moon'],[270,'Third Quarter']]) {
    let phase = SearchMoonPhase(angle, start, 40);
    while (phase && phase.date < end) {
      add('phase', label, phase.date);
      phase = SearchMoonPhase(angle, new Date(+phase.date + dayMs), 40);
    }
  }
  for (const [search, body] of [[SearchGlobalSolarEclipse,'solar'],[SearchLunarEclipse,'lunar']]) {
    let eclipse = search(start);
    while (eclipse.peak.date < end) {
      const kind = eclipse.kind[0].toUpperCase() + eclipse.kind.slice(1);
      add('eclipse', kind + ' ' + body + ' eclipse', eclipse.peak.date);
      eclipse = search(new Date(+eclipse.peak.date + dayMs * 2));
    }
  }
  return events.sort((a,b) => a.at.localeCompare(b.at));
}
