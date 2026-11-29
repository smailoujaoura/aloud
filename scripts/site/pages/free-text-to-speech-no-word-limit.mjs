import { FACTS, points, table } from '../lib.mjs';

export default {
  slug: 'free-text-to-speech-no-word-limit',
  kind: 'guide',
  nav: 'Free, no word limit',
  updated: '2026-11-29',
  title: 'Free Text to Speech With No Word Limit | Aloud',
  description: 'Free text to speech with no word limit and no account. Aloud’s natural voices run on your device, so listening costs nothing, however much you read.',
  card: 'Why free readers count your words, and why Aloud doesn’t need to.',
  eyebrow: 'Free text to speech',
  h1: 'Free text to speech, with no word limit',
  lede: `Listen to a whole book, a 300-page PDF or every article you saved this week. Aloud’s ${FACTS.voices} natural voices are free, with no word count, no account and no premium tier.`,
  answer: [
    'Why do free text to speech tools have word limits?',
    'Because their natural voices run on servers, and every character spoken costs them money. So free plans are capped, or the good voices are kept for subscribers. Aloud’s voices run on your own device instead, so a sentence costs nothing to make, and there is nothing to count.',
  ],
  sections: [
    {
      h2: 'Everything is free, not just a sample',
      body: points([
        ['Every voice', `All ${FACTS.voices} voices in ${FACTS.languages} languages, from Phonon, Supertonic 3, Kokoro-82M and Piper.`],
        ['Every page and PDF', 'Articles, documentation, pages inside frames, PDFs shown as real pages and marked up.'],
        ['MP3 downloads', 'Save any article or PDF as one MP3, in your voice and speed.'],
        ['Notes and sync', 'Highlights, notes and tags exported as Markdown; sync through your own Dropbox.'],
      ]),
    },
    {
      h2: 'Cloud readers and on-device readers',
      wide: true,
      body: table(
        ['', 'Aloud', 'A typical cloud reader'],
        [
          ['Where the voice runs', ['yes', 'On your device'], 'On the provider’s servers'],
          ['What it costs to read more', ['yes', 'Nothing'], 'Per character, so plans are capped'],
          ['Free plan', ['yes', 'Everything, no limit'], 'Often a few thousand words, or robotic voices'],
          ['Account', ['yes', 'None'], 'Usually required'],
          ['Without a connection', ['yes', 'Works, after one download'], 'Stops'],
        ],
        'The right-hand column describes how hosted text to speech generally works; individual products differ. Our <a href="guides.html">comparisons</a> look at specific ones.',
      ),
    },
    {
      h2: 'Made for long reading',
      body: `<p>No limit matters most for the things that take hours: a textbook chapter, a long-form essay, a 100,000-word story on AO3, a stack of research PDFs. Aloud remembers the sentence you stopped at in every one of them, checked against the text so an edited page never loses your place. Queue the rest in <b>Up next</b> and it plays them one after another, at up to ${FACTS.maxSpeed} speed at the same pitch.</p>`,
    },
    {
      h2: 'What’s the catch?',
      body: `<p>There isn’t one to find. Aloud is free software made by one developer, with no ads, no tracking and nothing to sell. The trade-off is technical, not financial: the voices need a download (about 100 MB for the default one) and a reasonably recent computer or phone to run on. A graphics card makes the larger voices faster, but it is not required.</p>`,
    },
  ],
  faq: [
    ['Is there really no word or character limit?', 'None. The voices run on your device, so Aloud has no per-word cost to pass on.'],
    ['Do I need to create an account?', 'No. Install it and press play. An account would only exist to count your words, and Aloud doesn’t.'],
    ['Are the best voices paid?', `No. All ${FACTS.voices} voices are free, including Phonon, Supertonic 3 and Kokoro, the most natural ones.`],
    ['How long a document can it read?', 'As long as you like: whole PDFs, long web pages and stories in many chapters. It resumes where you stopped, on this device or, with Dropbox sync, on your others.'],
    ['Can I download the audio?', 'Yes, any article or PDF can be saved as one MP3, for free.'],
  ],
  related: ['offline-text-to-speech', 'speechify-alternative', 'open-source-text-to-speech'],
};
