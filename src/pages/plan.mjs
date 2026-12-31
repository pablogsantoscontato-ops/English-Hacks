/** A suggested year of study in six stages. It is a sample, not a tested program, and the page says so. */
import { esc, smart } from '../lib/markdown.mjs';
import { icon, speakButton } from '../components/primitives.mjs';

const HOURS_URL = 'https://support.cambridgeenglish.org/hc/en-gb/articles/202838506-Guided-learning-hours';

/** `mix` is minutes a day: listening and reading, review, speaking. Each one adds up to 40. */
const STAGES = [
  {
    id: 'hello', when: 'Weeks 1 and 2', title: 'Say hello', mix: [20, 10, 10],
    goal: 'Greet people, introduce yourself and get used to studying every day.',
    todo: ['Learn ten short greetings as whole phrases.', 'Listen to each one, then say it out loud with the speaker.', 'Choose a fixed time of day to study and keep to it.'],
    say: [['Hi, I’m Ana. Nice to meet you.', 'Oi, eu sou a Ana. Prazer em conhecer você.'], ['How’s it going?', 'Tudo bem?'], ['Pretty good. How about you?', 'Tudo bem. E você?']],
    methods: ['vocabulary-chunking', 'shadowing'], lessons: ['verb-to-be', 'contractions', 'age-and-have', 'consistency'],
    ready: 'You can greet someone and say your name, your age and where you’re from without reading.',
  },
  {
    id: 'understand', when: 'Weeks 3 to 8', title: 'Understand first', mix: [25, 10, 5],
    goal: 'Listen a lot to English you can mostly follow.',
    todo: ['Listen to short, easy audio or video with a clear topic.', 'Play the same piece again on another day.', 'Save three phrases a day and review them the next day.'],
    say: [['Could you say that again?', 'Você pode repetir?'], ['What does that mean?', 'O que isso quer dizer?'], ['I don’t get it.', 'Não entendi.']],
    methods: ['comprehensible-input', 'repeated-listening', 'spaced-repetition'], lessons: ['statements-and-questions', 'comprehensible-input', 'use-subtitles', 'stop-translating'],
    ready: 'You get the main idea of an easy video the first time, even when you miss words.',
  },
  {
    id: 'sentences', when: 'Months 3 and 4', title: 'Build your own sentences', mix: [20, 10, 10],
    goal: 'Take phrases you already know and change them to talk about your life.',
    todo: ['Pick one phrase and write three true sentences with it.', 'Close the notes and try to remember them.', 'Look at one grammar point only when it explains something you heard.'],
    say: [['Do you want to grab a coffee?', 'Quer tomar um café?'], ['I have to work tomorrow.', 'Tenho que trabalhar amanhã.'], ['It’s really hot today.', 'Está muito quente hoje.']],
    methods: ['retrieval-practice', 'contextual-learning'], lessons: ['learn-phrases', 'missing-subject', 'do-and-does'],
    ready: 'You can write five simple sentences about your day without translating each word.',
  },
  {
    id: 'aloud', when: 'Months 5 and 6', title: 'Speak out loud, on your own', mix: [15, 10, 15],
    goal: 'Get used to speaking English while nobody is listening.',
    todo: ['Describe what you’re doing for two minutes.', 'Repeat a short clip with the speaker, copying the rhythm.', 'Record yourself once a week and keep the recordings.'],
    say: [['I’m making dinner.', 'Estou fazendo o jantar.'], ['I need to buy some milk.', 'Preciso comprar leite.'], ['What was I looking for?', 'O que eu estava procurando?']],
    methods: ['self-talk', 'thinking-in-english', 'pronunciation-training'], lessons: ['narrate-your-day', 'stop-freezing', 'final-consonants'],
    ready: 'You can talk to yourself for two minutes, with pauses, and keep going.',
  },
  {
    id: 'people', when: 'Months 7 to 9', title: 'Talk with people', mix: [15, 5, 20],
    goal: 'Use what you already know in real conversations, even if you make mistakes.',
    todo: ['Have one or two short conversations a week, online or in person.', 'On the other days, prepare a topic out loud.', 'After each conversation, write down one thing you wanted to say and couldn’t.'],
    say: [['What do you do for fun?', 'O que você faz para se divertir?'], ['How do you say this in English?', 'Como se diz isso em inglês?'], ['That sounds great!', 'Parece ótimo!']],
    methods: ['conversation-practice', 'timed-retelling'], lessons: ['keep-a-conversation-going', 'say-it-another-way', 'polite-requests'],
    ready: 'You can keep a ten-minute conversation about familiar topics, even with mistakes.',
  },
  {
    id: 'live', when: 'Months 10 to 12', title: 'Use English in your free time', mix: [20, 5, 15],
    goal: 'Do things you already enjoy in English and get used to different voices.',
    todo: ['Watch a series with English captions.', 'Read something easy just because you like it.', 'Look at your repeated mistakes and work on one at a time.'],
    say: [['I’m looking forward to it.', 'Estou ansioso por isso.'], ['It depends.', 'Depende.'], ['I’ve been learning English for a year.', 'Estudo inglês há um ano.']],
    methods: ['extensive-listening', 'extensive-reading', 'many-voices'], lessons: ['connected-speech', 'phrasal-verbs', 'useful-mistakes'],
    ready: 'You already do some of your free-time activities in English. Now choose a goal and repeat the plan with harder material.',
  },
];
const MIX = ['Listening and reading', 'Review', 'Speaking out loud'];

