/** Loads content/methods/*.md into structured, validated method objects. */
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { methodOrder, skills } from '../config.mjs';
import { plain } from './markdown.mjs';

/** Section heading in the file, and its id on the page. */
export const METHOD_SECTIONS = [
  ['what', 'What is it?'], ['how', 'How does it work?'], ['why', 'Why use it?'],
  ['practice', 'How to practice?'], ['example', 'Example'],
];
const list = (s) => s.split(',').map((x) => x.trim());

export function parseMethod(slug, raw) {
  const fail = (msg) => { throw new Error(`methods/${slug}: ${msg}`); };
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) || fail('missing front matter');
  const meta = Object.fromEntries(
    match[1].split('\n').filter(Boolean).map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]),
  );
  const sections = Object.fromEntries(
    match[2].split(/^## /m).slice(1).map((s) => [s.slice(0, s.indexOf('\n')).trim(), s.slice(s.indexOf('\n') + 1).trim()]),
  );
  for (const key of ['title', 'skills', 'time', 'need', 'line', 'summary', 'lessons']) if (!meta[key]) fail(`missing ${key}`);
  for (const [, name] of METHOD_SECTIONS) if (!sections[name]) fail(`missing section "${name}"`);

  const method = {
    slug, title: meta.title, time: meta.time, need: meta.need, line: meta.line, summary: meta.summary,
    skills: list(meta.skills).map((id) => skills.find((s) => s.id === id) || fail(`unknown skill ${id}`)),
    lessons: list(meta.lessons),
    sections: METHOD_SECTIONS.map(([id, name]) => ({ id, name, text: sections[name] })),
    study: null,
  };
  // The study is optional, but an incomplete reference is always a mistake.
  if (Object.keys(meta).some((k) => k.startsWith('study_'))) {
    for (const key of ['title', 'authors', 'source', 'url', 'finding']) if (!meta[`study_${key}`]) fail(`missing study_${key}`);
    if (!/^https:\/\//.test(meta.study_url)) fail('study_url must start with https://');
    method.study = { title: meta.study_title, authors: meta.study_authors, source: meta.study_source, url: meta.study_url, finding: meta.study_finding, note: meta.study_note || '' };
  }
  method.searchText = plain([method.line, method.need, ...method.sections.map((s) => s.text)].join(' ')).replace(/[|#\n]+/g, ' ').replace(/\s+/g, ' ');
  return method;
}

export function loadMethods(dir, lessonsBySlug) {
  const found = readdirSync(dir).filter((f) => f.endsWith('.md')).sort()
    .map((f) => parseMethod(f.slice(0, -3), readFileSync(join(dir, f), 'utf8')));
  const rank = (m) => (methodOrder.includes(m.slug) ? methodOrder.indexOf(m.slug) : methodOrder.length);
  const methods = found.sort((a, b) => rank(a) - rank(b));
  const methodBySlug = new Map(methods.map((m) => [m.slug, m]));
  for (const s of methodOrder) if (!methodBySlug.has(s)) throw new Error(`methodOrder: unknown method "${s}"`);
  for (const m of methods) for (const l of m.lessons) if (!lessonsBySlug.has(l)) throw new Error(`methods/${m.slug}: unknown lesson "${l}"`);
  return { methods, methodBySlug };
}
