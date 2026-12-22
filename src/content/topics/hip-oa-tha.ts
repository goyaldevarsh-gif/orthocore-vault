import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const hipOaTha: Topic = {
  id: 'hip-osteoarthritis-tha',
  title: 'Hip Osteoarthritis and Total Hip Replacement',
  area: 'cold',
  category: 'hip-arthroplasty',
  region: 'Hip',
  crumb: 'Hip Arthroplasty / Fundamentals and clinical assessment',
  summary: 'Groin pain and stiff hip: cause, X-ray, non-surgical care, when and how to replace',
  aliases: ['hip OA', 'hip arthritis', 'coxarthrosis', 'THA', 'THR', 'total hip replacement', 'total hip arthroplasty', 'cemented', 'uncemented', 'hip resurfacing', 'femoroacetabular impingement', 'FAI', 'cam', 'pincer', 'groin pain', 'dislocation after hip replacement', 'Exeter', 'Charnley'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'The reasons behind the “i” buttons (src/content/why.ts) are partly our own explanations from anatomy and mechanics. Where a reason names a book, it comes from that book.',
    'AAOS 2023 hip OA CPG: only the infographic was readable. Strength and quality grades for limited and consensus items, and the full text, were not read. Check orthoguidelines.org before relying on the table.',
    'General osteoarthritis recommendations are from NICE NG226 (2022) and are the same statements used in the Knee OA topic; no hip-specific NICE or AAOS hip OA document was opened.',
    'Lifetime revision risk by age at first replacement (1 in 3 under 50, 1 in 5 at 50–59, 1 in 10 at 60–69, 1 in 20 at 70 and over) is quoted by Apley from a Mayo Clinic study; the study was not opened.',
    'Rule for subtrochanteric shortening osteotomy in severe adult DDH (leg-length discrepancy over 4 cm) is Apley’s general rule only.',
    'Weight-bearing, dislocation precautions and anticoagulant choice after hip replacement are not given: no source was opened. Follow your unit’s protocol and NICE NG89 (see the VTE topic).',
    'NICE hip replacement guidance (NG157 joint replacement) was not opened.'
  ],
  updated: '2026-12-11',
  badges: ['AAOS 2023', 'NICE NG226', 'Apley 10e'],
  quickCard: {
    basis: 'NICE NG226 (2022) general OA recommendations · Apley 10e ch. 5 and 19',
    look: [
      'Groin pain, stiffness and a limp. Pain is first with activity, later at rest and at night. Loss of internal rotation is one of the most constant signs.',
      'Pain on moving the hip to its end range that reproduces the symptom points to the hip itself, not the spine or the groin.',
      'X-ray: joint space narrowing, osteophytes, sclerosis and cysts. Look for the cause: dysplasia, impingement, Perthes or slipped epiphysis, old fracture, avascular necrosis.'
    ],
    act: [
      'Start with education, exercise and weight loss. Use a stick in the opposite hand. Physiotherapy for range, strength and pelvic stability.',
      'Add pain relief step by step. Do not rely on paracetamol or weak opioids (NICE). Anti-inflammatory tablets and a joint injection of local anaesthetic and steroid can help as extras (Apley).',
      'Offer replacement when pain, sleep loss, walking distance and daily activity are unacceptable despite non-surgical care.'
    ],
    flags: [
      'Rapid loss of the femoral head over weeks to months (atrophic OA), or hip pain with fever: do not treat as simple OA.',
      'Young patient with dysplasia or impingement: refer early, before the joint is destroyed.'
    ],
    numbers: [
      'In Europe about 90% of hip replacements are for OA. Average age about 68.',
      '5–15% of patients have long-lasting pain after joint replacement without a technical fault (Apley).',
      'Lifetime revision risk: 1 in 3 if under 50, 1 in 20 if 70 or over (Apley, Mayo data).'
    ]
  },
  keyPoints: [
    'Think of hip OA by cause: mechanical (dysplasia, impingement, Perthes, SCFE, trauma) or non-mechanical (avascular necrosis, inflammatory arthritis).',
    'Loss of internal rotation and groin pain are the key findings. Always X-ray the pelvis AP and the hip.',
    'Non-surgical care first. Replacement is a lifestyle operation: decide with the patient, not by X-ray grade.',
    'Metal-on-metal bearings have fallen out of use because of reactions to metal debris.',
    'Know the complication list: dislocation, infection, clots, nerve injury, leg length, fracture, loosening, wear.'
  ],
  refs: ['nice-ng226', 'apley10-ch5', 'apley10-ch19'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'table', head: ['Cause of hip OA', 'Examples'], rows: [
          ['Mechanical: the ball is not round or does not fit', 'Developmental dysplasia (under-coverage), femoroacetabular impingement (over-coverage or a bump at the head–neck junction), Perthes disease, slipped capital femoral epiphysis, old fracture'],
          ['Non-mechanical', 'Avascular necrosis of the femoral head, ankylosing spondylitis, rheumatoid and other inflammatory arthritis, synovial chondromatosis']
        ], credit: 'Apley & Solomon 10e, ch. 19 (Box 19.6). The old split into “primary” and “secondary” OA is considered outdated.', always: true },
        { t: 'list', items: [
          'Young women: look for subtle dysplasia. Men: look for the signs of impingement.',
          'The first presentation of a mechanical cause is often end-stage OA.'
        ], always: true }
      ],
      detailed: [
        { t: 'p', text: 'Femoroacetabular impingement (FAI) has two types. Pincer type: the socket covers too much of the head (coxa profunda, protrusio, or a retroverted acetabulum). Cam type: the head–neck junction is not round and jams against the front of the socket. Mixed types are common. Damage starts at the labrum and then the cartilage. Pincer FAI is typical in women over 40, cam FAI in men about 10 to 15 years younger.' },
        { t: 'figure', src: 'figures/apley-19-33-fai-over-coverage.webp', caption: 'Over-coverage of the hip: (a) coxa profunda, with the floor of the socket medial to the ilioischial line; (b) protrusio, with the medial edge of the head medial to that line. Both predispose to pincer impingement.', credit: APLEY('19.33', '555') },
        { t: 'figure', src: 'figures/apley-19-34-pincer-crossover.webp', caption: 'Pincer-type FAI from focal anterior over-coverage. Left hip: the crossover sign, seen where the anterior (yellow) and posterior (red) walls of the socket cross.', credit: APLEY('19.34', '555') }
      ],
      refs: ['apley10-ch19']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'hip-pain-pathway', label: 'Adult hip or groin pain: step-by-step to a diagnosis', always: true },
        { t: 'list', items: [
          'Classic picture: groin pain, progressive stiffness, limp. Pain is first with activity, later constant and at night.',
          'Gait is usually antalgic but any gait pattern can occur.',
          'Examine: loss of internal rotation is the most constant sign. Later a fixed flexion and external rotation deformity. Pain at the end of range that reproduces the symptom helps to separate hip from spine, soft tissue or referred pain.',
          'Measure leg length and look at footwear needs.'
        ], always: true }
      ],
      refs: ['apley10-ch19', 'apley10-ch5']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'rec', org: 'NICE NG226', strength: 'Standard', text: 'Do not routinely image to diagnose osteoarthritis. Image only for atypical features or a possible alternative diagnosis. Do not image routinely to monitor or guide non-surgical care.', ref: 'nice-ng226', always: true },
        { t: 'list', items: [
          'X-ray (AP pelvis and a lateral hip) is the standard test. Four signs: narrowed joint space, osteophytes, subchondral sclerosis, subchondral cysts.',
          'Joint space is lost first in the upper weight-bearing part (superior pole, common with cam FAI) or centrally (medial pole, common with protrusio).',
          'Read the shape: look for dysplasia, a bump, a deep socket, an old fracture or a collapsed head. These affect treatment.'
        ], always: true },
        { t: 'figure', src: 'figures/apley-19-32-hip-oa-xray.webp', caption: 'Hip osteoarthritis: loss of joint space, osteophytes, sclerosis and cysts; a large cyst in the socket roof is called a geode.', credit: APLEY('19.32', '554'), always: true }
      ],
      refs: ['nice-ng226', 'apley10-ch19']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Pattern', 'What you see', 'Note'], rows: [
          ['Typical OA', 'Space narrowing, osteophytes, sclerosis, cysts', 'Most common'],
          ['Atrophic destructive (rapid)', 'Rapid bone loss, the head may “disappear”, few osteophytes', 'Cause unknown; progresses over weeks to months'],
          ['Hypertrophic', 'Massive osteophytes with little cartilage loss', 'Associated with calcium pyrophosphate crystals and DISH (diffuse idiopathic skeletal hyperostosis)']
        ], credit: 'Apley & Solomon 10e, ch. 5 (OA variants) and ch. 19.', always: true }
      ],
      detailed: [
        { t: 'p', text: 'In adult DDH, the level of the false socket guides surgical difficulty. Apley mentions the Crowe and Hartofilakidis classifications (Hartofilakidis: dysplasia, low dislocation, high dislocation). In severe cases a subtrochanteric shortening osteotomy may be needed, as a rule when leg-length discrepancy is more than 4 cm.' }
      ],
      refs: ['apley10-ch5', 'apley10-ch19']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'pathway', id: 'hip-oa-treatment', label: 'Hip OA: non-surgical care or replacement?', always: true },
        { t: 'rec', org: 'NICE NG226', strength: 'Standard', text: 'Do not exclude anyone from referral for joint replacement because of age, sex, smoking, comorbidities or weight. Explain that these change the surgical risk.', ref: 'nice-ng226', always: true },
        { t: 'rec', org: 'NICE NG226', strength: 'Standard', text: 'Do not offer: glucosamine, strong opioids, hyaluronan injections, acupuncture or dry needling, TENS, ultrasound, interferential, laser or shortwave therapy, or arthroscopic lavage and debridement.', ref: 'nice-ng226', always: true },
        { t: 'rec', org: 'NICE NG226', strength: 'Standard', text: 'Warn that pain may rise at first when starting exercise, but regular long-term exercise reduces pain and improves function. Consider supervised sessions and structured programmes with education.', ref: 'nice-ng226' },
        { t: 'table', head: ['AAOS 2023 hip OA CPG (as labelled on the AAOS infographic)', 'Evidence label'], rows: [
          ['Oral NSAIDs, when not contraindicated, to reduce pain and improve function', 'Strong'],
          ['Consider tranexamic acid in total hip replacement to cut blood loss and transfusion', 'Strong'],
          ['Physical therapy can be considered for mild to moderate symptomatic hip OA', 'Moderate'],
          ['Intra-articular corticosteroid can be considered for short-term pain and function', 'Moderate'],
          ['Cemented femoral stem can be considered in older adults (lower periprosthetic fracture risk)', 'Moderate'],
          ['Formal physical therapy or unsupervised home exercise are both acceptable after hip replacement', 'Moderate'],
          ['No preferred surgical approach for hip replacement', 'Moderate']
        ], credit: 'Courtesy: AAOS. Management of Osteoarthritis of the Hip CPG, published 1 Dec 2023 (infographic). The infographic shows only “Strong” or “Moderate” evidence labels; limited and consensus items and quality grades are on OrthoGuidelines.org.', always: true },
        { t: 'pearl', text: 'Hip OA often responds well to exercise and a walking stick in the opposite hand. It can also worsen quickly, so review. Occasionally severe hip OA settles by itself, but this cannot be predicted (Apley).' }
      ],
      refs: ['nice-ng226', 'aaos-hip-oa-2023', 'apley10-ch5']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'table', head: ['Choice', 'Plain summary'], rows: [
          ['Cemented', 'Cement (PMMA) fills the gaps like grout and locks the implant to bone. Modern technique: vacuum-mixed cement, lavage, distal plug, pressurise. Antibiotic cement can be used. Two stem ideas: Charnley “sit up and stay” (shape-closed) and Exeter “slip and slide” (polished taper that settles in the cement). Exeter-type tapers are now more common.'],
          ['Uncemented', 'Titanium implants with a rough or porous surface so bone grows on or into them. Socket is pressed in with a 1–2 mm press fit; secondary stability by about 3 months. Tapered stems are now the commonest.'],
          ['Hybrid', 'Uncemented socket with cemented stem. Reverse hybrid is the opposite.'],
          ['Bearing', 'Metal on polyethylene: commonest, longest record. Ceramic on polyethylene: lowest revision risk overall. Ceramic on ceramic: lowest wear, risk of fracture or squeaking. Metal on metal: out of favour.']
        ], credit: 'Apley & Solomon 10e, ch. 19 (Table 19.4).', always: true },
        { t: 'figure', src: 'figures/apley-19-48-cemented-stems.webp', caption: 'Cemented stems: (a) Charnley “sit up and stay”; (b) Exeter “slip and slide”.', credit: APLEY('19.48', '564'), always: true },
        { t: 'figure', src: 'figures/apley-19-49-uncemented-tha.webp', caption: 'Uncemented replacement with a proximally coated tapered stem and a ceramic-on-polyethylene bearing.', credit: APLEY('19.49', '565') }
      ],
      detailed: [
        { t: 'table', head: ['Approach', 'Plane'], rows: [
          ['Direct anterior (Smith-Petersen)', 'Between sartorius and tensor fascia lata (femoral and superior gluteal nerves)'],
          ['Anterolateral (Watson-Jones)', 'Between tensor fascia lata and gluteus medius'],
          ['Direct lateral (Hardinge)', 'Splits gluteus medius'],
          ['Posterolateral (Moore, Southern)', 'Short external rotators detached; no internervous plane']
        ], credit: 'Apley & Solomon 10e, ch. 19 (Table 19.3). The surgeon usually chooses by training; consider previous incisions, obesity, dislocation risk and deformity.' },
        { t: 'p', text: 'Hip resurfacing keeps the femoral head and uses a large metal-on-metal bearing. It is now restricted to men under 55 with good anatomy and a head large enough for a component over 50 mm, because of adverse reactions to metal debris. Metal-on-metal fell from 46% of hip replacements under 55 years in the 2008 England and Wales registry report to under 1% in 2016.' },
        { t: 'figure', src: 'figures/apley-19-50-hip-resurfacing.webp', caption: 'Hip resurfacing: uncemented socket and a large-diameter metal-on-metal bearing.', credit: APLEY('19.50', '565') }
      ],
      refs: ['apley10-ch19']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Enhanced recovery: most hospital stays are under 3 days; some centres do day-case replacement. Early mobilisation helps discharge and lowers clot risk.',
          'Patients leave on crutches and have managed stairs. Full walking without support usually takes 4 to 6 weeks, at the patient’s own pace.',
          'Early thromboprophylaxis is part of the plan: see the VTE topic.'
        ], always: true },
        { t: 'link', to: '/topic/vte-prophylaxis', label: 'VTE prophylaxis', sub: 'NICE NG89 for hip replacement', always: true }
      ],
      refs: ['apley10-ch19']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'list', items: [
          'Before surgery: exercises, weight loss and a stick help, and some patients improve enough to delay surgery.',
          'After surgery: follow your unit’s protocol. No source on dislocation precautions was opened.'
        ] }
      ],
      refs: ['apley10-ch5', 'apley10-ch19']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['When', 'Problems'], rows: [
          ['At surgery', 'Anaesthetic problems, anaphylaxis, bleeding, fracture or perforation, nerve injury (sciatic is most often affected), leg-length difference'],
          ['Early (first 6 weeks)', 'Venous thromboembolism, urinary retention, heart and chest problems, poor wound healing, early infection, dislocation (think of component malposition), fracture (more with uncemented stems and weak bone)'],
          ['Late', 'Wear and osteolysis, aseptic loosening (most common reason for revision), recurrent dislocation, late infection, periprosthetic fracture, heterotopic bone (about 20% at 5 years; mostly harmless)']
        ], credit: 'Apley & Solomon 10e, ch. 19 (Box 19.10).', always: true },
        { t: 'list', items: [
          'Aseptic loosening: start-up pain in the groin or thigh when first putting weight on the leg; X-ray shows progressive lucency around the implant, cement fracture or change in position. Under 10% at 15 years with modern fixation.',
          'Osteolysis is bone loss from wear particles and can be silent: check the X-ray.',
          'Periprosthetic fracture: fix if the implant is still fixed; revise if the fracture loosens the implant.',
          'Heterotopic bone: in high-risk patients (diffuse idiopathic skeletal hyperostosis, ankylosing spondylitis) consider an NSAID course or a single dose of radiotherapy.'
        ], always: true }
      ],
      refs: ['apley10-ch19']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'NICE NG226: Osteoarthritis in over 16s (2022). General recommendations only; no hip-specific guideline was opened.'
        ] }
      ],
      refs: ['nice-ng226']
    },
    { kind: 'references', quick: [] }
  ]
};
