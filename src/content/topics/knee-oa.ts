import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const kneeOA: Topic = {
  id: 'knee-osteoarthritis',
  title: 'Knee Osteoarthritis and Knee Replacement',
  area: 'cold',
  category: 'knee-arthroplasty',
  region: 'Knee',
  crumb: 'Knee Arthroplasty / Fundamentals and clinical assessment',
  summary: 'Clinical diagnosis, core treatment, what not to offer, which operation (osteotomy, partial or total replacement), and AAOS guidance for replacement',
  aliases: ['OA knee', 'osteoarthritis knee', 'degenerative knee', 'gonarthrosis', 'Kellgren Lawrence', 'KL grade', 'HTO', 'high tibial osteotomy', 'knee replacement', 'TKR', 'UKA', 'hyaluronic acid', 'viscosupplementation', 'TKA', 'total knee arthroplasty', 'partial knee replacement', 'unicompartmental knee', 'cruciate retaining', 'posterior stabilised', 'patellar resurfacing', 'AAOS knee surgery guideline'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'The reasons behind the “i” buttons (src/content/why.ts) are partly our own explanations from anatomy and mechanics. Where a reason names a book, it comes from that book.',
    'AAOS 2021 knee OA CPG: summary table read through a web tool as a paraphrase; the last 20,000 characters (later rationale and appendices) were not read, and per-item quality grades are not shown in the summary. Check the PDF (aaos.org oak3cpg.pdf) before relying on exact wording.',
    'Kellgren–Lawrence wording as commonly reproduced from the 1957 paper.',
    'HTO age cut-off (about 55) and TKR after 3 months of non-operative care are from Apley ch. 20, not NICE.',
    'Complications list for replacement and osteotomy is standard teaching.',
    'The knee replacement section uses the AAOS clinical practice guideline Surgical Management of Osteoarthritis of the Knee (published 2 December 2022). The page was read through a web summary tool and its last 20,000 characters (the rationale text after the patellar resurfacing statement) were not read. The page also showed an inconsistent edition label (first edition against second edition). Strengths are shown as listed on the page. Several are marked “downgraded”.',
    'A second AAOS summary document (no year shown, possibly an earlier edition) lists some statements differently. For drains, navigation and patient-specific instruments it gives different strengths (strong or moderate) from the 2022 page. Same-day rehabilitation, no benefit from continuous passive motion, and neuraxial anaesthesia come only from that second summary. Check the original guideline for these before relying on the strength.',
    'Operation types, indications, alignment goals and complications are from Apley 10e chapter 20 (textbook). No ESSKA, AAHKS or BOA source was opened for knee replacement. Implant type, cement technique, rehabilitation protocol and VTE drug choice are not given.',
    'No figure of a knee replacement was sourced. A CC0 candidate exists on Wikimedia Commons (Mikael Häggström, “Postoperative X-ray of normal knee prosthesis”, anteroposterior and lateral views) but the download was blocked.'
  ],
  updated: '2026-12-11',
  badges: ['AAOS 2021', 'AAOS 2022', 'NICE NG226'],
  quickCard: {
    basis: 'NICE NG226 (2022) for non-surgical care, AAOS surgical management of knee OA (2022) for replacement, and Apley and Solomon 10e, chapter 20',
    look: [
      "Activity-related pain, stiffness of 30 minutes or less, age 45 or over: diagnose clinically without imaging. Check varus or valgus, effusion, fixed flexion, and always examine the hip.",
      "Image only for atypical features or surgical planning (standing AP, lateral, skyline; long-leg films for osteotomy). X-ray grade correlates poorly with symptoms."
    ],
    act: [
      "Everyone: tailored exercise and information; weight loss if overweight. Topical NSAID first; oral NSAID with a PPI if it fails; steroid injection for short relief.",
      "Do not offer glucosamine, strong opioids, hyaluronan, acupuncture, arthroscopic lavage; paracetamol and weak opioids not routinely.",
      "Refer for replacement when quality of life is substantially affected and non-surgical care has failed; do not exclude by age, weight, smoking or sex.",
      "Total knee replacement (AAOS, strong): give tranexamic acid, nerve block and local infiltration. Tourniquet, patella resurfacing and CR or PS design make no difference to outcome."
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
    'Refer for surgery on symptoms and function, not on X-ray grade, age or BMI.'
  ],
  refs: ['nice-ng226', 'kellgren-1957', 'apley10-knee-oa', 'aaos-knee-surgical-2022', 'aaos-knee-oa-2021'],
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
        { t: 'table', head: ['AAOS 2021 knee OA CPG (3rd edition)', 'Strength'], rows: [
          ['Topical NSAIDs, when not contraindicated', 'Strong'],
          ['Oral NSAIDs, when not contraindicated', 'Strong'],
          ['Oral acetaminophen, when not contraindicated', 'Strong'],
          ['Exercise (supervised, unsupervised or aquatic) over no exercise', 'Strong'],
          ['Self-management programmes and patient education', 'Strong'],
          ['Oral narcotics including tramadol: not effective, more adverse events', 'Strong (against)'],
          ['Lateral wedge insoles: not recommended', 'Strong (against)'],
          ['Canes may be used for pain and function', 'Moderate'],
          ['Sustained weight loss if overweight or obese', 'Moderate'],
          ['Braces may be used', 'Moderate'],
          ['Intra-articular corticosteroid may give short-term relief', 'Moderate'],
          ['Hyaluronic acid: not for routine use', 'Moderate (against)'],
          ['Arthroscopic lavage or debridement for primary OA: not recommended', 'Moderate (against)'],
          ['Partial meniscectomy for a torn meniscus with mild to moderate OA, after failed non-surgical care', 'Moderate'],
          ['Acupuncture, TENS, laser, shockwave, massage, manual therapy with exercise, PRP, denervation, supplements (turmeric, ginger, glucosamine, chondroitin, vitamin D): may help', 'Limited'],
          ['High tibial osteotomy in properly selected unicompartmental OA', 'Limited'],
          ['Dry needling: unclear; free-floating interpositional device: not recommended', 'Consensus']
        ], credit: 'Courtesy: AAOS. Management of Osteoarthritis of the Knee (Non-Arthroplasty) CPG, 3rd ed., published 31 Aug 2021, summary table pp. 7–13. Wording is a short paraphrase of each statement. Strong needs two or more high-quality studies; moderate needs two or more moderate-quality or one high; limited needs low-quality evidence; consensus means no reliable evidence.', always: true },
        { t: 'warn', text: 'AAOS and NICE disagree. AAOS recommends oral acetaminophen (strong) and allows limited-strength options such as acupuncture, TENS and glucosamine. NICE NG226 advises against routine paracetamol and against these options. Follow your local policy and explain the choice to the patient.', always: true },
        { t: 'rec', org: 'NICE NG226', strength: 'Standard', text: 'Do not offer: glucosamine, strong opioids, hyaluronan injections, acupuncture or dry needling, TENS, ultrasound, interferential, laser or shortwave therapy, or arthroscopic lavage and debridement.', ref: 'nice-ng226', always: true },
        { t: 'rec', org: 'NICE NG226', strength: 'Standard', text: 'Do not routinely offer paracetamol or weak opioids. Use them only for infrequent short-term relief when other drugs are unsuitable.', ref: 'nice-ng226' },
        { t: 'rec', org: 'NICE NG226', strength: 'Standard', text: 'Do not exclude anyone from referral for joint replacement because of age, sex, smoking, comorbidities or weight. Explain that these change the surgical risk.', ref: 'nice-ng226' },
        { t: 'rec', org: 'NICE NG226', strength: 'Standard', text: 'Do not routinely offer insoles, braces, tape or splints. Consider them only for instability or abnormal loading, when exercise fails without them.', ref: 'nice-ng226' }
      ],
      refs: ['nice-ng226', 'aaos-knee-oa-2021']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'pathway', id: 'knee-surgery-pathway', label: 'Which knee operation: step-by-step', always: true },
        { t: 'table', head: ['Operation', 'Best for (Apley)'], rows: [
          ['High tibial (valgus) osteotomy', 'Young patient (under about 55), varus knee, disease confined to the medial compartment, good movement and a stable knee. Correction accuracy is the main factor in outcome'],
          ['Unicompartmental (partial) replacement', 'Disease mostly in one compartment, usually anteromedial. The ACL must be intact and the other compartments healthy. The revision rate is higher than total knee replacement, though a surgeon who does it often can reach the same rate'],
          ['Total knee replacement', 'Bone-on-bone OA with moderate to severe symptoms not helped by at least 3 months of non-operative care'],
          ['Hinged or highly constrained replacement', 'Complex revision, or after tumour excision, with marked bone loss and severe collateral ligament instability'],
          ['Arthrodesis', 'Only if arthroplasty is strongly contraindicated (for example past infection), or to salvage a failed replacement']
        ], credit: 'Apley 10e, chapter 20, pp. 596–606. Summarised.', always: true },
        { t: 'rec', org: 'AAOS 2022', strength: 'Moderate', text: 'A unicompartmental replacement can be used instead of total knee replacement for mainly medial osteoarthritis. Long-term revision may be higher with unicompartmental replacement. (Strength listed as Moderate, downgraded.)', ref: 'aaos-knee-surgical-2022', always: true },
        { t: 'rec', org: 'AAOS 2022', strength: 'Limited', text: 'Unicompartmental replacement and high tibial osteotomy: either may be used. (Strength listed as Limited, downgraded.)', ref: 'aaos-knee-surgical-2022' },
        { t: 'table', head: ['AAOS 2022 statement on total knee replacement', 'Strength as listed'], rows: [
          ['Give tranexamic acid when there is no contraindication', 'Strong'],
          ['Peripheral nerve block reduces pain and opioid use', 'Strong'],
          ['Periarticular local infiltration reduces pain', 'Strong'],
          ['Tourniquet: no difference in outcome or transfusion', 'Strong'],
          ['Patellar resurfacing: no difference', 'Strong'],
          ['Cruciate-retaining and posterior-stabilised designs: similar outcomes', 'Strong'],
          ['Do not use patient-specific technology: no significant benefit', 'Strong'],
          ['Kinematic and mechanical alignment: no difference', 'Strong'],
          ['BMI under 30 versus 30 to 39.9: no functional difference. At 40 or more, more complications, especially infection', 'Strong'],
          ['Optimise perioperative glucose control in diabetes or high blood sugar', 'Strong'],
          ['Cemented and cementless fixation (femur and tibia): similar outcomes. All cemented versus hybrid: similar', 'Moderate'],
          ['Do not use drains', 'Moderate'],
          ['Surgical navigation: no difference from conventional technique', 'Moderate'],
          ['Try to stop pre-operative opioid use', 'Moderate'],
          ['Robotics: no short-term difference (total and partial)', 'Limited'],
          ['Bilateral at the same time: possible with caution, avoid in high heart or lung risk', 'Consensus'],
          ['Smoking cessation before surgery', 'Consensus']
        ], credit: 'AAOS. Surgical Management of Osteoarthritis of the Knee: Clinical Practice Guideline (published 2 December 2022). Selected statements, summarised. “Downgraded” notes in the source are omitted from this table; see Review.', always: true },
        { t: 'steps', items: [
          { title: 'Aims of a total knee replacement (Apley)', text: 'Replace all joint surfaces: metal on the femur, polyethylene on a metal tray on the tibia, usually polyethylene on the patella.' },
          { title: 'Correct the deformity', text: 'The femur and tibia should meet at about 7° of valgus, measured along the shafts.' },
          { title: 'Make it stable', text: 'Cut the bone so the collateral ligaments are equally tight in flexion and in extension.' },
          { title: 'Allow rotation', text: 'Otherwise cemented components tend to loosen.' },
          { title: 'Fixation and defects', text: 'The tibial and patellar components are usually cemented. The femoral component is usually cemented but may be press-fit. Fill bone defects with bone graft, metal wedges or cement.' },
          { title: 'Designs', text: 'Most modern designs give up the ACL. They keep the posterior cruciate (cruciate retaining) or replace it with a post (posterior stabilised).' }
        ], always: true },
        { t: 'link', to: '/topic/tka-approaches', label: 'Knee replacement 1: approaches', sub: 'Then bone cuts, rotation, gaps and patella' },
        { t: 'link', to: '/topic/tka-bone-cuts-alignment', label: 'Knee replacement 2: bone cuts and alignment' },
        { t: 'link', to: '/topic/tka-component-rotation', label: 'Knee replacement 3: rotation and tibial position' },
        { t: 'link', to: '/topic/tka-gap-balancing', label: 'Knee replacement 4: gap balancing and releases' },
        { t: 'link', to: '/topic/tka-patella-final-checks', label: 'Knee replacement 5: patella, final checks and rehabilitation' },
        { t: 'p', text: 'About 85% of patients are satisfied after knee replacement. Up to 15% do not do well, and some are dissatisfied. Say this when consenting (Apley).' }
      ],
      refs: ['apley10-knee-oa', 'aaos-knee-surgical-2022']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'After knee replacement: early mobilisation, wound checks, and regaining full extension early.',
          'Deep vein thrombosis is common after knee operations with a tourniquet. Use drug or mechanical prophylaxis (Apley). See the VTE topic for the local protocol.',
          'AAOS: discharge home, with or without services, gave fewer adverse events than discharge to rehabilitation or skilled nursing facilities (Limited).',
          'A second AAOS summary lists, without a year: rehabilitation started on the day of surgery shortens hospital stay (strong), and continuous passive motion does not improve outcome (strong). Check the original guideline.',
          'After osteotomy: protected weight bearing as the fixation allows, and X-ray follow-up to union. Check the calf closely for compartment syndrome in the early days (Apley).'
        ] },
        { t: 'link', to: '/topic/vte-prophylaxis', label: 'VTE prophylaxis', sub: 'Drug and mechanical options', always: true },
        { t: 'link', to: '/topic/antibiotic-prophylaxis-txa', label: 'Antibiotic prophylaxis and tranexamic acid', sub: 'Before incision', always: true }
      ],
      refs: ['apley10-knee-oa', 'aaos-knee-surgical-2022']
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
          ['After replacement', 'Infection (treat by debridement and antibiotics or one- or two-stage exchange), loosening (aseptic loosening comes from faulty design, bone shaping or placement), stiffness, VTE, persistent pain, instability, periprosthetic fracture'],
          ['Patella after replacement', 'Subluxation or dislocation needing realignment; loosening of the resurfaced patella, fracture of the remaining bone, soft-tissue catching (Apley)'],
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
          'AAOS Surgical Management of Osteoarthritis of the Knee clinical practice guideline (2 December 2022).',
          'Kellgren & Lawrence (1957): radiographic grading.'
        ] }
      ],
      refs: ['nice-ng226', 'kellgren-1957', 'aaos-knee-surgical-2022']
    },
    { kind: 'references', quick: [] }
  ]
};
