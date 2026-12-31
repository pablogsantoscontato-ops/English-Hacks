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
