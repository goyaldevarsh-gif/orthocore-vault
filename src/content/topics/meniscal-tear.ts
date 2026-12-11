import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const meniscalTear: Topic = {
  id: 'meniscal-tear',
  title: 'Meniscal Tear',
  area: 'cold',
  category: 'sports',
  region: 'Knee',
  crumb: 'Cold Orthopaedics / Arthroscopy & Sports Medicine / Knee',
  summary: 'Knee pain, catching or locking: how to diagnose a torn meniscus and decide between rest, repair and trimming',
  aliases: ['meniscus', 'torn meniscus', 'bucket handle tear', 'locked knee', 'McMurray', 'Thessaly', 'joint line tenderness', 'meniscectomy', 'meniscus repair', 'degenerative meniscus', 'horizontal cleavage tear', 'discoid meniscus', 'meniscal cyst'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Two different groups of patients are covered by two different guidelines. AAOS 2024 is for acute isolated tears (not degenerative, not with anterior cruciate ligament (ACL) injury). ESSKA 2016 is for degenerative tears (no significant injury, over 35). Check which group the patient is in.',
    'The AAOS 2024 recommendations were read from the AAOS web summary (short quotes only). The full PDF and eAppendices were not read. The ESSKA 2016 consensus was read from the open-access article.',
    'The ESSKA 2019 consensus on traumatic meniscus tears is in the Guidelines library (link only). It was not opened.',
    'Apley says degenerative tears are for patients over 45. ESSKA says over 35 without significant trauma.',
    'Rehabilitation protocols after repair or meniscectomy were not found in the sources opened.'
  ],
  updated: '2026-12-11',
  badges: ['AAOS 2024', 'ESSKA 2016', 'Apley 10e'],
  quickCard: {
    basis: 'AAOS Acute Isolated Meniscal Pathology guideline (1st ed., June 2024) · ESSKA degenerative meniscus consensus (2016) · Apley & Solomon 10e, ch. 20',
    look: [
      'Young, twisting injury, swelling hours later, joint-line tenderness, catching or locking. Over 40: giving way or a catch, often with no clear injury.',
      'Tests: joint-line tenderness, McMurray, Thessaly, Apley grinding. Block to full extension suggests a bucket-handle tear.'
    ],
    act: [
      'MRI is the preferred scan for an acute tear (strong). X-rays are usually normal but show arthritis.',
      'Locked knee: it usually unlocks by itself. Gentle flexion and rotation. If it stays locked, arthroscopy.',
      'Degenerative tear: not surgery first. Exercise and simple pain relief for 3 to 6 months.',
      'If surgery is needed, keep as much meniscus as possible. Repair a tear at the edge with a good blood supply.'
    ],
    flags: [
      'Do not do arthroscopy for a degenerative tear in a knee with advanced arthritis (ESSKA, grade A).',
      'Total meniscectomy leads to more osteoarthritis than partial.'
    ],
    numbers: [
      'Only the outer third of the meniscus has a blood supply. Tears there can heal.',
      'ESSKA: partial meniscectomy only after 3 months of pain or mechanical symptoms in a degenerative tear with normal X-rays and an abnormal MRI.'
    ]
  },
  keyPoints: [
    'Ask first: acute injury or degenerative? The answer changes the plan.',
    'A locked knee is a block to full extension. Most unlock themselves.',
    'MRI confirms the tear and plans treatment. Arthroscopy is not used to diagnose any more.',
    'Keep the meniscus. Repair what can be repaired and trim only what has to be trimmed.',
    'Degenerative tears do not need surgery first. Surgery adds little for most patients.'
  ],
  refs: ['aaos-meniscal-2024', 'esska-degenerative-meniscus-2017', 'apley10-ch20'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'figure', src: 'figures/apley-20-18-meniscus-tears.webp', caption: 'A torn medial meniscus: (a) twisting force with the knee bent and taking weight; (b) the first split; (c) it extends forwards; (d) backwards; (e) both ways, a bucket-handle tear.', credit: APLEY('20.18', '582'), always: true },
        { t: 'list', items: [
          'The medial meniscus tears far more often than the lateral. It is less mobile because of its capsular attachments.',
          'Tears usually run along the length of the fibres. If the torn piece stays attached at both ends it is a bucket-handle tear. It can slip into the middle of the joint and block movement (a locked knee).',
          'Horizontal tears are usually degenerative and mostly stable. Complex tears may displace and act as a mechanical irritant: catching, giving way, and recurrent effusion.',
          'Only the outer third has a blood supply. Spontaneous repair does not happen beyond it.'
        ], always: true }
      ],
      refs: ['apley10-ch20']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'pathway', id: 'meniscal-tear-pathway', label: 'Knee pain or locking: step-by-step', always: true },
        { t: 'list', items: [
          'Young patient: twisting injury on the sports field, pain, swelling some hours later. Rest eases it. It comes back after a trivial twist.',
          'Over 40: the first injury may be unremarkable. The complaint is recurrent giving way or a catch in the knee.',
          'Locking, the sudden inability to extend the knee, suggests a bucket-handle tear. The patient may learn to unlock the knee by bending it fully.',
          'Examination: knee held slightly flexed, effusion, wasted quadriceps in long-standing cases. Tender along the joint line, mostly medial. Extension may be slightly limited.',
          'Between attacks there may be few signs. Tests: McMurray, Apley grinding, Thessaly.'
        ], always: true },
        { t: 'figure', src: 'figures/apley-20-19-meniscus-tests.webp', caption: 'Tests for a torn medial meniscus: (a, b) McMurray’s test at varying angles of flexion; (c, d) grinding test (pain with a meniscus lesion); (e, f) distraction test (pain if the ligaments are injured).', credit: APLEY('20.19', '582'), always: true },
        { t: 'rec', org: 'AAOS 2024', strength: 'Moderate', text: 'Physical examination, including joint-line tenderness, the McMurray test and the Thessaly test, can effectively diagnose acute meniscal tears. Combining tests may improve accuracy.', ref: 'aaos-meniscal-2024', always: true }
      ],
      refs: ['apley10-ch20', 'aaos-meniscal-2024']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'rec', org: 'AAOS 2024', strength: 'Strong', text: 'MRI is the preferred imaging method for acute meniscal tears because of its high accuracy. CT arthrography or ultrasound can be used when MRI is not available or not possible.', ref: 'aaos-meniscal-2024', always: true },
        { t: 'figure', src: 'figures/apley-20-20-meniscus-mri.webp', caption: 'Sagittal MRI showing a tear in the medial meniscus (arrow).', credit: APLEY('20.20', '583'), always: true },
        { t: 'list', items: [
          'Plain X-rays are usually normal in an acute tear. Use them to look for arthritis and loose bodies.',
          'Degenerative tear (ESSKA): start with weight-bearing X-rays (a semi-flexed PA view and a lateral view). MRI is not typical in the first work-up. Use MRI for refractory symptoms, warning signs, or when surgery is planned.',
          'Apley: MRI can even show tears missed by arthroscopy. Diagnostic arthroscopy is now rare.'
        ], always: true }
      ],
      refs: ['aaos-meniscal-2024', 'esska-degenerative-meniscus-2017', 'apley10-ch20']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Type', 'Who and how', 'Usual behaviour'], rows: [
          ['Acute (traumatic)', 'Younger. Twisting injury', 'Often unstable. Vertical or bucket-handle tears can lock the knee. Edge tears can heal'],
          ['Degenerative', 'Over 35 to 45. No significant injury. Horizontal cleavage. Often with arthritis', 'Often stable. Many settle without surgery, even though the tear stays'],
          ['Discoid lateral', 'Young. Knee gives way with a thud. Clunk at about 110° on bending and 10° on straightening', 'Clunk alone needs no treatment. If painful, partial excision leaves a normal-shaped meniscus'],
          ['Meniscal cyst', 'Arises from a horizontal tear', 'Treat the tear']
        ], credit: 'Apley & Solomon 10e, chapter 20, pp. 581–585; ESSKA 2016 consensus (CC BY 4.0).', always: true },
        { t: 'table', head: ['If it is not a meniscal tear', 'Think of'], rows: [
          ['Gradual, variable locking, loose body on X-ray', 'Loose bodies'],
          ['Knee gives way, caught unawares, apprehension test positive', 'Recurrent patellar dislocation'],
          ['Pop at injury, rotational instability, Lachman positive', 'ACL tear'],
          ['Immediate tense swelling, block to extension', 'Tibial spine fracture (haemarthrosis)'],
          ['Medial pain after a sprain, less pain with grinding and more with distraction', 'Partial medial collateral ligament tear']
        ], credit: 'Apley & Solomon 10e, chapter 20, pp. 583–584.', always: true },
        { t: 'link', to: '/topic/acl-injury', label: 'ACL injury', sub: 'Torn meniscus often comes with it', always: true }
      ],
      refs: ['apley10-ch20', 'esska-degenerative-meniscus-2017']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Situation', 'Plan', 'Source'], rows: [
          ['Locked knee', 'Gentle flexion and rotation. Rest a few days. Do not force. Arthroscopy if it will not unlock or if unlocking is very painful', 'Apley'],
          ['Unstable tear, infrequent mild symptoms', 'Non-operative care first. Many settle', 'Apley'],
          ['Recurrent locking or catching and non-operative care failed', 'Surgery', 'Apley'],
          ['Degenerative tear', 'Not surgery first. NSAIDs, injection, physiotherapy or home exercise for 3 to 6 months', 'ESSKA 2016, grade A and B'],
          ['Degenerative tear, normal X-ray, abnormal MRI, 3 months of pain or mechanical symptoms', 'Partial meniscectomy can be offered', 'ESSKA 2016, grade B'],
          ['Degenerative tear with advanced arthritis on weight-bearing X-ray', 'No arthroscopy', 'ESSKA 2016, grade A'],
          ['Acute tear that can be repaired', 'Consider early surgery. Repair may do better than partial meniscectomy where healing is likely', 'AAOS 2024, limited and consensus'],
          ['Displaced tear that restricts motion', 'May benefit from acute surgery', 'AAOS 2024, consensus'],
          ['Failed non-operative care', 'Surgery within 6 months of injury may do better', 'AAOS 2024, limited']
        ], credit: 'Apley & Solomon 10e, ch. 20; AAOS 2024 acute isolated meniscal pathology guideline; Beaufils P et al. KSSTA 2017;25:335–346 (ESSKA 2016, CC BY 4.0). Summarised.', always: true },
        { t: 'rec', org: 'AAOS 2024', strength: 'Moderate', text: 'When surgery is indicated, preserve as much functional meniscal tissue as possible to reduce the risk of osteoarthritis.', ref: 'aaos-meniscal-2024', always: true },
        { t: 'rec', org: 'ESSKA 2016', strength: 'Strong', text: 'Surgery should not be offered as first-line treatment for degenerative meniscus lesions. Do not propose arthroscopy for a degenerative tear in a knee with advanced osteoarthritis on weight-bearing X-rays.', ref: 'esska-degenerative-meniscus-2017', always: true },
        { t: 'pearl', text: 'In ESSKA’s review of randomised trials, partial meniscectomy added very little over other treatment, whatever the symptoms before surgery. Earlier surgery can be reasonable for a mechanical block: lack of range of movement, daily catching, or locking over 2 seconds for at least a week (grade D).', always: true }
      ],
      refs: ['apley10-ch20', 'aaos-meniscal-2024', 'esska-degenerative-meniscus-2017']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'figure', src: 'figures/apley-20-21-meniscus-operation.webp', caption: 'Operation: (a) removal of a torn medial meniscus; (b) repair is right when at least one edge of the tear has a blood supply, and can be done arthroscopically.', credit: APLEY('20.21', '584'), always: true },
        { t: 'list', items: [
          'Repair: for tears near the edge with a blood supply. At least one edge of the tear should be red (vascularised). Success rates can be high. Younger patients benefit most.',
          'Partial meniscectomy: for tears elsewhere. Remove the torn part or the bucket handle only.',
          'Total meniscectomy causes more instability and secondary osteoarthritis, and more early illness, with no advantage.',
          'Arthroscopic surgery gives a shorter stay, lower cost and faster return than open surgery.',
          'Repair techniques (AAOS consensus): inside-out repair for some tear patterns, all-inside repair to reduce other complications.',
          'Biologic help with repair: bone marrow venting or platelet-rich plasma can be considered (AAOS, limited).'
        ], always: true }
      ],
      refs: ['apley10-ch20', 'aaos-meniscal-2024']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'After meniscectomy, pain and stiffness can be reduced with NSAIDs (Apley).',
          'Some patients have a flare of pain for months. In a few there is rapid progression of cartilage damage and arthritis.',
          'No protocol for weight-bearing or movement after repair was found in the sources opened. Follow the surgeon’s plan.'
        ] }
      ],
      refs: ['apley10-ch20']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'rec', org: 'AAOS 2024', strength: 'Consensus', text: 'Physical therapy may benefit patients with an acute isolated tear treated without surgery or recovering from surgery.', ref: 'aaos-meniscal-2024', always: true },
        { t: 'list', items: [
          'For a degenerative tear, exercise and home exercise for 3 to 6 months is the first-line plan (ESSKA). No best type or duration was found.',
          'Between 0% and 35% of patients in trials went on to surgery.'
        ], always: true }
      ],
      refs: ['aaos-meniscal-2024', 'esska-degenerative-meniscus-2017']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'list', items: [
          'Neither a tear nor its removal always leads to osteoarthritis. The risk is higher with varus alignment, cruciate ligament insufficiency, or generalised osteoarthritis (Apley).',
          'Partial meniscectomy carries a higher osteoarthritis risk, especially on the lateral side (ESSKA, grade C).',
          'The link between degenerative meniscus lesions and osteoarthritis is still unclear (ESSKA).'
        ] }
      ],
      refs: ['apley10-ch20', 'esska-degenerative-meniscus-2017']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'AAOS. Management of Acute Isolated Meniscal Pathology, first edition (June 2024).',
          'ESSKA. Surgical management of degenerative meniscus lesions: the 2016 ESSKA meniscus consensus (Knee Surg Sports Traumatol Arthrosc 2017).',
          'ESSKA. Management of traumatic meniscus tears: 2019 consensus (in the Guidelines library). Not opened.'
        ] },
        { t: 'link', to: '/topic/knee-osteoarthritis', label: 'Knee osteoarthritis', sub: 'Painful knee in older patients: NICE NG226', always: true }
      ],
      refs: ['aaos-meniscal-2024', 'esska-degenerative-meniscus-2017']
    },
    { kind: 'references', quick: [] }
  ]
};
