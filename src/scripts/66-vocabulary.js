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
