/** The whole site on one page. Everything but the short list and the week comes from the lessons, methods and pillars. */
import { categories, site } from '../config.mjs';
import { esc, inline, smart } from '../lib/markdown.mjs';
import { categoryTile, icon, mark, specimen } from '../components/primitives.mjs';

const ESSENTIALS = [
  ['Understand messages first.', 'Listen to and read things you can mostly follow.', 'lessons/comprehensible-input.html'],
  ['Learn phrases, not single words.', 'You learn the grammar and the preposition at the same time.', 'lessons/learn-phrases.html'],
  ['Go from the idea to English.', 'Translate only when you get stuck, not every sentence.', 'lessons/stop-translating.html'],
  ['Listen for the rhythm.', 'Important words are said slowly and clearly. Small words are said fast and weakly.', 'lessons/sentence-stress.html'],
  ['Speak before you feel ready.', 'A little every day, even alone.', 'lessons/stop-freezing.html'],
  ['Test yourself, wait, test again.', 'Rereading makes things look familiar, but it doesn’t help you remember much.', 'lessons/spaced-review.html'],
  ['Come back tomorrow.', 'A little every day works better than a lot once in a while.', 'lessons/consistency.html'],
];

const WEEK = [
  ['Monday to Friday', '15 minutes of listening or reading and 10 of review.'],
  ['Tuesday and Thursday', 'Replace the review with ten minutes of speaking.'],
  ['Saturday', 'One lesson, then five sentences of your own using what you learned.'],
  ['Sunday', 'A movie or an episode, just for fun.'],
];

/** What a good week always has */
const MUST = [
  ['Listening you can follow', 'Every day, even for ten minutes.', 'methods/comprehensible-input.html'],
  ['Something easy to read', 'You see the same words again and again.', 'methods/extensive-reading.html'],
  ['Review with days in between', 'Anki or any flashcard app schedules the reviews for you.', 'lessons/spaced-review.html'],
  ['Your own voice', 'Out loud, even with nobody around.', 'methods/self-talk.html'],
  ['Someone to talk to', 'Once a week, if you can.', 'methods/conversation-practice.html'],
];

/** What feels like studying, and what moves you forward */
const MOVES = [
  ['Rereading your notes', 'Closing the notes and trying to remember'],
  ['Collecting rare words', 'Learning the most common words inside phrases'],
  ['Listening to what you can’t follow', 'Listening to what you mostly understand'],
  ['Changing apps every week', 'Keeping one simple routine for months'],
  ['Waiting until you feel ready', 'Speaking now and fixing one mistake at a time'],
];

/** Chosen by the size of the evidence each method page already cites */
const STRONGEST = [
  ['spaced-repetition', '48 experiments: a medium-to-large effect on memory.'],
  ['retrieval-practice', 'A week later, people who tried to write a text from memory remembered far more than people who reread it.'],
  ['captioned-video', '18 studies: a large effect on listening and vocabulary.'],
  ['extensive-reading', '34 studies: people who read a lot improved more in reading.'],
  ['pronunciation-training', '86 reports: a large effect overall, stronger when students were corrected.'],
  ['many-voices', '32 studies: it helps you tell similar sounds apart, and the improvement lasts.'],
];

const lessonRow = (l) => `<li data-lesson="${l.slug}"><h3><a href="lessons/${l.slug}.html">${esc(smart(l.title))}</a><span class="done-flag" hidden>${icon('circle-check')}<span class="sr-only">Learned</span></span></h3><p>${inline(l.remember)}</p>${specimen(l)}</li>`;
const head = (tile, name, intro, extra = '') => `<header class="digest-head">${tile}<div><h2>${name}</h2>${intro ? `<p>${intro}</p>` : ''}</div>${extra}</header>`;

