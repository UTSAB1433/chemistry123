// ============ the grind: XP, ranks, streaks, missions, medals ============
// The progression layer is the reason to open the app on an ordinary Tuesday,
// so it has to be honest: XP only from real work, a streak only from real days,
// missions only from real answers, and a scoreboard that never lags behind.
import { JSDOM } from 'jsdom';

const dom = new JSDOM('<!doctype html><html><body><div id="app"></div><div id="toast"></div></body></html>',
  { url: 'http://localhost/', pretendToBeVisual: true });
const { window } = dom;
window.scrollTo = () => {};
window.confirm = () => true;
window.requestAnimationFrame = (cb) => setTimeout(cb, 0);
if (!window.Element.prototype.animate) window.Element.prototype.animate = function () { return { onfinish: null }; };
if (!window.Element.prototype.checkVisibility) window.Element.prototype.checkVisibility = function () { return true; };
global.window = window;
global.document = window.document;
global.localStorage = window.localStorage;
global.confirm = window.confirm;
global.matchMedia = global.matchMedia || (() => ({ matches: false, addEventListener() {}, removeEventListener() {} }));
window.matchMedia = global.matchMedia;

const errors = [];
window.addEventListener('error', (e) => errors.push(e.message));
const log = (...a) => console.log(...a);
const A = (c, m) => { if (c) log('  ✓ ' + m); else { errors.push(m); log('  ✗ ' + m); } };

const G = await import('../src/engine/grind.js');

log('\n--- the rank ladder ---');
{
  A(G.RANKS.length >= 8, `${G.RANKS.length} ranks to climb`);
  A(G.RANKS[0].at === 0, 'the ladder starts at zero, so nobody begins below the first rank');
  const steps = G.RANKS.slice(1).map((r, i) => r.at - G.RANKS[i].at);
  A(steps.every((s, i) => i === 0 || s > steps[i - 1]), `each rank costs more than the one before (${steps.join(', ')})`);
  const r0 = G.rankFor(0);
  A(r0.level === 1 && r0.name === G.RANKS[0].name, 'zero XP is rank one');
  A(r0.pct === 0 && r0.left === G.RANKS[1].at, 'and it shows exactly what is left to the next rank');
  const mid = G.rankFor(650);
  A(mid.name === 'Sharp', `650 XP is Sharp (${mid.name})`);
  const top = G.rankFor(999999);
  A(top.level === G.RANKS.length && top.pct === 1, 'the top rank reads as complete, not as an endless bar');
}

log('\n--- XP is earned by work, and only by work ---');
{
  G.resetGrind();
  const before = G.grind.xp;
  A(before === 0, 'a fresh grind starts at zero');
  const wrong = G.awardAnswer({ ok: false });
  A(wrong.gains === G.XP.attempt, `a wrong answer still pays for showing up (${wrong.gains} XP)`);
  A(G.grind.combo === 0, 'and breaks the combo');
  const right = G.awardAnswer({ ok: true, firstTry: true });
  const want = G.XP.attempt + G.XP.correct + G.XP.correctFirstTry;
  A(right.gains === want, `a first-try correct answer pays ${want} XP (${right.gains})`);
  A(G.grind.combo === 1, 'the combo starts at one');
  // a combo has to grow and be worth something, but must not be farmable forever
  G.awardAnswer({ ok: true });
  const third = G.awardAnswer({ ok: true });
  A(third.combo === 3, `three in a row reads x3 (${third.combo})`);
  A(third.parts.some((p) => /combo/.test(p.label)), 'the combo bonus is named in the breakdown');
  let peak = 0;
  for (let i = 0; i < 40; i += 1) peak = Math.max(peak, G.awardAnswer({ ok: true }).gains);
  A(peak <= G.XP.attempt + G.XP.correct + G.XP.correctFirstTry + G.XP.comboCap,
    `the combo bonus is capped, so it cannot be farmed for unlimited XP (max ${peak})`);
  const broken = G.awardAnswer({ ok: false });
  A(broken.combo === 0 && !broken.parts.some((p) => /combo/.test(p.label)), 'one miss ends the combo and its bonus');
}

