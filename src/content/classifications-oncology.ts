import type { Classification } from './classifications';

/**
 * Bone and soft-tissue tumour staging tools. Read from Apley and Solomon 10e ch. 9 and Essential Orthopedics ch. 5 (pp. 160 to 161, 218).
 * AJCC stage-group tables are licensed and are not reproduced.
 */
export const ONCOLOGY_GROUPS: Classification['group'][] = ['Bone and soft-tissue tumours'];

export const ONCOLOGY_CLASSIFICATIONS: Classification[] = [
  {
    id: 'enneking-stage', title: 'Enneking (MSTS) surgical stage', sub: 'Grade, compartment and metastasis', joint: 'metabolic', group: 'Bone and soft-tissue tumours',
    use: 'Stage a sarcoma by three questions: low or high grade (G), inside or outside its compartment (T), any metastasis (M). The stage guides how wide the margin must be.',
    hook: 'I is low grade, II is high grade, III has spread. A stays inside the compartment, B breaks out.',
    grades: [
      { grade: 'IA', features: 'Low grade (G1), intracompartmental (T0 or T1), no metastasis.' },
      { grade: 'IB', features: 'Low grade (G1), extracompartmental (T2), no metastasis.' },
      { grade: 'IIA', features: 'High grade (G2), intracompartmental, no metastasis.' },
      { grade: 'IIB', features: 'High grade (G2), extracompartmental, no metastasis.', plan: 'Most bone sarcomas present here, because they have broken through the cortex into the soft tissue (Essential Orthopedics ch. 5).' },
      { grade: 'IIIA', features: 'Any grade, intracompartmental, with metastasis.' },
      { grade: 'IIIB', features: 'Any grade, extracompartmental, with metastasis.' }
    ],
    refs: ['eo-ch5-bone-tumours', 'apley10-ch9-tumours'], topic: 'onc-staging-guide',
    check: ['Table 1 read in Essential Orthopedics ch. 5 (pp. 160 to 161). A tumour involving a major neurovascular bundle counts as T2. Apley ch. 9 names the Enneking system but gives its margins (Fig. 9.9) rather than a stage table.']
  },
  {
    id: 'campanacci-gct', title: 'Campanacci grade of giant cell tumour', sub: 'How far the lesion has broken out of the bone', joint: 'metabolic', group: 'Bone and soft-tissue tumours',
    use: 'Grade the cortex on the plain X-ray and CT. The grade guides curettage against resection and predicts recurrence.',
    hook: 'Inside bone, thinned cortex, broken through.',
    grades: [
      { grade: '1', features: 'Apley: completely intraosseous. Essential Orthopedics: well-defined with a sclerotic rim, little cortical change.', plan: 'Extended curettage with an adjuvant.' },
      { grade: '2', features: 'Apley: cortical erosion without destruction. Essential Orthopedics: well-defined, no sclerotic rim, thin expanded cortex without breach.', plan: 'Extended curettage with an adjuvant.' },
      { grade: '3', features: 'Apley: cortical destruction with a soft-tissue component. Essential Orthopedics: ill-defined edge, cortical breach, soft-tissue extension.', plan: 'Thorough curettage or en bloc resection. Consider denosumab. Recurrence about 29% against about 7% for grades 1 and 2 (Essential Orthopedics ch. 5, p. 218).' }
    ],
    refs: ['apley10-ch9-tumours', 'eo-ch5-bone-tumours'], topic: 'onc-gct-guide',
    check: ['The two books word the grades differently. Both are shown. Apley ch. 9 stages 1 to 3; Essential Orthopedics ch. 5 pp. 218 to 219 radiological types 1 to 3.']
  },
  {
    id: 'enneking-margins', title: 'Enneking margins of excision', sub: 'Intralesional, marginal, wide, radical', joint: 'metabolic', group: 'Bone and soft-tissue tumours',
    use: 'Name the margin of every tumour operation. The margin you need depends on the biology of the tumour.',
    hook: 'Through it, around it, away from it, whole compartment.',
    grades: [
      { grade: 'Intralesional', features: 'The plane runs within the tumour. It is debulking, curettage, or accidental spill of a malignant tumour.', plan: 'Benign, active lesions. Never for a sarcoma.' },
      { grade: 'Marginal', features: 'The plane runs around the edge of the lesion through the pseudocapsule or reactive zone.', plan: 'Benign or intermediate lesions. Not enough for malignant ones, unless chemotherapy or radiotherapy is effective and the tumour is near a critical structure.' },
      { grade: 'Wide', features: 'The dissection is through completely normal tissue, away from the tumour.', plan: 'The target for malignant tumours.' },
      { grade: 'Radical', features: 'The entire compartment is removed.', plan: 'Rarely required now.' }
    ],
    refs: ['apley10-ch9-tumours', 'eo-ch5-bone-tumours'], topic: 'onc-limb-salvage-guide',
    check: ['Definitions read in Apley 10e ch. 9 (Fig. 9.9) and Essential Orthopedics ch. 5 (Fig. 13).']
  }
];
