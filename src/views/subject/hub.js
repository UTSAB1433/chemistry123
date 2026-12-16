// ============ one hub / practice / formula-sheet renderer for every subject ============
/**
 * Physics, Mathematics and the two English papers all want the same three
 * screens with different content. Rather than three near-identical copies, the
 * screens are generated from a subject descriptor:
 *
 *   { id, name, accent, units, questions, formulas, groups, store, sheet,
 *     blurb, kicker, extraTabs }
 */
import { esc, ring } from '../components.js';
import { defsFor, drawQuestion } from '../../engine/gen.js';
import { grindProgress, remainingFormats } from '../../engine/grind.js';
import { ENG2_NOTES, FIGURES_OF_SPEECH } from '../../data/english/notes.js';

const pct = (x) => Math.round(x * 100);
// how many generators back one chapter — shown so the card is honest about its size
const genCount = (s, unit) => defsFor(s.id, unit).length;

/**
 * How deep a chapter really is. A card that says "20 questions" reads as a
 * finished chapter, when the generators behind it can serve hundreds. This
 * measures it: how many DIFFERENT question texts the templates for this
 * chapter produce in a fixed number of draws, rounded down to the nearest
 * ten so the number is never an over-claim.
 */
const depthCache = new Map();
const genDepth = (s, unit) => {
  const key = `${s.id}|${unit}`;
  if (depthCache.has(key)) return depthCache.get(key);
  const defs = defsFor(s.id, unit);
  let n = 0;
  if (defs.length) {
    const seen = new Set();
    for (let i = 0; i < 60; i += 1) {
      for (const d of defs) {
        const q = drawQuestion(d);
        if (q) seen.add(q.q);
      }
    }
    n = Math.floor(seen.size / 10) * 10;
  }
  depthCache.set(key, n);
  return n;
};

export const subjectKicker = (s) => s.kicker || `${s.name} · ISC & CBSE Class 12`;

export function subjectHub(s) {
  const st = s.store.stats();
  const weak = s.store.weakUnits(3);
  const acc = s.accent;
  return `
    <div class="subj-hero" style="--acc:${acc}">
      <div class="sh-l">
        <span class="sh-kicker">${esc(subjectKicker(s))}</span>
        <h1>${esc(s.name)}</h1>
        <p>${s.blurb}</p>
        <div class="row" style="margin-top:18px">
          <button class="btn primary big" data-p="sub-go" data-to="${s.id}-practice">Start practising</button>
          ${s.endless ? `<button class="btn big" data-p="sub-endless" data-subject="${s.id}" data-title="${esc(s.name)} · endless practice">Endless questions ∞</button>` : ''}
          <button class="btn big" data-p="sub-go" data-to="${s.id}-path">🎯 Path to 100</button>
          <button class="btn big ghost" data-p="sub-go" data-to="${s.id}-board">📝 Board paper</button>
          ${s.formulas.length ? `<button class="btn big" data-p="sub-go" data-to="${s.id}-formulas">Formula sheet</button>` : ''}
          ${(s.extraTabs || []).map((t) => `<button class="btn big ghost" data-p="sub-go" data-to="${t.to}">${esc(t.label)}</button>`).join('')}
        </div>
      </div>
      <div class="sh-r">
        ${ring(st.mastery, acc, 96)}
        <div class="tiny" style="text-align:center;margin-top:8px">overall mastery</div>
        <div class="tiny" style="text-align:center">${st.attempted}/${st.total} questions attempted · ${pct(st.accuracy)}% accuracy</div>
      </div>
    </div>

    <h2>Where you stand</h2>
    <div class="grid g3">
      ${weak.map(({ u, m }) => `
        <div class="card hoverable" data-p="sub-unit" data-unit="${u.id}">
          <div class="row" style="justify-content:space-between"><span class="chip">${esc(u.name)}</span><span class="chip bad">${pct(m)}%</span></div>
          <div class="bar" style="margin-top:12px"><i style="width:${pct(m)}%;background:${u.accent || acc}"></i></div>
          <div class="tiny" style="margin-top:10px">${esc(u.blurb || u.tag || '')}</div>
        </div>`).join('')}
    </div>

    ${s.unitGroups ? s.unitGroups.map((g) => {
      const mine = s.units.filter((u) => g.of(u) === g.id);
      if (!mine.length) return '';
      const weight = mine.reduce((a, u) => a + u.weight, 0);
      return `
        <div class="unit-group-head">
          <span class="ug-no">Unit ${g.no}</span>
          <h2>${esc(g.name)}</h2>
          ${g.marks ? `<span class="chip">${g.marks} marks in the board paper</span>` : ''}
          <span class="ug-line"></span>
          <span class="tiny">${mine.length} ${mine.length === 1 ? 'chapter' : 'chapters'}</span>
        </div>
        <div class="grid g3">
          ${mine.map((u) => unitCardHtml(s, u, acc, weight)).join('')}
        </div>`;
    }).join('') : `
    <h2 style="margin-top:28px">All ${s.units.length} chapters</h2>
    <div class="grid g3">
      ${s.units.map((u) => unitCardHtml(s, u, acc)).join('')}
    </div>`}`;
}

