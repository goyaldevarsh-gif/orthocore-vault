import type { Reference } from './types';

const MEAS = 'In: Cassar-Pullicino VN, Davies AM, eds. Measurements in Musculoskeletal Radiology. Springer; 2020';
const MEAS_CH: [number, string, string, string][] = [
  [1, 'The radiograph', 'Hughes E, Tyrrell PNM, Cassar-Pullicino VN', '3\u201314'], [2, 'Computed tomography', 'Whitehouse RW', '15\u201330'], [3, 'Ultrasound', 'Martinoli C, Attieh A, Tagliafico A', '31\u201354'], [4, 'Magnetic resonance imaging', 'Vanhoenacker FM, Verstraete KL', '55\u201374'],
  [6, 'Cervical spine', 'Roche C', '105\u2013188'], [7, 'Thoracolumbar spine', 'Winn N, Llopis E, Cassar-Pullicino VN', '189\u2013236'], [8, 'Shoulder', 'Martino F, Solarino M, Barile A, Di Fabio MV, Martino G', '237\u2013300'], [9, 'Elbow', 'Padr\u00f3n M, S\u00e1nchez E, Cassar-Pullicino VN', '301\u2013330'],
  [10, 'Wrist and hand', 'Drap\u00e9 JL, Theumann N', '331\u2013418'], [11, 'Pelvis and hip, paediatric', 'Tyrrell PNM, Karantanas AH, Cassar-Pullicino VN', '419\u2013458'], [12, 'Pelvis and hip, adult', 'Karantanas A', '459\u2013516'], [13, 'Knee', 'Miller C, Johnson K, Mohan S, Botchu R', '517\u2013552'],
  [14, 'Patellofemoral joint', 'Elias DA', '553\u2013594'], [15, 'Foot and ankle: paediatric measurements', 'Roberts A', '595\u2013630'], [16, 'The adult ankle and foot', 'Kerkhoffs GMMJ, van Rijn RR, Struijs PAA, Nusman CM, Maas M', '631\u2013680'], [17, 'Long bone measurements', 'Singh J, Tyrrell PNM, Cassar-Pullicino VN', '681\u2013718'],
  [18, 'Arthritis', 'O\u2019Connor PJ, et al.', '719\u2013784'], [19, 'Metabolic bone disease', 'Link TM', '785\u2013808'], [20, 'Bone marrow disease', 'Baur-Melnyk A, Geith T', '809\u2013822'], [21, 'Bone and soft tissue tumours', 'Douis H, Davies AM', '823\u2013842']
];
const MRI_CH: [number, string, string, string][] = [
  [1, 'Essentials of MRI physics and pulse sequences', 'Obray RW, Beall DP, Reeder JD, Carrino JA, Fayad LM', '3\u201316'], [2, 'Normal MRI anatomy of the musculoskeletal system', 'Dunleavy JD, Khanna AJ, Carrino JA', '17\u201376'], [3, 'A systematic approach to the review of musculoskeletal MRI studies', 'Khanna AJ', '77\u201396'],
  [4, 'The shoulder', 'Farber AJ, Khanna AJ, Fayad LM, Johnson TS, McFarland EG', '97\u2013117'], [5, 'The elbow', 'Brunton LM, Anderson MW, Chhabra AB', '118\u2013128'], [6, 'The wrist and hand', 'Brunton LM, Anderson MW, Chhabra AB', '129\u2013160'],
  [10, 'The cervical spine', 'Zebala LP, et al.', '229\u2013268'], [11, 'The lumbar and thoracic spine', 'Okubadejo GO, et al.', '269\u2013315'], [12, 'Tumors of the spine', 'Sciubba DM, Wasserman BA, Gokaslan ZL', '316\u2013337'], [13, 'The pediatric spine', 'Khanna AJ, Wasserman BA, Sponseller PD', '338\u2013352'],
  [14, 'Articular cartilage', 'Shindle MK, Foo LF, Kelly BT, Potter HG', '353\u2013369'], [15, 'Soft-tissue and bone tumors', 'Papp DF, et al.', '370\u2013396'], [16, 'Advanced techniques in musculoskeletal MRI', 'Ramsey DE, Obray RW, Prabhakar PD, Carrino JA', '397\u2013413'], [17, 'Correlation of MRI with other imaging studies', 'Srikumaran U, Fayad LM, Khanna AJ', '414\u2013424'], [18, 'MRI safety', 'Watkins MD, Wasserman BA', '425\u2013434']
];
const GR_CH: [number, string, string][] = [
  [38, 'Current status of imaging of the musculoskeletal system', 'Kapoor G, Toms AP'], [39, 'Internal derangements of joints: upper and lower limb', ''], [40, 'Bone tumours (1): radiological approach, benign tumours and tumour-like lesions', ''], [41, 'Bone tumours (2): malignant tumours', ''], [42, 'Soft-tissue tumours', 'O\u2019Donnell P'],
  [43, 'Metabolic and endocrine skeletal disease', ''], [44, 'Arthritis', 'Rowbotham EL, Grainger AJ, O\u2019Connor P'], [45, 'Appendicular and pelvic trauma', 'Hughes PM, Davies A'], [46, 'Bone, joint and spinal infections', 'Singh J, Lalam R'], [47, 'Current status of imaging of the spine and nervous system', ''],
  [48, 'Degenerative disease of the spine', ''], [49, 'Spinal tumours', ''], [52, 'Spinal trauma', 'Rankine JJ'], [73, 'Skeletal radiology in children: non-traumatic and non-malignant', ''], [74, 'Paediatric musculoskeletal trauma and non-accidental injury', '']
];

/** References for the Radiology and Imaging track. Each chapter was opened in the project copy of the book. */
export const RADIOLOGY_REFS: Reference[] = [
  ...MEAS_CH.map(([n, t, a, pp]): Reference => ({ id: `rad-meas-${n}`, short: `Measurements in MSK Radiology, ch. ${n} (${t.toLowerCase()})`, kind: 'textbook', year: 2020, citation: `${a}. ${t}. ${MEAS}: chapter ${n}, pp. ${pp}.` })),
  ...MRI_CH.map(([n, t, a, pp]): Reference => ({ id: `rad-mri-${n}`, short: `MRI for Orthopaedic Surgeons, ch. ${n} (${t.toLowerCase()})`, kind: 'textbook', year: 2010, citation: `${a}. ${t}. In: Khanna AJ, ed. MRI for Orthopaedic Surgeons. New York: Thieme; 2010: chapter ${n}, pp. ${pp}.` })),
  ...GR_CH.map(([n, t, a]): Reference => ({ id: `rad-gr-${n}`, short: `Grainger & Allison, ch. ${n} (${t.toLowerCase()})`, kind: 'textbook', year: 2021, citation: `${a ? a + '. ' : ''}${t}. In: Grainger & Allison\u2019s Diagnostic Radiology: A Textbook of Medical Imaging (Elsevier), musculoskeletal section, chapter ${n}. Read in the project copy; the edition is not printed in the file (year inferred from its 2018 references).` }))
];
