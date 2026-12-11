import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const plantarFasciitis: Topic = {
  id: 'plantar-fasciitis',
  title: 'Plantar Fasciitis (Heel Pain)',
  area: 'cold',
  category: 'foot-ankle',
  region: 'Foot & Ankle',
  crumb: 'Cold Orthopaedics / Foot & Ankle',
  summary: 'Heel pain on the first steps in the morning: how to diagnose it, which treatments are graded, and what to avoid',
  aliases: ['plantar fasciitis', 'heel pain', 'plantar heel pain', 'heel spur', 'calcaneal spur', 'windlass test', 'first step pain', 'night splint', 'plantar fasciopathy', 'Sever’s disease', 'calcaneal stress fracture', 'fat pad'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'AOFAS has no plantar fasciitis position statement or guideline. No AAOS, BOA or NICE graded guideline was found either. The ACFAS (podiatry) heel pain guideline was seen in search but not read.',
    'The JOSPT 2023 guideline is a physical therapy guideline. It was read from a PDF; the last 20,000 characters were not read. Not read: sections on injections, shockwave, footwear, and the decision tree. No recommendation on those is given here.',
    'Apley states that steroid injection has no convincing evidence and may rupture the fascia, and that night splints lack clear evidence. JOSPT grades night splints A. The two are shown side by side.',
    'The ultrasound cut-off (fascia over 4 mm) was in the JOSPT text, not graded.',
    'No orthopaedic society guideline (AAOS, AOFAS, NICE) was opened.'
  ],
  updated: '2026-12-11',
  badges: ['JOSPT 2023', 'Apley 10e'],
  quickCard: {
    basis: 'JOSPT Heel Pain, Plantar Fasciitis clinical practice guideline revision 2023 · Apley & Solomon 10e, ch. 21',
    look: [
      'Pain under the heel on the first steps of the morning or after sitting. Medial heel tenderness. Gradual onset. Often tight Achilles or calf.',
      'Windlass test positive and limited ankle dorsiflexion support the diagnosis.'
    ],
    act: [
      'Diagnose from history and examination. No scan needed at first.',
      'Stretch the plantar fascia and the calf muscles (grade A). Add resistance exercise for the foot and ankle (grade B).',
      'Tape the foot for short-term relief (A). Manual therapy (A). Night splint for 1 to 3 months if the first-step pain is constant (A).',
      'Orthoses: not alone (B). With other treatment (C).'
    ],
    flags: [
      'Do not use therapeutic ultrasound to boost stretching (grade A against).',
      'Do not miss a stress fracture, inflammatory arthritis or diabetic neuropathy.',
      'Steroid injection may rupture the fascia (Apley). Excising a spur is usually a vain endeavour.'
    ],
    numbers: [
      'It can take 18 to 36 months or longer to settle. It is usually self-limiting.',
      'Fascia thicker than 4 mm on ultrasound suggests the diagnosis.'
    ]
  },
  keyPoints: [
    'The diagnosis is clinical: heel pain on first steps, medial heel tenderness, positive windlass test, limited dorsiflexion.',
    'Stretching, taping, manual therapy and night splints have grade A or B support in the 2023 guideline.',
    'The heel spur on X-ray is a bystander, not the cause.',
    'There is no reliable operation. Injection has risks.',
    'Look for the mimics: stress fracture, nerve entrapment, fat pad pain, inflammatory arthritis.'
  ],
  refs: ['jospt-heel-pain-2023', 'apley10-ch21'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'p', text: 'The plantar fascia is a thick band that starts at the calcaneum and runs to the toes. It stiffens with age. In plantar fasciitis it is probably not truly inflamed beyond the first week or two. It thickens and may have micro-tears. It can be associated with inflammatory disease such as gout or ankylosing spondylitis.', always: true },
        { t: 'list', items: [
          'Risk factors (JOSPT, grade B): limited ankle dorsiflexion, higher BMI in people who are not athletes, running, and work that is spent on the feet.',
          'It often follows a sudden rise in sport, new shoes or a new running surface.'
        ], always: true }
      ],
      refs: ['jospt-heel-pain-2023', 'apley10-ch21']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'heel-pain-pathway', label: 'Heel pain: step-by-step', always: true },
        { t: 'list', items: [
          'Pain and tenderness under the heel on standing and walking. Usually the medial side, sometimes the mid-foot.',
          'Worse on the first steps after rest: hobbling downstairs in the morning, or after sitting.',
          'The pain may be sharp, and later a background ache.',
          'There may be Achilles tightness.',
          'The JOSPT guideline supports diagnosis from history and examination: first-step pain, positive windlass test, limited dorsiflexion (grade B).'
        ], always: true },
        { t: 'figure', src: 'figures/apley-21-38-painful-heel.webp', caption: 'Painful heel. (a) Sever’s disease. (b) Heel bumps. (c) Usual site of tenderness in plantar fasciitis. (d) X-ray with a calcaneal spur. (e) MRI: thickened origin of the plantar fascia and the site of maximum tenderness.', credit: APLEY('21.38', '641'), always: true }
      ],
      refs: ['jospt-heel-pain-2023', 'apley10-ch21']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Imaging is usually not needed until conservative care has failed (JOSPT).',
          'A lateral X-ray excludes a stress fracture and often shows a bony “spur”. The spur is a ridge on the calcaneum. It is associated with the condition but not the cause. Patients get better while it remains.',
          'Ultrasound shows a thick fascia (over 4 mm suggests the diagnosis). Doppler may show new vessels. It is not needed in every case.',
          'MRI helps exclude a calcaneal stress fracture.'
        ], always: true }
      ],
      refs: ['jospt-heel-pain-2023', 'apley10-ch21']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Finding', 'Think of'], rows: [
          ['Features of inflammatory disease', 'Seronegative arthropathy. Do blood tests'],
          ['Diabetes or a nerve problem suspected', 'Peripheral neuropathy (often diabetic). Entrapment of the first branch of the lateral plantar nerve'],
          ['Pain does not fit, or does not settle', 'Calcaneal stress fracture: lateral X-ray, MRI helps. Also fat pad atrophy and proximal plantar fibroma (JOSPT)'],
          ['Pain at the back of the heel', 'Achilles tendon or calcaneal bursitis'],
          ['Child with heel pain', 'Sever’s disease: the heel apophysis is dense and fragmented on X-ray'],
          ['Tenderness directly under the heel, soft pad', 'Painful fat pad']
        ], credit: 'Apley & Solomon 10e, chapter 21, pp. 641–643; JOSPT 2023 (differential diagnosis, grade C).', always: true }
      ],
      refs: ['jospt-heel-pain-2023', 'apley10-ch21']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Treatment', 'JOSPT 2023 grade', 'Apley 10e'], rows: [
          ['Stretching (plantar fascia and calf)', 'A', 'Regular stretching and massage. Self-help'],
          ['Manual therapy', 'A', 'Helps'],
          ['Taping', 'A (short term)', 'Helps. Cushioned heel pad'],
          ['Night splint 1 to 3 months for constant first-step pain', 'A', 'No clear evidence. Trials hampered by poor compliance'],
          ['Foot orthoses', 'Not alone: B. With other treatment: C', 'May correct planovalgus hindfoot'],
          ['Resistance exercise for foot and ankle', 'B', '—'],
          ['Dry needling of trigger points', 'B', '—'],
          ['Low-level laser, as part of rehabilitation', 'B', '—'],
          ['Therapeutic ultrasound to boost stretching', 'A: do not use', '—'],
          ['NSAIDs, oral or topical', '—', 'Can help settle. Relative rest'],
          ['Steroid injection', 'Not read', 'No convincing evidence; can rupture the plantar fascia. If used: small dose, limited area, with warnings']
        ], credit: 'Koc TA Jr et al. Heel pain: plantar fasciitis revision 2023. J Orthop Sports Phys Ther 2023;53(12):CPG1–CPG39; Apley & Solomon 10e, ch. 21. Summarised.', always: true },
        { t: 'pearl', text: 'It is usually self-limiting. Say it plainly: it can take 18 to 36 months or more. Teach stretching and a daily routine. This gives the patient a role.', always: true }
      ],
      refs: ['jospt-heel-pain-2023', 'apley10-ch21']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'There is no reliable operation.',
          'Limited fasciotomy can help some patients but carries a significant risk of complications, including making it worse.',
          'If the driver is tight gastrocnemius, surgical recession of the muscle can help.',
          'Excising a “spur” is usually in vain.',
          'Shockwave and radiofrequency (coblation) are promising but were not yet proved in large rigorous studies (Apley, 2018). The JOSPT sections on shockwave were not read.'
        ], always: true }
      ],
      refs: ['apley10-ch21']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'No post-operative protocol was found in the sources opened.'
        ] }
      ],
      refs: ['apley10-ch21']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'list', items: [
          'Stretch the plantar fascia and the calf. Do this regularly for 8 to 12 weeks (Apley).',
          'Massage the sole with a foot roller, golf ball or frozen bottle.',
          'Review footwear, sports and exercise. Correct the cause, such as a new surface or shoes.',
          'Add resistance exercises for the foot and ankle muscles (JOSPT).',
          'Education: explain the likely course.'
        ], always: true }
      ],
      refs: ['jospt-heel-pain-2023', 'apley10-ch21']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'list', items: [
          'Plantar fascia rupture after steroid injection: it may ease the pain at once but leaves a painful flat foot and weaker sport function.',
          'Surgery: worsening of the condition.',
          'Missed diagnosis: inflammatory arthritis, neuropathy, stress fracture.'
        ] }
      ],
      refs: ['apley10-ch21']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'JOSPT. Heel Pain: Plantar Fasciitis, Revision 2023 (APTA Academy of Orthopaedic Physical Therapy). Physical therapy guideline.',
          'No AAOS or orthopaedic society guideline was opened.'
        ] },
        { t: 'link', to: '/topic/hallux-valgus', label: 'Hallux valgus', sub: 'Another common foot problem', always: true }
      ],
      refs: ['jospt-heel-pain-2023']
    },
    { kind: 'references', quick: [] }
  ]
};