log('\n--- rank-ups are announced once, at the right moment ---');
{
  G.resetGrind();
  let ups = 0;
  let last = null;
  const off = G.onGrind((p) => { if (p.rankedUp) { ups += 1; last = p.rank; } });
  let guard = 0;
  while (G.grind.xp < G.RANKS[1].at && guard < 400) { G.awardAnswer({ ok: true, firstTry: true }); guard += 1; }
  off();
  A(ups >= 1, `crossing ${G.RANKS[1].at} XP announces a rank-up`);
  A(last && last.level === 2, `and names the new rank (${last ? last.name : '—'})`);
  A(G.rankFor(G.grind.xp).level === 2, 'the stored XP agrees with the rank shown');
}

log('\n--- the streak is a streak, not a counter ---');
{
  G.resetGrind();
  G.awardAnswer({ ok: true });
  A(G.grind.streak === 1, 'the first day of real work is day one, not day zero');
  // simulate yesterday having been worked and today not yet
  G.grind.day = '2020-01-01';
  G.grind.todayAnswers = 5;
  G.grind.todayXp = 60;
  G.grind.streak = 4;
  G.grind.missionsDay = '2020-01-01';
  G.rollDay();
  // yesterday WAS worked, but many days have passed since: the break is the gap
  A(G.grind.streak === 1, `a gap of more than one day resets the streak to a fresh day one (${G.grind.streak})`);
  A(G.grind.todayAnswers === 0 && G.grind.todayXp === 0, 'and today starts clean');
  A(G.grind.history.some((h) => h.day === '2020-01-01' && h.xp === 60), 'yesterday is kept in the history');
  // a day that WAS worked keeps the streak alive
  G.resetGrind();
  G.grind.day = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  G.grind.todayAnswers = 12;
  G.grind.todayXp = 150;
  G.grind.streak = 4;
  G.rollDay();
  A(G.grind.streak === 5, `working yesterday carries the streak on (${G.grind.streak})`);
  A(G.grind.bestStreak >= 5, 'and the best-ever streak remembers it');
}

log('\n--- missions: three a day, the same three all day ---');
{
  G.resetGrind();
  const m1 = G.ensureMissions();
  A(m1.length === 3, 'three missions, not more');
  const ids1 = m1.map((m) => m.id).join(',');
  const m2 = G.ensureMissions();
  A(m2.map((m) => m.id).join(',') === ids1, 'asking again gives the same set — a refresh does not re-roll work you have done');
  A(m1.every((m) => m.n > 0 && m.xp > 0), 'every mission has a target and a reward');
  // completing one must pay exactly once
  G.grind.todayAnswers = 999;
  const done = G.checkMissions();
  A(!!done, `a met mission completes (${done ? done.text : '—'})`);
  const xpAfter = G.grind.xp;
  G.checkMissions();
  A(G.grind.xp === xpAfter, 'and never pays twice');
}

log('\n--- records and medals tell the truth ---');
{
  G.resetGrind();
  const before = G.records({ chem: 100 });
  A(before.every((r) => r.value === 0), 'a fresh grind has no records to boast about');
  A(before.some((r) => r.key === 'provenCount' && r.unit === '/ 100'), 'the proven record is measured against the real bank size');
  A(G.medals().every((m) => !m.earned), 'and no medals are handed out for nothing');
  G.awardAnswer({ ok: true });
  const after = G.records();
  A(after.find((r) => r.key === 'bestCombo').value >= 1, 'a combo sets a record');
  G.grind.bestCombo = 5;
  G.grind.papers = 1;
  const earned = G.medals().filter((m) => m.earned).map((m) => m.id);
  A(earned.includes('combo-5'), `a x5 combo earns On a Roll (${earned.join(', ')})`);
  A(earned.includes('paper-1'), 'sitting a board paper earns In the Hall');
  A(!earned.includes('paper-clean'), 'but a clean paper is not given away for sitting one');
  G.refreshBadges();
  A(G.grind.badges.length === earned.length, 'the stored badge list matches what was earned');
}