/** on the chapter page there is no unit heading above it, so name the unit */
function unitPageLabel(s, u) {
  if (!u.book || !s.unitGroups) return unitSubtitle(u);
  const g = s.unitGroups.find((x) => x.of(u) === x.id);
  return g ? `Unit ${g.no} · ${g.name}` : u.book;
}

/** one chapter card — the same shape whether or not chapters are grouped */
function unitCardHtml(s, u, acc, weight) {
  const m = s.store.unitMastery(u.id);
  const n = s.questions.filter((q) => q.unit === u.id).length;
  const chapterNo = weight ? String(u.no).padStart(2, '0') : u.no;
  return `<div class="card hoverable unit-card" data-p="sub-unit" data-unit="${u.id}">
    <div class="unit-head">
      <div class="unit-no" style="color:${u.accent || acc};border-color:${(u.accent || acc)}44;background:${(u.accent || acc)}14">${chapterNo}</div>
      <div style="flex:1;min-width:0"><h3 style="margin:0;font-size:14.5px">${esc(u.name)}</h3>
        <div class="tiny" style="margin-top:3px">${esc(unitSubtitle(u))}</div></div>
    </div>
    <div class="bar"><i style="width:${pct(m)}%;background:linear-gradient(90deg,${u.accent || acc},${(u.accent || acc)}88)"></i></div>
    <div class="row" style="justify-content:space-between;font-size:11.5px;color:var(--dim)"><span>${n} Qs</span><span>${pct(m)}%</span></div>
  </div>`;
}

/**
 * The book reference under a chapter name. For mathematics the units are drawn
 * as real headings, so repeating "Unit 3 · Calculus ·" on every card is noise —
 * only the chapter number is worth showing.
 */
function unitSubtitle(u) {
  if (!u.book) return '';
  const chapter = /Chapter (\d+)/.exec(u.book);
  if (!chapter) return u.book;
  // inside a drawn unit heading the unit name is already on screen, so the
  // chapter number is the only thing left worth saying
  const pathNo = /^Unit \d+ · /.test(u.book);
  return pathNo ? `Ch ${chapter[1]}` : u.book;
}

export function subjectPractice(s) {
  const st = s.store.stats();
  return `
    <div class="subj-hero" style="--acc:${s.accent};padding:20px 24px">
      <div class="sh-l">
        <span class="sh-kicker">${esc(subjectKicker(s))}</span>
        <h2 style="margin:6px 0 6px;font-size:26px">${esc(s.name)} practice</h2>
        <p>${s.questions.length} questions across ${s.units.length} chapters, weighted to whatever you are weakest at.</p>
      </div>
      <div class="sh-r">${ring(st.mastery, s.accent, 80)}</div>
    </div>
    <div class="row" style="margin:6px 0 22px">
      <button class="btn primary big" data-p="sub-adaptive" data-subject="${s.id}">⚡ Adaptive drill (all chapters)</button>
      ${s.questions.some((q) => q.type === 'mcq') ? `<button class="btn big" data-p="sub-mcq" data-subject="${s.id}">🎯 MCQ drill (Section A)</button>` : ''}
      ${s.endless ? `<button class="btn big" data-p="sub-endless" data-subject="${s.id}" data-count="12" data-title="${esc(s.name)} · endless practice">∞ Endless questions</button>` : ''}
      <button class="btn big" data-p="sub-go" data-to="${s.id}-path">🎯 Path to 100</button>
      <button class="btn big" data-p="sub-go" data-to="${s.id}-board">📝 Board paper</button>
      ${s.formulas.length ? `<button class="btn big" data-p="sub-go" data-to="${s.id}-formulas">Formula drills</button>` : ''}
      ${s.mistakes !== false ? `<button class="btn big ghost" data-p="sub-go" data-to="${s.id}-mistakes">Mistakes</button>` : ''}
      <span class="chip">${st.attempted}/${st.total} attempted · ${pct(st.accuracy)}% accuracy</span>
    </div>
    ${chapterBlocksHtml(s)}
    ${ENG2_NOTES && s.units.some((u) => ENG2_NOTES[u.id]) ? `<div class="card" style="margin-top:18px;font-size:13px;line-height:1.7;color:var(--muted)">📚 <b style="color:var(--muted)">Notes</b> — every chapter card above opens onto its own notes: summary, tone &amp; theme, scene-by-scene (Macbeth) or stanza-by-stanza (poems), characters and exam points.</div>${figuresCard()}` : ''}`;
}

