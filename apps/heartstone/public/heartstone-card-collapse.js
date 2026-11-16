/* Add an optional disclosure to titled HeartStone study cards without moving
   their contents or interfering with the app's own disclosure controls. */
(() => {
  'use strict';
  const style = document.createElement('style');
  style.textContent = `
    .svo-card-disclosure { float:right; position:relative; z-index:2; min-width:2rem; min-height:2rem; padding:.15rem .5rem; margin:0 0 .35rem .6rem; border:1px solid currentColor; border-radius:.5rem; cursor:pointer; font:700 1.2rem/1 inherit; }
    .svo-card-disclosure:focus-visible { outline:3px solid #36aaff; outline-offset:3px; }
    [data-svo-card-collapsed="true"] > :not(.svo-card-disclosure):not(.svo-card-heading) { display:none !important; }
    [data-svo-card-collapsed="true"] { min-height:0 !important; height:auto !important; }
    [data-svo-card-collapsed="true"]::after { content:""; display:block; clear:both; }
  `;
  document.head.append(style);
  const selector = 'main article[class], main section[class], main div[class]';
  const cardClass = /(?:^|[-_\s])(card|panel)(?:$|[-_\s])|\bcosmic-glass\b|\btl-reading\b/i;
  const excluded = /(?:grid|list|header|footer|heading|actions|controls|toolbar|viewer|canvas|search|field-effects|weather|lightning)/i;
  let queued = false;
  function attach(card) {
    if (card.dataset.svoCardReady || !cardClass.test(card.className) || excluded.test(card.className)) return;
    if (card.closest('details, button, a, dialog, [role="dialog"], [contenteditable="true"]')) return;
    const children = Array.from(card.children);
    const heading = children.find(el => /^H[2-6]$/.test(el.tagName)) || (card.classList.contains('tl-status-card') ? children.find(el => el.tagName === 'STRONG') : null);
    if (!heading || !heading.textContent.trim() || children.length < 2) return;
    // Existing minimize controls own their own state; leave them intact.
    if (children.some(el => el.matches('button') && /minimi[sz]e|collapse|expand|\+|−/i.test(el.getAttribute('aria-label') || el.textContent))) return;
    const title = heading.textContent.trim();
    const button = document.createElement('button');
    button.type = 'button'; button.className = 'svo-card-disclosure';
    heading.classList.add('svo-card-heading');
    if(card.classList.contains('tl-status-card')) children.filter(el=>el.tagName==='SMALL').forEach(el=>el.classList.add('svo-card-heading'));
    const update = collapsed => {
      card.dataset.svoCardCollapsed = String(collapsed);
      button.textContent = collapsed ? '+' : '−';
      button.setAttribute('aria-expanded', String(!collapsed));
      button.setAttribute('aria-label', `${collapsed ? 'Expand' : 'Minimize'} ${title}`);
      button.title = `${collapsed ? 'Expand' : 'Minimize'} ${title}`;
    };
    button.addEventListener('click', () => update(card.dataset.svoCardCollapsed !== 'true'));
    card.dataset.svoCardReady = 'true'; update(false); card.prepend(button);
  }
  function scan() { queued = false; document.querySelectorAll(selector).forEach(attach); }
  function schedule() { if (!queued) { queued = true; requestAnimationFrame(scan); } }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scan, { once:true }); else scan();
  new MutationObserver(records => {
    if (records.some(r => Array.from(r.addedNodes).some(n =>
      n.nodeType === 1 && n.closest('main') && !n.classList.contains('svo-card-disclosure') &&
      ((typeof n.className === 'string' && cardClass.test(n.className)) || n.querySelector('[class*="card"], [class*="panel"], .cosmic-glass, .tl-reading'))
    ))) schedule();
  }).observe(document.documentElement, { childList:true, subtree:true });
})();
