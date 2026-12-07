// ============ generators: electrostatics and current electricity ============
import { definePhy } from '../../../engine/gen.js';

const K = 9e9;

definePhy({
  id: 'g-coulomb', unit: 'p-electrostatics', marks: 2, topic: 'Coulomb force',
  build: (rnd, t) => {
    const q1 = t.pick([1, 2, 3, 4, 5, 6, 8]) * 1e-6;
    const q2 = t.pick([2, 3, 4, 5, 8]) * 1e-6;
    const r = t.pick([0.1, 0.2, 0.25, 0.3, 0.5]);
    const F = (K * q1 * q2) / r ** 2;
    const a = t.dec(F, 3);
    return {
      q: `Two point charges of ${t.sci(q1)} C and ${t.sci(q2)} C are placed ${r} m apart in air. Calculate the magnitude of the force between them.`,
      a, unit: 'N', tol: Math.abs(F) * 0.02,
      e: `F = (1/4πε₀)(q₁q₂/r²) = 9 × 10⁹ × ${t.sci(q1)} × ${t.sci(q2)} / (${r})² = ${a} N. The force is repulsive because both charges are positive.`,
      why: 'Distance is squared; convert µC to C before substituting, and keep the answer in newtons.',
    };
  },
});

definePhy({
  id: 'g-field-potential', unit: 'p-electrostatics', marks: 2, topic: 'Field and potential of a point charge',
  build: (rnd, t) => {
    const q = t.pick([1, 2, 3, 4, 5, 6]) * 1e-7;
    const r = t.pick([0.1, 0.2, 0.25, 0.5]);
    const E = (K * q) / r ** 2;
    const V = (K * q) / r;
    return {
      q: `A point charge of ${t.sci(q)} C is placed in air. Find (i) the electric field and (ii) the potential at a distance of ${r} m from it.`,
      a: t.dec(E, 3), unit: 'N/C', tol: E * 0.02,
      e: `E = kq/r² = 9 × 10⁹ × ${t.sci(q)} / (${r})² = ${t.dec(E, 3)} N C⁻¹ and V = kq/r = ${t.dec(V, 3)} V. The field is radial and outward; the potential is a scalar.`,
      why: 'E falls as 1/r² and V as 1/r — quoting both shows you know they are different animals.',
    };
  },
});

definePhy({
  id: 'g-capacitor-energy', unit: 'p-electrostatics', marks: 2, topic: 'Energy stored in a capacitor',
  build: (rnd, t) => {
    const C = t.pick([2, 4, 5, 10, 20, 25]) * 1e-6;
    const V = t.pick([50, 100, 200, 250, 400]);
    const U = 0.5 * C * V * V;
    const Q = C * V;
    return {
      q: `A capacitor of ${t.sci(C, 2)} F is charged to ${V} V. Calculate the charge stored and the energy stored in it.`,
      a: t.dec(U * 1e3, 3), unit: 'mJ', tol: U * 1e3 * 0.02,
      e: `Q = CV = ${t.sci(C, 2)} × ${V} = ${t.sci(Q, 2)} C and U = ½CV² = 0.5 × ${t.sci(C, 2)} × (${V})² = ${t.sci(U, 2)} J = ${t.dec(U * 1e3, 3)} mJ.`,
      why: 'Use ½CV² when the voltage is fixed by the source; use Q²/2C when the charge is fixed (a disconnected capacitor).',
      steps: ['Q = CV.', 'U = ½CV².', 'Convert to mJ by multiplying by 10³.'],
    };
  },
});

