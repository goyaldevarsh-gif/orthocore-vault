import { APLEY_FIG as APLEY } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

/* ---------------------------------------------------------------- child: deformity and gait */
export const opdApChild = pack({
  id: 'opd-ap-child-guide', title: 'The Child with a Deformity or a Limp: Approach in the OPD', place: 'opdApGeneral', updated: '2026-12-31',
  summary: 'Bow legs, knock knees, in-toeing, flat feet and a limp: what is normal at which age, the numbers that split normal from Blount’s disease, and when to review or refer',
  aliases: ['bow legs', 'knock knees', 'genu varum', 'genu valgum', 'Blount disease', 'tibia vara', 'in-toeing', 'pigeon toes', 'flat feet', 'limping child', 'child gait', 'intercondylar distance', 'intermalleolar distance', 'femoral anteversion', 'tibial torsion', 'physiological bow legs', 'bachche ki tedhi taang', 'child deformity', 'child OPD'],
  badges: ['Apley 10e ch. 20'],
  basis: 'Apley and Solomon 10e ch. 20, deformities of the knee in children (pp. 578 to 580). Hip emergencies and foot pages are linked, not repeated',
  tagline: 'Most bow legs and knock knees are stages of growth. One-sided, worsening or severe is not.',
  stats: [
    ['Normal limits', 'Intercondylar distance under 6 cm and intermalleolar distance under 8 cm', 'ok', 'Apley ch. 20.'],
    ['Blount’s disease', 'Bilateral in about 80%; overweight early walkers; the deformity is in the proximal tibia, not the joint', 'warn', 'Apley ch. 20, Figure 20.16.'],
    ['Still marked at 10', 'Operate if the deformity is still marked at age 10', 'info', 'Apley ch. 20.']
  ],
  look: [
    ['Ask the age, walking age, family history and whether it is getting worse. Is it one side or both?', 'Apley ch. 20.'],
    ['Stand and walk the child. Measure the gap between the knees or the ankles. Look at foot position, knee direction and hips.', 'Apley ch. 20.'],
    'Always examine both hips: a limp or a painful knee in a child can be the hip'
  ],
  act: [
    ['Normal for age, symmetrical: reassure and review at 6 months.', 'Apley ch. 20.'],
    ['One side, worsening, severe or short: standing long-leg X-ray, then refer.', 'Apley ch. 20.']
  ],
  flags: [
    ['A one-sided deformity is likely pathological.', 'Apley ch. 20.'],
    ['A limp with pain, fever or loss of hip rotation: hip emergency pages first.', 'Linked page.'],
    ['Blount’s disease in an overweight early walker: do not wait.', 'Apley ch. 20.']
  ],
  numbers: ['Knee gap under 6 cm, ankle gap under 8 cm', 'Metaphyseal–diaphyseal angle usually 11° or less'],
  key: [
    ['Bow legs in a baby and knock knees at about 4 years are normal stages.', 'Apley ch. 20.'],
    ['Look for the deformity at its source: femur, knee, tibia, torsion or foot. Analyse every component.', 'Apley ch. 20.'],
    ['A one-sided deformity, or one that is progressing, is almost never physiological.', 'Apley ch. 20.']
  ],
  glance: [
    cards('Normal or not', ['Both sides, equal, for the age', 'Physiological', 'Reassure, review at 6 months', 'ok'], ['One side only', 'Pathological until shown otherwise', 'Standing long-leg film; refer', 'warn'], ['Getting worse, overweight, walked early', 'Blount’s disease', 'Refer; do not wait', 'warn'], ['Pain or limp with a stiff hip', 'Hip emergency', 'Open the hip page', 'warn']),
    sequence('The child visit, in order', 'Age, walking age, family history', 'One side or both, getting worse?', 'Stand and walk', 'Measure the gaps', 'Hips and feet', 'X-ray only if abnormal', 'Reassure or refer'),
    dodont(['Explain what is normal at this age', 'Review in 6 months', 'Examine the hips'], ['X-ray every normal bow leg', 'Brace or shoe wedges for normal development', 'Ignore a one-sided deformity'])
  ],
  mistakes: [
    ['Treating normal growth with braces or special shoes', 'Bow legs and knock knees are normal stages and correct on their own.', 'Reassure and review at 6 months (Apley ch. 20).'],
    ['Missing a one-sided or worsening deformity', 'It is likely pathological: Blount’s disease, rickets, a growth-plate injury or a tumour.', 'Take a standing long-leg film and refer (Apley ch. 20).'],
    ['Looking only at the knee', 'The deformity may come from femoral anteversion, tibial torsion or the foot as well.', 'Analyse each component: hip rotation, knee, tibia, foot (Apley ch. 20).']
  ],
  from: 'Apley and Solomon 10e ch. 20 (Price, Bottomley, Jackson): knee deformities in children, Figures 20.13 and 20.16.',
  refs: ['apley10-opd-knee'],
  verify: [
    'One main source, Apley ch. 20. Treatment of Blount’s disease and the operation are named only; this page does not teach the operation.',
    'The ages are patterns, not strict cut-offs. A child outside them is not abnormal by that alone.',
    'No standalone page on in-toeing, flat feet or clubfoot in this app. The foot pages are linked.'
  ],
  parts: [
    { id: 'normal', title: 'What is normal', refs: ['apley10-opd-knee'], blocks: [
      quickFig('apley-20-13-physiological-genu-valgum', 'Physiological genu valgum in a child. The intercondylar distance (or the intermalleolar distance) is measured with the knees (or ankles) apart.', APLEY('20.13', '578')),
      table('Normal and not', ['Finding', 'Think of'], [
        ['Bow legs in a baby, both sides', 'Normal stage of growth'],
        ['Knock knees at about 4 years, both sides', 'Normal stage of growth'],
        ['Intercondylar distance under 6 cm, intermalleolar under 8 cm', 'Within normal limits'],
        ['Deformity still marked at 10 years', 'Operate'],
        ['Squinting knees, genu valgum, tibial torsion, valgus heels together', 'A compensating pattern from femoral anteversion. Analyse all components'],
        ['Pigeon toes and flat feet', 'May coexist with normal development. Reassure and review at 6 months'],
        ['One side only', 'Likely pathological'],
        ['Adolescent, pain at the front of the knee', 'Patellofemoral problem; look at the hip too']
      ], 'Apley 10e ch. 20, pp. 578 to 580.')
    ], more: [
      fig('apley-20-16-blount', 'Blount’s disease: the deformity is in the proximal tibia, with a sharp varus angle at the metaphysis; the metaphyseal–diaphyseal angle is normally 11° or less.', APLEY('20.16', '580')),
      facts(
        ['Blount’s disease is bilateral in about 80%. It is more common in overweight children who walked early.', 'Apley ch. 20.'],
        ['The deformity lies in the proximal tibia, not in the joint.', 'Apley ch. 20.']
      )
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['apley10-opd-knee'], blocks: [
      ifthen('From the picture to the plan', [
        ['Baby with symmetrical bow legs, within the limits', 'Reassure the family and review at 6 months', 'Apley ch. 20.'],
        ['Child of 3 to 5 with symmetrical knock knees, within the limits', 'Reassure and review at 6 months', 'Apley ch. 20.'],
        ['One side only, or one worse than the other', 'Standing long-leg X-ray; refer. Think of a growth-plate injury, infection, tumour or rickets', 'Apley ch. 20.'],
        ['Bow legs getting worse, an overweight child who walked early', 'Blount’s disease. Refer to a paediatric orthopaedic surgeon', 'Apley ch. 20.'],
        ['Still marked at age 10', 'Operation is considered', 'Apley ch. 20.'],
        ['Child with a limp, pain in the groin, thigh or knee, or a stiff hip', 'Open the hip emergencies page: septic arthritis, Perthes, slipped epiphysis', 'Hip emergencies page.'],
        ['Child with a foot deformity or flat feet', 'Open the paediatric foot film page', 'Radiology track.'],
        ['After an injury', 'Child fracture principles page', 'Trauma track.']
      ]),
      link('/topic/opd-child-hip-emergencies-guide', 'Child hip emergencies: the limping child'),
      link('/topic/rad-child-foot-guide', 'The child’s foot film'),
      link('/topic/trauma-paeds-principles-guide', 'Children’s fractures: principles'),
      link('/topic/opd-ap-knee-guide', 'The painful knee: approach'),
      link('/topic/rad-knee-xray-guide', 'The knee film'),
      warn('A limping child with a fever or a stiff hip is a hip emergency until proven otherwise. Do not reassure first.'),
      pearl('Say what is normal for the age, say when you will look again, and write the date down.')
    ] }
  ]
});

/* ---------------------------------------------------------------- lump or swelling, bone lesion */
export const opdApLump = pack({
  id: 'opd-ap-lump-guide', title: 'A Lump or Swelling: Approach in the OPD', place: 'opdApGeneral', updated: '2026-12-31',
  summary: 'When a lump or bone pain could be a tumour: the history that raises suspicion, the X-ray questions, what to order, the rules of biopsy and when to refer',
  aliases: ['lump', 'swelling', 'soft tissue sarcoma', 'bone tumour', 'bone lesion', 'night pain', 'pathological fracture', 'biopsy', 'whoops procedure', 'unplanned excision', 'osteosarcoma', 'Ewing', 'chondrosarcoma', 'metastasis', 'myeloma', 'myositis ossificans', 'ganglion', 'lipoma', 'gaanth', 'lump OPD', 'tumour OPD'],
  badges: ['Apley 10e ch. 9'],
  basis: 'Apley and Solomon 10e ch. 9, tumours: clinical features, imaging, laboratory tests and biopsy (pp. 179 to 189). Radiology and scoring are linked, not repeated',
  tagline: 'Do not treat the lump. Think of a sarcoma first, image before you touch, and plan the biopsy with the surgeon who will operate.',
  stats: [
    ['Soft tissue', 'A superficial lesion over 5 cm, or any deep lesion, is a sarcoma until proved otherwise', 'warn', 'Apley ch. 9.'],
    ['Pathological fracture', 'In 5 to 12% of osteosarcomas and up to 21% of chondrosarcomas', 'info', 'Apley ch. 9.'],
    ['Over 35', 'Metastasis becomes likelier than a primary tumour', 'info', 'Apley ch. 9.']
  ],
  look: [
    ['Ask about night pain, pain not eased by analgesia, pain that persists after an injury, earlier lesions, family history and earlier radiotherapy.', 'Apley ch. 9.'],
    ['A recent injury does not exclude a tumour. A swelling appears only after the tumour breaks out of the bone.', 'Apley ch. 9.'],
    'Examine the whole patient: the other bones, lymph nodes, breast, prostate, thyroid and abdomen'
  ],
  act: [
    ['X-ray the whole bone first, in two planes, before anything else.', 'Apley ch. 9, Box 9.1.'],
    ['MRI of the whole bone, then CT of the chest and a bone scan for staging. Biopsy last and planned.', 'Apley ch. 9.']
  ],
  flags: [
    ['Night pain, or pain not relieved by analgesia.', 'Apley ch. 9.'],
    ['A hard, deep, growing lump, or one over 5 cm.', 'Apley ch. 9.'],
    ['Pain in a pelvic tumour is often felt in the abdomen, back or leg.', 'Apley ch. 9.']
  ],
  numbers: ['Superficial over 5 cm, or any deep lump', 'Pathological fracture: 5 to 12% of osteosarcoma, up to 21% of chondrosarcoma'],
  key: [
    ['Take the X-ray before you decide anything. Most lesions have a recognisable pattern.', 'Apley ch. 9, Box 9.1.'],
    ['Image the whole bone: skip lesions occur.', 'Apley ch. 9.'],
    ['Plan the biopsy with the surgeon who will do the definitive operation.', 'Apley ch. 9.']
  ],
  glance: [
    cards('Which question', ['Age of the patient', 'Sets the likely tumour', 'See Table 9.5 by age', 'info'], ['Which bone, which part', 'Narrows the list', 'Figure 9.3', 'info'], ['Destroys or forms bone?', 'Lytic or sclerotic', 'Aggressive or slow', 'warn'], ['One lesion or several?', 'Metastasis or myeloma', 'Search the primary', 'warn']),
    sequence('The lump visit, in order', 'History: night pain, injury, earlier cancer', 'Examine lump and whole patient', 'X-ray of the whole bone', 'Bloods', 'MRI of the whole bone', 'Staging: CT chest, bone scan', 'Planned biopsy by the treating team'),
    dodont(['X-ray before you excise anything', 'Image the whole bone', 'Refer before you biopsy'], ['“Shell out” a lump for a quick look', 'Biopsy without imaging', 'Put a drain out in a different line from the wound'])
  ],
  mistakes: [
    ['Excising a lump “to see what it is”', 'An unplanned excision of a sarcoma contaminates the tissue planes and may cost the limb.', 'Image first and refer before any biopsy (Apley ch. 9).'],
    ['Accepting a recent injury as the explanation', 'An injury may only draw attention to a tumour. Haematomas do not just happen.', 'Image any persistent pain after injury (Apley ch. 9).'],
    ['Biopsy planned by someone who will not operate', 'A badly placed biopsy track can make limb salvage impossible.', 'Plan it with the definitive surgeon; include the track in the later incision (Apley ch. 9).']
  ],
  from: 'Apley and Solomon 10e ch. 9 (Tumours): clinical features, imaging, laboratory tests and biopsy.',
  refs: ['apley10-ch9-tumours', 'mirels-1989'],
  verify: [
    'One main source, Apley ch. 9. This page decides the first OPD steps, not the treatment of each tumour.',
    'The percentages for pathological fracture are from Apley; the reasons for the placement of the biopsy are principles from the same chapter.',
    'The Mirels tool is for metastases in long bones. It is linked, not used here.'
  ],
  parts: [
    { id: 'picture', title: 'Read the X-ray: the questions', refs: ['apley10-ch9-tumours'], blocks: [
      quickFig('apley-9-3-bone-lesion-by-site', 'Bone lesions by site: the usual tumour for each part of a long bone.', APLEY('9.3', '184')),
      table('Box 9.1: ask these of every film', ['Question', 'Why'], [
        ['Age of the patient', 'The list of likely tumours changes with age'],
        ['Which bone, and where in the bone', 'Each tumour has a favourite site'],
        ['Does it destroy bone (lytic) or form it (blastic)?', 'Speed and type'],
        ['Is there a periosteal reaction?', 'A sign of growth speed'],
        ['Is there a soft tissue mass?', 'It has broken out of the bone'],
        ['Is there matrix: bone, cartilage or none?', 'Names the tissue'],
        ['One lesion or several?', 'Several suggest metastasis or myeloma']
      ], 'Apley 10e ch. 9, p. 183.'),
      link('/topic/rad-bone-lesion-guide', 'Reading a bone lesion on film')
    ], more: [
      facts(
        ['Over 35, a metastasis is likelier than a primary bone tumour.', 'Apley ch. 9.'],
        ['In 15% of patients with a bone lesion and a past cancer, the lesion is a different cancer.', 'Apley ch. 9.'],
        ['The lesion may be a mimic: infection, stress fracture, an avulsion, gout, or myositis ossificans.', 'Apley ch. 9.'],
        ['Laboratory tests: PSA, myeloma screen (serum electrophoresis and urinary Bence-Jones protein), calcium, alkaline phosphatase, PTH, CRP and ESR.', 'Apley ch. 9.']
      )
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['apley10-ch9-tumours'], blocks: [
      ifthen('From the picture to the step', [
        ['Lump under 5 cm, superficial, soft, mobile, long-standing, stable', 'Likely benign. Still image it, and watch', 'Apley ch. 9.'],
        ['Lump over 5 cm, or deep, or growing', 'Sarcoma until proved otherwise: MRI, then refer before any biopsy', 'Apley ch. 9.'],
        ['Bone pain at night, or not eased by analgesia', 'X-ray the whole bone', 'Apley ch. 9.'],
        ['Painful bone lesion, over 35', 'Metastasis or myeloma likely: bloods, search the primary, use Mirels for a long bone', 'Apley ch. 9.'],
        ['Child with a painful bone lesion', 'Infection or a primary tumour: refer for biopsy by the treating team', 'Apley ch. 9.'],
        ['Swelling after injury that does not settle', 'Do not assume a haematoma. Image again and refer', 'Apley ch. 9.'],
        ['A fracture through a lesion', 'Splint, protect, and refer before any fixation', 'Apley ch. 9.'],
        ['Red, hot lump with fever', 'Infection: see the infection pages', 'Infection track.']
      ]),
      link('/topic/rad-bone-lesion-guide', 'Reading a bone lesion on film'),
      link('/tools/mirels', 'Mirels score for metastases'),
      link('/topic/inf-soft-tissue-guide', 'Soft tissue infection'),
      warn('An unplanned excision of a sarcoma is the commonest avoidable mistake. Image and refer first.')
    ] },
    { id: 'biopsy', title: 'Biopsy: the rules', refs: ['apley10-ch9-tumours'], blocks: [
      facts(
        ['Plan the biopsy with the surgeon who will do the definitive operation.', 'Apley ch. 9.'],
        ['Take representative tissue; send some for microbiology as well.', 'Apley ch. 9.'],
        ['An image-guided core needle biopsy is usual. The pathologist should be experienced in bone tumours.', 'Apley ch. 9.'],
        ['Secure haemostasis. Avoid a drain; if one is needed, bring it out in line with the incision.', 'Apley ch. 9.'],
        ['The open biopsy site must lie within the later incision so that it can be excised.', 'Apley ch. 9.'],
        ['Protect a bone at risk of fracture with a splint.', 'Apley ch. 9.']
      )
    ] }
  ]
});

/* ---------------------------------------------------------------- many painful joints */
export const opdApJoints = pack({
  id: 'opd-ap-joints-guide', title: 'Many Painful Joints: Approach in the OPD', place: 'opdApGeneral', updated: '2026-12-31',
  summary: 'Which joints, how many, how fast: the pattern that separates rheumatoid arthritis, osteoarthritis, gout, spondyloarthritis, psoriatic and reactive arthritis, and the hot joint that cannot wait',
  aliases: ['polyarthritis', 'many joints', 'multiple joint pain', 'joint pains all over', 'rheumatoid arthritis', 'gout', 'psoriatic arthritis', 'reactive arthritis', 'ankylosing spondylitis', 'morning stiffness', 'swollen joints', 'inflammatory arthritis', 'oligoarthritis', 'monoarthritis', 'jodon mein dard', 'arthritis OPD'],
  badges: ['Apley 10e ch. 3 and 16'],
  basis: 'Apley and Solomon 10e ch. 16, Figure 16.23, and ch. 20 on polyarthritis. The pages and tools for each disease are linked, not repeated',
  tagline: 'Count the joints, look at which ones, and ask about the morning. One hot joint comes first.',
  stats: [
    ['Hand pattern', 'Proximal joints: rheumatoid. Distal joints: osteoarthritis. Asymmetric: gout', 'info', 'Apley ch. 16, Figure 16.23.'],
    ['Polyarthritis', 'Polyarthritis is not always rheumatoid arthritis', 'warn', 'Apley ch. 20.'],
    ['One hot joint', 'Septic arthritis until shown otherwise', 'warn', 'Hot joint page.']
  ],
  look: [
    ['Ask how many joints, which ones, how fast, and how long the morning stiffness lasts. Ask about skin, eyes, gut, urethra and back pain.', 'Apley ch. 16.'],
    ['Look at the hands, nails and skin. Examine every joint, the spine and the sacroiliac area.', 'Apley ch. 16.'],
    'Note any hot joint at once'
  ],
  act: [
    ['Hot, swollen single joint: aspirate before antibiotics.', 'Hot joint page.'],
    ['Several joints: use the classification tools after examination, not before.', 'Linked tools.']
  ],
  flags: [
    ['A single hot, swollen, feverish joint.', 'Hot joint page.'],
    ['Back pain at night with morning stiffness, in a young adult.', 'Spondyloarthritis page.'],
    ['A new rash, eye redness or recent infection with joint pain.', 'Reactive and psoriatic arthritis page.']
  ],
  numbers: ['Rheumatoid: 2010 ACR/EULAR score of 6 or more is definite', 'Gout: 2015 ACR/EULAR entry criterion and score of 8 or more'],
  key: [
    ['Swollen finger joints: proximal means rheumatoid, distal means osteoarthritis, uneven means gout.', 'Apley ch. 16, Figure 16.23.'],
    ['Polyarthritis does not mean rheumatoid arthritis. Primary osteoarthritis often affects other joints too.', 'Apley ch. 20.'],
    ['Never miss the one hot joint among many.', 'Hot joint page.']
  ],
  glance: [
    cards('How many, which', ['One joint, hot', 'Septic or crystal arthritis', 'Aspirate', 'warn'], ['Small joints, both hands, symmetric', 'Rheumatoid arthritis', 'Use the 2010 criteria', 'info'], ['Distal finger joints, older', 'Osteoarthritis', 'X-ray', 'info'], ['Few joints, asymmetric, skin or gut', 'Spondyloarthritis, psoriatic, reactive', 'Look at back and nails', 'info']),
    sequence('The many joints visit, in order', 'One hot joint? Aspirate', 'Count and name the joints', 'Morning stiffness and its length', 'Skin, nails, eyes, gut, back', 'Examine every joint', 'X-ray hands and feet; bloods', 'Classify with the tools'),
    dodont(['Aspirate a hot joint first', 'Look at the hands and nails', 'Use the criteria after the examination'], ['Call every polyarthritis rheumatoid', 'Start steroids before excluding infection', 'Forget the back and sacroiliac joints'])
  ],
  mistakes: [
    ['Labelling every polyarthritis rheumatoid', 'Osteoarthritis, gout, psoriatic and reactive arthritis, and connective tissue disease can all affect several joints.', 'Use the pattern and the classification tools (Apley ch. 16 and 20).'],
    ['Missing a septic joint among several swollen ones', 'Septic arthritis can occur in an already inflamed joint and destroys it quickly.', 'Aspirate the hottest joint (hot joint page).'],
    ['Looking only at the hands', 'Spondyloarthritis starts in the back and the sacroiliac joints, with nail and skin signs.', 'Examine the spine, nails and skin (Apley ch. 16).']
  ],
  from: 'Apley and Solomon 10e ch. 16, Figure 16.23, and ch. 20; classification tools in this app.',
  refs: ['apley10-opd-wrist-hand', 'apley10-opd-knee'],
  verify: [
    'This is a router. It repeats nothing from the rheumatology pages and tools, which have their own sources.',
    'The pattern of finger joints from Apley is a guide, not a diagnosis.',
    'No standalone page for polymyalgia rheumatica, fibromyalgia or systemic lupus in this app beyond the connective tissue page.'
  ],
  parts: [
    { id: 'pattern', title: 'The pattern of the joints', refs: ['apley10-opd-wrist-hand'], blocks: [
      quickFig('apley-3-5-ra-ddx-fingers', 'Swollen fingers: always be on the alert for lookalikes. Proximal joints: rheumatoid arthritis. Distal joints: osteoarthritis. Asymmetrical joints: gout.', APLEY('3.5', '70')),
      table('Pattern and likely disease', ['Pattern', 'Think of'], [
        ['Symmetric small joints of both hands and feet, long morning stiffness', 'Rheumatoid arthritis'],
        ['Distal finger joints, bony nodes, older', 'Osteoarthritis'],
        ['One or a few joints, asymmetric, sudden, very painful', 'Gout; also septic arthritis'],
        ['Back pain with morning stiffness, young adult, sacroiliac pain', 'Axial spondyloarthritis'],
        ['Psoriasis or nail pitting, a whole “sausage” finger', 'Psoriatic arthritis'],
        ['Weeks after a gut or urinary infection, a few lower limb joints, eye redness', 'Reactive arthritis'],
        ['Child with joint swelling', 'Juvenile idiopathic arthritis'],
        ['Rash, mouth ulcers, tiredness', 'Connective tissue disease']
      ], 'Apley 10e ch. 16, Figure 16.23; patterns from the rheumatology pages in this app.'),
      link('/topic/mbd-hot-joint-guide', 'The hot swollen joint: aspirate first')
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['apley10-opd-wrist-hand'], blocks: [
      ifthen('From the pattern to the page', [
        ['One hot swollen joint', 'Aspirate before antibiotics. Septic arthritis page', 'Hot joint page.'],
        ['Symmetric small joint arthritis, stiffness over an hour', 'Rheumatoid arthritis page, then the 2010 criteria and disease activity tools', 'Metabolic track.'],
        ['Sudden asymmetric painful joint, crystals', 'Gout page and the 2015 criteria', 'Metabolic track.'],
        ['Young adult, back pain and stiffness', 'Spondyloarthritis page and the ASAS tool', 'Metabolic track.'],
        ['Psoriasis, nails, a swollen finger', 'Psoriatic and reactive arthritis page, CASPAR tool', 'Metabolic track.'],
        ['Child with swollen joints', 'JIA and connective tissue page', 'Metabolic track.'],
        ['Older patient, distal finger joints and knees, wear', 'Osteoarthritis pages: hand, knee, hip', 'Arthroplasty and OPD pages.']
      ]),
      link('/topic/mbd-ra-guide', 'Rheumatoid arthritis'),
      link('/topic/mbd-gout-guide', 'Gout'),
      link('/topic/mbd-spondyloarthritis-guide', 'Spondyloarthritis'),
      link('/topic/mbd-psoriatic-reactive-guide', 'Psoriatic and reactive arthritis'),
      link('/topic/mbd-jia-ctd-guide', 'JIA and connective tissue disease'),
      link('/topic/inf-adult-sa-guide', 'Adult septic arthritis'),
      link('/tools/ra-classification-2010', 'RA classification 2010'),
      link('/tools/ra-cdai-sdai', 'RA disease activity'),
      link('/tools/gout-classification-2015', 'Gout classification 2015'),
      link('/tools/axspa-asas', 'Axial spondyloarthritis ASAS'),
      link('/tools/psa-caspar', 'Psoriatic arthritis CASPAR'),
      pearl('Use the criteria to confirm a pattern you have already seen, never to find one.')
    ] }
  ]
});
