import { FACTS, steps, table, shot } from '../lib.mjs';

const howto = [
  ['Add Aloud to your browser', 'From Firefox Add-ons or the Chrome Web Store. It is free and needs no account.'],
  ['Press play on any article, once, while you are online', 'The first time, Aloud downloads its default voice (about 100 MB) and keeps it in your browser.'],
  ['Queue what you want to hear later', 'Add articles to <b>Up next</b> before you leave. They are saved with their text, ready to play.'],
  ['Listen with no connection', 'On a plane, underground, or with Wi-Fi off: open the Library and press play. Every sentence is made on your device.'],
];

export default {
  slug: 'offline-text-to-speech',
  kind: 'guide',
  nav: 'Offline text to speech',
  updated: '2026-11-29',
  title: 'Offline Text to Speech in Your Browser, Free | Aloud',
  description: 'Read web pages and PDFs aloud with no internet connection. Aloud’s natural voices run on your own device: download a voice once, then listen offline, free.',
  card: 'Download a voice once, then listen to articles and PDFs with no connection at all.',
  eyebrow: 'Offline text to speech',
  h1: 'Text to speech that keeps reading when the internet stops',
  lede: 'Aloud reads web pages and PDFs aloud in a natural voice that runs inside your browser. Once a voice has downloaded, it needs no connection, no account and no server.',
  answer: [
    'Can text to speech work without the internet?',
    'Yes, when the voice runs on your device. Most natural-sounding readers send your text to a server to be spoken, so they stop when the connection does. Aloud’s voices are neural networks that run in your browser: download one once, and from then on it reads with no connection at all.',
  ],
  howto: { name: 'How to listen to articles offline with Aloud', steps: howto },
  sections: [
    {
      h2: 'How it works offline',
      body: `<p>Natural voices used to need a data centre. Aloud runs them on your own computer or phone instead: the voice model is downloaded once from Hugging Face and kept in your browser, and when you press play, every sentence is made right there, on the processor or, where the browser allows it, the graphics card.</p>
      <p>Nothing you read is uploaded to be spoken, because there is nowhere to upload it to: Aloud has no server. That is also why it keeps working in airplane mode.</p>
      ${shot('reading', 'An article being read by Aloud: the sentence being spoken is shaded, the word being spoken is darker, and the reading bar sits at the bottom of the page.')}`,
    },
    {
      h2: 'What works offline, and what needs a connection',
      wide: true,
      body: table(
        ['', 'Offline', 'Why'],
        [
          ['Reading a page you have open', ['yes', 'Works'], 'The voice and the text are both on your device.'],
          ['PDFs on your computer', ['yes', 'Works'], 'Opened in Aloud’s own PDF reader.'],
          ['Articles in <b>Up next</b>', ['yes', 'Works'], 'Saved with their text when you queue them.'],
          ['Saving an article as MP3', ['yes', 'Works'], 'The audio is made on your device.'],
          ['Highlights, notes and history', ['yes', 'Works'], 'They are kept in your browser.'],
          ['The first download of a voice', ['no', 'Needs a connection'], 'Once per voice, from Hugging Face.'],
          ['Opening a new web page', ['no', 'Needs a connection'], 'The page itself has to load.'],
          ['Sync through your Dropbox', ['no', 'Needs a connection'], 'Optional, and off until you connect it.'],
        ],
      ),
    },
    {
      h2: 'Get ready before you go offline',
      body: steps(howto),
    },
    {
      h2: 'Which voice to download',
      wide: true,
      body: `${table(
        ['Engine', 'Voices', 'Languages', 'Download'],
        [
          ['Phonon (the default)', '102', 'English, French, German, Spanish, Portuguese', 'About 100 MB, once'],
          ['Supertonic 3', '10, each speaking every language', '31', 'About 400 MB, once'],
          ['Kokoro-82M', '41', 'English, Spanish, French, Hindi, Italian, Portuguese', '114 MB, or 347 MB for a graphics card'],
          ['Piper', '171', '49', '20 to 140 MB per voice'],
        ],
        `${FACTS.voices} voices in ${FACTS.languages} languages in all. Piper’s small voices suit phones; Kokoro and Supertonic are quickest with a graphics card.`,
      )}`,
    },
    {
      h2: 'Offline also means private',
      body: `<p>A reader that works offline has no reason to see what you read. Aloud keeps your text, your highlights and notes, and the place you stopped in every article on your device. It goes online only when you ask it to: to download a voice, to fetch a page you queued, or to sync through a Dropbox you connected yourself. <a href="privacy.html">The privacy policy</a> lists every case.</p>`,
    },
  ],
  faq: [
    ['Is Aloud free to use offline?', 'Yes. Every voice and feature is free, with no account and no word limit, online or off.'],
    ['How much space do the voices take?', 'The default voice, Phonon, is about 100 MB. Supertonic 3 is about 400 MB, Kokoro 114 MB (347 MB on a graphics card), and Piper 20 to 140 MB per voice. You only download the ones you use.'],
    ['Does it work in airplane mode?', 'Yes, once a voice has downloaded. Pages that were already open, PDFs on your device and articles queued in Up next all play without a connection.'],
    ['Does it work offline on a phone?', 'Yes, in Firefox for Android. Piper’s voices are small and quick on a phone. See <a href="firefox-android-text-to-speech.html">text to speech on Android</a>.'],
    ['Which browsers does it work in?', 'Firefox on Windows, Mac and Linux, Firefox for Android, and Chrome, Edge, Brave and Opera through the Chrome Web Store.'],
    ['Can I save audio to listen to elsewhere?', 'Yes: Aloud saves any article or PDF as one MP3, in the voice and speed you chose, made entirely on your device.'],
  ],
  related: ['free-text-to-speech-no-word-limit', 'open-source-text-to-speech', 'firefox-android-text-to-speech'],
};
