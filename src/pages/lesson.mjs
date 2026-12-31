import { drills } from '../../content/drills.mjs';
import { claimTypes, site } from '../config.mjs';
import { blocks, esc, inline, smart } from '../lib/markdown.mjs';
import { categoryTile, english, icon, speakButton, specimen } from '../components/primitives.mjs';
import { categoryOf, lessonCard } from '../components/lesson-card.mjs';

const SECTIONS = [
  ['idea', 'The idea'], ['why', 'Why it matters'], ['examples', 'Examples'], ['compare', 'Right and wrong'],
  ['real-life', 'In real life'], ['stick', 'How to practice it'], ['mistakes', 'Common mistakes'],
  ['firm', 'Is this a rule or a preference?'], ['check', 'Check yourself'], ['remember', 'Remember This'],
];

const strategic = (l) => l.kind === 'idea';

/** Extra questions in the basic grammar lessons */
function drill(slug, lang) {
  if (!drills[slug]) return '';
  const question = ([sentence, options, pt, why], i) => {
    const turn = [...`${slug}${i}`].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7) % 3;
    const mixed = options.map((text, k) => ({ text, right: k === 0 }));
    const [before, after] = sentence.split('___');
    return `<li class="drill-q"><p class="drill-line" lang="en" id="drill-${i}">${esc(before)}<span class="gap" data-answer="${esc(options[0])}"><span class="sr-only">blank</span></span>${esc(after)}</p>
<div class="quiz-opts" role="group" aria-labelledby="drill-${i}">${[...mixed.slice(turn), ...mixed.slice(0, turn)].map((o) => `<button type="button" class="quiz-opt" autocomplete="off" data-correct="${o.right}"><span lang="en">${esc(o.text)}</span>${icon(o.right ? 'check' : 'x')}</button>`).join('')}</div>
<div class="drill-why" hidden><p class="quiz-verdict"></p><p>${inline(why[lang])}</p><p class="drill-pt" lang="pt-BR">${esc(pt)}</p></div></li>`;
  };
  return `<div class="drill" data-drill><h3>Complete the sentences</h3><ol>${drills[slug].map(question).join('')}</ol>
<div class="drill-end"><p class="drill-score" role="status"></p><button type="button" class="btn btn-quiet" data-drill-again hidden>Start over</button></div></div>`;
}

function content(l, lang) {
  const soft = strategic(l) ? ['Less useful', 'More useful'] : ['Possible', 'More natural'];
  const mine = (x, side) => english(Boolean(l.translated) && !(side ? x.translated?.[side] : x.translated));
  return {
    idea: blocks(l.idea),
    why: blocks(l.why),
    examples: `<ul class="examples">${l.examples.map((e) => `<li>${speakButton(e.en)}<div><p class="ex-en" lang="en">${inline(e.en)}</p><div class="ex-pt"><button type="button" class="reveal" aria-expanded="false">Show translation</button><p lang="pt-BR">${inline(e.pt)}</p></div></div></li>`).join('')}</ul>`,
    compare: `<ul class="pairs">${l.pairs.map((p) => `<li class="pair${p.soft ? ' pair-soft' : ''}"><div class="pair-side pair-no"><span class="pair-label">${icon(p.soft ? 'minus' : 'x')}${p.soft ? soft[0] : 'Not quite'}</span><p${mine(p, 'before')}>${inline(p.before)}</p></div><div class="pair-side pair-yes"><span class="pair-label">${icon('check')}${p.soft ? soft[1] : 'Better'}</span><p${mine(p, 'after')}>${inline(p.after)}</p></div><p class="pair-why">${inline(p.reason)}</p></li>`).join('')}</ul>`,
    'real-life': l.scenes.map((s) => {
      const first = s.lines[0]?.who;
      return `<figure class="scene"><figcaption>${inline(s.title)}</figcaption><dl>${s.lines.map((d) => `<div class="turn${d.who === first ? '' : ' turn-b'}"><dt class="who">${esc(smart(d.who))}</dt><dd lang="en">${inline(d.text)}</dd></div>`).join('')}</dl>${s.note ? `<p class="scene-note">${inline(s.note)}</p>` : ''}</figure>`;
    }).join(''),
    stick: `<div class="tips">${blocks(l.tips)}</div>`,
    mistakes: blocks(l.mistakes),
    firm: `<p>Each point has a label that says whether you have to follow it or can choose.</p><dl class="claims">${l.claims.map((c) => `<div class="claim"><dt><span class="chip chip-${c.type}" title="${esc(claimTypes[c.type].blurb)}">${claimTypes[c.type].label}</span></dt><dd>${inline(c.text)}</dd></div>`).join('')}</dl>`,
    check: `<div class="quiz" data-quiz><p class="quiz-q" id="quiz-q">${inline(l.quiz.question)}</p><div class="quiz-opts" role="group" aria-labelledby="quiz-q">${l.quiz.options.map((o) => `<button type="button" class="quiz-opt" autocomplete="off" data-correct="${o.correct}"><span${mine(o)}>${inline(o.text)}</span>${icon(o.correct ? 'check' : 'x')}</button>`).join('')}</div><div class="quiz-result" role="status"></div><template><p class="quiz-why">${inline(l.quiz.why)}</p></template><noscript><p>Answer: ${l.quiz.options.filter((o) => o.correct).map((o) => `<span${mine(o)}>${inline(o.text)}</span>`).join('')}</p></noscript></div>${drill(l.slug, lang)}<p class="check-note">Just for practice. Nothing is saved.</p>`,
  };
}

