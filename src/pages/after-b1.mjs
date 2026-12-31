/** For people who finished a course, reached about B1 and feel stuck. General advice, except the two sources linked on the page. */
import { esc, smart } from '../lib/markdown.mjs';
import { categoryTile, icon } from '../components/primitives.mjs';

const RICHARDS = 'https://professorjackrichards.com/wp-content/uploads/moving-beyond-the-plateau.pdf';
const CEFR = 'https://www.coe.int/en/web/common-european-framework-reference-languages/table-1-cefr-3.3-common-reference-levels-global-scale';

const REASONS = [
  ['Progress gets harder to see', 'At first, every class gave you something you could use that same day. Now the new words are less common, so you still improve, but it’s harder to notice.'],
  ['You understand more than you can say', 'You recognize many words but can’t remember them when you speak. To use them, you have to practice saying them, not only hearing them.'],
  ['What you know is enough to get by', 'When simple phrases are enough, you don’t need to use new ones. You speak faster, but always with the same phrases.'],
];

const KEEP = [
  ['Contact with English every day', 'Even ten minutes count. Choose something you like and can follow, not something so hard that it discourages you.'],
  ['Speaking, even with mistakes', 'Talk to someone or to yourself. Don’t wait until you feel ready, because that feeling may never come.'],
  ['A short review', 'On a bad day, review what you already have and add nothing new. That way you don’t forget the phrases you know.'],
  ['Things you enjoy', 'Rewatch an episode or reread an easy text. Easy English is still practice, and it reminds you how much you understand.'],
  ['A shorter version of your routine', 'If thirty minutes feel like too much, do five. Keeping a habit is easier than starting again.'],
];

const SHIFT_HEAD = ['Until now', 'From here on'];
const SHIFT = [
  ['The course decided what came next', 'You choose, based on what you want to do in English'],
  ['A new grammar topic every week', 'The grammar you know, used without stopping to think'],
  ['Audio made for students', 'Easy real content, then harder real content'],
  ['Single words from a list', 'Whole phrases taken from things you watch and read'],
  ['Exercises with one right answer', 'Talking, writing and fixing the mistakes you repeat'],
];

const FOCUS = [
  { id: 'listen', icon: 'ear', title: 'Hours of real listening', why: 'Course audio is usually slow and clear. In real speech, people join words and drop sounds, and you only get used to that by listening a lot.', todo: ['Listen every day to something where you get the main idea.', 'Once a week, take one hard minute and replay it with the transcript.'], methods: ['extensive-listening', 'repeated-listening', 'many-voices'], lessons: ['improve-listening', 'connected-speech'] },
  { id: 'speak', icon: 'mic', title: 'Speaking every week', why: 'This is how English you understand becomes English you use. It’s also easy to drop when the course ends.', todo: ['Have a real conversation at least once a week.', 'On other days, tell the same story three times, a little faster each time.'], methods: ['conversation-practice', 'timed-retelling', 'self-talk'], lessons: ['keep-a-conversation-going', 'fillers'] },
  { id: 'phrases', icon: 'book-open', title: 'Phrases instead of single words', why: 'You already have words for a lot of everyday life. What makes you sound better now is knowing which words go together.', todo: ['Save five phrases a week from things you watched or read.', 'Use each one in a sentence about your life, then review it days later.'], methods: ['vocabulary-chunking', 'extensive-reading', 'spaced-repetition'], lessons: ['collocations', 'phrasal-verbs', 'textbook-english'] },
  { id: 'fix', icon: 'spell-check', title: 'The mistakes you always repeat', why: 'Some errors became habits because people understand you anyway. Without attention, they tend to stay.', todo: ['Write down three mistakes you keep making.', 'Work on only one for two weeks, and ask someone to correct that one.'], methods: ['deliberate-practice'], lessons: ['useful-mistakes', 'present-perfect-vs-past-simple'] },
];

const SYMPTOMS = [
  ['I understand my teacher, but not movies', 'You’re used to slow, clear speech. Watch short scenes with English captions, then without.', 'captioned-video'],
  ['I know the words, but freeze when I speak', 'You’ve practiced recognizing words, not saying them. Start by speaking alone for five minutes a day.', 'self-talk'],
  ['I always use the same words', 'Choose one phrase in the morning and find a way to use it before the day ends.', 'vocabulary-chunking'],
  ['I still translate in my head', 'Go back to material so easy that you don’t need to translate.', 'thinking-in-english'],
  ['I study, but forget everything', 'Test yourself instead of rereading, with a few days between reviews.', 'spaced-repetition'],
];

const WEEKS = [
  ['Record your English today', 'Record yourself talking for two minutes. Write down what you want English for and what bothers you most.', 'Week 1'],
  ['Choose what to listen to', 'Choose one series, podcast or channel you like and spend 20 minutes a day with it.', 'Week 2'],
  ['Start speaking', 'Keep listening and add ten minutes of speaking a day. Schedule your first conversation.', 'Week 3'],
  ['Fix one thing', 'Choose one mistake you repeat and pay attention to it when you speak. Then keep listening and speaking every day.', 'Week 4'],
];

const SIGNS = [
  ['Every two months', 'Record two minutes on the same topic and compare. Look for shorter pauses and more varied phrases.'],
  ['With the same video', 'Save a clip that’s hard today. Watch it again in two months, without captions.'],
  ['In conversation', 'Notice how long you can talk before you get lost, not how many mistakes you make.'],
];

