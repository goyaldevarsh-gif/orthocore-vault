import { APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, how, ifthen, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const A9 = (n: string, page: string) => APLEY_FIG(`9.${n}`, page);
const REFS = ['apley10-ch9-tumours', 'eo-ch5-bone-tumours'];
const AP = ['apley10-ch9-tumours'];

/* ---------------------------------------------------------------- 8. osteosarcoma */
export const oncOsteosarcoma = pack({
  id: 'onc-osteosarcoma-guide', title: 'Osteosarcoma', place: 'oncMalig', updated: '2026-12-31',
  summary: 'Commonest primary malignant bone tumour: the X-ray, work-up, neoadjuvant chemotherapy, wide resection, response by necrosis, and the rare variants (parosteal, periosteal, secondary)',
  aliases: ['osteosarcoma', 'osteogenic sarcoma', 'codman triangle', 'sunburst', 'sunray', 'parosteal osteosarcoma', 'periosteal osteosarcoma', 'telangiectatic osteosarcoma', 'paget sarcoma', 'neoadjuvant chemotherapy', 'tumour necrosis', 'distal femur sarcoma', 'knee pain child night', 'bone sarcoma child'],
  badges: ['Apley 10e ch. 9'],
  basis: 'Apley and Solomon 10e ch. 9 (Stevenson and Parry). Drugs are named only. No doses: no regimen table was opened',
  tagline: 'Metaphysis, young, mixed lytic and sclerotic, periosteal reaction. Stage, biopsy, neoadjuvant chemotherapy, wide resection, judge by necrosis.',
  stats: [
    ['Over 60%', '5-year survival after wide resection and chemotherapy (from about 50% in 1984)', 'ok', 'Apley ch. 9.'],
    ['Up to 15%', 'Lung metastases at presentation', 'warn', 'Apley ch. 9.'],
    ['Over 90%', 'Tumour necrosis needed to call it a good response', 'info', 'Apley ch. 9.']
  ],
  look: [
    ['Worsening pain and swelling in an adolescent, typically night pain, near the knee or shoulder. Pathological fracture is rare.', 'Apley ch. 9.'],
    ['X-ray: permeative, mixed lytic and blastic, Codman triangle, sunburst.', 'Apley ch. 9.']
  ],
  act: [
    ['Whole-bone MRI, bone scan, and chest CT, then a planned biopsy.', 'Apley ch. 9.'],
    ['Multi-agent neoadjuvant chemotherapy for 8 to 12 weeks, re-stage, then wide resection and reconstruction.', 'Apley ch. 9.']
  ],
  flags: [
    ['Biopsy comes before treatment but after imaging. The tract must be removable at the definitive operation.', 'Apley ch. 9.'],
    ['Fluid-fluid levels with solid parts: telangiectatic osteosarcoma, not an aneurysmal bone cyst.', 'Apley ch. 9.']
  ],
  numbers: ['Peaks at 10 to 14 years and again in the seventh decade', 'About 80% extra-compartmental at presentation', 'Limb salvage possible in about 90%'],
  key: [
    ['It is metaphyseal, where growth is fastest: distal femur, proximal tibia, proximal humerus.', 'Apley ch. 9.'],
    ['ALP and LDH may be raised. They are aids, not the diagnosis.', 'Apley ch. 9.'],
    ['Response is judged on the resected specimen: at least 30 microscope fields are examined, and 90% necrosis or more is a good response.', 'Apley ch. 9.'],
    ['Poor response means chemotherapy is changed after surgery.', 'Apley ch. 9.']
  ],
  glance: [
    sequence('Osteosarcoma pathway', 'X-ray and whole-bone MRI', 'Bone scan and chest CT', 'Planned biopsy', 'Neoadjuvant chemotherapy 8 to 12 weeks', 'Re-stage', 'Wide resection and reconstruction', 'Necrosis grading, then adjuvant chemotherapy'),
    cards('Variants', ['Bone', 'Parosteal', 'Low grade, surface, posterior distal femur, over 90% survival', 'ok'], ['Bone', 'Periosteal', 'Intermediate grade, diaphysis, chemotherapy and wide excision', 'warn'], ['Bone', 'Secondary', 'Paget, radiation, after 40. Poor outlook', 'danger'])
  ],
  mistakes: [
    ['Biopsy before MRI and staging', 'A badly placed tract can make limb salvage impossible (Apley ch. 9).', 'Plan it with the surgeon who will operate. Remove the tract at definitive surgery.'],
    ['Taking a fluid-level lesion for an aneurysmal bone cyst', 'Telangiectatic osteosarcoma is purely lytic with fluid-fluid levels, nodular and solid parts, and may fracture in 25% (Apley ch. 9).', 'Biopsy the solid parts.'],
    ['Resecting before chemotherapy response is known', 'Neoadjuvant therapy shrinks the tumour and tells you how it behaves (Apley ch. 9).', 'Start chemotherapy right after diagnosis, re-stage, then resect.']
  ],
  from: 'Apley and Solomon 10e ch. 9.',
  refs: REFS,
  verify: [
    'Read in full: Apley ch. 9 osteosarcoma, variants and neoadjuvant therapy. Drugs are only named. No doses or cycles were opened.',
    'Essential Orthopedics (Huvos grading, p. 177) uses grades 1 to 4 with grade 4 as optimal response. Apley states 90% necrosis as the cut-off.'
  ],
  parts: [
    { id: 'pic', title: 'Picture and work-up', refs: AP, blocks: [
      quickFig('onc-fig-9-25-osteosarcoma', 'Osteosarcoma of the distal femur: mixed lytic and blastic with a Codman triangle and sunray spicules (a,b); the tumour erupting into the soft tissue on MRI (c,d); response to neoadjuvant chemotherapy and distal femoral endoprosthesis (e to j).', A9('25', '207')),
      facts(
        ['Bimodal: adolescence (10 to 14 years) and again in the seventh decade, where it is secondary to Paget disease, previous irradiation, bone infarct or fibrous dysplasia.', 'Apley ch. 9.'],
        ['Associations: Li-Fraumeni, hereditary retinoblastoma, Rothmund-Thomson.', 'Apley ch. 9.'],
        ['Bone scan is intensely hot and may show skip lesions. Chest CT is mandatory.', 'Apley ch. 9.']
      )
    ] },
    { id: 'treat', title: 'Treatment in order', refs: AP, blocks: [
      how(
        ['Stage', 'MRI of the whole bone, bone scan, chest CT. Then a planned biopsy.', 'Apley ch. 9.'],
        ['Neoadjuvant chemotherapy', '8 to 12 weeks right after diagnosis. First-line agents: doxorubicin, cisplatin, ifosfamide and methotrexate.', 'Apley ch. 9; no doses given here.'],
        ['Re-stage', 'Resectable and no skip lesions: go to surgery.', 'Apley ch. 9.'],
        ['Wide resection and reconstruction', 'Limb salvage is preferred. Amputation only if safe margins would be compromised.', 'Apley ch. 9.'],
        ['Judge response', 'Necrosis in at least 30 fields. Good response (90% or more): continue for another 6 to 12 months. Poor response: change regimen.', 'Apley ch. 9.'],
        ['Lung metastases', 'Small peripheral ones can be resected with a wedge of lung.', 'Apley ch. 9.']
      ),
      link('/topic/onc-limb-salvage-guide', 'Limb salvage and reconstruction'),
      link('/topic/onc-biopsy-guide', 'How to biopsy')
    ] },
    { id: 'variants', title: 'Rare variants', refs: AP, blocks: [
      quickFig('onc-fig-9-26-parosteal', 'Parosteal osteosarcoma in a 12-year-old: a bone-forming surface lesion behind the knee merging with the cortex (a) and its extent on MRI with medullary involvement (b).', A9('26', '209')),
      facts(
        ['Telangiectatic: purely lytic, fluid levels, fracture in 25%. Treated like conventional osteosarcoma.', 'Apley ch. 9.'],
        ['Small-cell: round blue cells. Needs an Ewing-like regimen and has a slightly worse outlook.', 'Apley ch. 9.'],
        ['Parosteal: low grade, broad-based dense mass on the posterior distal femur. 15% dedifferentiate. Wide excision, chemotherapy not established. Over 90% survival at 5 years.', 'Apley ch. 9.'],
        ['Periosteal: intermediate grade, diaphysis of femur or tibia, second decade. Chemotherapy and wide excision. 89% at 5 years.', 'Apley ch. 9.'],
        ['Secondary (Paget, radiation): after 40. Elderly tolerate chemotherapy badly. Paget sarcoma median survival 9 months.', 'Apley ch. 9.']
      )
    ] },
    { id: 'which', title: 'Which one, and when', refs: AP, blocks: [
      ifthen('Which one, and when', [
        ['Metaphyseal lesion in a teenager, mixed lytic and sclerotic with periosteal reaction', 'Treat as osteosarcoma until biopsy says otherwise.', 'Apley ch. 9.'],
        ['Dense surface lesion on the posterior distal femur', 'Parosteal. MRI for medullary involvement, wide excision.', 'Apley ch. 9.'],
        ['Lytic lesion with fluid levels and solid parts', 'Biopsy for telangiectatic osteosarcoma.', 'Apley ch. 9.'],
        ['Older patient with new pain in pagetic bone', 'Secondary osteosarcoma. Staging and a team decision.', 'Apley ch. 9.'],
        ['Necrosis 90% or more', 'Continue the same chemotherapy.', 'Apley ch. 9.'],
        ['Necrosis under 90%', 'Change the regimen.', 'Apley ch. 9.']
      ], 'Apley 10e ch. 9.')
    ] }
  ]
});

/* ---------------------------------------------------------------- 9. Ewing */
export const oncEwing = pack({
  id: 'onc-ewing-guide', title: "Ewing's Sarcoma", place: 'oncMalig', updated: '2026-12-31',
  summary: "Diaphyseal or pelvic round-cell tumour of the young: onion-skin X-ray, infection look-alike, translocation, chemotherapy first, surgery or radiotherapy for local control",
  aliases: ['ewing', 'ewing sarcoma', 'ewings sarcoma', 'onion skin', 'small round blue cell', 'EWSR1', 'FLI1', 'PNET', 'pelvic sarcoma child', 'diaphysis tumour child', 'fever and bone pain child', 'round cell tumour'],
  badges: ['Apley 10e ch. 9'],
  basis: 'Apley and Solomon 10e ch. 9. Drugs are named only. No doses or radiotherapy dose were opened',
  tagline: 'A child with bone pain, fever and a raised ESR may have Ewing sarcoma, not osteomyelitis. Chemotherapy first, then control the local disease.',
  stats: [
    ['10 to 20 years', 'Typical age, boys more than girls', 'info', 'Apley ch. 9.'],
    ['Up to 20%', 'Metastases at presentation (lung, bone, rarely nodes)', 'warn', 'Apley ch. 9.'],
    ['Over 60%', '5-year survival for appendicular tumours', 'ok', 'Apley ch. 9.']
  ],
  look: [
    ['Pain first, then a swelling, with low fever. ESR and white count may be raised and haemoglobin low.', 'Apley ch. 9.'],
    ['X-ray: permeative lysis, lamellar “onion-skin” periosteal reaction, large soft-tissue mass.', 'Apley ch. 9.']
  ],
  act: [
    ['MRI of the whole bone, bone scan and chest CT. Biopsy for histology and the translocation.', 'Apley ch. 9.'],
    ['Neoadjuvant chemotherapy for nearly everyone, then local control by surgery, radiotherapy or both.', 'Apley ch. 9.']
  ],
  flags: [
    ['It can look like osteomyelitis or eosinophilic granuloma. Biopsy and culture.', 'Apley ch. 9.'],
    ['Bone marrow involvement is unique to Ewing sarcoma and carries a worse outlook.', 'Apley ch. 9.']
  ],
  numbers: ['t(11;22) EWSR1-FLI1 in about 90%', 'Pelvis is the commonest site overall', 'Local recurrence about 9% after local control'],
  key: [
    ['The pelvis accounts for most cases overall. Among long bones the femur is the commonest, then tibia, humerus, fibula.', 'Apley ch. 9.'],
    ['Almost all patients have micrometastases, so every patient needs chemotherapy even when imaging shows only local disease.', 'Apley ch. 9.'],
    ['All tissue that was involved at the start must be sterilised by surgery or radiotherapy, however well the chemotherapy has worked.', 'Apley ch. 9.'],
    ['Better outlook: young age, distal limb, small volume, normal ESR, high necrosis.', 'Apley ch. 9.']
  ],
  glance: [
    sequence('Ewing pathway', 'X-ray, whole-bone MRI', 'Bone scan, chest CT, marrow check', 'Biopsy with translocation test', 'Neoadjuvant chemotherapy', 'Local control: surgery and or radiotherapy', 'Adjuvant chemotherapy'),
    dodont(['Suspect Ewing in a child with a “bone infection” that does not behave', 'Biopsy and culture together', 'Plan local control early'], ['Operate before staging', 'Skip chemotherapy because imaging is localised', 'Rely on radiotherapy alone if resection is possible'])
  ],
  mistakes: [
    ['Treating it as osteomyelitis', 'Fever, raised ESR and an onion-skin reaction fit both (Apley ch. 9).', 'Biopsy with culture. Do not drain or curette before staging.'],
    ['Calling a large pelvic mass a haematoma', 'Pelvic tumours may show no mass early and then present large (Apley ch. 9).', 'MRI of any unexplained pelvic or hip pain in a young patient.'],
    ['Thinking a good chemotherapy response removes the need for local control', 'The main principle is that all initially involved tissue is sterilised (Apley ch. 9).', 'Plan surgery, radiotherapy or both.']
  ],
  from: 'Apley and Solomon 10e ch. 9.',
  refs: AP,
  verify: [
    'Read in full: Apley ch. 9 Ewing sarcoma and neoadjuvant therapy sections. Agents only: vincristine, doxorubicin and cyclophosphamide alternating with ifosfamide and etoposide. No doses or radiotherapy dose.'
  ],
  parts: [
    { id: 'pic', title: 'Picture and work-up', refs: AP, blocks: [
      quickFig('onc-fig-9-29-ewing', 'Ewing sarcoma of the humerus, fibula and femoral diaphysis (a to g), and of the ilium in a 14-year-old girl (h to n): destructive lesion, large soft-tissue mass on MRI, response to chemotherapy and proton radiotherapy.', A9('29', '215')),
      facts(
        ['Composed of small, round blue cells with large nuclei and little cytoplasm. No bone or cartilage matrix.', 'Apley ch. 9.'],
        ['The translocation can be supported by a split FISH signal.', 'Apley ch. 9.'],
        ['In an older patient a subtle bone change with a big soft-tissue mass can be primary bone lymphoma.', 'Apley ch. 9.']
      )
    ] },
    { id: 'treat', title: 'Treatment in order', refs: AP, blocks: [
      how(
        ['Stage', 'MRI, bone scan, chest CT. Bone marrow involvement matters.', 'Apley ch. 9.'],
        ['Biopsy', 'Histology, translocation or FISH, and culture.', 'Apley ch. 9.'],
        ['Neoadjuvant chemotherapy', 'Vincristine, doxorubicin and cyclophosphamide alternating with ifosfamide and etoposide. Often shrinks the tumour dramatically.', 'Apley ch. 9; no doses given here.'],
        ['Local control', 'Surgical resection whenever possible. Radiotherapy for poor margins, or in place of surgery if the tumour cannot be resected or when metastases appear during chemotherapy.', 'Apley ch. 9.'],
        ['Adjuvant treatment and follow-up', 'Continue chemotherapy, and watch the chest and the local site.', 'Apley ch. 9.']
      ),
      link('/topic/onc-adjuvant-followup-guide', 'Chemotherapy, radiotherapy and follow-up basics')
    ] },
    { id: 'which', title: 'Which one, and when', refs: AP, blocks: [
      ifthen('Which one, and when', [
        ['Resectable limb tumour with good response', 'Wide resection, with radiotherapy only if margins are poor.', 'Apley ch. 9.'],
        ['Pelvic tumour that cannot be cleared', 'Definitive radiotherapy, accepting worse overall survival to spare surgical morbidity.', 'Apley ch. 9.'],
        ['Metastases appear during chemotherapy', 'Radiotherapy for the primary, to spare surgery.', 'Apley ch. 9.'],
        ['Child with “osteomyelitis” and an onion-skin reaction', 'Biopsy with culture and a Ewing translocation test.', 'Apley ch. 9.']
      ], 'Apley 10e ch. 9.')
    ] }
  ]
});

/* ---------------------------------------------------------------- 10. chondrosarcoma and chordoma */
export const oncChondrosarcomaChordoma = pack({
  id: 'onc-chondrosarcoma-chordoma-guide', title: 'Chondrosarcoma and Chordoma', place: 'oncMalig', updated: '2026-12-31',
  summary: 'The cartilage and notochordal tumours that do not respond to chemotherapy: grade, central against peripheral, dedifferentiated forms, and sacral chordoma',
  aliases: ['chondrosarcoma', 'chordoma', 'sacral chordoma', 'atypical cartilaginous tumour', 'ACT', 'dedifferentiated chondrosarcoma', 'clear cell chondrosarcoma', 'mesenchymal chondrosarcoma', 'periosteal chondrosarcoma', 'secondary chondrosarcoma', 'popcorn calcification', 'IDH mutation', 'coccydynia sacral mass', 'cartilage cap'],
  badges: ['Apley 10e ch. 9'],
  basis: 'Apley and Solomon 10e ch. 9',
  tagline: 'Resistant to chemotherapy and radiotherapy: the only cure is surgery with the right margin. Know the grade before you operate.',
  stats: [
    ['90 to 100%', 'Low-grade 5-year survival. Grade II about 60%, grade III 30 to 40%', 'info', 'Apley ch. 9.'],
    ['7 to 24%', 'Dedifferentiated chondrosarcoma 5-year survival', 'danger', 'Apley ch. 9.'],
    ['82%', 'Chordoma 5-year survival, with local recurrence of 56%', 'warn', 'Apley ch. 9.']
  ],
  look: [
    ['Chondrosarcoma: deep pain or slowly growing mass, age 40 to 70. Large lytic lesion, narrow transition, popcorn calcification, endosteal scalloping.', 'Apley ch. 9.'],
    ['Sacral chordoma: dull pain for years, worse sitting, saddle numbness or bladder and bowel change in 70%.', 'Apley ch. 9.']
  ],
  act: [
    ['MRI of the whole bone, chest CT and bone scan before biopsy.', 'Apley ch. 9.'],
    ['Surgery with a wide margin. Chemotherapy and radiotherapy are not routine.', 'Apley ch. 9.']
  ],
  flags: [
    ['A high-grade tumour needs a wide margin. A low-grade one may be curetted by some surgeons, at the price of recurrence.', 'Apley ch. 9.'],
    ['Pain, growth or a thick cap after skeletal maturity in an osteochondroma.', 'Apley ch. 9.']
  ],
  numbers: ['MRI features of high grade: expansion, periostitis, soft-tissue mass, length (mean 11.8 cm against 5.5 cm)', 'Over 60% have IDH1 or IDH2 mutation', 'Cap over 1.5 cm on MRI suggests malignant change'],
  key: [
    ['Chondrosarcoma is the second commonest primary malignant bone tumour. About 85% are central.', 'Apley ch. 9.'],
    ['Grade I (atypical cartilaginous tumour) is locally aggressive with a low risk of metastasis. Grade II and III behave like sarcomas.', 'Apley ch. 9.'],
    ['Dedifferentiated forms (10 to 15% of central tumours) have a high-grade sarcoma next to a low-grade cartilage tumour. Chemotherapy and radiotherapy do not improve survival.', 'Apley ch. 9.'],
    ['Chordoma arises from notochordal remnants. It is slow, and surgical margin predicts recurrence and survival.', 'Apley ch. 9.']
  ],
  glance: [
    cards('Chondrosarcoma types', ['Bone', 'Central', 'Medullary, popcorn calcification. 85%', 'warn'], ['Bone', 'Peripheral (secondary)', 'From an osteochondroma cap. Cap over 1.5 cm', 'warn'], ['Bone', 'Dedifferentiated', 'Worst outlook. Wide resection only', 'danger']),
    dodont(['Grade it with MRI and biopsy', 'Plan a wide margin for high grade', 'Watch for late metastases in clear cell'], ['Give chemotherapy for conventional disease', 'Biopsy the sacrum through the posterior skin without a plan', 'Intralesionally excise a high-grade tumour'])
  ],
  mistakes: [
    ['Curetting a high-grade chondrosarcoma as if it were an enchondroma', 'Only wide margins are oncologically acceptable (Apley ch. 9).', 'Grade first; resect widely.'],
    ['Missing the pelvic tumour', 'Pelvic chondrosarcomas grow silently and extend into soft tissue (Apley ch. 9).', 'MRI for deep hip or groin pain in older patients.'],
    ['Treating sacral coccydynia with injections', 'A sacral chordoma presents years before diagnosis with coccydynia and neurology (Apley ch. 9).', 'MRI of the sacrum if pain is persistent or neurological.']
  ],
  from: 'Apley and Solomon 10e ch. 9.',
  refs: AP,
  verify: [
    'Read in full: Apley ch. 9 chondrosarcoma, chordoma and adamantinoma. Chemotherapy is stated to be of no proven benefit except possibly dedifferentiated and mesenchymal types (“may be contemplated”).',
    'Cartilage cap threshold in Apley ch. 9 is 1.5 cm (ch. 8: 2 cm). Both shown as suspicious, never a single cut-off.'
  ],
  parts: [
    { id: 'chondro', title: 'Chondrosarcoma', refs: AP, blocks: [
      quickFig('onc-fig-9-27-chondrosarcoma', 'Central chondrosarcoma of the distal femur: an 8.5 cm chondroid lesion unchanged over 12 months, with endosteal scalloping on MRI and pain (a,b); a destructive proximal femoral lesion in a 76-year-old (c,d); and a periacetabular lesion treated by resection with an ice-cream cone prosthesis (f to h).', A9('27', '211')),
      facts(
        ['MRI separates high from low grade. Expansion, periostitis, soft-tissue mass and tumour length together give a diagnostic accuracy of 96%.', 'Apley ch. 9.'],
        ['Staging: X-ray and MRI of the whole bone before biopsy, bone scan and chest CT.', 'Apley ch. 9.'],
        ['Survival by grade: low 90 to 100%, grade II about 60%, grade III 30 to 40%.', 'Apley ch. 9.'],
        ['Femoral pathological fracture is a bad sign in low-grade disease.', 'Apley ch. 9.'],
        ['Periosteal: surface, grade I to II, recurrence up to 29%. Clear cell: 2%, epiphyseal, low grade, late metastases. Mesenchymal: highly malignant, median age 30, 5-year survival about 50%, chemotherapy considered.', 'Apley ch. 9.']
      )
    ], more: [
      quickFig('onc-fig-9-28-osteochondroma-cs', 'A long-standing proximal femoral osteochondroma with a 3.5 cm cartilage cap on MRI (a), a calcified cap on 3D CT (b), resected and reconstructed with an endoprosthesis (c). Low-grade chondrosarcoma.', A9('28', '213'))
    ] },
    { id: 'chordoma', title: 'Chordoma', refs: AP, blocks: [
      quickFig('onc-fig-9-32-chordoma', 'Sacral chordoma on X-ray and MRI (a,b) with resection that needed bowel work (c), and a lumbar chordoma treated by en bloc resection (d,e).', A9('32', '219')),
      facts(
        ['Sacrum more than occiput or vertebrae. Mean age 60, men more than women.', 'Apley ch. 9.'],
        ['Dull sacral pain for years. Saddle anaesthesia, bladder or bowel change in 70%.', 'Apley ch. 9.'],
        ['X-ray: ill-defined osteolysis with calcification. MRI shows the level and relation to rectum and roots.', 'Apley ch. 9.'],
        ['Wide excision, possibly front and back, with faecal diversion and a flap. The level of root sacrifice sets bowel and bladder function. Proton or carbon-ion therapy for high sacral tumours.', 'Apley ch. 9.'],
        ['Local recurrence 56%, 5-year survival 82%, late lung metastases up to 9%.', 'Apley ch. 9.']
      )
    ] },
    { id: 'which', title: 'Which one, and when', refs: AP, blocks: [
      ifthen('Which one, and when', [
        ['Central cartilage lesion, painless, stable', 'Watch with serial films. See the benign cartilage page.', 'Apley ch. 9.'],
        ['Central cartilage lesion with pain, scalloping or soft-tissue mass', 'Treat as chondrosarcoma: staging, biopsy, wide resection.', 'Apley ch. 9.'],
        ['Osteochondroma that is growing or has a thick cap', 'MRI of the cap and excision.', 'Apley ch. 9.'],
        ['High-grade or dedifferentiated tumour', 'Wide resection only. Chemotherapy is not proven.', 'Apley ch. 9.'],
        ['Sacral mass with long-standing coccydynia', 'MRI. Plan a wide resection, or proton therapy if high.', 'Apley ch. 9.']
      ], 'Apley 10e ch. 9.'),
      link('/topic/onc-benign-forming-guide', 'Benign cartilage tumours')
    ] }
  ]
});

/* ---------------------------------------------------------------- 11. myeloma, lymphoma, plasmacytoma */
export const oncMyelomaLymphoma = pack({
  id: 'onc-myeloma-lymphoma-guide', title: 'Myeloma, Lymphoma and Plasmacytoma of Bone', place: 'oncMalig', updated: '2026-12-31',
  summary: 'The marrow tumours of the older patient: punched-out lesions, the investigations that make the diagnosis, and the surgeon’s supporting role',
  aliases: ['multiple myeloma', 'myeloma', 'plasmacytoma', 'solitary plasmacytoma', 'lymphoma of bone', 'primary lymphoma of bone', 'pepper pot skull', 'punched out lesions', 'serum electrophoresis', 'paraprotein', 'bence jones', 'MGUS', 'skeletal survey', 'pathological fracture myeloma'],
  badges: ['Apley 10e ch. 9'],
  basis: 'Apley and Solomon 10e ch. 9. Drug classes named only. No doses',
  tagline: 'An older patient with bone pain, anaemia or a punched-out lesion needs protein electrophoresis, not just a biopsy. The surgeon stabilises and relieves.',
  stats: [
    ['70 years', 'Median age at diagnosis of myeloma', 'info', 'Apley ch. 9.'],
    ['About 40%', 'Pathological fractures in myeloma', 'warn', 'Apley ch. 9.'],
    ['35%', 'Myeloma 5-year survival (17% at 10 years)', 'info', 'Apley ch. 9.']
  ],
  look: [
    ['Myeloma: bone pain, fractures, anaemia, hypercalcaemia, renal failure. X-ray: punched-out lesions, pepper-pot skull.', 'Apley ch. 9.'],
    ['Primary bone lymphoma: a permeative lytic lesion eroding the cortex with a soft-tissue mass and no periosteal reaction.', 'Apley ch. 9.']
  ],
  act: [
    ['Serum or urine electrophoresis, haemoglobin, ESR, creatinine, calcium and a marrow biopsy.', 'Apley ch. 9.'],
    ['Surgery supports: decompress or stabilise spinal instability, fix impending fractures, relieve pain.', 'Apley ch. 9.']
  ],
  flags: [
    ['Bone scan understates myeloma because it relies on osteoblastic activity.', 'Apley ch. 9.'],
    ['Lymphoma of bone mimics Ewing sarcoma in the old: subtle bone change, big soft-tissue mass.', 'Apley ch. 9.']
  ],
  numbers: ['Lymphoma 5-year survival 81% for primary bone, 44% when bone is part of systemic disease', 'Mean age of primary bone lymphoma 45 years'],
  key: [
    ['Myeloma arises from plasma cells, de novo or from MGUS. Diagnosis needs paraprotein, marrow biopsy and end-organ or bone damage.', 'Apley ch. 9.'],
    ['It acts on bone in three ways: focal lysis, generalised osteopenia and raised turnover through the RANKL pathway.', 'Apley ch. 9.'],
    ['Treatment is medical: alkylating chemotherapy, a steroid and an immunomodulator, with stem-cell transplant up to 65 years. Bisphosphonates in all symptomatic patients.', 'Apley ch. 9.'],
    ['Lymphoma of bone responds to radiotherapy and chemotherapy. Surgery is for fracture stabilisation or spinal decompression.', 'Apley ch. 9.']
  ],
  glance: [
    cards('Marrow tumours', ['Bone', 'Myeloma', 'Paraprotein, punched-out lesions, bisphosphonate, surgery supports', 'warn'], ['Bone', 'Primary lymphoma', 'Permeative lysis, soft-tissue mass; chemotherapy and radiotherapy', 'warn'], ['Bone', 'Solitary plasmacytoma', 'Single lesion; test for myeloma; radiotherapy is the usual local treatment', 'info']),
    dodont(['Check electrophoresis in every older patient with a lytic lesion', 'Use MRI to see the marrow', 'Stabilise impending fractures'], ['Rely on bone scan', 'Operate before the diagnosis is known', 'Forget a primary elsewhere'])
  ],
  mistakes: [
    ['Operating on a “metastasis” without electrophoresis', 'Myeloma and lymphoma are managed medically (Apley ch. 9).', 'Do protein studies and bloods before surgery for any lytic lesion over 40.'],
    ['Using bone scan to stage myeloma', 'It underestimates disease because myeloma lesions are cold (Apley ch. 9).', 'Use skeletal survey, CT or MRI.'],
    ['Missing lymphoma in a child-like Ewing look in an older patient', 'Soft-tissue mass with subtle bone change is typical for lymphoma (Apley ch. 9).', 'Biopsy and immunohistology.']
  ],
  from: 'Apley and Solomon 10e ch. 9.',
  refs: AP,
  verify: [
    'Read in full: Apley ch. 9 myeloma and primary lymphoma of bone. The solitary plasmacytoma was not covered under its own heading in the opened text. Only a general statement is made here, based on Apley’s mention that myeloma and lymphoma are radiosensitive. Confirm treatment with a haemato-oncology team.',
    'No doses, regimen tables or ISS staging tables were opened.'
  ],
  parts: [
    { id: 'myeloma', title: 'Myeloma', refs: AP, blocks: [
      quickFig('onc-fig-9-30-myeloma', 'Skeletal survey of a 74-year-old woman who presented with a pathological humerus fracture: multiple punched-out deposits and a pepper-pot skull. The diagnosis was multiple myeloma.', A9('30', '217')),
      facts(
        ['Vertebrae, pelvis, femur. Bone disease: severe pain, cord compression, osteoporosis, hypercalcaemia, fractures.', 'Apley ch. 9.'],
        ['Poor prognosis: anaemia, hypercalcaemia, renal failure, hyperuricaemia, low albumin, raised beta-2 microglobulin.', 'Apley ch. 9.'],
        ['CT shows fractures and soft-tissue masses. MRI stages marrow infiltration and areas at risk of fracture.', 'Apley ch. 9.']
      )
    ] },
    { id: 'lymphoma', title: 'Primary lymphoma of bone', refs: AP, blocks: [
      quickFig('onc-fig-9-31-lymphoma', 'Primary lymphoma of the right proximal tibia in a 27-year-old: expansile lytic lesion abutting the subchondral plate (a,b), extent on MRI (c) and endoprosthesis before chemotherapy because of impending fracture (d).', A9('31', '218')),
      facts(
        ['5% of extranodal lymphomas. Mean age 45. Femur, pelvis, humerus, tibia.', 'Apley ch. 9.'],
        ['Mostly intermediate or high grade, 95% B-cell. LDH may be high. Staging with CT or PET-CT.', 'Apley ch. 9.'],
        ['Surgery only for fracture stabilisation or spinal decompression.', 'Apley ch. 9.']
      ),
      pearl('Solitary plasmacytoma of bone is a single plasma-cell lesion. It still needs a full myeloma work-up, and the treatment plan belongs to haemato-oncology (see the verify note).')
    ] },
    { id: 'which', title: 'Which one, and when', refs: AP, blocks: [
      ifthen('Which one, and when', [
        ['Older patient, many lytic lesions, anaemia or raised calcium', 'Electrophoresis and marrow biopsy. Myeloma until shown otherwise.', 'Apley ch. 9.'],
        ['Impending fracture or spinal instability in myeloma', 'Surgery for stability, with oncology planning.', 'Apley ch. 9.'],
        ['Single lytic lesion with a soft-tissue mass in an adult', 'Biopsy for lymphoma. Stage with CT or PET-CT.', 'Apley ch. 9.'],
        ['Primary lymphoma at risk of fracture', 'Stabilise before chemotherapy.', 'Apley ch. 9.']
      ], 'Apley 10e ch. 9.'),
      link('/topic/onc-metastases-guide', 'Metastatic bone disease')
    ] }
  ]
});

/* ---------------------------------------------------------------- 12. metastases */
export const oncMetastases = pack({
  id: 'onc-metastases-guide', title: 'Metastatic Bone Disease and Pathological Fracture', place: 'oncMalig', updated: '2026-12-31',
  summary: 'The commonest bone malignancy: finding the primary, staging, impending fracture by Mirels score, spine and long-bone surgery, and the plan that makes the implant outlive the patient',
  aliases: ['bone metastases', 'bony metastasis', 'secondary deposits', 'pathological fracture', 'impending fracture', 'mirels', 'prophylactic fixation', 'spinal metastasis', 'cord compression', 'metastatic spine', 'renal metastasis embolisation', 'cancer of unknown primary bone', 'prostate sclerotic', 'bisphosphonate bone metastases', 'SINS', 'hypercalcaemia of malignancy'],
  badges: ['Apley 10e ch. 9'],
  basis: 'Apley and Solomon 10e ch. 9. Mirels table from Apley Table 9.6. Radiotherapy and bone-modifying drugs are named only: no doses',
  tagline: 'In every patient over 40 a bone lesion is a metastasis until shown otherwise. Treat the whole patient, and fix so that the implant outlives them.',
  stats: [
    ['1 in 5', 'Cancer patients get symptomatic bone metastasis', 'info', 'Apley ch. 9.'],
    ['20%', 'Skeletal metastasis is the first presentation of cancer', 'warn', 'Apley ch. 9.'],
    ['8 or more', 'Mirels score: high risk of fracture, fix before radiotherapy', 'op', 'Apley ch. 9.']
  ],
  look: [
    ['Pain, swelling, pathological fracture, cord compression, hypercalcaemia. Spine, proximal femur, pelvis, proximal humerus.', 'Apley ch. 9.'],
    ['Breast, lung, prostate, renal and thyroid produce over 80%.', 'Apley ch. 9.']
  ],
  act: [
    ['Look for the primary: bloods, PSA, CT chest, abdomen and pelvis, MRI of the whole bone. Whole-body MRI beats bone scan for renal.', 'Apley ch. 9.'],
    ['Biopsy a solitary lesion, no known primary, a long disease-free interval, or a second cancer. Exclude a primary sarcoma.', 'Apley ch. 9.'],
    ['Mirels 8 or more: fix before radiotherapy.', 'Apley ch. 9.']
  ],
  flags: [
    ['Solitary lesions with a past carcinoma turn out to be something else in up to 15%.', 'Apley ch. 9.'],
    ['Renal and thyroid metastases may bleed: embolise before surgery.', 'Apley ch. 9.']
  ],
  numbers: ['Implant failure and re-operation up to 14%, complications 20%', 'Mirels: site, pain, lesion type, size, each scored 1 to 3', 'Radiotherapy to metastases is usually a single fraction'],
  key: [
    ['Prostate is typically sclerotic. Renal and thyroid are lytic and cold on bone scan. Lung and breast are mixed.', 'Apley ch. 9.'],
    ['Assume a pathological fracture will not unite. The fixation or implant should outlive the patient.', 'Apley ch. 9.'],
    ['Surgery aims at immediate stability allowing full weight-bearing.', 'Apley ch. 9.'],
    ['Treat without histology only in known disseminated cancer and with a specialist team.', 'Apley ch. 9.']
  ],
  glance: [
    sequence('Metastasis pathway', 'Examine all systems and bloods', 'Whole-bone MRI and CT thorax, abdomen and pelvis', 'Biopsy if the primary is unknown', 'Mirels score', 'Plan fixation or replacement before radiotherapy', 'Oncology for radiotherapy and drugs'),
    cards('Tools', ['Calculator', 'Mirels score', 'Long-bone impending fracture', 'op'], ['Calculator', 'SINS', 'Spinal instability in metastasis', 'op'], ['Bone', 'Biopsy rules', 'Solitary, unknown primary, long interval', 'warn'])
  ],
  mistakes: [
    ['Nailing a solitary lesion without a biopsy', 'A primary sarcoma needs a different operation (Apley ch. 9).', 'Biopsy first when it is a solitary lesion with no known primary.'],
    ['Using a fixation that will fail', 'Implant failure in these patients reaches 14% (Apley ch. 9).', 'Use fixation or replacement that bears full load and outlives the patient.'],
    ['Skipping embolisation for renal or thyroid deposits', 'Catastrophic bleeding is possible (Apley ch. 9).', 'Embolise before the operation.']
  ],
  from: 'Apley and Solomon 10e ch. 9.',
  refs: AP,
  verify: [
    'Read in full: Apley ch. 9 metastatic bone disease and Table 9.6 (Mirels). Spinal metastasis surgery is shown only through the SINS tool and the spine pages; no spine oncology text was opened.',
    'Radiotherapy and bone-modifying drugs (bisphosphonates, denosumab) are named without doses.'
  ],
  parts: [
    { id: 'pic', title: 'Picture and work-up', refs: AP, blocks: [
      quickFig('onc-fig-9-34-metastases', 'Metastases on X-ray: sclerotic prostate deposit in the proximal femur (a), punched-out renal deposit in the distal humerus (b), and mixed breast deposit in the knee (c,d).', A9('34', '221')),
      facts(
        ['Order of frequency: spine, proximal femur, pelvis, proximal humerus, femur, scapula, distal femur, ribs.', 'Apley ch. 9.'],
        ['Under 6 years: metastases come from adrenal neuroblastoma, with fever and an abdominal mass.', 'Apley ch. 9.'],
        ['Hypercalcaemia: thirst, nausea, polyuria, abdominal pain, weakness.', 'Apley ch. 9.']
      )
    ] },
    { id: 'mirels', title: 'Mirels score', refs: AP, blocks: [
      table('Mirels score (Apley Table 9.6)', ['Variable', '1', '2', '3'], [
        ['Site', 'Upper limb', 'Lower limb', 'Pertrochanteric'],
        ['Pain', 'Mild', 'Moderate', 'Severe'],
        ['Lesion', 'Blastic', 'Mixed', 'Lytic'],
        ['Size (cortical destruction)', 'Under 1/3', '1/3 to 2/3', 'Over 2/3']
      ], 'Apley 10e ch. 9, Table 9.6. A total of 8 or more means high risk of fracture.'),
      link('/tools/mirels', 'Mirels score tool'),
      link('/tools/sins', 'SINS tool for spinal metastases')
    ] },
    { id: 'treat', title: 'Treatment', refs: AP, blocks: [
      quickFig('onc-fig-9-35-failed-fixation', 'Failed fixation of a renal metastasis: the patient survived longer than expected, the lesion progressed and the humerus was destroyed around the intramedullary nail.', A9('35', '222')),
      facts(
        ['Surgery is for intractable pain, impending fracture or pathological fracture. Options range from osteosynthesis with or without cement to endoprosthetic replacement.', 'Apley ch. 9.'],
        ['Radiotherapy is usually a single fraction, delivered by oncology. Bisphosphonates help in breast, prostate and myeloma. Radiofrequency ablation is safe and effective.', 'Apley ch. 9.'],
        ['Embolise renal and thyroid deposits before surgery.', 'Apley ch. 9.']
      ),
      warn('Fix before radiotherapy when Mirels is 8 or more. A fixation that cannot bear full weight will fail (Apley ch. 9).')
    ] },
    { id: 'which', title: 'Which one, and when', refs: AP, blocks: [
      ifthen('Which one, and when', [
        ['Painful metastasis, Mirels under 8', 'Radiotherapy and drugs. Watch.', 'Apley ch. 9.'],
        ['Mirels 8 or more', 'Prophylactic fixation, then radiotherapy.', 'Apley ch. 9.'],
        ['Pathological fracture, expected survival short', 'Fixation that allows full weight-bearing now.', 'Apley ch. 9.'],
        ['Destroyed joint end', 'Endoprosthetic replacement.', 'Apley ch. 9.'],
        ['Spinal pain with instability or neurology', 'SINS and a spine surgeon.', 'Apley ch. 9; SINS tool.']
      ], 'Apley 10e ch. 9.')
    ] }
  ]
});
