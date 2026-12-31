/** Checks the built site: links, anchors, structure, content and credits. Run with: npm test */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { dirname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';
import { categories, popular, startPath } from '../src/config.mjs';
import { loadLessons } from '../src/lib/lessons.mjs';

const DOCS = fileURLToPath(new URL('../docs/', import.meta.url));
const { lessons, bySlug } = loadLessons(fileURLToPath(new URL('../content/lessons/', import.meta.url)));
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
  for (const s of [...startPath, ...popular]) assert.ok(bySlug.has(s), s);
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
