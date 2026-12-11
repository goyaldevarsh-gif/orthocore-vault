import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const tennisElbow: Topic = {
  id: 'tennis-elbow',
  title: 'Tennis Elbow (Lateral Epicondylitis)',
  area: 'cold',
  category: 'shoulder-elbow',
  region: 'Elbow',
  crumb: 'Cold Orthopaedics / Shoulder & Elbow / Elbow',
  summary: 'Pain on the outer elbow: how to diagnose it, what helps, and when to think of something else',
  aliases: ['tennis elbow', 'lateral epicondylitis', 'lateral epicondylosis', 'lateral elbow tendinopathy', 'ECRB', 'Maudsley test', 'Mill’s sign', 'golfer’s elbow', 'medial epicondylitis', 'steroid injection elbow', 'PRP elbow', 'radial tunnel syndrome'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'No AAOS, BOA or NICE graded guideline was found for tennis elbow. The CSES 2022 position statement is the best body source; it is shown with its own strength label.',
    'The Apley chapter (pp. 392–393) and the Canadian Shoulder and Elbow Society position statement (2022) disagree on physiotherapy and injections. Both are shown. The position statement covers non-operative care only and did not review shockwave, laser, acupuncture or braces.',
    'The position statement was read from a web page. Only the headline recommendations and evidence grades were available. Its full text, tables and references were not opened.',
    'No surgical guideline or imaging guideline was opened. Imaging advice is from Apley only.',
    'Golfer’s elbow and distal biceps tendinopathy are only mentioned in one line each, from Apley.'
  ],
  updated: '2026-12-11',
  badges: ['CSES 2022', 'Apley 10e'],
  quickCard: {
    basis: 'Canadian Shoulder and Elbow Society position statement on non-operative management (Can J Surg 2022) · Apley & Solomon 10e, ch. 14',
    look: [
      'Gradual pain over the outer elbow, worse with lifting, gripping or shaking hands. Age 40 to 55. Full elbow movement.',
      'Tender in front of the lateral epicondyle. Pain on resisted middle-finger extension (Maudsley) or on elbow extension in pronation with a flexed wrist (Mill).'
    ],
    act: [
      'Explain: 90% settle by themselves within 12 months.',
      'Avoid triggers. Apley adds eccentric loading of the wrist extensors and a wrist splint for pain.',
      'Steroid injection helps for a short time. Recurrence is common and the elbow is more likely to hurt later.',
      'If pain persists despite good non-operative care: debridement of the tendon.'
    ],
    flags: [
      'Sudden painful onset suggests an acute tendon rupture. Needs surgical review.',
      'Long-standing and not improving: think of radial tunnel syndrome, plica or posterolateral rotatory instability.'
    ],
    numbers: [
      'Surgery relieves pain in about 85%. Open: about 6 weeks recovery. Arthroscopic: about 2 weeks, higher nerve risk.'
    ]
  },
  keyPoints: [
    'It is a tendon problem at the origin of extensor carpi radialis brevis (ECRB), not true inflammation.',
    'Most people get better in a year without surgery. Say so first.',
    'Imaging is not needed unless there is trauma, locking, or the patient is very young or old.',
    'The evidence for physiotherapy and injections is debated. A 2022 Canadian position statement found no better outcome than placebo or no treatment up to a year.',
    'Surgery is for those who still have pain after proper non-operative care.'
  ],
  refs: ['apley10-ch14', 'cses-lateral-epicondylitis-2022'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'p', text: 'Tennis elbow is the commonest tendon problem around the elbow. Pain comes from the start of the extensor carpi radialis brevis (ECRB) tendon at the lateral epicondyle. Most cases are not in tennis players. Onset is slow and often follows a spell of unaccustomed activity.', always: true },
        { t: 'pearl', text: 'About 90% settle on their own within 12 months. Give this number early. It lets the patient choose simple treatment with confidence.', always: true }
      ],
      detailed: [
        { t: 'p', text: 'The tendon attachment goes through painful, maladaptive degeneration. Triggers can often be found from a careful history. Medial epicondylitis (golfer’s elbow) is about a fifth as common and affects the pronator teres origin. It resists treatment more and surgery has less predictable results.' }
      ],
      refs: ['apley10-ch14']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'tennis-elbow-pathway', label: 'Outer elbow pain: step-by-step', always: true },
        { t: 'figure', src: 'figures/apley-14-16-tennis-elbow.webp', caption: 'Tennis elbow: (a) tender spot in front of the lateral epicondyle, (b) pain on resisted wrist extension, (c) operation: the abnormal ECRB origin is debrided.', credit: APLEY('14.16', '393'), always: true },
        { t: 'list', items: [
          'History: slow onset, aching over the outer elbow, sometimes spreading down the forearm. Stiffness first thing in the morning. Pain on lifting, for example a kettle, a laptop bag or a handshake.',
          'Look: the elbow usually looks normal. Mild swelling may be seen. Range of movement is full.',
          'Feel: tenderness in front of the lateral epicondyle.',
          'Provoke: resisted middle-finger extension (Maudsley test). Elbow extension in pronation with a flexed wrist (Mill sign).'
        ], always: true }
      ],
      refs: ['apley10-ch14']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Imaging is not needed, except at the extremes of age, after trauma, or if there are mechanical symptoms such as locking.',
          'If symptoms are long-standing and not responding: ultrasound or MRI can confirm the diagnosis.'
        ], always: true }
      ],
      refs: ['apley10-ch14']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['If this is true', 'Think of'], rows: [
          ['Sudden painful onset with a trauma', 'Acute tendon rupture. Often needs repair'],
          ['Long-standing, not responding', 'Painful radial tunnel syndrome, radiocapitellar plica, or posterolateral rotatory instability (PLRI)'],
          ['Pain on the inner elbow, resisted pronation', 'Golfer’s elbow. Rule out ulnar nerve entrapment and medial ligament injury'],
          ['Pain at the front of the elbow, resisted supination', 'Distal biceps tendinopathy']
        ], credit: 'Apley & Solomon 10e, chapter 14, pp. 392–393.', always: true }
      ],
      refs: ['apley10-ch14']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Source', 'What it says'], rows: [
          ['Apley 10e', 'Activity modification and physiotherapy speed up recovery. Find and avoid triggers. Eccentric loading of the wrist extensors. A static wrist splint may help pain. Steroid injection: short-term relief, high recurrence, and the elbow is more likely to be painful in the long term. Autologous blood product injection may have a role.'],
          ['CSES position statement 2022 (meta-analysis)', 'Eccentric strengthening gave pain and function similar to no active treatment. Corticosteroid, PRP and autologous blood injections gave outcomes similar to placebo. The current evidence does not support exercise-based physiotherapy or injection as non-operative care (strong recommendation, moderate certainty).']
        ], credit: 'Apley & Solomon 10e, chapter 14; Lapner P et al. Can J Surg 2022;65:E625–E629 (CC BY-NC-ND 4.0). Summarised.', always: true },
        { t: 'rec', org: 'CSES position statement 2022', strength: 'Strong', text: 'Counsel patients that eccentric strengthening gives pain and function similar to no active treatment, and that corticosteroid, PRP and autologous blood injections give outcomes similar to placebo, up to one year.', ref: 'cses-lateral-epicondylitis-2022', always: true },
        { t: 'warn', text: 'The two sources disagree. The position statement judged all studied non-operative treatments no better than placebo or no active treatment. It did not say the condition is untreatable: most settle by themselves. If you offer treatment, tell the patient what the evidence shows.', always: true }
      ],
      refs: ['apley10-ch14', 'cses-lateral-epicondylitis-2022']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Indication: pain that persists despite adequate non-operative treatment.',
          'Tendon debridement relieves pain in about 85% of patients.',
          'Open surgery: about 6 weeks recovery.',
          'Arthroscopic surgery: faster, about 2 weeks recovery, with a higher risk of nerve injury.'
        ], always: true }
      ],
      refs: ['apley10-ch14']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'No post-operative protocol was found in the sources opened. Follow your surgeon’s plan.',
          'Recovery time: about 6 weeks after open surgery, about 2 weeks after arthroscopic.'
        ] }
      ],
      refs: ['apley10-ch14']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'list', items: [
          'Activity change: find and avoid triggers.',
          'Eccentric loading of the wrist extensors (Apley). The 2022 position statement found it no better than no active treatment, so do not promise a cure.',
          'A static wrist splint may reduce pain.'
        ], always: true }
      ],
      refs: ['apley10-ch14', 'cses-lateral-epicondylitis-2022']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'list', items: [
          'Steroid injection: recurrence is high and long-term pain is more likely (Apley).',
          'Arthroscopic debridement: higher risk of nerve injury.',
          'Golfer’s elbow surgery: less predictable results and more complications.'
        ] }
      ],
      refs: ['apley10-ch14']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'Canadian Shoulder and Elbow Society: Position statement on non-operative management of lateral epicondylitis in adults (2022).',
          'No AAOS, NICE or BOA guideline on tennis elbow was opened.'
        ] },
        { t: 'link', to: '/topic/frozen-shoulder', label: 'Frozen shoulder', sub: 'Another common tendon and capsule problem', always: true }
      ],
      refs: ['cses-lateral-epicondylitis-2022']
    },
    { kind: 'references', quick: [] }
  ]
};