log('\n--- the screen, in the browser ---');
{
  G.resetGrind();
  await import('../src/data/physics/gen/index.js');
  await import('../src/data/maths/gen/index.js');
  const { BANK } = await import('../src/data/bank.js');
  await import('../src/app.js');
  const wait = (ms = 30) => new Promise((r) => setTimeout(r, ms));
  await wait(90);
  const app = () => document.getElementById('app');
  const click = (el) => el && el.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
  const hud = () => (app().querySelector('.grind-hud') || {}).textContent?.replace(/\s+/g, ' ').trim() || '';

  A(!!app().querySelector('.grind-hud'), 'every screen carries the grind strip');
  A(/Rookie/.test(hud()), `it names your rank (${hud().slice(0, 30)})`);

  const nav = [...app().querySelectorAll('.navrow [data-nav]')].find((n) => n.dataset.nav === 'grind');
  A(!!nav, 'the top bar offers the Grind');
  click(nav);
  await wait(40);
  const t = app().querySelector('#view').textContent.replace(/\s+/g, ' ');
  A(/Rookie/.test(t) && /Rank|rank/.test(t), 'the grind screen renders the rank');
  A(app().querySelectorAll('.medal').length >= 8, `the medal case is shown (${app().querySelectorAll('.medal').length} medals)`);
  A(app().querySelectorAll('.rung').length === G.RANKS.length, 'the whole ladder is drawn');
  A(/Today's missions/.test(t), "today's missions are on it");
  A(app().querySelectorAll('.rung.now').length === 1, 'exactly one rung is marked "you"');
  A(app().querySelector('.medal.on') === null, 'nothing is lit up before it is earned');

  // a dead button would be worse than no button: it must start a drill
  click(app().querySelector('[data-act="hero-drill"]'));
  await wait(70);
  A(!!app().querySelector('.qtext'), 'the "keep grinding" button starts a real question');

  // answering must move the scoreboard straight away
  const xpBefore = G.grind.xp;
  const q = app().querySelector('.qtext');
  const found = BANK.find((x) => x.q === q.textContent);
  const num = app().querySelector('#num');
  if (num) { num.value = found ? String(found.a) : '1'; num.dispatchEvent(new window.Event('input')); }
  else if (found && found.type === 'mcq') {
    const opt = [...app().querySelectorAll('.opt')].find((b) => b.textContent.trim() === String(found.o[found.c]));
    if (opt) click(opt);
  } else {
    const txt = app().querySelector('#txt');
    if (txt) { txt.value = String(found && found.a); txt.dispatchEvent(new window.Event('input')); }
  }
  click(app().querySelector('#submit'));
  await wait(60);
  A(G.grind.xp > xpBefore, `answering pays XP (${xpBefore} → ${G.grind.xp})`);
  A(new RegExp(`${G.grind.xp} XP`).test(hud()), 'and the strip on screen shows the new total immediately, not one answer late');
  A(!!app().querySelector('.xp-pop'), 'a floating +XP is shown where the eye already is');
  A(/✨ 1d|🔥/.test(hud()), 'the streak is visible from the first day');
}

log(`\n=== errors: ${errors.length} ===`);
if (errors.length) { errors.forEach((e) => log('  · ' + e)); process.exit(1); }
log('GRIND OK — XP, ranks, streaks, missions and medals all earned, none given');

log('\n--- who the app is now ---');
{
  const { BRAND } = await import('../src/data/brand.js');
  A(BRAND.name !== 'AllChemist', `the app has its own name again (${BRAND.name})`);
  A(/AllChemist/.test(BRAND.chemCredit), 'the chemistry material is still credited to AllChemist');
  // the product name must not be the chemistry brand anywhere in the shell
  const shellText = document.querySelector('.topbar').textContent;
  A(shellText.includes(BRAND.name) || shellText.includes(BRAND.chemLabel),
    `the top bar identifies the app (${shellText.replace(/\s+/g, ' ').slice(0, 60)})`);
  // the rotating owner strip is gone: it was a black band across every question
  A(document.querySelectorAll('.wm-strip').length === 0, 'no owner strip runs across the middle of the screen');
  A(document.querySelectorAll('.wm-strips').length === 0, 'and its container is gone too');
}
