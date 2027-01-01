import { EO_FIG } from '../courtesy';
import { drugPage, quickFig, cards, dodont, sequence } from './drug-kit';

/* ------------------------------------------------------------------ osteoporosis */
export const drugOsteoporosis = drugPage({
  id: 'drug-osteoporosis-guide', title: 'Osteoporosis Drugs: One Card for Each Drug', place: 'drugOsteoporosis',
  summary: 'Calcium and vitamin D, alendronate, zoledronate, denosumab, teriparatide, romosozumab, raloxifene and calcitonin: what each does, who gets it, what to watch for, and which doses the books print',
  aliases: ['osteoporosis drugs', 'calcium', 'vitamin D', 'alendronate', 'bisphosphonate', 'zoledronic acid', 'zoledronate', 'denosumab', 'prolia', 'teriparatide', 'forteo', 'romosozumab', 'evenity', 'raloxifene', 'calcitonin', 'anabolic', 'antiresorptive', 'ONJ', 'atypical femoral fracture', 'drug holiday', 'hip fracture secondary prevention'],
  badges: ['Essential Orthopedics ch. 3', 'Apley 10e ch. 7'],
  basis: 'Essential Orthopedics ch. 3 (metabolic bone disease); Apley 10e ch. 7 (osteoporosis treatment, CKD)',
  tagline: 'Most patients start with a bisphosphonate. Denosumab, teriparatide and others are chosen for the kidney, the stomach or the fracture risk. Every one needs calcium and vitamin D.',
  stats: [
    ['1,200\u20131,500 mg', 'Calcium per day after the menopause', 'info', 'Essential Orthopedics ch. 3: postmenopausal calcium intake. Others 1,000 to 1,200 mg.'],
    ['800 IU', 'Vitamin D per day', 'info', 'Essential Orthopedics ch. 3: vitamin D 800 IU daily with calcium.'],
    ['68%', 'Fewer vertebral fractures with denosumab in the FREEDOM trial', 'ok', 'Essential Orthopedics ch. 3: denosumab FREEDOM trial, 68% reduction in new vertebral fractures.']
  ],
  look: [
    ['Before a drug: kidney function, calcium and vitamin D level, and dental state. Ask about gullet disease.', 'Essential Orthopedics ch. 3: bisphosphonate cautions in CKD; achalasia contraindicated; osteonecrosis of the jaw; hypocalcaemia with denosumab.'],
    ['Check the fracture risk and the previous fractures to pick an antiresorptive or an anabolic.', 'Essential Orthopedics ch. 3: teriparatide for high-risk patients.']
  ],
  act: [
    ['Correct calcium and vitamin D before or with the first dose.', 'Essential Orthopedics ch. 3 and ch. 7 of Apley.'],
    ['Plan the length: treat for 3 to 5 years, then reassess.', 'Apley 10e ch. 7, pp. 139\u2013140.']
  ],
  flags: [
    ['Thigh or groin pain in a long-term bisphosphonate patient: think of an atypical femoral fracture.', 'Essential Orthopedics ch. 3: atypical femoral fracture, ASBMR major and minor features.'],
    ['Exposed jaw bone or tooth pain: osteonecrosis of the jaw.', 'Essential Orthopedics ch. 3: ONJ with bisphosphonate and denosumab.']
  ],
  numbers: ['Teriparatide 20 \u00b5g daily', 'Calcitonin salmon 200 IU daily with at least 1 g calcium and 400 IU vitamin D', 'Bisphosphonate: weekly alendronate, yearly zoledronate', 'Treat 3 to 5 years, then reassess'],
  key: [
    ['A bisphosphonate is the first-line drug in Apley, taken weekly by mouth or yearly by infusion.', 'Apley 10e ch. 7, pp. 139\u2013140; Essential Orthopedics ch. 3.'],
    ['Denosumab works fast but wears off fast: stopping it needs a plan.', 'Apley 10e pp. 139\u2013140: denosumab given 6-monthly with rapid offset.'],
    ['In kidney disease, IV zoledronate is to be avoided and denosumab needs a calcium check.', 'Apley 10e p. 153.']
  ],
  glance: [
    cards('Osteoporosis drugs by action', ['Shield', 'Calcium and vitamin D', 'Base for all', 'ok'], ['Pill', 'Bisphosphonates', 'Alendronate weekly, zoledronate yearly', 'info'], ['Activity', 'Denosumab', 'Six-monthly; fast offset', 'warn'], ['Zap', 'Teriparatide', 'Anabolic daily injection', 'info']),
    sequence('Starting treatment', 'Fracture risk', 'Kidney and calcium', 'Calcium and vitamin D', 'First drug', 'Review at 3 to 5 years'),
    dodont(['Take alendronate empty stomach, 250 mL water, upright 30 min', 'Check kidney before zoledronate', 'Plan the stop with denosumab'], ['Skip calcium and vitamin D', 'Give zoledronate in advanced CKD', 'Stop denosumab and do nothing'])
  ],
  mistakes: [
    ['Lying down after alendronate', 'The tablet can injure the gullet.', 'Empty stomach, 250 mL water, stay upright 30 minutes (Essential Orthopedics ch. 3).'],
    ['Stopping denosumab without a follow-on', 'The effect wears off quickly.', 'Plan the next drug before the last dose (Apley pp. 139\u2013140).'],
    ['Using IV zoledronate in a patient with poor kidneys', 'Apley advises avoiding it in CKD.', 'Check kidney function and see Apley p. 153.']
  ],
  from: 'Essential Orthopedics ch. 3; Apley 10e ch. 7.',
  refs: ['eo-ch3-metabolic', 'apley10-oa-drugs'],
  verify: [
    'Romosozumab and abaloparatide are only named in Apley as new drugs: the card gives no dose or rule.',
    'Raloxifene and calcitonin appear with side effects and a modest effect only; Apley says calcitonin and HRT are no longer recommended.',
    'No dose for alendronate or zoledronate in mg is printed in the pages used: the schedule (weekly, yearly) is.',
    'The existing live page on osteoporosis treatment holds the overall pathway; this page is the drug-by-drug card.'
  ],
  which: {
    head: ['Situation', 'Choice the books give', 'Care'],
    rows: [
      ['First-line, most patients', 'Bisphosphonate: alendronate weekly or zoledronate yearly (Essential Orthopedics ch. 3; Apley pp. 139\u2013140)', 'Gullet disease, CKD, jaw and thigh warning'],
      ['Cannot take or tolerate a bisphosphonate', 'Denosumab 6-monthly (Apley)', 'Hypocalcaemia, rapid offset'],
      ['Very high fracture risk', 'Teriparatide 20 \u00b5g daily (Essential Orthopedics ch. 3)', 'Intermittent anabolic'],
      ['Chronic kidney disease', 'Avoid IV zoledronate; denosumab with a calcium check at 1 to 2 weeks (Apley p. 153)', ''],
      ['Spinal fracture pain', 'Calcitonin has an analgesic effect in an acute vertebral fracture (Essential Orthopedics ch. 3)', 'Apley no longer recommends it for treatment']
    ],
    credit: 'Source: as named in each row.',
    fig: { quick: quickFig('drug-bisphosphonate-mechanism', 'How bisphosphonates work on the osteoclast and bone.', EO_FIG(3, '16', '84')) },
    note: []
  },
  drugs: [
    { name: 'Calcium and vitamin D', alias: ['calcium', 'vitamin D'],
      what: 'The base on which every osteoporosis drug rests.',
      use: 'All patients.',
      dose: 'Calcium 1,200 to 1,500 mg per day after the menopause and 1,000 to 1,200 mg in others; vitamin D 800 IU per day (Essential Orthopedics ch. 3).',
      mistake: 'Starting a bisphosphonate in a vitamin D-deficient patient.',
      src: 'Essential Orthopedics ch. 3, pp. 81\u201389.' },
    { name: 'Alendronate', alias: ['bisphosphonate'],
      what: 'An oral bisphosphonate that blocks the osteoclast.',
      use: 'First-line treatment.',
      avoid: 'Achalasia; poor kidney function.',
      watch: 'Gullet irritation, eye problems, atrial fibrillation, jaw osteonecrosis, atypical femoral fracture.',
      dose: 'Weekly schedule. Take on an empty stomach with 250 mL water and stay upright for 30 minutes. The mg dose is not printed in the pages used.',
      tell: 'Take it first thing, with water only, stay upright.',
      mistake: 'Taking it with breakfast.',
      src: 'Essential Orthopedics ch. 3, pp. 81\u201389; Apley 10e pp. 139\u2013140.' },
    { name: 'Zoledronate', alias: ['zoledronic acid'],
      what: 'An intravenous bisphosphonate, given yearly.',
      use: 'When oral drugs are not taken or tolerated. In Paget disease, a single 4 to 5 mg infusion (Apley).',
      avoid: 'Avoid in CKD (Apley p. 153).',
      dose: 'Yearly in osteoporosis; Paget 4 to 5 mg single infusion (Apley).',
      mistake: 'Not checking the kidney first.',
      src: 'Essential Orthopedics ch. 3; Apley 10e pp. 139\u2013140 and p. 153.' },
    { name: 'Denosumab', alias: ['prolia'],
      what: 'A monoclonal antibody against RANKL, which stops osteoclast formation.',
      use: 'When a bisphosphonate cannot be used; in CKD with calcium monitoring.',
      watch: 'Jaw osteonecrosis, low calcium, infections, atypical fracture; effect wears off quickly.',
      dose: 'Six-monthly (Apley). FREEDOM: 68% fewer new vertebral fractures.',
      mistake: 'Missing the next dose.',
      src: 'Essential Orthopedics ch. 3; Apley 10e pp. 139\u2013140 and p. 153.' },
    { name: 'Teriparatide', alias: ['forteo', 'PTH'],
      what: 'A parathyroid hormone fragment given daily as an anabolic.',
      use: 'High-risk patients.',
      dose: '20 \u00b5g daily (Essential Orthopedics ch. 3).',
      src: 'Essential Orthopedics ch. 3; Apley 10e p. 140.' },
    { name: 'Romosozumab',
      what: 'Named in Apley as a new anabolic drug. No other detail in the opened books.',
      src: 'Apley 10e p. 140 (mention only).' },
    { name: 'Raloxifene and calcitonin', alias: ['raloxifene', 'calcitonin'],
      what: 'Raloxifene is a selective oestrogen receptor modulator; calcitonin is a modest antiresorptive.',
      avoid: 'Raloxifene: hot flushes and venous thrombo-embolism. Calcitonin is no longer recommended for treatment (Apley).',
      dose: 'Calcitonin salmon 200 IU daily nasal or subcutaneous with at least 1 g calcium and 400 IU vitamin D; modest effect, analgesic in acute vertebral fracture (Essential Orthopedics ch. 3). Raloxifene dose not printed.',
      src: 'Essential Orthopedics ch. 3; Apley 10e pp. 139\u2013140.' }
  ],
  links: [
    ['/topic/mbd-op-treatment-guide', 'Osteoporosis treatment pathway', 'Live page'],
    ['/topic/mbd-op-risk-guide', 'Fracture risk'],
    ['/topic/mbd-calcium-vitd-guide', 'Calcium and vitamin D'],
    ['/topic/drug-which-guide', 'Which drug for which problem']
  ]
});

