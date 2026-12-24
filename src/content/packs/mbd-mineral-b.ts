import { APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, sequence, warn } from './kit';

const REFS = ['apley10-ch7'];

export const mbdCkdMbd = pack({
  id: 'mbd-ckd-mbd-guide', title: 'Kidney Disease and Bone (CKD-MBD)', place: 'mbdMineral', updated: '2026-12-24',
  summary: 'Chronic kidney disease mineral and bone disorder: why bone turns over fast or slow, PTH and phosphate, what X-ray and DXA miss, fracture risk, and how bone drugs are used when the kidney is poor',
  aliases: ['CKD-MBD', 'renal osteodystrophy', 'renal bone disease', 'secondary hyperparathyroidism', 'tertiary hyperparathyroidism', 'adynamic bone disease', 'rugger jersey spine', 'vascular calcification', 'FGF23', 'phosphate binder', 'alfacalcidol', 'cinacalcet', 'bisphosphonate in kidney disease', 'denosumab hypocalcaemia', 'zoledronate kidney', 'dialysis bone', 'slipped epiphysis kidney', 'tumoral calcinosis'],
  badges: ['Apley ch. 7'],
  basis: 'Apley & Solomon 10e ch. 7 (Clark, Tobias): chronic kidney disease mineral bone disorder',
  tagline: 'In stage 4 to 5 CKD a low-trauma fracture is CKD-MBD until proved otherwise. DXA can look normal. Bone drugs need care and a renal specialist.',
  stats: [
    ['eGFR < 30', 'CKD stage 4 or 5: think CKD-MBD with a low-trauma fracture', 'warn', 'Apley ch. 7.'],
    ['PTH < 2× upper limit', 'May point to adynamic bone disease', 'info', 'Apley ch. 7, biochemistry.'],
    ['1 to 2 weeks', 'Check calcium after denosumab in CKD', 'op', 'Apley ch. 7, treatment.']
  ],
  look: [
    ['Bone pain with fractures. Children: growth failure, rickets-like deformity, slipped hip epiphysis with a limp.', 'Apley ch. 7, clinical features.'],
    ['Soft-tissue and vascular calcification, including periarticular tumoral calcinosis.', 'Apley ch. 7.']
  ],
  act: [
    ['Send phosphate, calcium and PTH, with the eGFR. Raised PTH is a cardinal feature of stage 5.', 'Apley ch. 7, biochemistry.'],
    ['Treatment of phosphate and PTH should be managed by a renal specialist.', 'Apley ch. 7, treatment.']
  ],
  flags: [
    ['Avoid IV zoledronate in CKD stages 4 and 5: it may precipitate acute renal failure.', 'Apley ch. 7, treatment.'],
    ['Denosumab can cause acute low calcium. Check calcium 1 to 2 weeks after.', 'Apley ch. 7.']
  ],
  numbers: ['CKD stage 5: eGFR under 15', 'Three bone patterns: high turnover, adynamic, mineralisation defect', 'DXA may be normal while fracture risk is high'],
  key: [
    ['CKD-MBD is a separate diagnosis from osteoporosis, though both can coexist.', 'Apley ch. 7.'],
    ['High turnover disease is commonest. Adynamic bone disease and mineralisation defects also occur.', 'Apley ch. 7, pathology.'],
    ['Fracture risk is raised even in mild kidney impairment, and more with steroids or low sex hormones.', 'Apley ch. 7.']
  ],
  glance: [
    cards('Three bone patterns', ['Flame', 'High turnover', 'Commonest; hyperparathyroid bone, osteitis fibrosa', 'warn'], ['Pause', 'Adynamic', 'Low turnover; low PTH', 'info'], ['Soft', 'Mineralisation defect', 'Wide osteoid seams', 'info']),
    sequence('Low-trauma fracture in CKD 4 or 5', 'Think CKD-MBD, not only osteoporosis', 'Calcium, phosphate, PTH, ALP, vitamin D', 'Renal team manages phosphate, vitamin D analogue, PTH', 'Bone drugs only with care'),
    dodont(['Treat it as a separate diagnosis in stage 4 to 5', 'Involve the renal specialist', 'Check calcium after denosumab'], ['Rely on a normal DXA', 'Give IV zoledronate in stage 4 or 5', 'Treat a low PTH as “good”: it may be adynamic bone'])
  ],
  mistakes: [
    ['Excluding bone disease because DXA is normal', 'Fracture risk can be high with relatively normal bone density in CKD-MBD.', 'Do not rely on DXA alone (Apley ch. 7).'],
    ['Giving IV zoledronate in stage 4 or 5 CKD', 'It may precipitate acute renal failure.', 'Avoid it (Apley ch. 7).'],
    ['Reading a lower PTH as success', 'PTH less than twice the upper limit may indicate adynamic bone disease.', 'Interpret PTH with the stage of CKD (Apley ch. 7).']
  ],
  from: 'Apley & Solomon 10e ch. 7, Clark E, Tobias J: CKD-MBD.',
  refs: REFS,
  verify: [
    'The KDIGO CKD-MBD guideline was not opened, so no KDIGO target ranges for PTH, calcium or phosphate are shown.',
    'Apley states that efficacy of bone drugs in stages 4 and 5 is unclear and the use is controversial. The page repeats this and gives no doses.',
    'The page does not give a PTH target range: Apley states only that PTH is many times raised in stage 5 and that PTH under twice the upper limit may mean adynamic bone disease.'
  ],
  parts: [
    { id: 'why', title: 'Why the bone changes', blocks: [
      quickFig('mbd-hpt-xray', 'Hyperparathyroid bone changes, as also seen in the bone disease of kidney failure: spinal osteoporosis (a), cortical erosion (b), erosions of the phalanges (c), brown tumours (d).', APLEY_FIG('7.20', '149')),
      facts(
        ['Falling kidney function raises phosphate. FGF23 rises early to hold phosphate down.', 'Apley ch. 7, pathology.'],
        ['Low calcitriol (from impaired 1-alpha hydroxylase) raises PTH: secondary hyperparathyroidism and high bone turnover.', 'Apley ch. 7.'],
        ['After long secondary hyperparathyroidism, tertiary hyperparathyroidism gives very high PTH and high calcium.', 'Apley ch. 7.']
      )
    ], more: [
      facts(
        ['Osteoblast function is impaired by acidosis and high sclerostin, even though bone turnover is usually increased.', 'Apley ch. 7.']
      ),
      link('/topic/mbd-hypercalcaemia-hpt-guide', 'High calcium and hyperparathyroidism', 'Primary and tertiary disease')
    ] },
    { id: 'signs', title: 'What you see', blocks: [
      facts(
        ['Few specific X-ray signs. “Rugger jersey spine” from sclerosis of vertebral end plates is rare. Vascular calcification is common.', 'Apley ch. 7, X-rays.'],
        ['Raised PTH many times above normal in stage 5. Calcium tends to stay normal because of the high PTH.', 'Apley ch. 7, biochemistry.'],
        ['In children: growth failure and rickets-like deformity, with slipped epiphyses, mainly at the hip.', 'Apley ch. 7.'],
        ['Vascular calcification causes hypertension and a higher cardiovascular death rate.', 'Apley ch. 7.']
      )
    ], more: [
      facts(
        ['Tumoral calcinosis is calcification around joints in CKD-MBD.', 'Apley ch. 7.']
      )
    ] },
    { id: 'treat', title: 'Treatment and bone drugs', blocks: [
      ifthen('Which one, and when', [
        ['High phosphate or high PTH', 'Phosphate restriction and binders, vitamin D analogue (alfacalcidol), a calcium-sensing receptor agonist. Renal specialist leads.', 'Apley ch. 7, treatment.'],
        ['Need a bone drug in stage 4 or 5', 'Oral bisphosphonate probably safe, with a lower dose or longer interval. Avoid IV zoledronate. Denosumab: check calcium 1 to 2 weeks after.', 'Apley ch. 7. Efficacy is unclear.'],
        ['Possible adynamic bone disease', 'Antiresorptives may be less effective or harmful. Some advocate bone biopsy, often not practical.', 'Apley ch. 7.']
      ])
    ], more: [
      warn('Apley notes there is no clinical data that biopsy predicts which patients benefit from bone drugs in CKD.')
    ] }
  ]
});

