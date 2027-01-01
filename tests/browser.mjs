/**
 * End-to-end checks in Chromium. Needs Playwright: npm i -g playwright && npx playwright install chromium
 * Run after a build with: npm run test:browser
 */
import assert from 'node:assert/strict';
import { readdirSync } from 'node:fs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { serve } from './server.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const { server, url } = await serve();
const browser = await chromium.launch();
const errors = [];
let failed = 0;

async function open(path, options = {}) {
  const context = await browser.newContext({ viewport: { width: 1280, height: 900 }, ...options });
  const page = await context.newPage();
  // Chromium cancels a page transition when the next click comes first. That isn't an error on the page.
  page.on('pageerror', (e) => !/^Transition was aborted/.test(e.message) && errors.push(`${path}: ${e.message}`));
  page.on('console', (m) => m.type() === 'error' && !/404/.test(m.text()) && !page.url().startsWith('file:') && !/file:\/\//.test(m.text()) && errors.push(`${path}: ${m.text()}`));
  await page.goto(url + path);
  return page;
}
const attr = (page, name) => page.evaluate((n) => document.documentElement.dataset[n], name);
const visibleCards = (page) => page.locator('#lib-grid .card:visible').count();
const phone = { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true };

const checks = {
  async 'theme: follows the system, toggles, persists across pages'() {
    const p = await open('index.html', { colorScheme: 'dark' });
    assert.equal(await attr(p, 'theme'), 'dark');
    await p.locator('.header-tools [data-theme-toggle]').click();
    await p.waitForFunction(() => document.documentElement.dataset.theme === 'light');
    for (const path of ['library.html', 'lessons/get.html', 'faq.html', 'about.html', 'settings.html']) {
      await p.goto(url + path);
      assert.equal(await attr(p, 'theme'), 'light', path);
    }
    await p.locator('.settings-page .opt', { hasText: 'System default' }).click();
    await p.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
    await p.emulateMedia({ colorScheme: 'light' });
    await p.waitForFunction(() => document.documentElement.dataset.theme === 'light');
  },
  async 'settings: every control changes the page, saves and restores'() {
    const p = await open('settings.html');
    const prose = p.locator('.preview .prose');
    const css = (name) => prose.evaluate((n, k) => getComputedStyle(n)[k], name);
    const pick = (key, value) => p.locator(`.settings-page [data-setting=${key}][value=${value}]`).check({ force: true });
    const before = { size: await css('fontSize'), line: await css('lineHeight'), width: await css('maxWidth'), font: await css('fontFamily'), color: await css('color') };
    await p.locator('.settings-page [data-scale="1"]').click();
    assert.ok(parseFloat(await css('fontSize')) > parseFloat(before.size));
    await p.locator('.settings-page [data-scale="0"]').click();
    assert.equal(await css('fontSize'), before.size);
    for (let i = 0; i < 4; i++) await p.locator('.settings-page [data-scale="1"]').click();
    assert.ok(await p.locator('.settings-page [data-scale="1"]').isDisabled());
    assert.equal(await p.locator('.settings-page output').textContent(), '150%');
    await pick('leading', 'relaxed'); await pick('measure', 'narrow'); await pick('font', 'sans'); await pick('contrast', 'high');
    await pick('motion', 'none'); await pick('translations', 'tap');
    for (const [k, prop] of [['line', 'lineHeight'], ['width', 'maxWidth'], ['font', 'fontFamily'], ['color', 'color']]) assert.notEqual(await css(prop), before[k], k);
    await p.goto(`${url}lessons/get.html`);
    assert.equal(await attr(p, 'motion'), 'none');
    assert.equal(await p.locator('.btn-primary').first().evaluate((n) => getComputedStyle(n).transitionDuration), '0s');
    assert.equal(await p.locator('.ex-pt p').first().isVisible(), false);
    await p.locator('.reveal').first().click();
    assert.ok(await p.locator('.ex-pt p').first().isVisible());
    await p.locator('.lesson-meta [data-open=settings-dialog]').click();
    await p.locator('#settings-dialog [data-reset-settings]').click();
    assert.equal(await attr(p, 'translations'), 'show');
    await p.locator('#toast button').click();
    assert.equal(await attr(p, 'translations'), 'tap');
    await p.locator('#settings-dialog [data-reset-settings]').click();
    await p.reload();
    assert.equal(await attr(p, 'motion'), 'full');
  },
  async 'motion: prefers-reduced-motion is respected until the visitor chooses'() {
    const p = await open('settings.html', { reducedMotion: 'reduce' });
    assert.equal(await attr(p, 'motion'), 'reduced');
    assert.ok(await p.locator('.settings-page [data-motion-note]').isVisible());
    await p.goto(`${url}index.html`);
    assert.equal(await p.locator('.card').first().evaluate((n) => getComputedStyle(n).transform), 'none');
  },
  async 'lift: text rises under the mouse without flickering, and stays still with less motion'() {
    const p = await open('pt/lessons/get.html');
    const lifted = (sel) => p.locator(sel).first().evaluate((n) => getComputedStyle(n).translate);
    for (const [sel, expected] of [['h1', '0px -5px'], ['#idea p', '0px -3px'], ['.examples li', '0px -3px'], ['.tips li', '0px -3px'], ['.claims > div', '0px -3px'], ['.pair-why', '0px -3px'], ['.card', '0px -5px']]) {
      const target = p.locator(sel).first();
      await target.scrollIntoViewIfNeeded();
      await p.waitForTimeout(500);
      // The very bottom edge is where a rising element could lose the pointer
      const box = await target.boundingBox();
      await p.mouse.move(box.x + 40, box.y + box.height - 1);
      await p.waitForTimeout(400);
      assert.equal(await lifted(sel), expected, sel);
      await p.waitForTimeout(150);
      assert.equal(await lifted(sel), expected, `${sel} flickers`);
      await p.mouse.move(0, 0);
    }
    await p.emulateMedia({ reducedMotion: 'reduce' });
    await p.locator('h1').hover();
    assert.equal(await lifted('h1'), 'none');
  },
  async 'library: search, filters, sorting, address and empty state'() {
    const p = await open('library.html');
    const total = await visibleCards(p);
    assert.ok(total >= 40);
    await p.locator('#lib-q').fill('say or tell');
    await p.waitForFunction(() => /for “say or tell”/.test(document.querySelector('#lib-count').textContent));
    assert.equal(await p.locator('#lib-grid .card:visible').first().getAttribute('data-lesson'), 'say-tell-speak-talk');
    await p.locator('#lib-q').fill('voce');
    await p.waitForFunction(() => /for “voce”/.test(document.querySelector('#lib-count').textContent));
    assert.ok(await visibleCards(p) > 3, 'Portuguese without accents');
    await p.locator('#lib-q').fill('zzzz');
    await p.locator('#lib-empty').waitFor();
    await p.locator('[data-clear-filters]').click();
    await p.waitForFunction((n) => document.querySelectorAll('#lib-grid .card:not([hidden])').length === n, total);
    await p.locator('.filter-category .filter-opt', { hasText: 'Phrasal Verbs' }).click();
    assert.equal(await visibleCards(p), 4);
    assert.match(p.url(), /category=phrasal/);
    await p.locator('.filter-opt', { hasText: 'Beginner' }).click();
    assert.equal(await visibleCards(p), 1);
    await p.reload();
    assert.equal(await visibleCards(p), 1);
    await p.locator('#lib-clear').click();
    await p.locator('select[name=sort]').selectOption('title');
    const titles = await p.locator('#lib-grid .card:visible').evaluateAll((c) => c.map((x) => x.dataset.title));
    assert.deepEqual(titles, [...titles].sort((a, b) => a.localeCompare(b, 'en')));
    await p.locator('#lib-grid .card:visible').first().click();
    await p.waitForURL(/lessons\//);
  },
  async 'home: search form reaches filtered results, category links work, rhythm demo runs'() {
    const p = await open('index.html');
    await p.locator('[data-bench-mode=loud]').click();
    assert.match(await p.locator('#bench-0 .bench-line').innerText(), /gonna/);
    await p.locator('[data-bench-pick="2"]').click();
    assert.ok(await p.locator('#bench-2').isVisible());
    await p.locator('.cat-index a[href*=listening]').click();
    await p.waitForURL(/category=listening/);
    assert.equal(await visibleCards(p), 4);
    await p.goto(`${url}index.html`);
    await p.locator('#home-q').fill('schwa');
    await p.locator('.closing button').click();
    await p.waitForURL(/library\.html\?q=schwa/);
    await p.waitForFunction(() => /for “schwa”/.test(document.querySelector('#lib-count').textContent));
    assert.equal(await p.locator('#lib-grid .card:visible').first().getAttribute('data-lesson'), 'schwa');
  },
  async 'quick search: keyboard only, from open to lesson'() {
    const p = await open('about.html');
    await p.keyboard.press('/');
    await p.keyboard.type('shadowing');
    await p.locator('#quick-results [role=option]').first().waitFor();
    await p.keyboard.press('ArrowDown'); await p.keyboard.press('ArrowUp');
    await p.keyboard.press('Enter');
    await p.waitForURL(/lessons\/shadowing/);
    await p.locator('.search-trigger').click();
    await p.keyboard.press('Escape');
    await p.locator('#search-dialog').waitFor({ state: 'hidden' });
    assert.ok(await p.locator('.search-trigger').evaluate((n) => n === document.activeElement), 'focus returns');
  },
  async 'works: searches in both languages find the right page, even with a slip'() {
    const wanted = {
      'pt/about.html': { 'verbo to be': 'verb-to-be', 'verbos modais': 'modal-verbs', modal: 'modal-verbs', should: 'modal-verbs', 'phrasal verb': 'phrasal-verbs', preposicao: 'grammar', 'preposições': 'grammar', 'falsos cognatos': 'false-friends', 'como fazer perguntas': 'statements-and-questions', 'tenho medo de falar': 'stop-freezing', 'legendas': 'use-subtitles', 'entender nativos falando rapido': 'connected-speech', schawdowing: 'shadowing', 'pronuncia do ed': 'ed-endings', 'diferença entre say e tell': 'say-tell-speak-talk', 'make ou do': 'make-vs-do', cronograma: 'plan', estagnado: 'after-b1', 'por que aprender ingles': 'why-english', carreira: 'why-english', curiosidades: 'curiosities', 'palavras mais usadas': 'vocabulary', 'familias de palavras': 'vocabulary', mitos: 'curiosities', 'modo escuro': 'settings', 'voz passiva': 'grammar', 'comparativos': 'grammar', 'pronomes': 'grammar', 'used to': 'grammar', 'inverter auxiliar': 'grammar', 'going to': 'grammar', "don't": 'do-and-does', 'contracoes': 'contractions', idade: 'age-and-have', 'forma negativa': 'statements-and-questions', 'present perfect': 'present-perfect-vs-past-simple' },
      'about.html': { 'most common words': 'vocabulary', 'modal verbs': 'modal-verbs', "isn't": 'verb-to-be', preposition: 'grammar', 'fast speech': 'connected-speech', colocations: 'collocations', 'say or tell': 'say-tell-speak-talk', 'false friends': 'false-friends', 'past tense': 'present-perfect-vs-past-simple' },
    };
    const wrong = [];
    for (const [page, list] of Object.entries(wanted)) {
      const p = await open(page);
      await p.keyboard.press('/');
      for (const [query, slug] of Object.entries(list)) {
        await p.locator('#quick-search').fill(query);
        await p.waitForTimeout(60);
        const found = await p.locator('#quick-results [role=option]').evaluateAll((all) => all.map((a) => a.getAttribute('href')));
        if (!new RegExp(`(^|/)${slug}\\.html(#|$)`).test(found[0] ?? '')) wrong.push(`${query}: ${found.slice(0, 3).join(' ') || 'nothing'}`);
      }
    }
    assert.deepEqual(wrong, []);
  },
  async 'works: grammar topics open from a link, one by one and all together'() {
    const p = await open('pt/grammar.html#passive');
    assert.ok(await p.locator('#passive').evaluate((d) => d.open));
    await p.locator('#articles summary').click();
    await p.locator('#articles .phrases').waitFor();
    await p.locator('[data-faq-toggle]').click();
    assert.equal(await p.locator('.topic[open]').count(), 20);
    await p.waitForFunction(() => document.querySelector('[data-faq-toggle]').textContent === 'Fechar todos os tópicos');
  },
  async 'works: lesson exercises score, hide, start over and store nothing'() {
    const p = await open('pt/lessons/verb-to-be.html');
    const answer = (n, right) => p.locator('.drill-q').nth(n).locator(`[data-correct=${right}]`).first().click();
    const stored = () => p.evaluate(() => JSON.stringify(localStorage));
    const before = await stored();
    await answer(0, true); await answer(1, false); await answer(2, true);
    assert.equal(await p.locator('.drill-score').textContent(), 'Você acertou 2 de 3.');
    assert.equal(await stored(), before);
    await p.locator('[data-drill-again]').click();
    assert.equal(await p.locator('.drill .quiz-opt:disabled').count(), 0);
    const hide = p.locator('[data-hide-check]');
    await hide.click();
    assert.ok(await p.locator('#check-body').isHidden());
    assert.equal(await hide.textContent(), 'Mostrar exercício');
    await hide.click();
    await answer(0, false);
    await p.reload();
    assert.equal(await p.locator('.quiz-opt:disabled').count(), 0);
  },
  async 'library: key terms search with one tap and categories count the results'() {
    const p = await open('pt/library.html');
    const terms = p.locator('[data-term]');
    for (let i = 0; i < await terms.count(); i++) {
      await terms.nth(i).click();
      await p.waitForFunction((n) => document.querySelectorAll('[data-term]')[n].getAttribute('aria-pressed') === 'true', i);
      assert.ok(await visibleCards(p) > 0, await terms.nth(i).innerText());
    }
    await p.locator('#lib-q').fill('schwa');
    await p.waitForFunction(() => /schwa/.test(document.querySelector('#lib-count').textContent));
    const sum = await p.locator('.filter-category .filter-count').evaluateAll((all) => all.reduce((n, c) => n + Number(c.textContent), 0));
    assert.equal(sum, await visibleCards(p));
  },
  async 'methods: search, filters, address, empty state, detail page and quick search'() {
    const p = await open('methods.html');
    const cards = () => p.locator('#met-grid .card:visible');
    const count = (re) => p.waitForFunction((r) => new RegExp(r).test(document.querySelector('#met-count').textContent), re);
    assert.equal(await cards().count(), 21);
    await p.locator('#met-q').fill('flashcard');
    await count('for “flashcard”');
    assert.equal(await cards().first().getAttribute('data-method'), 'spaced-repetition');
    await p.locator('#met-q').fill('zzzz');
    await p.locator('#met-empty').waitFor();
    await p.locator('[data-clear-methods]').click();
    await count('^21 methods$');
    await p.locator('.filter-opt', { hasText: 'Memory' }).click();
    const memory = await cards().count();
    assert.ok(memory > 3 && memory < 21);
    assert.match(p.url(), /skill=memory/);
    await p.reload();
    assert.equal(await cards().count(), memory);
    await cards().first().click();
    await p.waitForURL(/methods\//);
    assert.match(await p.locator('.research .btn').getAttribute('href'), /^https:/);
    await p.keyboard.press('/');
    await p.keyboard.type('interleaving');
    await p.locator('#quick-results [role=option]').first().waitFor();
    await p.keyboard.press('Enter');
    await p.waitForURL(/methods\/interleaving/);
  },
  async 'pillars: cards jump to sections, methods link both ways, quick search finds a pillar'() {
    const p = await open('pillars.html');
    await p.locator('.cat-index a', { hasText: 'Reading' }).click();
    assert.match(p.url(), /#reading$/);
    await p.locator('#reading .link-list a').first().click();
    await p.waitForURL(/methods\/extensive-reading/);
    await p.locator('#why a', { hasText: 'Reading' }).click();
    await p.waitForURL(/pillars\.html#reading/);
    await p.goto('about:blank'); // a fresh load: keys pressed during a page transition can get lost
    await p.goto(`${url}pillars.html`);
    await p.keyboard.press('/');
    await p.keyboard.type('grammar in context');
    await p.locator('#quick-results [role=option]', { hasText: 'Grammar in Context' }).waitFor();
    await p.keyboard.press('Enter');
    await p.waitForURL(/pillars\.html#grammar/);
    await p.locator('#search-dialog').waitFor({ state: 'hidden' });
  },
  async 'lesson: quiz, learned state, outline and next link'() {
    const p = await open('lessons/get.html');
    await p.locator('.quiz-opt[data-correct=false]').first().click();
    assert.match(await p.locator('.quiz-result').innerText(), /Try another/);
    await p.locator('.quiz-opt[data-correct=true]').click();
    assert.match(await p.locator('.quiz-result').innerText(), /That’s right/);
    await p.locator('[data-mark-learned]').click();
    await p.locator('.toc-wide a', { hasText: 'Examples' }).click();
    assert.match(p.url(), /#examples/);
    await p.goto(`${url}library.html?progress=done`);
    assert.equal(await visibleCards(p), 1);
    await p.goto(`${url}settings.html`);
    await p.locator('.settings-page [data-clear-progress]').click();
    assert.equal(await p.evaluate(() => localStorage.getItem('em:learned')), '[]');
  },
  async 'faq: single items and the open-all button'() {
    const p = await open('faq.html');
    await p.locator('.faq-item summary').first().focus();
    await p.keyboard.press('Enter');
    assert.equal(await p.locator('.faq-item[open]').count(), 1);
    await p.locator('[data-faq-toggle]').click();
    assert.equal(await p.locator('.faq-item:not([open])').count(), 0);
    await p.locator('[data-faq-toggle]', { hasText: 'Close all' }).click();
    assert.equal(await p.locator('.faq-item[open]').count(), 0);
  },
  async 'phone: menu, theme and filters'() {
    const p = await open('index.html', phone);
    await p.locator('[data-open=menu-dialog]').tap();
    await p.waitForTimeout(400);
    const panel = await p.locator('#menu-dialog').boundingBox();
    assert.ok(panel.width < phone.viewport.width * 0.8 && panel.height < phone.viewport.height * 0.85, 'the menu leaves the page in view');
    await p.touchscreen.tap(20, 400);
    await p.waitForFunction(() => !document.querySelector('#menu-dialog').open);
    await p.locator('[data-open=menu-dialog]').tap();
    await p.locator('#menu-dialog [data-theme-toggle]').tap();
    await p.waitForFunction(() => document.documentElement.dataset.theme === 'dark');
    await p.locator('.menu-nav a', { hasText: 'Library' }).tap();
    await p.waitForURL(/library/);
    await p.locator('.more-filters summary').tap();
    await p.locator('.filter-opt', { hasText: 'Beginner' }).tap();
    await p.waitForFunction(() => document.querySelectorAll('#lib-grid .card:not([hidden])').length < 45);
  },
  async 'start: the menu closes on the three paths, and the home resumes where you stopped'() {
    const p = await open('pt/index.html', phone);
    await p.locator('[data-open=menu-dialog]').tap();
    await p.locator('.menu-nav a', { hasText: 'Comece aqui' }).tap();
    await p.waitForFunction(() => { const r = document.querySelector('#where').getBoundingClientRect(); return !document.querySelector('#menu-dialog').open && r.top >= -20 && r.top < 300; });
    assert.equal(await p.locator('[data-resume]').isVisible(), false);
    const slugs = await p.locator('.path a').evaluateAll((all) => all.map((x) => x.getAttribute('href').split('/').pop().replace('.html', '')));
    await p.evaluate((slug) => localStorage.setItem('em:learned', JSON.stringify([slug])), slugs[0]);
    await p.reload();
    assert.equal(await p.locator('[data-resume] a').isVisible(), true);
    assert.ok((await p.locator('.site-footer nav').innerText()).includes('Você se sente estagnado?'));
  },
  async '404: styled at any depth, with working links'() {
    const p = await open('some/missing/page');
    assert.equal(await p.locator('h1').evaluate((n) => getComputedStyle(n).fontFamily.includes('Public Sans')), true);
    await p.locator('.not-found a', { hasText: 'Browse all lessons' }).click();
    await p.waitForURL(`${url}library.html`);
  },
  async 'plan: header fits, stages open and learned lessons are marked'() {
    const p = await open('pt/index.html');
    for (const width of [1160, 1280, 1350]) {
      await p.setViewportSize({ width, height: 800 });
      assert.ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `overflow at ${width}`);
    }
    await p.locator('.main-nav a', { hasText: 'Cronograma' }).click();
    await p.waitForURL('**/pt/plan.html');
    await p.locator('.path a', { hasText: 'Converse com pessoas' }).click();
    await p.waitForFunction(() => { const r = document.querySelector('#stage-people').getBoundingClientRect(); return r.top >= -20 && r.top < 300; });
    await p.evaluate(() => localStorage.setItem('em:learned', '["contractions"]'));
    await p.reload();
    assert.equal(await p.locator('.stage .done-flag:visible').count(), 1);
  },
  async 'after B1: reachable from the plan, jumps and method links work'() {
    const p = await open('pt/plan.html');
    await p.locator('.page-intro a').click();
    await p.waitForURL('**/pt/after-b1.html');
    await p.locator('.page-head a', { hasText: 'quatro semanas' }).click();
    await p.waitForFunction(() => { const r = document.querySelector('#first-month').getBoundingClientRect(); return r.top >= -20 && r.top < 300; });
    assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    await p.locator('.after-stuck a').first().click();
    await p.waitForURL('**/pt/methods/captioned-video.html');
  },
  async 'vocabulary: the chart, the families and the missing words respond'() {
    const p = await open('pt/vocabulary.html');
    for (const [pick, known, label] of [['1.000', 81, 'mais de 80'], ['3.000', 96, 'cerca de 96, contando nomes de pessoas e lugares'], ['2.000', 89, 'cerca de 89']]) {
      await p.getByRole('button', { name: pick }).click();
      assert.equal(await p.locator('.v-dots .is-known').count(), known);
      assert.equal(await p.locator('[data-coverage-now]').textContent(), label);
    }
    assert.equal(await p.locator('.v-family:visible').count(), 1);
    await p.locator('[data-family=care]').focus();
    await p.keyboard.press('Enter');
    assert.equal(await p.locator('.v-family:visible').getAttribute('id'), 'family-care');
    assert.equal(await p.locator('[data-family=care]').getAttribute('aria-pressed'), 'true');
    await p.locator('.v-gaps summary').nth(1).click();
    assert.ok(await p.locator('.v-answer', { hasText: 'postponed' }).isVisible());
  },
  async 'curiosities: every experiment answers, by keyboard too, and starts over'() {
    const p = await open('pt/curiosities.html');
    const zib = p.locator('[data-zib]');
    assert.equal(await zib.locator('.zib-why').isVisible(), false);
    const yes = zib.locator('[data-correct=true]');
    await zib.locator('[data-correct=false]').first().click();
    assert.ok(await zib.locator('.zib-again').isVisible());
    // Mark, unmark and mark again: the second animal comes in each time.
    for (const shown of [true, false, true]) {
      await yes.click();
      assert.equal(await yes.getAttribute('aria-pressed'), String(shown));
      assert.equal(await zib.locator('.zib-why').isVisible(), shown);
      assert.equal(await zib.locator('.is-second').evaluate((n) => n.getAnimations().length > 0), shown);
    }
    const first = p.locator('.guess').first();
    await first.locator('[data-guess=false]').click();
    assert.ok(await first.locator('.hit').isVisible());
    assert.equal(await p.locator('.guess-score').textContent(), '1 de 8 respondidas.');
    await first.locator('[data-guess=false]').click();
    assert.equal(await first.locator('.guess-why').isVisible(), false);
    assert.equal(await p.locator('.guess-score').textContent(), '');
    assert.equal(await p.locator('.is-odd').count(), 20);
    await p.locator('#share').focus();
    for (const left of [10, 5, 2]) { await p.keyboard.press('ArrowRight'); assert.equal(await p.locator('.is-odd').count(), left); }
    assert.equal(await p.locator('[data-share-now]').textContent(), '98%');
    for (const card of await p.locator('.guess').all()) await card.locator('[data-guess=true]').click();
    assert.equal(await p.locator('.guess-score').textContent(), 'Você acertou 4 de 8.');
    assert.equal(await p.locator('.guess-why:visible').count(), 8);
    await p.locator('[data-guess-again]').click();
    assert.equal(await p.locator('.guess-why:visible').count(), 0);
    await p.locator('.stress-line button', { hasText: 'money' }).click();
    assert.equal(await p.locator('.stress-meaning').textContent(), 'Ela pegou algo seu, mas não foi dinheiro.');
    await p.locator('.travelers summary').first().click();
    assert.ok(await p.locator('.travelers details p').first().isVisible());
  },
  async 'summary: menu, outline, print button and learned marks'() {
    const p = await open('pt/index.html');
    await p.locator('.main-nav a', { hasText: 'Resumo' }).click();
    await p.waitForURL('**/pt/summary.html');
    assert.equal(await p.locator('.digest-list > li').count(), 45);
    await p.locator('.toc-wide a', { hasText: 'Jeitos de estudar' }).click();
    await p.waitForFunction(() => { const r = document.querySelector('#study').getBoundingClientRect(); return r.top >= 0 && r.top < 300; });
    await p.evaluate(() => { window.print = () => { window.printed = true; }; });
    await p.locator('[data-print]').click();
    assert.ok(await p.evaluate(() => window.printed));
    await p.evaluate(() => localStorage.setItem('em:learned', '["get"]'));
    await p.reload();
    assert.equal(await p.locator('.digest .done-flag:visible').count(), 1);
  },
  async 'language: the button keeps the page, the filters and the choice'() {
    const p = await open('library.html?category=listening');
    const shown = await visibleCards(p);
    await p.locator('.lang a').click();
    await p.waitForURL('**/pt/library.html?category=listening');
    assert.equal(await visibleCards(p), shown);
    assert.equal(await p.locator('#lib-count').textContent(), `${shown} lições`);
    await p.locator('#lib-q').fill('zzzz');
    await p.locator('#lib-empty').waitFor();
    await p.goto(url + 'pt/lessons/get.html');
    await p.locator('[data-mark-learned]').click();
    assert.equal(await p.locator('[data-mark-learned] span').textContent(), 'Aprendida');
    await p.locator('.quiz-opt[data-correct=true]').click();
    assert.match(await p.locator('.quiz-result').textContent(), /Isso mesmo/);
    await p.keyboard.press('/');
    await p.locator('#quick-search').fill('memória');
    await p.locator('#quick-results a').first().waitFor();
    assert.ok((await p.locator('#quick-results a').first().getAttribute('href')).startsWith('../'));
    await p.keyboard.press('Enter');
    await p.waitForURL('**/pt/**');
    // A new visit to the site's address goes back to Portuguese, and EN undoes it. Progress is shared.
    await p.goto('about:blank');
    await p.goto(url + 'index.html');
    await p.waitForURL('**/pt/index.html');
    await p.locator('.lang a').click();
    await p.waitForURL((u) => u.pathname === '/index.html');
    await p.goto(url + 'lessons/get.html');
    assert.equal(await p.locator('[data-mark-learned] span').textContent(), 'Learned');
  },
  async 'access: keyboard reaches everything in order, with a visible focus'() {
    // Smooth scrolling would still be moving when the position is measured
    const p = await open('pt/lessons/get.html', { reducedMotion: 'reduce' });
    await p.keyboard.press('Tab');
    assert.equal(await p.evaluate(() => document.activeElement.className), 'skip-link');
    await p.keyboard.press('Enter');
    assert.equal(await p.evaluate(() => document.activeElement.id), 'main');
    await p.goto('about:blank');
    await p.goto(url + 'pt/lessons/get.html');
    const total = await p.evaluate(() => [...document.querySelectorAll('a[href], button, input, summary, [tabindex="0"]')].filter((e) => e.checkVisibility() && !e.disabled).length);
    const hidden = [];
    for (let i = 0; i < total; i++) {
      await p.keyboard.press('Tab');
      const bad = await p.evaluate(() => {
        const e = document.activeElement;
        if (e === document.body) return 'focus lost';
        const ring = e.closest('.card') || e;
        const box = e.getBoundingClientRect();
        if (getComputedStyle(ring).outlineStyle === 'none' && !e.closest('.search-head')) return `no ring: ${e.className}`;
        return box.bottom < 0 || box.top > innerHeight ? `off screen: ${e.className || e.textContent}` : null;
      });
      if (bad) hidden.push(bad);
    }
    assert.deepEqual(hidden, []);
  },
  async 'access: touch targets, zoom and contrast themes'() {
    const p = await open('pt/index.html', phone);
    for (const path of ['pt/index.html', 'pt/library.html', 'pt/lessons/get.html', 'pt/settings.html', 'pt/pillars.html']) {
      await p.goto(url + path);
      const small = await p.evaluate(() => [...document.querySelectorAll('button, select, summary, .btn, .lang a, .icon-btn, .link-list a, .site-footer a, .opt span, .filter-opt > span')]
        .filter((e) => e.checkVisibility() && !e.closest('p')).map((e) => [e.className || e.textContent, e.getBoundingClientRect().height]).filter(([, h]) => h > 0 && h < 40).map((x) => x.join(' ')));
      assert.deepEqual(small, [], path);
    }
    const more = await open('pt/lessons/get.html', { contrast: 'more' });
    assert.equal(await attr(more, 'contrast'), 'high');
  },
  async 'works when opened from disk, and survives broken saved settings'() {
    const p = await open('index.html');
    await p.evaluate(() => localStorage.setItem('em:settings', '{"theme":"pink","scale":9}'));
    await p.reload();
    assert.equal(await attr(p, 'theme'), 'light');
    await p.goto(new URL('../docs/library.html', import.meta.url).href);
    await p.locator('#lib-q').fill('schwa');
    await p.waitForFunction(() => /for “schwa”/.test(document.querySelector('#lib-count').textContent));
    assert.ok(await p.evaluate(async () => (await document.fonts.load('700 20px "Public Sans"')).length), 'fonts load from disk');
  },
};

/** No page may scroll sideways, at any size, including with the largest text. */
async function overflow(width, scale) {
  const context = await browser.newContext({ viewport: { width, height: 900 } });
  await context.addInitScript((s) => localStorage.setItem('em:settings', JSON.stringify({ scale: s, motion: 'none' })), scale);
  const page = await context.newPage();
  const docs = fileURLToPath(new URL('../docs/', import.meta.url));
  const bad = [];
  for (const file of readdirSync(docs, { recursive: true }).filter((f) => f.endsWith('.html'))) {
    await page.goto(url + file, { waitUntil: 'load' });
    const wide = await page.evaluate(() => {
      document.querySelectorAll('.faq-item').forEach((d) => { d.open = true; });
      const limit = document.documentElement.clientWidth;
      if (document.documentElement.scrollWidth <= limit) return null;
      return [...document.querySelectorAll('main *, header *, footer *')].filter((n) => n.getBoundingClientRect().right > limit + 1).slice(0, 3).map((n) => `${n.tagName}.${n.className}`).join(' ');
    });
    if (wide !== null) bad.push(`${file} at ${width}px, ${scale}%: ${wide}`);
  }
  await context.close();
  assert.deepEqual(bad, []);
}
for (const [w, s] of [[320, 100], [390, 150], [412, 100], [768, 100], [1024, 125], [1440, 100], [2560, 100]]) checks[`layout: no sideways scroll at ${w}px, text ${s}%`] = () => overflow(w, s);

// Pass part of a name to run only the matching checks: npm run test:browser -- pillars
const only = process.argv[2] || '';
await Promise.all(Object.entries(checks).filter(([name]) => name.includes(only)).map(async ([name, run]) => {
  try { await run(); console.log(`ok   ${name}`); } catch (e) { failed++; console.log(`FAIL ${name}\n     ${(e.stack || e.message).split('\n').slice(0, 14).join('\n     ')}`); }
}));
if (errors.length) { failed++; console.log('FAIL console errors\n     ' + errors.join('\n     ')); }
await browser.close();
server.close();
console.log(failed ? `${failed} failed` : 'All browser checks passed');
process.exit(failed ? 1 : 0);