/* ------------------------------------------------------------------ rheumatology and gout */
export const drugRheum = drugPage({
  id: 'drug-rheum-gout-guide', title: 'Rheumatology and Gout Drugs: One Card for Each Drug', place: 'drugRheum',
  summary: 'Methotrexate, hydroxychloroquine, sulfasalazine, leflunomide, oral steroids, TNF inhibitors, tocilizumab, JAK inhibitors, colchicine, allopurinol and febuxostat: starting dose, monitoring and cautions from the opened books',
  aliases: ['methotrexate', 'DMARD', 'hydroxychloroquine', 'sulfasalazine', 'leflunomide', 'biologics', 'TNF inhibitor', 'etanercept', 'adalimumab', 'infliximab', 'tocilizumab', 'JAK inhibitor', 'tofacitinib', 'colchicine', 'allopurinol', 'febuxostat', 'gout drugs', 'uric acid lowering', 'rheumatoid arthritis drugs', 'prednisolone'],
  badges: ['Essential Orthopedics ch. 11', 'Apley 10e'],
  basis: 'Essential Orthopedics ch. 11 (RA drugs pp. 408\u2013411; gout pp. 457\u2013459); Apley 10e p. 86 (gout)',
  tagline: 'Methotrexate is the anchor drug in RA; biologics come after DMARD failure and a TB screen. In gout, treat the attack with an NSAID or colchicine and lower urate with allopurinol.',
  stats: [
    ['7.5 mg', 'Methotrexate starting dose, once a week', 'warn', 'Essential Orthopedics ch. 11: start 7.5 mg weekly, increase 2.5 mg every 4 weeks.'],
    ['< 6 mg/dL', 'Target uric acid on urate-lowering treatment', 'info', 'Essential Orthopedics ch. 11, gout pp. 457\u2013459.'],
    ['4 weeks', 'Wait this long after an attack before starting allopurinol', 'info', 'Apley 10e p. 86.']
  ],
  look: [
    ['Before a DMARD: blood count, liver tests, kidney function and G6PD for sulfasalazine.', 'Essential Orthopedics ch. 11: monthly blood count and liver tests; sulfasalazine G6PD.'],
    ['Before a biologic: screen for tuberculosis (skin test or IGRA).', 'Essential Orthopedics ch. 11, pp. 408\u2013411.']
  ],
  act: [
    ['Methotrexate is a weekly drug with folic acid: write the day.', 'Essential Orthopedics ch. 11: once weekly with folic acid; the books stress the weekly schedule.'],
    ['In an acute gout attack give an NSAID or colchicine early; start allopurinol later.', 'Apley 10e p. 86.']
  ],
  flags: [
    ['Allopurinol rash, fever or liver problem: stop and think of the hypersensitivity syndrome (HLA-B*58:01).', 'Essential Orthopedics ch. 11, gout.'],
    ['Colchicine has a low therapeutic index: stop at diarrhoea or vomiting.', 'Essential Orthopedics ch. 11.']
  ],
  numbers: ['Methotrexate start 7.5 mg weekly, rise 2.5 mg every 4 weeks, effective 20 to 30 mg', 'Sulfasalazine 500 mg twice a day to 1 g twice a day', 'Leflunomide load 80 to 100 mg then 20 mg', 'Allopurinol start 100 mg a day, raise every 4 weeks, up to 800 mg', 'Colchicine 0.5 or 0.6 mg hourly, maximum 10 doses'],
  key: [
    ['Methotrexate is the anchor DMARD of RA; hydroxychloroquine works slowly over 3 to 9 months.', 'Essential Orthopedics ch. 11, pp. 408\u2013411.'],
    ['Biologics: TNF inhibitors after DMARD failure with DAS28 of 5.1 or more, then another biologic.', 'Essential Orthopedics ch. 11, pp. 408\u2013411 and Fig. 19.'],
    ['Febuxostat is for kidney impairment or stones; allopurinol remains the choice in cardiac patients.', 'Essential Orthopedics ch. 11, gout pp. 457\u2013459.']
  ],
  glance: [
    cards('Rheumatology drugs', ['Pill', 'Methotrexate', 'Anchor DMARD, weekly', 'warn'], ['Hourglass', 'Hydroxychloroquine', 'Slow: 3 to 9 months', 'info'], ['Shield', 'Biologics', 'After DMARD failure; TB screen', 'warn'], ['Flame', 'Gout drugs', 'Treat attack, then lower urate', 'info']),
    sequence('RA drug path', 'Methotrexate', 'Add or switch DMARD', 'DAS28 and TB screen', 'TNF inhibitor', 'Other biologic'),
    dodont(['Give methotrexate weekly with folic acid', 'Screen for TB before a biologic', 'Check HLA risk and kidney for allopurinol'], ['Give methotrexate daily', 'Start allopurinol in the attack', 'Skip blood monitoring'])
  ],
  mistakes: [
    ['Methotrexate taken every day', 'A weekly drug taken daily is toxic.', 'Write the day of the week (Essential Orthopedics ch. 11).'],
    ['Starting allopurinol during an acute attack', 'Apley advises at least 4 weeks after the attack.', 'Cover with NSAID or low-dose colchicine first (Apley p. 86).'],
    ['Starting a biologic without a TB screen', 'Reactivation risk.', 'Test first (Essential Orthopedics ch. 11).']
  ],
  from: 'Essential Orthopedics ch. 11; Apley 10e p. 86.',
  refs: ['eo-ch11-joint-drugs', 'apley10-oa-drugs'],
  verify: [
    'JAK inhibitors appear only as a mechanism in Fig. 19; the books give no dose, indication rule or caution for them.',
    'Tocilizumab is named as a later biologic; no dose is printed.',
    'Oral steroid doses for RA are not printed in the pages used.',
    'The live RA and gout pages hold the full pathways.'
  ],
  which: {
    head: ['Situation', 'Choice the books give', 'Care'],
    rows: [
      ['New RA', 'Methotrexate 7.5 mg weekly, up to 20 to 30 mg; folic acid (Essential Orthopedics ch. 11)', 'Blood count and liver tests monthly for 3 months, then 2-monthly'],
      ['RA with slow response', 'Add hydroxychloroquine, sulfasalazine or leflunomide', 'Eye check; G6PD; liver'],
      ['DMARD failure, DAS28 \u2265 5.1', 'TNF inhibitor first, then another TNF inhibitor, abatacept, rituximab or tocilizumab', 'TB screen'],
      ['Acute gout', 'NSAID (indomethacin, naproxen, etoricoxib) or steroid, or colchicine early (Apley p. 86)', 'Kidney, stomach'],
      ['Gout prevention', 'Allopurinol from 100 mg; febuxostat in kidney impairment or stones; cover with NSAID or low-dose colchicine', 'Target urate < 6 mg/dL']
    ],
    credit: 'Source: as named in each row.',
    fig: { quick: quickFig('drug-ra-biologics', 'Mechanisms of biologic drugs in rheumatoid arthritis.', EO_FIG(11, '19', '411')) },
    note: []
  },
  drugs: [
    { name: 'Methotrexate',
      what: 'The anchor DMARD in rheumatoid arthritis.',
      use: 'First-line DMARD.',
      watch: 'Blood count and liver tests monthly for the first 3 months and then every 2 months.',
      dose: 'Start 7.5 mg once weekly, increase 2.5 mg every 4 weeks; 20 to 30 mg is more effective; folic acid with it (Essential Orthopedics ch. 11, pp. 408\u2013410).',
      mistake: 'Daily dosing.',
      src: 'Essential Orthopedics ch. 11, pp. 408\u2013410.' },
    { name: 'Hydroxychloroquine',
      what: 'A slow-acting DMARD.',
      watch: 'Eye toxicity; benefit takes 3 to 9 months.',
      dose: 'Not printed in the pages used.',
      src: 'Essential Orthopedics ch. 11, pp. 408\u2013411.' },
    { name: 'Sulfasalazine',
      what: 'A DMARD.',
      avoid: 'G6PD deficiency.',
      watch: 'Blood count monthly for 3 months.',
      dose: '500 mg twice daily, rising to 1 g twice daily (Essential Orthopedics ch. 11, pp. 408\u2013411).',
      src: 'Essential Orthopedics ch. 11, pp. 408\u2013411.' },
    { name: 'Leflunomide',
      what: 'A DMARD that takes 6 to 8 weeks to act.',
      watch: 'Diarrhoea and liver toxicity; cholestyramine washout after stopping.',
      dose: 'Load 80 to 100 mg, then 20 mg daily (Essential Orthopedics ch. 11, pp. 408\u2013411).',
      src: 'Essential Orthopedics ch. 11, pp. 408\u2013411.' },
    { name: 'Oral steroids',
      what: 'Named in the RA section as bridging or short-term anti-inflammatory therapy.',
      dose: 'Not printed in the pages used.',
      src: 'Essential Orthopedics ch. 11, RA section.' },
    { name: 'TNF inhibitors', alias: ['etanercept', 'adalimumab', 'infliximab'],
      what: 'Biologic drugs that block TNF, the first biologic choice after DMARD failure.',
      use: 'DAS28 of 5.1 or more after DMARDs.',
      avoid: 'Active tuberculosis: screen with a skin test or IGRA first.',
      dose: 'Not printed in the pages used.',
      src: 'Essential Orthopedics ch. 11, pp. 408\u2013411 and Fig. 19.' },
    { name: 'Tocilizumab',
      what: 'An interleukin-6 receptor biologic used after TNF inhibitors.',
      dose: 'Not printed in the pages used.',
      src: 'Essential Orthopedics ch. 11, pp. 408\u2013411.' },
    { name: 'JAK inhibitors', alias: ['tofacitinib'],
      what: 'Shown only as a mechanism in a figure; no opened book gives a rule for use.',
      src: 'Essential Orthopedics ch. 11, Fig. 19.' },
    { name: 'Colchicine',
      what: 'A drug for acute gout with a low therapeutic index.',
      use: 'Early in an acute attack, or at low dose to cover urate-lowering therapy.',
      watch: 'Diarrhoea and vomiting.',
      dose: '0.5 or 0.6 mg hourly until relief, gut upset or 10 doses (Essential Orthopedics ch. 11); 0.5 mg four times a day early (Apley p. 86).',
      src: 'Essential Orthopedics ch. 11, pp. 457\u2013459; Apley 10e p. 86.' },
    { name: 'Allopurinol',
      what: 'A urate-lowering drug.',
      use: 'Prevention of gout attacks. Start 4 or more weeks after an attack.',
      avoid: 'Hypersensitivity syndrome (HLA-B*58:01).',
      interacts: 'Azathioprine, 6-mercaptopurine and theophylline.',
      dose: 'Start 100 mg daily, raise every 4 weeks to a maximum of 800 mg; kidney: 200 mg if creatinine clearance 10 to 20, 100 mg if below 10. Target urate below 6 mg/dL.',
      mistake: 'Starting it in the attack.',
      src: 'Essential Orthopedics ch. 11, pp. 457\u2013459; Apley 10e p. 86.' },
    { name: 'Febuxostat',
      what: 'An alternative urate-lowering drug.',
      use: 'Kidney impairment or kidney stones.',
      avoid: 'Cardiac disease: allopurinol remains the choice.',
      dose: 'Not printed in the pages used.',
      src: 'Essential Orthopedics ch. 11, pp. 457\u2013459; Apley 10e p. 86.' }
  ],
  links: [
    ['/topic/mbd-ra-guide', 'Rheumatoid arthritis'],
    ['/topic/mbd-gout-guide', 'Gout'],
    ['/topic/mbd-periop-drugs-guide', 'Peri-operative drug plan'],
    ['/topic/drug-which-guide', 'Which drug for which problem']
  ]
});

