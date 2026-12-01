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
<link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><text y='.9em' font-size='90'>⚗️</text></svg>" />
<style>${css}</style>
</head>
<body>
<div id="app"></div>
<div id="toast" class="toast" aria-live="polite"></div>
<script>${code}</script>
</body>
</html>
`;

await writeFile('chem100.html', html, 'utf8');
const kb = (Buffer.byteLength(html) / 1024).toFixed(0);
console.log(`chem100.html written — ${kb} KB, fully self-contained`);
