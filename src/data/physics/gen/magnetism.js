// ============ generators: moving charges, magnetism, EMI, alternating current ============
import { definePhy } from '../../../engine/gen.js';

const MU0 = 4 * Math.PI * 1e-7;

definePhy({
  id: 'g-lorentz-radius', unit: 'p-moving', marks: 2, topic: 'Circular path of a charge in a magnetic field',
  build: (rnd, t) => {
    const q = t.pick([1, 2, 3]) * 1.6e-19;
    const m = t.pick([1, 2, 4]) * 1.67e-27;
    const B = t.pick([0.5, 1, 1.5, 2]);
    const v = t.pick([1, 2, 4, 5]) * 1e5;
    const r = (m * v) / (q * B);
    const T = (2 * Math.PI * m) / (q * B);
    return {
      q: `A particle of charge ${t.sci(q)} C and mass ${t.sci(m)} kg enters a uniform magnetic field of ${B} T with a velocity of ${t.sci(v)} m s⁻¹ perpendicular to the field. Calculate the radius of its circular path and the time period of revolution.`,
      a: t.dec(r * 100, 3), unit: 'cm', tol: r * 100 * 0.03,
      e: `r = mv/(qB) = ${t.sci(m)} × ${t.sci(v)} / (${t.sci(q)} × ${B}) = ${t.sci(r, 2)} m = ${t.dec(r * 100, 3)} cm. T = 2πm/(qB) = ${t.sci(T, 2)} s — independent of the speed.`,
      why: 'The magnetic force is always perpendicular to v, so it does no work; the speed and the period stay constant while the radius grows with v.',
    };
  },
});

definePhy({
  id: 'g-straight-wire-field', unit: 'p-moving', marks: 1, topic: 'Field due to a long straight wire',
  build: (rnd, t) => {
    const I = t.pick([2, 5, 10, 15, 20]);
    const r = t.pick([0.02, 0.05, 0.1, 0.2]);
    const B = (MU0 * I) / (2 * Math.PI * r);
    return {
      q: `A long straight wire carries a current of ${I} A. Calculate the magnetic field at a point ${r} m from the wire.`,
      a: () => t.sci(B, 3), unit: 'T', tol: Math.abs(B) * 0.03,
      e: `B = μ₀I/(2πr) = (4π × 10⁻⁷ × ${I})/(2π × ${r}) = 2 × 10⁻⁷ × ${I}/${r} = ${t.sci(B, 3)} T.`,
      why: '4π × 10⁻⁷/2π = 2 × 10⁻⁷ — cancelling the π first makes the arithmetic a single multiplication.',
    };
  },
});

definePhy({
  id: 'g-force-between-wires', unit: 'p-moving', marks: 2, topic: 'Force between parallel currents',
  build: (rnd, t) => {
    const I1 = t.pick([2, 4, 5, 10]);
    const I2 = t.pick([2, 4, 5, 10]);
    const d = t.pick([0.01, 0.02, 0.05, 0.1]);
    const L = t.pick([0.5, 1, 2]);
    const F = (MU0 * I1 * I2 * L) / (2 * Math.PI * d);
    return {
      q: `Two long parallel wires ${d} m apart carry currents of ${I1} A and ${I2} A in the same direction. Calculate the force on a ${L} m length of either wire and state whether it is attractive or repulsive.`,
      a: () => t.sci(F, 3), unit: 'N', tol: Math.abs(F) * 0.03,
      e: `F = μ₀I₁I₂L/(2πd) = 2 × 10⁻⁷ × ${I1} × ${I2} × ${L}/${d} = ${t.sci(F, 3)} N. Currents in the SAME direction attract.`,
      why: 'Same direction → attract, opposite → repel. This is the definition of the ampere: 2 × 10⁻⁷ N per metre when both currents are 1 A at 1 m.',
    };
  },
});

