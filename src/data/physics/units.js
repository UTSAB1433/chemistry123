// ============ ISC / CBSE Class 12 Physics — chapter map ============
// Chapters follow the NCERT order (Nootan and ISC follow the same sequence with
// a few merges), because that is the order the student will be taught in class.
export const PHY_UNITS = [
  {
    id: 'p-electrostatics', no: 1, paper: 'both', weight: 14,
    name: 'Electrostatics', emoji: '\u26A1', accent: '#38bdf8',
    book: 'NCERT Ch 1–2 · Nootan Vol 1',
    tag: 'Charge, Coulomb\u2019s law, electric field, field lines, electric dipole, flux, Gauss\u2019s law and its applications, potential, potential energy, capacitors, dielectrics, combinations, energy stored',
    blurb: 'Field before potential. Every Gauss question starts by naming the symmetry.',
  },
  {
    id: 'p-current', no: 2, paper: 'both', weight: 10,
    name: 'Current Electricity', emoji: '\u{1F50C}', accent: '#f59e0b',
    book: 'NCERT Ch 3 · Nootan Vol 1',
    tag: 'Drift velocity, mobility, current density, Ohm\u2019s law, resistivity and conductivity, temperature dependence, internal resistance, cells in series and parallel, Kirchhoff\u2019s laws, Wheatstone bridge, metre bridge, potentiometer',
    blurb: 'Drift is slow, the signal is fast — and only the potentiometer measures EMF honestly.',
  },
  {
    id: 'p-moving', no: 3, paper: 'both', weight: 12,
    name: 'Moving Charges and Magnetism', emoji: '\u{1F9F2}', accent: '#22d3ee',
    book: 'NCERT Ch 4 · Nootan Vol 1',
    tag: 'Lorentz force, motion of a charge in a field, cyclotron, Biot–Savart law, field on the axis of a loop, Ampere\u2019s circuital law, solenoid, force between conductors, torque on a loop, moving-coil galvanometer, conversion to ammeter and voltmeter',
    blurb: 'Right-hand rule everywhere: v × B for a charge, dl × r for a wire.',
  },
  {
    id: 'p-magnetism', no: 4, paper: 'both', weight: 6,
    name: 'Magnetism and Matter', emoji: '\u{1F9B2}', accent: '#a78bfa',
    book: 'NCERT Ch 5 · Nootan Vol 1',
    tag: 'Bar magnet as a solenoid, magnetic field lines, torque and potential energy of a dipole, Gauss\u2019s law for magnetism, earth\u2019s magnetism, magnetisation and susceptibility, para-, dia- and ferromagnetism, hysteresis',
    blurb: 'The bar magnet IS a current loop — every formula is the same shape as the dipole one.',
  },
  {
    id: 'p-emi', no: 5, paper: 'both', weight: 10,
    name: 'Electromagnetic Induction', emoji: '\u{1F504}', accent: '#34d399',
    book: 'NCERT Ch 6 · Nootan Vol 2',
    tag: 'Magnetic flux, Faraday\u2019s laws, Lenz\u2019s law, motional emf, eddy currents, self and mutual inductance, energy stored in an inductor, AC generator',
    blurb: 'Lenz is energy conservation with a minus sign. Find the direction before the magnitude.',
  },
  {
    id: 'p-ac', no: 6, paper: 'both', weight: 10,
    name: 'Alternating Current', emoji: '\u3030', accent: '#f472b6',
    book: 'NCERT Ch 7 · Nootan Vol 2',
    tag: 'AC voltage and current, phasors, R, L, C separately, series LCR circuit, resonance, Q factor, power and power factor, wattless current, LC oscillations, transformers',
    blurb: 'Draw the phasor first. Every AC answer is a right triangle.',
  },
  {
    id: 'p-emwaves', no: 7, paper: 'both', weight: 4,
    name: 'Electromagnetic Waves', emoji: '\u{1F30A}', accent: '#60a5fa',
    book: 'NCERT Ch 8',
    tag: 'Displacement current, Maxwell\u2019s correction to Ampere\u2019s law, EM waves and their properties, the spectrum, energy and momentum of a wave',
    blurb: 'E × B points along the direction of travel — that is the whole chapter.',
  },
  {
    id: 'p-optics', no: 8, paper: 'both', weight: 16,
    name: 'Ray Optics and Optical Instruments', emoji: '\u{1F50D}', accent: '#fbbf24',
    book: 'NCERT Ch 9 · Nootan Vol 2',
    tag: 'Reflection, spherical mirrors, refraction, total internal reflection, refraction at spherical surfaces, lenses, lensmaker\u2019s formula, magnification, power, combinations, prism, dispersion, microscope, telescope',
    blurb: 'Sign convention, then one formula. Draw the ray diagram or lose the method marks.',
  },
  {
    id: 'p-waveoptics', no: 9, paper: 'both', weight: 10,
    name: 'Wave Optics', emoji: '\u{1F31F}', accent: '#818cf8',
    book: 'NCERT Ch 10',
    tag: 'Huygens\u2019 principle, reflection and refraction by wavefronts, coherent sources, Young\u2019s double slit, fringe width, single-slit diffraction, resolving power, polarisation, Brewster\u2019s law, Malus\u2019 law',
    blurb: 'Everything is a path difference. Write Δ = d sin θ and the question opens.',
  },
  {
    id: 'p-dual', no: 10, paper: 'both', weight: 8,
    name: 'Dual Nature of Radiation and Matter', emoji: '\u{1F4AB}', accent: '#fb923c',
    book: 'NCERT Ch 11',
    tag: 'Photoelectric effect, Einstein\u2019s photoelectric equation, stopping potential, photon nature, de Broglie wavelength, Davisson–Germer',
    blurb: 'Photon energy hf, electron energy eV — keep the two energies apart.',
  },
  {
    id: 'p-atoms', no: 11, paper: 'both', weight: 6,
    name: 'Atoms', emoji: '\u269B\uFE0F', accent: '#c084fc',
    book: 'NCERT Ch 12',
    tag: 'Rutherford scattering, impact parameter, Bohr model, radii, energy levels, hydrogen spectrum series, de Broglie explanation of quantisation',
    blurb: 'Bohr\u2019s three postulates in order; the energy comes out negative and that is correct.',
  },
  {
    id: 'p-nuclei', no: 12, paper: 'both', weight: 6,
    name: 'Nuclei', emoji: '\u2622\uFE0F', accent: '#f87171',
    book: 'NCERT Ch 13',
    tag: 'Nuclear size and density, mass defect, binding energy, nuclear force, radioactivity and its laws, half-life, activity, alpha/beta/gamma, fission and fusion',
    blurb: 'Mass defect is the only new idea; everything else is exponential decay.',
  },
  {
    id: 'p-semiconductors', no: 13, paper: 'both', weight: 8,
    name: 'Semiconductor Devices', emoji: '\u{1F4BB}', accent: '#2dd4bf',
    book: 'NCERT Ch 14',
    tag: 'Energy bands, intrinsic and extrinsic semiconductors, p-n junction, diode I–V characteristic, rectifier, Zener diode and regulator, photodiode, LED, solar cell, logic gates',
    blurb: 'A junction is a depletion layer first, a device second.',
  },
];

export const PHY_UNIT_BY_ID = Object.fromEntries(PHY_UNITS.map((u) => [u.id, u]));

export const PHY_SECTIONS = [
  { id: 'electricity', name: 'Electricity and Magnetism', letter: 'A', topics: ['Electrostatics', 'Current Electricity', 'Moving Charges', 'Magnetism and Matter'] },
  { id: 'induction', name: 'Induction, AC and Waves', letter: 'B', topics: ['Electromagnetic Induction', 'Alternating Current', 'Electromagnetic Waves'] },
  { id: 'optics', name: 'Optics', letter: 'C', topics: ['Ray Optics', 'Wave Optics'] },
  { id: 'modern', name: 'Modern Physics', letter: 'D', topics: ['Dual Nature', 'Atoms', 'Nuclei', 'Semiconductor Devices'] },
];
