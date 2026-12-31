/* Search engine shared by the quick search dialog and the library */
const fold = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/['’‘]/g, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
// Words that say little about the topic. They only count when there is nothing else in the search.
const STOP = new Set(['the', 'a', 'an', 'of', 'to', 'and', 'or', 'in', 'is', 'how', 'when', 'what', 'vs', 'use', 'about', 'between', 'difference', 'learn', 'english',
  'o', 'os', 'e', 'de', 'da', 'das', 'dos', 'em', 'um', 'uma', 'ou', 'que', 'para', 'pra', 'com', 'como', 'meu', 'minha', 'quando', 'qual', 'usar', 'entre', 'diferenca', 'sobre', 'aprender', 'ingles', 'nao']);
// Singular and plural count as the same word: verbos and verbo, preposições and preposição, modais and modal.
const stem = (w) => (w.length < 4 ? w : w.replace(/(oes|aes)$/, 'ao').replace(/ais$/, 'al').replace(/ies$/, 'y').replace(/([^s])s$/, '$1'));

/** Small typing slips: how many letters differ, giving up above the limit. */
function slips(a, b, limit) {
  if (Math.abs(a.length - b.length) > limit) return limit + 1;
  let before = [], row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(row[j] + 1, next[j - 1] + 1, row[j - 1] + (a[i - 1] !== b[j - 1]));
      if (a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) next[j] = Math.min(next[j], before[j - 2] + 1);
    }
    [before, row] = [row, next];
  }
  return row[b.length];
}

let indexReady;
function loadIndex() {
  indexReady ??= new Promise((resolve, reject) => {
    const prepare = () => resolve(window.EM_INDEX.map((l) => {
      const f = {};
      for (const key of Object.keys(WEIGHTS)) {
        const text = fold(l[key] || '');
        const words = [...new Set(text.split(' '))];
        f[key] = { text: ` ${text} `, words, whole: new Set(words), stems: new Set(words.map(stem)) };
      }
      return { ...l, f };
    }));
    if (window.EM_INDEX) return prepare();
    const script = el('script', { src: `${assets}assets/search-index${pt ? '.pt' : ''}.js?v=__INDEX_VERSION__`, onload: prepare, onerror: () => { indexReady = undefined; reject(new Error('index')); } });
    document.head.append(script);
  });
  return indexReady;
}

/** Title, key terms, category, summary, full text. */
const WEIGHTS = { t: 12, k: 9, c: 4, d: 3, x: 1 };
const PHRASE = { t: 24, k: 16, c: 4, d: 6, x: 3 };

/** How well each entry matches one word. Beginnings count while you type, and near misses only when nothing else does. */
function matchWord(index, w) {
  const root = stem(w);
  const best = (test) => index.map((l) => Math.max(0, ...Object.entries(WEIGHTS).map(([key, weight]) => test(l.f[key], key) * weight)));
  const exact = best((f) => (f.whole.has(w) ? 2 : f.stems.has(root) ? 1.7 : 0));
  const known = exact.some(Boolean);
  const starts = best((f, key) => (w.length > 1 && !(known && key === 'x') && f.words.some((x) => x.startsWith(w)) ? 1 : 0));
  const scores = exact.map((s, i) => Math.max(s, starts[i]));
  if (scores.some(Boolean) || w.length < 4) return scores;
  const limit = w.length > 7 ? 2 : 1;
  return best((f, key) => (key !== 'x' && f.words.some((x) => x.length > 3 && slips(w, x, limit) <= limit) ? 0.8 : 0));
}

function search(index, query) {
  const q = fold(query);
  let words = [...new Set(q.split(' ').filter(Boolean))];
  const content = words.filter((w) => !STOP.has(w));
  if (content.length) words = content;
  if (!words.length) return [];
  const columns = words.map((w) => {
    const scores = matchWord(index, w);
    const hits = scores.filter(Boolean).length;
    return { scores, rare: hits ? 1 + Math.log(index.length / hits) : 0 };
  });
  const rows = index.map((lesson, i) => {
    let score = 0, matched = 0;
    for (const { scores, rare } of columns) if (scores[i]) { score += scores[i] * rare; matched++; }
    if (matched && q.includes(' ')) for (const [key, extra] of Object.entries(PHRASE)) if (lesson.f[key].text.includes(` ${q} `)) score += extra;
    return { lesson, score, matched };
  });
  // Show entries with every word. If there are none, show the ones that come closest.
  const most = Math.max(...rows.map((r) => r.matched));
  return most ? rows.filter((r) => r.matched === most).sort((a, b) => b.score - a.score).map((r) => r.lesson) : [];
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
