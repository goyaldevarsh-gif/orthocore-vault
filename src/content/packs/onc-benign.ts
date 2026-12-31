import { APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, how, ifthen, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const A9 = (n: string, page: string) => APLEY_FIG(`9.${n}`, page);
const REFS = ['apley10-ch9-tumours', 'eo-ch5-bone-tumours'];
const AP = ['apley10-ch9-tumours'];

/* ---------------------------------------------------------------- 5. bone-forming and cartilage */
export const oncBenignForming = pack({
  id: 'onc-benign-forming-guide', title: 'Benign Bone-Forming and Cartilage Tumours', place: 'oncBenign', updated: '2026-12-31',
  summary: 'Osteoid osteoma, osteoblastoma, osteochondroma, enchondroma, periosteal chondroma, chondroblastoma and chondromyxoid fibroma: the picture, the X-ray, treat or observe, the operation',
  aliases: ['osteoid osteoma', 'osteoblastoma', 'osteochondroma', 'exostosis', 'enchondroma', 'periosteal chondroma', 'chondroblastoma', 'chondromyxoid fibroma', 'ollier disease', 'maffucci', 'nidus', 'radiofrequency ablation osteoid osteoma', 'night pain relieved by aspirin', 'cartilage cap', 'benign bone tumour', 'popcorn calcification', 'cartilage tumour', 'bone forming tumour', 'cartilage cap MRI'],
  badges: ['Apley 10e ch. 9'],
  basis: 'Apley and Solomon 10e ch. 9 (Stevenson and Parry) and ch. 8 (multiple exostoses). Essential Orthopedics used only for the cap-thickness cross-check',
  tagline: 'Most of these need no operation. Night pain relieved by aspirin means osteoid osteoma. A growing or painful cartilage lesion in an adult needs a second look.',
  stats: [
    ['1 in 100', 'About 1% of solitary osteochondromas become chondrosarcoma, 4% of multiple ones', 'info', 'Apley ch. 9.'],
    ['20 to 30%', 'Ollier disease turns into chondrosarcoma. Maffucci: over 50%', 'warn', 'Apley ch. 9.'],
    ['About 10%', 'Chondroblastoma recurs after curettage', 'info', 'Apley ch. 9.']
  ],
  look: [
    ['Osteoid osteoma: pain worse at night, relieved by NSAIDs. A small lucent nidus in dense bone. Seen best on CT.', 'Apley ch. 9.'],
    ['Cartilage tumours: popcorn or ring calcification. Pain or growth in an adult is a warning.', 'Apley ch. 9.']
  ],
  act: [
    ['Osteoid osteoma: CT-guided radiofrequency ablation.', 'Apley ch. 9: the preferred treatment.'],
    ['Painless osteochondroma and enchondroma: leave alone, follow with X-ray.', 'Apley ch. 9.'],
    ['Chondroblastoma: curettage, with or without bone graft. Avoid contaminating the joint.', 'Apley ch. 9.']
  ],
  flags: [
    ['A growing osteochondroma, pain after skeletal maturity, or a thick cartilage cap on MRI: suspect chondrosarcoma.', 'Apley ch. 9 (cap over 1.5 cm); ch. 8 (over 2 cm).'],
    ['Enchondroma against grade 1 chondrosarcoma is hard even for the pathologist: follow with serial films.', 'Apley ch. 9.']
  ],
  numbers: ['Osteoid osteoma: rare under 5 and over 30 years', 'Chondroblastoma: epiphysis, teenagers, 1 to 7 cm', 'Cartilage cap: over 1.5 to 2 cm is suspicious'],
  key: [
    ['Osteoid osteoma pain is worse at night and eased by NSAIDs. The nidus is small and often hidden by dense bone, so CT is what shows it.', 'Apley ch. 9.'],
    ['Osteoblastoma looks like a larger osteoid osteoma and prefers the posterior arch of the spine.', 'Apley ch. 9.'],
    ['Osteochondroma: the host bone flares into the lesion. It stops growing when the child stops growing.', 'Apley ch. 9: the pathognomonic feature.'],
    ['Enchondroma: central, lobulated, with ring or popcorn calcification. It does not grow after skeletal maturity.', 'Apley ch. 9.'],
    ['Chondroblastoma sits in the epiphysis or apophysis of a teenager and can cross the physis.', 'Apley ch. 9.']
  ],
  glance: [
    cards('Treat or watch', ['Zap', 'Osteoid osteoma', 'CT-guided radiofrequency ablation', 'ok'], ['Eye', 'Osteochondroma, enchondroma', 'Watch if painless; excise if symptomatic', 'ok'], ['Scissors', 'Chondroblastoma, osteoblastoma', 'Curettage; en bloc if recurrent or large', 'warn']),
    dodont(['Use CT to find a nidus', 'Follow an enchondroma with serial films', 'Treat the cause of a bursa or nerve pressure'], ['Treat every incidental cartilage lesion', 'Open the joint at curettage of a chondroblastoma', 'Ignore pain after maturity'])
  ],
  mistakes: [
    ['Missing the nidus on plain X-ray', 'The nidus is small and hidden by the surrounding dense bone (Apley ch. 9).', 'Do a thin-slice CT when the pain is typical.'],
    ['Operating on every enchondroma', 'Most are incidental, asymptomatic and stable once the skeleton is mature (Apley ch. 9).', 'Serial X-rays. Curettage in the hand if painful or fractured.'],
    ['Opening the joint to curette a chondroblastoma', 'Violating the joint contaminates it (Apley ch. 9).', 'Curette from outside the joint, and bone-graft the defect under the subchondral plate.']
  ],
  from: 'Apley and Solomon 10e ch. 9 and ch. 8; Essential Orthopedics ch. 5.',
  refs: REFS,
  verify: [
    'Read in full: Apley ch. 9, osteochondroma through chondroblastoma and osteoid osteoma and osteoblastoma, and the multiple exostoses section of ch. 8.',
    'Apley gives the cartilage cap as 1.5 cm on MRI in ch. 9 and as 2 cm in ch. 8 (multiple exostoses). The radiology page gives 2 cm from Measurements ch. 21. All three are shown as “suspicious”, not as a cut-off to act on alone.',
    'No operative step-by-step for tumour curettage was in the opened books beyond what is given here; the text states what is printed.'
  ],
  parts: [
    { id: 'glance', title: 'At a glance: treat or watch', refs: AP, blocks: [
      quickFig('onc-fig-9-16-osteoid-osteoma', 'Osteoid osteoma in a 9-year-old with night groin pain: coarse trabecular thickening of the femoral neck (a), the nidus on CT (b), and CT-guided ablation (c). The pain was gone in days.', A9('16', '197')),
      table('Treat or watch', ['Tumour', 'Usual site and age', 'Action'], [
        ['Osteoid osteoma', 'Long bones (proximal femur), spine arch; 5 to 30 years', 'CT-guided radiofrequency ablation'],
        ['Osteoblastoma', 'Spine arch and any bone; children and teenagers', 'Extended curettage, with ablation for small ones. Embolise large ones first'],
        ['Osteochondroma', 'Femur, humerus; adolescents', 'None if painless. Excise if pressure, bursa, nerve, or cap suspicion'],
        ['Enchondroma', 'Hand, femur, humerus; found by chance', 'Watch. Hand: curettage if painful or fractured'],
        ['Periosteal chondroma', 'Humerus, surface; children and young adults', 'Curettage; resection for large'],
        ['Chondroblastoma', 'Epiphysis; teenagers', 'Curettage with or without graft'],
        ['Chondromyxoid fibroma', 'Proximal tibia, pelvis; teenagers', 'Curettage']
      ], 'Apley 10e ch. 9.')
    ] },
    { id: 'oo', title: 'Osteoid osteoma and osteoblastoma', refs: AP, blocks: [
      facts(
        ['Osteoid osteoma: small tumour of osteoid and woven bone with a halo of reactive bone. Men more than women. Often diaphyseal. Rare in the trunk except the spine arch.', 'Apley ch. 9.'],
        ['Pain is worse at night and relieved by NSAIDs. Near a joint it gives stiffness and effusion. In the spine it gives muscle spasm and scoliosis.', 'Apley ch. 9.'],
        ['X-ray: dense sclerosis with a small round lucency, often hidden. Bone scan is positive. CT shows the nidus.', 'Apley ch. 9.'],
        ['Untreated it slowly regresses over years. The preferred treatment is CT-guided radiofrequency ablation.', 'Apley ch. 9.'],
        ['Osteoblastoma: larger (usually 2 to 5 cm), lytic, with a rim of sclerosis. In the spine it can press a nerve root. MRI shows marked oedema around it.', 'Apley ch. 9.'],
        ['Osteoblastoma: extended intralesional curettage, with ablation for small lesions. Embolise large lesions before surgery. En bloc resection is rarely needed.', 'Apley ch. 9.']
      )
    ] },
    { id: 'osteochondroma', title: 'Osteochondroma', refs: REFS, blocks: [
      quickFig('onc-fig-9-11-osteochondroma', 'Osteochondroma of the proximal humerus in a 14-year-old: a pedunculated bony mass from the physis (a) and a thin cartilage cap on MRI (b). It enlarged and hurt in the growth spurt and was removed without recurrence.', A9('11', '193')),
      facts(
        ['Commonest benign bone tumour. Presents in adolescence. The host bone flares into the lesion. Pedunculated lesions point away from the joint.', 'Apley ch. 9.'],
        ['Symptoms: a painless mass, a bursa from friction, nerve pressure, or a fracture. It grows with the skeleton and stops with it.', 'Apley ch. 9.'],
        ['No treatment if there are no symptoms. Remove if it presses on a structure, or in an adult when there is a risk of malignant change.', 'Apley ch. 9.'],
        ['Malignant change is about 1% in a solitary lesion and 4% in multiple exostoses. The risk comes from the cartilage cap. Warning signs: growth or new pain after skeletal maturity, a thick cap on MRI.', 'Apley ch. 9 and ch. 8.']
      ),
      link('/topic/rad-bone-lesion-guide', 'Measuring the cartilage cap', 'Radiology page')
    ], more: [
      pearl('Multiple hereditary exostoses (EXT1 and EXT2): malignant change is more common in the pelvis, scapula and trunk. Excise symptomatic lesions; deformity needs guided growth or osteotomy (Apley ch. 8).')
    ] },
    { id: 'enchondroma', title: 'Enchondroma, periosteal chondroma, Ollier and Maffucci', refs: AP, blocks: [
      quickFig('onc-fig-9-12-enchondroma', 'Enchondroma of the proximal humerus found while investigating shoulder pain. The pain was from a rotator cuff tear, not the enchondroma.', A9('12', '194')),
      facts(
        ['Enchondroma: well-differentiated hyaline cartilage inside the bone. Commonest in the small bones of the hand. Central, lobulated, thin rim of sclerosis, ring or popcorn calcification. Rarely over 6 cm.', 'Apley ch. 9.'],
        ['The hard question is enchondroma against grade 1 chondrosarcoma. Permeation of marrow spaces and haversian canals points to chondrosarcoma. Enchondromas do not grow after maturity, so serial X-rays help.', 'Apley ch. 9.'],
        ['Treatment is usually none. In the hand, curettage if painful or fractured.', 'Apley ch. 9.'],
        ['Periosteal chondroma: a surface cartilage tumour, mostly humerus, in children. It scallops the cortex. Curettage is usually enough.', 'Apley ch. 9.'],
        ['Ollier disease (many enchondromas, one side) turns into chondrosarcoma in 20 to 30%. Maffucci (with haemangiomas) in more than 50%, with other cancers too.', 'Apley ch. 9.']
      )
    ], more: [
      quickFig('onc-fig-9-13-periosteal-chondroma', 'Periosteal chondroma of the humerus in a 22-year-old: pedunculated like an osteochondroma (a) but arising from the surface and not merging with the metaphysis (b).', A9('13', '194')),
      quickFig('onc-fig-9-14-maffucci', 'Maffucci syndrome: widespread large chondromas on one side with deformity.', A9('14', '195'))
    ] },
    { id: 'chondroblastoma', title: 'Chondroblastoma and chondromyxoid fibroma', refs: AP, blocks: [
      quickFig('onc-fig-9-15-chondroblastoma', 'Chondroblastoma of the proximal tibial epiphysis in an 18-year-old (a to d). A lytic lesion crossing the physis scar, with fluid levels from a secondary aneurysmal bone cyst on MRI. Treated by extended curettage and bone graft.', A9('15', '196')),
      facts(
        ['Chondroblastoma: teenagers, epiphysis or apophysis, a round or oval lytic lesion of 1 to 7 cm. Can cross the physis. Rare after 35, exceptional before 10. Pain, joint effusion or stiffness.', 'Apley ch. 9.'],
        ['Curettage, with or without graft to support the subchondral plate. Radiofrequency ablation for small lesions. Recurrence about 10%. Avoid violating the joint.', 'Apley ch. 9.'],
        ['Chondromyxoid fibroma: rare (0.5% of bone tumours). Eccentric, metaphyseal, lytic, parallel to the long axis, often proximal tibia or pelvis. Intralesional curettage with low recurrence.', 'Apley ch. 9.']
      )
    ] },
    { id: 'which', title: 'Which one, and when', refs: AP, blocks: [
      ifthen('Which one, and when', [
        ['Night pain relieved by NSAIDs, sclerotic bone, small lucency', 'CT. If a nidus is seen, CT-guided radiofrequency ablation.', 'Apley ch. 9.'],
        ['Painless bony lump from the metaphysis, host bone flares into it', 'Osteochondroma. Reassure and watch.', 'Apley ch. 9.'],
        ['Same lump, now growing or painful after maturity, or a thick cap', 'MRI of the cap, biopsy plan, think of chondrosarcoma.', 'Apley ch. 9.'],
        ['Central calcified lesion in a long bone, painless', 'Enchondroma. Serial X-rays. No biopsy unless it changes.', 'Apley ch. 9.'],
        ['Central calcified lesion with pain or permeation', 'Treat as a possible low-grade chondrosarcoma. See that page.', 'Apley ch. 9.'],
        ['Epiphyseal lytic lesion in a teenager', 'Chondroblastoma likely. Curettage with graft.', 'Apley ch. 9.']
      ], 'Apley 10e ch. 9.'),
      link('/topic/onc-chondrosarcoma-chordoma-guide', 'Chondrosarcoma'),
      link('/topic/onc-gct-guide', 'Giant cell tumour')
    ] }
  ]
});

/* ---------------------------------------------------------------- 6. cystic and fibrous */
export const oncBenignCystic = pack({
  id: 'onc-benign-cystic-guide', title: 'Cystic and Fibrous Lesions of Bone', place: 'oncBenign', updated: '2026-12-31',
  summary: 'Non-ossifying fibroma, simple and aneurysmal bone cyst, fibrous dysplasia, osteofibrous dysplasia, Langerhans cell histiocytosis, haemangioma and desmoplastic fibroma: what to leave, what to treat',
  aliases: ['non ossifying fibroma', 'NOF', 'fibrous cortical defect', 'simple bone cyst', 'unicameral bone cyst', 'UBC', 'aneurysmal bone cyst', 'ABC', 'fibrous dysplasia', 'shepherds crook', 'McCune Albright', 'osteofibrous dysplasia', 'LCH', 'eosinophilic granuloma', 'vertebra plana', 'histiocytosis', 'fallen leaf sign', 'ground glass', 'curopsy', 'bone cyst', 'bone haemangioma', 'desmoplastic fibroma', 'cyst of bone'],
  badges: ['Apley 10e ch. 9'],
  basis: 'Apley and Solomon 10e ch. 9 (Stevenson and Parry). No specialist guideline was opened',
  tagline: 'Most need nothing but a clear name. Treat fractures, deformity and the lesions that grow. Never miss a fluid-level lesion that is really a telangiectatic osteosarcoma.',
  stats: [
    ['10 to 20%', 'Recurrence after treatment: simple bone cyst, and aneurysmal bone cyst up to 20%', 'info', 'Apley ch. 9.'],
    ['20%', 'Fibrous dysplasia that is polyostotic', 'info', 'Apley ch. 8 and 9.'],
    ['First decade', 'Osteofibrous dysplasia progresses, stabilises in the second decade, often resolves', 'ok', 'Apley ch. 9.']
  ],
  look: [
    ['Non-ossifying fibroma: oval lucency with a thin dense edge in a child’s metaphysis, found by chance.', 'Apley ch. 9.'],
    ['Simple cyst: lytic, central, metadiaphyseal, “fallen leaf” after fracture. Aneurysmal cyst: expansile, with fluid levels on MRI. Fibrous dysplasia: ground glass.', 'Apley ch. 9.']
  ],
  act: [
    ['Non-ossifying fibroma: no treatment.', 'Apley ch. 9.'],
    ['Simple cyst: treat the fracture; steroid injection or curettage and graft for active or at-risk cysts.', 'Apley ch. 9.'],
    ['Aneurysmal cyst: curettage (curopsy at biopsy). Watch for recurrence.', 'Apley ch. 9.']
  ],
  flags: [
    ['Fluid-fluid levels on MRI occur in aneurysmal cyst but also in telangiectatic osteosarcoma and as a secondary change in giant cell tumour and others. Biopsy the solid parts.', 'Apley ch. 9.'],
    ['Proximal femoral simple cyst fracture: fix it. Avascular necrosis of the head can follow.', 'Apley ch. 9.']
  ],
  numbers: ['Simple cyst recurrence 10 to 20%', 'ABC recurrence up to 20%', 'Fibrous dysplasia polyostotic in 20%'],
  key: [
    ['Non-ossifying fibroma is the commonest benign bone lesion. It is solid, heals by itself and has no risk of malignant change.', 'Apley ch. 9.'],
    ['Simple bone cyst: usually found by fracture, in the proximal humerus, femur or tibia near the physis. It abuts but does not cross the physis.', 'Apley ch. 9.'],
    ['Aneurysmal bone cyst: expansile and blood-filled, with fluid levels. It can resolve by itself after a fracture or biopsy.', 'Apley ch. 9.'],
    ['Fibrous dysplasia: ground-glass matrix. The proximal femur bends into a shepherd’s crook. Treat fracture or impending fracture.', 'Apley ch. 9.'],
    ['Osteofibrous dysplasia is in the anterior tibial cortex of a child. Do not call it adamantinoma without a medullary moth-eaten lesion.', 'Apley ch. 9.']
  ],
  glance: [
    cards('Which one', ['Bone', 'Non-ossifying fibroma', 'Child, metaphysis, thin dense edge: leave', 'ok'], ['Bone', 'Simple bone cyst', 'Fracture through a clear cyst: splint, treat if active', 'warn'], ['Bone', 'Aneurysmal bone cyst', 'Expansile with fluid levels: curette', 'warn']),
    dodont(['Name the lesion from its pattern', 'Splint the pathological fracture', 'Biopsy a lesion with solid parts and fluid levels'], ['Operate on a non-ossifying fibroma', 'Irradiate an aneurysmal bone cyst in a child casually', 'Fix a hip cyst fracture too weakly'])
  ],
  mistakes: [
    ['Treating a non-ossifying fibroma', 'It is a developmental defect that fills in with time (Apley ch. 9).', 'Reassure. Curette and graft only if very large or fractured repeatedly.'],
    ['Calling every fluid-level lesion an aneurysmal bone cyst', 'Telangiectatic osteosarcoma shows the same fluid levels, and secondary ABC changes occur in giant cell tumour, chondroblastoma and others (Apley ch. 9).', 'Biopsy the solid parts and review with the pathologist.'],
    ['Calling an anterior tibial cortical lesion adamantinoma', 'Osteofibrous dysplasia (benign, resolves by itself) and adamantinoma (low-grade malignant) differ in the medulla and the margin (Apley ch. 9).', 'Look at the margin and the marrow. Biopsy if in doubt.']
  ],
  from: 'Apley and Solomon 10e ch. 9.',
  refs: AP,
  verify: [
    'Read in full: Apley ch. 9 for each lesion in this page. Radiotherapy and drug treatments of these lesions beyond what Apley states were not opened.',
    'Apley says steroid injection has had varying success in simple cysts. No injection dose is given.'
  ],
  parts: [
    { id: 'nof', title: 'Non-ossifying fibroma', refs: AP, blocks: [
      quickFig('onc-fig-9-18-nof', 'Non-ossifying fibroma of the proximal tibia in a 29-year-old with knee pain: a well-circumscribed lesion (a, b) that is partly consolidated on MRI (c). A burnt-out lesion that did not need treatment.', A9('18', '199')),
      facts(
        ['A developmental defect: fibrous tissue in the metaphysis that persists for some years and then ossifies. A fibrous cortical defect is the same lesion on the cortex.', 'Apley ch. 9.'],
        ['Found by chance in children. Oval lucency with a thin dense margin.', 'Apley ch. 9.'],
        ['Heals by itself. Curettage and bone grafting only for a very large defect or repeated fractures. There is no risk of malignant change.', 'Apley ch. 9.']
      )
    ] },
    { id: 'cysts', title: 'Simple and aneurysmal bone cysts', refs: AP, blocks: [
      quickFig('onc-fig-9-20-sbc', 'Simple bone cyst of the humerus with a pathological fracture in a 10-year-old (a) managed in a humeral brace; the cyst consolidated and the fracture united (b).', A9('20', '202')),
      facts(
        ['Simple bone cyst: unilocular, fluid-filled. Boys more than girls, mostly under 20. Proximal humerus, femur and tibia next to the physis. Fracture is often the first sign. A fallen fragment in the cavity is the “fallen leaf” sign.', 'Apley ch. 9.'],
        ['It regresses after skeletal maturity. Steroid injection is for active lesions touching the physis. Curettage and graft for sites at risk of fracture, and proximal femoral fractures need fixation. Recurrence 10 to 20%.', 'Apley ch. 9.'],
        ['Aneurysmal bone cyst: expansile, blood-filled, in children and teenagers, metaphyses, or the spine arch. Pain and swelling. MRI shows septa and fluid levels.', 'Apley ch. 9.'],
        ['Curettage of the inner wall at biopsy (“curopsy”) is often effective. Recurrence up to 20%. Radiation calcifies the cyst but risks a secondary sarcoma and growth arrest.', 'Apley ch. 9.']
      )
    ], more: [
      quickFig('onc-fig-9-21-abc', 'Aneurysmal bone cyst of the proximal femur in a 9-year-old: an expansile lytic lesion (a), loculated with fluid levels on MRI (b), and corticated over a year after curopsy (c).', A9('21', '203'))
    ] },
    { id: 'fd', title: 'Fibrous dysplasia and osteofibrous dysplasia', refs: AP, blocks: [
      quickFig('onc-fig-9-22-fd', 'Fibrous dysplasia: a shepherd’s-crook deformity of the proximal femur with a stress fracture on the tension side (a), and McCune-Albright syndrome with café-au-lait skin spots (b).', A9('22', '204')),
      facts(
        ['Fibrous dysplasia: one bone (monostotic) or several (polyostotic, 20%). Craniofacial bones and femur are commonest. Often found by chance. Pain, fracture, bowing and length difference can follow.', 'Apley ch. 8 and 9.'],
        ['X-ray: well-circumscribed, ground-glass matrix, no periosteal reaction unless fractured. Proximal femur: shepherd’s crook.', 'Apley ch. 9.'],
        ['McCune-Albright: polyostotic, café-au-lait spots, endocrine disease. Mazabraud: intramuscular myxomas.', 'Apley ch. 9.'],
        ['Treatment is often not needed. Correct deformity with care. Curettage and graft for fracture or impending fracture, with internal fixation for very large lesions. Recurrence is not rare. Malignant change to fibrosarcoma is rare.', 'Apley ch. 9.'],
        ['Osteofibrous dysplasia: anterior cortex of the tibia in children, soap-bubble lesion with a sclerotic rim. It progresses in the first decade, stabilises in the second, and often resolves. Treat only severe progressive deformity.', 'Apley ch. 9.']
      )
    ], more: [
      quickFig('onc-fig-9-23-ofd', 'Bilateral osteofibrous dysplasia of the tibia in a 15-year-old: soap-bubble ossification, narrow transition, no marrow invasion.', A9('23', '205'))
    ] },
    { id: 'others', title: 'Langerhans cell histiocytosis, haemangioma, desmoplastic fibroma', refs: AP, blocks: [
      quickFig('onc-fig-9-24-lch', 'Vertebra plana at T6 in an 8-year-old girl. Biopsy showed Langerhans cell histiocytosis.', A9('24', '206')),
      facts(
        ['LCH: usually under 30 years, boys more than girls. Skull, pelvis, femur, mandible. A lytic, well-demarcated “punched-out” lesion with thick periosteal reaction. In the spine it flattens the vertebral body (vertebra plana). It can mimic Ewing sarcoma with an onion-skin reaction.', 'Apley ch. 9.'],
        ['Most solitary lesions resolve by themselves. Anti-inflammatory drugs help pain. Death is rare and goes with multi-organ disease in children under 2.', 'Apley ch. 9.'],
        ['Haemangioma: seen in the vertebrae of 10% of adults. Usually found by chance, fat and coarse trabeculae on MRI. Treat only if symptomatic, by curettage and stabilisation.', 'Apley ch. 9.'],
        ['Desmoplastic fibroma: rare, slow, mandible, pelvis and long bones. Bubbly lytic lesion. High recurrence after excision. Thorough curettage gives similar recurrence with better function than en bloc resection.', 'Apley ch. 9.']
      )
    ] },
    { id: 'which', title: 'Which one, and when', refs: AP, blocks: [
      ifthen('Which one, and when', [
        ['A child’s metaphysis with a thin dense edge, found by chance', 'Non-ossifying fibroma. No treatment.', 'Apley ch. 9.'],
        ['A clear cyst, fracture through it', 'Simple bone cyst. Treat the fracture. Decide on injection or curettage and graft by site and activity.', 'Apley ch. 9.'],
        ['Expansile cyst with fluid levels', 'MRI and biopsy of solid parts. Aneurysmal bone cyst likely. Curettage.', 'Apley ch. 9.'],
        ['Ground-glass lesion, bowing femur', 'Fibrous dysplasia. Fix fracture or impending fracture. Correct deformity with caution.', 'Apley ch. 9.'],
        ['Child, anterior tibial lesion with soap bubbles', 'Osteofibrous dysplasia. Observe. Biopsy if medullary or moth-eaten.', 'Apley ch. 9.'],
        ['Flat vertebra in a child', 'LCH. Biopsy and whole-body check.', 'Apley ch. 9.']
      ], 'Apley 10e ch. 9.')
    ] }
  ]
});

/* ---------------------------------------------------------------- 7. giant cell tumour */
export const oncGct = pack({
  id: 'onc-gct-guide', title: 'Giant Cell Tumour of Bone', place: 'oncGct', updated: '2026-12-31',
  summary: 'The eccentric lytic lesion at the end of a long bone in a young adult: Campanacci grade, extended curettage with adjuvant, denosumab, resection, recurrence and lung metastasis',
  aliases: ['giant cell tumour', 'giant cell tumor', 'GCT', 'GCT of bone', 'osteoclastoma', 'campanacci', 'denosumab', 'RANKL', 'extended curettage', 'cementation', 'phenol', 'distal radius GCT', 'distal femur tumour', 'proximal tibia tumour', 'GCT recurrence', 'sacral GCT', 'brown tumour', 'GCT lung metastasis', 'curettage and cement'],
  badges: ['Apley 10e ch. 9', 'Essential Orthopedics ch. 5'],
  basis: 'Apley and Solomon 10e ch. 9 and Essential Orthopedics ch. 5 (pp. 218 to 219). No denosumab dose or schedule is given: use the oncology team’s protocol',
  tagline: 'Eccentric, lytic, ends in the subchondral plate, age 20 to 45. Extended curettage with an adjuvant for most. Denosumab and resection for the difficult ones.',
  stats: [
    ['About 15%', 'Local recurrence after curettage with an adjuvant (Apley). Plain curettage can recur in up to 60%', 'warn', 'Apley ch. 9; Essential Orthopedics ch. 5.'],
    ['Under 3%', 'Recurrence with modern extended curettage and adjuvants quoted by Essential Orthopedics', 'info', 'Essential Orthopedics ch. 5, p. 218.'],
    ['1 to 5%', 'Lung metastasis, which can be benign, slow or progressive', 'info', 'Essential Orthopedics ch. 5, p. 219.']
  ],
  look: [
    ['Pain and swelling near the knee, distal radius or proximal humerus, age 20 to 45. 5 to 10% present with a fracture.', 'Apley ch. 9.'],
    ['X-ray: eccentric, expansile, lobulated lysis with a narrow zone of transition, no matrix. It abuts the subchondral plate.', 'Apley ch. 9.']
  ],
  act: [
    ['Stage 1 and 2: extended intralesional curettage with an adjuvant (phenol, cement, liquid nitrogen).', 'Apley ch. 9.'],
    ['Stage 3: thorough curettage, or en bloc resection. Denosumab for advanced disease or inoperable sites.', 'Apley ch. 9.'],
    ['Chest CT at diagnosis and in follow-up.', 'Essential Orthopedics ch. 5 (lung metastasis 1 to 5%).']
  ],
  flags: [
    ['Hands and feet or multiple lesions: exclude hyperparathyroidism (brown tumour).', 'Apley ch. 9.'],
    ['Denosumab risks: low calcium, jaw osteonecrosis, atypical fractures.', 'Apley ch. 9.']
  ],
  numbers: ['Campanacci stages 1, 2, 3 (Apley) or radiological types 1, 2, 3 (Essential Orthopedics)', 'Malignant change under 1%', 'Recurrence: grade 1 and 2 about 7%, grade 3 about 29%'],
  key: [
    ['Giant cell tumour is benign but locally aggressive. About 5% of primary bone lesions. Most are Campanacci stage 2 or 3 at diagnosis.', 'Apley ch. 9.'],
    ['It is one of the few tumours that reaches the subchondral bone. Most are in the distal femur, proximal tibia, distal radius or proximal humerus.', 'Apley ch. 9.'],
    ['Extended curettage means a wide window, headlamp, angled curettes, a high-speed burr, pulsatile lavage and an adjuvant. This is what lowers recurrence.', 'Essential Orthopedics ch. 5, p. 218.'],
    ['Denosumab blocks RANKL, the signal that drives the osteoclast-like cells. The response can be dramatic but the side effects are not trivial.', 'Apley ch. 9.']
  ],
  glance: [
    sequence('GCT, in order', 'X-ray and MRI', 'Chest CT', 'Biopsy', 'Campanacci grade', 'Curettage with adjuvant, or resection', 'Follow-up films and chest'),
    cards('By stage', ['Bone', 'Stage 1 or 2', 'Extended curettage and adjuvant', 'ok'], ['Bone', 'Stage 3', 'Curettage, or en bloc resection', 'warn'], ['Bone', 'Inoperable or advanced', 'Denosumab; radiotherapy in the spine or sacrum', 'op'])
  ],
  mistakes: [
    ['Simple curettage and graft with no adjuvant', 'Recurrence can reach 60% because microscopic tumour remains (Essential Orthopedics ch. 5).', 'Extended curettage with a burr, lavage and an adjuvant such as cement or phenol.'],
    ['Cementing a subchondral lesion without protecting the cartilage', 'Cement can crush or degrade articular cartilage and does not strengthen the femoral neck (Essential Orthopedics ch. 5).', 'Leave about 5 mm of subchondral bone and consider graft to thicken it.'],
    ['Using radiotherapy routinely', 'Radiation carries a risk of sarcoma later (Apley ch. 9; Essential Orthopedics ch. 5, 5%).', 'Keep it for places that cannot be cleared: spine, sacrum, aggressive recurrence.']
  ],
  from: 'Apley and Solomon 10e ch. 9; Essential Orthopedics ch. 5, pp. 218 to 219.',
  refs: REFS,
  verify: [
    'Apley and Essential Orthopedics both name “Campanacci” but describe it slightly differently. Apley uses stages by cortical involvement (1 intraosseous, 2 cortical erosion, 3 destruction with soft tissue). Essential Orthopedics uses radiological types (1 sclerotic edge, 2 well defined and thin expanded cortex, 3 ill-defined with breach). Both are shown in the tool.',
    'Recurrence figures differ between the books and with the adjuvant used. Apley: about 15%. Essential Orthopedics: under 3% with the best extended technique and about 7% in grades 1 and 2 against 29% in grade 3.',
    'No denosumab dose, duration or schedule was found in the opened books, so none is given.'
  ],
  parts: [
    { id: 'picture', title: 'Picture and grade', refs: REFS, blocks: [
      quickFig('onc-fig-9-19-gct', 'Giant cell tumour of the proximal tibia (a to e) and distal femur (f to h): an eccentric lytic lesion, a soft-tissue mass in stage 3, a response to 4 months of denosumab (e), and extended curettage with cement in a stage 2 distal femoral lesion (h).', A9('19', '200')),
      table('Campanacci grade', ['Grade', 'Apley (cortex)', 'Essential Orthopedics (radiological type)'], [
        ['1', 'Completely intraosseous', 'Well defined with a sclerotic edge. Little cortical involvement'],
        ['2', 'Cortical erosion without destruction', 'Well defined, no sclerotic edge. Thin expanded cortex, no breach'],
        ['3', 'Cortical destruction with a soft-tissue component', 'Ill-defined edge, cortical breach, soft-tissue extension']
      ], 'Apley 10e ch. 9; Essential Orthopedics ch. 5, p. 218.'),
      link('/classifications/campanacci-gct', 'Campanacci grade tool')
    ], more: [
      facts(
        ['MRI: low on T1, intermediate to high on T2, mixed. CT shows the cortex.', 'Apley ch. 9.'],
        ['Secondary aneurysmal bone cyst changes in about 10%.', 'Apley ch. 9.'],
        ['Malignant change is rare (under 1%): a lytic destructive lesion next to an old GCT, or after radiotherapy.', 'Apley ch. 9.']
      )
    ] },
    { id: 'treat', title: 'How it is treated', refs: REFS, blocks: [
      how(
        ['Confirm and stage', 'MRI of the lesion, chest CT, biopsy. Campanacci grade.', 'Apley ch. 9.'],
        ['Extended curettage', 'A wide cortical window. Headlamp, angled curettes, high-speed burr and pulsatile lavage until the wall is clean.', 'Essential Orthopedics ch. 5, p. 218.'],
        ['Adjuvant to the cavity', 'Phenol, bone cement or liquid nitrogen. Cement kills tumour by heat and monomer for about 1 to 2 mm, and a recurrence shows as a lucent line around it. Liquid nitrogen is largely abandoned for frostbite and bone necrosis.', 'Apley ch. 9; Essential Orthopedics ch. 5, p. 218 to 219.'],
        ['Fill the defect', 'Cement gives early weight-bearing, but protect the joint surface: leave about 5 mm of subchondral bone.', 'Essential Orthopedics ch. 5.'],
        ['Resect when curettage cannot clear it', 'Large joint-surface lesions, or expendable bones, by wide excision and reconstruction with allograft, megaprosthesis or arthrodesis. The distal radius can be reconstructed with the proximal fibula or wrist arthrodesis.', 'Essential Orthopedics ch. 5.'],
        ['Follow up', 'Local films and chest imaging. Most recurrences appear within 2 years. A late recurrence (over 5 years) should raise suspicion of sarcomatous change.', 'Essential Orthopedics ch. 5, p. 219.']
      ),
      warn('Denosumab can cause low calcium, osteonecrosis of the jaw and atypical fractures. Its place in the treatment pathway is still being defined (Apley ch. 9).')
    ], more: [
      facts(
        ['Embolisation for large pelvic and sacral tumours that cannot be resected, or before excision of large tumours.', 'Essential Orthopedics ch. 5.'],
        ['Radiotherapy (megavoltage 35 to 70 Gy) for the spine and sacrum or aggressive recurrence. Multiple recurrences and radiation are linked to malignant change.', 'Essential Orthopedics ch. 5.'],
        ['Pulmonary metastases occur in 1 to 5%, about 3 to 4 years after diagnosis. They may regress, stay, or progress, and can be resected.', 'Essential Orthopedics ch. 5, p. 219.']
      )
    ] },
    { id: 'which', title: 'Which one, and when', refs: REFS, blocks: [
      ifthen('Which one, and when', [
        ['Stage 1 or 2, joint surface can be saved', 'Extended curettage with adjuvant. Cement or graft.', 'Apley ch. 9; Essential Orthopedics ch. 5.'],
        ['Stage 3, soft-tissue mass, but bone can be saved', 'Thorough curettage. Consider denosumab beforehand.', 'Apley ch. 9.'],
        ['Large joint-surface destruction, or recurrence that cannot be cleared', 'En bloc resection with reconstruction.', 'Apley ch. 9; Essential Orthopedics ch. 5.'],
        ['Spine, sacrum or pelvis that cannot be resected', 'Denosumab. Embolisation. Radiotherapy as a last choice.', 'Apley ch. 9; Essential Orthopedics ch. 5.'],
        ['Hand or foot, or multiple lesions', 'Check calcium and parathyroid hormone for a brown tumour.', 'Apley ch. 9.']
      ], 'Apley 10e ch. 9; Essential Orthopedics ch. 5.')
    ] }
  ]
});
