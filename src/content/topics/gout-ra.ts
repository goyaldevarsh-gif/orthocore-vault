import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const goutRa: Topic = {
  id: 'gout-ra',
  title: 'Gout and Rheumatoid Arthritis: Orthopaedic Basics',
  area: 'cold',
  category: 'foot-ankle',
  region: 'Foot & Ankle',
  crumb: 'Cold Orthopaedics / Foot & Ankle',
  summary: 'Hot joint: gout or sepsis. Gout flare and urate-lowering basics. Rheumatoid hand and neck signs, and anti-rheumatic drugs around joint replacement',
  aliases: ['gout', 'podagra', 'tophi', 'urate crystals', 'uric acid', 'allopurinol', 'colchicine', 'pseudogout', 'CPPD', 'rheumatoid arthritis', 'RA', 'rheumatoid hand', 'ulnar deviation', 'atlantoaxial subluxation', 'methotrexate before surgery', 'biologics before surgery', 'TNF inhibitor surgery', 'DMARD perioperative', 'ACR gout guideline', 'ACR AAHKS perioperative'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Gout recommendations and their strength and certainty come from the 2020 American College of Rheumatology gout guideline (FitzGerald et al., Arthritis Care Res 2020;72:744–760). A PMC copy was read through a web summary tool. The last 20,000 characters of the page and the lifestyle and other-drug recommendations were not read. A 2021 erratum exists for the carbonated drink statement (not used here).',
    'RA perioperative recommendations come from the 2022 ACR/AAHKS guideline (Goodman et al., J Arthroplasty 2022;37:1676–1683). A summary of it was read through a web tool. The drug-by-drug timing table (when to schedule surgery after each biologic dose) was not read in full, so no timings are given. Check the guideline table before scheduling.',
    'Rheumatoid arthritis medical treatment is only given in outline from Apley 10e chapter 3. No ACR or EULAR RA treatment guideline was read in full (the EULAR 2022 abstract page could not be read). No drug doses for RA are given.',
    'Apley gives gout flare drug doses and a colchicine regimen. They are not used here because they differ from the ACR guideline. Only ACR starting doses for urate-lowering drugs are shown.',
    'Gout in the foot (podagra and tophi) is partly covered by Apley chapter 21 (not read for this topic). The 2016 EULAR gout recommendations and the 2020 ACR/EULAR classification criteria were not opened.',
    'No AAOS, BOA, IOA, JBJS or other orthopaedic society source was opened for this topic.'
  ],
  updated: '2026-12-11',
  badges: ['ACR 2020', 'ACR/AAHKS 2022', 'Apley 10e'],
  quickCard: {
    basis: '2020 ACR gout guideline, 2022 ACR/AAHKS perioperative antirheumatic guideline, and Apley and Solomon 10e, chapters 3 and 4',
    look: [
      'Acute gout: night-time onset, red, hot, very painful joint, often the big toe (70%). Fever is possible. It settles in 5 to 7 days (Apley).',
      'Septic arthritis is the key alternative. Aspirate urgently and send crystals, Gram stain and culture, even if crystals are seen.',
      'RA: symmetrical swelling of finger knuckles (MCP, PIP) and wrists, morning stiffness over 30 minutes. About a third have neck pain.'
    ],
    act: [
      'Gout flare: colchicine (low dose), NSAIDs or glucocorticoids first line (ACR, strong, high certainty).',
      'Start urate-lowering treatment for tophi, X-ray damage or 2 or more flares a year (ACR, strong). Allopurinol is first choice. Aim for urate under 6 mg/dL.',
      'Give flare prophylaxis for 3 to 6 months when starting urate-lowering treatment (ACR, strong).',
      'Before joint replacement in RA: continue methotrexate, leflunomide, hydroxychloroquine and sulfasalazine. Hold biologics until the next dose is due. Hold JAK inhibitors 3 days. (ACR/AAHKS, conditional, low evidence).',
      'Continue the daily steroid dose. No stress doses (ACR/AAHKS, conditional, low evidence).'
    ],
    flags: [
      'RA neck: atlantoaxial instability. Weak legs and upper motor neuron signs mean cord compression.',
      'Cellulitis that does not respond to antibiotics may be gout.'
    ],
    numbers: [
      'Hyperuricaemia: over 420 µmol/L in men, over 360 µmol/L in women (Apley).'
    ]
  },
  keyPoints: [
    'A hot swollen joint: aspirate. Crystals do not rule out infection.',
    'Gout flare: colchicine (low dose), NSAID or steroid. Start urate-lowering therapy for tophi, X-ray damage or frequent flares.',
    'RA affects the knuckles and wrists first, and the neck in a third.',
    'Around joint replacement, continue conventional DMARDs and plan surgery at the end of the biologic dosing interval.'
  ],
  refs: ['acr-gout-2020', 'acr-aahks-periop-2022', 'apley10-ch3-4'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'Gout: monosodium urate crystals in joints and soft tissue because of high blood urate. 95% of cases come from the kidney under-excreting urate (Apley).',
          'Risk factors: family history, alcohol, kidney disease, obesity, diuretics. It peaks in the fifth decade in men. Older women on diuretics are the second group.',
          'Most people with high urate never get gout. Gout before adulthood in men, or before menopause in women, is rare and may be an inherited disorder.',
          'Rheumatoid arthritis (RA): the commonest chronic inflammatory joint disease. Symmetrical polyarthritis with tendon sheath inflammation, morning stiffness, raised ESR and autoantibodies (rheumatoid factor, anti-CCP). It is a systemic disease: heart disease and osteoporosis are common.',
          'RA affects 1 to 2% of people. Women are affected three times more often than men (Apley).',
          'Poor prognosis: female, many joints, high ESR and CRP, positive RF and anti-CCP, younger, high BMI, smoking, erosions at diagnosis (Apley).'
        ], always: true }
      ],
      refs: ['apley10-ch3-4']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'gout-ra-pathway', label: 'Hot swollen joint: gout, sepsis or other', always: true },
        { t: 'steps', items: [
          { title: 'Gout: history', text: 'Attacks often start at night. Within hours the joint is red, hot, swollen and extremely painful. The patient may not bear the touch of bedclothes. Skin may peel as it settles. Elderly patients may present with leg cellulitis.' },
          { title: 'Gout: tests', text: 'Blood urate can be normal during an attack. Repeat it after a few weeks. X-rays are normal or show swelling in the acute attack. In chronic gout, “punched-out” erosions with overhanging edges lie away from the joint margin.' },
          { title: 'Joint aspiration', text: 'Needle-shaped, strongly negatively birefringent crystals under polarised light prove gout. No crystals does not rule it out. Also look for calcium pyrophosphate crystals, and always send Gram stain and culture to exclude infection at the same time.' },
          { title: 'RA: examine', text: 'Symmetrical tender swelling of the MCP and PIP joints and wrists. Tendon sheath thickening and crepitus over the wrist or palm on finger movement. In later disease: ulnar deviation of the fingers, radial and volar displacement of the wrists, valgus knees, valgus feet, clawed toes. Nodules are found in about 25% (pathognomonic).' },
          { title: 'RA: do not miss', text: 'Neck: about a third have pain and stiffness. Flexion and extension views often show atlantoaxial or mid-cervical subluxation, usually with few symptoms. Weakness and upper motor neuron signs in the legs suggest cord compression.' }
        ], always: true },
        { t: 'figure', src: 'figures/apley-3-5-ra-ddx-fingers.webp', caption: 'Painful swollen fingers: proximal joints in rheumatoid arthritis (a), distal joints in Heberden osteoarthritis (b), asymmetrical nodular swellings in gouty tophi (c).', credit: APLEY('3.5', '70'), always: true }
      ],
      refs: ['apley10-ch3-4']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Gout: normal or soft-tissue swelling in the acute attack. Chronic gout shows large erosions away from the joint margin (“punched out”, rounded or oval, overhanging edge).',
          'RA: early on, soft-tissue swelling and bone thinning near the joints. Later, marginal erosions and joint space narrowing, especially in the proximal joints of the hands and feet. Most patients have erosions within 2 years.',
          'Ultrasound and MRI show soft-tissue changes earlier than X-rays (Apley).',
          'Cervical spine in RA: flexion and extension views for atlantoaxial and mid-cervical subluxation.'
        ], always: true },
        { t: 'figure', src: 'figures/apley-4-3-chronic-gout.webp', caption: 'Chronic gout of both feet: large periarticular erosions from urate tophi.', credit: APLEY('4.3', '85'), always: true },
        { t: 'figure', src: 'figures/apley-4-4-urate-crystals.webp', caption: 'Urate crystals: slender needles (a); under compensated polarised light they are strongly negatively birefringent (b).', credit: APLEY('4.4', '85'), always: true }
      ],
      refs: ['apley10-ch3-4']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['', 'Gout', 'Septic arthritis'], rows: [
          ['Monoarticular', 'Yes', 'Yes'],
          ['Polyarticular', '++', '+'],
          ['Fever', '++', '+++'],
          ['Onset of inflammation', 'Typically hours, especially at night', 'Typically 1 to 2 days'],
          ['Settles without treatment', 'Yes, in 7 to 14 days', 'No: needs IV antibiotics'],
          ['Risk factors', 'Renal insufficiency, obesity, hypertension, medicines (diuretics, aspirin, ciclosporin)', 'Immunocompromise, IV drug use, prosthetic joint'],
          ['ESR, CRP raised', 'Yes', 'Yes'],
          ['Synovial fluid white cells', '2,000 to 100,000, occasionally higher', '50,000 typical, often 100,000'],
          ['Synovial fluid microscopy', 'Needle-shaped negatively birefringent urate crystals', 'Organism (occasionally negative)'],
          ['Serum urate', 'High (can be normal in an attack)', 'Not helpful']
        ], credit: 'Apley 10e, Table 4.1, p. 85 (differential diagnosis of gout and septic arthritis).', always: true },
        { t: 'p', text: 'Polyarticular gout of the hands can look like rheumatoid arthritis. Gout and RA seldom occur together. Tophi and rheumatoid nodules look alike, especially at the elbow (Apley).' }
      ],
      refs: ['apley10-ch3-4']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Gout (ACR 2020)', 'Strength / certainty'], rows: [
          ['Flare: oral colchicine, NSAIDs or glucocorticoids first line, rather than IL-1 inhibitors or ACTH', 'Strong / high'],
          ['Colchicine: use low dose rather than high dose', 'Strong / high'],
          ['Cannot take oral drugs: IM, IV or intra-articular glucocorticoid', 'Strong / high'],
          ['IL-1 inhibitor if other anti-inflammatories fail or are not tolerated', 'Conditional / moderate'],
          ['Ice as an extra', 'Conditional / low'],
          ['Start urate-lowering therapy for subcutaneous tophi', 'Strong / high'],
          ['Start for radiographic gout damage', 'Strong / moderate'],
          ['Start for frequent flares (2 or more a year)', 'Strong / high'],
          ['Infrequent flares but more than one before', 'Conditional / moderate'],
          ['Do not start after a first flare, unless kidney disease stage 3 or worse, urate over 9 mg/dL or kidney stones', 'Conditional against / moderate'],
          ['Do not treat asymptomatic high urate', 'Conditional against / high'],
          ['Allopurinol is first choice, including in kidney disease stage 3 or worse', 'Strong / moderate'],
          ['Start allopurinol at 100 mg a day or less (lower in kidney disease), or febuxostat 40 mg or less, then increase', 'Strong / moderate'],
          ['Treat to target: serum urate under 6 mg/dL', 'Strong / moderate for titration, high for target'],
          ['Anti-inflammatory prophylaxis when starting urate-lowering therapy, 3 to 6 months', 'Strong / moderate'],
          ['Continue urate-lowering therapy indefinitely', 'Conditional / very low'],
          ['Do not use pegloticase first line', 'Strong against / moderate']
        ], credit: 'FitzGerald JD et al. 2020 American College of Rheumatology Guideline for the Management of Gout. Arthritis Care Res 2020;72:744–760. Selected recommendations, summarised.', always: true },
        { t: 'table', head: ['Perioperative (ACR/AAHKS 2022, RA, elective hip or knee replacement)', 'Strength / evidence'], rows: [
          ['Methotrexate, leflunomide, hydroxychloroquine, sulfasalazine: continue usual dose through surgery. Those with severe or repeated infections or a past prosthetic joint infection may hold them', 'Conditional / low to moderate'],
          ['TNF inhibitors, abatacept, tocilizumab, rituximab and other biologics: hold. Plan surgery after the next dose is due', 'Conditional / low'],
          ['JAK inhibitors: hold at least 3 days before surgery (this considers infection risk only, not heart or clot risk)', 'Conditional / low'],
          ['Glucocorticoids: continue the current daily dose. No stress dose. Exceptions: juvenile arthritis, primary adrenal insufficiency, primary hypothalamic disease', 'Conditional / low'],
          ['Restart held drugs when the wound has healed, sutures or staples are out, and there is no swelling, redness, drainage or infection. Usually about 14 days after surgery', 'Conditional / low']
        ], credit: 'Goodman SM et al. 2022 ACR/AAHKS Guideline for the Perioperative Management of Antirheumatic Medication in Patients With Rheumatic Diseases Undergoing Elective THA or TKA. J Arthroplasty 2022;37:1676–1683. No strong recommendations were made. Summarised.', always: true },
        { t: 'warn', text: 'Flares are common after surgery in RA (over 60% in the guideline). Follow the patient closely. Check the guideline table for the exact timing of each biologic.', always: true },
        { t: 'list', items: [
          'RA treatment in outline (Apley): control inflammation fast. Start disease-modifying drugs (DMARDs) early, with methotrexate first choice. If DMARDs fail, move quickly to biologics. A team approach helps: rheumatologist, surgeon, physiotherapist, occupational therapist.',
          'RA surgery: first soft-tissue procedures (synovectomy, tendon repair, stabilisation), later arthrodesis, osteotomy or replacement for severe destruction and fixed deformity. Patients with quiet disease and a limited life may be better served by aids and home changes than by major surgery (Apley).',
          'Joint injection with steroid is not clearly harmful if used sparingly and with full infection precautions (Apley).'
        ] }
      ],
      refs: ['acr-gout-2020', 'acr-aahks-periop-2022', 'apley10-ch3-4']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Chronic tophaceous gout: bone lesions may need local curettage (Apley, foot chapter).',
          'Rheumatoid trigger finger: preserve the fibrous pulley. Damage favours ulnar deviation (see the trigger finger topic).',
          'Spinal cord compression in RA from atlantoaxial instability: immobilise the neck and fuse early (Apley).',
          'Operative steps for rheumatoid hand, foot or joint replacement were not covered. See the relevant joint topic.'
        ], always: true },
        { t: 'link', to: '/topic/trigger-finger-de-quervain', label: 'Trigger finger and de Quervain', sub: 'Rheumatoid tendon nodules and release', always: true },
        { t: 'link', to: '/topic/hip-osteoarthritis-tha', label: 'Hip replacement', sub: 'Planning surgery in rheumatoid patients', always: true }
      ],
      refs: ['apley10-ch3-4']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'p', text: 'After joint replacement in RA, restart held antirheumatic drugs when the wound is healed and there is no sign of infection, usually about 14 days (ACR/AAHKS, conditional, low evidence). Keep watching for flares.' }
      ],
      refs: ['acr-aahks-periop-2022']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'Apley notes that long rest and immobility weaken muscles in RA and worsen the outlook. Some splinting helps at any stage. Muscle wasting and weakness make rehabilitation after surgery harder: warn the surgical team. No specific protocol was found.' }
      ],
      refs: ['apley10-ch3-4']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'list', items: [
          'RA: fixed deformities, muscle weakness, joint capsule rupture, infection (higher with steroids), cord compression from atlantoaxial instability, vasculitis, amyloidosis (rare).',
          'Sudden worsening of one joint in RA: think septic arthritis and aspirate (Apley).',
          'Gout: chronic tophaceous disease with erosions, tendon and joint damage; failed or slow urate-lowering therapy.',
          'Drug problems: colchicine gives diarrhoea and nausea (Apley). NSAIDs are unsuitable in kidney disease, heart failure, ulcer disease or on anticoagulants (Apley).'
        ] }
      ],
      refs: ['apley10-ch3-4']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'Main sources: 2020 ACR gout guideline, 2022 ACR/AAHKS perioperative antirheumatic guideline, Apley 10e chapters 3 and 4. EULAR gout and RA recommendations and any AAOS, BOA or IOA source were not opened.' },
        { t: 'link', to: '/topic/septic-arthritis-osteomyelitis', label: 'Septic arthritis and osteomyelitis', sub: 'The urgent alternative to gout', always: true }
      ],
      refs: ['acr-gout-2020', 'acr-aahks-periop-2022']
    },
    { kind: 'references', quick: [] }
  ]
};
