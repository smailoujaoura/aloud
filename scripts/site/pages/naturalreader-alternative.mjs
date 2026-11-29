import { FACTS, table, choose } from '../lib.mjs';

const S = {
  web: 'https://www.naturalreaders.com/webapp.html',
  plans: 'https://help.naturalreaders.com/en/articles/8854700-plans-pricing-personal-version',
  limits: 'https://help.naturalreaders.com/en/articles/8823770-voices-languages-and-tts-limits-personal-version',
  notes: 'https://help.naturalreaders.com/en/articles/11543218-working-with-text-and-audio-personal-version',
  ai: 'https://www.naturalreaders.com/agreement/4.%20AI%20Use%20and%20Transparency%20Policy.pdf',
  chrome: 'https://chromewebstore.google.com/detail/naturalreader-ai-text-to/kohfgcgbkjodfcfkcackpagifgbcmimk',
};

export default {
  slug: 'naturalreader-alternative',
  kind: 'compare',
  nav: 'Aloud vs NaturalReader',
  updated: '2026-11-29',
  title: 'NaturalReader Alternative: Free Natural Voices | Aloud',
  description: 'A free NaturalReader alternative for the browser: Aloud’s natural voices run on your device, with no daily limit, no account and free MP3 export.',
  card: 'Voice cloning and OCR, or natural voices with no daily limit, free.',
  eyebrow: 'NaturalReader alternative',
  h1: 'A free alternative to NaturalReader',
  lede: `NaturalReader’s AI voices are limited to a few minutes a day unless you subscribe. Aloud’s ${FACTS.voices} natural voices are free with no daily limit, because they run on your own device.`,
  answer: [
    'Is there a free alternative to NaturalReader?',
    `Yes. NaturalReader’s free plan is unlimited only with its basic voices; its AI voices are limited to minutes or characters a day, and plans run from $13.90 to $25.90 a month. Aloud’s natural voices are free and unlimited, with MP3 export included.`,
  ],
  sections: [
    {
      h2: 'NaturalReader and Aloud, side by side',
      wide: true,
      body: table(
        ['', 'NaturalReader', 'Aloud'],
        [
          ['Price', ['part', `<a href="${S.plans}">Lite $13.90, Plus $20.90 or Pro $25.90 a month</a> ($79, $119 or $159 a year)`], ['yes', 'Free']],
          ['Free plan', ['part', 'Unlimited basic voices; AI voices limited per day'], ['yes', `All ${FACTS.voices} voices, no limit`]],
          ['Where the AI voices run', ['no', `<a href="${S.ai}">Cloud providers</a> (Google, Microsoft, ElevenLabs, OpenAI, Amazon)`], ['yes', 'On your device']],
          ['Save as MP3', ['part', 'Plus and up; not on the free plan'], ['yes', 'Free']],
          ['Works offline', ['part', 'Through paid MP3 downloads'], ['yes', 'After one voice download']],
          ['Highlights and notes', ['part', `<a href="${S.notes}">Annotations on uploaded documents</a>, exported as .txt`], ['yes', 'On any website and PDF, with tags, exported as Markdown']],
          ['Voice cloning', ['yes', 'Yes'], ['no', 'No']],
          ['Scanning paper (OCR)', ['yes', 'Plus and up'], ['no', 'Reads PDFs that have text']],
          ['Phone apps', ['yes', 'iPhone and Android'], ['part', 'Firefox for Android; Safari version in the works']],
          ['Firefox add-on', ['no', 'Not on Firefox Add-ons (its web app runs in any browser)'], ['yes', 'Desktop and Android']],
          ['Open source', ['no', 'No'], ['yes', 'GPL-3.0']],
        ],
        'NaturalReader’s details are from its web app page, help centre, AI policy and Chrome Web Store listing, checked on 29 November 2026. Its pages describe the free limits differently: 5 minutes a day of Plus voices on its web page; 20 minutes of Premium and 5 of Plus voices on its Chrome listing; 20,000 basic and 4,000 AI characters a day in its help centre.',
      ),
    },
    {
      h2: 'Which one is right for you?',
      body: choose(
        [
          'Choose NaturalReader if you…',
          [
            'want to clone a voice',
            'scan paper documents with your camera (OCR)',
            'want apps for iPhone and Android, or desktop software for Mac and Windows',
            'need its wide range of cloud AI voices and languages',
          ],
        ],
        [
          'Choose Aloud if you…',
          [
            'want natural voices all day without a subscription',
            'want to save MP3s for free',
            'read in Firefox, or want what you read kept on your device',
            'take notes on websites and PDFs and export them as Markdown',
            'listen offline',
          ],
        ],
      ),
    },
    {
      h2: 'No daily limit, because there is no meter',
      body: `<p>Daily limits exist because each minute of a cloud AI voice costs the provider money. Aloud’s voices run in your browser, so there is nothing to meter: read for ten minutes or ten hours, at up to ${FACTS.maxSpeed}, and save the result as an MP3. The cost is one download per voice, and your computer or phone doing the work.</p>`,
    },
  ],
  faq: [
    ['Does NaturalReader have a free plan?', `Yes. Its basic voices are unlimited; its AI voices are limited each day. The exact limit is stated differently on its <a href="${S.web}">web page</a>, its <a href="${S.chrome}">Chrome listing</a> and its <a href="${S.limits}">help centre</a>.`],
    ['Can Aloud clone my voice?', 'No. Aloud reads with its own neural voices: 324 of them, in 52 languages.'],
    ['Can Aloud read scanned PDFs?', 'It reads PDFs that contain text, including scans that carry a text layer. It does not recognise text in images (OCR).'],
    ['Is Aloud affiliated with NaturalReader?', 'No. Aloud is an independent open-source project. NaturalReader is a trademark of NaturalSoft Ltd.'],
  ],
  sourcesNote: 'Checked on 29 November 2026. Products change; if something here is out of date, <a href="feedback.html">tell us</a>.',
  sources: [
    ['NaturalReader web app and pricing', S.web],
    ['NaturalReader help: plans and pricing', S.plans],
    ['NaturalReader help: voices and limits', S.limits],
    ['NaturalReader help: working with text and audio', S.notes],
    ['NaturalReader AI use and transparency policy', S.ai],
    ['NaturalReader on the Chrome Web Store', S.chrome],
  ],
  related: ['speechify-alternative', 'free-text-to-speech-no-word-limit', 'offline-text-to-speech'],
};
