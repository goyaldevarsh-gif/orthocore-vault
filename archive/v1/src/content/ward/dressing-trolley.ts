import type { Topic } from '../types';
import { DRAFT } from '../review';

export const dressingTrolley: Topic = {
  id: 'dressing-trolley',
  dept: 'ward',
  title: 'Dressing Trolley & Wound Dressing Round',
  summary: 'What goes on the trolley and why, the order of a dressing round, a clean technique step by step, and what each common solution does.',
  aliases: ['dressing round', 'dressing trolley', 'wound dressing', 'aseptic technique', 'saline', 'povidone iodine', 'betadine', 'hydrogen peroxide', 'H2O2', 'Oxum', 'Placentrex', 'hypochlorous acid', 'super oxidised solution', 'placenta extract', 'chlorhexidine', 'wound cleaning', 'suture removal', 'pin site care'],
  tags: ['ward', 'wound', 'dressing', 'infection', 'procedure'],
  order: 1,
  review: {
    ...DRAFT,
    checkpoints: [
      'Solution properties are standard teaching; each unit\'s protocol (strengths, which solution first-line) should be confirmed by the consultant.',
      'Hypochlorous acid (Oxum) and placenta extract (Placentrex) rows come from manufacturer / product-listing information, not clinical trials; consultant to confirm whether and when the unit uses them.',
      'Suture / staple removal timing is surgeon- and site-specific: deliberately not given as numbers.'
    ]
  },
  references: ['who-ssi2018', 'campbell14', 'oxum-label', 'placentrex-info'],
  related: ['open-fractures', 'emergency-immobilisation'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      quick: [
        { t: 'p', text: 'A dressing round is a small operation done at the bedside. The aim is a clean wound, an undisturbed healing surface, and no infection carried from one patient to the next.' },
        { t: 'steps', title: 'The round in six moves', items: [
          { title: 'Plan the order', text: 'Clean (e.g. fresh post-op) wounds first, then contaminated or infected wounds last.' },
          { title: 'Set up the trolley', text: 'Sterile items on the top shelf, clean items below; hands cleaned before touching anything.' },
          { title: 'Explain and position', text: 'Tell the patient what you will do, offer analgesia, expose only the wound.' },
          { title: 'Remove and look', text: 'Take off the old dressing, inspect the wound (see assessment).' },
          { title: 'Clean and dress', text: 'No-touch technique; clean from the cleanest area outward; apply the new dressing.' },
          { title: 'Dispose and document', text: 'Waste in the correct bag, hands cleaned, findings written in the notes.' }
        ] },
        { t: 'pearl', text: 'Take the dressing off and look. Most dressing rounds that matter are not about the new dressing; they are about spotting the red flag under the old one.' }
      ]
    },
    {
      id: 'trolley',
      kind: 'checklist',
      title: 'The Dressing Trolley',
      quick: [
        { t: 'table', caption: 'What goes where', head: ['Shelf', 'Contents', 'Why'], rows: [
          ['Top (clean surface)', 'Sterile dressing pack (forceps, gallipot, towel, gauze), sterile gloves, normal saline, antiseptic if used by your unit, sterile gauze and pads', 'Everything that touches the wound stays sterile and within reach.'],
          ['Top (clean surface)', 'Tape or adhesive dressing, crepe bandage, sterile scissors, stitch cutter / staple remover for removals', 'Used to secure and finish the dressing.'],
          ['Bottom shelf', 'Non-sterile gloves, apron, mask, hand rub, sharps container, waste bags, protective sheet for the bed', 'Items you handle before and after, kept away from sterile supplies.']
        ] },
        { t: 'checklist', id: 'cl-trolley', title: 'Before wheeling the trolley out', items: [
          'Trolley wiped clean and dry',
          'Sterile pack in date and intact',
          'Saline, antiseptic and any ordered topical solution present',
          'Enough gauze, pads and tape for every patient',
          'Gloves in the right sizes',
          'Waste bags and sharps container in place',
          'Bed protector and hand rub on the lower shelf'
        ] },
        { t: 'warning', text: 'In India, dressings and soiled material go in the yellow biomedical waste bag; follow your hospital\'s waste segregation policy.' }
      ],
      refs: ['campbell14']
    },
    {
      id: 'technique',
      kind: 'surgical',
      title: 'Clean Dressing Technique',
      quick: [
        { t: 'steps', items: [
          { title: 'Hands', text: 'Clean hands with rub or soap and water; put on non-sterile gloves to remove the old dressing.' },
          { title: 'Remove', text: 'Peel tape towards the wound, loosen stuck gauze with saline rather than pulling it off.' },
          { title: 'Assess', text: 'Look at the wound, edges, skin around it, drain and discharge before cleaning.' },
          { title: 'New gloves', text: 'Clean hands again and put on sterile gloves.' },
          { title: 'Clean', text: 'Use saline on sterile gauze. Wipe from the cleanest part outward; use each swab once and discard.' },
          { title: 'Dry the surrounding skin', text: 'Pat dry so the tape sticks and the skin does not soften.' },
          { title: 'Cover', text: 'Apply a dressing that suits the wound (dry pad for a dry incision; absorbent pad if discharge) and secure it without tight circumferential tape.' },
          { title: 'Finish', text: 'Dispose, remove gloves, clean hands, record what you saw and did.' }
        ] },
        { t: 'redflag', title: 'Needs same-day review by the operating team if the wound shows', items: [
          'Spreading redness, heat, or swelling around it',
          'Pus, foul smell, or wound edges separating',
          'Exposed implant, bone or tendon',
          'Black or dusky skin edges',
          'Fever or increasing pain with a dressing change'
        ] }
      ],
      detailed: [
        { t: 'p', text: 'Fresh, clean surgical wounds that are healing normally do not need daily dressing changes; a dry dressing can stay in place until the surgeon\'s instruction, or sooner if it becomes wet or soaked. Contaminated or discharging wounds are dressed more often.' },
        { t: 'evidence', text: 'WHO recommends alcohol-based chlorhexidine gluconate antiseptic solutions for skin preparation before surgery. Evidence for specific dressing types in preventing infection is limited, so the dressing is chosen on practical grounds: absorbent, non-adherent, comfortable, and easy to inspect.' }
      ],
      refs: ['who-ssi2018', 'campbell14']
    },
    {
      id: 'solutions',
      kind: 'detail',
      title: 'Solutions: What Each Does',
      quick: [
        { t: 'table', caption: 'Common wound solutions (standard teaching)', head: ['Solution (generic name first)', 'What it does', 'Use it for', 'Be careful'], rows: [
          ['Normal saline 0.9%', 'Isotonic; washes away debris and loosens dressings; does not harm healing tissue.', 'Routine wound cleaning and irrigation; first choice for most wounds.', 'Not an antiseptic; it dilutes, it does not kill.'],
          ['Povidone-iodine', 'Iodophor that releases iodine, killing a broad range of bacteria and fungi.', 'Skin antisepsis around a wound or before a procedure.', 'Iodine allergy; stains; can irritate or delay healing in open wounds at higher concentrations.'],
          ['Hydrogen peroxide 3%', 'Breaks down on contact with tissue and releases oxygen; the bubbling loosens dirt and clot. Antiseptic effect is brief.', 'Short use to loosen debris or dried blood from a dirty wound, then rinse with saline.', 'Not for repeated use on clean healing wounds; do not force into closed cavities or deep sinuses.'],
          ['Chlorhexidine in alcohol', 'Quick, broad antiseptic with a lasting effect on skin.', 'Skin preparation before surgery (WHO recommendation).', 'Not for open wounds, eyes, or ears; let it dry before cautery or drapes.'],
          ['Hypochlorous acid / super-oxidised solution (brand: Oxum)', 'HOCl is the same oxidant white blood cells make to kill microbes. It oxidises proteins and fats of bacteria, fungi and viruses, so it kills quickly at very low strength (Oxum label: 0.006% in oxidised water). At this strength it is described as gentle on host tissue.', 'Rinse, spray or soak infected or dirty wounds, burns, diabetic foot and pressure ulcers, and abscess cavities. Label: keep the wound moist with it for about 5 minutes at each dressing change.', 'Works only while fresh and in contact: use before the expiry window on the label (Oxum: within 30 days of opening), keep sealed, and do not dilute. Independent trial evidence for the brand is limited.'],
          ['Human placenta extract gel (brand: Placentrex)', 'Not an antiseptic. A tissue extract that is said to calm inflammation, improve blood supply and support collagen formation, helping a clean wound bed granulate.', 'Clean, non-infected chronic or slow-healing wounds, diabetic and pressure ulcers, burns, incisions: thin layer on a clean, dry wound as directed.', 'Clean and debride first; it does not treat infection. Avoid if allergic to placental products or to gentamicin, vancomycin or amphotericin B (product listing). Evidence is mostly manufacturer information.']
        ] },
        { t: 'pearl', text: 'Read the ingredient, not the brand. Oxum is a hypochlorous acid solution, so it belongs on a dirty or infected wound to clean it. Placentrex is a placenta extract gel, so it belongs on a wound that is already clean and needs to granulate. Cleaning first and healing second is the order on the trolley.' },
        { t: 'steps', title: 'How to use them at the bedside', items: [
          { title: 'Saline', text: 'Irrigate from a syringe or squeeze bottle with gentle pressure, from the cleanest area outward; soak stuck gauze for a minute before lifting it.' },
          { title: 'Povidone-iodine', text: 'Paint the intact skin around the wound in outward circles and let it dry; do not pour it into the wound bed. Ask about iodine allergy first.' },
          { title: 'Hydrogen peroxide', text: 'Dab with a gauze soaked in 3% solution on a dirty wound or dried blood, wait for the fizzing to stop, then rinse well with saline. One short use, not every round.' },
          { title: 'Oxum (hypochlorous acid)', text: 'Per the label: rinse, spray or soak gauze and keep it in contact with the wound for the time the label gives, then cover. Clean and debride first so the solution reaches the tissue.' },
          { title: 'Placentrex gel', text: 'Only after the wound is clean and dry: spread a thin layer with a sterile applicator or gloved finger over the wound bed as the label directs, then cover with a non-adherent dressing. Do not use on an infected wound.' }
        ] },
        { t: 'warning', text: 'Brand product rows are what the manufacturer says, not independent trial results. Read the label, check the indication, and follow your consultant\'s instruction.' }
      ],
      detailed: [
        { t: 'concept', c: {
          understand: 'A healing wound is full of living cells that repair tissue. Many antiseptics kill bacteria and also kill those cells.',
          why: 'The more often a wound is flooded with a strong antiseptic, the more healing is delayed. Most wounds heal best when they are kept clean, moist and undisturbed.',
          principles: [
            'Clean with saline; antiseptics belong mainly on the skin around the wound.',
            'Use the weakest solution that does the job, for the shortest time.',
            'Debride dead tissue; no solution replaces that.',
            'Match the dressing to the wound: absorb discharge, protect the surface.'
          ],
          application: 'Before reaching for a bottle, ask: is this wound clean or dirty, and what do I want the solution to do? Washing out debris is a different job from killing bacteria.'
        } }
      ],
      refs: ['who-ssi2018', 'campbell14', 'oxum-label', 'placentrex-info']
    },
    {
      id: 'pins',
      kind: 'surgical',
      title: 'Pin Sites, Drains and Suture Removal',
      quick: [
        { t: 'table', head: ['Situation', 'What to do', 'What to watch'], rows: [
          ['External fixator pin site', 'Follow the unit\'s pin-care protocol; keep sites clean and dry; avoid crusts forming a seal over discharge.', 'Redness, discharge, loosening, pain: report early.'],
          ['Drain', 'Record the amount and colour at each round; secure it; keep the bag below the wound.', 'Sudden stop with swelling, bright blood, or purulent drainage.'],
          ['Suture or staple removal', 'Remove only on instruction, with clean technique and sterile instruments. Support the wound edges after.', 'Gaping, discharge, or tension: stop and call the surgeon.']
        ] }
      ]
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'In what order should a dressing round usually be done?',
            options: ['Infected wounds first so they get the most time', 'Clean wounds first, infected wounds last', 'Nearest bed first, regardless of wound', 'Random order'],
            answer: 1,
            explain: 'Clean wounds are done first so organisms from infected wounds are not carried to them.'
          },
          {
            q: 'Which solution is the usual first choice for routine cleaning of a wound?',
            options: ['Hydrogen peroxide', 'Strong povidone-iodine', 'Normal saline', 'Alcohol'],
            answer: 2,
            explain: 'Normal saline cleans without harming healing tissue.'
          },
          {
            q: 'Why should hydrogen peroxide not be forced into a deep sinus or closed cavity?',
            options: ['It is too expensive', 'Released gas can be trapped and cause injury', 'It stains the dressing', 'It cools the wound'],
            answer: 1,
            explain: 'The oxygen it releases cannot escape from a closed space and may cause tissue damage or gas embolism.'
          }
        ] }
      ]
    },
    {
      id: 'mistakes',
      kind: 'mistakes',
      title: 'Common Mistakes',
      quick: [
        { t: 'mistakes', items: [
          'Pulling off a stuck dressing instead of soaking it with saline.',
          'Using the same swab twice or wiping back towards the wound.',
          'Putting strong antiseptics on every healing wound at every change.',
          'Wheeling an unwiped trolley between patients.',
          'Not looking at the wound because the old dressing "looks fine".',
          'Not writing down what the wound looked like.'
        ] }
      ]
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'Clean to dirty: order the round.',
          'Saline cleans; antiseptics belong on skin.',
          'No-touch technique and one swab, one wipe.',
          'Look under the dressing: that is the actual assessment.'
        ] }
      ]
    }
  ]
};
