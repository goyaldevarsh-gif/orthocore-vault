import type { Topic } from '../types';
import { DRAFT } from '../review';

export const vteProphylaxis: Topic = {
  id: 'vte-prophylaxis',
  dept: 'ward',
  title: 'VTE Prophylaxis in Orthopaedic Patients',
  summary: 'Who needs it, which patients get mechanical versus drug prophylaxis, how long, and when to stop. No doses: follow the hospital protocol.',
  aliases: ['DVT prophylaxis', 'LMWH', 'enoxaparin', 'fondaparinux', 'anti-embolism stockings', 'TED stockings', 'intermittent pneumatic compression', 'aspirin prophylaxis', 'rivaroxaban', 'thromboprophylaxis', 'blood thinners after surgery', 'pulmonary embolism'],
  tags: ['ward', 'VTE', 'prophylaxis', 'DVT'],
  order: 4,
  review: {
    ...DRAFT,
    checkpoints: ['Paraphrased from NICE NG89 (orthopaedic and mechanical prophylaxis recommendations). Doses are not given: use the local protocol and pharmacy. Consultant to confirm against the unit\'s policy and check the current NICE update.']
  },
  references: ['nice-ng89'],
  related: ['closed-fracture-assessment', 'hip-fracture-femoral-neck'],
  sections: [
    {
      id: 'glance',
      kind: 'overview',
      title: 'At a Glance',
      quick: [
        { t: 'pearl', text: 'Every admitted orthopaedic patient gets a documented VTE and bleeding risk assessment on admission and again if the situation changes.' },
        { t: 'list', items: [
          'Assess VTE risk and bleeding risk for every patient and record both.',
          'Offer drug prophylaxis if VTE risk outweighs bleeding risk; use mechanical prophylaxis if drugs are contraindicated.',
          'Hip fractures and pelvic fragility fractures: about a month of prophylaxis if risk allows.',
          'Lower limb immobilisation: consider LMWH or fondaparinux while risk outweighs bleeding risk; consider stopping after 42 days.',
          'Check skin and circulation under any stocking and stop it if it causes harm.'
        ] }
      ],
      refs: ['nice-ng89']
    },
    {
      id: 'choose',
      kind: 'management',
      title: 'Which patient, which prophylaxis',
      quick: [
        { t: 'table', head: ['Situation', 'Usual choice', 'How long'], rows: [
          ['Fragility fracture of pelvis, hip or proximal femur', 'LMWH (start 6 to 12 h after surgery) or fondaparinux (6 h after surgery if bleeding risk is low)', 'About one month'],
          ['Surgery delayed beyond the day after admission', 'Consider pre-operative prophylaxis; time the last dose before theatre by the agent', 'Until surgery'],
          ['Drugs contraindicated (hip fracture)', 'Intermittent pneumatic compression from admission', 'Until mobility returns'],
          ['Elective hip replacement', 'LMWH for 10 days then aspirin for 28 days, or LMWH for 28 days with stockings, or rivaroxaban', '10 to 28 days by regimen'],
          ['Elective knee replacement', 'Aspirin for 14 days, or LMWH for 14 days with stockings, or rivaroxaban', '14 days'],
          ['Lower limb immobilisation (cast or brace)', 'Consider LMWH or fondaparinux if VTE risk outweighs bleeding risk', 'Consider stopping at 42 days']
        ] },
        { t: 'warning', text: 'Do not give stockings when the patient has peripheral arterial disease, neuropathy or sensory loss, fragile skin, severe leg oedema or a major deformity. Use IPC instead where suitable.' }
      ],
      refs: ['nice-ng89']
    },
    {
      id: 'stockings',
      kind: 'checklist',
      title: 'Stocking checklist',
      quick: [
        { t: 'checklist', id: 'cl-stockings', title: 'Before and during stockings', items: [
          'Measure both legs and fit the right size',
          'No arterial disease, neuropathy, fragile skin or severe oedema',
          'Remove daily for hygiene and a skin check',
          'Check heels and bony points 2 to 3 times a day if immobile or insensate',
          'Re-measure if swelling changes',
          'Stop if marks, blisters, discolouration or pain; switch to IPC'
        ] }
      ],
      refs: ['nice-ng89']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'An 84-year-old with a hip fracture has surgery planned two days after admission. What do you consider?',
            options: ['Nothing until after surgery', 'Pre-operative prophylaxis, timing the last dose before theatre', 'Aspirin only', 'Stockings only whatever the legs look like'],
            answer: 1,
            explain: 'If surgery is delayed beyond the day after admission, consider pre-operative prophylaxis with the last dose timed for the agent.'
          },
          {
            q: 'A diabetic patient with neuropathy and a below-knee cast needs prophylaxis assessment. Why are stockings unsuitable?',
            options: ['They are always fine', 'Sensory loss hides pressure injury from the stocking; consider IPC or drugs', 'They cause DVT', 'Casts forbid them'],
            answer: 1,
            explain: 'Neuropathy and sensory loss are reasons not to offer stockings.'
          },
          {
            q: 'A patient in a lower leg cast for 6 weeks is on LMWH. What does the guideline suggest at 42 days?',
            options: ['Continue for life', 'Consider stopping prophylaxis if immobilisation continues beyond 42 days', 'Double the dose', 'Switch to aspirin automatically'],
            answer: 1,
            explain: 'The guideline suggests considering stopping at 42 days of continued immobilisation.'
          }
        ] }
      ]
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'Assess VTE and bleeding risk on admission, document both.',
          'Hip and pelvic fragility fractures: about a month of prophylaxis; IPC if drugs are not possible.',
          'No stockings with arterial disease, neuropathy or fragile skin.'
        ] }
      ]
    }
  ]
};
