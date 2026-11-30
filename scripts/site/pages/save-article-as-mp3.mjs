import { FACTS, steps, points } from '../lib.mjs';

const howto = [
  ['Open the article or PDF', 'Any web page Aloud can read, or a PDF in Aloud’s reader.'],
  ['Choose the voice and speed', 'The MP3 is made in the voice and at the speed you pick, so set them first.'],
  ['Click Save as MP3 on the reading bar', 'Then Make the MP3. The file is made on your computer and saved like any download.'],
];

export default {
  slug: 'save-article-as-mp3',
  kind: 'guide',
  nav: 'Article to MP3',
  updated: '2026-12-01',
  title: 'Save Any Article or PDF as an MP3, Free | Aloud',
  description: 'Turn a web article or PDF into an MP3 in a natural voice, at your speed, free and with no word limit. Made on your computer, nothing uploaded.',
  card: 'A long read as one MP3, in your voice and speed, made on your computer.',
  eyebrow: 'Text to MP3',
  h1: 'Save any article or PDF as an MP3',
  lede: 'Long reads fit better into a walk, a commute or a run. Aloud turns an article or a PDF into one MP3, in the natural voice and at the speed you choose, for free and with no word limit.',
  answer: [
    'How do I convert an article to MP3?',
    `With Aloud in Firefox or Chrome, open the article, pick a voice and a speed, and click Save as MP3 on the reading bar. The audio is made on your own computer in one of ${FACTS.voices} natural voices. It’s free, with no word limit and no upload.`,
  ],
  howto: { name: 'How to save an article as an MP3 with Aloud', steps: howto },
  sections: [
    { h2: 'An MP3 in three steps', body: steps(howto) },
    {
      h2: 'Better than copy, paste and download',
      body: points([
        ['Just the article', 'No menus, ads or “read more” in your audio: Aloud finds the article first.'],
        ['No word limit', 'A 10,000-word essay or a 200-page PDF. The voices run on your device, so nothing is counted.'],
        ['Your voice and speed', `Any of ${FACTS.voices} voices, at up to ${FACTS.maxSpeed}, at the same pitch.`],
        ['Two languages', 'A page in two languages is read by two voices in the same file.'],
        ['Nothing uploaded', 'Text-to-MP3 websites send your text to a server. Aloud makes the file in your browser.'],
        ['Or don’t save at all', 'Queue articles in Up next instead, and they play one after another, even offline.'],
      ]),
    },
  ],
  faq: [
    ['Is MP3 export free?', 'Yes, with every voice and no limit.'],
    ['How long does it take?', 'It depends on the voice and your computer: Phonon, the default, is fast on any machine; Kokoro and Supertonic are much faster with a graphics card.'],
    ['Can I make an MP3 of a PDF?', 'Yes. Open it in Aloud’s reader and save it the same way.'],
    ['Can I make an MP3 from text I paste?', 'Aloud reads pages and PDFs. Put the text on a page, or in a PDF, and save that.'],
  ],
  related: ['listen-to-ao3', 'read-pdf-aloud', 'free-text-to-speech-no-word-limit'],
};
