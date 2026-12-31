/** Loads content/lessons/*.md into structured, validated lesson objects. */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { categories, claimTypes, lessonOrder, levels, specimenLabels } from '../config.mjs';
import { plain } from './markdown.mjs';

const REQUIRED = [
  'The idea', 'Why it matters', 'Examples', 'Right and wrong', 'In real life',
  'Make it stick', 'Common mistakes', 'How firm is this', 'Check yourself', 'Remember this',
];

const items = (text) => text.split('\n').filter((l) => /^[-~] /.test(l));

function parseScenes(text) {
  const scenes = [];
  let scene = { title: '', lines: [], note: '' };
  for (const line of text.split('\n').filter(Boolean)) {
    if (line.startsWith('@ ')) scenes.push((scene = { title: line.slice(2), lines: [], note: '' }));
    else if (line.startsWith('> ')) scene.note = line.slice(2);
    else {
      const at = line.indexOf(': ');
      if (at < 0 && !scenes.length) scenes.push(scene);
      if (at < 0) throw new Error(`Dialogue line needs "Name: text": ${line}`);
      if (!scenes.includes(scene)) scenes.push(scene);
      scene.lines.push({ who: line.slice(0, at), text: line.slice(at + 2) });
    }
  }
  return scenes;
}

function parseQuiz(text, seed) {
  const lines = text.split('\n').filter(Boolean);
  const options = lines
    .filter((l) => l.startsWith('- ['))
    .map((l) => ({ correct: l.startsWith('- [x]'), text: l.slice(6) }));
  // Rotate deterministically so the right answer isn't always in the same place.
  const turn = [...seed].reduce((n, c) => n + c.charCodeAt(0), 0) % options.length;
  return {
    question: lines.find((l) => l.startsWith('Q: '))?.slice(3),
    turn,
    options: [...options.slice(turn), ...options.slice(0, turn)],
    why: lines.filter((l) => l.startsWith('> ')).map((l) => l.slice(2)).join(' '),
  };
}

export function parseLesson(slug, raw) {
  const fail = (msg) => { throw new Error(`${slug}: ${msg}`); };
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) || fail('missing front matter');
  const meta = Object.fromEntries(
    match[1].split('\n').filter(Boolean).map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]),
  );
  const sections = Object.fromEntries(
    match[2].split(/^## /m).slice(1).map((s) => [s.slice(0, s.indexOf('\n')).trim(), s.slice(s.indexOf('\n') + 1).trim()]),
  );

  for (const key of ['title', 'category', 'level', 'summary', 'kind', 'before', 'after', 'related']) if (!meta[key]) fail(`missing ${key}`);
  for (const name of REQUIRED) if (!sections[name]) fail(`missing section "${name}"`);
  if (!categories.some((c) => c.id === meta.category)) fail(`unknown category ${meta.category}`);
  if (!levels.includes(meta.level)) fail(`unknown level ${meta.level}`);
  if (!specimenLabels[meta.kind]) fail(`unknown kind ${meta.kind}`);

  const lesson = {
    slug,
    ...meta,
    keywords: meta.keywords || '',
    related: meta.related.split(',').map((s) => s.trim()),
    minutes: Math.max(3, Math.round(match[2].split(/\s+/).length / 170)),
    idea: sections['The idea'],
    why: sections['Why it matters'],
    examples: items(sections.Examples).map((l) => {
      const [en, pt] = l.slice(2).split(' = ');
      return pt ? { en, pt } : fail(`example without translation: ${l}`);
    }),
    pairs: items(sections['Right and wrong']).map((l) => {
      const [before, after, reason] = l.slice(2).split(' | ');
      return reason ? { soft: l[0] === '~', before, after, reason } : fail(`incomplete pair: ${l}`);
    }),
    scenes: parseScenes(sections['In real life']),
    tips: sections['Make it stick'],
    mistakes: sections['Common mistakes'],
    claims: items(sections['How firm is this']).map((l) => {
      const [, type, text] = l.match(/^- (\w+): (.*)$/) || fail(`bad claim: ${l}`);
      return claimTypes[type] ? { type, text } : fail(`unknown claim type ${type}`);
    }),
    quiz: parseQuiz(sections['Check yourself'], slug),
    remember: sections['Remember this'],
  };
  if (!lesson.quiz.question || lesson.quiz.options.filter((o) => o.correct).length !== 1 || !lesson.quiz.why) fail('quiz needs a question, one correct option and an explanation');
  lesson.searchText = plain(
    [lesson.idea, lesson.why, ...lesson.examples.flatMap((e) => [e.en, e.pt]), ...lesson.pairs.flatMap((p) => [p.before, p.after]), lesson.remember].join(' '),
  ).replace(/[|#\n]+/g, ' ').replace(/\s+/g, ' ');
  return lesson;
}

export function loadLessons(dir) {
  const lessons = readdirSync(dir).filter((f) => f.endsWith('.md')).sort()
    .map((f) => parseLesson(f.slice(0, -3), readFileSync(join(dir, f), 'utf8')));
  const place = (l) => { const i = lessonOrder.indexOf(l.slug); return i < 0 ? lessonOrder.length : i; };
  lessons.sort((a, b) => place(a) - place(b));
  const bySlug = new Map(lessons.map((l) => [l.slug, l]));
  for (const l of lessons) for (const r of l.related) if (!bySlug.has(r) || r === l.slug) throw new Error(`${l.slug}: bad related lesson "${r}"`);
  return { lessons, bySlug };
}
