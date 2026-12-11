import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const septicArthritis: Topic = {
  id: 'septic-arthritis-osteomyelitis',
  title: 'Septic Arthritis and Acute Osteomyelitis (Child and Adult)',
  area: 'trauma',
  category: 'paeds-trauma',
  region: 'Paediatric',
  crumb: 'Trauma / Paediatric',
  summary: 'Hot, painful, non-weight-bearing joint or limb: aspirate, start antibiotics, drain',
  aliases: ['septic arthritis', 'septic hip', 'pyogenic arthritis', 'osteomyelitis', 'bone infection', 'joint infection', 'Brodie abscess', 'hot joint', 'irritable hip', 'transient synovitis', 'Kocher criteria', 'pseudoparalysis', 'child will not walk', 'joint aspiration'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'BOAST 2022 (children) and BOAST 2025 (soft tissue infections) were read through a web summary tool from the BOA web pages. The linked PDFs were not opened. BOAST states no evidence grades, so none are shown. The adult native-joint statement only refers to the periprosthetic joint infection BOAST (October 2023), which was not opened.',
    'Empirical antibiotic choices (flucloxacillin, fusidic acid, cefotaxime and so on) are as written in Apley and reflect UK practice. No doses are given here. Use your hospital antibiogram and protocol, and microbiology advice.',
    'Durations differ between sources: Apley says IV for 4–7 days then oral for 3 weeks for septic arthritis; osteomyelitis IV until improving (usually 2–4 weeks) then oral for 3–6 weeks. ICMR STW says IV for two weeks then oral for four weeks for septic arthritis. Both are shown.',
    'The Kocher criteria calculator (separate tool) uses original derivation probabilities, lower in later validation studies.',
    'No BSAC, NICE or BOAST guideline on bone and joint infection was opened.',
    'Neonatal and sickle-cell specifics are one-line statements from Apley only.'
  ],
  updated: '2026-12-11',
  badges: ['BOAST 2022', 'ICMR STW 2022', 'Apley 10e'],
  quickCard: {
    basis: 'ICMR Standard Treatment Workflow (India, 2022) · Apley 10e ch. 2 (no UK/US guideline opened)',
    look: [
      'Child will not use a limb or bear weight, with fever and a tender, restricted joint. Infants may only be irritable and not feeding.',
      'Bloods: white count, CRP, ESR and blood culture. Take them before antibiotics. A normal first X-ray does not exclude infection.',
      'Ultrasound shows a joint effusion early. Aspirate: cloudy or purulent fluid, white count over 100,000 per mL with over 90% neutrophils in the ICMR workflow.'
    ],
    act: [
      'Analgesia, immobilise, then aspirate the joint and send Gram stain and culture. Do not wait for results to start antibiotics once samples are taken.',
      'Purulent aspirate, hip involved, or very young infant: surgical drainage and washout (arthrotomy).',
      'IV antibiotics, then oral when improving and CRP is falling. ICMR: IV for 2 weeks, then oral for 4 weeks.',
      'Not improving in 36–48 hours: re-assess, re-culture, image for osteomyelitis or abscess.'
    ],
    flags: [
      'A hot hip in a child is an emergency: delay beyond 4 days raises the risk of joint destruction.',
      'Osteomyelitis and septic arthritis often occur together, especially in infants and at the hip, shoulder and elbow.'
    ],
    numbers: [
      'Kocher criteria (4): not bearing weight, fever, ESR 40 or more, white count over 12. Use the calculator.',
      'Joint fluid white count: under 300 per mL normal; over 50,000 strongly suggests sepsis (Apley).'
    ]
  },
  keyPoints: [
    'Aspirate before antibiotics when you can, but do not delay antibiotics for results.',
    'In infants and at the hip, drain surgically. Delay destroys the joint.',
    'Think of osteomyelitis whenever septic arthritis is found, and the reverse.',
    'Staphylococcus aureus is the most common organism at every age.',
    'Children with a normal early X-ray still can have osteomyelitis: it takes about 10–14 days to show.'
  ],
  refs: ['icmr-stw-2022', 'boast-children-msk-infection-2022', 'boast-soft-tissue-2025', 'apley10-ch2'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'table', head: ['Item', 'Detail'], rows: [
          ['Organism', 'Staphylococcus aureus is the most common at all ages. Haemophilus influenzae in unvaccinated children aged 1–4. Kingella kingae in young children. Gonococcus in sexually active adults.'],
          ['Spread', 'Blood spread from a distant focus (skin, ear, throat), direct spread from an adjacent bone abscess, or direct inoculation (injection, arthroscopy, injury).'],
          ['Infants', 'The growth plate is not a barrier under 6 to 9 months, so metaphyseal infection spreads to the epiphysis and joint. Both infections often coexist.'],
          ['Risk groups', 'Rheumatoid arthritis, steroids and immunosuppression, diabetes, intravenous drug use, sickle cell disease, HIV.']
        ], credit: 'Apley & Solomon 10e, ch. 2.', always: true },
        { t: 'figure', src: 'figures/apley-2-2-osteomyelitis-pathology.webp', caption: 'Acute osteomyelitis: (a) infection in the metaphysis; (b) pus spreads out to form a subperiosteal abscess; (c) dead bone (sequestrum) is encased by new bone (involucrum), which may drain through a sinus.', credit: APLEY('2.2', '34') }
      ],
      refs: ['apley10-ch2']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'hot-joint-pathway', label: 'Hot, painful joint or limb: step-by-step to aspiration and treatment', always: true },
        { t: 'list', items: [
          'Child: refuses to use the limb or bear weight, fever, looks ill, tender joint with all movements restricted. Find the source: boil, septic toe, ear or throat infection.',
          'Infant: may only be irritable, drowsy and feeding poorly, with mild signs. Examine every joint and bone end. Look at the umbilicus and any drip site.',
          'Adult: one superficial joint (knee, wrist, ankle) that is hot, swollen and tender. Ask about injection, drugs and gonococcal risk. In rheumatoid patients on steroids the infection can be silent.'
        ], always: true },
        { t: 'link', to: '/tools/kocher', label: 'Kocher criteria: septic hip in a child', sub: 'Septic arthritis versus transient synovitis', always: true }
      ],
      detailed: [
        { t: 'p', text: 'Differential diagnosis: transient synovitis (child not truly ill), osteomyelitis, cellulitis, psoas abscess, trauma or haemarthrosis, rheumatic fever (pain moves between joints), juvenile arthritis, sickle cell crisis, gout or pseudogout in adults, haemophilic bleed.' }
      ],
      refs: ['apley10-ch2', 'icmr-stw-2022']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'X-ray first. In osteomyelitis it is normal for about the first week. A faint periosteal line appears in the second week; do not wait for it. In septic arthritis look for soft-tissue swelling, a widened joint space and slight subluxation.',
          'Ultrasound: the best test for an effusion, especially the hip. A capsule-to-bone distance over 2 mm indicates fluid. Echo-free fluid favours transient synovitis; echogenic fluid favours sepsis. It also shows a subperiosteal collection but cannot tell blood from pus.',
          'MRI: most sensitive for bone marrow inflammation and for abscesses, and to tell bone from soft-tissue infection.',
          'Isotope bone scan is sensitive but not specific.'
        ], always: true },
        { t: 'figure', src: 'figures/apley-2-3-osteomyelitis-xray.webp', caption: 'Acute osteomyelitis: the first X-ray, 2 days after symptoms, is normal. Metaphyseal mottling and periosteal change appear on the later films.', credit: APLEY('2.3', '36'), always: true },
        { t: 'figure', src: 'figures/apley-2-9-septic-arthritis-xray.webp', caption: 'Septic arthritis: (a) the left hip is subluxated with soft-tissue swelling; (b) untreated, the cartilaginous head is destroyed.', credit: APLEY('2.9', '49') }
      ],
      detailed: [
        { t: 'figure', src: 'figures/apley-2-4-brodie-abscess.webp', caption: 'Subacute osteomyelitis: the classic Brodie abscess is a small walled-off cavity with little periosteal reaction.', credit: APLEY('2.4', '40') }
      ],
      refs: ['apley10-ch2']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Type', 'Typical picture'], rows: [
          ['Acute haematogenous osteomyelitis (child)', 'Pain, fever, refuses to bear weight, metaphyseal tenderness'],
          ['Infant osteomyelitis', 'Mild illness, poor feeding, often with septic arthritis; multiple sites possible'],
          ['Septic arthritis', 'Single hot, tender joint, all movement painful; hip and knee commonest in children'],
          ['Subacute (Brodie abscess)', 'Weeks of pain near a large joint, normal temperature and white count, a lucent cavity on X-ray'],
          ['Adult osteomyelitis', 'Usually after an open injury, operation or spread from an ulcer; haematogenous cases often in the spine'],
          ['Chronic osteomyelitis', 'Sequestrum, involucrum and a draining sinus']
        ], credit: 'Apley & Solomon 10e, ch. 2.', always: true }
      ],
      refs: ['apley10-ch2']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['BOAST: acute musculoskeletal infection in children (2022)', 'Standard'], rows: [
          ['Where to treat', 'At the local hospital if staff are competent. Complex cases go to a specialist centre within 24 hours of referral. All children get inpatient orthopaedic and paediatric care'],
          ['Bloods, in this order', 'FBC, CRP, blood cultures (at least 2 ml), ESR. Plain X-ray of the bone or joint. No single algorithm is fully reliable'],
          ['Second-line imaging', 'MRI preferred, ideally within 48 hours unless a more urgent scan is needed. Ultrasound within the same time'],
          ['Antibiotics', 'Start empirical IV antibiotics at once if high-risk sepsis criteria are met (NICE NG51). In a stable child with surgery planned, antibiotics may wait until deep samples are taken'],
          ['Septic arthritis', 'Surgical drainage as soon as possible, ideally within 24 hours of diagnosis'],
          ['Osteomyelitis, pyomyositis, discitis', 'IV antibiotics first line. Consider surgery if osteomyelitis has an abscess'],
          ['Duration and switch', 'Use trends in temperature, CRP, ESR, white cell count and examination to guide IV duration, oral switch and total course'],
          ['Long courses', 'Consider an early PICC line and outpatient IV antibiotics for children who cannot take oral'],
          ['Follow-up', 'Clinical and X-ray follow-up for at least 12 months']
        ], credit: 'British Orthopaedic Association. BOAST: The Management of Children with Acute Musculoskeletal Infection (May 2022). Summarised. BOAST states no evidence grades.', always: true },
        { t: 'list', items: [
          'Adults, native large-joint infection: BOAST on musculoskeletal soft tissue infections (July 2025) says to treat it by the BOAST for acute periprosthetic joint infection, because cartilage damage is time critical. Send joint fluid for crystal analysis as well as culture.',
          'Necrotising fasciitis: BOAST 2025 says urgent surgery that must not be delayed, immediate broad-spectrum antibiotics, and review within 6 hours.'
        ] },
        { t: 'pathway', id: 'septic-joint-treatment', label: 'Septic joint: antibiotics, drainage and review', always: true },
        { t: 'table', head: ['Step', 'ICMR STW 2022 (India)'], rows: [
          ['Primary care', 'Analgesia, immobilise the part, first dose of IV broad-spectrum antibiotic only if reaching a higher centre will take more than 2 to 3 hours. Refer immediately.'],
          ['Higher centre', 'Aspirate for Gram stain and culture and sensitivity; X-ray and ultrasound; continue IV antibiotic and change by culture.'],
          ['Duration', 'IV antibiotics for 2 weeks, then oral for 4 weeks. Switch to oral when the child improves, CRP and ESR are falling (check every 2 days in hospital) and systemic symptoms have settled.'],
          ['Surgery', 'Arthrotomy with saline lavage, with or without suction drainage. If surgery is not possible, repeated aspiration and lavage, preferably ultrasound-guided.'],
          ['No response', 'Re-assess clinically and with imaging. Wrong organism: stop antibiotics and re-culture. Look for another focus or osteomyelitis (MRI). Consider atypical infection.']
        ], credit: 'ICMR/DHR Standard Treatment Workflows of India, 2022, Vol. III (septic arthritis). The workflow names no specific antibiotics or doses.', always: true }
      ],
      refs: ['icmr-stw-2022']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'table', head: ['Situation', 'Plan (Apley)'], rows: [
          ['Hip involved, very young infant, or thick pus', 'Open drainage and washout under anaesthesia, small catheter and suction–irrigation for 2–3 days'],
          ['Knee', 'Arthroscopic debridement and irrigation can be equally effective'],
          ['Older child, early (under 3 days), joint other than the hip', 'Repeated closed aspiration may work; open drainage if no improvement within 48 hours'],
          ['Osteomyelitis', 'Drainage if no improvement within 36 hours, signs of deep pus (swelling, fluctuation) or pus on aspiration. If there is no abscess, a few drill holes are acceptable but widespread drilling does harm']
        ], credit: 'Apley & Solomon 10e, ch. 2.', always: true },
        { t: 'list', items: [
          'Empirical antibiotics (Apley, UK practice): under 6 months, flucloxacillin plus a third-generation cephalosporin; 6 months to puberty, similar, with cover for Haemophilus if unvaccinated; older children and adults, flucloxacillin and fusidic acid. Add Gram-negative cover if indicated. Sickle cell disease: Salmonella is common. If MRSA is likely, vancomycin or teicoplanin. Follow local policy.'
        ], always: true }
      ],
      refs: ['apley10-ch2']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Rest and splint the joint. In hip infection hold it abducted and about 30° flexed on traction to prevent dislocation.',
          'Treat pain regularly and correct dehydration.',
          'Osteomyelitis: if antibiotics start early (within 48 hours of symptoms), drainage is often not needed.'
        ] }
      ],
      refs: ['apley10-ch2']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'list', items: [
          'Once the joint is no longer painful or warm and the cartilage is preserved, start gentle active movement, building up gradually.',
          'Osteomyelitis: walking with crutches once infection settles; full weight-bearing is usually possible at 3 to 4 weeks (Apley).',
          'Follow CRP, ESR and white count. Stop antibiotics when they stay normal.'
        ] }
      ],
      refs: ['apley10-ch2', 'icmr-stw-2022']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Problem', 'Note'], rows: [
          ['Joint damage', 'Cartilage loss, ankylosis or destruction of the head. Highest risk in infants under 6 months and when treatment is delayed beyond 4 days.'],
          ['Hip subluxation or dislocation', 'Prevent with traction and positioning'],
          ['Growth disturbance', 'Physis or epiphysis damage, shortening or deformity'],
          ['Spread', 'Other bones and joints, multifocal infection; examine the whole child repeatedly'],
          ['Chronic osteomyelitis', 'Sequestrum and draining sinus after late or inadequate treatment'],
          ['Pathological fracture', 'Uncommon; if treatment is delayed']
        ], credit: 'Apley & Solomon 10e, ch. 2; ICMR STW 2022.', always: true }
      ],
      refs: ['apley10-ch2', 'icmr-stw-2022']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'ICMR/DHR Standard Treatment Workflows of India, 2022: septic (pyogenic) arthritis. See the Guidelines library.',
          'No BSAC, NICE or BOAST bone and joint infection guideline was opened.'
        ] }
      ],
      refs: ['icmr-stw-2022']
    },
    { kind: 'references', quick: [] }
  ]
};
