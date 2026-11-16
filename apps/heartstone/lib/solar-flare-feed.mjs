export const NOAA_FLARE_SOURCE = 'https://services.swpc.noaa.gov/json/goes/primary/xray-flares-7-day.json';
const cacheMs = 10 * 60 * 1000;
let current;

function timestamp(value) {
  if (typeof value !== 'string' || !/(?:Z|[+-]\d\d:\d\d)$/i.test(value)) return null;
  const date = new Date(value);
  return Number.isFinite(+date) ? date.toISOString() : null;
}

export function projectFlares(rows) {
  if (!Array.isArray(rows)) throw new Error('Unsupported NOAA flare feed');
  const events = new Map();
  for (const row of rows) {
    const at = timestamp(row?.max_time);
    const label = row?.max_class;
    if (!at || typeof label !== 'string' || !/^[ABCMX]\d+(?:\.\d+)?$/.test(label)) continue;
    const start = timestamp(row.begin_time);
    events.set(start || at, {at, start, end:timestamp(row.end_time), class:label,
      satellite:Number.isInteger(row.satellite) ? row.satellite : null});
  }
  if (rows.length && !events.size) throw new Error('No completed flare peaks parsed from NOAA feed');
  return [...events.values()].sort((a,b) => a.at.localeCompare(b.at));
}

export function readSolarFlareFeed() {
  const at = Date.now();
  if (current && current.until > at) return current.result;
  const request = {
    until:at + cacheMs,
    result:fetch(NOAA_FLARE_SOURCE, {signal:AbortSignal.timeout(3500)})
      .then(async response => {
        if (!response.ok) throw new Error('NOAA feed unavailable');
        return {status:'available', source:NOAA_FLARE_SOURCE, fetchedAt:new Date().toISOString(),
          windowDays:7, events:projectFlares(await response.json())};
      })
      .catch(() => {
        request.until = Date.now() + 60000;
        return {status:'unavailable', source:NOAA_FLARE_SOURCE, events:[]};
      })
  };
  current = request;
  return request.result;
}
