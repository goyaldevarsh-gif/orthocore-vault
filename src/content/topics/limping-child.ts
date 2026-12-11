import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const limpingChild: Topic = {
  id: 'limping-child',
  title: 'Limping Child: Irritable Hip, Perthes, SCFE',
  area: 'cold',
  category: 'paeds',
  region: 'Paediatric',
  crumb: 'Cold / Paediatric / Hip',
  summary: 'Painful or painless limp: rule out septic hip, find a slipped epiphysis or Perthes disease, and know when it is a transient synovitis',
  aliases: ['limp in a child', 'irritable hip', 'transient synovitis', 'Perthes', 'Legg-Calve-Perthes', 'LCPD', 'SCFE', 'SUFE', 'slipped capital femoral epiphysis', 'slipped upper femoral epiphysis', 'Klein line', 'Trethowan sign', 'Southwick angle', 'Herring classification', 'Waldenstrom', 'Catterall', 'Stulberg', 'Drehmann sign', 'in situ pinning', 'knee pain adolescent', 'hip pain in child'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'All content is from one textbook chapter (Apley and Solomon 10e, chapter 19, the hip, pp. 536–545). No POSNA, BOA or other guideline was opened.',
    'No age-based list of all causes of a limp (for example DDH, tumours, leukaemia, discitis, juvenile arthritis) was used. DDH has its own entry. Septic arthritis is covered in a separate topic.',
    'The book’s modified Kocher table lists CRP above 2.0 mg/L. Use the Kocher tool in the app for the criteria used in this app and check the CRP unit locally.',
    'No analgesic doses are given in the source.'
  ],
  updated: '2026-12-11',
  badges: ['Apley 10e'],
  quickCard: {
    basis: 'Apley and Solomon’s System of Orthopaedics and Trauma, 10th ed. (2018), chapter 19',
    look: [
      'First rule out a septic hip: fever, cannot bear weight, raised ESR and WBC (Kocher). Two criteria: about 40% risk. All four: 99.6%.',
      'Adolescent with knee, thigh or groin pain: always X-ray the hip (SCFE). Child 4 to 9 with limp over 10 days: think Perthes.',
      'X-ray: AP and frog-lateral of both hips. Add blood tests: FBC, ESR, CRP.'
    ],
    act: [
      'SCFE: do not force a reduction. Stable slips (can weight-bear) have 10% AVN risk. Unstable (cannot): about 47%. Treat with in-situ screw fixation.',
      'Perthes: Herring A or B under 6 years: protected weight-bearing and monitoring. Older or Herring B/C or C: containment surgery early.',
      'Transient synovitis is a diagnosis of exclusion: NSAIDs and rest. If not settled in 2 to 3 weeks, investigate.'
    ],
    flags: [
      'About 1.5% of children with transient synovitis later turn out to have Perthes.',
      'Knee pain alone can be a hip problem.'
    ],
    numbers: [
      'Transient synovitis: age 3 to 9, peak 6, 5 to 10 days. Perthes: 4 to 8 years. SCFE: 10 to 15 years, average 12.'
    ]
  },
  keyPoints: [
    'Septic arthritis first. Do not label a child with transient synovitis until it is excluded.',
    'Hip pain can show as knee pain. X-ray the hips.',
    'Always take AP and frog-lateral X-rays of both hips.',
    'SCFE: stable or unstable decides the outlook. Fix in situ. Never force reduction.',
    'Perthes: classify by lateral pillar (Herring). Prognosis depends on age and head shape.'
  ],
  refs: ['apley10-ch19', 'kocher-1999'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'table', head: ['', 'Irritable hip (transient synovitis)', 'Perthes (LCPD)', 'SCFE'], rows: [
          ['Age', '3 to 9 years, peak about 6', '4 to 8 years', '10 to 15 years, average 12'],
          ['Sex', 'Boys twice as often', 'Boys five times as often', 'Not stated in the source'],
          ['What it is', 'Non-infective swelling of the hip lining, often after a virus', 'Idiopathic avascular necrosis of the femoral head', 'The femoral head slips off the neck through the growth plate'],
          ['Pain', 'Thigh, knee or buttock', 'Often knee. Sometimes painless limp', 'Thigh, groin or knee'],
          ['Bilateral', 'Rare', 'About 10%', 'About 20% have symptoms on both sides at presentation']
        ], credit: 'Apley 10e, chapter 19, pp. 536–542. Summarised.', always: true },
        { t: 'list', items: [
          'Irritable hip affects up to 1 in 1000 children. Up to 10% have a recurrence.',
          'Perthes affects about 1 in 1000 children. Risk factors include low birth weight and passive smoke. Associated conditions include undescended testes, hernia and Down syndrome.',
          'SCFE affects about 1 in 10 000. Slips occur through the growth plate. Overweight, endocrine disease (hypothyroidism, renal failure, growth hormone excess) and a retroverted femur all raise the risk.'
        ] }
      ],
      refs: ['apley10-ch19']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'limping-child-pathway', label: 'Limping child: step-by-step', always: true },
        { t: 'list', items: [
          'Irritable hip: the child is well, may have a temperature under 38 °C. Hip held in flexion and external rotation. Reduced movement, especially internal rotation. Often a recent upper respiratory infection.',
          'Perthes: pain on passive movement and log-roll. Reduced abduction and internal rotation. Late: flexion contracture, Trendelenburg gait, short leg.',
          'SCFE: short leg held in external rotation. Pain on log-roll. Limited abduction, flexion and internal rotation. Drehmann sign: bending the hip makes the leg swing into external rotation and abduction.',
          'SCFE history: knee pain alone can be the only complaint. Ask about weeks or months of earlier symptoms.',
          'Under 10 years, or below the 50th weight centile, with SCFE: look for an endocrine cause. The book starts with TSH, urea and creatinine.'
        ], always: true },
        { t: 'link', to: '/tools/kocher', label: 'Kocher criteria', sub: 'Septic hip or transient synovitis', always: true },
        { t: 'link', to: '/topic/septic-arthritis-osteomyelitis', label: 'Septic arthritis and osteomyelitis', sub: 'The diagnosis you must not miss', always: true }
      ],
      refs: ['apley10-ch19']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Start with AP and frog-lateral X-rays of both hips. The lateral view is more sensitive for early SCFE.',
          'Add FBC, ESR and CRP.',
          'Ultrasound (with or without needle aspiration) shows an effusion. Ultrasound-guided aspiration is the gold standard for septic arthritis, but should not delay treatment if suspicion is high.',
          'MRI: useful if suspicion is high and the X-ray is normal. Perthes: shows early change. SCFE: shows pre-slip physeal oedema. Osteomyelitis: shows bone change and collections.'
        ], always: true },
        { t: 'p', text: 'SCFE signs and measurements', always: true },
        { t: 'table', head: ['Sign', 'View', 'How to use it'], rows: [
          ['Early signs', 'Frog-lateral', 'Widened or irregular physis, loss of the anterior head-neck concavity, sharp metaphyseal border, lower epiphyseal height'],
          ['Klein’s line', 'AP (or frog-lateral)', 'Draw a line along the top of the femoral neck. In a normal hip it cuts the epiphysis. If it does not, Trethowan sign is positive. A difference over 2 mm in epiphysis lateral to the line between the two hips raises suspicion. Low sensitivity, poor in pre-slip'],
          ['Steel sign', 'AP', 'Double density (blanch) from the epiphysis overlapping the metaphysis'],
          ['Capener sign', 'AP', 'Loss of the normal crescent overlap between the posterior acetabulum and the metaphysis as the neck moves laterally'],
          ['Southwick angle', 'Frog-lateral', 'Angle between a line perpendicular to the physis and a line along the femoral shaft. Compare with the other side. If both sides are slipped, 12° is the reference normal. Bigger is worse']
        ], credit: 'Apley 10e, chapter 19, pp. 542–543. Summarised.', always: true },
        { t: 'figure', src: 'figures/apley-19-13-14-scfe-klein.webp', caption: 'SCFE: a child with a stable left SCFE (the left leg is externally rotated and shorter) and Klein’s lines drawn on both sides of the AP pelvis, with a positive Trethowan sign on the left.', credit: APLEY('19.13 and 19.14', '542'), always: true },
        { t: 'figure', src: 'figures/apley-19-15-southwick.webp', caption: 'Southwick angle on the frog-lateral view.', credit: APLEY('19.15', '543'), always: true },
        { t: 'p', text: 'Perthes on X-ray: early on, a medial joint space that is wider, small dense epiphysis. Later a fracture line in the head and fragmentation. Lateral subluxation, a horizontal physis, speckled calcification, a metaphyseal cyst and Gage sign (a V-shaped osteoporotic segment in the lateral epiphysis and metaphysis) are “head at risk” signs. X-ray changes appear 3 to 6 months into the disease.', always: true },
        { t: 'figure', src: 'figures/apley-19-9-waldenstrom.webp', caption: 'Waldenström stages of Perthes disease: (a) initial, (b) fragmentation, (c) reossification, (d) remodelling.', credit: APLEY('19.9', '538'), always: true },
        { t: 'figure', src: 'figures/apley-19-10-11-gage-subchondral.webp', caption: 'Gage’s sign: a V-shaped osteoporotic segment (left). Frog-lateral view with a subchondral fracture in the superolateral dome of the femoral head (right).', credit: APLEY('19.10 and 19.11', '539'), always: true }
      ],
      refs: ['apley10-ch19']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['SCFE classification', 'Meaning'], rows: [
          ['Stable (Loder)', 'The child can weight-bear, with or without crutches. AVN about 10%'],
          ['Unstable (Loder)', 'The child cannot weight-bear at all. Looks like a hip fracture. AVN about 47%'],
          ['Southwick (Southwick angle difference between hips)', 'Under 30° mild. 30 to 50° moderate. Over 50° severe'],
          ['Slip grade (percent of the epiphysis off the metaphysis)', 'I under 33%. II 33 to 50%. III over 50%']
        ], credit: 'Apley 10e, chapter 19, pp. 543–544. Summarised.', always: true },
        { t: 'p', text: 'The old acute, chronic and acute-on-chronic grouping by symptom time (3 weeks) has low prognostic value. The stable or unstable grouping is the most useful.', always: true },
        { t: 'table', head: ['Herring (lateral pillar) in Perthes', 'Meaning', 'Outlook'], rows: [
          ['A', 'No lateral pillar involvement', 'Good'],
          ['B', 'More than 50% of pillar height kept', 'Poor if older than 6 years'],
          ['B/C', 'About 50% height. Narrow (under 2–3 mm), minimal ossification, or lower than the central pillar', 'In between'],
          ['C', 'Over 50% of pillar height lost', 'Poor']
        ], credit: 'Apley 10e, chapter 19, pp. 539–540 (Herring). Summarised.', always: true },
        { t: 'p', text: 'Herring is the most used system and can be used within the first 6 months of symptoms. Other systems: Waldenström stages, Catterall grades (grade 3 or 4 predicts a poor outcome), Salter-Thompson (subchondral fracture, A under 50% of the head, B over 50%), and Stulberg at maturity.', always: true },
        { t: 'table', head: ['Stulberg (at maturity)', 'Head shape', 'Risk of adult arthritis'], rows: [
          ['I', 'Near-normal, round', 'Low'],
          ['II', 'Round but with coxa magna, breva or steep acetabulum', 'About 15% increase'],
          ['III', 'Oval, over 2 mm difference between AP and frog-lateral', 'About 60%'],
          ['IV', 'Flat head, shallow steep acetabulum', 'About 75%'],
          ['V', 'Flat head, normal acetabulum', 'About 80% before age 50']
        ], credit: 'Apley 10e, chapter 19, p. 540 (Stulberg). Summarised.' }
      ],
      refs: ['apley10-ch19']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Condition', 'Plan'], rows: [
          ['Transient synovitis (after septic arthritis and Perthes are excluded)', 'Symptom care: rest helps but children tolerate it poorly. NSAIDs for pain. Crutches until full hip movement returns. If not completely settled in 2 to 3 weeks, investigate further'],
          ['Septic hip suspected', 'Ultrasound, aspiration if not delaying treatment. Irrigation and debridement then antibiotics (see septic arthritis topic)'],
          ['Perthes, under 6 years, Herring A or B', 'Non-operative: protected weight-bearing, reduce activity, physiotherapy for movement, X-ray follow-up over the 24 to 36 month course'],
          ['Perthes, over 6 years with Herring B, or any Herring B/C or C, or persistent loss of movement', 'Surgical containment, best early in the fragmentation stage. Needs near-normal abduction under anaesthetic and a congruent hip on arthrogram'],
          ['SCFE, any', 'Urgent referral. Stop weight-bearing. Fix the physis in situ. No forced reduction'],
          ['SCFE, high risk on the other side (under 10 years, endocrine disease, obese with delayed presentation)', 'Consider prophylactic fixation of the other hip']
        ], credit: 'Apley 10e, chapter 19, pp. 536–545. Summarised.', always: true },
        { t: 'warn', text: 'Do not use aggressive or forced closed reduction in SCFE. It increases the risk of avascular necrosis.', always: true }
      ],
      refs: ['apley10-ch19']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'table', head: ['Procedure', 'Use', 'Note'], rows: [
          ['In-situ cannulated screw', 'Standard SCFE treatment', 'Percutaneous. One screw into the middle of the epiphysis, at right angles to the physis. At least five threads inside the physis. Do not enter the joint. One versus two screws is debated'],
          ['Sliding screw device', 'Young child with a lot of growth left', 'Holds the slip while the physis keeps growing'],
          ['Gentle open reduction (Parsch)', 'Unstable part of an acute-on-chronic slip', 'Watson-Jones approach and capsulotomy, gentle posterior pressure on the epiphysis'],
          ['Modified Dunn (surgical hip dislocation, Ganz)', 'Severe unstable slip, or when pinning in situ is not feasible', 'Controlled reduction, check of head blood flow. Most common complication is AVN'],
          ['Kramer osteotomy (base of neck)', 'Severe chronic slip', 'Lower AVN risk. Correction limited to 35 to 55°. More leg-length difference'],
          ['Southwick (intertrochanteric)', 'Residual deformity after remodelling', 'Extracapsular. Low AVN risk'],
          ['Proximal femoral varus osteotomy', 'Perthes under 8 years, for containment', 'Medial closing wedge, fixed-angle device'],
          ['Pelvic osteotomy (shelf, Dega, Salter)', 'Perthes over 8 years or advanced', 'Containment from the acetabular side'],
          ['Valgus subtrochanteric osteotomy', 'Perthes hinge abduction (salvage)', 'Redirects the head toward the acetabulum']
        ], credit: 'Apley 10e, chapter 19, pp. 540–545. Summarised.', always: true }
      ],
      refs: ['apley10-ch19']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Perthes (non-operative): protected weight-bearing and activity restriction until reossification. Regular X-rays over 24 to 36 months.',
          'SCFE: the source gives no post-operative weight-bearing schedule. Follow the local paediatric unit protocol.',
          'Check the other hip in SCFE. Between 15% and 35% of initially one-sided slips become two-sided within 18 months.'
        ] }
      ],
      refs: ['apley10-ch19']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'Perthes: physiotherapy to restore and maintain hip movement. Abduction braces and casts (Newington, Petrie) were used in the past. Bisphosphonates and BMPs are being studied; routine use is controversial. No other rehabilitation protocol was in the source.' }
      ],
      refs: ['apley10-ch19']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Condition', 'Complication'], rows: [
          ['Transient synovitis', 'Temporary overgrowth of the head and limb (coxa magna, longer leg). Looks benign. About 10% recur'],
          ['Perthes', 'Flat or oval head, hinge abduction, femoroacetabular problems, early arthritis (see Stulberg)'],
          ['SCFE', 'Avascular necrosis (about 47% unstable, 10% stable), femoroacetabular impingement, second-side slip, deformity needing osteotomy']
        ], credit: 'Apley 10e, chapter 19, pp. 536–545. Summarised.' }
      ],
      refs: ['apley10-ch19']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'No guideline-body document was opened for these conditions. Content is from Apley 10e chapter 19 only.' },
        { t: 'link', to: '/tools/kocher', label: 'Kocher criteria', sub: 'Septic arthritis vs transient synovitis', always: true }
      ],
      refs: ['apley10-ch19', 'kocher-1999']
    },
    { kind: 'references', quick: [] }
  ]
};
