/* Curiosities: small experiments. Nothing is stored. */
const zibLab = $('[data-zib]');
if (zibLab) {
  zibLab.addEventListener('click', (e) => {
    const option = e.target.closest('.quiz-opt');
    if (!option) return;
    const right = option.dataset.correct === 'true';
    option.classList.add(right ? 'is-right' : 'is-wrong');
    option.disabled = true;
    $('.zib-again', zibLab).hidden = right;
    if (right) {
      $$('.quiz-opt', zibLab).forEach((o) => { o.disabled = true; });
      zibLab.classList.add('is-done');
    } else $('.quiz-opt:not(:disabled)', zibLab).focus();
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
  guessLab.addEventListener('click', (e) => {
    const option = e.target.closest('[data-guess]');
    if (!option) return;
    const card = option.closest('.guess');
    const right = option.dataset.guess === card.dataset.truth;
    card.dataset.done = right;
    $$('.quiz-opt', card).forEach((o) => { o.disabled = true; o.classList.toggle('is-right', o.dataset.guess === card.dataset.truth); });
    if (!right) option.classList.add('is-wrong');
    $('.guess-why', card).focus({ preventScroll: true });
    const done = cards.filter((c) => c.dataset.done);
    const all = done.length === cards.length;
    score.textContent = all ? tr('You got {0} of {1}.', done.filter((c) => c.dataset.done === 'true').length, cards.length) : tr('{0} of {1} answered.', done.length, cards.length);
    again.hidden = !all;
  });
  again.addEventListener('click', () => {
    cards.forEach((c) => { delete c.dataset.done; $$('.quiz-opt', c).forEach((o) => { o.disabled = false; o.classList.remove('is-right', 'is-wrong'); }); });
    score.textContent = '';
    again.hidden = true;
    $('.quiz-opt', guessLab).focus();
  });
}

const stressLab = $('[data-stress-lab]');
if (stressLab) {
  const words = $$('button', stressLab);
  words.forEach((b) => b.addEventListener('click', () => {
    words.forEach((w) => w.setAttribute('aria-pressed', w === b));
    $('.stress-meaning', stressLab).textContent = b.dataset.meaning;
  }));
}
