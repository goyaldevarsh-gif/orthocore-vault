import type { Classification } from './classifications';

/**
 * Metabolic bone and rheumatology classifications and criteria. Every grade here was already written on a live page from an
 * opened source (named in `check`). Figures are not repeated: each entry links to the page that holds them (`topic`).
 * Licensed criteria are not rebuilt here; they are linked from their page.
 */
export const METABOLIC_GROUPS: Classification['group'][] = ['Bone density and fracture', 'Rheumatology'];

export const METABOLIC_CLASSIFICATIONS: Classification[] = [
  {
    id: 'who-bone-density', title: 'WHO bone density bands (T-score)', sub: 'Normal, osteopenia, osteoporosis from DXA', joint: 'metabolic', group: 'Bone density and fracture',
    use: 'Read the T-score on the DXA report (standard deviations below the young adult mean). The band names the bone mass. It does not by itself say who needs a drug.',
    hook: 'Above −1 fine, −1 to −2.5 thin, below −2.5 osteoporosis.',
    grades: [
      { grade: 'Normal', features: 'T-score above −1.0.' },
      { grade: 'Osteopenia', features: 'T-score from −1.0 to −2.5.' },
      { grade: 'Osteoporosis', features: 'T-score below −2.5.', plan: 'Treatment depends on fracture risk (age, past fracture, steroids), not on the T-score alone (Apley ch. 7).' }
    ],
    refs: ['apley10-ch7'], topic: 'mbd-dxa-guide',
    check: ['Read in Apley & Solomon 10e ch. 7, p. 135, which quotes the WHO Technical Support Series. The newer official statements were not opened. Use the calculator for the SD score.']
  },
  {
    id: 'vertebral-height-grade', title: 'Vertebral fracture height grade', sub: 'Mild, moderate, severe by percent height loss', joint: 'metabolic', group: 'Bone density and fracture',
    use: 'Measure the loss of vertebral height on a lateral film or VFA (quantitative morphometry). Moderate and severe fractures predict a later hip fracture; mild ones do not.',
    hook: 'A fifth is mild, two fifths is moderate, more is severe.',
    grades: [
      { grade: 'Mild', features: '20 to 25% reduction in vertebral height.', plan: 'Does not predict hip fracture; much is degenerative (Apley ch. 7).' },
      { grade: 'Moderate', features: '25 to 40% reduction in height.', plan: 'Predicts later hip fracture (Apley ch. 7).' },
      { grade: 'Severe', features: 'More than 40% reduction in height.', plan: 'Predicts later hip fracture (Apley ch. 7).' }
    ],
    refs: ['apley10-ch7'], topic: 'mbd-vertebral-fracture-guide',
    check: ['Read in Apley & Solomon 10e ch. 7, p. 138 (Figure 7.15 text). The book does not name this grading; the Genant name is therefore not used here.']
  }
];
