// ============ generators: optics, wave optics, dual nature, atoms, nuclei, devices ============
import { definePhy } from '../../../engine/gen.js';

const C0 = 3e8;
const H = 6.63e-34;

definePhy({
  id: 'g-mirror-formula', unit: 'p-optics', marks: 2, topic: 'Mirror formula and magnification',
  build: (rnd, t) => {
    const f = t.pick([10, 15, 20, 30]);
    const u = f * t.pick([2, 3, 4]);   // object beyond C
    const v = (f * u) / (u - f);        // real, inverted image
    const m = -v / u;
    return {
      q: `An object is placed ${u} cm in front of a concave mirror of focal length ${f} cm. Find the position and magnification of the image.`,
      a: t.dec(v, 2), unit: 'cm', tol: 0.5,
      e: `1/v = 1/f − 1/u = 1/${f} − 1/${u} ⇒ v = ${t.dec(v, 2)} cm (in front of the mirror, real). m = −v/u = ${t.dec(m, 3)}: the image is inverted and ${Math.abs(m) < 1 ? 'diminished' : 'magnified'}.`,
      why: 'With the Cartesian sign convention u is negative, so 1/v + 1/u = 1/f gives the same numbers — but write the convention down or the signs will be marked wrong.',
    };
  },
});

definePhy({
  id: 'g-lens-power-combo', unit: 'p-optics', marks: 2, topic: 'Power of a combination of lenses',
  build: (rnd, t) => {
    const f1 = t.pick([10, 20, 25, 50]);
    // equal and opposite focal lengths would give zero power (F = ∞), which is
    // not a question, so re-roll rather than print a nonsense answer
    let f2 = t.pick([-10, -20, -50, -100]);
    for (let i = 0; i < 8 && f1 === -f2; i += 1) f2 = t.pick([-10, -20, -50, -100]);
    if (f1 === -f2) f2 = -25;
    const P1 = 100 / f1;
    const P2 = 100 / f2;
    const P = P1 + P2;
    const F = 100 / P;
    return {
      q: `A convex lens of focal length ${f1} cm is placed in contact with a concave lens of focal length ${Math.abs(f2)} cm. Find the power and focal length of the combination.`,
      a: t.dec(P, 3), unit: 'D', tol: 0.05,
      e: `P₁ = 100/${f1} = ${t.dec(P1, 3)} D, P₂ = −100/${Math.abs(f2)} = ${t.dec(P2, 3)} D. P = P₁ + P₂ = ${t.dec(P, 3)} D, so F = 100/P = ${t.dec(F, 2)} cm — the combination is ${P > 0 ? 'converging' : 'diverging'}.`,
      why: 'Power of a concave (diverging) lens is negative. In contact, powers simply add; that is why opticians write prescriptions in dioptres.',
    };
  },
});

definePhy({
  id: 'g-lens-magnification', unit: 'p-optics', marks: 3, topic: 'Convex lens forming a magnified virtual image',
  build: (rnd, t) => {
    const f = t.pick([5, 10, 15]);
    const m = t.pick([2, 3, 4, 5]);
    const u = (f * (m + 1)) / m;   // m = f/(f-u) for virtual image
    const v = m * u;
    return {
      q: `A convex lens of focal length ${f} cm forms an erect image ${m} times the size of the object. Find the position of the object and of the image.`,
      a: t.dec(u, 3), unit: 'cm', tol: 0.05,
      e: `An erect, magnified image from a convex lens is virtual, so m = f/(f − u) = ${m} ⇒ u = f(m + 1)/m = ${f} × ${m + 1}/${m} = ${t.dec(u, 3)} cm. v = mu = ${t.dec(v, 2)} cm on the same side as the object.`,
      why: 'Erect + magnified ⇒ virtual, and the object must lie between the lens and its focus. State that before you compute.',
    };
  },
});

definePhy({
  id: 'g-critical-angle', unit: 'p-optics', marks: 1, topic: 'Critical angle and total internal reflection',
  build: (rnd, t) => {
    const n = t.pick([1.33, 1.5, 1.6, 1.65, 1.8, 2.0]);
    const ic = (Math.asin(1 / n) * 180) / Math.PI;
    return {
      q: `The refractive index of a medium with respect to air is ${n}. Calculate its critical angle.`,
      a: t.dec(ic, 2), unit: '°', tol: 0.5,
      e: `sin C = 1/n = 1/${n} = ${t.dec(1 / n, 4)} ⇒ C = ${t.dec(ic, 2)}°.`,
      why: 'Total internal reflection needs both conditions: light going from denser to rarer, and the angle of incidence greater than C.',
    };
  },
});

definePhy({
  id: 'g-prism', unit: 'p-optics', marks: 2, topic: 'Prism: angle of minimum deviation',
  build: (rnd, t) => {
    const A = t.pick([30, 45, 60]);
    const n = t.pick([1.5, 1.6, 1.66]);
    const dm = (2 * Math.asin(n * Math.sin((A / 2) * Math.PI / 180)) * 180) / Math.PI - A;
    return {
      q: `A prism of refracting angle ${A}° has a refractive index of ${n}. Calculate the angle of minimum deviation.`,
      a: t.dec(dm, 2), unit: '°', tol: 0.5,
      e: `At minimum deviation n = sin((A + δ_m)/2)/sin(A/2) ⇒ sin((A + δ_m)/2) = ${n} × sin ${A / 2}° = ${t.dec(n * Math.sin((A / 2) * Math.PI / 180), 4)}, so (A + δ_m)/2 = ${t.dec(((A + dm) / 2), 2)}° and δ_m = ${t.dec(dm, 2)}°.`,
      why: 'Minimum deviation is when the ray passes symmetrically (i = e). The formula only holds in that position.',
    };
  },
});

definePhy({
  id: 'g-lensmaker', unit: 'p-optics', marks: 3, topic: 'Lensmaker’s formula',
  build: (rnd, t) => {
    const n = t.pick([1.5, 1.6]);
    const R1 = t.pick([10, 20, 30]);
    // a biconvex lens has its first surface convex (R₁ > 0) and its second
    // surface concave towards the incoming light (R₂ < 0)
    const R2 = t.pick([-15, -20, -40]);
    const f = 1 / ((n - 1) * (1 / R1 - 1 / R2));
    return {
      q: `A biconvex lens of material of refractive index ${n} has radii of curvature ${R1} cm and ${Math.abs(R2)} cm. Find its focal length using the lensmaker’s formula.`,
      a: t.dec(f, 2), unit: 'cm', tol: Math.abs(f) * 0.03,
      e: `1/f = (n − 1)(1/R₁ − 1/R₂) = (${n} − 1)(1/${R1} − 1/(−${Math.abs(R2)})) = ${t.num(1 / f, 5)} cm⁻¹ ⇒ f = ${t.dec(f, 2)} cm.`,
      why: 'R₁ is positive for the first refracting surface (centre of curvature on the outgoing side); R₂ is negative for a biconvex lens. Wrong signs give a nonsense focal length.',
    };
  },
});

