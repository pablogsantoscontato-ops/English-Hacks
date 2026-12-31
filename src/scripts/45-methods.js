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
