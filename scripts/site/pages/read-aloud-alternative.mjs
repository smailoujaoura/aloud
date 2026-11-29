import { FACTS, table, choose } from '../lib.mjs';

const S = {
  chrome: 'https://chromewebstore.google.com/detail/read-aloud-a-text-to-spee/hdhinadidafjejdhmfkjgnolgimiaplp',
  amo: 'https://addons.mozilla.org/firefox/addon/read-aloud/',
  premium: 'https://readaloud.app/premium-voices.html',
  privacy: 'https://readaloud.app/privacy.html',
  source: 'https://github.com/ken107/read-aloud',
};

export default {
  slug: 'read-aloud-alternative',
  kind: 'compare',
  nav: 'Aloud vs Read Aloud',
  updated: '2026-11-29',
  title: 'Read Aloud Extension Alternative With Natural Voices | Aloud',
  description: 'Looking for an alternative to the Read Aloud extension? Aloud adds natural on-device voices, PDFs as real pages, notes, MP3 export and resume, free.',
  card: 'Two free, open-source readers: what each does that the other doesn’t.',
  eyebrow: 'Read Aloud alternative',
  h1: 'An alternative to the Read Aloud extension',
  lede: 'Read Aloud is the free, open-source reader millions of people use. Aloud is free and open source too, and built around natural voices that run on your device, with notes, PDFs, MP3s and picking up where you stopped. Here is the honest difference.',
  answer: [
    'What is a good alternative to the Read Aloud extension?',
    `If you want natural voices with nothing to set up, try Aloud. Read Aloud reads with your browser’s voices for free and offers cloud voices and installable offline voices; Aloud comes with ${FACTS.voices} neural voices that run on your device, and adds highlights and notes, PDFs shown as real pages, MP3 export and resuming where you stopped.`,
  ],
  sections: [
    {
      h2: 'Read Aloud and Aloud, side by side',
      wide: true,
      body: table(
        ['', 'Read Aloud', 'Aloud'],
        [
          ['Price', ['yes', 'Free; premium cloud voices are prepaid'], ['yes', 'Free']],
          ['Voices', ['part', 'Your browser’s voices, cloud voices (Google, Amazon, Microsoft, IBM, OpenAI), and installable offline voices'], ['yes', `${FACTS.voices} neural voices in ${FACTS.languages} languages, on your device`]],
          ['Account', ['part', 'None for standard voices; needed for premium voices'], ['yes', 'None']],
          ['Where the voice runs', ['part', 'Standard voices on your computer; premium voices on its cloud server'], ['yes', 'Always on your device']],
          ['Firefox and Android', ['yes', 'Firefox, Firefox for Android, Chrome, Edge'], ['yes', 'Firefox, Firefox for Android, Chrome, Edge, Brave, Opera']],
          ['Open source', ['yes', 'Yes'], ['yes', 'Yes, GPL-3.0']],
          ['Highlights and notes', ['no', 'None found'], ['yes', 'On any website, with tags, exported as Markdown']],
          ['PDFs', ['part', 'Reads PDF text'], ['yes', 'Shown as real pages, highlighted in place, marks saved into the file']],
          ['Save as MP3', ['no', 'None found'], ['yes', 'Any article or PDF']],
          ['Resume and queue', ['no', 'None found'], ['yes', 'Picks up at the sentence you stopped at; Up next queue']],
          ['Pages in two languages', ['part', 'Not described'], ['yes', 'Each paragraph in a voice of its language']],
          ['Google Docs, Kindle, EPUB', ['yes', 'Listed as supported'], ['part', 'Not tested']],
        ],
        'Read Aloud’s details are from its Chrome Web Store and Firefox Add-ons listings, its premium voices page, privacy policy and source code, checked on 29 November 2026. “None found” means we found no such feature in its listing or settings, not that it can never exist.',
      ),
    },
    {
      h2: 'Which one is right for you?',
      body: choose(
        [
          'Choose Read Aloud if you…',
          [
            'want the simplest reader, with your system’s voices and no download',
            'want cloud voices from Google, Amazon, Microsoft or OpenAI, or to use your own API key',
            'read Google Docs, Kindle or EPUB books in the browser',
            'like a tool millions already use',
          ],
        ],
        [
          'Choose Aloud if you…',
          [
            'want natural neural voices that work offline from the start',
            'keep highlights and notes as you read, with tags and Markdown export',
            'read PDFs and want to see the sentence on the real page',
            'want to save articles as MP3s, or come back to where you stopped',
            'read pages in two languages',
          ],
        ],
      ),
    },
    {
      h2: 'Two open-source readers',
      body: `<p>Both are free and open source, and both can run voices on your own computer. The difference is focus. Read Aloud is a light, flexible reader that plugs into many voice providers. Aloud is a full reading tool built on its own on-device neural voices: it finds the article on a page, highlights the sentence and the word, remembers where you stopped, keeps your notes and reads PDFs as pages. Some people will happily use both.</p>`,
    },
  ],
  faq: [
    ['Is Aloud free like Read Aloud?', 'Yes. Every voice and feature is free, with no account and no word limit.'],
    ['Does Read Aloud have offline voices?', `Its source code includes installable offline voices, Piper and Supertonic among them, alongside its free browser voices and its <a href="${S.premium}">paid cloud voices</a>.`],
    ['Can I use Aloud on Firefox for Android?', 'Yes, both work there.'],
    ['Is Aloud affiliated with Read Aloud?', 'No. They are separate open-source projects by different authors.'],
  ],
  sourcesNote: 'Checked on 29 November 2026. Products change; if something here is out of date, <a href="feedback.html">tell us</a>.',
  sources: [
    ['Read Aloud on the Chrome Web Store', S.chrome],
    ['Read Aloud on Firefox Add-ons', S.amo],
    ['Read Aloud premium voices', S.premium],
    ['Read Aloud privacy policy', S.privacy],
    ['Read Aloud source code', S.source],
  ],
  related: ['firefox-text-to-speech', 'open-source-text-to-speech', 'speechify-alternative'],
};
