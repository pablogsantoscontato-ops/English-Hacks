import { blocks, esc, inline, smart } from '../lib/markdown.mjs';
import { categoryTile, icon } from '../components/primitives.mjs';

/** One short video, used seven ways. Keeps the pillars from reading as separate subjects. */
const TOGETHER = {
  listening: 'You watch it once and get the main idea.',
  reading: 'You turn on the English captions and read the words you missed.',
  vocabulary: 'You save one phrase: *it’s totally worth it*.',
  grammar: 'You notice that `worth` is followed by *-ing*: *worth trying*.',
  pronunciation: 'You repeat the line with the speaker until the rhythm feels easy.',
  speaking: 'You tell a friend, or yourself out loud, what the video was about.',
  consistency: 'Tomorrow you do it again with another one.',
};
const links = (items, dir) => `<ul class="link-list">${items.map((x) => `<li><a href="${dir}/${x.slug}.html">${esc(smart(x.title))}</a></li>`).join('')}</ul>`;

const section = (p) => `<section class="pillar" id="${p.id}" aria-labelledby="${p.id}-title">
<header class="pillar-head">${categoryTile(p)}<h2 id="${p.id}-title">${esc(p.title)}</h2><p>${esc(smart(p.line))}</p></header>
<div class="pillar-body">
${p.sections.map((s) => `<div class="pillar-${s.id}"><h3>${s.name}</h3>${blocks(s.text)}</div>`).join('\n')}
<div class="pillar-links"><div><h3>Methods that help</h3>${links(p.methods, 'methods')}</div><div><h3>Lessons to start with</h3>${links(p.lessons, 'lessons')}${p.category ? `<a class="text-btn" href="library.html?category=${p.category}">See the whole category</a>` : ''}</div></div>
</div></section>`;

export function pillarsPage({ pillars }) {
  const body = `<div class="wrap page-top">
<header class="page-head"><h1>The Pillars of English Learning</h1><p class="lede">Fluency isn’t one skill. It’s several that support each other: what you hear helps you speak, and what you read gives you words to say.</p><p class="page-intro">These seven are a practical way to look at your English, not a formula or an official list. They overlap, and you don’t need to give them equal time. Use them to see what you already do well and what you need to practice more.</p><p class="page-new"><a href="index.html#where">New here? See where to start.</a></p></header>
<nav aria-label="Pillars"><ul class="cat-index">${pillars.map((p) => `<li><a href="#${p.id}">${categoryTile(p)}<span class="cat-text"><span class="cat-name">${esc(p.title)}</span><span class="cat-blurb">${esc(smart(p.line))}</span></span></a></li>`).join('')}</ul></nav>
</div>
<div class="wrap pillars">${pillars.map(section).join('\n')}</div>
<section class="section section-tint"><div class="wrap honesty">
<div class="section-head"><h2>How they work together</h2><p>You rarely train just one. Here’s what can happen with a single three-minute video. You don’t have to do all of it every time.</p></div>
<dl class="together">${Object.entries(TOGETHER).map(([id, text]) => { const p = pillars.find((x) => x.id === id); return `<div><dt>${categoryTile(p)}${esc(p.title)}</dt><dd>${inline(text)}</dd></div>`; }).join('')}</dl>
</div></section>
<section class="section wrap"><div class="section-head"><h2>Where should you begin?</h2><p>Choose the pillar where you have the most trouble today and pick one method for it. Keep practicing the others a little. In a month, check again which one needs attention.</p></div><div class="button-row"><a class="btn btn-primary" href="methods.html">Choose a method</a><a class="btn btn-quiet" href="lessons/weekly-plan.html">Build a study week</a></div></section>`;
  return {
    path: 'pillars.html', active: 'pillars', title: 'The Pillars of English Learning', bodyClass: 'page-pillars', body,
    description: 'The seven areas of English, from listening to consistency: what each one is, why it matters and how to improve it.',
  };
}
