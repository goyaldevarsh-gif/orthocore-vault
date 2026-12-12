import type { Topic } from '../types';

export const vteProphylaxis: Topic = {
  id: 'vte-prophylaxis',
  title: 'VTE Prophylaxis in Orthopaedic Patients',
  format: 'guide',
  area: 'trauma',
  category: 'ward',
  region: 'Ward',
  crumb: 'Trauma / Ward & Perioperative Care',
  summary: 'Assess VTE and bleeding risk, then choose prophylaxis by operation',
  aliases: ['DVT prophylaxis', 'blood thinners', 'LMWH', 'enoxaparin', 'fondaparinux', 'aspirin after knee replacement', 'rivaroxaban', 'anti-embolism stockings', 'TED stockings', 'pneumatic compression', 'thromboprophylaxis', 'immobilisation VTE'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Priority-body re-check (AAOS, AO, OTA, BOA, ESSKA, IOA, ISAKOS, AOFAS): NICE NG89 only (no per-recommendation grade). The AAOS 2011 guideline on VTE prevention after elective hip and knee replacement exists (summary seen, with grades such as Moderate for pharmacological or mechanical prophylaxis and Strong against routine screening ultrasound) but it is old, was read only as a short summary, and predates the aspirin trials, so it is not shown here. ACCP and the 2018 ICM were not read. Check before using for arthroplasty.',
    'Priority-body re-check (AAOS, AO, OTA, BOA, ESSKA, IOA, ISAKOS, AOFAS): NICE NG89 only (no per-recommendation grade). AAOS, ACCP and ICM VTE guidance was not read; check before using for arthroplasty.',
    'This topic follows UK NICE NG89. Drug availability and local protocols in India differ: confirm the agent and duration with your unit’s policy.',
    'NG89 also lists rivaroxaban, apixaban and dabigatran as options for hip and knee replacement; doses are not given here and must come from the product label or local protocol.'
  ],
  updated: '2026-12-10',
  badges: ['NICE NG89', 'Ward'],
  quickCard: {
    look: [
      "Assess VTE and bleeding risk for every surgical and trauma patient as soon as possible after admission or by the first consultant review, with a validated tool. Reassess when the condition changes.",
      "Balance VTE against bleeding risk; start drug prophylaxis within 14 hours of the decision to admit unless a specific rule says otherwise."
    ],
    act: [
      "Hip, pelvis or proximal femur fragility fracture: offer for a month if risk outweighs bleeding (LMWH 6–12 h after surgery, or fondaparinux 6 h after if bleeding risk is low).",
      "Elective hip: LMWH 10 days then aspirin 28 days, or LMWH 28 days plus stockings, or rivaroxaban. Elective knee: aspirin 14 days, or LMWH 14 days plus stockings, or rivaroxaban.",
      "Drugs contraindicated: intermittent pneumatic compression until mobile."
    ],
    flags: [
      "No stockings with peripheral arterial disease, neuropathy or sensory impairment; check skin under stockings daily.",
      "Lower limb cast: consider LMWH or fondaparinux; consider stopping beyond 42 days."
    ],
    numbers: [
      "Knee arthroscopy: usually none if anaesthesia under 90 minutes and low risk.",
      "Pre-operative hip fracture: last LMWH dose at least 12 h before surgery, fondaparinux 24 h."
    ]
  },
  keyPoints: [
    'Assess VTE and bleeding risk in every surgical and trauma patient on admission or at first consultant review, and again if the condition changes.',
    'Start drug prophylaxis as soon as possible, within 14 hours of the decision to admit, unless a specific rule below says otherwise.',
    'Hip fracture surgery: prophylaxis for a month (LMWH from 6–12 hours after surgery, or fondaparinux from 6 hours).',
    'Elective hip replacement: choose from LMWH then aspirin, LMWH with stockings, or rivaroxaban. Elective knee replacement: aspirin 14 days, LMWH with stockings, or rivaroxaban.',
    'Do not use anti-embolism stockings with peripheral arterial disease, neuropathy, severe leg oedema or poor fit.'
  ],
  refs: ['nice-ng89'],
  sections: [
    {
      kind: 'guide', id: 'assess', title: 'Assess risk',
      quick: [
        { t: 'rec', org: 'NICE NG89', strength: 'Standard', text: 'Assess all patients for risk of VTE and bleeding. For surgical and trauma patients, do this as soon as possible after admission or by the first consultant review, using a validated tool.', ref: 'nice-ng89', always: true },
        { t: 'rec', org: 'NICE NG89', strength: 'Standard', text: 'Balance the individual VTE risk against the bleeding risk before giving drug prophylaxis. Start as soon as possible, within 14 hours of the decision to admit, unless a population-specific recommendation says otherwise.', ref: 'nice-ng89', always: true },
        { t: 'rec', org: 'NICE NG89', strength: 'Standard', text: 'Reassess at consultant review or whenever the clinical condition changes.', ref: 'nice-ng89' }
      ],
      refs: ['nice-ng89']
    },
    {
      kind: 'guide', id: 'choose', title: 'What to give, by operation',
      quick: [
        { t: 'table', head: ['Situation', 'NICE NG89 options'], rows: [
          ['Fragility fracture of pelvis, hip, proximal femur', 'Offer for a month if risk outweighs bleeding: LMWH starting 6–12 hours after surgery, or fondaparinux starting 6 hours after surgery if bleeding risk is low'],
          ['Hip fracture, surgery delayed beyond the day after admission', 'Consider pre-operative prophylaxis; last dose at least 12 hours before surgery (LMWH) or 24 hours (fondaparinux)'],
          ['Hip fracture, drugs contraindicated', 'Consider intermittent pneumatic compression until mobility is back to normal for the patient'],
          ['Elective hip replacement', 'LMWH for 10 days then aspirin (75 or 150 mg) for 28 days; or LMWH for 28 days plus stockings until discharge; or rivaroxaban'],
          ['Elective knee replacement', 'Aspirin (75 or 150 mg) for 14 days; or LMWH for 14 days plus stockings until discharge; or rivaroxaban'],
          ['Hip or knee replacement, none of the above usable', 'Consider apixaban or dabigatran'],
          ['Knee replacement, drugs contraindicated', 'Consider intermittent pneumatic compression until mobile'],
          ['Knee arthroscopy', 'Usually not needed if anaesthesia under 90 minutes and low risk. Consider LMWH for 14 days from 6–12 hours after surgery if over 90 minutes or high risk'],
          ['Other knee surgery (osteotomy, fracture)', 'Consider if risk outweighs bleeding'],
          ['Foot or ankle surgery', 'Consider drug prophylaxis if immobilised, anaesthesia over 90 minutes, or risk outweighs bleeding'],
          ['Lower limb immobilisation (cast)', 'Consider LMWH or fondaparinux; consider stopping if immobilisation continues beyond 42 days'],
          ['Upper limb surgery', 'Usually not needed under local or regional anaesthesia. Consider if general anaesthesia over 90 minutes or mobilising will be hard']
        ], credit: 'Summarised from NICE NG89, section 1.11 (Interventions for orthopaedic surgery).', always: true }
      ],
      refs: ['nice-ng89']
    },
    {
      kind: 'guide', id: 'stockings', title: 'Anti-embolism stockings: when not to use',
      quick: [
        { t: 'rec', org: 'NICE NG89', strength: 'Standard', text: 'Do not offer anti-embolism stockings to people with suspected or proven peripheral arterial disease, peripheral arterial bypass grafting, peripheral neuropathy or other sensory impairment, local conditions in which stockings may cause damage, known allergy to the material, severe leg oedema, or major limb deformity or unusual leg size or shape that prevents a correct fit.', ref: 'nice-ng89', always: true },
        { t: 'p', text: 'Use caution and clinical judgement with venous ulcers or wounds. Check skin under stockings daily.' }
      ],
      refs: ['nice-ng89']
    },
    { kind: 'references', quick: [] }
  ]
};
