/** Why learn English: what it can open, with facts linked to their sources and no promises. */
import { esc, smart } from '../lib/markdown.mjs';
import { icon, speakButton } from '../components/primitives.mjs';

const source = (href, label) => `<a href="${href}" target="_blank" rel="noopener">${label}<span class="sr-only"> (opens in a new tab)</span></a>`;

/** Checked in December 2026. */
const FACTS = [
  ['1.5 billion', 'people speak English. About three in four learned it as an additional language, just like you.', 'https://www.ethnologue.com/insights/most-spoken-language/', 'Source: Ethnologue', '1,5 bilhão'],
  ['49%', 'of websites are in English, among those whose language is known. Portuguese is on about 4%.', 'https://w3techs.com/technologies/overview/content_language', 'Source: W3Techs, December 2026'],
  ['85%', 'of the scientific articles indexed in large databases in 2023 were written in English.', 'https://doi.org/10.1002/asi.70055', 'Source: Pradier and others, 2026'],
];

const DOORS = [
  { icon: 'briefcase', title: 'Career', say: ['You’re hired!', 'Você está contratado!'], text: 'More openings become possible: companies that work with other countries, remote jobs, clients abroad and roles that ask for English. It adds to what you already know how to do.', link: ['lessons/polite-requests.html', 'How to ask without sounding rude'] },
  { icon: 'graduation-cap', title: 'Study', say: ['I got the scholarship!', 'Consegui a bolsa!'], text: 'Books, research, free courses and lectures often come out first in English, and many are never translated. You can also apply for exchange programs and scholarships that ask for it.', link: ['methods/extensive-reading.html', 'Read a lot, starting easy'] },
  { icon: 'clapperboard', title: 'Culture', say: ['That was hilarious.', 'Isso foi hilário.'], text: 'Films, series, songs, games and books arrive as they were made. Jokes, accents and wordplay that disappear in translation start to make sense.', link: ['lessons/use-subtitles.html', 'Use subtitles without depending on them'] },
  { icon: 'users', title: 'People', say: ['It’s great to finally meet you.', 'Que bom finalmente te conhecer.'], text: 'English is often the shared language between people from different countries. You don’t need to talk to Americans to use it. It also works with someone from Japan, Germany or Egypt.', link: ['lessons/keep-a-conversation-going.html', 'Keep a conversation going'] },
  { icon: 'plane', title: 'Travel', say: ['Could you help me with my flight?', 'Você pode me ajudar com o meu voo?'], text: 'Airports, hotels and tourist areas usually have someone who speaks English. You solve problems, ask for tips and get to know the place beyond the guidebook.', link: ['lessons/say-it-another-way.html', 'What to do when you don’t know the word'] },
  { icon: 'laptop', title: 'Technology', say: ['It finally works!', 'Finalmente funcionou!'], text: 'Programming languages, manuals, forums and new tools tend to use English first. You can follow what’s new without waiting for someone to translate it.', link: ['methods/contextual-learning.html', 'Learn from context'] },
  { icon: 'globe', title: 'Living abroad', say: ['I’d like to make an appointment.', 'Eu gostaria de marcar uma consulta.'], text: 'If you want to live in an English-speaking country, the language helps with everything: work, renting, school, the doctor and making friends. It makes you depend less on others.', link: ['methods/conversation-practice.html', 'Practice conversation'] },
  { icon: 'sprout', title: 'You', say: ['I can do this.', 'Eu consigo fazer isso.'], text: 'Learning a language shows you that you can do hard things a little at a time. You get used to making mistakes, and you see your own language and culture with new eyes.', link: ['lessons/narrate-your-day.html', 'Start thinking in English'] },
];

const DAY = [
  ['On the way to work', 'A song you’ve known for years comes on, and for the first time you understand the chorus.'],
  ['At work', 'An email arrives in English. You answer it without opening the translator.'],
  ['At lunch', 'You watch a video by someone on the other side of the world and learn something new.'],
  ['In the evening', 'You turn on your series and laugh before the subtitle appears.'],
  ['Before bed', 'You notice that a thought came straight in English.'],
];

