// ============ the Grind: rank, streak, missions, records, medals ============
/**
 * One screen that answers "why should I open this again tonight?" without
 * pretending to be a game instead of a study tool. Every number on it is earned
 * by answering a real board question, so the fun and the marks pull the same way.
 */
import { esc, ring } from './components.js';
import { BRAND } from '../data/brand.js';
import { grindSummary, RANKS, XP } from '../engine/grind.js';

const card = (inner, extra = '') => `<div class="card" ${extra}>${inner}</div>`;
const num = (n) => Number(n || 0).toLocaleString('en-IN');

/** the headline strip that lives under the top bar on every screen */
export function grindHudHtml() {
  const s = grindSummary();
  const flame = s.streak >= 7 ? '🔥🔥' : s.streak >= 3 ? '🔥' : '✨';
  return `
    <div class="grind-hud" title="${esc(s.rank.name)} · ${num(s.xp)} XP">
      <span class="gh-rank">${s.rank.emoji} <b>${esc(s.rank.name)}</b> <span class="dim-lock">L${s.rank.level}</span></span>
      <span class="gh-bar"><i style="width:${Math.round(s.rank.pct * 100)}%"></i></span>
      <span class="gh-xp">${num(s.xp)} XP</span>
      <span class="gh-streak">${flame} ${s.streak}d</span>
      ${s.combo > 1 ? `<span class="gh-combo">x${s.combo} combo</span>` : ''}
    </div>`;
}