definePhy({
  id: 'g-cap-combination', unit: 'p-electrostatics', marks: 3, topic: 'Range of capacitance with three capacitors',
  build: (rnd, t) => {
    const c = t.pick([2, 3, 4, 6, 9, 12]);
    const min = c / 3;
    const max = 3 * c;
    return {
      q: `Three identical capacitors, each of capacitance ${c} µF, are available. Find the minimum and the maximum capacitance that can be obtained using all three of them.`,
      a: t.dec(max, 2), unit: 'µF', tol: 0.1,
      e: `Minimum: all three in series, 1/C = 3/${c} so C = ${c}/3 = ${t.dec(min, 2)} µF. Maximum: all three in parallel, C = 3 × ${c} = ${t.dec(max, 2)} µF. (The mixed arrangement gives ${t.dec(c + c / 2, 2)} µF, between the two.)`,
      why: 'Series always gives less than the smallest capacitor, parallel always adds. The two extremes are all-series and all-parallel.',
    };
  },
});

definePhy({
  id: 'g-dielectric', unit: 'p-electrostatics', marks: 2, topic: 'Dielectric slab in a capacitor',
  build: (rnd, t) => {
    const C = t.pick([4, 6, 8, 10, 12]);
    const k = t.pick([2, 3, 4, 5, 6]);
    const V = t.pick([100, 200, 300]);
    const Q0 = C * V;         // µC
    const V2 = V / k;
    return {
      q: `A parallel-plate capacitor of ${C} µF is charged to ${V} V and then disconnected from the battery. A dielectric of dielectric constant ${k} is now introduced, completely filling the space. Find the new potential difference and the new charge.`,
      a: t.dec(V2, 2), unit: 'V', tol: 0.5,
      e: `Disconnected ⇒ the charge cannot change: Q = CV = ${Q0} µC stays the same. C becomes kC = ${k * C} µF, so V′ = Q/(kC) = ${V}/${k} = ${t.dec(V2, 2)} V.`,
      why: 'Differentiate the two cases: connected to the battery → V fixed; disconnected → Q fixed. Every dielectric question turns on which one is fixed.',
    };
  },
});

definePhy({
  id: 'g-dipole-torque', unit: 'p-electrostatics', marks: 2, topic: 'Torque on a dipole',
  build: (rnd, t) => {
    const p = t.pick([2, 4, 5, 8, 10]) * 1e-6;
    const E = t.pick([1e4, 2e4, 5e4, 1e5]);
    const th = t.pick([30, 45, 60, 90]);
    const tau = p * E * Math.sin((th * Math.PI) / 180);
    return {
      q: `An electric dipole of moment ${t.sci(p)} C m is placed in a uniform electric field of ${t.sci(E)} N C⁻¹, with its axis making ${th}° with the field. Calculate the torque on it.`,
      a: t.dec(tau, 4), unit: 'N m', tol: Math.abs(tau) * 0.03,
      e: `τ = pE sin θ = ${t.sci(p)} × ${t.sci(E)} × sin ${th}° = ${t.dec(tau, 4)} N m. The torque tries to align p with E; it is zero when θ = 0° and maximum when θ = 90°.`,
      why: 'Torque depends on sin θ while potential energy depends on cos θ (U = −pE cos θ). Mixing the two is the usual error.',
    };
  },
});

definePhy({
  id: 'g-gauss-flux', unit: 'p-electrostatics', marks: 1, topic: 'Gauss’s law: flux through a closed surface',
  build: (rnd, t) => {
    const n = t.int(1, 4);
    const q = t.pick([1, 2, 3, 4, 5]) * 1e-8;
    const total = n * q;
    const flux = total / 8.854e-12;
    return {
      q: `A closed surface encloses ${n} point charge${n > 1 ? 's' : ''}, each of ${t.sci(q)} C. What is the total electric flux through the surface? (Take ε₀ = 8.85 × 10⁻¹² C² N⁻¹ m⁻².)`,
      a: t.dec(flux, 1), unit: 'N m² C⁻¹', tol: Math.abs(flux) * 0.03,
      e: `φ = q_enclosed/ε₀ = ${n} × ${t.sci(q)} / 8.85 × 10⁻¹² = ${t.sci(flux, 2)} N m² C⁻¹.`,
      why: 'The flux depends only on the charge inside, never on the shape or size of the surface — that is the whole point of Gauss’s law.',
    };
  },
});

