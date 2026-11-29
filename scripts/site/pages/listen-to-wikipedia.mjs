import { FACTS, steps, points } from '../lib.mjs';

const howto = [
  ['Open a Wikipedia article', 'In any language Wikipedia is written in.'],
  ['Press Alt+R, or click Aloud in the toolbar', 'Aloud finds the article and leaves out menus, info boxes and reference lists.'],
  ['Listen and follow along', 'The sentence and the word being spoken are highlighted. Click any sentence to jump there.'],
];

export default {
  slug: 'listen-to-wikipedia',
  kind: 'listen',
  nav: 'Wikipedia',
  updated: '2026-11-29',
  title: 'Listen to Wikipedia Articles in a Natural Voice | Aloud',
  description: 'Hear any Wikipedia article read aloud, without the “[12]” citation markers or “edit” links. Natural voices in 52 languages, free, offline, in your browser.',
  card: 'Any article, in 52 languages, without “[12]” read out every few seconds.',
  eyebrow: 'Listen to Wikipedia',
  h1: 'Listen to Wikipedia, without the “[12]”',
  lede: 'A Wikipedia rabbit hole is better with your eyes closed. Aloud reads any article in a natural voice and skips the citation markers, “edit” links and info boxes that make other readers stumble.',
  answer: [
    'Can Wikipedia read articles aloud?',
    'Wikipedia has no listen button of its own, apart from the few articles volunteers have recorded. Aloud reads any article aloud in a natural voice, in the browser you already use, and leaves out citation markers, “edit” links, info boxes and reference lists.',
  ],
  howto: { name: 'How to listen to a Wikipedia article with Aloud', steps: howto },
  sections: [
    { h2: 'Listen to an article', body: steps(howto) },
    {
      h2: 'What gets left out, and what doesn’t',
      body: points([
        ['No citation markers', 'No “[12]” after every claim: just the sentence, read the way you would read it.'],
        ['No “edit” links or info boxes', 'Only the article itself is read. Want the references after all? It’s one switch.'],
        ['An honest time', '“About 12 min” counts only what will be read, and the bar shows how long is left as you go.'],
        ['Follow every link later', 'Keep a sentence with N while it is read, and find it again in your notes, with the link.'],
      ]),
    },
    {
      h2: `In ${FACTS.languages} languages`,
      body: `<p>Aloud has voices for ${FACTS.languages} languages, from English, Spanish and Arabic to Welsh, Swahili and Vietnamese, and picks the right one for the article. Learning a language? Read the same article in both Wikipedias, or select a single word, right-click and choose <b>Read selection aloud</b> to hear how it is said. A page that mixes languages is read by <a href="bilingual-text-to-speech.html">a voice for each</a>.</p>`,
    },
  ],
  faq: [
    ['Is it free?', 'Yes, with no account and no limit on how many articles you listen to.'],
    ['Does it read tables and info boxes?', 'Info boxes and reference lists are skipped. To hear a table or a caption, select it and press Alt+L.'],
    ['Can I listen offline?', 'Aloud’s voices work offline once downloaded. Queue articles in Up next while you are connected, and they play one after another in the Library, even offline.'],
    ['Is Aloud part of Wikipedia?', 'No. Aloud is an independent open-source project. Wikipedia is a trademark of the Wikimedia Foundation.'],
  ],
  related: ['bilingual-text-to-speech', 'listen-to-research-papers', 'offline-text-to-speech'],
};
