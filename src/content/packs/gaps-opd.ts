import { APLEY_FIG as APLEY } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const SOOTP = (f: string) => `Courtesy: Flynn JM et al. Staying Out of Trouble in Pediatric Orthopaedics, 2nd ed. (Wolters Kluwer), Figure ${f}.`;

/* ---------------------------------------------------------------- frozen shoulder */
export const opdFrozenShoulder = pack({
  id: 'opd-frozen-shoulder-guide', title: 'Frozen Shoulder: Say It Settles, Then Choose', place: 'opdShoulder', updated: '2026-12-27',
  summary: 'Painful stiff shoulder in every direction with a normal X-ray: three phases, what else it can be, injection and physiotherapy first, surgery when it does not settle',
  aliases: ['frozen shoulder', 'adhesive capsulitis', 'stiff shoulder', 'shoulder stiffness', 'hydrodilatation', 'manipulation under anaesthesia', 'MUA shoulder', 'capsular release', 'diabetic shoulder', 'cannot sleep on shoulder', 'UK FROST'],
  badges: ['UK FROST 2020', 'Apley 10e ch. 13'],
  basis: 'UK FROST trial (HTA 2020) · Apley and Solomon 10e ch. 13. No graded guideline body document was opened',
  tagline: 'It is a bedside diagnosis: painful, stiff in every direction, normal X-ray. Most people recover, so say that first.',
  stats: [
    ['About 18 months', 'Usual length of the whole course', 'info', 'Apley ch. 13.'],
    ['Up to 40%', 'Still have mild or moderate symptoms later', 'warn', 'Apley ch. 13 (underlying studies not opened).'],
    ['3 treatments', 'Release, manipulation, early physiotherapy with injection: similar scores at 12 months', 'ok', 'UK FROST: differences not clinically important.']
  ],
  look: [
    ['Pain and stiffness in all directions, active and passive, with a hard end-point. External rotation goes early. Night pain, cannot lie on it.', 'Apley ch. 13.'],
    ['Ask about diabetes, thyroid disease, Dupuytren’s disease, and earlier injury or surgery.', 'Apley ch. 13.'],
    'X-ray AP and axillary views: normal in frozen shoulder'
  ],
  act: [
    ['Explain the three phases and that most people recover.', 'Apley ch. 13; UK FROST.'],
    ['Early structured physiotherapy with a steroid injection: cheap, and as good as surgery on the shoulder score.', 'UK FROST.'],
    ['Not settling: manipulation under anaesthesia or arthroscopic capsular release.', 'UK FROST: both options, small differences.']
  ],
  flags: [
    ['Fever, hot joint, diabetic and unwell: think of infection.', 'Apley ch. 13.'],
    ['Arm locked in internal rotation after a fit or shock: locked posterior dislocation (axillary view).', 'Apley ch. 13.']
  ],
  numbers: ['Course about 18 months', 'Oxford Shoulder Score difference: 2 to 3 points, not important'],
  key: [
    ['Diagnosis is at the bedside. Rule out other causes of a stiff shoulder before you name it.', 'Apley ch. 13.'],
    ['Phase decides the advice: painful, stiff, thawing.', 'Apley ch. 13.'],
    ['Surgery is not clearly better than early physiotherapy with injection.', 'UK FROST (503 adults).']
  ],
  glance: [
    sequence('Stiff shoulder, in order', 'Both active and passive range lost?', 'X-ray AP and axillary', 'Exclude other causes', 'Explain phases', 'Physiotherapy plus steroid injection', 'Not settling: manipulation or release'),
    cards('Three phases', ['Painful', 'Pain rises, worse at night, movement lost', 'Injection helps pain', 'warn'], ['Stiff', 'Pain eases, stiffness stays 6 to 12 months', 'Exercise within pain limits', 'info'], ['Thawing', 'Movement slowly returns', 'Some stiffness may stay', 'ok']),
    dodont(['Say that most people get better', 'Look at the axillary view', 'Check for diabetes and thyroid disease'], ['Operate early on the label alone', 'Miss a locked posterior dislocation', 'Order MRI to make the diagnosis'])
  ],
  mistakes: [
    ['Naming it before excluding other causes', 'A locked dislocation, arthritis or cuff tear can look stiff.', 'AP and axillary X-ray, and compare passive with active range (Apley ch. 13).'],
    ['Promising a quick cure', 'The course is about 18 months and some stiffness may stay.', 'Say the course at the first visit (Apley ch. 13).'],
    ['Going straight to surgery', 'UK FROST found no clinically important difference between the three treatments.', 'Early physiotherapy with injection first (UK FROST).']
  ],
  from: 'UK FROST (Brealey 2020); Apley and Solomon 10e ch. 13.',
  refs: ['ukfrost-hta-2020', 'apley10-ch13'],
  verify: [
    'No AAOS, BOA or NICE graded guideline was found for frozen shoulder. Evidence shown is the UK FROST trial plus Apley.',
    'Natural history figures (about 18 months, up to 40% symptomatic) are from Apley; the studies behind them were not opened.',
    'Hydrodilatation volume (50 to 200 mL) is from Apley; UK FROST did not include hydrodilatation.'
  ],
  parts: [
    { id: 'phases', title: 'Phases and diagnosis', refs: ['apley10-ch13'], blocks: [
      quickFig('apley-13-19-frozen-shoulder-natural-history', 'Natural history of frozen shoulder: pain rises and then falls, while range of movement is lost and then slowly regained.', APLEY('13.19', '365')),
      table('Phases', ['Phase', 'What the patient feels'], [
        ['1. Painful', 'Pain rises, worse at night. Movement is lost.'],
        ['2. Stiff', 'Pain eases. Stiffness stays and may last 6 to 12 months.'],
        ['3. Thawing', 'Movement slowly returns. Some stiffness and pain may persist.']
      ], 'Apley 10e ch. 13, Figure 13.19.'),
      table('Not frozen shoulder if', ['Finding', 'Think of'], [
        ['Fever, hot joint, diabetic or unwell', 'Infection (septic arthritis)'],
        ['Stiffness after fracture or surgery', 'Post-traumatic stiffness'],
        ['Arm locked in internal rotation after a fit or shock', 'Locked posterior dislocation'],
        ['Pain, swelling, skin and temperature change in the arm', 'Complex regional pain syndrome'],
        ['Weakness with preserved passive range', 'Rotator cuff tear']
      ], 'Apley 10e ch. 13.'),
      p('The cause is unknown. It is more common with diabetes, Dupuytren’s disease, high cholesterol, thyroid disease and after neurosurgery (Apley ch. 13).')
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['ukfrost-hta-2020', 'apley10-ch13'], blocks: [
      ifthen('Treatment ladder', [
        ['First visit, painful or stiff phase', 'Explain the course. Early structured physiotherapy with a steroid injection. Simple analgesia', 'UK FROST; Apley ch. 13.'],
        ['Not settling after a period of non-operative care', 'Manipulation under anaesthesia, or arthroscopic capsular release. Both options', 'UK FROST: 503 adults, similar shoulder scores at 12 months.'],
        ['Cost and risk', 'Manipulation was the most cost-effective (about £6,984 per QALY). Release cost most and carried most risk', 'UK FROST.'],
        ['Hydrodilatation', 'Stretching the capsule with 50 to 200 mL fluid is described in Apley. Not tested in UK FROST', 'Apley ch. 13.']
      ]),
      warn('Manipulation under anaesthesia risks a fracture or cuff tear, so it is done slowly (Apley ch. 13).'),
      pearl('Most people get better. Saying so first keeps expectations realistic and reduces repeated visits.')
    ] },
    { id: 'after', title: 'After a procedure', refs: ['apley10-ch13'], blocks: [
      facts(
        ['After manipulation or release, start movement exercises the same or next day.', 'Apley ch. 13.'],
        ['Plan physiotherapy for several weeks so the range is kept.', 'Apley ch. 13.']
      ),
      link('/tools/rad-shoulder-check', 'Shoulder X-ray check')
    ] }
  ]
});

/* ---------------------------------------------------------------- low back and sciatica */
export const opdBackSciatica = pack({
  id: 'opd-back-leg-pain-guide', title: 'Low Back Pain, Sciatica and Walking Leg Pain', place: 'opdSpine', updated: '2026-12-27',
  summary: 'Red flags and cauda equina first, which root, when to scan, what NICE says not to give, and disc versus stenosis',
  aliases: ['low back pain', 'LBP', 'sciatica', 'lumbar disc herniation', 'PIVD', 'slipped disc', 'radiculopathy', 'cauda equina', 'straight leg raise', 'neurogenic claudication', 'lumbar spinal stenosis', 'spinal claudication', 'microdiscectomy', 'epidural injection', 'back pain red flags'],
  badges: ['NICE NG59', 'Apley 10e ch. 18'],
  basis: 'NICE NG59 (low back pain and sciatica) · Apley and Solomon 10e ch. 18. No NASS or AAOS guideline was opened',
  tagline: 'First look for red flags and cauda equina. About 90% of symptomatic disc herniations improve within 6 weeks.',
  stats: [
    ['90%', 'Symptomatic disc herniations improve within 6 weeks', 'ok', 'Apley ch. 18.'],
    ['Emergency MRI', 'Suspected cauda equina, any time of day', 'warn', 'Apley ch. 18; NICE NG59.'],
    ['5 mm', 'Translation on flexion-extension films that suggests instability', 'info', 'Apley ch. 18.']
  ],
  look: [
    ['Red flags: bladder or bowel change, saddle numbness, bilateral sciatica, leg weakness (cauda equina). Think of cancer, infection, trauma, inflammatory disease.', 'Apley ch. 18; NICE NG59.'],
    ['Root: L4 knee jerk, medial leg. L5 big toe extension, lateral leg. S1 plantar flexion, ankle jerk.', 'Apley ch. 18.'],
    'Walking pain relieved by sitting or leaning forward: think of stenosis'
  ],
  act: [
    ['No routine imaging outside specialist care. MRI when the result will change management.', 'NICE NG59.'],
    ['Cauda equina: emergency MRI and urgent surgery if a large central disc.', 'Apley ch. 18.'],
    ['Self-management advice, keep active. Consider an epidural for acute severe sciatica.', 'NICE NG59.']
  ],
  flags: [
    ['Do not give gabapentinoids, other antiepileptics, oral steroids or benzodiazepines for sciatica.', 'NICE NG59.'],
    ['Stenosis: do not use epidurals for neurogenic claudication from central canal stenosis.', 'NICE NG59.']
  ],
  numbers: ['Cauda equina: emergency', 'Disc: 90% better by 6 weeks', 'Facet: remove under 50%'],
  key: [
    ['Match the root on examination with the level on MRI before any surgery.', 'Apley ch. 18; NICE NG59.'],
    ['Wrong-level surgery is a never event: confirm the level on fluoroscopy and document it.', 'Standard teaching.'],
    ['Leg pain on walking: tell stenosis from vascular claudication by the pulses and by what relieves it.', 'Apley ch. 18.']
  ],
  glance: [
    sequence('Back and leg pain, in order', 'Red flags and cauda equina', 'Which root', 'Image only if it will change management', 'Non-operative care and advice', 'Matching MRI and failed care: decompression'),
    cards('Three common pictures', ['Disc', 'Sciatica, root signs, positive SLR', 'Mostly better by 6 weeks', 'info'], ['Stenosis', 'Walking pain, eased by sitting or flexing', 'Check pulses', 'info'], ['Cauda equina', 'Bladder, saddle, bilateral', 'Emergency MRI', 'warn']),
    dodont(['Ask the red flag questions', 'Match root to MRI level', 'Advise normal activity'], ['Scan every back pain', 'Give gabapentinoids or oral steroids for sciatica', 'Offer belts, traction, TENS or acupuncture (NICE)'])
  ],
  mistakes: [
    ['Missing cauda equina', 'Bladder or bowel change and saddle numbness can be mild at first.', 'Ask every time; emergency MRI if suspected (Apley ch. 18).'],
    ['Operating from the MRI alone', 'Disc bulges are common in people without symptoms.', 'The clinical root must match the level (NICE NG59).'],
    ['Giving gabapentinoids or oral steroids for sciatica', 'No overall benefit and a risk of harm.', 'NICE NG59 advises against them.']
  ],
  from: 'NICE NG59; Apley and Solomon 10e ch. 18.',
  refs: ['nice-ng59', 'apley10-ch18'],
  verify: [
    'Recommendations are from NICE NG59 as summarised in the older topic of this app. NASS and AAOS spine guidelines were not opened.',
    'Canal diameters (under 10 mm absolute, 10 to 13 mm relative) are the book’s guide and the book says they correlate poorly with symptoms.',
    'The book gives no number for how long non-operative care should last before surgery for stenosis.'
  ],
  parts: [
    { id: 'disc', title: 'Disc herniation and sciatica', refs: ['apley10-ch18', 'nice-ng59'], blocks: [
      quickFig('apley-18-32-disc-lesions', 'Disc lesions: protrusion (annulus intact), extrusion (annulus and ligament ruptured, disc material in the canal), sequestration (a free fragment), and chronic degeneration with facet displacement.', APLEY('18.32', '514')),
      p('A posterolateral disc compresses the root that exits one level below: L4/5 disc hits L5, L5/S1 disc hits S1. A far lateral disc hits the exiting root. A large central disc compresses the cauda equina (Apley ch. 18).'),
      table('Which root', ['Root', 'Weakness', 'Sensory loss', 'Reflex'], [
        ['L4', 'Knee extension, ankle dorsiflexion', 'Medial leg', 'Knee jerk reduced'],
        ['L5', 'Big toe extension, ankle dorsiflexion, hip abduction', 'Lateral leg, dorsum of foot', 'Usually normal'],
        ['S1', 'Plantarflexion, eversion', 'Lateral border of foot, sole', 'Ankle jerk reduced']
      ], 'Apley 10e ch. 18.'),
      facts(
        ['Sciatic list, restricted painful straight leg raise. A crossed straight leg raise is highly specific for disc prolapse. High lumbar disc: femoral stretch test.', 'Apley ch. 18.'],
        ['MRI is the investigation of choice. CT myelogram if MRI is contraindicated.', 'Apley ch. 18.']
      ),
      warn('Cauda equina: bladder or bowel dysfunction, saddle numbness, bilateral sciatica, leg weakness. Scan urgently and operate urgently if a large central disc is found (Apley ch. 18).')
    ] },
    { id: 'stenosis', title: 'Walking leg pain: stenosis', refs: ['apley10-ch18'], blocks: [
      quickFig('apley-18-42-stenosis-mri', 'L4/5 degenerative spondylolisthesis with stenosis: standing lateral X-ray (a), sagittal MRI (b; the slip is less supine) and axial MRI with lateral recess stenosis from facet hypertrophy (c).', APLEY('18.42', '526')),
      table('Stenosis or arterial claudication', ['Point', 'Spinal (neurogenic)', 'Arterial'], [
        ['Onset', 'After standing upright or walking 5 to 10 minutes', 'After a fixed walking distance'],
        ['Relief', 'Sitting, squatting, leaning forward (flexion widens the canal)', 'A short rest, standing still'],
        ['Hills', 'Easier uphill than downhill', 'Worse uphill'],
        ['Examination', 'Often normal; pedal pulses present', 'Pedal pulses reduced; trophic skin change']
      ], 'Apley 10e ch. 18, pp. 524 to 526. The older patient can have both.'),
      fig('apley-18-40-stenosis-regions', 'Zones of spinal stenosis: central canal and lateral recess (b), foraminal and extraforaminal regions (c).', APLEY('18.40', '524')),
      facts(
        ['X-ray first: AP and lateral lumbar and AP pelvis. Dynamic films: more than 5 mm translation suggests instability. MRI confirms.', 'Apley ch. 18.'],
        ['Posterior decompression is the mainstay. Remove less than 50% of a facet joint and do not damage the pars, or the spine becomes unstable and needs fusion.', 'Apley ch. 18.'],
        ['Spondylolysis, spondylolisthesis, scoliosis or kyphosis: decompression with fusion.', 'Apley ch. 18.']
      )
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['nice-ng59', 'apley10-ch18'], blocks: [
      ifthen('Sciatica from a disc', [
        ['No red flags', 'Advice, normal activity, simple analgesia. Most improve within 6 weeks', 'Apley ch. 18; NICE NG59.'],
        ['Acute severe sciatica', 'Consider an epidural of local anaesthetic and steroid', 'NICE NG59.'],
        ['Progressive or severe motor deficit', 'Urgent MRI and surgical opinion', 'Apley ch. 18.'],
        ['Persistent sciatica, MRI matches the root', 'Consider decompression (discectomy)', 'NICE NG59: do not let BMI, smoking or distress decide the referral.'],
        ['Cauda equina', 'Emergency MRI, urgent decompression', 'Apley ch. 18.']
      ]),
      ifthen('Walking leg pain from stenosis', [
        ['Short history, moderate pain', 'Reassure, analgesia, exercise, activity change, epidural steroid in lateral stenosis', 'Apley ch. 18; NICE: no epidural for central canal neurogenic claudication.'],
        ['Failed conservative care, loss of daily activities, severe neurology', 'Decompression', 'Apley ch. 18.']
      ]),
      facts(
        ['NICE: do not offer belts or corsets, foot orthotics, traction, acupuncture, ultrasound, TENS or interferential therapy. NSAIDs have limited benefit and real risks.', 'NICE NG59.'],
        ['Use a risk tool such as STarT Back at the first visit.', 'NICE NG59.']
      ),
      link('/tools/rad-meyerding', 'Meyerding grade of a slip')
    ] }
  ]
});

/* ---------------------------------------------------------------- neck and arm pain */
export const opdNeckArm = pack({
  id: 'opd-neck-arm-pain-guide', title: 'Neck and Arm Pain: Radiculopathy or Myelopathy', place: 'opdSpine', updated: '2026-12-27',
  summary: 'Spondylosis and root signs by level, the myelopathic hand, when to scan, treatment, and who needs decompression',
  aliases: ['cervical radiculopathy', 'cervical spondylosis', 'neck pain', 'brachialgia', 'cervical myelopathy', 'DCM', 'myelopathic hand', 'Hoffmann sign', 'finger escape', 'C6 radiculopathy', 'C7 radiculopathy', 'ACDF', 'foraminotomy', 'laminoplasty', 'thoracic outlet'],
  badges: ['Apley 10e ch. 17'],
  basis: 'Apley and Solomon 10e ch. 17 (cervical spondylosis, radiculopathy, myelopathy). No AO Spine or NASS guideline was opened',
  tagline: 'Neck and arm pain: find the root. Clumsy hands and an unsteady gait: think of the cord.',
  stats: [
    ['C7', 'Most common radiculopathy (C6–C7 disc)', 'info', 'Apley ch. 17, Table 17.2.'],
    ['Under 17 mm / 13 mm', 'Sagittal canal: symptomatic spondylosis / neurological compromise', 'warn', 'Apley ch. 17.'],
    ['About 1 in 5', 'Myelopathy without pyramidal signs', 'warn', 'Apley ch. 17.']
  ],
  look: [
    ['Radiculopathy: neck movement limited, arm pain, numbness, weak muscle and reduced reflex of one root (table below).', 'Apley ch. 17.'],
    ['Myelopathy: clumsy hands, finger escape, slow grip and release, broad unsteady gait, brisk reflexes, Hoffmann or Trömner sign.', 'Apley ch. 17.'],
    'Exclude shoulder, nerve entrapment, tumour and thoracic outlet'
  ],
  act: [
    ['Radiculopathy: analgesia, short collar in acute pain, physiotherapy. This is the mainstay.', 'Apley ch. 17.'],
    ['Failing, with root compression at one or two levels: anterior discectomy and fusion or foraminotomy.', 'Apley ch. 17.'],
    ['Myelopathy: MRI. Acute severe: immediate decompression. Progressive: consider surgery.', 'Apley ch. 17.']
  ],
  flags: [
    ['Myelopathy: avoid manipulation and traction.', 'Apley ch. 17.'],
    ['Longer duration of myelopathy before surgery predicts a worse result.', 'Apley ch. 17.']
  ],
  numbers: ['Canal under 17 mm: spondylosis', 'Canal under 13 mm: neurological', 'ACDF over 3 levels: pseudarthrosis over 20%'],
  key: [
    ['Spondylosis is so common after 40 that it is easily over-diagnosed as the cause of symptoms.', 'Apley ch. 17.'],
    ['Examine for upper motor neuron signs in every older patient with clumsy hands.', 'Apley ch. 17.'],
    ['MRI T2 cord signal correlates poorly with severity.', 'Apley ch. 17.']
  ],
  glance: [
    sequence('Neck and arm pain, in order', 'Root signs or cord signs?', 'X-ray: canal and alignment', 'MRI if signs, or failing care', 'Radiculopathy: non-operative first', 'Myelopathy: decompress before permanent damage'),
    cards('Two pictures', ['Root', 'Arm pain, numbness, one root weak', 'Conservative; foraminotomy or ACDF if failing', 'info'], ['Cord', 'Clumsy hands, gait, brisk reflexes', 'MRI; decompress', 'warn']),
    dodont(['Examine the legs and reflexes', 'Measure the canal on the lateral film', 'Tell the patient symptoms may not all resolve'], ['Manipulate a myelopathic neck', 'Blame spondylosis for every neck ache', 'Delay a progressive myelopathy'])
  ],
  mistakes: [
    ['Calling every neck pain spondylosis', 'X-ray changes are common after 40 and do not match symptoms.', 'Look for root or cord signs and other causes (Apley ch. 17).'],
    ['Missing myelopathy', 'About one in five lack pyramidal signs.', 'Hands, gait, Hoffmann, grip-release; MRI (Apley ch. 17).'],
    ['Manipulating the neck of a myelopathic patient', 'It can injure the cord.', 'Avoid manipulation and traction (Apley ch. 17).']
  ],
  from: 'Apley and Solomon 10e ch. 17, pp. 471 to 478.',
  refs: ['apley10-ch17'],
  verify: [
    'All content is from Apley ch. 17. No AO Spine, NASS or WFNS guideline was opened.',
    'The book gives no cut-offs for mild, moderate or severe myelopathy and no exact timing for surgery beyond progressive or acute severe.',
    'The older myelopathy topic with the JOA table remains in the archive and is not repeated here.'
  ],
  parts: [
    { id: 'root', title: 'Radiculopathy by level', refs: ['apley10-ch17'], blocks: [
      quickFig('apley-17-22-cervical-spondylosis-xr', 'Cervical spondylosis, lateral X-rays: (a) degenerative change at C6–C7 with osteophytes (arrow); (b) marked multilevel change.', APLEY('17.22', '472')),
      table('Cervical radiculopathy by root', ['Root', 'Disc', 'Pain and numbness', 'Weak muscle', 'Reflex'], [
        ['C5', 'C4–C5', 'Shoulder to lateral mid-arm', 'Deltoid', 'Biceps'],
        ['C6', 'C5–C6', 'Lateral elbow, radial forearm and digits', 'Wrist extensors, biceps', 'Brachioradialis'],
        ['C7 (commonest)', 'C6–C7', 'Dorsum of forearm and middle finger', 'Triceps, wrist flexors, finger extensors', 'Triceps'],
        ['C8', 'C7–T1', 'Ulnar border of arm, forearm and digits', 'Intrinsics, FDP index and long, FPL', '–']
      ], 'Apley 10e ch. 17, Table 17.2 (C3 and C4 omitted here).'),
      facts(
        ['X-ray: narrowed disc, osteophytes, loss of lordosis. Canal under 17 mm is often symptomatic; under 13 mm usually means neurological compromise.', 'Apley ch. 17.'],
        ['MRI is more sensitive and shows the cord and roots. Severity of imaging does not match age or symptoms.', 'Apley ch. 17, Figure 17.23.']
      ),
      table('Other causes of neck and arm pain', ['Think of', 'Clue'], [
        ['Median or ulnar entrapment', 'Worse at night; follows a nerve, not a root. Nerve conduction studies if unsure'],
        ['Rotator cuff lesion', 'Shoulder movement abnormal and painful'],
        ['Cervical tumour', 'Unremitting; X-ray bone destruction in time'],
        ['Thoracic outlet syndrome', 'Ulnar border pain; neck movement not painful; may be a cervical rib']
      ], 'Apley 10e ch. 17.')
    ] },
    { id: 'cord', title: 'Myelopathy', refs: ['apley10-ch17'], blocks: [
      quickFig('apley-17-29-myelopathy-mri', 'Sagittal T2 MRI of a 69-year-old man with spinal stenosis and myelopathy: multilevel degeneration and a bright cord signal at C5–C6.', APLEY('17.29', '478')),
      facts(
        ['Clumsy hands, numb hands, leg stiffness, unsteady gait, neck pain. Bladder or bowel change in severe cases.', 'Apley ch. 17.'],
        ['Hoffmann: flick the tip of the middle or ring finger and the thumb flexes. Trömner: tap the volar tip of the middle finger and thumb and index flex. Both mean an upper motor neuron lesion above C5 or C6.', 'Apley ch. 17.'],
        ['Canal under 11 mm on the lateral film suggests stenosis. Pavlov ratio under 0.8 is abnormal.', 'Apley ch. 17.']
      ),
      fig('apley-17-28-myelopathy-features', 'Features of degenerative cervical myelopathy: osteophytes, disc loss, thick ligamentum flavum, OPLL, hypermobility and cord compression.', APLEY('17.28', '476'))
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['apley10-ch17'], blocks: [
      ifthen('Radiculopathy', [
        ['First line', 'Analgesia and anti-inflammatory drugs, a collar in acute pain, physiotherapy. Prolonged collar use may be harmful', 'Apley ch. 17.'],
        ['Failing, with root compression at one or two identifiable levels', 'Anterior discectomy and fusion, or posterior foraminotomy for isolated arm pain with foraminal narrowing', 'Apley ch. 17.'],
        ['Warn the patient', 'Neck pain may remain and adjacent levels may degenerate', 'Apley ch. 17.']
      ]),
      ifthen('Myelopathy', [
        ['Acute severe', 'Immediate decompression', 'Apley ch. 17.'],
        ['Progressive', 'Consider surgery: it usually stops further decline', 'Apley ch. 17.'],
        ['Multisegment stenosis with a narrow canal, or OPLL', 'Laminoplasty is an option, especially in younger patients', 'Apley ch. 17.']
      ]),
      warn('Fusion over more than three levels can have pseudarthrosis above 20% (Apley ch. 17).'),
      link('/tools/rad-cervical-check', 'Cervical spine X-ray check')
    ] }
  ]
});

/* ---------------------------------------------------------------- child hip emergencies */
export const opdChildHip = pack({
  id: 'opd-child-hip-emergencies-guide', title: 'The Child’s Hip: DDH, Perthes, SCFE, Septic Arthritis', place: 'opdChild', updated: '2026-12-27',
  summary: 'Which hip problem at which age, what cannot wait, and the traps that put the surgeon in trouble',
  aliases: ['DDH', 'developmental dysplasia of the hip', 'Pavlik harness', 'Ortolani', 'Barlow', 'Perthes', 'Legg Calve Perthes', 'SCFE', 'slipped capital femoral epiphysis', 'Klein line', 'septic arthritis child', 'limping child', 'irritable hip', 'transient synovitis', 'unstable SCFE', 'child hip pain'],
  badges: ['Staying Out of Trouble 2e ch. 24 to 26', 'Apley 10e ch. 19'],
  basis: 'Staying Out of Trouble in Pediatric Orthopaedics 2e, chapters 24 to 26 (Flynn, Sankar) · Apley and Solomon 10e ch. 19 for the older DDH figures',
  tagline: 'Age tells you the diagnosis. In an adolescent, knee pain is hip until proved otherwise. A hot irritable hip is septic until aspirated.',
  stats: [
    ['Under 6 months', 'Ultrasound is the imaging; Pavlik harness is first line', 'info', 'Staying Out of Trouble ch. 24.'],
    ['4 to 8 years', 'Most common age for Perthes', 'info', 'Staying Out of Trouble ch. 25.'],
    ['About 25%', 'SCFE bilateral at presentation (some think 60% to 80% eventually)', 'warn', 'Staying Out of Trouble ch. 25.']
  ],
  look: [
    ['Infant: Ortolani, Barlow, asymmetric abduction, Galeazzi. An irreducible dislocation has a negative Barlow and Ortolani.', 'Staying Out of Trouble ch. 24.'],
    ['Child 4 to 8 with hip or thigh pain: AP and frog lateral at the first visit.', 'Staying Out of Trouble ch. 25.'],
    ['Adolescent with groin, thigh or knee pain, obese: Klein line, true lateral. Cannot walk, pain on log-roll: unstable.', 'Staying Out of Trouble ch. 25.']
  ],
  act: [
    ['DDH: ultrasound for any infant with risk factors or doubt. Pavlik; confirm reduction within 1 to 3 weeks or stop.', 'Staying Out of Trouble ch. 24.'],
    ['SCFE: admit and fix. Do not send a stable slip home for elective fixation.', 'Staying Out of Trouble ch. 25.'],
    ['Hot hip, will not bear weight, high CRP: aspirate. Use CRP, not ESR.', 'Staying Out of Trouble ch. 25.']
  ],
  flags: [
    ['SCFE in a child 11 or younger: look for renal, thyroid, pituitary or gonadal disease.', 'Staying Out of Trouble ch. 25.'],
    ['Symmetric bilateral Perthes: think of another diagnosis such as multiple epiphyseal dysplasia.', 'Staying Out of Trouble ch. 25.']
  ],
  numbers: ['Spica abduction under 55° (AVN risk)', 'SCFE screw 7 mm or bigger, 5 mm from subchondral bone', 'Danger window for unstable SCFE: 1 to 7 days'],
  key: [
    ['DDH: diagnose early. Treatment started after 7 weeks of age has a worse outcome.', 'Staying Out of Trouble ch. 24.'],
    ['Perthes: treat only those who need it. 60% or more do well with no treatment.', 'Staying Out of Trouble ch. 25.'],
    ['SCFE: delay in diagnosis is the greatest source of trouble. Knee pain can be a slip.', 'Staying Out of Trouble ch. 25.']
  ],
  glance: [
    cards('Age and hip', ['Infant', 'DDH', 'Ultrasound, Pavlik', 'info'], ['4 to 8 years', 'Perthes', 'AP and frog lateral', 'info'], ['Early adolescent', 'SCFE', 'Admit and fix', 'warn'], ['Any age, hot hip', 'Septic arthritis', 'Aspirate', 'warn']),
    sequence('Child with a hip problem, in order', 'Age and walk', 'Hot, feverish, will not bear weight? CRP and aspirate', 'AP and frog lateral', 'Name the condition by age', 'Act the same day for septic or SCFE'),
    dodont(['Examine the hip in every child with knee pain', 'Use ultrasound, not X-ray, under 6 months', 'Admit a stable SCFE'], ['Trust a normal-looking infant exam with bilateral dislocation', 'Send a slip home for later fixation', 'Use ESR alone in early septic arthritis'])
  ],
  mistakes: [
    ['Missing SCFE because the child complains of knee pain', 'Pain refers to the knee; many slips are found late.', 'Examine the hip; Klein line on the AP (Staying Out of Trouble ch. 25).'],
    ['Reading a normal infant X-ray as a normal hip', 'The head is not ossified yet.', 'Ultrasound under 6 months (Staying Out of Trouble ch. 24).'],
    ['Sending a stable SCFE home for elective fixation', 'Mild slips can progress over a weekend.', 'Admit and fix (Staying Out of Trouble ch. 25).']
  ],
  from: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 24 to 26; Apley 10e ch. 19.',
  refs: ['sootp-2e', 'apley10-ch19'],
  verify: [
    'Everything here is from one source, written as practical pearls. It gives no full classification tables, Kocher criteria or treatment algorithm for septic arthritis.',
    'The archived DDH, limping child and clubfoot topics remain in the archive.',
    'The unstable SCFE timing (1 to 7 day danger window) is stated by the book as unsettled.'
  ],
  parts: [
    { id: 'ddh', title: 'DDH in the infant', refs: ['sootp-2e', 'apley10-ch19'], blocks: [
      quickFig('paeds-scfe-klein', 'Klein line on the AP pelvis of a child with SCFE: the line along the superior neck cuts less epiphysis on the slipped (left) side.', SOOTP('25-4')),
      p('DDH affects 1% to 3% of newborns and covers a wide range from lax or dysplastic hips to fixed dislocation. Most cases have no risk factors, and most infants with risk factors do not have DDH. Risk factors: breech, family history, torticollis (Staying Out of Trouble ch. 24).'),
      fig('apley-19-1-2-barlow-ortolani', 'Barlow (left) and Ortolani (right) manoeuvres.', APLEY('19.1 and 19.2', '531')),
      facts(
        ['Do Ortolani and Barlow gently and repeat. If blood leaves your fingertips you are squeezing too hard.', 'Staying Out of Trouble ch. 24.'],
        ['They will not find a fixed dislocation. Look for asymmetric abduction and a Galeazzi sign. In bilateral dislocation the exam can look normal.', 'Staying Out of Trouble ch. 24.'],
        ['Ultrasound under 6 months (head ossifies 4 to 7 months); AP pelvis after 6 months. Plain films of infants can mislead.', 'Staying Out of Trouble ch. 24.'],
        ['Pavlik harness is first line to 6 months. Confirm reduction within 1 to 3 weeks; if the hip cannot be reduced, stop and try an Ilfeld brace.', 'Staying Out of Trouble ch. 24.'],
        ['Avoid abduction over 55° in a spica: AVN risk. Confirm closed reduction by MRI, open reduction by CT.', 'Staying Out of Trouble ch. 24.']
      ),
      fig('apley-19-4-ddh-ultrasound', 'Coronal ultrasound of a moderately dysplastic right hip, alpha angle 53°.', APLEY('19.4', '533'))
    ] },
    { id: 'perthes', title: 'Perthes and SCFE', refs: ['sootp-2e'], blocks: [
      table('Perthes against SCFE', ['', 'Perthes', 'SCFE'], [
        ['Typical age', '4 to 8 years (range under 2 to skeletal maturity)', 'Early adolescent; about 80% in the growth spurt, around 12 (girls) and 13.5 (boys)'],
        ['Presentation', 'Subtle; mistaken for transient synovitis', 'Hip, groin or thigh pain, often for a long time; may be knee pain only'],
        ['First X-ray', 'AP and frog lateral at the first visit', 'AP: widened physis, break in Klein line, lower epiphyseal height. Lateral if possible'],
        ['Bilateral', 'Symmetric bilateral: think of multiple epiphyseal dysplasia', 'About 25% at presentation. 95% bilateral in renal failure'],
        ['Act', 'Focus on age 8 and over and Herring B or B/C. Over 60% do well untreated', 'Admit and fix; unstable (cannot walk, log-roll pain) is urgent']
      ], 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 25.'),
      facts(
        ['SCFE screw: 7 mm or bigger, in the centre of the head on every view, perpendicular to the physis, about 5 mm short of subchondral bone. Miss inferior to the centre, never posterosuperior.', 'Staying Out of Trouble ch. 25.'],
        ['Persistent hip pain more than 2 weeks after fixation is a red flag.', 'Staying Out of Trouble ch. 25.'],
        ['Once the triradiate cartilage is closed there is only a 4% chance of contralateral slip.', 'Staying Out of Trouble ch. 3.'],
        ['Unstable SCFE is 5% to 10% of slips. Treat urgently with a gentle unforced reduction, decompress the haematoma, stable fixation, and counsel the family about AVN.', 'Staying Out of Trouble ch. 25.']
      )
    ] },
    { id: 'septic', title: 'Septic arthritis of the hip', refs: ['sootp-2e'], blocks: [
      facts(
        ['Child will not bear weight and has pain on log-rolling. CRP is usually up even early.', 'Staying Out of Trouble ch. 25.'],
        ['Use CRP, not ESR, in an early presentation. Aspirate every hip suspected of septic arthritis.', 'Staying Out of Trouble ch. 25.'],
        ['Very early on, effusion may be small, CRP low but rising and ultrasound unimpressive: admit, repeat exams, labs and ultrasound.', 'Staying Out of Trouble ch. 25.'],
        ['After washout, bed rest until the drain is out. CRP that does not fall in the first week: look for a psoas abscess or osteomyelitis.', 'Staying Out of Trouble ch. 25.'],
        ['A septic neonate: prove there is not a second septic hip or another joint.', 'Staying Out of Trouble ch. 25.']
      ),
      warn('A hot, irritable hip that will not bear weight is septic until aspirated.'),
      link('/topic/inf-paeds-sa-guide', 'Septic arthritis'),
      link('/topic/rad-sufe-guide', 'Klein line and Southwick angle')
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['sootp-2e'], blocks: [
      ifthen('By age and picture', [
        ['Infant, risk factor or abnormal exam', 'Ultrasound (under 6 months); do not rely on a plain film', 'Staying Out of Trouble ch. 24.'],
        ['Infant with DDH on ultrasound', 'Pavlik harness; check reduction at 1 to 3 weeks; Ilfeld if not reduced', 'Staying Out of Trouble ch. 24.'],
        ['Child 4 to 8, hip or thigh pain, limp', 'AP and frog lateral at the first visit; think of Perthes', 'Staying Out of Trouble ch. 25.'],
        ['Adolescent, groin, thigh or knee pain', 'Examine the hip; AP and lateral; think of SCFE', 'Staying Out of Trouble ch. 25.'],
        ['Fever, cannot bear weight, high CRP', 'Aspirate; treat as septic until proved otherwise', 'Staying Out of Trouble ch. 25.']
      ])
    ] }
  ]
});
