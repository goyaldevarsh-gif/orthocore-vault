import type { Topic } from '../types';

export const wardRound: Topic = {
  id: 'ward-round',
  title: 'The Ward Round',
  format: 'guide',
  area: 'trauma',
  category: 'ward',
  region: 'Ward',
  crumb: 'Trauma / Ward & Perioperative Care',
  summary: 'Prepare, run the round in a set order, then document and hand over',
  aliases: ['ward rounds', 'morning round', 'board round', 'Friday round', 'handover', 'inpatient review', 'round checklist', 'discharge planning'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Priority-body re-check (AAOS, AO, OTA, BOA, ESSKA, IOA, ISAKOS, AOFAS): RCP/RCN 2021 only. No orthopaedic body guideline applies.',
    'This is the UK multidisciplinary good practice guide (RCP 2021). It is not orthopaedic-specific; add your unit’s orthopaedic checks (neurovascular status, wound, drain, weight bearing) from the individual topics.'
  ],
  updated: '2026-12-10',
  badges: ['RCP/RCN 2021'],
  quickCard: {
    look: [
      "Before: hold a board round to prioritise patients, have handover information and results ready, gather the patient’s questions, arrange translation if needed.",
      "Plan the round to avoid clashes and interruptions; tell patients what it is for and when."
    ],
    act: [
      "RCP 2021 steps: roles, confirm diagnosis and problems, address the patient’s concerns, review progress, confirm escalation plans, check safety including medication review, summarise, act, teach, revise the plan with the patient, record.",
      "At eye level with the patient; confirm understanding; give a short written summary; protect privacy and dignity."
    ],
    flags: [
      "Escalation plans and safety checks (including medication review) are part of every review.",
      "Friday: senior-led, longer round with documented weekend plans; senior handover when consultant responsibility rotates."
    ],
    numbers: [
      "Afternoon huddle to find patients who can go home today or tomorrow."
    ]
  },
  keyPoints: [
    'Prepare first: results ready, questions from the patient gathered, a board round to prioritise.',
    'Keep rounds to about 120–150 minutes or build in breaks.',
    'At the bedside, one clinician at eye level; confirm the patient understood before moving on.',
    'Safety check includes a medication review and confirming escalation plans.',
    'Document diagnosis, plan, reasoning and discharge criteria; Friday rounds need a clear weekend plan.'
  ],
  refs: ['rcp-ward-round-2021'],
  sections: [
    {
      kind: 'guide', id: 'before', title: 'Before the round',
      quick: [
        { t: 'list', items: [
          'Hold a board round or huddle to prioritise patients and raise team-wide issues.',
          'Have shift handover information and investigation results ready.',
          'Gather the patient’s questions and concerns in advance.',
          'Tell patients what the round is for and when it will happen; include anyone they want present.',
          'Arrange translation or communication support when needed.',
          'Avoid clashes with other activities; agree how to prevent interruptions.'
        ], always: true }
      ],
      refs: ['rcp-ward-round-2021']
    },
    {
      kind: 'guide', id: 'during', title: 'During the round: the 11 steps',
      quick: [
        { t: 'steps', items: [
          { title: '1. Roles', text: 'Assign roles and set expectations for learning.' },
          { title: '2. Diagnosis', text: 'Confirm diagnosis and problems.' },
          { title: '3. Patient', text: 'Address the patient’s questions and concerns.' },
          { title: '4. Progress', text: 'Review progress against the plan.' },
          { title: '5. Escalation', text: 'Confirm or revise escalation plans.' },
          { title: '6. Safety', text: 'Check safety measures, including a medication review.' },
          { title: '7. Summarise', text: 'Summarise the revised plan, goals and actions with the team.' },
          { title: '8. Act', text: 'Progress actions during the round where possible.' },
          { title: '9. Teach', text: 'Teach and learn.' },
          { title: '10. Plan', text: 'Revise the plan with the patient.' },
          { title: '11. Record', text: 'Document the review and plan and assign key actions.' }
        ], always: true },
        { t: 'p', text: 'Steps from Royal College of Physicians et al., Modern ward rounds: good practice for multidisciplinary inpatient review, 2021.' },
        { t: 'list', items: [
          'At least one clinician, ideally the lead, at the patient’s eye level.',
          'Before moving on, confirm the patient and any relatives understood and could ask questions.',
          'Give the patient a short written summary of the outcome.',
          'Protect confidentiality, privacy and dignity.'
        ] }
      ],
      refs: ['rcp-ward-round-2021']
    },
    {
      kind: 'guide', id: 'after', title: 'After the round',
      quick: [
        { t: 'list', items: [
          'Document diagnosis, problems, goals, progress and plans clearly, with the reasoning and the clinical criteria for discharge.',
          'Use structured records and safety checklists so nothing is missed.',
          'Debrief the team and update the whiteboard.',
          'Hold an afternoon huddle to find patients who can go home today or tomorrow.',
          'Friday: senior-led, longer round, with documented weekend plans. Hold a senior handover when consultant responsibility rotates.'
        ], always: true }
      ],
      refs: ['rcp-ward-round-2021']
    },
    { kind: 'references', quick: [] }
  ]
};