definePhy({
  id: 'g-galvanometer-shunt', unit: 'p-moving', marks: 3, topic: 'Converting a galvanometer to an ammeter',
  build: (rnd, t) => {
    const G = t.pick([10, 20, 25, 50]);
    const Ig = t.pick([1, 2, 5]) * 1e-3;
    const I = t.pick([1, 2, 5, 10]);
    const S = (Ig * G) / (I - Ig);
    return {
      q: `A galvanometer of resistance ${G} Ω gives a full-scale deflection for a current of ${t.sci(Ig)} A. What shunt resistance will convert it into an ammeter reading up to ${I} A?`,
      a: t.dec(S, 4), unit: 'Ω', tol: Math.abs(S) * 0.03,
      e: `Across the shunt: I_g G = (I − I_g)S ⇒ S = I_g G/(I − I_g) = ${t.sci(Ig)} × ${G}/(${I} − ${t.sci(Ig)}) = ${t.dec(S, 4)} Ω.`,
      why: 'A shunt is a small resistance in parallel that bypasses most of the current; a series resistance (multiplier) does the opposite and makes a voltmeter.',
    };
  },
});

definePhy({
  id: 'g-galvanometer-voltmeter', unit: 'p-moving', marks: 2, topic: 'Converting a galvanometer to a voltmeter',
  build: (rnd, t) => {
    const G = t.pick([10, 20, 50, 100]);
    const Ig = t.pick([1, 2, 5]) * 1e-3;
    const V = t.pick([5, 10, 50, 100, 150]);
    const R = V / Ig - G;
    return {
      q: `A galvanometer of resistance ${G} Ω has a full-scale current of ${t.sci(Ig)} A. What series resistance is needed to convert it into a voltmeter of range ${V} V?`,
      a: t.dec(R, 2), unit: 'Ω', tol: Math.abs(R) * 0.03,
      e: `V = I_g(G + R) ⇒ R = V/I_g − G = ${V}/${t.sci(Ig)} − ${G} = ${t.dec(R, 2)} Ω.`,
      why: 'A voltmeter must draw almost no current, so it needs a large series resistance — a low one changes the circuit it is measuring.',
    };
  },
});

definePhy({
  id: 'g-solenoid-field', unit: 'p-moving', marks: 1, topic: 'Field inside a solenoid',
  build: (rnd, t) => {
    const n = t.pick([500, 1000, 1500, 2000]);
    const L = t.pick([0.5, 1, 2]);
    const I = t.pick([1, 2, 3, 5]);
    const B = (MU0 * n * I) / L;
    return {
      q: `A solenoid ${L} m long has ${n} turns and carries a current of ${I} A. Find the magnetic field near its centre.`,
      a: () => t.sci(B, 3), unit: 'T', tol: Math.abs(B) * 0.03,
      e: `B = μ₀nI/L = 4π × 10⁻⁷ × ${n} × ${I}/${L} = ${t.sci(B, 3)} T.`,
      why: 'n/L is the turns per metre. Inside a long solenoid the field is uniform and axial; outside it is nearly zero.',
    };
  },
});

definePhy({
  id: 'g-cyclotron', unit: 'p-moving', marks: 5, topic: 'Cyclotron frequency and energy',
  build: (rnd, t) => {
    const B = t.pick([0.5, 1, 1.5]);
    const q = 1.6e-19;
    const m = 1.67e-27;
    const R = t.pick([0.2, 0.3, 0.5]);
    const f = (q * B) / (2 * Math.PI * m);
    const K = (q * q * B * B * R * R) / (2 * m);
    return {
      q: `A cyclotron with a dee radius of ${R} m and a magnetic field of ${B} T is used to accelerate protons (mass 1.67 × 10⁻²⁷ kg, charge 1.6 × 10⁻¹⁹ C). Calculate the cyclotron frequency and the maximum kinetic energy gained by a proton.`,
      a: t.dec(sciRound(K / 1.6e-13, 2), 2), unit: 'MeV', tol: Math.abs(K / 1.6e-13) * 0.04,
      e: `f = qB/(2πm) = ${t.sci(q)} × ${B}/(2π × ${t.sci(m)}) = ${t.sci(f, 2)} Hz. K_max = q²B²R²/(2m) = ${t.sci(K, 2)} J = ${t.dec(K / 1.6e-13, 2)} MeV.`,
      why: 'The frequency does not depend on the speed, which is why the same oscillator keeps pushing the proton round — the radius grows until the particle reaches the dee edge.',
    };
  },
});

