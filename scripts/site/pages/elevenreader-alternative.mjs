import { FACTS, table, choose } from '../lib.mjs';

const S = {
  pricing: 'https://elevenreader.io/pricing',
  hours: 'https://elevenlabs.io/docs/help-center/product/mobile-apps/elevenreader/how-to-guides-for-elevenreader/how-do-elevenreader-hours-work',
  offline: 'https://elevenlabs.io/docs/help-center/product/mobile-apps/elevenreader/how-to-guides-for-elevenreader/how-do-offline-downloads-work',
  ext: 'https://elevenlabs.io/docs/help-center/product/mobile-apps/elevenreader/how-to-guides-for-elevenreader/how-does-the-elevenreader-chrome-extension-work',
  privacy: 'https://elevenlabs.io/privacy',
  chrome: 'https://chromewebstore.google.com/detail/mahgnmmldchnmmdfkfcoindpgkadhhhc',
};

export default {
  slug: 'elevenreader-alternative',
  kind: 'compare',
  nav: 'Aloud vs ElevenReader',
  updated: '2026-11-29',
  title: 'ElevenReader Alternative: Free, Offline, Private | Aloud',
  description: 'A free ElevenReader alternative for the browser: Aloud reads web pages and PDFs aloud on your device, with no monthly hours, no account, and offline.',
  card: 'The most expressive cloud voices, or free voices on your device, with no hours to count.',
  eyebrow: 'ElevenReader alternative',
  h1: 'A free alternative to ElevenReader, in your browser',
  lede: 'ElevenReader has some of the most expressive voices there are, metered in hours and made on ElevenLabs’ servers. Aloud reads right on the page in natural voices that run on your device, free, offline and without an account.',
  answer: [
    'Is there a free alternative to ElevenReader?',
    `Yes, for reading in the browser. ElevenReader’s free plan gives 10 hours of listening a month, and Ultra costs $11 a month or $99 a year. Aloud’s ${FACTS.voices} voices are free with no hours to count, read on the page you are on, and work offline, because they run on your device.`,
  ],
  sections: [
    {
      h2: 'ElevenReader and Aloud, side by side',
      wide: true,
      body: table(
        ['', 'ElevenReader', 'Aloud'],
        [
          ['Price', ['part', `Free, or <a href="${S.pricing}">Ultra at $11 a month or $99 a year</a>`], ['yes', 'Free']],
          ['Free plan', ['part', `<a href="${S.hours}">10 hours a month</a>, counted at 1× speed`], ['yes', 'No limit']],
          ['Account', ['no', `<a href="${S.ext}">Sign-in</a> to use the extension`], ['yes', 'None']],
          ['Where the voice runs', ['no', 'ElevenLabs’ servers'], ['yes', 'On your device']],
          ['Works offline', ['part', `<a href="${S.offline}">Paid plans</a>, downloads that expire after 60 days`], ['yes', 'After one voice download, free']],
          ['In the browser', ['part', 'The extension saves pages to your library to play in its app'], ['yes', 'Reads on the page, highlighting the sentence and word']],
          ['Voices', ['yes', '1,000+ voices; famous voices for selected titles'], ['part', `${FACTS.voices} voices in ${FACTS.languages} languages`]],
          ['Notes', ['part', 'Highlights, bookmarks and notes'], ['yes', 'On any website, with tags, exported as Markdown']],
          ['Save as MP3', ['part', 'Not offered, per ElevenLabs'], ['yes', 'Any article or PDF']],
          ['Phone apps', ['yes', 'iPhone and Android'], ['part', 'Firefox for Android; Safari version in the works']],
          ['Browser extension', ['no', 'Chrome only (its web app runs in any browser)'], ['yes', 'Firefox, Chrome, Edge, Brave, Opera']],
          ['Open source', ['no', 'No'], ['yes', 'GPL-3.0']],
        ],
        'ElevenReader’s details are from its pricing page, ElevenLabs’ help centre and privacy policy, and its Chrome Web Store listing, checked on 29 November 2026. Its own pages give different speed limits (3× on its Chrome listing, 4× on its pricing page) and voice counts; MP3 export is described as unavailable on an ElevenLabs page that may be older.',
      ),
    },
    {
      h2: 'Which one is right for you?',
      body: choose(
        [
          'Choose ElevenReader if you…',
          [
            'want the most expressive, studio-quality voices',
            'listen to books and documents in a phone app',
            'want famous voices reading selected titles',
            'are happy with 10 hours a month, or a subscription',
          ],
        ],
        [
          'Choose Aloud if you…',
          [
            'read on the web and want it read right on the page',
            'listen for many hours and don’t want to count them',
            'want no account, and what you read kept on your device',
            'use Firefox, Edge, Brave or Opera',
            'keep notes and highlights, or save MP3s',
          ],
        ],
      ),
    },
    {
      h2: 'What stays on your device',
      body: `<p>ElevenReader makes its voices on ElevenLabs’ servers, so the text you listen to goes there. ElevenLabs’ <a href="${S.privacy}">privacy policy</a> says it uses personal information “to research, build, train and improve our AI models”, with an opt-out in its settings. Aloud has no server: the speech is made in your browser and nothing you read is sent anywhere. <a href="privacy.html">Our privacy policy</a> lists the only times Aloud goes online.</p>`,
    },
  ],
  faq: [
    ['Does ElevenReader have a free plan?', `Yes: <a href="${S.pricing}">10 hours of listening a month</a>, which reset monthly. Listening faster than 1× uses them up faster.`],
    ['Do Aloud’s voices sound as good as ElevenLabs’?', 'ElevenLabs’ voices are among the most expressive anywhere and run on large servers. Aloud’s run on your own device, so they are smaller; Phonon, Supertonic and Kokoro are natural and easy to listen to for hours. Listen to them on the <a href="./#voices">home page</a> and judge for yourself.'],
    ['Can Aloud read books?', 'It reads PDFs and web pages, including long ones, and remembers where you stopped. It does not open EPUB files.'],
    ['Is Aloud affiliated with ElevenLabs?', 'No. Aloud is an independent open-source project. ElevenReader and ElevenLabs are trademarks of their owner.'],
  ],
  sourcesNote: 'Checked on 29 November 2026. Products change; if something here is out of date, <a href="feedback.html">tell us</a>.',
  sources: [
    ['ElevenReader pricing', S.pricing],
    ['ElevenReader help: how hours work', S.hours],
    ['ElevenReader help: offline downloads', S.offline],
    ['ElevenReader help: the Chrome extension', S.ext],
    ['ElevenLabs privacy policy', S.privacy],
    ['ElevenReader on the Chrome Web Store', S.chrome],
  ],
  related: ['speechify-alternative', 'offline-text-to-speech', 'free-text-to-speech-no-word-limit'],
};
