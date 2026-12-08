// Builds a single self-contained chem100.html — no server, no network, works offline.
import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';

// inline sir's logo so the single-file build stays standalone
const logoB64 = (await readFile('src/assets/allchemist.webp')).toString('base64');
const LOGO = `data:image/webp;base64,${logoB64}`;
const markB64 = (await readFile('src/assets/allchemist-mark.webp')).toString('base64');
const MARK = `data:image/webp;base64,${markB64}`;

// Firebase web API key: put it in firebase.json at the repo root and it gets baked
// into the build. A Firebase *web* key is public by design — it only names the project.
let firebaseKey = process.env.FIREBASE_API_KEY || '';
let firebaseDb = '';
try {
  const cfg = JSON.parse(await readFile('firebase.json', 'utf8'));
  if (cfg && cfg.apiKey) firebaseKey = cfg.apiKey;
  if (cfg && cfg.databaseURL) firebaseDb = cfg.databaseURL;
} catch { /* no config file — the app will offer a one-field setup instead */ }

const js = await build({
  entryPoints: ['src/app.js'],
  bundle: true,
  format: 'iife',
  minify: true,
  write: false,
  target: ['es2020'],
  legalComments: 'none',
});

const css = await readFile('src/styles.css', 'utf8');
const { BANK } = await import('../src/data/bank.js');
const NQ = BANK.length;
const code = js.outputFiles[0].text;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>PaperChase — ISC Class 12: Chemistry, Physics, Maths, English</title>
<meta name="description" content="PaperChase: one trainer for the whole ISC Class 12 week: Chemistry, Physics, Mathematics, English 1 and English 2 — adaptive practice, formula sheets with traps and board-paper notes, live physics tools, story ideas, and answer checking that reads the ideas rather than the keywords." />
<meta name="theme-color" content="#ffffff" />
<meta name="color-scheme" content="light dark" />
<meta name="mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
<meta name="apple-mobile-web-app-title" content="PaperChase" />
<meta property="og:type" content="website" />
<meta property="og:title" content="PaperChase — ISC Class 12: five papers, one trainer" />
<meta property="og:site_name" content="PaperChase" />
<meta property="og:description" content="${NQ} chemistry questions plus Physics, Mathematics, English 1 and English 2 — adaptive drilling, formula sheets, live tools and model answers. Open on phone or laptop." />
<meta name="twitter:card" content="summary" />
<meta name="twitter:title" content="PaperChase — ISC Class 12 trainer" />
<meta name="twitter:description" content="Chemistry, Physics, Maths, English 1, English 2 — adaptive drilling, formula sheets with traps, model answers. Works on phone and laptop." />
<link rel="canonical" href="https://class12.allchemist.in/" />
<meta name="application-name" content="PaperChase" />
<link rel="icon" href="${MARK}" />
<meta property="og:image" content="${LOGO}" />
<link rel="apple-touch-icon" href="${MARK}" />
<link rel="manifest" href='data:application/manifest+json,{"name":"CHEM 100","short_name":"CHEM 100","start_url":".","display":"standalone","background_color":"%23ffffff","theme_color":"%23ffffff","icons":[{"src":"data:image/svg%2Bxml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 rx=%2722%27 fill=%27%2305070d%27/%3E%3Ctext x=%2750%27 y=%2772%27 font-size=%2758%27 text-anchor=%27middle%27%3E%E2%9A%97%EF%B8%8F%3C/text%3E%3C/svg%3E","sizes":"any","type":"image/svg+xml"}]}' />
<style>${css}</style>
</head>
<body>
<div id="app"></div>
<div id="toast" class="toast" aria-live="polite"></div>
<script>window.__LOGO__ = ${JSON.stringify(LOGO)};
  window.__MARK__ = ${JSON.stringify(MARK)};
  window.__FIREBASE_KEY__ = ${JSON.stringify(firebaseKey)};
  window.__FIREBASE_DB__ = ${JSON.stringify(firebaseDb)};</script>
<script>${code}</script>
</body>
</html>
`;

// index.html IS the app: root of the repo = the website.
// Any static host (GitHub Pages, Netlify, Vercel, Cloudflare) serves it directly,
// and so does raw.githack.com / jsDelivr straight off the repo.
const targets = ['index.html', 'chem100.html'];
for (const t of targets) await writeFile(t, html, 'utf8');
const kb = (Buffer.byteLength(html) / 1024).toFixed(0);
console.log(`${targets.join(' + ')} written — ${kb} KB, fully self-contained`);
