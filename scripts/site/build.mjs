// Builds the website's guide and comparison pages, and keeps the rest of the site in step with them.
//
//   node scripts/site/build.mjs
//
// - website/<slug>.html for every page in scripts/site/pages/ (edit those, not the HTML: it is
//   rewritten on every run), and website/guides.html, which lists them all.
// - The footer's link blocks on every page that has the site's footer (index, tour, built, feedback
//   and these), so a new guide is linked from everywhere at once.
// - website/sitemap.xml (every page, with the date each one last changed in git or, for a page
//   being written, today) and website/llms.txt (the pages, described, for AI search).
// It ends by running scripts/stamp-website.mjs, so the pages are ready to deploy.
import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { SITE, NAME, STORES, SOURCE, FACTS, esc, text } from './lib.mjs';

const root = new URL('../../', import.meta.url).pathname;
const site = join(root, 'website');
const pagesDir = new URL('./pages/', import.meta.url).pathname;

const pages = [];
for (const f of readdirSync(pagesDir).filter((f) => f.endsWith('.mjs')).sort()) {
  const page = (await import(join(pagesDir, f))).default;
  if (page.slug + '.mjs' !== f) throw new Error(`${f}: its slug is "${page.slug}"`);
  for (const k of ['slug', 'kind', 'title', 'description', 'h1', 'lede', 'updated', 'sections', 'faq', 'nav']) {
    if (page[k] == null) throw new Error(`${f}: no ${k}`);
  }
  if (page.title.length > 65) console.warn(`[site] ${f}: title is ${page.title.length} characters; search results cut at about 60`);
  if (page.description.length > 160) console.warn(`[site] ${f}: description is ${page.description.length} characters; keep it under 160`);
  pages.push(page);
}
const KINDS = { guide: 'Guides', listen: 'Listen to', compare: 'Compare' };
const bySlug = Object.fromEntries(pages.map((p) => [p.slug, p]));
const dateText = (iso) => new Date(iso + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

// ---------------------------------------------------------------- shared pieces

const ICON = {
  play: '<svg viewBox="0 0 16 16"><path d="M4 2.5v11l9-5.5z"/></svg>',
  moon: '<svg class="moon" viewBox="0 0 24 24"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>',
  sun: '<svg class="sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
};

function head({ title, description, path, ogType = 'website', jsonld }) {
  const url = SITE + '/' + path;
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<!-- Made by scripts/site/build.mjs: edit the page in scripts/site/pages/, then run it again. -->
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta property="og:site_name" content="Aloud">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="${ogType}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${SITE}/assets/cover-card.jpg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Aloud reading an article aloud, with its reading bar">
<meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#fbfbfd" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#101014" media="(prefers-color-scheme: dark)">
<script src="assets/theme.js"></script>
<link rel="icon" href="assets/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Literata:ital,opsz,wght@0,7..72,400..800;1,7..72,400..600&family=IBM+Plex+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="assets/site.css">
<script type="application/ld+json">
${JSON.stringify(jsonld, null, 1)}
</script>
</head>`;
}

const header = () => `<!-- data-stores="live": every store card leads to its store. -->
<body data-stores="live">
<header class="top">
  <div class="wrap">
    <a class="brand" href="./"><img src="assets/icon.svg" alt="">Aloud</a>
    <nav aria-label="Sections">
      <a href="./">Home</a>
      <a href="tour.html">The tour</a>
      <a href="guides.html">Guides</a>
      <a href="privacy.html">Privacy</a>
      <button type="button" class="theme-btn" id="theme-btn" aria-label="Switch theme">${ICON.moon}${ICON.sun}</button>
      <a class="keep btn primary" href="#install">Get Aloud</a>
    </nav>
  </div>
</header>`;

/** The footer's link blocks: the same on every page that has the site's footer. */
function footerNav() {
  const block = (title, links) => !links.length ? '' : `<div><h2>${title}</h2>${links.map(([href, label]) => `<a href="${href}">${label}</a>`).join('')}</div>`;
  const of = (kind) => pages.filter((p) => p.kind === kind).map((p) => [p.slug + '.html', p.nav]);
  return `<nav class="foot-links" aria-label="More about Aloud">
        ${block('Guides', [...of('guide'), ['guides.html', 'All guides']])}
        ${block('Listen to', of('listen'))}
        ${block('Compare', of('compare'))}
        ${block('Aloud', [['tour.html', 'The tour'], ['built.html', 'How it’s built'], ['gpu.html', 'Using your graphics card'], ['server.html', 'Your own speech server'], ['privacy.html', 'Privacy policy'], ['feedback.html', 'Feedback and bugs'], [SOURCE, 'Source code']])}
      </nav>`;
}

const footer = () => `<footer>
  <div class="wrap">
    <div>
      <p><b>Aloud</b> is free software under GPL-3.0-or-later. Voices come from Phonon by Gradium (for non-commercial use), Supertonic 3, Kokoro-82M and Piper, each under <a href="https://github.com/smailoujaoura/aloud/blob/main/THIRD_PARTY.md">its own licence</a>, and are downloaded when first needed, never bundled.</p>
      ${footerNav()}
    </div>
    <p class="by">Made by <a href="https://souj.dev"><b>Smail Oujaoura</b></a><br>with <a href="https://claude.com/product/claude-code">Claude Code</a></p>
  </div>
</footer>
</body>
</html>
`;

const STORE_CARDS = `<div class="stores">
          <a class="store" data-store="firefox" href="${STORES.firefox}">
            <span class="store-icons"><img src="assets/browsers/firefox.svg" alt=""></span>
            <span class="store-name">Firefox</span>
            <span class="store-for">On Windows, Mac and Linux.</span>
            <span class="btn primary">Add to Firefox</span>
          </a>
          <a class="store" data-store="android" href="${STORES.android}">
            <span class="store-icons"><img src="assets/browsers/firefox.svg" alt=""><img src="assets/browsers/phone.svg" alt=""></span>
            <span class="store-name">Firefox for Android</span>
            <span class="store-for">Phones and tablets.</span>
            <span class="btn primary">Add to Firefox for Android</span>
          </a>
          <a class="store" data-store="chrome" href="${STORES.chrome}">
            <span class="store-icons"><img src="assets/browsers/chrome.svg" alt=""><img src="assets/browsers/edge.svg" alt=""><img src="assets/browsers/brave.svg" alt=""><img src="assets/browsers/opera.svg" alt=""></span>
            <span class="store-name">Chrome, Edge, Brave, Opera</span>
            <span class="store-for">From the Chrome Web Store.</span>
            <span class="btn primary">Add to Chrome</span>
          </a>
        </div>`;

function install(heading = 'Try it on the next thing you read.') {
  return `<section id="install" class="g-install">
    <div class="wrap">
      <div class="head center">
        <h2>${heading}</h2>
        <p class="lede">Free, with every voice and every feature. No account, and updates arrive by themselves.</p>
      </div>
      ${STORE_CARDS}
    </div>
  </section>`;
}

/** Structured data: the page, where it sits, the app it is about, and its questions. */
function jsonld(page, path) {
  const url = `${SITE}/${path}`;
  const graph = [
    {
      '@type': 'WebPage',
      '@id': url,
      url,
      name: page.title,
      description: page.description,
      inLanguage: 'en',
      isPartOf: { '@id': `${SITE}/#website` },
      about: { '@id': `${SITE}/#app` },
      dateModified: page.updated,
      breadcrumb: { '@id': `${url}#breadcrumb` },
    },
    {
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Aloud', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE}/guides.html` },
        ...(page.slug === 'guides' ? [] : [{ '@type': 'ListItem', position: 3, name: page.nav, item: url }]),
      ],
    },
    {
      '@type': 'SoftwareApplication',
      '@id': `${SITE}/#app`,
      name: NAME,
      applicationCategory: 'BrowserApplication',
      operatingSystem: 'Firefox, Firefox for Android, Chrome, Edge, Brave, Opera',
      description: `Reads any article or PDF aloud in a natural neural voice that runs on your device: ${FACTS.voices} voices in ${FACTS.languages} languages, offline and private, with every word highlighted.`,
      url: `${SITE}/`,
      downloadUrl: [STORES.firefox, STORES.android, STORES.chrome],
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      isAccessibleForFree: true,
      license: 'https://www.gnu.org/licenses/gpl-3.0.html',
      author: { '@type': 'Person', name: 'Smail Oujaoura', url: 'https://souj.dev' },
      sameAs: [STORES.firefox, STORES.chrome, SOURCE],
    },
  ];
  if (page.faq.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: page.faq.map(([q, a]) => ({ '@type': 'Question', name: text(q), acceptedAnswer: { '@type': 'Answer', text: text(a) } })),
    });
  }
  if (page.howto) {
    graph.push({
      '@type': 'HowTo',
      '@id': `${url}#howto`,
      name: page.howto.name,
      step: page.howto.steps.map(([t, b], i) => ({ '@type': 'HowToStep', position: i + 1, name: text(t), text: text(b) })),
    });
  }
  return { '@context': 'https://schema.org', '@graph': graph };
}