/** the chapter grid on the practice hub — grouped under real unit headings for maths */
function chapterBlocksHtml(s) {
  if (!s.unitGroups) {
    return `<div class="grid g3">
      ${s.units.map((u) => practiceCard(s, u)).join('')}
    </div>`;
  }
  return s.unitGroups.map((g) => {
    const mine = s.units.filter((u) => g.of(u) === g.id);
    if (!mine.length) return '';
    return `
      <div class="unit-group-head">
        <span class="ug-no">Unit ${g.no}</span>
        <h2>${esc(g.name)}</h2>
        ${g.marks ? `<span class="chip">${g.marks} marks in the board paper</span>` : ''}
        <span class="ug-line"></span>
        <span class="tiny">${mine.length} ${mine.length === 1 ? 'chapter' : 'chapters'}</span>
      </div>
      <div class="grid g3">${mine.map((u) => practiceCard(s, u)).join('')}</div>`;
  }).join('');
}

function practiceCard(s, u) {
  const m = s.store.unitMastery(u.id);
  const prog = grindProgress(s.id, u.id);
  const acc = u.accent || s.accent;
  // the bar is MASTERY: it moves with every answered question, drill or grind.
  // Formats proved is the slower spaced count (two rights on two days) and
  // stays underneath as the honest secondary number.
  const done = m;
  return `<div class="card hoverable unit-card" data-p="sub-unit" data-unit="${u.id}">
    <div class="unit-head">
      <div class="unit-no" style="color:${acc};border-color:${acc}44;background:${acc}14">${u.no}</div>
      <div style="flex:1;min-width:0">
        <h3 style="margin:0;font-size:14.5px">${esc(u.name)}</h3>
        <div class="tiny" style="margin-top:3px">${prog.total ? `${prog.done} of ${prog.total} formats proved` : 'mastery from your answers'}</div>
      </div>
      <span class="pctbadge" style="color:${acc};border-color:${acc}33;background:${acc}10">${Math.round(done * 100)}%</span>
    </div>
    <div class="bar"><i style="width:${Math.round(done * 100)}%;background:linear-gradient(90deg,${acc},${acc}88)"></i></div>
    <div class="row" style="justify-content:space-between;font-size:11.5px;color:var(--dim);margin-top:6px">
      <span>${!prog.total ? 'answer a few to move this bar' : prog.total - prog.done === 0 ? 'complete — every format proved' : `${prog.total - prog.done} formats to go`}</span>
      <span>weight ${u.weight || 1}</span>
    </div>
    <div class="row" style="margin-top:10px;gap:8px">
      <span style="flex:1"></span>
      <button class="btn ghost" style="padding:5px 10px;font-size:11.5px" data-p="sub-endless" data-subject="${s.id}" data-unit="${u.id}" data-count="10" data-title="${esc(u.name)} · grind">Next format →</button>
    </div>
  </div>`;
}

/** one labelled block inside the chapter notes, empty when the field is absent */
function noteBlock(title, body, acc) {
  if (!body) return '';
  return `<b style="display:block;font-size:12px;letter-spacing:.05em;text-transform:uppercase;color:var(--dim);margin-top:18px">${title}</b>${body}`;
}

/** the chapter's study notes — summary, tone & theme, scenes or stanzas,
 *  every character, exam points — if written */
