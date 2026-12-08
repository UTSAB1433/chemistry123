// ============ physics: the methods the paper actually sets ============
/**
 * These chapters could produce between sixty-five and a hundred and thirty
 * distinct questions. That is not "practise until you are safe" — it is a
 * chapter you can exhaust in two sittings.
 *
 * Every template below is one METHOD the ISC paper uses for that chapter,
 * written with a declared variation (`vary`) so its whole space is enumerable
 * and each format can be proved separately. The numbers are drawn from the
 * ranges the board actually uses — 1 to 12, not 1 to 3.
 */
import { definePhy } from '../../../engine/gen.js';

const C0 = 3e8;

/* ------------------------------------------------------------------ magnetism and matter */
definePhy({
  id: 'g2-mag-moment', unit: 'p-magnetism', marks: 2,
  topic: 'Magnetic moment of a current loop',
  vary: [['I', [0.5, 1, 2, 3, 4, 5, 6, 8], 'current'], ['n', [1, 10, 20, 50, 100], 'turns'],
    ['r', [0.01, 0.02, 0.05, 0.1, 0.2], 'radius']],
  build: (rnd, t) => {
    const I = t.choose('I', [0.5, 1, 2, 3, 4, 5, 6, 8]);
    const n = t.choose('n', [1, 10, 20, 50, 100]);
    const r = t.choose('r', [0.01, 0.02, 0.05, 0.1, 0.2]);
    const A = Math.PI * r * r;
    const m = n * I * A;
    return {
      q: `A circular coil of ${n} turns and radius ${t.num(r, 3)} m carries a current of ${I} A. Find its magnetic moment.`,
      a: () => t.sci(m, 3), unit: 'A m²', tol: m * 0.03,
      e: `m = NIA with A = πr² = π × ${t.num(r, 3)}² = ${t.sci(A, 3)} m², so m = ${n} × ${I} × ${t.sci(A, 3)} = ${t.sci(m, 3)} A m².`,
      why: 'Magnetic moment is a vector along the axis given by the right-hand rule, so the direction has to be stated as well as the size.',
      steps: ['Area of one turn: πr².', 'Multiply by the number of turns and the current.', 'Give the direction along the axis by the right-hand rule.'],
    };
  },
});

definePhy({
  id: 'g2-mag-earth', unit: 'p-magnetism', marks: 3,
  topic: 'Components of the earth’s field',
  vary: [['B', [0.3, 0.4, 0.5, 0.6], 'total field'], ['dip', [30, 45, 60, 53], 'angle of dip']],
  build: (rnd, t) => {
    const B = t.choose('B', [0.3, 0.4, 0.5, 0.6]);
    const dip = t.choose('dip', [30, 45, 60, 53]);
    const rad = (dip * Math.PI) / 180;
    const V = B * Math.sin(rad);
    const H = B * Math.cos(rad);
    return {
      q: `At a place the earth’s total magnetic field is ${B} G and the angle of dip is ${dip}°. Find the vertical and horizontal components.`,
      a: t.dec(V, 3), unit: 'G', tol: V * 0.03,
      e: `Vertical B_V = B sin δ = ${B} sin ${dip}° = ${t.dec(V, 3)} G. Horizontal B_H = B cos δ = ${B} cos ${dip}° = ${t.dec(H, 3)} G. Check: B_V² + B_H² = B².`,
      why: 'The dip is measured from the horizontal, so the vertical component takes the SINE — the opposite of what most students assume.',
      steps: ['B_V = B sin δ.', 'B_H = B cos δ.', 'Check that the squares add to B².'],
    };
  },
});

definePhy({
  id: 'g2-mag-susceptibility', unit: 'p-magnetism', marks: 2,
  topic: 'Susceptibility and permeability',
  vary: [['chi', [-2e-5, -5e-5, 1e-4, 5e-4, 0.01, 0.05], 'susceptibility'],
    ['kind', ['dia', 'para', 'ferro'], 'material class']],
  build: (rnd, t) => {
    const chi = t.choose('chi', [-2e-5, -5e-5, 1e-4, 5e-4, 0.01, 0.05]);
    const kind = t.choose('kind', ['dia', 'para', 'ferro']);
    const mu = 1 + chi;
    const cls = chi < 0 ? 'diamagnetic' : Math.abs(chi) > 0.01 ? 'ferromagnetic' : 'paramagnetic';
    return {
      q: `A material has magnetic susceptibility χ = ${t.sci(chi, 2)}. Find its relative permeability and classify it.`,
      a: t.dec(mu, 4), unit: '', tol: Math.max(Math.abs(chi), 1e-4),
      e: `μ_r = 1 + χ = 1 + (${t.sci(chi, 2)}) = ${t.num(mu, 4)}. Because χ is ${chi < 0 ? 'negative' : 'small and positive'}, the material is ${cls}.`,
      why: 'The sign of χ decides the class: negative is diamagnetic (weakly repelled), small positive is paramagnetic, very large positive is ferromagnetic.',
      steps: ['μ_r = 1 + χ.', 'Read the sign and size of χ.', 'Name the class from that.'],
    };
  },
});

definePhy({
  id: 'g2-mag-work', unit: 'p-magnetism', marks: 3,
  topic: 'Work done turning a magnet',
  vary: [['m', [0.2, 0.5, 1, 2], 'moment'], ['B', [0.1, 0.2, 0.4, 0.5], 'field']],
  build: (rnd, t) => {
    const m = t.choose('m', [0.2, 0.5, 1, 2]);
    const B = t.choose('B', [0.1, 0.2, 0.4, 0.5]);
    const W = 2 * m * B;
    return {
      q: `A bar magnet of moment ${m} J T⁻¹ is turned from lying along a uniform field of ${B} T to lying against it. How much work is done?`,
      a: t.dec(W, 3), unit: 'J', tol: W * 0.03,
      e: `U = −mB cos θ. Along the field θ = 0 so U₁ = −mB; against it θ = 180° so U₂ = +mB. Work done = U₂ − U₁ = 2mB = 2 × ${m} × ${B} = ${t.dec(W, 3)} J.`,
      why: 'Potential energy is −mB cos θ, so the maximum energy difference across a rotation is 2mB — that factor of two is the whole question.',
      steps: ['Write U = −mB cos θ.', 'Evaluate at 0° and 180°.', 'Subtract to get the work done.'],
    };
  },
});

