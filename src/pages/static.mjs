/** About, FAQ, Settings and 404. */
import { blocks, esc, inline, plain, smart } from '../lib/markdown.mjs';
import { icon, mark, stressHeading } from '../components/primitives.mjs';
import { settingsPanel } from '../components/settings-panel.mjs';
import { claimTypes, site } from '../config.mjs';

export function aboutPage({ lessons }) {
  const body = `<div class="wrap page-top about">
<header class="page-head">${stressHeading('h1', '[Eng]lish makes [sense]. [Some]body just has to ex[plain] it.')}<p class="lede">English Mastery is a free library about how English works when people use it: at work, on the phone, at a party, in a hurry.</p></header>
<div class="about-body">
<section data-reveal><h2>Why it exists</h2><p>Many students know the grammar and still can’t follow a movie. They’ve finished three books and still freeze when someone asks a simple question. This rarely comes from a lack of effort. It comes from studying slow, simplified English and then hearing how people really speak.</p><p>This library covers what is easy to miss in a course: how words join together in speech, why some correct sentences sound odd, which rules are really preferences, and how to practice so that you remember.</p></section>
<section data-reveal><h2>What we’re trying to do</h2><ul><li>Explain each idea so that you can use it the same day.</li><li>Show natural American English, and point out where other varieties differ.</li><li>Give Portuguese speakers the comparisons that help them, without turning every lesson into a translation exercise.</li><li>Say honestly how certain each statement is.</li></ul></section>
<section data-reveal><h2>We don’t sell anything</h2><p>The goal is to raise awareness of better ways to learn English, and to teach and guide anyone who wants to learn.</p><p>We don’t sell anything. There are no courses, paid plans, ads, sponsored links or donation requests, and we don’t ask for anything in return.</p></section>
<section data-reveal class="beliefs"><h2>How we think people learn</h2>
<div class="belief"><h3>Meaning comes first</h3><p>You learn a language largely by understanding messages in it. So examples come with situations, and translation is there as support, not as the method.</p></div>
<div class="belief"><h3>Patterns help more than lists of rules</h3><p>A few patterns explain thousands of sentences. We’d rather give you one idea you can use right away than twelve exceptions for an exam.</p></div>
<div class="belief"><h3>Grammar is a tool</h3><p>It’s useful when it clears something up, and it helps less when you haven’t heard the language yet. We explain only the grammar each lesson needs.</p></div>
<div class="belief"><h3>An accent is not an error</h3><p>The goal is to be understood easily and to feel like yourself. Good rhythm and clear word endings help more than trying to hide where you’re from.</p></div>
<div class="belief"><h3>A little every day works better</h3><p>You remember more from twenty minutes today and twenty tomorrow than from one long session. That’s why the lessons are short.</p></div></section>
<section data-reveal><h2>Is it a rule or a preference?</h2><p>Some points of English are rules that you have to follow. Others are only what people prefer. Every lesson tells you which is which.</p><dl class="claims claims-legend">${['rule', 'tendency', 'preference', 'informal', 'context'].map((k) => `<div class="claim"><dt><span class="chip chip-${k}">${claimTypes[k].label}</span></dt><dd>${claimTypes[k].blurb}<span class="claim-ex">${inline(claimTypes[k].example)}</span></dd></div>`).join('')}</dl></section>
<section data-reveal><h2>What it doesn’t replace</h2><p>Reading about English isn’t the same as using it. These ${lessons.length} lessons work best next to things you enjoy listening to, people you can talk to and a bit of review.</p><div class="button-row"><a class="btn btn-primary" href="index.html#where">See where to start</a><a class="btn btn-quiet" href="library.html">Explore the library</a></div></section>
<section class="credits" aria-labelledby="credits-title">${mark()}<h2 id="credits-title">Credits</h2><p class="credit-line">Created by Pablo Gonçalves Santos</p><p class="credit-line">Developed with the assistance of Claude.</p><p class="credit-small">Set in Public Sans and Source Serif 4, both under the SIL Open Font License. Icons from Lucide.</p><p class="credit-small"><a href="terms.html">Terms, copyright and privacy</a></p></section>
</div></div>`;
  return { path: 'about.html', active: 'about', title: 'About', description: 'Why English Mastery exists, what it aims to do and how we think people learn a language.', body, bodyClass: 'page-about' };
}

