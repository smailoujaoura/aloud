// Pieces the guide pages are written with. A page module (scripts/site/pages/*.mjs) exports one
// object; scripts/site/build.mjs turns it into website/<slug>.html with the site's header, footer,
// install cards and structured data. Page text is HTML: these helpers only save repeating markup.

export const SITE = 'https://aloud.souj.dev';
export const NAME = 'Aloud: Natural Text to Speech';
export const STORES = {
  firefox: 'https://addons.mozilla.org/firefox/addon/aloud-natural-text-to-speech/',
  android: 'https://addons.mozilla.org/android/addon/aloud-natural-text-to-speech/',
  chrome: 'https://chromewebstore.google.com/detail/ilnojbdjpnnlkjbmldpgbgckkkifheeo',
};
export const SOURCE = 'https://github.com/smailoujaoura/aloud';

/** Counted from public/models.json (all four engines, every browser but Safari). */
export const FACTS = { voices: 324, languages: 52, maxSpeed: '4×' };

export const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** Text of some HTML, for meta tags and structured data. */
export const text = (html) => String(html).replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').trim();

/** Numbered steps: [[title, html], …]. Also given to the page's HowTo. */
export function steps(items) {
  return `<ol class="g-steps">${items.map(([t, b]) => `<li><h3>${t}</h3><p>${b}</p></li>`).join('')}</ol>`;
}

/** A grid of short points: [[title, html], …]. */
export function points(items) {
  return `<div class="g-points">${items.map(([t, b]) => `<div><h3>${t}</h3><p>${b}</p></div>`).join('')}</div>`;
}

/**
 * A comparison table. cols: header labels (first is the row label column); rows: [label, ...cells].
 * A cell is a string, or [mark, html] with mark 'yes' | 'no' | 'part'.
 */
export function table(cols, rows, note) {
  const cell = (c) => (Array.isArray(c) ? `<td class="${c[0]}">${c[1]}</td>` : `<td>${c}</td>`);
  return `<div class="compare"><div class="table-scroll"><table>
<thead><tr>${cols.map((c) => `<th scope="col">${c}</th>`).join('')}</tr></thead>
<tbody>${rows.map(([h, ...cells]) => `<tr><th scope="row">${h}</th>${cells.map(cell).join('')}</tr>`).join('\n')}</tbody>
</table></div></div>${note ? `<p class="compare-note">${note}</p>` : ''}`;
}

/** "Choose X if… / Choose Aloud if…": two honest lists side by side. */
export function choose(left, right) {
  const col = ([title, items], cls) => `<div class="${cls}"><h3>${title}</h3><ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul></div>`;
  return `<div class="g-choose">${col(left, 'them')}${col(right, 'us')}</div>`;
}

/** A plain bulleted list. */
export const list = (items) => `<ul class="g-list">${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;

const SHOT_SIZE = { reading: [1600, 1100], 'library-notes': [1300, 900], voice: [1408, 2316] };
/** A screenshot from website/assets/shots, light and dark. */
export function shot(name, alt) {
  const [w, h] = SHOT_SIZE[name];
  return `<figure class="shot g-shot${h > w ? ' tall' : ''}"><picture><source media="(prefers-color-scheme: dark)" srcset="assets/shots/${name}-dark.webp"><img src="assets/shots/${name}-light.webp" alt="${esc(alt)}" loading="lazy" width="${w}" height="${h}"></picture></figure>`;
}
