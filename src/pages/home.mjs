import { categories, claimTypes, homeMethods, popular, rhythmSentences, site, startPath } from '../config.mjs';
import { esc, inline, smart } from '../lib/markdown.mjs';
import { categoryTile, icon, stressHeading } from '../components/primitives.mjs';
import { lessonCard } from '../components/lesson-card.mjs';
import { methodCard } from '../components/method-card.mjs';

const token = ([paper, loud, strong], i, joins) =>
  `<span class="tok${strong ? ' tok-strong' : ''}${joins.includes(i) ? ' tok-join' : ''}"><span class="tok-paper">${esc(paper)} </span><span class="tok-loud">${esc(loud)} </span></span>`;

function rhythmDemo() {
  const panels = rhythmSentences.map((s, i) => {
    const written = s.tokens.map((t) => t[0]).join(' ');
    return `<div class="bench-panel" id="bench-${i}"${i ? ' hidden' : ''} data-speak-text="${esc(written)}">
<p class="bench-line" lang="en">${s.tokens.map((t, n) => token(t, n, s.joins)).join('<wbr>')}</p>
<p class="bench-note"><span>${esc(s.note)}</span> <a href="lessons/${s.lesson}.html">See how it works</a></p>
</div>`;
  }).join('');
  return `<section class="bench" data-mode="paper" aria-label="Hear the rhythm of a sentence">
<div class="bench-bar">
<div class="bench-switch" role="group" aria-label="Sentence view"><button type="button" aria-pressed="true" data-bench-mode="paper">On paper</button><button type="button" aria-pressed="false" data-bench-mode="loud">Out loud</button></div>
<button type="button" class="bench-listen" data-bench-listen hidden>${icon('volume-2')}<span>Listen</span></button>
</div>
<div class="bench-stage" aria-live="polite">${panels}</div>
<div class="bench-picks" role="group" aria-label="Choose a sentence">${rhythmSentences.map((s, i) => `<button type="button" aria-pressed="${!i}" data-bench-pick="${i}">${s.label}</button>`).join('')}</div>
</section>`;
}

/** Someone who chose Portuguese gets it back when they return to the site's address. The EN link clears the choice. */
const returnToPortuguese = `<script>try{if(localStorage.getItem('em:lang')==='"pt"'&&document.documentElement.lang==='en'&&document.referrer.indexOf(location.origin)!==0)location.replace('pt/index.html'+location.search+location.hash)}catch(e){}</script>`;

