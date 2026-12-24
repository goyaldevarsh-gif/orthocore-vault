import { APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const REFS = ['apley10-ch7'];

export const mbdRickets = pack({
  id: 'mbd-rickets-osteomalacia-guide', title: 'Rickets and Osteomalacia', place: 'mbdMineral', updated: '2026-12-24',
  summary: 'Rickets in children and osteomalacia in adults: causes, how they differ from osteoporosis, Looser zones, the blood picture, vitamin D treatment, hypophosphataemic rickets, oncogenic osteomalacia and hypophosphatasia',
  aliases: ['rickets', 'osteomalacia', 'Looser zone', 'pseudofracture', 'vitamin D deficiency', 'hypophosphataemic rickets', 'XLH', 'PHEX', 'FGF23', 'oncogenic osteomalacia', 'hypophosphatasia', 'rickety rosary', 'Harrison sulcus', 'bow legs child', 'waddling gait', 'champagne glass pelvis', 'trefoil pelvis', 'vitamin D resistant rickets', 'osteomalacia vs osteoporosis', 'calcium phosphate product'],
  badges: ['Apley ch. 7'],
  basis: 'Apley & Solomon 10e ch. 7 (Clark, Tobias): rickets and osteomalacia',
  tagline: 'Rickets and osteomalacia are the same disease at two ages: bone that is not mineralised. Low 25-OHD is the commonest cause. Look for Looser zones.',
  stats: [
    ['< 10 nmol/L', 'Typical 25-OHD in osteomalacia', 'warn', 'Apley ch. 7, biochemistry.'],
    ['Ca × P < 2.4', 'Osteomalacia; osteoporosis is above 2.4 (mmol/L product)', 'info', 'Apley ch. 7, Table 7.2.'],
    ['Looser zone', 'The classic lesion on adult X-ray', 'op', 'Apley ch. 7, X-rays.']
  ],
  look: [
    ['Child: bow legs or knock knees after walking, thick wrists and knees, rickety rosary, Harrison sulcus, short stature.', 'Apley ch. 7, clinical features.'],
    ['Adult: widespread bone ache, proximal muscle weakness and a waddling gait, unexplained hip or long bone pain.', 'Apley ch. 7, clinical features.']
  ],
  act: [
    ['Check calcium, phosphate, ALP, PTH and 25-OHD. Add kidney and liver tests.', 'Apley ch. 7, biochemistry. Kidney and liver tests are our addition: Apley lists them among the causes.'],
    ['X-ray the pelvis and femoral necks for Looser zones. Treat the cause and replace vitamin D.', 'Apley ch. 7.']
  ],
  flags: [
    ['A child who needs to be immobilised: stop vitamin D temporarily to avoid hypercalcaemia (familial hypophosphataemic rickets).', 'Apley ch. 7.'],
    ['An adult with bone pain and low phosphate with no vitamin D problem: consider an FGF23-secreting tumour.', 'Apley ch. 7, oncogenic osteomalacia.']
  ],
  numbers: ['Typical 25-OHD under 10 nmol/L', 'ALP raised, phosphate low', 'Loading dose in Apley: 300,000 to 600,000 IU'],
  key: [
    ['Osteomalacia and osteoporosis both give weak, low-density bone. The patient with osteomalacia is unwell, aches, has weak muscles and Looser zones, with raised ALP and low phosphate.', 'Apley ch. 7, Table 7.2.'],
    ['Low 25-OHD from poor diet and little sun is the commonest cause. Others are malabsorption, liver disease, anticonvulsants, kidney disease.', 'Apley ch. 7, pathology.'],
    ['Hypophosphataemic forms are vitamin D resistant and are treated differently.', 'Apley ch. 7.']
  ],
  glance: [
    cards('Rickets or osteomalacia', ['Baby', 'Child: rickets', 'Wide growth plate, cupped metaphysis, bow legs', 'warn'], ['Person', 'Adult: osteomalacia', 'Ache, weak muscles, Looser zones', 'op'], ['Sun', 'Commonest cause', 'Low 25-OHD from diet and sunlight', 'info']),
    sequence('Work-up', 'Look for causes: diet, sun, malabsorption, liver, kidney, drugs', 'Bloods: calcium, phosphate, ALP, PTH, 25-OHD', 'X-ray: physes in children, Looser zones in adults', 'Bone biopsy only if unclear', 'Replace vitamin D and fix the cause'),
    dodont(['Check 25-OHD before and after replacement', 'Treat the cause: malabsorption, liver, kidney', 'Check for low phosphate when vitamin D does not work'], ['Call a low-density spine “osteoporosis” without bloods', 'Give only a diet change in malabsorption', 'Forget to stop vitamin D when a hypophosphataemic child is immobilised'])
  ],
  mistakes: [
    ['Treating a “soft” bone as osteoporosis', 'Osteomalacia has a raised ALP, low phosphate, weak muscles and Looser zones. A vertebral fracture can look the same as an osteoporotic one.', 'Order the bone profile and 25-OHD before bisphosphonates (Apley ch. 7, Table 7.2).'],
    ['Reading ALP after a fracture or after starting vitamin D as a failure', 'ALP can rise further after a fracture or during healing after vitamin D replacement.', 'Interpret ALP with the time course (Apley ch. 7).'],
    ['Giving the same treatment for vitamin D resistant rickets', 'It is caused by phosphate deficiency and needs phosphate with vitamin D.', 'Check phosphate and FGF23 pathways (Apley ch. 7).']
  ],
  from: 'Apley & Solomon 10e ch. 7, Clark E, Tobias J: Rickets and osteomalacia; hypophosphataemic rickets; hypophosphatasia. Table 7.2, Figures 7.17 to 7.19.',
  refs: REFS,
  verify: [
    'Apley gives a loading dose and a pregnancy dose for vitamin D. These are doses printed in a book chapter, not in an opened guideline table, so they are not shown here as treatment advice. The Calcium and vitamin D page covers replacement in the section it is written for.',
    'The nutritional rickets consensus guideline was not opened. Apley does not give a rickets score, so none is used.',
    'Apley states 25-OHD below 10 nmol/L as “typical” in osteomalacia, not as a diagnostic cut-off.'
  ],
  parts: [
    { id: 'compare', title: 'Osteomalacia and osteoporosis side by side', blocks: [
      quickFig('mbd-osteomalacia-xray', 'Osteomalacia. (a) Indented acetabula, the trefoil or champagne-glass pelvis. (b) Looser zones in the pubic rami and left femoral neck (arrows). (c) Biconcave vertebrae.', APLEY_FIG('7.19', '145')),
      table('Osteomalacia compared with osteoporosis', ['', 'Osteomalacia', 'Osteoporosis'], [
        ['Patient', 'Unwell', 'Well'],
        ['Pain', 'Generalised chronic ache', 'Only after a fracture'],
        ['Muscles', 'Weak', 'Normal'],
        ['Looser zones', 'Yes', 'No'],
        ['ALP', 'Raised', 'Normal'],
        ['Phosphate', 'Low', 'Normal'],
        ['Calcium × phosphate', 'Under 2.4 mmol/L', 'Over 2.4 mmol/L']
      ], 'Our reading of Apley & Solomon 10e ch. 7, Table 7.2, p. 142. Both are common in older women, fracture easily and show low bone density.')
    ], more: [
      link('/topic/mbd-op-risk-guide', 'Osteoporosis: risk factors and causes', 'Look for osteomalacia in an older patient')
    ] },
    { id: 'rickets', title: 'Rickets in the child', blocks: [
      quickFig('mbd-rickets-clinical', 'Rickets in a 5-year-old girl with familial hypophosphataemic rickets: varus legs, short in proportion to the trunk (a); X-ray of another child with nutritional rickets showing wide physes, flared metaphyses and bowing (b).', APLEY_FIG('7.17', '144')),
      facts(
        ['The infant may present with tetany or fits from low calcium. Later: failure to thrive, listlessness, floppy muscles.', 'Apley ch. 7, clinical features.'],
        ['Early bone signs: soft skull (craniotabes), thick knees, ankles and wrists from growth plate overgrowth.', 'Apley ch. 7.'],
        ['Rickety rosary at the rib-cartilage joints and Harrison sulcus (indented chest side).', 'Apley ch. 7.'],
        ['After walking starts: coxa vara, bowing of femur and tibia, short stature.', 'Apley ch. 7.']
      ),
      fig('mbd-rickets-xray', 'Rickets on X-ray at two times: wide physes and flared metaphyses (a); after treatment the bones heal but the deformities remain (b).', APLEY_FIG('7.18', '144'))
    ], more: [
      facts(
        ['Active rickets: thick, wide growth plate, cupped metaphysis, sometimes a bowed shaft. The metaphysis may stay wide after healing.', 'Apley ch. 7, X-rays.'],
        ['If calcium stays low, signs of secondary hyperparathyroidism: subperiosteal erosions at sites of maximal remodelling.', 'Apley ch. 7.'],
        ['In pathology the growth plate cartilage cells pile up irregularly and the plate widens.', 'Apley ch. 7.']
      )
    ] },
    { id: 'adult', title: 'Osteomalacia in the adult', blocks: [
      facts(
        ['An insidious course. Widespread bone pain and muscle weakness. Pain in the hip or a long bone may come before a stress fracture.', 'Apley ch. 7.'],
        ['Muscle weakness is proximal, with a waddling gait. Fractures occur throughout the skeleton.', 'Apley ch. 7.'],
        ['The classical lesion is the Looser zone: a thin transverse band of lucency in an otherwise normal bone. Look in the pubic rami, medial femoral neck and axillary edge of the scapula.', 'Apley ch. 7, X-rays.'],
        ['Looser zones are incomplete stress fractures that heal with callus lacking calcium.', 'Apley ch. 7.'],
        ['Overt low calcium is uncommon. PTH and ALP are raised, phosphate is low and 25-OHD is very low.', 'Apley ch. 7, biochemistry.']
      ),
      pearl('Small stress fractures in Paget disease look like Looser zones on X-ray, except that they are on the convex surface (Apley ch. 7, Paget disease).')
    ], more: [
      facts(
        ['Vertebral fractures may be biconcave or wedge-shaped and cannot be told from osteoporotic ones.', 'Apley ch. 7.'],
        ['Bone biopsy: wide osteoid seams, and tetracycline labelling shows mineralisation is defective. Use it when the picture is not typical.', 'Apley ch. 7.']
      )
    ] },
    { id: 'cause', title: 'Causes and treatment', blocks: [
      ifthen('Which one, and when', [
        ['Low 25-OHD from diet and sunlight (pregnancy, veganism, covering clothes, nursing home)', 'Vitamin D and often calcium. Prevent in high-risk groups.', 'Apley ch. 7, treatment.'],
        ['Malabsorption (coeliac), liver disease, anticonvulsants', 'Treat the cause. Larger vitamin D doses may be needed and 25-OHD checked.', 'Apley ch. 7.'],
        ['Kidney disease, nephrectomy, 1-alpha hydroxylase deficiency', 'Active vitamin D under a renal specialist. See the CKD page.', 'Apley ch. 7.'],
        ['Low phosphate and low PTH-driven signs, from childhood, bow legs, no myopathy (X-linked hypophosphataemic rickets)', 'Phosphate and large doses of vitamin D, or calcitriol with calcium monitoring. Brace or osteotomy for deformity.', 'Apley ch. 7, familial hypophosphataemic rickets.'],
        ['Adult with bone pain and low phosphate, tumour suspected', 'Check FGF23. Find and resect the tumour.', 'Apley ch. 7, oncogenic osteomalacia.']
      ])
    ], more: [
      facts(
        ['Calcium deficiency alone is rare. Combined calcium and vitamin D tablets that upset the stomach are usually upset by the calcium. Use vitamin D alone.', 'Apley ch. 7, treatment.'],
        ['Familial hypophosphataemic rickets is X-linked dominant (PHEX mutation, high FGF23). Adults may develop heterotopic bone round big joints and in spinal ligaments. Bones can look sclerotic.', 'Apley ch. 7.'],
        ['Oncogenic osteomalacia comes from FGF23-secreting tumours such as haemangiopericytoma or giant cell tumour. Resection leads to prompt resolution.', 'Apley ch. 7.'],
        ['Hypophosphatasia: a low or low-normal ALP, tongues of hypomineralisation from the growth plate, recurrent metatarsal stress fractures in adults.', 'Apley ch. 7.']
      ),
      warn('Doses are not repeated here. Use the local protocol and the endocrinologist (Apley ch. 7 gives a loading dose range, but this app shows doses only from an opened guideline table).')
    ] }
  ]
});

export const mbdHypercalcaemia = pack({
  id: 'mbd-hypercalcaemia-hpt-guide', title: 'High Calcium and Hyperparathyroidism', place: 'mbdMineral', updated: '2026-12-24',
  summary: 'Hypercalcaemia: causes, symptoms, the PTH and urine calcium path, primary hyperparathyroidism and its bone signs, hypercalcaemia of malignancy, and the hungry bone syndrome',
  aliases: ['hypercalcaemia', 'high calcium', 'hyperparathyroidism', 'primary hyperparathyroidism', 'brown tumour', 'osteitis fibrosa cystica', 'subperiosteal resorption', 'parathyroidectomy', 'hungry bone syndrome', 'moans groans bones stones', 'PTHrP', 'hypercalcaemia of malignancy', 'familial hypocalciuric hypercalcaemia', 'MEN', 'calcium emergency', 'phalanges erosion'],
  badges: ['Apley ch. 7'],
  basis: 'Apley & Solomon 10e ch. 7 (Clark, Tobias): hypercalcaemia, hyperparathyroidism, hypercalcaemia of malignancy',
  tagline: 'High calcium plus raised PTH is hyperparathyroidism. High calcium with low PTH is malignancy until proven otherwise. Look at the middle phalanges.',
  stats: [
    ['3 to 3.5', 'Calcium mmol/L where anorexia, nausea and weakness start', 'warn', 'Apley ch. 7, clinical features.'],
    ['< 10%', 'Of primary hyperparathyroidism presents with bone disease', 'info', 'Apley ch. 7: probably less than 10%.'],
    ['2 : 1', 'Women to men in primary hyperparathyroidism, aged 40 to 65', 'info', 'Apley ch. 7.']
  ],
  look: [
    ['“Moans, groans, bones and stones”: lassitude, polyuria, nausea, kidney stones, bone pain, chondrocalcinosis.', 'Apley ch. 7, hypercalcaemia clinical features.'],
    ['X-ray the hands for subperiosteal erosion of the middle phalanges.', 'Apley ch. 7: classical and almost pathognomonic.']
  ],
  act: [
    ['High calcium: measure PTH. If PTH is normal or high, measure 24-hour urine calcium.', 'Apley ch. 7, investigations.'],
    ['Suppressed PTH: look for malignancy, thyroid excess, adrenal insufficiency. Do a myeloma screen.', 'Apley ch. 7.']
  ],
  flags: [
    ['Acute severe hypercalcaemia is a medical emergency: intravenous fluids first.', 'Apley ch. 7, treatment.'],
    ['After parathyroidectomy: hungry bone syndrome can cause severe low calcium. Treat promptly with a fast-acting vitamin D metabolite.', 'Apley ch. 7.']
  ],
  numbers: ['PTH high or normal + urine calcium high: primary or tertiary hyperparathyroidism', 'PTH high or normal + urine calcium low: familial hypocalciuric hypercalcaemia', 'PTH suppressed: malignancy, thyroid, adrenal'],
  key: [
    ['The two most important causes of hypercalcaemia are primary hyperparathyroidism and malignancy.', 'Apley ch. 7.'],
    ['Primary hyperparathyroidism: high calcium, low phosphate, high PTH, ALP raised with osteitis fibrosa.', 'Apley ch. 7.'],
    ['Hyperparathyroidism comes into the differential of every osteoporosis and osteomalacia.', 'Apley ch. 7, diagnosis.']
  ],
  glance: [
    cards('Calcium high', ['Gland', 'Hyperparathyroidism', 'PTH raised; adenoma; stones, bones', 'warn'], ['Tumour', 'Malignancy', 'Bone metastases, myeloma, PTHrP; PTH low', 'op'], ['Pill', 'Other', 'Thiazide, lithium, vitamin D excess, sarcoid, immobilisation', 'info']),
    sequence('High calcium', 'Confirm and measure PTH', 'PTH high or normal: urine calcium', 'PTH low: search for malignancy, thyroid, adrenal', 'Treat the cause: hydrate, then surgery or oncology'),
    dodont(['Measure PTH in every high calcium', 'Look for erosions of the middle phalanges', 'Watch calcium after parathyroidectomy'], ['Start with surgery before hydration in acute severe cases', 'Forget the myeloma screen', 'Overlook hypercalcaemia in a long-immobilised patient'])
  ],
  mistakes: [
    ['Attributing everything to the adenoma without excluding malignancy', 'Myeloma, metastasis and sarcoid also give high calcium, with PTH usually low.', 'Check PTH and exclude other causes (Apley ch. 7).'],
    ['Expecting bone disease in primary hyperparathyroidism', 'Fewer than 10% present with bone disease; most have none and are found on routine biochemistry.', 'Do not rely on X-ray for the diagnosis (Apley ch. 7).'],
    ['Missing hypocalcaemia after parathyroidectomy', 'Brisk new bone formation can drop calcium (hungry bone syndrome).', 'Check calcium and treat early (Apley ch. 7).']
  ],
  from: 'Apley & Solomon 10e ch. 7, Clark E, Tobias J: Hypercalcaemia; Hyperparathyroidism; Hypercalcaemia of malignancy. Box 7.4, Figure 7.20.',
  refs: REFS,
  verify: [
    'Apley prints “severe hypercalcaemia (<3.5 mmol/L)” in its text. This is clearly a typographical slip for above 3.5. The page uses 3 to 3.5 for moderate symptoms only.',
    'No treatment doses are shown: the hypercalcaemia emergency protocol and the parathyroidectomy criteria beyond those in Apley were not opened.',
    'Apley lists indications for parathyroidectomy as marked and unremitting hypercalcaemia, recurrent stones, progressive nephrocalcinosis and severe osteoporosis. Newer guidelines were not opened.'
  ],
  parts: [
    { id: 'high', title: 'High calcium: the path', blocks: [
      ifthen('Which one, and when', [
        ['PTH high or normal, 24-hour urine calcium normal or high', 'Primary or tertiary hyperparathyroidism', 'Apley ch. 7, investigations.'],
        ['PTH high or normal, urine calcium low', 'Familial hypocalciuric hypercalcaemia (calcium-sensing receptor)', 'Apley ch. 7.'],
        ['PTH suppressed', 'Look for malignancy (CT chest, abdomen, pelvis; bone scan or survey; myeloma screen), TSH and cortisol', 'Apley ch. 7.'],
        ['Long immobilisation, granuloma, drugs (lithium, thiazide, vitamin A or D excess)', 'Remove the cause. Sarcoid, TB and histoplasmosis are causes.', 'Apley ch. 7, Box 7.4.']
      ]),
      facts(
        ['Mild: lassitude, polyuria, thirst. At 3 to 3.5 mmol/L: anorexia, nausea, weakness. Severe: abdominal pain, vomiting, depression.', 'Apley ch. 7, clinical features.'],
        ['Long-standing: kidney stones, nephrocalcinosis, joint pain from chondrocalcinosis.', 'Apley ch. 7.']
      )
    ], more: [
      facts(
        ['Other causes in Box 7.4: hyperthyroidism, MEN 1 and 2, Addison disease, phaeochromocytoma, solid tumours.', 'Apley ch. 7.']
      ),
      link('/topic/mbd-calcium-vitd-guide', 'Calcium, phosphate, PTH and vitamin D', 'How the system is regulated')
    ] },
    { id: 'hpt', title: 'Primary hyperparathyroidism', blocks: [
      quickFig('mbd-hpt-xray', 'Hyperparathyroidism: spinal osteoporosis (a), cortical erosion of the humerus (b), erosions of the phalanges (c), and brown tumours with a pathological fracture (d).', APLEY_FIG('7.20', '149')),
      facts(
        ['Usually a single adenoma. Middle-aged (40 to 65), women twice as often as men. Many are found on routine bloods.', 'Apley ch. 7.'],
        ['High calcium, low phosphate, high PTH. ALP raised when there is osteitis fibrosa.', 'Apley ch. 7, biochemical tests.'],
        ['Fewer than 10% present with bone disease. It is usually generalised osteoporosis, not the classic osteitis fibrosa cystica.', 'Apley ch. 7.'],
        ['X-ray: osteoporosis (vertebral collapse possible), cortical erosions, “brown tumours” that mimic cysts or tumours of long bones. Subperiosteal resorption of the middle phalanges is almost pathognomonic.', 'Apley ch. 7, X-rays.']
      )
    ], more: [
      facts(
        ['Treatment is usually conservative: hydration and lower calcium intake. Parathyroidectomy for marked unremitting hypercalcaemia, recurrent stones, progressive nephrocalcinosis and severe osteoporosis.', 'Apley ch. 7, treatment.'],
        ['After surgery: watch for hungry bone syndrome.', 'Apley ch. 7.']
      ),
      pearl('A brown tumour is a differential for a cystic lesion of a long bone (Apley ch. 7).')
    ] },
    { id: 'malignancy', title: 'High calcium from cancer', blocks: [
      facts(
        ['Local bone destruction from metastases (prostate, breast, lung, kidney, thyroid) or myeloma, or PTHrP from a solid tumour.', 'Apley ch. 7, pathology.'],
        ['Look for the primary: smoking and chest history lead to the lung, but have a low threshold for CT of chest, abdomen and pelvis. Bone scan or skeletal survey. Myeloma screen with serum and urine electrophoresis.', 'Apley ch. 7, investigations.'],
        ['Acute severe: intravenous fluids, with bisphosphonate and glucocorticoid as second line. Local radiotherapy can relieve bone pain.', 'Apley ch. 7, treatment.']
      )
    ], more: [
      warn('A pathological fracture in a patient with high calcium is most often due to a malignant deposit (Apley ch. 7).')
    ] }
  ]
});