function related(page) {
  const others = (page.related ?? []).map((s) => bySlug[s]).filter(Boolean);
  if (!others.length) return '';
  return `<section class="g-related">
    <div class="wrap">
      <h2>Read next</h2>
      <div class="g-cards">${others.map((p) => `<a class="g-card" href="${p.slug}.html"><span class="g-kind">${KINDS[p.kind].replace(/s$/, '')}</span><b>${p.h1}</b><span>${p.card ?? p.description}</span></a>`).join('')}</div>
    </div>
  </section>`;
}

function render(page) {
  const path = `${page.slug}.html`;
  const sections = page.sections
    .map(
      (s) => `  <section class="g-sec"${s.id ? ` id="${s.id}"` : ''}>
    <div class="wrap"><div class="g-col${s.wide ? ' wide' : ''}">
      <h2>${s.h2}</h2>
      ${s.body}
    </div></div>
  </section>`,
    )
    .join('\n');
  const faq = page.faq.length
    ? `  <section class="g-sec g-faq" id="questions">
    <div class="wrap"><div class="g-col">
      <h2>${page.faqTitle ?? 'Questions'}</h2>
      ${page.faq.map(([q, a]) => `<details><summary><h3>${q}</h3></summary><div>${a}</div></details>`).join('\n      ')}
    </div></div>
  </section>`
    : '';
  const sources = page.sources?.length
    ? `  <section class="g-sec g-sources">
    <div class="wrap"><div class="g-col">
      <h2>Where these facts come from</h2>
      <p>${page.sourcesNote ?? ''}</p>
      <ol>${page.sources.map(([label, url]) => `<li><a href="${url}" rel="nofollow noopener">${label}</a></li>`).join('')}</ol>
    </div></div>
  </section>`
    : '';
  return `${head({ title: page.title, description: page.description, path, jsonld: jsonld(page, path) })}
${header()}
<main class="guide">
  <section class="g-hero">
    <div class="wrap"><div class="g-col">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="./">Aloud</a> <span>/</span> <a href="guides.html">${KINDS[page.kind]}</a></nav>
      ${page.eyebrow ? `<p class="eyebrow">${page.eyebrow}</p>` : ''}
      <h1>${page.h1}</h1>
      <p class="lede">${page.lede}</p>
      <div class="ctas">
        <a class="btn primary" href="${STORES.firefox}">${ICON.play}Add to Firefox</a>
        <a class="btn" href="${STORES.chrome}">Add to Chrome</a>
      </div>
      <p class="g-meta">Free · No account · ${FACTS.voices} voices in ${FACTS.languages} languages · Updated <time datetime="${page.updated}">${dateText(page.updated)}</time></p>
      ${page.answer ? `<div class="g-answer"><h2>${page.answer[0]}</h2><p>${page.answer[1]}</p></div>` : ''}
    </div></div>
  </section>
${sections}
${faq}
${sources}
  ${install(page.installHeading)}
  ${related(page)}
</main>
${footer()}`;
}