const HEAD = ['Without English', 'With English'];
const CHANGE = [
  ['You wait for the translation', 'You go straight to the source'],
  ['You see the world through what reached your language', 'You compare different points of view'],
  ['You ask someone to speak for you', 'You speak for yourself, even with mistakes'],
  ['Your opportunities are close to home', 'Some of them can also be far away'],
];

const LIMITS = [
  ['It isn’t a measure of intelligence', 'Not speaking English says nothing about how capable you are. Many people never had good access to it.'],
  ['It doesn’t replace your profession', 'English opens the door. What you know how to do is still what keeps you inside.'],
  ['It doesn’t replace Portuguese', 'You add a language. You don’t swap one culture for another, and you can keep your accent.'],
  ['It isn’t too late', 'Adults learn languages too. It takes months and years of contact, not a perfect age.'],
];

const START = [
  ['Choose one reason', 'Pick the door that matters most to you today. One is enough.'],
  ['Turn it into a scene', 'Write down something you want to do in English, such as watching a series without subtitles or talking to a client.'],
  ['Use it to choose', 'Look for videos, texts and conversations about that. Your reason tells you what to learn first.'],
];

/** An open door with a way out of it. Decoration: the page says the same thing in words. */
const say = (x, y, w, text) => `<g class="d-say"><rect class="d-bubble" x="${x}" y="${y}" width="${w}" height="38" rx="19"/><text x="${x + w / 2}" y="${y + 25}" text-anchor="middle">${text}</text></g>`;
const DOOR = `<svg class="door-art" viewBox="0 0 520 440" aria-hidden="true" focusable="false" lang="en">
<polygon class="d-light" points="192,384 372,384 480,440 60,440"/>
<path class="d-frame" d="M180 384V132a102 102 0 0 1 204 0v252z"/>
<clipPath id="doorway"><path d="M192 384V134a90 90 0 0 1 180 0v250z"/></clipPath>
<g clip-path="url(#doorway)"><rect class="d-sky" x="192" y="40" width="180" height="344"/><circle class="d-sun" cx="300" cy="170" r="34"/><path class="d-far" d="M180 262q50-70 104-14t100-30v170H180z"/><path class="d-near" d="M180 300q70-42 124-8t80-12v110H180z"/><path class="d-path" d="M228 384q30-34 58-46t22-42q18 26-4 50t-8 38z"/></g>
<g class="d-door"><path class="d-leaf" d="M372 384V134C392 92 440 66 478 78V424z"/><path class="d-panel" d="M392 222V150c16-24 44-40 66-38v104z"/><path class="d-panel" d="M392 364V250l66-8v146z"/><circle class="d-knob" cx="464" cy="232" r="7"/></g>
${say(70, 110, 124, 'You’re hired!')}${say(26, 184, 178, 'Nice to meet you!')}${say(58, 258, 158, 'Welcome aboard!')}
</svg>`;

const FACT_ART = [
  '<div class="fact-dots" aria-hidden="true"><span></span><span></span><span></span><span class="is-native"></span></div>',
  '<div class="fact-bar" aria-hidden="true"><span style="width:49%"></span></div>',
  '<div class="fact-bar" aria-hidden="true"><span style="width:85%"></span></div>',
];
const translation = (pt) => `<div class="ex-pt"><button type="button" class="reveal" aria-expanded="false">Show translation</button><p lang="pt-BR">${esc(smart(pt))}</p></div>`;