definePhy({
  id: 'g-microscope-mp', unit: 'p-optics', marks: 5, topic: 'Compound microscope magnification',
  build: (rnd, t) => {
    const fo = t.pick([1, 1.5, 2, 2.5]);
    const uo = t.dec(fo * t.pick([1.1, 1.2, 1.25, 1.5]), 3);
    const D = 25;
    const fe = t.pick([2.5, 5, 6.25]);
    const vo = (fo * uo) / (uo - fo);          // real image formed by the objective
    const mo = vo / uo;                        // linear magnification of the objective
    const MP = mo * (1 + D / fe);              // final image at the near point
    return {
      q: `A compound microscope has an objective of focal length ${fo} cm and an eyepiece of focal length ${fe} cm. The object is placed ${uo} cm from the objective. Calculate the magnifying power of the microscope when the final image is formed at the near point (D = 25 cm).`,
      a: t.dec(MP, 2), unit: '', tol: Math.abs(MP) * 0.04,
      e: `Image from the objective: 1/v_o = 1/f_o − 1/u_o ⇒ v_o = ${t.dec(vo, 3)} cm, so m_o = v_o/u_o = ${t.dec(mo, 3)}. The eyepiece multiplies by (1 + D/f_e) = ${t.dec(1 + D / fe, 3)}. Hence MP = ${t.dec(mo, 3)} × ${t.dec(1 + D / fe, 3)} = ${t.dec(MP, 2)}.`,
      why: 'Two magnifications multiply: the objective makes a big real image and the eyepiece magnifies that image again. For the image at infinity the eyepiece factor is D/f_e, not 1 + D/f_e.',
    };
  },
});

definePhy({
  id: 'g-telescope', unit: 'p-optics', marks: 3, topic: 'Astronomical telescope',
  build: (rnd, t) => {
    const fo = t.pick([50, 100, 150, 200]) ;
    const fe = t.pick([2, 5, 10]) ;
    const M = fo / fe;
    const L = fo + fe;
    return {
      q: `An astronomical telescope has an objective of focal length ${fo} cm and an eyepiece of focal length ${fe} cm. Find its magnifying power and tube length for normal adjustment.`,
      a: t.dec(M, 2), unit: '', tol: Math.abs(M) * 0.03,
      e: `M = f_o/f_e = ${fo}/${fe} = ${t.dec(M, 2)}. Tube length = f_o + f_e = ${L} cm (both focal points coincide).`,
      why: 'Normal adjustment means the final image is at infinity, so the separation of the lenses is exactly f_o + f_e. For a microscope the separation also includes the object distance.',
    };
  },
});

definePhy({
  id: 'g-ydse-fringe', unit: 'p-waveoptics', marks: 2, topic: 'Fringe width in Young’s double slit',
  build: (rnd, t) => {
    const lam = t.pick([500, 589, 600, 633]) * 1e-9;
    const D = t.pick([0.5, 1, 1.5, 2]);
    const d = t.pick([0.2, 0.5, 1]) * 1e-3;
    const beta = (lam * D) / d;
    return {
      q: `In Young’s double-slit experiment the slits are ${t.dec(d * 1e3, 2)} mm apart and the screen is ${D} m away. Light of wavelength ${Math.round(lam * 1e9)} nm is used. Calculate the fringe width.`,
      a: t.dec(beta * 1e3, 3), unit: 'mm', tol: Math.abs(beta * 1e3) * 0.03,
      e: `β = λD/d = ${Math.round(lam * 1e9)} × 10⁻⁹ × ${D}/${t.dec(d * 1e3, 2)} × 10⁻³ = ${t.dec(beta * 1e3, 3)} mm.`,
      why: 'Fringe width grows with D and λ, and shrinks as the slits move apart. Keep everything in metres before converting.',
    };
  },
});

definePhy({
  id: 'g-ydse-intensity', unit: 'p-waveoptics', marks: 3, topic: 'Intensity at a point in an interference pattern',
  build: (rnd, t) => {
    const Is = t.pick([1, 2, 4, 5]);                 // intensity of each source
    const lam = t.pick([500, 600]) * 1e-9;
    const D = t.pick([1, 2]);
    const d = t.pick([0.5, 1]) * 1e-3;
    const y = t.pick([0.25, 0.5, 0.75, 1]) * 1e-3;  // distance of the point from the centre
    const pd = (d * y) / D;
    const phase = (2 * Math.PI * pd) / lam;
    const I = 4 * Is * Math.cos(phase / 2) ** 2;
    return {
      q: `In a Young’s double-slit experiment the slits are ${t.dec(d * 1e3, 2)} mm apart and the screen is ${D} m away. Each slit alone gives an intensity of ${Is} W m⁻² at a point on the screen ${t.dec(y * 1e3, 2)} mm from the centre. Find the resultant intensity at that point (λ = ${Math.round(lam * 1e9)} nm).`,
      a: t.dec(I, 3), unit: 'W m⁻²', tol: Math.max(0.05, Math.abs(I) * 0.05),
      e: `Path difference Δx = yd/D = ${t.dec(y * 1e3, 2)} × 10⁻³ × ${t.dec(d * 1e3, 2)} × 10⁻³/${D} = ${t.sci(pd, 3)} m. Phase difference φ = 2πΔx/λ = ${t.sci(pd, 3)} × 2π/${Math.round(lam * 1e9)} × 10⁻⁹ = ${t.dec(phase, 3)} rad. Then I = 4I₀cos²(φ/2) = 4 × ${Is} × cos²(${t.dec(phase / 2, 3)}) = ${t.dec(I, 3)} W m⁻².`,
      why: 'Interference only redistributes energy: maxima reach 4I₀ while minima fall to zero, so the average over one fringe is 2I₀.',
    };
  },
});

definePhy({
  id: 'g-single-slit-width', unit: 'p-waveoptics', marks: 3, topic: 'Single-slit central maximum width',
  build: (rnd, t) => {
    const a = t.pick([0.1, 0.2, 0.4]) * 1e-3;
    const lam = t.pick([500, 589, 633]) * 1e-9;
    const D = t.pick([0.5, 1, 2]);
    const w = (2 * lam * D) / a;
    return {
      q: `Light of wavelength ${Math.round(lam * 1e9)} nm falls on a single slit ${t.dec(a * 1e3, 2)} mm wide, and the diffraction pattern is observed on a screen ${D} m away. Find the width of the central maximum.`,
      a: t.dec(w * 1e3, 3), unit: 'mm', tol: Math.abs(w * 1e3) * 0.03,
      e: `The first minimum is at sin θ = λ/a, so the half-width on the screen is y = λD/a = ${Math.round(lam * 1e9)}×10⁻⁹ × ${D}/${t.num(a, 6)} = ${t.sci((lam * D) / a, 3)} m. Full width = 2y = ${t.dec(w * 1e3, 3)} mm.`,
      why: 'The central maximum is TWICE as wide as the secondary maxima — the factor of 2 is the most commonly dropped mark.',
    };
  },
});

definePhy({
  id: 'g-diffraction-grating', unit: 'p-waveoptics', marks: 3, topic: 'Diffraction grating: number of orders',
  build: (rnd, t) => {
    const N = t.pick([2000, 5000, 10000]);   // lines per cm
    const lam = t.pick([500, 589, 600]) * 1e-9;
    const d = 1e-2 / N;
    const maxn = Math.floor(d / lam);
    return {
      q: `A diffraction grating has ${N} lines per centimetre. Light of wavelength ${Math.round(lam * 1e9)} nm is incident normally. Find the grating element and the highest order of spectrum visible.`,
      a: maxn, unit: '', tol: 0.01,
      e: `d = 1 cm/${N} = ${t.sci(d, 3)} m. d sin θ = nλ with sin θ ≤ 1 ⇒ n ≤ d/λ = ${t.dec(d / lam, 2)}, so the highest order is n = ${maxn}.`,
      why: 'Visible orders are limited by sin θ ≤ 1, i.e. d ≥ nλ. A finer grating (smaller d) shows fewer orders.',
    };
  },
});

