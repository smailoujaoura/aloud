import { execFileSync } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'wxt';

const rootDir = fileURLToPath(new URL('.', import.meta.url));

/**
 * Chrome test builds only (ALOUD_TEST_BUILD=1: .github/workflows/test-build.yml): a fixed extension
 * ID, aohniplneehjbofhejfigaddegojimph. An unpacked extension's ID otherwise comes from the folder it was loaded
 * from, and Dropbox refuses a sign-in from any ID not registered with the app
 * (https://aohniplneehjbofhejfigaddegojimph.chromiumapp.org/ is). A public key, and only for test builds: the
 * store build has the store's own ID, and the store does not take a key. Its private half was
 * never kept; loading unpacked needs none.
 */
const TEST_BUILD_KEY =
  'MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAmzSS0W8SMRNGSHLOAkqFXqIIbxeZlMRzFwpzGxdI9amu4Jzz7ieg6QWti2V5iFub8fRSZ3ZZsgVdSELF+0diksciKBeLbX5w8Alt3PJ0tY535/JHmEYXnY5zo65Tk51+W309e31Mlhgos1PIvFeBg5C76NWsJ212BNC46Vpmyv0u64fohgyMAy4H7T6WPiD/MJvhJe2nXKkI0x8aOSVRlYPhg0B4CQeVIQXAiu0AckAYn7G8C3oEAU9x+g8jDorUWQq0xfk9Krkn5PY/bg6kK1DcKTrnQTwtpQSeGDGMiLmbuzP6oxgJNLhSt7vYtPG6N4PSUQ9XYsMeZwNlkWR5MwIDAQAB';

