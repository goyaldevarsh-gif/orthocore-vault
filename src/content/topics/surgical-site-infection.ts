import type { Topic } from '../types';

export const surgicalSiteInfection: Topic = {
  id: 'surgical-site-infection',
  title: 'Surgical Site Infection: Wound Care and When It Is More',
  format: 'guide',
  area: 'trauma',
  category: 'ward',
  region: 'Ward',
  crumb: 'Trauma / Ward & Perioperative Care',
  summary: 'How to look after a surgical wound, how to recognise infection, what to do about cellulitis, and when to think of deep infection',
  aliases: ['SSI', 'wound infection', 'wound dehiscence', 'wound discharge', 'post-op wound red', 'cellulitis after surgery', 'wound dressing after surgery', 'Eusol', 'tissue viability', 'when to shower after surgery', 'wound separated'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Wound-care steps come from NICE NG125 section 1.4 (read from the NICE PDF). The guideline does not name antibiotics or doses. Use your hospital formulary.',
    'NG125 does not cover deep infection around an implant. The step “think of deep infection” is from the fracture-related infection consensus (see that topic).',
    'No source was opened for swab technique, for grading of wound infection, or for timing of suture removal.',
    'Indian local resistance patterns were not reviewed.'
  ],
  updated: '2026-12-11',
  badges: ['NICE NG125'],
  quickCard: {
    basis: 'NICE NG125 Surgical site infections: prevention and treatment (2019), sections 1.1 and 1.4',
    look: [
      'Wound with heat, redness, pain or swelling. Later, discharge, fever or a raised white cell count.',
      'Ask: is there an implant under the wound? If yes, and the wound is draining or has opened, think of deep infection.'
    ],
    act: [
      'Change dressings with aseptic non-touch technique.',
      'Clean with sterile saline for the first 48 hours. After 48 hours, showering is safe. A wound that has separated is cleaned with tap water.',
      'Cellulitis: give an antibiotic that covers the likely organisms. Choose by local resistance and culture results.',
      'Open wound healing by secondary intention: use an interactive dressing. Ask a tissue viability nurse.'
    ],
    flags: [
      'Do not use topical antimicrobials on a wound healing by primary intention.',
      'Do not use Eusol and gauze, moist cotton gauze or mercuric solutions on a wound healing by secondary intention.',
      'Tell patients how to recognise infection, and whom to call.'
    ],
    numbers: [
      'Sterile saline up to 48 hours. Showering after 48 hours.'
    ]
  },
  keyPoints: [
    'Most wound care is simple: clean technique, saline for 48 hours, shower after that.',
    'Cellulitis gets an antibiotic that covers the likely organisms. Do not smear antimicrobials on a closed wound.',
    'An open wound over an implant, or one that drains pus, may be deep infection. That needs a different plan.',
    'Tell the patient what an infection looks like and whom to contact.'
  ],
  refs: ['nice-ng125', 'govaert-fri-diagnosis-2020'],
  sections: [
    {
      kind: 'guide', id: 'what', title: 'What to do for a wound that looks wrong',
      quick: [
        { t: 'pathway', id: 'ssi-pathway', label: 'Red or draining wound after surgery: step-by-step', always: true },
        { t: 'p', text: 'NICE defines a surgical site infection as a surgical wound with local signs of infection: heat, redness, pain and swelling. In more serious cases there are body-wide signs such as fever or a raised white cell count.', always: true },
        { t: 'link', to: '/topic/postop-fever', label: 'Post-operative fever', sub: 'Work-up for fever after surgery', always: true },
        { t: 'link', to: '/topic/fracture-related-infection', label: 'Fracture-related infection', sub: 'When the wound infection reaches the implant or bone', always: true }
      ],
      refs: ['nice-ng125']
    },
    {
      kind: 'guide', id: 'care', title: 'Wound care after surgery',
      quick: [
        { t: 'table', head: ['Situation', 'Do', 'Do not'], rows: [
          ['Dressing change', 'Use aseptic non-touch technique', ''],
          ['First 48 hours', 'Clean with sterile saline', ''],
          ['After 48 hours', 'The patient may shower. Use tap water to clean a wound that has separated, or one opened to drain pus', ''],
          ['Wound healing by primary intention (closed with sutures)', '', 'Apply topical antimicrobial agents'],
          ['Wound healing by secondary intention (left open)', 'Use an interactive dressing. Ask a tissue viability nurse for advice', 'Use Eusol and gauze, moist cotton gauze or mercuric solutions'],
          ['Infected wound needing debridement', '', 'Use Eusol and gauze, dextranomer or enzymatic debridement']
        ], credit: 'NICE NG125, recommendations 1.4.1 to 1.4.11 (2019).', always: true },
        { t: 'list', items: [
          'Tell patients how to recognise a surgical site infection and who to contact if worried.',
          'Always tell patients after the operation if they have been given antibiotics.',
          'Use a structured approach to wound care: assess people at risk of poor healing before surgery, and share expertise.'
        ], always: true },
        { t: 'link', to: '/topic/wound-dressings', label: 'Wounds and dressings', sub: 'Dressing choice and technique', always: true },
        { t: 'link', to: '/topic/npwt', label: 'Negative pressure wound therapy', sub: 'For open or slow-healing wounds', always: true }
      ],
      refs: ['nice-ng125']
    },
    {
      kind: 'guide', id: 'deep', title: 'When it may be deep infection',
      quick: [
        { t: 'warn', text: 'NICE NG125 deals with wound infection. It does not cover infection around an implant or bone. If there is a fixation device or prosthesis under the wound and the wound is draining, opening, or has a sinus, treat it as possible deep infection and use the fracture-related infection pathway.', always: true },
        { t: 'list', items: [
          'A sinus, fistula or wound breakdown that reaches bone or implant, or pus seen at surgery, confirms fracture-related infection.',
          'Redness, swelling, local heat, fever of 38.3°C or more, or wound drainage that continues or is new after the first few days, make infection suspected.',
          'Take deep tissue samples before starting antibiotics where possible.'
        ], always: true }
      ],
      refs: ['govaert-fri-diagnosis-2020']
    },
    {
      kind: 'guide', id: 'prevent', title: 'Prevention',
      quick: [
        { t: 'link', to: '/topic/antibiotic-prophylaxis-txa', label: 'Antibiotic prophylaxis and skin preparation', sub: 'Before and during surgery', always: true },
        { t: 'link', to: '/topic/theatre-safety-tourniquet', label: 'Skin preparation and draping', sub: 'Theatre steps that lower infection risk', always: true }
      ],
      refs: ['nice-ng125']
    },
    { kind: 'references', quick: [] }
  ]
};
