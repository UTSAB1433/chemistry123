// ============ Electrochemistry: formats incl. multi-step and reasoning ============
import { pick, nice, sci, num, txt, order} from './_helpers.js';

const RECIP = {
  'p-emf': [
    num('direct', () => {
      const cat = pick([0.80, 1.36, 0.34, 0.77, 1.51, -0.13]);
      const an = pick([-0.76, -0.44, -0.25, 0.34, -0.14, -0.40]);
      const E = cat - an;
      return { q: `E°(cathode couple) = ${cat} V and E°(anode couple) = ${an} V. Calculate the standard EMF of the cell (V).`, a: E, unit: 'V', steps: ['E°cell = E°(cathode) − E°(anode)', `E°cell = ${cat} − (${an}) = ${E.toFixed(2)} V`] };
    }),
    /* identify the anode/cathode from two couples */
    () => {
      const a = pick([0.80, 1.36, 0.34]), b = pick([-0.76, -0.44, -0.25]);
      const E = a - b;
      return { fmt: 'inverse', q: `A cell is built from the couples Cu²⁺/Cu (E° = ${b.toFixed(2)} V) and Ag⁺/Ag (E° = ${a.toFixed(2)} V). Write the cell EMF in volts, positive.`, a: E, unit: 'V', steps: ['The couple with the HIGHER E° is the cathode (reduction).', `E°cell = ${a} − (${b}) = ${E.toFixed(2)} V`] };
    },
    /* multi-step, but both steps are THIS sheet: two cells, two subtractions,
       then the difference between them */
    () => {
      const c1 = pick([0.80, 0.34, 1.36]), a1 = pick([-0.76, -0.44]);
      const c2 = pick([0.77, 1.51, -0.13]), a2 = pick([-0.25, -0.14, 0.34]);
      const E1 = c1 - a1, E2 = c2 - a2;
      const diff = Math.abs(E1 - E2);
      const big = E1 >= E2 ? 'the first' : 'the second';
      return {
        fmt: 'multi-step',
        q: `Cell A: E°(cathode) = ${c1} V, E°(anode) = ${a1} V. Cell B: E°(cathode) = ${c2} V, E°(anode) = ${a2} V. By how many volts is the stronger cell stronger? Two steps: one E°cell for each, then the difference.`,
        a: diff, unit: 'V', tol: Math.max(0.006, diff * 0.02),
        steps: [`Step 1 — E°cell(A) = ${c1} − (${a1}) = ${E1.toFixed(2)} V, E°cell(B) = ${c2} − (${a2}) = ${E2.toFixed(2)} V`, `Step 2 — difference = |${E1.toFixed(2)} − ${E2.toFixed(2)}|`, `= ${diff.toFixed(2)} V, and ${big} cell drives the reaction harder`],
        insight: 'The bigger E°cell is the stronger driving force: it is the one that would oxidise the other cell\u2019s reduced form.',
      };
    },
    /* feasibility reasoning */
    () => {
      const cases = [
        { r: 'Zn + Cu²⁺', e: 0.76 + 0.34, s: 'feasible' },
        { r: 'Cu + Zn²⁺', e: 0.34 - 0.76, s: 'not feasible' },
        { r: 'Fe + Sn²⁺', e: 0.44 - 0.14, s: 'feasible' },
        { r: 'Ag + Zn²⁺', e: 0.80 - 0.76 - 0.44, s: 'not feasible' },
      ];
      const c = pick(cases);
      return { fmt: 'reasoning', q: `Is the reaction ${c.r} spontaneous under standard conditions? Answer feasible or not feasible.`, a: c.s, steps: [`E°cell would be ${c.e.toFixed(2)} V.`, c.e > 0 ? 'Positive E° means ΔG° is negative, so the reaction proceeds.' : 'Negative E° means ΔG° is positive, so it does not proceed.'], check: (v) => { const t = String(v).toLowerCase().replace(/[^a-z ]/g, ' ').replace(/\s+/g, ' ').trim(); const no = /\b(not|no|non|infeasible|impossible|never)\b/.test(t); const yes = /\b(feasible|yes|spontaneous|spontaneously|proceeds|possible|goes)\b/.test(t); return c.s === 'feasible' ? yes && !no : no || /\binfeasible\b/.test(t); } };
    },
  ],

  'p-nernst': [
    num('direct', () => {
      const n = pick([1, 2, 3]), Q = pick([0.01, 0.1, 0.5, 2, 10, 100]), E0 = pick([1.10, 0.46, 0.76, 1.20]);
      const E = E0 - (0.0591 / n) * Math.log10(Q);
      return { q: `For a cell with E° = ${E0} V and n = ${n}, the reaction quotient is Q = ${Q}. Calculate E at 298 K in volts.`, a: E, unit: 'V', tol: 0.015, steps: ['E = E° − (0.0591/n) log Q', `E = ${E0} − (0.0591/${n}) × log(${Q})`, `E = ${E0} − ${((0.0591 / n) * Math.log10(Q)).toFixed(4)} = ${E.toFixed(4)} V`] };
    }),
    /* concentration cell */
    () => {
      const n = pick([1, 2]), c1 = pick([0.01, 0.1, 0.5]), c2 = pick([1, 5, 10]);
      const E = (0.0591 / n) * Math.log10(c2 / c1);
      return { fmt: 'multi-step', q: `A concentration cell has the same electrode on both sides, with ${c1} M on one side and ${c2} M on the other (n = ${n}). Find E in volts. E° = 0 for this cell.`, a: E, unit: 'V', tol: 0.01, steps: ['For a concentration cell E° = 0, so E = −(0.0591/n) log([dilute]/[conc])', `E = (0.0591/${n}) log(${c2}/${c1})`, `E = ${E.toFixed(4)} V`] };
    },
    /* solve for the quotient */
    () => {
      const n = pick([2, 3]), E0 = 1.10, E = nice(1.05, 1.14, 0.005);
      const Q = Math.pow(10, ((E0 - E) * n) / 0.0591);
      return { fmt: 'inverse', q: `A cell with E° = ${E0} V and n = ${n} has an EMF of ${E.toFixed(3)} V at 298 K. Find the reaction quotient Q.`, a: Q, steps: ['E = E° − (0.0591/n) log Q  ⇒  log Q = (E° − E)·n/0.0591', `log Q = (${E0} − ${E.toFixed(3)}) × ${n}/0.0591 = ${Math.log10(Q).toFixed(2)}`, `Q = ${sci(Q)}`] };
    },
    /* pH from a hydrogen electrode, multi-step */
    () => {
      const pH = pick([1, 2, 3, 4, 5, 6]);
      const E = -(0.0591) * pH;
      return {
        fmt: 'multi-step',
        q: `A hydrogen electrode is coupled to SHE and gives a cell EMF of ${E.toFixed(3)} V. What is the pH of the hydrogen-electrode compartment?`,
        a: pH,
        alsoEq: 'E = −0.0591 × pH   (hydrogen electrode against SHE at 298 K)',
        steps: ['For a hydrogen electrode vs SHE at 298 K: E = −0.0591 × pH', `pH = ${Math.abs(E).toFixed(3)}/0.0591 = ${pH.toFixed(1)}`, `pH ≈ ${pH}`],
        insight: 'Every decade of H⁺ concentration moves this EMF by 0.0591 V, so the pH is just the voltage divided by 0.0591.',
      };
    },
  ],

  'p-dg': [
    /* Two relations in one question — and both are THIS sheet's relations, so
       they belong here rather than under “Standard EMF of a cell”. A question
       filed under the wrong formula is answered under the wrong heading, and
       no amount of extra hinting on the card can fix that. */
    () => {
      const cat = pick([0.80, 1.36, 0.34]), an = pick([-0.76, -0.44, -0.25]);
      const E = cat - an, n = pick([2, 2, 3, 6]);
      const dG = -n * 96500 * E;
      return {
        fmt: 'multi-step',
        q: `A cell has E°(cathode) = ${cat} V and E°(anode) = ${an} V, with n = ${n} electrons. Find ΔG° in kJ mol⁻¹ (F = 96500). Two steps: find E°cell, then apply ΔG° = −nFE°.`,
        a: dG / 1000, unit: 'kJ mol⁻¹',
        steps: [`Step 1 — EMF: E°cell = ${cat} − (${an}) = ${E.toFixed(2)} V`, `Step 2 — ΔG° = −nFE° = −${n} × 96500 × ${E.toFixed(2)}`, `ΔG° = ${(dG / 1000).toFixed(1)} kJ mol⁻¹`],
        insight: 'A spontaneous cell has a POSITIVE E°cell and therefore a NEGATIVE ΔG°. The two signs are always opposite — that is a free check on your answer.',
        trap: `E°(anode) = ${an} V is already negative, so E°cell = ${cat} − (${an}) = ${E.toFixed(2)} V, not ${(cat + an).toFixed(2)} V.`,
      };
    },
    num('direct', () => {
      const n = pick([1, 2, 3]), E = pick([0.46, 0.80, 1.10, 1.36, 0.34]);
      const dG = -n * 96500 * E / 1000;
      return { q: `A cell has E°cell = ${E} V with n = ${n}. Calculate ΔG° in kJ mol⁻¹ (F = 96500).`, a: dG, unit: 'kJ mol⁻¹', tol: 3, steps: ['ΔG° = −nFE°', `ΔG° = −${n} × 96500 × ${E}`, `ΔG° = ${dG.toFixed(1)} kJ mol⁻¹`] };
    }),
    /* back out n from deltaG */
    () => {
      const n = pick([1, 2, 3]); const E = pick([0.5, 0.8, 1.1]);
      const dG = -n * 96500 * E;
      return { fmt: 'inverse', q: `A cell reaction has ΔG° = ${(dG / 1000).toFixed(1)} kJ mol⁻¹ and E°cell = ${E} V. How many electrons (n) are transferred?`, a: n, steps: ['ΔG° = −nFE° ⇒ n = −ΔG°/(FE°)', `n = ${(-dG).toFixed(0)}/(96500 × ${E}) = ${n}`, `n = ${n}`] };
    },
    /* sign reasoning */
    () => {
      return { fmt: 'reasoning', q: `A cell has a NEGATIVE E°cell. Is ΔG° positive or negative, and is the cell reaction spontaneous? Answer "positive, not spontaneous" or "negative, spontaneous".`, a: 'positive, not spontaneous', steps: ['ΔG° = −nFE°. A negative E° gives a POSITIVE ΔG°.', 'A positive ΔG° means the reaction is not spontaneous as written.'], check: (v) => /positive/i.test(String(v)) && /not/i.test(String(v)) };
    },
  ],

  'p-kc': [
    num('direct', () => {
      const n = pick([1, 2, 3]), E = pick([0.29, 0.46, 1.10, 0.59, 0.80]);
      const logK = (n * E) / 0.0591;
      return { q: `For a cell with E°cell = ${E} V and n = ${n} at 298 K, calculate log K꜀ to 2 d.p.`, a: logK, tol: 0.05, steps: ['log K꜀ = nE°cell/0.0591', `log K꜀ = (${n} × ${E})/0.0591 = ${logK.toFixed(2)}`, `K꜀ ≈ ${sci(Math.pow(10, logK))}`] };
    }),
    /* K from logK */
    () => {
      // keep log K in a range a student can actually write: 0.5 to 5
      const n = pick([1, 2]), logK = nice(0.5, 5, 0.5);
      const K = Math.pow(10, logK);
      const E = (logK * 0.0591) / n;
      return { fmt: 'inverse', q: `A cell with n = ${n} and E°cell = ${E.toFixed(3)} V operates at 298 K. Calculate K꜀ (answer as a number in scientific notation, e.g. 1e12; a factor of ten out is accepted).`, a: K, steps: ['log K꜀ = nE°/0.0591', `log K꜀ = (${n} × ${E.toFixed(3)})/0.0591 = ${logK.toFixed(2)}`, `K꜀ = 10^${logK.toFixed(2)} = ${sci(K)}`], tol: K * 0.3 };
    },
    txt('reasoning', 'If E°cell is large and positive, is K꜀ greater than 1 or less than 1?', 'greater than 1', ['log K꜀ = nE°/0.0591, so a positive E° gives a positive log K.', 'Positive log K means K > 1 — products are favoured.'], /greater|>|more than 1|above 1/i),
  ],

  'p-faraday1': [
    num('direct', () => {
      const M = pick([63.5, 108, 27, 56, 65]), n = pick([1, 2, 3]), I = nice(0.5, 5, 0.5), t = pick([600, 1200, 1800, 3600]);
      const W = (M / (n * 96500)) * I * t;
      return { q: `A current of ${I} A flows for ${t} s through a solution of a metal of molar mass ${M} g mol⁻¹ deposited with n = ${n}. Find the mass deposited (g). F = 96500.`, a: W, unit: 'g', tol: 0.02, steps: [`moles of electrons = ${I} × ${t}/96500 = ${((I * t) / 96500).toFixed(5)}`, `moles of metal = that/${n}`, `W = (${M}/${n}) × ${I} × ${t}/96500 = ${W.toFixed(4)} g`] };
    }),
    /* time needed */
    () => {
      const M = pick([63.5, 108, 27]), n = pick([1, 2]), W = nice(0.5, 5, 0.1), I = nice(1, 5, 0.5);
      const t = (W * n * 96500) / (M * I);
      return { fmt: 'inverse', q: `How many seconds does a current of ${I} A need to deposit ${W} g of a metal of molar mass ${M} with n = ${n}? F = 96500.`, a: t, unit: 's', tol: 2, steps: ['W = (M/nF)·I·t ⇒ t = W·n·F/(M·I)', `t = ${W} × ${n} × 96500/(${M} × ${I})`, `t = ${t.toFixed(0)} s`] };
    },
    /* multi-step: charge then moles then mass */
    () => {
      const I = nice(1, 4, 0.5), t = pick([965, 1930, 2895]);
      const Q = I * t;
      const nAg = Q / 96500;
      const m = nAg * 108;
      return { fmt: 'multi-step', q: `A current of ${I} A passes through AgNO₃ solution for ${t} s. How many grams of silver are deposited? (Ag = 108, F = 96500.) Three steps: charge, moles of electrons, mass.`, a: m, unit: 'g', tol: 0.02, steps: [`Q = I·t = ${I} × ${t} = ${Q.toFixed(0)} C`, `moles of e⁻ = Q/F = ${nAg.toFixed(4)}; Ag⁺ + e⁻ → Ag so moles of Ag = ${nAg.toFixed(4)}`, `mass = ${nAg.toFixed(4)} × 108 = ${m.toFixed(3)} g`] };
    },
  ],

  'p-faraday2': [
    num('direct', () => {
      const E1 = pick([9, 12, 20, 31.8, 108]), E2 = pick([16, 32.5, 56, 63.5]);
      const W1 = nice(0.5, 5, 0.1);
      const W2 = (W1 * E2) / E1;
      return { q: `The same quantity of electricity deposits ${W1} g of metal A (equivalent mass ${E1}) in one cell. Find the mass of metal B (equivalent mass ${E2}) deposited in the second cell.`, a: W2, unit: 'g', tol: 0.02, steps: ['W₁/W₂ = E₁/E₂ ⇒ W₂ = W₁E₂/E₁', `W₂ = ${W1} × ${E2}/${E1} = ${W2.toFixed(3)} g`] };
    }),
    /* equivalent mass from masses */
    () => {
      const E1 = pick([9, 12, 20]), E2 = pick([32.5, 56, 63.5]), W1 = nice(0.5, 3, 0.1);
      const W2 = (W1 * E2) / E1;
      return { fmt: 'inverse', q: `The same charge deposits ${W1} g of an element of equivalent mass ${E1} and ${W2.toFixed(2)} g of a second element. What is the equivalent mass of the second element?`, a: E2, steps: ['W₁/W₂ = E₁/E₂ ⇒ E₂ = E₁W₂/W₁', `E₂ = ${E1} × ${W2.toFixed(2)}/${W1}`, `E₂ = ${E2}`] };
    },
    txt('reasoning', 'Two cells in series carry the same current. Do they receive the same number of moles of electrons, or the same mass of deposit? Answer moles or mass.', 'moles', ['Cells in series carry identical charge, hence identical moles of electrons.', 'The MASS differs because each metal has a different equivalent mass.'], /mole|electrons/i),
  ],

  'p-gas': [
    num('direct', () => {
      const n = pick([1, 2]), I = nice(1, 10, 0.5), t = pick([965, 1930, 4825]);
      const moles = (I * t) / (n * 96500);
      const V = moles * 22.4;
      return { q: `Electrolysis passes ${I} A for ${t} s; the gas evolved needs n = ${n} electrons per molecule. Find the volume of gas at STP (L). F = 96500, molar volume = 22.4 L.`, a: V, unit: 'L', tol: 0.02, steps: [`moles of gas = I·t/(nF) = ${I} × ${t}/(${n} × 96500) = ${moles.toFixed(5)}`, `V = ${moles.toFixed(5)} × 22.4 = ${V.toFixed(3)} L`] };
    }),
    /* hydrogen from acidified water */
    () => {
      const I = nice(1, 8, 0.5), t = pick([600, 1200, 3600]);
      const molH2 = (I * t) / (2 * 96500);
      const V = molH2 * 22.4;
      return { fmt: 'multi-step', q: `A current of ${I} A passes through acidified water for ${t} s. What volume of hydrogen (at STP) is collected at the cathode? (2H⁺ + 2e⁻ → H₂, F = 96500, Vm = 22.4 L.)`, a: V, unit: 'L', tol: 0.02, steps: [`moles of e⁻ = ${I} × ${t}/96500 = ${((I * t) / 96500).toFixed(5)}`, `moles of H₂ = half of that (2 e⁻ per H₂) = ${molH2.toFixed(5)}`, `V = ${molH2.toFixed(5)} × 22.4 = ${V.toFixed(3)} L`] };
    },
    order('compare', 'Two gases A and B effuse through the same hole. Order them by rate of effusion, faster first: B (M = 44), A (M = 16).', ['A', 'B'], 'Rate ∝ 1/√M, so the lighter gas A effuses faster.'),
    txt('reasoning', 'Graham’s law says rate ∝ 1/√M. If gas A is four times as dense as gas B, how many times faster does B effuse? Give a number.', '2', ['r_B/r_A = √(M_A/M_B) = √4 = 2.', 'B effuses twice as fast.'], /^2\b|two/),
],

  'p-cond': [
    num('direct', () => {
      const Rr = pick([25, 50, 100, 150]), kappa = pick([0.0124, 0.0248, 0.0496]);
      const cell = kappa * Rr;
      return { q: `A conductivity cell filled with 0.1 M KCl has resistance ${Rr} Ω. The conductivity κ is ${kappa} S cm⁻¹. Find the cell constant (cm⁻¹).`, a: cell, unit: 'cm⁻¹', tol: 0.05, steps: ['cell constant = κ × R', `${kappa} × ${Rr} = ${cell.toFixed(3)} cm⁻¹`] };
    }),
    /* conductivity from resistance and cell constant */
    () => {
      const cell = pick([0.5, 1.0, 1.25, 2.0]), Rr = pick([50, 100, 200]);
      const kappa = cell / Rr;
      return { fmt: 'inverse', q: `A cell of constant ${cell} cm⁻¹ contains a solution of resistance ${Rr} Ω. Find the conductivity κ in S cm⁻¹.`, a: kappa, unit: 'S cm⁻¹', steps: ['κ = (1/R) × (l/A) = cell constant / R', `κ = ${cell}/${Rr} = ${kappa.toFixed(5)} S cm⁻¹`] };
    },
    /* conductance */
    () => {
      const Rr = pick([20, 40, 80, 160]);
      return { fmt: 'direct', q: `The resistance of a solution column is ${Rr} Ω. What is its conductance G in siemens?`, a: 1 / Rr, unit: 'S', steps: ['G = 1/R', `G = 1/${Rr} = ${(1 / Rr).toFixed(5)} S`] };
    },
    num('multi-step', () => {
      const l = pick([0.02, 0.025, 0.05]), A = pick([1e-4, 2e-4, 5e-4]), kappa = pick([1.2e-3, 2.5e-3, 3.6e-3]);
      const G = kappa * A / l;
      const Rr = 1 / G;
      return { q: 'A conductance cell has plates of area ' + sci(A) + ' m² separated by ' + l + ' m and is filled with a solution of conductivity ' + sci(kappa) + ' S m⁻¹. Find the cell constant, then the resistance measured (Ω).', a: Rr, unit: 'Ω', steps: ['Cell constant G* = l/A = ' + (l / A).toFixed(1) + ' m⁻¹', 'κ = G* / R ⇒ R = G*/κ', 'R = ' + Rr.toFixed(0) + ' Ω'] };
    }),
    txt('reasoning', 'What are the SI units of conductivity (κ) and of molar conductivity (Λm)?', 'S m', ['κ is in S m⁻¹; Λm is in S m² mol⁻¹.', 'The two differ by a factor of 1000 when you work in cm.'], /s ?m.*mol|s m-1/i),
],

  'p-lambda': [
    num('direct', () => {
      const kappa = pick([0.0012, 0.0033, 0.0115, 0.0248]), M = pick([0.01, 0.02, 0.05, 0.1]);
      const L = (1000 * kappa) / M;
      return { q: `A solution of concentration ${M} mol L⁻¹ has conductivity κ = ${kappa} S cm⁻¹. Find its molar conductivity (S cm² mol⁻¹).`, a: L, unit: 'S cm² mol⁻¹', tol: 1, steps: ['Λm = 1000κ/M', `Λm = 1000 × ${kappa}/${M} = ${L.toFixed(1)}`] };
    }),
    /* back out concentration */
    () => {
      const kappa = pick([0.0024, 0.0048, 0.012]), L = pick([120, 240, 480]);
      const M = (1000 * kappa) / L;
      return { fmt: 'inverse', q: `A solution has κ = ${kappa} S cm⁻¹ and molar conductivity ${L} S cm² mol⁻¹. Find its concentration in mol L⁻¹.`, a: M, steps: ['M = 1000κ/Λm', `M = 1000 × ${kappa}/${L} = ${M.toFixed(4)} mol L⁻¹`] };
    },
    /* multi-step: conductivity of a dilution */
    () => {
      const Lm = pick([120, 240, 300]), C = pick([0.01, 0.05, 0.1]);
      const kappa = (Lm * C) / 1000;
      return { fmt: 'multi-step', q: `A ${C} M solution shows molar conductivity ${Lm} S cm² mol⁻¹. What is its conductivity κ in S cm⁻¹? (Rearrange the same formula, then sanity-check the size.)`, a: kappa, unit: 'S cm⁻¹', steps: ['Λm = 1000κ/M ⇒ κ = Λm·M/1000', `κ = ${Lm} × ${C}/1000 = ${kappa.toFixed(5)} S cm⁻¹`, 'A conductivity of a few millisiemens per cm is typical for such a solution.'] };
    },
  ],

  'p-kohlrausch': [
    num('direct', () => {
      const na = pick([50.1, 73.5, 127.3]), nb = pick([76.3, 68.0, 59.5]);
      return { q: `The limiting ionic conductivities are λ°(cation) = ${na} and λ°(anion) = ${nb} S cm² mol⁻¹. Find Λ°m of the 1:1 electrolyte.`, a: na + nb, unit: 'S cm² mol⁻¹', tol: 0.5, steps: ['Λ°m = ν₊λ°₊ + ν₋λ°₋ (ν = 1 each for a 1:1 salt)', `${na} + ${nb} = ${(na + nb).toFixed(1)}`] };
    }),
    /* weak acid from its salt and water conductivities */
    () => {
      const HCl = pick([426.2, 425.0]), NaAc = pick([91.0, 92.4]), NaCl = pick([126.5, 128.1]);
      const HAc = HCl + NaAc - NaCl;
      return { fmt: 'multi-step', q: `Given Λ°(HCl) = ${HCl}, Λ°(NaAc) = ${NaAc} and Λ°(NaCl) = ${NaCl} S cm² mol⁻¹, calculate Λ°(CH₃COOH). This is the classic Kohlrausch combination — two steps of substitution.`, a: HAc, unit: 'S cm² mol⁻¹', tol: 1, steps: ['Λ°(HAc) = λ°(H⁺) + λ°(Ac⁻)', 'λ°(H⁺) = Λ°(HCl) − λ°(Cl⁻) and λ°(Ac⁻) = Λ°(NaAc) − λ°(Na⁺)', `so Λ°(HAc) = Λ°(HCl) + Λ°(NaAc) − Λ°(NaCl) = ${HCl} + ${NaAc} − ${NaCl}`, `= ${HAc.toFixed(1)} S cm² mol⁻¹`] };
    },
    txt('reasoning', 'Why can Kohlrausch’s law give Λ°m for a weak electrolyte, even though its Λm curve cannot be extrapolated to zero concentration?', 'independent', ['At infinite dilution every ion migrates independently of the others.', 'So Λ°m is simply the sum of the limiting ionic conductivities, each measurable from a strong electrolyte.'], /independent|sum of|addit|limiting ionic/i),
  ],

  'p-alpha': [
    num('direct', () => {
      const L = pick([12.0, 24.6, 49.2]), L0 = pick([390, 402, 426.2]);
      const al = L / L0;
      return { q: `For a weak electrolyte, Λm = ${L} and Λ°m = ${L0} S cm² mol⁻¹. Find the degree of dissociation α (3 d.p.).`, a: al, steps: ['α = Λm/Λ°m', `${L}/${L0} = ${al.toFixed(4)}`] };
    }),
    /* Ka from alpha and C — multi-step */
    () => {
      const C = pick([0.01, 0.05, 0.1]), al = pick([0.02, 0.05, 0.1]);
      const Ka = (C * al * al) / (1 - al);
      return { fmt: 'multi-step', q: `A weak acid of concentration ${C} M is ${(al * 100).toFixed(0)} % dissociated. Calculate its dissociation constant Kₐ. Two steps: square α, then apply Kₐ = Cα²/(1−α).`, a: Ka, steps: ['Kₐ = Cα²/(1 − α)', `α² = ${(al * al).toFixed(6)}`, `Kₐ = ${C} × ${(al * al).toFixed(6)}/(1 − ${al}) = ${Ka.toExponential(2)}`] };
    },
    /* L from alpha */
    () => {
      const L0 = pick([390, 400, 426]), al = pick([0.02, 0.04, 0.08]);
      return { fmt: 'inverse', q: `A weak electrolyte of Λ°m = ${L0} S cm² mol⁻¹ is ${(al * 100).toFixed(0)} % dissociated. What is its Λm?`, a: L0 * al, unit: 'S cm² mol⁻¹', tol: 0.3, steps: ['α = Λm/Λ°m ⇒ Λm = αΛ°m', `${al} × ${L0} = ${(L0 * al).toFixed(2)}`] };
    },
  ],

  'p-rate': [
    num('direct', () => {
      const a = pick([1, 2]), b = pick([1, 2, 3]), delta = nice(0.01, 0.10, 0.01);
      const rate = delta / (a * 10);
      // a rate is positive: “[A] falls by” already carries the minus sign
      return { q: `For ${a}A → ${b}B, [A] falls by ${delta} mol L⁻¹ in 10 s. Find the unique rate of reaction (mol L⁻¹ s⁻¹).`, a: rate, unit: 'mol L⁻¹ s⁻¹', tol: rate * 0.02, insight: 'A rate of reaction is always positive — the minus in the definition is used up by the words “[A] falls by”.', steps: ['rate = +(1/a)·Δ[A]/Δt (positive: the fall in concentration over the time)', `= (1/${a}) × ${delta}/10`, `= ${rate.toFixed(5)} mol L⁻¹ s⁻¹`] };
    }),
    /* disappearance rate of a product given rate */
    () => {
      // nice() rounding could produce a rate of ZERO, and a reaction with a rate
      // of exactly nothing is not a question — draw from exact steps instead
      const rate = pick([0.001, 0.002, 0.003, 0.004, 0.005, 0.006, 0.008]), coeff = pick([2, 3, 4]);
      return { fmt: 'inverse', q: `The unique rate of the reaction is ${rate} mol L⁻¹ s⁻¹. For the reaction 2A → ${coeff}C, at what rate is C formed (mol L⁻¹ s⁻¹)?`, a: rate * coeff, unit: 'mol L⁻¹ s⁻¹', tol: rate * coeff * 0.02, steps: ['d[C]/dt = coefficient × rate (formation is positive)', `${coeff} × ${rate}`, `= ${(rate * coeff).toFixed(4)} mol L⁻¹ s⁻¹`] };
    },
    /* multi-step: average rate from two concentrations */
    () => {
      const c1 = nice(0.5, 1.5, 0.1), c2 = nice(0.1, 0.4, 0.05), t = pick([20, 40, 50]);
      const rate = (c1 - c2) / t;
      return { fmt: 'multi-step', q: `[A] is ${c1} M at t = 0 and ${c2} M at t = ${t} s (no coefficients in the equation). Calculate the average rate of disappearance of A.`, a: rate, unit: 'mol L⁻¹ s⁻¹', tol: rate * 0.02, insight: 'A rate of disappearance is reported as a positive number: the concentration fell, and the rate is the size of that fall per second.', steps: [`Δ[A] = ${c2} − ${c1} = ${(c2 - c1).toFixed(2)} M`, `rate = −Δ[A]/Δt = ${(c1 - c2).toFixed(2)}/${t}`, `= ${rate.toFixed(5)} mol L⁻¹ s⁻¹`] };
    },
    txt('reasoning', 'In the reaction N₂ + 3H₂ → 2NH₃, the rate of disappearance of H₂ is how many times the unique rate? Answer with a number.', '3', ['H₂ has a stoichiometric coefficient of 3.', 'rate of disappearance of H₂ = 3 × the unique rate.'], /^3$|three/i),
  ],

  'p-order': [
    num('direct', () => {
      const n = pick([0, 1, 2]);
      return { q: `A reaction is order ${n} in A. The exponent on (mol L⁻¹) in the units of k is 1 − n. Give that exponent.`, a: 1 - n, steps: ['units of k = mol¹⁻ⁿ Lⁿ⁻¹ s⁻¹', `n = ${n} gives the exponent ${1 - n}`] };
    }),
    /* identify order from units */
    () => {
      const opts = [
        { u: 's⁻¹', n: 1 }, { u: 'mol L⁻¹ s⁻¹', n: 0 }, { u: 'L mol⁻¹ s⁻¹', n: 2 }, { u: 'mol⁻² L² s⁻¹', n: 3 },
      ];
      const c = pick(opts);
      return { fmt: 'inverse', q: `The rate constant of a reaction has units ${c.u}. What is the order of the reaction?`, a: c.n, steps: ['units of k = mol¹⁻ⁿ Lⁿ⁻¹ s⁻¹', `Comparing with ${c.u} gives n = ${c.n}`] };
    },
    /* multi-step: order from two runs */
    () => {
      const ord = pick([1, 2]);
      const c1 = 0.1, c2 = pick([0.2, 0.3, 0.4]);
      const ratio = Math.pow(c2 / c1, ord);
      return { fmt: 'multi-step', q: `Doubling is not given here: [A] changes from ${c1} M to ${c2} M and the rate goes up by a factor of ${ratio.toFixed(2)}. What is the order with respect to A?`, a: ord, steps: ['rate ratio = ([A]₂/[A]₁)ⁿ', `${ratio.toFixed(2)} = (${c2}/${c1})ⁿ`, `n = ${ord}`] };
    },
  ],

  'p-zero': [
    num('direct', () => {
      const k = nice(0.005, 0.05, 0.005), A0 = pick([0.2, 0.4, 0.5, 1.0]);
      return { q: `A zero-order reaction has k = ${k} mol L⁻¹ s⁻¹ and [A]₀ = ${A0} M. Find the half-life (s).`, a: A0 / (2 * k), unit: 's', tol: 0.5, steps: ['t½ = [A]₀/2k', `${A0}/(2 × ${k}) = ${(A0 / (2 * k)).toFixed(2)} s`] };
    }),
    /* time for a fraction */
    () => {
      const k = nice(0.01, 0.05, 0.005), A0 = pick([0.2, 0.5, 1.0]), frac = pick([0.25, 0.5, 0.75]);
      const t = (frac * A0) / k;
      return { fmt: 'inverse', q: `A zero-order reaction has k = ${k} mol L⁻¹ s⁻¹ and [A]₀ = ${A0} M. How long until ${frac * 100} % has reacted (s)?`, a: t, unit: 's', tol: 0.5, steps: ['[A] = [A]₀ − kt, and the amount reacted is ${frac} × [A]₀', `t = ${(frac * A0).toFixed(3)}/${k}`, `t = ${t.toFixed(1)} s`] };
    },
    /* concentration left */
    () => {
      const k = nice(0.01, 0.04, 0.005), A0 = pick([0.4, 0.5, 1.0]), t = pick([5, 10, 20]);
      return { fmt: 'inverse', q: `A zero-order reaction has k = ${k} mol L⁻¹ s⁻¹ and [A]₀ = ${A0} M. What is [A] after ${t} s?`, a: Math.max(0, A0 - k * t), unit: 'M', tol: 0.005, steps: ['[A] = [A]₀ − kt', `${A0} − ${k} × ${t} = ${(A0 - k * t).toFixed(3)} M`] };
    },
    order('compare', 'Two first-order reactions have half-lives 10 s and 40 s. Order them by rate constant, larger first: the 10 s one, the 40 s one.', ['the 10 s one', 'the 40 s one'], 'k = 0.693/t½, so a shorter half-life means a larger rate constant.'),
    txt('reasoning', 'A zero-order reaction has k = 0.02 mol L⁻¹ s⁻¹ and starts at 0.10 M. How many seconds until it is completely finished?', '5', ['t = [A]₀/k = 0.10/0.02 = 5 s.', 'A zero-order reaction runs out of reactant at a fixed time.'], /^5\b|five/),
],

  'p-first': [
    num('direct', () => {
      const k = pick([0.00693, 0.01386, 0.0693, 0.0069]);
      const t = k > 0.05 ? 30 : k > 0.01 ? 50 : 100;
      const left = 100 * Math.exp(-k * t);
      return { q: `A first-order reaction has k = ${k} s⁻¹. What percentage of the reactant remains after ${t} s? (%)`, a: left, unit: '%', tol: 0.6, steps: ['[A]/[A]₀ = e^(−kt)', `e^(−${k} × ${t}) = ${(left / 100).toFixed(4)}`, `${left.toFixed(2)} % remains`] };
    }),
    /* half-life then time for 1/8 — multi-step */
    () => {
      const t12 = pick([10, 20, 30, 60]), halves = pick([2, 3, 4]);
      return { fmt: 'multi-step', q: `A first-order reaction has a half-life of ${t12} min. How many minutes until only 1/${Math.pow(2, halves)} of the reactant remains?`, a: t12 * halves, unit: 'min', steps: [`1/${Math.pow(2, halves)} means ${halves} half-lives`, `${halves} × ${t12} = ${t12 * halves} min`] };
    },
    /* find k from t1/2 */
    () => {
      const t12 = pick([15, 30, 45, 90]);
      return { fmt: 'inverse', q: `The half-life of a first-order reaction is ${t12} s. Find the rate constant k in s⁻¹.`, a: 0.693 / t12, tol: 0.0005, steps: ['t½ = 0.693/k ⇒ k = 0.693/t½', `k = 0.693/${t12} = ${(0.693 / t12).toFixed(5)} s⁻¹`] };
    },
    /* integrated law solve for t */
    () => {
      const k = pick([0.005, 0.01, 0.02]), pct = pick([0.25, 0.5, 0.75, 0.9]);
      const t = -Math.log(1 - pct) / k;
      return { fmt: 'multi-step', q: `A first-order reaction has k = ${k} s⁻¹. How long until ${pct * 100} % has reacted?`, a: t, unit: 's', tol: t * 0.02, steps: ['ln([A]₀/[A]) = kt with [A] = ${(1 - pct).toFixed(2)}[A]₀', `t = −ln(${(1 - pct).toFixed(2)})/${k}`, `t = ${t.toFixed(1)} s`] };
    },
  ],

  'p-arrhenius': [
    num('direct', () => {
      const Ea = pick([50, 60, 75, 100]), T1 = pick([300, 310, 320]), T2 = T1 + 10;
      const ratio = Math.pow(10, (Ea * 1000 / (2.303 * 8.314)) * (T2 - T1) / (T1 * T2));
      return { q: `A reaction has Ea = ${Ea} kJ mol⁻¹. By what factor does k increase when T rises from ${T1} K to ${T2} K? (R = 8.314)`, a: ratio, tol: ratio * 0.08, steps: ['log(k₂/k₁) = (Ea/2.303R)(T₂−T₁)/(T₁T₂)', `= (${Ea * 1000}/19.15) × ${T2 - T1}/(${T1}×${T2})`, `k₂/k₁ = ${ratio.toFixed(2)}`] };
    }),
    /* find Ea from the factor */
    () => {
      const Ea = pick([40, 50, 60]), T1 = 300, T2 = 310;
      const ratio = Math.pow(10, (Ea * 1000 / (2.303 * 8.314)) * 10 / (T1 * T2));
      return { fmt: 'inverse', q: `Raising the temperature from 300 K to 310 K multiplies a rate constant by ${ratio.toFixed(1)}. Estimate Ea in kJ mol⁻¹ (R = 8.314).`, a: Ea, tol: 4, steps: ['log(k₂/k₁) = (Ea/2.303R)(ΔT/T₁T₂)', `Ea = 2.303R log(${ratio.toFixed(1)}) × (T₁T₂/ΔT)`, `Ea ≈ ${Ea} kJ mol⁻¹`] };
    },
    txt('reasoning', 'In the Arrhenius plot log k vs 1/T, is the slope positive or negative, and what does that tell you about Ea?', 'negative', ['Slope = −Ea/2.303R.', 'Because Ea is positive, the slope is negative — k falls as 1/T rises.'], /negativ/i),
  ],

  'p-twoT': [
    num('direct', () => {
      const k1 = pick([0.002, 0.004, 0.01]), k2 = k1 * pick([2, 3, 4]), T1 = pick([300, 298]), T2 = T1 + 10;
      const Ea = (Math.log10(k2 / k1) * 2.303 * 8.314) / ((T2 - T1) / (T1 * T2)) / 1000;
      return { q: `k₁ = ${k1} s⁻¹ at ${T1} K and k₂ = ${k2} s⁻¹ at ${T2} K. Calculate Ea in kJ mol⁻¹.`, a: Ea, unit: 'kJ mol⁻¹', tol: 4, steps: ['log(k₂/k₁) = (Ea/2.303R)(T₂−T₁)/(T₁T₂)', `Ea = 2.303R·log(k₂/k₁) / [(T₂−T₁)/(T₁T₂)]`, `Ea = ${Ea.toFixed(1)} kJ mol⁻¹`] };
    }),
    /* predict k2 from Ea */
    () => {
      const Ea = pick([50, 60, 70]), k1 = pick([0.001, 0.005, 0.01]), T1 = 300, T2 = 310;
      const k2 = k1 * Math.pow(10, (Ea * 1000 / (2.303 * 8.314)) * 10 / (T1 * T2));
      return { fmt: 'inverse', q: `A reaction has Ea = ${Ea} kJ mol⁻¹ and k = ${k1} s⁻¹ at 300 K. Predict k at 310 K (2 s.f.).`, a: k2, tol: k2 * 0.15, steps: ['log(k₂/k₁) = (Ea/2.303R)(ΔT/T₁T₂)', `log(k₂/${k1}) = ${Math.log10(k2 / k1).toFixed(3)}`, `k₂ = ${k2.toExponential(2)} s⁻¹`] };
    },
    txt('reasoning', 'For most reactions, roughly by what factor does the rate increase for a 10 K rise near room temperature? Give the usual rule-of-thumb number.', '2', ['The rule of thumb is that rate roughly doubles for every 10 K.', 'That corresponds to Ea ≈ 50 kJ mol⁻¹ near 300 K.'], /^2\b|two|doubl/i),
    order('compare', 'A reaction has Ea = 60 kJ mol⁻¹ and another Ea = 120 kJ mol⁻¹. Order them by how strongly a 10 K rise speeds them up, larger effect first: Ea = 120, Ea = 60.', ['Ea = 120', 'Ea = 60'], 'A larger Ea makes k far more temperature-sensitive.'),
],

  'p-pseudo': [
    num('direct', () => {
      const k = pick([0.02, 0.05, 0.1]);
      return { q: `The hydrolysis of an ester in water is pseudo first order with k′ = ${k} s⁻¹. Starting from 1.0 M ester, what is the concentration after 20 s? (M)`, a: Math.exp(-k * 20), unit: 'M', tol: 0.01, steps: ['[A] = [A]₀e^(−k′t) with k′ = k[H₂O] folded in', `= e^(−${k} × 20) = ${Math.exp(-k * 20).toFixed(4)} M`] };
    }),
    txt('reasoning', 'Why is the hydrolysis of ethyl acetate in a large excess of water called PSEUDO first order rather than truly first order?', 'water', ['Water is present in such huge excess that its concentration barely changes during the reaction.', 'Its concentration is therefore constant and gets absorbed into the rate constant, making the rate depend only on the ester.'], /excess|constant|absorb|large/i),
    num('inverse', () => {
      const k = pick([0.02, 0.04, 0.05]);
      const t = pick([10, 20, 50]);
      const left = Math.exp(-k * t);
      return { q: 'A pseudo first-order hydrolysis has k′ = ' + k + ' s⁻¹. What FRACTION of the ester is left after ' + t + ' s? (Give a decimal 0–1.)', a: left, tol: 0.01, steps: ['Fraction left = e^(−k′t)', '= e^(−' + k + ' × ' + t + ') = ' + left.toFixed(3)], unit: '' };
    }),
    num('multi-step', () => {
      const k = pick([0.02, 0.05]), t = pick([15, 30]);
      const c0 = pick([0.5, 1.0]);
      const c = c0 * Math.exp(-k * t);
      return { q: 'Ester hydrolysis is pseudo first order with k′ = ' + k + ' s⁻¹. Starting from ' + c0 + ' M, find the concentration (M) left after ' + t + ' s and hence the amount that has reacted per litre.', a: c0 - c, tol: 0.01, unit: 'M', steps: ['[A] = ' + c0 + '·e^(−' + k + ' × ' + t + ') = ' + c.toFixed(4) + ' M', 'Reacted = ' + c0 + ' − ' + c.toFixed(4) + ' = ' + (c0 - c).toFixed(4) + ' M'] };
    }),
],

  'i-oxstate': [
    num('direct', () => {
      const cases = [
        { species: 'K₂Cr₂O₇', el: 'Cr', a: 6, steps: '2(+1) + 2x + 7(−2) = 0 ⇒ x = +6' },
        { species: 'KMnO₄', el: 'Mn', a: 7, steps: '+1 + x + 4(−2) = 0 ⇒ x = +7' },
        { species: 'Na₂S₂O₃', el: 'S', a: 2, steps: '2(+1) + 2x + 3(−2) = 0 ⇒ x = +2' },
        { species: 'K₂MnO₄', el: 'Mn', a: 6, steps: '2(+1) + x + 4(−2) = 0 ⇒ x = +6' },
        { species: 'Fe₃O₄', el: 'Fe', a: 8 / 3, steps: '3x + 4(−2) = 0 ⇒ x = +8/3' },
        { species: 'CrO₅', el: 'Cr', a: 6, steps: 'x + 5(−2) = 0 ⇒ x = +6 (four are peroxo O)' },
        { species: 'S₈', el: 'S', a: 0, steps: 'element in standard state ⇒ 0' },
        { species: '[Fe(CN)₆]⁴⁻', el: 'Fe', a: 2, steps: 'x + 6(−1) = −4 ⇒ x = +2' },
        { species: 'MnO₄²⁻', el: 'Mn', a: 6, steps: 'x + 4(−2) = −2 ⇒ x = +6' },
        { species: 'H₂SO₅', el: 'S', a: 6, steps: '2(+1) + x + 5(−2) = 0 ⇒ x = +6' },
      ];
      const c = pick(cases);
      return { q: `What is the oxidation number of ${c.el} in ${c.species}?`, a: c.a, tol: 0.02, steps: ['Sum of oxidation numbers = overall charge', c.steps] };
    }),
    /* find the element from the state */
    () => {
      const cases = [{ s: 'KMnO₄', e: 'Mn', a: 7 }, { s: 'K₂Cr₂O₇', e: 'Cr', a: 6 }, { s: 'Na₂S₂O₃', e: 'S', a: 2 }];
      const c = pick(cases);
      return { fmt: 'inverse', q: `In ${c.s}, which element carries the oxidation state +${c.a}? (Give the symbol.)`, a: c.e, steps: [`Working through the rules leaves ${c.e} at +${c.a}.`, 'O is −2 and the alkali metal is +1 throughout.'], check: (v) => String(v).toLowerCase().includes(c.e.toLowerCase()) };
    },
    txt('reasoning', 'The oxidation number of Fe in Fe₃O₄ is a fraction, +8/3. What does a fractional value tell you about the compound?', 'mixed', ['Fe₃O₄ is FeO·Fe₂O₃ — a mixture of Fe(II) and Fe(III).', 'The average of 1×(+2) and 2×(+3) is +8/3.'], /mix|two oxidation|feo|average/i),
    order('compare', 'Order Mn in these species by oxidation number, highest first: KMnO₄, MnO₂, MnSO₄, MnO.', ['KMnO₄', 'MnO₂', 'MnSO₄', 'MnO'], '+7 > +4 > +2 > +2 — MnO is +2 and MnSO₄ is also +2 (check the anion).'),
],

  'i-ean': [
    num('direct', () => {
      const Z = pick([26, 27, 28, 24, 25]), ox = pick([0, 2, 3]), cn = pick([4, 6]);
      return { q: `Calculate the effective atomic number of a metal with Z = ${Z} in oxidation state +${ox} with coordination number ${cn} (monodentate 2e⁻ donors).`, a: Z - ox + 2 * cn, steps: ['EAN = Z − oxidation state + 2 × coordination number', `EAN = ${Z} − ${ox} + 2 × ${cn} = ${Z - ox + 2 * cn}`] };
    }),
    /* find the ligand count — row chosen so the answer is always a valid integer */
    () => {
      const rows = [
        { Z: 26, ox: 2, ean: 36 }, { Z: 27, ox: 3, ean: 36 }, { Z: 28, ox: 2, ean: 36 },
        { Z: 26, ox: 3, ean: 35 }, { Z: 25, ox: 2, ean: 35 }, { Z: 24, ox: 3, ean: 33 },
      ].filter((r) => Number.isInteger((r.ean - r.Z + r.ox) / 2));
      const { Z, ox, ean } = pick(rows);
      const cn = (ean - Z + ox) / 2;
      return { fmt: 'inverse', q: `A metal with Z = ${Z} in oxidation state +${ox} has an EAN of ${ean}. Assuming monodentate 2e⁻ donors, find the coordination number.`, a: cn, steps: [`EAN = Z − ox + 2n ⇒ 2n = ${ean} − ${Z} + ${ox} = ${ean - Z + ox}`, `n = ${cn}`] };
    },
    txt('reasoning', 'Do metal carbonyls such as Ni(CO)₄ obey the 18-electron rule? Answer yes or no and give the count for Ni: 4 CO + 10 d electrons.', 'yes', ['Ni gives 10 electrons and four CO give 8.', '10 + 8 = 18 — it obeys the rule.'], /^y/i),
],

  'i-mu': [
    num('direct', () => {
      const n = pick([1, 2, 3, 4, 5]);
      return { q: `A complex ion has n = ${n} unpaired d electrons. Calculate its spin-only magnetic moment in µB (2 d.p.).`, a: Math.sqrt(n * (n + 2)), unit: 'µB', tol: 0.05, steps: ['µ = √n(n+2)', `µ = √(${n} × ${n + 2}) = ${Math.sqrt(n * (n + 2)).toFixed(2)} µB`] };
    }),
    /* d-count from metal and ligand field */
    () => {
      const cases = [
        { ion: 'Fe³⁺ (d⁵, high spin)', n: 5 }, { ion: 'Fe²⁺ high spin (d⁶)', n: 4 }, { ion: 'Ni²⁺ tetrahedral (d⁸)', n: 2 },
        { ion: 'Cr³⁺ (d³)', n: 3 }, { ion: 'Cu²⁺ (d⁹)', n: 1 }, { ion: 'Co³⁺ low spin (d⁶ strong field)', n: 0 },
      ];
      const c = pick(cases);
      return { fmt: 'multi-step', q: `Work out the d-electron count first, then the moment: what is the spin-only magnetic moment of ${c.ion}? (µB, 2 d.p.)`, a: Math.sqrt(c.n * (c.n + 2)), unit: 'µB', tol: 0.08, steps: [`${c.ion} has n = ${c.n} unpaired electrons`, `µ = √(${c.n} × ${c.n + 2}) = ${Math.sqrt(c.n * (c.n + 2)).toFixed(2)} µB`] };
    },
    /* inverse: n from mu */
    () => {
      const n = pick([2, 3, 4, 5]);
      const mu = Math.sqrt(n * (n + 2));
      return { fmt: 'inverse', q: `A complex has a spin-only moment of ${mu.toFixed(2)} µB. How many unpaired electrons does it have?`, a: n, steps: ['µ² = n(n+2)', `${(mu * mu).toFixed(1)} = n² + 2n`, `n = ${n}`] };
    },
  ],

  'i-cfse': [
    num('direct', () => {
      const t2g = pick([1, 2, 3, 4, 5, 6]), eg = pick([0, 1, 2]);
      const cfse = Number((-0.4 * t2g + 0.6 * eg).toFixed(2));
      return { q: `An octahedral complex has ${t2g} electrons in t₂g and ${eg} in e₉. Calculate the CFSE in units of Δ₀ (2 d.p.).`, a: cfse, unit: 'Δ₀', tol: 0.02, steps: ['CFSE = [−0.4 n(t₂g) + 0.6 n(e₉)]Δ₀', `= [−0.4 × ${t2g} + 0.6 × ${eg}]Δ₀ = ${cfse.toFixed(2)}Δ₀`] };
    }),
    /* high vs low spin CFSE for the same d-count */
    () => {
      const d = pick([4, 5, 6, 7]);
      const hs = { 4: [3, 1], 5: [3, 2], 6: [4, 2], 7: [5, 2] }[d];
      const ls = { 4: [4, 0], 5: [5, 0], 6: [6, 0], 7: [6, 1] }[d];
      const cfseHs = Number((-0.4 * hs[0] + 0.6 * hs[1]).toFixed(2));
      const cfseLs = Number((-0.4 * ls[0] + 0.6 * ls[1]).toFixed(2));
      return { fmt: 'multi-step', q: `For a d${String(d).replace(/[0-9]/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[c])} ion in an octahedral field, work out the HIGH-spin configuration, then give its CFSE in units of Δ₀.`, a: cfseHs, unit: 'Δ₀', tol: 0.02, steps: [`High spin d${d}: t₂g${hs[0]} e₉${hs[1]}`, `CFSE = −0.4 × ${hs[0]} + 0.6 × ${hs[1]} = ${cfseHs.toFixed(2)}Δ₀`, `(low spin would be ${cfseLs.toFixed(2)}Δ₀)`] };
    },
    order('compare', 'Order these d⁶ octahedral complexes by CFSE magnitude, largest first: [Co(CN)₆]³⁻ (low spin), [CoF₆]³⁻ (high spin), [Co(H₂O)₆]³⁺ (high spin).', ['[Co(CN)₆]³⁻', '[CoF₆]³⁻', '[Co(H₂O)₆]³⁺'], 'Low spin d⁶ gains the most CFSE; high-spin d⁶ gives two paired electrons and much less.'),
    txt('reasoning', 'Why is CFSE zero for a d⁵ high-spin octahedral ion such as Mn²⁺?', 'zero', ['All five d orbitals hold one electron each.', '(3 × −0.4Δ₀) + (2 × +0.6Δ₀) = 0 exactly.'], /zero|0\b|cancel|3.*2/i),
],

  'i-complex-charge': [
    num('direct', () => {
      const cases = [
        { ion: '[Co(NH₃)₅Cl]', x: 3, lig: '5 NH₃ (0) + Cl (−1)', a: 2 },
        { ion: '[Fe(CN)₆]', x: 3, lig: '6 CN⁻ (−6)', a: -3 },
        { ion: '[Ni(CO)₄]', x: 0, lig: '4 CO (0)', a: 0 },
        { ion: '[Cu(NH₃)₄]', x: 2, lig: '4 NH₃ (0)', a: 2 },
        { ion: '[Cr(H₂O)₄Cl₂]', x: 3, lig: '4 H₂O (0) + 2 Cl (−2)', a: 1 },
        { ion: '[PtCl₆]', x: 4, lig: '6 Cl⁻ (−6)', a: -2 },
      ];
      const c = pick(cases);
      return { q: `Find the charge on ${c.ion} where the metal is in oxidation state +${c.x}. (Answer as a number: 2, −3, or 0.)`, a: c.a, tol: 0.02, steps: ['charge = oxidation state + Σ(ligand charges)', `${c.x} + (${c.lig})`, `charge = ${c.a > 0 ? '+' : ''}${c.a}`] };
    }),
    /* inverse: oxidation state from the charge */
    () => {
      const cases = [
        { ion: '[Fe(CN)₆]', q: -4, x: 2, metal: 'Fe' }, { ion: '[Co(NH₃)₆]', q: 3, x: 3, metal: 'Co' },
        { ion: '[Ni(CN)₄]', q: -2, x: 2, metal: 'Ni' }, { ion: '[PtCl₆]', q: -2, x: 4, metal: 'Pt' },
      ];
      const c = pick(cases);
      return { fmt: 'inverse', q: `What is the oxidation state of ${c.metal} in ${c.ion}${c.q < 0 ? '²⁻'.replace('²', Math.abs(c.q) === 2 ? '²' : '⁴') : c.q === 3 ? '³⁺' : '⁺'}?`, a: c.x, steps: ['charge = x + Σ(ligand charges)', `x + (ligands) = ${c.q} ⇒ x = ${c.x}`] };
    },
    txt('reasoning', 'A complex [M(NH₃)₄Cl₂] is neutral. What is the oxidation state of M? Give the number with its sign.', '+2', ['Four neutral NH₃ contribute 0; two Cl⁻ contribute −2.', 'Neutral overall ⇒ M is +2.'], /\+?2\b/),
    order('compare', 'Order these complexes by the charge on the complex ion, most positive first: [Co(NH₃)₆]³⁺, [Co(NH₃)₄Cl₂]⁺, K₄[Fe(CN)₆].', ['[Co(NH₃)₆]³⁺', '[Co(NH₃)₄Cl₂]⁺', 'K₄[Fe(CN)₆]'], 'The third is an anion (4−); the others are 3+ and 1+.'),
],

  'i-kmno4': [
    num('direct', () => {
      const medium = pick(['acidic', 'neutral', 'alkaline']);
      const e = medium === 'acidic' ? 5 : medium === 'neutral' ? 3 : 1;
      return { q: `In ${medium} medium, how many electrons does one MnO₄⁻ take up?`, a: e, unit: 'e⁻', steps: [medium === 'acidic' ? 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O' : medium === 'neutral' ? 'MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻' : 'MnO₄⁻ + e⁻ → MnO₄²⁻', `n = ${e}`] };
    }),
    /* equivalent mass multi-step */
    () => {
      const medium = pick(['acidic', 'neutral', 'alkaline']);
      const e = medium === 'acidic' ? 5 : medium === 'neutral' ? 3 : 1;
      return {
        fmt: 'multi-step',
        q: `Calculate the equivalent mass of KMnO₄ (M = 158) in ${medium} medium. Two steps: find n from the medium, then divide.`,
        a: 158 / e, tol: 0.5,
        alsoEq: 'equivalent mass = molar mass / n   (n = electrons taken up by one MnO₄⁻)',
        steps: [`n = ${e} in ${medium} medium`, `equivalent mass = 158/${e} = ${(158 / e).toFixed(1)}`],
        insight: `Equivalent mass is the mass that carries one mole of electrons, so it changes with the medium: ${(158 / e).toFixed(1)} here, ${(158 / 5).toFixed(1)} in acidic medium.`,
      };
    },
    txt('reasoning', 'How many moles of electrons does one mole of MnO₄⁻ accept in strongly acidic medium?', '5', ['MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O.', 'The change is +7 → +2, so five electrons.'], /^5\b|five/),
    order('compare', 'Order the number of electrons taken by one MnO₄⁻, most first: in acidic medium, in neutral/basic medium, in very strong alkali (manganate).', ['in acidic medium', 'in neutral/basic medium', 'in very strong alkali (manganate)'], '5e⁻ (→Mn²⁺) > 3e⁻ (→MnO₂) > 1e⁻ (→MnO₄²⁻).'),
],

  'i-k2cr2o7': [
    /* This sheet is “K₂Cr₂O₇ in acid”, so the question must be about dichromate.
       It used to draw from a pool of four reagents, so three draws in four
       opened the dichromate sheet with a PERMANGANATE question. Catching that
       is the point of a shared pool
       being the wrong tool when the chapter is the subject. */
    num('direct', () => {
      /* dichromate ONLY — this sheet is “K₂Cr₂O₇ in acid”, so a permanganate
         question here would be filed under the wrong formula — but the numbers
         must still re-roll, so the medium and the molar mass both vary while
         the substance stays dichromate. */
      const medium = pick(['acid', 'acid', 'acid', 'alkali']);
      const inAcid = medium === 'acid';
      const n = inAcid ? 6 : 3;
      // the hydrate question is real board chemistry, and it lets the numbers
      // re-roll without ever leaving dichromate
      const hydrate = pick([0, 0, 2]);
      const M = 294 + 18 * hydrate;
      const label = hydrate ? `K₂Cr₂O₇·${hydrate}H₂O` : 'K₂Cr₂O₇';
      const eqn = inAcid ? 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O' : 'Cr₂O₇²⁻ + 2OH⁻ → 2CrO₄²⁻ + H₂O + 3e⁻';
      return {
        q: `Calculate the equivalent mass of ${label} (M = ${M}) in ${medium}, for the change ${eqn}.`,
        a: M / n, tol: 0.3,
        steps: [eqn, `n = ${n} electrons per formula unit in ${medium}`, `equivalent mass = ${M}/${n} = ${(M / n).toFixed(1)}`],
        insight: inAcid
          ? 'In acid each Cr goes from +6 to +3, so the TWO chromium atoms take six electrons between them — six, not three.'
          : 'In alkali dichromate is oxidised to chromate: one Cr(VI) → Cr(VII)-equivalent step per Cr, three electrons in all.',
      };
    }),
    /* n from equivalent mass */
    () => {
      const opts = [{ M: 158, n: 5 }, { M: 158, n: 3 }, { M: 294, n: 6 }];
      const c = pick(opts);
      return { fmt: 'inverse', q: `The equivalent mass of a reagent of molar mass ${c.M} is ${(c.M / c.n).toFixed(1)}. How many electrons does one formula unit accept?`, a: c.n, steps: [`n = M/equivalent mass = ${c.M}/${(c.M / c.n).toFixed(1)}`, `n = ${c.n}`] };
    },
    txt('reasoning', 'How many moles of electrons does one mole of Cr₂O₇²⁻ accept in acidic medium?', '6', ['Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O.', 'Two Cr go from +6 to +3, so 2 × 3 = 6 electrons.'], /^6\b|six/),
    order('compare', 'Order these by their oxidising strength in acid, strongest first: Cr₂O₇²⁻, MnO₄⁻, Fe³⁺.', ['MnO₄⁻', 'Cr₂O₇²⁻', 'Fe³⁺'], 'E°: MnO₄⁻/Mn²⁺ = +1.51 V, Cr₂O₇²⁻/Cr³⁺ = +1.33 V, Fe³⁺/Fe²⁺ = +0.77 V.'),
],

  'i-spin-config': [
    num('direct', () => {
      const lam = pick([400, 450, 500, 550, 600, 650, 700]);
      const d0 = (6.626e-34 * 3e8 * 6.022e23) / (lam * 1e-9) / 1000;
      return { q: `A complex absorbs at λ = ${lam} nm. Calculate Δ₀ in kJ mol⁻¹.`, a: d0, unit: 'kJ mol⁻¹', tol: 6, steps: ['E = hc/λ per molecule, then × Nₐ', `Δ₀ = (6.626e−34 × 3e8 × 6.022e23)/(${lam} × 1e−9)`, `Δ₀ = ${d0.toFixed(0)} kJ mol⁻¹`] };
    }),
    /* complement colour reasoning */
    () => {
      const pairs = [
        { abs: 'red', seen: 'green' }, { abs: 'blue', seen: 'orange' }, { abs: 'violet', seen: 'yellow' }, { abs: 'green', seen: 'red' },
      ];
      const c = pick(pairs);
      return { fmt: 'reasoning', q: `A complex absorbs ${c.abs} light. What colour does it appear?`, a: c.seen, steps: [`The observed colour is the complement of the absorbed colour.`, `Absorbing ${c.abs} makes the complex look ${c.seen}.`], check: (v) => String(v).toLowerCase().includes(c.seen) };
    },
    order('compare', 'Order these by the number of unpaired electrons, most first: [Fe(CN)₆]³⁻, [Fe(H₂O)₆]³⁺, [Fe(CN)₆]⁴⁻.', ['[Fe(CN)₆]³⁻', '[Fe(H₂O)₆]³⁺', '[Fe(CN)₆]⁴⁻'], 'Low-spin d⁵ has 1; high-spin d⁵ has 5; low-spin d⁶ has 0.'),
    txt('reasoning', 'Which ligand field is stronger, CN⁻ or H₂O? Answer CN or H2O.', 'CN', ['CN⁻ sits high in the spectrochemical series.', 'That is why cyanide complexes are almost always low spin.'], /cn|cyanide/i),
],

  'i-lanth': [
    num('direct', () => {
      const start = pick([187, 183, 182.4]), drop = pick([15, 18, 21]);
      return { q: `The metallic radius of La is ${start} pm and that of Lu is ${(start - drop).toFixed(1)} pm. Calculate the percentage contraction across the series (2 d.p. %).`, a: (drop / start) * 100, unit: '%', tol: 0.15, steps: ['% contraction = (r(La) − r(Lu))/r(La) × 100', `= ${drop}/${start} × 100 = ${((drop / start) * 100).toFixed(2)} %`] };
    }),
    txt('reasoning', 'What is the single root cause of the lanthanoid contraction? Two words are enough.', 'poor shielding', ['The 4f electrons shield the nuclear charge very poorly.', 'So the effective nuclear charge rises across the series and the atoms contract.'], /shielding|shield|4f/i),
    order('compare', 'Order these lanthanide ions by ionic radius, largest first: La³⁺, Eu³⁺, Lu³⁺.', ['La³⁺', 'Eu³⁺', 'Lu³⁺'], 'The lanthanide contraction: radius falls steadily across the series.'),
    txt('reasoning', 'Why are lanthanoid(III) ions mostly colourless or only faintly coloured when they have f⁰, f⁷ or f¹⁴ configurations?', 'f-f', ['Colour comes from f–f transitions.', 'With an empty, half-filled or full f shell there is no f–f transition possible.'], /f-f|f–f|no transition|full|half/i),
],
};

export default RECIP;