// ---------------------------------------------------------------- the hub

function hub() {
  const today = pages.map((p) => p.updated).sort().at(-1);
  const page = {
    slug: 'guides', kind: 'guide', nav: 'Guides', updated: today, faq: [],
    title: 'Text to speech guides: offline, free, in your browser | Aloud',
    description: 'How to listen to web pages and PDFs in a natural voice, offline and free, and how Aloud compares with Speechify, NaturalReader and other readers.',
  };
  const card = (p) => `<a class="g-card" href="${p.slug}.html"><b>${p.h1}</b><span>${p.card ?? p.description}</span></a>`;
  const group = (kind, h, lede) => {
    const list = pages.filter((p) => p.kind === kind);
    return list.length ? `<section class="g-sec"><div class="wrap"><div class="head"><h2>${h}</h2><p class="lede">${lede}</p></div><div class="g-cards">${list.map(card).join('')}</div></div></section>` : '';
  };
  return `${head({ title: page.title, description: page.description, path: 'guides.html', jsonld: jsonld({ ...page, h1: 'Guides', nav: 'Guides' }, 'guides.html') })}
${header()}
<main class="guide">
  <section class="g-hero">
    <div class="wrap"><div class="g-col">
      <nav class="crumbs" aria-label="Breadcrumb"><a href="./">Aloud</a> <span>/</span> <span>Guides</span></nav>
      <h1>Guides to listening, instead of reading.</h1>
      <p class="lede">Text to speech in your browser, offline and free: what Aloud does, where it helps, and how it compares with the readers you may already know.</p>
    </div></div>
  </section>
  ${group('guide', 'Guides', 'Listening to the web and to PDFs, on any computer and on Android.')}
  ${group('listen', 'Listen to…', 'Wikipedia, fan fiction, newsletters, AI answers, course readings and PDFs, read aloud.')}
  ${group('compare', 'Compare', 'Honest comparisons, with what the others do better.')}
  ${install()}
</main>
${footer()}`;
}

