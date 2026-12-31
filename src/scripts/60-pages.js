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