const FAQ = [
  ['Getting started', [
    ['Is this platform suitable for beginners?', 'Yes, if you can read simple English. Lessons marked *Beginner* use short explanations, and every example has a Portuguese translation.\n\nIf you’re starting from absolute zero, switch this site to Portuguese with the PT button, or begin with a basic course or simple videos with images. You can filter the library by level.', [['lessons/verb-to-be.html', 'The verb TO BE, made simple'], ['library.html?level=Beginner', 'See beginner lessons']]],
    ['How should I use this website?', 'Read one lesson, not five. Then use it the same day: say the examples aloud, write two sentences about your life and listen for the pattern in something you watch.\n\nIf you don’t know where to begin, choose the option that describes you on the home page. If you’d like a ready-made plan, follow the one-year plan. If you have a specific question, search for it.', [['index.html#where', 'See where to start'], ['plan.html', 'See the one-year plan']]],
    ['What is the difference between lessons, methods and pillars?', 'Lessons explain English itself, like a verb or a sound. Methods are ways to study, like shadowing. Pillars are the seven areas of English to practice, like listening and speaking.\n\nPick a pillar that needs work, use a method for it and read the lessons that go with it.', [['pillars.html', 'See the seven pillars'], ['methods.html', 'See the methods']]],
    ['I’ve studied for a while and feel stuck. Where do I start?', 'That’s common around level B1, and it usually means the way you study needs to change. There’s a page with what matters from here and a four-week plan.', [['after-b1.html', 'You finished the course. Now what?']]],
    ['Is this platform free?', 'Yes, and nothing here is for sale. Every lesson is open, with no account, no ads and no trial period. Your settings and progress are saved in your own browser and aren’t sent anywhere.'],
  ]],
  ['How learning works', [
    ['Do I need to study grammar?', 'Some, at the right moment. Grammar is most useful when it explains something you’ve already heard or read. It helps least when you memorize rules for sentences you’ve never heard or read.\n\nA good order is: understand it, notice it, look up the explanation, then use it.', [['library.html?category=grammar', 'Grammar that actually matters']]],
    ['Is comprehensible input effective?', 'Yes. Input is all the English you hear and read, and it’s comprehensible when you understand most of it. Researchers broadly agree that you need a lot of it. What they debate is whether input is enough by itself. Speaking, interaction and some attention to grammar also seem to help, especially with making fewer mistakes.\n\nIn practice, spend most of your week listening and reading, but not all of it.', [['lessons/comprehensible-input.html', 'How to use comprehensible input effectively']]],
    ['Should I memorize vocabulary?', 'Reviewing helps, and lists of isolated words help much less. Save words inside a sentence, review them after longer and longer intervals, and look for them in things you read and hear.', [['lessons/learn-phrases.html', 'Learn phrases, not just individual words'], ['lessons/spaced-review.html', 'How to remember what you learn']]],
    ['Can I learn English without translating?', 'Mostly, and it gets easier with time. A quick translation is a good way to understand an abstract word. The problem is translating every sentence.\n\nLink words to images, actions and situations, and choose material that’s easy enough to follow without stopping. You can also hide the translations on this site: open Settings and choose *Tap to reveal*.', [['lessons/stop-translating.html', 'Stop translating everything in your head']]],
  ]],
  ['Fluency and practice', [
    ['How can I become fluent?', 'Listen and read a lot at a level you can follow, speak regularly before you feel ready, and review what you’ve learned. There’s no single trick, and anyone who promises fluency in a few weeks is selling something.\n\nIt also helps to decide what fluent means for you. *I can have a ten-minute conversation about my work* is a clear goal, so you know what to practice.', [['lessons/weekly-plan.html', 'How to build a study week that works']]],
    ['How often should I practice?', 'Daily, if you can, even for a few minutes. Spreading practice out is better for memory than one long session. Twenty to thirty minutes on a normal day and five on a bad one is a realistic plan.', [['lessons/consistency.html', 'Why consistency beats occasional intensive studying']]],
    ['Do I need to lose my accent?', 'No. Everyone has an accent, including native speakers. Work on what affects understanding: sentence rhythm, word stress and clear endings.', [['library.html?category=pronunciation', 'Pronunciation lessons']]],
    ['Which English do you teach?', 'Everyday American English. When British usage differs in a way you’re likely to notice, the lesson says so. Neither one is more correct.'],
  ]],
  ['Using the site', [
    ['Why can’t I hear the examples?', 'The listen buttons use the voices installed on your device, so the sound varies. If no English voice is installed, the site will tell you. You can usually add one in your device’s language or accessibility settings.'],
    ['Will my settings and progress follow me to another device?', 'No. They’re stored only in the browser you’re using now. Clearing that browser’s data erases them.'],
  ]],
];

