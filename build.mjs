/** Builds the static site from src/ and content/ into docs/. No dependencies. */
import { cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { categories, site } from './src/config.mjs';
import { smart } from './src/lib/markdown.mjs';
import { loadLessons } from './src/lib/lessons.mjs';
import { loadMethods } from './src/lib/methods.mjs';
import { loadPillars } from './src/lib/pillars.mjs';
import { layout } from './src/components/layout.mjs';
import { homePage } from './src/pages/home.mjs';
import { libraryPage } from './src/pages/library.mjs';
import { lessonPage } from './src/pages/lesson.mjs';
import { methodPage, methodsPage } from './src/pages/methods.mjs';
import { pillarsPage } from './src/pages/pillars.mjs';
import { aboutPage, faqPage, notFoundPage, settingsPage } from './src/pages/static.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const src = (...p) => join(here, 'src', ...p);
const read = (...p) => readFileSync(src(...p), 'utf8');
const OUT = join(here, 'docs');
const written = new Set();
const write = (path, data) => { written.add(path); mkdirSync(dirname(join(OUT, path)), { recursive: true }); writeFileSync(join(OUT, path), data); };
const bundle = (dir, ext) => readdirSync(src(dir)).filter((f) => f.endsWith(ext) && f !== 'boot.js').sort().map((f) => read(dir, f)).join('\n');

const lessonData = loadLessons(join(here, 'content/lessons'));
const data = { ...lessonData, ...loadMethods(join(here, 'content/methods'), lessonData.bySlug) };
data.pillars = loadPillars(join(here, 'content/pillars'), data);
const pages = [
  homePage(data), libraryPage(data), pillarsPage(data), methodsPage(data), aboutPage(data), faqPage(), settingsPage(), notFoundPage(),
  ...data.lessons.map((l) => lessonPage(l, data)),
  ...data.methods.map((m) => methodPage(m, data)),
];

cpSync(src('assets'), join(OUT, 'assets'), { recursive: true });
const boot = read('scripts', 'boot.js').replace(/^\s*\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').trim();
for (const page of pages) write(page.path, layout(page, boot));

write('assets/site.css', bundle('styles', '.css'));
write('assets/site.js', `(function () {\n'use strict';\n${bundle('scripts', '.js')}\n})();\n`);
write('assets/search-index.js', `window.EM_INDEX=${JSON.stringify([...data.lessons.map((l) => ({
  s: l.slug, t: smart(l.title), d: smart(l.summary), k: l.keywords, c: categories.find((c) => c.id === l.category).name,
  h: categories.find((c) => c.id === l.category).hue, l: l.level, m: l.minutes, x: l.searchText,
})), ...data.methods.map((m) => ({
  s: `methods/${m.slug}`, t: smart(m.title), d: smart(m.summary), k: m.skills.map((s) => s.name).join(' '), c: 'Learning method', h: m.skills[0].hue, x: m.searchText,
})), ...data.pillars.map((p) => ({
  s: `pillars/${p.id}`, u: `pillars.html#${p.id}`, t: smart(p.title), d: smart(p.line), k: 'pillar pillars', c: 'Pillar of learning', h: p.hue, x: p.searchText,
}))])};\n`);
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => !p.noindex).map((p) => `<url><loc>${site.url}${p.path === 'index.html' ? '' : p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.url}sitemap.xml\n`);
write('.nojekyll', '');
const stale = ['lessons', 'methods'].flatMap((dir) => readdirSync(join(OUT, dir)).map((f) => `${dir}/${f}`)).filter((f) => !written.has(f));
if (stale.length) console.warn(`No longer built, remove by hand if you don't need them: ${stale.map((f) => `docs/${f}`).join(', ')}`);
console.log(`Built ${pages.length} pages (${data.lessons.length} lessons, ${data.methods.length} methods) into docs/`);
