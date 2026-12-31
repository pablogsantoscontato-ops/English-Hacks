/** Curiosities about learning languages: guess first, then see what research found. */
import { accent, grammar, guesses, levels, story, stress, travelers, zib } from '../../content/curiosities.mjs';
import { esc, inline, smart } from '../lib/markdown.mjs';
import { icon, speakButton } from '../components/primitives.mjs';

/** An invented animal, so that nobody can know the plural of its name. */
const creature = (cls) => `<svg class="zib ${cls}" viewBox="0 0 120 130" aria-hidden="true" focusable="false"><path class="z-leg" d="M44 104v18h-10M76 104v18h10"/><path class="z-leg" d="M60 30V14"/><path class="z-leaf" d="M60 16C60 4 72 0 84 4 82 16 72 20 60 16z"/><path class="z-body" d="M60 28c30 0 44 22 44 44s-18 36-44 36-44-14-44-36 14-44 44-44z"/><path class="z-belly" d="M60 66c18 0 26 9 26 20s-10 16-26 16-26-5-26-16 8-20 26-20z"/><circle class="z-eye" cx="46" cy="54" r="8"/><circle class="z-eye" cx="74" cy="54" r="8"/><circle class="z-pupil" cx="48" cy="55" r="3.5"/><circle class="z-pupil" cx="76" cy="55" r="3.5"/></svg>`;

function checkedStory(text) {
  const words = text.replace(/\{\d+:([^|]+)\|[^}]+\}/g, '$1').split(/\s+/).length;
  const unknown = (share) => [...text.matchAll(/\{(\d+):/g)].filter((m) => Number(m[1]) <= share).length;
  if (words !== 100 || [2, 5, 10, 20].some((n) => unknown(n) !== n)) throw new Error(`curiosities.mjs: the story needs 100 words with 2, 5, 10 and 20 unknown ones, found ${words}`);
  return text.split(/(\{[^}]+\})/).map((part) => {
    const m = part.match(/^\{(\d+):([^|]+)\|([^}]+)\}$/);
    return m ? `<span class="odd" data-share="${m[1]}" data-word="${esc(m[2])}" data-odd="${esc(m[3])}">${esc(m[2])}</span>` : esc(smart(part));
  }).join('');
}