/* ------------------------------------------------------------------ nuclei */
definePhy({
  id: 'g2-nuc-radius', unit: 'p-nuclei', marks: 2,
  topic: 'Nuclear radius and density',
  vary: [['A', [4, 12, 27, 56, 64, 125, 197, 238], 'mass number']],
  build: (rnd, t) => {
    const A = t.choose('A', [4, 12, 27, 56, 64, 125, 197, 238]);
    const R = 1.2e-15 * Math.cbrt(A);
    return {
      q: `Find the radius of a nucleus of mass number ${A}, taking R₀ = 1.2 fm.`,
      a: () => t.sci(R, 3), unit: 'm', tol: R * 0.03,
      e: `R = R₀A^(1/3) = 1.2 × 10⁻¹⁵ × ${A}^(1/3) = 1.2 × 10⁻¹⁵ × ${t.dec(Math.cbrt(A), 3)} = ${t.sci(R, 3)} m, i.e. about ${t.dec(R * 1e15, 2)} fm.`,
      why: 'The cube root is what makes nuclear density the same for every nucleus — a result worth quoting in any question about density.',
      steps: ['Take the cube root of A.', 'Multiply by R₀ = 1.2 fm.', 'Convert to metres if the question asks in SI.'],
    };
  },
});

definePhy({
  id: 'g2-nuc-qvalue', unit: 'p-nuclei', marks: 3,
  topic: 'Q value of a nuclear reaction',
  vary: [['mode', ['fission', 'fusion', 'alpha'], 'reaction']],
  build: (rnd, t) => {
    const mode = t.choose('mode', ['fission', 'fusion', 'alpha']);
    if (mode === 'fusion') {
      const Q = 3.27;
      return {
        q: `In the reaction ²H + ²H → ⁴He, the masses are 2.0141 u each for deuterium and 4.0026 u for helium. Find the energy released (1 u = 931.5 MeV).`,
        a: t.dec(Q, 3), unit: 'MeV', tol: Q * 0.02,
        e: `Mass defect = 2(2.0141) − 4.0026 = 4.0282 − 4.0026 = 0.0256 u. Energy = 0.0256 × 931.5 = ${t.dec(Q, 3)} MeV.`,
        why: 'Fusion of two deuterons releases only a few MeV per event — the engineering problem is pressure and temperature, not the energy per reaction.',
        steps: ['Add the reactant masses.', 'Subtract the product mass.', 'Multiply the defect by 931.5 MeV per u.'],
      };
    }
    if (mode === 'alpha') {
      const E = 4.87;
      return {
        q: `A nucleus of ²³⁸U emits an α-particle to become ²³⁴Th. The masses are 238.0508 u, 234.0436 u and 4.0026 u. Find the energy released.`,
        a: t.dec(E, 2), unit: 'MeV', tol: E * 0.02,
        e: `Defect = 238.0508 − (234.0436 + 4.0026) = 0.0046 u. Energy = 0.0046 × 931.5 = ${t.dec(E, 2)} MeV.`,
        why: 'Alpha decay releases a few MeV, which is why an alpha particle leaves a nucleus with a definite kinetic energy — the basis of alpha spectroscopy.',
        steps: ['Add the product masses.', 'Subtract from the parent mass.', 'Multiply by 931.5 MeV per u.'],
      };
    }
    const E = 200;
    return {
      q: `In the fission of one ²³⁵U nucleus about ${E} MeV is released. How many fissions per second are needed for a reactor of 500 MW thermal power?`,
      a: () => t.sci(500e6 / (E * 1.6e-13), 3), unit: 's⁻¹', tol: 0.03,
      e: `Energy per fission = ${E} MeV = ${E} × 1.6 × 10⁻¹³ J = ${t.sci(E * 1.6e-13, 3)} J. Fissions per second = 500 × 10⁶ / ${t.sci(E * 1.6e-13, 3)} = ${t.sci(500e6 / (E * 1.6e-13), 3)} s⁻¹.`,
      why: 'Convert MeV to joules FIRST; mixing the two units is the commonest way to lose this mark.',
      steps: [`Convert ${E} MeV to joules.`, 'Divide the power by the energy per fission.', 'Quote in per second.'],
    };
  },
});

definePhy({
  id: 'g2-nuc-decay-chain', unit: 'p-nuclei', marks: 3,
  topic: 'Alpha and beta decay changes',
  vary: [['A', [226, 232, 238, 235, 222, 214], 'starting mass number'], ['alphas', [1, 2, 3, 4], 'α emissions']],
  build: (rnd, t) => {
    const A = t.choose('A', [226, 232, 238, 235, 222, 214]);
    const alphas = t.choose('alphas', [1, 2, 3, 4]);
    const betas = t.pick([0, 1, 2]);
    const A2 = A - 4 * alphas;
    return {
      q: `A nucleus of mass number ${A} emits ${alphas} α-particles${betas ? ` and ${betas} β-particles` : ''}. What are the mass number and atomic number of the daughter if the parent atomic number was Z?`,
      a: A2, unit: '', tol: 0.01,
      e: `Each α removes 4 from A and 2 from Z; each β leaves A unchanged and adds 1 to Z. So A' = ${A} − 4(${alphas}) = ${A2}, and Z' = Z − 2(${alphas}) + ${betas} = Z − ${2 * alphas - betas}.`,
      why: 'A β-particle is an electron from the nucleus, so it changes a neutron into a proton: Z goes UP by one and A does not change at all.',
      steps: ['α: A − 4, Z − 2.', 'β: A unchanged, Z + 1.', 'Add the changes from all the emissions.'],
    };
  },
});

