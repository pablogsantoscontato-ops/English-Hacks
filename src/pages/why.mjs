/** Why learn English: what it can open, with facts linked to their sources and no promises. */
import { esc, smart } from '../lib/markdown.mjs';
import { categoryTile, icon } from '../components/primitives.mjs';

const source = (href, label) => `<a href="${href}" target="_blank" rel="noopener">${label}<span class="sr-only"> (opens in a new tab)</span></a>`;

/** Checked in December 2026. */
const FACTS = [
  ['1.5 billion', 'people speak English. About three in four learned it as an additional language, just like you.', 'https://www.ethnologue.com/insights/most-spoken-language/', 'Source: Ethnologue', '1,5 bilhão'],
  ['49%', 'of websites are in English, among those whose language is known. Portuguese is on about 4%.', 'https://w3techs.com/technologies/overview/content_language', 'Source: W3Techs, December 2026'],
  ['85%', 'of the scientific articles indexed in large databases in 2023 were written in English.', 'https://doi.org/10.1002/asi.70055', 'Source: Pradier and others, 2026'],
];

const DOORS = [
  { icon: 'briefcase', title: 'Career', text: 'More openings become possible: companies that work with other countries, remote jobs, clients abroad and roles that ask for English. It adds to what you already know how to do.', now: 'You read the job ad to the end, instead of closing it when you see “English required”.', link: ['lessons/polite-requests.html', 'How to ask without sounding rude'] },
  { icon: 'graduation-cap', title: 'Study', text: 'Books, research, free courses and lectures often come out first in English, and many are never translated. You can also apply for exchange programs and scholarships that ask for it.', now: 'You search for a question in English and find ten more explanations.', link: ['methods/extensive-reading.html', 'Read a lot, starting easy'] },
  { icon: 'clapperboard', title: 'Culture', text: 'Films, series, songs, games and books arrive as they were made. Jokes, accents and wordplay that disappear in translation start to make sense.', now: 'You laugh at the joke before the subtitle appears.', link: ['lessons/use-subtitles.html', 'Use subtitles without depending on them'] },
  { icon: 'users', title: 'People', text: 'English is often the shared language between people from different countries. You don’t need to talk to Americans to use it. It also works with someone from Japan, Germany or Egypt.', now: 'You make a friend you could never have talked to before.', link: ['lessons/keep-a-conversation-going.html', 'Keep a conversation going'] },
  { icon: 'plane', title: 'Travel', text: 'Airports, hotels and tourist areas usually have someone who speaks English. You solve problems, ask for tips and get to know the place beyond the guidebook.', now: 'Your flight is canceled and you sort it out yourself.', link: ['lessons/say-it-another-way.html', 'What to do when you don’t know the word'] },
  { icon: 'laptop', title: 'Technology', text: 'Programming languages, manuals, forums and new tools tend to use English first. You can follow what’s new without waiting for someone to translate it.', now: 'You read the error message and understand what it wants.', link: ['methods/contextual-learning.html', 'Learn from context'] },
  { icon: 'globe', title: 'Living abroad', text: 'If you want to live in an English-speaking country, the language helps with everything: work, renting, school, the doctor and making friends. It makes you depend less on others.', now: 'You make your own appointment by phone.', link: ['methods/conversation-practice.html', 'Practice conversation'] },
  { icon: 'sprout', title: 'You', text: 'Learning a language shows you that you can do hard things a little at a time. You get used to making mistakes, and you see your own language and culture with new eyes.', now: 'You notice that you thought of something straight in English.', link: ['lessons/narrate-your-day.html', 'Start thinking in English'] },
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

const rows = (list) => `<dl class="together">${list.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;

export function whyPage({ lang = 0 }) {
  const body = `<div class="wrap page-top">
<header class="page-head"><h1>What English can open for you</h1><p class="lede">English isn’t only a school subject or a line on your résumé. It’s a key to jobs, ideas, stories and people that may be out of reach today.</p><p class="page-intro">This page shows what can change in your career, in your studies, in culture and in daily life, without promising miracles.</p><div class="button-row"><a class="btn btn-primary" href="#doors">See the doors it opens</a><a class="btn btn-quiet" href="index.html#where">See where to start</a></div></header>
<section class="why-facts" aria-labelledby="why-facts-title"><h2 id="why-facts-title">The size of this language</h2><ul>${FACTS.map(([n, text, href, label, pt]) => `<li><strong>${lang ? pt || n : n}</strong><p>${text}</p>${source(href, label)}</li>`).join('')}</ul></section>
</div>
<section class="section wrap" id="doors"><div class="section-head"><h2>Eight doors English opens</h2><p>You don’t need all of them. Look for the one that makes you want to start.</p></div>
<ul class="doors">${DOORS.map((d) => `<li>${categoryTile(d)}<h3>${d.title}</h3><p>${esc(smart(d.text))}</p><p class="door-now"><span>In real life:</span> ${esc(smart(d.now))}</p><a href="${d.link[0]}">${esc(smart(d.link[1]))}${icon('arrow-right')}</a></li>`).join('')}</ul></section>
<section class="section section-tint" id="work"><div class="wrap"><div class="section-head"><h2>Does English really change your salary?</h2><p>Research finds a link between English and higher pay, and it varies a lot from place to place.</p></div>
<dl class="together"><div><dt>In India</dt><dd>Men who spoke fluent English earned 34% more per hour, on average, than men who spoke none, even after considering age, schooling and region. ${source('https://doi.org/10.1086/668277', 'Read the study by Azam, Chin and Prakash, 2013')}</dd></div>
<div><dt>In Poland</dt><dd>Workers with good English earned over 50% more than those with none or only a conversational level, according to the researchers’ estimates. ${source('https://doi.org/10.1007/s12122-019-09291-2', 'Read the study by Adamchik and others, 2019')}</dd></div></dl>
<p class="keep-note"><strong>Read this carefully:</strong> these numbers come from other countries, and each job market is different. English can help a lot, but nobody can promise you a raise.</p></div></section>
<section class="section wrap"><div class="section-head"><h2>What changes in daily life</h2><p>The biggest difference is needing fewer people in the middle.</p></div>
<div class="table-wrap"><table><thead><tr>${HEAD.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${CHANGE.map((r) => `<tr>${r.map((c, i) => `<td data-label="${HEAD[i]}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>
<section class="section section-tint"><div class="wrap"><div class="section-head"><h2>What English isn’t</h2><p>It matters, and it also helps to see it in its real size.</p></div>${rows(LIMITS)}</div></section>
<section class="section wrap" id="reason"><div class="section-head"><h2>Find your reason</h2><p>On the days when motivation drops, a clear reason helps you come back.</p></div>
<ol class="daily">${START.map(([t, d]) => `<li><h3>${t}</h3><p>${d}</p></li>`).join('')}</ol>
<div class="button-row section-more"><a class="btn btn-primary" href="index.html#where">See where to start</a><a class="btn btn-quiet" href="plan.html">See the one-year plan</a></div></section>`;
  return {
    path: 'why-english.html', active: 'why', title: 'Why learn English', bodyClass: 'page-why', body,
    description: 'What English can open in your career, studies, culture, travel and daily life, with real numbers and no miracle promises.',
  };
}
