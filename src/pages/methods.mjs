import { methodProblems, site, skills } from '../config.mjs';
import { blocks, esc, inline, smart } from '../lib/markdown.mjs';
import { categoryTile, icon } from '../components/primitives.mjs';
import { lessonCard } from '../components/lesson-card.mjs';
import { methodCard } from '../components/method-card.mjs';

const option = (value, label, checked, tile) =>
  `<label class="filter-opt"><input type="radio" name="skill" value="${value}"${checked ? ' checked' : ''}><span>${tile}<span class="filter-label">${label}</span></span></label>`;

export function methodsPage({ methods, methodBySlug }) {
  const count = (id) => methods.filter((m) => m.skills.some((s) => s.id === id)).length;
  const body = `<div class="wrap page-top">
<header class="page-head"><h1>Methods &amp; Techniques</h1><p class="lede">How you study matters as much as how long you study. If you only reread a list, you tend to forget it within days. Ten minutes with a good method can help you remember for much longer.</p><p class="page-intro">Here are ${methods.length} methods explained in plain English. Each one tells you what it is, why it works and how to try it today. Start with one, use it for two weeks, then add another. Not sure what to work on? See <a href="pillars.html">the pillars of English learning</a>.</p><p class="page-new"><a href="index.html#where">New here? See where to start.</a></p></header>
<form class="library" id="methods" role="search" aria-label="Methods">
<div class="library-bar"><div class="field">${icon('search')}<label class="sr-only" for="met-q">Search methods</label><input id="met-q" name="q" type="search" placeholder="Search methods" autocomplete="off" spellcheck="false"></div></div>
<div class="library-filters"><fieldset class="filter filter-category"><legend>What do you want to improve?</legend><div class="filter-list">${option('', 'All methods', true, `<span class="tile tile-all">${icon('list')}</span>`)}${skills.map((s) => option(s.id, `${esc(s.name)} <span class="filter-count">${count(s.id)}</span>`, false, categoryTile(s))).join('')}</div></fieldset></div>
<div class="library-results">
<div class="results-bar"><p id="met-count" role="status">${methods.length} methods</p><button type="button" class="text-btn" id="met-clear" disabled>Clear filters</button></div>
<div class="card-grid" id="met-grid">${methods.map((m) => methodCard(m, '', { heading: 'h2' })).join('')}</div>
<div class="empty" id="met-empty" hidden><h2>No methods found</h2><p>Try a shorter word, such as “listen” or “words”, or remove the filter.</p><button type="button" class="btn btn-primary" data-clear-methods>Show all methods</button></div>
</div>
</form></div>
<section class="section section-tint"><div class="wrap">
<div class="section-head"><h2>Not sure which one to choose?</h2><p>Choose the problem you have most often.</p></div>
<ul class="cat-index">${methodProblems.map((p) => `<li><a href="methods/${p.method}.html">${categoryTile(methodBySlug.get(p.method).skills[0])}<span class="cat-text"><span class="cat-name">${esc(p.problem)}</span><span class="cat-blurb">Try ${esc(smart(methodBySlug.get(p.method).title))}</span></span></a></li>`).join('')}</ul>
</div></section>`;
  return {
    path: 'methods.html', active: 'methods', title: 'Methods & Techniques', bodyClass: 'page-library page-methods',
    description: `${methods.length} practical methods for learning English: what each one is, how to practice it, and research you can read.`,
    body, scripts: ['search-index.js'],
  };
}

const research = (s) => `<section id="research" class="research"><h2>Scientific Research</h2>
<p class="research-ask">Want to explore the research behind this technique?</p>
<p class="research-title"><cite lang="en">${esc(smart(s.title))}</cite></p>
<p class="research-by" lang="en">${esc(smart(s.authors))}. ${esc(s.source)}.</p>
<p>${inline(s.finding)}</p>${s.note ? `<p class="research-note"><strong>Keep in mind:</strong> ${inline(s.note)}</p>` : ''}
<a class="btn btn-quiet" href="${esc(s.url)}" target="_blank" rel="noopener">Read the scientific study${icon('external-link')}<span class="sr-only">(opens in a new tab)</span></a></section>`;