export function whyPage({ lang = 0 }) {
  const door = (d) => `<li><div class="door-top"><span class="door-arch">${icon(d.icon)}</span>${speakButton(d.say[0])}</div><h3>${d.title}</h3><p class="door-text">${esc(smart(d.text))}</p>
<div class="door-say"><p class="ex-en" lang="en">${esc(smart(d.say[0]))}</p>${translation(d.say[1])}</div><a class="door-go" href="${d.link[0]}">${esc(smart(d.link[1]))}${icon('arrow-right')}</a></li>`;
  const body = `<div class="wrap page-top"><div class="digest-hero">
<header class="page-head"><h1>What English can open for you</h1><p class="lede">English isn’t only a school subject or a line on your résumé. It’s a key to jobs, ideas, stories and people that may be out of reach today.</p><div class="button-row"><a class="btn btn-primary" href="#doors">See the doors it opens</a><a class="btn btn-quiet" href="#reason">Find your reason</a></div></header>
${DOOR}</div></div>
<section class="section wrap" data-reveal><div class="section-head"><h2>The size of this language</h2><p>When you learn English, you join one of the biggest conversations in the world.</p></div>
<ul class="why-facts">${FACTS.map(([n, text, href, label, pt], i) => `<li><strong>${lang ? pt || n : n}</strong>${FACT_ART[i]}<p>${text}</p>${source(href, label)}</li>`).join('')}</ul></section>
<section class="section section-tint" id="doors" data-reveal><div class="wrap"><div class="section-head"><h2>Eight doors English opens</h2><p>You don’t need all of them. Look for the one that makes you want to start.</p></div>
<ul class="doors">${DOORS.map(door).join('')}</ul></div></section>
<section class="section wrap" id="day" data-reveal><div class="section-head"><h2>Imagine an ordinary day</h2><p>The big change shows up in small moments like these.</p></div>
<ol class="day">${DAY.map(([t, d]) => `<li><h3>${t}</h3><p>${esc(d)}</p></li>`).join('')}</ol>
<div class="section-head map-head"><h2>What changes for you</h2><p>The biggest difference is needing fewer people in the middle.</p></div>
<div class="digest-moves" role="table" aria-label="What changes for you"><div role="row">${HEAD.map((h) => `<span role="columnheader">${h}</span>`).join('')}</div>${CHANGE.map(([a, b]) => `<div role="row"><span role="cell">${a}</span><span role="cell">${icon('arrow-right')}<span>${b}</span></span></div>`).join('')}</div></section>
<section class="section section-tint" id="work" data-reveal><div class="wrap"><div class="section-head"><h2>Does English really change your salary?</h2><p>Research finds a link between English and higher pay, and it varies a lot from place to place.</p></div>
<dl class="together"><div><dt>In India</dt><dd>Men who spoke fluent English earned 34% more per hour, on average, than men who spoke none, even after considering age, schooling and region. ${source('https://doi.org/10.1086/668277', 'Read the study by Azam, Chin and Prakash, 2013')}</dd></div>
<div><dt>In Poland</dt><dd>Workers with good English earned over 50% more than those with none or only a conversational level, according to the researchers’ estimates. ${source('https://doi.org/10.1007/s12122-019-09291-2', 'Read the study by Adamchik and others, 2019')}</dd></div></dl>
<p class="keep-note"><strong>Read this carefully:</strong> these numbers come from other countries, and each job market is different. English can help a lot, but nobody can promise you a raise.</p></div></section>
<section class="section wrap" data-reveal><div class="section-head"><h2>What English isn’t</h2><p>It matters, and it also helps to see it in its real size.</p></div>
<ul class="why-limits">${LIMITS.map(([t, d]) => `<li><h3>${t}</h3><p>${esc(d)}</p></li>`).join('')}</ul></section>
<section class="section section-tint" id="reason" data-reveal><div class="wrap"><div class="section-head"><h2>Find your reason</h2><p>On the days when motivation drops, a clear reason helps you come back.</p></div>
<ol class="daily">${START.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol></div></section>
<section class="wrap why-end" data-reveal><div class="closing"><h2>You don’t need to be ready. You need to start.</h2><p>Everyone who speaks English as an additional language once knew only a few words. Your first step can be a four-minute lesson, today.</p><div class="button-row"><a class="btn btn-primary" href="index.html#where">See where to start</a><a class="btn btn-quiet" href="plan.html">See the one-year plan</a></div></div></section>`;
  return {
    path: 'why-english.html', active: 'why', title: 'Why learn English', bodyClass: 'page-why', body,
    description: 'What English can open in your career, studies, culture, travel and daily life, with real numbers and no miracle promises.',
  };
}
