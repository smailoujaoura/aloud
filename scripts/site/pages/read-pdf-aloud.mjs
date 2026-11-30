import { FACTS, steps, points } from '../lib.mjs';

const howto = [
  ['Open the PDF in your browser', 'A link on the web, or a file from your computer opened in Aloud’s Library.'],
  ['Click Aloud in the toolbar, or press Alt+R', 'The PDF opens in Aloud’s own reader, as real pages with their figures and columns.'],
  ['Press play', 'The sentence being read is highlighted where it sits on the page, and the page turns with it.'],
  ['Mark it up as you listen', 'Highlight or underline passages and add notes. Save puts your marks into the PDF itself.'],
];

export default {
  slug: 'read-pdf-aloud',
  kind: 'listen',
  nav: 'PDFs',
  updated: '2026-11-29',
  title: 'Read PDFs Aloud: Free PDF Text to Speech | Aloud',
  description: 'Listen to any PDF in a natural voice, free. Aloud shows the real pages, highlights each sentence in place, saves your marks into the file, and works offline.',
  card: 'Real pages, the sentence highlighted in place, and your marks saved into the file.',
  eyebrow: 'PDF text to speech',
  h1: 'Read any PDF aloud, on the real page',
  lede: `Reports, papers, contracts, course readings: Aloud reads PDFs in ${FACTS.voices} natural voices and shows you exactly where it is, on the page as it was printed. Free, offline, and the file never leaves your computer.`,
  answer: [
    'How do I get a PDF read aloud?',
    'Open the PDF in Firefox, Chrome or Edge with Aloud installed and click Aloud in the toolbar, or press Alt+R. It opens in Aloud’s reader and a natural voice reads it, highlighting each sentence on the page. It is free, with no upload and no page limit.',
  ],
  howto: { name: 'How to read a PDF aloud with Aloud', steps: howto },
  sections: [
    { h2: 'Listen to a PDF in four steps', body: steps(howto) },
    {
      h2: 'Made for long documents',
      body: points([
        ['The real pages', 'Figures, columns and tables stay where the author put them. Zoom stays sharp, and a page counter shows where you are.'],
        ['Picks up where you stopped', 'Close the tab halfway through a 200-page report. Next time it starts at the sentence you stopped at.'],
        ['Marks saved into the file', 'Highlights, underlines and notes come back whenever you open the PDF in Aloud, and Save writes them into the PDF for any other app.'],
        ['Save it as an MP3', 'The whole document in your voice and speed, for a walk or a commute.'],
        [`Up to ${FACTS.maxSpeed}`, 'Every speed is the real one, at the same pitch, so skimming by ear stays clear.'],
        ['In the Library', 'Every PDF you have read, with how much is left. One click opens it where you were.'],
      ]),
    },
    {
      h2: 'Nothing is uploaded',
      body: `<p>Most PDF readers that talk send your document to a server to be spoken. Aloud’s voices run inside your browser, so a confidential report, a contract or your thesis is read on your own computer. Aloud only goes online to download a voice the first time, or to fetch a PDF you asked it to open from the web. <a href="privacy.html">The privacy policy</a> has every detail.</p>`,
    },
  ],
  faq: [
    ['Is it free?', 'Yes. Every voice and feature, no page limit, no account.'],
    ['Can it read scanned PDFs?', 'It reads PDFs that contain text, including scans that carry a text layer. It does not recognise text in images (OCR).'],
    ['Does it read PDFs offline?', 'Yes. Once a voice has downloaded, a PDF on your computer is read without a connection.'],
    ['Can it read a PDF in another language?', `Yes. Aloud has voices in ${FACTS.languages} languages, and a document that mixes two is read by two voices, each in its own language.`],
    ['Does it work on a phone?', 'In Firefox for Android, yes: open the PDF, then Firefox’s menu (⋮) → Extensions → Aloud.'],
  ],
  related: ['listen-to-research-papers', 'listen-to-canvas', 'offline-text-to-speech'],
};
