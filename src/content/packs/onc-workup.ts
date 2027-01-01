import { APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, how, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const A9 = (n: string, page: string) => APLEY_FIG(`9.${n}`, page);
const REFS = ['apley10-ch9-tumours', 'eo-ch5-bone-tumours'];

/* ---------------------------------------------------------------- 1. diagnosing */
export const oncDiagnosing = pack({
  id: 'onc-diagnosing-guide', title: 'Diagnosing a Bone Tumour: History, Examination, Work-up Order', place: 'oncWork', updated: '2026-12-31',
  summary: 'Suspect early, ask the right questions, take X-rays, scan the whole bone, look for a primary or for spread, and biopsy last. Tumour look-alikes that fool the eye',
  aliases: ['bone tumour', 'bone tumor', 'night pain', 'suspicious bone lesion', 'bone lump', 'sarcoma work up', 'tumour work up', 'red flags bone tumour', 'myositis ossificans', 'tumour mimics', 'unexplained bone pain', 'lump work up', 'hadi ka tumor', 'bone cancer'],
  badges: ['Apley 10e ch. 9', 'Essential Orthopedics ch. 5'],
  basis: 'Apley and Solomon 10e ch. 9 (Stevenson and Parry) and Essential Orthopedics ch. 5. No NICE sarcoma guideline text was opened',
  tagline: 'Night pain that does not settle, or a lump over 5 cm or deep to the fascia, is a tumour until it is shown otherwise. Image and stage first, biopsy last.',
  stats: [
    ['8.2 per million', 'Primary bone sarcoma in the UK: rare, so it is missed', 'info', 'Apley ch. 9: UK figure, 0.2% of all new cancers.'],
    ['Over 5 cm or deep', 'A soft-tissue lump treated as sarcoma until proved otherwise', 'op', 'Apley ch. 9.'],
    ['15%', 'Bone lesion plus a past cancer turns out to be a different cancer', 'warn', 'Apley ch. 9.']
  ],
  look: [
    ['Pain that is worse at night, does not settle with simple analgesia, or persists after an injury. Past tumour, family history, earlier radiotherapy.', 'Apley ch. 9: the worrying features of the history.'],
    ['A lump or swelling only appears once the tumour is outside the bone. Pelvic tumours give referred pain in the abdomen, back or leg.', 'Apley ch. 9.']
  ],
  act: [
    ['X-rays first, then MRI of the whole bone before any biopsy.', 'Apley ch. 9; Essential Orthopedics ch. 5 (biopsy at the end of staging).'],
    ['Older patient or past cancer: look for a primary (chest, abdomen and pelvis CT, PSA, serum electrophoresis, calcium).', 'Apley ch. 9.'],
    ['Check CRP and ESR in everyone: infection is a great mimic.', 'Apley ch. 9.']
  ],
  flags: [
    ['A haematoma does not just happen. If the story does not fit, think sarcoma.', 'Apley ch. 9, Figure 9.5.'],
    ['A recent injury does not rule out a tumour.', 'Apley ch. 9.']
  ],
  numbers: ['Fracture at presentation: osteosarcoma 5 to 12%, chondrosarcoma up to 21%', 'Over 70 years: metastases outnumber all primary bone tumours'],
  key: [
    ['Age narrows the field: osteosarcoma and Ewing sarcoma in the young, chondrosarcoma in the older, metastasis and myeloma after 40.', 'Apley ch. 9: age is a consistent feature of the primary bone tumours.'],
    ['Pain is the commonest symptom, and night pain is the one that should always worry you.', 'Apley ch. 9.'],
    ['Biopsy comes after imaging and staging, never before.', 'Essential Orthopedics ch. 5: biopsy is done at the end of staging, because a biopsy changes the images.'],
    ['Infection and other look-alikes are common: check CRP and ESR and send tissue for culture as well as histology.', 'Apley ch. 9.']
  ],
  glance: [
    sequence('Work-up in order', 'History and examination', 'X-rays', 'Blood tests', 'MRI of the whole bone', 'Staging scans', 'Plan the biopsy'),
    cards('Think of a tumour when', ['Moon', 'Night pain', 'Not relieved by simple analgesia', 'warn'], ['Ruler', 'Lump over 5 cm or deep', 'Soft tissue: sarcoma until shown otherwise', 'op'], ['Bone', 'Fracture from a small fall', 'Or a pattern that is unusual for the age', 'warn']),
    dodont(['Ask about night pain and past cancer', 'Scan the whole bone', 'Send tissue for culture and histology'], ['Biopsy before the MRI', 'Evacuate a “haematoma” with no injury', 'Let a recent injury close the question'])
  ],
  mistakes: [
    ['Calling a lump a haematoma when there was no injury', 'A thigh “haematoma” in a 48-year-old on no anticoagulant was a high-grade sarcoma. Repeated evacuation spread it, and the limb needed a hip disarticulation (Apley Figure 9.5).', 'Examine for the cause, scan with MRI, and refer before any evacuation.'],
    ['Biopsy before the scans', 'A biopsy changes the tissue on MRI, and a badly placed tract can make limb salvage impossible (Apley ch. 9; Essential Orthopedics ch. 5).', 'Finish the imaging and staging, then plan the biopsy with the surgeon who will operate.'],
    ['Letting a recent injury end the enquiry', 'Pain that persists after an injury, or a fracture from a trivial fall, can be the first sign of a tumour (Apley ch. 9).', 'Re-image if the pain is out of proportion or does not settle.']
  ],
  from: 'Apley and Solomon 10e ch. 9; Essential Orthopedics ch. 5.',
  refs: REFS,
  verify: [
    'Read in full: Apley ch. 9 (epidemiology, presentation, investigations, mimics). No NICE or other national sarcoma pathway was opened, so referral timings are not given.',
    'Apley gives UK incidence only (bone sarcoma 8.2 per million; soft-tissue sarcoma 45 per million). Indian figures were not found in the project books.'
  ],
  parts: [
    { id: 'clues', title: 'What to ask and look for', refs: REFS, blocks: [
      quickFig('onc-fig-9-5-haematoma', 'A “haematoma” of the outer thigh in a 48-year-old on no anticoagulant. Repeated evacuation did not settle it. It was a high-grade sarcoma that needed a hip disarticulation.', A9('5', '186')),
      facts(
        ['Age: osteosarcoma and Ewing sarcoma mostly in children, adolescents and young adults. Chondrosarcoma is commoner in older patients. With rising age a lesion is more likely a metastasis.', 'Apley ch. 9.'],
        ['Worrying history: pain (especially night pain), pain not helped by simple analgesia, pain after an injury that will not settle, an earlier benign or malignant lesion, family history, earlier radiotherapy.', 'Apley ch. 9.'],
        ['Slow tumours (chondrosarcoma, chordoma) can be present for years before diagnosis. Others are months.', 'Apley ch. 9.'],
        ['Swelling means the tumour has left the bone. Numbness or paraesthesia suggests a nerve is pressed. Progressive neurological loss suggests the tumour is invading the nerve.', 'Apley ch. 9.'],
        ['Think of a lesion under a fracture when a child breaks a bone in a fall from standing height, or after a supracondylar femoral fracture in a child, or a lesser trochanter avulsion in an adult, or a diaphyseal fracture in an older patient.', 'Apley ch. 9.'],
        ['Soft-tissue lump: any superficial lump over 5 cm and every deep lump is a sarcoma until proved otherwise.', 'Apley ch. 9.']
      )
    ], more: [
      facts(
        ['Examination: swelling and tenderness over the bone are commonest. Joint movement is limited if the joint is irritated or invaded. Fever and other whole-body signs are rare unless presentation is very late.', 'Apley ch. 9.'],
        ['Older patient: look for symptoms of another cancer. The usual primaries that spread to bone are bronchus, breast, prostate, kidney and thyroid.', 'Apley ch. 9.']
      )
    ] },
    { id: 'order', title: 'Work-up in order', refs: REFS, blocks: [
      how(
        ['History and examination', 'Age, night pain, injury, past cancer, family history, lump, nerve signs. In an older patient look for another cancer.', 'Apley ch. 9: the investigation of a suspicious lesion starts with history and examination.'],
        ['X-rays of the bone', 'Note where in the bone, solitary or multiple, and the edge of the lesion. Some pictures are diagnostic on their own (osteochondroma, non-ossifying fibroma, osteoid osteoma).', 'Apley ch. 9.'],
        ['Blood tests', 'CRP and ESR for infection. PSA and serum electrophoresis with urine Bence-Jones protein for prostate cancer and myeloma. Calcium. Alkaline phosphatase (raised in Paget disease). Parathyroid hormone if a brown tumour is suspected.', 'Apley ch. 9.'],
        ['MRI of the whole bone', 'Shows the extent inside the bone, in the joint and in the soft tissue. The whole bone is imaged to find satellite and skip lesions. Do it before the biopsy.', 'Apley ch. 9: MRI is also done before biopsy because the tissue characteristics may change after it.'],
        ['Staging scans', 'CT chest for lung metastases. Bone scan for skip lesions and other bones. CT of chest, abdomen and pelvis when the lesion may be a metastasis from an unknown primary.', 'Apley ch. 9.'],
        ['Plan the biopsy', 'With the surgeon who will do the definitive operation. See the biopsy page.', 'Apley ch. 9; Essential Orthopedics ch. 5.']
      ),
      link('/topic/onc-biopsy-guide', 'Biopsy of a bone tumour'),
      link('/topic/rad-bone-lesion-guide', 'How to read the X-ray of a bone lesion', 'Margin, periosteal reaction, matrix')
    ] },
    { id: 'mimics', title: 'Things that look like a tumour', refs: REFS, blocks: [
      quickFig('onc-fig-9-6-myositis', 'Myositis ossificans in a 13-year-old after a thigh knock: fluffy calcification in the soft tissue (a), a clear plane from the femur on CT (b) and marked oedema on MRI (c). It settled without treatment.', A9('6', '187')),
      table('Look-alikes and how to tell them', ['Look-alike', 'What gives it away'], [
        ['Soft-tissue haematoma', 'The history does not fit. Rapid onset after injury. If there was no injury, think sarcoma.'],
        ['Myositis ossificans', 'Painful swelling after injury. The density becomes better defined and the pain settles. Remove only once the bone has matured on bone scan.'],
        ['Stress fracture', 'Young adult, pain near a large joint, a dubious area of cortex with periosteal bone. Healing callus on a biopsy can be mistaken for the osteoid of osteosarcoma.'],
        ['Tendon avulsion (children and adolescents)', 'Sport, sites of tendon insertion around the hip and knee (iliac crest, ischial tuberosity, lesser trochanter).'],
        ['Infection', 'Metaphyseal pain and swelling in the young. Radiographs can mislead and blood tests can be normal. Brodie abscess, onion-skin periostitis. Biopsy for histology and culture.'],
        ['Gout tophus', 'A poorly defined excavation at a bone end. Usually a known diagnosis. Biopsy if in doubt.'],
        ['Osteopetrosis, osteopoikilosis, melorheostosis', 'Dense bone, many bone islands, “dripping candle wax” cortex. The picture is the diagnosis.']
      ], 'Apley 10e ch. 9, “Bone tumour mimics”.')
    ], more: [
      quickFig('onc-fig-9-7-infection', 'Osteomyelitis that looked like a tumour: a lytic proximal tibial lesion (a), a fluid-filled cavity with rim enhancement on MRI (b), and treatment with curettage and antibiotic bone graft (c). The 12-year-old’s femur (d) looks like Ewing sarcoma, but biopsy showed infection.', A9('7', '188')),
      pearl('If the picture and the story do not match, discuss the case with a specialist centre before any operation.')
    ] },
    { id: 'which', title: 'Which one, and when', refs: REFS, blocks: [
      ifthen('Which one, and when', [
        ['An X-ray with a diagnostic picture (osteochondroma, non-ossifying fibroma, osteoid osteoma)', 'The X-ray may be enough. No biopsy is needed to name it.', 'Apley ch. 9: some lesions show pathognomonic features.'],
        ['A lesion the radiologist cannot name', 'MRI of the whole bone, then staging tests, then a planned biopsy.', 'Apley ch. 9.'],
        ['Destructive lesion over 40 years', 'Think metastasis or myeloma first. Look for the primary, then biopsy.', 'Apley ch. 9.'],
        ['Child with pain, fever and a lytic lesion', 'Keep infection on the list. CRP, ESR, biopsy with culture.', 'Apley ch. 9.'],
        ['Deep or large soft-tissue lump', 'MRI first, then biopsy by the treating team. Never an unplanned excision.', 'Apley ch. 9.']
      ], 'Apley 10e ch. 9.')
    ] }
  ]
});

/* ---------------------------------------------------------------- 2. biopsy */
export const oncBiopsy = pack({
  id: 'onc-biopsy-guide', title: 'Biopsy of a Bone Tumour', place: 'oncWork', updated: '2026-12-31',
  summary: 'Core needle or open biopsy, where the tract goes, how to take it, what to send, and the mistakes that cost a limb',
  aliases: ['bone biopsy', 'tumour biopsy', 'tumor biopsy', 'jamshidi', 'trephine biopsy', 'core needle biopsy', 'open biopsy', 'biopsy tract', 'FNAC bone', 'frozen section', 'sarcoma biopsy', 'incision biopsy', 'needle biopsy bone', 'biopsy of a lump'],
  badges: ['Apley 10e ch. 9', 'Essential Orthopedics ch. 5'],
  basis: 'Apley and Solomon 10e ch. 9 and Essential Orthopedics ch. 5 (pp. 171 to 172). No specialist-society biopsy guideline was opened',
  tagline: 'Biopsy is the gold standard, and the tract is part of the tumour. Plan it with the surgeon who will operate, take it after staging, and take it once.',
  stats: [
    ['4 samples', 'At least four pieces, because sarcomas differ from one area to the next', 'info', 'Essential Orthopedics ch. 5.'],
    ['Longitudinal', 'The incision in a limb follows the line of the later operation', 'ok', 'Essential Orthopedics ch. 5.'],
    ['No drain', 'Avoid. If one is needed, bring it out in line with the wound', 'warn', 'Apley ch. 9; Essential Orthopedics ch. 5.']
  ],
  look: [
    ['The tract is contaminated by tumour. It must be excised with the specimen at the definitive operation.', 'Apley ch. 9.'],
    'Core needle biopsy (Jamshidi) under X-ray screening or CT is now the usual first biopsy'
  ],
  act: [
    ['Plan with the surgeon who will do the definitive surgery, after imaging and staging.', 'Apley ch. 9; Essential Orthopedics ch. 5.'],
    ['Take representative tissue, with guidance, and send histology and microbiology.', 'Apley ch. 9.'],
    ['Splint if there is a risk of fracture.', 'Apley ch. 9.']
  ],
  flags: [
    ['Do not biopsy at the time of fixing a pathological fracture unless the patient already has known metastatic cancer.', 'Apley ch. 9.'],
    ['Do not use an Esmarch bandage to exsanguinate the limb: it may rupture the tumour.', 'Essential Orthopedics ch. 5.']
  ],
  numbers: ['Open biopsy: smallest incision, one muscle belly, longitudinal', 'Hole in bone: oblong with rounded ends, not rectangular'],
  key: [
    ['The biopsy tract must be placed so that it can be removed completely at the definitive operation.', 'Apley ch. 9: the tract is a possible route for tumour cells into normal tissue.'],
    ['Needle biopsy is the first choice in most centres. Open biopsy is for a non-diagnostic needle biopsy or when the needle would risk a nerve or vessel.', 'Apley ch. 9.'],
    ['Always send tissue for culture as well as histology.', 'Apley ch. 9: infection mimics tumour.'],
    ['The pathologist should be experienced and should see the images.', 'Apley ch. 9; Essential Orthopedics ch. 5: a small sample needs radiology, pathology and surgeon read together.']
  ],
  glance: [
    sequence('Biopsy, in order', 'Finish staging', 'Plan with the operating surgeon', 'Needle if it will give tissue', 'Open only if it will not', 'Histology and culture', 'Splint if at risk'),
    dodont(['Longitudinal incision, one muscle, away from the neurovascular bundle', 'Remove the tourniquet and secure haemostasis before closing', 'Plug the bone window with cement or bone wax'], ['Cross intermuscular planes', 'Use an Esmarch bandage', 'Leave a drain out of line with the wound'])
  ],
  mistakes: [
    ['Biopsy through the wrong plane or at the wrong place', 'The tract contaminates normal tissue and can make limb salvage impossible (Apley ch. 9; Essential Orthopedics ch. 5).', 'Plan the tract with the surgeon who will do the resection.'],
    ['Sending tissue for histology only', 'Osteomyelitis can look like a tumour and the opposite is also true (Apley ch. 9).', 'Send a sample for microbiology as well.'],
    ['Taking the biopsy while fixing a pathological fracture', 'A tumour that is not diagnosed is fixed wrongly and spread by reaming (Apley ch. 9 allows it only if cancer is already known).', 'Biopsy first, then decide; splint in the meantime.']
  ],
  from: 'Apley and Solomon 10e ch. 9 (p. 185 to 186); Essential Orthopedics ch. 5 (pp. 171 to 172).',
  refs: REFS,
  verify: [
    'Added from the Target Ortho lecture “General principles and approach to bone tumours” (Dr Rajat Gupta), shared by the user: a teaching deck with hand-written notes, read from slide images. Its points are marked “Lecture”. No figures were copied. Percentages it quotes from papers (Mankin 1996, Seng 2013) were not checked against the papers.',
    'Read in full: Apley ch. 9 (biopsy principles) and Essential Orthopedics ch. 5 (biopsy techniques and open biopsy rules).',
    'The two books differ in emphasis only. Essential Orthopedics suggests four or more samples and a frozen section; Apley does not give a number.'
  ],
  parts: [
    { id: 'rules', title: 'Principles, in order', refs: REFS, blocks: [
      quickFig('onc-fig-9-4-biopsy', 'Core needle biopsy: the Jamshidi needles (a), under fluoroscopy (b) and under CT (c).', A9('4', '186')),
      how(
        ['Finish the imaging first', 'Staging before biopsy, so the MRI is not spoiled and the whole tumour is known.', 'Essential Orthopedics ch. 5: biopsy is done at the end of staging.'],
        ['Plan with the operating surgeon', 'The track must lie inside the future incision and be removed with the specimen.', 'Apley ch. 9: the tract is planned with the surgeon who will do the definitive surgery.'],
        ['Choose the method', 'Core needle first where it can give enough tissue. Open biopsy if the needle result does not fit the images, or the needle would risk nerves or vessels.', 'Apley ch. 9; Essential Orthopedics ch. 5.'],
        ['Take the tissue', 'From representative tissue, using image guidance to avoid a sampling error. In an open biopsy take a block of the boundary zone, including normal tissue, pseudocapsule and tumour.', 'Apley ch. 9.'],
        ['Close well', 'Complete haemostasis. Release the tourniquet before closure. Fill a bone window with bone wax or cement.', 'Apley ch. 9.'],
        ['Send it properly', 'Histology and microbiology. An experienced pathologist, who sees the X-rays and MRI.', 'Apley ch. 9; Essential Orthopedics ch. 5.']
      )
    ] },
    { id: 'open', title: 'How an open biopsy is done', refs: REFS, blocks: [
      facts(
        ['Smallest possible incision over the representative part of the lesion, along the long axis of the limb. It must be removable in the later operation.', 'Essential Orthopedics ch. 5.'],
        ['The shortest direct path, through one muscle belly if there is no choice. Avoid planes close to the neurovascular bundle, important flaps, and muscles that will be needed.', 'Essential Orthopedics ch. 5.'],
        ['A tourniquet helps visibility. Do not exsanguinate with an Esmarch bandage.', 'Essential Orthopedics ch. 5.'],
        ['Use a knife or curette for the sample. Take at least four pieces, because sarcomas are patchy.', 'Essential Orthopedics ch. 5.'],
        ['A hole in bone that is oblong with rounded ends keeps more strength than a rectangular one. A wider hole weakens bone more than a longer one.', 'Essential Orthopedics ch. 5.'],
        ['Avoid drains. If one is used, it exits in line with the wound, 1 to 2 cm beyond the end of the incision, so the tract is removed with the biopsy track.', 'Apley ch. 9; Essential Orthopedics ch. 5.'],
        ['A frozen section from the lesion (not normal tissue) shows that diagnostic tissue was taken. If it is not a tumour, send everything for culture. Give no antibiotic until cultures are taken.', 'Essential Orthopedics ch. 5.']
      )
    ], more: [
      table('Needle against open biopsy', ['', 'Core needle', 'Open'], [
        ['Tissue', 'Small, can be non-diagnostic, sampling error possible', 'Larger, shows the relation to soft tissue'],
        ['Contamination', 'Least', 'More, so the incision must be planned'],
        ['Use', 'First choice in most centres, and for spine and pelvis', 'When needle and imaging do not agree, or in low-grade tumours']
      ], 'Essential Orthopedics ch. 5, pp. 171 to 172.')
    ] },
    { id: 'lecture', title: 'Exam points: who, which lesion, which route', refs: [...REFS, 'targetortho-gp-bone-tumours'], blocks: [
      facts(
        ['Who biopsies: the orthopaedic oncologist, or an interventional radiologist working with the surgical team.', 'Lecture: Gupta, Target Ortho.'],
        ['Complications and changes in outcome were 2 to 12 times more frequent when the biopsy was done at the referring centre instead of the treatment centre (Mankin, Musculoskeletal Tumor Society study, shown in the lecture).', 'Lecture: Gupta, Target Ortho, quoting Mankin et al. 1996. The paper itself was not opened.'],
        ['Do not biopsy a latent “touch me not” lesion that is classic on X-ray: NOF, fibrous dysplasia, osteochondroma, bone island, bone infarct, or calcaneal lipoma (cockade sign).', 'Lecture: Gupta, Target Ortho.'],
        ['Core needle biopsy: sensitivity 90 to 95%, specificity 95 to 100%, positive predictive value 100%, negative predictive value 80%. A negative core can still be wrong.', 'Lecture: Gupta, Target Ortho, quoting Seng et al. 2013. The paper itself was not opened.'],
        ['Needle biopsy costs less, is a day-care procedure, hurts less and contaminates less. Open biopsy gives more material, which matters for research and for an inexperienced pathologist.', 'Lecture: Gupta, Target Ortho.'],
        ['The ideal biopsy: shortest route, in line with the future incision, by the surgeon who will operate, through one entry only, not through a joint, avoiding the neurovascular bundle, from the periphery of the lesion (the centre is often necrotic).', 'Lecture: Gupta, Target Ortho; Apley ch. 9; Essential Orthopedics ch. 5.'],
        ['Oval window, no flaps, no transverse incision, good haemostasis, drain in line with the incision and close to it, do not exsanguinate if a tourniquet is used, and do not divide the specimen.', 'Lecture: Gupta, Target Ortho.']
      ),
      table('Which route', ['Site', 'Use', 'Avoid'], [
        ['Proximal humerus', 'Through the anterior deltoid', 'The deltopectoral interval (contaminates both muscles)'],
        ['Distal femur', 'Through vastus lateralis (or medialis for a medial lesion), through muscle, never between muscles', 'Intermuscular planes'],
        ['Proximal tibia', 'Anteromedial, through the tibialis anterior or subcutaneous bone', 'Midline: the knee may be contaminated']
      ], 'Lecture: Gupta, Target Ortho, slides on biopsy tracts (after Liu et al., RadioGraphics 2007, core needle biopsy).')
    ] },
    { id: 'traps', title: 'The two traps', refs: REFS, blocks: [
      warn('Biopsy at the time of fixing a pathological fracture is accepted only if the patient already has known metastatic cancer. In a solitary lesion with a past history of cancer, biopsy first and treat after the diagnosis (Apley ch. 9).'),
      warn('If a fracture is likely after the biopsy, splint the bone (Apley ch. 9).'),
      link('/topic/onc-soft-tissue-guide', 'The unplanned excision of a soft-tissue lump')
    ] },
    { id: 'which', title: 'Which one, and when', refs: REFS, blocks: [
      ifthen('Which one, and when', [
        ['The images suggest one clear diagnosis and a needle can reach it', 'Core needle biopsy with fluoroscopy or CT.', 'Apley ch. 9.'],
        ['Needle result does not fit the images, or the lesion is low grade', 'Open biopsy by the surgeon who will do the operation.', 'Essential Orthopedics ch. 5.'],
        ['Needle would pass close to a nerve or vessel', 'Open biopsy.', 'Apley ch. 9.'],
        ['Fracture through a lesion, cancer not known', 'Splint, stage, then biopsy.', 'Apley ch. 9.'],
        ['Fracture through a lesion, metastatic cancer already known', 'Biopsy may be taken at the time of fixation.', 'Apley ch. 9.']
      ], 'Apley 10e ch. 9; Essential Orthopedics ch. 5.')
    ] }
  ]
});

/* ---------------------------------------------------------------- 3. X-ray finder */
export const oncXrayFinder = pack({
  id: 'onc-xray-finder-guide', title: 'Most Likely Diagnosis from the X-ray: Age, Site, Appearance', place: 'oncWork', updated: '2026-12-31',
  summary: 'A finder: patient age, part of the bone (epiphysis, metaphysis, diaphysis) and the edge of the lesion give a short list of likely diagnoses',
  aliases: ['bone tumour xray finder', 'bone lesion differential', 'tumour diagnosis by age', 'epiphyseal lesion', 'metaphyseal lesion', 'diaphyseal lesion', 'well circumscribed lesion', 'ill defined lesion', 'sclerotic lesion', 'lytic lesion differential', 'giant cell tumour age', 'chondroblastoma epiphysis', 'what is this bone lesion', 'tumour by age', 'vertebral body tumour', 'posterior element tumour'],
  badges: ['Apley 10e ch. 9', 'Essential Orthopedics ch. 5'],
  basis: 'Apley and Solomon 10e ch. 9 (Table 9.5, Figure 9.3, Box 9.1) and Essential Orthopedics ch. 5 (Table 5). Read with the radiology page, which explains the signs',
  tagline: 'Age and site first, then the edge. Well-defined usually means benign, ill-defined means malignant or metastatic. Over 35, metastases are likely.',
  stats: [
    ['Over 35', 'Metastasis becomes increasingly likely, especially with a past cancer', 'warn', 'Apley ch. 9.'],
    ['Epiphysis', 'Child: chondroblastoma or infection. Adult: clear-cell chondrosarcoma or giant cell tumour', 'info', 'Apley ch. 9.'],
    ['Well-defined', 'Tends to be benign. Ill-defined tends to be malignant or metastatic', 'info', 'Apley ch. 9.']
  ],
  look: [
    ['Eight questions: age, which bone, where in the bone, lytic or blastic, bone response, periosteal reaction, soft-tissue mass, matrix, solitary or multiple.', 'Apley ch. 9, Box 9.1.'],
    'Use the finder to make a short list, not to name the tumour'
  ],
  act: [
    ['Place the lesion: age band, then part of the bone, then the edge.', 'Apley ch. 9.'],
    ['Read the signs of aggression on the radiology page.', 'Apley ch. 9; Essential Orthopedics ch. 5 (Lodwick).'],
    ['Plan MRI and biopsy by the work-up page.', 'Apley ch. 9.']
  ],
  flags: [
    ['A past cancer does not mean the same cancer: 15% of such lesions are another cancer.', 'Apley ch. 9.'],
    ['Infection can sit in any column of the finder.', 'Apley ch. 9, Table 9.5.']
  ],
  numbers: ['Age bands: 0 to 10, 10 to 20, 20 to 40, over 40', 'Spine: body (GCT, haemangioma, LCH, metastasis, chordoma, myeloma), posterior elements (ABC, osteoid osteoma, osteoblastoma)'],
  key: [
    ['Age band is the strongest filter: before 10 years the list is short, after 40 it is mostly metastasis, myeloma and chondrosarcoma.', 'Apley ch. 9, Table 9.5.'],
    ['The part of the bone narrows it further. Epiphysis: chondroblastoma in a child, giant cell tumour or clear-cell chondrosarcoma in an adult.', 'Apley ch. 9, Figure 9.3.'],
    ['Edge: well-demarcated is mostly benign, ill-defined is more likely malignant or metastatic.', 'Apley ch. 9.'],
    ['In the spine, tumours of the vertebral body and of the posterior elements are different lists.', 'Essential Orthopedics ch. 5, Table 5.']
  ],
  glance: [
    cards('Part of the bone', ['Bone', 'Epiphysis', 'Chondroblastoma, giant cell tumour, clear-cell chondrosarcoma', 'info'], ['Bone', 'Metaphysis', 'Osteosarcoma, enchondroma, osteochondroma, ABC, GCT', 'info'], ['Bone', 'Diaphysis', 'Ewing, adamantinoma, osteoid osteoma, fibrous dysplasia', 'info']),
    dodont(['Start with age', 'Name the part of the bone', 'Describe the edge'], ['Name a tumour from one film', 'Forget infection', 'Skip the metastasis list over 40'])
  ],
  mistakes: [
    ['Reading the film without the age', 'The same picture is a different diagnosis at 8, 18 and 60 years (Apley ch. 9, Table 9.5).', 'Put the age band first, then the part of the bone.'],
    ['Calling a well-defined lesion benign and stopping', 'Giant cell tumour, chondrosarcoma and others can be well defined (Apley ch. 9).', 'Use MRI to see the extent and the cartilage cap or soft-tissue mass.'],
    ['Assuming the past cancer is the cause', 'In 15% of patients with a bone lesion and a past cancer the lesion was a different cancer (Apley ch. 9).', 'Biopsy a solitary lesion.']
  ],
  from: 'Apley and Solomon 10e ch. 9, Table 9.5 and Figure 9.3; Essential Orthopedics ch. 5, Table 5.',
  refs: REFS,
  verify: [
    'Added from the Target Ortho lecture “General principles and approach to bone tumours” (Dr Rajat Gupta), shared by the user: a teaching deck with hand-written notes, read from slide images. Its points are marked “Lecture”. No figures were copied. Percentages it quotes from papers (Mankin 1996, Seng 2013) were not checked against the papers.',
    'Table 9.5 and Figure 9.3 are reproduced as written in Apley; the short lists are possibilities, not diagnoses.',
    'The signs of aggression (margin, periosteal reaction, matrix) are on the radiology page and were not re-read here.'
  ],
  parts: [
    { id: 'site', title: 'Where in the bone', refs: REFS, blocks: [
      quickFig('onc-fig-9-3-sites', 'The part of the bone where each lesion usually sits. A lesion in an unusual place makes the diagnosis less likely.', A9('3', '184')),
      facts(
        ['Epiphysis: chondroblastoma, giant cell tumour, clear-cell chondrosarcoma.', 'Apley ch. 9, Figure 9.3.'],
        ['Metaphysis: osteosarcoma, enchondroma, osteochondroma, aneurysmal bone cyst, non-ossifying fibroma, simple bone cyst, giant cell tumour.', 'Apley ch. 9, Figure 9.3.'],
        ['Diaphysis: Ewing sarcoma and other round-cell tumours, fibrous dysplasia, osteoid osteoma, adamantinoma, chondromyxoid fibroma.', 'Apley ch. 9, Figure 9.3.']
      )
    ] },
    { id: 'age', title: 'Age and the edge of the lesion', refs: REFS, blocks: [
      table('Possible diagnoses by age and appearance', ['Age (years)', 'Well-circumscribed', 'Ill-defined', 'Sclerotic'], [
        ['0 to 10', 'Eosinophilic granuloma, simple bone cyst', 'Eosinophilic granuloma, Ewing sarcoma, leukaemia', 'Osteosarcoma'],
        ['10 to 20', 'Non-ossifying fibroma, osteoblastoma, fibrous dysplasia, eosinophilic granuloma, simple and aneurysmal bone cyst, chondroblastoma, chondromyxoid fibroma', 'Ewing sarcoma, eosinophilic granuloma, osteosarcoma', 'Osteosarcoma, fibrous dysplasia, eosinophilic granuloma, osteoid osteoma, osteoblastoma'],
        ['20 to 40', 'Giant cell tumour, enchondroma, low-grade chondrosarcoma, brown tumour, osteoblastoma', 'Giant cell tumour', 'Enchondroma, bone island, parosteal osteosarcoma, burnt-out lesions'],
        ['Over 40', 'Metastases, myeloma, geode', 'Metastases, myeloma, high-grade chondrosarcoma', 'Metastases, bone island'],
        ['All ages', 'Infection', 'Infection', 'Infection']
      ], 'Apley 10e ch. 9, Table 9.5 (p. 184).')
    ], more: [
      table('Spine', ['Vertebral body', 'Posterior elements'], [
        ['Giant cell tumour, haemangioma, eosinophilic granuloma, metastases, chordoma, myeloma', 'Aneurysmal bone cyst, osteoid osteoma, osteoblastoma']
      ], 'Essential Orthopedics ch. 5, Table 5, p. 165.')
    ] },
    { id: 'seven', title: 'Seven-step read: the exam and OPD method', refs: [...REFS, 'targetortho-gp-bone-tumours'], blocks: [
      how(
        ['1. Age', 'Skeletally immature or mature? ABC and chondroblastoma in the immature, giant cell tumour in the mature (growth plates closed).', 'Lecture: Gupta, Target Ortho.'],
        ['2. Location', 'Epiphysis, metaphysis or diaphysis along the bone, and cortex or medulla across it.', 'Lecture: Gupta, Target Ortho.'],
        ['3. Type of lesion', 'Geographic (well defined: cysts, NOF, GCT, chondroblastoma), moth-eaten (myeloma, many malignant), permeative (Ewing, osteosarcoma, metastasis, leukaemia).', 'Lecture: Gupta, Target Ortho; Apley ch. 9.'],
        ['4. Matrix', 'None (GCT, ABC, Ewing), fibrous (ground glass), chondroid (popcorn), osseous (ivory, osteosarcoma).', 'Lecture: Gupta, Target Ortho.'],
        ['5. Zone of transition', 'Narrow means benign and slow. Wide means malignant and fast.', 'Lecture: Gupta, Target Ortho; Essential Orthopedics ch. 5 (Lodwick).'],
        ['6. Periosteal reaction', 'Solid: infection or osteoid osteoma. Onion peel: Ewing. Sunburst and Codman triangle: osteosarcoma.', 'Lecture: Gupta, Target Ortho; Apley ch. 9.'],
        ['7. Soft-tissue component', 'GCT and the malignant tumours can break out. A benign lesion with a mass is rare.', 'Lecture: Gupta, Target Ortho.']
      ),
      table('Age: the usual suspects', ['Age', 'Benign', 'Malignant'], [
        ['0 to 10 years', 'Simple bone cyst, eosinophilic granuloma', 'Ewing sarcoma, leukaemia'],
        ['10 to 20 years', 'NOF, fibrous dysplasia, simple bone cyst, ABC, osteochondroma, chondroblastoma, osteoid osteoma, chondromyxoid fibroma', 'Osteosarcoma, Ewing sarcoma'],
        ['20 to 40 years', 'Giant cell tumour, enchondroma', 'Chondrosarcoma, adamantinoma'],
        ['Over 40 years', 'Fibrous dysplasia (mostly incidental)', 'Metastasis, myeloma, lymphoma, chondrosarcoma, secondary osteosarcoma']
      ], 'Lecture: Gupta, Target Ortho, slide 4 (a teaching summary: ages overlap).'),
      table('Location along the bone', ['Part of bone', 'Think of'], [
        ['Epiphysis', 'Giant cell tumour (mature), chondroblastoma, clear cell chondrosarcoma'],
        ['Metaphysis', 'Osteochondroma, enchondroma, simple and aneurysmal bone cyst, NOF, fibrous dysplasia, osteosarcoma, chondrosarcoma, Ewing sarcoma'],
        ['Diaphysis', 'NOF, fibrous dysplasia, osteofibrous dysplasia, adamantinoma, Ewing sarcoma (about 50% diaphyseal), rarely osteosarcoma; myeloma and metastasis in the older'],
        ['Cortex', 'NOF, osteofibrous dysplasia, adamantinoma, osteoid osteoma, rarely metastasis'],
        ['Medulla', 'Cysts, enchondroma, giant cell tumour, myeloma, metastasis']
      ], 'Lecture: Gupta, Target Ortho; Essential Orthopedics ch. 5, Table 5.')
    ] },
    { id: 'mcq', title: 'Exam one-liners: the sign and the diagnosis', refs: REFS, blocks: [
      table('Classic signs', ['X-ray sign', 'Think of', 'Page'], [
        ['Nidus, night pain relieved by NSAIDs', 'Osteoid osteoma', 'Benign forming'],
        ['Popcorn or ring calcification', 'Cartilage tumour (enchondroma or chondrosarcoma)', 'Chondrosarcoma'],
        ['Chicken-wire calcification, epiphysis, teenager', 'Chondroblastoma', 'Benign forming'],
        ['Host bone flows into the lump', 'Osteochondroma', 'Benign forming'],
        ['Fallen leaf in a clear cyst', 'Simple bone cyst', 'Cystic and fibrous'],
        ['Fluid-fluid levels', 'Aneurysmal bone cyst (but exclude telangiectatic osteosarcoma)', 'Cystic and fibrous'],
        ['Ground glass, shepherd’s crook', 'Fibrous dysplasia', 'Cystic and fibrous'],
        ['Vertebra plana in a child', 'Langerhans cell histiocytosis', 'Cystic and fibrous'],
        ['Eccentric lysis reaching the subchondral bone, age 20 to 45', 'Giant cell tumour', 'Giant cell tumour'],
        ['Codman triangle, sunburst, metaphysis, teenager', 'Osteosarcoma', 'Osteosarcoma'],
        ['Onion-skin, diaphysis, child with fever', 'Ewing sarcoma (or infection)', 'Ewing'],
        ['Punched-out lesions, pepper-pot skull, older patient', 'Myeloma', 'Myeloma and lymphoma'],
        ['Sclerotic deposits in an older man', 'Prostate metastasis', 'Metastases'],
        ['Target sign on MRI', 'Schwannoma', 'Soft-tissue sarcoma']
      ], 'Apley 10e ch. 9 (figures and text of each tumour).')
    ] },
    { id: 'questions', title: 'Eight questions to ask of every film', refs: REFS, blocks: [
      facts(
        ['What is the age of the patient?', 'Apley ch. 9, Box 9.1.'],
        ['Which bone is affected, and where in the bone?', 'Apley ch. 9, Box 9.1.'],
        ['Is the lesion destroying bone (lytic), forming bone (blastic) or mixed?', 'Apley ch. 9, Box 9.1.'],
        ['What is the bone doing in response? Is there a periosteal reaction or a soft-tissue mass?', 'Apley ch. 9, Box 9.1.'],
        ['What is the matrix: osteoid, chondroid or fibroid?', 'Apley ch. 9, Box 9.1.'],
        ['Is the lesion solitary, or are there many?', 'Apley ch. 9, Box 9.1.']
      ),
      link('/topic/rad-bone-lesion-guide', 'Reading a bone lesion on X-ray', 'Margin, periosteal reaction, matrix, cartilage cap')
    ] },
    { id: 'which', title: 'Which one, and when', refs: REFS, blocks: [
      ifthen('Which one, and when', [
        ['Child, epiphyseal lytic lesion', 'Chondroblastoma or infection first.', 'Apley ch. 9.'],
        ['Adult, epiphyseal lesion extending to the joint surface', 'Giant cell tumour or clear-cell chondrosarcoma.', 'Apley ch. 9.'],
        ['Young person, diaphysis, onion-skin reaction', 'Ewing sarcoma or osteomyelitis. Biopsy decides.', 'Apley ch. 9, Figure 9.7.'],
        ['Over 40, destructive lesion', 'Metastasis, myeloma, high-grade chondrosarcoma. Look for a primary.', 'Apley ch. 9, Table 9.5.'],
        ['Sclerotic, in the pelvis, spine or femur, over 40', 'Metastasis (prostate) or bone island. MRI and PSA.', 'Apley ch. 9.']
      ], 'Apley 10e ch. 9.')
    ] }
  ]
});

/* ---------------------------------------------------------------- 4. staging */
export const oncStaging = pack({
  id: 'onc-staging-guide', title: 'Staging and Grading: Enneking, TNM, FNCLCC, Margins', place: 'oncWork', updated: '2026-12-31',
  summary: 'Stage by grade, compartment and spread. Grade soft-tissue sarcoma with the FNCLCC score. Name the surgical margin. What each stage changes in the operation',
  aliases: ['enneking', 'msts staging', 'musculoskeletal tumor society', 'ajcc staging bone', 'tnm bone sarcoma', 'fnclcc', 'sarcoma grading', 'surgical margin', 'wide excision', 'marginal excision', 'intralesional', 'radical excision', 'compartment', 'skip lesion', 'satellite lesion', 'intracompartmental', 'extracompartmental', 'sarcoma stage', 'tumour margin', 'enneking margins'],
  badges: ['Apley 10e ch. 9', 'Essential Orthopedics ch. 5'],
  basis: 'Apley and Solomon 10e ch. 9 and Essential Orthopedics ch. 5 (pp. 160 to 161). The full AJCC tables (licensed) were not reproduced',
  tagline: 'Stage tells you how wide the operation must be. Grade, compartment and metastasis are the three questions.',
  stats: [
    ['IA to IIB', 'Enneking stages without metastasis: grade low or high, in or out of the compartment', 'info', 'Apley ch. 9; Essential Orthopedics ch. 5, Table 1.'],
    ['Over 90%', 'Tumour necrosis after chemotherapy that counts as a good response in osteosarcoma', 'ok', 'Apley ch. 9.'],
    ['Under 8 cm / 5 cm', 'Small tumour: bone sarcoma under 8 cm, soft-tissue sarcoma under 5 cm', 'info', 'Apley ch. 9.']
  ],
  look: [
    ['Three questions: how aggressive (grade), has it left the bone (compartment), has it spread (metastasis).', 'Apley ch. 9; Essential Orthopedics ch. 5.'],
    ['Lung is the commonest site of spread, then bone, nodes and liver.', 'Apley ch. 9.']
  ],
  act: [
    ['Stage with MRI of the whole bone, bone scan and CT chest before biopsy.', 'Apley ch. 9; Essential Orthopedics ch. 5.'],
    ['Use the tool to stage and name the margin planned.', 'Enneking, as printed in Apley ch. 9 and Essential Orthopedics ch. 5.']
  ],
  flags: [
    ['Do not choose limb salvage if it risks a positive margin: survival depends on the margin, not on saving the limb.', 'Apley ch. 9.'],
    ['A tumour cut across during a “resection” was an intralesional excision.', 'Apley ch. 9.']
  ],
  numbers: ['1A low grade in compartment; 1B low grade outside; 2A high grade in; 2B high grade out; 3 any with metastasis', 'FNCLCC grade: total 2 or 3 grade 1; 4 or 5 grade 2; 6 to 8 grade 3'],
  key: [
    ['Enneking staging uses grade, compartment and metastasis. It was designed to guide how much to remove.', 'Apley ch. 9.'],
    ['Bone is itself a compartment. A tumour inside the cortex is intracompartmental.', 'Apley ch. 9; Essential Orthopedics ch. 5.'],
    ['Soft-tissue sarcomas are graded with the FNCLCC score: differentiation, mitoses and necrosis.', 'Apley ch. 9, Table 9.3.'],
    ['Margins: intralesional, marginal, wide, radical. Aggressive tumours need wider margins, but the nearest critical structure (usually the neurovascular bundle) limits it.', 'Apley ch. 9.']
  ],
  glance: [
    cards('Enneking stage in one look', ['Layers', '1A / 1B', 'Low grade, inside / outside compartment', 'ok'], ['Layers', '2A / 2B', 'High grade, inside / outside compartment', 'warn'], ['Layers', '3', 'Any grade with metastasis', 'op']),
    dodont(['Stage before biopsy', 'Name the planned margin', 'Plan chemotherapy response checks'], ['Choose salvage over a clear margin', 'Call a cut-across tumour a resection', 'Use stage alone to promise survival'])
  ],
  mistakes: [
    ['Staging after the biopsy', 'Biopsy changes the images and needs a planned tract (Essential Orthopedics ch. 5).', 'Finish the staging first.'],
    ['Treating a malignant tumour with a marginal excision', 'The reactive zone around a sarcoma (the pseudocapsule) contains tumour cells (Apley ch. 9).', 'Wide excision, or a planned marginal excision only with an effective adjuvant.'],
    ['Using the benign margin word for a sarcoma', 'Curettage of a malignant lesion, or cutting across it, is an intralesional excision with tumour spill (Apley ch. 9).', 'Say the margin that was achieved in the notes, and send for histology.']
  ],
  from: 'Apley and Solomon 10e ch. 9 (Tables 9.3, staging, margins, Figure 9.9); Essential Orthopedics ch. 5 (Table 1, pp. 160 to 161).',
  refs: REFS,
  verify: [
    'Added from the Target Ortho lecture “General principles and approach to bone tumours” (Dr Rajat Gupta), shared by the user: a teaching deck with hand-written notes, read from slide images. Its points are marked “Lecture”. No figures were copied. Percentages it quotes from papers (Mankin 1996, Seng 2013) were not checked against the papers.',
    'Enneking and FNCLCC are read from Apley and Essential Orthopedics. The AJCC stage-group tables are licensed and were not reproduced: only the size cut-offs printed in the two books are given.',
    'Apley gives the TNM size cut-off as 8 cm for bone and 5 cm for soft tissue; Essential Orthopedics gives T1 as 8 cm or less for bone. Check the current AJCC manual before relying on a stage group.',
    'No chemotherapy doses are given.'
  ],
  parts: [
    { id: 'enneking', title: 'Enneking stage', refs: REFS, blocks: [
      quickFig('onc-fig-9-9-margins', 'Margins of excision defined by Enneking: intralesional, marginal, wide, radical. In bone, the bone is the compartment.', A9('9', '189')),
      table('Enneking (MSTS) stages', ['Stage', 'Grade', 'Compartment', 'Metastasis'], [
        ['IA', 'Low', 'Inside', 'None'],
        ['IB', 'Low', 'Outside', 'None'],
        ['IIA', 'High', 'Inside', 'None'],
        ['IIB', 'High', 'Outside', 'None'],
        ['III', 'Any', 'Inside or outside', 'Present']
      ], 'Apley 10e ch. 9; Essential Orthopedics ch. 5, Table 1 (which splits III into A and B by compartment).'),
      link('/classifications/enneking-stage', 'Enneking staging tool')
    ], more: [
      facts(
        ['Compartment: a bone, a joint space or a muscle group bounded by its fascia. Skin and subcutaneous tissue count as a compartment. A tumour in an intra-articular site that extends into soft tissue becomes extracompartmental.', 'Essential Orthopedics ch. 5, p. 160 to 161.'],
        ['A tumour that involves a major neurovascular bundle is classed as extracompartmental (T2).', 'Essential Orthopedics ch. 5.'],
        ['Skip lesion: a lesion outside the reactive zone but in the same bone or compartment. Satellite lesion: inside the reactive zone, separated from the main mass. Metastasis across a joint is now counted as systemic spread.', 'Apley ch. 9; Essential Orthopedics ch. 5.']
      )
    ] },
    { id: 'tnm', title: 'TNM, AJCC and grade', refs: REFS, blocks: [
      facts(
        ['TNM is now used for bone and soft-tissue sarcoma. It takes in histology, size, grade, spread, and skip lesions.', 'Apley ch. 9.'],
        ['Size cut-off: small is under 8 cm for bone sarcoma and under 5 cm for soft-tissue sarcoma.', 'Apley ch. 9.'],
        ['Lymph node spread is rare in bone sarcoma, which limits TNM.', 'Apley ch. 9.']
      ),
      table('FNCLCC grade for soft-tissue sarcoma', ['Part', 'Score 1', 'Score 2', 'Score 3'], [
        ['Differentiation', 'Looks like normal adult tissue', 'Histological type is certain', 'Embryonal, undifferentiated, synovial, or doubtful'],
        ['Mitoses per 10 high-power fields', '0 to 9', '10 to 19', 'Over 19'],
        ['Necrosis', 'None (0)', 'Under 50% (1)', 'Over 50% (2)']
      ], 'Apley 10e ch. 9, Table 9.3. Total 2 or 3 is grade 1, 4 or 5 grade 2, 6 to 8 grade 3.'),
      link('/tools/fnclcc-grade', 'FNCLCC grade calculator'),
      p('Bone tumours have no single grading system. The histological type usually fixes the grade: Ewing sarcoma and dedifferentiated chondrosarcoma are high grade, parosteal osteosarcoma is low grade (Apley ch. 9).')
    ] },
    { id: 'lecture', title: 'Exam table: Enneking benign, AJCC as taught, reconstruction', refs: [...REFS, 'targetortho-gp-bone-tumours'], blocks: [
      table('Enneking stage of benign tumours', ['Stage', 'Behaviour', 'Example'], [
        ['1 Latent', 'Static or heals by itself', 'Non-ossifying fibroma'],
        ['2 Active', 'Progressive growth but limited by natural barriers', 'Aneurysmal bone cyst'],
        ['3 Aggressive', 'Progressive growth, not limited by natural barriers, can reach soft tissue', 'Giant cell tumour']
      ], 'Lecture: Gupta, Target Ortho.'),
      table('AJCC stage as taught in the lecture (size cut-off 8 cm)', ['Stage', 'Grade', 'Size', 'Spread'], [
        ['IA', 'Low', 'Under 8 cm', 'None'],
        ['IB', 'Low', 'Over 8 cm', 'None'],
        ['IIA', 'High', 'Under 8 cm', 'None'],
        ['IIB', 'High', 'Over 8 cm', 'None'],
        ['III', 'Any', 'Any', 'Skip metastases'],
        ['IVA', 'Any', 'Any', 'Pulmonary metastases'],
        ['IVB', 'Any', 'Any', 'Non-pulmonary metastases']
      ], 'Lecture: Gupta, Target Ortho. This is a teaching summary. The licensed AJCC tables were not opened and are not reproduced.'),
      facts(
        ['Staging scans: bone scan and CT chest (thin 2 mm cuts), MRI of the whole bone for skip lesions. Ewing sarcoma: add bone marrow biopsy. Whole-body PET-CT for a head-to-toe survey where available.', 'Lecture: Gupta, Target Ortho; Apley ch. 9.'],
        ['In bone, the whole bone counts as one compartment. A tumour that breaks the cortex is extracompartmental.', 'Lecture: Gupta, Target Ortho; Apley ch. 9.'],
        ['Margin and example: intralesional (extended curettage in GCT, debulking in metastasis), marginal (pedunculated osteochondroma), wide (distal femur resection with megaprosthesis), radical (below-knee amputation for a foot malignancy).', 'Lecture: Gupta, Target Ortho.'],
        ['Reconstruction: biological (extracorporeal radiotherapy and reimplantation, cryotherapy, vascularised fibula, allograft) or non-biological (megaprosthesis, nail with cement spacer).', 'Lecture: Gupta, Target Ortho.']
      )
    ] },
    { id: 'margins', title: 'Margins: the four words', refs: REFS, blocks: [
      table('Surgical margins (Enneking)', ['Margin', 'What it means', 'Enough for'], [
        ['Intralesional', 'The tumour is entered or cut across. Curettage and debulking.', 'A benign lesion, by choice. In a malignant tumour it means spill.'],
        ['Marginal', 'Goes around the edge, through the reactive zone.', 'A benign or intermediate lesion. For a sarcoma only with an effective adjuvant and a close critical structure.'],
        ['Wide', 'Through normal tissue, well away from the tumour.', 'High-grade sarcoma.'],
        ['Radical', 'The whole compartment is removed.', 'Rarely needed now.']
      ], 'Apley 10e ch. 9 (margins of excision); Essential Orthopedics ch. 5.'),
      warn('The “capsule” around a sarcoma is a pseudocapsule. It looks like a plane but it contains tumour cells (Apley ch. 9).'),
      pearl('A good response to chemotherapy lowers the risk of local recurrence for the same margin, so the width the surgeon aims for depends on the response and the nearest critical structure (Apley ch. 9).')
    ] },
    { id: 'which', title: 'Which one, and when', refs: REFS, blocks: [
      ifthen('What the stage changes', [
        ['Stage IA, low grade inside bone', 'Wide excision of the bone. Intralesional treatment is considered only for some cartilage tumours.', 'Apley ch. 9.'],
        ['Stage IIB, high grade outside bone', 'Chemotherapy where the tumour is chemosensitive, then limb salvage or amputation with a wide margin.', 'Apley ch. 9.'],
        ['Stage III', 'Resect all detectable disease where possible, including metastases, with the oncologists.', 'Apley ch. 9.'],
        ['Good histological response (over 90% necrosis in osteosarcoma)', 'Continue chemotherapy for another 6 to 12 months.', 'Apley ch. 9.'],
        ['Poor response', 'Change the chemotherapy regime.', 'Apley ch. 9.']
      ], 'Apley 10e ch. 9.')
    ] }
  ]
});