definePhy({
  id: 'g-polaroid', unit: 'p-waveoptics', marks: 2, topic: 'Malus’s law',
  build: (rnd, t) => {
    const I0 = t.pick([10, 20, 40, 100]);
    const th = t.pick([30, 45, 60]);
    const I = I0 * Math.cos((th * Math.PI) / 180) ** 2;
    return {
      q: `Unpolarised light of intensity ${I0} W m⁻² passes through a polaroid and then through an analyser whose axis makes ${th}° with the polaroid. Find the intensity after the analyser.`,
      a: t.dec(I, 3), unit: 'W m⁻²', tol: Math.abs(I) * 0.03,
      e: `After the polaroid: ${I0}/2 = ${I0 / 2} W m⁻². After the analyser: I = (I₀/2)cos²θ = ${I0 / 2} × cos²${th}° = ${t.dec(I, 3)} W m⁻².`,
      why: 'The first polaroid halves the intensity however it is turned; only the analyser obeys Malus’s cos² law.',
    };
  },
});

definePhy({
  id: 'g-photoelectric', unit: 'p-dual', marks: 3, topic: 'Photoelectric effect: stopping potential',
  build: (rnd, t) => {
    const lam = t.pick([200, 250, 300, 400]) * 1e-9;
    const phi = t.pick([2, 2.14, 2.5, 3]) * 1.6e-19;
    const E = (H * C0) / lam;
    const Kmax = E - phi;
    const V0 = Kmax / 1.6e-19;
    return {
      q: `Light of wavelength ${Math.round(lam * 1e9)} nm falls on a metal of work function ${t.dec(phi / 1.6e-19, 2)} eV. Calculate the maximum kinetic energy of the emitted electrons and the stopping potential.`,
      a: t.dec(V0, 3), unit: 'V', tol: 0.05,
      e: `E = hc/λ = 6.63 × 10⁻³⁴ × 3 × 10⁸/${Math.round(lam * 1e9)} × 10⁻⁹ = ${t.dec(E / 1.6e-19, 2)} eV. K_max = E − φ = ${t.dec(Kmax / 1.6e-19, 2)} eV, so the stopping potential is ${t.dec(V0, 3)} V.`,
      why: 'The stopping potential in volts equals K_max in electron-volts. If E < φ no emission happens at all, whatever the intensity.',
    };
  },
});

definePhy({
  id: 'g-photon-momentum', unit: 'p-dual', marks: 1, topic: 'Photon energy and momentum',
  build: (rnd, t) => {
    const lam = t.pick([400, 500, 600, 700]) * 1e-9;
    const p = H / lam;
    const E = (H * C0) / lam;
    return {
      q: `Calculate the momentum and the energy of a photon of wavelength ${Math.round(lam * 1e9)} nm.`,
      a: () => t.sci(p, 3), unit: 'kg m s⁻¹', tol: Math.abs(p) * 0.03,
      e: `p = h/λ = 6.63 × 10⁻³⁴/${Math.round(lam * 1e9)} × 10⁻⁹ = ${t.sci(p, 3)} kg m s⁻¹, and E = hc/λ = ${t.dec(E / 1.6e-19, 2)} eV.`,
      why: 'A photon has zero rest mass yet carries momentum h/λ — that is the quantum idea in one line.',
    };
  },
});

definePhy({
  id: 'g-de-broglie', unit: 'p-dual', marks: 2, topic: 'de Broglie wavelength',
  build: (rnd, t) => {
    const V = t.pick([50, 100, 200, 400, 1000]);
    const me = 9.11e-31, e = 1.6e-19;
    const lam = H / Math.sqrt(2 * me * e * V);
    return {
      q: `An electron is accelerated through a potential difference of ${V} V. Calculate its de Broglie wavelength.`,
      a: t.dec(lam * 1e10, 3), unit: 'Å', tol: Math.abs(lam * 1e10) * 0.03,
      e: `λ = h/√(2meV) = 6.63 × 10⁻³⁴/√(2 × 9.11 × 10⁻³¹ × 1.6 × 10⁻¹⁹ × ${V}) = ${t.sci(lam, 3)} m = ${t.dec(lam * 1e10, 3)} Å.`,
      why: 'The handy result λ = 12.27/√V Å comes from these constants — quote it, then show the substitution.',
    };
  },
});

definePhy({
  id: 'g-bohr-energy', unit: 'p-atoms', marks: 2, topic: 'Hydrogen transitions and emitted wavelength',
  build: (rnd, t) => {
    const pairs = [[3, 2], [4, 2], [5, 2], [2, 1], [3, 1]];
    const [n2, n1] = t.pick(pairs);
    const E = 13.6 * (1 / n1 ** 2 - 1 / n2 ** 2);
    const lam = 1240 / E;   // nm
    return {
      q: `An electron in a hydrogen atom makes a transition from n = ${n2} to n = ${n1}. Calculate the energy of the emitted photon and its wavelength (Eₙ = −13.6/n² eV).`,
      a: t.dec(lam, 2), unit: 'nm', tol: Math.abs(lam) * 0.03,
      e: `ΔE = 13.6(1/${n1}² − 1/${n2}²) = ${t.dec(E, 3)} eV. λ = 1240/ΔE = ${t.dec(lam, 2)} nm.`,
      why: 'Transitions to n = 1 are Lyman (ultraviolet), to n = 2 Balmer (visible), to n = 3 Paschen (infrared). The series name earns the explanation mark.',
    };
  },
});

definePhy({
  id: 'g-bohr-radius', unit: 'p-atoms', marks: 2, topic: 'Bohr radius and orbital speed',
  build: (rnd, t) => {
    const n = t.pick([1, 2, 3, 4]);
    const r = 0.529 * n * n;
    const v = 2.19e6 / n;
    return {
      q: `For the hydrogen atom in the state n = ${n}, calculate the radius of the orbit and the speed of the electron (r₁ = 0.529 Å, v₁ = 2.19 × 10⁶ m s⁻¹).`,
      a: t.dec(r, 3), unit: 'Å', tol: Math.abs(r) * 0.03,
      e: `r_n = n²r₁ = ${n}² × 0.529 = ${t.dec(r, 3)} Å and v_n = v₁/n = ${t.sci(v, 3)} m s⁻¹.`,
      why: 'Radius scales as n², energy as 1/n², speed as 1/n — all three come straight from the quantisation condition mvr = nh/2π.',
    };
  },
});

definePhy({
  id: 'g-mass-defect', unit: 'p-nuclei', marks: 3, topic: 'Mass defect and binding energy',
  build: (rnd, t) => {
    // (Z, A, measured nuclear mass) of real nuclides — a nucleus must be a
    // real one, otherwise the mass defect comes out negative and the binding
    // energy is nonsense
    const [Z, A, M] = t.pick([[2, 4, 4.0015], [3, 7, 7.0144], [6, 12, 11.9967], [8, 16, 15.9949], [26, 56, 55.9206]]);
    const mp = 1.007276, mn = 1.008665;
    const defect = Z * mp + (A - Z) * mn - M;
    const BE = defect * 931.5;
    return {
      q: `A nucleus has mass number ${A} and atomic number ${Z}, with nuclear mass ${M} u. Given m_p = ${mp} u and m_n = ${mn} u, calculate the mass defect and the binding energy.`,
      a: t.dec(BE, 1), unit: 'MeV', tol: Math.abs(BE) * 0.03,
      e: `Δm = Zm_p + (A − Z)m_n − M = ${Z} × ${mp} + ${A - Z} × ${mn} − ${M} = ${t.dec(defect, 4)} u. BE = Δm × 931.5 = ${t.dec(BE, 1)} MeV (≈ ${t.dec(BE / A, 2)} MeV per nucleon).`,
      why: 'Binding energy per nucleon peaks near iron-56 at about 8.8 MeV — that is why both fusion of light nuclei and fission of heavy ones release energy.',
    };
  },
});

