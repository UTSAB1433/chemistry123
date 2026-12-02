// ============ practice generators for every formula on the sheet ============
/**
 * Each entry turns one formula into a FAMILY of questions: every time it is
 * called it picks fresh numbers, fresh units and (for the organic entries) a
 * fresh molecule, so mastering a formula never means re-answering the same
 * question twice. `make()` returns
 *
 *   { q, a, tol, unit, steps: [..], check }
 *
 * where `steps` is the worked solution revealed after answering and `check`
 * is an optional override for grading (used where the answer is a formula or
 * a name rather than a number).
 *
 * Anything without a generator here falls back to the worked example already
 * on the sheet, reshuffled with new distractors — so no formula is unpractised.
 */

import { parseNumeric } from '../engine/grade.js';

const R = (min, max, dp = 0) => {
  const v = min + Math.random() * (max - min);
  return dp ? Number(v.toFixed(dp)) : Math.round(v);
};
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
/** a nice-ish number: 1–9.5 stepped, so mental arithmetic stays fair */
const nice = (min, max, step = 1) => {
  const steps = Math.floor((max - min) / step) + 1;
  return Number((min + Math.floor(Math.random() * steps) * step).toFixed(2));
};
const close = (a, b, tol) => Math.abs(Number(a) - Number(b)) <= Math.max(tol, Math.abs(b) * 0.02);

const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
const sup = (n) => String(n).split('').map((c) => (c === '-' ? '\u207b' : SUP[c] || c)).join('');
/** 486000 -> 4.86 × 10⁵ ; 0.00046 -> 4.6 × 10⁻⁴ */
export function sci(v, dp = 2) {
  if (!isFinite(v) || v === 0) return '0';
  const exp = Math.floor(Math.log10(Math.abs(v)));
  if (exp >= -2 && exp <= 3) return String(Number(v.toFixed(dp + Math.max(0, -exp))));
  const mant = v / Math.pow(10, exp);
  return `${Number(mant.toFixed(dp))} × 10${sup(exp)}`;
}

