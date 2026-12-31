/** Site-wide configuration: identity, navigation, categories and editorial picks. */
export const site = {
  name: 'English Mastery',
  tagline: 'Learn the English people actually speak.',
  description:
    'A free library of clear, practical lessons on the patterns, sounds and habits that make English click.',
  // Used for canonical links, social cards and the sitemap. Change it if the site moves.
  url: 'https://pablogsantoscontato-ops.github.io/English-Hacks/',
};

export const nav = [
  { id: 'library', href: 'library.html', label: 'Library' },
  { id: 'pillars', href: 'pillars.html', label: 'Pillars' },
  { id: 'methods', href: 'methods.html', label: 'Methods' },
  { id: 'about', href: 'about.html', label: 'About' },
  { id: 'faq', href: 'faq.html', label: 'FAQ' },
];

export const categories = [
  { id: 'grammar', icon: 'puzzle', hue: 165, name: 'Grammar That Actually Matters', blurb: 'The few structures that carry most of your sentences.' },
  { id: 'natural', icon: 'message-circle', hue: 45, name: 'Speak More Naturally', blurb: 'Trade textbook lines for what people say.' },
  { id: 'thinking', icon: 'brain', hue: 295, name: 'Think in English', blurb: 'Skip the translation step between idea and word.' },
  { id: 'listening', icon: 'ear', hue: 235, name: 'Listening & Comprehension', blurb: 'Hear the words you already know, at full speed.' },
  { id: 'pronunciation', icon: 'audio-lines', hue: 350, name: 'Pronunciation & Accent', blurb: 'Rhythm first, single sounds second.' },
  { id: 'vocabulary', icon: 'book-open', hue: 80, name: 'Vocabulary & Expressions', blurb: 'Words that stay, learned with their neighbors.' },
  { id: 'phrasal', icon: 'blocks', hue: 130, name: 'Phrasal Verbs & Collocations', blurb: 'The partnerships that make English sound like English.' },
  { id: 'fluency', icon: 'mic', hue: 20, name: 'Fluency & Speaking', blurb: 'Keep talking when the word won’t come.' },
  { id: 'strategies', icon: 'route', hue: 265, name: 'Learning Strategies', blurb: 'Study less often by accident and more by design.' },
  { id: 'mistakes', icon: 'spell-check', hue: 200, name: 'Common English Mistakes', blurb: 'The slips Portuguese speakers make most, fixed.' },
];

/** What a study method can help with. A method can belong to more than one. */
export const skills = [
  { id: 'listening', icon: 'ear', hue: 235, name: 'Listening' },
  { id: 'speaking', icon: 'mic', hue: 20, name: 'Speaking' },
  { id: 'vocabulary', icon: 'book-open', hue: 80, name: 'Vocabulary' },
  { id: 'memory', icon: 'brain', hue: 295, name: 'Memory' },
  { id: 'pronunciation', icon: 'audio-lines', hue: 350, name: 'Pronunciation' },
  { id: 'acquisition', icon: 'languages', hue: 130, name: 'Language Acquisition' },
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
  { problem: 'Movies are too fast for me', method: 'captioned-video' },
  { problem: 'I translate everything in my head', method: 'thinking-in-english' },
  { problem: 'People ask me to repeat myself', method: 'pronunciation-training' },
  { problem: 'I’ve stopped improving', method: 'deliberate-practice' },
];

/** The seven pillars, in page order. `category` links to a library filter when one fits. */
export const pillars = [
  { id: 'listening', icon: 'ear', hue: 235, category: 'listening' },
  { id: 'reading', icon: 'glasses', hue: 130 },
  { id: 'speaking', icon: 'mic', hue: 20, category: 'fluency' },
  { id: 'vocabulary', icon: 'book-open', hue: 80, category: 'vocabulary' },
  { id: 'pronunciation', icon: 'audio-lines', hue: 350, category: 'pronunciation' },
  { id: 'grammar', icon: 'puzzle', hue: 165, category: 'grammar' },
  { id: 'consistency', icon: 'calendar-days', hue: 265, category: 'strategies' },
];

export const levels = ['Beginner', 'Intermediate', 'Advanced'];

/** Editorial picks, in reading order. These are curated by hand, not measured from traffic. */
export const startPath = [
  'stop-translating', 'understanding-beats-translating', 'comprehensible-input',
  'learn-phrases', 'contractions', 'stop-freezing', 'consistency',
];
export const popular = [
  'get', 'say-tell-speak-talk', 'textbook-english', 'present-perfect-vs-past-simple',
  'phrasal-verbs', 'age-and-have',
];

/** How a lesson labels the strength of each claim it makes. */
export const claimTypes = {
  rule: { label: 'Grammar rule', blurb: 'Break it and the sentence is wrong in standard English.', example: '*She doesn’t like it*, never *She doesn’t likes it*.' },
  tendency: { label: 'Usage tendency', blurb: 'What usually happens, with exceptions.', example: '*Any* is common in questions, but *some* appears there too.' },
  preference: { label: 'Native preference', blurb: 'Several options are correct, and one is favored.', example: 'Americans often say *Did you eat yet?*' },
  informal: { label: 'Informal usage', blurb: 'Normal among friends, out of place in formal writing.', example: '*Gonna, wanna, gotta.*' },
  context: { label: 'Depends on context', blurb: 'The situation decides which choice fits.', example: '*Pass me that* is fine with your brother.' },
  research: { label: 'Research finding', blurb: 'Supported by studies of how people learn.' },
  advice: { label: 'Practical advice', blurb: 'A technique that is worth trying and adapting.' },
};

export const specimenLabels = {
  fix: ['Not quite', 'Better'],
  natural: ['Textbook', 'Everyday'],
  sound: ['On paper', 'Out loud'],
  idea: ['Instead of', 'Try'],
};

/** Sentences for the hero demo. Each token is [written, spoken, stressed?]. */
export const rhythmSentences = [
  {
    label: 'Making plans', lesson: 'connected-speech',
    note: '“What are you” melts into one word, “going to” shrinks to “gonna”, and only “do” gets real time.',
    tokens: [['What', 'Whad'], ['are', 'da'], ['you', 'ya'], ['going to', 'gonna'], ['do?', 'do?', 1]],
    joins: [1, 2],
  },
  {
    label: 'Regrets', lesson: 'connected-speech',
    note: '“Should have” becomes “shoulda”, and “him” loses its H. The message rides on “told”.',
    tokens: [['I', 'I'], ['should', 'should'], ['have', 'a'], ['told', 'told', 1], ['him.', '’im.']],
    joins: [2],
  },
  {
    label: 'Lunch', lesson: 'contractions',
    note: '“Did you” blends into “didja”. In very relaxed speech, you may even hear “jeet yet?”',
    tokens: [['Did', 'Did'], ['you', 'ja'], ['eat', 'eat', 1], ['yet?', 'yet?']],
    joins: [1],
  },
  {
    label: 'Coffee', lesson: 'schwa',
    note: '“A cup of” becomes “a cuppa”. Every small word relaxes into the same lazy vowel.',
    tokens: [['I', 'I'], ['want', 'wan'], ['to', 'na'], ['get', 'get'], ['a', 'a'], ['cup', 'cup', 1], ['of', 'pa'], ['coffee.', 'coffee.', 1]],
    joins: [2, 6],
  },
];
