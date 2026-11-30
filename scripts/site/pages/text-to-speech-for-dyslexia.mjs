import { FACTS, points, steps } from '../lib.mjs';

const howto = [
  ['Add Aloud to your browser', 'Firefox, Firefox for Android, Chrome, Edge, Brave or Opera. It’s free, with no account.'],
  ['Open what you need to read', 'A web page, homework on a course site, an email in the browser, or a PDF.'],
  ['Press Alt+R, or click Aloud', 'Listen while the sentence and the word being spoken are highlighted. Slow it down or speed it up with S and D.'],
];

export default {
  slug: 'text-to-speech-for-dyslexia',
  kind: 'guide',
  nav: 'For dyslexia',
  updated: '2026-12-01',
  title: 'Free Text to Speech for Dyslexia, With Word Highlighting',
  description: 'Free text to speech for dyslexic readers: hear any web page or PDF in a natural voice while each word is highlighted. No subscription, no account, no limit.',
  card: 'Hear any page while each word is highlighted, free and without a limit.',
  eyebrow: 'Text to speech for dyslexia',
  h1: 'Free text to speech for dyslexia',
  lede: `Listening while you follow the words can make reading less tiring. Aloud reads any web page or PDF in a natural voice and highlights each word as it is spoken, free, without a subscription or a word limit.`,
  answer: [
    'Is there free text to speech for dyslexia?',
    `Yes. Aloud is a free browser extension that reads web pages and PDFs aloud in ${FACTS.voices} natural voices, highlighting the sentence and the word being spoken. It has no word limit, no account and no paid plan, and it works offline.`,
  ],
  howto: { name: 'How to have a page read aloud with word highlighting', steps: howto },
  sections: [
    { h2: 'Start listening in a minute', body: steps(howto) },
    {
      h2: 'Made to follow along',
      body: points([
        ['The word, as it’s spoken', 'A deeper mark on the word being read. Pick its colour and how strong it is.'],
        ['Your pace', `From slow and clear to ${FACTS.maxSpeed}, always at the same pitch. S and D change it while you listen.`],
        ['Lost the thread?', 'Press Z to go back a little and see where that is on the page, or click a sentence to jump there.'],
        ['Following, your way', 'Keep the sentence in view, snap it to the middle, or never scroll at all.'],
        ['Just the text', 'Menus, ads and pop-ups are left out, so there is less on the page to wade through.'],
        ['One word', 'Select a word, right-click and choose Read selection aloud to hear it.'],
      ]),
    },
    {
      h2: 'Free, for good',
      body: `<p>Reading help shouldn’t stop at the end of a free trial. Aloud’s voices run on your own device, so there is no server to pay for and no limit on how much you listen. It’s open source, with no ads and no account, and what you read is never sent anywhere. Students can use it on any course site or PDF reading: see <a href="listen-to-canvas.html">listening to course readings</a>.</p>`,
    },
  ],
  faq: [
    ['Does it work with schoolwork?', 'It reads any web page, including course sites like Canvas, Moodle and Google Classroom, and PDFs that contain text. It does not read text in photos or scanned images (OCR).'],
    ['Can it read Google Docs or Word files?', 'Aloud reads web pages and PDFs. Save or print a document as a PDF and Aloud will read it as real pages.'],
    ['Does it change the font?', 'No. Aloud leaves the page as it is and adds the highlight. Use your browser’s Reader View or font settings for the text itself.'],
    ['Does it work on a phone?', 'In Firefox for Android, yes. There is no iPhone version yet.'],
  ],
  related: ['text-to-speech-for-adhd', 'listen-to-canvas', 'free-text-to-speech-no-word-limit'],
};
