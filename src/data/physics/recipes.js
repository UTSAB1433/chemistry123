// ============ Physics: freshly-generated numericals ============
/**
 * A fixed bank can be memorised. Each recipe below draws new numbers every time,
 * carries its own worked solution and the idea being tested, and is tied to the
 * formula it practises — so the formula sheet's "practise this" button always
 * produces a question the student has not already seen.
 */
const R = (min, max, dp = 0) => {
  const v = min + Math.random() * (max - min);
  return dp ? Number(v.toFixed(dp)) : Math.round(v);
};
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const sgn = (v, dp = 3) => {
  const n = Number(v.toPrecision(dp));
  return String(n);
};
const sup = (n) => String(n).replace(/-/g, '⁻').replace(/[0-9]/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)]);
const sci = (v, dp = 2) => {
  if (!isFinite(v) || v === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(v)));
  if (e >= -2 && e <= 3) return String(Number(v.toPrecision(dp + 1)));
  return `${Number((v / 10 ** e).toPrecision(dp))} × 10${sup(e)}`;
};

/** a numeric recipe: q(fn) → { q, a, unit, e, why } */
const nq = (formulaId, unit, make) => ({ formulaId, unit, kind: 'numeric', make });

export const PHY_RECIPES = {
  'f-coulomb': [
    nq('f-coulomb', 'p-electrostatics', () => {
      const q1 = pick([2, 3, 4, 5, 6]) * 1e-6;
      const q2 = pick([2, 3, 4, 5, 8]) * 1e-6;
      const r = pick([0.1, 0.2, 0.3, 0.5]);
      const F = 9e9 * q1 * q2 / r ** 2;
      return {
        q: `Two charges of ${sci(q1)} C and ${sci(q2)} C are ${r} m apart in air. Find the force between them (N).`,
        a: F, unit: 'N', tol: Math.abs(F) * 0.02,
        e: `F = k q₁q₂/r² = 9 × 10⁹ × ${sci(q1)} × ${sci(q2)} / (${r})² = ${sci(F)} N.`,
        why: 'Distance is squared and charges are multiplied; convert µC to C before substituting.',
      };
    }),
  ],
  'f-efield': [
    nq('f-efield', 'p-electrostatics', () => {
      const q = pick([1, 2, 3, 4, 5]) * 1e-7;
      const r = pick([0.1, 0.2, 0.25, 0.5]);
      const E = 9e9 * q / r ** 2;
      return {
        q: `Find the electric field at ${r} m from a point charge of ${sci(q)} C (N C⁻¹).`,
        a: E, unit: 'N/C', tol: E * 0.02,
        e: `E = kq/r² = 9 × 10⁹ × ${sci(q)} / (${r})² = ${sci(E)} N C⁻¹, directed radially away from a positive charge.`,
        why: 'Field ∝ 1/r², potential ∝ 1/r. Only the field needs a direction.',
      };
    }),
    nq('f-efield', 'p-electrostatics', () => {
      const q = pick([2, 4, 6]) * 1e-6;
      const r = pick([0.1, 0.2, 0.3]);
      const V = 9e9 * q / r;
      return {
        q: `The potential at ${r} m from a ${sci(q)} C charge is (V)?`,
        a: V, unit: 'V', tol: V * 0.02,
        e: `V = kq/r = 9 × 10⁹ × ${sci(q)} / ${r} = ${sci(V)} V.`,
        why: 'Potential is a scalar: add contributions with their signs, never as vectors.',
      };
    }),
  ],
  'f-capacitor': [
    nq('f-capacitor', 'p-electrostatics', () => {
      const C = pick([2, 5, 10, 20]) * 1e-6;
      const V = pick([50, 100, 200, 400]);
      const U = 0.5 * C * V * V;
      return {
        q: `A ${sci(C)} F capacitor is charged to ${V} V. The energy stored is (J)?`,
        a: U, unit: 'J', tol: U * 0.02,
        e: `U = ½CV² = 0.5 × ${sci(C)} × (${V})² = ${sci(U)} J.`,
        why: 'Use ½CV² when V is given, ½QV when Q is given, Q²/2C when neither C nor V is handy.',
      };
    }),
    nq('f-capacitor', 'p-electrostatics', () => {
      const C1 = pick([2, 3, 4, 6]);
      const C2 = pick([4, 6, 8, 12]);
      const series = 1 / (1 / C1 + 1 / C2);
      return {
        q: `Two capacitors of ${C1} µF and ${C2} µF are in series. The equivalent capacitance is (µF, 2 d.p.)?`,
        a: Number(series.toFixed(2)), unit: 'µF', tol: 0.05,
        e: `1/C = 1/${C1} + 1/${C2} ⇒ C = ${C1 * C2}/${C1 + C2} = ${series.toFixed(2)} µF.`,
        why: 'Series capacitors add reciprocally — the answer is always smaller than the smallest one.',
      };
    }),
  ],
  'f-drift': [
    nq('f-drift', 'p-current', () => {
      const I = pick([1, 2, 3, 4]);
      const A = pick([1, 2, 5]) * 1e-6;
      const n = 8.5e28;
      const vd = I / (n * A * 1.6e-19);
      return {
        q: `A wire of cross-section ${sci(A)} m² carries ${I} A. With n = 8.5 × 10²⁸ m⁻³, find the drift speed (m s⁻¹).`,
        a: vd, unit: 'm/s', tol: vd * 0.03,
        e: `v_d = I/(nAe) = ${I}/(8.5 × 10²⁸ × ${sci(A)} × 1.6 × 10⁻¹⁹) = ${sci(vd)} m s⁻¹ — under a millimetre per second.`,
        why: 'Drift speed is tiny; the field travels at nearly light speed, which is why the bulb lights instantly.',
      };
    }),
  ],
  'f-ohm': [
    nq('f-ohm', 'p-current', () => {
      const R1 = pick([2, 3, 4, 6]);
      const R2 = pick([4, 6, 8, 12]);
      const par = 1 / (1 / R1 + 1 / R2);
      return {
        q: `${R1} Ω and ${R2} Ω are joined in parallel. The equivalent resistance is (Ω, 2 d.p.)?`,
        a: Number(par.toFixed(2)), unit: 'Ω', tol: 0.05,
        e: `1/R = 1/${R1} + 1/${R2} ⇒ R = ${R1} × ${R2}/(${R1} + ${R2}) = ${par.toFixed(2)} Ω.`,
        why: 'Parallel resistance is less than the smallest branch; branch currents add to the total.',
      };
    }),
    nq('f-ohm', 'p-current', () => {
      const L = pick([2, 3, 4]);
      const A = pick([1, 2]) * 1e-6;
      const rho = pick([1.7, 2.8, 1.0]) * 1e-8;
      const Rr = rho * L / A;
      return {
        q: `A wire of length ${L} m and cross-section ${sci(A)} m² has resistivity ${sci(rho)} Ω m. Its resistance is (Ω, 3 d.p.)?`,
        a: Number(Rr.toFixed(3)), unit: 'Ω', tol: 0.01,
        e: `R = ρL/A = ${sci(rho)} × ${L}/${sci(A)} = ${Rr.toFixed(3)} Ω.`,
        why: 'Resistivity belongs to the material; resistance also depends on shape.',
      };
    }),
  ],
  'f-lorentz': [
    nq('f-lorentz', 'p-moving', () => {
      const v = pick([1, 2, 5]) * 1e6;
      const B = pick([0.01, 0.02, 0.05]);
      const r = (9.1e-31 * v) / (1.6e-19 * B);
      return {
        q: `An electron moves at ${sci(v)} m s⁻¹ perpendicular to a ${B} T field. The radius of its path is (m)?`,
        a: r, unit: 'm', tol: r * 0.03,
        e: `r = mv/(qB) = (9.1 × 10⁻³¹ × ${sci(v)})/(1.6 × 10⁻¹⁹ × ${B}) = ${sci(r)} m.`,
        why: 'Radius depends on speed, but the PERIOD T = 2πm/qB does not — that is the cyclotron principle.',
      };
    }),
    nq('f-lorentz', 'p-moving', () => {
      const I = pick([2, 3, 5, 10]);
      const L = pick([0.1, 0.2, 0.5]);
      const B = pick([0.2, 0.5, 1.0]);
      const F = B * I * L;
      return {
        q: `A wire ${L} m long carrying ${I} A lies perpendicular to a ${B} T field. The force on it is (N)?`,
        a: F, unit: 'N', tol: F * 0.02,
        e: `F = BIL = ${B} × ${I} × ${L} = ${F} N.`,
        why: 'sin θ = 1 only when the wire is perpendicular to B. At 30° you would halve the force.',
      };
    }),
  ],
  'f-biot': [
    nq('f-biot', 'p-moving', () => {
      const I = pick([2, 5, 10]);
      const a = pick([0.05, 0.1, 0.2]);
      const B = 2e-7 * I / a;
      return {
        q: `Find the magnetic field ${a} m from a long straight wire carrying ${I} A (T).`,
        a: B, unit: 'T', tol: B * 0.03,
        e: `B = μ₀I/(2πa) = 2 × 10⁻⁷ × ${I}/${a} = ${sci(B)} T, circling the wire.`,
        why: 'A long wire’s field falls as 1/a, not 1/a². Direction from the right-hand thumb rule.',
      };
    }),
  ],
  'f-ac': [
    nq('f-ac', 'p-ac', () => {
      const R = pick([30, 40, 60]);
      const XL = pick([40, 50, 80]);
      const XC = pick([10, 20, 30]);
      const Z = Math.sqrt(R * R + (XL - XC) ** 2);
      return {
        q: `In a series LCR circuit R = ${R} Ω, X_L = ${XL} Ω, X_C = ${XC} Ω. Find the impedance (Ω).`,
        a: Z, unit: 'Ω', tol: Z * 0.02,
        e: `Z = √(R² + (X_L − X_C)²) = √(${R}² + (${XL} − ${XC})²) = ${Z.toFixed(2)} Ω.`,
        why: 'Reactances subtract because they are 180° apart; the remainder is at 90° to R.',
      };
    }),
    nq('f-ac', 'p-ac', () => {
      const L = pick([0.1, 0.5, 1]) * 1e-3;
      const C = pick([1, 2, 5]) * 1e-6;
      const f = 1 / (2 * Math.PI * Math.sqrt(L * C));
      return {
        q: `A series circuit has L = ${sci(L)} H and C = ${sci(C)} F. Find its resonant frequency (Hz).`,
        a: f, unit: 'Hz', tol: f * 0.03,
        e: `f₀ = 1/(2π√(LC)) = 1/(2π√(${sci(L)} × ${sci(C)})) = ${sci(f)} Hz.`,
        why: 'At resonance X_L = X_C, so Z = R (minimum) and the current is maximum.',
      };
    }),
    nq('f-ac', 'p-ac', () => {
      const Vr = pick([110, 220]);
      return {
        q: `The peak value of a ${Vr} V (rms) supply is (V, 1 d.p.)?`,
        a: Number((Vr * Math.SQRT2).toFixed(1)), unit: 'V', tol: 2,
        e: `V₀ = √2 × V_rms = 1.414 × ${Vr} = ${(Vr * Math.SQRT2).toFixed(1)} V.`,
        why: 'Ratings and meters quote rms; the insulation must withstand the peak.',
      };
    }),
  ],
  'f-faraday': [
    nq('f-faraday', 'p-emi', () => {
      const B = pick([0.2, 0.4, 0.5]);
      const v = pick([1, 2, 4]);
      const l = pick([0.2, 0.5, 1]);
      const emf = B * v * l;
      return {
        q: `A rod ${l} m long moves at ${v} m s⁻¹ perpendicular to a ${B} T field. The emf induced is (V)?`,
        a: emf, unit: 'V', tol: emf * 0.02,
        e: `ε = Bvl = ${B} × ${v} × ${l} = ${emf} V.`,
        why: 'The emf comes from qv × B on the free charges; the magnetic force still does no work.',
      };
    }),
  ],
  'f-inductance': [
    nq('f-inductance', 'p-emi', () => {
      const L = pick([0.5, 1, 2]);
      const I = pick([2, 3, 4]);
      const U = 0.5 * L * I * I;
      return {
        q: `The energy stored in an inductor of ${L} H carrying ${I} A is (J)?`,
        a: U, unit: 'J', tol: U * 0.02,
        e: `U = ½LI² = 0.5 × ${L} × ${I}² = ${U} J.`,
        why: 'Parallel to ½CV²: property × (driving quantity)². Stored in the magnetic field.',
      };
    }),
  ],
  'f-mirror': [
    nq('f-mirror', 'p-optics', () => {
      const f = pick([10, 15, 20]);
      const u = 2 * f;
      const v = 1 / (1 / (-f) - 1 / (-u));
      return {
        q: `An object is ${u} cm from a concave mirror of focal length ${f} cm. The image distance is (cm, with sign)?`,
        a: Number(v.toFixed(1)), unit: 'cm', tol: 1,
        e: `1/v = 1/f − 1/u = 1/(−${f}) − 1/(−${u}) ⇒ v = ${v.toFixed(1)} cm (real, inverted, same size — the object is at the centre of curvature).`,
        why: 'Object at 2f gives an image at 2f. Signs follow the convention: against the incident light is negative.',
      };
    }),
  ],
  'f-refraction': [
    nq('f-refraction', 'p-optics', () => {
      const n = pick([1.33, 1.5, 1.65]);
      const C = (Math.asin(1 / n) * 180) / Math.PI;
      return {
        q: `Find the critical angle for a medium of refractive index ${n} against air (degrees, 1 d.p.).`,
        a: Number(C.toFixed(1)), unit: 'degrees', tol: 1,
        e: `sin C = 1/n = 1/${n} ⇒ C = ${C.toFixed(1)}°.`,
        why: 'TIR needs denser→rarer AND an angle greater than C. Both conditions, every time.',
      };
    }),
  ],
  'f-ydse': [
    nq('f-ydse', 'p-waveoptics', () => {
      const lam = pick([500, 600, 650]) * 1e-9;
      const d = pick([0.5, 1]) * 1e-3;
      const D = pick([1, 2]);
      const beta = lam * D / d;
      return {
        q: `In YDSE λ = ${sci(lam)} m, d = ${sci(d)} m and D = ${D} m. Find the fringe width (mm).`,
        a: Number((beta * 1000).toFixed(2)), unit: 'mm', tol: 0.1,
        e: `β = λD/d = ${sci(lam)} × ${D}/${sci(d)} = ${sci(beta)} m = ${(beta * 1000).toFixed(2)} mm.`,
        why: 'β grows with λ and D, shrinks with slit separation d. In water λ falls by n, so β falls too.',
      };
    }),
  ],
  'f-photoelectric': [
    nq('f-photoelectric', 'p-dual', () => {
      const lam = pick([200, 250, 300, 400, 500]);
      const E = 1240 / lam;
      // pick a work function that the photon can actually overcome
      const phi = pick([2, 2.5, 3, 4.5].filter((w) => E - w > 0.3));
      const K = E - phi;
      return {
        q: `Light of wavelength ${lam} nm falls on a metal of work function ${phi} eV. Find the maximum kinetic energy of the photoelectrons (eV, 2 d.p.).`,
        a: Number(K.toFixed(2)), unit: 'eV', tol: 0.1,
        e: `E = 1240/${lam} = ${E.toFixed(2)} eV. K_max = E − φ = ${E.toFixed(2)} − ${phi} = ${K.toFixed(2)} eV.`,
        why: 'Intensity changes the NUMBER of electrons; only frequency changes their energy.',
      };
    }),
  ],
  'f-debroglie': [
    nq('f-debroglie', 'p-dual', () => {
      const V = pick([100, 225, 400, 900]);
      const lam = 12.27 / Math.sqrt(V);
      return {
        q: `An electron is accelerated through ${V} V. Its de Broglie wavelength is (Å, 2 d.p.)?`,
        a: Number(lam.toFixed(2)), unit: 'Å', tol: 0.1,
        e: `λ = 12.27/√V = 12.27/${Math.sqrt(V)} = ${lam.toFixed(2)} Å.`,
        why: '12.27/√V Å is for electrons only; for a proton use h/√(2mK).',
      };
    }),
  ],
  'f-bohr': [
    nq('f-bohr', 'p-atoms', () => {
      const n = pick([2, 3, 4]);
      const E = -13.6 / (n * n);
      return {
        q: `The energy of the electron in the n = ${n} state of hydrogen is (eV, 2 d.p.)?`,
        a: Number(E.toFixed(2)), unit: 'eV', tol: 0.1,
        e: `E_n = −13.6/n² = −13.6/${n * n} = ${E.toFixed(2)} eV.`,
        why: 'Negative means bound. Ionising from n = 2 needs only 3.4 eV, not 13.6 eV.',
      };
    }),
  ],
  'f-nucleus': [
    nq('f-nucleus', 'p-nuclei', () => {
      const t = pick([5, 10, 15, 20]);
      const n = pick([2, 3, 4]);
      const left = Math.pow(0.5, n);
      return {
        q: `A sample has a half-life of ${t} years. What fraction remains after ${t * n} years? (decimal)`,
        a: left, unit: 'fraction', tol: 0.01,
        e: `${t * n} years = ${n} half-lives ⇒ fraction left = (½)^${n} = ${left}.`,
        why: 'Fraction remaining is (½)ⁿ; fraction decayed is 1 − (½)ⁿ. Read which is asked.',
      };
    }),
  ],
};

/** how many recipes a formula has (used on the formula sheet) */
export const recipeCount = (id) => (PHY_RECIPES[id] || []).length;

/** draw one fresh question for a formula */
let lastPhyKey = null;

/**
 * Draw a question for a formula. The draw never hands back the wording it just
 * gave, so pressing Next always visibly moves — a fixed-numerals recipe used to
 * repeat the same sentence and make the button look dead.
 */
export function drawPhy(formulaId) {
  const list = PHY_RECIPES[formulaId] || [];
  if (!list.length) return null;
  let fallback = null;
  for (let i = 0; i < 12; i += 1) {
    const r = list[Math.floor(Math.random() * list.length)];
    try {
      const out = r.make();
      if (!out || out.a === undefined || !Number.isFinite(Number(out.a))) continue;
      const item = { ...out, a: Number(out.a), fmt: 'numerical', insight: out.why, unit: out.unit || '' };
      const key = `${formulaId}|${out.q}`;
      if (key === lastPhyKey) { fallback = item; continue; }
      lastPhyKey = key;
      return item;
    } catch { /* redraw */ }
  }
  return fallback;
}
