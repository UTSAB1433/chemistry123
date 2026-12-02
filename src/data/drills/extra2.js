// ============ reasoning closers: a "why" for every quantitative formula ============
import { txt, order } from './_helpers.js';

const EXTRA2 = {
  'p-dtb': [
    txt('reasoning', 'Why is Kb for water exactly 0.512 K kg mol⁻¹ derived from a fixed physical constant rather than measured per solution?', 'ebullioscopic', ['Kb is the ebullioscopic constant — a property of the SOLVENT alone.', 'It depends on the enthalpy of vaporisation of water, not on which solute is dissolved.'], /ebullioscop|solvent prop|enthalpy|vaporis|vaporiz/i),
    order('compare', 'Order these aqueous solutions by boiling point, highest first: 1 m NaCl, 1 m glucose, pure water.', ['1 m NaCl', '1 m glucose', 'pure water'], 'ΔTb = iKbm: NaCl gives i ≈ 2, glucose i = 1, pure water no elevation.'),
  ],
  'p-dtf': [
    txt('reasoning', 'Why does adding salt to ice make the ice melt, even though it lowers the freezing point?', 'lowers', ['Salt lowers the freezing point below the current temperature.', 'The ice is now above its new freezing point, so it melts and the mixture gets colder as it does.'], /lower|freezing point|depress|melt/i),
    order('compare', 'Order these by freezing point, lowest first: 0.1 m CaCl₂, 0.1 m NaCl, 0.1 m glucose.', ['0.1 m CaCl₂', '0.1 m NaCl', '0.1 m glucose'], 'i = 3, 2, 1 — more particles means a bigger depression.'),
  ],
  'p-vant': [
    txt('reasoning', 'For a dilute solution of acetic acid, is the measured van’t Hoff factor greater than, equal to, or less than 1?', 'greater', ['Acetic acid partly dissociates into two ions.', 'Two particles from one molecule means i is slightly above 1.'], /greater|more than|> ?1|above/i),
    order('compare', 'Order these solutes by their van’t Hoff factor in water, largest first: Al₂(SO₄)₃, NaCl, glucose.', ['Al₂(SO₄)₃', 'NaCl', 'glucose'], 'i = 5, 2, 1.'),
  ],
  'p-nernst': [
    txt('reasoning', 'In the Nernst equation, what happens to the cell potential as the reaction quotient Q grows — does it rise or fall?', 'fall', ['E = E° − (0.059/n)log Q.', 'As Q grows, the subtracted term grows, so E falls.'], /fall|decreas|drop|lower/i),
    order('compare', 'Order these by cell potential, highest first: a cell with Q < 1, the same cell at standard conditions (Q = 1), the same cell with Q > 1.', ['a cell with Q < 1', 'the same cell at standard conditions (Q = 1)', 'the same cell with Q > 1'], 'E falls as Q rises — E = E° − (0.059/n) log Q.'),
  ],
  'p-faraday1': [
    txt('reasoning', 'Two cells in series pass the same current. Do they deposit the same MASS of metal?', 'no', ['The charge is the same, so the moles of electrons are the same.', 'But each metal has a different equivalent mass, so the masses differ.'], /^no/i),
    order('compare', 'Order these by the mass deposited by the same charge, most first: Ag (E = 108), Cu (E = 31.75), H₂ (E = 1).', ['Ag (E = 108)', 'Cu (E = 31.75)', 'H₂ (E = 1)'], 'Mass ∝ equivalent mass, so 108 > 31.75 > 1.'),
  ],
  'p-lambda': [
    txt('reasoning', 'Why does molar conductivity rise as a solution is diluted, even though the number of ions does not change?', 'interionic', ['Dilution weakens the interionic attractions.', 'Each ion moves more freely, so Λm rises (and weak electrolytes also dissociate more).'], /interionic|attract|freely|dissociat|mobility/i),
    order('compare', 'Order these by molar conductivity, highest first: 0.001 M KCl, 0.01 M KCl, 0.1 M KCl.', ['0.001 M KCl', '0.01 M KCl', '0.1 M KCl'], 'Λm always rises as concentration falls.'),
  ],
  'p-alpha': [
    txt('reasoning', 'For a weak electrolyte, what happens to the degree of dissociation as the solution is diluted?', 'increase', ['Dilution shifts the dissociation equilibrium to the right (Ostwald’s dilution law).', 'So α grows towards 1.'], /increas|rises|grows|rises|more/i),
    order('compare', 'Order these by degree of dissociation at the same concentration, largest first: HCl, CH₃COOH, HCN.', ['HCl', 'CH₃COOH', 'HCN'], 'Strong acid ≈ 1, acetic acid ≈ 1 %, HCN far less.'),
  ],
  'p-order': [
    txt('reasoning', 'The rate constant of a reaction has units mol L⁻¹ s⁻¹. What is the order of the reaction?', 'zero', ['Units of k for order n are (mol L⁻¹)^(1−n) s⁻¹.', 'A plain mol L⁻¹ s⁻¹ means 1 − n = 1, so n = 0.'], /zero|0th|order 0/i),
    order('compare', 'Order these rate constants by reaction order, highest first: one with units s⁻¹, one with mol⁻¹ L s⁻¹, one with mol L⁻¹ s⁻¹.', ['one with mol⁻¹ L s⁻¹', 'one with s⁻¹', 'one with mol L⁻¹ s⁻¹'], 'Units tell the order: mol⁻¹ L s⁻¹ is 2nd, s⁻¹ is 1st, mol L⁻¹ s⁻¹ is zero order.'),
  ],
  'p-first': [
    txt('reasoning', 'For a first-order reaction, does the half-life change as the starting concentration falls?', 'no', ['t½ = 0.693/k, which contains no concentration term.', 'That constancy is the signature of first order.'], /^no|constant|independent/i),
    order('compare', 'Order these by half-life, longest first: k = 0.001 s⁻¹, k = 0.01 s⁻¹, k = 0.1 s⁻¹.', ['k = 0.001 s⁻¹', 'k = 0.01 s⁻¹', 'k = 0.1 s⁻¹'], 't½ = 0.693/k, so a smaller k means a longer half-life.'),
  ],
  'i-mu': [
    txt('reasoning', 'A complex has a measured magnetic moment of about 5.9 BM. How many unpaired electrons does it have?', '5', ['μ = √(n(n+2)); n = 5 gives √35 ≈ 5.92 BM.'], /^5\b|five/),
    order('compare', 'Order these by spin-only magnetic moment, largest first: [Fe(H₂O)₆]³⁺ (high spin d⁵), [Fe(CN)₆]³⁻ (low spin d⁵), [Fe(CN)₆]⁴⁻ (low spin d⁶).', ['[Fe(H₂O)₆]³⁺ (high spin d⁵)', '[Fe(CN)₆]³⁻ (low spin d⁵)', '[Fe(CN)₆]⁴⁻ (low spin d⁶)'], 'μ depends only on unpaired electrons: 5, then 1, then 0.'),
  ],
};

export default EXTRA2;