export function methodPage(m, { methods, bySlug, pillars }) {
  const root = '../';
  const at = methods.indexOf(m);
  const supports = pillars.filter((p) => p.methods.includes(m));
  const step = (x, dir) => (x
    ? `<a class="step step-${dir}" href="${x.slug}.html" rel="${dir}">${dir === 'prev' ? icon('arrow-left') : ''}<span><small>${dir === 'prev' ? 'Previous' : 'Next'} method</small>${esc(smart(x.title))}</span>${dir === 'next' ? icon('arrow-right') : ''}</a>`
    : `<a class="step step-${dir}" href="${root}methods.html">${dir === 'prev' ? icon('arrow-left') : ''}<span><small>Back to</small>All methods</span>${dir === 'next' ? icon('arrow-right') : ''}</a>`);
  const toc = `<ol>${[...m.sections, ...(m.study ? [{ id: 'research', name: 'Scientific Research' }] : [])].map((s) => `<li><a href="#${s.id}">${s.name}</a></li>`).join('')}</ol>`;
  const body = `<article class="lesson method">
<header class="wrap lesson-head">
<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="${root}methods.html">Methods</a></li><li><a href="${root}methods.html?skill=${m.skills[0].id}">${esc(m.skills[0].name)}</a></li></ol></nav>
<h1>${esc(smart(m.title))}</h1>
<p class="lede">${esc(smart(m.summary))}</p>
<div class="lesson-meta">${m.skills.map((s) => `<span class="with-icon">${categoryTile(s)}${esc(s.name)}</span>`).join('')}<a class="text-btn with-icon" href="${root}settings.html" data-open="settings-dialog">${icon('type')}Reading settings</a></div>
<div class="method-hero"><p class="method-line">${esc(smart(m.line))}</p><dl><div><dt>Time</dt><dd>${esc(smart(m.time))}</dd></div><div><dt>You need</dt><dd>${esc(smart(m.need))}</dd></div></dl></div>
</header>
<div class="wrap lesson-grid">
<aside class="toc"><nav aria-label="On this page" class="toc-wide"><p class="toc-title">On this page</p>${toc}</nav><details class="toc-narrow"><summary>On this page${icon('chevron-down')}</summary><nav aria-label="On this page, compact">${toc}</nav></details></aside>
<div class="prose">
${m.sections.map((s) => `<section id="${s.id}"><h2>${s.name}</h2>${s.id === 'example' ? `<div class="scene">${blocks(s.text)}</div>` : blocks(s.text)}${s.id === 'why' && supports.length ? `<p class="lesson-methods">Good for: ${supports.map((p) => `<a href="${root}pillars.html#${p.id}">${esc(p.title)}</a>`).join(', ')}.</p>` : ''}</section>`).join('\n')}
${m.study ? research(m.study) : ''}
<nav class="steps" aria-label="More methods">${step(methods[at - 1], 'prev')}${step(methods[at + 1], 'next')}</nav>
</div></div>
<section class="section section-tint"><div class="wrap"><div class="section-head"><h2>Lessons that go well with this</h2></div><div class="card-grid">${m.lessons.map((s) => lessonCard(bySlug.get(s), root)).join('')}</div></div></section>
</article>`;
  return {
    path: `methods/${m.slug}.html`, active: 'methods', title: `${m.title}: how to practice it`, description: m.summary, ogType: 'article', body, bodyClass: 'page-lesson page-method',
    jsonLd: {
      '@context': 'https://schema.org', '@type': 'LearningResource', name: smart(m.title), description: smart(m.summary), inLanguage: 'en', isAccessibleForFree: true,
      about: m.skills.map((s) => s.name), author: { '@type': 'Person', name: 'Pablo Gonçalves Santos' }, url: `${site.url}methods/${m.slug}.html`,
      ...(m.study && { citation: { '@type': 'ScholarlyArticle', name: smart(m.study.title), url: m.study.url } }),
    },
  };
}
