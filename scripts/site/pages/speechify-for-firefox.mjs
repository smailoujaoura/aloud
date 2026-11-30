import { FACTS, STORES, table, steps } from '../lib.mjs';

const S = {
  blog: 'https://speechify.com/blog/speechify-for-firefox/',
  amo: 'https://addons.mozilla.org/firefox/search/?q=speechify',
  where: 'https://help.speechify.com/en/articles/6350242-where-you-can-listen',
  home: 'https://speechify.com/',
};

const howto = [
  ['Add Aloud to Firefox', `From <a href="${STORES.firefox}">Firefox Add-ons</a>. It works on Firefox 142 or later, on Windows, Mac, Linux and Android.`],
  ['Open the article or PDF', 'Anything you would have sent to Speechify.'],
  ['Press Alt+R, or click Aloud in the toolbar', 'Press play. The first time, the default voice downloads (about 100 MB); after that it works offline.'],
];

export default {
  slug: 'speechify-for-firefox',
  kind: 'compare',
  nav: 'Speechify for Firefox?',
  updated: '2026-12-01',
  title: 'Speechify for Firefox? There’s No Add-on. Here’s What Works',
  description: 'Speechify has no Firefox add-on, by its own account. Here is how to get natural text to speech in Firefox anyway, on a computer and on Android, free.',
  card: 'Speechify says it has no Firefox add-on. What to use instead, free.',
  eyebrow: 'Speechify on Firefox',
  h1: 'Is there Speechify for Firefox?',
  lede: 'No. Speechify makes a Chrome extension and an Edge add-on, but nothing for Firefox. Here is what you can do instead, including a free add-on with natural voices made for Firefox.',
  answer: [
    'Does Speechify work on Firefox?',
    `Not as an add-on. Speechify’s own blog says “there is no extension for Firefox at the moment”, and there is no Speechify add-on on Firefox Add-ons. You can paste text into Speechify’s web app in Firefox, or use a Firefox add-on such as Aloud, which reads any page or PDF in ${FACTS.voices} natural voices, free.`,
  ],
  howto: { name: 'How to get natural text to speech in Firefox', steps: howto },
  sections: [
    {
      h2: 'Your options in Firefox',
      wide: true,
      body: table(
        ['', 'What you get', 'What it costs'],
        [
          ['Speechify’s web app', ['part', 'Open it in a Firefox tab and paste text or upload a file. It doesn’t read the page you are on.'], ['part', 'Free plan with basic voices; natural voices with Premium']],
          ['Firefox’s Listen button', ['part', 'Reader View reads the page with your system’s voices, on pages Reader View can open.'], ['yes', 'Built in']],
          ['Aloud', ['yes', `Reads any page or PDF in place, in ${FACTS.voices} natural voices that run on your device, highlighting each word.`], ['yes', 'Free, no account']],
        ],
        'Speechify’s availability is from its own blog, home page and help centre, and a search of Firefox Add-ons, checked on 1 December 2026.',
      ),
    },
    { h2: 'Natural voices in Firefox, in three steps', body: steps(howto) },
    {
      h2: 'What you’d miss from Speechify, honestly',
      body: `<p>Speechify has phone and desktop apps, scanning of paper pages, celebrity voices and AI features. Aloud has none of those. What it does have, in Firefox: natural voices for free and without a word count, word-by-word highlighting, speeds up to ${FACTS.maxSpeed}, PDFs shown as real pages, highlights and notes on any website, MP3 export, and it keeps working offline. For the full picture, see <a href="speechify-alternative.html">Aloud and Speechify, side by side</a>.</p>`,
    },
    {
      h2: 'Firefox for Android too',
      body: `<p>Firefox for Android runs add-ons, and Aloud is one of them: open a page, then Firefox’s menu (⋮) → Extensions → Aloud, and listen. Speechify’s Android app is separate from your browser; Aloud reads right where you are. See <a href="firefox-android-text-to-speech.html">text to speech on Android</a>.</p>`,
    },
  ],
  faq: [
    ['Will Speechify make a Firefox add-on?', `It hasn’t said. Its <a href="${S.blog}">article on Firefox</a> points Firefox users to its other apps instead.`],
    ['Do NaturalReader or ElevenReader have Firefox add-ons?', 'Not on Firefox Add-ons when we checked on 1 December 2026. Both have web apps that open in Firefox.'],
    ['Can I use the Speechify Chrome extension in Firefox?', 'No. Chrome extensions have to be published for Firefox separately, and Speechify’s isn’t.'],
    ['Is Aloud made by Speechify?', 'No. Aloud is an independent open-source project. Speechify is a trademark of its owner.'],
  ],
  sourcesNote: 'Checked on 1 December 2026. If something here is out of date, <a href="feedback.html">tell us</a>.',
  sources: [
    ['Speechify blog: Speechify for Firefox', S.blog],
    ['Firefox Add-ons: search for “speechify”', S.amo],
    ['Speechify help: where you can listen', S.where],
    ['Speechify home page and questions', S.home],
  ],
  related: ['speechify-alternative', 'firefox-text-to-speech', 'is-speechify-free'],
};
