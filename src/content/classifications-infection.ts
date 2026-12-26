import type { Classification } from './classifications';

/**
 * Bone and joint infection classifications. Only what an opened source states is written. The original papers were not opened, so
 * the stage definitions beyond Apley's own words are left out and said so in `check`.
 */
export const INFECTION_GROUPS: Classification['group'][] = ['Bone and joint infection'];

export const INFECTION_CLASSIFICATIONS: Classification[] = [
  {
    id: 'cierny-mader', title: 'Cierny staging of chronic osteomyelitis (Cierny–Mader)', sub: 'Anatomical stage 1 to 4 and host type A, B, C', joint: 'metabolic', group: 'Bone and joint infection',
    use: 'Give every adult with chronic osteomyelitis two labels: the anatomical stage of the lesion and the host category. Together they predict who is likely to benefit from surgery.',
    hook: 'Stage the bone (1 to 4), grade the host (A, B, C). Low stage with an A host does best.',
    grades: [
      { grade: 'Stage 1', features: 'Medullary lesion.', plan: 'With stage 2 and Type A: the least serious and most likely to benefit (Apley ch. 2).' },
      { grade: 'Stage 2', features: 'Superficial lesion.', plan: 'With Type A: the least serious and most likely to benefit.' },
      { grade: 'Stage 3', features: 'Localised lesion.', plan: 'With Type B and bone still in continuity and stable (stage 1 to 3): a reasonable chance of recovery.' },
      { grade: 'Stage 4', features: 'Diffuse lesion.', plan: 'With Type C, for example intractable diffuse infection in a non-united fracture: operation may be contraindicated; long-term suppression treatment, occasionally amputation.' },
      { grade: 'Type A', features: 'Normal host.' },
      { grade: 'Type B', features: 'Compromised by local or systemic conditions.', plan: 'A few local or systemic factors; reasonable chance if infection is localised, bone in continuity and stable.' },
      { grade: 'Type C', features: 'Severely compromised by local and systemic conditions.', plan: 'Prognosis is considered poor (Apley ch. 2).' }
    ],
    refs: ['apley10-ch2'], topic: 'inf-chronic-om-guide',
    check: ['Read in Apley & Solomon 10e ch. 2, Table 2.1 (p. 42) and the paragraph below it, which credits Cierny and colleagues (2003). Apley gives only the names of the four anatomical stages. The original paper’s definitions of each stage and any extra detail were not opened, so none is added here.']
  }
];
