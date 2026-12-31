/** The whole site on one page. Everything but the short list and the week comes from the lessons, methods and pillars. */
import { categories } from '../config.mjs';
import { esc, inline, smart } from '../lib/markdown.mjs';
import { categoryTile, icon, specimen } from '../components/primitives.mjs';

const ESSENTIALS = [
  ['Understand messages first.', 'Listen to and read things you can mostly follow.', 'lessons/comprehensible-input.html'],
  ['Learn phrases, not single words.', 'The grammar and the preposition come along.', 'lessons/learn-phrases.html'],
  ['Go from the idea to English.', 'Use translation as support, not as the road.', 'lessons/stop-translating.html'],
  ['Listen for the rhythm.', 'English stretches strong words and squeezes the rest.', 'lessons/sentence-stress.html'],
  ['Speak before you feel ready.', 'A little every day, even alone.', 'lessons/stop-freezing.html'],
  ['Test yourself, wait, test again.', 'Rereading only makes things look familiar.', 'lessons/spaced-review.html'],
  ['Come back tomorrow.', 'Short and daily beats long and rare.', 'lessons/consistency.html'],
];

const WEEK = [
  ['Monday to Friday', '15 minutes of listening or reading and 10 of review.'],
  ['Tuesday and Thursday', 'Trade the review for speaking.'],
  ['Saturday', 'One focused lesson, then five sentences of your own with it.'],
  ['Sunday', 'A movie or an episode, just for fun.'],
];

const lessonRow = (l) => `<li data-lesson="${l.slug}"><div><h3><a href="lessons/${l.slug}.html">${esc(smart(l.title))}</a><span class="done-flag" hidden>${icon('circle-check')}<span class="sr-only">Learned</span></span></h3><p>${inline(l.remember)}</p></div>${specimen(l)}</li>`;
const section = (id, name, body, intro = '') => `<section id="${id}"><h2>${name}</h2>${intro && `<p class="digest-intro">${intro}</p>`}${body}</section>`;

export function summaryPage({ lessons, methods, pillars }) {
  const parts = [
    ['essentials', 'If you only remember seven things', `<ol class="digest-top">${ESSENTIALS.map(([a, b, href]) => `<li><a href="${href}">${esc(smart(a))}</a> <span>${esc(smart(b))}</span></li>`).join('')}</ol>`],
    ['pillars', 'The seven pillars', `<dl class="together">${pillars.map((p) => `<div><dt>${categoryTile(p)}<a href="pillars.html#${p.id}">${esc(p.title)}</a></dt><dd>${esc(smart(p.line))}</dd></div>`).join('')}</dl>`, 'What holds your English up. They work together, and you don’t need to give them equal time.'],
    ...categories.map((c) => [c.id, esc(c.name), `<ul class="digest-list">${lessons.filter((l) => l.category === c.id).map(lessonRow).join('')}</ul>`, esc(c.blurb)]),
    ['study', 'Ways to study', `<dl class="together digest-methods">${methods.map((m) => `<div><dt><a href="methods/${m.slug}.html">${esc(smart(m.title))}</a></dt><dd>${esc(smart(m.line))}<small>${esc(smart(m.time))}</small></dd></div>`).join('')}</dl>`, 'Choose one, use it for two weeks, then add another.'],
    ['week', 'A simple week', `<dl class="together">${WEEK.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl><p class="digest-more"><a href="lessons/weekly-plan.html">Build your own week</a></p>`, 'About 25 minutes a day. Change the amounts and keep the mix.'],
  ];
  const toc = `<ol>${parts.map(([id, name]) => `<li><a href="#${id}">${name}</a></li>`).join('')}</ol>`;
  const body = `<div class="wrap page-top">
<header class="page-head"><h1>The whole site on one page</h1><p class="lede">The main point of all ${lessons.length} lessons, the ${methods.length} methods and the seven pillars, in order. Read it through, or come back when you need a reminder. Each title opens the full explanation.</p><div class="button-row"><button type="button" class="btn btn-quiet" data-print hidden>${icon('printer')}Print or save as PDF</button></div></header>
</div>
<div class="wrap lesson-grid digest-grid">
<aside class="toc"><nav aria-label="On this page" class="toc-wide"><p class="toc-title">On this page</p>${toc}</nav><details class="toc-narrow"><summary>On this page${icon('chevron-down')}</summary><nav aria-label="On this page, compact">${toc}</nav></details></aside>
<div class="digest">${parts.map(([id, name, html, intro]) => section(id, name, html, intro)).join('\n')}</div>
</div>`;
  return {
    path: 'summary.html', active: 'summary', title: 'Summary', bodyClass: 'page-summary', body,
    description: 'The whole site on one page: the main point of every lesson, the learning methods, the seven pillars and a simple study week.',
  };
}
