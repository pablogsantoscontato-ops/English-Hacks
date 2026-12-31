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