// Cross-browser Manifest V3 build (Firefox / Chromium).
//
// Pick the target with `--browser firefox` or `--browser chrome`; the npm scripts wrap both.
// The two outputs differ in exactly three ways, all handled below:
//
//  1. **Background.** WXT emits `background.scripts` (a Gecko event page) for Firefox and
//     `background.service_worker` for Chromium. Loading the *Firefox* output in Chrome is what
//     produces "'background.scripts' requires manifest version of 2 or lower" — and, because the
//     background then never runs, a toolbar button that does nothing. Always load the folder that
//     matches the browser: `.output/firefox-mv3` or `.output/chrome-mv3`.
//  2. **`browser_specific_settings`.** Gecko-only; Chromium logs it as an unrecognized key.
//  3. **Build target.** Different baseline engine versions.
//
// Architecture notes that this config encodes:
//  - The synthesis engine runs in a Web Worker loaded from `/tts-worker.js`. It must be a
//    web-accessible resource so a content script (in an arbitrary page) can reach it at the
//    *extension* origin + CSP (and therefore `wasm-unsafe-eval`), regardless of the host page's
//    CSP. Firefox additionally forbids a content script from constructing that Worker directly,
//    which is why `synth-host.html` exists — see src/engine/worker-client.ts.
//  - All ONNX Runtime Web / eSpeak-NG WASM + loader assets are vendored under `public/vendor/`
//    and loaded at runtime by URL; ORT's default CDN fetch is blocked by our CSP.
//  - The content script is NOT declared in the manifest. It is injected on demand with
//    `browser.scripting.executeScript` when the user activates the extension on a tab.
export default defineConfig({
  srcDir: 'src',
  entrypointsDir: 'entrypoints',
  publicDir: `${rootDir}public`,
  outDir: '.output',
  manifestVersion: 3,
  // The source archive Mozilla's reviewers rebuild from. WXT leaves dot-files out, and without
  // .npmrc (legacy-peer-deps) the documented `npm ci` refused the lockfile.
  // Internal review reports are not part of the source: left out, so the archive is what builds.
  zip: {
    includeSources: ['**/*', '.npmrc'],
    // Nor are the runtime files the build copies in from node_modules and builds (public/vendor/,
    // the worker), which git ignores too: 59 MB a reviewer would otherwise get twice. Nor the
    // website (aloud.souj.dev), which the build never reads, and which may hold unfinished edits.
    excludeSources: ['*.wav', '*.png', 'docs/RELEASE_*', 'docs/CLAUDE_*', 'docs/STORE_POLICY_AUDIT_*', 'docs/POST_RELEASE_*', 'public/vendor/**', 'public/tts-worker.js', 'website/**'],
  },

  manifest: ({ browser }) => ({
    ...(browser === 'chrome' && process.env.ALOUD_TEST_BUILD === '1' ? { key: TEST_BUILD_KEY } : {}),
    // "Reader" since 1.0.3: "text to speech reader" is how the stores are searched. AMO allows 50
    // characters, Chrome 75; this is 45.
    // Apple's upload refuses a Safari extension whose name is over 40 characters, or its
    // description over 112: Safari gets shorter ones.
    name: browser === 'safari' ? 'Aloud: Text to Speech Reader, Offline' : 'Aloud: Natural Text to Speech Reader, Offline',
    short_name: 'Aloud',
    description:
      browser === 'safari'
        ? 'Reads any article or PDF aloud in a natural voice that runs on your device, offline and private.'
        : // The Chrome Web Store refuses an upload whose description is over 132 characters.
          'Reads any article or PDF aloud in a natural neural voice that runs on your device. Offline and private, it highlights every word.',

    // No "tabs": it shows users "Read your browsing history" at install, for one convenience —
    // reusing a tab already open on a note's page. activeTab covers every page the user acts on.
    //
    // identity and alarms are for notes sync through the reader's own Dropbox (sync/), and
    // neither shows a warning at install: identity catches Dropbox's sign-in redirect
    // (launchWebAuthFlow; Firefox for Android has no identity API and signs in with a code
    // instead), alarms checks Dropbox for other devices' notes every quarter of an hour while
    // connected. Dropbox's API answers extension origins with CORS headers, so no access to
    // dropbox.com is asked for.
    //
    // Safari has no identity API: its Dropbox sign-in is the code Dropbox shows, as on Firefox for
    // Android, so it is not asked for there.
    permissions: ['activeTab', 'scripting', 'storage', 'unlimitedStorage', 'contextMenus', ...(browser === 'safari' ? [] : ['identity']), 'alarms'],

    // Not in private windows. Aloud keeps where you stopped, your history and listening statistics,
    // and in a private window it would keep them too — Mozilla forbids storing private-browsing data
    // (add-on policy 6.3), and a private window promises the same everywhere. Until every one of those
    // writes knows it is private, the browsers keep Aloud out of private windows altogether.
    incognito: 'not_allowed',

    // No Hugging Face hosts: voices download without them. Hugging Face serves its files, and the
    // download servers it redirects to, with open CORS headers, and Aloud's requests carry no
    // cookies — checked in both browsers with these permissions removed (a model card, a Kokoro
    // voice and a Piper model, both redirected to us.aws.cdn.hf.co). Declared "in case", they
    // were a "huggingface.co" access warning at install, and the Chrome Web Store forbids
    // permissions requested to future-proof.
    host_permissions: [
      // Local PDFs. Chromium only: this is what makes `fetch('file:///…')` work *once the user
      // also switches on "Allow access to file URLs"* for the extension — verified empirically;
      // without the permission the fetch fails even with the toggle on. Gecko never grants
      // add-ons file access (bug 1266960), so declaring it there would be a permission warning
      // in exchange for nothing: on Firefox the PDF page falls back to its file picker.
      ...(browser === 'firefox' ? [] : ['file:///*']),
    ],

    /**
     * Asked for one site at a time, only when a PDF cannot be fetched without it.
     *
     * A PDF linked from a website is served from that site, and reading it means downloading it
     * — which is a cross-origin request the extension has no standing permission to make, so it
     * fails CORS however the file is served. `activeTab` does not help: the tab is showing the
     * browser's own PDF viewer, not a page we were invoked on.
     *
     * Declaring `<all_urls>` outright would be a "read all your data on every website" warning
     * for a reader that never touches a site until you point it at a PDF there. So the reader
     * page asks for the one origin, at the moment it needs it, from the user's own click — and
     * once granted it stays granted for that site.
     */
    optional_host_permissions: ['*://*/*'],

    /**
     * Firefox only, asked for on the first "Save" of an annotated PDF. Firefox has no File System
     * Access API, so the downloads API's "Save as" dialog is the only way to let the user put the
     * annotated file back over the original. Chromium saves through its own file dialog instead.
     */
    ...(browser === 'firefox' ? { optional_permissions: ['downloads'] } : {}),

    content_security_policy: {
      extension_pages: "script-src 'self' 'wasm-unsafe-eval'; object-src 'self'",
    },

    // The worker and its ORT runtime must be reachable from the extension origin so a content
    // script on any page can host the worker there.
    web_accessible_resources: [
      {
        // `synth-host.html` is the hidden iframe the content script loads to host the synthesis
        // Worker. `vendor/rt/*` holds the worker's lazily-imported engine chunks (Piper / Kokoro /
        // Supertonic / the ORT loader) produced by scripts/build-worker.mjs.
        // Only the voice frame's document. Everything it loads — its script, the worker, the
        // runtime chunks, ONNX Runtime, eSpeak's data — is requested by that frame at the
        // extension's own origin, which needs no listing here; models.json and the icon reach the
        // reader through the background. Every file listed here is one any page can probe to
        // recognise Aloud, so the list is as short as it can be.
        // `frame-ask.html` is the "Read it" button on a page whose article is in a frame from
        // another site (ui/frame-ask-card.ts): the browser asks for a site only from a click in
        // one of Aloud's pages. It acts only on a ticket from the background.
        resources: ['synth-host.html', 'frame-ask.html'],
        matches: ['<all_urls>'],
        // Chromium: reachable only through an address that changes every session, so a page
        // cannot probe a fixed address to learn Aloud is installed. (Firefox ignores this key.)
        ...(browser === 'chrome' ? { use_dynamic_url: true } : {}),
      },
    ],

    icons: {
      16: '/icon/16.png',
      32: '/icon/32.png',
      48: '/icon/48.png',
      96: '/icon/96.png',
      128: '/icon/128.png',
    },

    action: {
      default_title: 'Read this page aloud (Alt+R)',
      default_icon: {
        16: '/icon/16.png',
        32: '/icon/32.png',
        48: '/icon/48.png',
        96: '/icon/96.png',
      },
    },

    options_ui: {
      page: 'options.html',
      open_in_tab: true,
    },

    commands: {
      // Alt+<letter>, avoiding the letters Firefox's own menus answer to (F, E, V, S, B, T, H)
      // and its Alt+D / Alt+Shift+<letter> chords: a key the browser has already taken never
      // reaches the extension. All of them can be changed in Settings → Shortcuts, which says
      // what a key is already used for before it lets you set it.
      'toggle-read': {
        suggested_key: { default: 'Alt+R' },
        description: 'Start / stop reading the current page aloud',
      },
      'save-note': {
        suggested_key: { default: 'Alt+K' },
        description: 'Highlight the selected text, or the sentence being read, and keep it in Notes',
      },
      'back-a-little': {
        // Chromium allows four suggested shortcuts; this and the two below go without one there
        // (set them on chrome://extensions/shortcuts, as Settings → Shortcuts says).
        ...(browser === 'firefox' ? { suggested_key: { default: 'Alt+Comma' } } : {}),
        description: 'Back a little: the sentence again, or the one before',
      },
      'read-selection': {
        // L: listen. Free in Firefox and Chromium alike (options/reserved-keys.ts).
        ...(browser === 'firefox' ? { suggested_key: { default: 'Alt+L' } } : {}),
        description: 'Read the selected text aloud',
      },
      'read-from-here': {
        // G: go on from here.
        ...(browser === 'firefox' ? { suggested_key: { default: 'Alt+G' } } : {}),
        description: 'Read from here: from the selection, or where you last clicked, to the end',
      },
      'media-speed': {
        suggested_key: { default: 'Alt+M' },
        description: 'Video speed control on or off for this site',
      },
      'notes-panel': {
        suggested_key: { default: 'Alt+N' },
        description: 'Show your notes on this page',
      },
    },

    // Gecko-only. Chromium logs unknown top-level keys as warnings on load, so keep it out of
    // the Chrome manifest entirely.
    ...(browser === 'firefox'
      ? {
          browser_specific_settings: {
            gecko: {
              // Permanent once the add-on is on AMO: every update must carry the same ID. It is on
              // the author's own domain; an ID under mozilla.org would claim to be Mozilla's.
              id: 'aloud@souj.dev',
              // 142+: native CSS Custom Highlight API, and Android
              // `data_collection_permissions` support (the last web-ext lint warning).
              strict_min_version: '142.0',
              // Nothing is transmitted, unless the reader sets up their own speech server (Settings →
              // Voice → Your own server): page text then goes to that address, which Firefox asks
              // the reader to agree to at that moment (options/voice-panels.ts: askForServer).
              // Or connects their Dropbox (Settings → Sync & backup): notes, passages of pages
              // with their addresses, then go to it, agreed to on Connect (options/dropbox-panel.ts).
              data_collection_permissions: { required: ['none'], optional: ['websiteContent', 'browsingActivity'] },
            },
            // Firefox for Android. `gecko_android` is what makes the listing installable there;
            // without it AMO treats the add-on as desktop-only.
            gecko_android: { strict_min_version: '142.0' },
          },
        }
      : {}),
  }),

  hooks: {
    // Builds the synthesis worker + vendored runtime into public/, for the browser being built: the
    // two differ only in one dead line of transformers.js (see scripts/build-worker.mjs).
    'build:before'(wxt) {
      execFileSync(process.execPath, ['scripts/prebuild.mjs', wxt.config.browser], { stdio: 'inherit' });
    },
    // Safari ships as an App Store app, whose terms the GPL does not allow: none of eSpeak-NG
    // (GPL-3.0, Piper's phonemizer and its data) goes into that package. Its worker is built without
    // Piper and Kokoro (scripts/build-worker.mjs), so no chunk of theirs is there to leave out.
    // Every package whose code is in the build has its licence in the build's notices.
    async 'build:done'(wxt) {
      const script = './scripts/notices.mjs';
      const { checkBundledNotices } = (await import(/* @vite-ignore */ script)) as { checkBundledNotices: (outDir: string) => string[] };
      const missing = checkBundledNotices(wxt.config.outDir);
      if (missing.length) throw new Error(`Bundled without a licence notice (scripts/notices.mjs): ${missing.join(', ')}`);
    },
    'build:publicAssets'(wxt, files) {
      if (wxt.config.browser !== 'safari') return;
      const espeak = /^vendor\/piper\//;
      for (let i = files.length - 1; i >= 0; i--) if (espeak.test(files[i]!.relativeDest.replace(/\\/g, '/'))) files.splice(i, 1);
      // And its notices are its own: the others' name eSpeak-NG as part of the package
      // (scripts/notices.mjs writes this one beside them, for this build).
      const notices = files.find((f) => f.relativeDest.replace(/\\/g, '/') === 'licenses/THIRD_PARTY_NOTICES.txt');
      const own = resolve(rootDir, '.gen/licenses-safari/THIRD_PARTY_NOTICES.txt');
      if (!notices || !existsSync(own)) throw new Error('The Safari build has no notices of its own (scripts/notices.mjs): refusing to ship the others’');
      (notices as { absoluteSrc: string }).absoluteSrc = own;
    },
  },

  vite: (env) => ({
    define: { __ALOUD_ESPEAK__: JSON.stringify(env.browser !== 'safari') },
    build: {
      // The worker bundle is built separately (scripts/build-worker.mjs) and targets the same
      // baselines; keep the two in step.
      target: env.browser === 'firefox' ? 'firefox128' : env.browser === 'safari' ? 'safari17' : 'chrome120',
      chunkSizeWarningLimit: 8192,
      // Vite adds <link rel="modulepreload"> for every chunk an extension page imports. Chromium
      // refuses those for extension resources ("A preload … is not used because it is a
      // cross-world extension resource mismatch") and then warns again that each was never used,
      // which buried real errors in every page's console. The chunks are local files, so
      // preloading them gains nothing anyway.
      modulePreload: false,
      // Easy to review, version after version: Aloud's code is not minified (a one-line change is
      // a one-line diff, not a changed 400 KB line), and its files keep their names from one build
      // to the next instead of carrying a content hash (session-B07WzqdJ.js became a new file at
      // every release). Rollup still numbers two chunks of the same name apart.
      minify: false,
    },
    plugins: [
      {
        // WXT sets hashed names of its own after this config is read; the output options are the
        // last word, so the names are set there.
        name: 'aloud-stable-file-names',
        // Unminified code keeps comments naming each module's file — by its absolute path, so a
        // build in another folder (a reviewer's) differed in those lines. Relative to the project.
        renderChunk(code) {
          const here = rootDir.replace(/[\\/]$/, '');
          return code.includes(here) ? { code: code.split(here).join('.'), map: null } : null;
        },
        outputOptions(options) {
          // Whatever pattern WXT chose for each kind of file, without its hash.
          const unhashed = <T,>(pattern: T): T => {
            const strip = (p: string): string => p.replace(/[-.]\[hash(?::\d+)?\]/g, '');
            if (typeof pattern === 'string') return strip(pattern) as T;
            if (typeof pattern === 'function') return ((info: unknown) => strip(String((pattern as (i: unknown) => string)(info)))) as T;
            return pattern;
          };
          return {
            ...options,
            entryFileNames: unhashed(options.entryFileNames),
            chunkFileNames: unhashed(options.chunkFileNames ?? 'chunks/[name].js'),
            assetFileNames: unhashed(options.assetFileNames ?? 'assets/[name][extname]'),
          };
        },
      },
    ],
  }),
});