function chapterNotes(unitId, acc) {
  const n = ENG2_NOTES[unitId];
  if (!n) return '';
  const tt = (n.tone || n.theme)
    ? `<div style="display:grid;gap:9px;margin-top:14px">
        ${n.tone ? `<div style="border-left:3px solid ${acc}66;padding-left:11px"><b style="font-size:12.5px">Tone</b><div style="font-size:12.8px;line-height:1.62;color:var(--muted);margin-top:2px">${esc(n.tone)}</div></div>` : ''}
        ${n.theme ? `<div style="border-left:3px solid ${acc}66;padding-left:11px"><b style="font-size:12.5px">Theme</b><div style="font-size:12.8px;line-height:1.62;color:var(--muted);margin-top:2px">${esc(n.theme)}</div></div>` : ''}
      </div>`
    : '';
  const scenes = n.scenes
    ? `<div style="display:grid;gap:10px;margin-top:9px">${n.scenes.map((sc) => `<div style="border-left:3px solid ${acc}44;padding-left:11px">
        <b style="font-size:12.8px">${esc(sc.s)}</b>
        <div style="font-size:12.8px;line-height:1.62;color:var(--muted);margin-top:2px">${esc(sc.d)}</div>
      </div>`).join('')}</div>`
    : '';
  const stanzas = n.stanzas
    ? `<div style="display:grid;gap:10px;margin-top:9px">${n.stanzas.map((sc) => `<div style="border-left:3px solid ${acc}44;padding-left:11px">
        <b style="font-size:12.8px">${esc(sc.s)}</b>
        <div style="font-size:12.8px;line-height:1.62;color:var(--muted);margin-top:2px">${esc(sc.d)}</div>
      </div>`).join('')}</div>`
    : '';
  const characters = `<div style="display:grid;gap:11px;margin-top:9px">
      ${n.characters.map((c) => `<div style="border-left:3px solid ${acc}66;padding-left:11px">
        <b style="font-size:13px">${esc(c.n)}</b>
        <div style="font-size:12.8px;line-height:1.62;color:var(--muted);margin-top:2px">${esc(c.d)}</div>
      </div>`).join('')}
    </div>`;
  const exam = `<ul style="margin:9px 0 0;padding-left:19px;font-size:13px;line-height:1.7;color:var(--muted)">
      ${n.exam.map((p) => `<li style="margin-bottom:7px">${esc(p)}</li>`).join('')}
    </ul>`;
  const kind = n.scenes ? 'scene-by-scene' : n.stanzas ? 'stanza-by-stanza' : '';
  return `<details class="card" style="padding:0;margin-top:14px;overflow:hidden">
    <summary style="cursor:pointer;padding:14px 18px;font-weight:700;font-size:13.5px;color:${acc};list-style:none">📖 Notes — summary, tone &amp; theme${kind ? `, ${kind}` : ''}, characters &amp; exam points</summary>
    <div style="padding:2px 18px 18px">
      <p style="font-size:13.5px;line-height:1.75;color:var(--muted);margin:4px 0 4px">${esc(n.summary)}</p>
      ${tt}
      ${scenes ? noteBlock('Scene by scene', scenes, acc) : ''}
      ${stanzas ? noteBlock('Stanza by stanza', stanzas, acc) : ''}
      ${noteBlock('Characters', characters, acc)}
      ${noteBlock('Exam points for long answers', exam, acc)}
    </div>
  </details>`;
}

/** the figures-of-speech reference — every device with an example from the
 *  prescribed texts — shown once, on the English 2 practice page */
function figuresCard() {
  if (!FIGURES_OF_SPEECH || !FIGURES_OF_SPEECH.length) return '';
  return `<details class="card" style="padding:0;margin-top:18px;overflow:hidden">
    <summary style="cursor:pointer;padding:14px 18px;font-weight:700;font-size:13.5px;list-style:none">📐 Figures of speech — every device with examples from Macbeth, the stories and the poems</summary>
    <div style="padding:2px 18px 18px;display:grid;gap:13px">
      ${FIGURES_OF_SPEECH.map((f) => `<div style="border-left:3px solid var(--acc, #14b8a6)55;padding-left:12px">
        <b style="font-size:13.5px">${esc(f.n)}</b>
        <div style="font-size:12.8px;line-height:1.62;color:var(--muted);margin-top:2px">${esc(f.w)}</div>
        ${f.ex.map((e) => `<div style="font-size:12.6px;line-height:1.6;color:var(--dim);margin-top:5px"><b style="color:var(--muted)">${esc(e.w)}:</b> ${esc(e.t)}</div>`).join('')}
      </div>`).join('')}
    </div>
  </details>`;
}