definePhy({
  id: 'g-decay-half-life', unit: 'p-nuclei', marks: 3, topic: 'Radioactive decay',
  build: (rnd, t) => {
    const N0 = t.pick([1, 2, 4, 8]) * 1e10;
    const half = t.pick([5, 10, 20, 30]);
    const nHalf = t.pick([1, 2, 3]);
    const tTotal = half * nHalf;
    const N = N0 / 2 ** nHalf;
    return {
      q: `A radioactive sample contains ${t.sci(N0, 2)} atoms with a half-life of ${half} days. How many atoms remain after ${tTotal} days, and what fraction has decayed?`,
      a: () => t.sci(N, 3), unit: 'atoms', tol: Math.abs(t.dec(N, 0)) * 0.02,
      e: `Number of half-lives = ${tTotal}/${half} = ${nHalf}. N = N₀(1/2)^${nHalf} = ${t.sci(N, 3)} atoms. Decayed fraction = 1 − 1/${2 ** nHalf} = ${t.dec(1 - 1 / 2 ** nHalf, 4)}.`,
      why: 'Decay is exponential, not linear: after n half-lives the fraction left is (1/2)^n. Never subtract the half-life from the count.',
    };
  },
});

definePhy({
  id: 'g-decay-constant', unit: 'p-nuclei', marks: 2, topic: 'Decay constant and mean life',
  build: (rnd, t) => {
    const T = t.pick([5, 10, 20, 30, 5730]);
    const unitName = T === 5730 ? 'years' : 'days';
    const lam = Math.LN2 / T;
    const tau = 1 / lam;
    return {
      q: `The half-life of a radioactive element is ${T} ${unitName}. Calculate its decay constant and mean life.`,
      a: t.dec(lam, 5), unit: `${unitName}⁻¹`, tol: Math.abs(lam) * 0.03,
      e: `λ = 0.693/T = 0.693/${T} = ${t.dec(lam, 5)} ${unitName}⁻¹. Mean life τ = 1/λ = ${t.num(tau, 3)} ${unitName} (about 1.44 half-lives).`,
      why: 'The mean life is about 1.44 half-lives — activity falls to 1/e of its initial value in one mean life, not one half-life.',
    };
  },
});

definePhy({
  id: 'g-activity', unit: 'p-nuclei', marks: 2, topic: 'Activity of a sample',
  build: (rnd, t) => {
    const N = t.pick([1, 2, 5]) * 1e20;
    const T = t.pick([5, 10, 30]);
    const lam = Math.LN2 / T;
    const A = lam * N;
    return {
      q: `A sample contains ${t.sci(N, 2)} radioactive nuclei with a half-life of ${T} days. Calculate its activity in becquerel and in curie (1 Ci = 3.7 × 10¹⁰ Bq).`,
      a: () => t.sci(A, 3), unit: 'Bq', tol: Math.abs(A) * 0.03,
      e: `λ = 0.693/${T} days = ${t.sci(lam / 86400, 3)} s⁻¹. A = λN = ${t.sci(A, 3)} Bq = ${t.sci(A / 3.7e10, 2)} Ci.`,
      why: 'Activity is λN and must be in s⁻¹ for becquerel — convert the half-life from days to seconds before multiplying.',
    };
  },
});

definePhy({
  id: 'g-fission-energy', unit: 'p-nuclei', marks: 5, topic: 'Energy released per fission and power',
  build: (rnd, t) => {
    const E = t.pick([200, 190, 210]);
    const P = t.pick([1, 2, 5]) * 1e8;
    const perSec = P / (E * 1.6e-13);
    const perDay = perSec * 86400;
    return {
      q: `The fission of one uranium-235 nucleus releases ${E} MeV. A reactor produces ${t.sci(P, 2)} W. Calculate the number of fissions per second and the mass of uranium consumed per day (assume 200 MeV per fission is released by every nucleus).`,
      a: () => t.sci(perSec, 3), unit: 'fissions s⁻¹', tol: Math.abs(perSec) * 0.04,
      e: `Energy per fission = ${E} × 1.6 × 10⁻¹³ = ${t.sci(E * 1.6e-13, 3)} J. Fissions per second = P/E = ${t.sci(P, 2)}/${t.sci(E * 1.6e-13, 3)} = ${t.sci(perSec, 3)}. Per day that is ${t.sci(perDay, 3)} fissions, and since each uses one nucleus of mass 235 u, m = ${t.dec(perDay * 235 / 6.022e23, 4)} kg.`,
      why: 'Convert MeV to joules with 1 eV = 1.6 × 10⁻¹⁹ J. A gram of uranium releasing 200 MeV per nucleus yields about a megawatt-day of energy.',
    };
  },
});

definePhy({
  id: 'g-diode-biasing', unit: 'p-semiconductors', marks: 1, kind: 'mcq', topic: 'Forward and reverse bias',
  build: (rnd, t) => {
    const opts = [
      ['A p-n junction is forward biased when', 'the p-side is at a higher potential than the n-side', ['the n-side is at a higher potential than the p-side', 'both sides are at the same potential', 'the junction is unconnected']],
      ['In reverse bias the width of the depletion layer', 'increases', ['decreases', 'stays the same', 'becomes zero']],
      ['A diode in reverse bias has a resistance that is', 'very high', ['very low', 'zero', 'negative']],
      ['The barrier potential of a silicon diode is about', '0.7 V', ['0.3 V', '1.1 V', '0.0 V']],
      ['A photodiode is always operated in', 'reverse bias', ['forward bias', 'either bias', 'no bias at all']],
    ];
    const [stem, right, wrongs] = t.pick(opts);
    const m = t.mcq(right, wrongs);
    return { ...m, q: `${stem} …`, e: right, why: 'Bias direction decides everything: forward bias lowers the barrier and narrows the depletion layer, reverse bias does the opposite.' };
  },
});

definePhy({
  id: 'g-rectifier-frequency', unit: 'p-semiconductors', marks: 2, topic: 'Ripple frequency of a rectifier',
  build: (rnd, t) => {
    const f = t.pick([50, 60]);
    const full = t.pick([true, false]);
    const out = full ? 2 * f : f;
    return {
      q: `An AC supply of ${f} Hz is rectified by a ${full ? 'full-wave' : 'half-wave'} rectifier. What is the frequency of the ripple in the output?`,
      a: out, unit: 'Hz', tol: 0.01,
      e: `${full ? 'A full-wave rectifier uses both halves of the cycle, so the ripple frequency is twice the input' : 'A half-wave rectifier passes only one half of each cycle, so the ripple frequency equals the input'}: ${out} Hz.`,
      why: 'That doubling is why a full-wave rectifier needs a smaller filter capacitor for the same smoothness.',
    };
  },
});

definePhy({
  id: 'g-transistor-gain', unit: 'p-semiconductors', marks: 2, topic: 'Transistor current gain',
  build: (rnd, t) => {
    const beta = t.pick([50, 80, 100, 150]);
    const Ib = t.pick([10, 20, 25, 50]) * 1e-6;
    const Ic = beta * Ib;
    const Ie = Ic + Ib;
    const alpha = beta / (beta + 1);
    return {
      q: `A transistor has a current gain β = ${beta} in common-emitter configuration. If the base current is ${t.sci(Ib, 2)} A, find the collector current and the current gain α in common-base configuration.`,
      a: () => t.sci(Ic, 3), unit: 'A', tol: Math.abs(Ic) * 0.03,
      e: `I_C = βI_B = ${beta} × ${t.sci(Ib, 2)} = ${t.sci(Ic, 3)} A. α = β/(β + 1) = ${t.dec(alpha, 4)}. Also I_E = I_C + I_B = ${t.sci(Ie, 3)} A.`,
      why: 'α is always slightly less than 1, while β can be a hundred or more — this is why the common-emitter amplifier is the useful one.',
    };
  },
});