definePhy({
  id: 'g-drift-velocity', unit: 'p-current', marks: 2, topic: 'Drift velocity',
  build: (rnd, t) => {
    const I = t.pick([1, 1.5, 2, 3, 4]);
    const A = t.pick([1, 2, 4]) * 1e-6;
    const n = t.pick([8.5, 8, 9]) * 1e28;
    const v = I / (n * A * 1.6e-19);
    return {
      q: `A copper wire of cross-sectional area ${t.sci(A)} m² carries a current of ${I} A. If the free-electron density is ${t.sci(n)} m⁻³, calculate the drift speed of the electrons.`,
      a: t.dec(v * 1e3, 3), unit: 'mm s⁻¹', tol: v * 1e3 * 0.03,
      e: `I = neAv_d ⇒ v_d = I/(neA) = ${I} / (${t.sci(n)} × 1.6 × 10⁻¹⁹ × ${t.sci(A)}) = ${t.sci(v, 2)} m s⁻¹ = ${t.dec(v * 1e3, 3)} mm s⁻¹.`,
      why: 'The drift speed is tiny (about a millimetre per second) — the light comes on instantly because the FIELD travels at nearly the speed of light, not the electrons.',
    };
  },
});

definePhy({
  id: 'g-resistivity', unit: 'p-current', marks: 2, topic: 'Resistance from resistivity',
  build: (rnd, t) => {
    const rho = t.pick([1.7, 2.8, 1.0, 4.9]) * 1e-8;
    const L = t.pick([1, 2, 3, 5]);
    const d = t.pick([0.2, 0.4, 0.5, 1.0]);   // mm diameter
    const A = Math.PI * (d * 1e-3 / 2) ** 2;
    const R = (rho * L) / A;
    return {
      q: `A metal wire of resistivity ${t.sci(rho)} Ω m is ${L} m long and has a diameter of ${d} mm. Calculate its resistance.`,
      a: t.dec(R, 3), unit: 'Ω', tol: Math.abs(R) * 0.03,
      e: `A = πd²/4 = π(${d} × 10⁻³)²/4 = ${t.sci(A, 2)} m². R = ρL/A = ${t.sci(rho)} × ${L} / ${t.sci(A, 2)} = ${t.dec(R, 3)} Ω.`,
      why: 'Convert the DIAMETER to a radius before the area, or square the radius wrongly. Area is πr², not πd².',
    };
  },
});

definePhy({
  id: 'g-resistor-network', unit: 'p-current', marks: 1, topic: 'Series and parallel resistance',
  build: (rnd, t) => {
    const a = t.pick([2, 3, 4, 6]);
    const b = t.pick([4, 6, 8, 12]);
    const c = t.pick([3, 5, 6, 10]);
    const par = (a * b) / (a + b);
    const total = par + c;
    return {
      q: `${a} Ω and ${b} Ω are joined in parallel, and this combination is connected in series with a ${c} Ω resistor. Find the equivalent resistance of the network.`,
      a: t.dec(total, 2), unit: 'Ω', tol: 0.05,
      e: `Parallel part: ${a} × ${b}/(${a} + ${b}) = ${t.dec(par, 2)} Ω. Adding the series ${c} Ω gives ${t.dec(par, 2)} + ${c} = ${t.dec(total, 2)} Ω.`,
      why: 'Do the parallel block first and keep it as a number before adding the series part — mixing the two rules in one line is where marks go.',
    };
  },
});

definePhy({
  id: 'g-terminal-voltage', unit: 'p-current', marks: 2, topic: 'Terminal voltage and internal resistance',
  build: (rnd, t) => {
    const E = t.pick([2, 6, 9, 12]);
    const r = t.pick([0.5, 1, 1.5, 2]);
    const R = t.pick([2, 4, 5, 10]);
    const I = E / (R + r);
    const V = E - I * r;
    return {
      q: `A cell of emf ${E} V and internal resistance ${r} Ω is connected to a ${R} Ω resistor. Calculate the current in the circuit and the terminal potential difference across the cell.`,
      a: t.dec(V, 3), unit: 'V', tol: 0.05,
      e: `I = ε/(R + r) = ${E}/(${R} + ${r}) = ${t.dec(I, 3)} A. Terminal p.d. V = ε − Ir = ${E} − ${t.dec(I, 3)} × ${r} = ${t.dec(V, 3)} V (also IR = ${t.dec(I * R, 3)} V).`,
      why: 'The terminal voltage is less than the emf only while current flows; with no current they are equal, which is why a potentiometer measures emf.',
    };
  },
});

