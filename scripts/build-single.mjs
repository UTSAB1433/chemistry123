// Builds a single self-contained chem100.html — no server, no network, works offline.
import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';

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
const code = js.outputFiles[0].text;

const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>CHEM 100 · ISC XII Board Prep</title>
<meta name="description" content="Adaptive ISC Class 12 Chemistry practice built from the AllChemist notes — MCQ, numericals, estimated answer checking, and a gauntlet you cannot leave until you are flawless." />
<meta name="theme-color" content="#05070d" />
<meta name="color-scheme" content="dark" />
<meta name="mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-capable" content="yes" />
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
<meta name="apple-mobile-web-app-title" content="CHEM 100" />
<meta property="og:type" content="website" />
<meta property="og:title" content="CHEM 100 — ISC XII Chemistry board prep" />
<meta property="og:description" content="171 questions across all nine chapters, adaptive drilling, and a gauntlet that resets the run on a single miss. Open on phone or laptop." />
<meta name="twitter:card" content="summary" />
<meta name="twitter:title" content="CHEM 100 — ISC XII Chemistry board prep" />
<meta name="twitter:description" content="171 exam-grade questions, adaptive drilling, gauntlet mode. Works on phone and laptop." />
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚗️</text></svg>" />
<link rel="apple-touch-icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' rx='22' fill='%2305070d'/><text x='50' y='72' font-size='58' text-anchor='middle'>⚗️</text></svg>" />
<link rel="manifest" href='data:application/manifest+json,{"name":"CHEM 100","short_name":"CHEM 100","start_url":".","display":"standalone","background_color":"%2305070d","theme_color":"%2305070d","icons":[{"src":"data:image/svg%2Bxml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 viewBox=%270 0 100 100%27%3E%3Crect width=%27100%27 height=%27100%27 rx=%2722%27 fill=%27%2305070d%27/%3E%3Ctext x=%2750%27 y=%2772%27 font-size=%2758%27 text-anchor=%27middle%27%3E%E2%9A%97%EF%B8%8F%3C/text%3E%3C/svg%3E","sizes":"any","type":"image/svg+xml"}]}' />
<style>${css}</style>
</head>
<body>
<div id="app"></div>
<div id="toast" class="toast" aria-live="polite"></div>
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
