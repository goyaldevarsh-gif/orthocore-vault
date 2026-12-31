import { APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, how, ifthen, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const A9 = (n: string, page: string) => APLEY_FIG(`9.${n}`, page);
const REFS = ['apley10-ch9-tumours', 'eo-ch5-bone-tumours'];
const AP = ['apley10-ch9-tumours'];

/* ---------------------------------------------------------------- 13. soft-tissue sarcoma */
export const oncSoftTissue = pack({
  id: 'onc-soft-tissue-guide', title: 'Soft-Tissue Sarcoma and the Unplanned Excision', place: 'oncSoft', updated: '2026-12-31',
  summary: 'The lump that is over 5 cm, deep or growing: MRI before biopsy, referral before surgery, the common soft-tissue tumours, and what to do after a lump has already been cut out',
  aliases: ['soft tissue sarcoma', 'soft tissue tumour', 'lump thigh', 'unplanned excision', 'whoops excision', 'liposarcoma', 'lipoma', 'atypical lipomatous tumour', 'MDM2', 'synovial sarcoma', 'PVNS', 'pigmented villonodular synovitis', 'schwannoma', 'neurofibroma', 'desmoid', 'fibromatosis', 'dermatofibrosarcoma', 'rhabdomyosarcoma', 'target sign', 'FNCLCC', 'sarcoma lump', 'deep lump', 'thigh swelling', 'malignant fibrous histiocytoma'],
  badges: ['Apley 10e ch. 9'],
  basis: 'Apley and Solomon 10e ch. 9 (soft-tissue tumours). No national sarcoma guideline text was opened, so referral timings and re-excision protocols are not given',
  tagline: 'Over 5 cm, painful, deep to the fascia, growing, or a recurrence: treat it as a sarcoma. MRI first, then refer, then biopsy. Do not “just take it out”.',
  stats: [
    ['Over 5 cm', 'Or painful, deep to fascia, growing, or a recurrence: the warning list', 'op', 'Apley ch. 9.'],
    ['Almost 50%', 'Soft-tissue sarcomas arising in the lower limb (thigh adductors)', 'info', 'Apley ch. 9.'],
    ['65 years', 'Median age at presentation', 'info', 'Apley ch. 9.']
  ],
  look: [
    ['A painless or painful, slowly growing swelling. Often in the thigh. Look at nodes, distal neurovascular state and the skin.', 'Apley ch. 9.'],
    ['Age pattern: embryonal rhabdomyosarcoma in children, synovial sarcoma in young adults, liposarcoma in older people.', 'Apley ch. 9.']
  ],
  act: [
    ['X-ray, then MRI of the whole lesion before biopsy. Chest CT for staging.', 'Apley ch. 9.'],
    ['Refer to a specialist centre before any operation.', 'Apley ch. 9.']
  ],
  flags: [
    ['MRI must come before biopsy, because the tissue characteristics may change.', 'Apley ch. 9.'],
    ['Contrast is for targeting the active area for biopsy. It risks nephrogenic systemic fibrosis in renal impairment.', 'Apley ch. 9.']
  ],
  numbers: ['Warning size: over 5 cm', 'Atypical lipomatous tumour recurrence under 10% after marginal excision', 'Synovial sarcoma 5-year survival 40 to 75%'],
  key: [
    ['Soft-tissue sarcomas are rare (about 1% of cancers), so the lump is usually benign. The warning features decide who is referred.', 'Apley ch. 9.'],
    ['Plain X-rays rule out bone lesions with soft-tissue extension and may show calcification: synovial sarcoma, glomus erosion, PVNS erosion.', 'Apley ch. 9.'],
    ['Most sarcomas are dark on T1 and bright and mixed on T2. Exceptions: liposarcoma may be bright on T1, desmoid and PVNS dark on T2.', 'Apley ch. 9.'],
    ['Grade the tumour with the FNCLCC system after biopsy.', 'Apley Table 9.3.']
  ],
  glance: [
    sequence('Lump work-up', 'Warning features', 'X-ray', 'MRI', 'Staging chest CT', 'Referral to a sarcoma centre', 'Planned biopsy', 'Wide excision with radiotherapy as advised'),
    dodont(['Measure, note depth, nodes and neurovascular state', 'Get MRI before any biopsy', 'Send to the specialist centre first'], ['Excise a deep or large lump in a local theatre', 'Biopsy before MRI', 'Call it a haematoma without a cause'])
  ],
  mistakes: [
    ['Excising a lump over 5 cm or deep to fascia “for histology”', 'An unplanned excision contaminates the tissue planes and can turn a limb-saving operation into an amputation (Apley ch. 9 sets the referral threshold; see the verify note).', 'Image first, refer, biopsy through a planned tract.'],
    ['Biopsy before MRI', 'Tissue characteristics may alter after biopsy (Apley ch. 9).', 'MRI first.'],
    ['Treating all “fatty lumps” as lipomas', 'An atypical lipomatous tumour needs MDM2 testing to be separated from a lipoma (Apley ch. 9).', 'Deep, large or growing fatty lump: MRI, and MDM2 FISH on biopsy.']
  ],
  from: 'Apley and Solomon 10e ch. 9.',
  refs: AP,
  verify: [
    'Read in full: Apley ch. 9 soft-tissue tumours, including the tumours below. Apley does not describe a protocol for unplanned excision; no other opened source does either. The guidance here is limited to Apley’s statement that suspicious lesions need referral to a specialist centre, with MRI before biopsy.',
    'FNCLCC grading is in the staging page and as a calculator. Doses of radiotherapy and chemotherapy regimens were not opened.'
  ],
  parts: [
    { id: 'steps', title: 'What to do with a lump', refs: AP, blocks: [
      quickFig('onc-fig-9-36-liposarcoma', 'High-grade liposarcoma of the thigh in a 68-year-old: a large heterogeneous mass on MRI (a), cystic necrosis after preoperative radiotherapy (b), and removal with a clear margin preserving the vessels (c).', A9('36', '224')),
      how(
        ['Describe it', 'Size, depth to the fascia, pain, growth, previous excision. Nodes, neurovascular state, skin.', 'Apley ch. 9.'],
        ['X-ray', 'Excludes a bone lesion and shows calcification, erosion or periosteal reaction.', 'Apley ch. 9.'],
        ['MRI of the whole lesion', 'Defines the extent, the neurovascular relation and the muscle compartment. Do it before any biopsy.', 'Apley ch. 9.'],
        ['Stage', 'Chest X-ray and CT. CT of the abdomen and pelvis for pelvic or retroperitoneal primaries. Whole-body MRI for myxoid liposarcoma.', 'Apley ch. 9.'],
        ['Refer, then biopsy', 'A specialist centre plans the biopsy tract so that it can be removed at surgery.', 'Apley ch. 9.'],
        ['Treat', 'Wide excision, with pre- or post-operative radiotherapy for high grade or close margins.', 'Apley ch. 9.']
      ),
      link('/topic/onc-biopsy-guide', 'Biopsy principles'),
      link('/topic/onc-staging-guide', 'Staging and FNCLCC grade')
    ] },
    { id: 'types', title: 'Common soft-tissue tumours at a glance', refs: AP, blocks: [
      table('Soft-tissue tumours', ['Tumour', 'Picture', 'What to do'], [
        ['Lipoma', 'Soft, mobile, painless; fat on MRI', 'Marginal excision if symptomatic. Intramuscular ones recur more'],
        ['Atypical lipomatous tumour', 'Deep fatty lump; MDM2 amplified', 'Marginal excision. Recurrence under 10%'],
        ['High-grade liposarcoma', 'Large, painful, tethered, older adult', 'Wide excision with radiotherapy. 5-year mortality 30 to 50%'],
        ['Desmoid-type fibromatosis', 'Deep, infiltrative, no metastasis', 'NSAID, radiotherapy, tamoxifen or surgery. Recurrence nearly 50%'],
        ['Synovial sarcoma', 'Near joints, calcified, young adult', 'Wide excision and radiotherapy; chemotherapy. 40 to 75% at 5 years'],
        ['PVNS', 'Haemosiderin blooming on gradient echo', 'Excision (arthroscopic or open). Arthroplasty if joint destroyed. Recurrence is common'],
        ['Schwannoma', 'Target sign, Tinel sign', 'Shell out from the capsule'],
        ['Neurofibroma, MPNST', 'NF1; rapid growth is a warning', 'MPNST: wide excision; PET for malignant change'],
        ['Rhabdomyosarcoma', 'Child, lower limb', 'Chemotherapy, wide excision with nodes, entire muscle'],
        ['Angiosarcoma, leiomyosarcoma', 'Vascular, radiation-related, or vena cava', 'Wide excision; very poor outlook']
      ], 'Apley 10e ch. 9.')
    ], more: [
      quickFig('onc-fig-9-37-pvns', 'Focal PVNS in the notch of the knee of a 16-year-old (a), diffuse PVNS with joint destruction on MRI (b), and typical synovium at surgery (c).', A9('37', '225')),
      quickFig('onc-fig-9-38-schwannoma', 'Schwannoma of the posteromedial thigh: a mobile mass, Tinel sign, and the target sign on MRI with the nerve entering and leaving the mass.', A9('38', '227'))
    ] },
    { id: 'unplanned', title: 'After an unplanned excision', refs: AP, blocks: [
      facts(
        ['An excision done without imaging or referral is called an unplanned excision, or a “whoops” excision.', 'Common term; the opened books give no protocol.'],
        ['Keep the specimen, the histology report and any imaging. Send them with the patient to the specialist centre.', 'Common sense; Apley asks for referral of all suspicious lesions.'],
        ['MRI of the scar and bed to look for residual tumour. The next operation is a planned wide re-excision by the team that will operate, not by the first surgeon.', 'Apley ch. 9: specialist assessment and planned margins.']
      ),
      pearl('Principle: the first operation contaminated the tract and the compartment. The aim of the second is to take the whole scar and bed with a clear margin.')
    ] },
    { id: 'which', title: 'Which one, and when', refs: AP, blocks: [
      ifthen('Which one, and when', [
        ['Small, superficial, soft, mobile lump, no warning feature', 'Likely lipoma or similar. Marginal excision if symptomatic, send the specimen.', 'Apley ch. 9.'],
        ['Over 5 cm, deep, painful, growing, or recurrent', 'MRI, then specialist referral before biopsy.', 'Apley ch. 9.'],
        ['Fatty lump, deep or large', 'MRI. MDM2 FISH to separate lipoma from atypical lipomatous tumour.', 'Apley ch. 9.'],
        ['Already excised, histology malignant', 'Refer with specimen and report. Plan re-excision.', 'Apley ch. 9.'],
        ['Stiff painful joint with brown synovium', 'PVNS. Excise, and check erosions.', 'Apley ch. 9.']
      ], 'Apley 10e ch. 9.')
    ] }
  ]
});

/* ---------------------------------------------------------------- 14. limb salvage */
export const oncLimbSalvage = pack({
  id: 'onc-limb-salvage-guide', title: 'Limb Salvage, Reconstruction and Amputation', place: 'oncSoft', updated: '2026-12-31',
  summary: 'When a limb can be saved, when it cannot, the margin you must reach, the reconstruction options and their complication rates, and the amputation levels',
  aliases: ['limb salvage', 'limb sparing', 'endoprosthesis', 'tumour prosthesis', 'megaprosthesis', 'allograft', 'rotationplasty', 'vascularised fibula', 'amputation for tumour', 'hindquarter', 'internal hemipelvectomy', 'three strike rule', 'extendible prosthesis', 'wide excision margin', 'proximal femur replacement tumour', 'distal femur replacement'],
  badges: ['Apley 10e ch. 9', 'Essential Orthopedics ch. 5'],
  basis: 'Apley and Solomon 10e ch. 9 and Essential Orthopedics ch. 5 (limb-salvage contraindications and the three-strike rule, p. 174)',
  tagline: 'Survival after limb salvage equals amputation. Never save a limb at the price of the margin. Choose by margin, function and complications.',
  stats: [
    ['About 85%', 'Appendicular tumours suitable for limb salvage', 'ok', 'Apley ch. 9.'],
    ['About 15%', 'Primary bone tumours that need amputation', 'info', 'Apley ch. 9.'],
    ['5 / 9 / 25%', 'Local recurrence: osteosarcoma, Ewing, chondrosarcoma', 'info', 'Apley ch. 9.']
  ],
  look: [
    ['Reconstruction options: endoprosthesis, allograft-prosthesis composite, osteoarticular allograft, autoclaved bone, vascularised fibula, arthrodesis, rotationplasty.', 'Apley ch. 9; Essential Orthopedics ch. 5.'],
    ['Margins: intralesional, marginal, wide, radical (Enneking).', 'Apley ch. 9.']
  ],
  act: [
    ['Choose limb salvage only when a complete resection is still possible.', 'Apley ch. 9.'],
    ['The closest critical structure, usually the neurovascular bundle, sets the margin.', 'Apley ch. 9.']
  ],
  flags: [
    ['Do not prefer limb salvage where it risks an incomplete resection.', 'Apley ch. 9.'],
    ['Contraindications: major neurovascular invasion, multiple compartments, extensive skin involvement, pathological fracture, sepsis, bad biopsy.', 'Essential Orthopedics ch. 5, p. 174.']
  ],
  numbers: ['Endoprosthesis: mechanical failure 18%, infection 11%', 'Allograft: fracture, non-union and infection over 20%', 'Three-strike rule: if three of four structures are involved, salvage is probably not worth it'],
  key: [
    ['Quality of life is the same after amputation and limb salvage, and survival is not different.', 'Apley ch. 9.'],
    ['Neoadjuvant chemotherapy can change the meaning of a margin. A good response lowers recurrence for the same margin.', 'Apley ch. 9.'],
    ['In the skeletally immature a resection costs the physis. An extendible endoprosthesis, a vascularised fibula or rotationplasty can compensate.', 'Apley ch. 9.'],
    ['Upper limb: salvage whenever possible, because upper-limb amputation costs a great deal of function.', 'Apley ch. 9.']
  ],
  glance: [
    cards('Four things to check (three-strike rule)', ['Bone', 'Bone reconstruction', 'Can it be rebuilt?', 'op'], ['Nerve', 'Nerves', 'Can enough be kept?', 'op'], ['Skin', 'Soft-tissue cover', 'Can the wound be closed?', 'op']),
    dodont(['Judge margin, function and complications together', 'Plan the biopsy tract so it can be removed', 'Counsel about rotationplasty in the young'], ['Save the limb if the margin is compromised', 'Overlook sepsis before chemotherapy', 'Forget limb-length plans in children'])
  ],
  mistakes: [
    ['Preferring salvage at any cost', 'Survival depends on the margin, not on saving the limb (Apley ch. 9).', 'Amputate when a clear margin cannot be achieved.'],
    ['Biopsy through a bad tract', 'It contaminates tissue planes and can make salvage impossible (Essential Orthopedics ch. 5).', 'Plan the tract with the operating team.'],
    ['Ignoring the child’s growth', 'Resecting the physis causes limb length difference (Apley ch. 9).', 'Plan extendible implants or a biological option.']
  ],
  from: 'Apley and Solomon 10e ch. 9; Essential Orthopedics ch. 5.',
  refs: REFS,
  verify: [
    'Read in full: Apley ch. 9 principles of management, limb salvage and locally advanced disease; Essential Orthopedics ch. 5 limb-salvage contraindications box and three-strike rule.',
    'No surgical technique for any individual reconstruction was opened. The page lists options and complication rates only.'
  ],
  parts: [
    { id: 'margins', title: 'Margins and the choice', refs: AP, blocks: [
      quickFig('onc-fig-9-9-margins', 'Enneking margins of excision: intralesional, marginal, wide, radical. In bone, the bone is a compartment.', A9('9', '189')),
      table('Margins', ['Margin', 'Plane', 'Use'], [
        ['Intralesional', 'Inside the tumour', 'Benign lesions. Spill in a malignant one'],
        ['Marginal', 'Around the pseudocapsule', 'Benign or intermediate tumours. Not enough for malignant ones, unless chemotherapy or radiotherapy is effective'],
        ['Wide', 'Through normal tissue away from the tumour', 'Malignant tumours'],
        ['Radical', 'Whole compartment removed', 'Rarely used now']
      ], 'Apley 10e ch. 9, Fig. 9.9; Essential Orthopedics ch. 5.'),
      link('/classifications/enneking-margins', 'Margins tool')
    ] },
    { id: 'reconstruct', title: 'Reconstruction options', refs: REFS, blocks: [
      quickFig('onc-fig-9-10-fibula', 'A 5-year-old with osteosarcoma of the proximal humerus: resection followed by vascularised proximal fibular transfer with the epiphyseal vessel (a); the graft hypertrophied and matched the other humerus by 36 months (b,c).', A9('10', '190')),
      table('Options', ['Option', 'Benefit', 'Cost'], [
        ['Endoprosthesis', 'Early mobility and stability', 'Mechanical failure 18%, infection 11%'],
        ['Allograft-prosthesis composite', 'Early stability with biological soft-tissue attachment', 'Allograft risks'],
        ['Osteoarticular allograft', 'Rebuilds joints and soft-tissue attachment', 'Fracture, non-union and infection over 20%'],
        ['Autoclaved or irradiated own bone', 'No donor bank', 'Union and infection issues'],
        ['Vascularised fibula', 'Biological, grows in children', 'Needs microsurgery'],
        ['Arthrodesis', 'Durable', 'Loses motion'],
        ['Extendible endoprosthesis', 'Lengthens in children, even non-invasively by magnetic motor', 'Repeated surgery and infection with invasive types'],
        ['Rotationplasty', 'Knee tumour in a child: ankle becomes the knee', 'Cosmesis not tolerated by some families']
      ], 'Apley 10e ch. 9; Essential Orthopedics ch. 5, p. 174.')
    ] },
    { id: 'ampu', title: 'When amputation is better', refs: REFS, blocks: [
      facts(
        ['Amputation is needed in about 15% of primary bone tumours.', 'Apley ch. 9.'],
        ['Ankle and hindfoot: amputation often gives better function than reconstruction.', 'Apley ch. 9.'],
        ['Knee: consider amputation when the joint and soft tissue are involved and the neurovascular bundle is encircled.', 'Apley ch. 9.'],
        ['Pelvis: internal hemipelvectomy without reconstruction can function surprisingly well. Hindquarter amputation still has a role.', 'Apley ch. 9.'],
        ['Upper limb: salvage if at all possible.', 'Apley ch. 9.']
      ),
      warn('Apley counsels that patients adapt equally well to either route. Offer the choice with function and complication rates in the room.')
    ] },
    { id: 'which', title: 'Which one, and when', refs: REFS, blocks: [
      ifthen('Which one, and when', [
        ['Tumour clear of neurovascular bundle, good soft tissue', 'Limb salvage with wide resection.', 'Apley ch. 9.'],
        ['Child, distal femur or proximal tibia, physes lost', 'Extendible implant, vascularised fibula or rotationplasty.', 'Apley ch. 9.'],
        ['Encircled bundle or multiple compartments', 'Consider amputation.', 'Apley ch. 9; Essential Orthopedics ch. 5.'],
        ['Pathological fracture or sepsis', 'Think amputation. Contraindications to salvage.', 'Essential Orthopedics ch. 5.'],
        ['Upper-limb tumour', 'Limb salvage if at all possible.', 'Apley ch. 9.']
      ], 'Apley 10e ch. 9; Essential Orthopedics ch. 5.')
    ] }
  ]
});

/* ---------------------------------------------------------------- 15. adjuvant and follow-up */
export const oncAdjuvantFollowup = pack({
  id: 'onc-adjuvant-followup-guide', title: 'Chemotherapy, Radiotherapy and Follow-up Basics', place: 'oncSoft', updated: '2026-12-31',
  summary: 'What the surgeon needs to know about neoadjuvant and adjuvant treatment: which tumours respond, how response is judged, who gets radiotherapy, and what to watch for afterwards',
  aliases: ['chemotherapy bone tumour', 'neoadjuvant', 'adjuvant', 'radiotherapy bone tumour', 'proton therapy', 'carbon ion', 'tumour necrosis', 'huvos', 'chemo response', 'follow up sarcoma', 'surveillance', 'recurrence', 'lung metastasis', 'IMRT', 'chemoresistant', 'sarcoma follow up'],
  badges: ['Apley 10e ch. 9', 'Essential Orthopedics ch. 5'],
  basis: 'Apley and Solomon 10e ch. 9 and Essential Orthopedics ch. 5 (p. 177 Huvos). Drugs and radiotherapy are named only. No doses, cycles or follow-up schedule were found in the opened books',
  tagline: 'Know which tumours respond, how response is judged on the specimen, and when radiotherapy replaces or supports surgery. The oncology team writes the regimen.',
  stats: [
    ['Over 90%', 'Osteosarcoma necrosis = good response', 'ok', 'Apley ch. 9.'],
    ['Grade 4', 'Huvos grade 4 is the optimal response', 'info', 'Essential Orthopedics ch. 5, p. 177.'],
    ['None', 'Conventional chondrosarcoma responds to neither chemotherapy nor radiotherapy', 'warn', 'Apley ch. 9.']
  ],
  look: [
    ['Chemosensitive: osteosarcoma, Ewing sarcoma, lymphoma, myeloma, rhabdomyosarcoma.', 'Apley ch. 9.'],
    ['Resistant: conventional chondrosarcoma, chordoma (needs surgery or particle therapy).', 'Apley ch. 9.']
  ],
  act: [
    ['Give neoadjuvant chemotherapy to osteosarcoma and Ewing sarcoma before local control.', 'Apley ch. 9.'],
    ['Judge response on the specimen, not on imaging alone.', 'Essential Orthopedics ch. 5.']
  ],
  flags: [
    ['Poor response: the regimen is re-tailored after surgery.', 'Apley ch. 9; Essential Orthopedics ch. 5.'],
    ['Radiotherapy has a long-term risk of post-radiation sarcoma.', 'Apley ch. 9.']
  ],
  numbers: ['Neoadjuvant osteosarcoma 8 to 12 weeks', 'Post-radiation sarcoma latency 6 to 23 years', 'Radiotherapy to metastases is usually one fraction'],
  key: [
    ['Neoadjuvant treatment shrinks the tumour, treats micrometastases and tests the tumour’s response.', 'Apley ch. 9.'],
    ['Imaging underestimates the response. Histology is the gold standard.', 'Essential Orthopedics ch. 5, p. 177.'],
    ['Radiotherapy is used for sensitive tumours, inaccessible sites, inoperable tumours, myeloma, lymphoma, metastases, palliation, and after marginal or intralesional excision.', 'Apley ch. 9.'],
    ['Proton and carbon-ion therapy are promising for unresectable regions, particularly chordoma.', 'Apley ch. 9.']
  ],
  glance: [
    cards('By tumour', ['Zap', 'Osteosarcoma', 'Neoadjuvant chemotherapy, wide resection, necrosis check', 'ok'], ['Zap', 'Ewing sarcoma', 'Chemotherapy, then surgery and or radiotherapy', 'ok'], ['Zap', 'Chondrosarcoma, chordoma', 'Surgery. Particle therapy for chordoma', 'warn']),
    dodont(['Send the whole specimen with margins marked for necrosis mapping', 'Re-stage before surgery', 'Watch the lungs and the local site'], ['Expect chemotherapy to help chondrosarcoma', 'Judge response by imaging alone', 'Prescribe regimens yourself'])
  ],
  mistakes: [
    ['Assuming a shrunk tumour is a dead tumour', 'Imaging underestimates the response (Essential Orthopedics ch. 5).', 'Wait for histology of the whole specimen.'],
    ['Radiating a benign tumour casually', 'Radiotherapy risks sarcomatous change years later (Apley ch. 9).', 'Keep radiotherapy for tumours and sites where it is needed.'],
    ['Stopping follow-up too early', 'Late recurrence and late metastases occur (Apley ch. 9, clear cell chondrosarcoma; Essential Orthopedics ch. 5, GCT).', 'Follow at the sarcoma centre’s schedule.']
  ],
  from: 'Apley and Solomon 10e ch. 9; Essential Orthopedics ch. 5.',
  refs: REFS,
  verify: [
    'Read in full: Apley ch. 9 neoadjuvant and adjuvant therapies; Essential Orthopedics ch. 5 response assessment (Huvos, p. 177).',
    'No follow-up schedule (intervals, imaging type, duration) was found in any opened source, so none is given. Follow the sarcoma centre’s protocol.',
    'No chemotherapy or radiotherapy doses were opened.'
  ],
  parts: [
    { id: 'chemo', title: 'Chemotherapy: who and why', refs: REFS, blocks: [
      quickFig('onc-fig-9-9-margins', 'Margins and chemotherapy: a good response can lower local recurrence for the same margin (Apley ch. 9).', A9('9', '189')),
      table('Chemotherapy by tumour', ['Tumour', 'Agents named in Apley (no doses)', 'Note'], [
        ['Osteosarcoma', 'Doxorubicin, cisplatin, ifosfamide, high-dose methotrexate', 'Neoadjuvant 8 to 12 weeks, then adjuvant 6 to 12 months if good response'],
        ['Ewing sarcoma', 'Vincristine, doxorubicin and cyclophosphamide alternating with ifosfamide and etoposide', 'Almost everyone gets it'],
        ['Chondrosarcoma', 'None routine', 'Dedifferentiated and mesenchymal types: may be contemplated'],
        ['Myeloma', 'Alkylating agent, steroid, immunomodulator; stem-cell transplant to 65', 'Bisphosphonates'],
        ['Lymphoma of bone', 'Responsive', 'Surgery only for fracture or cord compression'],
        ['Rhabdomyosarcoma', 'Neoadjuvant', 'Wide excision, nodes, radiotherapy if incomplete']
      ], 'Apley 10e ch. 9.')
    ] },
    { id: 'response', title: 'Judging the response', refs: REFS, blocks: [
      facts(
        ['Histology of the resected specimen is the gold standard. Mapping of the specimen matters more than the grading system used.', 'Essential Orthopedics ch. 5, p. 177.'],
        ['Huvos grade 4 (no tumour cells) is optimal. Any lower grade is suboptimal and warrants re-tailoring.', 'Essential Orthopedics ch. 5, p. 177.'],
        ['Apley’s cut-off for osteosarcoma is 90% necrosis, with at least 30 fields examined.', 'Apley ch. 9.'],
        ['Imaging clues: fall in size, new rim calcification and loss of vascularity suggest a response, but they underestimate it.', 'Essential Orthopedics ch. 5, p. 177.']
      )
    ] },
    { id: 'rt', title: 'Radiotherapy', refs: AP, blocks: [
      facts(
        ['Indicated for sensitive tumours (Ewing), when a margin would be difficult, inoperable or inaccessible tumours, myeloma, lymphoma, metastases, palliation, and after marginal or intralesional excision.', 'Apley ch. 9.'],
        ['IMRT, proton and carbon-ion therapy for unresectable regions and recurrence.', 'Apley ch. 9.'],
        ['Long-term risk: post-radiation sarcoma, dose-dependent, commonest in pelvis and scapula, 6 to 23 years later.', 'Apley ch. 9.']
      )
    ] },
    { id: 'follow', title: 'Follow-up basics', refs: REFS, blocks: [
      facts(
        ['Watch the local site for recurrence, the lungs for metastases, and the implant for failure or infection.', 'Apley ch. 9; Essential Orthopedics ch. 5.'],
        ['Late recurrence (over 5 years) or late metastases can occur in some tumours: GCT, clear cell chondrosarcoma, synovial sarcoma.', 'Apley ch. 9; Essential Orthopedics ch. 5.'],
        ['The schedule is the sarcoma centre’s. No interval or duration is given in the opened books.', 'See the verify note.']
      ),
      link('/topic/onc-limb-salvage-guide', 'Limb salvage and reconstruction')
    ] },
    { id: 'which', title: 'Which one, and when', refs: REFS, blocks: [
      ifthen('Which one, and when', [
        ['Osteosarcoma or Ewing sarcoma, resectable', 'Neoadjuvant chemotherapy, then surgery. Radiotherapy only for Ewing or poor margins.', 'Apley ch. 9.'],
        ['Ewing sarcoma, unresectable', 'Definitive radiotherapy with chemotherapy.', 'Apley ch. 9.'],
        ['Conventional chondrosarcoma', 'Surgery only.', 'Apley ch. 9.'],
        ['Chordoma, high sacral', 'Surgery if possible, else proton or carbon-ion therapy.', 'Apley ch. 9.'],
        ['Poor necrosis on specimen', 'Re-tailor the adjuvant regimen with oncology.', 'Apley ch. 9; Essential Orthopedics ch. 5.']
      ], 'Apley 10e ch. 9; Essential Orthopedics ch. 5.')
    ] }
  ]
});