definePhy({
  id: 'g-wheatstone', unit: 'p-current', marks: 2, topic: 'Wheatstone bridge balance',
  build: (rnd, t) => {
    const P = t.pick([2, 4, 5, 10]);
    const Q = t.pick([2, 4, 5, 8]);
    const R = t.pick([3, 6, 9, 12]);
    const S = (Q * R) / P;
    return {
      q: `In a metre bridge (Wheatstone bridge) experiment, the resistance in the left gap is ${P} Ω and the standard resistance in the right gap is ${Q} Ω. If the balance point is obtained with ${R} Ω in place of the unknown, find the unknown resistance.`,
      a: t.dec(S, 3), unit: 'Ω', tol: 0.05,
      e: `At balance P/Q = R/S ⇒ S = QR/P = ${Q} × ${R}/${P} = ${t.dec(S, 3)} Ω.`,
      why: 'At balance the galvanometer reads zero because the two potential drops are equal — that is the condition the formula comes from.',
    };
  },
});

definePhy({
  id: 'g-potentiometer', unit: 'p-current', marks: 3, topic: 'Potentiometer potential gradient',
  build: (rnd, t) => {
    const V = t.pick([2, 3, 4, 6]);
    const L = t.pick([1, 2, 4, 5]);      // metre wire length in m
    const x = t.pick([0.4, 0.6, 0.8, 1.2, 1.5]);
    const k = V / L;
    const emf = k * x;
    return {
      q: `A potentiometer wire ${L} m long has a potential difference of ${V} V across it. A cell gives a balance point at ${x} m. Calculate the potential gradient of the wire and the emf of the cell.`,
      a: t.dec(emf, 3), unit: 'V', tol: 0.01,
      e: `Potential gradient k = V/L = ${V}/${L} = ${t.dec(k, 3)} V m⁻¹. Emf = kx = ${t.dec(k, 3)} × ${x} = ${t.dec(emf, 3)} V.`,
      why: 'A potentiometer measures emf, not terminal voltage, because at balance no current is drawn from the cell being tested.',
    };
  },
});

definePhy({
  id: 'g-bulbs-series', unit: 'p-current', marks: 3, topic: 'Bulbs in series: power and brightness',
  build: (rnd, t) => {
    const V = 220;
    const P1 = t.pick([40, 60, 100]);
    const P2 = t.pick([60, 100, 200]);
    const R1 = (V * V) / P1;
    const R2 = (V * V) / P2;
    const I = V / (R1 + R2);
    const p1 = I * I * R1;
    return {
      q: `Two bulbs marked ${P1} W, ${V} V and ${P2} W, ${V} V are connected in series across a ${V} V supply. Calculate the current drawn from the supply and the power consumed by the ${P1} W bulb.`,
      a: t.dec(p1, 2), unit: 'W', tol: Math.abs(p1) * 0.03,
      e: `R₁ = V²/P₁ = ${V}²/${P1} = ${t.dec(R1, 1)} Ω, R₂ = ${V}²/${P2} = ${t.dec(R2, 1)} Ω. I = 220/(${t.dec(R1, 1)} + ${t.dec(R2, 1)}) = ${t.dec(I, 4)} A, so the ${P1} W bulb takes P = I²R₁ = ${t.dec(p1, 2)} W.`,
      why: 'The LOWER wattage bulb is the dimmer normally, but in series it has the higher resistance and therefore the higher actual power — that reversal is exactly what the examiner is testing.',
    };
  },
});
