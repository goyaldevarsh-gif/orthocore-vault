import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const lumbarDisc: Topic = {
  id: 'lumbar-disc-herniation',
  title: 'Lumbar Disc Herniation and Sciatica',
  area: 'cold',
  category: 'spine',
  region: 'Spine',
  crumb: 'Cold Orthopaedics / Spine / Spine',
  summary: 'Sciatica from a prolapsed disc: red flags, cauda equina, what helps, and when to operate',
  aliases: ['PIVD', 'prolapsed intervertebral disc', 'slipped disc', 'sciatica', 'radiculopathy', 'disc prolapse', 'cauda equina', 'CES', 'microdiscectomy', 'discectomy', 'SLR', 'straight leg raise', 'low back pain'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'L4, L5 and S1 root table is standard teaching.',
    'Disc surgery complications list is standard teaching.',
    'Far lateral disc at L4/5 affects the exiting L4 root.'
  ],
  updated: '2026-12-10',
  badges: ['Clinical pathway', 'NICE NG59'],
  quickCard: {
    basis: 'NICE NG59 (low back pain and sciatica, 2016, updated 2020) · Apley 10e',
    look: [
      "Back pain then leg pain, worse on coughing; reduced straight leg raise (crossed SLR is highly specific). Roots: L4 knee jerk, L5 big toe extension, S1 ankle jerk. Always ask about bladder, bowel, saddle sensation and sexual function.",
      "MRI is the investigation of choice; no routine imaging in non-specialist settings; disc bulges are common without symptoms."
    ],
    act: [
      "No red flags: stay active, exercise, non-steroidal anti-inflammatory drug (NSAID) with caution (lowest dose, shortest time); review. Acute severe sciatica: consider epidural local anaesthetic and steroid.",
      "Persistent sciatica with matching MRI: consider decompression (discectomy), whatever the body mass index (BMI) or smoking status.",
      "No gabapentinoids, oral steroids, benzodiazepines, belts, traction, acupuncture or transcutaneous electrical nerve stimulation (TENS) for sciatica."
    ],
    flags: [
      "Cauda equina: bladder or bowel dysfunction, saddle numbness, bilateral sciatica, leg weakness: emergency MRI and decompression.",
      "Red flags: age under 20 or over 55, trauma, cancer, steroids, fever, weight loss, non-mechanical pain."
    ],
    numbers: [
      "Most discs are L4/5 and L5/S1; at L4/5 a posterolateral disc hits L5, a far lateral disc hits L4.",
      "Wrong-level surgery: check the level on fluoroscopy and document it."
    ]
  },
  keyPoints: [
    'About 90% of symptomatic disc herniations improve within 6 weeks whatever is done.',
    'Cauda equina (bladder or bowel change, saddle numbness, bilateral sciatica): urgent MRI, urgent surgery.',
    'No routine imaging outside specialist care; MRI when the result will change management.',
    'Do not offer gabapentinoids, antiepileptics, oral steroids or benzodiazepines for sciatica (NICE).',
    'Decompression when non-surgical care has failed and MRI matches the symptoms.'
  ],
  refs: ['nice-ng59', 'apley10-ch18'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'why', text: 'A posterolateral disc compresses the root that exits one level below: an L4/5 disc hits L5, an L5/S1 disc hits S1. A far lateral disc hits the root exiting at that level (L4 at L4/5). A large central disc compresses the cauda equina.', always: true },
        { t: 'list', items: [
          'Peak age 30s–50s; more common in men; mostly L4/5 and L5/S1.',
          'Risk factors: smoking, heavy lifting with twisting, occupational driving.',
          'Typical story: back pain first, then buttock and leg pain days later, worse on coughing or straining.'
        ] }
      ],
      refs: ['apley10-ch18']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'table', head: ['Root', 'Weakness', 'Sensory loss', 'Reflex'], rows: [
          ['L4', 'Knee extension, ankle dorsiflexion', 'Medial leg', 'Knee jerk reduced'],
          ['L5', 'Big toe extension, ankle dorsiflexion, hip abduction', 'Lateral leg, dorsum of foot', 'Usually normal'],
          ['S1', 'Plantarflexion, eversion', 'Lateral border of foot, sole', 'Ankle jerk reduced']
        ], credit: 'Apley & Solomon 10e, ch. 18.', always: true },
        { t: 'list', items: [
          'Sciatic list (tilt), restricted painful straight leg raise; a crossed straight leg raise is highly specific for disc prolapse.',
          'High lumbar disc: femoral stretch test.',
          'Ask every patient about bladder, bowel, saddle sensation and sexual function, and record the answers.'
        ], always: true },
        { t: 'warn', text: 'Cauda equina syndrome: bladder or bowel dysfunction, perineal (saddle) numbness, bilateral sciatica, leg weakness. Scan urgently and operate urgently if a large central disc is found.', always: true },
        { t: 'rec', org: 'NICE NG59', strength: 'Standard', text: 'Think about other causes, especially with new or changed symptoms: cancer, infection, trauma and inflammatory disease such as spondyloarthritis.', ref: 'nice-ng59' },
        { t: 'table', head: ['Red flags (look for serious pathology)'], rows: [
          ['Onset under 20 or over 55'], ['Violent trauma'], ['Constant, progressive, non-mechanical pain; thoracic pain'],
          ['History of cancer, prolonged steroids, drug misuse, immunosuppression, HIV'], ['Fever, systemically unwell, weight loss'],
          ['Widespread neurology, structural deformity']
        ], credit: 'Apley & Solomon 10e, Box 18.3.' }
      ],
      refs: ['nice-ng59', 'apley10-ch18']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'rec', org: 'NICE NG59', strength: 'Standard', text: 'Do not routinely image in non-specialist settings. In specialist care, image only if the result is likely to change management.', ref: 'nice-ng59', always: true },
        { t: 'list', items: [
          'MRI is the investigation of choice; CT myelogram if MRI is contraindicated.',
          'Suspected cauda equina: emergency MRI, whatever the time of day.',
          'Disc bulges are common in people without symptoms: treat the patient, not the scan.'
        ], always: true }
      ],
      refs: ['nice-ng59', 'apley10-ch18']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'figure', src: 'figures/apley-18-32-disc-lesions.webp', caption: 'Disc lesions: protrusion (annulus intact, bulging), extrusion (annulus and ligament ruptured, disc material in the canal), sequestration (a free fragment), and chronic degeneration with facet displacement.', credit: APLEY('18.32', '514'), always: true },
        { t: 'table', head: ['Location', 'Root affected at L4/5'], rows: [
          ['Central', 'Cauda equina, often bilateral'],
          ['Posterolateral (paracentral)', 'Traversing root: L5'],
          ['Foraminal / far lateral', 'Exiting root: L4']
        ] }
      ],
      refs: ['apley10-ch18']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Situation', 'Plan'], rows: [
          ['Cauda equina syndrome', 'Emergency MRI and decompression'],
          ['Progressive or severe motor deficit', 'Urgent MRI and surgical opinion'],
          ['Sciatica, no red flags', 'Advice to stay active, exercise, NSAID with caution; review'],
          ['Acute severe sciatica', 'Consider epidural local anaesthetic and steroid (NICE)'],
          ['Persistent sciatica, MRI matches', 'Consider decompression (discectomy)']
        ], always: true },
        { t: 'rec', org: 'NICE NG59', strength: 'Standard', text: 'Do not offer gabapentinoids, other antiepileptics, oral corticosteroids or benzodiazepines for sciatica: no overall benefit and a risk of harm. Do not offer opioids for chronic sciatica.', ref: 'nice-ng59', always: true },
        { t: 'rec', org: 'NICE NG59', strength: 'Standard', text: 'NSAIDs for sciatica have limited evidence of benefit and real risks. If used, lowest dose for the shortest time, with gastroprotection considered.', ref: 'nice-ng59' },
        { t: 'rec', org: 'NICE NG59', strength: 'Standard', text: 'Consider epidural injection of local anaesthetic and steroid for acute and severe sciatica. Do not use epidurals for neurogenic claudication from central canal stenosis.', ref: 'nice-ng59' },
        { t: 'rec', org: 'NICE NG59', strength: 'Standard', text: 'Consider spinal decompression when non-surgical treatment has not improved pain or function and imaging matches the sciatica. Do not let BMI, smoking or psychological distress decide whether to refer for a surgical opinion.', ref: 'nice-ng59' },
        { t: 'rec', org: 'NICE NG59', strength: 'Standard', text: 'Do not offer belts or corsets, foot orthotics, traction, acupuncture, ultrasound, TENS or interferential therapy.', ref: 'nice-ng59' }
      ],
      refs: ['nice-ng59']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Confirm the level and side on imaging and make sure it matches the clinical root. Surgery without a clear diagnosis rarely helps.',
          'Microdiscectomy through a unilateral hemilaminotomy: remove ligamentum flavum, retract dura and root medially, remove the extruded fragment.',
          'Mark the level with an image intensifier before opening.'
        ], always: true },
        { t: 'warn', text: 'Wrong-level surgery is a known never-type error: check the level on fluoroscopy and document it.' }
      ],
      refs: ['apley10-ch18']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Mobilise the same or next day.',
          'Check the neurology and bladder function after surgery.',
          'Warn about recurrence and when to return urgently (new weakness, bladder or bowel symptoms).'
        ] }
      ],
      refs: ['apley10-ch18']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'rec', org: 'NICE NG59', strength: 'Standard', text: 'Give self-management advice at every stage and encourage normal activity. Consider group exercise, and manual therapy or cognitive behavioural therapy (CBT) only as part of a package with exercise. Support return to work.', ref: 'nice-ng59', always: true },
        { t: 'p', text: 'Use a risk tool such as STarT Back at first contact: simple advice for low-risk patients, more intensive support for high-risk patients.' }
      ],
      refs: ['nice-ng59']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Notes'], rows: [
          ['Missed cauda equina', 'Permanent bladder, bowel and sexual dysfunction: ask and document'],
          ['Dural tear', 'Recognise and repair at surgery'],
          ['Root injury, wrong level', 'Careful retraction; fluoroscopic level check'],
          ['Recurrent herniation', 'Same level; counsel before surgery'],
          ['Discitis', 'New severe back pain weeks after surgery']
        ], always: true }
      ],
      refs: ['apley10-ch18']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'NICE NG59 Low back pain and sciatica in over 16s (2016, updated 2020).'
        ] }
      ],
      refs: ['nice-ng59']
    },
    { kind: 'references', quick: [] }
  ]
};
