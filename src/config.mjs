/** Site-wide configuration: identity, navigation, categories and editorial picks. */
export const site = {
  name: 'English Mastery',
  tagline: 'Learn the English people actually speak.',
  description:
    'A free library of clear, practical lessons on the patterns, sounds and habits that help you understand and speak English.',
  // Used for canonical links, social cards and the sitemap. Change it if the site moves.
  url: 'https://pablogsantoscontato-ops.github.io/English-Hacks/',
};

/** In the order a visitor needs them: where to begin, a route, the content, how to study, and then the overview.
 *  `use` finishes the sentence "I want to..." on the home page. */
export const nav = [
  { id: 'start', href: 'index.html#where', label: 'Start here' },
  { id: 'plan', href: 'plan.html', label: 'Plan', icon: 'route', use: 'Follow a ready-made plan', about: 'One year in six stages, with what to do each day.' },
  { id: 'library', href: 'library.html', label: 'Library', icon: 'book-open', use: 'Learn something specific', about: 'Short lessons you can search and filter by topic.' },
  { id: 'grammar', href: 'grammar.html', label: 'Grammar', icon: 'puzzle', use: 'Look up a rule quickly', about: 'Twenty topics on one page, with ready phrases.' },
  { id: 'methods', href: 'methods.html', label: 'Methods', icon: 'brain', use: 'Find a better way to study', about: 'What to do with your study time, step by step.' },
  { id: 'pillars', href: 'pillars.html', label: 'Pillars', icon: 'blocks', use: 'See what I need to work on', about: 'The seven areas of English and how to improve each one.' },
  { id: 'summary', href: 'summary.html', label: 'Summary', icon: 'list', use: 'Review everything at once', about: 'The whole site on one page, also as a PDF.' },
];
/** Footer pages. The ones marked `menu` are in the phone menu too. */
export const footerNav = [
  { id: 'vocabulary', href: 'vocabulary.html', label: 'Most used words', menu: true },
  { id: 'why', href: 'why-english.html', label: 'Why English?', menu: true },
  { id: 'curiosities', href: 'curiosities.html', label: 'Curiosities', menu: true },
  { id: 'faq', href: 'faq.html', label: 'FAQ', menu: true },
  { id: 'after-b1', href: 'after-b1.html', label: 'Do you feel stuck?', menu: true },
  { id: 'about', href: 'about.html', label: 'About' },
  { id: 'settings', href: 'settings.html', label: 'Settings' },
  { id: 'terms', href: 'terms.html', label: 'Terms and privacy' },
];

/** Reading order inside each category, from the base to the finer points. Files that aren't listed go to the end. */
export const lessonOrder = [
  'verb-to-be', 'statements-and-questions', 'do-and-does', 'modal-verbs', 'some-any-no', 'present-perfect-vs-past-simple', 'gerunds-and-infinitives',
  'contractions', 'textbook-english', 'have-you', 'polite-requests',
  'stop-translating', 'understanding-beats-translating', 'narrate-your-day', 'context-over-translation',
  'comprehensible-input', 'use-subtitles', 'improve-listening', 'connected-speech',
  'final-consonants', 'ed-endings', 'schwa', 'shadowing', 'sentence-stress',
  'learn-phrases', 'say-tell-speak-talk', 'false-friends', 'acquire-vocabulary', 'get',
  'make-vs-do', 'phrasal-verbs', 'separable-phrasal-verbs', 'collocations',
  'stop-freezing', 'say-it-another-way', 'keep-a-conversation-going', 'fillers',
  'consistency', 'weekly-plan', 'spaced-review', 'useful-mistakes',
  'missing-subject', 'age-and-have', 'prepositions-in-on-at', 'uncountable-nouns',
];
/** The first two lessons for someone starting out. */
export const baseLessons = ['verb-to-be', 'statements-and-questions'];

export const categories = [
  { id: 'grammar', icon: 'puzzle', name: 'Grammar That Actually Matters', blurb: 'The structures you use in almost every sentence.' },
  { id: 'vocabulary', icon: 'book-open', name: 'Vocabulary & Expressions', blurb: 'Learn words together with the ones that usually come with them.' },
  { id: 'phrasal', icon: 'blocks', name: 'Phrasal Verbs & Collocations', blurb: 'Verbs and words that are normally used together.' },
  { id: 'thinking', icon: 'brain', name: 'Think in English', blurb: 'Go straight from the idea to English, without translating first.' },
  { id: 'listening', icon: 'ear', name: 'Listening & Comprehension', blurb: 'Recognize the words you already know at normal speed.' },
  { id: 'pronunciation', icon: 'audio-lines', name: 'Pronunciation & Accent', blurb: 'Learn the rhythm of the sentence first, then each sound.' },
  { id: 'fluency', icon: 'mic', name: 'Fluency & Speaking', blurb: 'Keep talking even when you can’t find a word.' },
  { id: 'natural', icon: 'message-circle', name: 'Speak More Naturally', blurb: 'Replace textbook phrases with what people really say.' },
  { id: 'mistakes', icon: 'spell-check', name: 'Common English Mistakes', blurb: 'The mistakes Portuguese speakers make most, with the correct form.' },
  { id: 'strategies', icon: 'route', name: 'Learning Strategies', blurb: 'Study with a plan and remember more.' },
];