export function summaryPage({ lang = 0, lessons, methods, methodBySlug, pillars }) {
  const of = (c) => lessons.filter((l) => l.category === c.id);
  const parts = [
    ['must', 'What every study week needs', `${head('', 'What every study week needs', 'If your week has these five, you’re on the right track.')}<ul class="digest-must">${MUST.map(([a, b, href]) => `<li>${icon('check')}<div><a href="${href}">${a}</a><p>${b}</p></div></li>`).join('')}</ul>`],
    ['moves', 'What really helps your English', `${head('', 'What really helps your English', 'Some habits feel like studying but don’t help much. See what to replace each one with.')}<div class="digest-moves" role="table" aria-label="What really helps your English"><div role="row"><span role="columnheader">Helps little</span><span role="columnheader">Helps a lot</span></div>${MOVES.map(([a, b]) => `<div role="row"><span role="cell">${a}</span><span role="cell">${icon('arrow-right')}<span>${b}</span></span></div>`).join('')}</div>`],
    ['strongest', 'The strongest methods', `${head('', 'The strongest methods', 'The ones with the best research behind them here. They work best together, and you still need to talk with people.')}<ol class="digest-strong">${STRONGEST.map(([slug, why]) => { const m = methodBySlug.get(slug); return `<li><h3><a href="methods/${slug}.html">${esc(smart(m.title))}</a></h3><p>${esc(smart(m.line))}</p><p class="digest-proof">${why}</p></li>`; }).join('')}</ol>`],
    ['pillars', 'The seven pillars', `<ul class="digest-pillars"><li class="digest-lead"><h2>The seven pillars</h2><p>The areas that make up your English. They help each other, and you don’t need to give them equal time.</p></li>${pillars.map((p) => `<li>${categoryTile(p)}<div><a href="pillars.html#${p.id}">${esc(p.title)}</a><p>${esc(smart(p.line))}</p></div></li>`).join('')}</ul>`],
    ...categories.map((c) => [c.id, esc(c.name), `${head(categoryTile(c), esc(c.name), esc(c.blurb), `<a class="digest-count" href="library.html?category=${c.id}">${of(c).length} lessons</a>`)}<ul class="digest-list">${of(c).map(lessonRow).join('')}</ul>`]),
    ['study', 'Ways to study', `${head('', 'Ways to study', 'Choose one, use it for two weeks, then add another.')}<ul class="digest-methods">${methods.map((m) => `<li><a href="methods/${m.slug}.html">${esc(smart(m.title))}</a><p>${esc(smart(m.line))}</p><small>${esc(smart(m.time))}</small></li>`).join('')}</ul>`],
    ['week', 'A simple week', `${head('', 'A simple week', 'About 25 minutes a day. You can change the minutes, but keep a little of each activity.', '<a class="digest-count" href="lessons/weekly-plan.html">Build your own week</a>')}<dl class="digest-week">${WEEK.map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>`],
  ];
  const toc = `<ol>${parts.map(([id, name]) => `<li><a href="#${id}">${name}</a></li>`).join('')}</ol>`;
  const body = `<div class="wrap page-top">
<div class="digest-hero"><p class="cover-brand print-only">${mark()}English Mastery</p><div class="cover-art print-only">${mark()}</div><header class="page-head"><h1><span class="screen-only">The whole site on one page</span><span class="print-only">Your quick guide to English</span></h1><p class="lede print-only">The main point of ${lessons.length} lessons, ${methods.length} methods and seven pillars, to read, look up and review whenever you like.</p><p class="lede screen-only">The main point of all ${lessons.length} lessons, the ${methods.length} methods and the seven pillars, in order. Read it through, or come back when you need a reminder. Each title opens the full explanation.</p><div class="button-row"><a class="btn btn-primary" href="${lang ? '../' : ''}assets/${lang ? 'english-mastery-resumo.pdf' : 'english-mastery-summary.pdf'}" download data-pdf>${icon('download')}Download the PDF</a><button type="button" class="btn btn-quiet" data-print hidden>${icon('printer')}Print</button></div></header>
<section id="essentials"><h2>What to always put first</h2><ol class="digest-top">${ESSENTIALS.map(([a, b, href]) => `<li><a href="${href}">${esc(smart(a))}</a><span>${esc(smart(b))}</span></li>`).join('')}</ol></section>
<p class="cover-credit print-only">Created by Pablo Gonçalves Santos<br>Developed with the assistance of Claude.</p></div>
</div>
<div class="wrap lesson-grid digest-grid">
<aside class="toc"><nav aria-label="On this page" class="toc-wide"><p class="toc-title">On this page</p>${toc}</nav><details class="toc-narrow"><summary>On this page${icon('chevron-down')}</summary><nav aria-label="On this page, compact">${toc}</nav></details></aside>
<div class="digest">${parts.map(([id, , html]) => `<section id="${id}">${html}</section>`).join('\n')}
<div class="print-end print-only"><h2>Keep going on the site</h2><p>Every lesson has examples with audio, a quick test and more practice. It’s free and there’s nothing to sign up for.</p><p><a lang="en" href="${site.url}${lang ? 'pt/' : ''}">${site.url.replace('https://', '')}</a></p></div></div>
</div>`;
  return {
    path: 'summary.html', active: 'summary', title: 'Summary', bodyClass: 'page-summary', body,
    description: 'The whole site on one page: the main point of every lesson, the learning methods, the seven pillars and a simple study week.',
  };
}
