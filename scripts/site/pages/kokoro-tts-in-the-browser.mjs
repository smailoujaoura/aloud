import { points, steps } from '../lib.mjs';

const howto = [
  ['Add Aloud to your browser', 'Firefox, Chrome, Edge, Brave or Opera.'],
  ['Choose a Kokoro voice', 'In Aloud’s Settings → Voices: 41 voices, mostly English, plus Spanish, French, Hindi, Italian and Portuguese.'],
  ['Read any page', 'Press Alt+R. The model downloads once (114 MB, or 347 MB for the graphics card version) and runs in the browser from then on.'],
];

export default {
  slug: 'kokoro-tts-in-the-browser',
  kind: 'guide',
  nav: 'Kokoro TTS in the browser',
  updated: '2026-12-01',
  title: 'Kokoro TTS in Your Browser, No Python or Setup | Aloud',
  description: 'Run Kokoro-82M text to speech in Firefox or Chrome with no Python, no server and no setup. 41 Kokoro voices read any web page or PDF, offline, on WebGPU.',
  card: 'Kokoro-82M reading any page in Firefox or Chrome, with no Python and no server.',
  eyebrow: 'Kokoro TTS',
  h1: 'Kokoro text to speech, right in your browser',
  lede: 'Kokoro-82M is one of the best small open text-to-speech models. Running it usually means Python, a terminal and a script. Aloud runs it inside Firefox and Chrome, reading any web page or PDF, with nothing to install but the add-on.',
  answer: [
    'Can I use Kokoro TTS in the browser?',
    'Yes. Aloud runs Kokoro-82M inside Firefox and Chrome on ONNX Runtime Web, on your graphics card through WebGPU or on the processor. Its 41 voices read any web page or PDF with word highlighting, offline, with no Python and no server.',
  ],
  howto: { name: 'How to use Kokoro TTS in the browser with Aloud', steps: howto },
  sections: [
    { h2: 'Kokoro in three steps', body: steps(howto) },
    {
      h2: 'More than a demo page',
      body: points([
        ['Any page, not a text box', 'Aloud finds the article on the page and reads it in place, highlighting the sentence and the word.'],
        ['GPU or CPU', 'WebGPU where the browser allows it, parallel WebAssembly workers everywhere else. Aloud checks the GPU voice really speaks before using it.'],
        ['Long texts', 'Sentences are grouped and synthesised ahead, back to back, so a 10,000-word article plays without gaps.'],
        ['MP3', 'Save a whole page or PDF in a Kokoro voice.'],
        ['Mix engines', 'Use Kokoro for English and a Piper or Supertonic voice for other languages, on the same page.'],
        ['Offline', 'After the one download, Kokoro runs with no connection.'],
      ]),
    },
    {
      h2: 'How fast?',
      body: `<p>Kokoro is much faster on a graphics card. On the processor alone it works, but slower machines may wait between sentences; Phonon, Aloud’s default voice, is the quick choice there. <a href="gpu.html">Using your graphics card</a> explains WebGPU in each browser, and Settings → Advanced tells you which applies to your machine.</p>`,
    },
  ],
  faq: [
    ['Which Kokoro version?', 'Kokoro-82M, through kokoro-js and Transformers.js. Its text is turned into phonemes by eSpeak NG, compiled to WebAssembly.'],
    ['Is Kokoro free to use?', 'Kokoro-82M is released under the Apache 2.0 licence, and Aloud is GPL-3.0. Both are free.'],
    ['Does it send text to a server?', 'No. The model runs in your browser. The only download is the model itself, from Hugging Face, the first time.'],
    ['Can I use my own Kokoro server instead?', 'Yes. Aloud can send text to <a href="server.html">a speech server you run</a>, such as Kokoro-FastAPI.'],
  ],
  related: ['piper-tts-in-the-browser', 'open-source-text-to-speech', 'text-to-speech-linux'],
};
