import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const frozenShoulder: Topic = {
  id: 'frozen-shoulder',
  title: 'Frozen Shoulder (Adhesive Capsulitis)',
  area: 'cold',
  category: 'shoulder-elbow',
  region: 'Shoulder',
  crumb: 'Cold Orthopaedics / Shoulder & Elbow / Shoulder',
  summary: 'Painful, stiff shoulder in all directions: diagnose, stage, treat',
  aliases: ['adhesive capsulitis', 'frozen shoulder', 'stiff shoulder', 'hydrodilatation', 'manipulation under anaesthesia', 'capsular release', 'MUA', 'diabetes shoulder'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'No AAOS, BOA or NICE graded guideline was found for frozen shoulder. Evidence shown is the UK FROST trial plus Apley; no body grade exists.',
    'Natural history (about 18 months, up to 40% with mild to moderate symptoms) is from Apley; the underlying studies were not opened.',
    'Hydrodilatation volume (50–200 mL) and the steroid injection advice are from Apley; no guideline body document on frozen shoulder was opened.',
    'UK FROST compared three treatments at 12 months; the trial did not include hydrodilatation.'
  ],
  updated: '2026-12-11',
  badges: ['UK FROST 2020', 'Apley 10e'],
  quickCard: {
    basis: 'UK FROST trial (HTA 2020) · Apley 10e ch. 13 (no formal guideline opened)',
    look: [
      'Pain and stiffness in all directions, active and passive. Cannot sleep on the shoulder. X-ray is normal.',
      'Three phases: painful, stiff, then thawing. The whole course is usually about 18 months.'
    ],
    act: [
      'Explain the natural history. Most people recover.',
      'Early structured physiotherapy with a steroid injection is low in cost and as good as surgery on the shoulder score (UK FROST).',
      'If it does not settle, manipulation under anaesthesia or arthroscopic capsular release are both options. Differences were small and not clinically important.'
    ],
    flags: [
      'Diabetic with a stiff shoulder: exclude infection.',
      'Stiff in one direction only, or after a fracture or dislocation: this is not frozen shoulder. Look for a block, arthritis or a locked dislocation.'
    ],
    numbers: [
      'Oxford Shoulder Score at 12 months: capsular release vs manipulation 2.01 points; vs physiotherapy with injection 3.06. None reached the clinically important level.',
      'Manipulation was the most cost-effective option (£6,984 per QALY); capsular release cost most and carried the most risk.'
    ]
  },
  keyPoints: [
    'Frozen shoulder is a diagnosis you make at the bedside: painful, stiff in every direction, normal X-ray.',
    'It runs in three phases over about 18 months. Stage decides advice.',
    'Look for diabetes, thyroid disease and Dupuytren’s disease.',
    'Early physiotherapy with a steroid injection is a sensible first step. Surgery is not clearly better.',
    'Rule out other causes of a stiff shoulder before you name it.'
  ],
  refs: ['ukfrost-hta-2020', 'apley10-ch13'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'table', head: ['Phase', 'What the patient feels'], rows: [
          ['1. Painful', 'Pain rises, worse at night. Movement is lost.'],
          ['2. Stiff', 'Pain eases. Stiffness stays and may last 6 to 12 months.'],
          ['3. Thawing', 'Movement slowly returns. Some stiffness and pain may persist.']
        ], credit: 'Apley & Solomon 10e, ch. 13 (Figure 13.19).', always: true },
        { t: 'figure', src: 'figures/apley-13-19-frozen-shoulder-natural-history.webp', caption: 'Natural history of frozen shoulder: pain rises and then falls, while range of movement is lost and then slowly regained.', credit: APLEY('13.19', '365'), always: true }
      ],
      detailed: [
        { t: 'p', text: 'The cause is unknown. The tissue changes look like Dupuytren’s disease. It is more common with diabetes, Dupuytren’s disease, high cholesterol, thyroid disease, and after neurosurgery.' },
        { t: 'p', text: 'It usually settles by itself after about 18 months. Up to 40% still have mild or moderate symptoms later.' }
      ],
      refs: ['apley10-ch13']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'frozen-shoulder-pathway', label: 'Stiff shoulder: is it frozen shoulder? Step-by-step', always: true },
        { t: 'list', items: [
          'Both active and passive movement are limited in all directions. Look for a hard end-point.',
          'Compare with the other shoulder. External rotation is lost early.',
          'Ask about diabetes, thyroid disease, Dupuytren’s disease and earlier injury or surgery.'
        ], always: true }
      ],
      refs: ['apley10-ch13']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'X-ray is normal in frozen shoulder. Take AP and axillary views to exclude arthritis, a locked posterior dislocation, calcific deposits or a tumour.',
          'MRI or ultrasound is not needed to make the diagnosis.'
        ], always: true }
      ],
      refs: ['apley10-ch13']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Not frozen shoulder if…', 'Think of'], rows: [
          ['Fever, hot joint, diabetic or unwell', 'Infection (septic arthritis)'],
          ['Stiffness after fracture or surgery', 'Post-traumatic stiffness'],
          ['Arm locked in internal rotation after a fit or shock', 'Locked posterior dislocation'],
          ['Pain, swelling, skin and temperature change in the arm', 'Complex regional pain syndrome (reflex sympathetic dystrophy)'],
          ['Weakness with preserved passive range', 'Rotator cuff tear']
        ], credit: 'Apley & Solomon 10e, ch. 13.', always: true }
      ],
      refs: ['apley10-ch13']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'pathway', id: 'frozen-shoulder-treatment', label: 'Treatment ladder for frozen shoulder', always: true },
        { t: 'rec', org: 'UK FROST (Brealey 2020)', strength: 'Moderate', text: 'In 503 adults, the three treatments (capsular release, manipulation under anaesthesia, early physiotherapy with steroid injection) gave similar shoulder scores at 12 months. None of the differences reached the clinically important threshold. Manipulation was the most cost-effective and capsular release the most costly.', ref: 'ukfrost-hta-2020' },
        { t: 'pearl', text: 'Most people get better. Say so first. It keeps expectations realistic and reduces repeated visits.' }
      ],
      refs: ['ukfrost-hta-2020', 'apley10-ch13']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Manipulation under anaesthesia: gentle stretching, sometimes with a steroid injection into the joint. Risk is a fracture or a rotator cuff tear, so it is done slowly.',
          'Arthroscopic capsular release: cuts the tight capsule. Highest cost and risk in UK FROST.',
          'Hydrodilatation (stretching the capsule with 50–200 mL of fluid) is described in Apley.'
        ], always: true }
      ],
      refs: ['ukfrost-hta-2020', 'apley10-ch13']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'After manipulation or release, start movement exercises the same day or the next day.',
          'Plan physiotherapy for several weeks so the range is kept.'
        ] }
      ],
      refs: ['apley10-ch13']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'list', items: [
          'Explain the three phases and that recovery takes months.',
          'Pendulum exercises and gentle stretching within pain limits. The benefit of physiotherapy alone is unproven in Apley, but UK FROST used early structured physiotherapy with a steroid injection and found it effective and low in cost.',
          'Simple pain relief. A steroid injection can help the painful phase.'
        ], always: true }
      ],
      refs: ['ukfrost-hta-2020', 'apley10-ch13']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'list', items: [
          'More than half of patients have some residual restriction (Apley).',
          'Manipulation: humeral fracture or cuff tear.',
          'Capsular release: the highest risk in UK FROST.'
        ] }
      ],
      refs: ['apley10-ch13', 'ukfrost-hta-2020']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'UK FROST trial (HTA 2020) is the main evidence. No guideline body document on frozen shoulder was opened.'
        ] },
        { t: 'link', to: '/topic/rotator-cuff-tear', label: 'Rotator cuff tear and shoulder pain', sub: 'Painful but not stiff: examine each tendon', always: true }
      ],
      refs: ['ukfrost-hta-2020']
    },
    { kind: 'references', quick: [] }
  ]
};