// ---------------------------------------------------------------- write

const written = [];
for (const page of pages) {
  writeFileSync(join(site, `${page.slug}.html`), render(page));
  written.push(`${page.slug}.html`);
}
writeFileSync(join(site, 'guides.html'), hub());
written.push('guides.html');

// The footer's links, on the hand-written pages that share the site's footer.
const nav = footerNav();
for (const f of readdirSync(site).filter((f) => f.endsWith('.html') && !written.includes(f))) {
  const before = readFileSync(join(site, f), 'utf8');
  const after = before.replace(/<nav (?:class="foot-links" )?aria-label="More about Aloud">[\s\S]*?<\/nav>/, nav);
  if (after !== before) {
    writeFileSync(join(site, f), after);
    console.log('[site] footer links:', f);
  }
}

// sitemap.xml: every page, dated by its last change.
const lastChange = (file) => {
  try {
    const out = execFileSync('git', ['log', '-1', '--format=%cs', '--', `website/${file}`], { cwd: root, encoding: 'utf8' }).trim();
    const dirty = execFileSync('git', ['status', '--porcelain', '--', `website/${file}`], { cwd: root, encoding: 'utf8' }).trim();
    return dirty || !out ? null : out;
  } catch {
    return null;
  }
};
const today = new Date().toISOString().slice(0, 10);
const all = readdirSync(site).filter((f) => f.endsWith('.html') && f !== 'feedback.html').sort((a, b) => (a === 'index.html' ? -1 : b === 'index.html' ? 1 : a.localeCompare(b)));
const urls = all.map((f) => {
  const page = bySlug[f.replace(/\.html$/, '')];
  const date = page?.updated ?? lastChange(f) ?? today;
  return `  <url><loc>${SITE}/${f === 'index.html' ? '' : f}</loc><lastmod>${date}</lastmod></url>`;
});
writeFileSync(join(site, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);

// llms.txt: what is here, for AI search.
const line = (href, title, desc) => `- [${title}](${SITE}/${href}): ${desc}`;
writeFileSync(
  join(site, 'llms.txt'),
  `# Aloud: Natural Text to Speech

> A free, open-source browser extension (Firefox, Firefox for Android, Chrome, Edge, Brave, Opera) that reads any web page or PDF aloud in a natural neural voice running on the user's own device: ${FACTS.voices} voices in ${FACTS.languages} languages from four engines (Phonon, Supertonic 3, Kokoro-82M, Piper). No account, no word limit, works offline after a voice downloads once; highlights the sentence and the word being read. GPL-3.0-or-later.

## Pages

${line('', 'Home', 'what Aloud is, voices, languages, notes, video speed, install links')}
${line('tour.html', 'The tour', 'every feature, step by step: reading, voices, two-language pages, notes, the Library, privacy')}
${line('guides.html', 'Guides', 'all guides and comparisons')}
${line('privacy.html', 'Privacy policy', 'there is no Aloud server; what ever touches the network')}
${line('gpu.html', 'Using your graphics card', 'WebGPU for Kokoro and Supertonic, per browser')}
${line('server.html', 'Your own speech server', 'connecting a self-hosted TTS server')}

## Guides

${pages.filter((p) => p.kind === 'guide').map((p) => line(`${p.slug}.html`, p.h1, p.description)).join('\n')}

## Listen to

${pages.filter((p) => p.kind === 'listen').map((p) => line(`${p.slug}.html`, p.h1, p.description)).join('\n')}

## Comparisons

${pages.filter((p) => p.kind === 'compare').map((p) => line(`${p.slug}.html`, p.h1, p.description)).join('\n')}

## Source

- [GitHub](${SOURCE}): source code, issues, build instructions
`,
);

console.log(`[site] ${written.length} pages, sitemap of ${urls.length}, llms.txt`);
// The pages were written without asset versions: give them theirs, as before every deploy.
execFileSync(process.execPath, [join(root, 'scripts/stamp-website.mjs')], { stdio: 'inherit' });
if (!existsSync(join(site, 'assets/site.css'))) throw new Error('website/assets/site.css is missing');