export function curiositiesPage({ lang = 0 }) {
  const say = (pair) => inline(smart(pair[lang]));
  const attr = (pair) => esc(smart(pair[lang]));
  const source = ([href, name]) => `<a class="study-link" href="${href}" target="_blank" rel="noopener">${esc(Array.isArray(name) ? name[lang] : name)}${icon('external-link')}<span class="sr-only"> (in English, opens in a new tab)</span></a>`;
  const guess = (g, i) => `<li class="guess" data-truth="${g.truth}"><span class="tile">${icon(g.icon)}</span><h3 id="guess-${i}">${say(g.claim)}</h3>
<div class="guess-opts" role="group" aria-labelledby="guess-${i}"><button type="button" class="quiz-opt" data-guess="true">True${icon(g.truth ? 'check' : 'x')}</button><button type="button" class="quiz-opt" data-guess="false">Myth${icon(g.truth ? 'x' : 'check')}</button></div>
<div class="guess-why" tabindex="-1"><p class="guess-verdict">${g.truth ? 'It’s true' : 'It’s a myth'}</p><p>${say(g.why)}</p>${source(g.source)}</div></li>`;
  const finding = (f) => `<li><span class="tile">${icon(f.icon)}</span><h3>${say(f.title)}</h3><p>${say(f.text)}</p>${source(f.source)}${f.link ? `<a class="find-go" href="${f.link[0]}">${say(f.link[1])}</a>` : ''}</li>`;
  const body = `<div class="wrap page-top"><div class="digest-hero">
<header class="page-head"><h1>Curiosities about learning a language</h1><p class="lede">Your brain already knows how to do things nobody taught you. Play, guess and find out how languages get into your head.</p><div class="button-row"><a class="btn btn-quiet" href="#guess">Go to the eight guesses</a></div></header>
<section class="zib-lab" data-zib aria-label="A quick experiment"><div class="zib-stage">${creature('')}${creature('is-second')}</div>
<p class="zib-ask">${say(zib.start)}</p><div class="zib-opts">${zib.options.map(([en, pt, right]) => `<button type="button" class="quiz-opt" data-correct="${Boolean(right)}">${esc(lang ? pt : en)}${icon(right ? 'check' : 'x')}</button>`).join('')}</div>
<div aria-live="polite"><p class="zib-again" hidden>${say(zib.again)}</p><div class="zib-why"><h2>${say(zib.title)}</h2><p>${say(zib.why)}</p>${source(zib.source)}</div></div></section></div></div>

<section class="section wrap" id="grammar" data-reveal><div class="section-head"><h2>Can you get good without studying grammar?</h2><p>You can go very far without memorizing rules. What you can’t do without is contact and practice.</p></div>
<ul class="findings">${grammar.map(finding).join('')}</ul>
<p class="keep-note"><strong>In short:</strong> contact is the meal and grammar is the seasoning. Look up a rule when something you keep hearing makes you curious.</p></section>

<section class="section section-tint" id="input" data-reveal><div class="wrap"><div class="section-head"><h2>How much do you need to understand?</h2><p>We learn best from messages we can almost fully follow. That’s <em>comprehensible input</em>. Move the slider and feel it: the strange words were invented, so everyone starts at zero.</p></div>
<div class="input-lab" data-input-lab><div class="input-control"><p class="input-share"><strong data-share-now>80%</strong> <span>of the words are known</span></p>
<label class="sr-only" for="share">Words you know</label><input type="range" id="share" min="0" max="${levels.length - 1}" step="1" value="0" aria-valuetext="80%" aria-describedby="share-note"><div class="input-ticks" aria-hidden="true">${levels.map(([n]) => `<span>${n}%</span>`).join('')}</div>
<p class="input-note" id="share-note" aria-live="polite">${levels.map(([n, text], i) => `<span data-level="${n}"${i ? ' hidden' : ''}>${say(text)}</span>`).join('')}</p></div>
<p class="input-story">${checkedStory(story[lang])}</p></div>
<div class="input-more"><p>In a classic study, readers needed to know about 98% of the words to follow a story on their own. Other studies suggest a little less, and it depends on the text and on you. ${source(['https://nflrc.hawaii.edu/rfl/item/43', ['Hu and Nation, 2000', 'Hu e Nation, 2000']])}</p>
<p>The good news is that the most common words do most of the work: 3,000 word families, plus names, cover almost 96% of what is said in 318 movies. <em>Work</em>, <em>works</em> and <em>worker</em> count as one family. ${source(['https://doi.org/10.1093/applin/amp010', ['Webb and Rodgers, 2009', 'Webb e Rodgers, 2009']])}</p></div>
<p class="input-go"><a class="btn btn-primary" href="methods/comprehensible-input.html">Practice with comprehensible input</a></p></div></section>

<section class="section wrap" id="guess" data-reveal><div class="section-head"><h2>True or myth?</h2><p>Guess before you look. Getting it wrong is part of the fun, and nothing is saved.</p></div>
<div data-guesses><ul class="guesses">${guesses.map(guess).join('')}</ul><div class="guess-end"><p class="guess-score" role="status"></p><button type="button" class="btn btn-quiet" data-guess-again hidden>Start over</button></div></div></section>

<section class="section section-tint" id="accent" data-reveal><div class="wrap"><div class="section-head"><h2>One sentence, seven meanings</h2><p>In English, the word you push changes the message. Tap each one, then say the sentence out loud with the weight on it.</p></div>
<div class="stress-lab" data-stress-lab><div class="stress-line" role="group" aria-label="I didn’t say she took your money." lang="en">${stress.map(([w, meaning], i) => `<button type="button" aria-pressed="${!i}" data-meaning="${attr(meaning)}">${esc(w)}</button>`).join(' ')}</div>
<p class="stress-meaning" aria-live="polite">${say(stress[0][1])}</p></div>
<div class="section-head map-head"><h2>Three surprises about accents</h2><p>Clear speech matters more than sounding like a native speaker.</p></div>
<ul class="findings">${accent.map(finding).join('')}</ul></div></section>

<section class="section wrap" id="words" data-reveal><div class="section-head"><h2>Words that left Portuguese and moved to English</h2><p>Try to guess where each one came from, then open it.</p></div>
<ul class="travelers">${travelers.map(([word, hint, origin]) => `<li>${speakButton(word)}<details><summary><span class="t-word" lang="en">${word}</span><span class="t-hint">${say(hint)}</span>${icon('plus')}</summary><p>${say(origin)}</p></details></li>`).join('')}</ul>
<p class="travel-source">Origins checked in the <a href="https://www.merriam-webster.com/dictionary/cashew" target="_blank" rel="noopener">Merriam-Webster dictionary<span class="sr-only"> (in English, opens in a new tab)</span></a>.</p></section>

<section class="wrap why-end" data-reveal><div class="closing"><h2>You’ve already learned a whole language without noticing.</h2><p>It took years of listening, mistakes and people talking to you. English asks for the same things: time, contact and practice. You can start with ten minutes today.</p><div class="button-row"><a class="btn btn-primary" href="index.html#where">See where to start</a><a class="btn btn-quiet" href="methods.html">Choose a method</a></div></div></section>`;
  return {
    path: 'curiosities.html', active: 'curiosities', title: 'Curiosities about learning a language', bodyClass: 'page-curiosities', body,
    description: 'Play and discover how people learn languages: grammar, comprehensible input, accent, sleep, memory and more, with real studies.',
  };
}