export const mbdPaget = pack({
  id: 'mbd-paget-guide', title: 'Paget Disease of Bone', place: 'mbdMineral', updated: '2026-12-24',
  summary: 'Paget disease of bone: who gets it, the three stages, bone deformity, X-ray and ALP, fractures, sarcoma and other complications, and what to do at surgery',
  aliases: ['Paget disease', 'Pagets', 'osteitis deformans', 'flame shaped lesion', 'osteoporosis circumscripta', 'mosaic bone', 'raised ALP bone', 'pagetic bone', 'Paget sarcoma', 'zoledronate Paget', 'bowed tibia Paget', 'platybasia', 'high output cardiac failure bone', 'Paget fracture femur', 'Paget hip replacement'],
  badges: ['Apley ch. 7'],
  basis: 'Apley & Solomon 10e ch. 7 (Clark, Tobias): Paget disease of bone',
  tagline: 'Mostly silent, found on a raised ALP or a film. Dull ache, bowed tibia or femur, big skull. The surgeon sees fractures, arthritis, nerve entrapment and sarcoma.',
  stats: [
    ['≈ 1%', 'Frequency of malignant change', 'warn', 'Apley ch. 7: probably around 1%.'],
    ['Tibia, pelvis', 'Commonest sites; then femur, skull, spine, clavicle', 'info', 'Apley ch. 7, clinical features.'],
    ['4 to 5 mg', 'Single IV zoledronate infusion dose quoted by Apley', 'info', 'Apley ch. 7, treatment. Shown as given, not as advice.']
  ],
  look: [
    ['A bent, thick, warm limb: tibia bows forwards, femur forwards and outwards. An enlarging skull, hats that no longer fit.', 'Apley ch. 7.'],
    ['A flame-shaped lucent edge along the shaft, coarse trabeculae and thick bone on X-ray.', 'Apley ch. 7, X-rays.']
  ],
  act: [
    ['Check ALP (bone isoenzyme). It tracks activity and response, but can be normal in a single-bone disease.', 'Apley ch. 7, biochemistry.'],
    ['Bone scan shows the extent. Uptake is extensive within a bone, unlike metastases.', 'Apley ch. 7.']
  ],
  flags: [
    ['A previously diseased bone that becomes more painful, swollen and tender: suspect sarcoma.', 'Apley ch. 7, complications.'],
    ['Femoral neck fractures in Paget disease: replace the hip. Shaft: early internal fixation. High non-union rate.', 'Apley ch. 7.']
  ],
  numbers: ['Rare under 50; common later', '15 to 30% familial', 'ALP raised; calcium and phosphate normal'],
  key: [
    ['Most people with Paget disease have no symptoms. It is found on an X-ray or a raised ALP.', 'Apley ch. 7.'],
    ['The pain is a dull constant ache, worse in bed, rarely severe unless there is a fracture or sarcoma.', 'Apley ch. 7.'],
    ['Surgery is mainly for fracture. Straighten the bone at the same operation.', 'Apley ch. 7, surgery.']
  ],
  glance: [
    cards('Three stages', ['Flame', 'Lytic', 'Resorption; flame or V-shaped lucency', 'warn'], ['Mix', 'Mixed', 'Coarse thick bone, mosaic', 'info'], ['Solid', 'Sclerotic', 'Dense, brittle bone', 'info']),
    sequence('Suspected Paget', 'ALP, calcium, phosphate', 'X-ray of the painful area', 'Bone scan for extent', 'Treat if symptoms or high fracture risk', 'Plan surgery for fracture, arthritis, nerve problems'),
    dodont(['Look for sarcoma if pain or swelling grows', 'Expect heavy bleeding at surgery', 'Replace the femoral neck, nail or plate the shaft'], ['Assume a normal ALP excludes it in a single bone', 'Treat a fracture as a simple one', 'Forget the heart in widespread disease'])
  ],
  mistakes: [
    ['Reading a bone scan hot spot in Paget disease as metastasis', 'Uptake in Paget disease is relatively extensive within the whole bone.', 'Combine scan with X-ray (Apley ch. 7).'],
    ['Fixing a Paget fracture without planning for non-union and blood loss', 'There is a high non-union rate in the femur and bleeding from cut bone is common.', 'Plan fixation and blood (Apley ch. 7).'],
    ['Missing sarcoma in a long-standing pagetic bone', 'Osteosarcoma in the elderly is almost always from Paget disease; frequency about 1%.', 'Re-image when pain and swelling increase (Apley ch. 7).']
  ],
  from: 'Apley & Solomon 10e ch. 7, Clark E, Tobias J: Paget disease of bone. Figures 7.22 and 7.23.',
  refs: REFS,
  verify: [
    'The zoledronate dose is quoted from Apley as printed. This app shows doses only from an opened guideline table, so use the local protocol. The Paget treatment guidelines were not opened.',
    'Apley does not give an ALP threshold for treatment or a figure for fracture risk. None is stated.',
    'Apley says “some sources advocate” zoledronate before surgery to limit blood loss. This is not an established step, and the sources are not named.'
  ],
  parts: [
    { id: 'what', title: 'What it looks like', blocks: [
      quickFig('mbd-paget', 'Paget disease. (a) Tibial deformity. (b) A flame-shaped area of lucency. (c, d) Coarse trabeculation of the tibia, fibula and hemipelvis. (e) Isotope scan with increased uptake in the left femur.', APLEY_FIG('7.23', '152')),
      facts(
        ['Localised areas of fast turnover, then thick, enlarged but brittle bone with abnormal architecture.', 'Apley ch. 7.'],
        ['Common in people of Anglo-Saxon descent. Rare under 50. Equal in men and women. 15 to 30% of cases are familial.', 'Apley ch. 7.'],
        ['In long bones it starts at the metaphysis and spreads towards the diaphysis.', 'Apley ch. 7, pathology.']
      )
    ], more: [
      facts(
        ['Stages: osteolytic (vascular), then mixed with mosaic bone, then sclerotic and brittle.', 'Apley ch. 7, pathology.'],
        ['Skull: enlargement, platybasia (short neck), cranial nerve compression, deafness. Spine: cord or root compression. Steal syndromes can cause cord ischaemia and brain impairment.', 'Apley ch. 7.']
      )
    ] },
    { id: 'tests', title: 'X-ray, scan and ALP', blocks: [
      facts(
        ['Resorptive phase: flame-shaped lucency along the shaft, or osteoporosis circumscripta in the skull.', 'Apley ch. 7, X-rays.'],
        ['Later: thick, sclerotic bone with coarse trabeculae. Fine cracks on the convex side may appear.', 'Apley ch. 7.'],
        ['Radioisotope scan shows the active sites. Uptake is relatively extensive within the affected bone, which helps tell it from metastases.', 'Apley ch. 7.'],
        ['ALP (bone isoenzyme) reflects activity and extent. It may be normal when only one bone is involved. Calcium and phosphate are usually normal.', 'Apley ch. 7, biochemistry.']
      )
    ], more: [
      facts(
        ['CTX is also raised, reflecting osteoclast activity.', 'Apley ch. 7, pathology.']
      )
    ] },
    { id: 'surgeon', title: 'Complications and the surgeon’s part', blocks: [
      ifthen('Which one, and when', [
        ['Femoral neck fracture', 'Replace the hip (prosthesis). The line is often vertical.', 'Apley ch. 7, fractures.'],
        ['Femoral or other long bone shaft fracture', 'Early internal fixation, and straighten the bone. High non-union rate in the femur.', 'Apley ch. 7, surgery.'],
        ['Painful osteoarthritis next to the disease', 'Total joint replacement.', 'Apley ch. 7.'],
        ['Nerve entrapment or severe spinal stenosis', 'Decompression.', 'Apley ch. 7.'],
        ['New pain and swelling in an old pagetic bone', 'Think sarcoma. Biopsy and oncology.', 'Apley ch. 7.']
      ]),
      facts(
        ['Symptomatic disease, or a flame-shaped lytic lesion of the femur or tibia at risk of fracture, may be treated with a single IV zoledronate infusion. It brings remission in most.', 'Apley ch. 7, treatment.'],
        ['Whether deafness and deformity are prevented by treatment is unclear.', 'Apley ch. 7.']
      )
    ], more: [
      facts(
        ['Rare: high-output cardiac failure from long-increased bone blood flow; hypercalcaemia if immobilised for long.', 'Apley ch. 7.'],
        ['Bleeding from cut bone is common.', 'Apley ch. 7.']
      ),
      warn('Apley notes “some sources” advocate pre-treatment with IV zoledronate to limit blood loss. No source is named in the chapter.')
    ] }
  ]
});
