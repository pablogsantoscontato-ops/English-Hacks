/** Loads content/pillars/*.md and joins each pillar to its settings, methods and lessons. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { pillars as settings } from '../config.mjs';
import { plain } from './markdown.mjs';

export const PILLAR_SECTIONS = [['what', 'What it is'], ['why', 'Why it matters'], ['how', 'How to develop it'], ['try', 'Activities to try']];

export function loadPillars(dir, { bySlug, methodBySlug }) {
  return settings.map((setting) => {
    const fail = (msg) => { throw new Error(`pillars/${setting.id}: ${msg}`); };
    const [, front, body] = readFileSync(join(dir, `${setting.id}.md`), 'utf8').match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/) || fail('missing front matter');
    const meta = Object.fromEntries(front.split('\n').map((l) => [l.slice(0, l.indexOf(':')), l.slice(l.indexOf(':') + 1).trim()]));
    const text = Object.fromEntries(body.split(/^## /m).slice(1).map((s) => [s.slice(0, s.indexOf('\n')).trim(), s.slice(s.indexOf('\n') + 1).trim()]));
    for (const key of ['title', 'line', 'methods', 'lessons']) if (!meta[key]) fail(`missing ${key}`);
    const pick = (key, map) => meta[key].split(',').map((s) => map.get(s.trim()) || fail(`unknown ${key} "${s.trim()}"`));
    return {
      ...setting, title: meta.title, line: meta.line, methods: pick('methods', methodBySlug), lessons: pick('lessons', bySlug),
      sections: PILLAR_SECTIONS.map(([id, name]) => ({ id, name, text: text[name] || fail(`missing section "${name}"`) })),
      searchText: plain(Object.values(text).join(' ')).replace(/\s+/g, ' '),
    };
  });
}
