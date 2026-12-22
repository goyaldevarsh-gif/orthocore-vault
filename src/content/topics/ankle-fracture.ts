import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const ankleFracture: Topic = {
  id: 'ankle-fracture',
  title: 'Ankle Fracture',
  area: 'trauma',
  category: 'lower-limb',
  region: 'Ankle & Foot',
  crumb: 'Trauma / Lower Limb / Ankle & Foot',
  summary: 'Malleolar fractures: stable or unstable, cast or fix, and the syndesmosis',
  aliases: ['malleolar fracture', 'bimalleolar', 'trimalleolar', 'Weber', 'Danis-Weber', 'Lauge-Hansen', 'syndesmosis', 'diastasis', 'Maisonneuve', 'medial clear space', 'posterior malleolus', 'fracture dislocation ankle'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'AOFAS deltoid repair position statement (approved 10 Feb 2026) read through a web tool: it states no evidence grade, only that data are limited. Add to any surgeon-preference discussion, not as a routine step.',
    'Syndesmosis fixation with screw or suture button: standard practice, not a BOAST statement.',
    'Wound check at about 2 weeks and cast for about 6 weeks: common practice.',
    'Weight-bearing or gravity stress view to assess stability of an isolated fibular fracture.'
  ],
  updated: '2026-12-10',
  badges: ['Clinical pathway', 'BOAST', 'AOFAS 2026'],
  quickCard: {
    basis: "BOAST Ankle Fractures standard (2016) · AIM trial (2016) · AOFAS deltoid consensus (2026)",
    figure: "figures/apley-32-5-weber.webp",
    act: [
      { text: "Deformed ankle: reduce and splint urgently, recheck pulses and sensation, X-ray afterwards.", ev: "BOAST 2016" },
      { text: "Stable (isolated Weber A, or B with a congruent mortise): support or boot, weight bear as tolerated.", ev: "BOAST 2016" },
      { text: "Unstable and under 60: fix on the day of injury or the next day. If swollen, elevate and wait.", ev: "BOAST 2016" },
      { text: "Over 60 and unstable: close contact casting is an alternative if the reduction holds.", ev: "BOAST 2016 · AIM trial Moderate" }
    ],
    flags: [
      "Tented skin or an open wound is an emergency. Open unstable injuries follow open fracture principles.",
      "Diabetes or neuropathy: more wound and cast skin problems."
    ],
    numbers: [
      "Medial clear space wider than the space above the talus (about 4 mm) means deltoid injury.",
      "AIM trial (over 60), casting vs surgery: same function; wound problems 1% vs 10%, malunion 15% vs 3%."
    ],
    look: [
      "Twisting injury. Check skin, pulses and sensation; palpate both malleoli, the whole fibula and the 5th metatarsal base. Note diabetes, neuropathy, smoking.",
      "True lateral and mortise views; whole leg if Maisonneuve is possible; CT for a posterior malleolar fragment."
    ]
  },
  keyPoints: [
    'The question is stability: is the talus square in the mortise and does it stay there?',
    'A dislocated or visibly deformed ankle is reduced and splinted at once, before X-ray if the skin is threatened.',
    'Stable fractures: analgesia, splint or boot, weight bearing as tolerated (BOAST).',
    'Unstable mortise under 60: fix on the day of injury or the next day. Over 60: close contact casting is an option if reduction holds (BOAST, AIM trial).',
    'After fixing the fibula, always test the syndesmosis.'
  ],
  refs: ['aofas-deltoid-2026', 'boast-ankle-2016', 'apley10-ch32', 'aim-2016', 'stiell-ottawa-1993'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'why', text: 'The talus must sit squarely under the tibia with the medial and lateral malleoli holding it like a mortise. A shift of the talus changes the contact area and loads the cartilage unevenly, which leads to arthritis. Every decision is about whether the mortise is intact and stays so.', always: true },
        { t: 'table', head: ['Stabiliser', 'Fails as'], rows: [
          ['Lateral: fibula, lateral ligaments', 'Fibular fracture or lateral ligament tear'],
          ['Medial: medial malleolus, deltoid ligament', 'Medial malleolar fracture or deltoid tear (widened medial clear space)'],
          ['Syndesmosis: tibiofibular ligaments, interosseous membrane', 'Diastasis: the fibula separates from the tibia'],
          ['Posterior: posterior malleolus', 'Posterior fragment; the talus can sublux upwards and back']
        ], credit: 'Apley & Solomon 10e, ch. 32.' }
      ],
      detailed: [
        { t: 'p', text: 'Most ankle fractures are twisting injuries with the foot fixed and the body rotating over it. A fracture on one side with tenderness on the other side means a second injury, bony or ligamentous, until proved otherwise.' }
      ],
      refs: ['apley10-ch32']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'list', items: [
          'Mechanism, time, ability to bear weight.',
          'Diabetes and neuropathy, smoking, peripheral vascular disease, mobility and living situation (BOAST: document these).',
          'Skin: tenting, blisters, open wound. Pulses, capillary refill and sensation, before and after any reduction.',
          'Palpate both malleoli, the whole fibula up to the knee, and the base of the 5th metatarsal.'
        ], always: true },
        { t: 'rec', org: 'BOAST 2016', strength: 'Standard', text: 'Reduce and splint a clinically deformed ankle urgently. Repeat and record the neurovascular examination and get X-rays after reduction.', ref: 'boast-ankle-2016', always: true },
        { t: 'pearl', text: 'Not sure an X-ray is needed? Use the Ottawa ankle rules in Clinical Tools.' }
      ],
      refs: ['boast-ankle-2016', 'apley10-ch32', 'stiell-ottawa-1993']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'rec', org: 'BOAST 2016', strength: 'Standard', text: 'Get a true lateral and a mortise view. Image the whole leg if a Maisonneuve injury is possible, and consider CT for a posterior malleolar fragment.', ref: 'boast-ankle-2016', always: true },
        { t: 'table', head: ['Look for', 'Means'], rows: [
          ['Medial clear space wider than the space above the talus (about 4 mm)', 'Deltoid injury: the talus has shifted laterally'],
          ['Talar tilt or loss of parallel joint lines', 'Unstable mortise'],
          ['Widened tibiofibular space on the mortise view', 'Syndesmotic injury'],
          ['Fibular level relative to the joint', 'Weber type (see classification)'],
          ['Posterior lip fragment on the lateral', 'Posterior malleolar fracture; check for posterior talar subluxation']
        ], credit: 'Apley & Solomon 10e, ch. 32.', always: true },
        { t: 'p', text: 'If stability is uncertain in an isolated fibular fracture, a weight-bearing (or gravity stress) view shows whether the talus shifts.' }
      ],
      refs: ['boast-ankle-2016', 'apley10-ch32']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'figure', src: 'figures/apley-32-5-weber.webp', caption: 'Danis–Weber classification, by the level of the fibular fracture: (a) type A, below the syndesmosis; (b) type B, at the syndesmosis; (c) type C, above it, with syndesmotic disruption; (d) type C variant where the ligament avulses a piece of tibia.', credit: APLEY('32.5', '943'), always: true },
        { t: 'table', head: ['Weber', 'Fibular fracture', 'Syndesmosis', 'Usual behaviour'], rows: [
          ['A', 'Below the joint line (avulsion or transverse)', 'Intact', 'Stable if isolated'],
          ['B', 'At the level of the joint, spiral', 'Often partly injured', 'Stable or unstable: depends on the medial side'],
          ['C', 'Above the syndesmosis', 'Torn', 'Unstable; usually needs fixation']
        ], always: true },
        { t: 'p', text: 'Lauge-Hansen describes the mechanism (foot position and the deforming force) and is useful for planning closed reduction: reverse the mechanism.' }
      ],
      refs: ['apley10-ch32']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['Injury', 'Treatment'], rows: [
          ['Isolated Weber A, undisplaced', 'Firm bandage or stirrup brace for comfort; weight bear'],
          ['Weber B, isolated, mortise congruent (stable)', 'Boot or below-knee cast in neutral, weight bear as tolerated'],
          ['Stability uncertain', 'Review within 2 weeks with a weight-bearing X-ray'],
          ['Unstable mortise (bimalleolar, talar shift, Weber C)', 'Reduce, splint, then fix'],
          ['Unstable, over 60, frail or poor skin', 'Close contact casting if reduction can be held']
        ], always: true },
        { t: 'rec', org: 'BOAST 2016', strength: 'Standard', text: 'Stable fractures: analgesia, splint or support, and weight bearing as tolerated. They may not need fracture clinic follow-up.', ref: 'boast-ankle-2016', always: true },
        { t: 'rec', org: 'BOAST 2016', strength: 'Standard', text: 'Under 60 with an unstable mortise: fix on the day of injury or the next day. If swelling prevents this, elevate and wait.', ref: 'boast-ankle-2016', always: true },
        { t: 'rec', org: 'BOAST 2016', strength: 'Standard', text: 'Over 60 with an unstable fracture: close contact casting by trained staff is an alternative to surgery if the reduction is maintained.', ref: 'boast-ankle-2016' }
      ],
      detailed: [
        { t: 'rec', org: 'AIM trial', strength: 'Moderate', text: 'In 620 patients over 60 with unstable ankle fractures, close contact casting gave the same ankle function at 6 months as fixation (Olerud–Molander score), with fewer infection or wound problems (1% vs 10%) but more radiological malunion (15% vs 3%).', ref: 'aim-2016' },
        { t: 'p', text: 'Diabetic and neuropathic patients have more wound breakdown after surgery and more skin problems in casts. Weigh both carefully; casts in neuropathic feet need close, frequent checks.' }
      ],
      refs: ['boast-ankle-2016', 'aim-2016', 'apley10-ch32']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'rec', org: 'AOFAS 2026', strength: 'Expert consensus', text: 'Primary repair of a ruptured deltoid ligament during ORIF of an ankle fracture is an accepted option and is not experimental. AOFAS states the data are limited (level IV case series) and that clinical superiority of repair has not been shown.', ref: 'aofas-deltoid-2026', always: true },
        { t: 'steps', items: [
          { title: 'Fibula first', text: 'Restore length and rotation. Lag screw and neutralisation plate for a spiral Weber B; plate for Weber C.' },
          { title: 'Medial side', text: 'Fix the medial malleolus with one or two screws roughly perpendicular to the fracture. If the medial clear space stays wide after fibular fixation, the deltoid may be trapped: open and free it.' },
          { title: 'Posterior malleolus', text: 'Fix if large or if the talus subluxes posteriorly; plan with CT.' },
          { title: 'Test the syndesmosis', text: 'Pull the fibula laterally with a hook. If the joint opens, reduce the fibula into its notch and stabilise it (screw or suture button), ankle in neutral to slight dorsiflexion.' },
          { title: 'Check the mortise', text: 'Talus square, medial clear space equal to the space above the talus, no diastasis.' }
        ], always: true },
        { t: 'warn', text: 'A malreduced fibula in the incisura is common. Compare with the other side or check under direct vision when in doubt.' }
      ],
      detailed: [
        { t: 'p', text: 'Open ankle fractures: unstable injuries are fixed early even with a wound, provided the soft tissues are not badly damaged and the wound is clean. Otherwise use a spanning external fixator and follow open fracture principles.' },
        { t: 'p', text: 'Subluxations more than 1–2 weeks old are hard to reduce because of organised clot in the syndesmosis, which must be cleared.' }
      ],
      refs: ['apley10-ch32']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'rec', org: 'BOAST 2016', strength: 'Standard', text: 'Allow weight bearing as tolerated after fixation in most patients. Restrict it only for specific concerns about fixation or soft tissues, or in neuropathy.', ref: 'boast-ankle-2016', always: true },
        { t: 'list', items: [
          'Elevate, check the wound at about 2 weeks.',
          'VTE risk assessment and prophylaxis per local protocol (BOAST).',
          'Clinic review within 6 weeks of surgery (BOAST).'
        ] }
      ],
      refs: ['boast-ankle-2016']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'list', items: [
          'Cast or boot for about 6 weeks; a stable fracture can come out of support sooner.',
          'Move the toes, knee and hip from day one; the leg should not hang down idly.',
          'After support comes off: range of motion, calf strength and balance work; elevate and use a support bandage while swelling persists.'
        ], always: true },
        { t: 'rec', org: 'BOAST 2016', strength: 'Standard', text: 'Give patients written information on their injury and how to get back in touch (self-referral) if problems arise.', ref: 'boast-ankle-2016' }
      ],
      refs: ['boast-ankle-2016', 'apley10-ch32']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Notes'], rows: [
          ['Skin necrosis, blisters', 'Reduce deformity early; tented skin is an emergency'],
          ['Wound breakdown and infection', 'Higher in diabetes, smokers, peripheral vascular disease'],
          ['Malunion, incomplete reduction', 'Leads to arthritis unless the talus fits the mortise'],
          ['Medial malleolar non-union', 'Interposed periosteum; prevented by open reduction and screw fixation'],
          ['Stiffness and swelling', 'Common; physiotherapy and elevation'],
          ['CRPS', 'Disproportionate pain, swelling and trophic change'],
          ['Post-traumatic arthritis', 'Late; arthrodesis if severe']
        ], credit: 'Apley & Solomon 10e, ch. 32.', always: true }
      ],
      refs: ['apley10-ch32']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'BOAST: The Management of Ankle Fractures (BOA, August 2016).',
          'AIM trial (JAMA 2016): close contact casting versus surgery in patients over 60.',
          'Ottawa ankle rules (Stiell, 1993): who needs an X-ray.'
        ] }
      ],
      refs: ['boast-ankle-2016', 'aim-2016', 'stiell-ottawa-1993']
    },
    { kind: 'references', quick: [] }
  ]
};
