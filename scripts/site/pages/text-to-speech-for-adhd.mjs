import { FACTS, points } from '../lib.mjs';

export default {
  slug: 'text-to-speech-for-adhd',
  kind: 'guide',
  nav: 'For ADHD',
  updated: '2026-12-01',
  title: 'Text to Speech for ADHD: Listen and Follow Along, Free',
  description: 'For readers with ADHD: hear long articles and PDFs read aloud while each word lights up, at up to 4×. Free, no account, and it remembers where you stopped.',
  card: 'Ears and eyes on the same word, at your speed, and it remembers where you were.',
  eyebrow: 'Text to speech for ADHD',
  h1: 'Text to speech for ADHD: read with your ears too',
  lede: 'Many people with ADHD find it easier to stay with a long text when they hear it and see it at the same time. Aloud reads any page or PDF aloud and lights up each word, at the speed that keeps you there.',
  answer: [
    'Can text to speech help with ADHD?',
    `Many people with ADHD say hearing a text while following the words helps them stay with it. Aloud is a free browser extension that reads web pages and PDFs aloud in natural voices, highlights each word, goes up to ${FACTS.maxSpeed}, and remembers where you stopped.`,
  ],
  sections: [
    {
      h2: 'Built for staying with it',
      body: points([
        ['Eyes and ears together', 'The sentence and the word being spoken are highlighted, so your eyes have somewhere to be.'],
        [`Fast, if that helps`, `Up to ${FACTS.maxSpeed} at the same pitch. Some people focus better a little faster than comfortable.`],
        ['Back a little', 'Drifted off? Press Z to go back a few seconds, and see where that is on the page.'],
        ['Picks up where you stopped', 'Close the tab whenever. Next time, it starts at the sentence you left.'],
        ['Up next', 'Line up what you mean to read, and it plays one after another.'],
        ['Fewer distractions', 'Menus, ads and pop-ups are left out, and the reading bar hides with A.'],
      ]),
    },
    {
      h2: 'For the reading pile',
      body: `<p>Turn an article or a PDF into an MP3 for a walk, keep the passages that matter with N while they’re read, and find them again later in the Library, by tag, colour or site. <a href="tour.html">The tour</a> shows it all in ten minutes.</p>`,
    },
    {
      h2: 'Free, without a limit',
      body: `<p>Aloud’s ${FACTS.voices} voices run on your own device, so there is no subscription and no word count. No account, no ads, and what you read stays on your device.</p>`,
    },
  ],
  faq: [
    ['Is Aloud a treatment for ADHD?', 'No. It is a reading tool. Many people find listening while reading helps them focus; if it helps you, great.'],
    ['Which speed should I use?', 'Start at normal speed and press D a few times. Many people settle between 1.25× and 2×.'],
    ['Can it read PDFs?', 'Yes, as real pages, with the sentence highlighted on the page.'],
    ['Is it free?', 'Yes, with every voice and feature.'],
  ],
  related: ['text-to-speech-for-dyslexia', 'save-article-as-mp3', 'free-text-to-speech-no-word-limit'],
};