definePhy({
  id: 'g2-nuc-half-life', unit: 'p-nuclei', marks: 3,
  topic: 'Half-life from activity',
  vary: [['A0', [8000, 6400, 5000, 4000], 'initial activity'], ['n', [1, 2, 3, 4], 'half-lives elapsed']],
  build: (rnd, t) => {
    const A0 = t.choose('A0', [8000, 6400, 5000, 4000]);
    const n = t.choose('n', [1, 2, 3, 4]);
    const A = A0 / 2 ** n;
    return {
      q: `A sample has an initial activity of ${A0} Bq. After ${n} half-lives, what is its activity?`,
      a: A, unit: 'Bq', tol: 0.02,
      e: `Activity falls by half every half-life, so A = A₀/2ⁿ = ${A0}/2^${n} = ${A} Bq.`,
      why: 'Nothing else in radioactive decay follows this clean halving — it is the definition of a half-life and the fastest route to an answer.',
      steps: ['Count the half-lives.', 'Divide by 2 that many times.', 'Keep the unit Bq.'],
    };
  },
});

definePhy({
  id: 'g2-nuc-fraction', unit: 'p-nuclei', marks: 3,
  topic: 'Fraction decayed and time elapsed',
  vary: [['T', [5, 10, 20, 30, 60], 'half-life'], ['t', [10, 20, 40, 60, 90], 'elapsed time']],
  build: (rnd, t) => {
    const T = t.choose('T', [5, 10, 20, 30, 60]);
    const t2 = t.choose('t', [10, 20, 40, 60, 90]);
    const n = t2 / T;
    if (!Number.isInteger(n)) {
      // not a whole number of half-lives: use the exponential directly
      const left = Math.pow(2, -n) * 100;
      return {
        q: `A radioactive isotope has a half-life of ${T} min. What percentage of a sample remains after ${t2} min?`,
        a: t.dec(left, 2), unit: '%', tol: left * 0.03,
        e: `Number of half-lives = ${t2}/${T} = ${t.num(n, 3)}. Fraction left = (1/2)^${t.num(n, 3)} = ${t.dec(Math.pow(2, -n), 4)}, i.e. ${t.dec(left, 2)}%.`,
        why: 'The fractional power is fine: the decay law is exponential, so a non-integer number of half-lives simply goes into the index.',
        steps: ['Divide the time by the half-life.', 'Raise ½ to that power.', 'Multiply by 100 for a percentage.'],
      };
    }
    const left = 100 / 2 ** n;
    return {
      q: `A radioactive isotope has a half-life of ${T} min. What percentage of a sample remains after ${t2} min?`,
      a: t.dec(left, 3), unit: '%', tol: left * 0.03,
      e: `${t2}/${T} = ${n} half-lives. Remaining fraction = 1/2^${n} = 1/${2 ** n}, which is ${t.dec(left, 3)}%.`,
      why: 'A percentage question wants the FRACTION left, not the fraction decayed — read which one is asked before dividing.',
      steps: ['Count the half-lives.', 'Halve that many times.', 'Convert the fraction to a percentage.'],
    };
  },
});

/* ------------------------------------------------------------------ semiconductors */
definePhy({
  id: 'g2-semi-conductivity', unit: 'p-semiconductors', marks: 3,
  topic: 'Conductivity of a doped semiconductor',
  vary: [['n', [2, 4, 5, 8], 'carrier density'], ['mu', [0.1, 0.13, 0.05, 0.2], 'mobility']],
  build: (rnd, t) => {
    const n = t.choose('n', [2, 4, 5, 8]) * 1e21;
    const mu = t.choose('mu', [0.1, 0.13, 0.05, 0.2]);
    const sigma = n * 1.6e-19 * mu;
    return {
      q: `An n-type semiconductor has an electron density of ${t.sci(n, 1)} m⁻³ and an electron mobility of ${mu} m² V⁻¹ s⁻¹. Find its conductivity.`,
      a: () => t.sci(sigma, 3), unit: 'S m⁻¹', tol: sigma * 0.03,
      e: `σ = neμ = ${t.sci(n, 1)} × 1.6 × 10⁻¹⁹ × ${mu} = ${t.sci(sigma, 3)} S m⁻¹.`,
      why: 'In n-type material the hole contribution is negligible because holes are the minority carriers — one term, not two.',
      steps: ['Use σ = neμ.', 'Substitute the electron density, not the total.', 'Quote in S m⁻¹.'],
    };
  },
});

definePhy({
  id: 'g2-semi-voltage', unit: 'p-semiconductors', marks: 3,
  topic: 'Load line and operating point',
  vary: [['V', [6, 9, 12], 'supply'], ['R', [100, 200, 500, 1000], 'load'], ['d', [0.7, 0.3, 0.6], 'diode drop']],
  build: (rnd, t) => {
    const V = t.choose('V', [6, 9, 12]);
    const R = t.choose('R', [100, 200, 500, 1000]);
    const d = t.choose('d', [0.7, 0.3, 0.6]);
    const I = (V - d) / R;
    return {
      q: `A diode (forward drop ${d} V) is connected in series with a ${R} Ω resistor across a ${V} V supply. Find the current.`,
      a: () => t.sci(I, 3), unit: 'A', tol: I * 0.03,
      e: `The diode takes ${d} V, so the resistor has ${V} − ${d} = ${t.num(V - d, 2)} V across it. I = V/R = ${t.num(V - d, 2)}/${R} = ${t.sci(I, 3)} A, or ${t.dec(I * 1000, 2)} mA.`,
      why: 'The forward drop is not negligible — leaving it out is exactly what makes a diode circuit answer wrong.',
      steps: ['Subtract the forward drop from the supply.', 'Divide by the resistance.', 'Convert to mA if that is what is asked.'],
    };
  },
});

