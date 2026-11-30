import { FACTS, steps, points } from '../lib.mjs';

const howto = [
  ['Put your draft where the browser can read it', 'A preview of your post, a page you’re publishing, or your document exported as a PDF.'],
  ['Select the draft and press Alt+L', 'Or press Alt+R on the whole page, or open the PDF and click Aloud.'],
  ['Listen at normal speed, eyes on the words', 'Every word is highlighted as it is spoken. Stop with P and fix what sounded wrong.'],
];

export default {
  slug: 'proofread-by-listening',
  kind: 'guide',
  nav: 'Proofread by listening',
  updated: '2026-12-01',
  title: 'Proofread by Listening: Hear Your Writing Read Aloud',
  description: 'Hear your own writing read aloud to catch missing words, repeats and clumsy sentences your eyes skip. Free, private: your draft never leaves your computer.',
  card: 'Catch what your eyes skip, with a voice that runs on your computer.',
  eyebrow: 'Proofreading',
  h1: 'Proofread by listening to your writing',
  lede: 'Your eyes read what you meant to write. A voice reads what you actually wrote. Aloud reads your draft aloud and highlights each word, so a missing “the” or a repeated “that” is hard to miss.',
  answer: [
    'How do I hear my writing read aloud?',
    'With Aloud in your browser, select your text and press Alt+L, or open your document as a PDF and click Aloud. A natural voice reads it while each word is highlighted. The voice runs on your computer, so an unpublished draft is never uploaded.',
  ],
  howto: { name: 'How to proofread by listening with Aloud', steps: howto },
  sections: [
    { h2: 'Proofread in three steps', body: steps(howto) },
    {
      h2: 'What listening catches',
      body: points([
        ['Missing and doubled words', 'Your brain fills them in; a voice doesn’t.'],
        ['Sentences that run on', 'If the voice runs out of breath, so will your reader.'],
        ['Repeats', 'The same word three times in a paragraph is loud when spoken.'],
        ['Rhythm', 'Hear where a paragraph drags, and where it lands.'],
        ['Other languages', `Proofread in ${FACTS.languages} languages, and two on the same page.`],
        ['Notes as you go', 'Press N to keep the sentence being read, with a note, and fix them all at the end.'],
      ]),
    },
    {
      h2: 'Your draft stays yours',
      body: `<p>Online readers send your text to a server to be spoken. Aloud’s voices run inside your browser, so a manuscript, a cover letter or a confidential report is read on your own computer and never uploaded. <a href="privacy.html">The privacy policy</a> has every detail.</p>`,
    },
  ],
  faq: [
    ['Can it read Google Docs as I type?', 'Aloud reads web pages and PDFs. For a document you’re editing, export it as a PDF, or paste it somewhere that shows it as a page, and select it.'],
    ['Which voice is best for proofreading?', 'A clear, plain one at normal speed: the default voice, Phonon, is a good start. Try a few on the <a href="./#voices">home page</a>.'],
    ['Is it free?', 'Yes, with no word limit.'],
  ],
  related: ['listen-to-research-papers', 'read-pdf-aloud', 'offline-text-to-speech'],
};