export function homePage({ lang = 0, lessons, bySlug, methods, methodBySlug }) {
  const path = startPath.map((slug) => bySlug.get(slug));
  const count = (id) => lessons.filter((l) => l.category === id).length;
  const body = `
<section class="hero wrap">
${stressHeading('h1', '[Learn] the [Eng]lish [peo]ple [ac]tually [speak].', 'hero-title')}
<div class="hero-grid">
<div class="hero-copy">
<p class="lede">English squeezes some words and stretches others. It has favorite phrases, quiet rules and shortcuts nobody writes on the board. We explain them clearly, one short lesson at a time.</p>
<div class="button-row"><a class="btn btn-primary" href="library.html">Explore the library</a><a class="btn btn-quiet" href="#where">See where to start</a></div>
<p class="hero-fine">${lessons.length} lessons, free, no account needed.</p>
</div>
${rhythmDemo()}
</div>
</section>

<section class="section wrap" id="where" data-reveal>
<div class="section-head"><h2>Where are you now?</h2><p>Choose the option that sounds like you. You can change it whenever you like.</p></div>
<ul class="where">
<li><h3>I’m starting out</h3><p>Learn the base first. Start with these two, and look up the rest when you need it.</p><div class="where-links"><a href="lessons/verb-to-be.html">The verb <span lang="en">to be</span></a><a href="lessons/statements-and-questions.html">Statements, questions and negatives</a><a href="grammar.html">Essential grammar for conversation</a></div></li>
<li><h3>I know the basics</h3><p>Improve how you study and how you sound, or follow a route with a place for everything.</p><div class="where-links"><a href="#start">Seven lessons to start with</a><a href="plan.html">See a one-year study plan</a></div></li>
<li><h3>Do you feel stuck?</h3><p>You’ve studied for a year or more and it seems you stopped improving. See what changes from here.</p><div class="where-links"><a href="after-b1.html">You finished the course. Now what?</a></div></li>
</ul>
</section>

<section class="section section-tint" id="start" data-reveal><div class="wrap">
<div class="section-head"><h2>Seven lessons to start with</h2><p>Recommended for new visitors, in this order. The first ones change how you study. The rest change how you sound.</p></div>
<ol class="path">${path.map((l) => `<li data-lesson="${l.slug}"><a href="lessons/${l.slug}.html"><span class="path-title">${esc(smart(l.title))}</span><span class="path-sum">${esc(smart(l.summary))}</span></a><span class="path-meta">${l.minutes} min<span class="done-flag" hidden>${icon('circle-check')}<span class="sr-only">Learned</span></span></span></li>`).join('')}</ol>
</div></section>

<section class="section wrap" data-reveal>
<div class="section-head"><h2>What do you want to work on?</h2><p>Ten categories. Pick the one that bothers you most right now.</p></div>
<ul class="cat-index">${categories.map((c) => `<li><a href="library.html?category=${c.id}">${categoryTile(c)}<span class="cat-text"><span class="cat-name">${esc(c.name)}</span><span class="cat-blurb">${esc(c.blurb)}</span></span><span class="cat-count">${count(c.id)} lessons</span></a></li>`).join('')}</ul>
</section>

<section class="section wrap" id="useful" data-reveal><div class="useful">
<div class="useful-text"><h2>Learn first what shows up most</h2><p>A small part of the vocabulary does most of the talking. Learn it inside useful phrases, and you’ll recognize most of the words in a real conversation. For the rest, the context helps.</p>
<p>To keep them, review with flashcards. Anki is a good choice, and any flashcard app works. Ten minutes a day is enough to start.</p>
<div class="button-row"><a class="btn btn-primary" href="lessons/acquire-vocabulary.html">Choose the right words</a><a class="btn btn-quiet" href="lessons/spaced-review.html">Review with flashcards</a></div></div>
<figure class="cover"><figcaption>How much of a conversation the most common words cover</figcaption><dl>${[['1,000', 81, 'over 80%'], ['2,000', 89, 'about 89%'], ['3,000', 96, 'about 96%']].map(([n, width, label]) => `<div><dt>${lang ? n.replace(',', '.') : n} word families</dt><dd><span class="cover-bar" aria-hidden="true"><span style="width:${width}%"></span></span><strong>${label}</strong></dd></div>`).join('')}</dl>
<p class="cover-note">A family is a word and its relatives, such as <em>help</em> and <em>helpful</em>. The last figure includes names. Recognizing a word isn’t the same as understanding the whole message. <a href="https://www.wgtn.ac.nz/__data/assets/pdf_file/0018/1626120/2006-How-large-a-vocab.pdf" target="_blank" rel="noopener">Read the study by Paul Nation, 2006<span class="sr-only"> (opens in a new tab)</span></a></p></figure>
</div></section>

<section class="section section-tint" data-reveal><div class="wrap">
<div class="section-head"><h2>Popular topics</h2><p>The questions almost every learner runs into sooner or later.</p></div>
<div class="card-grid">${popular.map((s) => lessonCard(bySlug.get(s), '')).join('')}</div>
</div></section>

<section class="section" data-reveal><div class="wrap">
<div class="section-head"><h2>Study in a way that works</h2><p>Knowing what to learn is half of it. These methods help you understand faster, speak sooner and forget less.</p></div>
<div class="card-grid">${homeMethods.map((s) => methodCard(methodBySlug.get(s), '')).join('')}</div>
<div class="button-row section-more"><a class="btn btn-quiet" href="methods.html">See all ${methods.length} methods</a><a class="btn btn-quiet" href="pillars.html">See the seven pillars</a><a class="btn btn-quiet" href="summary.html">See the whole site on one page</a></div>
</div></section>

<section class="section section-tint" data-reveal>
<div class="wrap honesty">
<div class="section-head"><h2>Is it a rule, or just a habit?</h2><p>Teachers often present preferences as laws. Every lesson here ends by telling you how firm each point is, so you know what you can bend.</p></div>
<dl class="claims claims-legend">${['rule', 'tendency', 'preference', 'informal', 'context'].map((k) => `<div class="claim"><dt><span class="chip chip-${k}">${claimTypes[k].label}</span></dt><dd>${claimTypes[k].blurb}<span class="claim-ex">${inline(claimTypes[k].example)}</span></dd></div>`).join('')}</dl>
</div>
</section>

<section class="section wrap" data-reveal>
<div class="closing">
<h2>What’s been confusing you?</h2>
<p>Search in English or Portuguese. We’ll look through titles, examples and translations.</p>
<form class="search-form" action="library.html" method="get" role="search"><label class="sr-only" for="home-q">Search the library</label><div class="field">${icon('search')}<input id="home-q" name="q" type="search" placeholder="say or tell" autocomplete="off"></div><button class="btn btn-primary" type="submit">Search the library</button></form>
</div>
</section>`;
  return {
    path: 'index.html', active: 'home', title: site.name, description: site.description, body, head: returnToPortuguese, bodyClass: 'page-home',
    jsonLd: { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.url, description: site.description, inLanguage: 'en' },
  };
}
