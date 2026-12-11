import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const lumbarSpinalStenosis: Topic = {
  id: 'lumbar-spinal-stenosis',
  title: 'Lumbar Spinal Stenosis',
  area: 'cold',
  category: 'spine',
  region: 'Spine',
  crumb: 'Cold Orthopaedics / Spine / Spine',
  summary: 'Leg pain that comes on with walking and eases on sitting: tell it from vascular claudication, scan, treat, and know when to decompress',
  aliases: ['spinal stenosis', 'neurogenic claudication', 'spinal claudication', 'lumbar canal stenosis', 'LSS', 'central stenosis', 'lateral recess stenosis', 'foraminal stenosis', 'shopping cart sign', 'degenerative spondylolisthesis', 'laminectomy', 'decompression and fusion', 'vascular claudication', 'SPORT trial', 'trefoil canal'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'All content is from one textbook section (Apley and Solomon 10e, chapter 18, pp. 524–526). No NASS, NICE or other guideline was opened.',
    'The 10 mm and 13 mm canal diameters are the book’s “useful guidelines” and the book says they have no reliable clinical correlation.',
    'The 5 mm translation figure for instability on dynamic X-rays is from the book.',
    'The book gives no number for how long conservative care should last before surgery. It says “failure of conservative treatment, loss of activities of daily living and severe neurological symptoms”.',
    'Doses for analgesics or epidural steroid are not given.'
  ],
  updated: '2026-12-11',
  badges: ['Apley 10e'],
  quickCard: {
    basis: 'Apley and Solomon’s System of Orthopaedics and Trauma, 10th ed. (2018), chapter 18',
    look: [
      'Aching, heaviness, numbness in the thighs and legs after standing or walking 5 to 10 minutes. Relief by sitting, squatting or leaning forward. Walking uphill is easier than downhill.',
      'Exam is often normal. Check pedal pulses and skin: normal pulses with no trophic change point to spinal rather than arterial claudication. The older patient can have both.',
      'Rule out vascular claudication, hip disease and peripheral neuropathy.'
    ],
    act: [
      'X-rays first: AP and lateral lumbar and AP pelvis. MRI confirms the stenosis.',
      'Short duration, moderate pain: reassure, simple analgesia, exercise, activity change, epidural steroid.',
      'Failed conservative care, loss of daily activities or severe neurological symptoms: decompression.',
      'Add fusion if there is spondylolisthesis, scoliosis, kyphosis, foraminal stenosis or instability.'
    ],
    flags: [
      'Excise less than 50% of a facet joint to avoid instability.',
      'Vascular claudication is relieved by standing still. Spinal needs flexion.'
    ],
    numbers: [
      'Absolute stenosis: mid-sagittal canal under 10 mm. Relative: 10 to 13 mm.'
    ]
  },
  keyPoints: [
    'Typical story: walking brings on leg pain, sitting or bending forward relieves it.',
    'The canal is smaller in extension and larger in flexion. That is why flexion relieves it.',
    'First tell it from vascular claudication, hip disease and neuropathy.',
    'Most people start with non-operative care. Surgery is posterior decompression.',
    'Fusion is added for slip, deformity or instability, or when the foramen needs decompressing.'
  ],
  refs: ['apley10-ch18'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'list', items: [
          'Stenosis means a narrow canal that squeezes the nerves. It can be congenital (achondroplasia, hypochondroplasia) or acquired.',
          'Acquired: mostly degenerative. Also spondylolysis, spondylolisthesis, after surgery or trauma, infection and metabolic causes.',
          'Degenerative change: facet joints thicken, discs bulge, osteophytes grow and the ligamentum flavum thickens. The normal oval canal becomes trefoil-shaped.',
          'Extension and standing narrow the canal. Flexion widens it. That explains relief on bending forward.',
          'Zones: central (between the facets, dural sac and roots), lateral recess (traversing root, from the dura to the medial pedicle), foraminal (under the pars, exiting root), extraforaminal (far lateral disc compresses a root).'
        ], always: true },
        { t: 'figure', src: 'figures/apley-18-40-stenosis-regions.webp', caption: 'Zones of spinal stenosis: central canal and lateral recess (b), foraminal and extraforaminal regions (c).', credit: APLEY('18.40', '524'), always: true },
        { t: 'figure', src: 'figures/apley-18-41-stenosis-canal.webp', caption: 'Canal shape varies from oval (large capacity) to trefoil (narrow lateral recesses). Myelogram (b, c) shows marked narrowing of the dye column at the stenosis.', credit: APLEY('18.41', '525'), always: true }
      ],
      refs: ['apley10-ch18']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'lumbar-stenosis-pathway', label: 'Leg pain on walking: step-by-step', always: true },
        { t: 'list', items: [
          'More common in women. Aching, heaviness, numbness and pins and needles in the thighs and legs.',
          'Comes on after standing upright or walking 5 to 10 minutes. Relieved by sitting, squatting or leaning against a wall to flex the spine. Uphill walking is easier than downhill.',
          'Foraminal stenosis: symptoms may be one-sided. There may be a history of disc prolapse, chronic backache or spine surgery.',
          'Examination: ask the patient to walk until symptoms appear and re-examine. A neurological deficit is rare. Often the exam is normal.',
          'Vascular claudication: eased by a short rest (about 5 minutes) or by standing still, worse uphill or on a stationary bicycle. Check pedal pulses and the skin for trophic change.',
          'Spinal claudication needs flexion for relief. Exclude vascular claudication, hip joint disease and peripheral neuropathy.'
        ], always: true }
      ],
      refs: ['apley10-ch18']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'First: AP and lateral lumbar spine and an AP pelvis. They show alignment, disc degeneration, spondylolisthesis, fractures, and the hips and sacroiliac joints.',
          'Dynamic lateral X-rays (flexion and extension): more than 5 mm translation suggests instability. Oblique views show pars defects.',
          'Canal size: absolute stenosis is a mid-sagittal diameter under 10 mm. Relative: 10 to 13 mm. These do not correlate reliably with symptoms.',
          'MRI confirms the stenosis and its site: central, lateral recess or foraminal. Supine MRI can understate a slip.'
        ], always: true },
        { t: 'figure', src: 'figures/apley-18-42-stenosis-mri.webp', caption: 'L4/5 degenerative spondylolisthesis with stenosis: standing lateral X-ray (a), sagittal MRI (b; the slip is less in the supine MRI), and axial MRI showing lateral recess stenosis from facet hypertrophy (c).', credit: APLEY('18.42', '526'), always: true }
      ],
      refs: ['apley10-ch18']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Zone', 'What is squeezed', 'Typical pattern'], rows: [
          ['Central', 'Dural sac and roots (between the facet joints)', 'Aching, heaviness, numbness in the thighs and legs on walking'],
          ['Lateral recess', 'Traversing root', 'Facet hypertrophy and subfacet narrowing (see MRI)'],
          ['Foraminal', 'Exiting root under the pars', 'May be one-sided. Needs fusion to decompress'],
          ['Extraforaminal', 'Root outside the foramen', 'Far lateral disc protrusion']
        ], credit: 'Apley 10e, chapter 18, p. 524. Summarised.', always: true }
      ],
      refs: ['apley10-ch18']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Situation', 'Plan'], rows: [
          ['Short symptoms, moderate pain', 'Conservative first: reassure and educate, paracetamol and NSAIDs, non-impact exercise and fitness, activity change, epidural steroid injection'],
          ['Failed conservative care, loss of daily activities, severe neurological symptoms', 'Surgery'],
          ['Central stenosis', 'Laminectomy'],
          ['Lateral recess stenosis', 'Undercutting facetectomy and removal of ligamentum flavum. Excise less than 50% of the facet joint and protect the pars'],
          ['Foraminal stenosis', 'Fusion to decompress and keep the foramen open'],
          ['Spondylolysis, spondylolisthesis, scoliosis or kyphosis', 'Decompression with fusion'],
          ['Both spinal and arterial claudication suspected', 'Assess both. The older patient can have both']
        ], credit: 'Apley 10e, chapter 18, p. 526. Summarised.', always: true },
        { t: 'pearl', text: 'The SPORT trial confirmed that surgery was cost-effective compared with non-operative treatment over 4 years for spinal stenosis (as quoted by Apley).', always: true }
      ],
      refs: ['apley10-ch18']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Posterior decompression is the mainstay.',
          'Take care to remove less than 50% of the facet joints and avoid damage to the pars interarticularis. Otherwise iatrogenic instability needs fusion.',
          'Foraminal stenosis and stenosis with slip or deformity need fusion with decompression.'
        ], always: true }
      ],
      refs: ['apley10-ch18']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'p', text: 'No post-operative protocol was found in the source.' }
      ],
      refs: ['apley10-ch18']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'Non-operative care includes a non-impact exercise programme, aerobic fitness and activity modification. No other rehabilitation protocol was found in the source.' }
      ],
      refs: ['apley10-ch18']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'list', items: [
          'Iatrogenic instability if more than 50% of a facet joint is removed or the pars is damaged. It needs fusion.',
          'Other surgical complications were not described in the source section.'
        ] }
      ],
      refs: ['apley10-ch18']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'No guideline-body document for lumbar spinal stenosis was opened. Content is from Apley 10e chapter 18 only.' },
        { t: 'link', to: '/topic/lumbar-disc-herniation', label: 'Lumbar disc herniation and sciatica', sub: 'Cauda equina red flags and NICE NG59', always: true },
        { t: 'link', to: '/topic/cervical-myelopathy', label: 'Cervical myelopathy', sub: 'The neck equivalent', always: true }
      ],
      refs: ['apley10-ch18']
    },
    { kind: 'references', quick: [] }
  ]
};