export function faqPage({ faq = FAQ } = {}) {
  const all = faq.flatMap(([, qs]) => qs);
  const item = ([q, a, links]) => `<details class="faq-item"><summary><h3>${esc(smart(q))}</h3>${icon('plus')}</summary><div class="faq-answer">${blocks(a)}${links ? `<p class="faq-links">${links.map(([h, t]) => `<a href="${h}">${esc(smart(t))}</a>`).join('')}</p>` : ''}</div></details>`;
  const body = `<div class="wrap page-top"><header class="page-head"><h1>Questions, answered honestly</h1><p class="lede">About the site, and about learning English in general.</p><p class="page-new"><a href="index.html#where">New here? See where to start.</a></p></header>
<div class="faq"><div class="faq-tools"><button type="button" class="text-btn" data-faq-toggle aria-pressed="false">Open all answers</button></div>
${faq.map(([group, qs]) => `<section class="faq-group"><h2>${group}</h2><div>${qs.map(item).join('')}</div></section>`).join('')}</div></div>`;
  return {
    path: 'faq.html', active: 'faq', title: 'FAQ', description: 'Is it for beginners? Do I need grammar? How often should I practice? Straight answers about the site and about learning English.', body, bodyClass: 'page-faq',
    jsonLd: { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: all.map(([q, a]) => ({ '@type': 'Question', name: plain(q), acceptedAnswer: { '@type': 'Answer', text: plain(a).replace(/\n+/g, ' ') } })) },
  };
}

export function settingsPage() {
  const body = `<div class="wrap page-top"><header class="page-head"><h1>Settings</h1><p class="lede">Make the site comfortable for your eyes and your pace. Changes apply everywhere, right away.</p></header>
<div class="settings-page">${settingsPanel('page')}
<aside class="preview" aria-label="Preview"><h2>Preview</h2><div class="prose"><p>When you hear a phrase you like, <strong>write it down whole</strong>. The phrase already has the grammar in it, so you don’t have to build it when you speak.</p><ul class="examples"><li><div><p class="ex-en" lang="en">I changed my mind.</p><div class="ex-pt"><button type="button" class="reveal" aria-expanded="false">Show translation</button><p lang="pt-BR">Mudei de ideia.</p></div></div></li></ul></div></aside></div></div>`;
  return { path: 'settings.html', active: 'settings', title: 'Settings', description: 'Theme, text size, motion and reading preferences for English Mastery.', body, bodyClass: 'page-settings' };
}

export function notFoundPage() {
  // GitHub Pages serves this file at any depth, so asset paths need an explicit base.
  const head = `<script>(function(){if(location.protocol==='file:')return;var h=location.hostname,b=/\\.github\\.io$/.test(h)?'/'+location.pathname.split('/')[1]+'/':'/';var p='pt/',l;try{l=localStorage.getItem('em:lang')}catch(x){}if(document.documentElement.lang==='pt-BR')b+=p;else if(location.pathname.indexOf(b+p)===0||l==='"pt"')location.replace(b+p+'404.html');var e=document.createElement('base');e.href=b;document.head.appendChild(e)})()</script>`;
  const body = `<div class="wrap not-found"><p class="nf-line" aria-hidden="true"><s>This page exist.</s></p>${stressHeading('h1', 'This [page] [doesn’t] e[xist].')}<p class="lede">The address may have a typo, or the page may have moved.</p>
<form class="search-form" action="library.html" method="get" role="search"><label class="sr-only" for="nf-q">Search the library</label><div class="field">${icon('search')}<input id="nf-q" name="q" type="search" placeholder="Search for a lesson" autocomplete="off"></div><button class="btn btn-primary" type="submit">Search the library</button></form>
<div class="button-row"><a class="btn btn-quiet" href="index.html">Go to the home page</a><a class="btn btn-quiet" href="library.html">Browse all lessons</a></div></div>`;
  return { path: '404.html', active: '', title: 'Page not found', description: 'This page doesn’t exist. Search the library or go back to the home page.', body, head, noindex: true, bodyClass: 'page-404' };
}
