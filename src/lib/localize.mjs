/** Lays content/pt/ over the English lessons, methods and pillars. Examples in English stay as they are. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { plain } from './markdown.mjs';

const flat = (parts) => plain(parts.join(' ')).replace(/[|#\n]+/g, ' ').replace(/\s+/g, ' ');

function parts(dir, slug, keys) {
  const where = `pt/${dir.split('/').pop()}/${slug}`;
  const fail = (msg) => { throw new Error(`${where}: ${msg}`); };
  const [, front, body] = readFileSync(join(dir, `${slug}.md`), 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) || fail('missing front matter');
  const meta = Object.fromEntries(front.split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]));
  const text = Object.fromEntries(body.split(/^## /m).slice(1).map((s) => [s.slice(0, s.indexOf('\n')).trim(), s.slice(s.indexOf('\n') + 1).trim()]));
  for (const key of keys) if (!text[key]) fail(`missing section "${key}"`);
  const bullets = (name, count) => {
    const list = text[name].split('\n').filter((l) => l.startsWith('- ')).map((l) => l.slice(2));
    return list.length === count ? list : fail(`${name}: expected ${count} lines, found ${list.length}`);
  };
  return { meta, text, bullets, fail };
}

export function localizeLesson(en, dir) {
  const { meta, text, bullets, fail } = parts(dir, en.slug, ['The idea', 'Why it matters', 'Pairs', 'Scenes', 'Make it stick', 'Common mistakes', 'Claims', 'Quiz', 'Remember']);
  if (!meta.title || !meta.summary) fail('missing title or summary');
  const pairs = bullets('Pairs', en.pairs.length).map((line, i) => {
    const cut = line.split(' | ');
    if (cut.length === 1) return { ...en.pairs[i], reason: line };
    return cut.length === 3 ? { ...en.pairs[i], before: cut[0], after: cut[1], reason: cut[2], translated: { before: cut[0] !== en.pairs[i].before, after: cut[1] !== en.pairs[i].after } } : fail(`bad pair: ${line}`);
  });
  const sceneLines = text.Scenes.split('\n');
  const titles = sceneLines.filter((l) => l.startsWith('@ ')).map((l) => l.slice(2));
  const notes = sceneLines.filter((l) => l.startsWith('> ')).map((l) => l.slice(2));
  if (titles.length !== en.scenes.length || notes.length !== en.scenes.filter((s) => s.note).length) fail('scenes don’t match the English file');
  const quizLines = text.Quiz.split('\n');
  const options = quizLines.filter((l) => l.startsWith('- ')).map((l) => l.slice(2));
  const count = en.quiz.options.length;
  if (options.length && options.length !== count) fail('quiz options don’t match the English file');
  const quiz = {
    question: quizLines.find((l) => l.startsWith('Q: '))?.slice(3) || fail('quiz needs a question'),
    why: quizLines.find((l) => l.startsWith('> '))?.slice(2) || fail('quiz needs an explanation'),
    options: en.quiz.options.map((o, i) => (options.length ? { ...o, text: options[(i + en.quiz.turn) % count], translated: true } : o)),
  };
  const lesson = {
    ...en, title: meta.title, summary: meta.summary, before: meta.before || en.before, after: meta.after || en.after,
    // On a lesson page, whatever isn't listed here is an English example.
    translated: { before: Boolean(meta.before), after: Boolean(meta.after) },
    idea: text['The idea'], why: text['Why it matters'], pairs, quiz,
    scenes: en.scenes.map((s, i) => ({ ...s, title: titles[i], note: s.note && notes.shift() })),
    tips: text['Make it stick'], mistakes: text['Common mistakes'],
    claims: bullets('Claims', en.claims.length).map((t, i) => ({ ...en.claims[i], text: t })),
    remember: text.Remember, keywords: `${en.keywords} ${plain(en.title)}`,
  };
  lesson.searchText = flat([lesson.idea, lesson.why, ...lesson.examples.flatMap((e) => [e.en, e.pt]), ...pairs.flatMap((p) => [p.before, p.after]), lesson.remember]);
  return lesson;
}

export function localizeMethod(en, dir) {
  const { meta, text, fail } = parts(dir, en.slug, en.sections.map((s) => s.id));
  for (const key of ['title', 'time', 'need', 'line', 'summary']) if (!meta[key]) fail(`missing ${key}`);
  if (en.study && (!meta.study_finding || Boolean(en.study.note) !== Boolean(meta.study_note))) fail('the study needs the same notes as the English file');
  const sections = en.sections.map((s) => ({ ...s, text: text[s.id] }));
  return {
    ...en, title: meta.title, time: meta.time, need: meta.need, line: meta.line, summary: meta.summary, sections, englishTitle: en.title,
    study: en.study && { ...en.study, finding: meta.study_finding, note: meta.study_note || '' },
    searchText: flat([meta.line, meta.need, ...sections.map((s) => s.text)]),
  };
}

export function localize(data, dir) {
  const lessons = data.lessons.map((l) => localizeLesson(l, join(dir, 'lessons')));
  const bySlug = new Map(lessons.map((l) => [l.slug, l]));
  const methods = data.methods.map((m) => localizeMethod(m, join(dir, 'methods')));
  const methodBySlug = new Map(methods.map((m) => [m.slug, m]));
  const pillars = data.pillars.map((en) => {
    const { meta, text } = parts(join(dir, 'pillars'), en.id, en.sections.map((s) => s.id));
    const sections = en.sections.map((s) => ({ ...s, text: text[s.id] }));
    return {
      ...en, title: meta.title, line: meta.line, sections, englishTitle: en.title, searchText: flat(sections.map((s) => s.text)),
      methods: en.methods.map((m) => methodBySlug.get(m.slug)), lessons: en.lessons.map((l) => bySlug.get(l.slug)),
    };
  });
  return { lessons, bySlug, methods, methodBySlug, pillars };
}
