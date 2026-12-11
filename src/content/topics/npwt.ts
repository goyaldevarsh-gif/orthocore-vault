import type { Topic } from '../types';

const WCMIV = (fig: string, page: string) => `Courtesy: Wound Care Made Incredibly Visual! 2nd ed. (Lippincott Williams & Wilkins, 2012), ${fig}, p. ${page}.`;

export const npwt: Topic = {
  id: 'npwt',
  title: 'Negative Pressure Wound Therapy (VAC)',
  format: 'guide',
  area: 'trauma',
  category: 'ward',
  region: 'Ward',
  crumb: 'Trauma / Ward & Perioperative Care',
  summary: 'How it works, how the foam dressing goes on, and what NICE says about when to use it',
  aliases: ['VAC', 'vacuum assisted closure', 'negative pressure', 'wound vac', 'PICO', 'sealed dressing', 'black foam', 'white foam', 'closed incision NPWT'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Priority-body re-check (AAOS, AO, OTA, BOA, ESSKA, IOA, ISAKOS, AOFAS): NICE MTG43 and CG179 only; no AAOS or BOA graded source was read for NPWT settings.',
    'Pressure settings (mmHg), change interval and contraindications are deliberately not given: they were not found in a source opened for this topic. Use the device manual and your unit’s protocol.',
    'The application steps are from a nursing textbook illustration, not a guideline.'
  ],
  updated: '2026-12-10',
  badges: ['NICE MTG43', 'NICE CG179'],
  quickCard: {
    look: [
      "Choose the foam: black polyurethane for deep acute wounds and flaps; white polyvinyl alcohol for tunnels, undermining or painful wounds.",
      "Closed surgical incisions at high risk of infection: consider PICO."
    ],
    act: [
      "PICO dressings are an option for closed incisions at high risk of surgical site infection (NICE MTG43).",
      "Open tibial fractures: used for temporary cover of exposed bone before definitive cover (Apley)."
    ],
    flags: [
      "Do not routinely use NPWT for pressure ulcers unless it is needed to reduce dressing changes (NICE CG179)."
    ],
    numbers: [
      "Pressure settings and change intervals are not stated here: follow the device manufacturer and local protocol."
    ]
  },
  keyPoints: [
    'A foam dressing sealed with a drape, a tube and a pump lowers pressure over the wound, removes exudate and reduces oedema.',
    'Black foam suits deep acute wounds, deep pressure ulcers and flaps. White foam suits wounds with tunnels, superficial or painful wounds.',
    'Closed surgical incisions at high risk of surgical site infection: consider a PICO negative pressure dressing (NICE MTG43).',
    'Pressure ulcers: do not routinely use NPWT, unless it is needed to reduce the number of dressing changes (NICE CG179).',
    'Open fracture wounds: vacuum devices are used for temporary cover until definitive cover (Apley).'
  ],
  refs: ['nice-mtg43', 'nice-cg179', 'wcmiv2', 'apley10-ch31-tibia'],
  sections: [
    {
      kind: 'guide', id: 'how', title: 'How it works',
      quick: [
        { t: 'figure', src: 'figures/wcmiv-npwt-principle.webp', caption: 'Vacuum-assisted closure: a sealed dressing over the wound with a tube to a pump. Reducing air pressure beneath the dressing draws off exudate and reduces oedema in the surrounding tissues.', credit: WCMIV('Negative pressure wound therapy', '186'), always: true },
        { t: 'p', text: 'The textbook describes reduced bacterial colonisation, more granulation tissue, more cell division and epithelial migration as effects of the therapy.' }
      ],
      refs: ['wcmiv2']
    },
    {
      kind: 'guide', id: 'foam', title: 'Choosing the foam',
      quick: [
        { t: 'table', head: ['Foam', 'Features', 'Use for'], rows: [
          ['Black (polyurethane)', 'Open porous structure; stimulates granulation tissue; spreads pressure evenly; helps drainage', 'Deep acute wounds, deep pressure ulcers, flaps'],
          ['White (polyvinyl alcohol)', 'Dense microporous; less tissue grows into it (less painful changes); protects delicate structures; reduces adherence', 'Wounds with enough granulation tissue, tunnels or undermining, superficial or painful wounds']
        ], credit: 'Wound Care Made Incredibly Visual! 2nd ed., p. 187. Either foam may suit diabetic ulcers, dry wounds, skin grafts, shallow chronic wounds and deep trauma wounds.', always: true }
      ],
      refs: ['wcmiv2']
    },
    {
      kind: 'guide', id: 'apply', title: 'Applying the dressing',
      quick: [
        { t: 'figure', src: 'figures/wcmiv-npwt-application.webp', caption: '1. Cut the foam to the wound, extending it into tunnels or undermining. 2. Cut the drape to extend 3–5 cm over adjacent skin, make a small central hole and seal securely. 3. Apply the pad with tubing over the hole.', credit: WCMIV('Applying a VAC dressing', '188'), always: true }
      ],
      refs: ['wcmiv2']
    },
    {
      kind: 'guide', id: 'when', title: 'When to use it: what the guidance says',
      quick: [
        { t: 'rec', org: 'NICE MTG43', strength: 'Standard', text: 'PICO negative pressure wound dressings should be considered as an option for closed surgical incisions in people at high risk of surgical site infection. Evidence shows fewer surgical site infections and seromas than standard dressings.', ref: 'nice-mtg43', always: true },
        { t: 'rec', org: 'NICE CG179', strength: 'Standard', text: 'Do not routinely offer negative pressure wound therapy for pressure ulcers in adults, unless it is necessary to reduce the number of dressing changes.', ref: 'nice-cg179', always: true },
        { t: 'p', text: 'In open tibial fractures, vacuum closure devices are used for temporary cover of exposed bone while a second operation plans definitive cover. They can reduce oedema, improve local blood flow and encourage granulation (Apley).' }
      ],
      refs: ['nice-mtg43', 'nice-cg179', 'apley10-ch31-tibia']
    },
    { kind: 'references', quick: [] }
  ]
};
