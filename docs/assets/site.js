(function () {
'use strict';
/* Shared helpers */
const EM = window.EM;
const root = document.body.dataset.root;
const assets = document.body.dataset.assets;
const $ = (sel, el = document) => el.querySelector(sel);
const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
const el = (tag, props = {}, ...kids) => {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...kids);
  return node;
};
const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); return true; } catch { return false; } },
};

/* Toast: one live region, optional undo */
let toastTimer;
function toast(message, undo) {
  const box = $('#toast');
  // A modal dialog makes the rest of the page inert, so the toast has to live inside it.
  ($('dialog[open]') || document.body).append(box);
  box.replaceChildren(el('span', { textContent: message }));
  if (undo) {
    const button = el('button', { type: 'button', textContent: tr('Undo') });
    button.addEventListener('click', () => { undo(); box.classList.remove('is-on'); });
    box.append(button);
  }
  box.classList.add('is-on');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove('is-on'), undo ? 8000 : 3200);
}

/* The base element on the 404 page would send "#main" to the home page. */
$('.skip-link').addEventListener('click', (e) => { e.preventDefault(); $('#main').focus(); $('#main').scrollIntoView(); });
$('.to-top').addEventListener('click', (e) => { e.preventDefault(); scrollTo(0, 0); $('.logo').focus({ preventScroll: true }); });

/* Dialogs: native focus trap and Escape, plus backdrop click and focus return */
$$('[data-open]').forEach((opener) => {
  const dialog = document.getElementById(opener.dataset.open);
  if (!dialog) return;
  opener.addEventListener('click', (e) => {
    if (e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    openDialog(dialog);
  });
});
function openDialog(dialog) {
  if (dialog.open) return;
  $$('dialog[open]').forEach((d) => d.close());
  dialog.showModal();
  dialog.dispatchEvent(new Event('opened'));
}
$$('dialog').forEach((d) => {
  d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-close], a[href]')) d.close(); });
  d.addEventListener('close', () => document.body.append($('#toast')));
});
const wide = matchMedia('(min-width: 75rem)');
wide.addEventListener?.('change', () => { if (wide.matches) $('#menu-dialog').close(); });

/* Language: messages written by scripts, and the PT/EN link */
const pt = document.documentElement.lang === 'pt-BR';
const PT = {
  'Undo': 'Desfazer',
  'Switch to light mode': 'Mudar para o modo claro', 'Switch to dark mode': 'Mudar para o modo escuro',
  'This browser is blocking storage, so settings will reset when you leave.': 'Este navegador bloqueia o armazenamento, então as configurações voltam ao padrão quando você sair.',
  'Default settings restored.': 'Configurações padrão restauradas.',
  'Learned': 'Aprendida', 'Mark as learned': 'Marcar como aprendida', 'Marked as learned.': 'Marcada como aprendida.', 'Moved back to not learned.': 'Voltou para não aprendida.',
  'This browser is blocking storage, so progress can’t be saved.': 'Este navegador bloqueia o armazenamento, então o progresso não pode ser salvo.',
  'You haven’t marked any lessons yet.': 'Você ainda não marcou nenhuma lição.',
  'Cleared 1 learned lesson.': '1 lição voltou para não aprendida.', 'Cleared {0} learned lessons.': '{0} lições voltaram para não aprendidas.',
  'Search didn’t load. Check your connection and try again.': 'A busca não carregou. Confira sua conexão e tente de novo.',
  'Search in English or Portuguese.': 'Busque em português ou em inglês.',
  'Nothing for “{0}”. Try a shorter word.': 'Nada para “{0}”. Tente uma palavra mais curta.',
  'Top {0} of {1} results. Press Enter to open one.': 'Primeiros {0} de {1} resultados. Aperte Enter para abrir.',
  '1 result': '1 resultado', '{0} results': '{0} resultados',
  '1 lesson': '1 lição', '{0} lessons': '{0} lições', '1 method': '1 método', '{0} methods': '{0} métodos', '{0} for “{1}”': '{0} para “{1}”',
  'Open a lesson and choose “Mark as learned” at the end. It will show up here.': 'Abra uma lição e escolha “Marcar como aprendida” no final. Ela vai aparecer aqui.',
  'Try a shorter word, or remove a filter.': 'Tente uma palavra mais curta ou tire um filtro.',
  'No English voice is installed on this device.': 'Nenhuma voz em inglês está instalada neste aparelho.',
  'Show translation': 'Mostrar tradução', 'Hide translation': 'Esconder tradução',
  'That’s right.': 'Isso mesmo.', 'Not this one. Try another answer.': 'Não é esta. Tente outra resposta.',
  'Not this time. The right answer is marked.': 'Não foi desta vez. A resposta certa está marcada.', '{0} of {1} answered.': '{0} de {1} respondidas.', 'You got {0} of {1}.': 'Você acertou {0} de {1}.',
  'Hide exercise': 'Ocultar exercício', 'Show exercise': 'Mostrar exercício',
  'Open all topics': 'Abrir todos os tópicos', 'Close all topics': 'Fechar todos os tópicos',
  'Open all answers': 'Abrir todas as respostas', 'Close all answers': 'Fechar todas as respostas',
};
function tr(text, ...values) { return ((pt && PT[text]) || text).replace(/\{(\d)\}/g, (_, n) => values[n]); }
const plural = (n, one, many) => tr(n === 1 ? one : many, n);

