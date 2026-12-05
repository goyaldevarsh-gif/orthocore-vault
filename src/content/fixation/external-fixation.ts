import type { Topic } from '../types';
import { DRAFT } from '../review';

export const externalFixation: Topic = {
  id: 'external-fixation',
  dept: 'biomechanics',
  title: 'External Fixators (Frames): Principles and Care',
  summary: 'When a frame is the right tool, how its parts work, what makes it stiffer or more flexible, safe pin placement, pin-site care, and how to convert to definitive fixation.',
  aliases: ['ex-fix', 'external fixation', 'frame', 'Ilizarov', 'ring fixator', 'unilateral frame', 'pin site care', 'half pin', 'Schanz pin', 'damage control orthopaedics frame', 'bridging fixator', 'pelvic frame', 'spanning fixator', 'hybrid fixator', 'pin tract infection'],
  tags: ['fixation', 'external fixator', 'trauma', 'biomechanics', 'procedure'],
  order: 1,
  review: {
    ...DRAFT,
    checkpoints: [
      'Safe pin corridors and frame configurations vary by site and system; consultant to confirm local practice and the specific system used.',
      'Add frame figures once licensed or reviewed images are available.'
    ]
  },
  references: ['rockwood10', 'campbell14', 'boast-open', 'giannoudis2003'],
  related: ['polytrauma', 'open-fractures', 'pelvic-trauma', 'dressing-trolley'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      quick: [
        { t: 'p', text: 'An external fixator holds a fracture from outside the skin using pins or wires in the bone, connected by bars or rings. It is fast, adjustable, and avoids putting implants into a damaged zone.' },
        { t: 'table', caption: 'When a frame is used', head: ['Situation', 'Why a frame'], rows: [
          ['Damage control in polytrauma', 'Quick, little blood loss, can be converted later.'],
          ['Open fracture with severe soft-tissue injury', 'Stabilises without extra implants in a contaminated area; wound access.'],
          ['Unstable pelvis', 'Temporary control of the pelvic ring before definitive fixation.'],
          ['Fractures near joints (spanning frames)', 'Holds length across the joint until swelling settles.'],
          ['Limb lengthening, deformity correction, infected non-union', 'Ring fixators allow gradual correction and weight bearing.']
        ] },
        { t: 'redflag', title: 'Needs same-day review by the operating team if the frame shows', items: [
          'Pin-site pus, spreading redness, or a pin that moves',
          'Loss of reduction or a clamp that has loosened',
          'New numbness, pain out of proportion, or tight compartments',
          'Skin tenting or pressure from a bar or ring'
        ] }
      ]
    },
    {
      id: 'concept',
      kind: 'concepts',
      title: 'Understand the Concept',
      detailed: [
        { t: 'concept', c: {
          understand: 'A frame is a scaffold outside the limb. How stiff the scaffold is decides whether the fracture heals with a little movement (callus) or is held rigidly.',
          why: 'Too flexible and the fracture never settles; too rigid or too unstable can delay healing. Stiffness depends on the parts you choose and how you place them.',
          principles: [
            'Larger diameter pins are stiffer and stronger.',
            'More pins in each main fragment give more stability.',
            'Place pins widely spaced: one close to the fracture and one far.',
            'Keep the bar close to the bone: a shorter lever arm gives a stiffer frame.',
            'Two bars or a second plane increase stiffness; fewer bars give a more flexible frame.',
            'Pins go through safe corridors: avoid the major nerves and vessels.'
          ],
          application: 'Before the frame goes on, ask what it needs to do: a quick temporary hold, a long-term frame, or a gradual corrector. That decides the pins, the bar position and the frame type.'
        } }
      ],
      refs: ['rockwood10', 'campbell14']
    },
    {
      id: 'types',
      kind: 'detail',
      title: 'Frame Types and Parts',
      quick: [
        { t: 'table', head: ['Frame type', 'What it is', 'Best for'], rows: [
          ['Unilateral', 'Half pins on one side joined by a bar.', 'Quick temporary stabilisation, tibia, femur, humerus.'],
          ['Bilateral / delta', 'Frames on two sides or in two planes.', 'More stiffness; pelvic or bridging frames.'],
          ['Ring (Ilizarov-type)', 'Rings joined by rods, with tensioned wires or half pins.', 'Deformity correction, lengthening, infected non-union, periarticular fractures.'],
          ['Hybrid', 'A ring on one fragment with half pins on the other.', 'Near-joint fractures where a ring cannot fit.']
        ] },
        { t: 'p', text: 'Parts of a frame:' },
        { t: 'list', items: [
          'Pins (half pins, e.g. Schanz) and wires',
          'Clamps or rods connecting the pins',
          'Bars or rods running along the limb',
          'Rings and fixation bolts in ring systems'
        ] }
      ]
    },
    {
      id: 'placement',
      kind: 'surgical',
      title: 'Safe Pin Placement',
      quick: [
        { t: 'table', head: ['Bone', 'Common site', 'Structures to protect'], rows: [
          ['Tibia', 'Anteromedial surface, through subcutaneous bone', 'Anterior tibial vessels and deep peroneal nerve if too lateral'],
          ['Femur', 'Lateral aspect', 'Femoral vessels, sciatic nerve, and quadriceps muscle (stiffness)'],
          ['Humerus', 'Anterolateral or lateral, as the site requires', 'Radial nerve and the lateral cutaneous branches in the mid and distal arm'],
          ['Pelvis', 'Iliac crest or supra-acetabular site', 'Lateral femoral cutaneous nerve, intra-pelvic structures']
        ] },
        { t: 'steps', title: 'Principles for every pin', items: [
          { title: 'Know the anatomy', text: 'Identify landmarks and the safe corridor before the skin incision.' },
          { title: 'Incise and dissect', text: 'Make a small skin incision and spread soft tissue to bone so that no nerve or tendon is caught.' },
          { title: 'Protect', text: 'Use a drill guide or sleeve; drill slowly to reduce heat injury to bone.' },
          { title: 'Seat', text: 'Insert the pin by hand or low-speed power until it passes through the far cortex.' },
          { title: 'Check', text: 'Confirm position on imaging; relieve skin tension around the pin.' }
        ] },
        { t: 'warning', text: 'Never place a pin without knowing the structures at risk. If unsure, stop, mark the landmarks on the image and confirm the corridor with the operating surgeon.' }
      ],
      refs: ['rockwood10', 'campbell14']
    },
    {
      id: 'care',
      kind: 'rehab',
      title: 'Pin-Site Care and Follow-up',
      quick: [
        { t: 'checklist', id: 'cl-exfix-care', title: 'Each round', items: [
          'Pin sites inspected: redness, discharge, skin tension',
          'Clamps and bars tight; no loosening',
          'Neurovascular status checked and recorded',
          'Skin around the frame free of pressure',
          'Pin-site care done per the unit protocol',
          'Patient and carers know how to look after the frame',
          'Analgesia adequate; movement and exercises encouraged'
        ] },
        { t: 'table', head: ['Problem', 'What it looks like', 'First action'], rows: [
          ['Pin-site infection', 'Redness, discharge, pain', 'Pin-site care, oral antibiotics per protocol, review by the operating team'],
          ['Loosening', 'Pin moves; pain on loading', 'Review and consider pin exchange or frame revision'],
          ['Joint stiffness', 'Reduced range of motion', 'Physiotherapy; keep the joint moving if the frame allows'],
          ['Skin tenting or pressure', 'Blanching, pain', 'Release the skin around the pin or reposition the pin']
        ] }
      ],
      refs: ['rockwood10', 'campbell14']
    },
    {
      id: 'conversion',
      kind: 'surgical',
      title: 'Converting to Definitive Fixation',
      quick: [
        { t: 'p', text: 'A temporary frame is usually exchanged for internal fixation (nail or plate) once the patient\'s physiology and the soft tissues allow. Conversion should be planned, with imaging and a clear timeline from the consultant.' },
        { t: 'list', items: [
          'Resuscitation targets met and patient fit for a longer operation',
          'Wounds clean; soft tissue improving',
          'Pin sites clean (infection raises the risk of deep infection)',
          'Implant and approach planned before theatre'
        ] },
        { t: 'evidence', text: 'The best timing and method of converting a temporary frame in polytrauma remain areas of evolving evidence. Decisions are consultant-led.' }
      ],
      refs: ['giannoudis2003', 'rockwood10']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'Which change makes a unilateral frame stiffer?',
            options: ['Moving the bar further from the bone', 'Using thinner pins', 'Moving the bar closer to the bone', 'Using fewer pins'],
            answer: 2,
            explain: 'A shorter lever arm between bar and bone increases stiffness; thicker pins and more pins also help.'
          },
          {
            q: 'Why is an external fixator used in damage control orthopaedics?',
            options: ['It is the definitive treatment', 'It is quick with little blood loss and can be converted later', 'It avoids all complications', 'It removes the need for imaging'],
            answer: 1,
            explain: 'A frame gives quick, temporary stability without a long operation.'
          },
          {
            q: 'What is the first thing to check if pin sites look red and discharging?',
            options: ['Nothing, it is normal', 'Whether it is a pin-site infection or loosening and review early', 'Replace all pins immediately', 'Remove the frame'],
            answer: 1,
            explain: 'Early recognition and pin-site care limit progression; a loose pin needs review.'
          }
        ] }
      ]
    },
    {
      id: 'mistakes',
      kind: 'mistakes',
      title: 'Common Mistakes',
      quick: [
        { t: 'pearl', text: 'Pin-site trouble starts small: a little redness or discharge. Report it at the first round it appears, and at every round check that the clamps and bars are tight and the frame has not shifted.' },
        { t: 'mistakes', items: [
          'Pins placed without knowing the structures at risk.',
          'Bar too far from the bone, making the frame floppy.',
          'Pins clustered together near the fracture.',
          'Skin tension around pins not released.',
          'Ignoring early pin-site infection.',
          'No plan for conversion.'
        ] }
      ]
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'A frame is a scaffold: stiffness comes from pins, spacing and bar distance.',
          'Know the safe corridor before every pin.',
          'Check pin sites and neurovascular status every round.',
          'Temporary frame: plan the conversion.'
        ] }
      ]
    }
  ]
};
