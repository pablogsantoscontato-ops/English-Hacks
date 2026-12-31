/** Smallest building blocks: icons, logo, stress-weighted text. */
import { readFileSync } from 'node:fs';
import { esc, smart, inline, plain } from '../lib/markdown.mjs';
import { site, specimenLabels } from '../config.mjs';

const cache = new Map();
export function icon(name, cls = '') {
  if (!cache.has(name)) cache.set(name, readFileSync(new URL(`../icons/${name}.svg`, import.meta.url), 'utf8').trim());
  return `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${cache.get(name)}</svg>`;
}

/** The mark is the stress pattern of the name itself: ENG-lish MAS-te-ry. */
export const mark = () =>
  `<svg class="mark" viewBox="0 0 46 16" aria-hidden="true" focusable="false"><circle cx="6" cy="8" r="6"/><circle cx="16" cy="8" r="2.5"/><circle class="mark-hot" cx="27" cy="8" r="6"/><circle cx="37" cy="8" r="2.5"/><circle cx="43.5" cy="8" r="2.5"/></svg>`;

export const logo = (root) =>
  `<a class="logo" href="${root}index.html" aria-label="${site.name}, home">${mark()}<span>${site.name}</span></a>`;

/** "[Eng]lish" gives the bracketed syllable the wide, heavy cut of the typeface. */
export const stress = (text) =>
  esc(smart(text)).split(/(\[[^\]]+\])/).filter(Boolean)
    .map((p) => (p[0] === '[' ? `<span class="st-s">${p.slice(1, -1)}</span>` : `<span class="st-r">${p}</span>`)).join('');

export const stressHeading = (tag, text, cls = '') =>
  `<${tag} class="stress ${cls}" aria-label="${esc(smart(text.replace(/[[\]]/g, '')))}"><span aria-hidden="true">${stress(text)}</span></${tag}>`;

export const categoryTile = (cat) => `<span class="tile">${icon(cat.icon)}</span>`;

export const speakButton = (text) =>
  `<button class="speak" type="button" data-speak="${esc(plain(text))}" aria-label="Listen: ${esc(plain(text))}" hidden>${icon('volume-2')}</button>`;

/** English examples are marked, so that screen readers switch voice on the Portuguese pages. */
export const english = (is = true) => (is ? ' lang="en"' : '');

export function specimen(lesson, cls = '') {
  const own = lesson.translated;
  const mark = (key) => english(lesson.kind !== 'idea' || (own && !own[key]));
  const [a, b] = specimenLabels[lesson.kind];
  return `<dl class="specimen specimen-${lesson.kind} ${cls}">
<div class="sp-before"><dt>${a}</dt><dd${mark('before')}>${inline(lesson.before)}</dd></div>
<div class="sp-after"><dt>${b}</dt><dd${mark('after')}>${inline(lesson.after)}</dd></div>
</dl>`;
}
