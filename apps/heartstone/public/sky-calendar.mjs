import {dailySky, calendarSkyEvents, phoenixSkyDay, skyTime, SKY_SOURCE} from './sky-context.mjs';

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const monthName = new Intl.DateTimeFormat('en-US', {month:'long', year:'numeric', timeZone:'UTC'});
const dayKey = date => date.toISOString().slice(0,10);
const monthAt = (year, month) => new Date(Date.UTC(year, month, 1, 12));
const gridDate = (year, month, day) => new Date(Date.UTC(year, month, day, 12));

function node(tag, text, className) {
  const result = document.createElement(tag);
  if (text) result.textContent = text;
  if (className) result.className = className;
  return result;
}

function mountCalendar(panel) {
  const grid = panel.querySelector('.sky-months');
  const detail = panel.querySelector('.sky-date-details');
  const monthPicker = panel.querySelector('input[type=month]');
  const view = panel.querySelector('select');
  let selected = phoenixSkyDay(new Date());
  let events = [];
  let flareFeed = null;
  let pendingFlares = false;
  let lastFlareAttempt = 0;
  let selectionButtons = [];
  monthPicker.value = selected.slice(0,7);

  function renderDay() {
    const sky = dailySky(selected);
    for (const button of selectionButtons) button.setAttribute('aria-pressed', String(button.dataset.day === selected));
    detail.replaceChildren(node('h3', selected + ' · noon Arizona time'));
    if (!sky) return;
    detail.append(node('p', 'Sun: ' + sky.sun.sign + ', ' + sky.sun.season),
      node('p', 'Moon: ' + sky.moon.sign + ', ' + sky.moon.direction + ' · ' + sky.moon.phase));
    for (const event of events.filter(event => event.day === selected)) {
      detail.append(node('p', event.label + ' · ' + skyTime.format(new Date(event.at)) +
        (event.kind === 'eclipse' ? ' AZ peak · global event' : ' AZ')));
    }
    const flares = flareFeed?.events.filter(flare => phoenixSkyDay(new Date(flare.at)) === selected) || [];
    if (flares.length) {
      const list = node('ul');
      for (const flare of flares) list.append(node('li', 'NOAA flare ' + flare.class + ' · ' + skyTime.format(new Date(flare.at)) + ' AZ peak'));
      detail.append(list);
    } else {
      const recent = flareFeed?.status === 'available' &&
        selected >= phoenixSkyDay(new Date(Date.parse(flareFeed.fetchedAt) - 7 * 86400000)) &&
        selected <= phoenixSkyDay(new Date(flareFeed.fetchedAt));
      detail.append(node('p', pendingFlares ? 'Checking NOAA’s recent flare reports…' : recent ?
        'No flare peak listed for this date in the current NOAA feed.' :
        'NOAA flare reports unavailable for this date.'));
    }
  }

  function renderMonths() {
    const [year, month] = monthPicker.value.split('-').map(Number);
    if (!year || year < 1900 || year > 2100 || month < 1 || month > 12) return;
    const count = Math.min(Number(view.value), (2100-year)*12 + 13-month);
    events = calendarSkyEvents(dayKey(monthAt(year,month-1)), dayKey(monthAt(year,month-1+count)));
    const byDay = Map.groupBy(events, event => event.day);
    const flareDates = new Set((flareFeed?.events || []).map(event => phoenixSkyDay(new Date(event.at))));
    const today = phoenixSkyDay(new Date());
    selectionButtons = [];
    const months = document.createDocumentFragment();
    for (let offset = 0; offset < count; offset++) {
      const first = monthAt(year,month-1+offset);
      const length = gridDate(year,month+offset,0).getUTCDate();
      const card = node('section', null, 'sky-month');
      card.append(node('h3', monthName.format(first)));
      const days = node('div', null, 'sky-days');
      for (const weekday of weekdays) days.append(node('small', weekday));
      for (let blank = 0; blank < first.getUTCDay(); blank++) days.append(node('span'));
      for (let n = 1; n <= length; n++) {
        const date = dayKey(gridDate(year,month-1+offset,n));
        const dayEvents = (byDay.get(date) || []).map(event => event.label);
        if (flareDates.has(date)) dayEvents.push('NOAA flare');
        const button = node('button', String(n));
        button.type = 'button';
        button.dataset.day = date;
        button.setAttribute('aria-label', [date, ...dayEvents].join(' · '));
        if (date === today) button.setAttribute('aria-current', 'date');
        if (dayEvents.length) button.append(node('small', dayEvents.join(' · ')));
        selectionButtons.push(button);
        days.append(button);
      }
      card.append(days);
      months.append(card);
    }
    grid.replaceChildren(months);
    renderDay();
  }

  function setMonth(date) {
    selected = dayKey(date);
    monthPicker.value = selected.slice(0,7);
    renderMonths();
  }

  panel.querySelector('[data-sky-today]').addEventListener('click', () => {
    selected = phoenixSkyDay(new Date());
    monthPicker.value = selected.slice(0,7);
    renderMonths();
  });
  for (const button of panel.querySelectorAll('[data-sky-move]')) {
    button.addEventListener('click', () => {
      const [year, month] = monthPicker.value.split('-').map(Number);
      const shifted = monthAt(year, month - 1 + Number(view.value) * Number(button.dataset.skyMove));
      if (shifted.getUTCFullYear() >= 1900 && shifted.getUTCFullYear() <= 2100) setMonth(shifted);
    });
  }
  monthPicker.addEventListener('change', () => {
    if (monthPicker.value && monthPicker.validity.valid) {
      selected = monthPicker.value + '-01';
      renderMonths();
    }
  });
  view.addEventListener('change', renderMonths);
  grid.addEventListener('click', event => {
    const button = event.target.closest('button[data-day]');
    if (!button) return;
    selected = button.dataset.day;
    renderDay();
  });

  async function openCalendar() {
    if (!panel.open) return;
    if (!selectionButtons.length) renderMonths();
    if (pendingFlares || Date.now() - lastFlareAttempt < 10 * 60 * 1000) return;
    pendingFlares = true;
    lastFlareAttempt = Date.now();
    renderDay();
    try {
      const response = await fetch('/api/linked/solar-flares', {signal:AbortSignal.timeout(7000)});
      const result = response.ok ? await response.json() : null;
      flareFeed = result?.status === 'available' && Array.isArray(result.events) ? result : null;
    } catch {
      flareFeed = null;
    } finally {
      pendingFlares = false;
      if (panel.open) renderMonths();
    }
  }
  function focusCalendar() {
    panel.open = true;
    panel.querySelector('summary').focus({preventScroll:true});
    panel.scrollIntoView({block:'start'});
    void openCalendar();
  }
  panel.querySelector('[data-sky-source]').textContent = SKY_SOURCE;
  panel.addEventListener('toggle', openCalendar);
  window.addEventListener('svobo-rhythm:focus', event => {
    if (event.detail?.focus === 'sky') requestAnimationFrame(focusCalendar);
  });
  function followSkyLink() {
    if (new URLSearchParams(location.search).get('clockFocus') === 'sky' && location.hash === '#home') {
      requestAnimationFrame(focusCalendar);
    }
  }
  window.addEventListener('hashchange', followSkyLink);
  followSkyLink();
}

const calendar = document.querySelector('#heartstone-sky-calendar');
if (calendar) mountCalendar(calendar);