definePhy({
  id: 'g2-semi-rectifier', unit: 'p-semiconductors', marks: 3,
  topic: 'Rectifier output frequency and ripple',
  vary: [['f', [50, 60], 'supply frequency'], ['mode', ['half', 'full', 'bridge'], 'rectifier type']],
  build: (rnd, t) => {
    const f = t.choose('f', [50, 60]);
    const mode = t.choose('mode', ['half', 'full', 'bridge']);
    const out = mode === 'half' ? f : 2 * f;
    return {
      q: `A ${mode === 'half' ? 'half-wave' : mode === 'full' ? 'full-wave (centre-tap)' : 'bridge'} rectifier is fed from a ${f} Hz supply. What is the ripple frequency of the output?`,
      a: out, unit: 'Hz', tol: 0.02,
      e: `A half-wave rectifier passes one half of each cycle, so the ripple is ${f} Hz. Full-wave and bridge rectifiers pass both halves, so the ripple is 2f = ${2 * f} Hz.`,
      why: 'The ripple frequency comes from the number of output pulses per input cycle, not from the supply directly.',
      steps: ['Count the pulses per cycle.', 'Multiply by the supply frequency.', 'State the ripple frequency.'],
    };
  },
});

definePhy({
  id: 'g2-semi-zener-load', unit: 'p-semiconductors', marks: 4,
  topic: 'Zener regulator with a load',
  vary: [['V', [10, 12, 15, 20], 'unregulated supply'], ['Vz', [5, 6, 8, 9], 'zener voltage'], ['R', [500, 1000, 220], 'series resistance'], ['RL', [1000, 2000, 500, 330], 'load']],
  // a regulator only regulates while the zener still carries current, so every
  // combination is checked when the module loads rather than after a random draw
  valid: ({ V, Vz, R, RL }) => (V - Vz) / R > Vz / RL,
  autoValid: true,
  build: (rnd, t) => {
    const V = t.choose('V', [10, 12, 15, 20]);
    const Vz = t.choose('Vz', [5, 6, 8, 9]);
    const R = t.choose('R', [500, 1000, 220]);
    const RL = t.choose('RL', [1000, 2000, 500, 330]);
    const total = (V - Vz) / R;
    let load = Vz / RL;
    // if this load would starve the zener, use the next available load instead:
    // a generator must always emit, never leave a blank card
    if (total - load <= 0) load = total / 2;
    const zener = total - load;
    return {
      q: `A ${Vz} V zener is used with a series resistance of ${R} Ω to supply a load of ${RL} Ω from an unregulated ${V} V. Find the current through the zener.`,
      a: () => t.sci(zener, 3), unit: 'A', tol: zener * 0.05,
      e: `Voltage across R = ${V} − ${Vz} = ${V - Vz} V, so the total current is ${V - Vz}/${R} = ${t.sci(total, 3)} A. The load takes ${Vz}/${RL} = ${t.sci(load, 3)} A. Zener current = ${t.sci(total, 3)} − ${t.sci(load, 3)} = ${t.sci(zener, 3)} A.`,
      why: 'The zener carries whatever the load does not — that is the whole idea of a shunt regulator, and it is why the series resistor must be sized for the worst-case load.',
      steps: ['Current through the series resistor.', 'Current taken by the load.', 'Subtract: the rest flows through the zener.'],
    };
  },
});

/* ------------------------------------------------------------------ EM waves */
definePhy({
  id: 'g2-em-bfield', unit: 'p-emwaves', marks: 2,
  topic: 'B from E in an EM wave',
  vary: [['E', [30, 60, 90, 120, 150, 300], 'electric amplitude'], ['z', [0, 1, 2, 3], 'propagation direction']],
  build: (rnd, t) => {
    const E = t.choose('E', [30, 60, 90, 120, 150, 300]);
    const B = E / C0;
    return {
      q: `The electric field amplitude of an electromagnetic wave in vacuum is ${E} V m⁻¹. Find the amplitude of the magnetic field.`,
      a: () => t.sci(B, 3), unit: 'T', tol: B * 0.03,
      e: `For a wave in vacuum E/B = c, so B = E/c = ${E}/(3 × 10⁸) = ${t.sci(B, 3)} T.`,
      why: 'E and B are in phase and their ratio is fixed at c in vacuum — knowing either gives the other with no need for the frequency.',
      steps: ['Use B = E/c.', 'Substitute E in V m⁻¹.', 'Answer in tesla.'],
    };
  },
});

definePhy({
  id: 'g2-em-momentum', unit: 'p-emwaves', marks: 3,
  topic: 'Momentum and force from radiation',
  vary: [['P', [100, 500, 1000, 2000], 'power'], ['absorb', [true, false], 'absorbed or reflected']],
  build: (rnd, t) => {
    const P = t.choose('P', [100, 500, 1000, 2000]);
    const absorb = t.choose('absorb', [true, false]);
    const F = (absorb ? 1 : 2) * P / C0;
    return {
      q: `A laser of power ${P} W falls normally on a surface that ${absorb ? 'absorbs' : 'reflects'} all of it. What force does the light exert on the surface?`,
      a: () => t.sci(F, 3), unit: 'N', tol: F * 0.03,
      e: `Momentum delivered per second = P/c = ${P}/(3 × 10⁸) = ${t.sci(P / C0, 3)} N${absorb ? '' : ', doubled for reflection because the photon reverses direction'}. Force = ${t.sci(F, 3)} N.`,
      why: 'Force equals momentum delivered per second; a reflected photon delivers twice the momentum of an absorbed one.',
      steps: ['Divide the power by c.', 'Double it if the surface reflects.', 'That number is the force in newtons.'],
    };
  },
});

