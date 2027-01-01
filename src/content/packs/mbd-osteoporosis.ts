import { APLEY_FIG, EO_FIG } from '../courtesy';
import { cards, dodont, facts, how, ifthen, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const REFS = ['apley10-ch7'];

export const mbdOpRisk = pack({
  id: 'mbd-op-risk-guide', title: 'Osteoporosis: Risk Factors, Causes and Fracture Risk', place: 'mbdOsteoporosis', updated: '2026-12-24',
  summary: 'What osteoporosis is, how fast bone is lost, the risk factors, secondary causes (steroids, hormones, myeloma, alcohol, diabetes), osteoporosis in men, and how fracture risk is judged with FRAX or QFracture',
  aliases: ['osteoporosis', 'postmenopausal osteoporosis', 'osteoporosis in men', 'secondary osteoporosis', 'glucocorticoid induced osteoporosis', 'steroid osteoporosis', 'risk factors for osteoporosis', 'FRAX', 'QFracture', 'fragility fracture', 'low trauma fracture', 'bone loss menopause', 'diabetic bone disease', 'alcohol and bone', 'hypogonadism bone'],
  badges: ['Apley ch. 7', 'FRAX named'],
  basis: 'Apley & Solomon 10e ch. 7 (Clark, Tobias): osteoporosis, risk factors, secondary causes',
  tagline: 'Osteoporosis is low bone mass plus weak structure. It gives no symptoms until the bone breaks. The first fracture is usually the wrist, then spine, then hip.',
  stats: [
    ['3% a year', 'Bone loss for about 10 years after the menopause', 'warn', 'Apley ch. 7: compared with 0.3% a year in the two decades before.'],
    ['Under 60', 'A man with a fragility fracture needs a cause looked for', 'op', 'Apley ch. 7, osteoporosis in men.'],
    ['Less than one third', 'Of vertebral fractures are ever diagnosed', 'info', 'Apley ch. 7, clinical features.']
  ],
  look: [
    ['Low-trauma fracture means a fall from standing height or less. Ask about earlier fractures, steroids, alcohol and family hip fracture.', 'Apley ch. 7, clinical features and Box 7.1.'],
    ['In a man under 60, look for hypogonadism, myeloma, liver disease, alcohol, malabsorption, steroids or cancer drugs.', 'Apley ch. 7.']
  ],
  act: [
    ['Work out fracture risk with a tool such as FRAX or QFracture, together with DXA.', 'Apley ch. 7, assessment of fracture risk.'],
    ['After a fragility fracture, test for secondary causes if the Z-score is low.', 'Apley ch. 7.']
  ],
  flags: [
    ['FRAX is likely to underestimate risk in people on high-dose steroids.', 'Apley ch. 7, glucocorticoid-induced osteoporosis.'],
    ['A high ESR, anaemia and bone loss suggest myeloma or metastasis.', 'Apley ch. 7.']
  ],
  numbers: ['Risk factors in Box 7.1: age, female, past fragility fracture, steroids, family hip fracture, BMI below 18.5, smoking, alcohol', 'Alcohol risk: over 14 units a week for women, over 21 for men'],
  key: [
    ['Osteoporosis is low bone mass with weak structure. The bone that remains is fully mineralised, which separates it from osteomalacia.', 'Apley ch. 7, osteoporosis.'],
    ['Bone loss speeds up to about 3% a year for about 10 years after the menopause, mainly because bone resorption rises. Men have the same changes about 15 to 20 years later.', 'Apley ch. 7.'],
    ['The Colles fracture is usually the first fragility fracture, then the vertebrae and hip if there is no treatment.', 'Apley ch. 7, clinical features.']
  ],
  glance: [
    cards('Common secondary causes', ['Pill', 'Steroids', 'Suppress osteoblasts, cut calcium absorption', 'warn'], ['Activity', 'Hormones', 'Low oestrogen or testosterone, thyroid and parathyroid excess', 'info'], ['FlaskConical', 'Blood', 'Myeloma, metastasis', 'op'], ['Droplet', 'Gut, kidney, liver', 'Malabsorption, coeliac, chronic renal and liver disease', 'info']),
    sequence('After a fragility fracture', 'Assess fracture risk (FRAX or QFracture)', 'DXA', 'Tests for secondary causes if the Z-score is low', 'Treat and arrange follow-up'),
    dodont(['Ask about steroids, alcohol and family history', 'Look for a cause in men and in young patients', 'Use a risk tool as well as DXA'], ['Wait for a hip fracture before acting', 'Trust FRAX alone in a patient on high-dose steroids', 'Screen healthy people without a reason'])
  ],
  mistakes: [
    ['Calling the first wrist fracture “just a fall”', 'The Colles fracture is usually the first fragility fracture. Without action vertebral and hip fractures follow.', 'Assess fracture risk after every low-trauma fracture in an adult over 50 (Apley ch. 7).'],
    ['Using FRAX alone in a patient on high-dose steroids', 'FRAX is likely to underestimate risk when the steroid dose is high.', 'Treat risk as higher than the score shows (Apley ch. 7).'],
    ['Assuming a man’s fragility fracture is just age', 'Under age 60, it should arouse suspicion of an underlying cause.', 'Look for hypogonadism, myeloma, liver disease, alcohol, malabsorption and steroid use (Apley ch. 7).']
  ],
  from: 'Apley & Solomon 10e ch. 7, Clark E, Tobias J: Osteoporosis, risk factors (Box 7.1), secondary causes (Box 7.2). Figure 7.14.',
  refs: REFS,
  verify: [
    'Apley ch. 7 states no FRAX cut-offs and says there is no standard definition of high risk. None are shown. Local thresholds differ by country.',
    'Apley says FRAX and QFracture are available at www.shef.ac.uk/frax and www.qfracture.org. FRAX is a licensed tool, so it is not rebuilt in the app.',
    'The 3% and 0.3% a year figures are the book’s averages for women. Individual loss varies.'
  ],
  parts: [
    { id: 'what', title: 'What it is and who gets it', blocks: [
      quickFig('mbd-fracture-incidence', 'Fracture incidence per 100 000 person-years by age. Vertebral and hip fractures rise after the menopause. Colles fractures plateau.', APLEY_FIG('7.14', '137')),
      facts(
        ['Osteoporosis is abnormally low bone mass plus defects in structure. The bone is fragile and breaks more easily than expected for age, sex and race.', 'Apley ch. 7.'],
        ['The loss of strength is greater than the loss of mass because the trabecular plates lose their connections.', 'Apley ch. 7.'],
        ['In women, bone loss speeds up for about 10 years after the menopause, then slows to about 0.5% a year by age 75.', 'Apley ch. 7.'],
        ['About 30% of white women will develop postmenopausal osteoporosis.', 'Apley ch. 7.']
      )
    ], more: [
      facts(
        ['Early rapid loss is mainly resorption (loss of the oestrogen brake on osteoclasts). Later loss is mainly low osteoblast activity.', 'Apley ch. 7.'],
        ['Tubular bones widen as the cortex thins, which partly offsets the loss of strength.', 'Apley ch. 7.'],
        ['Regional osteoporosis (disuse, immobilisation, inflammation, pregnancy) is usually reversible once the cause is dealt with.', 'Apley ch. 7.']
      )
    ] },
    { id: 'risk', title: 'Risk factors and fracture risk tools', blocks: [
      table('Risk factors for osteoporosis', ['Factor', 'Detail'], [
        ['Age and sex', 'Older age; female'],
        ['Past fracture', 'Previous fragility fracture'],
        ['Drugs', 'Current or frequent recent oral or systemic glucocorticoids'],
        ['Family', 'Family history of hip fracture'],
        ['Body', 'BMI below 18.5 kg/m²'],
        ['Habits', 'Smoking; alcohol over 14 units a week (women) or 21 units (men)']
      ], 'Apley & Solomon 10e, Box 7.1, p. 137.'),
      facts(
        ['Bone density is only one risk factor. FRAX and QFracture give the probability of fracture over the next few years from risk factors plus bone density.', 'Apley ch. 7, assessment of fracture risk.'],
        ['Treatment is offered when the risk is high enough. There is no standard definition of “high”. Thresholds differ by country.', 'Apley ch. 7.']
      )
    ] },
    { id: 'secondary', title: 'Secondary causes', blocks: [
      table('Secondary causes of osteoporosis', ['System', 'Examples'], [
        ['Endocrine', 'Hypogonadism (including aromatase inhibitors and androgen deprivation), hyperthyroidism, hyperparathyroidism, hyperprolactinaemia, Cushing disease, diabetes'],
        ['Gut and liver', 'Coeliac disease, inflammatory bowel disease, chronic liver disease, chronic pancreatitis, malabsorption'],
        ['Kidney', 'Chronic renal disease'],
        ['Blood', 'Multiple myeloma, haemoglobinopathies, systemic mastocytosis'],
        ['Rheumatology', 'Rheumatoid arthritis and other inflammatory arthropathies'],
        ['Lung and metabolic', 'Cystic fibrosis, smoking-related lung disease, homocystinuria'],
        ['Immobility', 'Neurological injury or disease']
      ], 'Apley & Solomon 10e, Box 7.2, p. 140 (based on NICE CG146).')
    ], more: [
      facts(
        ['Steroids suppress osteoblasts, reduce calcium absorption, raise calcium loss and stimulate PTH.', 'Apley ch. 7, glucocorticoid-induced osteoporosis.'],
        ['Inhaled steroids for asthma and steroid replacement for adrenal failure were not shown to harm bone.', 'Apley ch. 7.'],
        ['Alcohol is a common and neglected cause. It lowers calcium absorption, harms the liver and osteoblasts, and adds falls.', 'Apley ch. 7.'],
        ['Type 2 diabetes: bone density is normal or high, yet low-trauma fractures are more common. Obesity raises the risk of some fractures, such as the ankle.', 'Apley ch. 7.'],
        ['In myeloma and metastasis, local factors activate osteoclasts. Bisphosphonates may reduce fracture risk.', 'Apley ch. 7.']
      )
    ] }
  ]
});

export const mbdOpTreatment = pack({
  id: 'mbd-op-treatment-guide', title: 'Osteoporosis: Drugs, Duration and Side Effects', place: 'mbdOsteoporosis', updated: '2026-12-24',
  summary: 'The osteoporosis drugs as Apley lists them: bisphosphonates, denosumab, teriparatide, raloxifene, strontium; what calcium and vitamin D do and do not do; treatment length; atypical femoral fracture and jaw osteonecrosis',
  aliases: ['bisphosphonates', 'zoledronate', 'alendronate', 'denosumab', 'teriparatide', 'PTH analogue', 'raloxifene', 'SERM', 'strontium ranelate', 'romosozumab', 'atypical femoral fracture', 'osteonecrosis of the jaw', 'drug holiday', 'osteoporosis treatment duration', 'calcium and vitamin D supplements', 'HRT', 'calcitonin', 'denosumab rebound'],
  badges: ['Apley ch. 7'],
  basis: 'Apley & Solomon 10e ch. 7 (Clark, Tobias): treatment of osteoporosis (2018 text)',
  tagline: 'Oral bisphosphonates are first line. Denosumab works but wears off fast when stopped. Teriparatide builds bone. Calcium and vitamin D alone are not a treatment for fracture risk.',
  stats: [
    ['3 to 5 years', 'Usual length of treatment before review', 'info', 'Apley ch. 7: then reassess fracture risk.'],
    ['Every 6 months', 'Denosumab injection', 'op', 'Apley ch. 7.'],
    ['Once a year', 'Zoledronate into a vein', 'op', 'Apley ch. 7.']
  ],
  look: [
    ['Know the drug the patient is on, how long, and when it was last given.', 'Apley ch. 7: treatment lasts 3 to 5 years, then it is reviewed.'],
    ['New thigh or groin pain in a patient on antiresorptive treatment needs a femur X-ray.', 'Apley ch. 7 names atypical femoral fracture as a rare adverse event; the X-ray advice is our addition.']
  ],
  act: [
    ['Start with an oral bisphosphonate in postmenopausal women, unless there is a reason not to.', 'Apley ch. 7.'],
    ['Replace calcium and vitamin D when diet and sunlight are low.', 'Apley ch. 7.']
  ],
  flags: [
    ['Do not just stop denosumab. Bone turnover reverses quickly after stopping.', 'Apley ch. 7: “uniquely, it has quite a rapid off-set”.'],
    ['Atypical femoral fractures and osteonecrosis of the jaw are rare but real adverse events of bisphosphonates and denosumab.', 'Apley ch. 7.']
  ],
  numbers: ['Bisphosphonates, denosumab: reduce vertebral and hip fractures', 'Raloxifene: vertebral fractures only', 'HRT and calcitonin: no longer recommended'],
  key: [
    ['The goal of treatment is to cut the risk of the next fracture.', 'Apley ch. 7, treatment.'],
    ['Calcium and vitamin D are not treatments for fracture risk. Every trial of a fracture-prevention drug gave them to all participants.', 'Apley ch. 7.'],
    ['Teriparatide is anabolic. It has also been used outside its licence for the healing of nonunion and atypical femoral fractures.', 'Apley ch. 7.']
  ],
  glance: [
    cards('Drug groups', ['Pill', 'Bisphosphonate', 'First line, oral or yearly IV', 'ok'], ['Syringe', 'Denosumab', 'Every 6 months; stops fast', 'warn'], ['Activity', 'Teriparatide', 'Builds bone', 'op'], ['Bone', 'Raloxifene', 'Spine only; clot risk', 'info']),
    dodont(['Review treatment at 3 to 5 years', 'Plan what follows denosumab before the last dose', 'Check calcium and vitamin D intake'], ['Give calcium and vitamin D alone for fracture prevention', 'Use HRT or calcitonin to reduce fracture risk', 'Stop denosumab without a follow-on plan'])
  ],
  mistakes: [
    ['Prescribing only calcium and vitamin D after a hip fracture', 'They are not treatments to reduce fracture risk. The drug trials gave them to everyone as a base.', 'Add a fracture-risk drug as well when risk is high (Apley ch. 7).'],
    ['Stopping denosumab after a year or two with no follow-on', 'Bone turnover reverses rapidly after the last dose.', 'Plan the next step before stopping (Apley ch. 7).'],
    ['Ignoring thigh pain on a long-term bisphosphonate', 'Atypical femoral fracture is a rare adverse event of bisphosphonates and denosumab.', 'Image the femur if the pain is new (Apley ch. 7 names the risk).']
  ],
  from: 'Apley & Solomon 10e ch. 7, Clark E, Tobias J: Prevention and treatment of osteoporosis, pp. 138 to 140.',
  refs: REFS,
  verify: [
    'Apley ch. 7 was published in 2018. Romosozumab and abaloparatide are described as still in phase III trials. Newer guidance was not opened for this page, so recent approvals and the order of treatment are not stated here. Doses are not given.',
    'Apley ch. 7 gives no advice on stopping a bisphosphonate (“drug holiday”) other than that need for treatment is reviewed after 3 to 5 years.',
    'The advice to image the femur for new thigh pain is our addition from the book’s mention of atypical femoral fracture.',
    'The ACR, BHOF, NICE and endocrine society guidelines are on the plan but not yet opened.'
  ],
  parts: [
    { id: 'drugs', title: 'The drugs', blocks: [
      quickFig('mbd-fracture-incidence', 'Why treat: vertebral and hip fractures climb steeply after the menopause. Fracture incidence per 100 000 person-years by age.', APLEY_FIG('7.14', '137')),
      table('Drug by drug', ['Drug', 'How it works', 'Notes'], [
      ['Bisphosphonate (oral first line; zoledronate yearly IV)', 'Reduces osteoclast resorption and bone turnover', 'Fewer vertebral and hip fractures. GI upset most common. Rarely atypical femoral fracture and jaw osteonecrosis, mainly with IV forms'],
      ['Denosumab', 'Antibody to RANKL; every 6 months under the skin', 'Cuts hip and vertebral fractures. Rapid reversal on stopping. Atypical femoral fracture and jaw osteonecrosis possible'],
      ['Teriparatide, PTH 1-34', 'Anabolic; stimulates bone formation', 'Prevents fractures and steroid-induced osteoporosis'],
      ['Raloxifene (SERM)', 'Oestrogen-receptor modulator', 'Fewer vertebral fractures. Hot flushes; raises the risk of venous thrombosis'],
      ['Strontium ranelate', 'Raises formation, lowers resorption', 'Not for people with past VTE, ischaemic heart, peripheral artery or cerebrovascular disease']
    ], 'Our short form of Apley & Solomon 10e ch. 7, pp. 139 to 140.'),
      facts(
        ['Oral bisphosphonates are first-line medication to reduce fracture risk in postmenopausal women. They cut vertebral and hip fractures.', 'Apley ch. 7, bisphosphonates.'],
        ['Denosumab blocks RANKL and is given under the skin every 6 months. It reduces hip and vertebral fractures. When it is stopped, bone turnover reverses quickly.', 'Apley ch. 7, denosumab.'],
        ['Teriparatide (PTH 1-34) and similar PTH drugs given in small intermittent doses build bone more than they break it.', 'Apley ch. 7, parathyroid hormone.'],
        ['Raloxifene reduces vertebral fractures. Hot flushes are common and the risk of venous thrombosis rises.', 'Apley ch. 7, SERMs.'],
        ['HRT and calcitonin are no longer recommended to reduce fracture risk.', 'Apley ch. 7.']
      ),
      warn('Atypical femoral fractures and osteonecrosis of the jaw are rare adverse events of bisphosphonates and denosumab (Apley ch. 7).')
    ], more: [
      facts(
        ['Strontium ranelate is limited by its contraindications: current or past VTE, ischaemic heart disease, peripheral artery disease or cerebrovascular disease.', 'Apley ch. 7, strontium ranelate.'],
        ['Cathepsin K inhibition (odanacatib), sclerostin antibody (romosozumab) and abaloparatide were new or in trial at the time of the 2018 text.', 'Apley ch. 7, recent advances.']
      )
    ] },
    { id: 'plan', title: 'Plan, duration, follow-up', blocks: [
      facts(
        ['Adults over 50 with a low-energy fracture should have fracture risk assessed (for example with FRAX) as well as DXA. Those above local thresholds are offered a drug.', 'Apley ch. 7, prevention.'],
        ['Medication is usually advised for 3 to 5 years. Then the need is reconsidered by assessing fracture risk again.', 'Apley ch. 7, treatment.'],
        ['Everyone gets lifestyle advice: calcium and vitamin D rich diet, weight-bearing exercise, no smoking, little alcohol. Supplements fill any gap.', 'Apley ch. 7, prevention.']
      ),
      pearl('Treat to target is an idea the book calls increasing but not yet widespread (Apley ch. 7).')
    ], more: [
      facts(
        ['In men, treatment is much the same. Vitamin D and calcium matter. Bisphosphonates are the antiresorptive of choice. Low testosterone may need hormone treatment.', 'Apley ch. 7, osteoporosis in men.'],
        ['For steroid users at high risk, oral and intravenous bisphosphonates are licensed for preventing steroid-induced osteoporosis.', 'Apley ch. 7.'],
        ['Hormone loss: treat as postmenopausal osteoporosis. Young men with overt hypogonadism may need long-term testosterone.', 'Apley ch. 7.']
      ),
      link('/topic/mbd-op-risk-guide', 'Risk factors and fracture risk', 'The page before this one')
    ] }
  ]
});

export const mbdVertebralFracture = pack({
  id: 'mbd-vertebral-fracture-guide', title: 'Osteoporotic Vertebral Fracture: Grade, Pain and Treatment', place: 'mbdOsteoporosis', updated: '2026-12-24',
  summary: 'How to grade an osteoporotic vertebral fracture by height loss, why it is often missed, what to do for the pain, when vertebral augmentation is used, and what it predicts',
  aliases: ['vertebral compression fracture', 'osteoporotic vertebral fracture', 'wedge fracture', 'kyphoplasty', 'vertebroplasty', 'quantitative morphometry', 'dowager hump', 'height loss', 'thoracic kyphosis', 'silent vertebral fracture', 'VFA', 'spinal orthosis osteoporosis', 'mild moderate severe vertebral fracture'],
  badges: ['Apley ch. 7'],
  basis: 'Apley & Solomon 10e ch. 7 (Clark, Tobias): vertebral fractures in osteoporosis',
  tagline: 'Most vertebral fractures are silent. Moderate and severe ones predict a hip fracture. Painful ones need analgesia and walking first.',
  stats: [
    ['Under one third', 'Vertebral fractures that are diagnosed', 'warn', 'Apley ch. 7.'],
    ['Over 4 cm', 'Height loss in severe cases', 'op', 'Apley ch. 7.'],
    ['6 to 8 weeks', 'Pain this long may lead to vertebral augmentation', 'info', 'Apley ch. 7.']
  ],
  look: [
    ['Ask about height loss, a stoop and back pain. Measure height.', 'Apley ch. 7: height loss often exceeds 4 cm in severe cases.'],
    ['Look for a lateral spine X-ray or VFA with the DXA.', 'Apley ch. 7, DXA and VFA.']
  ],
  act: [
    ['Grade the fracture by height loss: mild 20 to 25%, moderate 25 to 40%, severe over 40%.', 'Apley ch. 7, X-rays.'],
    ['Treat pain, keep the patient walking, and add exercise and posture training as pain allows.', 'Apley ch. 7.']
  ],
  flags: [
    ['Moderate and severe fractures predict later hip fracture. Mild ones do not.', 'Apley ch. 7.'],
    ['Pain beyond 6 to 8 weeks with an extremely painful fracture is when augmentation is considered.', 'Apley ch. 7.']
  ],
  numbers: ['Mild 20 to 25% height loss', 'Moderate 25 to 40%', 'Severe over 40%'],
  key: [
    ['Older women with a vertebral fracture are at one of the highest risks of the next fracture.', 'Apley ch. 7.'],
    ['Mild anterior height loss is mostly degenerative, not osteoporotic.', 'Apley ch. 7.'],
    ['Spinal braces give support and pain relief. They do not correct the deformity.', 'Apley ch. 7.']
  ],
  glance: [
    sequence('From pain to plan', 'Painful fracture: analgesia and early walking', 'Physiotherapy: keep muscle tone; posture training later', 'Brace only for comfort', 'Pain beyond 6 to 8 weeks: consider kyphoplasty or vertebroplasty'),
    dodont(['Grade by percentage height loss', 'Add fracture-risk drug treatment', 'Encourage walking when pain allows'], ['Call mild wedging an osteoporotic fracture without care', 'Expect a brace to correct kyphosis', 'Miss the silent fracture on a chest film'])
  ],
  mistakes: [
    ['Missing the silent fracture', 'Less than a third of vertebral fractures are diagnosed, yet the risk of the next fracture is among the highest.', 'Look at the lateral spine on the DXA (VFA) or the chest and spine films (Apley ch. 7).'],
    ['Calling every height loss osteoporotic', 'Milder height loss and kyphosis are mostly degenerative.', 'Grade with percentage height reduction (Apley ch. 7).'],
    ['Using a brace to correct kyphosis', 'Orthoses give support and pain relief. They cannot be expected to correct structural deformity.', 'Use the brace for comfort only (Apley ch. 7).']
  ],
  from: 'Apley & Solomon 10e ch. 7, Clark E, Tobias J: X-rays, clinical features, management of fractures. Figures 7.15 and 7.16.',
  refs: REFS,
  verify: [
    'The grading is the book’s quantitative morphometry method. Apley ch. 7 does not name the Genant semi-quantitative grade, so it is not stated here.',
    'Apley ch. 7 gives no outcome data for kyphoplasty or vertebroplasty and no advice on which patients benefit. Only its brief statement is shown.',
    'The book’s clinical photograph of kyphosis (Figure 7.16) is not shown.'
  ],
  parts: [
    { id: 'grade', title: 'Grade it', blocks: [
      quickFig('mbd-vertebral-grading', 'A lateral spine film with the six-point morphometry outline: a severe fracture at T8 and a moderate fracture at T11.', APLEY_FIG('7.15', '138')),
      table('Height loss grade', ['Grade', 'Height reduction'], [['Mild', '20 to 25%'], ['Moderate', '25 to 40%'], ['Severe', 'Over 40%']], 'Apley & Solomon 10e ch. 7, p. 138.')
    ], more: [
      facts(
        ['Moderate and severe fractures predict later hip fracture. Mild fractures do not, probably because most mild anterior height loss is degenerative.', 'Apley ch. 7.'],
        ['Compression and wedging of the end plates is typical of severe postmenopausal osteoporosis.', 'Apley ch. 7.']
      )
    ] },
    { id: 'treat', title: 'Pain, movement and augmentation', blocks: [
      facts(
        ['Vertebral fractures can be painful and need analgesia.', 'Apley ch. 7, management.'],
        ['Physiotherapy first keeps muscle tone. If pain is controlled, encourage walking, then posture training.', 'Apley ch. 7.'],
        ['Spinal orthoses can support and relieve pain. They cannot correct the deformity.', 'Apley ch. 7.'],
        ['Kyphoplasty or vertebroplasty is occasionally used for extremely painful fractures that have given symptoms for more than 6 to 8 weeks.', 'Apley ch. 7.']
      ),
      link('/topic/mbd-op-treatment-guide', 'Osteoporosis drugs', 'Treatment of the bone, not only the fracture')
    ] },
    { id: 'augment', title: 'Balloon kyphoplasty and vertebroplasty: when and how', refs: ['eo-ch97-plana', 'apley10-ch23-pathological'], blocks: [
      quickFig('sp-ovf-flow', 'Flow chart for an osteoporotic vertebral fracture: conservative care for the first 6 weeks, balloon kyphoplasty if the listed signs are present.', EO_FIG(97, '3', '1561')),
      ifthen('Which one, and when', [
        ['Fracture under 6 weeks old, or the patient declines, or too unwell', 'Medicines and a brace. Radiographs every 2 to 3 weeks', 'Essential Orthopedics ch. 97, Fig. 3.'],
        ['Thoracic kyphosis over 15°, lumbar kyphosis over 10°, height loss over one-third of the next vertebra, increasing kyphosis, failed conservative care, or pain still present after 6 weeks', 'Balloon kyphoplasty', 'Essential Orthopedics ch. 97, Fig. 3.'],
        ['Osteonecrosis or pseudarthrosis (a cleft or gas sign)', 'Vertebroplasty is considered more suitable', 'Essential Orthopedics ch. 97.'],
        ['Man under 75 with a compression fracture, or any fracture in an unexpected setting', 'Treat as pathological until proved otherwise: look for metastasis or myeloma', 'Apley ch. 23, p. 748.']
      ]),
      quickFig('sp-ovf-plana-xr', 'Osteoporotic vertebra plana: a vertebra flattened almost to a plate (arrows).', EO_FIG(97, '2', '1560')),
      how(
        ['Mark the level', 'Prone. Mark under fluoroscopy. Two C-arms at right angles, or an O-arm, are needed.', 'Essential Orthopedics ch. 97.'],
        ['Puncture the pedicle', 'A 13-gauge needle through the pedicle region under C-arm control. In the lumbar spine a lateral pedicular approach is preferred; in the thoracic spine, transpedicular.', 'Essential Orthopedics ch. 97.'],
        ['Make a tract and place the balloons', 'Awl or introducer into the back of the vertebral body through each pedicle. Balloons are 15 mm in the upper thoracic and 20 mm in the lower thoracic and lumbar spine.', 'Essential Orthopedics ch. 97.'],
        ['Inflate and inject cement', 'Inflate with contrast to the maker’s limit (up to 400 psi). Remove the balloons and inject cement at low pressure through the same tract. Keep one balloon inflated while the other space is filled.', 'Essential Orthopedics ch. 97.']
      ),
      quickFig('sp-ovf-vertebroplasty', 'Vertebroplasty: collapsed first lumbar vertebra, needle placement in AP and lateral, cement injection and the final picture.', EO_FIG(97, '4A to I', '1561')),
      facts(
        ['Kyphoplasty restores height better and leaks cement less than vertebroplasty. Vertebroplasty gave more pain relief but more cement leaks and new fractures in a 2008 meta-analysis.', 'Essential Orthopedics ch. 97.'],
        ['Complications: cement leak, pulmonary embolism, stroke, rib and sternal fracture, collapse after deflation, late cement displacement, end-plate fracture, balloon rupture, cord damage.', 'Essential Orthopedics ch. 97.'],
        ['Apley is less sure: it says it is too early to recommend the procedure because long-term results are not known.', 'Apley ch. 18, p. 505.']
      ),
      warn('The two books disagree on indication. Essential Orthopedics gives clear criteria. Apley 10e advises caution. Check local guidance before offering it.')
    ] }
  ]
});
