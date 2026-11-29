import { FACTS, steps, points } from '../lib.mjs';

const howto = [
  ['Open the paper', 'The PDF from arXiv, a journal or your files, or the HTML version where there is one.'],
  ['Click Aloud in the toolbar, or press Alt+R', 'A PDF opens in Aloud’s reader as real pages, with its two columns and figures where they belong.'],
  ['Listen, and mark it up', 'The sentence is highlighted on the page. Highlight and annotate as you go, and save the marks into the PDF.'],
];

export default {
  slug: 'listen-to-research-papers',
  kind: 'listen',
  nav: 'Research papers',
  updated: '2026-11-29',
  title: 'Listen to Research Papers and arXiv PDFs Aloud | Aloud',
  description: 'Listen to research papers in a natural voice: two-column PDFs shown as real pages, each sentence highlighted in place, notes saved into the file. Free.',
  card: 'Two-column PDFs as real pages, highlighted in place, with your notes.',
  eyebrow: 'Listen to papers',
  h1: 'Listen to research papers, on the real page',
  lede: 'Get through the reading list on a walk, or follow along on the page with your eyes and ears. Aloud reads papers aloud in a natural voice and shows you the sentence where it sits in the PDF.',
  answer: [
    'How can I listen to a research paper?',
    'Open the paper’s PDF in Firefox or Chrome with Aloud and click Aloud in the toolbar. It opens as real pages, columns and figures intact, and a natural voice reads it, highlighting each sentence in place. It is free, private and works offline.',
  ],
  howto: { name: 'How to listen to a research paper with Aloud', steps: howto },
  sections: [
    { h2: 'Listen to a paper', body: steps(howto) },
    {
      h2: 'For a reading list',
      body: points([
        ['The real layout', 'Two columns, figures and tables stay where they are. Zoom stays sharp.'],
        ['Annotate as you listen', 'Highlight, underline and add notes, and Save puts them into the PDF, for any other app.'],
        ['Read from here', 'Skip the related work: click a sentence and the reading moves there.'],
        ['Up next', 'Queue the week’s papers and listen to them in a row, even offline.'],
        ['MP3', 'A whole paper as one file, for the commute.'],
        [`Up to ${FACTS.maxSpeed}`, 'Every speed at the same pitch, for a first skim by ear.'],
      ]),
    },
    {
      h2: 'Unpublished work stays on your computer',
      body: `<p>Reviewing a manuscript, or reading your own draft back? Aloud’s voices run inside your browser, so the PDF is never uploaded to be spoken. Listening to your own writing is also one of the best ways to proofread it.</p>`,
    },
  ],
  faq: [
    ['Does it read equations?', 'It reads the text of the PDF as it is. Equations are often stored as symbols that do not read well aloud; select the prose around them, or click past them, to skip.'],
    ['Does it read the references?', 'It reads what is in the document. Click the last sentence you want, or stop when the references start.'],
    ['Is it free?', 'Yes, with no account and no page limit.'],
    ['Can it read papers in other languages?', `Yes: Aloud has voices in ${FACTS.languages} languages.`],
  ],
  related: ['read-pdf-aloud', 'listen-to-canvas', 'listen-to-wikipedia'],
};
