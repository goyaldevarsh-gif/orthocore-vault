import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const rotatorCuff: Topic = {
  id: 'rotator-cuff-tear',
  title: 'Rotator Cuff Tear and Shoulder Pain',
  area: 'cold',
  category: 'shoulder-elbow',
  region: 'Shoulder',
  crumb: 'Cold Orthopaedics / Shoulder & Elbow / Shoulder',
  summary: 'Painful shoulder: examine the cuff, choose scan, physiotherapy or repair',
  aliases: ['rotator cuff', 'supraspinatus tear', 'impingement', 'subacromial pain', 'painful arc', 'Jobe', 'empty can', 'lag sign', 'belly press', 'lift-off', 'cuff repair', 'massive cuff tear', 'shoulder pain'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'AAOS 2025 recommendations were read from the guideline web page. The last part of the page (about 20,000 characters) could not be loaded, so any recommendation there is not quoted.',
    'Test accuracy (full can 75%, empty can 70%) and the 40° external rotation lag rule are from Shoulderology (Itoi 2023); the original studies were not opened.',
    'Goutallier fatty-infiltration grades and Cofield tear-size grades are not defined here because no opened source gave the definitions.',
    'Share of asymptomatic people with a cuff abnormality on MRI: Apley says up to a third; exact age bands not quoted.'
  ],
  updated: '2026-12-11',
  badges: ['AAOS 2025', 'Apley 10e'],
  quickCard: {
    basis: 'AAOS Management of Rotator Cuff Injuries guideline (Aug 2025) · Apley 10e ch. 13',
    look: [
      'Pain on lifting the arm, a painful arc (about 60° to 120°), night pain. Weakness points to a tear.',
      'Test each tendon: empty can or full can (supraspinatus), external rotation lag (infraspinatus), lift-off or belly press (subscapularis).',
      'X-ray first. Ultrasound or MRI if a tear would change treatment.'
    ],
    act: [
      'Small or medium full-thickness tear, or pain with a normal-strength shoulder: start with physiotherapy. Surgery and physiotherapy both improve pain and function.',
      'A single steroid injection helps in the short term.',
      'Surgery: pain or weakness not settling after about 3 months, or a young patient with an acute full-thickness tear.',
      'Massive tear that cannot be repaired and has failed treatment: consider reverse shoulder replacement.'
    ],
    flags: [
      'Sudden loss of active abduction after a fall or dislocation: acute tear, early scan and referral.',
      'Neck pain, arm numbness, chest pain or a hot swollen joint: do not label as cuff.'
    ],
    numbers: [
      'Up to a third of people with no symptoms have a cuff abnormality on MRI: always match the scan to the examination.',
      'Arthroscopic and open repair give the same long-term result (AAOS, strong). Routine acromioplasty with repair is not recommended (moderate).'
    ]
  },
  keyPoints: [
    'Most shoulder pain in adults is subacromial: tendinitis, partial tear or full-thickness tear form one spectrum.',
    'Examine each tendon separately. Weakness matters more than pain.',
    'A scan finding without matching symptoms is common. Treat the patient, not the picture.',
    'Start with physiotherapy for most tears. Repair for failed treatment, active young patients and acute tears.',
    'Use the cuff and shoulder-pain pathways below to decide scan, injection and referral.'
  ],
  refs: ['aaos-rotator-cuff-2025', 'apley10-ch13', 'itoi-shoulderology-2023'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'table', head: ['Tendon', 'Job', 'What fails when torn'], rows: [
          ['Supraspinatus (most common tear)', 'Starts arm lift (abduction)', 'Weak abduction at 90°; empty or full can test'],
          ['Infraspinatus and teres minor', 'Turn the arm outward (external rotation)', 'External rotation lag; hornblower’s sign if both are torn'],
          ['Subscapularis', 'Turn the arm inward (internal rotation)', 'Cannot lift hand off the back; weak belly press']
        ], credit: 'Itoi, Shoulderology 2023, ch. 2; Apley & Solomon 10e, ch. 13.', always: true },
        { t: 'figure', src: 'figures/apley-13-6-impingement.webp', caption: 'Impingement: when the arm is lifted, the supraspinatus tendon and the bursa above it are squeezed under the coracoacromial arch. (a) Arm at rest. (b) Arm abducted.', credit: APLEY('13.6', '356'), always: true }
      ],
      detailed: [
        { t: 'p', text: 'The condition runs along one line: tendon irritation (tendinitis), then a partial tear, then a full-thickness tear, then a massive tear with secondary arthritis. Pain, weakness and stiffness feed each other, as Apley shows in the “vicious spiral” of cuff disease. A full-thickness tear in a patient over 70 may be painless.' },
        { t: 'p', text: 'Tears tend to grow. In Shoulderology, about 47% of tears had progressed over roughly 19 months. Risk factors were a full-thickness tear, a medium-size tear and smoking.' }
      ],
      refs: ['apley10-ch13', 'itoi-shoulderology-2023']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'shoulder-pain-pathway', label: 'Shoulder pain: step-by-step from history to plan', always: true },
        { t: 'table', head: ['Test', 'How', 'Positive means'], rows: [
          ['Painful arc', 'Patient lifts the arm to the side', 'Pain between about 60° and 120°: subacromial problem'],
          ['Empty can (Jobe)', 'Arms at 90° in the scapular plane, thumbs down; press down against resistance', 'Weakness: supraspinatus tear. Full can (thumbs up) hurts less; accuracy 75% full can, 70% empty can'],
          ['External rotation lag', 'Hold the arm in maximum external rotation, elbow at the side; ask the patient to hold it', 'Arm drifts back: infraspinatus tear. A lag over 40° suggests teres minor is also torn'],
          ['Lift-off', 'Hand on the lower back; lift it away from the back', 'Cannot lift: subscapularis tear'],
          ['Belly press', 'Press the belly with the elbow in front of the body', 'Elbow drops back, wrist flexes: subscapularis weakness'],
          ['Drop arm', 'Passively abduct the arm; ask the patient to lower it slowly', 'Arm drops suddenly: large tear']
        ], credit: 'Itoi, Shoulderology 2023, ch. 2; Apley & Solomon 10e, ch. 13.', always: true },
        { t: 'figure', src: 'figures/apley-13-9-painful-arc.webp', caption: 'Painful arc: pain begins about 60° of abduction and eases beyond 120°.', credit: APLEY('13.9', '358') },
        { t: 'figure', src: 'figures/apley-13-11-cuff-weakness-tests.webp', caption: 'Tests for cuff weakness: (a,b) Jobe’s test for supraspinatus; (c) infraspinatus; (d) lift-off for subscapularis.', credit: APLEY('13.11', '359') }
      ],
      detailed: [
        { t: 'figure', src: 'figures/apley-13-10-torn-supraspinatus.webp', caption: 'Torn supraspinatus. (a–d) Partial tear: after pain is relieved by local anaesthetic the patient can abduct. (e–g) Complete tear: active abduction stays impossible, but the arm can be held up once lifted passively.', credit: APLEY('13.10', '359') },
        { t: 'p', text: 'A local anaesthetic injection into the subacromial space helps separate pain from weakness. If active abduction is now possible, the tear is partial. If it is still impossible, a full-thickness tear is likely.' }
      ],
      refs: ['apley10-ch13', 'itoi-shoulderology-2023']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Start with X-rays: AP, and an axillary or scapular-Y view. Early on they are normal. Later look for narrowing of the space under the acromion, a spur and sclerosis at the tendon insertion, and the head riding up.',
          'MRI, MR arthrography, CT arthrography or ultrasound can all show the tear (AAOS). Choose by availability and by what the result will change.',
          'Do not order a scan to “screen”. About a third of people without symptoms have a cuff abnormality (Apley).'
        ], always: true },
        { t: 'figure', src: 'figures/apley-13-12-cuff-xray-mri.webp', caption: '(a) Early cuff disease: a thin band of sclerosis at the supraspinatus insertion and a narrowed subacromial space. (b) Large tear: the head rides up and the space is almost lost. (c) MRI: thickened supraspinatus with erosion at its insertion.', credit: APLEY('13.12', '360'), always: true }
      ],
      refs: ['aaos-rotator-cuff-2025', 'apley10-ch13']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Type', 'Pattern', 'What it means for you'], rows: [
          ['Tendinitis or impingement', 'Painful arc, strength normal', 'Physiotherapy, activity change, one injection if needed'],
          ['Partial tear', 'Painful arc; active abduction possible once pain is relieved', 'Usually the same as tendinitis'],
          ['Full-thickness tear', 'Weakness; cannot abduct even after local anaesthetic', 'Physiotherapy first for small or medium tears; repair if it fails'],
          ['Massive tear', 'Several tendons, head rides up', 'Often not repairable; consider reverse replacement if treatment fails']
        ], credit: 'Apley & Solomon 10e, ch. 13; AAOS 2025.', always: true }
      ],
      detailed: [
        { t: 'p', text: 'Acromion shape (Bigliani types I, II, III: flat, curved, hooked) is described in Apley as a factor in impingement. Muscle fatty change on MRI or CT (Goutallier grading) predicts a poor repair result; see the Review checklist, as the grade definitions were not available in an opened source.' }
      ],
      refs: ['apley10-ch13', 'aaos-rotator-cuff-2025']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'pathway', id: 'cuff-tear-decision', label: 'Confirmed or likely cuff tear: treat or refer?', always: true },
        { t: 'rec', org: 'AAOS 2025', strength: 'Strong', text: 'For small to medium full-thickness tears, both physiotherapy and surgery improve pain and function. Discuss both with the patient.', ref: 'aaos-rotator-cuff-2025' },
        { t: 'rec', org: 'AAOS 2025', strength: 'Moderate', text: 'A single corticosteroid injection gives short-term relief. Routine acromioplasty is not recommended at the time of cuff repair.', ref: 'aaos-rotator-cuff-2025' },
        { t: 'rec', org: 'AAOS 2025', strength: 'Strong', text: 'Arthroscopic and open repair have no long-term difference. Double-row repair is not recommended on the basis of patient-reported outcomes. Prolotherapy is not recommended.', ref: 'aaos-rotator-cuff-2025' },
        { t: 'rec', org: 'AAOS 2025', strength: 'Consensus', text: 'Reverse shoulder arthroplasty may be considered for a massive tear that cannot be repaired after failed treatment.', ref: 'aaos-rotator-cuff-2025' },
        { t: 'warn', text: 'A scan that shows a tear does not decide surgery. Match it with weakness and what the patient cannot do.' }
      ],
      refs: ['aaos-rotator-cuff-2025']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Indications (Apley): symptoms not settling after about 3 months of treatment, or a young patient with a full-thickness tear.',
          'Repair can be arthroscopic or open. About 80% of patients are satisfied with pain relief (Apley).',
          'Massive irreparable tear after failed treatment: reverse shoulder replacement.'
        ], always: true }
      ],
      detailed: [
        { t: 'p', text: 'Acute rupture in an older patient is often painless and may not need repair. In a young patient an acute rupture is repaired early, because delay makes the tendon harder to bring back to bone.' }
      ],
      refs: ['apley10-ch13', 'aaos-rotator-cuff-2025']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'No source on rehabilitation after cuff repair was opened for this topic. Follow your surgeon’s protocol.',
          'Avoid pushing a painful arm into forced abduction at home.'
        ] }
      ],
      refs: ['apley10-ch13']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'list', items: [
          'Physiotherapy is the first step for most patients: posture, strengthening of the cuff and scapular muscles, and a gradual return to overhead use.',
          'Anti-inflammatory tablets help pain in the short term.',
          'Review after about 3 months. If pain and weakness persist, scan and refer.'
        ], always: true }
      ],
      refs: ['apley10-ch13', 'aaos-rotator-cuff-2025']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Problem', 'Note'], rows: [
          ['Tear grows', 'About 47% progressed over around 19 months in one series (Shoulderology): full-thickness, medium size and smoking raise the risk'],
          ['Secondary arthritis', 'A long-standing massive tear lets the head ride up and wear the joint'],
          ['Stiffness', 'Can follow injury or surgery; see Frozen Shoulder']
        ], credit: 'Itoi, Shoulderology 2023, ch. 2; Apley & Solomon 10e, ch. 13.', always: true }
      ],
      refs: ['apley10-ch13', 'itoi-shoulderology-2023']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'AAOS. Management of Rotator Cuff Injuries (August 2025): see the Guidelines library.',
          'Frozen shoulder is a separate topic.'
        ] },
        { t: 'link', to: '/topic/frozen-shoulder', label: 'Frozen shoulder', sub: 'Stiff and painful in all directions', always: true }
      ],
      refs: ['aaos-rotator-cuff-2025']
    },
    { kind: 'references', quick: [] }
  ]
};