export function grindViewHtml({ subjectName = 'Chemistry' } = {}) {
  const s = grindSummary();
  const r = s.rank;
  const done = s.missions.filter((m) => m.done).length;
  const earned = s.medals.filter((m) => m.earned);
  const today = Math.round((s.todayXp / 400) * 100);

  return `
    <section class="subj-hero" style="--acc:#22d3ee">
      <div class="sh-l">
        <span class="sh-kicker">${esc(BRAND.name)} · the grind</span>
        <h1 style="font-size:32px">${r.emoji} ${esc(r.name)}</h1>
        <p>Everything here is bought with real board questions — no points for logging in, no streak you can fake. ${r.next
          ? `<b>${num(r.left)} XP</b> to <b>${esc(r.next.name)} ${r.next.emoji}</b>.`
          : 'You have climbed the whole ladder. All that is left is a clean paper.'}</p>
        <div class="row" style="margin-top:14px;flex-wrap:wrap">
          <button class="btn primary big" data-act="hero-drill">⚡ Keep grinding</button>
          <button class="btn big" data-nav="gauntlet">🔥 Gauntlet</button>
          <button class="btn ghost big" data-nav="board">📝 Sit a paper</button>
        </div>
      </div>
      <div class="sh-r" style="text-align:center">
        ${ring(r.pct, '#22d3ee', 112)}
        <div class="tiny" style="margin-top:8px">${num(r.into)} / ${num(r.span)} XP into this rank</div>
        <div class="tiny">${num(s.xp)} XP total · day ${s.streak}</div>
      </div>
    </section>

    <div class="grid g4" style="margin-top:18px">
      ${card(`<div class="tiny">Today</div><div style="font-size:26px;font-weight:800">${num(s.todayXp)}<span style="font-size:14px;color:var(--dim)"> XP</span></div><div class="tiny">${s.todayAnswers} answers</div>`)}
      ${card(`<div class="tiny">Streak</div><div style="font-size:26px;font-weight:800">${s.streak}<span style="font-size:14px;color:var(--dim)"> days</span></div><div class="tiny">best ${Math.max(s.streak, s.records.find((x) => x.key === 'bestStreak').value)}</div>`)}
      ${card(`<div class="tiny">Best combo</div><div style="font-size:26px;font-weight:800">x${s.bestCombo}</div><div class="tiny">correct in a row</div>`)}
      ${card(`<div class="tiny">Missions</div><div style="font-size:26px;font-weight:800">${done}/3</div><div class="tiny">today</div>`)}
    </div>

    <h2 style="margin-top:26px">Today's missions</h2>
    <p class="tiny">Three targets, reset at midnight, worth XP when you hit them. They are small on purpose — a grind needs something you can actually finish tonight.</p>
    <div class="grid g3">
      ${s.missions.map((m) => {
        const v = m.tally === 'todayAnswers' ? s.todayAnswers
          : m.tally === 'combo' ? s.bestCombo
          : m.tally === 'todayXp' ? s.todayXp : 0;
        const pct = Math.min(1, m.n ? v / m.n : 0);
        return card(`
          <div class="row" style="justify-content:space-between;gap:8px">
            <b style="font-size:13px">${esc(m.text)}</b>
            <span class="chip ${m.done ? 'good' : ''}">${m.done ? `✓ +${m.xp} XP` : `+${m.xp} XP`}</span>
          </div>
          <div class="bar" style="margin-top:10px"><i style="width:${Math.round(pct * 100)}%;background:${m.done ? 'var(--good)' : '#22d3ee'}"></i></div>
          <div class="tiny" style="margin-top:8px">${m.done ? 'done — that XP is already in your total' : `${num(Math.min(v, m.n))} / ${num(m.n)}`}</div>`);
      }).join('')}
    </div>

    <h2 style="margin-top:26px">Records worth beating</h2>
    <div class="grid g3">
      ${s.records.map((rec) => card(`
        <div class="tiny">${esc(rec.label)}</div>
        <div style="font-size:24px;font-weight:800">${num(rec.value)} <span style="font-size:13px;color:var(--dim)">${esc(rec.unit)}</span></div>
        <div class="tiny">${esc(rec.hint)}</div>`)).join('')}
    </div>

    <h2 style="margin-top:26px">Medals <span class="dim-lock" style="font-size:14px;font-weight:400">${earned.length}/${s.medals.length}</span></h2>
    <div class="medal-grid">
      ${s.medals.map((m) => `<div class="medal ${m.earned ? 'on' : ''}" title="${esc(m.hint)}">
        <div class="medal-e">${m.earned ? m.emoji : '🔒'}</div>
        <div class="medal-n">${esc(m.name)}</div>
        <div class="medal-h">${esc(m.hint)}</div>
      </div>`).join('')}
    </div>

    <h2 style="margin-top:26px">The ladder</h2>
    <p class="tiny">Each rank costs more XP than the last, so the first few arrive quickly and the top of the ladder is a real climb.</p>
    <div class="ladder">
      ${RANKS.map((rk, i) => {
        const now = i === r.index;
        const past = i < r.index;
        return `<div class="rung ${now ? 'now' : ''} ${past ? 'past' : ''}">
          <span class="rung-e">${rk.emoji}</span>
          <span class="rung-n">${esc(rk.name)}</span>
          <span class="rung-x">${num(rk.at)} XP</span>
          ${now ? '<span class="chip good">you</span>' : past ? '<span class="chip">cleared</span>' : ''}
        </div>`;
      }).join('')}
    </div>

    <h2 style="margin-top:26px">How XP is earned</h2>
    <div class="grid g4">
      ${[
        ['Every answer', XP.attempt, 'showing up counts'],
        ['A right answer', XP.correct, 'the main source'],
        ['First try', XP.correctFirstTry, 'bonus, on top'],
        ['A combo', `+${XP.comboStep}–${XP.comboCap}`, 'per answer in a run'],
        ['Finish a session', XP.sessionComplete, 'per sitting'],
        ['A board paper', XP.boardMark, 'sat to the end'],
        ['A clean paper', XP.cleanPaper, 'every mark kept'],
        ['Newly proven', XP.provenNew, 'right twice, no miss'],
      ].map(([label, xp, note]) => card(`<div class="tiny">${esc(label)}</div><div style="font-size:21px;font-weight:800;color:#22d3ee">+${xp}</div><div class="tiny">${esc(note)}</div>`)).join('')}
    </div>

    <p class="tiny" style="margin-top:22px">Last 14 days: ${s.history.length
      ? s.history.slice(0, 14).map((h) => `${h.day.slice(5)} · ${num(h.xp)} XP`).join('   ')
      : 'nothing logged yet — today is day one.'}</p>
    <div class="row" style="margin-top:18px">
      <button class="btn ghost" id="grind-reset">Reset the grind</button>
    </div>`;
}