definePhy({
  id: 'g-zener', unit: 'p-semiconductors', marks: 3, topic: 'Zener diode as a voltage regulator',
  build: (rnd, t) => {
    const Vin = t.pick([12, 15, 18, 20]);
    const Vz = t.pick([5, 6, 9]);
    const Rs = t.pick([100, 150, 220]);
    const R = t.pick([1000, 1500, 2200]);
    const I = (Vin - Vz) / Rs;
    const IL = Vz / R;
    const Iz = I - IL;
    return {
      q: `A Zener diode of breakdown voltage ${Vz} V is used to regulate a ${Vin} V supply. The series resistance is ${Rs} Ω and the load is ${R} Ω. Find the current through the Zener.`,
      a: t.dec(Iz * 1e3, 3), unit: 'mA', tol: Math.max(0.02, Math.abs(Iz * 1e3) * 0.04),
      e: `Current in the series resistor: I = (${Vin} − ${Vz})/${Rs} = ${t.dec(I * 1e3, 3)} mA. Load current = ${Vz}/${R} = ${t.dec(IL * 1e3, 3)} mA. So I_Z = ${t.dec(Iz * 1e3, 3)} mA.`,
      why: 'The Zener absorbs the difference between the supply current and the load current — it must stay above its knee current, which is the working condition of any regulator.',
    };
  },
});

definePhy({
  id: 'g-emwave-speed', unit: 'p-emwaves', marks: 1, topic: 'EM wave: relation between E, B and c',
  build: (rnd, t) => {
    const B = t.pick([1, 2, 5]) * 1e-7;
    const E = C0 * B;
    return {
      q: `In an electromagnetic wave travelling in vacuum, the amplitude of the magnetic field is ${t.sci(B, 2)} T. What is the amplitude of the electric field? What is the wave’s speed?`,
      a: () => t.sci(E, 3), unit: 'V m⁻¹', tol: Math.abs(E) * 0.03,
      e: `E₀/B₀ = c ⇒ E₀ = 3 × 10⁸ × ${t.sci(B, 2)} = ${t.sci(E, 3)} V m⁻¹. The wave travels at c = 3 × 10⁸ m s⁻¹.`,
      why: 'E, B and the direction of propagation form a right-handed set: E × B gives the direction of travel.',
    };
  },
});

definePhy({
  id: 'g-em-spectrum', unit: 'p-emwaves', marks: 1, kind: 'mcq', topic: 'Ordering the EM spectrum',
  build: (rnd, t) => {
    const opts = [
      ['Which of these has the shortest wavelength?', 'gamma rays', ['X-rays', 'ultraviolet rays', 'infrared rays']],
      ['Which electromagnetic wave is used in a microwave oven?', 'microwaves', ['infrared rays', 'radio waves', 'X-rays']],
      ['Which of these has the highest frequency?', 'X-rays', ['ultraviolet rays', 'visible light', 'infrared rays']],
      ['The electromagnetic waves used for satellite communication are', 'microwaves', ['gamma rays', 'ultraviolet rays', 'X-rays']],
      ['Which radiation is produced by the vibration of molecules and is felt as heat?', 'infrared', ['ultraviolet', 'gamma', 'radio']],
    ];
    const [stem, right, wrongs] = t.pick(opts);
    const m = t.mcq(right, wrongs);
    return { ...m, q: stem, e: right, why: 'Learn the order once: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma — wavelength falling, frequency and energy rising.' };
  },
});

definePhy({
  id: 'g-magnet-dipole', unit: 'p-magnetism', marks: 2, topic: 'Torque on a magnetic dipole',
  build: (rnd, t) => {
    const M = t.pick([0.2, 0.5, 1, 2]);
    const B = t.pick([0.1, 0.2, 0.5]);
    const th = t.pick([30, 45, 60, 90]);
    const tau = M * B * Math.sin((th * Math.PI) / 180);
    const U = -M * B * Math.cos((th * Math.PI) / 180);
    return {
      q: `A bar magnet of magnetic moment ${M} A m² is held in a uniform field of ${B} T at ${th}° to the field. Find the torque on it and its potential energy in that position.`,
      a: t.dec(tau, 3), unit: 'N m', tol: Math.abs(tau) * 0.03,
      e: `τ = MB sin θ = ${M} × ${B} × sin ${th}° = ${t.num(tau, 3)} N m. U = −MB cos θ = ${t.num(U, 3)} J.`,
      why: 'Zero potential energy is taken when M is perpendicular to B here; the minimum (−MB) is when they are aligned, which is the stable position.',
    };
  },
});

definePhy({
  id: 'g-bar-magnet-axis', unit: 'p-magnetism', marks: 3, topic: 'Field on the axis of a bar magnet',
  build: (rnd, t) => {
    const M = t.pick([0.5, 1, 2]) ;
    const r = t.pick([0.1, 0.2, 0.3, 0.5]);
    const B = (4 * Math.PI * 1e-7 * 2 * M) / (4 * Math.PI * r ** 3);
    return {
      q: `A short bar magnet has a magnetic moment of ${M} A m². Calculate the magnetic field at a point ${r} m from its centre on its axial line.`,
      a: () => t.sci(B, 3), unit: 'T', tol: Math.abs(B) * 0.03,
      e: `B_axial = μ₀2M/(4πr³) = 10⁻⁷ × 2 × ${M}/${r}³ = ${t.sci(B, 3)} T.`,
      why: 'Axial field is twice the equatorial field at the same distance, and both fall as 1/r³ — not 1/r² as for a point charge.',
    };
  },
});

definePhy({
  id: 'g-hysteresis', unit: 'p-magnetism', marks: 1, kind: 'mcq', topic: 'Magnetic materials',
  build: (rnd, t) => {
    const opts = [
      ['Which material is best for the core of a transformer?', 'soft iron', ['steel', 'copper', 'aluminium']],
      ['Which material would you use for a permanent magnet?', 'steel', ['soft iron', 'copper', 'wood']],
      ['The relative permeability of a diamagnetic substance is', 'slightly less than 1', ['slightly more than 1', 'very much greater than 1', 'exactly zero']],
      ['A ferromagnetic substance above its Curie temperature becomes', 'paramagnetic', ['diamagnetic', 'superconducting', 'non-magnetic']],
      ['The area of the hysteresis loop represents', 'energy lost as heat per cycle per unit volume', ['the magnetic moment', 'the coercivity', 'the retentivity']],
    ];
    const [stem, right, wrongs] = t.pick(opts);
    const m = t.mcq(right, wrongs);
    return { ...m, q: stem, e: right, why: 'Transformer cores want a narrow loop (little loss); permanent magnets want a wide one (high retentivity and coercivity).' };
  },
});

/* ======================================================================
 * DEEPER: Electromagnetic Waves (ISC Unit 8) and Atoms (Unit 9)
 * These two chapters had two templates each and could produce eight and nine
 * distinct questions — a student would meet the same question twice in one
 * sitting. What follows covers the rest of each syllabus unit.
 * ==================================================================== */

