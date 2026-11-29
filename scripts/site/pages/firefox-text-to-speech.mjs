import { FACTS, steps, table } from '../lib.mjs';

const howto = [
  ['Add Aloud to Firefox', 'From Firefox Add-ons. It works on Firefox 142 or later, on Windows, Mac, Linux and Android.'],
  ['Open something to read', 'An article, a blog post, documentation, or a PDF.'],
  ['Press Alt+R, or click Aloud in the toolbar', 'The reading bar appears. Press play: the first time, the default voice downloads (about 100 MB).'],
  ['Follow along', 'The sentence and the word being spoken are highlighted on the page. Click any sentence to jump there.'],
];

const k = (...keys) => keys.map((x) => `<kbd>${x}</kbd>`).join('+');

export default {
  slug: 'firefox-text-to-speech',
  kind: 'guide',
  nav: 'Firefox text to speech',
  updated: '2026-11-29',
  title: 'Firefox Text to Speech: Natural Voices, Free | Aloud',
  description: 'Make Firefox read any page or PDF aloud in a natural voice. Aloud adds neural voices, word highlighting and speeds up to 4× to Firefox, offline and free.',
  card: 'Read any page or PDF aloud in Firefox, beyond what Reader View can do.',
  eyebrow: 'Firefox text to speech',
  h1: 'Make Firefox read any page aloud, in a natural voice',
  lede: `Aloud adds ${FACTS.voices} neural voices to Firefox, on your computer and on Android. It reads any article or PDF and highlights each word as it goes, offline and free.`,
  answer: [
    'Does Firefox have text to speech?',
    'Partly. Firefox’s Reader View has a Listen button that reads the page with your operating system’s voices, but only on pages Reader View can open. Aloud reads any page and PDFs, with natural neural voices that run inside Firefox.',
  ],
  howto: { name: 'How to make Firefox read a page aloud with Aloud', steps: howto },
  sections: [
    {
      h2: 'Firefox’s Listen button and Aloud',
      wide: true,
      body: table(
        ['', 'Reader View’s Listen', 'Aloud'],
        [
          ['Pages it reads', ['part', 'Pages Reader View can open'], ['yes', 'Any page, pages in frames, and PDFs']],
          ['Voices', ['part', 'Your system’s voices'], ['yes', `${FACTS.voices} neural voices in ${FACTS.languages} languages`]],
          ['Reads on the page itself', ['no', 'Switches to Reader View'], ['yes', 'Highlights the sentence and word in place']],
          ['Two languages on a page', ['no', 'One voice'], ['yes', 'Each paragraph in a voice that speaks it']],
          ['Remembers where you stopped', ['no', 'No'], ['yes', 'In every article and PDF']],
          ['Save as MP3', ['no', 'No'], ['yes', 'Any article or PDF']],
          ['Price', ['yes', 'Built in'], ['yes', 'Free, no account']],
        ],
        'Reader View’s Listen is simple and already there; Aloud is for when you want better voices, or to read pages Reader View won’t open.',
      ),
    },
    { h2: 'Read a page aloud in Firefox', body: steps(howto) },
    {
      h2: 'Keyboard shortcuts in Firefox',
      body: `<ul class="g-list">
        <li>${k('Alt', 'R')} read this page, or stop</li>
        <li>${k('Alt', 'L')} read the selected text</li>
        <li>${k('Alt', 'G')} read from here: from the selection, or where you last clicked</li>
        <li>${k('Alt', ',')} back a little: the sentence again, or the one before</li>
        <li>${k('Alt', 'K')} keep the selection, or the sentence being read, as a highlight</li>
        <li>${k('Alt', 'N')} show your notes on this page</li>
        <li>${k('Alt', 'M')} video speed control on or off for this site</li>
      </ul>
      <p>While a page is being read, single keys work too: <kbd>P</kbd> play or pause, <kbd>S</kbd> and <kbd>D</kbd> slower and faster, <kbd>R</kbd> normal speed, <kbd>Z</kbd> and <kbd>X</kbd> a sentence back or forward, <kbd>N</kbd> keep the sentence in your notes. Every key can be changed in Aloud’s Settings → Shortcuts.</p>`,
    },
    {
      h2: 'Faster voices with your graphics card',
      body: `<p>Phonon, the default voice, is quick on any computer. Kokoro and Supertonic are larger, and much faster when Firefox lets Aloud use your graphics card through WebGPU. Firefox already does on Windows; on Mac and Linux it may need a setting. <a href="gpu.html">Using your graphics card</a> explains it, and Aloud checks that a voice on the graphics card really speaks before it uses it.</p>`,
    },
    {
      h2: 'On your phone, too',
      body: `<p>Firefox for Android runs add-ons, and Aloud is built for it: a reading bar sized for thumbs, voices small enough for a phone, and a speed button on videos. See <a href="firefox-android-text-to-speech.html">text to speech in Firefox for Android</a>.</p>`,
    },
  ],
  faq: [
    ['Which Firefox versions does Aloud work on?', 'Firefox 142 and later, on Windows, Mac, Linux and Android.'],
    ['Does it work in private windows?', 'No. Aloud is not allowed in private windows, so nothing from a private session is kept.'],
    ['Can Firefox read PDFs aloud?', 'Firefox’s own PDF viewer has no read-aloud. Aloud opens PDFs in its own reader, as real pages, and highlights each sentence where it sits on the page.'],
    ['Does it need Reader View?', 'No. Aloud finds the article on the page itself, leaving out menus and ads, and reads it in place.'],
    ['Is Aloud free on Firefox?', 'Yes, with every voice and feature, no account and no word limit.'],
  ],
  related: ['firefox-android-text-to-speech', 'offline-text-to-speech', 'read-aloud-alternative'],
};
