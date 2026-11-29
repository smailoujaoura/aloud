import { FACTS, points, shot } from '../lib.mjs';

export default {
  slug: 'bilingual-text-to-speech',
  kind: 'guide',
  nav: 'Pages in two languages',
  updated: '2026-11-29',
  title: 'Text to Speech for Pages in Two Languages | Aloud',
  description: 'Aloud works out the language of every paragraph and reads each in a voice that speaks it: Italian in an Italian voice, English in an English one, on one page.',
  card: 'Each paragraph read in a voice that speaks its language, on the same page.',
  eyebrow: 'Two languages, two voices',
  h1: 'A page in two languages, read in two voices',
  lede: `Most readers use one voice for a whole page, so the other language comes out mangled. Aloud reads each paragraph in a voice that speaks it, across ${FACTS.languages} languages, without a click.`,
  answer: [
    'How do I hear a bilingual page read aloud properly?',
    'Use a reader that switches voice by language. Aloud works out the language of every paragraph and hands it to a voice for that language: on a page of Italian with English notes, the Italian is read in an Italian voice and the English in an English one.',
  ],
  sections: [
    {
      h2: 'How it works',
      body: `${points([
        ['A voice per language', 'Each paragraph’s language is worked out as the page is read, and each language has its voice: Aloud picks one, or you choose.'],
        ['Only what you can see', 'A folded-away translation or a “Translate?” button stays quiet. Open one while you listen, and it is read in its turn.'],
        ['One word at a time', 'Select a single word from another language and hear it in a voice that speaks it. Not sure what a phrase is in? Aloud offers “Read as French” in one tap.'],
        ['No voice yet? It says so', 'A language you have no voice for is read in English and named, with a link to its voices. Or have it skipped.'],
      ])}
      ${shot('voice', 'Aloud’s voice settings: each language wired to the face of the voice that reads it, some on Auto and some chosen by hand.')}`,
    },
    {
      h2: 'Who it helps',
      body: `<ul class="g-list">
        <li><b>Language learners</b> reading parallel texts, graded readers or a news site with the original and a translation.</li>
        <li><b>Bilingual families and readers</b>, on blogs, forums and documentation that mix two languages.</li>
        <li><b>Researchers</b> reading sources and quotations in their original language.</li>
        <li><b>Anyone on a page with a foreign name or phrase</b>: select it, and hear it said properly.</li>
      </ul>`,
    },
    {
      h2: 'Which languages',
      body: `<p>${FACTS.voices} voices cover ${FACTS.languages} languages. Supertonic 3 speaks 31 of them in each of its voices, from Arabic, Japanese and Korean to Ukrainian and Vietnamese; Piper covers 49, including many the others lack; Phonon and Kokoro add their most natural voices for English, French, Spanish, German, Portuguese, Italian and Hindi. You can hear the voices on the <a href="./#voices">home page</a>, and try any of them in Aloud’s settings.</p>`,
    },
  ],
  faq: [
    ['How many languages can Aloud read?', `${FACTS.languages}, with ${FACTS.voices} voices across four engines.`],
    ['Do I have to tell it which language a paragraph is in?', 'No. It works out each paragraph’s language by itself. You can still choose which voice reads each language.'],
    ['What happens with a language I have no voice for?', 'It is read in English and named, with a link to download a voice for it. Or you can have it skipped.'],
    ['Can it read a single foreign word?', 'Yes. Select the word and Aloud reads it in a voice of its language, and offers “Read as …” when a phrase could be in more than one.'],
    ['Is it free?', 'Yes, every voice in every language, with no account and no word limit.'],
  ],
  related: ['free-text-to-speech-no-word-limit', 'offline-text-to-speech', 'firefox-text-to-speech'],
};
