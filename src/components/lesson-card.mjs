import { categories } from '../config.mjs';
import { esc, smart } from '../lib/markdown.mjs';
import { categoryTile, icon, specimen } from './primitives.mjs';

export const categoryOf = (lesson) => categories.find((c) => c.id === lesson.category);

/** Cards open with the lesson's own before/after, so no two look alike. */
export function lessonCard(lesson, root, { heading = 'h3', order = 0 } = {}) {
  const cat = categoryOf(lesson);
  return `<article class="card" data-lesson="${lesson.slug}" data-category="${lesson.category}" data-level="${lesson.level}" data-minutes="${lesson.minutes}" data-order="${order}" data-title="${esc(lesson.title)}">
${specimen(lesson)}
<div class="card-body">
<${heading} class="card-title"><a href="${root}lessons/${lesson.slug}.html">${esc(smart(lesson.title))}</a></${heading}>
<p class="card-summary">${esc(smart(lesson.summary))}</p>
<div class="card-meta">${categoryTile(cat)}<span class="card-cat">${esc(cat.name)}</span><span class="card-facts">${lesson.level}, ${lesson.minutes} min</span><span class="done-flag" hidden>${icon('circle-check')}<span class="sr-only">Learned</span></span></div>
</div>
</article>`;
}
