# AllChemist — ISC Class 12: Chemistry, Physics, Maths, English 1 & 2

One trainer for the whole Class 12 week. Each paper has its own home, its own progress,
its own mistake bank and its own rules for checking an answer:

| Paper | What it holds | How answers are checked |
|---|---|---|
| **Chemistry** | 10 chapters, 62 formulas, 291 question recipes, the Gauntlet, mock papers | chemistry-aware: a formula, a name or a structure — never a different molecule |
| **Physics** | 13 chapters · 64 generators (endless) · 212 questions · 28 formulas · 8 live tools (ray bench, prism, TIR, p–n junction, double slit, LCR phasor, EM wave, field lines) | numericals to a real tolerance; written answers on the claims they make |
| **Mathematics** | 15 chapters · 86 questions · 19 formulas · 59 generators (M.L. Aggarwal + S.N. Dey order, plus the ISC-only **Linear Regression** and **Application of Calculus in Commerce** chapters) | **by value, not by looks**: `(x+1)(x−1)`, `x²−1` and `-1+x^2` are the same answer; a different answer is wrong |
| **English 1** | grammar, comprehension, every writing format, precis, and **66 story ideas** for the story question | written answers are scored on the claims they contain, in your own words |
| **English 2** | Macbeth Acts III–V, Prism (5 stories), Rhapsody (5 poems) — 41 questions | model paragraphs with the quotations a marker expects |

### Endless practice and generated papers

Physics and Mathematics are numerical subjects, so a fixed bank can be *finished*. Both papers
now carry generators (`src/engine/gen.js` plus `src/data/{physics,maths}/gen/`): 123 question
families, each one pure function of a seed, each with its working computed from the same numbers
that are printed. On the practice screen:

* **∞ Endless questions** — a new question after every answer, forever, no total to complete.
* **Fresh questions ∞** on each chapter card — the same, restricted to that chapter.
* **📝 ISC-style paper** — a full paper on the board blueprint: Physics 14×1 + 7×2 + 9×3 + 3×5 =
  70 marks; Mathematics Section A 65 (15×1 + 5×2 + 4×4 + 4×6) plus Section B/C at 15 each.
  *Sit the whole paper* walks it question by question.

A generated question keeps the id of its **topic**, not of the instance, so mastery and the
mistake bank track "fringe width" instead of filling localStorage with one-off entries.
`tests/generators.test.mjs` draws every generator forty times: no nulls, finite answers, positive
tolerances, distinct MCQ options, and the printed working is recomputed from the printed numbers.

Nothing is keyword-matched: a written answer passes when it makes the same **claims** as the
model answer, in any wording, and a list of keywords alone never passes. That is enforced by
two tests — `tests/subjects.test.mjs` (every model answer earns full marks, junk earns none)
and `tests/greedy.test.mjs` (keyword piles are rejected, three-quarter answers are not).

The chemistry bank is built from the **23 PDFs in the Google Drive folder `CHEMISTRY`** (the
AllChemist notes and question papers). No framework, no dependencies at runtime: `index.html`
plus ES modules, and a build that inlines everything into one file.

## Open it

**Any of these, right now, phone or laptop — no install:**

| Link | What it is |
|---|---|
| **`https://class12.allchemist.in/`** | the intended address (see *Custom domain* below — needs the DNS record and one DNS check) |
| `https://raw.githack.com/UTSAB1433/chemistry123/main/index.html` | serves the repo as a live website (works immediately, no setup) |
| `https://utsab1433.github.io/chemistry123/` | GitHub Pages — needs Pages switched on once in repo Settings |
| `https://app.netlify.com/drop` | drag the repo folder in, get your own URL in ~10 seconds |

The repo root **is** the built site: `index.html` is a single self-contained file (148 KB,
CSS + app inlined, zero network requests). No build step is required to host it.

## Custom domain — `class12.allchemist.in`

Everything on the site side is already done:

* The page declares `https://class12.allchemist.in/` as its canonical URL, and the build
  carries a `CNAME` file for that host. **The CNAME is deliberately not committed yet:**
  the moment GitHub Pages sees a custom domain it redirects the existing
  `utsab1433.github.io` link there, and that link must not break while the DNS record is
  still missing. Add it back (one line, `class12.allchemist.in`) together with the DNS step.
* The page declares `https://class12.allchemist.in/` as its canonical URL and its
  installable-app name is **CHEM 100 · AllChemist**.

What has to happen at the registrar (a one-time, five-minute job — the domain has to be
bought and its DNS pointed, which only its owner can do):

1. Buy `allchemist.in` (or move it to Cloudflare/Namecheap if it is already yours).
2. Add **one** DNS record (until it exists, the GitHub Pages URL shows a
   "domain not configured" page — that is expected, the app itself is untouched):

   | Type | Name | Value | TTL |
   |---|---|---|---|
   | `CNAME` | `class12` | `utsab1433.github.io` | automatic / 300 |

   (If the provider refuses a CNAME on an apex and you want `allchemist.in` itself to work,
   add the four A records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`,
   `185.199.111.153` instead — but `class12.allchemist.in` is the cleaner address.)
3. In the repo: **Settings → Pages → Custom domain** = `class12.allchemist.in`, then tick
   **Enforce HTTPS** once the certificate is issued (usually a few minutes).
4. Firebase: **Authentication → Settings → Authorized domains** → add
   `class12.allchemist.in`, otherwise sign-in is blocked on the new host.

The `utsab1433.github.io` address keeps working and simply redirects to the custom domain,
so old links and QR codes do not break.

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
