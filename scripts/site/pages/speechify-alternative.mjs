import { FACTS, table, choose } from '../lib.mjs';

const S = {
  pricing: 'https://speechify.com/pricing/',
  cost: 'https://help.speechify.com/en/articles/4859113-what-is-the-cost-of-a-speechify-text-to-speech-subscription',
  privacy: 'https://speechify.com/privacy/',
  where: 'https://help.speechify.com/en/articles/6350242-where-you-can-listen',
  mp3: 'https://help.speechify.com/en/articles/7214059-how-to-download-mp3-files-with-speechify',
  notes: 'https://help.speechify.com/en/articles/12802107-where-can-i-view-my-saved-highlights-notes-and-bookmarks-in-the-speechify-web-app',
  chrome: 'https://chromewebstore.google.com/detail/speechify-text-to-speech/ljflmlehinmoeknoonhibbjpldiijjmm',
};

export default {
  slug: 'speechify-alternative',
  kind: 'compare',
  nav: 'Aloud vs Speechify',
  updated: '2026-11-29',
  title: 'Speechify Alternative: Free, Offline, No Account | Aloud',
  description: 'A free Speechify alternative: Aloud reads web pages and PDFs in natural voices that run on your device. No subscription, no word limit, works offline.',
  card: 'Celebrity voices and phone apps, or natural voices for free, offline and private.',
  eyebrow: 'Speechify alternative',
  h1: 'A free alternative to Speechify, for reading the web',
  lede: `Speechify’s natural voices come with a subscription. Aloud’s ${FACTS.voices} natural voices are free, run on your own device, and keep working offline. Here is how they really compare, including where Speechify is the better choice.`,
  answer: [
    'Is there a free alternative to Speechify?',
    `Yes, for reading in the browser. Speechify’s free plan has 10 voices it calls “robotic-sounding” and a top speed of 1.5×; its natural voices are part of Premium, at $29 a month or $139 a year on the web. Aloud gives you ${FACTS.voices} natural voices free, at up to ${FACTS.maxSpeed}, with no account, because they run on your device instead of a server.`,
  ],
  sections: [
    {
      h2: 'Speechify and Aloud, side by side',
      wide: true,
      body: table(
        ['', 'Speechify', 'Aloud'],
        [
          ['Price', ['part', `Free plan, or Premium at <a href="${S.pricing}">$29 a month or $139 a year</a> on the web (<a href="${S.cost}">$99.99 a year on Google Play</a>)`], ['yes', 'Free']],
          ['Natural voices on the free plan', ['no', '“10 robotic-sounding voices”; natural voices are Premium'], ['yes', `All ${FACTS.voices}`]],
          ['Top speed', ['part', '1.5× free, up to 5× with Premium'], ['yes', `${FACTS.maxSpeed}, free`]],
          ['Account', ['part', 'Asked to sign in'], ['yes', 'None']],
          ['Where the voice runs', ['no', `<a href="${S.privacy}">Cloud services</a>: the text you listen to is sent to be spoken`], ['yes', 'On your device; nothing is sent']],
          ['Works offline', ['part', 'Downloaded files in the iPhone app'], ['yes', 'Everywhere, after one voice download']],
          ['Save as MP3', ['part', `<a href="${S.mp3}">Premium, web app only</a>, up to 50 hours a year`], ['yes', 'Any article or PDF, free']],
          ['Highlights and notes', ['part', `<a href="${S.notes}">In its web app’s panel</a>, shared by copying`], ['yes', 'On any website, with tags, exported as Markdown']],
          ['Pages in two languages', ['part', 'Not described'], ['yes', 'Each paragraph in a voice of its language']],
          ['Celebrity voices', ['yes', 'Snoop Dogg, Gwyneth Paltrow and others'], ['no', 'None']],
          ['Phone apps', ['yes', '<a href="' + S.where + '">iPhone and Android</a>, Mac and Windows'], ['part', 'Firefox for Android; Safari version in the works']],
          ['Firefox add-on', ['no', 'Not on Firefox Add-ons (its web app runs in any browser)'], ['yes', 'Desktop and Android']],
          ['Scanning paper (OCR)', ['yes', 'Premium'], ['no', 'Reads PDFs that have text']],
          ['Open source', ['no', 'No'], ['yes', 'GPL-3.0']],
        ],
        'Speechify’s details are from its own pricing page, help centre, privacy policy and Chrome Web Store listing, checked on 29 November 2026. Its pages give different figures in places (5× on the pricing page, 4.5× on its Chrome listing; 400+ or 1,000+ voices); we quote the pricing page. Prices change: check theirs.',
      ),
    },
    {
      h2: 'Which one is right for you?',
      body: choose(
        [
          'Choose Speechify if you…',
          [
            'want celebrity voices: Snoop Dogg, Gwyneth Paltrow and more',
            'listen mostly on an iPhone, an Android app, or a Mac or Windows app',
            'want to photograph paper pages and hear them (OCR)',
            'want AI summaries and chat about what you read',
            'don’t mind a subscription for all that',
          ],
        ],
        [
          'Choose Aloud if you…',
          [
            'want natural voices without paying, and without a word count',
            'read in Firefox, on a computer or on Android',
            'want what you read to stay on your device, and to listen offline',
            'keep highlights and notes on websites, with tags, and export them as Markdown',
            'save articles and PDFs as MP3s, or read pages in two languages',
          ],
        ],
      ),
    },
    {
      h2: 'Why Aloud can be free',
      body: `<p>A cloud reader pays for every sentence it speaks, on its servers or a provider’s. That cost is why natural voices sit behind a subscription. Aloud’s voices are open neural models that run in your browser, so a sentence costs nothing to make: there is no server to pay for, and no reason to count your words. The trade-offs are a one-time voice download (about 100 MB for the default voice) and that your own computer or phone does the work.</p>`,
    },
    {
      h2: 'Notes you keep',
      body: `<p>Speechify keeps highlights, notes and bookmarks in a panel of its web app, synced with its servers. Aloud’s highlights and notes work on any website you read, in five colours, as highlight or underline, with tags. They come back when you return to the page, can be searched and filtered in the Library, and export as Markdown, links included. They are stored in your browser, or in your own Dropbox if you turn on sync.</p>`,
    },
  ],
  faq: [
    ['Is Aloud as good as Speechify?', `For reading web pages and PDFs in a browser, Aloud has free natural voices, word-by-word highlighting, MP3 export and notes, offline and without an account. Speechify has more: phone and desktop apps, celebrity voices, OCR and AI features, for a subscription.`],
    ['Does Speechify have a free plan?', `Yes. Its <a href="${S.pricing}">pricing page</a> lists 10 “robotic-sounding” voices and speeds up to 1.5× on the free plan, with natural voices in Premium.`],
    ['How much is Speechify Premium?', `$29 a month or $139 a year on the web, $139.99 a year through the App Store and $99.99 a year through Google Play, according to <a href="${S.cost}">Speechify’s help centre</a> on 29 November 2026.`],
    ['Does Aloud work on iPhone?', 'Not yet. A Safari version for iPhone, iPad and Mac is in the works. On Android, Aloud works in Firefox.'],
    ['Is Aloud affiliated with Speechify?', 'No. Aloud is an independent open-source project. Speechify is a trademark of its owner.'],
  ],
  sourcesNote: 'Checked on 29 November 2026. Products change; if something here is out of date, <a href="feedback.html">tell us</a>.',
  sources: [
    ['Speechify pricing', S.pricing],
    ['Speechify help: what Premium costs', S.cost],
    ['Speechify privacy policy', S.privacy],
    ['Speechify help: where you can listen', S.where],
    ['Speechify help: MP3 downloads', S.mp3],
    ['Speechify help: highlights, notes and bookmarks', S.notes],
    ['Speechify on the Chrome Web Store', S.chrome],
  ],
  related: ['free-text-to-speech-no-word-limit', 'naturalreader-alternative', 'elevenreader-alternative'],
};
