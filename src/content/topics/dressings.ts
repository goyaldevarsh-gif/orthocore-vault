import type { Topic } from '../types';

export const dressings: Topic = {
  id: 'wound-dressings',
  title: 'Wound Dressings & Dressing Round',
  format: 'guide',
  area: 'trauma',
  category: 'essentials',
  region: 'Wounds & Dressings',
  crumb: 'Trauma / Practical Essentials / Wounds & Dressings',
  summary: 'How to run a dressing round, choose a dressing by wound moisture, and use common solutions correctly',
  aliases: ['dressing', 'dressing trolley', 'wound care', 'saline', 'betadine', 'povidone iodine', 'hydrogen peroxide', 'H2O2', 'chlorhexidine', 'Oxum', 'hypochlorous', 'Placentrex', 'alginate', 'foam dressing', 'hydrocolloid', 'hydrogel', 'silver dressing', 'NPWT', 'VAC', 'pin site care', 'suture removal'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Oxum and Placentrex information comes from manufacturer listings, not independent trials.'
  ],
  updated: '2026-12-10',
  badges: ['Practical guide', 'NICE NG125'],
  quickCard: {
    basis: 'NICE NG125 · WHO SSI guideline 2018 · Wound Care Made Incredibly Visual (textbook)',
    look: [
      "Same-day review if spreading redness or warmth, pus or foul smell, wound edges separating, black or dusky edges, exposed implant, bone or tendon, or fever.",
      "Match four things: wound size, moisture, infection, and the surrounding skin; re-choose at each change."
    ],
    act: [
      "Use aseptic non-touch technique; clean post-operative wounds first, infected ones last; one swab one wipe, saline for cleaning.",
      "Clean closed incision: simple absorbent dressing, leave alone if dry; shower from 48 hours; cavity or heavy exudate: alginate; moderate exudate: foam; dry or sloughy: hydrogel.",
      "Open fracture: remove gross contamination only, photograph, saline gauze and occlusive film."
    ],
    flags: [
      "No topical antimicrobials on primary-intention wounds; no Eusol and gauze or mercuric antiseptics.",
      "Hydrogen peroxide never into a closed cavity or sinus; chlorhexidine not into open wounds."
    ],
    numbers: [
      "Saline for the first 48 hours; tap water after 48 hours only if the wound has separated or was opened to drain pus.",
      "Hydrocolloid can stay up to 7 days."
    ]
  },
  keyPoints: [
    'Clean wounds first, infected wounds last. Aseptic non-touch technique for every change.',
    'Saline is the cleaning fluid for the first 48 hours; patients may shower after 48 hours (NICE).',
    'No topical antimicrobials on wounds healing by primary intention (NICE).',
    'Choose the dressing by the wound’s moisture: absorb a wet wound, hydrate a dry one.',
    'The real assessment is the wound under the old dressing: look for spreading redness, pus, gaping or exposed implant.'
  ],
  refs: ['nice-ng125', 'who-ssi-2018', 'wcmiv2'],
  sections: [
    {
      kind: 'guide', id: 'round', title: 'The dressing round',
      quick: [
        { t: 'steps', items: [
          { title: 'Order', text: 'Clean post-operative wounds first, contaminated and infected wounds last.' },
          { title: 'Trolley', text: 'Wipe it clean. Sterile items on the top shelf (dressing pack, gauze, saline, tape, sterile scissors, stitch cutter or staple remover). Gloves, apron, hand rub, sharps bin and waste bags on the lower shelf.' },
          { title: 'Prepare', text: 'Explain, give analgesia if needed, clean your hands, expose only the wound.' },
          { title: 'Remove and look', text: 'Non-sterile gloves. Peel tape towards the wound; soak stuck gauze with saline instead of pulling. Inspect before you clean.' },
          { title: 'Clean and dress', text: 'Clean hands and sterile gloves. Saline on gauze, cleanest area outwards, one swab one wipe. Pat the skin dry and apply the chosen dressing.' },
          { title: 'Finish', text: 'Dispose of waste as per your hospital’s biomedical waste policy, clean hands, document what you saw.' }
        ], always: true },
        { t: 'rec', org: 'NICE NG125', strength: 'Standard', text: 'Use an aseptic non-touch technique when changing or removing surgical wound dressings.', ref: 'nice-ng125', always: true },
        { t: 'warn', text: 'Same-day review by the operating team if there is spreading redness or warmth, pus or a foul smell, wound edges separating, black or dusky edges, exposed implant, bone or tendon, or fever with increasing wound pain.', always: true }
      ],
      refs: ['nice-ng125']
    },
    {
      kind: 'guide', id: 'surgical-wounds', title: 'Surgical wounds: what NICE says',
      quick: [
        { t: 'rec', org: 'NICE NG125', strength: 'Standard', text: 'At the end of surgery, cover the incision with a suitable interactive dressing.', ref: 'nice-ng125' },
        { t: 'rec', org: 'NICE NG125', strength: 'Standard', text: 'Clean the wound with sterile saline for up to 48 hours after surgery. After 48 hours, tap water can be used if the wound has separated or was opened to drain pus.', ref: 'nice-ng125', always: true },
        { t: 'rec', org: 'NICE NG125', strength: 'Standard', text: 'Tell patients they can shower safely 48 hours after surgery.', ref: 'nice-ng125' },
        { t: 'rec', org: 'NICE NG125', strength: 'Standard', text: 'Do not use topical antimicrobial agents on wounds healing by primary intention to reduce infection.', ref: 'nice-ng125', always: true },
        { t: 'rec', org: 'NICE NG125', strength: 'Standard', text: 'Do not use Eusol and gauze, moist cotton gauze, or mercuric antiseptic solutions for wounds healing by secondary intention.', ref: 'nice-ng125' },
        { t: 'p', text: 'A clean, dry incision that is healing does not need a daily change. Leave the dressing until the surgeon’s planned check unless it is soaked, loose or the patient is unwell.' }
      ],
      detailed: [
        { t: 'rec', org: 'WHO 2018', strength: 'Strong', text: 'Prepare the skin for surgery with an alcohol-based chlorhexidine solution.', ref: 'who-ssi-2018' },
        { t: 'p', text: 'WHO found no clear benefit of advanced dressings over standard dressings for preventing surgical site infection in primary closed wounds, so choose on practical grounds: absorbent, non-adherent, comfortable and easy to inspect.' }
      ],
      refs: ['nice-ng125', 'who-ssi-2018']
    },
    {
      kind: 'guide', id: 'choose', title: 'Choosing a dressing',
      quick: [
        { t: 'figure', src: 'figures/wcmiv-dressing-moisture-scale.webp', caption: 'Dressing moisture scale: absorb a wet wound, maintain a balanced one, add moisture to a dry one.', credit: 'Courtesy: Wound Care Made Incredibly Visual!, 2nd ed. (Lippincott Williams & Wilkins, 2012), Dressing moisture scale, p. 167.' },
        { t: 'table', head: ['Wound', 'Dressing', 'Note'], rows: [
          ['Clean closed incision', 'Simple absorbent island dressing or film', 'Leave alone if dry'],
          ['Heavy exudate, cavity or tunnelling', 'Alginate (rope for cavities), with a secondary dressing', 'Holds many times its weight; not for dry wounds'],
          ['Moderate to heavy exudate, shallow', 'Foam', 'Change before it saturates or the edges macerate'],
          ['Minimal to moderate exudate, slough', 'Hydrocolloid', 'Can stay up to 7 days; not for heavy exudate, sinuses or fragile skin'],
          ['Dry wound, necrosis or slough', 'Hydrogel with a secondary dressing', 'Adds moisture for autolytic debridement'],
          ['Infected or non-healing', 'Antimicrobial (silver or iodine) for a limited period', 'Treat the infection itself; watch for sensitivity'],
          ['Superficial, little exudate', 'Transparent film', 'Lets you see the wound; does not absorb']
        ], credit: 'Summarised from Wound Care Made Incredibly Visual!, 2nd ed., pp. 167–184.', always: true }
      ],
      detailed: [
        { t: 'p', text: 'Match four things: wound size, amount of moisture, presence of infection, and the condition of the skin around the wound. Re-choose at each change, because the wound changes.' }
      ],
      refs: ['wcmiv2']
    },
    {
      kind: 'guide', id: 'solutions', title: 'Common solutions and products',
      quick: [
        { t: 'table', head: ['Solution', 'What it does', 'Use', 'Caution'], rows: [
          ['Normal saline 0.9%', 'Isotonic wash; removes debris, does not harm healing tissue', 'First choice for cleaning and irrigation', 'Dilutes, does not kill organisms'],
          ['Povidone-iodine', 'Releases iodine; broad antiseptic', 'Intact skin around a wound, procedure skin prep', 'Iodine allergy; can delay healing in an open wound'],
          ['Chlorhexidine in alcohol', 'Fast, lasting skin antiseptic', 'Pre-operative skin preparation', 'Not into open wounds, eyes or ears; let it dry before diathermy'],
          ['Hydrogen peroxide 3%', 'Fizzes and lifts debris and clot; brief effect', 'One short use on a dirty wound, then rinse with saline', 'Never into a closed cavity or sinus (gas can be trapped)'],
          ['Hypochlorous acid solution (e.g. Oxum)', 'Oxidising antiseptic at low strength', 'Rinse or soak dirty and infected wounds as the label directs', 'Use within the label’s window after opening; independent evidence is limited'],
          ['Placenta extract gel (e.g. Placentrex)', 'Not an antiseptic; marketed to support granulation', 'Clean, non-infected slow-healing wounds only', 'Clean and debride first; evidence is mainly manufacturer information']
        ], always: true },
        { t: 'pearl', text: 'Read the ingredient, not the brand. Antiseptics belong mainly on the skin around a wound; the wound bed itself is cleaned with saline.' }
      ],
      refs: ['nice-ng125', 'who-ssi-2018', 'alkem-oxum', 'placentrex-label']
    },
    {
      kind: 'guide', id: 'special', title: 'Open fractures, pin sites, drains and sutures',
      quick: [
        { t: 'rec', org: 'BOAST 2017', strength: 'Standard', text: 'Before formal debridement, handle an open fracture wound only to remove gross contamination and to photograph it, then cover it with saline-soaked gauze and an occlusive film. No “mini-washouts” outside theatre.', ref: 'boast-open-2017', always: true },
        { t: 'table', head: ['Situation', 'What to do', 'Report'], rows: [
          ['External fixator pin site', 'Follow the unit’s pin-care protocol; keep clean and dry; do not let crusts seal in discharge', 'Redness, discharge, loosening, pain'],
          ['Drain', 'Record volume and colour each round; keep the bag below the wound and secured', 'Sudden stop with swelling, fresh bright blood, pus'],
          ['Sutures or staples', 'Remove only on instruction, with sterile instruments; support the edges after', 'Gaping, discharge or tension: stop and call']
        ] }
      ],
      refs: ['boast-open-2017']
    },
    { kind: 'references', quick: [] }
  ]
};