export function subjectUnit(s, id) {
  const u = s.units.find((x) => x.id === id);
  if (!u) return '<p>Unknown chapter.</p>';
  const qs = s.questions.filter((q) => q.unit === id);
  const m = s.store.unitMastery(id);
  const acc = u.accent || s.accent;
  const formulas = s.formulas.filter((f) => f.unit === id);
  const prog = grindProgress(s.id, id);
  return `
    <button class="btn ghost" data-p="sub-go" data-to="${s.id}-practice" style="margin-bottom:16px">← All chapters</button>
    <div class="row" style="gap:14px;align-items:center">
      <div class="unit-no" style="width:52px;height:52px;font-size:20px;color:${acc};border-color:${acc}44;background:${acc}14">${u.no}</div>
      <div><div class="tiny" style="margin-bottom:4px">${esc(unitPageLabel(s, u))}</div>
        <h1 style="font-size:30px;margin:0">${esc(u.name)}</h1>
        <div class="tiny" style="margin-top:6px">${prog.done} of ${prog.total} formats proved · ${formulas.length} formulas</div></div>
    </div>
    <p style="margin-top:14px;max-width:720px;font-size:13.5px;line-height:1.7">${esc(u.tag || '')}</p>
    ${chapterNotes(id, acc)}
    <div class="fmtbox">
      <div class="row" style="justify-content:space-between;align-items:baseline">
        <b style="font-size:13px">Formats proved</b>
        <span class="tiny">${prog.done} / ${prog.total} · ${Math.round(prog.pct * 100)}%</span>
      </div>
      <div class="bar" style="margin:8px 0 0"><i style="width:${Math.round(prog.pct * 100)}%;background:linear-gradient(90deg,${acc},${acc}88)"></i></div>
      <p class="tiny" style="margin:10px 0 0">A format counts as proved when you get it right twice, on two different days. The grind serves the next unproved format, easiest first, so nothing repeats and nothing is skipped.</p>
    </div>
    <div class="row" style="margin-top:14px">
      <button class="btn primary big" data-p="sub-endless" data-subject="${s.id}" data-unit="${id}" data-count="10" data-title="${esc(u.name)} · grind">Grind the next format →</button>
      <button class="btn big" data-p="sub-drill" data-subject="${s.id}" data-unit="${id}">10-question drill</button>
    </div>
    ${s.unitExtra ? s.unitExtra(id) : ''}
    ${formulas.length ? `<h2 style="margin-top:26px">Formulas in this chapter</h2>
      <div class="grid g2">${formulas.map((f) => formulaCard(s, f)).join('')}</div>` : ''}
    <h2 style="margin-top:26px">Question map</h2>
    <p style="font-size:13px">Tap a card to see the model answer. Green = answered correctly twice in a row.</p>
    <div class="grid g2">
      ${qs.map((q) => {
        const r = s.store.rec(q.id);
        const c = !r.seen ? '' : r.streak >= 2 ? 'good' : 'bad';
        return `<div class="card" style="padding:14px">
          <div class="row" style="justify-content:space-between;margin-bottom:8px">
            <span class="chip ${c}">${!r.seen ? 'new' : r.streak >= 2 ? 'locked in' : `w${r.wrong || 0}/r${r.right || 0}`}</span>
            <span class="chip">${esc(q.t)}</span>
          </div>
          <div style="font-size:13.5px;line-height:1.5;color:var(--muted)">${esc(q.q.slice(0, 150))}${q.q.length > 150 ? '…' : ''}</div>
          <details style="margin-top:10px"><summary style="cursor:pointer;font-size:12.5px;color:${acc};font-weight:700">Show answer</summary>
            <div style="font-size:13px;margin-top:8px;color:var(--muted);line-height:1.6">${esc(q.e || q.a || '')}</div>
          </details>
        </div>`;
      }).join('')}
    </div>`;
}

