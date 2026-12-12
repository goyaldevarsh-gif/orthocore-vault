import type { Topic } from '../types';

export const antibioticProphylaxisTxa: Topic = {
  id: 'antibiotic-prophylaxis-txa',
  title: 'Antibiotic Prophylaxis and Tranexamic Acid in Orthopaedic Surgery',
  format: 'guide',
  area: 'trauma',
  category: 'ward',
  region: 'Ward',
  crumb: 'Trauma / Ward & Perioperative Care',
  summary: 'Who needs a pre-operative antibiotic, when to give it, and what the evidence says about tranexamic acid',
  aliases: ['surgical prophylaxis', 'cefazolin', 'cefuroxime', 'pre-op antibiotic', 'antibiotic before surgery', 'TXA', 'tranexamic acid', 'blood loss in arthroplasty', 'tourniquet antibiotic timing', 'SSI prevention', 'chlorhexidine', 'hair removal'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Priority-body re-check (AAOS, AO, OTA, BOA, ESSKA, IOA, ISAKOS, AOFAS): AAHKS TXA and NICE NG125 are the only bodies used. No AAOS, AO, OTA or BOA graded source for this topic was read. NICE gives no evidence grade per recommendation.',
    'NICE NG125 says to use the local antibiotic formulary: no antibiotic names or doses are given here. Use your hospital protocol.',
    'The TXA guideline covers primary hip and knee replacement only. It does not give doses. It is not evidence for trauma, spine or revision surgery.',
    'Consent for surgery is not covered: no source was opened. The WHO safe surgery checklist is a separate planned topic.',
    'WHO 2018 SSI guidelines were not opened for this topic; only NICE NG125 statements are used.'
  ],
  updated: '2026-12-11',
  badges: ['NICE NG125', 'AAHKS TXA'],
  quickCard: {
    basis: 'NICE NG125 (SSI prevention, 2019, updated 2020) · AAHKS/AAOS tranexamic acid guideline (2018)',
    look: [
      'Prophylaxis is for clean surgery with an implant or prosthesis, clean-contaminated and contaminated surgery. Not routine for clean surgery without an implant.',
      'Dirty or infected wounds need treatment antibiotics as well as prophylaxis.'
    ],
    act: [
      'Give a single IV dose when anaesthesia starts, and earlier if a tourniquet will be used. Repeat the dose if the operation outlasts the drug’s half-life.',
      'Choose the drug from the local formulary. Tell the patient they are getting it.',
      'Before surgery: shower with soap, no routine hair removal (clippers if needed, no razors). Chlorhexidine in alcohol is first-choice skin prep.',
      'Tranexamic acid in hip or knee replacement: IV, topical or oral all reduce blood loss and transfusion, with no clear best route (AAHKS, strong).'
    ],
    flags: [
      'Do not use wound irrigation or intracavity lavage to reduce infection.',
      'TXA: no extra VTE risk in patients without a clot history. With prior VTE, MI, stroke or stent: decide individually with the team.'
    ],
    numbers: [
      'Antibiotic dose is repeated only if surgery runs past the half-life.',
      'TXA given before incision is probably better than after (moderate evidence).'
    ]
  },
  keyPoints: [
    'Implant surgery gets antibiotic prophylaxis. Clean surgery without an implant usually does not.',
    'One IV dose at the start of anaesthesia is enough. Give it earlier when a tourniquet is used.',
    'Skin and wound care steps matter as much as the antibiotic.',
    'Tranexamic acid reduces blood loss and transfusion in hip and knee replacement. Route and dose make little difference within the studied range.',
    'This topic gives no drug names or doses: use the local protocol.'
  ],
  refs: ['nice-ng125', 'aahks-txa-2018'],
  sections: [
    {
      kind: 'guide', id: 'who', title: 'Who needs antibiotic prophylaxis, and when',
      quick: [
        { t: 'pathway', id: 'antibiotic-prophylaxis-pathway', label: 'Does this operation need prophylaxis? Step-by-step', always: true },
        { t: 'rec', org: 'NICE NG125', strength: 'Standard', text: 'Give antibiotic prophylaxis before clean surgery involving placement of a prosthesis or implant, clean-contaminated surgery, and contaminated surgery. Do not give it routinely for clean non-prosthetic uncomplicated surgery.', ref: 'nice-ng125', always: true },
        { t: 'rec', org: 'NICE NG125', strength: 'Standard', text: 'Consider a single intravenous dose when anaesthesia starts. Give it earlier for operations that use a tourniquet. Give a repeat dose if the operation lasts longer than the half-life of the antibiotic.', ref: 'nice-ng125', always: true },
        { t: 'rec', org: 'NICE NG125', strength: 'Standard', text: 'Choose the antibiotic from the local formulary, weighing its side effects. For dirty or infected wounds, give treatment antibiotics in addition to prophylaxis.', ref: 'nice-ng125' },
        { t: 'rec', org: 'NICE NG125', strength: 'Standard', text: 'Tell patients beforehand that they will need prophylaxis when possible, and afterwards if they received antibiotics during surgery.', ref: 'nice-ng125' }
      ],
      refs: ['nice-ng125']
    },
    {
      kind: 'guide', id: 'around', title: 'Other steps that lower infection risk',
      quick: [
        { t: 'table', head: ['Phase', 'Do', 'Do not'], rows: [
          ['Before surgery', 'Shower or bathe with soap the day before or day of surgery. Consider nasal mupirocin with chlorhexidine wash where Staphylococcus aureus is a likely cause (local decision).', 'Remove hair routinely; never use razors. If needed, use electric clippers with a single-use head on the day.'],
          ['In theatre', 'Prepare skin just before incision: alcohol-based chlorhexidine first choice (povidone-iodine if unsuitable). Let it dry if diathermy is used. Keep the patient warm and the oxygen saturation above 95% in major surgery. Cover the incision with an interactive dressing at the end.', 'Use wound irrigation or intracavity lavage to prevent infection. Use diathermy for the incision to reduce infection.'],
          ['After surgery', 'Aseptic non-touch technique when changing dressings. Sterile saline to clean up to 48 hours; showering is safe after 48 hours.', 'Apply topical antimicrobials to a wound healing by primary intention.']
        ], credit: 'NICE NG125 (SSI prevention and treatment), sections 1.2 to 1.4.', always: true }
      ],
      refs: ['nice-ng125']
    },
    {
      kind: 'guide', id: 'txa', title: 'Tranexamic acid in hip and knee replacement',
      quick: [
        { t: 'table', head: ['Question', 'AAHKS / AAOS guideline (2018)', 'Strength'], rows: [
          ['Does it work?', 'IV, topical or oral tranexamic acid (TXA), alone or combined, reduces blood loss and transfusion in primary hip or knee replacement', 'Strong'],
          ['Best route?', 'No route is clearly better', 'Strong'],
          ['Dose?', 'Within the doses studied, dose size did not change blood loss reduction; higher IV doses gave no added benefit', 'Strong'],
          ['Single or multiple doses?', 'Multiple IV or oral doses do not change blood loss or transfusion compared with one dose', 'Strong'],
          ['Timing?', 'IV TXA before incision probably reduces blood loss and transfusion more than after incision; evidence inconsistent', 'Moderate'],
          ['Clot risk, no history?', 'TXA does not increase VTE risk compared with placebo', 'Strong'],
          ['Clot risk, prior VTE, heart attack, stroke, TIA or stent?', 'High-quality data are scarce and do not show higher risk. Decide for each patient with a multidisciplinary team', 'Moderate'],
          ['Arterial events?', 'No evidence of increase compared with placebo; data limited', 'Moderate']
        ], credit: 'Tranexamic acid use in total joint arthroplasty, clinical practice guideline (AAHKS, ASRA, AAOS, Hip Society, Knee Society), J Arthroplasty 2018;33:3065–3069.', always: true }
      ],
      refs: ['aahks-txa-2018']
    },
    {
      kind: 'guide', id: 'related', title: 'Related topics',
      quick: [
        { t: 'link', to: '/topic/open-fracture-management', label: 'Open fracture management', sub: 'Antibiotics for contaminated injuries', always: true },
        { t: 'link', to: '/topic/vte-prophylaxis', label: 'VTE prophylaxis', sub: 'Clot prevention by operation', always: true }
      ],
      refs: ['nice-ng125']
    },
    { kind: 'references', quick: [] }
  ]
};