/** Cambridge English's hours from zero, divided by minutes a day, every day of the year. */
const PACE = [
  ['A2, everyday basics', '180 to 200 hours', 'about 18 months', '9 to 10 months', 'about 6 months'],
  ['B1, familiar topics and travel', '350 to 400 hours', 'about 3 years', 'about 18 months', 'about 1 year'],
  ['B2, comfortable conversation', '500 to 600 hours', '4 to 5 years', 'a little over 2 years', 'about 18 months'],
];
const PACE_HEAD = ['Level', 'Hours from zero', '20 min a day', '40 min a day', '60 min a day'];

const doneFlag = `<span class="done-flag" hidden>${icon('circle-check')}<span class="sr-only">Learned</span></span>`;
const link = (map, slug, dir) => {
  const x = map.get(slug);
  if (!x) throw new Error(`plan.mjs: ${dir}/${slug} doesn't exist`);
  return `<li${dir === 'lessons' ? ` data-lesson="${slug}"` : ''}><a href="${dir}/${slug}.html">${esc(smart(x.title))}</a>${dir === 'lessons' ? doneFlag : ''}</li>`;
};

const stage = (s, i, lessons, methods) => `<section class="pillar stage" id="stage-${s.id}" aria-labelledby="stage-${s.id}-title">
<header class="pillar-head"><span class="tile" aria-hidden="true">${i + 1}</span><h2 id="stage-${s.id}-title">${s.title}</h2><p><strong>${s.when}</strong></p><p>${esc(s.goal)}</p></header>
<div class="pillar-body">
<div class="stage-mix"><h3>Your 40 minutes</h3><div class="mix-bar" aria-hidden="true">${s.mix.map((m) => `<span style="flex-grow:${m}"></span>`).join('')}</div><ul>${s.mix.map((m, k) => `<li><strong>${m} min</strong> <span>${MIX[k]}</span></li>`).join('')}</ul></div>
<div class="pillar-how"><h3>What to do</h3><ul>${s.todo.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
<div class="stage-say"><h3>Phrases to start using</h3><ul>${s.say.map(([en, br]) => `<li>${speakButton(en)}<div><p lang="en">${esc(en)}</p><p lang="pt-BR">${esc(br)}</p></div></li>`).join('')}</ul></div>
<div class="pillar-links"><div><h3>Methods for this stage</h3><ul class="link-list">${s.methods.map((x) => link(methods, x, 'methods')).join('')}</ul></div><div><h3>Lessons for this stage</h3><ul class="link-list">${s.lessons.map((x) => link(lessons, x, 'lessons')).join('')}</ul></div></div>
<p class="stage-ready"><strong>Move on when:</strong> <span>${esc(s.ready)}</span></p>
</div></section>`;

export function planPage({ bySlug, methodBySlug }) {
  const body = `<div class="wrap page-top">
<header class="page-head"><h1>A one-year plan to learn English</h1><p class="lede">Six stages, about 40 minutes a day. You start with greetings, train your ear, and then speak a little more at each step.</p><p class="page-intro">This is a suggested schedule, not a promise or an official program. If a stage takes you longer, stay in it. If you already know some English, start at the first stage whose “Move on when” you can’t do yet.</p><p class="page-intro"><a href="after-b1.html">Do you feel stuck? This page is for you.</a></p></header>
<nav aria-label="Stages"><ol class="path">${STAGES.map((s) => `<li><a href="#stage-${s.id}"><span class="path-title">${s.title}</span><span class="path-sum">${esc(s.goal)}</span></a><span class="path-meta">${s.when}</span></li>`).join('')}</ol></nav>
</div>
<div class="wrap pillars">${STAGES.map((s, i) => stage(s, i, bySlug, methodBySlug)).join('\n')}</div>
<section class="section section-tint"><div class="wrap">
<div class="section-head"><h2>How long does it really take?</h2><p>It depends mostly on how many hours you study. The hours below are Cambridge English’s estimates for guided study, and we worked out how many months they take. On your own, it can take longer.</p></div>
<div class="table-wrap"><table><thead><tr>${PACE_HEAD.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${PACE.map((row) => `<tr>${row.map((c, i) => `<td data-label="${PACE_HEAD[i]}">${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>
<p class="plan-note">By this count, one year at 40 minutes a day is about 240 hours: past A2 and on the way to B1. That’s enough for simple conversations, not for perfect English.</p>
<div class="button-row section-more"><a class="btn btn-quiet" href="${HOURS_URL}" target="_blank" rel="noopener">See Cambridge’s estimates${icon('external-link')}<span class="sr-only">(opens in a new tab)</span></a></div>
</div></section>
<section class="section wrap"><div class="section-head"><h2>When life gets in the way</h2><p>Bad week? Do ten minutes a day: five of listening and five of review. Missed a few days? Continue where you stopped. You don’t need to make up for the lost days.</p></div><div class="button-row"><a class="btn btn-primary" href="#stage-hello">Start with stage 1</a><a class="btn btn-quiet" href="lessons/weekly-plan.html">Build a study week</a></div></section>`;
  return {
    path: 'plan.html', active: 'plan', title: 'Study plan', bodyClass: 'page-plan', body,
    description: 'A suggested one-year schedule to learn English in six stages, with what to do each day and the lessons and methods for each stage.',
  };
}
