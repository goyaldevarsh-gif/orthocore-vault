import { APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, link, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

const REFS = ['apley10-ch7'];

export const mbdBoneTests = pack({
  id: 'mbd-bone-tests-guide', title: 'Bone Tests: What to Order and What It Shows', place: 'mbdBasics', updated: '2026-12-24',
  summary: 'The blood, urine, X-ray and biopsy tests in metabolic bone disease: calcium, phosphate, ALP, PTH, 25-OHD, urine calcium, P1NP and CTX, plain X-ray signs, bone biopsy',
  aliases: ['bone profile', 'alkaline phosphatase', 'ALP', 'P1NP', 'CTX', 'bone turnover markers', 'bone biopsy', 'tetracycline labelling', 'osteopenia X-ray', 'insufficiency fracture', 'work-up osteoporosis', 'metabolic bone work-up', 'urine calcium', 'secondary osteoporosis tests', 'five ways patients present'],
  badges: ['Apley ch. 7'],
  basis: 'Apley & Solomon 10e ch. 7 (Clark, Tobias): investigations',
  tagline: 'Start with the history, then a short set of bloods. X-ray cannot diagnose osteoporosis. Bone biopsy is rare.',
  stats: [
    ['5 patterns', 'How metabolic bone disease reaches the surgeon', 'info', 'Apley ch. 7, History: child with deformity, hip or spine fracture, bone pain with compression fractures, hypercalcaemia with pseudogout, fractures after steroids.'],
    ['2 markers', 'P1NP makes bone, CTX breaks bone', 'op', 'Apley ch. 7, bone turnover markers.'],
    ['2 weeks apart', 'Tetracycline labels before a bone biopsy', 'warn', 'Apley ch. 7, bone biopsy.']
  ],
  look: [
    ['Ask the age, sex, menopause, diet, sunlight, drugs, alcohol, smoking, family history and past fractures.', 'Apley ch. 7: these details point to the cause.'],
    ['A fracture from a fall from standing height or less is a fragility fracture.', 'Apley ch. 7, clinical features.']
  ],
  act: [
    ['Fasting calcium and phosphate, ALP, PTH, 25-OHD and kidney function are the usual first set.', 'Apley ch. 7, biochemical tests. The kidney test is our addition: PTH is unreliable in renal failure.'],
    ['Do not diagnose osteoporosis from a plain film. Use DXA.', 'Apley ch. 7, X-rays.']
  ],
  flags: [
    ['A man under 60 with a fragility fracture needs a search for a cause.', 'Apley ch. 7, osteoporosis in men.'],
    ['Raised ESR, anaemia and a fracture raise the question of myeloma or metastasis.', 'Apley ch. 7, multiple myeloma and carcinomatosis.']
  ],
  numbers: ['ALP is raised in osteomalacia, hyperparathyroidism, Paget disease and bone metastases', 'Mild vertebral height loss 20 to 25%, moderate 25 to 40%, severe over 40%'],
  key: [
    ['Ionised calcium is the fraction that counts. Phosphate and calcium are measured fasting.', 'Apley ch. 7, biochemical tests.'],
    ['Bone ALP shows osteoblast activity. It is raised in osteomalacia and in high bone turnover.', 'Apley ch. 7.'],
    ['Plain X-ray shows only late changes. A normal film does not rule out osteoporosis.', 'Apley ch. 7, X-rays.']
  ],
  glance: [
    cards('First tests', ['FlaskConical', 'Bone profile', 'Calcium, phosphate, ALP', 'info'], ['Activity', 'PTH', 'Not reliable in kidney failure', 'warn'], ['Sun', '25-OHD', 'Vitamin D status', 'ok'], ['Droplet', 'Urine calcium and phosphate', 'Malabsorption, hyperparathyroidism', 'info']),
    sequence('Order of work', 'History, drugs and family history', 'Bloods and 25-OHD', 'DXA for bone mass', 'Look for a cause if the Z score is low or the fracture is early'),
    dodont(['Fast the patient for calcium and phosphate', 'State the normal range for the age', 'Rule out hyperparathyroidism, cancer and steroids after a low Z score'], ['Call a film “osteoporosis”', 'Trust COOH-terminal PTH in kidney failure', 'Skip the history of drugs and alcohol'])
  ],
  mistakes: [
    ['Reporting “osteoporosis” from a plain X-ray', 'Plain film cannot diagnose osteoporosis. “Radiological osteopenia” is only a descriptive term.', 'Use DXA for bone mass (Apley ch. 7).'],
    ['Reading PTH in a patient with kidney failure as if it were normal', 'The assay measures the COOH-terminal fragment, which clears poorly in renal failure.', 'Interpret PTH with kidney function (Apley ch. 7).'],
    ['Stopping at the first low T-score', 'A low Z score or an early fracture may have a treatable cause such as hyperparathyroidism, cancer or steroid excess.', 'Test for secondary causes (Apley ch. 7).']
  ],
  from: 'Apley & Solomon 10e ch. 7, Clark E, Tobias J: History, X-rays, biochemical tests, bone biopsy. Figures 7.12, 7.13.',
  refs: REFS,
  verify: [
    'Apley ch. 7 does not give a normal range for ALP, calcium or PTH and says that each laboratory report must state its own range. None is shown here.',
    'The note that PTH is unreliable in kidney failure is the book’s statement about the COOH-terminal assay. Newer assays are not discussed in the chapter.',
    'The list of secondary causes is on the osteoporosis pages.'
  ],
  parts: [
    { id: 'history', title: 'Five ways it arrives', blocks: [
      remember(['Child', 'bone deformity: rickets'], ['Fall', 'older person with a hip or spine fracture from minor trauma: osteoporosis'], ['Pain', 'elderly with bone pain and several spine fractures: osteomalacia'], ['Stones', 'middle-aged with high calcium and pseudogout: hyperparathyroidism'], ['Steroids', 'several fractures after long steroid treatment']),
      pearl('Source: Apley ch. 7, History. Muscle weakness is common in osteomalacia.')
    ], more: [
      facts(
        ['Children come for poor growth, failure to thrive or limb deformity. Adults may have back pain, sudden pain near a large joint, or a fracture after a modest injury.', 'Apley ch. 7, History.'],
        ['Also ask about malnutrition, dietary fads, malabsorption, alcohol, smoking and family history of fragile bone.', 'Apley ch. 7, History.']
      )
    ] },
    { id: 'bloods', title: 'Blood and urine tests', blocks: [
      table('What each test is for', ['Test', 'What it tells you', 'Catch'], [
        ['Calcium, phosphate (fasting)', 'Basic mineral state. The ionised calcium is the fraction that counts.', 'Needs the normal range for age'],
        ['Bone alkaline phosphatase', 'Osteoblast activity. Raised in osteomalacia, high turnover states, hyperparathyroidism, Paget disease and bone metastases', ''],
        ['PTH', 'Parathyroid activity', 'Unreliable in kidney failure (poor clearance of the COOH fragment)'],
        ['25-OHD', 'Best measure of vitamin D status', '1,25-(OH)2D is low in advanced kidney disease and does not show stores'],
        ['Urine calcium and phosphate', 'Changes in malabsorption, hyperparathyroidism, high-calcium states', ''],
        ['P1NP and CTX', 'P1NP: bone formation. CTX: bone resorption. Useful when high or low turnover must be known', 'Not routine']
      ], 'Our short form of Apley & Solomon 10e ch. 7, Biochemical tests, pp. 135 to 136.')
    ], more: [
      facts(
        ['Always read a result against the laboratory’s own normal range. Ranges differ for infants, children and adults.', 'Apley ch. 7.'],
        ['After a fracture is treated, if the Z score on DXA is low, test for other causes such as hyperparathyroidism, malignant disease and hypercortisonism.', 'Apley ch. 7, clinical features.']
      ),
      link('/topic/mbd-calcium-vitd-guide', 'How calcium and vitamin D are regulated', 'The page before this one')
    ] },
    { id: 'xray-biopsy', title: 'X-ray and bone biopsy', blocks: [
      quickFig('mbd-bone-age-changes', 'Fine-detail X-rays of iliac crest biopsies and femoral head slices. A healthy 40-year-old woman (a, b) and a woman of 75 (c, d): the trabeculae are thinner and fewer.', APLEY_FIG('7.13', '136')),
      facts(
        ['Typical signs of “radiological osteopenia” are loss of trabecular detail, thin cortices and insufficiency fractures.', 'Apley ch. 7, X-rays.'],
        ['Vertebral compression (wedging of the end plates) is typical of severe postmenopausal osteoporosis.', 'Apley ch. 7, X-rays.']
      ),
      warn('Osteoporosis cannot be diagnosed from a plain radiograph (Apley ch. 7).')
    ], more: [
      facts(
        ['Bone biopsy is taken from the iliac crest, without decalcification. It shows bone volume, osteoid and the surfaces where bone forms or is resorbed.', 'Apley ch. 7, bone biopsy.'],
        ['Tetracycline given twice, 2 weeks apart, before the biopsy leaves two fluorescent labels. The gap between them gives the rate of new bone formation.', 'Apley ch. 7, bone biopsy.'],
        ['In osteomalacia turnover is slow and there is an excess of uncalcified osteoid.', 'Apley ch. 7, bone biopsy, Figure 7.12.']
      )
    ] }
  ]
});

export const mbdDxa = pack({
  id: 'mbd-dxa-guide', title: 'DXA: T-score, Z-score and Who Should Be Scanned', place: 'mbdBasics', updated: '2026-12-24',
  summary: 'What a DXA report says: T-score and Z-score, the WHO bands for normal, osteopenia and osteoporosis, who to scan, and the extra tools VFA, TBS and QCT',
  aliases: ['DXA', 'DEXA', 'bone density', 'bone mineral density', 'BMD', 'T score', 'Z score', 'WHO osteoporosis definition', 'osteopenia', 'VFA', 'trabecular bone score', 'TBS', 'QCT', 'calcaneal ultrasound', 'densitometry indications', 'minus 2.5'],
  badges: ['Apley ch. 7', 'Tool: T-score'],
  basis: 'Apley & Solomon 10e ch. 7 (Clark, Tobias): measurement of bone mass; WHO definition',
  tagline: 'DXA is the method of choice. A T-score of −2.5 or lower is osteoporosis. A low Z-score points to another cause.',
  stats: [
    ['−2.5', 'T-score below this: osteoporosis (WHO)', 'op', 'Apley ch. 7, citing the WHO Technical Support Series.'],
    ['−1.0 to −2.5', 'Osteopenia', 'warn', 'Apley ch. 7.'],
    ['Above −1.0', 'Normal bone mass', 'ok', 'Apley ch. 7.']
  ],
  look: [
    ['T-score compares with a young adult. Z-score compares with people of the same age.', 'Apley ch. 7, DXA.'],
    ['Look at the lumbar spine and the hip. The forearm and whole body can be scanned too.', 'Apley ch. 7, DXA.']
  ],
  act: [
    ['Scan adults over 50 after a low-trauma fracture, women over 65 and men over 75.', 'Apley ch. 7, indications.'],
    ['Scan when steroids, aromatase inhibitors or hormone loss put bone at risk, and to monitor treatment.', 'Apley ch. 7, indications.']
  ],
  flags: [
    ['A low Z-score asks for a search for a secondary cause.', 'Apley ch. 7.']
  ],
  numbers: ['T-score: SD below the young adult mean', 'Z-score: SD below the age-matched mean', 'Normal above −1.0; osteopenia −1.0 to −2.5; osteoporosis below −2.5'],
  key: [
    ['DXA is now the method of choice: precise, accurate, low radiation, low cost.', 'Apley ch. 7.'],
    ['DXA values are two-dimensional estimates of density.', 'Apley ch. 7.'],
    ['Bone density is only one risk factor for fracture. Individual risk uses age, sex, past fracture and more.', 'Apley ch. 7, assessment of fracture risk.']
  ],
  glance: [
    cards('Where DXA looks', ['Bone', 'Lumbar spine', 'L1 to L4', 'info'], ['Bone', 'Hip', 'Total hip and neck', 'info'], ['Hand', 'Forearm', 'Distal forearm', 'info']),
    sequence('Reading a report', 'Check the site and the bones in the box', 'Read the T-score for the WHO band', 'Read the Z-score for a secondary cause', 'Combine with fracture risk before deciding treatment'),
    dodont(['Use the WHO bands for diagnosis', 'Add VFA to look for hidden spine fractures', 'Re-scan to monitor treatment'], ['Treat on the T-score alone', 'Screen healthy people without a reason', 'Use calcaneal ultrasound to diagnose'])
  ],
  mistakes: [
    ['Deciding treatment from the T-score alone', 'Bone density is only one fracture risk factor. Age, past fracture and steroid use change the risk a lot.', 'Use a fracture-risk tool as well as DXA (Apley ch. 7).'],
    ['Confusing T and Z', 'Z compares with age-matched people. A low Z-score points to a cause beyond age and menopause.', 'Use T for the WHO band and Z to ask “why”.'],
    ['Calling a mild spine height loss an osteoporotic fracture', 'Mild anterior height loss is mostly degenerative and does not predict hip fracture.', 'Grade by quantitative morphometry (Apley ch. 7).']
  ],
  from: 'Apley & Solomon 10e ch. 7, Clark E, Tobias J: Measurement of bone mass; indications for bone densitometry. Figure 7.11.',
  refs: REFS,
  verify: [
    'The WHO cut-offs are as Apley ch. 7 quotes them (WHO Technical Support Series). The newer, official ISCD position statements were not opened.',
    'Apley ch. 7 does not list DXA reference values by device or population and does not discuss pitfalls such as artefacts from fracture or degenerative change. None is stated here.',
    'The calculator is the standard definition of an SD score. Enter the reference mean and SD from the DXA report.'
  ],
  parts: [
    { id: 'what', title: 'What the report gives', blocks: [
      quickFig('mbd-dxa-output', 'A DXA printout: the lumbar spine image (L1 to L4) on the left and the measured bone density against the reference range on the right.', APLEY_FIG('7.11', '135')),
      table('WHO bands from the T-score', ['T-score', 'Band'], [
        ['Above −1.0', 'Normal bone mass'],
        ['−1.0 to −2.5', 'Osteopenia'],
        ['Below −2.5', 'Osteoporosis']
      ], 'Apley & Solomon 10e ch. 7, p. 135, quoting the WHO Technical Support Series.')
    ], more: [
      facts(
        ['T-score is the number of standard deviations below the young adult mean. Z-score is the number below the age-matched mean.', 'Apley ch. 7.'],
        ['Vertebral fracture assessment (VFA) is a low-resolution lateral spine image on the same machine. It can show vertebral fractures.', 'Apley ch. 7.'],
        ['Trabecular bone score (TBS) adds a measure of bone texture of the lumbar spine.', 'Apley ch. 7.']
      ),
      link('/tools/mbd-tscore', 'T-score and Z-score calculator', 'Enter the density and the reference mean and SD')
    ] },
    { id: 'who', title: 'Who to scan', blocks: [
      facts(
        ['Adults over 50 with a low-trauma fracture, as part of a fracture liaison service.', 'Apley ch. 7, indications.'],
        ['All women over 65 and all men over 75.', 'Apley ch. 7, indications.'],
        ['Anyone with metabolic bone disease or a condition such as hyperparathyroidism, steroid-induced bone loss or hormone deficiency.', 'Apley ch. 7, indications.'],
        ['People on drugs that harm bone, such as corticosteroids or aromatase inhibitors.', 'Apley ch. 7, indications.'],
        ['To monitor the effect of treatment.', 'Apley ch. 7, indications.']
      ),
      pearl('Screening healthy people with no fracture and no risk is not recommended unless secondary osteoporosis is a worry (Apley ch. 7, prevention).')
    ], more: [
      facts(
        ['QCT measures mineral per unit volume and gives separate values for cortical and cancellous bone.', 'Apley ch. 7.'],
        ['Peripheral QCT and calcaneal ultrasound are research tools.', 'Apley ch. 7.']
      )
    ] },
    { id: 'beyond', title: 'Beyond the T-score', blocks: [
      facts(
        ['Bone density is only one fracture risk factor. Tools such as FRAX and QFracture combine risk factors with bone density.', 'Apley ch. 7, assessment of fracture risk.'],
        ['There is no standard definition of high fracture risk. Treatment thresholds differ by country and often by willingness to pay.', 'Apley ch. 7.']
      ),
      link('/topic/mbd-op-risk-guide', 'Osteoporosis: risk factors and fracture risk', 'Next in this section')
    ] }
  ]
});
