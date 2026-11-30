import { points, steps } from '../lib.mjs';

const howto = [
  ['Add Aloud to your browser', 'Firefox, Firefox for Android, Chrome, Edge, Brave or Opera.'],
  ['Open a video and press Alt+M', 'The speed control turns on for that site, and stays on there.'],
  ['Use the keys, or the button', 'D faster, S slower, G your speed, R normal, Z and X back and forward 10 seconds. A speed button sits on the video too; on a phone, it’s always there.'],
];

export default {
  slug: 'video-speed-control',
  kind: 'guide',
  nav: 'Video speed control',
  updated: '2026-12-01',
  title: 'Video Speed Control for Any Site, YouTube Shorts Too | Aloud',
  description: 'Speed up or slow down any video or audio on the web, from 0.25× to 5×, YouTube Shorts included. Keyboard keys, a button on the video, remembered per site.',
  card: 'Any video or audio on the web, 0.25× to 5×, YouTube Shorts included.',
  eyebrow: 'Video speed control',
  h1: 'Speed up any video, YouTube Shorts included',
  lede: 'Lectures at 2×, tutorials at 1.5×, Shorts at whatever you like. Aloud adds a speed control to every video and audio player on the web, with keys, a button on the video, and a speed it remembers for each site.',
  answer: [
    'How do I speed up a video that has no speed setting?',
    'With Aloud in your browser, open the video and press Alt+M. Then D speeds it up and S slows it down, from 0.25× to 5×, on any site with a video or audio player, YouTube Shorts included. Z and X go back and forward 10 seconds.',
  ],
  howto: { name: 'How to control video speed on any site with Aloud', steps: howto },
  sections: [
    { h2: 'Set up in a minute', body: steps(howto) },
    {
      h2: 'What it does',
      body: points([
        ['Every player', 'Any video or audio on the page, even ones inside players that hide them, and ones that load later.'],
        ['YouTube Shorts', 'Speed, and back and forward 10 seconds, on a player that offers neither.'],
        ['Remembered per site', 'Watch one site at 1.75× and another at 1×. Each new video gets your speed.'],
        ['Kept after ads and the next video', 'Players that reset the speed between videos are put back to yours.'],
        ['On your phone', 'In Firefox for Android, a speed button on the video you can drag anywhere.'],
        ['Stop autoplay', 'Optionally pause videos that start on their own, like the next one in a feed.'],
      ]),
    },
    {
      h2: 'Plays nicely with the site',
      body: `<p>The keys sit beside a site’s own shortcuts instead of on top of them, and change only when you’re not typing. Change the speed in the site’s own menu, and Aloud takes that as your choice instead of fighting it. Every key, the step between speeds and the presets can be changed in Aloud’s Settings. And it’s the same add-on that <a href="firefox-text-to-speech.html">reads pages aloud</a>, free.</p>`,
    },
  ],
  faq: [
    ['Which sites does it work on?', 'Any site with an HTML video or audio player: YouTube, Shorts, Vimeo, course platforms, podcasts, news sites and more.'],
    ['How fast can it go?', 'From 0.25× to 5×, in steps of 0.25× by default.'],
    ['Can it be on everywhere?', 'Yes. Turn it on per site with Alt+M, or set it to start by itself on the sites you choose, or everywhere but a few.'],
    ['Does it change the pitch?', 'No. The browser keeps the pitch, so faster speech still sounds like the speaker.'],
    ['Is it free?', 'Yes, like everything in Aloud.'],
  ],
  related: ['firefox-android-text-to-speech', 'firefox-text-to-speech', 'text-to-speech-for-adhd'],
};
