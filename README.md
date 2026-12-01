# CHEM 100 — ISC XII Chemistry board prep

An adaptive practice app for the ISC Class 12 Chemistry board paper, built directly from the
**23 PDFs in your Google Drive folder `CHEMISTRY`** (the AllChemist notes and question papers).

No framework, no build step, no dependencies at runtime. `index.html` + ES modules.

## Open it

**Any of these, right now, phone or laptop — no install:**

| Link | What it is |
|---|---|
| `https://raw.githack.com/UTSAB1433/chemistry123/main/index.html` | serves the repo as a live website (works immediately, no setup) |
| `https://utsab1433.github.io/chemistry123/` | GitHub Pages — needs Pages switched on once in repo Settings |
| `https://app.netlify.com/drop` | drag the repo folder in, get your own URL in ~10 seconds |

The repo root **is** the built site: `index.html` is a single self-contained file (148 KB,
CSS + app inlined, zero network requests). No build step is required to host it.

Progress is stored per-browser in `localStorage`, so every friend keeps their own mastery,
streak and mistake bank — nobody overwrites anybody else.

### For yourself, offline

Download [`index.html`](index.html) (or `chem100.html`, identical) and open it from disk, or
"Add to Home Screen" from the browser menu for a full-screen app icon.

### Local development

Source lives in `src/` as ES modules. Edit those, then rebuild the single file:

```bash
npm i
npm run build      # regenerates index.html + chem100.html
npm test           # bank integrity + shareable-root checks
npm run test:dom   # full UI walkthrough, mock paper, flawless gauntlet run
npm run test:standalone
```

## What's inside

**171 questions** across the nine chapters your notes cover:

| Chapter | Qs | Highlights |
|---|---|---|
| Solutions | 20 | Henry, Raoult, deviations/azeotropes, RLVP, ΔTb, ΔTf, π, van't Hoff factor |
| Electrochemistry | 20 | Nernst, EMF, ΔG/K, Kohlrausch, Λm/α, Faraday, conductance |
| Chemical Kinetics | 20 | order vs molecularity, zero/first order, half-life, Arrhenius, collision theory |
| d & f Block | 15 | configurations, colour/magnetism, KMnO₄, K₂Cr₂O₇, lanthanoid contraction |
| Coordination Compounds | 20 | IUPAC, isomerism, VBT, CFT/CFSE, spin-only moments, EAN |
| Haloalkanes & Haloarenes | 18 | SN1 vs SN2, Finkelstein, Swarts, Grignard, Wurtz, Dow process |
| Alcohols, Phenols & Ethers | 20 | Lucas, Victor Meyer, Reimer–Tiemann, Kolbe, Williamson, acidity order |
| Nitrogenous Compounds | 20 | basicity, Hoffmann, Gabriel, carbylamine, Hinsberg, diazonium coupling |
| Biomolecules | 18 | glucose/fructose, reducing sugars, protein levels, DNA, vitamins |

121 MCQ · 29 numericals · 21 written answers.

## How it actually teaches

* **Answer checking.** MCQ is exact. Numericals use a tolerance band and accept `2.5e5`,
  `2.5 × 10⁵`, `2.5 x 10^5`, `1/2`, Unicode minus, and stray units. Written answers are scored
  against key phrases + model-answer vocabulary, and report an estimated percentage so you can
  see *how much* you were missing.
* **Adaptive selection.** Every question carries a mastery score from accuracy, current streak
  and total misses. Drills are weighted towards weak, unseen and previously-missed items, with
  jitter so you never memorise the order.
* **The Gauntlet.** A clean sweep across every chapter. **One wrong answer sends you back to
  question 1** with the missed item moved to the front. Navigation is blocked mid-run and the
  tab-close guard fires until you either finish or explicitly walk away.
* **Mistake bank.** Everything you've ever missed, ranked by how badly it's beating you, with a
  one-click drill.
* **Mock papers.** 10 / 20 / 30 questions, no feedback until the end, then a full breakdown.
* **Formula sheet.** 55 condensed formulas and reaction conditions per chapter.
* **Keyboard.** `1`–`4` to pick an option, `Enter` to check and advance.

Everything persists in `localStorage` (with an in-memory fallback if storage is blocked).

## Tests

```bash
npm i          # only for jsdom (test harness)
npm test       # bank integrity + grading checks
npm run test:dom
```

`tests/dom.test.mjs` walks every view, answers the whole mock paper and verifies the
mid-run navigation lock; `tests/dom-perfect.test.mjs` plays a flawless Gauntlet run to the
victory screen and checks the written-answer estimator rejects hollow answers.
