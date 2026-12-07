// ============ who this app is, and who made the chemistry ============
/**
 * The app used to be a chemistry site called "AllChemist". It now teaches five
 * papers and runs full board exams, so the product needs its own name — while
 * the chemistry material remains AllChemist material, by Arijit Sir.
 *
 * Everything that names the product reads from here, so there is one place to
 * change it and no screen can drift out of step with the rest.
 */
export const BRAND = {
  name: 'PaperChase',
  tagline: 'Five papers. One grind.',
  full: 'PaperChase · ISC Class 12',
  // the chemistry paper is and stays AllChemist material
  chemLabel: 'AllChemist',
  chemCredit: 'Chemistry questions and notes: AllChemist by Arijit Sir',
  owner: 'AllChemist by Arijit Sir',
  footer: 'PaperChase · built for ISC Class 12 · chemistry material by AllChemist',
};

/** the name shown for a subject: chemistry keeps its AllChemist line */
export function subjectCredit(subjectId) {
  return subjectId === 'chem' ? BRAND.chemCredit : '';
}
