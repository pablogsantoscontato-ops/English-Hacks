# English Mastery

A free library of practical English lessons: the patterns, sounds and habits that make the language click. Written for learners in general, with extra attention to Portuguese speakers.

45 lessons in 10 categories, a one-page grammar reference and 21 learning methods with links to real studies, with search in English and Portuguese, light and dark themes, reading settings, listening buttons and progress saved in the browser. Every page exists in English and in Portuguese, with a PT/EN button at the top.

## See it

The built site is in [`docs/`](docs). Open `docs/index.html` in a browser, or run a local server:

```bash
npm run serve   # http://127.0.0.1:4173
```

To publish it with GitHub Pages, go to **Settings > Pages**, choose **Deploy from a branch**, then pick this branch and the `/docs` folder. If the address isn't `https://pablogsantoscontato-ops.github.io/English-Hacks/`, change `site.url` in `src/config.mjs` and rebuild.

## Work on it

It needs Node 20 or newer and has no dependencies to install.

```bash
npm run build          # content/ + src/ -> docs/
npm test               # build, then check links, structure and content
npm run test:browser   # features and layout in Chromium (needs Playwright)
```

Edit `content/` and `src/`, never `docs/`: each build overwrites those files.

| Path | What it holds |
| --- | --- |
| `content/lessons/` | One Markdown file per lesson |
| `content/pillars/` | One Markdown file for each pillar of learning |
| `content/methods/` | One Markdown file per learning method |
| `content/pt/` | Portuguese versions of the lessons, methods and pillars |
| `src/i18n/` | Portuguese text for menus, buttons, the FAQ and other pages |
| `src/pages/plan.mjs` | The suggested one-year study plan: stages, daily minutes, methods and lessons |
| `src/pages/after-b1.mjs` | For people who finished a course, are around B1 and feel stuck |
| `src/pages/why.mjs` | Why learn English: what it can open, with sources. Check the numbers from time to time |
| `content/curiosities.mjs` | Curiosities about learning languages, in both languages, each with its source. The page is `src/pages/curiosities.mjs` |
| `src/pages/terms.mjs` | Terms, copyright and privacy. Keep it true: update it before adding cookies, analytics, forms or outside media |
| `src/pages/summary.mjs` | The one-page summary. It takes each lesson's “Remember this”, so it updates itself |
| `src/config.mjs` | Name, navigation, categories, recommended and popular picks |
| `src/components/` | Reusable pieces: card, icon, layout, settings panel |
| `src/pages/` | Page templates |
| `src/styles/` | CSS in order: tokens, base, chrome, components, pages |
| `src/scripts/` | Browser code: settings, progress, search, library, speech |
| `tests/` | Local server, site checks and browser checks |

### Add a lesson

Copy a file in `content/lessons/`, rename it (the file name becomes the address) and edit it. The build stops with a clear message if a section is missing. Conventions inside a lesson:

- Examples: `- English sentence = Portuguese translation`
- Comparisons: `- wrong | right | reason`, or `~` at the start when both are possible and one is better
- Dialogue: `@ Situation`, then `Name: line`, then `> closing note`
- How firm is this: `- type: text`, where type is `rule`, `tendency`, `preference`, `informal`, `context`, `research` or `advice`

### Two languages

The build makes the English pages and then their Portuguese twins under `docs/pt/`. Each file in `content/` needs a file with the same name in `content/pt/`, holding only what is translated: English examples and dialogues come from the original. In Portuguese text, `*stars*` and backticks mark English, so that screen readers switch voice. The build stops and lists any interface text that `src/i18n/pt.mjs` doesn't have.

### Accessibility

Everything works with a keyboard, controls have names for screen readers, text grows to 150% in the settings (and further with browser zoom), and the site follows the device's preferences for dark mode, less motion and more contrast. `npm run test:browser -- access` checks focus and touch targets.

### Add a method

Copy a file in `content/methods/`. The `study_` lines are optional: leave all of them out if you don't have a study that is really about the method. Open every link and read at least the abstract before you add it.

"Recommended" and "Popular" are picked by hand in `src/config.mjs`. The site collects no visitor data.

## Design

The identity comes from English rhythm. The home page demo sets stressed words heavy and reduced ones light, and the logo is the stress pattern of the name: **Eng**-lish **Mas**-te-ry. Navy carries the structure, and red marks stress and the one thing to remember. Public Sans comes from the U.S. Web Design System, and Source Serif 4 is used for long reading.

## Credits

Created by Pablo Gonçalves Santos

Developed with the assistance of Claude.

Fonts: Public Sans and Source Serif 4 (SIL Open Font License). Icons: Lucide (ISC). License texts are next to the files in `src/`.
