/* Search engine shared by the quick search dialog and the library */
const fold = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’‘]/g, "'").toLowerCase();
const STOP = new Set(['the', 'a', 'an', 'of', 'to', 'and', 'or', 'in', 'is', 'how', 'vs', 'o', 'e', 'de', 'da', 'um', 'uma', 'ou', 'que', 'para', 'com', 'como']);

let indexReady;
function loadIndex() {
  indexReady ??= new Promise((resolve, reject) => {
    const prepare = () => resolve(window.EM_INDEX.map((l) => ({ ...l, f: { t: fold(l.t), k: fold(l.k), c: fold(l.c), d: fold(l.d), x: fold(l.x) } })));
    if (window.EM_INDEX) return prepare();
    const script = el('script', { src: `${assets}assets/search-index${pt ? '.pt' : ''}.js`, onload: prepare, onerror: () => { indexReady = undefined; reject(new Error('index')); } });
    document.head.append(script);
  });
  return indexReady;
}

const WEIGHTS = { t: 12, k: 9, c: 4, d: 3, x: 1 };
function search(index, query) {
  const q = fold(query.trim());
  let words = q.split(/[^\p{L}\p{N}']+/u).filter(Boolean);
  const content = words.filter((w) => !STOP.has(w));
  if (content.length) words = content;
  if (!words.length) return [];
  const tests = words.map((w) => {
    const safe = w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return { whole: new RegExp(`(^|[^\\p{L}\\p{N}])${safe}($|[^\\p{L}\\p{N}])`, 'u'), start: new RegExp(`(^|[^\\p{L}\\p{N}])${safe}`, 'u') };
  });
  return index.map((l) => {
    let score = 0;
    for (const t of tests) {
      let best = 0;
      for (const [field, weight] of Object.entries(WEIGHTS)) {
        if (t.whole.test(l.f[field])) best = Math.max(best, weight * 2);
        else if (t.start.test(l.f[field])) best = Math.max(best, weight);
      }
      if (!best) return null; // every word has to appear somewhere
      score += best;
    }
    if (q.includes(' ') && l.f.t.includes(q)) score += 20;
    return { lesson: l, score };
  }).filter(Boolean).sort((a, b) => b.score - a.score).map((r) => r.lesson);
}

/* Quick search dialog */
const quick = $('#search-dialog');
const quickInput = $('#quick-search');
const quickList = $('#quick-results');
const quickStatus = $('#quick-status');
let active = -1;

function setActive(i) {
  const options = $$('[role=option]', quickList);
  active = options.length ? (i + options.length) % options.length : -1;
  options.forEach((o, n) => o.setAttribute('aria-selected', n === active));
  if (active > -1) { quickInput.setAttribute('aria-activedescendant', options[active].id); options[active].scrollIntoView({ block: 'nearest' }); }
  else quickInput.removeAttribute('aria-activedescendant');
}
async function renderQuick() {
  let index;
  try { index = await loadIndex(); } catch { quickStatus.textContent = tr('Search didn’t load. Check your connection and try again.'); return; }
  const query = quickInput.value;
  const found = query.trim() ? search(index, query) : [];
  const shown = found.slice(0, 7);
  quickStatus.textContent = !query.trim() ? tr('Search in English or Portuguese.')
    : !found.length ? tr('Nothing for “{0}”. Try a shorter word.', query.trim())
    : found.length > shown.length ? tr('Top {0} of {1} results. Press Enter to open one.', shown.length, found.length) : plural(found.length, '1 result', '{0} results');
  quickList.replaceChildren(...shown.map((l, i) => {
    const option = el('a', { id: `qr-${i}`, role: 'option', tabIndex: -1, href: root + (l.u || `${l.s.includes('/') ? l.s : `lessons/${l.s}`}.html`) }, el('span', { className: 'qr-title', textContent: l.t }), el('span', { className: 'qr-cat', textContent: l.c }));
    option.addEventListener('mousemove', () => { if (active !== i) setActive(i); });
    return option;
  }));
  quickInput.setAttribute('aria-expanded', shown.length > 0);
  setActive(shown.length ? 0 : -1);
}
quickInput.addEventListener('input', renderQuick);
quickInput.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); setActive(active + (e.key === 'ArrowDown' ? 1 : -1)); }
  if (e.key === 'Enter' && active > -1) { e.preventDefault(); $$('[role=option]', quickList)[active].click(); quick.close(); }
});
quick.addEventListener('opened', () => { quickInput.value = ''; quickInput.focus(); renderQuick(); });
document.addEventListener('keydown', (e) => {
  const typing = e.target.closest?.('input, textarea, select, [contenteditable]');
  if ((e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) || (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey))) {
    e.preventDefault();
    openDialog(quick);
  }
});
