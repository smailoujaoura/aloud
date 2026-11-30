import { FACTS, points } from '../lib.mjs';

export default {
  slug: 'text-to-speech-language-learning',
  kind: 'guide',
  nav: 'Language learning',
  updated: '2026-12-01',
  title: 'Text to Speech for Language Learning, 52 Languages | Aloud',
  description: 'Hear real articles in the language you’re learning, in natural voices, word by word. 324 voices in 52 languages, slow it down, hear one word. Free.',
  card: 'Real articles in the language you’re learning, word by word, in 52 languages.',
  eyebrow: 'Language learning',
  h1: 'Learn a language by listening to the real web',
  lede: `Read the news, Wikipedia or a blog in the language you’re learning, and hear it at the same time. Aloud reads in ${FACTS.languages} languages with natural voices, highlights each word, and slows down when you need it to.`,
  answer: [
    'Can text to speech help me learn a language?',
    `Hearing a text while you read it ties spelling to sound. Aloud reads any web page or PDF in ${FACTS.languages} languages with ${FACTS.voices} natural voices, highlights each word as it’s spoken, can slow down, and reads a single word when you select it. It’s free.`,
  ],
  sections: [
    {
      h2: 'Made for learners',
      body: points([
        ['See and hear each word', 'The word being spoken is highlighted, so you link how it’s written to how it sounds.'],
        ['Slow it down', 'Press S to slow down, at the same pitch, and R to go back to normal.'],
        ['One word, any time', 'Select a word, right-click and choose Read selection aloud to hear how it’s said.'],
        ['Again!', 'Press Z to hear the last bit again, as many times as you like.'],
        ['Two languages on a page', 'A side-by-side text or a page with translations is read by two voices, each in its own language.'],
        ['Keep new words', 'Highlight a word or phrase, add a note with its meaning, tag it, and export your list as Markdown.'],
      ]),
    },
    {
      h2: `${FACTS.languages} languages`,
      body: `<p>Phonon reads English, French, German, Spanish and Portuguese; Kokoro adds Hindi and Italian; Supertonic covers 31 languages in one download; and Piper has voices in 49, from Arabic, Czech and Greek to Swahili, Vietnamese and Welsh. Aloud picks a voice that speaks the page’s language, and tells you when it has none yet.</p>`,
    },
    {
      h2: 'What to listen to',
      body: `<p>Start with something you already know the story of: the Wikipedia article on your favourite film, in the language you’re learning. Then news, blogs and fiction. See <a href="listen-to-wikipedia.html">listening to Wikipedia</a> and <a href="bilingual-text-to-speech.html">pages in two languages</a>.</p>`,
    },
  ],
  faq: [
    ['Which languages are there?', `${FACTS.languages}, with ${FACTS.voices} voices. Settings lists every voice by language, and lets you hear them.`],
    ['Does it translate?', 'No. Aloud reads what is on the page, in a voice that speaks that language. Use your browser’s translator alongside it.'],
    ['Does it work offline?', 'Yes, once the voices you need are downloaded.'],
    ['Is it free?', 'Yes, with every language and voice.'],
  ],
  related: ['bilingual-text-to-speech', 'listen-to-wikipedia', 'offline-text-to-speech'],
};