/* ------------------------------- electromagnetic waves ------------------------------- */
definePhy({
  id: 'g-em-pressure', unit: 'p-emwaves', marks: 3, topic: 'Radiation pressure and intensity',
  build: (rnd, t) => {
    const I = t.pick([1, 2, 3, 5]) * 1e3;
    const absorbed = t.pick([true, false]);
    // P = I/c for total absorption, 2I/c for perfect reflection
    const P = (absorbed ? 1 : 2) * I / C0;
    return {
      q: `A parallel beam of light of intensity ${t.sci(I, 2)} W m⁻² falls normally on a surface that ${absorbed ? 'absorbs it completely' : 'reflects it completely'}. Find the radiation pressure on the surface.`,
      a: () => t.sci(P, 3), unit: 'N m⁻²', tol: Math.abs(P) * 0.03,
      e: `Radiation pressure = I/c for complete absorption and 2I/c for complete reflection, because the momentum change is twice as large. Here p = ${absorbed ? '1 ×' : '2 ×'} ${t.sci(I, 2)}/(3 × 10⁸) = ${t.sci(P, 3)} N m⁻².`,
      why: 'The factor of two is the whole question: a reflected photon reverses its momentum, so it delivers twice the momentum an absorbed one does.',
      steps: ['Radiation pressure = (momentum delivered per second)/area.', `Use I/c for absorption, 2I/c for reflection.`, `p = ${t.sci(P, 3)} N m⁻².`],
    };
  },
});

definePhy({
  id: 'g-em-frequency', unit: 'p-emwaves', marks: 2, topic: 'Frequency and wavelength of an EM wave',
  build: (rnd, t) => {
    const lam = t.pick([0.1, 0.3, 1, 3, 30, 300]) * t.pick([1e-2, 1e-3]);
    const f = C0 / lam;
    return {
      q: `An electromagnetic wave has a wavelength of ${t.sci(lam, 2)} m. Find its frequency, and name the region of the spectrum.`,
      a: () => t.sci(f, 3), unit: 'Hz', tol: Math.abs(f) * 0.03,
      e: `c = fλ, so f = c/λ = 3 × 10⁸/${t.sci(lam, 2)} = ${t.sci(f, 3)} Hz. That frequency lies in the ${f < 3e9 ? 'radio' : f < 3e11 ? 'microwave' : f < 4.3e14 ? 'infrared' : f < 7.5e14 ? 'visible' : 'ultraviolet'} region.`,
      why: 'Learn the approximate band edges once — a "name the region" mark is free, and losing it on a 2-mark question hurts more than the arithmetic.',
      steps: ['Use c = fλ.', 'Divide 3 × 10⁸ by the wavelength.', 'Compare with the band edges to name the region.'],
    };
  },
});

definePhy({
  id: 'g-em-energy-density', unit: 'p-emwaves', marks: 3, topic: 'Energy density of an EM wave',
  build: (rnd, t) => {
    const E = t.pick([30, 60, 90, 120, 300]);
    const u = 0.5 * 8.85e-12 * E * E;
    return {
      q: `The amplitude of the electric field of an electromagnetic wave in vacuum is ${E} V m⁻¹. Find the average energy density of the wave.`,
      a: () => t.sci(u, 3), unit: 'J m⁻³', tol: Math.abs(u) * 0.03,
      e: `Average energy density u = ½ε₀E₀² = ½ × 8.85 × 10⁻¹² × ${E}² = ${t.sci(u, 3)} J m⁻³. The magnetic field contributes an equal share, so the total is twice this if the question asks for the whole wave.`,
      why: 'Electric and magnetic contributions are equal in an EM wave — the ½ applies to the total only if you have already doubled.',
      steps: ['Use u = ½ε₀E₀².', 'Substitute ε₀ = 8.85 × 10⁻¹² F m⁻¹.', 'State that the magnetic field adds an equal amount.'],
    };
  },
});

definePhy({
  id: 'g-em-travel', unit: 'p-emwaves', marks: 2, topic: 'EM waves in a medium',
  build: (rnd, t) => {
    const n = t.pick([1.5, 2, 1.33, 1.6]);
    const v = C0 / n;
    const lamRatio = 1 / n;
    return {
      q: `An electromagnetic wave of frequency ${t.pick([5, 6, 4])} × 10¹⁴ Hz enters a medium of refractive index ${n}. Find its speed and the ratio of its wavelength in the medium to its wavelength in vacuum.`,
      a: t.dec(v, 0), unit: 'm s⁻¹', tol: Math.abs(v) * 0.01,
      e: `v = c/n = 3 × 10⁸/${n} = ${t.sci(v, 3)} m s⁻¹. The frequency does not change when the wave enters a medium, so λ ∝ v: λ_medium/λ_vacuum = 1/n = ${t.num(lamRatio, 4)}.`,
      why: 'Frequency is fixed by the source and cannot change at a boundary; only speed and wavelength change, and they change in the same ratio.',
      steps: ['v = c/n.', 'Frequency stays the same across the boundary.', 'Therefore λ scales with v, giving the ratio 1/n.'],
    };
  },
});

definePhy({
  id: 'g-em-displacement', unit: 'p-emwaves', marks: 2, kind: 'mcq', topic: 'Displacement current',
  build: (rnd, t) => {
    const bank = [
      ['Displacement current is produced by', 'a changing electric field', ['a steady electric field', 'a steady magnetic field', 'a moving charge only'], 'Maxwell introduced it to make Ampère’s law consistent: a changing electric flux acts as a current.'],
      ['Displacement current is maximum', 'inside a capacitor while it is charging', ['in a wire carrying steady current', 'outside a capacitor at rest', 'where the electric field is constant'], 'The field between the plates changes fastest during charging, so dΦ/dt is largest there.'],
      ['The speed of electromagnetic waves in vacuum is given by', '1/√(μ₀ε₀)', ['μ₀ε₀', '√(μ₀/ε₀)', '1/(μ₀ε₀)'], 'c = 1/√(μ₀ε₀) = 3 × 10⁸ m s⁻¹ — Maxwell’s own conclusion that light is an EM wave.'],
      ['In an electromagnetic wave, E and B are', 'perpendicular to each other and to the direction of travel', ['parallel to each other', 'parallel to the direction of travel', 'at 45° to each other'], 'E, B and the direction of propagation form a right-handed set: E × B points along the travel direction.'],
      ['Electromagnetic waves carry', 'both energy and momentum', ['energy but not momentum', 'momentum but not energy', 'neither'], 'Radiation pressure is the experimental proof that they carry momentum.'],
      ['Which of these is NOT an electromagnetic wave?', 'sound waves', ['radio waves', 'X-rays', 'infrared rays'], 'Sound is a mechanical vibration and needs a medium; every EM wave travels through vacuum.'],
    ];
    const [q, right, wrongs, why] = t.pick(bank);
    return { q, ...t.mcq(right, wrongs.slice(0, 3)), e: why, why };
  },
});