function sciRound(v, d) { return Number(Number(v).toPrecision(d)); }

definePhy({
  id: 'g-flux-change', unit: 'p-emi', marks: 2, topic: 'Faraday’s law: change of flux',
  build: (rnd, t) => {
    const N = t.pick([10, 50, 100, 200]);
    const A = t.pick([0.01, 0.02, 0.05, 0.1]);
    const B1 = t.pick([0.2, 0.4, 0.5]);
    const B2 = t.pick([0.8, 1, 1.5]);
    const dt = t.pick([0.1, 0.2, 0.5]);
    const emf = (N * A * (B2 - B1)) / dt;
    return {
      q: `A coil of ${N} turns and area ${A} m² has its plane perpendicular to a magnetic field, which changes from ${B1} T to ${B2} T in ${dt} s. Calculate the emf induced in the coil.`,
      a: t.dec(emf, 3), unit: 'V', tol: Math.abs(emf) * 0.03,
      e: `φ = BA ⇒ Δφ = ${A} × (${B2} − ${B1}) = ${t.sci(A * (B2 - B1), 2)} Wb. |ε| = NΔφ/Δt = ${N} × ${t.sci(A * (B2 - B1), 2)}/${dt} = ${t.dec(emf, 3)} V.`,
      why: 'The flux is B·A only when the field is perpendicular to the plane of the coil; the N factor multiplies the whole flux change.',
    };
  },
});

definePhy({
  id: 'g-motional-emf', unit: 'p-emi', marks: 3, topic: 'Motional emf in a rod',
  build: (rnd, t) => {
    const B = t.pick([0.2, 0.5, 1, 1.5]);
    const L = t.pick([0.2, 0.5, 1]);
    const v = t.pick([2, 5, 10, 20]);
    const R = t.pick([0.5, 1, 2, 5]);
    const emf = B * L * v;
    const I = emf / R;
    const F = B * I * L;
    return {
      q: `A rod of length ${L} m moves with a speed of ${v} m s⁻¹ perpendicular to a uniform magnetic field of ${B} T. The rod completes a circuit of resistance ${R} Ω. Calculate the emf induced, the current, and the force needed to keep the rod moving.`,
      a: t.dec(emf, 3), unit: 'V', tol: Math.abs(emf) * 0.03,
      e: `ε = BLv = ${B} × ${L} × ${v} = ${t.dec(emf, 3)} V. I = ε/R = ${t.dec(I, 3)} A. F = BIL = ${t.dec(F, 3)} N, pulling against the magnetic braking force — mechanical work becomes electrical energy.`,
      why: 'Lenz’s law shows up as a backward force: the induced current always opposes the motion that caused it, so you must pull to keep the rod moving.',
    };
  },
});

definePhy({
  id: 'g-self-inductance', unit: 'p-emi', marks: 2, topic: 'Self-inductance and induced emf',
  build: (rnd, t) => {
    const L = t.pick([2, 4, 5, 10, 20]) * 1e-3;
    const dI = t.pick([0.5, 1, 2, 4]);
    const dt = t.pick([0.01, 0.05, 0.1, 0.2]);
    const emf = (L * dI) / dt;
    return {
      q: `The current in a coil of self-inductance ${t.sci(L, 2)} H changes from zero to ${dI} A in ${dt} s. Find the average emf induced in the coil.`,
      a: t.dec(emf, 3), unit: 'V', tol: Math.abs(emf) * 0.03,
      e: `|ε| = L dI/dt = ${t.sci(L, 2)} × ${dI}/${dt} = ${t.dec(emf, 3)} V.`,
      why: 'Inductance is the electrical inertia: a coil opposes any change in its own current, which is why a switch spark jumps when the circuit opens.',
    };
  },
});

definePhy({
  id: 'g-inductor-energy', unit: 'p-emi', marks: 1, topic: 'Energy stored in an inductor',
  build: (rnd, t) => {
    const L = t.pick([2, 5, 10, 20]) * 1e-2;
    const I = t.pick([1, 2, 3, 5]);
    const U = 0.5 * L * I * I;
    return {
      q: `Calculate the energy stored in an inductor of ${t.sci(L, 2)} H when a current of ${I} A flows through it.`,
      a: t.dec(U * 1e3, 3), unit: 'mJ', tol: Math.abs(U * 1e3) * 0.02,
      e: `U = ½LI² = 0.5 × ${t.sci(L, 2)} × (${I})² = ${t.sci(U, 2)} J = ${t.dec(U * 1e3, 3)} mJ.`,
      why: 'The energy sits in the magnetic field, exactly as a capacitor’s energy sits in its electric field.',
    };
  },
});

