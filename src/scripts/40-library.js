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