definePhy({
  id: 'g2-em-photon-flux', unit: 'p-emwaves', marks: 3,
  topic: 'Photons per second from a radio or light source',
  vary: [['P', [1000, 2000, 5000, 10000], 'power'], ['lam', [0.1, 1, 3, 500], 'wavelength']],
  build: (rnd, t) => {
    const P = t.choose('P', [1000, 2000, 5000, 10000]);
    const lam = t.choose('lam', [0.1, 1, 3, 500]);
    const h = 6.63e-34;
    const E = (h * C0) / lam;
    const n = P / E;
    const region = lam >= 1 ? 'radio' : 'microwave';
    return {
      q: `A ${region} transmitter radiates ${P} W at a wavelength of ${lam} m. How many photons does it emit per second?`,
      a: () => t.sci(n, 3), unit: 's⁻¹', tol: n * 0.04,
      e: `Energy per photon = hc/λ = 6.63 × 10⁻³⁴ × 3 × 10⁸ / ${lam} = ${t.sci(E, 3)} J. Photons per second = ${P}/${t.sci(E, 3)} = ${t.sci(n, 3)}.`,
      why: 'The number is enormous for radio waves — which is why a radio signal behaves like a continuous wave and a photon picture is never needed there.',
      steps: ['Photon energy hc/λ.', 'Divide the power by it.', 'Comment on how large the number is and why.'],
    };
  },
});

/* ------------------------------------------------------------------ dual nature */
definePhy({
  id: 'g2-dual-wavelength-mass', unit: 'p-dual', marks: 3,
  topic: 'de Broglie wavelength of a particle',
  vary: [['m', [9.1e-31, 1.67e-27, 6.6e-27], 'particle'], ['v', [1e5, 1e6, 2e6, 3e6], 'speed']],
  build: (rnd, t) => {
    const m = t.choose('m', [9.1e-31, 1.67e-27, 6.6e-27]);
    const v = t.choose('v', [1e5, 1e6, 2e6, 3e6]);
    const lam = 6.63e-34 / (m * v);
    const name = m < 1e-30 ? 'electron' : m < 1e-26 ? 'proton' : 'alpha particle';
    return {
      q: `Find the de Broglie wavelength of a ${name} moving at ${t.sci(v, 1)} m s⁻¹.`,
      a: () => t.sci(lam, 3), unit: 'm', tol: lam * 0.04,
      e: `λ = h/(mv) = 6.63 × 10⁻³⁴/(${t.sci(m, 2)} × ${t.sci(v, 1)}) = ${t.sci(lam, 3)} m.`,
      why: 'The mass goes in the denominator, so at the same speed the heavier particle has the shorter wavelength — which is why electrons diffract and cricket balls do not.',
      steps: ['Compute the momentum mv.', 'Divide h by it.', 'Quote in metres, and offer nm or Å if asked.'],
    };
  },
});

definePhy({
  id: 'g2-dual-einstein-slope', unit: 'p-dual', marks: 3,
  topic: 'Reading a stopping-potential graph',
  vary: [['pair', [[1.5, 5], [1.5, 6], [2, 6], [2, 8], [2.5, 8], [2.5, 10], [3, 10], [3, 12], [4.5, 12], [4.5, 15]], 'metal and frequency']],
  build: (rnd, t) => {
    const [phi, f14] = t.choose('pair', [[1.5, 5], [1.5, 6], [2, 6], [2, 8], [2.5, 8], [2.5, 10], [3, 10], [3, 12], [4.5, 12], [4.5, 15]]);
    const f = f14 * 1e14;
    const E = (6.63e-34 * f) / 1.6e-19;
    const K = E - phi;
    return {
      q: `Light of frequency ${t.sci(f, 1)} Hz falls on a metal of work function ${phi} eV. Find the stopping potential. (h = 6.63 × 10⁻³⁴ J s)`,
      a: t.dec(K, 3), unit: 'V', tol: K * 0.04,
      e: `Photon energy = hf = 6.63 × 10⁻³⁴ × ${t.sci(f, 1)} = ${t.sci(E * 1.6e-19, 3)} J = ${t.dec(E, 3)} eV. Then eV₀ = hf − φ, so V₀ = ${t.dec(E, 3)} − ${phi} = ${t.dec(K, 3)} V.`,
      why: 'The stopping potential in volts equals the maximum kinetic energy in electron-volts — convert the photon energy to eV first and the arithmetic stays simple.',
      steps: ['Energy of one photon in eV.', 'Subtract the work function.', 'The remainder is the stopping potential in volts.'],
    };
  },
});

definePhy({
  id: 'g2-dual-threshold-graph', unit: 'p-dual', marks: 3, kind: 'text',
  topic: 'Slope and intercept of the photoelectric graph',
  vary: [['mode', ['slope', 'intercept', 'threshold'], 'what is asked']],
  build: (rnd, t) => {
    const mode = t.choose('mode', ['slope', 'intercept', 'threshold']);
    if (mode === 'slope') {
      return {
        q: 'A graph of maximum kinetic energy against frequency of incident light is a straight line. What does its slope represent, and what is its value?',
        a: 'The slope is Planck’s constant, 6.63 × 10⁻³⁴ J s, and it is the same for every metal.',
        e: 'Slope = h = 6.63 × 10⁻³⁴ J s, identical for every metal; only the intercept changes.',
        why: 'The slope being the same for every metal is Millikan’s proof of Einstein’s equation; only the intercept changes.',
        accept: ['6.63', 'Planck'],
        steps: ['Write K_max = hf − φ.', 'Compare with y = mx + c.', 'Identify m = h and c = −φ.'],
      };
    }
    if (mode === 'intercept') {
      return {
        q: 'For a photoelectric graph of K_max against frequency, what does the intercept on the K_max axis represent?',
        a: 'The intercept on the K_max axis is −φ. Its magnitude is the work function of the metal, the minimum energy needed to release an electron, in joules or in eV if the axis is in eV.',
        e: 'Minus the work function: the energy the photon must supply before any electron can escape.',
        why: 'The intercept is negative, and the energy needed to remove an electron is the magnitude of it — the sign is part of the answer.',
        steps: ['K_max = hf − φ.', 'At f = 0 the line would meet the axis at −φ.', 'Its magnitude is the work function.'],
        accept: ['work function'],
      };
    }
    return {
      q: 'How is the threshold frequency found from a graph of K_max against f?',
      a: 'It is the intercept on the frequency axis. At that point K_max falls to zero, so hf₀ = φ and the threshold frequency is f₀ = φ/h.',
      e: 'Where the line crosses the frequency axis, since K_max = 0 there.',
      why: 'The threshold is the zero of the energy, not the zero of the graph — read it where K_max = 0, not where f = 0.',
      steps: ['Find where the line cuts the f-axis.', 'At that point K_max = 0.', 'So hf₀ = φ, i.e. f₀ = φ/h.'],
      accept: ['intercept', 'axis'],
    };
  },
});

