/** Makes the summary PDFs offered on the site, one per language. Run `npm run pdf` after changing the summary or its lessons.
 *  Needs Playwright, which is why it isn't part of the build. A test warns when the files are out of date. */
import { writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { serve } from '../tests/server.mjs';
import { fingerprint, pdfs } from './pdf-files.mjs';

const { chromium } = createRequire(import.meta.url)('playwright');
const { server, url } = await serve();
const browser = await chromium.launch();
for (const { page: path, file } of pdfs) {
  const page = await browser.newPage({ colorScheme: 'light', reducedMotion: 'reduce' });
  await page.goto(url + path);
  await page.evaluate(() => document.fonts.ready);
  const out = new URL(`../src/assets/${file}`, import.meta.url);
  await page.pdf({ path: out.pathname, preferCSSPageSize: true, printBackground: true, tagged: true, outline: true });
  await page.close();
}
await browser.close();
server.close();
writeFileSync(new URL('./pdf.json', import.meta.url), `${JSON.stringify(Object.fromEntries(pdfs.map((p) => [p.file, fingerprint(p.page)])), null, 2)}\n`);
