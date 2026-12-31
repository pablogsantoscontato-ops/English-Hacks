/** Essential grammar: twenty topics in three stages, each with a statement, a negative and a question. */
import { inversion, stages } from '../../content/grammar.mjs';
import { quizzes } from '../../content/grammar-quiz.mjs';
import { icon, speakButton } from '../components/primitives.mjs';
import { blocks, esc, inline, smart } from '../lib/markdown.mjs';

export const topics = stages.flatMap((s) => s.topics);
const LABELS = ['Statement', 'Negative', 'Question'];
const words = (s) => s.replace(/`/g, '');

export function grammarPage({ lang = 0, bySlug }) {
  const say = (pair) => inline(pair[lang]);
  const row = ([en, pt], label) => `<li>${speakButton(words(en))}<div>${label ? `<p class="form-label">${label}</p>` : ''}<p class="ex-en" lang="en">${inline(en)}</p><div class="ex-pt"><button type="button" class="reveal" aria-expanded="false">Show translation</button><p lang="pt-BR">${esc(pt)}</p></div></div></li>`;
  const table = (rows) => blocks(rows.map((r) => `| ${r.join(' | ')} |`).join('\n'));
  const start = (t, i) => ([...`${t.id}${i}`].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 9973, 7)) % 3;
  const question = (t) => ([sentence, options, pt, why], i) => {
    const turn = start(t, i);
    const mixed = options.map((text, k) => ({ text, right: k === 0 }));
    const [before, after] = sentence.split('___');
    return `<li class="drill-q"><p class="drill-line" lang="en" id="q-${t.id}-${i}">${esc(before)}<span class="gap" data-answer="${esc(options[0])}"><span class="sr-only">blank</span></span>${esc(after)}</p>
<div class="quiz-opts" role="group" aria-labelledby="q-${t.id}-${i}">${[...mixed.slice(turn), ...mixed.slice(0, turn)].map((o) => `<button type="button" class="quiz-opt" autocomplete="off" data-correct="${o.right}"><span lang="en">${esc(o.text)}</span>${icon(o.right ? 'check' : 'x')}</button>`).join('')}</div>
<div class="drill-why" hidden><p class="quiz-verdict"></p><p>${say(why)}</p><p class="drill-pt" lang="pt-BR">${esc(pt)}</p></div></li>`;
  };
  const drill = (t) => `<section class="drill" data-drill><div class="drill-head"><h4>Practice now</h4><button type="button" class="text-btn" data-drill-hide aria-expanded="true" aria-controls="drill-${t.id}" hidden>Hide exercise</button></div><div class="drill-body" id="drill-${t.id}"><p class="drill-about">Three questions, just for practice. Nothing is saved.</p><ol>${quizzes[t.id].map(question(t)).join('')}</ol>
<div class="drill-end"><p class="drill-score" role="status"></p><button type="button" class="btn btn-quiet" data-drill-again hidden>Start over</button></div></div></section>`;
  const topic = (t) => `<details class="faq-item topic" id="${t.id}"><summary><span class="topic-n">${topics.indexOf(t) + 1}</span><div><h3>${say(t.title)}</h3><p>${say(t.use)}</p></div>${icon('plus')}</summary>
<div class="topic-body"><div class="phrases"><h4>Use it today</h4><ul class="examples">${t.phrases.map((p) => row(p)).join('')}</ul></div>
<h4>How it works</h4><ul class="examples">${t.forms.map((f, i) => row(f, LABELS[i])).join('')}</ul>${t.table ? table(t.table) : ''}<p class="topic-note">${say(t.note)}</p>${drill(t)}${t.lesson ? `<p class="faq-links"><a href="lessons/${t.lesson}.html">${esc(smart(bySlug.get(t.lesson).title))}</a></p>` : ''}</div></details>`;

  const body = `<div class="wrap page-top">
<header class="page-head"><h1>Essential grammar for conversation</h1><p class="lede">A quick reference, not a course. Real phrases first, and just enough explanation to see how they work.</p></header>
<section class="swap" id="invert"><div class="swap-text"><h2>To ask, swap the helper</h2>
<p>In English, the voice alone isn’t enough. The helper verb trades places with the person.</p>
<ol><li>Find the helper: a form of <b class="term">be</b>, <b class="term">have</b> or a modal such as <b class="term">can</b>.</li><li>Put it before the person.</li><li>If there’s no helper, bring <b class="term">do</b>, <b class="term">does</b> or <b class="term">did</b>.</li></ol>
<p>To deny, nothing moves: put <b class="term">not</b> after the helper.</p></div>
<div class="swap-list" role="list">${inversion.map(([a, b]) => `<div role="listitem"><p lang="en">${inline(a)}</p>${icon('chevron-down')}<p lang="en">${inline(b)}</p></div>`).join('')}</div></section>
<div class="faq grammar"><div class="faq-tools"><button type="button" class="text-btn" data-faq-toggle="topics" aria-pressed="false">Open all topics</button></div>
${stages.map((s) => `<section class="faq-group" id="${s.id}"><div class="stage-head"><h2>${say(s.title)}</h2><p>${say(s.text)}</p></div><div>${s.topics.map(topic).join('')}</div></section>`).join('\n')}</div>
<section class="keep" id="flashcards"><h2>Liked a phrase? Keep it</h2><p>Put the whole phrase on a flashcard and review it a little every day. Anki is a good choice, and any flashcard app works.</p><div class="button-row"><a class="btn btn-quiet" href="lessons/spaced-review.html">See how to make good cards</a><a class="btn btn-quiet" href="index.html#useful">See what shows up most in conversation</a></div></section>
<div class="button-row section-more"><a class="btn btn-quiet" href="library.html?category=grammar">See the grammar lessons</a><a class="btn btn-quiet" href="plan.html">See a one-year study plan</a></div></div>`;
  return { path: 'grammar.html', active: 'grammar', title: 'Essential grammar', bodyClass: 'page-grammar', body,
    description: 'The twenty grammar topics that matter most in English, from A1 to B2, each with a statement, a negative, a question and a short note.' };
}
