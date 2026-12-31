import { categories, levels, baseLessons, startPath } from '../config.mjs';
import { keyTerms } from '../search-terms.mjs';
import { esc } from '../lib/markdown.mjs';
import { categoryTile, icon } from '../components/primitives.mjs';
import { lessonCard } from '../components/lesson-card.mjs';

const radio = (name, value, label, checked, extra = '') =>
  `<label class="filter-opt"><input type="radio" name="${name}" value="${value}"${checked ? ' checked' : ''}><span>${extra}<span class="filter-label">${label}</span></span></label>`;

export function libraryPage({ lessons, bySlug }) {
  // Recommended order: the base, the starting path, then one lesson per category in turn.
  const first = [...baseLessons, ...startPath];
  const queues = categories.map((c) => lessons.filter((l) => l.category === c.id && !first.includes(l.slug)));
  const ordered = first.map((s) => bySlug.get(s));
  while (queues.some((q) => q.length)) for (const q of queues) if (q.length) ordered.push(q.shift());

  const count = (id) => lessons.filter((l) => l.category === id).length;
  const body = `<div class="wrap page-top">
<header class="page-head"><h1>Library</h1><p class="lede">${lessons.length} lessons you can read in a coffee break. Search in English or Portuguese, or narrow things down by topic.</p><p class="page-new"><a href="index.html#where">New here? See where to start.</a></p></header>
<form class="library" id="library" role="search" aria-label="Lessons">
<div class="library-bar">
<div class="field">${icon('search')}<label class="sr-only" for="lib-q">Search lessons</label><input id="lib-q" name="q" type="search" placeholder="Search lessons and examples" autocomplete="off" spellcheck="false"></div>
<label class="select"><span>Sort by</span><select name="sort"><option value="recommended">Recommended</option><option value="title">Title, A to Z</option><option value="level">Easiest first</option><option value="short">Shortest first</option></select>${icon('chevron-down')}</label>
</div>
<div class="library-filters">
<div class="key-terms" role="group" aria-labelledby="terms-label"><p id="terms-label">Key terms</p><div>${keyTerms.map((t) => `<button type="button" data-term aria-pressed="false">${t}</button>`).join('')}</div></div>
<fieldset class="filter filter-category"><legend>Category</legend><div class="filter-list">${radio('category', '', 'All categories', true, `<span class="tile tile-all">${icon('list')}</span>`)}${categories.map((c) => radio('category', c.id, `${esc(c.name)} <span class="filter-count">${count(c.id)}</span>`, false, categoryTile(c))).join('')}</div></fieldset>
<details class="more-filters" open><summary><span>Level and progress</span>${icon('chevron-down')}</summary><div>
<fieldset class="filter filter-small"><legend>Level</legend><div class="filter-list">${radio('level', '', 'Any level', true)}${levels.map((l) => radio('level', l, l)).join('')}</div></fieldset>
<fieldset class="filter filter-small"><legend>Progress</legend><div class="filter-list">${radio('progress', '', 'All', true)}${radio('progress', 'todo', 'Not learned yet')}${radio('progress', 'done', 'Learned')}</div></fieldset>
</div></details>
</div>
<div class="library-results">
<div class="results-bar"><p id="lib-count" role="status">${lessons.length} lessons</p><button type="button" class="text-btn" id="lib-clear" disabled>Clear filters</button></div>
<div class="card-grid" id="lib-grid">${ordered.map((l, i) => lessonCard(l, '', { heading: 'h2', order: i })).join('')}</div>
<div class="empty" id="lib-empty" hidden><h2>No lessons match that yet</h2><p id="lib-empty-hint">Try a shorter word, or remove a filter.</p><button type="button" class="btn btn-primary" data-clear-filters>Show all lessons</button></div>
</div>
</form></div>`;
  return {
    path: 'library.html', active: 'library', title: 'Library', bodyClass: 'page-library',
    description: `Browse ${lessons.length} English lessons on grammar, natural speech, listening, pronunciation, vocabulary and fluency.`,
    body, scripts: ['search-index.js'],
  };
}