$$('[data-lang]').forEach((link) => link.addEventListener('click', () => {
  store.set('em:lang', link.dataset.lang);
  // Keep the filters, the search and the section when the language changes.
  link.href = link.href.split(/[?#]/)[0] + location.search + location.hash;
}));

/* Settings: one state object drives every control on the page */
let settings = EM.read();

function syncControls() {
  $$('[data-setting]').forEach((input) => {
    const value = input.dataset.setting === 'motion' ? EM.motion(settings) : settings[input.dataset.setting];
    input.checked = input.value === value;
  });
  $$('[data-scale-value]').forEach((o) => { o.textContent = `${settings.scale}%`; });
  const at = EM.SCALES.indexOf(settings.scale);
  $$('[data-scale]').forEach((b) => {
    const step = Number(b.dataset.scale);
    b.disabled = step === 0 ? settings.scale === 100 : !EM.SCALES[at + step];
  });
  $$('[data-motion-note]').forEach((n) => { n.hidden = !(EM.motionQuery.matches && settings.motion === null); });
  const other = EM.theme(settings) === 'dark' ? 'light' : 'dark';
  $$('[data-theme-toggle]').forEach((b) => { b.title = tr(`Switch to ${other} mode`); b.setAttribute('aria-label', b.title); });
}

function update(patch, { save = true } = {}) {
  const before = document.documentElement.dataset.theme;
  settings = { ...settings, ...patch };
  const commit = () => { EM.apply(settings); syncControls(); };
  const themeChanges = EM.theme(settings) !== before;
  if (themeChanges && EM.motion(settings) === 'full' && document.startViewTransition) document.startViewTransition(commit);
  else commit();
  if (save && !store.set(EM.KEY, settings)) toast(tr('This browser is blocking storage, so settings will reset when you leave.'));
}

document.addEventListener('change', (e) => {
  const key = e.target.dataset?.setting;
  if (key) update({ [key]: e.target.value });
});
document.addEventListener('click', (e) => {
  const scale = e.target.closest('[data-scale]');
  if (scale) {
    const step = Number(scale.dataset.scale);
    update({ scale: step === 0 ? 100 : EM.SCALES[EM.SCALES.indexOf(settings.scale) + step] });
    // A disabled button drops focus, so hand it to a neighbor.
    if (scale.disabled) $('button:not(:disabled)', scale.parentElement).focus();
  }
  if (e.target.closest('[data-theme-toggle]')) update({ theme: EM.theme(settings) === 'dark' ? 'light' : 'dark' });
  if (e.target.closest('[data-reset-settings]')) {
    const previous = settings;
    update({ ...EM.defaults });
    toast(tr('Default settings restored.'), () => update(previous));
  }
});
[EM.darkQuery, EM.motionQuery].forEach((q) => q.addEventListener?.('change', () => update({}, { save: false })));
window.addEventListener('storage', (e) => { if (e.key === EM.KEY) { settings = EM.read(); update({}, { save: false }); } });
// Coming back with the browser's Back button can restore an older snapshot of the page.
window.addEventListener('pageshow', (e) => { if (e.persisted) { settings = EM.read(); update({}, { save: false }); paintProgress(); } });
syncControls();

/* Learned lessons, stored only in this browser */
const PROGRESS = 'em:learned';
const learned = () => { const v = store.get(PROGRESS, []); return new Set(Array.isArray(v) ? v : []); };

function paintProgress() {
  const done = learned();
  $$('[data-lesson]').forEach((item) => {
    const is = done.has(item.dataset.lesson);
    item.classList.toggle('is-learned', is);
    $('.done-flag', item).hidden = !is;
  });
  const button = $('[data-mark-learned]');
  if (button) {
    const is = done.has($('[data-lesson-page]').dataset.lessonPage);
    button.setAttribute('aria-pressed', is);
    $('span', button).textContent = tr(is ? 'Learned' : 'Mark as learned');
  }
  // Home: once a lesson is marked, point to the next one in the suggested order.
  const resume = $('[data-resume]');
  if (resume) {
    const next = $$('#start [data-lesson]').find((item) => !done.has(item.dataset.lesson));
    resume.hidden = !done.size || !next;
    if (!resume.hidden) { $('a', resume).href = $('a', next).href; $('a', resume).textContent = $('.path-title', next).textContent; }
  }
  document.dispatchEvent(new Event('progress'));
}
function saveProgress(set) {
  if (!store.set(PROGRESS, [...set])) toast(tr('This browser is blocking storage, so progress can’t be saved.'));
  paintProgress();
}
$('[data-mark-learned]')?.addEventListener('click', () => {
  const done = learned();
  const slug = $('[data-lesson-page]').dataset.lessonPage;
  const added = !done.delete(slug);
  if (added) done.add(slug);
  saveProgress(done);
  toast(tr(added ? 'Marked as learned.' : 'Moved back to not learned.'));
});
$$('[data-clear-progress]').forEach((b) => b.addEventListener('click', () => {
  const previous = learned();
  if (!previous.size) return toast(tr('You haven’t marked any lessons yet.'));
  saveProgress(new Set());
  toast(plural(previous.size, 'Cleared 1 learned lesson.', 'Cleared {0} learned lessons.'), () => saveProgress(previous));
}));
window.addEventListener('storage', (e) => { if (e.key === PROGRESS) paintProgress(); });
paintProgress();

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
    const script = el('script', { src: `${assets}assets/search-index${pt ? '.pt' : ''}.js?v=66a1d07351`, onload: prepare, onerror: () => { indexReady = undefined; reject(new Error('index')); } });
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

/* Library: filters, sorting and a shareable address */
const library = $('#library');
if (library) {
  const grid = $('#lib-grid');
  const cards = $$('.card', grid);
  const count = $('#lib-count');
  const empty = $('#lib-empty');
  const clear = $('#lib-clear');
  const FIELDS = ['q', 'category', 'level', 'progress', 'sort'];
  const LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
  const by = (key) => (a, b) => Number(a.dataset[key]) - Number(b.dataset[key]);
  const SORTS = {
    recommended: by('order'),
    title: (a, b) => a.dataset.title.localeCompare(b.dataset.title, document.documentElement.lang),
    level: (a, b) => LEVELS.indexOf(a.dataset.level) - LEVELS.indexOf(b.dataset.level) || by('order')(a, b),
    short: (a, b) => by('minutes')(a, b) || by('order')(a, b),
  };
  const read = () => Object.fromEntries(FIELDS.map((f) => [f, library.elements[f].value]));
  const write = (state) => FIELDS.forEach((f) => {
    const field = library.elements[f];
    const value = state[f] || '';
    if (field instanceof RadioNodeList) { field.value = value; if (field.value !== value) field.value = ''; }
    else if (field.tagName === 'SELECT') field.value = SORTS[value] ? value : 'recommended';
    else field.value = value;
  });

  const terms = $$('[data-term]', library);
  const counts = $$('.filter-category input', library).filter((r) => r.value).map((r) => [r.value, $('.filter-count', r.closest('label'))]);

  let run = 0;
  async function apply() {
    const turn = ++run;
    const state = read();
    let ranked = null;
    if (state.q.trim()) {
      const results = search(await loadIndex(), state.q);
      if (turn !== run) return; // a newer search has started
      ranked = new Map(results.map((l, i) => [l.s, i]));
    }
    const done = learned();
    const fits = cards.filter((c) => {
      const d = c.dataset;
      return (!ranked || ranked.has(d.lesson)) && (!state.level || d.level === state.level)
        && (!state.progress || done.has(d.lesson) === (state.progress === 'done'));
    });
    const shown = fits.filter((c) => !state.category || c.dataset.category === state.category);
    // Each category shows how many lessons it has for the current search.
    counts.forEach(([id, node]) => { node.textContent = fits.filter((c) => c.dataset.category === id).length; });
    terms.forEach((b) => b.setAttribute('aria-pressed', fold(b.textContent) === fold(state.q)));
    // A search with the default order shows the best match first.
    shown.sort(ranked && state.sort === 'recommended' ? (a, b) => ranked.get(a.dataset.lesson) - ranked.get(b.dataset.lesson) : SORTS[state.sort]);
    const visible = new Set(shown);
    cards.forEach((c) => { c.hidden = !visible.has(c); });
    grid.append(...shown);
    if (turn > 1 && document.documentElement.dataset.motion === 'full') { grid.classList.remove('refresh'); void grid.offsetWidth; grid.classList.add('refresh'); }

    const filtered = state.q.trim() || state.category || state.level || state.progress;
    const total = plural(shown.length, '1 lesson', '{0} lessons');
    count.textContent = state.q.trim() ? tr('{0} for “{1}”', total, state.q.trim()) : total;
    clear.disabled = !filtered;
    grid.hidden = !shown.length;
    empty.hidden = shown.length > 0;
    $('#lib-empty-hint').textContent = tr(state.progress === 'done' && !done.size
      ? 'Open a lesson and choose “Mark as learned” at the end. It will show up here.'
      : 'Try a shorter word, or remove a filter.');
    const params = new URLSearchParams(FIELDS.filter((f) => state[f].trim() && !(f === 'sort' && state[f] === 'recommended')).map((f) => [f, state[f].trim()]));
    try { history.replaceState(null, '', `${location.pathname}${params.size ? `?${params}` : ''}`); } catch { /* opened from disk */ }
  }
  const reset = () => { write({ sort: library.elements.sort.value }); apply(); library.elements.q.focus(); };
  library.addEventListener('submit', (e) => { e.preventDefault(); apply(); });
  library.addEventListener('input', (e) => { if (e.target.name === 'q') apply(); });
  library.addEventListener('change', (e) => { if (e.target.name !== 'q') apply(); });
  clear.addEventListener('click', reset);
  terms.forEach((b) => b.addEventListener('click', () => {
    const on = b.getAttribute('aria-pressed') === 'true';
    write({ q: on ? '' : b.textContent, sort: library.elements.sort.value });
    apply();
  }));
  $('[data-clear-filters]').addEventListener('click', reset);
  document.addEventListener('progress', () => apply());
  write(Object.fromEntries(new URLSearchParams(location.search)));
  // On phones the secondary filters fold away, unless one of them is already in use.
  const phone = matchMedia('(max-width: 44rem)');
  const more = $('.more-filters');
  const tuck = () => { more.open = !phone.matches || Boolean(read().level || read().progress); };
  phone.addEventListener?.('change', tuck);
  tuck();
  apply();
  $('.filter-category input:checked').closest('label').scrollIntoView({ block: 'nearest', inline: 'center' });
  scrollTo(0, 0);
}

/* Methods: search, one filter and a shareable address */
const methodForm = $('#methods');
if (methodForm) {
  const cards = $$('.card', methodForm);
  const { q, skill } = methodForm.elements;
  const clear = $('#met-clear');
  let run = 0;
  const apply = async () => {
    const turn = ++run;
    const query = q.value.trim();
    let ranked = null;
    if (query) {
      const index = (await loadIndex()).filter((l) => l.s.startsWith('methods/'));
      if (turn !== run) return; // a newer search has started
      ranked = search(index, query).map((l) => l.s.slice(8));
    }
    const shown = cards.filter((c) => (!ranked || ranked.includes(c.dataset.method)) && (!skill.value || c.dataset.skills.split(' ').includes(skill.value)));
    if (ranked) shown.sort((a, b) => ranked.indexOf(a.dataset.method) - ranked.indexOf(b.dataset.method));
    cards.forEach((c) => { c.hidden = !shown.includes(c); });
    const grid = $('#met-grid');
    grid.append(...shown);
    if (turn > 1 && document.documentElement.dataset.motion === 'full') { grid.classList.remove('refresh'); void grid.offsetWidth; grid.classList.add('refresh'); }
    grid.hidden = !shown.length;
    $('#met-empty').hidden = shown.length > 0;
    const total = plural(shown.length, '1 method', '{0} methods');
    $('#met-count').textContent = query ? tr('{0} for “{1}”', total, query) : total;
    clear.disabled = !query && !skill.value;
    const params = new URLSearchParams([['q', query], ['skill', skill.value]].filter(([, v]) => v));
    try { history.replaceState(null, '', `${location.pathname}${params.size ? `?${params}` : ''}`); } catch { /* opened from disk */ }
  };
  const reset = () => { q.value = ''; skill.value = ''; apply(); q.focus(); };
  methodForm.addEventListener('submit', (e) => { e.preventDefault(); apply(); });
  methodForm.addEventListener('input', (e) => { if (e.target === q) apply(); });
  methodForm.addEventListener('change', (e) => { if (e.target !== q) apply(); });
  clear.addEventListener('click', reset);
  $('[data-clear-methods]').addEventListener('click', reset);
  const params = new URLSearchParams(location.search);
  q.value = params.get('q') || '';
  if ([...skill].some((r) => r.value === params.get('skill'))) skill.value = params.get('skill');
  apply();
  const picked = $('input:checked', methodForm).closest('label');
  picked.parentElement.scrollLeft = picked.offsetLeft - 40;
}

/* Listen buttons, using the voices installed on the device */
if ('speechSynthesis' in window && 'SpeechSynthesisUtterance' in window) {
  const synth = window.speechSynthesis;
  const voice = () => {
    const voices = synth.getVoices().filter((v) => /^en/i.test(v.lang));
    return voices.find((v) => /^en[-_]US/i.test(v.lang) && v.default) || voices.find((v) => /^en[-_]US/i.test(v.lang)) || voices[0];
  };
  synth.getVoices(); // some browsers load the list only after the first request
  const speak = (text, button) => {
    const wasPlaying = button.classList.contains('is-speaking');
    synth.cancel();
    $$('.is-speaking').forEach((b) => b.classList.remove('is-speaking'));
    if (wasPlaying) return;
    const chosen = voice();
    if (!chosen) return toast(tr('No English voice is installed on this device.'));
    const line = new SpeechSynthesisUtterance(text);
    line.voice = chosen;
    line.lang = chosen.lang;
    line.rate = 0.95;
    const stop = () => button.classList.remove('is-speaking');
    line.onend = stop;
    line.onerror = stop;
    button.classList.add('is-speaking');
    synth.speak(line);
  };
  $$('[data-speak]').forEach((b) => { b.hidden = false; b.addEventListener('click', () => speak(b.dataset.speak, b)); });
  const benchListen = $('[data-bench-listen]');
  if (benchListen) {
    benchListen.hidden = false;
    benchListen.addEventListener('click', () => speak($('.bench-panel:not([hidden])').dataset.speakText, benchListen));
  }
  window.addEventListener('pagehide', () => synth.cancel());
}

/* Home: the rhythm bench */
const bench = $('.bench');
if (bench) {
  const setMode = (mode) => {
    bench.dataset.mode = mode;
    $$('[data-bench-mode]', bench).forEach((b) => b.setAttribute('aria-pressed', b.dataset.benchMode === mode));
  };
  $$('[data-bench-mode]', bench).forEach((b) => b.addEventListener('click', () => setMode(b.dataset.benchMode)));
  $$('[data-bench-pick]', bench).forEach((b) => b.addEventListener('click', () => {
    $$('[data-bench-pick]', bench).forEach((x) => x.setAttribute('aria-pressed', x === b));
    $$('.bench-panel', bench).forEach((p, i) => { p.hidden = String(i) !== b.dataset.benchPick; });
  }));
}

/* Translations that open on tap */
$$('.reveal').forEach((b) => b.addEventListener('click', () => {
  const open = b.parentElement.classList.toggle('is-open');
  b.setAttribute('aria-expanded', open);
  b.textContent = tr(open ? 'Hide translation' : 'Show translation');
}));

/* Quiz: try again until it's right */
$$('[data-quiz]').forEach((quiz) => {
  const result = $('.quiz-result', quiz);
  quiz.addEventListener('click', (e) => {
    const option = e.target.closest('.quiz-opt');
    if (!option) return;
    const right = option.dataset.correct === 'true';
    option.classList.add(right ? 'is-right' : 'is-wrong');
    option.disabled = true;
    if (right) {
      $$('.quiz-opt', quiz).forEach((o) => { o.disabled = true; });
      result.replaceChildren(el('p', { className: 'quiz-verdict', textContent: tr('That’s right.') }), $('template', quiz).content.cloneNode(true));
    } else {
      result.replaceChildren(el('p', { className: 'quiz-verdict', textContent: tr('Not this one. Try another answer.') }));
      $('.quiz-opt:not(:disabled)', quiz)?.focus();
    }
  });
});

/* Lesson: hide the exercises */
const hideCheck = $('[data-hide-check]');
if (hideCheck) {
  const body = $('#check-body');
  hideCheck.hidden = false;
  hideCheck.addEventListener('click', () => {
    body.hidden = !body.hidden;
    hideCheck.setAttribute('aria-expanded', !body.hidden);
    hideCheck.textContent = tr(body.hidden ? 'Show exercise' : 'Hide exercise');
  });
}

/* Lesson: complete the sentences. Nothing is stored, so a reload starts it over. */
$$('[data-drill]').forEach((drill) => {
  const questions = $$('.drill-q', drill);
  const again = $('[data-drill-again]', drill);
  const score = $('.drill-score', drill);
  const reset = () => {
    questions.forEach((q) => {
      delete q.dataset.done;
      $$('.quiz-opt', q).forEach((o) => { o.disabled = false; o.classList.remove('is-right', 'is-wrong'); });
      $('.drill-why', q).hidden = true;
      const gap = $('.gap', q);
      gap.classList.remove('is-filled');
      gap.replaceChildren(el('span', { className: 'sr-only', textContent: 'blank' }));
    });
    score.textContent = '';
    again.hidden = true;
  };
  drill.addEventListener('click', (e) => {
    const option = e.target.closest('.quiz-opt');
    if (!option) return;
    const q = option.closest('.drill-q');
    const right = option.dataset.correct === 'true';
    q.dataset.done = right;
    $$('.quiz-opt', q).forEach((o) => { o.disabled = true; if (o.dataset.correct === 'true') o.classList.add('is-right'); });
    if (!right) option.classList.add('is-wrong');
    const gap = $('.gap', q);
    gap.textContent = gap.dataset.answer;
    gap.classList.add('is-filled');
    $('.quiz-verdict', q).textContent = tr(right ? 'That’s right.' : 'Not this time. The right answer is marked.');
    $('.drill-why', q).hidden = false;
    const done = questions.filter((x) => x.dataset.done);
    if (done.length < questions.length) {
      score.textContent = `${$('.quiz-verdict', q).textContent} ${tr('{0} of {1} answered.', done.length, questions.length)}`;
      questions.find((x) => !x.dataset.done).querySelector('.quiz-opt').focus({ preventScroll: true });
    } else {
      score.textContent = tr('You got {0} of {1}.', done.filter((x) => x.dataset.done === 'true').length, questions.length);
      again.hidden = false;
      again.focus({ preventScroll: true });
    }
  });
  again.addEventListener('click', () => { reset(); $('.quiz-opt', drill).focus(); });
});

/* Coming back with the browser's Back button also starts every quiz over */
addEventListener('pageshow', (e) => { if (e.persisted && $('.quiz-opt:disabled')) location.reload(); });

/* Lesson: highlight the current section in the outline */
const outline = $$('.toc-wide a');
if (outline.length && 'IntersectionObserver' in window) {
  const links = new Map(outline.map((a) => [a.hash.slice(1), a]));
  const seen = new IntersectionObserver((entries) => {
    entries.filter((e) => e.isIntersecting).forEach((e) => {
      outline.forEach((a) => a.removeAttribute('aria-current'));
      links.get(e.target.id).setAttribute('aria-current', 'location');
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  links.forEach((_, id) => seen.observe(document.getElementById(id)));
}
$('.toc-narrow')?.addEventListener('click', (e) => { if (e.target.closest('a')) e.currentTarget.open = false; });

/* FAQ: open or close everything */
const faqToggle = $('[data-faq-toggle]');
if (faqToggle) {
  const all = $$('.faq-item');
  const sync = () => {
    const open = all.every((d) => d.open);
    faqToggle.setAttribute('aria-pressed', open);
    const topics = faqToggle.dataset.faqToggle === 'topics';
    faqToggle.textContent = tr(topics ? (open ? 'Close all topics' : 'Open all topics') : open ? 'Close all answers' : 'Open all answers');
  };
  faqToggle.addEventListener('click', () => { const open = !all.every((d) => d.open); all.forEach((d) => { d.open = open; }); });
  all.forEach((d) => d.addEventListener('toggle', sync));
  // A link to one topic opens it.
  const openLinked = () => { const linked = document.getElementById(location.hash.slice(1)); if (linked?.matches('.faq-item')) { linked.open = true; linked.scrollIntoView(); } };
  addEventListener('hashchange', openLinked);
  openLinked();
}

/* Sections settle into place once, only with full motion */
if ('IntersectionObserver' in window) {
  const reveal = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add('is-in'); reveal.unobserve(e.target); }
  }), { rootMargin: '0px 0px -8% 0px' });
  $$('[data-reveal]').forEach((s) => { s.classList.add('will-reveal'); reveal.observe(s); });
}

/* Summary: print, or save as PDF */
$$('[data-print]').forEach((b) => { b.hidden = false; b.addEventListener('click', () => print()); });

/* Curiosities: small experiments. Nothing is stored. */
/** Marks one answer. Tapping it again unmarks it, and tapping another one switches. Returns the marked button, if any. */
function pickAnswer(box, option) {
  const picked = option.getAttribute('aria-pressed') === 'true' ? null : option;
  $$('.quiz-opt', box).forEach((o) => { o.setAttribute('aria-pressed', o === picked); o.classList.remove('is-right', 'is-wrong'); });
  return picked;
}
/** Shows a result. Taking the class off and measuring first makes its animation start over. */
function replay(box, name, on = true) {
  box.classList.remove(name);
  void box.offsetWidth;
  box.classList.toggle(name, on);
}

const zibLab = $('[data-zib]');
if (zibLab) {
  zibLab.addEventListener('click', (e) => {
    const option = e.target.closest('.quiz-opt');
    if (!option) return;
    const picked = pickAnswer(zibLab, option);
    const right = picked?.dataset.correct === 'true';
    picked?.classList.add(right ? 'is-right' : 'is-wrong');
    $('.zib-again', zibLab).hidden = !picked || right;
    replay(zibLab, 'is-done', right);
  });
}

const inputLab = $('[data-input-lab]');
if (inputLab) {
  const range = $('input', inputLab);
  const notes = $$('[data-level]', inputLab);
  const show = () => {
    const known = Number(notes[range.value].dataset.level);
    $('[data-share-now]', inputLab).textContent = `${known}%`;
    range.setAttribute('aria-valuetext', `${known}%`);
    notes.forEach((n, i) => { n.hidden = String(i) !== range.value; });
    $$('.odd', inputLab).forEach((w) => {
      const strange = Number(w.dataset.share) <= 100 - known;
      w.classList.toggle('is-odd', strange);
      w.textContent = strange ? w.dataset.odd : w.dataset.word;
    });
  };
  range.addEventListener('input', show);
  show();
}

const guessLab = $('[data-guesses]');
if (guessLab) {
  const cards = $$('.guess', guessLab);
  const score = $('.guess-score', guessLab);
  const again = $('[data-guess-again]', guessLab);
  const paint = (card, picked) => {
    const right = picked?.dataset.guess === card.dataset.truth;
    card.dataset.done = picked ? right : '';
    $$('.quiz-opt', card).forEach((o) => o.classList.toggle('is-right', Boolean(picked) && o.dataset.guess === card.dataset.truth));
    if (picked && !right) picked.classList.add('is-wrong');
    replay(card, 'is-done', Boolean(picked));
    const done = cards.filter((c) => c.dataset.done);
    const all = done.length === cards.length;
    const hits = done.filter((c) => c.dataset.done === 'true').length;
    score.textContent = all ? tr('You got {0} of {1}.', hits, cards.length) : done.length ? tr('{0} of {1} answered.', done.length, cards.length) : '';
    again.hidden = !all;
  };
  guessLab.addEventListener('click', (e) => {
    const option = e.target.closest('[data-guess]');
    if (!option) return;
    const card = option.closest('.guess');
    paint(card, pickAnswer(card, option));
  });
  again.addEventListener('click', () => {
    cards.forEach((card) => {
      $$('.quiz-opt', card).forEach((o) => { o.setAttribute('aria-pressed', false); o.classList.remove('is-wrong'); });
      paint(card, null);
    });
    $('.quiz-opt', guessLab).focus();
  });
}

const stressLab = $('[data-stress-lab]');
if (stressLab) {
  const words = $$('button', stressLab);
  words.forEach((b) => b.addEventListener('click', () => {
    words.forEach((w) => w.setAttribute('aria-pressed', w === b));
    const meaning = $('.stress-meaning', stressLab);
    meaning.textContent = b.dataset.meaning;
    replay(meaning, 'is-new');
  }));
}

/* Which words to learn first: coverage chart and word families. Nothing is stored. */
const press = (buttons, chosen) => buttons.forEach((b) => b.setAttribute('aria-pressed', b === chosen));

const coverageLab = $('[data-coverage]');
if (coverageLab) {
  const picks = $$('[data-known]', coverageLab);
  const dots = $('.v-dots', coverageLab);
  picks.forEach((b) => b.addEventListener('click', () => {
    press(picks, b);
    [...dots.children].forEach((d, i) => d.classList.toggle('is-known', i < Number(b.dataset.known)));
    $('[data-coverage-now]', coverageLab).textContent = b.dataset.label;
    replay(dots, 'is-new');
  }));
}

const familyLab = $('[data-families]');
if (familyLab) {
  const bases = $$('[data-family]', familyLab);
  const show = (chosen) => {
    press(bases, chosen);
    $$('.v-family', familyLab).forEach((f) => { f.hidden = f.id !== `family-${chosen.dataset.family}`; });
  };
  bases.forEach((b) => b.addEventListener('click', () => { show(b); replay($(`#family-${b.dataset.family}`), 'is-new'); }));
  show(bases[0]);
}

})();
