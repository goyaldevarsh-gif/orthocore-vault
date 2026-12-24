import { APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

const REFS = ['apley10-ch4', 'apley10-ch3'];

export const mbdHotJoint = pack({
  id: 'mbd-hot-joint-guide', title: 'The Hot Swollen Joint: Septic, Crystal or Inflammatory', place: 'mbdJoint', updated: '2026-12-24',
  summary: 'How to tell septic arthritis from gout, pseudogout and rheumatoid flare in a hot swollen joint: what to ask, why to aspirate, the gout versus septic table, and the mimics',
  aliases: ['hot joint', 'acute monoarthritis', 'swollen knee', 'septic arthritis vs gout', 'gout vs septic', 'joint aspiration', 'arthrocentesis', 'synovial fluid', 'crystal arthritis', 'pseudogout', 'inflamed joint', 'monoarthritis', 'cellulitis not responding', 'acute swollen joint'],
  badges: ['Apley ch. 3 and 4', 'Which one, and when'],
  basis: 'Apley & Solomon 10e ch. 4 (Creamer, Kassimos): differential diagnosis of gout, Table 4.1; ch. 3 (Edwards): RA and infection',
  tagline: 'Sepsis is the one you cannot miss. Aspirate the joint, look for crystals, and send a Gram stain and culture even when crystals are seen.',
  stats: [
    ['Septic first', 'Septic arthritis is the most important differential', 'warn', 'Apley ch. 4: for this reason, as well as to find urate crystals, urgent aspiration is generally indicated.'],
    ['Hours vs days', 'Gout builds in hours at night; sepsis over 1 to 2 days', 'info', 'Apley ch. 4, Table 4.1.'],
    ['Both can exist', 'Crystals do not rule out infection', 'op', 'Apley ch. 4: send Gram stain and culture even when urate crystals are seen.']
  ],
  look: [
    ['Note the onset speed, fever, number of joints, and risk factors (kidney disease, diuretics, immune suppression, drug injection, a joint replacement).', 'Apley ch. 4, Table 4.1: risk factors differ for gout and sepsis.'],
    ['Look for a tophus, a rheumatoid nodule or a psoriasis patch.', 'Apley ch. 3 and 4: tophi and rheumatoid nodules look alike at the elbow.']
  ],
  act: [
    ['Aspirate the joint. Look for crystals and send Gram stain and culture.', 'Apley ch. 4: crystal diagnosis is certain only from fluid; co-infection must be excluded.'],
    ['Send ESR and CRP, but remember both are raised in gout and in sepsis.', 'Apley ch. 4, Table 4.1: both YES.']
  ],
  flags: [
    ['Sudden worsening of one joint in a rheumatoid patient, especially on steroids, is septic arthritis until the aspirate says otherwise.', 'Apley ch. 3, Complications: infection.'],
    ['“Cellulitis” that does not respond to antibiotics: think periarticular gout.', 'Apley ch. 4, differential diagnosis.']
  ],
  numbers: ['Gout fluid: 2,000 to 100,000 cells per mm³, occasionally more', 'Septic fluid: about 50,000 typical, often 100,000', 'Gout settles in 7 to 14 days; sepsis does not settle without antibiotics'],
  key: [
    ['A well person with several inflamed joints at once leans towards gout or another crystal disease, away from sepsis.', 'Apley ch. 4, differential diagnosis.'],
    ['Acute CPP arthritis is the commonest cause of acute monoarthritis in the elderly, especially in hospital patients.', 'Apley ch. 4, acute CPP arthritis.'],
    ['A patient with “haemarthrosis” after a fall may also have acute CPP.', 'Apley ch. 4, acute CPP arthritis.']
  ],
  glance: [
    cards('Three big causes', ['Flame', 'Sepsis', 'Fever, 1 to 2 days, needs antibiotics', 'op'], ['Gem', 'Crystals', 'Gout or pseudogout; hours; needle or rhomboid crystals', 'warn'], ['Hand', 'Inflammatory arthritis', 'RA flare, psoriatic, reactive; often several joints', 'info']),
    sequence('Order of work', 'History and risk factors', 'Examine the joint and look for tophi, nodules, skin', 'Aspirate before antibiotics if you can', 'Crystals, Gram stain, culture, cell count', 'Treat for sepsis if in doubt'),
    dodont(['Aspirate a hot joint before starting antibiotics where possible', 'Send crystals and culture together', 'Ask about a joint replacement'], ['Stop at “crystals seen”', 'Trust a normal serum urate to exclude gout', 'Treat “cellulitis” for weeks without thinking of gout'])
  ],
  mistakes: [
    ['Stopping the work-up when crystals are seen', 'Gout or pseudogout and infection can sit in the same joint.', 'Send Gram stain and culture as well (Apley ch. 4).'],
    ['Ruling out gout because the serum uric acid is normal', 'Uric acid may be normal during the acute attack.', 'Diagnose from crystals in the fluid, and repeat the serum level in a few weeks (Apley ch. 4).'],
    ['Calling a swollen hot leg “cellulitis” and escalating antibiotics', 'Periarticular gout can look like cellulitis in the subcutaneous tissues.', 'If it fails to respond, consider gout (Apley ch. 4).']
  ],
  from: 'Apley & Solomon 10e ch. 4, Creamer P, Kassimos D: Differential diagnosis, Table 4.1; ch. 3: infection in rheumatoid arthritis.',
  refs: REFS,
  verify: [
    'Table 4.1 gives gout settling in 7 to 14 days. The text of the same chapter says an attack settles after 5 to 7 days. Both are shown on the gout page.',
    'Apley gives no cell-count threshold that separates infection from crystal disease, and the counts overlap (gout up to 100,000). None is invented here. The decision to treat is clinical.',
    'A general table of normal, inflammatory and septic synovial fluid was not found in the opened chapters, so it is not shown.',
    'Apley ch. 2 (bone and joint infection) is not yet used on a page of this track. For the washout, see the septic joint page in Arthroscopy.'
  ],
  parts: [
    { id: 'which', title: 'Which one, and when', blocks: [
      quickFig('mbd-urate-crystals', 'Urate crystals from joint fluid: slender needles, bright under ordinary light (a) and strongly negatively birefringent in compensated polarised light (b).', APLEY_FIG('4.4', '85')),
      ifthen('Which one, and when', [
        ['Fever, joint hot for 1 to 2 days, immune suppression, drug injection or a prosthesis', 'Treat as septic arthritis until proven otherwise. Aspirate for Gram stain and culture.', 'Apley ch. 4, Table 4.1: no resolution without antibiotics.'],
        ['Onset in hours, often at night, first toe joint, diuretics or kidney disease', 'Gout is likely. Aspirate to find needle crystals, and culture all the same.', 'Apley ch. 4: 70% of acute gout affects the first MTP joint.'],
        ['Elderly, knee or wrist, after surgery, transfusion or illness, or an X-ray with cartilage calcification', 'Acute CPP arthritis. Look for rhomboid crystals that are weakly positively birefringent.', 'Apley ch. 4, acute CPP arthritis.'],
        ['Symmetrical swelling of the finger joints and wrists, stiffness over 30 minutes after waking', 'Think rheumatoid arthritis. See the RA page.', 'Apley ch. 3, clinical features.'],
        ['Red, hot lower leg that is not responding to antibiotics', 'Consider periarticular gout.', 'Apley ch. 4, differential diagnosis.']
      ], 'Our short form of Apley & Solomon 10e ch. 3 and 4.')
    ], more: [
      link('/topic/mbd-gout-guide', 'Gout', 'Treatment, urate targets and surgery'),
      link('/topic/mbd-cppd-bcp-guide', 'Pseudogout and calcium phosphate disease', 'The crystal that looks like gout'),
      link('/topic/mbd-ra-guide', 'Rheumatoid arthritis', 'Recognise, assess and plan')
    ] },
    { id: 'table', title: 'Gout and septic arthritis side by side', blocks: [
      table('Gout versus septic arthritis', ['', 'Gout', 'Septic arthritis'], [
        ['Joints', 'Mono or poly', 'Mono, sometimes poly'],
        ['Fever', '++', '+++'],
        ['Onset', 'Hours, often at night', '1 to 2 days'],
        ['Without treatment', 'Settles in 7 to 14 days', 'No resolution without i.v. antibiotics'],
        ['Risk factors', 'Kidney disease, obesity, high blood pressure, diuretics, aspirin, ciclosporin', 'Immune suppression, drug injection, prosthetic joint'],
        ['ESR, CRP', 'Raised', 'Raised'],
        ['Cells in fluid', '2,000 to 100,000, occasionally more', 'About 50,000, often 100,000'],
        ['Microscopy', 'Needle-shaped negatively birefringent urate crystals', 'Organisms (occasionally negative)'],
        ['Serum uric acid', 'High (can be normal in the attack)', 'Not informative']
      ], 'Our reading of Apley & Solomon 10e ch. 4, Table 4.1, p. 85.')
    ], more: [
      warn('ESR and CRP do not separate the two. Both are raised in each (Apley ch. 4, Table 4.1).')
    ] },
    { id: 'mimics', title: 'Mimics worth knowing', blocks: [
      facts(
        ['Pseudogout can match gout, though it tends to hit larger joints and is equally common in women and men.', 'Apley ch. 4, differential diagnosis.'],
        ['Polyarticular gout of the hand may be taken for RA. Tophi and rheumatoid nodules look alike at the elbow.', 'Apley ch. 4.'],
        ['Acute “inflammatory” OA can present as one hot joint.', 'Apley ch. 4.'],
        ['Pigmented villonodular synovitis rarely causes the acute inflammation of gout.', 'Apley ch. 4.']
      ),
      pearl('Gout and RA are both common, but are rarely seen in the same patient (Apley ch. 3).')
    ], more: [
      facts(
        ['In reactive arthritis, look for urethritis or colitis in the history and conjunctivitis.', 'Apley ch. 3, differential diagnosis.'],
        ['Lyme arthritis, viral arthritis (parvovirus B19) and sarcoid can also cause a symmetrical or large-joint arthritis.', 'Apley ch. 3, differential diagnosis.']
      ),
      link('/topic/scopy-septic-washout-guide', 'Septic joint: arthroscopic washout', 'Once the joint is infected')
    ] }
  ]
});

export const mbdGout = pack({
  id: 'mbd-gout-guide', title: 'Gout: Recognise, Treat and Know When Surgery Helps', place: 'mbdJoint', updated: '2026-12-24',
  summary: 'Gout for the orthopaedic surgeon: attack, tophi, crystal diagnosis, urate targets, acute and long-term drug choices, and the surgical problems of tophaceous gout',
  aliases: ['gout', 'podagra', 'tophi', 'tophaceous gout', 'uric acid', 'serum urate', 'hyperuricaemia', 'urate lowering therapy', 'allopurinol', 'febuxostat', 'colchicine', 'urate crystals', 'negatively birefringent', 'gouty arthropathy', 'punched out erosion', 'ACR EULAR gout criteria'],
  badges: ['Apley ch. 4', 'Tool: gout criteria'],
  basis: 'Apley & Solomon 10e ch. 4 (Creamer, Kassimos); ACR/EULAR 2015 gout classification criteria (Neogi et al.)',
  tagline: 'Gout is certain only when needle crystals are seen in fluid. Treat the attack, then lower the urate below target if it keeps coming back.',
  stats: [
    ['70%', 'Acute gout at the first toe joint (podagra)', 'info', 'Apley ch. 4, clinical features.'],
    ['< 360', 'EULAR target serum urate, μmol/L', 'ok', 'Apley ch. 4, quoting the EULAR guideline.'],
    ['< 300', 'Stricter BSR target, μmol/L', 'ok', 'Apley ch. 4, quoting the BSR guideline.']
  ],
  look: [
    ['A red, hot, very painful joint, often the first toe, starting at night. The patient cannot bear a sheet.', 'Apley ch. 4, clinical features.'],
    ['Tophi at the elbow, hands, ears and toes; punched-out erosions on X-ray with an overhanging edge.', 'Apley ch. 4.']
  ],
  act: [
    ['Aspirate and look for needle crystals that are strongly negatively birefringent. Send culture as well.', 'Apley ch. 4, investigation.'],
    ['Repeat serum urate a few weeks after the attack if it was normal.', 'Apley ch. 4: levels may be normal during the attack.']
  ],
  flags: [
    ['Do not start allopurinol within 4 weeks of an attack and not without cover against flares.', 'Apley ch. 4: starting can trigger a paradoxical flare.'],
    ['Surgery through tophi can delay wound healing.', 'Apley ch. 4, surgery.']
  ],
  numbers: ['Attack settles in about 5 to 7 days', 'Fluid cell count 2,000 or more per mm³', 'Only 50% still on allopurinol at 1 year'],
  key: [
    ['Most people with a high serum urate never get gout, and the level can be normal in the attack.', 'Apley ch. 4: asymptomatic hyperuricaemia is ten times commoner than gout.'],
    ['Radiographs are unhelpful in the acute attack. Erosions come in chronic gout.', 'Apley ch. 4, investigation.'],
    ['Only about 5% of gout patients come to an orthopaedic surgeon: infection, poor hand function or deformity.', 'Apley ch. 4, surgery.']
  ],
  glance: [
    cards('The attack and what follows', ['Flame', 'Acute attack', 'Hot first toe, fever, hours', 'op'], ['Gem', 'Tophi', 'Chalky lumps at elbow, hands, ears', 'warn'], ['Bone', 'Erosions', 'Punched-out, away from the joint margin', 'info']),
    sequence('Gout, step by step', 'Aspirate and confirm crystals', 'Treat the attack early', 'Wait 4 weeks after the attack', 'Start urate lowering with cover', 'Aim for the urate target'),
    dodont(['Check the fluid for infection and other crystals', 'Educate on weight, alcohol and fructose', 'Share the decision on lifelong urate lowering'], ['Rely on one serum urate', 'Start allopurinol in the middle of an attack', 'Operate through tophi without planning wound care'])
  ],
  mistakes: [
    ['Starting allopurinol during an acute attack', 'The new drug can set off a paradoxical flare.', 'Wait at least 4 weeks after the last attack and give cover until urate is stable in the target range (Apley ch. 4).'],
    ['Aiming for the “normal range” of urate', 'Treatment works better, and deposits shrink, if urate is kept low and not only in the normal range.', 'Aim below 360 μmol/L (EULAR), or below 300 μmol/L (BSR) (Apley ch. 4).'],
    ['Skipping culture because crystals were seen', 'Co-infection or other crystals may be present.', 'Send Gram stain and culture (Apley ch. 4).']
  ],
  from: 'Apley & Solomon 10e ch. 4, Creamer P, Kassimos D: Gout. Figures 4.1 to 4.4. ACR/EULAR 2015 gout classification criteria, Neogi T et al. (read to check the criteria wording).',
  refs: ['apley10-ch4', 'acr-eular-gout-2015'],
  verify: [
    'Apley gives the attack length as 5 to 7 days in the text and 7 to 14 days in Table 4.1. Both are shown.',
    'Doses are in Apley ch. 4, but they are not repeated here: this app shows doses only from an opened guideline table. The ACR 2020 and EULAR gout guidelines were not opened.',
    'The urate targets are as Apley ch. 4 quotes the EULAR and BSR guidelines. The newer ACR guideline target was not opened.',
    'The ACR/EULAR 2015 criteria tool is written in our own wording from the opened paper (Neogi et al.). It classifies for research and does not replace clinical judgement.'
  ],
  parts: [
    { id: 'attack', title: 'The attack and the tophus', blocks: [
      quickFig('mbd-gout-tophi', 'Gouty tophi. (a) Large olecranon bursae with subcutaneous tophi. (b, c) Tophaceous gout of the hand and foot, with swelling of the first MTP joint.', APLEY_FIG('4.1', '84')),
      facts(
        ['70% of acute gout affects the first MTP joint. Other sites are the knee, ankle, midfoot, elbow and wrist.', 'Apley ch. 4, clinical features.'],
        ['The attack often begins at night and the joint is red, hot, swollen and extremely painful within a few hours.', 'Apley ch. 4.'],
        ['Fever and malaise may occur, especially in polyarticular attacks.', 'Apley ch. 4.'],
        ['Untreated, tophi form at the elbows, hands and ear, and in joints they cause erosions.', 'Apley ch. 4.']
      )
    ], more: [
      facts(
        ['Gout goes with metabolic syndrome, cardiovascular disease, high blood pressure and diabetes.', 'Apley ch. 4, comorbidities.'],
        ['Acute gout can cause bursitis, tendinitis, and cellulitis of the lower limb in the elderly.', 'Apley ch. 4.']
      )
    ] },
    { id: 'diagnosis', title: 'Proving it', blocks: [
      facts(
        ['Certain diagnosis needs urate crystals in synovial fluid, bursa, or a tophus aspirate: needle-shaped and strongly negatively birefringent.', 'Apley ch. 4, investigation.'],
        ['Absence of crystals does not rule out the diagnosis.', 'Apley ch. 4.'],
        ['Serum urate is the cardinal feature, but may be normal in the attack. Repeat it over a few weeks.', 'Apley ch. 4.'],
        ['In an attack, X-rays are normal or show soft-tissue swelling. Chronic gout shows punched-out erosions with overhanging edge.', 'Apley ch. 4.']
      ),
      fig('mbd-gout-erosions', 'Chronic gout: large periarticular erosions where tophi of uric acid have eaten into the bone.', APLEY_FIG('4.3', '85')),
      link('/tools/gout-classification-2015', 'ACR/EULAR gout classification tool', 'Score from clinical, urate and imaging features')
    ], more: [
      link('/topic/mbd-hot-joint-guide', 'The hot swollen joint', 'Gout versus sepsis, side by side')
    ] },
    { id: 'treat', title: 'Treating the attack and the long term', blocks: [
      remember(['Attack', 'NSAID first if no comorbidity; steroid (joint, oral or IM) if NSAIDs are unsuitable; colchicine early'], ['Wait', 'Start urate lowering at least 4 weeks after the last attack'], ['Cover', 'NSAID or low-dose colchicine until urate is stable in target'], ['Aim', 'Urate under 360 μmol/L (EULAR) or 300 (BSR)']),
      facts(
        ['NSAIDs are the drug of choice in an acute attack without comorbidity, in a tapering course.', 'Apley ch. 4, acute gout.'],
        ['NSAIDs are unsuitable in renal impairment, heart failure, peptic ulcer or anticoagulant use. Steroids are probably the best alternative.', 'Apley ch. 4.'],
        ['Colchicine helps, but diarrhoea and nausea limit it. Start early.', 'Apley ch. 4.'],
        ['Rest, ice and splinting help. Powerful analgesia is needed.', 'Apley ch. 4.']
      )
    ], more: [
      facts(
        ['Reasons to offer lifelong urate-lowering treatment: recurrent attacks, chronic gouty arthropathy, tophi, urate stones. The decision is made with the patient.', 'Apley ch. 4, chronic gout.'],
        ['Allopurinol is first choice (xanthine oxidase inhibitor). Start low, titrate up to the target. Use lower starting doses in the elderly and in renal impairment.', 'Apley ch. 4.'],
        ['Febuxostat is an alternative if allopurinol is not tolerated. It is cleared by the liver.', 'Apley ch. 4.'],
        ['Uricosurics (probenecid, sulphinpyrazone) are less effective and contraindicated in urolithiasis.', 'Apley ch. 4.'],
        ['Weight loss, less alcohol and less fructose can be powerful. Only 50% are still on allopurinol after a year, so explain.', 'Apley ch. 4.']
      ),
      warn('Doses are left out on purpose. Use the local protocol and the rheumatologist (Apley ch. 4 gives doses, but this app shows doses only from an opened guideline table).')
    ] },
    { id: 'surgery', title: 'The surgeon’s part', blocks: [
      facts(
        ['About 5% of people with gout reach an orthopaedic surgeon: infection of an affected area, poor hand function, or intolerable deformity.', 'Apley ch. 4, surgery.'],
        ['Operating on large tophaceous deposits risks delayed wound healing because of poor circulation.', 'Apley ch. 4.'],
        ['Severe infection may be less common because tophaceous material is generally regarded as bacteriostatic.', 'Apley ch. 4.']
      ),
      pearl('Refer to rheumatology for diagnostic doubt, severe recurrent attacks, chronic tophaceous gout, or gout with kidney disease or stones (Apley ch. 4).')
    ], more: [
      facts(
        ['Gout may be poorly diagnosed and poorly treated despite cheap, effective drugs. Education matters.', 'Apley ch. 4.']
      )
    ] }
  ]
});