definePhy({
  id: 'g-mutual-coil', unit: 'p-emi', marks: 3, topic: 'Mutual inductance between two coils',
  build: (rnd, t) => {
    const M = t.pick([0.2, 0.5, 1, 2]) * 1e-3;
    const dI = t.pick([0.5, 1, 2, 5]);
    const dt = t.pick([0.02, 0.05, 0.1]);
    const emf = (M * dI) / dt;
    return {
      q: `Two coils have a mutual inductance of ${t.sci(M, 2)} H. If the current in the primary coil changes at the rate of ${t.dec(dI / dt, 2)} A s⁻¹, find the emf induced in the secondary.`,
      a: t.dec(emf, 4), unit: 'V', tol: Math.abs(emf) * 0.03,
      e: `ε = M dI/dt = ${t.sci(M, 2)} × ${t.dec(dI / dt, 2)} = ${t.dec(emf, 4)} V.`,
      why: 'This is the transformer in one line — bigger M and faster current change give a bigger secondary emf.',
    };
  },
});

definePhy({
  id: 'g-ac-reactance', unit: 'p-ac', marks: 2, topic: 'Capacitive and inductive reactance',
  build: (rnd, t) => {
    const f = t.pick([50, 60, 100]) ; // Hz
    const C = t.pick([10, 20, 50, 100]) * 1e-6;
    const L = t.pick([0.1, 0.2, 0.5, 1]) ;
    const Xc = 1 / (2 * Math.PI * f * C);
    const Xl = 2 * Math.PI * f * L;
    return {
      q: `An AC source of frequency ${f} Hz is connected across (i) a ${t.sci(C, 2)} F capacitor and (ii) a ${L} H inductor. Calculate the reactance in each case.`,
      a: t.dec(Xc, 2), unit: 'Ω', tol: Math.abs(Xc) * 0.03,
      e: `X_C = 1/(2πfC) = 1/(2π × ${f} × ${t.sci(C, 2)}) = ${t.dec(Xc, 2)} Ω and X_L = 2πfL = 2π × ${f} × ${L} = ${t.dec(Xl, 2)} Ω.`,
      why: 'Reactance is resistance-like but frequency dependent: X_C falls with frequency, X_L rises with it. Only at resonance are they equal.',
    };
  },
});

definePhy({
  id: 'g-lcr-impedance', unit: 'p-ac', marks: 3, topic: 'Series LCR impedance and current',
  build: (rnd, t) => {
    const R = t.pick([10, 20, 30, 40]);
    const XL = t.pick([40, 60, 80]);
    const XC = t.pick([10, 20, 30]);
    const V = t.pick([100, 220, 240]);
    const Z = Math.sqrt(R * R + (XL - XC) ** 2);
    const I = V / Z;
    return {
      q: `A series LCR circuit has R = ${R} Ω, X_L = ${XL} Ω and X_C = ${XC} Ω and is connected to a ${V} V, 50 Hz supply. Calculate the impedance, the current, and the power factor.`,
      a: t.dec(I, 3), unit: 'A', tol: Math.abs(I) * 0.03,
      e: `Z = √(R² + (X_L − X_C)²) = √(${R}² + ${XL - XC}²) = ${t.dec(Z, 2)} Ω. I = V/Z = ${V}/${t.dec(Z, 2)} = ${t.dec(I, 3)} A. cos φ = R/Z = ${t.dec(R / Z, 3)}.`,
      why: 'Reactances subtract because voltage across L leads and across C lags by 90°; the (X_L − X_C) term is what decides whether the circuit is inductive or capacitive.',
    };
  },
});