const links = (map, slugs, dir) => slugs.map((slug) => {
  const x = map.get(slug);
  if (!x) throw new Error(`after-b1.mjs: ${dir}/${slug} doesn't exist`);
  return `<li><a href="${dir}/${slug}.html">${esc(smart(x.title))}</a></li>`;
}).join('');
const rows = (list) => `<dl class="together">${list.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>`;
const outside = (href, label, cls = 'btn btn-quiet') => `<a class="${cls}" href="${href}" target="_blank" rel="noopener">${label}${icon('external-link')}<span class="sr-only">(opens in a new tab)</span></a>`;

export function afterB1Page({ bySlug, methodBySlug }) {
  const focus = (f) => `<section class="pillar" id="focus-${f.id}" aria-labelledby="focus-${f.id}-title">
<header class="pillar-head">${categoryTile(f)}<h3 class="focus-title" id="focus-${f.id}-title">${f.title}</h3></header>
<div class="pillar-body"><div><h4>Why it matters now</h4><p>${esc(f.why)}</p></div><div class="pillar-how"><h4>What to do</h4><ul>${f.todo.map((t) => `<li>${esc(t)}</li>`).join('')}</ul></div>
<div class="pillar-links"><div><h4>Methods that help</h4><ul class="link-list">${links(methodBySlug, f.methods, 'methods')}</ul></div><div><h4>Lessons to start with</h4><ul class="link-list">${links(bySlug, f.lessons, 'lessons')}</ul></div></div></div></section>`;
  const body = `<div class="wrap page-top">
<header class="page-head"><h1>You finished the course. Now what?</h1><p class="lede">You’ve studied for a year or more, you’re around B1, and it feels like you stopped improving. You didn’t do anything wrong. You’ve reached the point where the way you study has to change.</p><p class="page-intro">This page shows what matters from here on and gives you a simple place to start.</p><div class="button-row"><a class="btn btn-primary" href="#first-month">Go to the four-week plan</a><a class="btn btn-quiet" href="#keep">What to keep doing</a><a class="btn btn-quiet" href="#stuck">Find where you’re stuck</a></div></header>
</div>
<section class="section section-tint"><div class="wrap">
<div class="section-head"><h2>Why it feels like you stopped</h2><p>It’s so common that it has a name: the intermediate plateau.</p></div>
${rows(REASONS)}
<div class="research after-source"><h3>B1 doesn’t mean understanding everything</h3><p>In the European scale, someone at B1 understands the main points of clear speech about familiar topics. Getting lost in a movie or in a fast group conversation is expected at this level. It isn’t a sign that your course failed.</p><p class="research-note">Cambridge English estimates 150 to 200 more hours of guided study to go from B1 to B2.</p><div class="button-row">${outside(CEFR, 'See the European scale')}${outside(RICHARDS, 'Read about the plateau')}</div></div>
<div class="section-head map-head" id="keep"><h2>What to keep doing, even when nothing seems to change</h2><p>Feeling stuck doesn’t mean you stopped learning. On those days, do less, but don’t stop doing these five things.</p></div>
${rows(KEEP)}
<p class="keep-note"><strong>What to avoid:</strong> starting over from zero, changing apps every week or waiting for motivation to come back. If you’re tired, rest for a day or two and start again with five minutes.</p>
</div></section>
<section class="section wrap"><div class="section-head"><h2>What changes now</h2><p>The course gave you the base. If you keep studying the same way, you gain less and less. So the activities need to change.</p></div>
<div class="table-wrap"><table><thead><tr>${SHIFT_HEAD.map((h) => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${SHIFT.map((r) => `<tr>${r.map((c, i) => `<td data-label="${SHIFT_HEAD[i]}">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></section>
<div class="wrap after-focus"><div class="section-head"><h2>The four things that matter most</h2><p>You don’t need to do everything at once. Do a little of the first two every week and alternate the other two.</p></div>
${FOCUS.map(focus).join('\n')}</div>
<section class="section section-tint" id="stuck"><div class="wrap"><div class="section-head"><h2>Where are you stuck?</h2><p>Choose the sentence that describes your problem and start there.</p></div>
<dl class="together after-stuck">${SYMPTOMS.map(([a, b, slug]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)} <a href="methods/${slug}.html">${esc(smart(methodBySlug.get(slug).title))}</a></dd></div>`).join('')}</dl></div></section>
<section class="section wrap" id="first-month"><div class="section-head"><h2>Your first four weeks</h2><p>About 30 minutes a day. The goal is to finish with a routine that works without a course.</p></div>
<ol class="path after-weeks">${WEEKS.map(([t, d, w]) => `<li><div><span class="path-title">${t}</span><span class="path-sum">${esc(d)}</span></div><span class="path-meta">${w}</span></li>`).join('')}</ol></section>
<section class="section section-tint"><div class="wrap"><div class="section-head"><h2>How to know you’re improving</h2><p>At this level, you don’t notice progress from one day to the next. Compare how you speak now with how you spoke months ago.</p></div>${rows(SIGNS)}</div></section>
<section class="section wrap"><div class="section-head"><h2>Do you need another course?</h2><p>It can help if you need a schedule, someone to correct you or an exam. If you take one, look for a class where you speak a lot. If you already have a routine and people to talk to, you can go far without it.</p></div><div class="button-row"><a class="btn btn-primary" href="lessons/weekly-plan.html">Build a study week</a><a class="btn btn-quiet" href="plan.html">See the one-year plan</a></div></section>`;
  return {
    path: 'after-b1.html', active: 'plan', title: 'After the course: what to do at B1', bodyClass: 'page-after', body,
    description: 'For people who have studied English for a year or more, are around B1 and feel stuck: why it happens, what matters now and a four-week plan.',
  };
}
