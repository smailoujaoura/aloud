import { points, steps } from '../lib.mjs';

const howto = [
  ['Add Aloud to your browser', 'Firefox, Firefox for Android, Chrome, Edge, Brave or Opera.'],
  ['Pick a Piper voice', 'In Aloud’s Settings → Voices: 171 voices in 49 languages. Hear each one before it downloads.'],
  ['Read any page', 'Press Alt+R. The voice downloads once (20 to 140 MB) and runs in the browser from then on.'],
];

export default {
  slug: 'piper-tts-in-the-browser',
  kind: 'guide',
  nav: 'Piper TTS in the browser',
  updated: '2026-12-01',
  title: 'Piper TTS in Your Browser: 171 Voices, 49 Languages | Aloud',
  description: 'Run Piper text to speech in Firefox or Chrome, on a computer or phone, with no install. 171 Piper voices in 49 languages read any page or PDF, offline.',
  card: 'All 171 Piper voices, reading any page in your browser, even on a phone.',
  eyebrow: 'Piper TTS',
  h1: 'Piper text to speech, right in your browser',
  lede: 'Piper is the fast, small open voice engine behind many home assistants, with voices in dozens of languages. Aloud runs every Piper voice inside Firefox and Chrome, on computers and phones, reading any page or PDF.',
  answer: [
    'Can I use Piper TTS in the browser?',
    'Yes. Aloud runs Piper voices inside Firefox and Chrome with WebAssembly, so they work on any computer and in Firefox for Android, with no install and no server. All 171 voices in 49 languages are available, reading any web page or PDF offline.',
  ],
  howto: { name: 'How to use Piper TTS in the browser with Aloud', steps: howto },
  sections: [
    { h2: 'Piper in three steps', body: steps(howto) },
    {
      h2: 'Why Piper',
      body: points([
        ['Fast anywhere', 'Piper is small and quick on the processor alone: it’s the engine Aloud suggests for phones.'],
        ['49 languages', 'From Arabic, Catalan and Czech to Swahili, Vietnamese and Welsh: often the only natural voice for a language.'],
        ['Hear before you download', 'Every voice plays a sample sentence in Settings first.'],
        ['Read in place', 'The sentence and the word are highlighted on the page, and PDFs are read as real pages.'],
        ['Two languages, two voices', 'A Piper voice can read one language and another engine the other, on the same page.'],
        ['Licences listed', 'Each voice’s licence is that of its recordings; Aloud lists all 171.'],
      ]),
    },
  ],
  faq: [
    ['Which Piper voices are included?', 'All of rhasspy/piper-voices, downloaded from Hugging Face when you choose one. None are bundled.'],
    ['Can I use Piper voices commercially?', 'It depends on the voice: each has the licence of the recordings it was trained on. Aloud’s PIPER_VOICE_LICENCES.md on GitHub lists every one.'],
    ['Does it need a server or Home Assistant?', 'No. The voices run inside the browser.'],
    ['Is it free?', 'Yes. Piper is MIT, Aloud is GPL-3.0, and both are free.'],
  ],
  related: ['kokoro-tts-in-the-browser', 'text-to-speech-language-learning', 'firefox-android-text-to-speech'],
};