definePhy({
  id: 'g-resonance', unit: 'p-ac', marks: 3, topic: 'Resonant frequency of a series LCR circuit',
  build: (rnd, t) => {
    const L = t.pick([0.1, 0.2, 0.5, 1]);
    const C = t.pick([10, 20, 50, 100]) * 1e-6;
    const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
    return {
      q: `A series LCR circuit has L = ${L} H and C = ${t.sci(C, 2)} F. At what frequency will it be in resonance? What is the impedance at resonance if R = 10 Ω?`,
      a: t.dec(f0, 2), unit: 'Hz', tol: Math.abs(f0) * 0.03,
      e: `f₀ = 1/(2π√(LC)) = 1/(2π√(${L} × ${t.sci(C, 2)})) = ${t.dec(f0, 2)} Hz. At resonance X_L = X_C, so Z = R = 10 Ω and the current is maximum.`,
      why: 'At resonance the two reactances cancel exactly; the circuit behaves as a pure resistor and the current is limited only by R.',
    };
  },
});

definePhy({
  id: 'g-transformer', unit: 'p-ac', marks: 2, topic: 'Transformer turns ratio',
  build: (rnd, t) => {
    const Np = t.pick([200, 500, 1000, 2000]);
    const Ns = t.pick([10, 20, 50, 100, 4000]);
    const Vp = 220;
    const Vs = (Ns / Np) * Vp;
    const step = Ns > Np ? 'step-up' : 'step-down';
    return {
      q: `A transformer has ${Np} turns in the primary and ${Ns} turns in the secondary, with ${Vp} V across the primary. Find the secondary voltage and say whether it is step-up or step-down.`,
      a: t.dec(Vs, 2), unit: 'V', tol: Math.abs(Vs) * 0.03,
      e: `V_s/V_p = N_s/N_p ⇒ V_s = ${Vp} × ${Ns}/${Np} = ${t.dec(Vs, 2)} V. More secondary turns ⇒ ${step}.`,
      why: 'A transformer changes voltage but not power, so a step-up in voltage is a step-down in current — that is why transmission lines run at high voltage.',
    };
  },
});

definePhy({
  id: 'g-ac-power', unit: 'p-ac', marks: 2, topic: 'Average power and power factor',
  build: (rnd, t) => {
    const V = t.pick([220, 110]);
    const I = t.pick([2, 5, 10]);
    const phi = t.pick([30, 45, 60]);
    const P = V * I * Math.cos((phi * Math.PI) / 180);
    return {
      q: `In an AC circuit the rms voltage is ${V} V, the rms current is ${I} A and the current lags the voltage by ${phi}°. Calculate the average power consumed.`,
      a: t.dec(P, 2), unit: 'W', tol: Math.abs(P) * 0.03,
      e: `P = V_rms I_rms cos φ = ${V} × ${I} × cos ${phi}° = ${t.dec(P, 2)} W. The remaining ${t.dec(V * I - P, 2)} VA is wattless current — it shuttles back and forth without doing work.`,
      why: 'Use rms values in the power formula, never peak values; and remember cos φ = 1 only for a pure resistor.',
    };
  },
});

definePhy({
  id: 'g-q-factor', unit: 'p-ac', marks: 5, topic: 'Q factor and bandwidth',
  build: (rnd, t) => {
    const L = t.pick([0.1, 0.2, 0.5]);
    const C = t.pick([10, 20, 50]) * 1e-6;
    const R = t.pick([5, 10, 20]);
    const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
    const Q = (1 / R) * Math.sqrt(L / C);
    const bw = f0 / Q;
    return {
      q: `A series LCR circuit has L = ${L} H, C = ${t.sci(C, 2)} F and R = ${R} Ω. Calculate the resonant frequency, the Q factor and the bandwidth.`,
      a: t.dec(Q, 2), unit: '', tol: Math.abs(Q) * 0.03,
      e: `f₀ = 1/(2π√(LC)) = ${t.dec(f0, 2)} Hz. Q = (1/R)√(L/C) = (1/${R})√(${L}/${t.sci(C, 2)}) = ${t.dec(Q, 2)}. Bandwidth = f₀/Q = ${t.dec(bw, 2)} Hz.`,
      why: 'A high Q means a sharp, selective resonance — the basis of tuning a radio. Lower R gives a narrower band.',
    };
  },
});
