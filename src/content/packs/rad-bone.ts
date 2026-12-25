import { GRAINGER_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, warn } from './kit';

export const radBoneLesion = pack({
  id: 'rad-bone-lesion-guide', title: 'Reading a Bone Lesion on X-ray: Age, Margin, Periosteal Reaction, Matrix', place: 'radBone', updated: '2026-12-25',
  summary: 'How to read a focal bone lesion before biopsy: patient age and site, the margin (geographic, moth-eaten, permeative), periosteal reaction, matrix, and what CT and MRI add; plus cartilage cap and fracture-risk numbers',
  aliases: ['bone tumour xray', 'bone lesion xray', 'lodwick', 'geographic moth eaten permeative', 'periosteal reaction', 'codman triangle', 'sunburst', 'onion skin', 'matrix mineralisation', 'cartilage cap thickness', 'zone of transition', 'aggressive bone lesion', 'impending pathological fracture xray', 'osteochondroma cap'],
  badges: ['Grainger ch. 40', 'Measurements ch. 21'],
  basis: 'Grainger & Allison’s Diagnostic Radiology, ch. 40 (Bone tumours 1: radiological approach); Measurements in Musculoskeletal Radiology ch. 21 (bone and soft tissue tumours)',
  tagline: 'Age and site first, then the edge of the lesion. A sharp sclerotic rim is slow; a permeative edge with a long zone of transition is fast.',
  stats: [
    ['> 2 cm', 'Osteochondroma cartilage cap thickness that goes with malignancy (under 2 cm likely benign)', 'op', 'Measurements 21.3: Bernard 2010 cut-off, MRI sensitivity 100%, specificity 98%.'],
    ['> 50%', 'Cortical destruction that is a risk factor for pathological fracture (Harrington); lesion over 2.5 cm in the femur is another', 'op', 'Measurements 21.2.'],
    ['40 years', 'Primary bone tumours are rare under 5 and over 40, except myeloma and chondrosarcoma; metastases are commonest over 40', 'info', 'Grainger ch. 40.']
  ],
  look: [
    ['Radiographs at right angles first. They show the pattern of destruction, the periosteal reaction and the matrix, which is where most of the differential comes from.', 'Measurements 21.3 and Grainger ch. 40.'],
    ['Radiographs underestimate how far the marrow is involved. MRI shows it.', 'Grainger ch. 40.']
  ],
  act: [
    ['Write down: age, bone and part of the bone (epiphysis, metaphysis, diaphysis), the margin, periosteal reaction, matrix.', 'Grainger ch. 40: location and age change the differential greatly.'],
    ['CT when the anatomy is complex (spine, pelvis, scapula), for subtle cortical destruction, faint matrix or a small nidus.', 'Measurements 21.3.'],
    ['MRI for local staging before any biopsy: intra and extra-osseous extent, skip lesions, neurovascular relation, nearby joint.', 'Grainger ch. 40.']
  ],
  flags: [['Ultrasound has no role in the diagnosis of a primary bone tumour except to guide biopsy. Bone scan is of limited use in a solitary lesion but finds polyostotic disease.', 'Measurements 21.3.']],
  numbers: ['Margin types: 1A sclerotic rim, 1B well-defined lytic, 1C less sharp non-sclerotic edge, 2 moth-eaten (2 to 5 mm holes), 3 permeative (1 mm or less, zone of transition of several cm)', 'Cartilage cap over 2 cm = malignancy likely', 'Mirels score 9 or more = impending fracture (see tool)'],
  key: [
    ['Age: primary bone tumours are rare under 5 and over 40 years, except myeloma (97% over 40) and chondrosarcoma (4th to 5th decade). Over 40, think metastasis first.', 'Grainger ch. 40.'],
    ['The edge of the lesion tells the growth rate. Type 1A to 1C geographic is slow. Type 2 moth-eaten is more aggressive. Type 3 permeative is the most aggressive and has a long zone of transition.', 'Grainger ch. 40.'],
    ['Periosteal reaction is never specific, but the type shows aggression: solid and thick is slow; laminated means subperiosteal tumour, infection or haematoma; Codman triangle marks the end of subperiosteal tumour; sunburst and hair-on-end go with osteosarcoma and Ewing sarcoma.', 'Grainger ch. 40.'],
    ['Matrix suggests the cell type: chondral calcification is linear, ring-like or punctate; osseous mineralisation is cloud-like; fibrous lesions are ground-glass.', 'Grainger ch. 40.'],
    ['Cartilage cap on CT, ultrasound or MRI: over 2 cm separates exostotic chondrosarcoma from osteochondroma.', 'Measurements 21.3.']
  ],
  glance: [
    cards('Which clue, what it tells', ['Compass', 'Age and site', 'Narrows the differential', 'info'], ['Ruler', 'Margin and zone of transition', 'Growth rate', 'warn'], ['Ruler', 'Periosteal reaction', 'Aggression, not diagnosis', 'warn'], ['Compass', 'Matrix', 'Cell type', 'info']),
    dodont(['Take two radiographs at right angles', 'Describe margin, periosteal reaction, matrix and cortex', 'Use MRI for local extent before biopsy'], ['Use ultrasound to diagnose a bone tumour', 'Call a thick solid periosteal reaction benign', 'Trust radiographs for marrow extent'])
  ],
  mistakes: [
    ['Calling a lesion benign because the periosteal reaction is thick and solid', 'A thick solid reaction means slow growth, not benignity: grade 2 chondrosarcoma can show it.', 'Read it with the margin, matrix and age (Grainger ch. 40).'],
    ['Looking for a periosteal reaction in the fastest growing lesion', 'Mineralisation of the deep periosteum takes about 2 weeks, so the most rapidly growing lesions may show none.', 'Do not let a missing reaction reassure you (Grainger ch. 40).'],
    ['Taking the radiographic size as the tumour extent', 'Radiographs underestimate medullary involvement.', 'Use MRI for local staging (Grainger ch. 40).']
  ],
  from: 'Grainger & Allison’s Diagnostic Radiology ch. 40 and Measurements in Musculoskeletal Radiology ch. 21 (Douis H, Davies AM)',
  refs: ['rad-gr-40', 'rad-meas-21'],
  verify: [
    'Read: Grainger ch. 40 general characteristics, radiological assessment, Table 40.1 heading; Measurements 21.2 (Harrington, Mirels ≥9) and 21.3 (cartilage cap, imaging roles). Individual tumour descriptions, Enneking and AJCC staging details, and chemotherapy response were not read.',
    'The book gives Mirels ≥9 only as an impending-fracture mark; the app’s Mirels tool has its own source.',
    'No biopsy rules were read in these chapters, so none are given here.',
    'Bone-forming, cartilage and giant cell tumours are not described one by one; a tumour track is planned separately.'
  ],
  parts: [
    { id: 'margin', title: 'The edge of the lesion', blocks: [
      quickFig('rad-bn-geographic', 'Geographic destruction: (A) type 1A with sclerotic rim, (B) type 1B well-defined lytic, (C) type 1C less sharp, non-sclerotic edge.', GRAINGER_FIG('40.1', '1011')),
      facts(
        ['Type 1A: sharp edge with a sclerotic rim. 1B: well-defined lytic, no sclerosis. 1C: slightly less sharp, no sclerosis.', 'Grainger ch. 40.'],
        ['Type 2 moth-eaten: several lucent areas of 2 to 5 mm separated by intact trabeculae. Type 3 permeative: tiny coalescing lesions of 1 mm or less, zone of transition of several centimetres.', 'Grainger ch. 40.'],
        ['Benign lesions stay in the medulla and slowly erode the endosteum (scalloping); high-grade ones destroy cortex and form a soft-tissue mass.', 'Grainger ch. 40.']
      )
    ], more: [
      quickFig('rad-bn-motheaten', 'Moth-eaten destruction in the distal femur (lymphoma).', GRAINGER_FIG('40.2', '1012')),
      quickFig('rad-bn-permeative', 'Permeative destruction: Ewing sarcoma of the femur (A) and humerus with a soft-tissue mass (B).', GRAINGER_FIG('40.3', '1012')),
      warn('Cortical saucerisation (the tumour, held back by the periosteum, erodes the outer cortex) is typical of Ewing sarcoma.')
    ] },
    { id: 'peri', title: 'Periosteal reaction and matrix', blocks: [
      quickFig('rad-bn-periosteal', 'Periosteal reactions: solid (A, B, C), multilaminated, Codman triangle (D), sunburst (E), hair-on-end (F).', GRAINGER_FIG('40.4', '1013')),
      facts(
        ['Solid thick reaction: slow growth, not necessarily benign. Laminated: subperiosteal tumour, infection or haematoma. Codman triangle: the edge of subperiosteal tumour.', 'Grainger ch. 40.'],
        ['Sunburst or hair-on-end: the most aggressive tumours, such as osteosarcoma and Ewing sarcoma.', 'Grainger ch. 40.'],
        ['Matrix: chondral is linear, curvilinear, ring-like or punctate; osseous is cloud-like; fibrous is ground-glass.', 'Grainger ch. 40.']
      )
    ], more: [
      facts(
        ['CT shows occult matrix, a thin cortical shell (the tumour is still under the periosteum) and the nidus of an osteoid osteoma.', 'Grainger ch. 40.'],
        ['MRI: low T2 signal suggests chronic haemorrhage (giant cell tumour); a lesion filled with fluid-fluid levels is almost always an aneurysmal bone cyst; marrow and soft-tissue oedema goes with osteoid osteoma, osteoblastoma, chondroblastoma and Brodie abscess.', 'Grainger ch. 40.']
      ),
      link('/topic/rad-mri-sequences-guide', 'MRI sequences: what each shows')
    ] },
    { id: 'numbers', title: 'Two numbers worth knowing', blocks: [
      facts(
        ['Osteochondroma cartilage cap: measure from the tidemark to the outer edge, at the thickest part. Over 2 cm points to chondrosarcoma; under 2 cm is likely benign.', 'Measurements 21.3.'],
        ['Pathological fracture risk: more than 50% cortical destruction, a femoral lesion over 2.5 cm, or persistent weight-bearing pain after radiotherapy (Harrington). Mirels score 9 or more indicates an impending fracture.', 'Measurements 21.2.']
      ),
      link('/tools/mirels', 'Mirels score tool')
    ], more: [] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['A new focal bone lesion', 'Radiographs at right angles. Age, site, margin, periosteal reaction, matrix.', 'Measurements 21.3.'],
        ['Complex anatomy, faint matrix or doubtful cortex', 'CT.', 'Measurements 21.3.'],
        ['Likely tumour, before treatment', 'MRI of the whole bone for local staging and skip lesions.', 'Grainger ch. 40.'],
        ['Suspected multifocal or polyostotic disease', 'Skeletal scintigraphy or whole-body MRI.', 'Measurements 21.3 and Grainger ch. 40.']
      ], 'Grainger ch. 40 and Measurements ch. 21.')
    ] }
  ]
});
