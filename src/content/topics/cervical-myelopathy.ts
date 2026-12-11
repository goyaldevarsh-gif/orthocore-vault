import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const cervicalMyelopathy: Topic = {
  id: 'cervical-myelopathy',
  title: 'Cervical Myelopathy (Degenerative)',
  area: 'cold',
  category: 'spine',
  region: 'Spine',
  crumb: 'Cold Orthopaedics / Spine / Spine',
  summary: 'Clumsy hands and a stiff gait: recognise cord compression, scan, score, and decide who needs decompression',
  aliases: ['cervical spondylotic myelopathy', 'CSM', 'degenerative cervical myelopathy', 'DCM', 'cord compression', 'myelopathic hand', 'finger escape sign', 'grip and release test', 'Hoffmann sign', 'Tromner sign', 'Pavlov ratio', 'OPLL', 'ossification of the posterior longitudinal ligament', 'JOA score', 'Japanese Orthopaedic Association', 'laminoplasty', 'ACDF', 'neck stenosis', 'clumsy hands'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'All content is from one textbook section (Apley and Solomon 10e, chapter 17, pp. 475–478). No AO Spine, NASS or WFNS guideline was opened.',
    'The JOA table is copied as printed in the book (Box 17.1). The book labels the whole system as the JOA evaluation system for cervical myelopathy (total 17).',
    'The book does not give cut-offs for mild, moderate or severe, nor a timing for surgery beyond “progressive” and “acute severe”. None are invented.',
    'Surgical technique (anterior versus posterior) is named only. No details or implant choices are given.'
  ],
  updated: '2026-12-11',
  badges: ['Apley 10e'],
  quickCard: {
    basis: 'Apley and Solomon’s System of Orthopaedics and Trauma, 10th ed. (2018), chapter 17',
    look: [
      'Hand clumsiness, numbness, weak or stiff legs, unsteady gait, neck pain. Bladder or bowel problems in severe cases.',
      'Look for upper motor neuron signs in the legs (tone, brisk reflexes, clonus), Hoffmann or Trömner sign, finger escape, slow grip-and-release. About one in five patients with myelopathy lacks the pyramidal signs.',
      'MRI is the gold standard. Lateral X-ray: canal under 11 mm, or Pavlov ratio under 0.8, suggests stenosis.'
    ],
    act: [
      'Acute severe myelopathy is a surgical emergency: immediate decompression.',
      'Progressive myelopathy: consider surgery. It usually stops further decline. Aim to decompress before permanent cord damage.',
      'Non-operative care (analgesics, collar, isometric exercises, gait training) suits only a limited group. Avoid manipulation and traction.'
    ],
    flags: [
      'Long duration of symptoms before surgery predicts a worse result.',
      'Rule out MS, ALS, syringomyelia and spinal cord tumour.'
    ],
    numbers: [
      'JOA score total 17: upper limb 4, lower limb 4, sensation 6, bladder 3.'
    ]
  },
  keyPoints: [
    'Degenerative cord compression is the commonest cause of spinal cord dysfunction in adults.',
    'Think of it in any older patient with clumsy hands and a changed gait.',
    'Examine for upper motor neuron signs. Absence of signs does not exclude it.',
    'MRI confirms. T2 signal change correlates poorly with severity.',
    'Progressive or severe: decompress. Duration of symptoms predicts a poor outcome.'
  ],
  refs: ['apley10-ch17'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'Ageing of the neck narrows the canal: disc height loss, posterior osteophytes, facet wear, thick ligamentum flavum, ossification of the posterior longitudinal ligament (OPLL), slipped vertebrae.',
          'Cord damage comes from direct pressure and from poor blood supply. Moving the neck (dynamic factors) adds to it.',
          'The cord is about 8 mm wide (C3 to C7). A canal narrower than 11 mm suggests stenosis. Many normal people have small canals and are at risk if more narrowing occurs.',
          'Rare causes: dysplasia such as achondroplasia, Hirayama disease, athetoid cerebral palsy.'
        ], always: true },
        { t: 'figure', src: 'figures/apley-17-28-myelopathy-features.webp', caption: 'Features of degenerative cervical myelopathy: osteophytes, disc loss, thickened ligamentum flavum, OPLL, hypermobility and cord compression with cavitation.', credit: APLEY('17.28', '476'), always: true }
      ],
      refs: ['apley10-ch17']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'cervical-myelopathy-pathway', label: 'Suspected myelopathy: step-by-step', always: true },
        { t: 'list', items: [
          'Symptoms: neck pain, arm pain, numbness, pins and needles, weakness and clumsiness in the arms and legs.',
          'Hand: clumsiness is one of the commonest complaints. Finger escape sign and trouble with the grip-and-release test make up the “myelopathic hand”.',
          'Gait: broad-based and unstable, short steps, slow.',
          'Neck extension can trigger symptoms. Some patients present after a hyperextension injury.',
          'Leg spasms and sometimes clonus. Bladder or bowel disturbance in severe cases.',
          'Legs: look for upper motor neuron signs: more tone, brisk reflexes, clonus.',
          'Sensation: loss of pain and temperature (spinothalamic tract) or of vibration and position sense (posterior columns), depending on which part is compressed.',
          'Hoffmann sign: flick the tip of the middle or ring finger. The thumb flexes. Trömner sign: tap the volar tip of the middle finger and the thumb and index finger flex. Both mean an upper motor neuron lesion above C5 or C6.',
          'Hyperreflexia and Hoffmann have the highest sensitivity. Pyramidal signs may be absent in about one fifth of patients.',
          'Usually slowly progressive, but a patient with long-standing symptoms can suddenly worsen. That is urgent.'
        ], always: true }
      ],
      refs: ['apley10-ch17']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Lateral X-ray: measure the front-to-back canal diameter, from the back of the vertebral body to the base of the spinous process. Under 11 mm strongly supports stenosis.',
          'Pavlov ratio: canal diameter divided by vertebral body diameter at the same level. It is not changed by magnification. Under 0.8 is abnormal.',
          'MRI is the gold standard. It shows the cord, grades the compression and excludes other causes.',
          'Cord signal change on T2 can mean oedema, gliosis, demyelination or myelomalacia. It is not always present and correlates poorly with severity and outcome.',
          'CT myelography shows bone detail better than MRI. MRI is limited for facet joint arthropathy.',
          'Diffusion tensor imaging gives more information about cord integrity.',
          'Nerve conduction studies may help locate the level and exclude neuropathy.'
        ], always: true },
        { t: 'figure', src: 'figures/apley-17-29-myelopathy-mri.webp', caption: 'Sagittal T2 MRI of a 69-year-old man with spinal stenosis and myelopathy: multilevel degeneration and a bright cord signal at C5–C6.', credit: APLEY('17.29', '478'), always: true }
      ],
      refs: ['apley10-ch17']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'p', text: 'The JOA system scores function out of 17. The book recommends the JOA Cervical Myelopathy Evaluation Questionnaire (JOACMEQ) and the Neck Disability Index (NDI) for evaluating patients and outcomes.', always: true },
        { t: 'table', head: ['JOA domain', 'Score and meaning'], rows: [
          ['I Upper limb function', '0 cannot eat with spoon or chopsticks. 1 spoon only. 2 chopsticks, inadequately. 3 chopsticks, awkwardly. 4 normal'],
          ['II Lower limb function', '0 cannot walk. 1 needs cane or aid on the flat. 2 needs cane or aid on stairs. 3 walks without aid but slowly. 4 normal'],
          ['III Sensation (upper limb, lower limb, trunk; each scored)', '0 apparent loss. 1 minimal loss. 2 normal'],
          ['IV Bladder', '0 complete retention. 1 severe disturbance (poor emptying, straining, dribbling). 2 mild (frequency, hesitancy). 3 normal']
        ], credit: 'Apley 10e, Box 17.1, p. 477 (Japanese Orthopaedic Association evaluation system for cervical myelopathy; total 17 points).', always: true }
      ],
      refs: ['apley10-ch17']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Situation', 'Plan'], rows: [
          ['Acute, severe myelopathy', 'Surgical emergency. Immediate decompression'],
          ['Progressive myelopathy', 'Consider surgery. It usually prevents further deterioration and improves neurological outcome and quality of life'],
          ['Mild and stable', 'Conservative: analgesics, collar, isometric exercises, gait training. The book says the indications for non-operative care seem limited because progression is unpredictable'],
          ['OPLL, severe or progressive', 'Surgical decompression'],
          ['OPLL: cord signal change on MRI', 'For OPLL the book advises surgery before intramedullary signal change appears'],
          ['Treatments to avoid', 'Manipulation and traction. Epidural injections can be effective but spinal cord infarction has been reported']
        ], credit: 'Apley 10e, chapter 17, pp. 475–478. Summarised.', always: true },
        { t: 'warn', text: 'Avoid manipulation and traction in cervical myelopathy.', always: true },
        { t: 'p', text: 'The longer the symptoms last before surgery, the worse the outcome. It is still hard to predict who benefits most.' }
      ],
      refs: ['apley10-ch17']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Aim: decompress the cord before permanent damage.',
          'Approach: anterior or posterior. Combined posterior decompression and reconstruction with pedicle or lateral mass screws may help with local kyphosis, instability and revision surgery.',
          'OPLL (laminoplasty example): the laminae are split on one side and the posterior arch is opened like a door, which enlarges the canal.'
        ], always: true }
      ],
      refs: ['apley10-ch17']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'p', text: 'No post-operative protocol was found in the source.' }
      ],
      refs: ['apley10-ch17']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'Non-operative care includes isometric exercises and gait training. No other rehabilitation protocol was found in the source.' }
      ],
      refs: ['apley10-ch17']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'list', items: [
          'Progression to permanent cord damage if decompression is late.',
          'Spinal cord infarction has been reported after epidural injection.',
          'Surgical complications were not described in the source section.'
        ] }
      ],
      refs: ['apley10-ch17']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'No guideline-body document for degenerative cervical myelopathy was opened. Content is from Apley 10e chapter 17 only.' },
        { t: 'link', to: '/topic/cervical-spine-injury', label: 'Cervical spine injury', sub: 'After trauma', always: true },
        { t: 'link', to: '/topic/lumbar-spinal-stenosis', label: 'Lumbar spinal stenosis', sub: 'The lower spine equivalent', always: true }
      ],
      refs: ['apley10-ch17']
    },
    { kind: 'references', quick: [] }
  ]
};
