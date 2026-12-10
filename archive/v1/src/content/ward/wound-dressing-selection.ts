import type { Topic } from '../types';
import { DRAFT } from '../review';

export const woundDressingSelection: Topic = {
  id: 'wound-dressing-selection',
  dept: 'ward',
  title: 'Choosing a Dressing: Wound Colour, Moisture, Change Interval',
  summary: 'Read the wound (red, yellow, black), pick the dressing for the moisture level, and know how long each stays on.',
  aliases: ['dressing selection', 'red yellow black', 'alginate', 'hydrocolloid', 'hydrogel', 'foam dressing', 'transparent film', 'wound packing', 'slough', 'eschar', 'granulation', 'wound pouch'],
  tags: ['ward', 'wound care', 'dressing'],
  order: 3,
  review: {
    ...DRAFT,
    checkpoints: [
      'Paraphrased from one nursing source: Wound Care Made Incredibly Visual, 2nd edition (Lippincott Williams and Wilkins, 2011), Ch. 3 pp. 24 to 30 and Ch. 4 pp. 45 to 50. Follow your unit protocol and the manufacturer’s instructions for each product.',
      'Brand names in the book are US products; use what your hospital stocks.'
    ]
  },
  references: ['woundcare2011'],
  related: ['dressing-trolley', 'open-fractures', 'suturing'],
  sections: [
    {
      id: 'colour',
      kind: 'assessment',
      title: 'Step 1: Read the Wound Colour',
      quick: [
        { t: 'table', head: ['Colour', 'What it is', 'What to do'], rows: [
          ['Red', 'Granulation tissue (pale pink, then beefy red): normal healing', 'Keep it moist, clean and protected from trauma. A transparent film over saline-moist gauze, or hydrogel, foam or hydrocolloid.'],
          ['Yellow', 'Slough (fibrin, soft dead tissue): a medium for bacteria', 'Clean and remove the yellow layer. Moisture-retentive dressing (hydrogel, foam, or moist gauze with or without a debriding enzyme).'],
          ['Black', 'Eschar (dead tissue): the least healthy colour; depth cannot be judged until it is removed', 'Debride as ordered (enzyme, conservative sharp, or hydrotherapy). Exception: a heel ulcer or a wound with poor blood supply and no infection is kept clean and dry, not debrided.']
        ] },
        { t: 'pearl', text: 'A wound with several colours is treated for the worst colour present. If a red, moist wound is not progressing, treat it as chronic.' },
        { t: 'list', items: [
          'Acute (surgical, traumatic) wounds heal predictably, usually by primary intention. Chronic wounds (pressure, vascular, diabetic) have slowed or stopped healing and heal by secondary intention.',
          'Partial thickness stays within the dermis; full thickness goes through it and may expose fat, muscle or bone.'
        ] }
      ],
      refs: ['woundcare2011']
    },
    {
      id: 'dressings',
      kind: 'management',
      title: 'Step 2: Match the Dressing',
      quick: [
        { t: 'table', head: ['Dressing', 'How to apply', 'Change when'], rows: [
          ['Alginate', 'Lay on the wound; cover with gauze or film; secure', 'Heavy drainage: once or twice daily for 3 to 5 days, then every 2 to 4 days. Stop when drainage stops or the bed looks dry.'],
          ['Foam', 'Lay over the wound; tape, net or gauze to hold', 'When the foam no longer absorbs.'],
          ['Hydrocolloid', 'Overlap the wound by about 2.5 cm; smooth out wrinkles, do not stretch; hold with your hand to warm and mould it', 'Every 2 to 7 days; at once if painful, lifting or leaking. Use a skin sealant under tape.'],
          ['Hydrogel', 'Moderate amount of gel on the bed, secondary dressing on top; sheets overlap by 2.5 cm', 'Daily, or as needed to keep the bed moist.'],
          ['Moist saline gauze', 'Moisten, wring out, mould into the wound; separate opposing wound surfaces; do not pack tightly; protect the skin around it', 'Often enough that it stays moist.'],
          ['Transparent film', 'Overlap 2.5 to 5 cm; do not stretch or wrinkle; press the edges', 'Every 3 to 5 days, or when the seal fails.']
        ] },
        { t: 'warning', text: 'Pack a cavity loosely with moist material, only in the wound bed, and finish with dry sterile gauze. Packing too tightly causes pressure damage to granulating tissue, and packing on intact skin macerates it.' },
        { t: 'pearl', text: 'Check the skin around the wound first: healthy, fragile, inflamed, rashy or yeast-infected skin each needs a different approach (film barrier, non-adherent dressing with netting, or asking your orthopaedic consultant if it is warm, red and sore).' }
      ],
      detailed: [
        { t: 'p', text: 'The book lists what a good dressing does: keeps the wound moist, absorbs drainage, conforms to the wound and is comfortable. A composite dressing combines an outer waterproof film, an absorbent foam layer and a silicone inner layer, which reduces the number of products and changes. A contact layer is a perforated single layer that stays on the wound at dressing changes so that fresh tissue is not pulled off; a secondary dressing goes over it.' },
        { t: 'p', text: 'Wounds with copious drainage may need a wound pouch to collect it and protect the skin; measure the wound, apply a skin protectant, and wear a gown and face protection in case of splashes.' }
      ],
      refs: ['woundcare2011']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          { q: 'A heel ulcer is covered with dry black eschar. The foot is cold with weak pulses and there is no sign of infection. What does the book advise?', options: ['Debride with a scalpel today', 'Keep it clean and dry; do not debride a poorly perfused, uninfected heel ulcer', 'Cover with a hydrogel to soften the eschar', 'Pack with moist gauze'], answer: 1, explain: 'In a wound with inadequate blood supply, removing eschar can create an unhealing wound. Check perfusion first and involve the vascular or orthopaedic consultant.' },
          { q: 'A wound bed is covered by soft yellow slough. Which plan fits?', options: ['Leave it alone, it is granulation', 'Clean, remove the yellow layer, then a moisture-retentive dressing', 'Dry dressing only', 'Transparent film directly over slough'], answer: 1, explain: 'Slough is dead fibrin that feeds bacteria; remove it and keep the bed moist.' },
          { q: 'You are packing a cavity wound. What is the correct way?', options: ['Pack tightly so it cannot bleed', 'Moist material, loosely but thoroughly, only in the wound bed, dry gauze on top', 'Dry packing, leave 7 days', 'Pack onto the surrounding skin as well'], answer: 1, explain: 'Tight packing damages granulating tissue and packing on intact skin macerates it.' },
          { q: 'A hydrocolloid dressing is lifting and leaking at day 2. What do you do?', options: ['Leave it until day 7', 'Change it now; it should also be changed at once if the patient has pain', 'Tape it down more tightly', 'Switch to dry gauze permanently'], answer: 1, explain: 'Hydrocolloid stays 2 to 7 days but must be changed immediately if it leaks, lifts or hurts.' }
        ] }
      ]
    }
  ]
};
