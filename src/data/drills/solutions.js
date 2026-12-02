// ============ Solutions: many question formats, multi-step included ============
import { pick, nice, sci, sup, num, txt, table } from './_helpers.js';

const RECIP = {
  'p-henry': [
    /* forward: p and K -> x */
    num('direct', () => {
      const Kh = pick([2.5e4, 3.4e4, 5.0e4, 6.8e4, 8.1e4, 1.2e5]);
      const p = nice(0.2, 3, 0.1);
      const x = p / Kh;
      return { q: `Henry’s law constant for a gas in water is Kₕ = ${sci(Kh)} atm at 298 K. Its partial pressure above the water is ${p} atm. Find the mole fraction of the dissolved gas.`, a: x, steps: ['p = Kₕ · x  ⇒  x = p / Kₕ', `x = ${p} / (${sci(Kh)})`, `x = ${sci(x)}`] };
    }),
    /* inverse: x and K -> p */
    () => {
      const Kh = pick([1.6e5, 2.2e5, 3.4e4, 7.6e4]);
      const x = pick([1e-5, 2e-5, 5e-5, 1e-4, 3e-4]);
      const p = Kh * x;
      return { fmt: 'inverse', q: `The mole fraction of a gas dissolved in water is ${sci(x)} at 298 K, and Kₕ = ${sci(Kh)} atm. What partial pressure of the gas must be maintained above the liquid (atm)?`, a: p, unit: 'atm', steps: ['p = Kₕ · x', `p = ${sci(Kh)} × ${sci(x)}`, `p = ${sci(p)} atm`] };
    },
    /* compare two gases */
    () => {
      const KhA = pick([1.67e8, 1.6e9, 7.6e8, 4.34e4]);
      const KhB = KhA * pick([2, 5, 10]);
      const p = nice(0.2, 2, 0.1);
      const xA = p / KhA;
      const xB = p / KhB;
      return { fmt: 'compare', q: `At the same partial pressure of ${p} atm, gas A has Kₕ = ${sci(KhA)} Pa and gas B has Kₕ = ${sci(KhB)} Pa. How many times MORE soluble is gas A than gas B?`, a: xA / xB, steps: ['x = p/Kₕ, so the ratio of solubilities is Kₕ(B)/Kₕ(A)', `ratio = ${sci(KhB)} / ${sci(KhA)} = ${(KhB / KhA).toFixed(1)}`, 'Gas A is that many times more soluble.'] };
    },
    /* temperature argument */
    txt('reasoning', 'Kₕ of a gas in water increases with temperature. Does its solubility at constant pressure increase or decrease? (answer: increases / decreases)', 'decreases', ['x = p / Kₕ: if Kₕ goes UP, x must go DOWN.', 'So solubility decreases with temperature.'], /decreas|falls|lower/i),
    /* which of a list is most soluble */
    () => {
      const gases = [
        { g: 'CO₂', K: 1.67e8 }, { g: 'O₂', K: 7.6e8 }, { g: 'N₂', K: 1.6e9 }, { g: 'He', K: 1.4e5 },
      ].sort(() => Math.random() - 0.5);
      const best = gases.slice().sort((a, b) => a.K - b.K)[0];
      return { fmt: 'compare', q: `At 298 K the Kₕ values are ${gases.map((x) => `${x.g}: ${sci(x.K)} Pa`).join(', ')}. Which gas is the MOST soluble at the same partial pressure?`, a: best.g, options: gases.map((x) => x.g), steps: ['Solubility x = p/Kₕ, so the SMALLEST Kₕ gives the largest mole fraction.', `Smallest Kₕ belongs to ${best.g}.`], check: (v) => String(v).toLowerCase().replace(/[₀-₉]/g, '').trim().includes(best.g.toLowerCase()) };
    },
  ],

  'p-raoult': [
    num('direct', () => {
      const p1 = nice(60, 120, 5); const p2 = nice(30, 90, 5); const x1 = nice(0.2, 0.8, 0.05);
      const P = x1 * p1 + (1 - x1) * p2;
      return { q: `Two liquids form an ideal mixture. Pure A has p° = ${p1} mm Hg, pure B has p° = ${p2} mm Hg, and the mole fraction of A is ${x1}. Find the total vapour pressure (mm Hg).`, a: P, unit: 'mm Hg', steps: ['P = x₁p₁° + x₂p₂°', `P = ${x1} × ${p1} + ${(1 - x1).toFixed(2)} × ${p2}`, `P = ${P.toFixed(2)} mm Hg`] };
    }),
    /* partial pressure of one component */
    () => {
      const p1 = nice(70, 120, 5), p2 = nice(40, 90, 5), x1 = nice(0.25, 0.75, 0.05);
      const pa = x1 * p1;
      return { fmt: 'inverse', q: `In an ideal mixture of A and B, p°(A) = ${p1} mm Hg and the liquid mole fraction of A is ${x1}. What is the PARTIAL vapour pressure of A (mm Hg)? (p°(B) = ${p2} mm Hg is extra information.)`, a: pa, unit: 'mm Hg', steps: ['p(A) = x₁ p₁° — Raoult’s law for one component', `p(A) = ${x1} × ${p1} = ${pa.toFixed(2)} mm Hg`, 'B’s vapour pressure is not needed for this one.'] };
    },
    /* solve for mole fraction */
    () => {
      const p1 = nice(80, 120, 5), p2 = nice(40, 70, 5), x1 = nice(0.2, 0.8, 0.05);
      const P = x1 * p1 + (1 - x1) * p2;
      return { fmt: 'inverse', q: `For an ideal A–B mixture, p°(A) = ${p1} mm Hg and p°(B) = ${p2} mm Hg. The measured total pressure is ${P.toFixed(1)} mm Hg. Find the mole fraction of A in the liquid (2 d.p.).`, a: x1, steps: ['P = x₁p₁° + (1 − x₁)p₂°  ⇒  x₁ = (P − p₂°)/(p₁° − p₂°)', `x₁ = (${P.toFixed(1)} − ${p2})/(${p1} − ${p2})`, `x₁ = ${x1.toFixed(3)}`] };
    },
    /* vapour composition -> mole fraction in vapour */
    () => {
      const p1 = nice(80, 120, 5), p2 = nice(40, 70, 5), x1 = nice(0.2, 0.8, 0.05);
      const P = x1 * p1 + (1 - x1) * p2;
      const y1 = (x1 * p1) / P;
      return { fmt: 'multi-step', q: `An ideal mixture has p°(A) = ${p1} mm Hg, p°(B) = ${p2} mm Hg and x(A) = ${x1}. Calculate the mole fraction of A in the VAPOUR above it (3 d.p.). This is a two-step question.`, a: y1, steps: ['Step 1 — total pressure: P = x₁p₁° + x₂p₂°', `P = ${x1} × ${p1} + ${(1 - x1).toFixed(2)} × ${p2} = ${P.toFixed(2)} mm Hg`, 'Step 2 — vapour composition: y₁ = p₁/P = x₁p₁°/P', `y₁ = ${(x1 * p1).toFixed(2)} / ${P.toFixed(2)} = ${y1.toFixed(3)}`] };
    },
    txt('reasoning', 'Two liquids with p°(A) = 60 and p°(B) = 90 mm Hg are mixed. In the VAPOUR, which component has the larger mole fraction? (answer A or B)', 'B', ['B is the more volatile liquid (higher p°).', 'The vapour is always richer in the more volatile component, so B dominates.'], /^b\b|b$|pure b|component b/i),
  ],

  'p-rlvp': [
    num('direct', () => {
      const p0 = pick([17.5, 23.8, 31.8, 92.5, 118.2]);
      const xs = nice(0.02, 0.2, 0.01);
      const drop = p0 * xs;
      return { q: `The vapour pressure of pure water at this temperature is ${p0} mm Hg. An aqueous solution has solute mole fraction x₂ = ${xs}. Find the lowering of vapour pressure (mm Hg).`, a: drop, unit: 'mm Hg', steps: ['Δp = x₂ · p°', `Δp = ${xs} × ${p0} = ${drop.toFixed(3)} mm Hg`] };
    }),
    /* relative lowering -> mole fraction */
    () => {
      const p0 = pick([20, 25, 30, 40, 50]);
      const xs = nice(0.02, 0.15, 0.01);
      const p = p0 * (1 - xs);
      return { fmt: 'inverse', q: `Pure solvent has p° = ${p0} mm Hg; a solution of a non-volatile solute has p = ${p.toFixed(2)} mm Hg. Find the mole fraction of the solute (3 d.p.).`, a: xs, steps: ['(p° − p)/p° = x₂', `(${p0} − ${p.toFixed(2)})/${p0} = ${xs.toFixed(4)}`, `x₂ = ${xs.toFixed(3)}`] };
    },
    /* multi-step: molar mass from RLVP */
    () => {
      const w2 = nice(1, 10, 0.5), w1 = pick([90, 100, 180, 200]), M1 = 18;
      const xs = nice(0.01, 0.08, 0.005);
      const n2 = (xs * (w1 / M1)) / (1 - xs);
      const M2 = w2 / n2;
      return { fmt: 'multi-step', q: `${w1} g of water contains ${w2} g of a non-volatile solute. The relative lowering of vapour pressure is ${xs}. Calculate the molar mass of the solute (g mol⁻¹). Two steps: find the moles of solute, then divide.`, a: M2, steps: [`n(water) = ${w1}/18 = ${(w1 / 18).toFixed(3)} mol`, `x₂ = n₂/(n₁+n₂) = ${xs} ⇒ n₂ = ${n2.toFixed(4)} mol`, `M = ${w2}/${n2.toFixed(4)} = ${M2.toFixed(1)} g mol⁻¹`] };
    },
    txt('reasoning', 'Why does the relative lowering of vapour pressure depend only on the NUMBER of solute particles and not on their identity?', 'colligative', ['It is a colligative property: what matters is how many particles occupy the surface.', 'More particles = fewer solvent molecules at the surface = lower vapour pressure, regardless of what those particles are.'], /colligat|number of particles|particle count|count of particles/i),
  ],

  'p-dtb': [
    num('direct', () => {
      const Kb = pick([0.512, 0.52, 2.53, 3.63]);
      const m = nice(0.1, 2, 0.1), i = pick([1, 2, 3]);
      const dT = i * Kb * m;
      return { q: `A solution is ${m} molal in a solute with van’t Hoff factor i = ${i}. Kᵦ for the solvent is ${Kb} K kg mol⁻¹. Find the boiling point elevation (K).`, a: dT, unit: 'K', steps: ['ΔTᵦ = i · Kᵦ · m', `ΔTᵦ = ${i} × ${Kb} × ${m}`, `ΔTᵦ = ${dT.toFixed(3)} K`] };
    }),
    /* find molality */
    () => {
      const Kb = pick([0.512, 0.52, 2.53]), dT = nice(0.1, 1.5, 0.05), i = pick([1, 2, 3]);
      const m = dT / (i * Kb);
      return { fmt: 'inverse', q: `An aqueous solution boils ${dT.toFixed(2)} K above the pure solvent (Kᵦ = ${Kb}). The solute has i = ${i}. Find the molality (3 d.p.).`, a: m, steps: ['ΔTᵦ = i·Kᵦ·m ⇒ m = ΔTᵦ/(i·Kᵦ)', `m = ${dT.toFixed(2)}/(${i} × ${Kb})`, `m = ${m.toFixed(3)} mol kg⁻¹`] };
    },
    /* multi-step: molar mass from boiling point elevation */
    () => {
      const Kb = 0.512, w2 = nice(2, 20, 0.5), w1 = pick([100, 200, 250]), dT = nice(0.05, 0.6, 0.01);
      const m = dT / Kb;
      const n2 = m * (w1 / 1000);
      const M = w2 / n2;
      return { fmt: 'multi-step', q: `${w2} g of a non-volatile, non-dissociating solute is dissolved in ${w1} g of water. The solution boils ${dT.toFixed(2)} K above 373 K (Kᵦ = 0.512). Find the molar mass of the solute.`, a: M, steps: [`m = ΔTᵦ/Kᵦ = ${dT.toFixed(2)}/0.512 = ${m.toFixed(3)} mol kg⁻¹`, `moles of solute = m × kg solvent = ${m.toFixed(3)} × ${w1 / 1000} = ${n2.toFixed(4)}`, `M = ${w2}/${n2.toFixed(4)} = ${M.toFixed(1)} g mol⁻¹`] };
    },
    /* boiling point of the solution itself */
    () => {
      const m = nice(0.2, 1.5, 0.1), i = pick([1, 2]);
      const bp = 373.15 + i * 0.512 * m;
      return { fmt: 'inverse', q: `An aqueous solution is ${m} molal in a solute with i = ${i}. What is the BOILING POINT of the solution in K? (Kᵦ = 0.512, pure water boils at 373.15 K.)`, a: bp, unit: 'K', tol: 0.05, steps: ['ΔTᵦ = i·Kᵦ·m', `ΔTᵦ = ${i} × 0.512 × ${m} = ${(i * 0.512 * m).toFixed(3)} K`, `boiling point = 373.15 + ${(i * 0.512 * m).toFixed(3)} = ${bp.toFixed(2)} K`] };
    },
  ],

  'p-dtf': [
    num('direct', () => {
      const Kf = pick([1.86, 5.12, 4.9]); const m = nice(0.2, 2.5, 0.1); const i = pick([1, 2, 3]);
      const dT = i * Kf * m;
      return { q: `For this solvent Kբ = ${Kf} K kg mol⁻¹. A solution is ${m} molal with i = ${i}. Find the freezing point depression (K).`, a: dT, unit: 'K', steps: ['ΔTբ = i · Kբ · m', `ΔTբ = ${i} × ${Kf} × ${m}`, `ΔTբ = ${dT.toFixed(3)} K`] };
    }),
    /* the standard M2 formula from the sheet */
    () => {
      const Kf = 1.86, w2 = nice(1, 10, 0.5), w1 = pick([50, 100, 200]), dT = nice(0.1, 2, 0.05);
      const M = (1000 * Kf * w2) / (w1 * dT);
      return { fmt: 'inverse', q: `Using the sheet formula M₂ = 1000·Kբ·w₂/(w₁·ΔTբ): ${w2} g of solute in ${w1} g of water lowers the freezing point by ${dT.toFixed(2)} K (Kբ = 1.86). Find M₂.`, a: M, steps: ['M₂ = 1000 Kբ w₂ / (w₁ ΔTբ)', `M₂ = 1000 × 1.86 × ${w2} / (${w1} × ${dT.toFixed(2)})`, `M₂ = ${M.toFixed(1)} g mol⁻¹`] };
    },
    /* freezing point of the solution */
    () => {
      const m = nice(0.1, 1.2, 0.1), i = pick([1, 2, 3]);
      const fp = 273.15 - i * 1.86 * m;
      return { fmt: 'inverse', q: `An aqueous solution is ${m} molal with i = ${i}. Find its FREEZING POINT in K (Kբ = 1.86, water freezes at 273.15 K).`, a: fp, unit: 'K', tol: 0.05, steps: ['ΔTբ = i·Kբ·m', `ΔTբ = ${i} × 1.86 × ${m} = ${(i * 1.86 * m).toFixed(3)} K`, `freezing point = 273.15 − ${(i * 1.86 * m).toFixed(3)} = ${fp.toFixed(2)} K`] };
    },
    /* which solution freezes lowest — reasoning */
    () => {
      const opts = [
        { s: '0.1 m glucose', i: 1 }, { s: '0.1 m NaCl', i: 2 }, { s: '0.1 m CaCl₂', i: 3 }, { s: '0.1 m Al₂(SO₄)₃', i: 5 },
      ].sort(() => Math.random() - 0.5);
      const best = opts.slice().sort((a, b) => b.i - a.i)[0];
      return { fmt: 'compare', q: `Which of these has the LOWEST freezing point: ${opts.map((o) => o.s).join(', ')}?`, a: best.s, options: opts.map((o) => o.s), steps: ['ΔTբ ∝ i × m; all have m = 0.1, so the largest i wins.', `${best.s} gives i = ${best.i}, the largest particle count.`], check: (v) => String(v).toLowerCase().includes(best.s.split(' ')[1].toLowerCase().slice(0, 4)) };
    },
  ],

  'p-osmotic': [
    num('direct', () => {
      const M = pick([180, 342, 60, 58.5]); const w = nice(1, 20, 0.5);
      const Vml = pick([100, 200, 250, 500]); const T = pick([298, 300, 310, 273]); const i = pick([1, 2]);
      const C = (w / M) / (Vml / 1000);
      const pi = i * C * 0.0821 * T;
      return { q: `${w} g of a solute of molar mass ${M} g mol⁻¹ is dissolved to make ${Vml} mL of solution at ${T} K. With i = ${i}, find the osmotic pressure (atm). R = 0.0821.`, a: pi, unit: 'atm', steps: [`C = (${w}/${M}) / ${Vml / 1000} = ${C.toFixed(4)} mol L⁻¹`, 'π = iCRT', `π = ${i} × ${C.toFixed(4)} × 0.0821 × ${T} = ${pi.toFixed(3)} atm`] };
    }),
    /* molar mass from osmotic pressure */
    () => {
      const pi = nice(0.5, 5, 0.1), Vml = pick([100, 200, 250]), T = pick([298, 300]), w = nice(0.5, 8, 0.1);
      const C = pi / (0.0821 * T);
      const M = w / (C * (Vml / 1000));
      return { fmt: 'inverse', q: `${w} g of a solute in ${Vml} mL of solution gives an osmotic pressure of ${pi} atm at ${T} K. Find its molar mass (R = 0.0821).`, a: M, steps: [`C = π/(RT) = ${pi}/(0.0821 × ${T}) = ${C.toFixed(4)} mol L⁻¹`, `moles = C × V = ${C.toFixed(4)} × ${Vml / 1000} = ${(C * Vml / 1000).toFixed(5)}`, `M = ${w}/${(C * Vml / 1000).toFixed(5)} = ${M.toFixed(1)} g mol⁻¹`] };
    },
    /* isotonic comparison, multi-step with i */
    () => {
      const C1 = nice(0.05, 0.2, 0.01), i1 = 2, i2 = 1, M2 = pick([180, 342, 60]);
      const C2 = (i1 * C1) / i2;
      const gL = C2 * M2;
      return { fmt: 'multi-step', q: `A glucose solution is isotonic with a ${C1} M NaCl solution. Given i(NaCl) = 2 and i(glucose) = 1, find the mass of glucose (M = ${M2}) per litre of the glucose solution.`, a: gL, steps: ['Isotonic ⇒ equal osmotic pressure ⇒ i₁C₁ = i₂C₂', `2 × ${C1} = 1 × C₂ ⇒ C₂ = ${C2.toFixed(3)} M`, `mass per litre = ${C2.toFixed(3)} × ${M2} = ${gL.toFixed(2)} g L⁻¹`] };
    },
    txt('reasoning', 'Which aqueous solution has the HIGHER osmotic pressure at the same temperature: 0.1 M glucose or 0.1 M NaCl? Answer glucose or NaCl.', 'NaCl', ['π = iCRT, and NaCl gives i = 2 while glucose gives i = 1.', 'So NaCl has twice the particle count and twice the osmotic pressure.'], /nacl|salt/i),
  ],

  'p-vant': [
    num('direct', () => {
      const n = pick([2, 3, 4, 5]); const al = pick([0.4, 0.5, 0.6, 0.75, 0.8]);
      const i = 1 + (n - 1) * al;
      return { q: `A solute dissociates into n = ${n} ions and is ${Math.round(al * 100)} % dissociated. Calculate the van’t Hoff factor i.`, a: i, steps: ['i = 1 + (n − 1)α', `i = 1 + (${n} − 1) × ${al}`, `i = ${i.toFixed(2)}`] };
    }),
    /* inverse: degree of dissociation from i */
    () => {
      const n = pick([2, 3, 4]), al = pick([0.25, 0.4, 0.5, 0.6, 0.75]);
      const i = 1 + (n - 1) * al;
      return { fmt: 'inverse', q: `A solute that would give n = ${n} ions shows a van’t Hoff factor of i = ${i.toFixed(2)}. Find its degree of dissociation (2 d.p.).`, a: al, steps: ['i = 1 + (n−1)α ⇒ α = (i − 1)/(n − 1)', `α = (${i.toFixed(2)} − 1)/(${n} − 1) = ${al.toFixed(3)}`, `α = ${al.toFixed(2)}`] };
    },
    /* association (dimerisation) */
    () => {
      const al = pick([0.3, 0.4, 0.5, 0.6]);
      const i = 1 - al / 2;
      return { fmt: 'inverse', q: `A carboxylic acid associates into dimers in benzene, and ${Math.round(al * 100)} % of it has dimerised. Find i (3 d.p.).`, a: i, steps: ['For association into dimers: i = 1 − α/2', `i = 1 − ${al}/2 = ${i.toFixed(3)}`, 'i is always less than 1 when particles associate.'] };
    },
    /* multi-step: particles present */
    () => {
      const n0 = pick([0.1, 0.2, 0.3]), al = pick([0.4, 0.5, 0.6, 0.8]), n = pick([2, 3, 4]);
      const i = 1 + (n - 1) * al;
      const particles = i * n0;
      return { fmt: 'multi-step', q: `${n0} mol of a solute that gives n = ${n} ions is ${Math.round(al * 100)} % dissociated. How many moles of particles are present in total?`, a: particles, unit: 'mol', steps: [`i = 1 + (${n} − 1) × ${al} = ${i.toFixed(2)}`, 'particles present = i × moles of formula units', `${i.toFixed(2)} × ${n0} = ${particles.toFixed(3)} mol`] };
    },
  ],

  'p-molality': [
    num('direct', () => {
      const w = nice(5, 40, 1), M = pick([40, 58.5, 98, 60, 180]), kg = pick([0.25, 0.5, 1, 2]);
      const m = (w / M) / kg;
      return { q: `${w} g of a solute of molar mass ${M} g mol⁻¹ is dissolved in ${kg} kg of solvent. Find the molality (mol kg⁻¹).`, a: m, steps: [`n = ${w}/${M} = ${(w / M).toFixed(4)} mol`, `m = n / ${kg}`, `m = ${m.toFixed(3)} mol kg⁻¹`] };
    }),
    /* molarity -> molality multi-step */
    () => {
      const M = pick([40, 58.5, 60, 98]), C = nice(0.5, 2, 0.1), d = nice(1.02, 1.2, 0.01);
      const mass1L = d * 1000;          // g of solution
      const soluteMass = C * M;
      const solventKg = (mass1L - soluteMass) / 1000;
      const m = C / solventKg;
      return { fmt: 'multi-step', q: `A solution is ${C} M in a solute of molar mass ${M} g mol⁻¹ and has density ${d} g mL⁻¹. Find its molality. Three steps: mass of 1 L, mass of solute, mass of solvent.`, a: m, steps: [`mass of 1 L = ${d} × 1000 = ${mass1L.toFixed(0)} g`, `mass of solute = ${C} × ${M} = ${soluteMass.toFixed(1)} g`, `mass of solvent = ${(mass1L - soluteMass).toFixed(1)} g = ${solventKg.toFixed(4)} kg`, `molality = ${C}/${solventKg.toFixed(4)} = ${m.toFixed(3)} mol kg⁻¹`] };
    },
    /* mole fraction -> molality */
    () => {
      const x2 = pick([0.01, 0.02, 0.05, 0.1]), M2 = pick([40, 60, 98, 180]);
      const n2 = x2, n1 = 1 - x2;
      const kg = (n1 * 18) / 1000;
      const m = n2 / kg;
      return { fmt: 'multi-step', q: `An aqueous solution has solute mole fraction ${x2}. The solute has molar mass ${M2} g mol⁻¹. Find the molality (2 d.p.).`, a: m, steps: [`take 1 mol total: n(solute) = ${x2}, n(water) = ${n1.toFixed(2)}`, `kg of water = ${n1.toFixed(2)} × 18/1000 = ${kg.toFixed(4)} kg`, `molality = ${x2}/${kg.toFixed(4)} = ${m.toFixed(2)} mol kg⁻¹`] };
    },
    /* ppm */
    () => {
      const mg = nice(2, 50, 0.5), kgSol = pick([0.5, 1, 2, 5]);
      const ppm = mg / kgSol;
      return { fmt: 'direct', q: `${mg} mg of a solute is dissolved in ${kgSol} kg of solution. Express the concentration in ppm (mg solute per kg solution).`, a: ppm, unit: 'ppm', steps: ['ppm = mg solute / kg solution', `${mg}/${kgSol} = ${ppm.toFixed(2)} ppm`] };
    },
  ],
};

export default RECIP;
