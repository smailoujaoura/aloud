import { FACTS, steps, points } from '../lib.mjs';

const howto = [
  ['Open the story on Medium', 'Signed in, if it is a member-only story: Aloud reads what your browser shows you.'],
  ['Press Alt+R, or click Aloud in the toolbar', 'The story is read without the claps, follow buttons and “more from Medium”.'],
  ['Queue the rest', 'Add other stories to Up next and they play one after another.'],
];

export default {
  slug: 'listen-to-medium',
  kind: 'listen',
  nav: 'Medium',
  updated: '2026-11-29',
  title: 'Listen to Medium Articles Aloud, Free | Aloud',
  description: 'Hear any Medium story read aloud in a natural voice, without the buttons and recommendations. Free, no account, up to 4×, and queue stories for later.',
  card: 'Any story, without the claps and recommendations, and a queue for later.',
  eyebrow: 'Listen to Medium',
  h1: 'Listen to Medium stories in a natural voice',
  lede: 'Your reading list keeps growing. Aloud reads Medium stories aloud while you walk, cook or rest your eyes, in a natural voice that runs on your own device.',
  answer: [
    'How do I listen to Medium articles?',
    'With Aloud in Firefox or Chrome, open the story and press Alt+R. A natural voice reads the story itself, leaving out buttons and recommendations, and highlights each sentence. It is free, has no word limit, and reads member-only stories you can see when signed in.',
  ],
  howto: { name: 'How to listen to a Medium story with Aloud', steps: howto },
  sections: [
    { h2: 'Listen to a story', body: steps(howto) },
    {
      h2: 'Clear your reading list by ear',
      body: points([
        ['Just the story', 'Claps, responses, follow buttons and “more from the author” stay silent.'],
        ['Up next', 'Queue stories as you find them. They play one after another in the Library, even offline.'],
        ['Save as MP3', 'Turn a long read into a file for the road, in your voice and speed.'],
        [`Up to ${FACTS.maxSpeed}`, 'Every speed at the same pitch, so faster stays clear.'],
        ['Keep the good lines', 'Highlight as you listen, with notes and tags, and export them as Markdown.'],
        ['Just one part', 'Want to hear only one part? Select it and press Alt+L, or click a sentence and press Alt+G to read from there.'],
      ]),
    },
  ],
  faq: [
    ['Can Aloud read member-only stories?', 'It reads what your browser shows you. If you are a member and signed in, it reads the whole story; it does not get past a paywall.'],
    ['Is it free?', 'Yes, with every voice and feature, and no account.'],
    ['Does Medium see what I listen to?', 'Medium sees the pages you open, as always. Aloud sends nothing anywhere: the voice runs in your browser.'],
    ['Is Aloud affiliated with Medium?', 'No. Aloud is an independent open-source project. Medium is a trademark of A Medium Corporation.'],
  ],
  related: ['listen-to-substack', 'free-text-to-speech-no-word-limit', 'speechify-alternative'],
};