/** What a study method can help with. A method can belong to more than one. */
export const skills = [
  { id: 'listening', icon: 'ear', name: 'Listening' },
  { id: 'speaking', icon: 'mic', name: 'Speaking' },
  { id: 'vocabulary', icon: 'book-open', name: 'Vocabulary' },
  { id: 'memory', icon: 'brain', name: 'Memory' },
  { id: 'pronunciation', icon: 'audio-lines', name: 'Pronunciation' },
  { id: 'acquisition', icon: 'languages', name: 'Language Acquisition' },
];

/** Order on the methods page. Files that aren't listed go to the end. */
export const methodOrder = [
  'comprehensible-input', 'shadowing', 'spaced-repetition', 'active-recall', 'self-talk', 'vocabulary-chunking',
  'extensive-listening', 'extensive-reading', 'conversation-practice', 'immersion', 'thinking-in-english', 'contextual-learning',
  'captioned-video', 'repeated-listening', 'retrieval-practice', 'pronunciation-training', 'interleaving', 'deliberate-practice',
  'timed-retelling', 'many-voices', 'sleep',
];
export const homeMethods = ['shadowing', 'spaced-repetition', 'self-talk'];
export const methodProblems = [
  { problem: 'I forget words a week later', method: 'spaced-repetition' },
  { problem: 'I understand, but I can’t speak', method: 'self-talk' },
  { problem: 'People in movies speak too fast for me', method: 'captioned-video' },
  { problem: 'I translate everything in my head', method: 'thinking-in-english' },
  { problem: 'People ask me to repeat myself', method: 'pronunciation-training' },
  { problem: 'I’ve stopped improving', method: 'deliberate-practice' },
];

/** The seven pillars, in page order. `category` links to a library filter when one fits. */
export const pillars = [
  { id: 'listening', icon: 'ear', category: 'listening' },
  { id: 'reading', icon: 'glasses' },
  { id: 'speaking', icon: 'mic', category: 'fluency' },
  { id: 'vocabulary', icon: 'book-open', category: 'vocabulary' },
  { id: 'pronunciation', icon: 'audio-lines', category: 'pronunciation' },
  { id: 'grammar', icon: 'puzzle', category: 'grammar' },
  { id: 'consistency', icon: 'calendar-days', category: 'strategies' },
];

export const levels = ['Beginner', 'Intermediate', 'Advanced'];

/** Editorial picks, in reading order. These are curated by hand, not measured from traffic. */
export const startPath = [
  'stop-translating', 'understanding-beats-translating', 'comprehensible-input',
  'learn-phrases', 'contractions', 'stop-freezing', 'consistency',
];

/** How a lesson labels the strength of each claim it makes. */
export const claimTypes = {
  rule: { label: 'Grammar rule', blurb: 'If you don’t follow it, the sentence is wrong in standard English.', example: '*She doesn’t like it*, never *She doesn’t likes it*.' },
  tendency: { label: 'Usage tendency', blurb: 'What usually happens, with exceptions.', example: '*Any* is common in questions, but *some* appears there too.' },
  preference: { label: 'Native preference', blurb: 'Several options are correct, but native speakers use one of them more.', example: 'Americans often say *Did you eat yet?*' },
  informal: { label: 'Informal usage', blurb: 'Normal among friends, but not in formal writing.', example: '*Gonna, wanna, gotta.*' },
  context: { label: 'Depends on context', blurb: 'The right choice changes with the situation.', example: '*Pass me that* works with a brother, but sounds rude with a stranger.' },
  research: { label: 'Research finding', blurb: 'Supported by studies of how people learn.' },
  advice: { label: 'Practical advice', blurb: 'A technique that is worth trying and adapting.' },
};

export const specimenLabels = {
  fix: ['Not quite', 'Better'],
  natural: ['Textbook', 'Everyday'],
  sound: ['Written', 'Spoken'],
  idea: ['Instead of', 'Try'],
};

/** Sentences for the hero demo. Each token is [written, spoken, stressed?]. */
export const rhythmSentences = [
  {
    label: 'Making plans', lesson: 'connected-speech',
    note: '“What are you” sounds like one word, “going to” becomes “gonna”, and only “do” is said slowly and clearly.',
    tokens: [['What', 'Whad'], ['are', 'da'], ['you', 'ya'], ['going to', 'gonna'], ['do?', 'do?', 1]],
    joins: [1, 2],
  },
  {
    label: 'Regrets', lesson: 'connected-speech',
    note: '“Should have” becomes “shoulda”, and “him” loses its H. The strongest word is “told”.',
    tokens: [['I', 'I'], ['should', 'should'], ['have', 'a'], ['told', 'told', 1], ['him.', '’im.']],
    joins: [2],
  },
  {
    label: 'Lunch', lesson: 'contractions',
    note: '“Did you” sounds like “didja”. In very relaxed speech, you may even hear “jeet yet?”',
    tokens: [['Did', 'Did'], ['you', 'ja'], ['eat', 'eat', 1], ['yet?', 'yet?']],
    joins: [1],
  },
  {
    label: 'Coffee', lesson: 'schwa',
    note: '“A cup of” sounds like “a cuppa”. The small words “a” and “of” have the same weak sound, “uh”.',
    tokens: [['I', 'I'], ['want', 'wan'], ['to', 'na'], ['get', 'get'], ['a', 'a'], ['cup', 'cup', 1], ['of', 'pa'], ['coffee.', 'coffee.', 1]],
    joins: [2, 6],
  },
];
