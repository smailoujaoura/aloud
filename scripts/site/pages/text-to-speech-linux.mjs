import { FACTS, steps, points } from '../lib.mjs';

const howto = [
  ['Add Aloud to Firefox or Chrome', 'On any Linux distribution where they run: Ubuntu, Fedora, Debian, Arch, Mint and the rest.'],
  ['Open a page or a PDF', 'And press Alt+R, or click Aloud in the toolbar.'],
  ['Press play', 'The default voice downloads once (about 100 MB), then reads without speech-dispatcher or anything else installed.'],
];

export default {
  slug: 'text-to-speech-linux',
  kind: 'guide',
  nav: 'Linux',
  updated: '2026-12-01',
  title: 'Natural Text to Speech on Linux, in Your Browser | Aloud',
  description: 'Tired of robotic eSpeak voices on Linux? Aloud adds 324 natural neural voices to Firefox and Chrome on Linux, with nothing to install or configure.',
  card: 'Natural neural voices on Linux, with nothing to install but the add-on.',
  eyebrow: 'Text to speech on Linux',
  h1: 'Natural text to speech on Linux, at last',
  lede: 'On Linux, the browser’s own voices usually come from speech-dispatcher, and that often means eSpeak: clear, but robotic. Aloud brings neural voices into Firefox and Chrome instead, running inside the browser.',
  answer: [
    'How do I get natural text to speech on Linux?',
    `Install Aloud in Firefox or Chrome. It runs ${FACTS.voices} neural voices (Phonon, Kokoro, Supertonic and Piper) inside the browser, so it doesn’t depend on speech-dispatcher or eSpeak, needs no Python and no setup, and reads any page or PDF aloud, offline.`,
  ],
  howto: { name: 'How to get natural text to speech in a Linux browser', steps: howto },
  sections: [
    { h2: 'Set up in a minute', body: steps(howto) },
    {
      h2: 'Why it sounds better',
      body: points([
        ['Neural voices', 'The same open models people run with Python, already set up: Kokoro-82M, Piper, Supertonic 3 and Phonon.'],
        ['No system setup', 'No speech-dispatcher modules, no voices to install from the package manager, no daemon.'],
        ['Your graphics card, if it helps', 'Kokoro and Supertonic run much faster on the GPU through WebGPU. On Linux the browser may need a setting: <a href="gpu.html">here’s how</a>.'],
        ['Fine without one', 'Phonon and Piper are quick on the processor alone, on any machine.'],
        ['Offline', 'Once a voice is downloaded, nothing else is needed.'],
        [`${FACTS.languages} languages`, 'Piper alone has voices in 49 of them.'],
      ]),
    },
    {
      h2: 'Open source, like the rest of your system',
      body: `<p>Aloud is GPL-3.0, with the <a href="open-source-text-to-speech.html">source on GitHub</a>. You can read it, build it, and check that it sends nothing you read anywhere. Want to use a speech server you already run instead? Aloud can send the text to <a href="server.html">your own server</a>.</p>`,
    },
  ],
  faq: [
    ['Do I need to install Piper or Kokoro myself?', 'No. Aloud downloads the voice models once and runs them inside the browser, on WebAssembly or WebGPU.'],
    ['Does it replace Orca?', 'No. Orca is a screen reader for the whole desktop; Aloud reads web pages and PDFs in the browser.'],
    ['Which browsers?', 'Firefox 142 or later, and Chrome, Edge, Brave or Opera.'],
    ['Is it free?', 'Yes, with every voice and feature, and no account.'],
  ],
  related: ['open-source-text-to-speech', 'kokoro-tts-in-the-browser', 'offline-text-to-speech'],
};