/* -------------------------------------- atoms -------------------------------------- */
definePhy({
  id: 'g-bohr-series', unit: 'p-atoms', marks: 3, topic: 'Spectral series of hydrogen',
  // every line of the hydrogen spectrum, not a sample of four of them
  vary: [
    ['series', [
      { name: 'Lyman', n1: 1 }, { name: 'Balmer', n1: 2 },
      { name: 'Paschen', n1: 3 }, { name: 'Brackett', n1: 4 }, { name: 'Pfund', n1: 5 },
    ], 'series'],
    ['upper', [2, 3, 4, 5, 6, 7, 8], 'upper level'],
  ],
  // a line only exists if it falls DOWN: upper must be above the series limit
  valid: ({ series, upper }) => upper > series.n1,
  build: (rnd, t) => {
    const series = t.choose('series', [
      { name: 'Lyman', n1: 1 }, { name: 'Balmer', n1: 2 },
      { name: 'Paschen', n1: 3 }, { name: 'Brackett', n1: 4 }, { name: 'Pfund', n1: 5 },
    ]);
    const candidates = [2, 3, 4, 5, 6, 7, 8].filter((n) => n > series.n1);
    const n2 = t.choose('upper', candidates);
    const E = 13.6 * (1 / (series.n1 ** 2) - 1 / (n2 ** 2));
    const lam = 1240 / E;   // nm
    const band = lam > 700 ? 'infrared' : lam < 380 ? 'ultraviolet' : 'visible';
    return {
      q: `Find the energy of the photon emitted when a hydrogen atom falls from n = ${n2} to n = ${series.n1}, and name the series it belongs to.`,
      a: t.dec(E, 3), unit: 'eV', tol: Math.abs(E) * 0.03,
      e: `ΔE = 13.6(1/n₁² − 1/n₂²) = 13.6(1/${series.n1}² − 1/${n2}²) = ${t.dec(E, 3)} eV, giving λ = 1240/ΔE = ${t.dec(lam, 1)} nm — in the ${band}. Falling to n = ${series.n1} makes it a member of the ${series.name} series.`,
      why: 'The series is named by the LOWER level: Balmer always ends on n = 2, which is why it is the only series partly in the visible and Lyman is entirely ultraviolet.',
      steps: ['Use ΔE = 13.6(1/n₁² − 1/n₂²) for hydrogen.', 'Convert to wavelength with λ(nm) = 1240/ΔE(eV).', 'Name the series from the lower level n₁.'],
    };
  },
});

definePhy({
  id: 'g-bohr-ionisation', unit: 'p-atoms', marks: 3, topic: 'Ionisation energy and the ground state',
  vary: [['Z', [1, 2, 3, 4], 'atomic number']],
  build: (rnd, t) => {
    const Z = t.choose('Z', [1, 2, 3, 4]);
    const E = 13.6 * Z * Z;
    const v = 2.18e6 * Z;
    return {
      q: `Find the ionisation energy of a hydrogen-like atom of atomic number ${Z} in its ground state, and the speed of the electron in that orbit.`,
      a: t.dec(E, 2), unit: 'eV', tol: Math.abs(E) * 0.02,
      e: `For a hydrogen-like ion every energy scales as Z²: E₁ = −13.6Z² = −${t.dec(E, 2)} eV, so the ionisation energy is ${t.dec(E, 2)} eV. The orbital speed is v = 2.18 × 10⁶ × Z m s⁻¹ = ${t.sci(v, 3)} m s⁻¹.`,
      why: 'A hydrogen-like ion has one electron and nuclear charge Ze, so both the energy (Z²) and the speed (Z) scale with Z — remembering the scaling saves the whole derivation.',
      steps: ['E₁ = −13.6 Z² eV; the ionisation energy is its magnitude.', 'v = 2.18 × 10⁶ Z m s⁻¹.', 'State both with units.'],
    };
  },
});

definePhy({
  id: 'g-bohr-radius-z', unit: 'p-atoms', marks: 2, topic: 'Orbital radius in a hydrogen-like ion',
  vary: [['Z', [1, 2, 3, 4], 'atomic number'], ['n', [1, 2, 3, 4, 5], 'orbit number']],
  build: (rnd, t) => {
    const Z = t.choose('Z', [1, 2, 3, 4]);
    const n = t.choose('n', [1, 2, 3, 4, 5]);
    const r = (0.529 * n * n) / Z;
    return {
      q: `Calculate the radius of the n = ${n} orbit in a hydrogen-like ion of atomic number ${Z}.`,
      a: t.dec(r, 4), unit: 'Å', tol: Math.abs(r) * 0.02,
      e: `r = 0.529 n²/Z Å = 0.529 × ${n}²/${Z} = ${t.dec(r, 4)} Å.`,
      why: 'The radius grows as n² but shrinks as 1/Z, because a larger nuclear charge pulls the electron into a tighter orbit.',
      steps: ['Use r = 0.529 n²/Z Å.', 'Square n first.', 'Divide by Z.'],
    };
  },
});

definePhy({
  id: 'g-bohr-momentum', unit: 'p-atoms', marks: 2, topic: 'Angular momentum quantisation',
  vary: [['n', [1, 2, 3, 4, 5, 6, 7], 'orbit number']],
  build: (rnd, t) => {
    const n = t.choose('n', [1, 2, 3, 4, 5, 6, 7]);
    const L = (n * 6.63e-34) / (2 * Math.PI);
    return {
      q: `According to Bohr’s second postulate, what is the angular momentum of an electron in the n = ${n} orbit of hydrogen?`,
      a: () => t.sci(L, 3), unit: 'J s', tol: Math.abs(L) * 0.02,
      e: `Bohr’s postulate is L = nh/2π, so L = ${n} × 6.63 × 10⁻³⁴/(2π) = ${t.sci(L, 3)} J s.`,
      why: 'The quantisation condition is on ANGULAR MOMENTUM, not on energy — that is the postulate that forces the energy levels to be discrete.',
      steps: ['L = nh/2π.', 'Use h = 6.63 × 10⁻³⁴ J s.', 'Substitute n.'],
    };
  },
});

definePhy({
  id: 'g-bohr-atom-mcq', unit: 'p-atoms', marks: 1, kind: 'mcq', topic: 'Bohr model: the statements',
  build: (rnd, t) => {
    const bank = [
      ['Bohr’s second postulate quantises', 'angular momentum', ['energy', 'linear momentum', 'electric charge'], 'L = nh/2π. Discrete energies follow from it; they are not assumed.'],
      ['In the Bohr model, an electron in a stationary orbit', 'does not radiate energy', ['radiates continuously', 'gains energy steadily', 'loses energy gradually'], 'Radiation occurs only during a jump between orbits, which is what keeps the atom stable.'],
      ['The radius of the nth Bohr orbit of hydrogen is proportional to', 'n²', ['n', '1/n', '1/n²'], 'r = 0.529 n² Å; the n² is why the atom is mostly empty space at high n.'],
      ['The energy of the nth Bohr orbit of hydrogen is proportional to', '−1/n²', ['−n²', '1/n', '−n'], 'E = −13.6/n² eV: negative because the electron is bound, and approaching zero as n grows.'],
      ['The shortest wavelength in the Lyman series corresponds to a transition from', 'n = ∞ to n = 1', ['n = 2 to n = 1', 'n = 3 to n = 1', 'n = ∞ to n = 2'], 'The largest energy gap gives the shortest wavelength, and the gap is largest from infinity down to the ground state.'],
      ['The Balmer series lies mostly in the', 'visible region', ['ultraviolet region', 'infrared region', 'X-ray region'], 'Balmer ends on n = 2, and those photon energies fall in and near the visible band.'],
      ['Which series of hydrogen is entirely in the ultraviolet?', 'Lyman', ['Balmer', 'Paschen', 'Brackett'], 'Lyman ends on the ground state, so every transition in it has more than 10.2 eV — well into the ultraviolet.'],
      ['The ground-state energy of hydrogen is −13.6 eV. Its ionisation energy is', '13.6 eV', ['−13.6 eV', '0 eV', '27.2 eV'], 'Ionisation means going from −13.6 eV to 0, so the energy needed is +13.6 eV — the sign matters.'],
    ];
    const [q, right, wrongs, why] = t.pick(bank);
    return { q, ...t.mcq(right, wrongs.slice(0, 3)), e: why, why };
  },
});