export function formulaCard(s, f) {
  const r = s.sheet ? s.sheet.get(f.id) : { clears: 0 };
  const state = r.clears >= 3 ? 'done' : r.clears ? '' : 'new';
  return `<div class="card" style="padding:18px">
    <div class="row" style="justify-content:space-between;margin-bottom:8px">
      <b style="font-size:14px">${esc(f.t)}</b>
      <span class="fm-badge ${state}">${r.clears >= 3 ? '✔ mastered' : `${r.clears || 0} cleared`}</span>
    </div>
    <div class="eq">${esc(f.eq)}</div>
    <div class="symtable">${Object.entries(f.sym).map(([k, v]) => `<div><b>${esc(k)}</b>${esc(v)}</div>`).join('')}</div>
    <div class="tiny" style="margin-top:10px;line-height:1.65"><b>What it says.</b> ${esc(f.says)}</div>
    <div class="tiny" style="margin-top:8px;line-height:1.65"><b>Why it works.</b> ${esc(f.why)}</div>
    <div class="trap" style="margin-top:10px"><b>Trap</b> ${esc(f.trap)}</div>
    <div class="exam" style="margin-top:8px"><b>Board paper</b> ${esc(f.exam)}</div>
    ${s.drills ? `<div class="row" style="margin-top:12px"><button class="btn ghost" data-p="sub-formula" data-subject="${s.id}" data-f="${f.id}">Practise this formula →</button></div>` : ''}
  </div>`;
}

export function subjectFormulas(s) {
  const groups = s.groups || {};
  const gids = Object.keys(groups);
  return `
    <div class="subj-hero" style="--acc:${s.accent};padding:20px 24px">
      <div class="sh-l">
        <span class="sh-kicker">${esc(subjectKicker(s))}</span>
        <h2 style="margin:6px 0 6px;font-size:26px">${esc(s.name)} formula sheet</h2>
        <p>Every formula with what it says, <b>why</b> it is true, the trap that costs marks, and how the board phrases it.
        ${s.drills ? '“Practise” builds a fresh question on that formula — the numbers are new every time.' : ''}</p>
      </div>
      <div class="sh-r">${ring((s.formulas.reduce((a, f) => a + Math.min(1, (s.sheet ? s.sheet.get(f.id).clears : 0) / 3), 0)) / Math.max(1, s.formulas.length), s.accent, 80)}</div>
    </div>
    ${gids.map((gid) => {
      const list = s.formulas.filter((f) => f.group === gid);
      if (!list.length) return '';
      return `<div class="secbar"><span class="seckey" style="background:${s.accent}1f;color:${s.accent};border-color:${s.accent}55">${esc(String(groups[gid]).toUpperCase())}</span><span class="secline"></span></div>
        <div class="grid g2">${list.map((f) => formulaCard(s, f)).join('')}</div>`;
    }).join('')}
    ${s.formulas.some((f) => !gids.includes(f.group)) ? `<div class="grid g2">${s.formulas.filter((f) => !gids.includes(f.group)).map((f) => formulaCard(s, f)).join('')}</div>` : ''}`;
}

export function subjectMistakes(s) {
  const list = s.store.mistakes();
  return `
    <div class="subj-hero" style="--acc:${s.accent};padding:20px 24px">
      <div class="sh-l"><span class="sh-kicker">${esc(subjectKicker(s))}</span>
        <h2 style="margin:6px 0 6px;font-size:26px">${esc(s.name)} mistakes</h2>
        <p>${list.length ? `${list.length} questions have been missed at least once. Each one comes back until it is right twice in a row.` : 'Nothing here yet — miss a few and they will pile up here with the full working.'}</p>
      </div>
      <div class="sh-r">${ring(s.store.stats().mastery, s.accent, 80)}</div>
    </div>
    ${list.length ? `<div class="row" style="margin:6px 0 20px"><button class="btn primary" data-p="sub-fix" data-subject="${s.id}">Re-drill the first ${Math.min(list.length, 12)}</button></div>` : ''}
    <div class="grid g2">
      ${list.map((q) => `<div class="card" style="padding:16px">
        <div class="row" style="justify-content:space-between;margin-bottom:8px">
          <span class="chip bad">missed ${s.store.rec(q.id).wrong || 0}×</span><span class="chip">${esc(q.t)}</span>
        </div>
        <div style="font-size:13.5px;line-height:1.55">${esc(q.q)}</div>
        <details style="margin-top:10px"><summary style="cursor:pointer;font-size:12.5px;font-weight:700;color:${s.accent}">Full working</summary>
          <div style="font-size:13px;margin-top:8px;color:var(--muted);line-height:1.65">${esc(q.e || '')}${q.why ? `<div style="margin-top:6px"><b>The idea:</b> ${esc(q.why)}</div>` : ''}</div>
        </details>
      </div>`).join('')}
    </div>`;
}

