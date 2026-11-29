import { FACTS, steps, points } from '../lib.mjs';

const howto = [
  ['Open the post', 'On Substack, or on the newsletter’s own address. Signed in, for posts for paid subscribers.'],
  ['Press Alt+R, or click Aloud in the toolbar', 'The post is read without the subscribe boxes, footnote numbers and share buttons.'],
  ['Follow along, or don’t', 'Watch the words light up, or put the phone down and listen.'],
];

export default {
  slug: 'listen-to-substack',
  kind: 'listen',
  nav: 'Substack and newsletters',
  updated: '2026-11-29',
  title: 'Listen to Substack Newsletters in a Natural Voice | Aloud',
  description: 'Hear any Substack post or newsletter read aloud in a natural voice, without subscribe boxes and footnote numbers. Free, private, up to 4×, MP3 export.',
  card: 'Every post, not just the ones with audio, without the subscribe boxes.',
  eyebrow: 'Listen to Substack',
  h1: 'Listen to any Substack post',
  lede: 'Only some writers record their posts. Aloud reads all of them, in a natural voice of your choosing, and leaves out the subscribe boxes and footnote numbers.',
  answer: [
    'How can I listen to a Substack post?',
    'Open the post in Firefox or Chrome with Aloud and press Alt+R. A natural voice reads it, leaving out subscribe boxes, share buttons and footnote numbers, and highlights each sentence. It works on any newsletter, free and without an account.',
  ],
  howto: { name: 'How to listen to a Substack post with Aloud', steps: howto },
  sections: [
    { h2: 'Listen to a post', body: steps(howto) },
    {
      h2: 'Your inbox, as a podcast',
      body: points([
        ['Just the writing', 'Subscribe prompts, share buttons, footnote markers and comment counts stay silent.'],
        ['Any newsletter', 'Substack, Ghost, Beehiiv, a WordPress blog: Aloud reads any page.'],
        ['Up next', 'Queue this week’s posts and listen to them in a row, even offline.'],
        ['Save as MP3', 'Take a long essay on a walk, in your voice and speed.'],
        ['Picks up where you stopped', 'In every post, at the sentence.'],
        [`Up to ${FACTS.maxSpeed}`, 'At the same pitch, so a fast read stays clear.'],
      ]),
    },
  ],
  faq: [
    ['Does it read paid posts?', 'It reads what your browser shows you. If you subscribe and are signed in, it reads the whole post; it does not get past a paywall.'],
    ['Can I listen in the Substack app?', 'Aloud is a browser extension, so it works in the browser: on a computer, or in Firefox for Android.'],
    ['Is it free?', 'Yes, with every voice and feature, no account and no word limit.'],
    ['Is Aloud affiliated with Substack?', 'No. Aloud is an independent open-source project. Substack is a trademark of Substack Inc.'],
  ],
  related: ['listen-to-medium', 'listen-to-ao3', 'free-text-to-speech-no-word-limit'],
};