/* ------------------------------------------------------------------ physical */
const DRILLS = {
  /* ---------------- solutions ---------------- */
  'p-henry': () => {
    const Kh = pick([2.5e4, 3.4e4, 5.0e4, 6.8e4, 8.1e4, 1.2e5]);
    const p = nice(0.2, 3, 0.1);
    const x = p / Kh;
    return {
      q: `Henry’s law constant for a gas in water is Kₕ = ${sci(Kh)} atm at 298 K. Its partial pressure above the water is ${p} atm. Find the mole fraction of the dissolved gas.`,
      a: x, tol: Math.max(x * 0.04, 1e-9), unit: '',
      steps: ['p = Kₕ · x  ⇒  x = p / Kₕ', `x = ${p} / (${sci(Kh)})`, `x = ${sci(x)}`],
    };
  },
  'p-raoult': () => {
    const p1 = nice(60, 120, 5), p2 = nice(30, 90, 5), x1 = nice(0.2, 0.8, 0.05);
    const P = x1 * p1 + (1 - x1) * p2;
    return {
      q: `Two liquids form an ideal mixture. Pure A has p° = ${p1} mm Hg and pure B has p° = ${p2} mm Hg. If the mole fraction of A in the liquid is ${x1}, find the total vapour pressure (mm Hg).`,
      a: P, tol: 0.8, unit: 'mm Hg',
      steps: ['P = x₁p₁° + x₂p₂°', `P = ${x1} × ${p1} + ${(1 - x1).toFixed(2)} × ${p2}`, `P = ${P.toFixed(2)} mm Hg`],
    };
  },
  'p-rlvp': () => {
    const p0 = pick([17.5, 23.8, 31.8, 92.5, 118.2]);
    const xs = nice(0.02, 0.2, 0.01);
    const drop = p0 * xs;
    return {
      q: `The vapour pressure of pure water at this temperature is ${p0} mm Hg. An aqueous solution has solute mole fraction x₂ = ${xs}. Find the lowering of vapour pressure (mm Hg).`,
      a: drop, tol: 0.02, unit: 'mm Hg',
      steps: ['(p° − p)/p° = x₂  ⇒  Δp = x₂ · p°', `Δp = ${xs} × ${p0}`, `Δp = ${drop.toFixed(3)} mm Hg`],
    };
  },
  'p-dtb': () => {
    const Kb = pick([0.512, 0.52, 2.53, 3.63]);
    const m = nice(0.1, 2, 0.1), i = pick([1, 2, 3]);
    const dT = i * Kb * m;
    return {
      q: `A solution is ${m} molal in a solute with van’t Hoff factor i = ${i}. Kᵦ for the solvent is ${Kb} K kg mol⁻¹. Find the boiling point elevation (K).`,
      a: dT, tol: 0.03, unit: 'K',
      steps: ['ΔTᵦ = i · Kᵦ · m', `ΔTᵦ = ${i} × ${Kb} × ${m}`, `ΔTᵦ = ${dT.toFixed(3)} K`],
    };
  },
  'p-dtf': () => {
    const Kf = pick([1.86, 5.12, 4.9, 40]);
    const m = nice(0.2, 2.5, 0.1), i = pick([1, 2, 3]);
    const dT = i * Kf * m;
    return {
      q: `For water Kբ = ${Kf} K kg mol⁻¹. A solution is ${m} molal with i = ${i}. Find the freezing point depression (K).`,
      a: dT, tol: 0.04, unit: 'K',
      steps: ['ΔTբ = i · Kբ · m', `ΔTբ = ${i} × ${Kf} × ${m}`, `ΔTբ = ${dT.toFixed(3)} K`],
    };
  },
  'p-osmotic': () => {
    const M = pick([180, 342, 60, 58.5]), w = nice(1, 20, 0.5);
    const Vml = pick([100, 200, 250, 500]), T = pick([298, 300, 310, 273]);
    const i = pick([1, 2]);
    const C = (w / M) / (Vml / 1000);
    const pi = i * C * 0.0821 * T;
    return {
      q: `${w} g of a solute of molar mass ${M} g mol⁻¹ is dissolved to make ${Vml} mL of solution at ${T} K. With i = ${i}, find the osmotic pressure (atm). R = 0.0821 L atm K⁻¹ mol⁻¹.`,
      a: pi, tol: 0.05, unit: 'atm',
      steps: [`C = (${w}/${M}) / ${Vml / 1000} = ${C.toFixed(4)} mol L⁻¹`, 'π = i · C · R · T', `π = ${i} × ${C.toFixed(4)} × 0.0821 × ${T}`, `π = ${pi.toFixed(3)} atm`],
    };
  },
  'p-vant': () => {
    const n = pick([2, 3, 4, 5]), al = pick([0.4, 0.5, 0.6, 0.75, 0.8]);
    const i = 1 + (n - 1) * al;
    return {
      q: `A solute dissociates into n = ${n} ions and is ${Math.round(al * 100)} % dissociated. Calculate the van’t Hoff factor i.`,
      a: i, tol: 0.02, unit: '',
      steps: ['i = 1 + (n − 1)α', `i = 1 + (${n} − 1) × ${al}`, `i = ${i.toFixed(2)}`],
    };
  },
  'p-molality': () => {
    const w = nice(5, 40, 1), M = pick([40, 58.5, 98, 60, 180]), kg = pick([0.25, 0.5, 1, 2]);
    const m = (w / M) / kg;
    return {
      q: `${w} g of a solute of molar mass ${M} g mol⁻¹ is dissolved in ${kg} kg of solvent. Find the molality (mol kg⁻¹).`,
      a: m, tol: 0.01, unit: 'mol kg⁻¹',
      steps: [`n = ${w}/${M} = ${(w / M).toFixed(4)} mol`, `m = n / ${kg}`, `m = ${m.toFixed(3)} mol kg⁻¹`],
    };
  },

  /* ---------------- electrochemistry ---------------- */
  'p-emf': () => {
    const cat = pick([0.80, 1.36, 0.34, 0.77, 1.51, -0.13]);
    const an = pick([-0.76, -0.44, -0.25, 0.34, -0.14, -0.40]);
    const E = cat - an;
    return {
      q: `E°(cathode couple) = ${cat} V and E°(anode couple) = ${an} V. Calculate the standard EMF of the cell (V).`,
      a: E, tol: 0.02, unit: 'V',
      steps: ['E°cell = E°(cathode) − E°(anode)', `E°cell = ${cat} − (${an})`, `E°cell = ${E.toFixed(2)} V`],
    };
  },
  'p-nernst': () => {
    const n = pick([1, 2, 3]), Q = pick([0.01, 0.1, 0.5, 2, 10, 100]), E0 = pick([1.10, 0.46, 0.76, 1.20]);
    const E = E0 - (0.0591 / n) * Math.log10(Q);
    return {
      q: `For a cell with E° = ${E0} V and n = ${n}, the reaction quotient is Q = ${Q}. Calculate E at 298 K (V).`,
      a: E, tol: 0.01, unit: 'V',
      steps: ['E = E° − (0.0591/n) log Q', `E = ${E0} − (0.0591/${n}) × log(${Q})`, `E = ${E0} − ${((0.0591 / n) * Math.log10(Q)).toFixed(4)}`, `E = ${E.toFixed(4)} V`],
    };
  },
  'p-dg': () => {
    const n = pick([1, 2, 3]), E = pick([0.46, 0.80, 1.10, 1.36, 0.34]);
    const dG = -n * 96500 * E / 1000;   // kJ mol^-1
    return {
      q: `A cell has E°cell = ${E} V with n = ${n} electrons. Calculate ΔG° in kJ mol⁻¹. (F = 96500 C mol⁻¹)`,
      a: dG, tol: 3, unit: 'kJ mol⁻¹',
      steps: ['ΔG° = −nFE°', `ΔG° = −${n} × 96500 × ${E}`, `ΔG° = ${(dG * 1000).toExponential(3)} J = ${dG.toFixed(1)} kJ mol⁻¹`],
    };
  },
  'p-kc': () => {
    const n = pick([1, 2, 3]), E = pick([0.29, 0.46, 1.10, 0.59, 0.80]);
    const logK = (n * E) / 0.0591;
    const K = Math.pow(10, logK);
    return {
      q: `For a cell with E°cell = ${E} V and n = ${n} at 298 K, calculate log K꜀ (2 d.p.).`,
      a: logK, tol: 0.05, unit: 'log K',
      steps: ['log K꜀ = nE°cell / 0.0591', `log K꜀ = (${n} × ${E}) / 0.0591`, `log K꜀ = ${logK.toFixed(2)}  (so K ≈ ${sci(K)})`],
    };
  },
  'p-faraday1': () => {
    const M = pick([63.5, 108, 27, 56, 65]), n = pick([1, 2, 3]), I = nice(0.5, 5, 0.5), t = pick([600, 1200, 1800, 3600]);
    const W = (M / (n * 96500)) * I * t;
    return {
      q: `A current of ${I} A flows for ${t} s through a solution of a metal of molar mass ${M} g mol⁻¹ deposited with n = ${n}. Find the mass deposited (g). F = 96500.`,
      a: W, tol: 0.01, unit: 'g',
      steps: [`moles of electrons = I·t/F = ${I} × ${t} / 96500 = ${((I * t) / 96500).toFixed(5)}`, `moles of metal = that / ${n}`, `W = (${M}/${n}) × ${I} × ${t} / 96500`, `W = ${W.toFixed(4)} g`],
    };
  },
  'p-faraday2': () => {
    const E1 = pick([9, 12, 20, 31.8, 108]), E2 = pick([16, 32.5, 56, 63.5]);
    const W1 = nice(0.5, 5, 0.1);
    const W2 = (W1 * E2) / E1;
    return {
      q: `The same quantity of electricity deposits ${W1} g of metal A (equivalent mass ${E1}) in one cell. Find the mass of metal B (equivalent mass ${E2}) deposited in the second cell.`,
      a: W2, tol: 0.02, unit: 'g',
      steps: ['W₁/W₂ = E₁/E₂  ⇒  W₂ = W₁E₂/E₁', `W₂ = ${W1} × ${E2} / ${E1}`, `W₂ = ${W2.toFixed(3)} g`],
    };
  },
  'p-gas': () => {
    const n = pick([1, 2]), I = nice(1, 10, 0.5), t = pick([965, 1930, 4825]);
    const moles = (I * t) / (n * 96500);
    const V = moles * 22.4;
    return {
      q: `Electrolysis passes ${I} A for ${t} s; the gas evolved needs n = ${n} electrons per molecule. Find the volume of gas at STP (L). F = 96500, molar volume = 22.4 L.`,
      a: V, tol: 0.02, unit: 'L',
      steps: [`moles of gas = I·t/(nF) = ${I} × ${t} / (${n} × 96500) = ${moles.toFixed(5)}`, `V = moles × 22.4`, `V = ${V.toFixed(3)} L`],
    };
  },
  'p-cond': () => {
    const Rr = pick([25, 50, 100, 150]), kappa = pick([0.0124, 0.0248, 0.0496]);
    const cell = kappa * Rr;
    return {
      q: `A conductivity cell filled with 0.1 M KCl has resistance ${Rr} Ω. The conductivity κ is ${kappa} S cm⁻¹. Find the cell constant (cm⁻¹).`,
      a: cell, tol: 0.05, unit: 'cm⁻¹',
      steps: ['cell constant = κ × R', `${kappa} × ${Rr}`, `${cell.toFixed(3)} cm⁻¹`],
    };
  },
  'p-lambda': () => {
    const kappa = pick([0.0012, 0.0033, 0.0115, 0.0248]), M = pick([0.01, 0.02, 0.05, 0.1]);
    const L = (1000 * kappa) / M;
    return {
      q: `A solution of concentration ${M} mol L⁻¹ has conductivity κ = ${kappa} S cm⁻¹. Find its molar conductivity (S cm² mol⁻¹).`,
      a: L, tol: 1, unit: 'S cm² mol⁻¹',
      steps: ['Λm = 1000κ / M', `Λm = 1000 × ${kappa} / ${M}`, `Λm = ${L.toFixed(1)} S cm² mol⁻¹`],
    };
  },
  'p-kohlrausch': () => {
    const na = pick([50.1, 73.5, 127.3]), nb = pick([76.3, 68.0, 59.5]);
    const tot = na + nb;
    return {
      q: `The limiting ionic conductivities are λ°(cation) = ${na} and λ°(anion) = ${nb} S cm² mol⁻¹. Find Λ°m of the 1:1 electrolyte.`,
      a: tot, tol: 0.5, unit: 'S cm² mol⁻¹',
      steps: ['Λ°m = ν₊λ°₊ + ν₋λ°₋', `${na} + ${nb}`, `${tot.toFixed(1)} S cm² mol⁻¹`],
    };
  },
  'p-alpha': () => {
    const L = pick([12.0, 24.6, 49.2]), L0 = pick([390, 402, 426.2]);
    const al = L / L0;
    return {
      q: `For a weak electrolyte, Λm = ${L} and Λ°m = ${L0} S cm² mol⁻¹. Find the degree of dissociation α (3 d.p.).`,
      a: al, tol: 0.005, unit: '',
      steps: ['α = Λm / Λ°m', `${L} / ${L0}`, `α = ${al.toFixed(4)}`],
    };
  },

  /* ---------------- kinetics ---------------- */
  'p-rate': () => {
    const a = pick([1, 2]), b = pick([1, 2, 3]);
    const delta = nice(0.01, 0.10, 0.01);
    const rate = delta / (a * 10);
    return {
      q: `For ${a}A → ${b}B, [A] falls by ${delta} mol L⁻¹ in 10 s. Find the unique rate of reaction (mol L⁻¹ s⁻¹).`,
      a: rate, tol: 0.0005, unit: 'mol L⁻¹ s⁻¹',
      steps: ['rate = −(1/a)·Δ[A]/Δt', `= (1/${a}) × ${delta}/10`, `= ${rate.toFixed(5)} mol L⁻¹ s⁻¹`],
    };
  },
  'p-order': () => {
    const n = pick([0, 1, 2]), k = pick([0.01, 0.02, 5e-4]);
    const unexp = 1 - n;
    return {
      q: `A reaction is order ${n} in A. Its rate constant is ${k} in the appropriate units. What is the numerical value of the exponent on mol L⁻¹ in the units of k? (For zero order it is 1, first order 0, second order −1.)`,
      a: unexp, tol: 0.01, unit: '',
      steps: ['units of k = mol¹⁻ⁿ Lⁿ⁻¹ s⁻¹', `n = ${n} gives mol^${1 - n} L^${n - 1} s⁻¹`, `exponent on mol L⁻¹ = ${unexp}`],
    };
  },
  'p-zero': () => {
    const k = nice(0.005, 0.05, 0.005), A0 = pick([0.2, 0.4, 0.5, 1.0]);
    const t = A0 / (2 * k);
    return {
      q: `A zero-order reaction has k = ${k} mol L⁻¹ s⁻¹ and [A]₀ = ${A0} M. Find the half-life (s).`,
      a: t, tol: 0.5, unit: 's',
      steps: ['t½ = [A]₀ / 2k', `${A0} / (2 × ${k})`, `${t.toFixed(2)} s`],
    };
  },
  'p-first': () => {
    const k = pick([0.00693, 0.01386, 0.0693, 0.0069]);
    const t = k > 0.05 ? 30 : k > 0.01 ? 50 : 100;
    const left = 100 * Math.exp(-k * t);
    return {
      q: `A first-order reaction has k = ${k} s⁻¹. What percentage of the reactant remains after ${t} s? (%)`,
      a: left, tol: 0.6, unit: '%',
      steps: ['ln([A]₀/[A]) = kt  ⇒  [A]/[A]₀ = e^(−kt)', `e^(−${k} × ${t}) = ${(left / 100).toFixed(4)}`, `${left.toFixed(2)} % remains`],
    };
  },
  'p-arrhenius': () => {
    const Ea = pick([50, 60, 75, 100]), T1 = pick([300, 310, 320]), T2 = T1 + 10;
    const ratio = Math.pow(10, (Ea * 1000 / (2.303 * 8.314)) * (T2 - T1) / (T1 * T2));
    return {
      q: `A reaction has Ea = ${Ea} kJ mol⁻¹. By what factor does its rate constant increase when the temperature rises from ${T1} K to ${T2} K? (R = 8.314 J K⁻¹ mol⁻¹)`,
      a: ratio, tol: ratio * 0.06, unit: '×',
      steps: ['log(k₂/k₁) = (Ea/2.303R)(T₂−T₁)/(T₁T₂)', `= (${Ea * 1000}/19.15) × ${T2 - T1}/(${T1}×${T2})`, `k₂/k₁ = ${ratio.toFixed(2)}`],
    };
  },
  'p-twoT': () => {
    const k1 = pick([0.002, 0.004, 0.01]), k2 = k1 * pick([2, 3, 4]), T1 = pick([300, 298]), T2 = T1 + 10;
    const Ea = (Math.log10(k2 / k1) * 2.303 * 8.314) / ((T2 - T1) / (T1 * T2)) / 1000;
    return {
      q: `k₁ = ${k1} s⁻¹ at ${T1} K and k₂ = ${k2} s⁻¹ at ${T2} K. Calculate Ea in kJ mol⁻¹.`,
      a: Ea, tol: 4, unit: 'kJ mol⁻¹',
      steps: ['log(k₂/k₁) = (Ea/2.303R)(T₂−T₁)/(T₁T₂)', `Ea = 2.303R·log(k₂/k₁) / [(T₂−T₁)/(T₁T₂)]`, `Ea = ${Ea.toFixed(1)} kJ mol⁻¹`],
    };
  },
  'p-pseudo': () => {
    const k = pick([0.02, 0.05, 0.1]), pH = none();
    return {
      q: `The hydrolysis of an ester in water is pseudo first order with k′ = ${k} s⁻¹. Starting from 1.0 M ester, what is the concentration after 20 s? (M)`,
      a: Math.exp(-k * 20), tol: 0.01, unit: 'M',
      steps: ['first order in ester: [A] = [A]₀e^(−k′t)', `= 1.0 × e^(−${k} × 20)`, `= ${Math.exp(-k * 20).toFixed(4)} M`],
      _unused: pH,
    };
  },

  /* ---------------- inorganic ---------------- */
  'i-oxstate': () => {
    const cases = [
      { species: 'K₂Cr₂O₇', el: 'Cr', a: 6, steps: '2(+1) + 2x + 7(−2) = 0 ⇒ x = +6' },
      { species: 'KMnO₄', el: 'Mn', a: 7, steps: '+1 + x + 4(−2) = 0 ⇒ x = +7' },
      { species: 'Na₂S₂O₃', el: 'S', a: 2, steps: '2(+1) + 2x + 3(−2) = 0 ⇒ x = +2' },
      { species: 'K₂MnO₄', el: 'Mn', a: 6, steps: '2(+1) + x + 4(−2) = 0 ⇒ x = +6' },
      { species: 'H₂SO₅ (Caro’s acid)', el: 'S', a: 6, steps: '2(+1) + x + 5(−2) = 0 ⇒ x = +6' },
      { species: 'Fe₃O₄', el: 'Fe', a: 8 / 3, steps: '3x + 4(−2) = 0 ⇒ x = +8/3 (a mixed oxide)' },
      { species: 'CrO₅', el: 'Cr', a: 6, steps: 'x + 5(−2) = 0 ⇒ x = +6 (four are peroxo O)' },
      { species: 'S₈', el: 'S', a: 0, steps: 'an element in its standard state ⇒ 0' },
      { species: '[Fe(CN)₆]⁴⁻', el: 'Fe', a: 2, steps: 'x + 6(−1) = −4 ⇒ x = +2' },
      { species: 'MnO₄²⁻', el: 'Mn', a: 6, steps: 'x + 4(−2) = −2 ⇒ x = +6' },
    ];
    const c = pick(cases);
    return {
      q: `What is the oxidation number of ${c.el} in ${c.species}?`,
      a: c.a, tol: 0.01, unit: '',
      steps: ['Sum of oxidation numbers = overall charge', c.steps, `oxidation number = ${c.a}`],
    };
  },
  'i-ean': () => {
    const Z = pick([26, 27, 28, 24, 25]), ox = pick([0, 2, 3]), cn = pick([4, 6]);
    const ean = Z - ox + 2 * cn;
    return {
      q: `Calculate the effective atomic number of a metal with Z = ${Z} in oxidation state +${ox} with coordination number ${cn} (all monodentate 2e⁻ donors).`,
      a: ean, tol: 0.1, unit: '',
      steps: ['EAN = Z − oxidation state + 2 × coordination number', `EAN = ${Z} − ${ox} + 2 × ${cn}`, `EAN = ${ean}`],
    };
  },
  'i-mu': () => {
    const n = pick([1, 2, 3, 4, 5]);
    const mu = Math.sqrt(n * (n + 2));
    return {
      q: `A complex ion has n = ${n} unpaired d electrons. Calculate its spin-only magnetic moment in µB (2 d.p.).`,
      a: mu, tol: 0.05, unit: 'µB',
      steps: ['µ = √n(n + 2)', `µ = √(${n} × ${n + 2}) = √${n * (n + 2)}`, `µ = ${mu.toFixed(2)} µB`],
    };
  },
  'i-cfse': () => {
    const t2g = pick([1, 2, 3, 4, 5, 6]), eg = pick([0, 1, 2]);
    const cfse = -0.4 * t2g + 0.6 * eg;
    return {
      q: `An octahedral complex has ${t2g} electrons in t₂g and ${eg} in e₉. Calculate the CFSE in units of Δ₀ (2 d.p.).`,
      a: cfse, tol: 0.02, unit: 'Δ₀',
      steps: ['CFSE = [−0.4 n(t₂g) + 0.6 n(e₉)] Δ₀', `= [−0.4 × ${t2g} + 0.6 × ${eg}] Δ₀`, `= ${cfse.toFixed(2)} Δ₀`],
    };
  },
  'i-complex-charge': () => {
    const cases = [
      { ion: '[Co(NH₃)₅Cl]', x: 3, lig: '5 NH₃ (0) + Cl (−1)', a: 2 },
      { ion: '[Fe(CN)₆]', x: 3, lig: '6 CN⁻ (−6)', a: -3 },
      { ion: '[Ni(CO)₄]', x: 0, lig: '4 CO (0)', a: 0 },
      { ion: '[Cu(NH₃)₄]', x: 2, lig: '4 NH₃ (0)', a: 2 },
      { ion: '[Cr(H₂O)₄Cl₂]', x: 3, lig: '4 H₂O (0) + 2 Cl (−2)', a: 1 },
      { ion: '[PtCl₆]', x: 4, lig: '6 Cl⁻ (−6)', a: -2 },
    ];
    const c = pick(cases);
    return {
      q: `Find the charge on the complex ion ${c.ion} where the metal is in oxidation state +${c.x}. (Answer as a number: +2, −3, or 0.)`,
      a: c.a, tol: 0.01, unit: '',
      steps: ['charge = oxidation state + Σ(ligand charges)', `${c.x} + (${c.lig.split('(')[1]?.replace(')', '') ?? '0'})`, `charge = ${c.a > 0 ? '+' : ''}${c.a}`],
    };
  },
  'i-kmno4': () => {
    const medium = pick(['acidic', 'neutral', 'alkaline']);
    const e = medium === 'acidic' ? 5 : medium === 'neutral' ? 3 : 1;
    const M = 158;
    return {
      q: `In ${medium} medium, how many electrons does one MnO₄⁻ take up? (Equivalent mass = 158/n — give n.)`,
      a: e, tol: 0.01, unit: 'e⁻',
      steps: [medium === 'acidic' ? 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O' : medium === 'neutral' ? 'MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻' : 'MnO₄⁻ + e⁻ → MnO₄²⁻', `n = ${e}`, `equivalent mass = 158/${e} = ${(M / e).toFixed(1)}`],
    };
  },
  'i-k2cr2o7': () => {
    const opts = [
      { name: 'K₂Cr₂O₇', M: 294, n: 6, eq: 'Cr₂O₇²⁻ + 14H⁺ + 6e⁻ → 2Cr³⁺ + 7H₂O', why: 'six electrons, three per chromium' },
      { name: 'KMnO₄ (acidic)', M: 158, n: 5, eq: 'MnO₄⁻ + 8H⁺ + 5e⁻ → Mn²⁺ + 4H₂O', why: 'Mn(VII) → Mn(II) is a five-electron drop' },
      { name: 'KMnO₄ (neutral)', M: 158, n: 3, eq: 'MnO₄⁻ + 2H₂O + 3e⁻ → MnO₂ + 4OH⁻', why: 'Mn(VII) → Mn(IV) is three electrons' },
      { name: 'K₂CrO₄ → Cr³⁺', M: 194, n: 3, eq: 'CrO₄²⁻ + 4H₂O + 3e⁻ → Cr³⁺ + 8OH⁻', why: 'Cr(VI) → Cr(III)' },
    ];
    const c = pick(opts);
    return {
      q: `Calculate the equivalent mass of ${c.name} (M = ${c.M}) for this change: ${c.eq}. Give g eq⁻¹.`,
      a: c.M / c.n, tol: 0.3, unit: 'g eq⁻¹',
      steps: [c.eq, `n = ${c.n} (${c.why})`, `equivalent mass = M/n = ${c.M}/${c.n} = ${(c.M / c.n).toFixed(1)}`],
    };
  },
  'i-spin-config': () => {
    const lam = pick([400, 450, 500, 550, 600, 650, 700]);
    const d0 = (6.626e-34 * 3e8 * 6.022e23) / (lam * 1e-9) / 1000;
    return {
      q: `A complex absorbs at λ = ${lam} nm. Calculate Δ₀ in kJ mol⁻¹. (h = 6.626 × 10⁻³⁴, Nₐ = 6.022 × 10²³)`,
      a: d0, tol: 5, unit: 'kJ mol⁻¹',
      steps: ['E = hc/λ per molecule, then × Nₐ', `Δ₀ = (6.626e−34 × 3e8 × 6.022e23) / (${lam} × 1e−9)`, `Δ₀ = ${d0.toFixed(0)} kJ mol⁻¹`],
    };
  },
  'i-lanth': () => {
    const start = pick([187, 183, 182.4]), drop = pick([15, 18, 21]);
    const end = start - drop;
    return {
      q: `The metallic radius of La is ${start} pm and that of Lu is ${end} pm. Calculate the percentage contraction across the lanthanoid series (2 d.p. %).`,
      a: (drop / start) * 100, tol: 0.15, unit: '%',
      steps: ['% contraction = (r(La) − r(Lu))/r(La) × 100', `= (${start} − ${end})/${start} × 100`, `= ${((drop / start) * 100).toFixed(2)} %`],
    };
  },

  /* ---------------- organic: recognition, named-reaction products ---------------- */
  'o-sn': () => {
    const cases = [
      { rx: '(CH₃)₃C–Br', mech: 'SN1', why: 'tertiary carbon \u2014 the 3° cation forms readily and backside attack is blocked' },
      { rx: 'CH₃Cl', mech: 'SN2', why: 'methyl \u2014 no steric hindrance at all' },
      { rx: 'CH₃CH₂–Br', mech: 'SN2', why: 'primary \u2014 unhindered, cation too unstable for SN1' },
      { rx: '(CH₃)₂CH–Cl', mech: 'both', why: 'secondary \u2014 genuinely in between, the nucleophile decides' },
      { rx: 'C₆H₅CH₂Cl', mech: 'SN1', why: 'benzylic \u2014 the resulting cation is resonance-stabilised' },
      { rx: 'CH₂=CH–Cl', mech: 'neither', why: 'vinylic \u2014 the C–Cl has double-bond character and the vinyl cation is very unstable' },
      { rx: 'C₆H₅Cl', mech: 'neither', why: 'aryl \u2014 resonance gives the C–Cl double-bond character and the aryl cation is unstable' },
    ];
    const c = pick(cases);
    return {
      q: `Which mechanism does ${c.rx} prefer: SN1, SN2, both, or neither? (Type SN1, SN2, both or neither.)`,
      a: c.mech, tol: 0, unit: '',
      check: (v) => String(v).trim().toLowerCase().replace(/[^a-z0-9]/g, '') === c.mech.toLowerCase(),
      steps: [`${c.rx} is ${c.mech === 'neither' ? 'unreactive by either route' : c.mech}`, c.why],
    };
  },
  'o-markov': () => {
    const cases = [
      { alk: 'CH₃–CH=CH₂', re: 'HBr (no peroxide)', p: 'CH₃–CHBr–CH₃', why: 'Markovnikov: H goes to the carbon with more H, Br ends up on C2' },
      { alk: 'CH₃–CH=CH₂', re: 'HBr with peroxide', p: 'CH₃–CH₂–CH₂Br', why: 'anti-Markovnikov via the radical chain' },
      { alk: 'CH₃–CH₂–CH=CH₂', re: 'HCl (no peroxide)', p: 'CH₃–CH₂–CHCl–CH₃', why: 'Markovnikov: the 2° carbocation wins over the 1°' },
      { alk: '(CH₃)₂C=CH₂', re: 'HCl (no peroxide)', p: '(CH₃)₂CCl–CH₃', why: 'Markovnikov: the 3° carbocation wins' },
    ];
    const c = pick(cases);
    return {
      q: `Predict the major product when ${c.alk} reacts with ${c.re}. (Type the condensed formula.)`,
      a: c.p, tol: 0, unit: '',
      check: (v) => String(v).replace(/[\s–\-—]/g, '').toUpperCase() === c.p.replace(/[\s–\-—]/g, '').toUpperCase(),
      steps: [`${c.alk} + ${c.re} → ${c.p}`, c.why],
    };
  },
  'o-finkelstein': () => {
    const r = pick(['CH₃CH₂', 'CH₃CH₂CH₂', '(CH₃)₂CH', 'CH₃CH₂CH₂CH₂']);
    const x = pick(['Cl', 'Br']);
    return {
      q: `Complete: ${r}–${x} + NaI (dry acetone) → ${r}–? + Na${x}. Type the halogen that ends up on the carbon.`,
      a: 'I', tol: 0, unit: '',
      check: (v) => /^i(odine|odo)?$/i.test(String(v).trim()),
      steps: [`${r}–${x} + NaI → ${r}–I + Na${x}`, 'Iodide is the better nucleophile in dry acetone, and NaI is soluble there while Na' + x + ' is not — that precipitation drives the exchange.'],
    };
  },
  'o-grignard': () => {
    const cases = [
      { rx: 'CH₃MgBr + HCHO', p: 'CH₃CH₂OH', why: 'formaldehyde gives a PRIMARY alcohol' },
      { rx: 'CH₃MgBr + CH₃CHO', p: 'CH₃CH(OH)CH₃', why: 'acetaldehyde gives a SECONDARY alcohol' },
      { rx: 'CH₃MgBr + CH₃COCH₃', p: '(CH₃)₃C–OH', why: 'acetone gives a TERTIARY alcohol' },
      { rx: 'C₂H₅MgBr + CO₂', p: 'CH₃CH₂COOH', why: 'CO₂ gives a carboxylic acid' },
      { rx: 'CH₃MgBr + CH₃COCl', p: 'CH₃COCH₃', why: 'an acid chloride gives a ketone' },
    ];
    const c = pick(cases);
    return {
      q: `What is the product after水解 of ${c.rx} followed by H₃O⁺? (Type the condensed formula.)`,
      a: c.p, tol: 0, unit: '',
      check: (v) => String(v).replace(/[\s–\-—]/g, '').toUpperCase() === c.p.replace(/[\s–\-—]/g, '').toUpperCase(),
      steps: [`${c.rx} → ${c.p}`, c.why],
    };
  },
  'o-wurtz': () => {
    const cases = [
      { rx: '2 CH₃CH₂Br', p: 'CH₃CH₂CH₂CH₃', why: 'two ethyl halves join: butane' },
      { rx: '2 CH₃Br', p: 'CH₃CH₃', why: 'two methyls join: ethane' },
      { rx: '2 (CH₃)₂CHBr', p: '(CH₃)₂CH–CH(CH₃)₂', why: 'two isopropyl halves join at the substituted carbons' },
      { rx: 'C₆H₅Br + CH₃Br + 2Na', p: 'C₆H₅CH₃', why: 'aryl + alkyl = Wurtz–Fittig, giving toluene' },
    ];
    const c = pick(cases);
    return {
      q: `What is the organic product of ${c.rx} (dry ether)? (Type the condensed formula.)`,
      a: c.p, tol: 0, unit: '',
      check: (v) => String(v).replace(/[\s–\-—]/g, '').toUpperCase() === c.p.replace(/[\s–\-—]/g, '').toUpperCase(),
      steps: [`${c.rx} → ${c.p}`, c.why],
    };
  },
  'o-iodoform': () => {
    const cases = [
      { c: 'CH₃CHO', pos: true, why: 'a CH₃CO– unit' },
      { c: 'CH₃COCH₃', pos: true, why: 'a methyl ketone' },
      { c: 'CH₃CH₂OH', pos: true, why: 'a CH₃CH(OH)– unit, oxidised first' },
      { c: 'CH₃CH(OH)CH₃', pos: true, why: 'a CH₃CH(OH)– unit' },
      { c: 'CH₃CH₂CH₂OH', pos: false, why: 'no CH₃CO– and no CH₃CH(OH)– group' },
      { c: 'HCHO', pos: false, why: 'formaldehyde has no methyl group' },
      { c: 'C₆H₅CHO', pos: false, why: 'benzaldehyde is an aldehyde with no methyl ketone unit' },
      { c: 'CH₃COOH', pos: false, why: 'acetic acid has a CH₃ but no CO–R to iodinate' },
    ];
    const c = pick(cases);
    return {
      q: `Does ${c.q ?? c['c']} give a yellow precipitate with I₂/NaOH, the iodoform test? (Answer yes or no.)`,
      a: c.pos ? 'yes' : 'no', tol: 0, unit: '',
      check: (v) => /^y/i.test(String(v).trim()) === c.pos,
      steps: [c.pos ? 'Positive' : 'Negative', c.why],
    };
  },
  'o-lucas': () => {
    const cases = [
      { c: 'CH₃CH₂OH', res: 'slow', why: 'primary — turbidity only on heating' },
      { c: 'CH₃CH(OH)CH₃', res: '5 min', why: 'secondary — cloudy in about five minutes' },
      { c: '(CH₃)₃COH', res: 'instant', why: 'tertiary — immediate turbidity' },
      { c: 'CH₃OH', res: 'slow', why: 'primary — needs heating' },
    ];
    const c = pick(cases);
    return {
      q: `How quickly does ${c.c} give turbidity with Lucas reagent? (Type instant, 5 min or slow.)`,
      a: c.res, tol: 0, unit: '',
      check: (v) => String(v).trim().toLowerCase().replace(/[^a-z0-9]/g, '').startsWith(c.res.replace(/[^a-z0-9]/g, '').slice(0, 4)),
      steps: [c.res, c.why],
    };
  },
  'o-oxidation': () => {
    const cases = [
      { c: 'CH₃CH₂OH', p: 'CH₃CHO', why: 'a primary alcohol gives an aldehyde, then the acid' },
      { c: 'CH₃CH(OH)CH₃', p: 'CH₃COCH₃', why: 'a secondary alcohol stops at the ketone' },
      { c: '(CH₃)₃COH', p: 'no reaction', why: 'a tertiary alcohol has no H on the carbinol carbon; the C–C bond would have to break' },
      { c: 'C₆H₅CH₂OH', p: 'C₆H₅CHO', why: 'benzyl alcohol gives benzaldehyde' },
    ];
    const c = pick(cases);
    return {
      q: `What does acidified K₂Cr₂O₇ give with ${c.c}? (Type the condensed formula or "no reaction".)`,
      a: c.p, tol: 0, unit: '',
      check: (v) => String(v).replace(/[\s–\-—]/g, '').toUpperCase() === c.p.replace(/[\s–\-—]/g, '').toUpperCase(),
      steps: [`${c.c} → ${c.p}`, c.why],
    };
  },
  'o-reimer': () => {
    const cases = [
      { q: 'Phenol + CHCl₃ + NaOH(aq) at 340 K, then acidification. Name the product.', a: 'salicylaldehyde', re: /salicyl|2-hydroxybenz|o-hydroxybenz/i, steps: ['Phenol + CHCl₃ + 3NaOH (340 K) → o-HOC₆H₄CHO', 'Acidification gives salicylaldehyde (2-hydroxybenzaldehyde).'] },
      { q: 'Which aldehyde is formed when phenol is treated with chloroform and alkali? (Name it.)', a: 'salicylaldehyde', re: /salicyl|2-hydroxybenz|o-hydroxybenz/i, steps: ['That is the Reimer–Tiemann reaction.', 'The –CHO goes ortho to the –OH: salicylaldehyde.'] },
      { q: 'Phenol + CCl₄ + NaOH(aq), then acidification. Name the product.', a: 'salicylic acid', re: /salicylic|2-hydroxybenzoic/i, steps: ['Carbon tetrachloride hydrolyses to carbonate, so a –COOH ends up ortho to the –OH.', 'Product: salicylic acid (2-hydroxybenzoic acid).'] },
    ];
    const c = pick(cases);
    return { q: c.q, a: c.a, tol: 0, unit: '', check: (v) => c.re.test(String(v)), steps: c.steps };
  },
  'o-kolbe': () => {
    const cases = [
      { q: 'Sodium phenoxide + CO₂ at 400 K under 4–7 atm, then acidification. Name the product.', a: 'salicylic acid', re: /salicylic|2-hydroxybenzoic|o-hydroxybenzoic/i, steps: ['C₆H₅ONa + CO₂ → sodium salicylate', 'H⁺ gives salicylic acid (2-hydroxybenzoic acid) — the ortho director is the phenoxide O⁻.'] },
      { q: 'Which carboxylic acid is made industrially by carboxylating sodium phenoxide? (Name it.)', a: 'salicylic acid', re: /salicylic|2-hydroxybenzoic/i, steps: ['Kolbe’s reaction: CO₂ inserts into the phenoxide.', 'Product: salicylic acid, the starting material for aspirin.'] },
      { q: 'Kolbe’s reaction puts the new group at which position of phenol? (ortho, meta or para)', a: 'ortho', re: /ortho|2-pos|2 pos/i, steps: ['The phenoxide O⁻ is a strong ortho/para director.', 'Sterically and electronically, CO₂ attacks ortho → salicylic acid.'] },
      { q: 'Kolbe’s reaction needs CO₂ at high pressure. Which gas supplies the –COOH group? (Give its formula.)', a: 'CO₂', re: /co2|co\u2082|carbon dioxide/i, steps: ['C₆H₅ONa + CO₂ (400 K, 4–7 atm) → sodium salicylate', 'So the gas is CO₂ — carbon dioxide.'] },
      { q: 'Sodium salicylate is acidified in Kolbe’s reaction. Which acid is finally isolated? (Name it.)', a: 'salicylic acid', re: /salicylic|2-hydroxybenzoic/i, steps: ['Sodium salicylate + H⁺ → salicylic acid.', 'Salicylic acid is the precursor of aspirin.'] },
    ];
    const c = pick(cases);
    return { q: c.q, a: c.a, tol: 0, unit: '', check: (v) => c.re.test(String(v)), steps: c.steps };
  },
  'o-williamson': () => {
    const cases = [
      { rx: 'C₂H₅ONa + CH₃I', p: 'C₂H₅OCH₃', why: 'ethyl methyl ether — the alkoxide O attacks the methyl' },
      { rx: 'C₆H₅ONa + CH₃I', p: 'C₆H₅OCH₃', why: 'anisole (methoxybenzene) — the aryl O attacks the methyl, NOT an aryl substitution' },
      { rx: 'CH₃ONa + C₂H₅Br', p: 'CH₃OC₂H₅', why: 'ethyl methyl ether' },
    ];
    const c = pick(cases);
    return {
      q: `What ether is formed from ${c.rx}? (Type the condensed formula.)`,
      a: c.p, tol: 0, unit: '',
      check: (v) => String(v).replace(/[\s–\-—]/g, '').toUpperCase() === c.p.replace(/[\s–\-—]/g, '').toUpperCase(),
      steps: [`${c.rx} → ${c.p}`, c.why],
    };
  },
  'o-ether-cleav': () => {
    const cases = [
      { q: 'C₂H₅–O–C₂H₅ is treated with EXCESS cold concentrated HI. How many moles of C₂H₅I form per mole of ether?', a: 2, tol: 0, unit: 'mol', steps: ['C₂H₅OC₂H₅ + HI → C₂H₅OH + C₂H₅I', 'C₂H₅OH + HI → C₂H₅I + H₂O', 'Net: 2 mol of iodide per mole of ether.'] },
      { q: 'C₆H₅–O–CH₃ is treated with HI. Which iodide is formed? (Give the formula.)', a: 'CH₃I', tol: 0, unit: '', steps: ['An aryl–O bond does not break under HI, so the METHYL group is the one that leaves.', 'Products: C₆H₅OH + CH₃I.'] },
      { q: 'Anisole + HI → phenol + ? (Give the formula of the other product.)', a: 'CH₃I', tol: 0, unit: '', steps: ['C₆H₅OCH₃ + HI → C₆H₅OH + CH₃I', 'The sp³ methyl carbon takes the iodine; the ring carbon stays bonded to oxygen.'] },
      { q: 'How many C–O bonds are broken when excess HI cleaves one mole of diethyl ether completely?', a: 2, tol: 0, unit: '', steps: ['First HI breaks one C–O bond: C₂H₅OC₂H₅ → C₂H₅OH + C₂H₅I.', 'The second HI breaks the alcohol’s C–O bond: C₂H₅OH + HI → C₂H₅I + H₂O.', 'Two C–O bonds in total.'] },
      { q: 'Diethyl ether + HI (cold, dilute, 1 equivalent) gives ethanol and which alkyl iodide? (Give the formula.)', a: 'C₂H₅I', tol: 0, unit: '', steps: ['With only one equivalent the cleavage stops after the first C–O bond.', 'Products: C₂H₅OH + C₂H₅I.'] },
    ];
    const c = pick(cases);
    return { q: c.q, a: c.a, tol: 0, unit: c.unit, check: (v) => (typeof c.a === 'number' ? String(v).replace(/[^0-9.]/g, '') === String(c.a) : String(v).replace(/[\s–\-—]/g, '').toUpperCase().includes(c.a.toUpperCase())), steps: c.steps };
  },
  'o-acidity': () => {
    const sets = [
      { list: ['picric acid', 'p-nitrophenol', 'phenol', 'ethanol'], a: 'picricacid>pnitrophenol>phenol>ethanol', q: 'Order these four by acid strength, strongest first: picric acid, p-nitrophenol, phenol, ethanol.' },
      { list: ['CCl₃COOH', 'CHCl₂COOH', 'CH₂ClCOOH', 'CH₃COOH'], a: 'ccl3cooh>chcl2cooh>ch2clcooh>ch3cooh', q: 'Order these by acid strength, strongest first: CH₃COOH, CH₂ClCOOH, CHCl₂COOH, CCl₃COOH.' },
      { list: ['HCOOH', 'CH₃COOH', 'C₆H₅COOH'], a: 'hcooh>ch3cooh>c6h5cooh', q: 'Order these by acid strength, strongest first: HCOOH, CH₃COOH, C₆H₅COOH.' },
      { list: ['p-nitrophenol', 'phenol', 'p-cresol (p-methylphenol)', 'ethanol'], a: 'pnitrophenol>phenol>pcresol>ethanol', q: 'Order these by acid strength, strongest first: p-nitrophenol, phenol, p-cresol, ethanol.' },
    ];
    const s = pick(sets);
    return {
      q: `${s.q} (Separate with > and no spaces.)`,
      a: s.list.join(' > '), tol: 0, unit: '',
      check: (v) => String(v).toLowerCase().replace(/[\s>–\-—,]/g, '') === s.a,
      steps: ['More electron-withdrawing groups = more stable conjugate base = stronger acid.', `Answer: ${s.list.join(' > ')}`],
    };
  },
  'o-phenol-br2': () => {
    const cases = [
      { re: 'bromine water at room temperature', p: '2,4,6-tribromophenol', why: 'the OH activates the ring so strongly that all three positions go' },
      { re: 'Br₂ in CS₂ at low temperature', p: 'p-bromophenol', why: 'non-polar solvent and cold conditions stop at mono substitution' },
      { re: 'bromine water at room temperature (aniline)', p: '2,4,6-tribromoaniline', why: 'the NH₂ activates the ring even more strongly than OH' },
      { re: 'a dilute aqueous solution of bromine, added dropwise', p: '2,4,6-tribromophenol', why: 'the first drop decolourises instantly and keeps going to the tribromo product' },
    ];
    const c = pick(cases);
    return {
      q: `Phenol + ${c.re}. What is the major product? (Give the name or a condensed formula.)`,
      a: c.p, tol: 0, unit: '',
      check: (v) => /tribromo/i.test(c.p) ? /tribromo/i.test(String(v)) : /(p-|para|4-)?bromophenol/i.test(String(v)),
      steps: [`Product: ${c.p}`, c.why],
    };
  },
  'o-amine-basicity': () => {
    const cases = [
      { q: 'In AQUEOUS solution, which methylamine is the STRONGEST base: CH₃NH₂, (CH₃)₂NH or (CH₃)₃N?', a: '(CH₃)₂NH', re: /dimethyl|\(ch3\)2nh|secondary/i, steps: ['(CH₃)₂NH wins: two +I groups stabilise the cation and its N–H still hydrogen-bonds to water.', '(CH₃)₃N loses because its cation cannot be solvated well.'] },
      { q: 'In the GAS PHASE, which is the strongest base: CH₃NH₂, (CH₃)₂NH or (CH₃)₃N?', a: '(CH₃)₃N', re: /trimethyl|\(ch3\)3n|tertiary/i, steps: ['Without water to solvate, the +I effect decides: three methyl groups = most electron-rich nitrogen.', '(CH₃)₃N is the gas-phase winner.'] },
      { q: 'Which is the WEAKEST base: CH₃NH₂, NH₃ or C₆H₅NH₂?', a: 'C₆H₅NH₂', re: /aniline|c6h5nh2|phenylamine/i, steps: ['Aniline’s lone pair is delocalised into the ring.', 'So aniline is by far the weakest of the three.'] },
      { q: 'Is aniline a stronger or weaker base than ammonia in water? (Answer stronger or weaker.)', a: 'weaker', re: /weak/i, steps: ['pKb aniline ≈ 9.4 vs ammonia 4.75.', 'Delocalisation of the lone pair makes aniline much weaker.'] },
    ];
    const c = pick(cases);
    return { q: c.q, a: c.a, tol: 0, unit: '', check: (v) => c.re.test(String(v)), steps: c.steps };
  },
  'o-hoffmann': () => {
    const cases = [
      { amide: 'ethanamide (CH₃CONH₂)', p: 'CH₃NH₂', name: 'methylamine' },
      { amide: 'propanamide (CH₃CH₂CONH₂)', p: 'CH₃CH₂NH₂', name: 'ethylamine' },
      { amide: 'benzamide (C₆H₅CONH₂)', p: 'C₆H₅NH₂', name: 'aniline' },
      { amide: 'butanamide (CH₃CH₂CH₂CONH₂)', p: 'CH₃CH₂CH₂NH₂', name: 'propylamine' },
    ];
    const c = pick(cases);
    return {
      q: `${c.amide} + Br₂ + 4KOH → ? (Name or formula; one carbon is LOST.)`,
      a: c.p, tol: 0, unit: '',
      check: (v) => String(v).toLowerCase().includes(c.name.split(' ')[0]) || String(v).replace(/[\s–\-—]/g, '').toUpperCase().includes(c.p.replace(/[\s–\-—]/g, '').toUpperCase()),
      steps: [`${c.amide} + Br₂ + 4KOH → ${c.p} (${c.name})`, 'Hoffmann bromamide degradation: the carbonyl carbon leaves as carbonate, so the amine has one carbon fewer.'],
    };
  },
  'o-gabriel': () => {
    const cases = [
      { rx: 'CH₃CH₂Br', p: 'CH₃CH₂NH₂', name: 'ethylamine', re: /ethylamine|ethanamine|ch3ch2nh2|c2h5nh2/i },
      { rx: 'CH₃Br', p: 'CH₃NH₂', name: 'methylamine', re: /methylamine|methanamine|ch3nh2/i },
      { rx: 'CH₃CH₂CH₂Br', p: 'CH₃CH₂CH₂NH₂', name: 'propylamine', re: /propylamine|propan-1-amine|ch3ch2ch2nh2/i },
      { rx: 'C₆H₅CH₂Cl', p: 'C₆H₅CH₂NH₂', name: 'benzylamine', re: /benzylamine|phenylmethanamine|c6h5ch2nh2/i },
    ];
    const c = pick(cases);
    return {
      q: `Gabriel phthalimide synthesis with ${c.rx}, then hydrolysis, gives which amine? (Name or formula.)`,
      a: c.p, tol: 0, unit: '',
      check: (v) => c.re.test(String(v)),
      steps: [`Potassium phthalimide + ${c.rx} → the N-alkylphthalimide`, `Hydrolysis gives ${c.p} (${c.name}) — a pure PRIMARY amine.`, 'It cannot make aromatic amines: aryl halides will not react with the phthalimide anion.'],
    };
  },
  'o-tests': () => {
    const cases = [
      { amine: 'CH₃NH₂ (1°)', car: 'positive', hins: 'soluble in KOH' },
      { amine: '(CH₃)₂NH (2°)', car: 'negative', hins: 'insoluble in KOH' },
      { amine: '(CH₃)₃N (3°)', car: 'negative', hins: 'no reaction with benzenesulphonyl chloride' },
    ];
    const c = pick(cases);
    return {
      q: `Is the carbylamine test with ${c.amine} positive or negative? (Answer positive or negative.)`,
      a: c.car, tol: 0, unit: '',
      check: (v) => /^p/i.test(String(v).trim()) === (c.car === 'positive'),
      steps: [c.car, `Hinsberg with this amine: ${c.hins}`],
    };
  },
  'o-hno2': () => {
    const cases = [
      { amine: 'CH₃NH₂ (1° aliphatic)', p: 'CH₃OH + N₂↑', why: 'brisk effervescence of nitrogen, alcohol formed' },
      { amine: 'C₆H₅NH₂ (1° aromatic)', p: 'C₆H₅N₂⁺Cl⁻', why: 'a stable diazonium salt at 273–278 K, no gas' },
      { amine: '(CH₃)₂NH (2°)', p: 'N-nitrosamine (yellow oil)', why: 'no gas, a yellow oily N-nitroso compound' },
      { amine: '(CH₃)₃N (3°)', p: 'no reaction (just a salt)', why: 'no N–H to nitrosate, so the amine only protonates' },
    ];
    const c = pick(cases);
    return {
      q: `${c.amine} + NaNO₂/HCl at 273–278 K. Does the reaction give a GAS? (yes or no.)`,
      a: /↑/.test(c.p) ? 'yes' : 'no', tol: 0, unit: '',
      check: (v) => /^y/i.test(String(v).trim()) === /↑/.test(c.p),
      steps: [`Product: ${c.p}`, c.why],
    };
  },
  'o-sandmeyer': {
    toString: () => '',
  },
  'o-azo': () => {
    const cases = [
      { partner: 'phenol at pH 9–10', p: 'p-hydroxyazobenzene (orange)', why: 'coupling with a phenol gives an orange azo dye' },
      { partner: 'aniline at pH 4–5', p: 'p-aminoazobenzene (yellow)', why: 'coupling with an amine gives a yellow azo dye' },
      { partner: '2-naphthol in alkaline solution', p: 'an orange-red azo dye', why: 'naphthol couples even faster than phenol and gives the deep orange-red of para-red type dyes' },
      { partner: 'N,N-dimethylaniline in weakly acidic solution', p: 'p-dimethylaminoazobenzene (yellow)', why: 'a tertiary aromatic amine couples at the para position to give a yellow dye' },
      { partner: 'phenol with a large excess of diazonium salt', p: 'benzene-1,2,4-tris(azo) dye', why: 'phenol can couple more than once, though the mono product is the one ISC asks for' },
    ];
    const c = pick(cases);
    return {
      q: `Benzenediazonium chloride + ${c.partner}. What colour is the dye? (Name the colour.)`,
      a: /orange/.test(c.p) ? 'orange' : /yellow/.test(c.p) ? 'yellow' : 'orange-red', tol: 0, unit: '',
      check: (v) => /orange/.test(c.p) ? /orang|red/i.test(String(v)) : /yellow/.test(c.p) ? /yellow|orang|red/i.test(String(v)) : /orang|red/i.test(String(v)),
      steps: [`Product: ${c.p}`, c.why],
    };
  },
  'o-aniline-protect': () => {
    const cases = [
      { q: 'Aniline is acetylated, then brominated with Br₂ in water, then hydrolysed. How many bromine atoms end up on the ring?', a: 1, steps: ['Acetanilide is less activated than aniline, so only ONE Br goes on.', 'Br₂ → p-bromoacetanilide', 'H⁺/H₂O removes the acetyl group to give p-bromoaniline.'] },
      { q: 'Which reagent is used to protect the –NH₂ group of aniline before bromination? (Give the formula.)', a: 'CH₃COCl', steps: ['Acetyl chloride (or acetic anhydride) turns aniline into acetanilide.', 'The –NHAc group is still o/p directing but far less activating, so mono-bromination becomes possible.'] },
      { q: 'Which reagent hydrolyses the acetyl group back off after bromination? (Answer acid or alkali.)', a: 'acid', steps: ['Dilute H₂SO₄/HCl with heat hydrolyses the amide.', 'That regenerates the free –NH₂, giving p-bromoaniline.'] },
      { q: 'What is the direct product if aniline is brominated WITHOUT protection? (Give the name.)', a: '2,4,6-tribromoaniline', steps: ['Unprotected aniline is so activated that bromine water tribrominates it instantly.', 'The white precipitate is 2,4,6-tribromoaniline.'] },
    ];
    const c = pick(cases);
    return { q: c.q, a: c.a, tol: 0, unit: '', steps: c.steps,
      check: (v) => (typeof c.a === 'number'
        ? (parseNumeric(v) !== null && Math.abs(parseNumeric(v) - c.a) < 1e-6)
        : String(v).toLowerCase().includes(String(c.a).toLowerCase())) };
  },
  'o-glucose': () => {
    const cases = [
      { re: 'HI/Δ (prolonged)', p: 'n-hexane', why: 'proves a straight six-carbon chain: all the C atoms are joined in a row' },
      { re: 'Br₂ water', p: 'gluconic acid', why: 'a mild oxidant that touches only the aldehyde' },
      { re: 'conc. HNO₃', p: 'saccharic acid', why: 'a stronger oxidant that oxidises BOTH ends' },
      { re: 'Na/Hg + H₂O', p: 'sorbitol', why: 'a reduction of the aldehyde to a CH₂OH' },
      { re: 'PhNHNH₂ + Δ', p: 'glucosazone', why: 'one molecule each of glucose, fructose and mannose gives the same osazone' },
    ];
    const c = pick(cases);
    return {
      q: `What does D-glucose give with ${c.re}? (Name the product.)`,
      a: c.p, tol: 0, unit: '',
      check: (v) => String(v).toLowerCase().includes(c.p.split(' ')[0]) || String(v).toLowerCase().includes(c.p.replace(/n-/, '').split(' ')[0]),
      steps: [`Product: ${c.p}`, c.why],
    };
  },
  'o-sugars': () => {
    const cases = [
      { s: 'sucrose', r: false }, { s: 'maltose', r: true }, { s: 'lactose', r: true },
      { s: 'glucose', r: true }, { s: 'fructose', r: true },
    ];
    const c = pick(cases);
    return {
      q: `Is ${c.s} a reducing sugar? (yes or no.)`,
      a: c.r ? 'yes' : 'no', tol: 0, unit: '',
      check: (v) => /^y/i.test(String(v).trim()) === c.r,
      steps: [c.r ? 'Reducing' : 'Non-reducing', c.r ? 'It has a free anomeric carbon, so it opens to the aldehyde/ketone and reduces Tollens and Fehlings.' : 'Both anomeric carbons are locked in the glycosidic bond, so it cannot open to a carbonyl.'],
    };
  },
  'o-bond': () => {
    const cases = [
      { unit: 'amino acids in a protein', bond: 'peptide' },
      { unit: 'two monosaccharides in a disaccharide', bond: 'glycosidic' },
      { unit: 'sugars and phosphates in DNA', bond: 'phosphodiester' },
    ];
    const c = pick(cases);
    return {
      q: `Which bond joins ${c.unit}: peptide, glycosidic or phosphodiester?`,
      a: c.bond, tol: 0, unit: '',
      check: (v) => String(v).toLowerCase().includes(c.bond),
      steps: [`${c.bond} bond`, 'Peptide = –CO–NH– · glycosidic = C–O–C · phosphodiester = sugar–O–P–O–sugar.'],
    };
  },
};


/* Two more named-reaction entries, practiced rather than merely stated. */
DRILLS['o-chloroform'] = () => {
  const cases = [
    { q: 'Chloroform is kept in a dark amber bottle. Which gas builds up in a light-exposed, air-filled bottle?', a: 'phosgene', name: 'phosgene (COCl₂)', why: '2CHCl₃ + O₂ (light) → 2COCl₂ + 2HCl — phosgene is the poisonous oxidation product.' },
    { q: 'Bottles of chloroform contain about 1 % ethanol. Which poisonous impurity does the ethanol destroy?', a: 'phosgene', name: 'phosgene', why: 'COCl₂ + 2C₂H₅OH → diethyl carbonate + 2HCl, so the ethanol converts phosgene into a harmless ester.' },
    { q: 'What is the IUPAC name of the compound called chloroform?', a: 'trichloromethane', name: 'trichloromethane', why: 'CHCl₃ = trichloromethane.' },
  ];
  const c = pick(cases);
  return {
    q: c.q, a: c.a, tol: 0, unit: '',
    check: (v) => String(v).toLowerCase().includes(c.a),
    steps: [c.name, c.why],
  };
};

DRILLS['o-dehydration'] = () => {
  const cases = [
    { al: 'propan-1-ol', p: 'propene', why: 'R–CH₂–CH₂OH loses water across the C–C bond' },
    { al: 'butan-2-ol', p: 'but-2-ene', why: 'Zaitsev: the more substituted alkene is the major product' },
    { al: 'butan-1-ol', p: 'but-1-ene', why: 'only one β-carbon is available, so but-1-ene is the product' },
    { al: '2-methylpropan-2-ol', p: '2-methylpropene', why: 'tertiary alcohol — dehydrates at the lowest temperature' },
  ];
  const c = pick(cases);
  return {
    q: `Which alkene is the major product when ${c.al} is heated with concentrated H₂SO₄? (Name it.)`,
    a: c.p, tol: 0, unit: '',
    check: (v) => String(v).toLowerCase().replace(/[\s–\-—]/g, '').includes(c.p.replace(/[\s–\-—]/g, '')),
    steps: [`${c.al} → ${c.p} + H₂O`, c.why],
  };
};

function none() { return null; }

/* Some formulas are far easier to practise as one-liners than as generators. */
DRILLS['o-sandmeyer'] = () => {
  const cases = [
    { re: 'Cu₂Cl₂/HCl', p: 'chlorobenzene' },
    { re: 'Cu₂Br₂/HBr', p: 'bromobenzene' },
    { re: 'KI (warm)', p: 'iodobenzene' },
    { re: 'HBF₄ then heat', p: 'fluorobenzene', note: 'Balz–Schiemann' },
    { re: 'H₃PO₂', p: 'benzene' },
    { re: 'warm H₂O', p: 'phenol' },
    { re: 'CuCN/KCN', p: 'benzonitrile' },
  ];
  const c = pick(cases);
  return {
    q: `Benzenediazonium chloride + ${c.re} → ? (Name the product.)`,
    a: c.p, tol: 0, unit: '',
    check: (v) => String(v).toLowerCase().includes(c.p.slice(0, 6)),
    steps: [`Product: ${c.p}${c.note ? ` (the ${c.note} reaction)` : ''}`],
  };
};

/* ------------------------------------------------------------------ exports */
/**
 * Rounds 1-3 gave each formula a single generator, so "mastery" could be earned
 * by answering the same sentence five times with different numbers. Round 4
 * replaces that with a FORMAT library (./drills/index.js): every formula offers
 * several genuinely different shapes of question — direct substitution,
 * rearrangement, a multi-step calculation, a ranking, and an explanation — and
 * each format has to be cleared on its own.
 */
import { drawFor, formatsFor, FORMAT_TARGET, FORMAT_LABEL, TEMPLATE_COUNT as TEMPLATES } from './drills/index.js';

/** How many questions it takes to "master" one formula (legacy count, kept for the UI). */
export const MASTERY_TARGET = 5;
export { FORMAT_TARGET, FORMAT_LABEL };
export const FORMATS_PER_FORMULA = formatsFor;
export const TEMPLATE_COUNT = TEMPLATES;

/**
 * The drill for a formula: a zero-argument function that draws one fresh
 * question. Pass a format name to force a particular shape of question.
 */
export function drillFor(formula, fmt) {
  return () => {
    const q = drawFor(formula.id, fmt);
    if (q) return q;
    // fallback (should not happen): the sheet's worked example, unchanged
    return {
      fmt: 'direct',
      q: formula.ex.q,
      a: formula.ex.a, tol: 0, unit: '',
      check: (v) => String(v).toLowerCase().includes(String(formula.ex.a).toLowerCase().slice(0, 6)),
      steps: formula.ex.steps,
    };
  };
}

export const DRILL_COUNT = Object.keys(DRILLS).length;

/** Words shown as tappable chips for a formula's naming questions. */
export function wordsFor(formulaId) {
  return DRILL_WORDS[formulaId] || [];
}

/* ------------------------------------------------------------------ word banks */
/**
 * Recognition answers are made of a small vocabulary; giving the student those
 * words as tappable chips turns "I know it but cannot spell it on a phone" into
 * a non-problem — without handing them the answer, because every chip in the
 * bank is a legitimate option and several are wrong.
 */
export const DRILL_WORDS = {
  'o-sn': ['SN1', 'SN2', 'both', 'neither'],
  'o-markov': ['CH₃', 'CH₂', 'CH', 'Br', 'Cl', 'CH₃Br', 'CH₂Br'],
  'o-finkelstein': ['F', 'Cl', 'Br', 'I'],
  'o-grignard': ['CH₃', 'C₂H₅', 'OH', 'CH₂OH', 'CH(OH)', 'COOH', 'CO', '(CH₃)₃C'],
  'o-wurtz': ['CH₃', 'C₂H₅', '(CH₃)₂CH', 'C₆H₅', 'butane', 'ethane'],
  'o-iodoform': ['yes', 'no'],
  'o-lucas': ['instant', '5 min', 'slow'],
  'o-oxidation': ['CH₃CHO', 'CH₃COCH₃', 'no reaction', 'C₆H₅CHO'],
  'o-williamson': ['C₂H₅OCH₃', 'C₆H₅OCH₃', 'CH₃OC₂H₅'],
  'o-reimer': ['salicylaldehyde', 'salicylic acid', 'ortho', 'meta', 'para'],
  'o-kolbe': ['salicylic acid', 'CO₂', 'ortho', 'meta', 'para'],
  'o-ether-cleav': ['CH₃I', 'C₂H₅I', '2', '1'],
  'o-acidity': ['>', 'picric acid', 'p-nitrophenol', 'phenol', 'ethanol', 'CCl₃COOH', 'CHCl₂COOH', 'CH₂ClCOOH', 'CH₃COOH', 'HCOOH', 'C₆H₅COOH'],
  'o-phenol-br2': ['2,4,6-tribromophenol', 'p-bromophenol', '2,4,6-tribromoaniline'],
  'o-amine-basicity': ['(CH₃)₂NH', '(CH₃)₃N', 'C₆H₅NH₂', 'weaker', 'stronger'],
  'o-hoffmann': ['methylamine', 'ethylamine', 'propylamine', 'aniline'],
  'o-gabriel': ['CH₃NH₂', 'C₂H₅NH₂', 'C₆H₅NH₂', 'propylamine'],
  'o-tests': ['positive', 'negative'],
  'o-hno2': ['yes', 'no'],
  'o-sandmeyer': ['chlorobenzene', 'bromobenzene', 'iodobenzene', 'fluorobenzene', 'benzene', 'phenol', 'benzonitrile'],
  'o-azo': ['orange', 'yellow', 'orange-red'],
  'o-aniline-protect': ['1', '2', '3', 'CH₃COCl', 'acid', 'alkali', '2,4,6-tribromoaniline'],
  'o-glucose': ['n-hexane', 'gluconic acid', 'saccharic acid', 'sorbitol', 'glucosazone'],
  'o-sugars': ['yes', 'no'],
  'o-bond': ['peptide', 'glycosidic', 'phosphodiester'],
  'o-chloroform': ['phosgene', 'trichloromethane'],
  'o-dehydration': ['propene', 'but-1-ene', 'but-2-ene', '2-methylpropene'],
};
