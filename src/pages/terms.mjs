/**
 * Terms, copyright and privacy. Every statement here describes the site as it is:
 * if the site starts using cookies, analytics, forms, ads or outside media, change this page first.
 */
import { esc } from '../lib/markdown.mjs';
import { icon } from '../components/primitives.mjs';

export const CONTACT = 'https://github.com/pablogsantoscontato-ops/English-Hacks/issues';
const HOST = 'https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages';
const out = (href, label) => `<div class="button-row"><a class="btn btn-quiet" href="${href}" target="_blank" rel="noopener">${label}${icon('external-link')}<span class="sr-only">(opens in a new tab)</span></a></div>`;
const p = (t) => `<p>${esc(t)}</p>`;
const ul = (items) => `<ul>${items.map((t) => `<li>${esc(t)}</li>`).join('')}</ul>`;

const SECTIONS = [
  ['purpose', 'Why this site exists', p('The goal is to raise awareness of better ways to learn English, and to teach and guide anyone who wants to learn.') + p('We don’t sell anything. There are no courses, paid plans, ads, sponsored links or donation requests, and we don’t ask for anything in return.')],
  ['what', 'What this site is', p('English Mastery is a free, independent project for learning English. It isn’t a school and it doesn’t give certificates.') + p('It isn’t connected to, sponsored by or approved by Cambridge English, the Council of Europe, or any university, author, journal or company mentioned here. Their names and brands belong to them and appear only to identify the source.')],
  ['original', 'Our content and copyright', p('The lessons, examples and exercises were written for this site. We don’t copy text from courses, books, articles or other sites on purpose, and we don’t host other people’s videos, songs or books.') + p('Study methods and rules of English are common knowledge. We explain them in our own words.') + p('When we mention a study, we name its title, authors and publication, summarize it in our own words and link to the source. The study still belongs to its authors and publishers.')],
  ['yours', 'If something here is yours', p('If you think a part of this site uses your work improperly, tell us. Say which page it is, which work is yours and what you’d like us to do. We’ll review it and fix, credit or remove what’s needed.') + p('Messages are public, so don’t include private information.') + out(CONTACT, 'Report a problem')],
  ['accuracy', 'Accuracy and mistakes', p('We don’t publish information we know to be false. Each method links to a study so you can check it yourself, and lessons say when a point is a rule, a preference or just advice.') + p('Even so, there may be mistakes. The site was developed with the assistance of artificial intelligence, and a study rarely has the last word. If you find an error, report it and we’ll correct it.')],
  ['results', 'No promise of results', p('Schedules, hours and levels are estimates. Each person learns at their own pace, and nothing here guarantees fluency, a grade, a job or a visa.') + p('For exams, immigration or legal documents, check the official source or talk to a professional.')],
  ['privacy', 'Your privacy', ul(['There’s no account, no form that sends us your data, no ads, no visitor tracking tools and no cookies created by this site.', 'Your language, settings and the lessons you mark as learned stay in your own browser. We don’t receive them, and clearing the browser’s data erases them.', 'The site is hosted on GitHub Pages. GitHub records visitors’ IP addresses for security.', 'The listen buttons use your browser’s voices. Depending on the browser and the voice, the example sentence may be processed online by the company that provides it.']) + out(HOST, 'See what GitHub records')],
  ['links', 'Links to other sites', p('Some links lead to studies and official pages outside this site. We don’t control those pages. They may change, charge for access or have their own terms.')],
  ['use', 'Using this content', p('You can read, print for your own study and share links freely. Before republishing large parts or selling the content, ask for permission.') + p('Fonts and icons belong to their creators and are used under open licenses: Public Sans and Source Serif 4 under the SIL Open Font License, and Lucide under the ISC License.')],
  ['limits', 'Limits of responsibility', p('The site is offered for free and as it is. As far as the law allows, we aren’t responsible for losses that come from using it, from mistakes or from the site being offline. Nothing on this page takes away rights that the law gives you.')],
  ['changes', 'Changes to this page', p('If the site changes, this page may change too. The date of the last update is always here.') + p('Last updated: December 31, 2026.')],
];

export function termsPage() {
  const body = `<div class="wrap page-top about">
<header class="page-head"><h1>Terms, copyright and privacy</h1><p class="lede">What this site is, where its content comes from and what happens to your data, in plain language.</p></header>
<div class="about-body terms">${SECTIONS.map(([id, title, html]) => `<section id="terms-${id}"><h2>${title}</h2>${html}</section>`).join('\n')}</div></div>`;
  return {
    path: 'terms.html', active: 'terms', title: 'Terms, copyright and privacy', bodyClass: 'page-terms', body,
    description: 'Terms of use for English Mastery: original content, sources, copyright requests, accuracy and privacy.',
  };
}