/* ------------------------- dual nature of radiation and matter ------------------------- */
definePhy({
  id: 'g-photoelectric-current', unit: 'p-dual', marks: 3, topic: 'Photoelectric effect: intensity and frequency',
  build: (rnd, t) => {
    // every combination here emits: the photon energy must beat the work function,
    // and a generator that returns null leaves a student with a blank card
    const [phi, lam] = t.pick([
      [2, 200], [2, 250], [2, 300], [2, 400], [2.5, 200], [2.5, 250],
      [2.5, 300], [2.5, 400], [3, 200], [3, 250], [3, 300], [3, 400],
      [4.5, 200], [4.5, 250],
    ]);
    const E = 1240 / lam;                        // eV
    const Kmax = E - phi;
    return {
      q: `Light of wavelength ${lam} nm falls on a metal of work function ${phi} eV. Find the maximum kinetic energy of the emitted electrons and the stopping potential.`,
      a: t.dec(Kmax, 3), unit: 'eV', tol: Math.abs(Kmax) * 0.04,
      e: `Photon energy E = 1240/λ(nm) = 1240/${lam} = ${t.dec(E, 3)} eV. Then K_max = E − φ = ${t.dec(E, 3)} − ${phi} = ${t.dec(Kmax, 3)} eV, so the stopping potential is ${t.dec(Kmax, 3)} V.`,
      why: 'The stopping potential in volts is numerically the maximum kinetic energy in electron-volts — that shortcut saves a division by e in every question of this kind.',
      steps: ['E = 1240/λ(nm) eV.', 'K_max = E − φ.', 'The stopping potential equals K_max in volts.'],
    };
  },
});

definePhy({
  id: 'g-photoelectric-threshold', unit: 'p-dual', marks: 2, topic: 'Threshold wavelength',
  build: (rnd, t) => {
    const phi = t.pick([1.5, 2, 2.5, 3, 4.5]);
    const lam0 = 1240 / phi;
    return {
      q: `The work function of a metal is ${phi} eV. Calculate its threshold wavelength and the minimum frequency of light that can cause emission.`,
      a: () => t.sci(C0 / (lam0 * 1e-9), 3), unit: 'Hz', tol: 0.03,
      e: `λ₀ = 1240/φ(nm) = 1240/${phi} = ${t.dec(lam0, 1)} nm. The threshold frequency is f₀ = c/λ₀ = 3 × 10⁸/${t.sci(lam0 * 1e-9, 3)} = ${t.sci(C0 / (lam0 * 1e-9), 3)} Hz.`,
      why: 'Threshold means "just enough": the photon energy equals the work function exactly, so K_max = 0 there and there is nothing left over.',
      steps: ['λ₀(nm) = 1240/φ(eV).', 'f₀ = c/λ₀.', 'State that below f₀ no emission happens at all, however intense the light.'],
    };
  },
});

definePhy({
  id: 'g-debroglie-accelerated', unit: 'p-dual', marks: 2, topic: 'de Broglie wavelength of an accelerated electron',
  build: (rnd, t) => {
    const V = t.pick([50, 100, 150, 200, 400]);
    const lam = 12.27 / Math.sqrt(V);   // Å
    return {
      q: `An electron is accelerated through a potential difference of ${V} V. Find its de Broglie wavelength.`,
      a: t.dec(lam, 4), unit: 'Å', tol: Math.abs(lam) * 0.03,
      e: `For an electron accelerated through V volts, λ = 12.27/√V Å = 12.27/√${V} = ${t.dec(lam, 4)} Å. (This is why an electron microscope resolves far better than a light microscope.)`,
      why: 'The 12.27/√V form is worth memorising for electrons: it comes from λ = h/√(2meV) with the constants already collected.',
      steps: ['Use λ = 12.27/√V Å for an electron.', 'Substitute the accelerating voltage.', 'Quote the answer in Å or nm.'],
    };
  },
});

definePhy({
  id: 'g-photon-number', unit: 'p-dual', marks: 3, topic: 'Number of photons per second',
  build: (rnd, t) => {
    const P = t.pick([1, 2, 5, 10]) * 1e-3;
    const lam = t.pick([400, 500, 600, 700]);   // nm
    const E = (1240 / lam) * 1.6e-19;           // J per photon
    const n = P / E;
    return {
      q: `A source emits light of wavelength ${lam} nm at a power of ${t.sci(P, 2)} W. How many photons does it emit per second?`,
      a: () => t.sci(n, 3), unit: 's⁻¹', tol: Math.abs(n) * 0.03,
      e: `Energy of one photon = hc/λ = 1240/${lam} eV = ${t.dec(1240 / lam, 3)} eV = ${t.sci(E, 3)} J. Number per second = power/photon energy = ${t.sci(P, 2)}/${t.sci(E, 3)} = ${t.sci(n, 3)} s⁻¹.`,
      why: 'Divide power by the energy of ONE photon — the commonest error is dividing by the wavelength, which leaves the answer dimensionally wrong.',
      steps: ['Find the energy of a single photon in joules.', 'Divide the total power by that energy.', 'The result is photons per second.'],
    };
  },
});

definePhy({
  id: 'g-dual-mcq', unit: 'p-dual', marks: 1, kind: 'mcq', topic: 'Dual nature: the statements',
  build: (rnd, t) => {
    const bank = [
      ['Increasing the intensity of light in a photoelectric experiment increases', 'the number of photoelectrons only', ['the maximum kinetic energy only', 'both the number and the maximum kinetic energy', 'neither'], 'Intensity means more photons, so more electrons — but each photon still carries the same energy, so K_max does not change.'],
      ['Increasing the frequency of light increases', 'the maximum kinetic energy of the photoelectrons', ['only the number of photoelectrons', 'nothing at all', 'the work function of the metal'], 'K_max = hf − φ, so it rises linearly with frequency; the work function is a property of the metal.'],
      ['The photoelectric effect establishes that light', 'behaves as a particle', ['behaves only as a wave', 'has no momentum', 'cannot be polarised'], 'The existence of a threshold frequency cannot be explained by a wave model, however intense the light.'],
      ['The de Broglie wavelength of a particle is inversely proportional to', 'its momentum', ['its energy', 'its charge', 'its mass alone'], 'λ = h/p; for an accelerated electron this becomes 12.27/√V Å.'],
      ['Which has the shortest de Broglie wavelength for the same speed?', 'a proton', ['an electron', 'a photon', 'a neutron at rest'], 'λ = h/mv, so the heaviest particle has the shortest wavelength at equal speed.'],
      ['The stopping potential depends on', 'the frequency of the incident light', ['only the intensity', 'only the metal’s colour', 'the area of the cathode'], 'eV₀ = hf − φ, so it tracks frequency (and the metal), never intensity.'],
      ['A photon has zero', 'rest mass', ['energy', 'momentum', 'speed in vacuum'], 'It has no rest mass but does carry momentum p = E/c, which is what radiation pressure measures.'],
      ['Work function is the', 'minimum energy needed to remove an electron from the metal surface', ['maximum energy an electron can have', 'energy of the incident photon', 'energy lost in the circuit'], 'It is a property of the metal, measured in eV, and it sets the threshold frequency.'],
      ['Davisson and Germer’s experiment demonstrated', 'the wave nature of electrons', ['the particle nature of light', 'the existence of the nucleus', 'the quantisation of charge'], 'Electron diffraction from a nickel crystal was the first direct evidence for matter waves.'],
      ['In the photoelectric effect, emission is instantaneous because', 'a single photon transfers all its energy to one electron', ['electrons accumulate energy slowly', 'the metal heats up quickly', 'the light is coherent'], 'The one-photon-one-electron picture explains the absence of any measurable delay.'],
    ];
    const [q, right, wrongs, why] = t.pick(bank);
    return { q, ...t.mcq(right, wrongs.slice(0, 3)), e: why, why };
  },
});
