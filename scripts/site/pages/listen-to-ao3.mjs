import { FACTS, steps, points } from '../lib.mjs';

const howto = [
  ['Open a work on AO3', 'For a multi-chapter story, choose Entire Work to have every chapter on one page.'],
  ['Press Alt+R, or click Aloud in the toolbar', 'The story is read in a natural voice, with the sentence and the word highlighted.'],
  ['Stop whenever you like', 'Close the tab. Next time, Aloud starts at the sentence you stopped at.'],
];

export default {
  slug: 'listen-to-ao3',
  kind: 'listen',
  nav: 'AO3 and fan fiction',
  updated: '2026-11-29',
  title: 'Listen to AO3 Fan Fiction: Free Text to Speech | Aloud',
  description: 'Turn any AO3 work into an audiobook: natural voices, no word limit, picks up where you stopped, MP3 for the road. Free, private and offline, in your browser.',
  card: 'Any fic as an audiobook: no word limit, and it remembers where you stopped.',
  eyebrow: 'Listen to AO3',
  h1: 'Listen to fan fiction on AO3, like an audiobook',
  lede: 'Long fics deserve better than a robot voice and a word limit. Aloud reads any work on Archive of Our Own in a natural voice, for as many words as it has, and remembers where you stopped.',
  answer: [
    'How can I listen to AO3 fics?',
    'Install Aloud in Firefox or Chrome, open the work (Entire Work for every chapter at once) and press Alt+R. A natural voice reads it, highlighting each sentence, with no word limit. It is free and needs no account, and what you read stays on your device.',
  ],
  howto: { name: 'How to listen to an AO3 work with Aloud', steps: howto },
  sections: [
    { h2: 'Listen to a work', body: steps(howto) },
    {
      h2: 'For 300,000-word slow burns',
      body: points([
        ['No word limit', 'The voices run on your own device, so there is nothing to count. Listen to a whole series.'],
        ['Picks up where you stopped', 'In every work, at the sentence. Continue listening in the Library shows what you’re partway through.'],
        ['Up next', 'Queue the next chapters, or the next works, and they play one after another, even offline.'],
        ['Save as MP3', 'A whole work, in your voice and speed, for the commute or the gym.'],
        ['A sleep timer', 'For listening in bed, without losing your place.'],
        [`Up to ${FACTS.maxSpeed}`, 'At the same pitch. Or slow it down for the good part.'],
      ]),
    },
    {
      h2: 'Pick a voice you like',
      body: `<p>Aloud has ${FACTS.voices} voices, so a story can be read in a voice that fits it: <a href="./#voices">listen to them</a> on the home page. Fics written in other languages are read by a voice that speaks them, in ${FACTS.languages} languages. Nothing you read is sent anywhere, and Aloud is not allowed in private windows, so nothing from a private session is kept.</p>`,
    },
  ],
  faq: [
    ['Does it work on other fiction sites?', 'Yes. Aloud reads any web page, so FanFiction.net, Royal Road, Wattpad on the web and personal sites work the same way.'],
    ['Can I keep my favourite lines?', 'Yes. Press N to keep the sentence being read, or select a passage and press Alt+K. Your highlights come back when you return to the work, and export as Markdown.'],
    ['Does it work on my phone?', 'In Firefox for Android, yes, with a reading bar sized for thumbs and voices small enough for a phone.'],
    ['Is Aloud affiliated with AO3?', 'No. Aloud is an independent open-source project. Archive of Our Own is a project of the Organization for Transformative Works.'],
  ],
  related: ['free-text-to-speech-no-word-limit', 'firefox-android-text-to-speech', 'listen-to-substack'],
};
