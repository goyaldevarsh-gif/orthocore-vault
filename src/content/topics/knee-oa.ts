import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const kneeOA: Topic = {
  id: 'knee-osteoarthritis',
  title: 'Knee Osteoarthritis',
  area: 'cold',
  category: 'knee-arthroplasty',
  region: 'Knee',
  crumb: 'Cold Orthopaedics / Knee Arthroplasty / Knee',
  summary: 'Clinical diagnosis, core treatment, what not to offer, and when to refer for surgery',
  aliases: ['OA knee', 'osteoarthritis knee', 'degenerative knee', 'gonarthrosis', 'Kellgren Lawrence', 'KL grade', 'HTO', 'high tibial osteotomy', 'knee replacement', 'TKR', 'UKA', 'hyaluronic acid', 'viscosupplementation'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Kellgren–Lawrence wording as commonly reproduced from the 1957 paper.',
    'HTO age cut-off (about 55) and TKR after 3 months of non-operative care are from Apley ch. 20, not NICE.',
    'Complications list for replacement and osteotomy is standard teaching.'
  ],
  updated: '2026-12-10',
  badges: ['Clinical pathway', 'NICE NG226'],
  quickCard: {
    basis: 'NICE NG226 (2022) · Kellgren and Lawrence 1957 · Apley 10e',
    look: [
      "Activity-related pain, stiffness under 30 minutes, age 45 or over: diagnose clinically without imaging. Check varus or valgus, effusion, fixed flexion, and always examine the hip.",
      "Image only for atypical features or surgical planning (standing AP, lateral, skyline; long-leg films for osteotomy). X-ray grade correlates poorly with symptoms."
    ],
    act: [
      "Everyone: tailored exercise and information; weight loss if overweight. Topical non-steroidal anti-inflammatory drug (NSAID) first; oral NSAID with a proton pump inhibitor (PPI) if it fails; steroid injection for short relief.",
      "Do not offer glucosamine, strong opioids, hyaluronan, acupuncture, arthroscopic lavage; paracetamol and weak opioids not routinely.",
      "Refer for replacement when quality of life is substantially affected and non-surgical care has failed; do not exclude by age, weight, smoking or sex."
    ],
    flags: [
      "Hot swollen joint, rest or night pain, weight loss, recent trauma or rapid decline is not routine OA: think infection, crystal or inflammatory arthritis, tumour, fracture."
    ],
    numbers: [
      "Steroid injection relief lasts 2–10 weeks.",
      "About 85% satisfied after knee replacement; up to 15% do not do well. Osteotomy: under about 55, medial disease."
    ]
  },
  keyPoints: [
    'Diagnose clinically, without X-ray: 45 or over, activity-related pain, morning stiffness 30 minutes or less (NICE).',
    'Core treatment for everyone: tailored exercise, weight loss if overweight (10% beats 5%), and good information.',
    'Topical NSAID first for the knee. Do not offer glucosamine, strong opioids, hyaluronan injections or arthroscopic washout (NICE).',
    'X-ray standing (weight-bearing) when imaging is needed; lying views underestimate cartilage loss.',
    'Refer for surgery on symptoms and function, not on X-ray grade, age or body mass index (BMI).'
  ],
  refs: ['nice-ng226', 'kellgren-1957', 'apley10-knee-oa'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'why', text: 'Osteoarthritis is a whole-joint disease: cartilage loss, subchondral sclerosis and cysts, osteophytes, synovitis and capsular thickening. The medial compartment is the usual first site, which is why most osteoarthritic knees drift into varus.', always: true },
        { t: 'list', items: [
          'Risk factors: age, obesity, previous injury (meniscal tear, ligament instability, intra-articular fracture), malalignment, genetics.',
          'Course: alternating good and bad spells rather than steady decline.',
          'Compartments: medial (commonest), lateral, patellofemoral, or more than one in advanced disease.'
        ] }
      ],
      refs: ['apley10-knee-oa']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'rec', org: 'NICE NG226', strength: 'Standard', text: 'Diagnose osteoarthritis clinically, without imaging, in people aged 45 or over with activity-related joint pain and either no morning stiffness or stiffness lasting no more than 30 minutes.', ref: 'nice-ng226', always: true },
        { t: 'list', items: [
          'Pain worse with use; stairs hurt if the patellofemoral joint is involved; stiffness on starting after rest.',
          'Look: varus or valgus, quadriceps wasting, effusion, scars.',
          'Feel and move: joint line tenderness, crepitus, loss of the last few degrees of extension (early fixed flexion).',
          'Is the deformity correctable? Fixed deformity matters for planning surgery.',
          'Always examine the hip: hip disease can present as knee pain.'
        ], always: true },
        { t: 'warn', text: 'Hot, swollen joint, rest or night pain, weight loss, recent trauma or rapid deterioration: this is not routine OA. Think infection, crystal arthritis, inflammatory arthritis, tumour or fracture.' }
      ],
      refs: ['nice-ng226', 'apley10-knee-oa']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'rec', org: 'NICE NG226', strength: 'Standard', text: 'Do not routinely image to diagnose osteoarthritis. Image only for atypical features or a possible alternative diagnosis. Do not image routinely to monitor or guide non-surgical care.', ref: 'nice-ng226', always: true },
        { t: 'figure', src: 'figures/apley-20-32-knee-oa-standing.webp', caption: 'Why standing films matter: lying views (a, b) suggest only minor medial cartilage loss; weight-bearing views of the same knees (c, d) show severe loss.', credit: APLEY('20.32', '596'), always: true },
        { t: 'list', items: [
          'For surgical planning: standing AP, lateral and skyline views; long-leg standing films for osteotomy.',
          'Classic signs: joint space narrowing (often one compartment), subchondral sclerosis, osteophytes, subchondral cysts.',
          'MRI is not needed to diagnose OA.'
        ] }
      ],
      refs: ['nice-ng226', 'apley10-knee-oa']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Kellgren–Lawrence', 'X-ray findings'], rows: [
          ['0', 'No features of osteoarthritis'],
          ['1 Doubtful', 'Doubtful joint space narrowing, possible osteophytic lipping'],
          ['2 Minimal', 'Definite osteophytes, possible joint space narrowing'],
          ['3 Moderate', 'Multiple moderate osteophytes, definite narrowing, some sclerosis, possible deformity of bone ends'],
          ['4 Severe', 'Large osteophytes, marked narrowing, severe sclerosis, definite deformity of bone ends']
        ], credit: 'Kellgren & Lawrence, Ann Rheum Dis 1957.', always: true },
        { t: 'pearl', text: 'X-ray grade correlates poorly with symptoms. NICE asks for clinical assessment, not scores, when deciding on referral.', always: true }
      ],
      refs: ['kellgren-1957', 'nice-ng226']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Step', 'What NICE says'], rows: [
          ['Everyone', 'Tailored therapeutic exercise (strengthening and aerobic) + information; weight loss if overweight'],
          ['Add if needed', 'Walking stick; manual therapy only alongside exercise'],
          ['Drugs', 'Topical NSAID first (knee); oral NSAID with a PPI if topical fails, lowest dose, shortest time'],
          ['Injection', 'Intra-articular steroid if other treatment fails or to support exercise; relief lasts 2–10 weeks'],
          ['Surgery', 'Refer when symptoms substantially affect quality of life and non-surgical care has failed']
        ], credit: 'NICE NG226, 2022.', always: true },
        { t: 'rec', org: 'NICE NG226', strength: 'Standard', text: 'Do not offer: glucosamine, strong opioids, hyaluronan injections, acupuncture or dry needling, transcutaneous electrical nerve stimulation (TENS), ultrasound, interferential, laser or shortwave therapy, or arthroscopic lavage and debridement.', ref: 'nice-ng226', always: true },
        { t: 'rec', org: 'NICE NG226', strength: 'Standard', text: 'Do not routinely offer paracetamol or weak opioids. Use them only for infrequent short-term relief when other drugs are unsuitable.', ref: 'nice-ng226' },
        { t: 'rec', org: 'NICE NG226', strength: 'Standard', text: 'Do not exclude anyone from referral for joint replacement because of age, sex, smoking, comorbidities or weight. Explain that these change the surgical risk.', ref: 'nice-ng226' },
        { t: 'rec', org: 'NICE NG226', strength: 'Standard', text: 'Do not routinely offer insoles, braces, tape or splints. Consider them only for instability or abnormal loading, when exercise fails without them.', ref: 'nice-ng226' }
      ],
      refs: ['nice-ng226']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'table', head: ['Operation', 'Best for'], rows: [
          ['High tibial (valgus) osteotomy', 'Younger patient (under about 55), varus knee, disease confined to the medial compartment'],
          ['Unicompartmental replacement', 'Disease in one compartment with an intact ACL'],
          ['Total knee replacement', 'Bone-on-bone disease with moderate to severe symptoms after at least 3 months of non-operative care'],
          ['Arthrodesis', 'Salvage: previous infection or failed arthroplasty']
        ], credit: 'Apley & Solomon 10e, ch. 20.', always: true },
        { t: 'p', text: 'About 85% of patients are satisfied after knee replacement; up to 15% do not do well. Say this when consenting.' }
      ],
      refs: ['apley10-knee-oa']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'After knee replacement: early mobilisation, venous thromboembolism (VTE) prophylaxis per protocol, wound checks, and regaining full extension early.',
          'After osteotomy: protected weight bearing as the fixation allows, and X-ray follow-up to union.'
        ] }
      ],
      refs: ['apley10-knee-oa']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'rec', org: 'NICE NG226', strength: 'Standard', text: 'Warn that pain may rise at first when starting exercise, but regular long-term exercise reduces pain and improves function. Consider supervised sessions and structured programmes with education.', ref: 'nice-ng226', always: true },
        { t: 'list', items: [
          'Quadriceps strengthening and aerobic fitness (walking, cycling, swimming).',
          'Patient-initiated follow-up for most; planned review for those on monitored treatment or with severe symptoms (NICE).'
        ] }
      ],
      refs: ['nice-ng226']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Problem', 'Notes'], rows: [
          ['Oral NSAID harm', 'GI bleeding, renal and cardiovascular risk: use a PPI and review regularly'],
          ['Steroid injection', 'Relief lasts only 2–10 weeks (NICE); small infection risk'],
          ['After replacement', 'Infection, stiffness, VTE, persistent pain, instability, periprosthetic fracture'],
          ['After osteotomy', 'Under- or over-correction, non-union, peroneal nerve injury']
        ], always: true }
      ],
      refs: ['nice-ng226', 'apley10-knee-oa']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'NICE NG226 Osteoarthritis in over 16s: diagnosis and management (October 2022).',
          'Kellgren & Lawrence (1957): radiographic grading.'
        ] }
      ],
      refs: ['nice-ng226', 'kellgren-1957']
    },
    { kind: 'references', quick: [] }
  ]
};
