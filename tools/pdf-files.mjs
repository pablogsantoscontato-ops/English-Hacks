/** Which PDFs exist, and a fingerprint of what goes into each one. */
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

export const pdfs = [
  { page: 'summary.html', file: 'english-mastery-summary.pdf' },
  { page: 'pt/summary.html', file: 'english-mastery-resumo.pdf' },
];
const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
export const fingerprint = (page) => createHash('sha256')
  .update(read(`docs/${page}`).split('<main')[1].split('</main>')[0].replace(/\?v=\w+/g, ''))
  .update(read('src/styles/47-summary.css')).update(read('src/styles/48-summary-print.css'))
  .digest('hex').slice(0, 16);
