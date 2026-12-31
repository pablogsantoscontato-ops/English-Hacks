/** Checks the built site: links, anchors, structure, content and credits. Run with: npm test */
import test from 'node:test';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { fingerprint, pdfs } from '../tools/pdf-files.mjs';
import { categories, homeMethods, lessonOrder, methodProblems, skills, startPath } from '../src/config.mjs';
import { loadLessons } from '../src/lib/lessons.mjs';
import { loadPillars, PILLAR_SECTIONS } from '../src/lib/pillars.mjs';
import { loadMethods } from '../src/lib/methods.mjs';

const DOCS = fileURLToPath(new URL('../docs/', import.meta.url));
const { lessons, bySlug } = loadLessons(fileURLToPath(new URL('../content/lessons/', import.meta.url)));
const { methods, methodBySlug } = loadMethods(fileURLToPath(new URL('../content/methods/', import.meta.url)), bySlug);
const files = readdirSync(DOCS, { recursive: true }).filter((f) => f.endsWith('.html'));
const html = new Map(files.map((f) => [f, readFileSync(join(DOCS, f), 'utf8')]));

test('every internal link, asset and anchor resolves', () => {
  const broken = [];
  for (const [file, text] of html) {
    for (const [, url] of text.matchAll(/(?:href|src|action)="([^"]*)"/g)) {
      if (/^https?:/.test(url)) continue;
      const [path, hash] = url.replace(/\?[^#]*/, '').split('#');
      const target = path ? normalize(join(dirname(file), path)) : file;
      if (!url || !existsSync(join(DOCS, target))) broken.push(`${file} -> ${url}`);
      else if (hash && !html.get(target).includes(`id="${hash}"`)) broken.push(`${file} -> ${url} (anchor)`);
    }
    for (const [, id] of text.matchAll(/data-open="([^"]+)"/g))
      if (!text.includes(`id="${id}"`) && id !== 'settings-dialog') broken.push(`${file} opens missing ${id}`);
  }
  assert.deepEqual(broken, []);
});

test('category links point to real categories', () => {
  for (const [file, text] of html)
    for (const [, id] of text.matchAll(/library\.html\?category=([a-z]+)/g)) assert.ok(categories.some((c) => c.id === id), `${file}: ${id}`);
});

test('pages have one h1, a title, a description and unique ids', () => {
  const titles = new Set();
  for (const [file, text] of html) {
    assert.equal((text.match(/<h1[ >]/g) || []).length, 1, `${file} h1`);
    const title = text.match(/<title>(.+?)<\/title>/)?.[1];
    assert.ok(title && !titles.has(title), `${file} title: ${title}`);
    titles.add(title);
    assert.match(text, /<meta name="description" content="[^"]{30,}"/, file);
    const ids = [...text.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
    assert.equal(new Set(ids).size, ids.length, `${file} duplicate ids`);
  }
});

test('every category has lessons and every lesson has complete sections', () => {
  for (const c of categories) assert.ok(lessons.filter((l) => l.category === c.id).length >= 4, c.id);
  for (const l of lessons) {
    assert.ok(l.examples.length >= 5 && l.pairs.length >= 3 && l.claims.length >= 2 && l.scenes.length, l.slug);
    assert.ok(html.get(join('lessons', `${l.slug}.html`)).includes('Remember This'), l.slug);
  }
  for (const s of startPath) assert.ok(bySlug.has(s), s);
});

test('every method has its five parts, a filter and an honest reference', () => {
  for (const s of skills) assert.ok(methods.filter((m) => m.skills.includes(s)).length >= 3, s.id);
  for (const m of methods) {
    const page = html.get(join('methods', `${m.slug}.html`));
    for (const id of ['what', 'how', 'why', 'practice', 'example']) assert.ok(page.includes(`<section id="${id}">`), `${m.slug} ${id}`);
    assert.equal(page.includes('id="research"'), Boolean(m.study), m.slug);
    if (m.study) assert.ok(page.includes(`href="${m.study.url}" target="_blank" rel="noopener"`), m.slug);
  }
  const urls = methods.filter((m) => m.study).map((m) => m.study.url);
  assert.equal(new Set(urls).size, urls.length, 'each method cites its own study');
  for (const s of [...homeMethods, ...methodProblems.map((p) => p.method)]) assert.ok(methodBySlug.has(s), s);
  for (const [file, text] of html)
    for (const [, id] of text.matchAll(/methods\.html\?skill=([a-z]+)/g)) assert.ok(skills.some((s) => s.id === id), `${file}: ${id}`);
});

test('the seven pillars are complete and every method supports at least one', () => {
  const pillars = loadPillars(fileURLToPath(new URL('../content/pillars/', import.meta.url)), { bySlug, methodBySlug });
  const page = html.get('pillars.html');
  assert.equal(pillars.length, 7);
  for (const p of pillars) {
    assert.ok(page.includes(`<section class="pillar" id="${p.id}"`), p.id);
    assert.equal(p.sections.length, PILLAR_SECTIONS.length);
    assert.ok(p.methods.length >= 3 && p.lessons.length >= 3, p.id);
  }
  assert.deepEqual(methods.filter((m) => !pillars.some((p) => p.methods.includes(m))).map((m) => m.slug), []);
});

test('credits appear on the About page', () => {
  assert.match(html.get('about.html'), /Created by Pablo Gonçalves Santos/);
  assert.match(html.get('about.html'), /Developed with the assistance of Claude\./);
});

test('no unparsed markup is left in the text', () => {
  for (const [file, text] of html) {
    const visible = text.replace(/<(script|style|title)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
    assert.doesNotMatch(visible, /\*\*|`|undefined|\[object|\| /, file);
  }
});

test('every page exists in both languages and links to its twin', () => {
  const english = files.filter((f) => !f.startsWith('pt'));
  assert.equal(files.length, english.length * 2);
  for (const f of english) {
    const twin = html.get(join('pt', f));
    assert.match(html.get(f), /<html lang="en"/, f);
    assert.match(twin, /<html lang="pt-BR"/, f);
    assert.ok(twin.includes('data-lang="en"') && html.get(f).includes('data-lang="pt"'), f);
    const visible = twin.replace(/<(script|style)[\s\S]*?<\/\1>/g, '').replace(/<[^>]+>/g, ' ');
    assert.doesNotMatch(visible, /\*/, `${f}: a star is left in the text`);
  }
});

test('English examples on the Portuguese pages are marked for screen readers', () => {
  for (const l of lessons) {
    const page = html.get(join('pt', 'lessons', `${l.slug}.html`));
    assert.equal((page.match(/class="ex-en" lang="en"/g) || []).length, l.examples.length, l.slug);
    assert.doesNotMatch(page, /<(em|b class="term")>/, l.slug);
  }
});

test('every method cites a study, and the privacy promises are true', () => {
  for (const m of methods) assert.ok(m.study, `${m.slug} has no study`);
  const code = readFileSync(join(DOCS, 'assets/site.js'), 'utf8');
  assert.doesNotMatch(code, /document\.cookie|fetch\(|XMLHttpRequest|sendBeacon|WebSocket/);
  for (const [file, text] of html) {
    assert.ok(text.includes('terms.html'), `${file} has no link to the terms`);
    assert.doesNotMatch(text, /<(iframe|video|audio|embed)|<(script|img)[^>]+src="https?:|<link[^>]+rel="stylesheet"[^>]+href="https?:/, `${file} loads something from outside`);
  }
});

test('the study plan has six stages of 40 minutes in both languages', () => {
  for (const file of ['plan.html', join('pt', 'plan.html')]) {
    const stages = html.get(file).split('class="pillar stage"').slice(1);
    assert.equal(stages.length, 6);
    for (const s of stages) assert.equal([...s.matchAll(/flex-grow:(\d+)/g)].reduce((n, m) => n + +m[1], 0), 40);
  }
});

test('the summary covers every lesson, method and pillar', () => {
  for (const file of ['summary.html', join('pt', 'summary.html')]) {
    const page = html.get(file).split('<main')[1].split('</main>')[0];
    for (const l of lessons) assert.ok(page.includes(`href="lessons/${l.slug}.html"`), `${file} ${l.slug}`);
    for (const m of methods) assert.ok(page.includes(`href="methods/${m.slug}.html"`), `${file} ${m.slug}`);
    assert.equal((page.match(/href="pillars\.html#/g) || []).length, 7);
  }
});

test('the summary PDFs match the page', () => {
  const made = JSON.parse(readFileSync(new URL('../tools/pdf.json', import.meta.url), 'utf8'));
  for (const { page, file } of pdfs) assert.equal(made[file], fingerprint(page), `${file} is out of date: run npm run pdf`);
});

test('every lesson has a place in the reading order, and lists follow it', () => {
  const files = readdirSync(new URL('../content/lessons/', import.meta.url)).map((f) => f.replace('.md', ''));
  assert.deepEqual([...lessonOrder].sort(), files.sort());
  const grammar = lessonOrder.slice(0, 7);
  for (const page of ['summary.html', 'pt/summary.html']) {
    const html = readFileSync(new URL('../docs/' + page, import.meta.url), 'utf8');
    const at = grammar.map((s) => html.indexOf(`lessons/${s}.html`));
    assert.deepEqual(at, [...at].sort((a, b) => a - b), page);
  }
});

test('essential grammar has twenty topics with a statement, a negative and a question', () => {
  for (const page of ['grammar.html', join('pt', 'grammar.html')]) {
    const topics = html.get(page).split('<details class="faq-item topic"').slice(1);
    assert.equal(topics.length, 20, page);
    for (const t of topics) assert.equal(t.split('class="ex-en"').length - 1, 6, page);
    for (const t of topics) assert.equal(t.split('class="form-label"').length - 1, 3, page);
    assert.ok(!html.get(page).includes('quiz-opt'), page);
  }
});

test('pages ask for the current stylesheet and script, never a cached old one', () => {
  const mark = (file) => createHash('sha256').update(readFileSync(join(DOCS, 'assets', file))).digest('hex').slice(0, 10);
  for (const file of readdirSync(DOCS, { recursive: true }).filter((f) => f.endsWith('.html'))) {
    const page = readFileSync(join(DOCS, file), 'utf8');
    for (const asset of ['site.css', 'site.js']) assert.ok(page.includes(`assets/${asset}?v=${mark(asset)}"`), `${file} ${asset}`);
    assert.doesNotMatch(page, /assets\/[\w.-]+\.(css|js|pdf)"/, file);
  }
  assert.doesNotMatch(readFileSync(join(DOCS, 'assets/site.js'), 'utf8'), /__INDEX_VERSION__/);
});
