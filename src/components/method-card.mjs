import { esc, smart } from '../lib/markdown.mjs';
import { categoryTile } from './primitives.mjs';

/** Same card as a lesson. It opens with the method in one sentence. */
export function methodCard(m, root, { heading = 'h3' } = {}) {
  return `<article class="card" data-method="${m.slug}" data-skills="${m.skills.map((s) => s.id).join(' ')}">
<p class="card-line">${esc(smart(m.line))}</p>
<div class="card-body">
<${heading} class="card-title"><a href="${root}methods/${m.slug}.html">${esc(smart(m.title))}</a></${heading}>
<p class="card-summary">${esc(smart(m.summary))}</p>
<div class="card-meta">${categoryTile(m.skills[0])}<span class="card-cat">${m.skills.map((s) => esc(s.name)).join(', ')}</span><span class="card-facts">${esc(m.time)}</span></div>
</div>
</article>`;
}
