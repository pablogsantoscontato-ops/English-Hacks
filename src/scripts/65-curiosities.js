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
