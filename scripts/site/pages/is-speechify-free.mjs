import { FACTS, table } from '../lib.mjs';

const S = {
  pricing: 'https://speechify.com/pricing/',
  cost: 'https://help.speechify.com/en/articles/4859113-what-is-the-cost-of-a-speechify-text-to-speech-subscription',
  mp3: 'https://help.speechify.com/en/articles/7214059-how-to-download-mp3-files-with-speechify',
  home: 'https://speechify.com/',
};

export default {
  slug: 'is-speechify-free',
  kind: 'compare',
  nav: 'Is Speechify free?',
  updated: '2026-12-01',
  title: 'Is Speechify Free? What the Free Plan Includes | Aloud',
  description: 'Speechify’s free plan has basic voices and a 1.5× top speed; natural voices are Premium, $139 a year. What’s free, what isn’t, and a free alternative.',
  card: 'What the free plan includes, what Premium costs, and what’s free elsewhere.',
  eyebrow: 'Speechify pricing',
  h1: 'Is Speechify free?',
  lede: 'Partly. Speechify has a free plan, but its natural voices, faster speeds, offline listening and MP3 downloads are part of Premium. Here is exactly what is free, from Speechify’s own pages.',
  answer: [
    'Is Speechify free?',
    `Speechify has a free plan with 10 voices it calls “robotic-sounding” and speeds up to 1.5×. Natural voices, speeds up to 5×, offline listening and MP3 downloads need Premium: $29 a month or $139 a year on the web. If you read in a browser, Aloud gives ${FACTS.voices} natural voices free.`,
  ],
  sections: [
    {
      h2: 'Free and Premium, from Speechify’s pages',
      wide: true,
      body: table(
        ['', 'Speechify free', 'Speechify Premium'],
        [
          ['Price', ['yes', 'Free'], ['part', `<a href="${S.pricing}">$29 a month or $139 a year</a> on the web; <a href="${S.cost}">$139.99 a year on the App Store, $99.99 on Google Play</a>`]],
          ['Voices', ['part', '10 voices it calls “robotic-sounding”'], ['yes', 'Natural voices, including celebrity voices']],
          ['Top speed', ['part', '1.5×'], ['yes', 'Up to 5×']],
          ['Offline', ['no', 'No'], ['part', `<a href="${S.home}">By downloading converted audio</a>`]],
          ['MP3 downloads', ['no', 'No'], ['part', `<a href="${S.mp3}">Web app only</a>, up to 50 hours a year`]],
          ['Scanning paper (OCR)', ['no', 'No'], ['yes', 'Yes']],
        ],
        'From Speechify’s pricing page, home page and help centre, checked on 1 December 2026. Prices change: check theirs. Speechify also offers a free trial of Premium.',
      ),
    },
    {
      h2: 'What is free with Aloud',
      wide: true,
      body: table(
        ['', 'Aloud, free'],
        [
          ['Voices', ['yes', `${FACTS.voices} natural voices in ${FACTS.languages} languages`]],
          ['Top speed', ['yes', `${FACTS.maxSpeed}, at the same pitch`]],
          ['Offline', ['yes', 'Everything, after one voice download']],
          ['MP3', ['yes', 'Any article or PDF, as often as you like']],
          ['Highlights and notes', ['yes', 'On any website and PDF, with tags, exported as Markdown']],
          ['Account', ['yes', 'None']],
          ['Where it works', ['part', 'In the browser: Firefox, Firefox for Android, Chrome, Edge, Brave, Opera. No iPhone app yet, and no OCR.']],
        ],
      ),
    },
    {
      h2: 'Why one costs money and the other doesn’t',
      body: `<p>Speechify makes its natural voices on servers, and every sentence costs it something to speak. Aloud’s voices are open neural models that run in your own browser, so a sentence costs nothing to make and there is nothing to charge for. The trade-off is a one-time download per voice, and your computer or phone doing the work.</p>`,
    },
  ],
  faq: [
    ['Does Speechify have a free trial?', `Yes. Its <a href="${S.home}">home page</a> says it offers a free trial of Premium.`],
    ['Is there a word limit on Aloud?', 'No. The voices run on your device, so there is nothing to count.'],
    ['Is Aloud really free, with no catch?', 'Yes. It is open source under GPL-3.0, has no account, no ads and no paid plan, and sends nothing you read anywhere.'],
    ['Is Aloud affiliated with Speechify?', 'No. Aloud is an independent open-source project. Speechify is a trademark of its owner.'],
  ],
  sourcesNote: 'Checked on 1 December 2026. If something here is out of date, <a href="feedback.html">tell us</a>.',
  sources: [
    ['Speechify pricing', S.pricing],
    ['Speechify help: what Premium costs', S.cost],
    ['Speechify help: MP3 downloads', S.mp3],
    ['Speechify home page and questions', S.home],
  ],
  related: ['speechify-alternative', 'speechify-for-firefox', 'free-text-to-speech-no-word-limit'],
};
