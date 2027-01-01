/** Builds the static site from src/ and content/ into docs/. No dependencies. */
import { searchTerms } from './src/search-terms.mjs';
import { createHash } from 'node:crypto';
import { cpSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { categories, site } from './src/config.mjs';
import { smart } from './src/lib/markdown.mjs';
import { loadLessons } from './src/lib/lessons.mjs';
import { loadMethods } from './src/lib/methods.mjs';
import { loadPillars } from './src/lib/pillars.mjs';
import { localize } from './src/lib/localize.mjs';
import { lookup, translateData, translatePage } from './src/i18n/translate.mjs';
import { faqPt } from './src/i18n/faq.pt.mjs';
import { layout } from './src/components/layout.mjs';
import { homePage } from './src/pages/home.mjs';
import { libraryPage } from './src/pages/library.mjs';
import { lessonPage } from './src/pages/lesson.mjs';
import { methodPage, methodsPage } from './src/pages/methods.mjs';
import { pillarsPage } from './src/pages/pillars.mjs';
import { afterB1Page } from './src/pages/after-b1.mjs';
import { grammarPage, topics } from './src/pages/grammar.mjs';
import { whyPage } from './src/pages/why.mjs';
import { vocabularyPage } from './src/pages/vocabulary.mjs';
import { curiositiesPage } from './src/pages/curiosities.mjs';
import { planPage } from './src/pages/plan.mjs';
import { termsPage } from './src/pages/terms.mjs';
import { summaryPage } from './src/pages/summary.mjs';
import { aboutPage, faqPage, notFoundPage, settingsPage } from './src/pages/static.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const src = (...p) => join(here, 'src', ...p);
const read = (...p) => readFileSync(src(...p), 'utf8');
const OUT = join(here, 'docs');
const written = new Set();
const write = (path, data) => { written.add(path); mkdirSync(dirname(join(OUT, path)), { recursive: true }); writeFileSync(join(OUT, path), data); };
const bundle = (dir, ext) => readdirSync(src(dir)).filter((f) => f.endsWith(ext) && f !== 'boot.js').sort().map((f) => read(dir, f)).join('\n');

/** Each file's address carries a mark of its contents, so a browser never pairs a new page with an old stylesheet */
const version = (...files) => files.reduce((hash, f) => hash.update(readFileSync(join(OUT, 'assets', f))), createHash('sha256')).digest('hex').slice(0, 10);
const versions = new Map();
const stamp = (html) => html.replace(/(\b(?:href|src)="(?:\.\.\/|\.\/|\/[\w-]+\/)*assets\/)([\w.-]+\.(?:css|js|pdf|svg))"/g, (_, start, file) => {
  if (!versions.has(file)) versions.set(file, version(file));
  return `${start}${file}?v=${versions.get(file)}"`;
});

const lessonData = loadLessons(join(here, 'content/lessons'));
const data = { ...lessonData, ...loadMethods(join(here, 'content/methods'), lessonData.bySlug) };
data.pillars = loadPillars(join(here, 'content/pillars'), data);
const build = (data) => [
  homePage(data), libraryPage(data), pillarsPage(data), methodsPage(data), planPage(data), grammarPage(data), afterB1Page(data), whyPage(data), curiositiesPage(data), vocabularyPage(data), summaryPage(data), aboutPage(data), termsPage(), faqPage(data), settingsPage(), notFoundPage(),
  ...data.lessons.map((l) => lessonPage(l, data)),
  ...data.methods.map((m) => methodPage(m, data)),
];
const pages = build(data);
const dataPt = { ...localize(data, join(here, 'content/pt')), faq: faqPt, lang: 1 };
const pagesPt = build(dataPt);

cpSync(src('assets'), join(OUT, 'assets'), { recursive: true });
const boot = read('scripts', 'boot.js').replace(/^\s*\/\/.*$/gm, '').replace(/\/\*[\s\S]*?\*\//g, '').replace(/\n\s*/g, '\n').trim();
write('assets/site.css', bundle('styles', '.css'));
const terms = (slug, ...own) => [...own, searchTerms[slug]].filter(Boolean).join(', ');
const searchIndex = (data, say) => `window.EM_INDEX=${JSON.stringify([...data.lessons.map((l) => ({
  s: l.slug, t: smart(l.title), d: smart(l.summary), k: terms(l.slug, l.keywords, l.englishTitle), c: say(categories.find((c) => c.id === l.category).name),
  l: l.level, m: l.minutes, x: l.searchText,
})), ...data.methods.map((m) => ({
  s: `methods/${m.slug}`, t: smart(m.title), d: smart(m.summary), k: terms(`methods/${m.slug}`, ...m.skills.map((s) => say(s.name)), m.englishTitle), c: say('Learning method'), x: m.searchText,
})), ...data.pillars.map((p) => ({
  s: `pillars/${p.id}`, u: `pillars.html#${p.id}`, t: smart(p.title), d: smart(p.line), k: terms(`pillars/${p.id}`, 'pillar', p.englishTitle), c: say('Pillar of learning'), x: p.searchText,
})), ...topics.map((t) => ({
  s: `grammar/${t.id}`, u: `grammar.html#${t.id}`, t: smart(t.title[data.lang ?? 0]).replace(/\*/g, ''), d: smart(t.use[data.lang ?? 0]).replace(/\*/g, ''), k: terms(`grammar/${t.id}`, t.title[0], t.title[1].replace(/\*/g, '')), c: say('Essential grammar'), x: [...t.forms.flat(), ...t.phrases.flat(), t.note[data.lang ?? 0]].join(' ').replace(/[`*]/g, ''),
})), { s: 'grammar', u: 'grammar.html', t: say('Essential grammar for conversation'), d: say('Twenty topics in three stages.'), k: 'grammar essential gramática essencial básica básico resumo inversão inverter auxiliar regras tempos verbais verb tenses', c: say('Essential grammar'), x: '' }, { s: 'plan', u: 'plan.html', t: say('Study plan'), d: say('Six stages, about 40 minutes a day.'), k: 'plan schedule timeline cronograma plano estudo', c: say('Study plan'), x: '' }, { s: 'after-b1', u: 'after-b1.html', t: say('You finished the course. Now what?'), d: say('What matters when you’re around B1 and feel stuck.'), k: 'b1 b2 plateau stuck intermediate platô estagnado travado parado perdido preso desanimado desmotivado desistir motivação motivation não evoluo continuar curso evolução', c: say('Study plan'), x: '' }, { s: 'why', u: 'why-english.html', t: say('What English can open for you'), d: say('Career, studies, culture, travel and daily life.'), k: 'why learn english importance benefits career salary jobs culture importância do inglês por que aprender inglês benefícios vantagens carreira emprego salário trabalho cultura viagem intercâmbio morar fora motivação', c: say('Why English?'), x: '' }, { s: 'vocabulary', u: 'vocabulary.html', t: say('Which words to learn first'), d: say('The most used words in conversation and their families.'), k: 'most common words frequent words frequency word families vocabulary list 90% how many words palavras mais usadas palavras mais comuns palavras frequentes frequência famílias de palavras família de palavras vocabulário quantas palavras lista de palavras ngsl sufixo prefixo', c: say('Most used words'), x: '' }, { s: 'curiosities', u: 'curiosities.html', t: say('Curiosities about learning a language'), d: say('Guess first, then see what research found.'), k: 'curiosities fun facts myths trivia brain memory accent curiosidades curiosidade mitos verdade ou mito fatos cérebro memória sono sotaque aquisição de idioma sem gramática estudar gramática comprehensible input compreensível bebês crianças', c: say('Curiosities'), x: '' }, { s: 'terms', u: 'terms.html', t: say('Terms, copyright and privacy'), d: say('Where the content comes from and what happens to your data.'), k: 'terms copyright privacy legal termos direitos autorais privacidade lgpd', c: say('About'), x: '' }, { s: 'summary', u: 'summary.html', t: say('Summary'), d: say('The whole site on one page'), k: 'summary resumo cheat sheet', c: say('The whole site on one page'), x: '' }, { s: 'library', u: 'library.html', t: say('Library'), d: say('Browse every lesson by topic and level.'), k: 'library lessons topics biblioteca lições aulas temas categorias níveis', c: say('Library'), x: '' }, { s: 'faq', u: 'faq.html', t: say('Questions, answered honestly'), d: say('About the site and about learning English in general.'), k: 'faq questions help perguntas dúvidas ajuda grátis gratuito fluente fluência sotaque', c: say('FAQ'), x: '' }, { s: 'settings', u: 'settings.html', t: say('Settings'), d: say('Theme, text size, reading font and motion.'), k: 'settings theme dark mode font size accessibility configurações tema escuro claro letra tamanho acessibilidade contraste', c: say('Settings'), x: '' }, { s: 'about', u: 'about.html', t: say('About'), d: say('Why this site exists.'), k: 'about author credits sobre autor criador créditos pablo', c: say('About'), x: '' }])};\n`;
write('assets/search-index.js', searchIndex(data, (s) => s));
write('assets/search-index.pt.js', searchIndex(dataPt, (s) => lookup(s) ?? s).replace(/\*/g, ''));
write('assets/site.js', `(function () {\n'use strict';\n${bundle('scripts', '.js').replaceAll('__INDEX_VERSION__', version('search-index.js', 'search-index.pt.js'))}\n})();\n`);

const untranslated = new Set();
pages.forEach((page, i) => {
  const english = layout(page, boot);
  write(page.path, stamp(english));
  const twin = pagesPt[i];
  if (twin.jsonLd) twin.jsonLd = JSON.parse(JSON.stringify({ ...translateData(twin.jsonLd), inLanguage: 'pt-BR' }).replaceAll(`"${site.url}`, `"${site.url}pt/`));
  const { html, misses } = translatePage(layout(twin, boot, { pt: true }), english);
  misses.forEach((m) => untranslated.add(m));
  write(`pt/${twin.path}`, stamp(html));
});
if (untranslated.size) throw new Error(`Add these to src/i18n/pt.mjs:\n${[...untranslated].join('\n')}`);

write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${['', 'pt/'].flatMap((dir) => pages.filter((p) => !p.noindex).map((p) => `<url><loc>${site.url}${dir}${p.path === 'index.html' ? '' : p.path}</loc></url>`)).join('\n')}\n</urlset>\n`);
write('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${site.url}sitemap.xml\n`);
write('.nojekyll', '');
const stale = ['lessons', 'methods', 'pt/lessons', 'pt/methods'].flatMap((dir) => readdirSync(join(OUT, dir)).map((f) => `${dir}/${f}`)).filter((f) => !written.has(f));
if (stale.length) console.warn(`No longer built, remove by hand if you don't need them: ${stale.map((f) => `docs/${f}`).join(', ')}`);
console.log(`Built ${pages.length} pages in two languages (${data.lessons.length} lessons, ${data.methods.length} methods) into docs/`);
