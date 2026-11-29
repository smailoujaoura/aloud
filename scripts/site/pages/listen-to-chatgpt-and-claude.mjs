import { FACTS, steps, points } from '../lib.mjs';

const howto = [
  ['Select the answer', 'Drag across it, or click where you want the reading to start.'],
  ['Press Alt+L to read the selection', 'Or Alt+G to read from where you clicked to the end of the page.'],
  ['Follow along', 'Each sentence and word is highlighted as it is read. Z goes back a little; Alt+K keeps a passage as a highlight.'],
];

export default {
  slug: 'listen-to-chatgpt-and-claude',
  kind: 'listen',
  nav: 'ChatGPT, Claude and Gemini',
  updated: '2026-11-29',
  title: 'Read ChatGPT, Claude and Gemini Answers Aloud | Aloud',
  description: 'Listen to long AI answers from ChatGPT, Claude or Gemini in a natural voice that runs on your device. Select, press Alt+L, and follow each word. Free.',
  card: 'Long AI answers, read in a natural voice that runs on your device.',
  eyebrow: 'Listen to AI answers',
  h1: 'Listen to ChatGPT, Claude and Gemini answers',
  lede: 'AI answers get long. Aloud reads them aloud in a natural voice, the same way in every chat, with each word highlighted so you can follow along or look away.',
  answer: [
    'How do I have an AI chat answer read aloud?',
    'With Aloud in your browser, select the answer and press Alt+L, or click where it starts and press Alt+G. A natural voice reads it, highlighting each word, at up to 4×. The voice runs on your device, so the answer is not sent anywhere else to be spoken.',
  ],
  howto: { name: 'How to listen to an AI chat answer with Aloud', steps: howto },
  sections: [
    { h2: 'Listen to an answer', body: steps(howto) },
    {
      h2: 'One reader for every chat',
      body: points([
        ['The same keys everywhere', 'ChatGPT, Claude, Gemini, Perplexity or any other chat on the web: select, Alt+L.'],
        [`Up to ${FACTS.maxSpeed}`, 'Every speed at the same pitch. S and D change it while you listen.'],
        [`${FACTS.voices} voices`, `In ${FACTS.languages} languages. An answer that mixes two languages is read by two voices.`],
        ['Keep what matters', 'Press N to keep the sentence being read, with a note and tags, and export your notes as Markdown.'],
        ['Read from here', 'Click anywhere in a long answer and press Alt+G to start there.'],
        ['Right-click works too', 'Select a passage, right-click and choose Read selection aloud.'],
      ]),
    },
    {
      h2: 'Why not the chat’s own voice?',
      body: `<p>Some chats have a voice of their own, and it is worth trying. Aloud is for when you want the same voice, speed and keys in every chat, word-by-word highlighting to follow along, a voice in a language the chat’s doesn’t speak well, or a voice that runs on your own device.</p>`,
    },
  ],
  faq: [
    ['Does Aloud send my chats anywhere?', 'No. The voice runs inside your browser and Aloud has no server. <a href="privacy.html">The privacy policy</a> lists the only times it goes online.'],
    ['Does it read code blocks?', 'It reads what you select. To skip a code block, select the text after it, or click past it and press Alt+G.'],
    ['Is it free?', 'Yes, with no account and no limit.'],
    ['Is Aloud affiliated with OpenAI, Anthropic or Google?', 'No. Aloud is an independent open-source project. ChatGPT, Claude and Gemini are trademarks of their owners.'],
  ],
  related: ['offline-text-to-speech', 'bilingual-text-to-speech', 'firefox-text-to-speech'],
};
