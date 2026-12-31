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