export function lessonPage(l, { lang = 0, lessons, bySlug, methods }) {
  const cat = categoryOf(l);
  const c = content(l, lang);
  const helpful = methods.filter((m) => m.lessons.includes(l.slug)).slice(0, 3);
  if (helpful.length) c.stick += `<p class="lesson-methods">${helpful.length > 1 ? 'Methods that help' : 'A method that helps'} with this: ${helpful.map((m) => `<a href="../methods/${m.slug}.html">${esc(smart(m.title))}</a>`).join(', ')}.</p>`;
  const root = '../';
  const siblings = lessons.filter((x) => x.category === l.category);
  const at = siblings.indexOf(l);
  const next = siblings[at + 1];
  const prev = siblings[at - 1];
  const toc = `<ol>${SECTIONS.map(([id, name]) => `<li><a href="#${id}">${name}</a></li>`).join('')}</ol>`;
  const step = (x, dir) => x
    ? `<a class="step step-${dir}" href="${x.slug}.html" rel="${dir}">${dir === 'prev' ? icon('arrow-left') : ''}<span><small>${dir === 'prev' ? 'Previous' : 'Next'} in this category</small>${esc(smart(x.title))}</span>${dir === 'next' ? icon('arrow-right') : ''}</a>`
    : `<a class="step step-${dir}" href="${root}library.html?category=${cat.id}">${dir === 'prev' ? icon('arrow-left') : ''}<span><small>${dir === 'prev' ? 'Back to' : 'You’ve reached the end of'}</small>${esc(cat.name)}</span>${dir === 'next' ? icon('arrow-right') : ''}</a>`;

  const body = `<article class="lesson" data-lesson-page="${l.slug}">
<header class="wrap lesson-head">
<nav class="crumbs" aria-label="Breadcrumb"><ol><li><a href="${root}library.html">Library</a></li><li><a href="${root}library.html?category=${cat.id}">${esc(cat.name)}</a></li></ol></nav>
<h1>${esc(smart(l.title))}</h1>
<p class="lede">${esc(smart(l.summary))}</p>
<div class="lesson-meta">${categoryTile(cat)}<span>${l.level}</span><span class="with-icon">${icon('clock')}${l.minutes} min read</span><a class="text-btn with-icon" href="${root}settings.html" data-open="settings-dialog">${icon('type')}Reading settings</a></div>
${specimen(l, 'specimen-hero')}
</header>
<div class="wrap lesson-grid">
<aside class="toc"><nav aria-label="On this page" class="toc-wide"><p class="toc-title">On this page</p>${toc}</nav><details class="toc-narrow"><summary>On this page${icon('chevron-down')}</summary><nav aria-label="On this page, compact">${toc}</nav></details></aside>
<div class="prose">
${SECTIONS.slice(0, -1).map(([id, name]) => (id === 'check'
  ? `<section id="check"><div class="check-head"><h2>${name}</h2><button type="button" class="text-btn" data-hide-check aria-expanded="true" aria-controls="check-body" hidden>Hide exercise</button></div><div id="check-body">${c[id]}</div></section>`
  : `<section id="${id}"><h2>${name}</h2>${c[id]}</section>`)).join('\n')}
<section id="remember" class="remember"><h2>Remember This</h2><p>${inline(l.remember)}</p></section>
<div class="finish"><button type="button" class="btn btn-primary" data-mark-learned aria-pressed="false">${icon('check')}<span>Mark as learned</span></button><p>Saved in this browser, so you can filter it in the library.</p></div>
<nav class="steps" aria-label="More in this category">${step(prev, 'prev')}${step(next, 'next')}</nav>
</div></div>
<section class="section section-tint"><div class="wrap"><div class="section-head"><h2>Keep going with these</h2></div><div class="card-grid">${l.related.map((s) => lessonCard(bySlug.get(s), root)).join('')}</div></div></section>
</article>`;
  return {
    path: `lessons/${l.slug}.html`, active: 'library', title: l.title, description: l.summary, ogType: 'article', body, bodyClass: 'page-lesson',
    jsonLd: {
      '@context': 'https://schema.org', '@type': 'LearningResource', name: smart(l.title), description: smart(l.summary),
      educationalLevel: l.level, inLanguage: 'en', isAccessibleForFree: true, timeRequired: `PT${l.minutes}M`, about: cat.name,
      author: { '@type': 'Person', name: 'Pablo Gonçalves Santos' }, url: `${site.url}lessons/${l.slug}.html`,
    },
  };
}