/* ------------------------------------------------------------------ supplements */
export const drugSupp = drugPage({
  id: 'drug-supplements-guide', title: 'Tendon Healing and Supplements: What Has Evidence', place: 'drugSupp',
  summary: 'Glucosamine, chondroitin, collagen peptides, curcumin, boswellia, omega-3, vitamin C and protein: what the opened books say and where no book gives any evidence',
  aliases: ['glucosamine', 'chondroitin', 'collagen peptides', 'collagen supplement', 'curcumin', 'turmeric', 'boswellia', 'omega-3', 'fish oil', 'vitamin C', 'protein supplement', 'supplements for joints', 'nutraceutical', 'tendon healing', 'chondroprotective'],
  badges: ['Essential Orthopedics ch. 11', 'Apley 10e p. 101'],
  basis: 'Essential Orthopedics ch. 11 (OA drugs pp. 379\u2013381); Apley 10e p. 101',
  tagline: 'The books are cautious: glucosamine and chondroitin have mixed results, Apley does not recommend them, and several supplements are not covered at all.',
  stats: [
    ['Mixed', 'Glucosamine and chondroitin trials give mixed results', 'warn', 'Essential Orthopedics ch. 11, p. 380.'],
    ['Not recommended', 'Apley does not recommend glucosamine or chondroitin for OA', 'warn', 'Apley 10e p. 101.'],
    ['5 of 8', 'Collagen peptides, boswellia, omega-3, vitamin C and protein are not covered in any opened book', 'info', 'No opened book describes them.']
  ],
  look: [['Ask what the patient already takes. A supplement is a drug when it is taken for pain.', 'Essential Orthopedics ch. 11.']],
  act: [['Explain that "chondroprotective" is a misnomer: no supplement has been shown to protect cartilage.', 'Essential Orthopedics ch. 11, p. 380.']],
  flags: [['Do not delay a proven treatment for a supplement.', 'Apley 10e p. 101: topical NSAIDs and paracetamol are offered first; glucosamine and chondroitin are not recommended.']],
  numbers: ['No dose is printed for any supplement in the opened books'],
  key: [
    ['Glucosamine and chondroitin: "chondroprotective" is a misnomer; they may help more in higher grades.', 'Essential Orthopedics ch. 11, p. 380.'],
    ['Curcumin, devil\u2019s claw, ginger and avocado-soybean unsaponifiables are only listed in the OA drug section.', 'Essential Orthopedics ch. 11, pp. 380\u2013381.'],
    ['For the supplements that no book covers, say so plainly instead of guessing.', 'No opened book covers collagen peptides, boswellia, omega-3, vitamin C or protein as OA treatment.']
  ],
  glance: [
    cards('Supplements', ['Info', 'Glucosamine', 'Mixed evidence', 'warn'], ['Info', 'Chondroitin', 'Mixed evidence', 'warn'], ['Flame', 'Curcumin', 'Listed only', 'info'], ['Ban', 'The rest', 'No opened book', 'info']),
    sequence('When a patient asks', 'What are they taking?', 'What does the book say?', 'Be honest about the evidence', 'Keep the proven step'),
    dodont(['Say what is unproven', 'Keep exercise and weight loss', 'Check the formulary'], ['Promise cartilage repair', 'Replace a proven drug', 'Quote an unsourced dose'])
  ],
  mistakes: [
    ['Promising cartilage repair with glucosamine', '"Chondroprotective" is a misnomer.', 'Say benefit is uncertain (Essential Orthopedics ch. 11).'],
    ['Replacing paracetamol or a topical NSAID with a supplement', 'Apley offers the first two first.', 'Keep the proven step (Apley p. 101).'],
    ['Giving a dose for collagen or omega-3', 'No opened book prints one.', 'Say so.']
  ],
  from: 'Essential Orthopedics ch. 11; Apley 10e p. 101.',
  refs: ['eo-ch11-joint-drugs', 'apley10-oa-drugs'],
  verify: ['Collagen peptides, boswellia, omega-3, vitamin C and protein for tendon healing are not described in any opened book. Their cards say so.', 'Vitamin C appears in the CRPS drug table as an antioxidant only; no dose.'],
  which: {
    head: ['Supplement', 'What the books say', 'Care'],
    rows: [
      ['Glucosamine, chondroitin', 'Mixed results; better in higher grade; Apley does not recommend (Essential Orthopedics ch. 11 p. 380; Apley p. 101)', 'No dose printed'],
      ['Curcumin and herbal drugs', 'Listed with devil\u2019s claw, ginger, avocado-soybean unsaponifiables (Essential Orthopedics ch. 11)', 'Evidence not summarised'],
      ['Diacerein', 'Loose stools in 30% (Essential Orthopedics ch. 11)', ''],
      ['Collagen, boswellia, omega-3, vitamin C, protein', 'Not covered in the opened books', '']
    ],
    credit: 'Source: as named in each row.',
    fig: { quick: quickFig('drug-oa-algorithm', 'Algorithm for osteoarthritis management by Kellgren-Lawrence grade: where each drug and injection comes in.', EO_FIG(11, '6', '379')) },
    note: []
  },
  drugs: [
    { name: 'Glucosamine', what: 'A cartilage building-block supplement.', use: 'OA; results mixed.', avoid: 'Apley does not recommend it.', src: 'Essential Orthopedics ch. 11, p. 380; Apley 10e p. 101.' },
    { name: 'Chondroitin', what: 'A cartilage building-block supplement, often given with glucosamine.', use: 'OA; results mixed, better in higher grade.', avoid: 'Apley does not recommend it.', src: 'Essential Orthopedics ch. 11, p. 380; Apley 10e p. 101.' },
    { name: 'Collagen peptides', what: 'Not covered in any opened book.', src: 'No opened book.' },
    { name: 'Curcumin', what: 'A herbal compound listed with other OA remedies.', use: 'Listed in the OA drug section without a dose.', src: 'Essential Orthopedics ch. 11, pp. 380\u2013381.' },
    { name: 'Boswellia', what: 'Not covered in any opened book.', src: 'No opened book.' },
    { name: 'Omega-3', what: 'Not covered in any opened book.', src: 'No opened book.' },
    { name: 'Vitamin C and protein', what: 'Vitamin C appears only as an oral antioxidant in the CRPS drug table. Protein is not covered.', src: 'Essential Orthopedics ch. 17, Table 1 (CRPS).' },
    { name: 'What has no good evidence',
      what: 'In the books: doxycycline gave no pain relief in OA, and oral calcitonin and risedronate had no effect on OA symptoms. Diacerein loosened stools in 30%.',
      src: 'Essential Orthopedics ch. 11, pp. 380\u2013381.' }
  ],
  links: [
    ['/topic/knee-oa-nonoperative-guide', 'Knee OA non-operative care'],
    ['/topic/drug-nsaid-guide', 'Paracetamol and NSAIDs'],
    ['/topic/drug-which-guide', 'Which drug for which problem']
  ]
});
