import { nav, site } from '../config.mjs';
import { esc, smart } from '../lib/markdown.mjs';
import { icon, logo, mark } from './primitives.mjs';
import { settingsPanel } from './settings-panel.mjs';

const navLinks = (root, active) =>
  nav.map((n) => `<a href="${root}${n.href}"${n.id === active ? ' aria-current="page"' : ''}>${n.label}</a>`).join('');

const themeToggle = (cls = 'icon-btn') =>
  `<button type="button" class="${cls} theme-toggle" data-theme-toggle aria-label="Switch theme" title="Switch theme">${icon('moon', 'i-moon')}${icon('sun', 'i-sun')}</button>`;

/** PT/EN: a plain link to the same page in the other language, so it works without JavaScript too. */
const languages = (counterpart, pt) => `<div class="lang" role="group" aria-label="Language">
${[['en', 'EN', 'English', 'Read this page in English'], ['pt-BR', 'PT', 'Português', 'Ler esta página em português']].map(([code, short, name, action]) => ((code === 'en') !== pt
    ? `<span class="lang-now" lang="${code}" aria-current="true"><span aria-hidden="true">${short}</span><span class="sr-only">${name}</span></span>`
    : `<a href="${counterpart}" lang="${code}" hreflang="${code}" data-lang="${pt ? 'en' : 'pt'}" aria-label="${short}: ${action}" title="${action}">${short}</a>`)).join('')}
</div>`;

const header = (root, active, switcher) => `<header class="site-header"><div class="wrap header-row">
${logo(root)}
<nav class="main-nav" aria-label="Main">${navLinks(root, active)}</nav>
<div class="header-tools">
${switcher}
<button type="button" class="search-trigger" data-open="search-dialog" aria-label="Search the site" title="Search the site" aria-keyshortcuts="/">${icon('search')}<span>Search the site</span><kbd aria-hidden="true">/</kbd></button>
${themeToggle('icon-btn only-wide')}
<a class="icon-btn only-wide" href="${root}settings.html" data-open="settings-dialog" aria-label="Settings" title="Settings"${active === 'settings' ? ' aria-current="page"' : ''}>${icon('settings-2')}</a>
<button type="button" class="icon-btn only-narrow" data-open="menu-dialog" aria-label="Open menu" title="Open menu">${icon('menu')}</button>
</div></div></header>`;

const closeButton = (label) => `<button type="button" class="icon-btn" data-close aria-label="${label}">${icon('x')}</button>`;

const dialogs = (root, active) => `
<dialog class="dialog dialog-search" id="search-dialog" aria-label="Search the site">
<div class="search-head">${icon('search')}<input type="search" id="quick-search" placeholder="Try “get”, “listening” or “saudade”" aria-label="Search the site" autocomplete="off" spellcheck="false" role="combobox" aria-expanded="false" aria-controls="quick-results" aria-autocomplete="list">${closeButton('Close search')}</div>
<div class="search-status" id="quick-status" role="status"></div>
<div class="quick-results" id="quick-results" role="listbox" aria-label="Results"></div>
</dialog>
<dialog class="dialog dialog-menu" id="menu-dialog" aria-label="Menu">
<div class="dialog-head">${logo(root)}${closeButton('Close menu')}</div>
<nav class="menu-nav" aria-label="Menu"><a href="${root}index.html"${active === 'home' ? ' aria-current="page"' : ''}>Home</a>${navLinks(root, active)}<a href="${root}settings.html"${active === 'settings' ? ' aria-current="page"' : ''}>Settings</a></nav>
<div class="menu-foot"><span>Theme</span>${themeToggle()}</div>
</dialog>
${active === 'settings' ? '' : `<dialog class="dialog dialog-settings" id="settings-dialog" aria-labelledby="settings-dialog-title">
<div class="dialog-head"><h2 id="settings-dialog-title">Settings</h2>${closeButton('Close settings')}</div>
<div class="dialog-scroll">${settingsPanel('quick', 'h3')}</div>
</dialog>`}
<div class="toast" id="toast" role="status" aria-live="polite"></div>`;

const footer = (root) => `<footer class="site-footer"><div class="wrap footer-grid">
<div class="footer-brand">${mark()}<p>${site.name} is a free library for people who want to use English, not just study it.</p></div>
<nav aria-label="Footer"><a href="${root}library.html">Library</a><a href="${root}pillars.html">Pillars</a><a href="${root}methods.html">Methods</a><a href="${root}plan.html">Plan</a><a href="${root}after-b1.html">After B1</a><a href="${root}summary.html">Summary</a><a href="${root}about.html">About</a><a href="${root}faq.html">FAQ</a><a href="${root}settings.html">Settings</a><a href="${root}terms.html">Terms and privacy</a></nav>
<p class="footer-credit">Created by Pablo Gonçalves Santos<br>Developed with the assistance of Claude.</p>
<a class="to-top" href="#top">${icon('arrow-up')}Back to top</a>
</div></footer>`;

/**
 * @param {object} p page: { path, title, description, active, body, jsonLd, bodyClass, scripts, noindex }
 * @param {string} boot inline script that applies saved settings before first paint
 */
export function layout(p, boot, { pt = false } = {}) {
  const root = '../'.repeat(p.path.split('/').length - 1);
  // The Portuguese site is a copy of the tree under pt/. Both share one assets folder.
  const assets = pt ? `../${root}` : root;
  const base = pt ? `${site.url}pt/` : site.url;
  const at = p.path === 'index.html' ? '' : p.path;
  const title = p.active === 'home' ? `${site.name}: ${site.tagline.replace(/\.$/, '')}` : `${smart(p.title)} | ${site.name}`;
  const canonical = base + at;
  const meta = (attr, key, val) => `<meta ${attr}="${key}" content="${esc(val)}">`;
  return `<!doctype html>
<html lang="${pt ? 'pt-BR' : 'en'}" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>${boot}</script>
${p.head || ''}
<title>${esc(title)}</title>
${meta('name', 'description', smart(p.description))}
${p.noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${canonical}">
<link rel="alternate" hreflang="en" href="${site.url}${at}">
<link rel="alternate" hreflang="pt-BR" href="${site.url}pt/${at}">
<link rel="alternate" hreflang="x-default" href="${site.url}${at}">
${meta('property', 'og:type', p.ogType || 'website')}
${meta('property', 'og:site_name', site.name)}
${meta('property', 'og:title', title)}
${meta('property', 'og:description', smart(p.description))}
${meta('property', 'og:url', canonical)}
${meta('property', 'og:image', `${site.url}assets/og.png`)}
${meta('name', 'twitter:card', 'summary_large_image')}`}
<meta name="theme-color" content="#f7f9fc">
<link rel="icon" href="${assets}assets/favicon.svg" type="image/svg+xml">
<link rel="preload" href="${assets}assets/fonts/public-sans-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${assets}assets/site.css">
${p.jsonLd ? `<script type="application/ld+json">${JSON.stringify(p.jsonLd).replace(/</g, '\\u003c')}</script>` : ''}
</head>
<body id="top" class="${p.bodyClass || ''}" data-root="${root}" data-assets="${assets}">
<a class="skip-link" href="#main">Skip to content</a>
${header(root, p.active, languages(pt ? `${assets}${p.path}` : `${root}pt/${p.path}`, pt))}
<main id="main" tabindex="-1">${p.body}</main>
${footer(root)}
${dialogs(root, p.active)}
${(p.scripts || []).map((s) => `<script src="${assets}assets/${pt ? s.replace('.js', '.pt.js') : s}" defer></script>\n`).join('')}<script src="${assets}assets/site.js" defer></script>
</body>
</html>
`;
}