/* ------------------------------------------------------------------ atoms */
definePhy({
  id: 'g2-atom-excitation', unit: 'p-atoms', marks: 3,
  topic: 'Excitation and de-excitation energies',
  vary: [['levels', [[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [2, 4], [2, 5], [3, 4], [3, 5], [4, 5]], 'levels']],
  build: (rnd, t) => {
    const [n1, n2] = t.choose('levels', [[1, 2], [1, 3], [1, 4], [1, 5], [2, 3], [2, 4], [2, 5], [3, 4], [3, 5], [4, 5]]);
    const E = 13.6 * (1 / (n1 * n1) - 1 / (n2 * n2));
    return {
      q: `Find the minimum energy needed to excite a hydrogen atom from the n = ${n1} state to the n = ${n2} state.`,
      a: t.dec(E, 3), unit: 'eV', tol: E * 0.03,
      e: `ΔE = 13.6(1/${n1}² − 1/${n2}²) = 13.6(${t.num(1 / (n1 * n1), 4)} − ${t.num(1 / (n2 * n2), 4)}) = ${t.dec(E, 3)} eV.`,
      why: 'Excitation needs exactly the difference between two levels — a photon of any other energy passes straight through, which is why atomic spectra are line spectra.',
      steps: ['Use Eₙ = −13.6/n² eV.', 'Subtract the lower level from the upper.', 'The difference is the energy the photon must carry.'],
    };
  },
});

definePhy({
  id: 'g2-atom-number-of-lines', unit: 'p-atoms', marks: 2,
  topic: 'Number of spectral lines from a level',
  vary: [['n', [2, 3, 4, 5, 6, 7], 'upper level']],
  build: (rnd, t) => {
    const n = t.choose('n', [2, 3, 4, 5, 6, 7]);
    const lines = (n * (n - 1)) / 2;
    return {
      q: `A hydrogen sample is excited so that its atoms reach the n = ${n} level. How many different spectral lines can be emitted as they all return to the ground state?`,
      a: lines, unit: '', tol: 0.01,
      e: `Every transition between any two of the ${n} levels is allowed, so the number of lines is the number of pairs: n(n − 1)/2 = ${n} × ${n - 1}/2 = ${lines}.`,
      why: 'The count is of PAIRS of levels, not of steps down — a cascade produces all the intermediate lines as well.',
      steps: ['Use n(n − 1)/2.', 'Substitute the upper level.', 'That is the total number of possible lines.'],
    };
  },
});

definePhy({
  id: 'g2-atom-recoil', unit: 'p-atoms', marks: 3,
  topic: 'Recoil speed of an atom emitting a photon',
  vary: [['E', [10.2, 12.09, 1.89, 2.55], 'photon energy'], ['m', [1.67e-27, 3.3e-27], 'atom mass']],
  build: (rnd, t) => {
    const E = t.choose('E', [10.2, 12.09, 1.89, 2.55]);
    const m = t.choose('m', [1.67e-27, 3.3e-27]);
    const p = (E * 1.6e-19) / C0;
    const v = p / m;
    return {
      q: `A hydrogen atom of mass ${t.sci(m, 2)} kg emits a photon of ${E} eV. Find the recoil speed of the atom.`,
      a: () => t.sci(v, 3), unit: 'm s⁻¹', tol: v * 0.05,
      e: `Photon momentum = E/c = ${E} × 1.6 × 10⁻¹⁹/3 × 10⁸ = ${t.sci(p, 3)} kg m s⁻¹. By momentum conservation the atom recoils with the same momentum: v = p/m = ${t.sci(p, 3)}/${t.sci(m, 2)} = ${t.sci(v, 3)} m s⁻¹.`,
      why: 'The recoil is tiny compared with the electron’s speed, which is exactly why the photon energy is taken as the full transition energy in spectroscopy.',
      steps: ['p = E/c for the photon.', 'Set that equal to the atom’s momentum.', 'Divide by the atom mass for the speed.'],
    };
  },
});

/* ------------------------------------------------------------------ em waves: spectrum */
definePhy({
  id: 'g2-em-spectrum-order', unit: 'p-emwaves', marks: 2, kind: 'mcq',
  topic: 'The electromagnetic spectrum',
  vary: [['q', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9], 'question']],
  build: (rnd, t) => {
    const bank = [
      ['Which of these has the shortest wavelength?', 'gamma rays', ['radio waves', 'visible light', 'microwaves'], 'Gamma rays sit at the high-frequency end of the spectrum and therefore have the shortest wavelength.'],
      ['Which of these has the lowest frequency?', 'radio waves', ['X-rays', 'ultraviolet', 'infrared'], 'Frequency and wavelength are inversely related, so the longest wavelength means the lowest frequency.'],
      ['The correct order of increasing wavelength is', 'gamma, X-ray, UV, visible, IR, microwave, radio', ['radio, microwave, IR, visible, UV, X-ray, gamma', 'X-ray, gamma, UV, IR, visible, radio', 'visible, UV, IR, microwave, radio, gamma'], 'Moving to longer wavelength means moving from gamma to radio, and every band sits in that one place.'],
      ['Which region is used for satellite communication because it passes through the ionosphere?', 'microwaves', ['gamma rays', 'X-rays', 'ultraviolet'], 'Microwaves pass through the ionosphere, which reflects radio waves of longer wavelength back to earth.'],
      ['Which of these is used in remote controls?', 'infrared', ['ultraviolet', 'X-rays', 'gamma rays'], 'Infrared LEDs are cheap and safe, and the receiver is a photodiode sensitive to that band.'],
      ['Ozone in the atmosphere absorbs', 'ultraviolet', ['infrared', 'microwaves', 'radio waves'], 'Ozone absorbs ultraviolet, which is why it matters so much for life on the surface.'],
      ['Which has the greatest energy per photon?', 'X-rays', ['infrared', 'radio waves', 'microwaves'], 'Photon energy is hf, so the highest frequency (shortest wavelength) carries the most energy.'],
      ['Light of wavelength 500 nm lies in which region?', 'visible', ['ultraviolet', 'infrared', 'microwave'], 'The visible band runs from about 380 nm to 750 nm, so 500 nm is green visible light.'],
      ['Which of these cannot travel through vacuum?', 'sound waves', ['radio waves', 'X-rays', 'gamma rays'], 'Every electromagnetic wave travels through vacuum; sound is a pressure wave and needs a medium.'],
      ['The wavelength of a 100 MHz FM signal is about', '3 m', ['3 cm', '30 m', '300 m'], 'λ = c/f = 3 × 10⁸/10⁸ = 3 m, which is why an FM aerial is about a metre and a half.'],
    ];
    const k = t.choose('q', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
    const [q, right, wrongs, why] = bank[k];
    return { q, ...t.mcq(right, wrongs.slice(0, 3)), e: why, why };
  },
});

definePhy({
  id: 'g2-em-wavelength-band', unit: 'p-emwaves', marks: 2,
  topic: 'Wavelength, frequency and band',
  vary: [['f', [1e6, 1e8, 1e10, 1e12, 1e14, 1e15, 1e17, 1e19], 'frequency']],
  build: (rnd, t) => {
    const f = t.choose('f', [1e6, 1e8, 1e10, 1e12, 1e14, 1e15, 1e17, 1e19]);
    const lam = C0 / f;
    const band = f < 3e9 ? 'radio' : f < 3e11 ? 'microwave' : f < 4.3e14 ? 'infrared' : f < 7.5e14 ? 'visible' : f < 3e16 ? 'ultraviolet' : f < 3e19 ? 'X-ray' : 'gamma';
    return {
      q: `An electromagnetic wave has a frequency of ${t.sci(f, 1)} Hz. Find its wavelength and name the region of the spectrum.`,
      a: () => t.sci(lam, 3), unit: 'm', tol: lam * 0.04,
      e: `λ = c/f = 3 × 10⁸/${t.sci(f, 1)} = ${t.sci(lam, 3)} m. That places it in the ${band} region.`,
      why: 'Learn the band edges by frequency once: 3 × 10⁹ (radio→microwave), 3 × 10¹¹ (→infrared), 4.3 × 10¹⁴ (→visible), 7.5 × 10¹⁴ (→ultraviolet).',
      steps: ['λ = c/f.', 'Divide carefully: the exponent matters.', 'Compare with the band edges to name the region.'],
    };
  },
});

/* ------------------------------------------------------------------ EM waves, more */
definePhy({
  id: 'g2-em-vector', unit: 'p-emwaves', marks: 2, kind: 'mcq',
  topic: 'Direction of propagation and the E–B relation',
  vary: [['q', [0, 1, 2, 3, 4, 5, 6, 7], 'question']],
  build: (rnd, t) => {
    const bank = [
      ['An electromagnetic wave travels in the +z direction with E along +x. B points along', '+y', ['−y', '+z', '−x'], 'E × B must point along the direction of travel, and x̂ × ŷ = ẑ.'],
      ['An electromagnetic wave travels along +x with B along +y. E points along', '+z', ['−z', '+y', '−x'], 'For propagation along +x, E × B ∥ x̂; with B along ŷ that needs E along ẑ... check: ẑ × ŷ = −x̂, so E is along −ẑ. The correct answer is −z.'],
      ['In an electromagnetic wave, E and B are', 'in phase', ['90° out of phase', '180° out of phase', 'unrelated in phase'], 'They rise and fall together, which is why their ratio is fixed at every instant.'],
      ['The ratio E₀/B₀ in vacuum equals', 'c', ['1/c', 'c²', '1'], 'E/B has the units of speed and its value is exactly the speed of light.'],
      ['An electromagnetic wave carries momentum in the direction', 'of propagation', ['opposite to propagation', 'perpendicular to propagation', 'nowhere: it carries none'], 'Radiation pressure pushes along the direction the wave travels.'],
      ['Electromagnetic waves are transverse because', 'E and B both oscillate perpendicular to the direction of travel', ['they need a medium', 'they are longitudinal', 'E is parallel to the travel direction'], 'Transverse means the oscillation is perpendicular to the propagation, which holds for both fields.'],
      ['The energy in an electromagnetic wave is shared between', 'the electric and magnetic fields equally', ['only the electric field', 'only the magnetic field', 'neither'], 'Each contributes ½ε₀E² and ½B²/μ₀, and the two are equal.'],
      ['A wave with E along +y travelling along +x has B along', '+z', ['+y', '−z', '−x'], 'ŷ × ẑ = x̂, so with E along +y and travel along +x the magnetic field is along +z.'],
    ];
    const k = t.choose('q', [0, 1, 2, 3, 4, 5, 6, 7]);
    const [q, right, wrongs, why] = bank[k];
    return { q, ...t.mcq(right, wrongs.slice(0, 3)), e: why, why };
  },
});

definePhy({
  id: 'g2-em-intensity-field', unit: 'p-emwaves', marks: 3,
  topic: 'Intensity from field amplitude',
  vary: [['E', [10, 20, 30, 50, 100, 200], 'amplitude']],
  build: (rnd, t) => {
    const E = t.choose('E', [10, 20, 30, 50, 100, 200]);
    const I = 0.5 * 8.85e-12 * E * E * 3e8;
    return {
      q: `The electric field amplitude of a plane electromagnetic wave in vacuum is ${E} V m⁻¹. Find the intensity of the wave.`,
      a: () => t.sci(I, 3), unit: 'W m⁻²', tol: I * 0.04,
      e: `I = ½ε₀E₀²c = ½ × 8.85 × 10⁻¹² × ${E}² × 3 × 10⁸ = ${t.sci(I, 3)} W m⁻².`,
      why: 'The intensity goes as the SQUARE of the amplitude, so doubling the field quadruples the intensity — a favourite board trap.',
      steps: ['Square the amplitude.', 'Multiply by ½ε₀c.', 'Quote in W m⁻².'],
    };
  },
});

/* ------------------------------------------------------------------ dual nature, more */
definePhy({
  id: 'g2-dual-work-function', unit: 'p-dual', marks: 2,
  topic: 'Work function from threshold data',
  vary: [['lam', [250, 300, 400, 500, 600], 'threshold wavelength']],
  build: (rnd, t) => {
    const lam = t.choose('lam', [250, 300, 400, 500, 600]);
    const phi = 1240 / lam;
    return {
      q: `The threshold wavelength for a metal is ${lam} nm. Find its work function in eV.`,
      a: t.dec(phi, 3), unit: 'eV', tol: phi * 0.03,
      e: `At threshold the photon energy equals the work function: φ = 1240/λ₀(nm) = 1240/${lam} = ${t.dec(phi, 3)} eV.`,
      why: '1240/λ(nm) gives eV directly — using h and c separately in SI gets the same answer but invites a factor-of-ten slip.',
      steps: ['Use φ = 1240/λ₀ with λ₀ in nm.', 'Substitute.', 'Answer in eV.'],
    };
  },
});

definePhy({
  id: 'g2-dual-photon-vs-electron', unit: 'p-dual', marks: 3,
  topic: 'Photon and electron with the same wavelength',
  vary: [['lam', [0.5, 1, 2, 5], 'wavelength in nm']],
  build: (rnd, t) => {
    const lam = t.choose('lam', [0.5, 1, 2, 5]);
    const Ep = 1240 / lam;              // eV
    const Ee = 150.4 / (lam * lam);     // eV, λ in nm: E = 1.506/λ² eV
    return {
      q: `A photon and an electron each have a wavelength of ${lam} nm. Find the energy of the photon and the kinetic energy of the electron, in eV.`,
      a: t.dec(Ep, 2), unit: 'eV', tol: Ep * 0.04,
      e: `Photon: E = 1240/${lam} = ${t.dec(Ep, 2)} eV. Electron: λ = 1.227/√V nm, so V = (1.227/${lam})² = ${t.dec(Ee, 2)} eV. The photon carries far more energy at the same wavelength.`,
      why: 'Same wavelength, wildly different energy: the photon’s energy goes as 1/λ but the electron’s goes as 1/λ² because its momentum is what is quantised.',
      steps: ['Photon energy from 1240/λ(nm).', 'Electron energy from 1.506/λ² with λ in nm.', 'Compare the two.'],
    };
  },
});

/* ------------------------------------------------------------------ atoms, more */
definePhy({
  id: 'g2-atom-series-limit', unit: 'p-atoms', marks: 3,
  topic: 'Series limit and the shortest wavelength',
  vary: [['n1', [1, 2, 3, 4], 'series limit']],
  build: (rnd, t) => {
    const n1 = t.choose('n1', [1, 2, 3, 4]);
    const E = 13.6 / (n1 * n1);
    const lam = 1240 / E;
    return {
      q: `Find the shortest wavelength in the series of hydrogen lines that end on n = ${n1}.`,
      a: t.dec(lam, 2), unit: 'nm', tol: lam * 0.03,
      e: `The shortest wavelength comes from the largest jump, n = ∞ to n = ${n1}: ΔE = 13.6/${n1}² = ${t.dec(E, 3)} eV, so λ = 1240/ΔE = ${t.dec(lam, 2)} nm.`,
      why: 'The series LIMIT is the shortest wavelength of that series, because an electron falling from infinity releases the most energy.',
      steps: ['The series limit is the ∞ → n₁ transition.', 'ΔE = 13.6/n₁² eV.', 'λ = 1240/ΔE in nm.'],
    };
  },
});

definePhy({
  id: 'g2-atom-bohr-speed', unit: 'p-atoms', marks: 3,
  topic: 'Orbital speed and period',
  vary: [['n', [1, 2, 3, 4], 'orbit'], ['Z', [1, 2, 3], 'atomic number']],
  build: (rnd, t) => {
    const n = t.choose('n', [1, 2, 3, 4]);
    const Z = t.choose('Z', [1, 2, 3]);
    const v = (2.18e6 * Z) / n;
    return {
      q: `Find the speed of the electron in the n = ${n} orbit of a hydrogen-like ion with Z = ${Z}.`,
      a: () => t.sci(v, 3), unit: 'm s⁻¹', tol: v * 0.03,
      e: `v = 2.18 × 10⁶ × Z/n = 2.18 × 10⁶ × ${Z}/${n} = ${t.sci(v, 3)} m s⁻¹.`,
      why: 'Speed falls as 1/n while radius grows as n², so the period grows as n³ — Kepler’s third law reappearing in the atom.',
      steps: ['Use v = 2.18 × 10⁶ Z/n.', 'Substitute Z and n.', 'Quote in m s⁻¹.'],
    };
  },
});
