import { FACTS, STORES, steps, points } from '../lib.mjs';

const howto = [
  ['Open Firefox on your Android phone', `Go to <a href="${STORES.android}">Aloud on Firefox Add-ons</a> and tap <b>Add to Firefox</b>.`],
  ['Open an article', 'Any news story, blog post or documentation page.'],
  ['Start Aloud from the menu', 'Firefox’s menu (⋮) → Extensions → Aloud. The reading bar appears at the bottom.'],
  ['Press play', 'The first time, a voice downloads. Then the page is read with each sentence highlighted as it goes.'],
];

export default {
  slug: 'firefox-android-text-to-speech',
  kind: 'guide',
  nav: 'Text to speech on Android',
  updated: '2026-11-29',
  title: 'Text to Speech for Firefox on Android | Aloud',
  description: 'Listen to web pages on your Android phone with Firefox: Aloud reads articles aloud in a natural voice that runs on the phone, offline and free, no account.',
  card: 'Listen to articles on your Android phone, in a voice that runs on the phone.',
  eyebrow: 'Android',
  h1: 'Listen to web pages on Android, in Firefox',
  lede: 'Firefox for Android runs add-ons, and Aloud is one made for a phone: it reads the article aloud in a natural voice that runs on the phone itself, offline and free.',
  answer: [
    'Can Firefox for Android read web pages aloud?',
    'Yes, with an add-on. Firefox for Android supports extensions, and Aloud reads any article in a natural neural voice, with the sentence highlighted. Chrome for Android does not run extensions at all, which is why Firefox is the browser for this on Android.',
  ],
  howto: { name: 'How to listen to web pages in Firefox for Android', steps: howto },
  sections: [
    { h2: 'Set it up in a minute', body: steps(howto) },
    {
      h2: 'Made for a phone',
      body: points([
        ['Voices that fit', 'Piper’s voices are 20 to 140 MB each and quick on a phone’s processor. Aloud keeps at most two voices loaded, to spare memory.'],
        ['A bar for thumbs', 'Play, pause, speed and a sentence back or forward, at the bottom of the screen and out of the article’s way.'],
        ['Video speed too', 'A speed button on videos, YouTube Shorts included, that stays put while you swipe and can be dragged anywhere on the screen.'],
        ['Offline', 'Once a voice is on your phone, articles you queued play with no signal.'],
      ]),
    },
    {
      h2: 'Pick up on your computer where your phone stopped',
      body: `<p>Connect your own Dropbox in Aloud’s settings on each device, and the sentence you stopped at, your highlights, notes and settings follow you between your phone and your computer, Firefox or Chrome. On Android you sign in with a code Dropbox shows you. Your data goes to your Dropbox, in an app folder of its own, and nowhere else.</p>`,
    },
  ],
  faq: [
    ['Does this work in Chrome on Android?', 'No. Chrome for Android does not support extensions. Firefox for Android does, and so Aloud works there.'],
    ['Is there an iPhone version?', 'A Safari version for iPhone, iPad and Mac is in the works. On Android, use Firefox.'],
    ['Does it use mobile data?', 'Only to download a voice, once, and to load the pages you open. The speech itself is made on your phone.'],
    ['Will it drain my battery?', 'Making speech on the phone uses some processor time while it reads. Piper’s voices are the lightest; they are the ones to choose on an older phone.'],
    ['Are keyboard shortcuts available?', 'Not on Android, where Firefox has no add-on shortcuts. Everything is on the reading bar instead.'],
    ['Is it free?', `Yes: all ${FACTS.voices} voices and every feature, with no account.`],
  ],
  related: ['firefox-text-to-speech', 'offline-text-to-speech', 'free-text-to-speech-no-word-limit'],
};