/* ---------------- run screens, shared ---------------- */
export function runView(s, session) {
  if (session.i >= session.ids.length) {
    const p = session.ids.length ? session.right / session.ids.length : 0;
    // a generated drill's questions are not in the bank, so merge them in
    const byId = Object.fromEntries([...s.questions, ...(session.generated || [])].map((q) => [q.id, q]));
    return `
      <div class="qwrap" style="text-align:center;padding:30px 0">
        <div style="font-size:52px">${p === 1 ? '🏆' : p >= 0.7 ? '🎯' : '📚'}</div>
        <h1 style="font-size:34px">${session.right} / ${session.ids.length} correct</h1>
        <p>${p === 1 ? 'Flawless — that chapter is board-ready.' : p >= 0.7 ? 'Strong. The misses are queued to come back.' : 'Rough round, but now the engine knows exactly what to hit.'}</p>
        <div class="row" style="justify-content:center;margin-top:18px">
          ${session.mistakes.length ? `<button class="btn primary big" id="redo-miss">Re-drill the ${session.mistakes.length} I missed</button>` : ''}
          <button class="btn big" data-p="sub-go" data-to="${s.id}">${esc(s.name)} home</button>
          <button class="btn big ghost" id="again">Another round</button>
        </div>
        ${session.mistakes.length ? `<div style="text-align:left;max-width:680px;margin:34px auto 0">
          <h2>Missed items, with the full working</h2>
          ${session.mistakes.map((id) => {
            const q = byId[id] || (s.store.missedById && s.store.missedById(id)) || {};
            return `<div class="mistake"><div class="mnum">${esc(q.t || '')}</div><div>
              <div style="font-size:13.5px;color:var(--txt);line-height:1.55">${esc(q.q || '')}</div>
              <div style="font-size:12.8px;color:var(--good);margin-top:8px;line-height:1.65">✓ ${esc(q.e || q.a || '')}</div>
              ${q.why ? `<div style="font-size:12.4px;color:var(--muted);margin-top:6px">${esc(q.why)}</div>` : ''}
            </div></div>`;
          }).join('')}
        </div>` : ''}
      </div>`;
  }
  return `
    <div class="qwrap">
      <div class="hud">
        <button class="btn ghost" id="quit" style="padding:8px 12px;font-size:12.5px">← Exit</button>
        <span class="pill">${esc(session.meta.title)}</span>
        <span class="pill">✅ ${session.right}</span>
        <span style="flex:1"></span>
        <span class="mono dim-lock">${session.i + 1}/${session.ids.length}</span>
      </div>
      <div class="bar" style="margin-bottom:22px"><i style="width:${(session.i / session.ids.length) * 100}%"></i></div>
      <div id="qhost"></div>
    </div>`;
}

/**
 * Endless practice. There is no queue and no total: a fresh question is drawn
 * from the generators after every answer, so the only number that changes is
 * the score. This is the honest version of "practice till you get it".
 */
export function endlessView(s, session) {
  // the bar shows this session's accuracy — it moves with every single answer,
  // unlike a format count that only proves after a night's spacing
  const done = session.done || 0;
  const acc = done ? Math.round(((session.right || 0) / done) * 100) : 0;
  return `
    <div class="qwrap">
      <div class="hud">
        <button class="btn ghost" id="quit" style="padding:8px 12px;font-size:12.5px">← Exit</button>
        <span class="pill">${esc(session.title || 'Endless practice')}</span>
        <span class="pill">🎲 generated live</span>
        <span style="flex:1"></span>
        <span id="endless-hud"></span>
        <span class="mono dim-lock">∞</span>
      </div>
      <div class="bar" style="margin-bottom:22px" title="accuracy in this session"><i style="width:${acc}%"></i></div>
      <div id="qhost"></div>
      <p class="tiny" style="margin-top:14px">Every question here is written on the spot by the generator — the numbers change, the method does not. Answers are graded exactly like the bank questions, and each topic keeps its own mastery.</p>
    </div>`;
}
