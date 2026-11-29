import { FACTS, steps, points } from '../lib.mjs';

const howto = [
  ['Open the page in Canvas', 'A course page, an assignment, an announcement or a discussion.'],
  ['Press Alt+R, or click Aloud in the toolbar', 'Aloud reads the content, including content Canvas shows in a frame, and highlights each sentence.'],
  ['For a PDF reading', 'Download it and open it in Aloud’s Library, or open its link in a tab and click Aloud. It is shown as real pages, highlighted in place.'],
];

export default {
  slug: 'listen-to-canvas',
  kind: 'listen',
  nav: 'Canvas and course readings',
  updated: '2026-11-29',
  title: 'Text to Speech for Canvas: Listen to Course Readings | Aloud',
  description: 'Listen to Canvas pages, assignments and PDF readings in a natural voice, free. Aloud highlights each sentence, keeps your notes and works offline.',
  card: 'Course pages and PDF readings, with notes you can export.',
  eyebrow: 'Listen to Canvas',
  h1: 'Listen to your Canvas course readings',
  lede: 'Fifty pages before Thursday? Aloud reads Canvas pages and PDF readings aloud in a natural voice, highlights each sentence so you can follow along, and keeps the passages you will need for the essay.',
  answer: [
    'Can Canvas read pages aloud?',
    'With Aloud installed in Firefox or Chrome, yes: open a Canvas page and press Alt+R, and a natural voice reads it, highlighting each sentence. PDF readings open in Aloud’s own reader as real pages. It is free, needs no account, and nothing is sent to a server.',
  ],
  howto: { name: 'How to listen to a Canvas page with Aloud', steps: howto },
  sections: [
    { h2: 'Listen to a reading', body: steps(howto) },
    {
      h2: 'Built for studying',
      body: points([
        ['Follow every word', 'The sentence and the word are highlighted, which helps many readers keep their place and focus.'],
        ['Highlights and notes', 'Keep passages as you listen, add notes and tags, and export them as Markdown for your essay.'],
        ['Marks saved into the PDF', 'Highlight a reading in Aloud and save the marks into the file, for any other app.'],
        ['Picks up where you stopped', 'In every page and PDF, at the sentence.'],
        ['MP3 for the commute', 'A whole reading, in your voice and speed.'],
        ['Readings in other languages', `Voices in ${FACTS.languages} languages, and two voices on a page that mixes two.`],
      ]),
    },
    {
      h2: 'Free for every student',
      body: `<p>No account, no school licence, no word limit: Aloud’s ${FACTS.voices} voices run on your own computer, so there is nothing to pay for. It also works with Moodle, Blackboard, Google Classroom and any other site, since it reads any web page. Nothing you read is sent anywhere.</p>`,
    },
  ],
  faq: [
    ['Does it work with Moodle or Blackboard?', 'Yes. Aloud reads any web page, so every learning platform works the same way.'],
    ['Can my school install it for everyone?', 'Aloud is free and open source, on Firefox Add-ons and the Chrome Web Store, so it can be installed like any other extension.'],
    ['Can it read scanned readings?', 'It reads PDFs that contain text, including scans with a text layer. It does not recognise text in images (OCR).'],
    ['Is Aloud affiliated with Canvas?', 'No. Aloud is an independent open-source project. Canvas is a trademark of Instructure, Inc.'],
  ],
  related: ['read-pdf-aloud', 'listen-to-research-papers', 'free-text-to-speech-no-word-limit'],
};
