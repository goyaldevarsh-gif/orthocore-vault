import { APLEY_FIG } from '../courtesy';
import { drugPage, quickFig, cards, dodont, sequence } from './drug-kit';

/* ------------------------------------------------------------------ finder */
export const drugWhich = drugPage({
  id: 'drug-which-guide', title: 'Which Drug for Which Problem: Finder', place: 'drugChoose',
  summary: 'Start from the problem, acute fracture pain, post-operative pain, OA flare, tendinopathy, nerve pain, gout flare, osteoporosis or RA, and go to the right drug page; links to the live pages for antibiotics, TXA, VTE drugs and cuff steroid',
  aliases: ['which drug', 'drug finder', 'which painkiller', 'what to prescribe', 'prescribing guide', 'drug for fracture pain', 'drug for OA flare', 'drug for gout', 'drug for neuropathic pain', 'drug for osteoporosis', 'drug for RA', 'drug library index'],
  badges: ['Finder', 'Links only'],
  basis: 'The drug pages of this library; each row names the page and the book behind it',
  tagline: 'Pick the problem, read the row, open the card. This page holds no doses: they sit on the cards, each with its source.',
  stats: [
    ['8', 'Common problems on this page', 'info', 'The eight rows of the finder table.'],
    ['4', 'Drug topics that live on older pages: antibiotics, TXA, VTE drugs and cuff steroid', 'ok', 'These are linked, not repeated.']
  ],
  look: [['Start from the problem and the patient: kidney, stomach, heart, liver, pregnancy, other tablets.', 'See the Drug Safety Checklist.']],
  act: [['Open the drug card and read use, avoid and dose together.', 'Each card names its source.']],
  flags: [['If a card says "not printed in the opened books", use the hospital formulary: the library will not guess.', 'Library rule.']],
  numbers: ['Doses sit on the cards, not here'],
  key: [
    ['Every row points to a card; the card holds the dose and the source.', 'Library design.'],
    ['Drugs covered by older pages are linked at the bottom, not repeated.', 'No-repeat rule.']
  ],
  glance: [
    cards('Where to go', ['Pill', 'Pain', 'NSAID, opioid, nerve-pain pages', 'info'], ['Shield', 'Bone', 'Osteoporosis page', 'info'], ['Flame', 'Joint', 'Rheumatology and gout page', 'info']),
    sequence('Using the finder', 'Name the problem', 'Open the row', 'Open the card', 'Run the safety checklist'),
    dodont(['Check the safety checklist', 'Read the source line'], ['Skip the interaction check', 'Quote a dose from this page'])
  ],
  mistakes: [
    ['Looking for a dose on this page', 'Doses live on the cards with sources.', 'Open the card.'],
    ['Skipping the safety checklist', 'Kidney, stomach and heart change the choice.', 'Run it before prescribing.'],
    ['Assuming a missing card is a safe drug', 'It means no opened book covers it.', 'Check the formulary.']
  ],
  from: 'The drug pages of this library.',
  refs: ['eo-ch114-pain', 'eo-ch11-joint-drugs', 'eo-ch3-metabolic'],
  verify: ['This page only routes. Each linked card carries its own source and its own gaps.'],
  which: {
    head: ['Problem', 'Start with', 'Open'],
    rows: [
      ['Acute fracture pain', 'Intravenous morphine titrated, with an antiemetic; paracetamol and nerve blocks after discussion with the surgeon', 'Opioids; casualty pain relief page'],
      ['Post-operative pain', 'Around-the-clock paracetamol and NSAID unless contraindicated, opioid-sparing; PCA for major surgery', 'Paracetamol and NSAIDs; Opioids'],
      ['OA flare', 'Paracetamol and topical NSAID first, oral NSAID, intra-articular steroid', 'NSAIDs; topical; injectables'],
      ['Tendinopathy', 'The books give no drug protocol; see the sports pages', 'Sports medicines page'],
      ['Neuropathic pain', 'Gabapentin or pregabalin, amitriptyline', 'Nerve-pain and muscle drugs'],
      ['Gout flare', 'NSAID, colchicine or steroid; urate-lowering later', 'Rheumatology and gout'],
      ['Osteoporosis', 'Calcium, vitamin D and a bisphosphonate', 'Osteoporosis drugs'],
      ['Rheumatoid arthritis', 'Methotrexate, then DMARD add-on, then biologic', 'Rheumatology and gout']
    ],
    credit: 'Source: the linked cards.',
    fig: { quick: quickFig('drug-who-ladder', 'The World Health Organization pain ladder: the frame behind the pain-drug pages.', APLEY_FIG('10.44', '275')) },
    note: []
  },
  drugs: [],
  links: [
    ['/topic/drug-nsaid-guide', 'Paracetamol and NSAIDs'],
    ['/topic/drug-opioid-guide', 'Opioids'],
    ['/topic/drug-neuro-muscle-guide', 'Nerve-pain and muscle drugs'],
    ['/topic/drug-topical-guide', 'Topical gels, patches and sprays'],
    ['/topic/drug-injectable-guide', 'Injectable drugs'],
    ['/topic/drug-osteoporosis-guide', 'Osteoporosis drugs'],
    ['/topic/drug-rheum-gout-guide', 'Rheumatology and gout drugs'],
    ['/topic/drug-supplements-guide', 'Tendon healing and supplements'],
    ['/topic/inf-antibiotics-guide', 'Antibiotics', 'Live infection page'],
    ['/topic/blood-management-guide', 'Tranexamic acid and blood management', 'Live page'],
    ['/topic/arthroplasty-vte-guide', 'VTE drugs after arthroplasty', 'Live page'],
    ['/topic/trauma-vte-fat-embolism-guide', 'VTE drugs in trauma', 'Live page'],
    ['/topic/sports-nsaid-medicines-guide', 'Sports medicines', 'Live page'],
    ['/topic/sports-inject-choose-guide', 'Choosing an injection', 'Live page']
  ]
});
