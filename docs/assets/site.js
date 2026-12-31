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
  d.addEventListener('click', (e) => { if (e.target === d || e.target.closest('[data-close]')) d.close(); });
  d.addEventListener('close', () => document.body.append($('#toast')));
});
const wide = matchMedia('(min-width: 72rem)');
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
    const shown = cards.filter((c) => {
      const d = c.dataset;
      return (!ranked || ranked.has(d.lesson)) && (!state.category || d.category === state.category) && (!state.level || d.level === state.level)
        && (!state.progress || done.has(d.lesson) === (state.progress === 'done'));
    });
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
    faqToggle.textContent = tr(open ? 'Close all answers' : 'Open all answers');
  };
  faqToggle.addEventListener('click', () => { const open = !all.every((d) => d.open); all.forEach((d) => { d.open = open; }); });
  all.forEach((d) => d.addEventListener('toggle', sync));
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

})();
