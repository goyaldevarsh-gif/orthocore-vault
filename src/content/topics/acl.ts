import type { Topic } from '../types';

export const acl: Topic = {
  id: 'acl-injury',
  title: 'ACL Injury',
  area: 'cold',
  category: 'sports',
  region: 'Knee',
  crumb: 'Cold Orthopaedics / Knee / Sports',
  summary: 'Clinical pathway · Evidence · Rehabilitation',
  aliases: ['anterior cruciate ligament', 'ACL tear', 'ACL reconstruction', 'ACLR', 'pivot shift', 'Lachman', 'LET', 'ALL'],
  status: 'full',
  review: { status: 'draft' },
  updated: '2026-12-10',
  badges: ['Clinical pathway', 'Evidence-linked'],
  quickCard: {
    basis: 'AAOS ACL guideline 2022 · Panther consensus 2020 · KANON trial 2010 · STABILITY trial 2020 · Apley 10e',
    look: [
      "Non-contact twisting or landing injury, a pop, haemarthrosis within hours. Lachman is the most useful acute test (compare sides); pivot shift is specific but often needs anaesthesia. Examine collaterals, posterior cruciate ligament (PCL), posterolateral corner, menisci.",
      "X-ray for fracture, Segond fracture, tibial spine avulsion; MRI confirms the tear and shows menisci, cartilage and the lateral femoral condyle/posterolateral tibia bone bruise."
    ],
    act: [
      "Operative and non-operative care are both acceptable: decide with the patient. Pivoting athletes: reconstruction preferred. Persistent instability despite rehabilitation: reconstruct.",
      "Reconstruct rather than repair; autograft over allograft; single- or double-bundle gives similar outcomes. Repair the meniscus where possible.",
      "After surgery: full extension first, quadriceps from day 1, no routine functional brace. Return to pivoting sport not before 9–12 months."
    ],
    flags: [
      "Locked knee (cannot fully extend): displaced bucket-handle meniscal tear, urgent MRI and surgical review.",
      "Fever and effusion days to weeks after surgery: septic arthritis, urgent washout."
    ],
    numbers: [
      "Lachman grades: 1 about 3–5 mm, 2 about 6–10 mm, 3 over 10 mm.",
      "STABILITY (age 25 or under, hamstring graft): adding LET cut graft rupture from 11% to 4% at 2 years. KANON: only 23 of 59 delayed-group patients needed surgery."
    ]
  },
  keyPoints: [
    'Twisting injury + "pop" + swelling within hours = ACL until proven otherwise.',
    'Both rehabilitation-first and reconstruction are acceptable; decide with the patient (Panther consensus).',
    'If surgery is chosen for an isolated tear, earlier reconstruction is preferred (AAOS, strong).',
    'Reconstruct, do not repair; favour autograft, especially in the young and active (AAOS, strong).',
    'Protect the menisci: repairable meniscal tear tips the balance to early surgery.'
  ],
  refs: ['aaos-acl-2022', 'panther-acl-2020', 'kanon-2010', 'stability-2020', 'apley10-knee', 'khanna-mri'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'figure', src: 'figures/apley-31-2-cruciate-bundles.webp', caption: 'ACL bundles: the anteromedial (AM) bundle is taut in 90° of flexion; the posterolateral (PL) bundle tightens in extension.', credit: 'Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure 31.2(a), p. 914.' },
        { t: 'table', head: ['Feature', 'Key fact'],
          rows: [
            ['Course', 'Lateral femoral condyle (medial wall, posterior) to anterior tibial plateau between the spines'],
            ['Bundles', 'Anteromedial (AM) taut in flexion; posterolateral (PL) taut near extension'],
            ['Function', 'Primary restraint to anterior tibial translation; secondary restraint to rotation (pivot)'],
            ['Healing', 'Rarely heals: synovial fluid prevents a stable clot']
          ],
          credit: 'Source: Apley & Solomon 10e, ch. 31.' },
        { t: 'why', text: 'Because the ACL controls rotation as well as translation, a knee can feel fine walking yet give way on cutting or pivoting. Each giving-way episode risks the menisci and cartilage. That is the reason activity level, not the MRI alone, drives the decision.' }
      ],
      detailed: [
        { t: 'p', text: 'The ACL is intra-articular but extrasynovial. Its blood supply comes mainly from the middle genicular artery, which is why the torn ends retract and do not reunite. Tibial slope matters: a steeper posterior tibial slope increases anterior shear on the ACL (and on a graft) and is a recognised risk factor for injury and for graft failure.' },
        { t: 'why', text: 'Graft choice follows biomechanics: bone-tendon-bone heals bone-to-bone in the tunnels (strong early fixation, lower failure), hamstring heals tendon-to-bone (less anterior knee and kneeling pain). Adding a lateral extra-articular tenodesis controls the rotational (pivot) component that an intra-articular graft alone may not.' }
      ],
      refs: ['apley10-knee']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'list', items: [
          'Non-contact twisting or landing injury on a slightly flexed knee; felt or heard a "pop".',
          'Haemarthrosis: swelling within hours.',
          'Lachman test: most useful in the acute knee (compare sides, note end-point).',
          'Anterior drawer: less reliable acutely (hamstring guarding).',
          'Pivot shift: specific for rotational instability; often only possible under anaesthesia.',
          'Always examine collaterals, PCL, posterolateral corner, menisci and neurovascular status.'
        ] },
        { t: 'figure', src: 'figures/apley-31-4c-lachman.webp', caption: 'Lachman test: knee in about 15–20° of flexion, one hand stabilises the femur, the other draws the tibia forwards. More sensitive than the drawer test.', credit: 'Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure 31.4(c), p. 915.' },
        { t: 'rec', org: 'AAOS', strength: 'Strong', ref: 'aaos-acl-2022', text: 'Take a relevant history and perform a focused lower-limb musculoskeletal examination when assessing for ACL injury.' },
        { t: 'rec', org: 'AAOS', strength: 'Consensus', ref: 'aaos-acl-2022', text: 'Aspiration may be considered for a painful, tense effusion after knee injury.' },
        { t: 'warn', always: true, text: 'A knee that is locked (cannot fully extend) suggests a displaced bucket-handle meniscal tear: needs urgent MRI and surgical review.' }
      ],
      refs: ['aaos-acl-2022', 'apley10-knee']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'X-ray (AP, lateral): exclude fracture; look for Segond fracture (lateral tibial rim avulsion) and tibial spine avulsion.',
          'MRI: confirms the tear and shows menisci, cartilage, collaterals and bone bruises.'
        ] },
        { t: 'table', caption: 'MRI signs of ACL tear', head: ['Primary', 'Secondary'],
          rows: [
            ['Non-visualised or discontinuous ligament', 'Bone bruise: lateral femoral condyle + posterolateral tibia'],
            ['Abnormal high T2 signal', 'Deep lateral femoral notch'],
            ['Abnormal course / angle (flat ACL)', 'Anterior tibial translation >5 mm; buckled PCL'],
            ['', 'Segond fracture; meniscal tears']
          ],
          credit: 'Adapted from Khanna (ed.), MRI for Orthopaedic Surgeons, Table 8.3.' },
        { t: 'figure', src: 'figures/apley-31-7b-acl-tear-mri.webp', caption: 'Sagittal MRI: intra-substance ACL tear with a large joint effusion.', credit: 'Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure 31.7(b), p. 916.' }
      ],
      detailed: [
        { t: 'p', text: 'The "kissing" bone bruise pattern (lateral femoral condyle and posterolateral tibial plateau) reflects the pivot-shift event at the moment of injury. In skeletally immature patients the ACL may avulse the tibial spine instead of tearing: CT shows fragment displacement better than X-ray because the cartilage cap is radiolucent.' }
      ],
      refs: ['khanna-mri', 'apley10-knee']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Type', 'Description'],
          rows: [
            ['Complete tear', 'Ligament discontinuous; usually functionally incompetent'],
            ['Partial tear', 'One bundle or partial thickness; stability depends on the remaining fibres'],
            ['Bony avulsion', 'Tibial spine avulsion, typical in adolescents; displaced = fix'],
            ['Isolated vs combined', 'Combined with meniscus, medial collateral ligament (MCL), posterior ligamentous complex (PLC) or multiligament injury']
          ] },
        { t: 'p', text: 'Clinical laxity is often graded by side-to-side Lachman translation (grade 1 ≈ 3–5 mm, 2 ≈ 6–10 mm, 3 >10 mm). Combined and multiligament injuries change the plan more than any grade.' }
      ],
      refs: ['apley10-knee']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'pathway', id: 'acl-decision', label: 'Open the ACL treatment pathway' },
        { t: 'rec', org: 'Panther consensus', strength: 'Expert consensus', ref: 'panther-acl-2020', text: 'Operative and non-operative treatment are both acceptable; choose together with the patient based on goals and expectations.' },
        { t: 'rec', org: 'Panther consensus', strength: 'Expert consensus', ref: 'panther-acl-2020', text: 'Jumping, cutting and pivoting athletes: reconstruction is preferred for medium- to long-term participation.' },
        { t: 'rec', org: 'Panther consensus', strength: 'Expert consensus', ref: 'panther-acl-2020', text: 'Repairable meniscal tear or multiligament injury favours early anatomic reconstruction with repair of the other structures.' },
        { t: 'rec', org: 'AAOS', strength: 'Strong', ref: 'aaos-acl-2022', text: 'When surgery is indicated for an acute isolated tear, early reconstruction is preferred.' }
      ],
      detailed: [
        { t: 'rec', org: 'Panther consensus', strength: 'Expert consensus', ref: 'panther-acl-2020', text: 'Persistent instability during the desired activity despite good rehabilitation is an indication for reconstruction; pre-operative rehabilitation is recommended.' },
        { t: 'p', text: 'KANON (121 young active adults) found no difference at 2 years between early reconstruction and structured rehabilitation with optional delayed reconstruction; only 23 of 59 in the delayed group went on to surgery. It supports offering rehab-first to suitable patients, not withholding surgery from pivoting athletes.' },
        { t: 'rec', org: 'AAOS', strength: 'Limited', ref: 'aaos-acl-2022', text: 'Reconstruction may lower the future risk of meniscal pathology or procedures.' }
      ],
      refs: ['panther-acl-2020', 'aaos-acl-2022', 'kanon-2010']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'rec', org: 'AAOS', strength: 'Strong', ref: 'aaos-acl-2022', text: 'Reconstruct rather than repair surgically indicated ACL tears (lower revision risk).' },
        { t: 'rec', org: 'AAOS', strength: 'Strong', ref: 'aaos-acl-2022', text: 'Favour autograft over allograft, especially in young and active patients.' },
        { t: 'rec', org: 'AAOS', strength: 'Moderate', ref: 'aaos-acl-2022', text: 'Bone-patellar tendon-bone autograft may lower graft failure and infection; hamstring autograft may lower anterior and kneeling pain.' },
        { t: 'rec', org: 'AAOS', strength: 'Strong', ref: 'aaos-acl-2022', text: 'Single- or double-bundle: outcomes are similar.' },
        { t: 'rec', org: 'AAOS', strength: 'Moderate', ref: 'aaos-acl-2022', text: 'LET or ALL reconstruction can be added to hamstring autograft in selected patients to reduce graft failure.' },
        { t: 'rec', org: 'AAOS', strength: 'Limited', ref: 'aaos-acl-2022', text: 'Preserve the meniscus: repair tears where possible at the time of reconstruction.' }
      ],
      detailed: [
        { t: 'steps', items: [
          { title: 'Examination under anaesthesia', text: 'Lachman, pivot shift, collaterals and posterolateral corner before inflating the tourniquet.' },
          { title: 'Graft harvest', text: 'Hamstring (semitendinosus ± gracilis), bone–patellar tendon–bone (BPTB) or quadriceps tendon; aim for adequate diameter.' },
          { title: 'Diagnostic arthroscopy', text: 'Treat meniscal and chondral lesions; repair menisci where possible.' },
          { title: 'Anatomic tunnels', text: 'Femoral and tibial tunnels within the native footprints; avoid a vertical, high femoral tunnel.' },
          { title: 'Pass, tension, fix', text: 'Cycle the knee, fix the graft (interference screw, suspensory device); check for notch impingement in extension.' }
        ] },
        { t: 'figure', src: 'figures/hughes-2019-acl-anatomic-tunnels.webp', caption: 'Anatomic ACL reconstruction, left knee. A: about 3–4 mm of posterior wall left after reaming the femoral tunnel. B: femoral tunnel in its anatomic position within the footprint (anteromedial portal view). C: tibial aimer tip centred in the tibial footprint (anterolateral portal view). D: final reconstruction.', credit: 'Courtesy: Hughes JD, Rauer T, Gibbs CM, Musahl V. Diagnosis and treatment of rotatory knee instability. J Exp Orthop. 2019;6. Figure 5. doi:10.1186/s40634-019-0217-1. CC BY 4.0, resized.' },
        { t: 'p', text: 'STABILITY (high-risk patients aged 25 or under, hamstring graft): adding LET reduced graft rupture from 11% to 4% at 2 years (NNT ≈ 14).' }
      ],
      refs: ['aaos-acl-2022', 'stability-2020', 'apley10-knee']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Early full extension is the first goal; quadriceps activation from day 1.',
          'Weight-bear as tolerated after isolated reconstruction (protocol changes if meniscus repaired).',
          'Cryotherapy and compression for swelling.',
          'VTE prophylaxis per local policy and risk assessment.'
        ] },
        { t: 'rec', org: 'AAOS', strength: 'Limited', ref: 'aaos-acl-2022', text: 'Routine functional bracing after isolated primary reconstruction is not recommended (no clinical benefit).' }
      ],
      refs: ['aaos-acl-2022']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'table', head: ['Phase', 'Goals'],
          rows: [
            ['0–2 weeks', 'Full extension, quads control, swelling down'],
            ['2–12 weeks', 'Normal gait, range of movement (ROM), closed-chain strengthening, balance'],
            ['3–6 months', 'Running, strength symmetry, plyometrics'],
            ['6–9+ months', 'Sport-specific drills, hop testing, return-to-sport decision']
          ],
          credit: 'Typical phases; follow the operating surgeon and physiotherapist protocol.' },
        { t: 'list', items: ['Return to pivoting sport usually not before 9–12 months (Apley 10e).'] },
        { t: 'rec', org: 'AAOS', strength: 'Limited', ref: 'aaos-acl-2022', text: 'Functional tests such as hop tests may be one factor in the return-to-sport decision.' },
        { t: 'rec', org: 'AAOS', strength: 'Moderate', ref: 'aaos-acl-2022', text: 'Neuromuscular injury-prevention training reduces primary ACL injury in high-risk sports.' }
      ],
      refs: ['aaos-acl-2022', 'apley10-knee']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Clue / prevention'],
          rows: [
            ['Loss of extension / arthrofibrosis', 'Prioritise extension early; check for a cyclops lesion'],
            ['Graft failure', 'Tunnel malposition, early return, high slope, young pivoting athlete'],
            ['Donor-site pain', 'Anterior / kneeling pain after BPTB'],
            ['Infection (septic arthritis)', 'Fever, effusion, pain days–weeks post-op: urgent washout'],
            ['Saphenous nerve (infrapatellar branch) numbness', 'Common after hamstring harvest; counsel pre-op'],
            ['Post-traumatic osteoarthritis', 'Occurs after both operative and non-operative care']
          ] }
      ],
      refs: ['apley10-knee', 'panther-acl-2020']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'rec', org: 'AAOS', strength: 'Limited', ref: 'aaos-acl-2022', text: 'Combined ACL + MCL tear: non-operative MCL treatment gives good outcomes; surgical MCL treatment may be considered in selected cases.' },
        { t: 'rec', org: 'AAOS', strength: 'Limited', ref: 'aaos-acl-2022', text: 'Prophylactic knee bracing is not a preferred way to prevent ACL injury.' },
        { t: 'rec', org: 'KANON trial', ref: 'kanon-2010', text: 'Rehab plus optional delayed reconstruction matched early reconstruction at 2 years in young active adults, with fewer operations.' },
        { t: 'rec', org: 'STABILITY trial', ref: 'stability-2020', text: 'Adding LET to hamstring ACL reconstruction in high-risk young patients reduced graft rupture at 2 years.' }
      ],
      refs: ['aaos-acl-2022', 'kanon-2010', 'stability-2020']
    },
    { kind: 'references', quick: [] }
  ]
};
