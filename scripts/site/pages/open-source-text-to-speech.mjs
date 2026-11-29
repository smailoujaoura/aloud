import { FACTS, SOURCE, steps, points } from '../lib.mjs';

const build = [
  ['Get the code', `Clone <a href="${SOURCE}">github.com/smailoujaoura/aloud</a>.`],
  ['Install and build', 'With Node 22: <code>npm ci</code>, then <code>npm run build:firefox</code> or <code>npm run build:chrome</code>.'],
  ['Load it in your browser', 'In Firefox, <code>about:debugging</code>; in Chrome, <code>chrome://extensions</code> with Developer mode on. BUILD.md has the details.'],
];

export default {
  slug: 'open-source-text-to-speech',
  kind: 'guide',
  nav: 'Open-source text to speech',
  updated: '2026-11-29',
  title: 'Open Source Text to Speech Browser Extension | Aloud',
  description: 'Aloud is a free, open-source text to speech extension (GPL-3.0) whose neural voices run on your device. Read the code, build it yourself, no account.',
  card: 'GPL code, open voice models, no server: read it, build it, check what it does.',
  eyebrow: 'Open source',
  h1: 'An open-source text to speech extension, natural voices included',
  lede: 'Aloud’s code is free software under the GPL, its voices are open models, and there is no server behind it. You can read every line, build it yourself, and see that what you read stays on your device.',
  answer: [
    'Is there an open-source text to speech extension with natural voices?',
    `Yes. Aloud is open source (GPL-3.0-or-later) and reads web pages and PDFs with ${FACTS.voices} neural voices in ${FACTS.languages} languages from four open model families: Phonon, Supertonic 3, Kokoro-82M and Piper. They run in your browser, so it works offline and needs no account.`,
  ],
  howto: { name: 'How to build Aloud from source', steps: build },
  sections: [
    {
      h2: 'What is open',
      body: points([
        ['The code', `Every line of the extension, under GPL-3.0-or-later, on <a href="${SOURCE}">GitHub</a>, with its issues and history.`],
        ['The voices', 'Open models that run on your device: Phonon by Gradium, Supertonic 3, Kokoro-82M and Piper, each under its own licence, listed in THIRD_PARTY.md.'],
        ['The build', 'The Firefox package on Firefox Add-ons is checked, file by file, to be exactly what a clean build of the published source makes.'],
        ['Nothing behind it', 'There is no Aloud server or account. Voices download from Hugging Face; nothing you read is sent anywhere.'],
      ]),
    },
    {
      h2: 'Why open source matters for a reader',
      body: `<p>A text to speech extension sees everything you ask it to read: articles, emails, documents. With a closed, cloud-based reader you have to trust what its privacy policy says happens to that text. With Aloud you can check: the code that extracts the text, makes the speech and stores your notes is all there to read, and the speech itself is made on your device.</p>
      <p>It also cannot be taken away or put behind a paywall later. The licence lets anyone keep building it.</p>`,
    },
    {
      h2: 'How it is built',
      body: `<p>Aloud is a TypeScript Manifest V3 extension built with WXT. It finds the article with Mozilla Readability and its own reading rules, runs the voices with ONNX Runtime Web and Gradium’s Phonon runtime on WebAssembly and WebGPU, schedules the audio with Web Audio, and highlights text with the CSS Custom Highlight API, so it never rewrites the page. PDFs are shown with pdf.js. Nearly a thousand automated tests run on every change. <a href="built.html">How it’s built</a> goes further.</p>`,
    },
    { h2: 'Build it yourself', body: steps(build) },
  ],
  faq: [
    ['What licence is Aloud under?', 'GPL-3.0-or-later. The voices and the libraries it uses have their own licences, listed in THIRD_PARTY.md in the repository.'],
    ['Can I use it at work?', 'Yes, the extension is free for anyone. One thing to know: Phonon’s voices are licensed for non-commercial use only; Supertonic 3, Kokoro and Piper voices have their own licences, named in Settings and in THIRD_PARTY.md.'],
    ['Does Aloud collect any data?', 'No. There is no analytics, no account and no Aloud server. <a href="privacy.html">The privacy policy</a> lists the only times it goes online: to download a voice, to fetch a page you asked it to read, or to sync through your own Dropbox if you connect it.'],
    ['How can I report a bug or help?', `Open an issue on <a href="${SOURCE}/issues">GitHub</a>, or use the <a href="feedback.html">feedback page</a>.`],
    ['Which browsers does it support?', 'Firefox on desktop and Android, and Chrome, Edge, Brave and Opera. A Safari version for Mac, iPhone and iPad is in the works.'],
  ],
  related: ['offline-text-to-speech', 'free-text-to-speech-no-word-limit', 'firefox-text-to-speech'],
};
