import { categories, homeMethods, nav, rhythmSentences, site, startPath } from '../config.mjs';
import { esc, smart } from '../lib/markdown.mjs';
import { categoryTile, icon, stressHeading } from '../components/primitives.mjs';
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
<div class="bench-switch" role="group" aria-label="Sentence view"><button type="button" aria-pressed="true" data-bench-mode="paper">Written</button><button type="button" aria-pressed="false" data-bench-mode="loud">Spoken</button></div>
<button type="button" class="bench-listen" data-bench-listen hidden>${icon('volume-2')}<span>Listen</span></button>
</div>
<div class="bench-stage" aria-live="polite">${panels}</div>
<div class="bench-picks" role="group" aria-label="Choose a sentence">${rhythmSentences.map((s, i) => `<button type="button" aria-pressed="${!i}" data-bench-pick="${i}">${s.label}</button>`).join('')}</div>
</section>`;
}

const PATHS = [
  { title: 'I’m starting out', text: 'You know little or no English yet. Learn the basics first.', go: 'Start with the first lesson', main: true,
    steps: [['lessons/verb-to-be.html', 'The verb to be'], ['lessons/statements-and-questions.html', 'Statements, questions and negatives'], ['plan.html#stage-hello', 'The first stage of the plan']] },
  { title: 'I know the basics', text: 'You understand simple things, but you still get stuck when listening or speaking.', go: 'See the seven lessons',
    steps: [['#start', 'Seven lessons to start with'], ['methods.html', 'One method for two weeks'], ['plan.html', 'A one-year study plan']] },
  { title: 'Do you feel stuck?', text: 'You’ve studied for a year or more and it seems you stopped improving.', go: 'See what to change',
    steps: [['after-b1.html', 'What changes after the course'], ['after-b1.html#keep', 'What to keep doing'], ['after-b1.html#first-month', 'A four-week plan']] },
];
/** The idea behind the site: contact with the language first, study as support. */
const NATURAL = [
  ['ear', 'Immersion', 'Have contact with English every day, in videos, shows, podcasts, conversations and books. Choose things you can follow but that still have some new words.', 'methods/immersion.html', 'Create immersion at home'],
  ['languages', 'Acquisition', 'You learn a language by understanding it and using it with people. That’s different from memorizing rules.', 'lessons/comprehensible-input.html', 'Find your level'],
  ['message-circle', 'Context', 'Learn words and structures in real situations, instead of relying only on lists and rules out of context.', 'methods/contextual-learning.html', 'Learn from context'],
  ['scale', 'Balance', 'Grammar, Anki and exercises help. They don’t replace contact with the language.', 'lessons/weekly-plan.html', 'Build a balanced week'],
];
const DAILY = [
  ['Spend time with real English', 'A video, a podcast or a few pages you enjoy and can follow. About 15 minutes.'],
  ['Read one short lesson', 'It takes about four minutes. Say the examples out loud and change one to talk about your life.'],
  ['Review it tomorrow', 'Try to remember before you look. Save the best phrases on flashcards.'],
];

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
<p class="lede">Native speakers shorten some words, stress others and use many ready-made phrases. Each short lesson explains one of these points clearly.</p>
<div class="button-row"><a class="btn btn-primary" href="#where">See where to start</a><a class="btn btn-quiet" href="library.html">Explore the library</a></div>
<p class="hero-fine">${lessons.length} lessons, free, no account needed. <a href="why-english.html">Why learn English?</a> <a href="curiosities.html">Curiosities about languages</a></p>
</div>
${rhythmDemo()}
</div>
</section>

<section class="section wrap" id="where" data-reveal>
<div class="section-head"><h2>Where are you now?</h2><p>Choose the option that describes you and follow the steps in order. You can change it whenever you like.</p></div>
<ul class="where">${PATHS.map((p) => `<li><h3>${p.title}</h3><p>${p.text}</p><ol>${p.steps.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('')}</ol><a class="btn ${p.main ? 'btn-primary' : 'btn-quiet'}" href="${p.steps[0][0]}">${p.go}</a></li>`).join('')}</ul>
<p class="resume" data-resume hidden><span>Continue where you stopped:</span> <a href="library.html"></a></p>
</section>

<section class="section section-tint" id="how" data-reveal><div class="wrap">
<div class="section-head"><h2>What to do each day</h2><p>You don’t need to read the whole site. One lesson at a time is enough.</p></div>
<ol class="daily">${DAILY.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
<div class="section-head map-head"><h2>What each part of the site is for</h2><p>Come back here whenever you feel lost.</p></div>
<ul class="map">${nav.filter((n) => n.use).map((n) => `<li><a href="${n.href}"><span class="tile">${icon(n.icon)}</span><span><span class="map-use">${n.use}</span><span class="map-about">${n.about}</span></span><span class="map-name">${n.label}${icon('arrow-right')}</span></a></li>`).join('')}</ul>
</div></section>

<section class="section wrap" id="natural" data-reveal><div class="natural">
<div class="natural-text"><h2>Learn English by using it every day</h2><p>This is the idea behind the whole site. You learn from frequent contact with English in real situations, and studying supports that contact.</p>
<p class="natural-goal">The goal is for English to stop being a school subject and become a language you understand, think in and use, without translating every sentence.</p>
<p class="cover-note">Researchers broadly agree that understanding a lot of the language is essential. Whether that’s enough by itself is still debated, so here it comes with speaking and a little study. <a href="https://doi.org/10.1111/flan.12552" target="_blank" rel="noopener">Read the review by Lichtman and VanPatten, 2021<span class="sr-only"> (opens in a new tab)</span></a></p></div>
<ul class="natural-list">${NATURAL.map(([i, t, d, href, go]) => `<li><span class="tile">${icon(i)}</span><div><h3>${t}</h3><p>${d}</p><a href="${href}">${go}</a></div></li>`).join('')}</ul>
</div></section>

<section class="section section-tint" id="start" data-reveal><div class="wrap">
<div class="section-head"><h2>Seven lessons to start with</h2><p>Recommended for new visitors, in this order. The first four improve how you study. The others are about speaking and keeping the habit.</p></div>
<ol class="path">${path.map((l) => `<li data-lesson="${l.slug}"><a href="lessons/${l.slug}.html"><span class="path-title">${esc(smart(l.title))}</span><span class="path-sum">${esc(smart(l.summary))}</span></a><span class="path-meta">${l.minutes} min<span class="done-flag" hidden>${icon('circle-check')}<span class="sr-only">Learned</span></span></span></li>`).join('')}</ol>
</div></section>

<section class="section wrap" data-reveal>
<div class="section-head"><h2>What do you want to work on?</h2><p>Ten categories. Choose the one where you have the most trouble today.</p></div>
<ul class="cat-index">${categories.map((c) => `<li><a href="library.html?category=${c.id}">${categoryTile(c)}<span class="cat-text"><span class="cat-name">${esc(c.name)}</span><span class="cat-blurb">${esc(c.blurb)}</span></span><span class="cat-count">${count(c.id)} lessons</span></a></li>`).join('')}</ul>
</section>

<section class="section section-tint" id="useful" data-reveal><div class="wrap useful">
<div class="useful-text"><h2>Learn first what shows up most</h2><p>A small number of words makes up most of what people say. Learn them inside useful phrases, and you’ll recognize most of the words in a real conversation. The context helps with the rest.</p>
<p>To keep them, review with flashcards. Anki is a good choice, and any flashcard app works. Ten minutes a day is enough to start.</p>
<div class="button-row"><a class="btn btn-primary" href="lessons/acquire-vocabulary.html">Choose the right words</a><a class="btn btn-quiet" href="lessons/spaced-review.html">Review with flashcards</a></div></div>
<figure class="cover"><figcaption>How much of a conversation the most common words cover</figcaption><dl>${[['1,000', 81, 'over 80%'], ['2,000', 89, 'about 89%'], ['3,000', 96, 'about 96%']].map(([n, width, label]) => `<div><dt>${lang ? n.replace(',', '.') : n} word families</dt><dd><span class="cover-bar" aria-hidden="true"><span style="width:${width}%"></span></span><strong>${label}</strong></dd></div>`).join('')}</dl>
<p class="cover-note">A word family is a word and the forms made from it, such as <em>help</em> and <em>helpful</em>. The last figure includes names. Recognizing a word isn’t the same as understanding the whole message. <a href="https://www.wgtn.ac.nz/__data/assets/pdf_file/0018/1626120/2006-How-large-a-vocab.pdf" target="_blank" rel="noopener">Read the study by Paul Nation, 2006<span class="sr-only"> (opens in a new tab)</span></a></p></figure>
</div></section>

<section class="section wrap" data-reveal>
<div class="section-head"><h2>Study in a way that works</h2><p>A lesson tells you what to learn. A method tells you how to study it, so that you understand faster, speak sooner and forget less.</p></div>
<div class="card-grid">${homeMethods.map((s) => methodCard(methodBySlug.get(s), '')).join('')}</div>
<div class="button-row section-more"><a class="btn btn-quiet" href="methods.html">See all ${methods.length} methods</a></div>
</section>

<section class="section wrap" data-reveal>
<div class="closing">
<h2>What are you having trouble with?</h2>
<p>Search in English or Portuguese. The search covers titles, examples and translations.</p>
<form class="search-form" action="library.html" method="get" role="search"><label class="sr-only" for="home-q">Search the library</label><div class="field">${icon('search')}<input id="home-q" name="q" type="search" placeholder="say or tell" autocomplete="off"></div><button class="btn btn-primary" type="submit">Search the library</button></form>
</div>
</section>`;
  return {
    path: 'index.html', active: 'home', title: site.name, description: site.description, body, head: returnToPortuguese, bodyClass: 'page-home',
    jsonLd: { '@context': 'https://schema.org', '@type': 'WebSite', name: site.name, url: site.url, description: site.description, inLanguage: 'en' },
  };
}
