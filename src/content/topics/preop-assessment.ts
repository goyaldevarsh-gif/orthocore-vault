import type { Topic } from '../types';

export const preopAssessment: Topic = {
  id: 'preoperative-assessment',
  title: 'Pre-operative Assessment: Which Tests Before Elective Surgery',
  format: 'guide',
  area: 'trauma',
  category: 'ward',
  region: 'Ward',
  crumb: 'Trauma / Ward & Perioperative Care',
  summary: 'What to check and which tests to order before elective orthopaedic surgery',
  aliases: ['pre-op', 'preop', 'pre-operative tests', 'fitness for surgery', 'ASA grade', 'pre-anaesthetic check', 'PAC', 'pre-op bloods', 'ECG before surgery', 'HbA1c before surgery', 'pregnancy test before surgery', 'pre-op clinic'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Priority-body re-check (AAOS, AO, OTA, BOA, ESSKA, IOA, ISAKOS, AOFAS): NICE NG45 only (no per-recommendation grade). No AAOS, BOA or ESSKA graded source was read.',
    'Content is from NICE NG45 (2016) only. It covers adults over 16 having elective surgery; trauma, emergency surgery, pregnancy, cardiothoracic and neurosurgery are excluded.',
    'ASA grade definitions, anticoagulant and antiplatelet stopping times, diabetes drug changes and frailty or cardiac risk scores are not given: no source was opened. Follow the anaesthetic team and local protocol.',
    'NG45 is UK guidance. Local practice in India often orders more tests; this topic states what the guideline recommends, not what is customary.'
  ],
  updated: '2026-12-11',
  badges: ['NICE NG45', 'Ward'],
  quickCard: {
    basis: 'NICE NG45 Routine preoperative tests for elective surgery (2016)',
    look: [
      'Know the ASA grade (anaesthetic fitness grade 1 to 4) and the surgery grade. Joint replacement is “major or complex”; knee arthroscopy and hernia repair are “intermediate”.',
      'Ask about medicines, diabetes, kidney, heart and chest disease before choosing any test.'
    ],
    act: [
      'Major surgery (joint replacement, spinal surgery): full blood count for everyone; kidney function for ASA 2 and above; ECG for ASA 2 and above.',
      'Intermediate surgery: kidney function and ECG for ASA 3 and 4; other tests only if a specific disease needs them.',
      'Ask every woman who could be pregnant on the day. Test if in doubt, with consent.'
    ],
    flags: [
      'Do not order a routine chest X-ray, echocardiogram, urine dipstick or HbA1c in people without a reason.',
      'Diabetes: offer HbA1c if none in the last 3 months. DOACs cannot be measured by routine clotting tests.'
    ],
    numbers: [
      'ECG for ASA 1 aged over 65 having major surgery if none in the last 12 months.',
      'HbA1c for known diabetes if not done in the last 3 months.'
    ]
  },
  keyPoints: [
    'NICE NG45 aims to stop routine, unhelpful tests. Order a test only if the result will change care.',
    'The tests depend on the surgery grade, the ASA grade and the patient’s illnesses.',
    'Pregnancy, sickle cell, diabetes and medicines each have their own rule.',
    'Chest X-ray, echocardiography and urine dipstick are not routine.',
    'Emergency and trauma surgery are outside this guideline.'
  ],
  refs: ['nice-ng45'],
  sections: [
    {
      kind: 'guide', id: 'which', title: 'Which tests, by surgery grade and ASA grade',
      quick: [
        { t: 'pathway', id: 'preop-tests-pathway', label: 'Which pre-operative tests does this patient need? Step-by-step', always: true },
        { t: 'table', head: ['Test', 'Intermediate surgery', 'Major or complex surgery (joint replacement)'], rows: [
          ['Full blood count', 'ASA 1–2: not routinely. ASA 3–4: consider if cardiovascular or renal disease not recently investigated', 'Offer to all ASA grades'],
          ['Kidney function', 'ASA 1: not routinely. ASA 2: consider if at risk of acute kidney injury. ASA 3–4: offer', 'ASA 1: consider if at risk of acute kidney injury. ASA 2–4: offer'],
          ['ECG', 'ASA 1: not routinely. ASA 2: consider with heart, kidney or diabetes illness. ASA 3–4: offer', 'ASA 1: consider if over 65 with no ECG in 12 months. ASA 2–4: offer'],
          ['Clotting (haemostasis)', 'ASA 1–2: not routinely. ASA 3–4: consider in chronic liver disease', 'ASA 1–2: not routinely. ASA 3–4: consider in chronic liver disease'],
          ['Lung function or blood gas', 'ASA 3–4 with known or suspected lung disease: consider, seek senior anaesthetist advice', 'Same']
        ], credit: 'Summarised from NICE NG45 (2016). Joint replacement is listed under major or complex surgery; knee arthroscopy under intermediate.', always: true }
      ],
      refs: ['nice-ng45']
    },
    {
      kind: 'guide', id: 'universal', title: 'Rules that apply to all patients',
      quick: [
        { t: 'table', head: ['Item', 'What NICE NG45 says'], rows: [
          ['Pregnancy', 'On the day of surgery ask all women who could be pregnant. Test with consent if there is any doubt. Document the discussion.'],
          ['Sickle cell', 'Do not test routinely. Ask about personal and family history. Involve the specialist team if the patient is already treated.'],
          ['Diabetes and HbA1c', 'Do not test people without diabetes. If diabetic, offer HbA1c if none in the last 3 months.'],
          ['Urine', 'No routine dipstick. Consider culture only if a urine infection would change the decision to operate.'],
          ['Chest X-ray', 'Do not offer routinely.'],
          ['Echocardiogram', 'Do not offer routinely. Consider after an ECG and discussion with an anaesthetist if there is a murmur with symptoms, or signs of heart failure.'],
          ['Medicines', 'Look at current medicines before ordering a test.'],
          ['Anticoagulants', 'Plan changes individually and by local guidance. Routine clotting tests cannot measure direct oral anticoagulants.']
        ], credit: 'NICE NG45 (2016).', always: true }
      ],
      refs: ['nice-ng45']
    },
    {
      kind: 'guide', id: 'links', title: 'Related topics',
      quick: [
        { t: 'link', to: '/topic/vte-prophylaxis', label: 'VTE prophylaxis', sub: 'Risk assessment and drugs by operation', always: true },
        { t: 'link', to: '/topic/antibiotic-prophylaxis-txa', label: 'Antibiotic prophylaxis and tranexamic acid', sub: 'Who needs it, when to give it', always: true }
      ],
      refs: ['nice-ng45']
    },
    { kind: 'references', quick: [] }
  ]
};
