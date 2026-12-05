import type { Topic } from '../types';
import { DRAFT } from '../review';

export const traction: Topic = {
  id: 'thomas-splint-traction',
  dept: 'casting',
  title: 'Thomas Splint & Traction (Skin and Skeletal)',
  summary: 'What traction does, how to apply a Thomas splint and skin traction, how skeletal traction pins are placed safely, and how to look after a patient in traction.',
  aliases: ['Thomas splint', 'Hamilton Russell', 'Buck traction', 'skin traction', 'skeletal traction', 'Steinmann pin', 'Denham pin', 'femoral shaft splint', 'traction weights', 'balanced traction', 'Bohler Braun', 'traction pin'],
  tags: ['traction', 'splint', 'femur', 'procedure', 'casting'],
  order: 2,
  review: {
    ...DRAFT,
    checkpoints: [
      'Weights, pin sites and splint measurements are standard teaching; consultant to confirm the unit\'s protocol before use on a patient.',
      'Add step-by-step figures when licensed or reviewed images are available.'
    ]
  },
  references: ['rockwood10', 'campbell14', 'atls11'],
  related: ['emergency-immobilisation', 'neurovascular-assessment', 'polytrauma', 'slabs-and-casts'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      safety: [
        { t: 'warning', text: 'Do not apply traction to a limb with a suspected pelvic, acetabular or hip fracture without the consultant\'s advice, and do not use it on a limb with a vascular injury or an open wound without the consultant\'s agreement.' }
      ],
      quick: [
        { t: 'p', text: 'Traction pulls a limb along its length. It reduces pain and bleeding in a long-bone fracture by holding length and alignment until definitive treatment.' },
        { t: 'table', caption: 'Types of traction', head: ['Type', 'How it pulls', 'Typical use'], rows: [
          ['Splint traction (Thomas splint)', 'Ring on the ischial tuberosity, force from a hitch over the ankle or foot.', 'Femoral shaft fractures, emergency splinting and transfer.'],
          ['Skin traction', 'Adhesive or foam straps on the skin of the limb.', 'Short-term traction, usually light weights, for femoral fractures and some children.'],
          ['Skeletal traction', 'Pin through the bone attached to a bow and weights.', 'Longer-term traction, heavier weights, pelvic and femoral injuries, awaiting surgery.']
        ] },
        { t: 'redflag', title: 'Needs urgent review if the limb shows', items: [
          'Cold, pale or pulseless foot',
          'New numbness, foot drop or loss of movement',
          'Pressure sore at the heel, ischium or groin',
          'Pin site discharge, redness or loosening',
          'Calf swelling or pain (DVT)'
        ] }
      ]
    },
    {
      id: 'concept',
      kind: 'concepts',
      title: 'Understand the Concept',
      detailed: [
        { t: 'concept', c: {
          understand: 'A broken femur is shortened by the powerful thigh muscles, which pull the fragments past each other. Traction pulls against that shortening.',
          why: 'Restoring length cuts the volume the thigh can bleed into, reduces pain, and makes the fracture easier to nurse.',
          principles: [
            'Pull in line with the long axis of the bone.',
            'Counter-traction is as important as traction: something has to push back (the ischial ring in a Thomas splint, or gravity from the bed tilt).',
            'Skin can only take a light load; heavier loads need a pin through bone.',
            'Check the limb often: traction is a slow, silent pull.'
          ],
          application: 'Before starting, decide what the traction is for: temporary stabilisation, or maintaining position until surgery. That decides the type and the weight.'
        } }
      ],
      refs: ['rockwood10', 'campbell14']
    },
    {
      id: 'thomas',
      kind: 'surgical',
      title: 'Thomas Splint',
      quick: [
        { t: 'steps', items: [
          { title: 'Analgesia', text: 'Give adequate analgesia first; a femoral block per local policy helps greatly.' },
          { title: 'Check', text: 'Document pulses and nerves; check the skin; confirm there is no pelvic or hip injury that traction should not be used on.' },
          { title: 'Choose the size', text: 'The ring should sit comfortably on the ischial tuberosity and the groin; the splint should be long enough to extend past the foot. Measure against the uninjured limb.' },
          { title: 'Prepare the leg', text: 'Apply skin traction straps or an ankle hitch with padding over the malleoli.' },
          { title: 'Apply traction', text: 'One person holds steady traction on the limb while another slides the splint up so the ring seats against the ischial tuberosity.' },
          { title: 'Secure', text: 'Attach the hitch to the end of the splint, support the leg with slings or bandages, and keep the knee slightly bent.' },
          { title: 'Check again', text: 'Pulses, sensation and movement; skin at the ring and heel; X-ray in the splint.' }
        ] },
        { t: 'checklist', id: 'cl-thomas', title: 'After applying a Thomas splint', items: [
          'Foot pulses and capillary refill checked and documented',
          'Sensation and toe movement checked',
          'Ring sitting on the ischium, not on the soft tissue of the groin',
          'No pressure over heel, malleoli, or peroneal nerve at the fibular head',
          'Traction maintained and the foot not rotating',
          'Pain controlled',
          'Splint and limb fixed for transfer'
        ] }
      ],
      refs: ['rockwood10', 'campbell14', 'atls11']
    },
    {
      id: 'skin',
      kind: 'surgical',
      title: 'Skin Traction',
      quick: [
        { t: 'steps', items: [
          { title: 'Prepare the skin', text: 'Clean, dry, inspect. Do not use over broken skin, burns, severe varicose veins, or vascular disease.' },
          { title: 'Apply the strap', text: 'Apply the adhesive or foam strap along the medial and lateral sides of the limb, leaving the malleoli padded and free.' },
          { title: 'Bandage', text: 'Secure with a bandage that is firm but does not constrict.' },
          { title: 'Hang the weight', text: 'Attach cord over the pulley at the end of the bed; use the weight your consultant has ordered.' },
          { title: 'Elevate and counter-traction', text: 'Raise the foot of the bed so the patient\'s body weight provides counter-traction.' },
          { title: 'Check', text: 'Straps, skin and pulses each shift; weights hang free.' }
        ] },
        { t: 'warning', text: 'Skin traction can only take a light load because the straps rely on friction and shear on the skin. Heavier loads slip or injure the skin; use skeletal traction instead.' }
      ],
      refs: ['rockwood10', 'campbell14']
    },
    {
      id: 'skeletal',
      kind: 'surgical',
      title: 'Skeletal Traction',
      quick: [
        { t: 'table', head: ['Site', 'Direction of pin', 'Structure to protect'], rows: [
          ['Proximal tibia', 'Lateral to medial', 'Common peroneal nerve on the lateral side'],
          ['Distal femur', 'Medial to lateral', 'Femoral (superficial femoral) vessels on the medial side'],
          ['Calcaneum', 'Medial to lateral', 'Posterior tibial neurovascular bundle on the medial side']
        ] },
        { t: 'steps', title: 'Principles of pin insertion', items: [
          { title: 'Consent and sterility', text: 'Explain the procedure, obtain consent, and use full aseptic technique with local anaesthetic.' },
          { title: 'Landmarks', text: 'Identify the entry and exit points from the anatomical landmarks and the safe direction in the table.' },
          { title: 'Insert', text: 'Pass the pin through skin and bone with slow, controlled drilling; confirm it is central and level.' },
          { title: 'Cover the ends', text: 'Cap or cover pin ends so they cannot injure the patient or staff.' },
          { title: 'Attach the bow', text: 'Attach the bow and apply the ordered weight in line with the bone.' },
          { title: 'Document', text: 'Pin site, direction, weight, neurovascular status, and the time.' }
        ] },
        { t: 'warning', text: 'Insert pins in the direction that protects the nerve or vessel on the safe side. Do your first pins only under supervision, with the surgeon confirming the entry point and direction.' }
      ],
      detailed: [
        { t: 'p', text: 'The weight used depends on the fracture, the patient and the consultant\'s preference. Common teaching ties it to a fraction of body weight, with less used for older or smaller patients. Always follow the written order.' }
      ],
      refs: ['rockwood10', 'campbell14']
    },
    {
      id: 'nursing',
      kind: 'rehab',
      title: 'Looking After a Patient in Traction',
      quick: [
        { t: 'checklist', id: 'cl-traction-care', title: 'Each round', items: [
          'Weights hang free, cord on the pulley, nothing resting on the floor',
          'Limb in line; foot not rotated',
          'Pulses, sensation and toe movement checked',
          'Heels, ischium and sacrum checked for pressure',
          'Pin sites clean and without discharge',
          'Chest, calf and bowel care considered (immobility)',
          'Analgesia adequate',
          'Patient understands not to remove weights'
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
            q: 'Where does the ring of a Thomas splint sit?',
            options: ['Over the greater trochanter', 'Against the ischial tuberosity and groin', 'At the knee', 'At the iliac crest'],
            answer: 1,
            explain: 'The ring pushes back against the ischium so that traction can pull against it.'
          },
          {
            q: 'Why is skin traction limited to light weights?',
            options: ['It is cheaper', 'Heavier loads slip or injure the skin', 'It cannot be applied to the leg', 'It needs an anaesthetic'],
            answer: 1,
            explain: 'Skin traction relies on friction and shear on the skin; heavier loads need a pin through bone.'
          },
          {
            q: 'Which direction is a proximal tibial traction pin normally inserted?',
            options: ['Medial to lateral', 'Lateral to medial', 'Anterior to posterior', 'Posterior to anterior'],
            answer: 1,
            explain: 'Lateral to medial protects the common peroneal nerve on the lateral side.'
          }
        ] }
      ]
    },
    {
      id: 'mistakes',
      kind: 'mistakes',
      title: 'Common Mistakes',
      quick: [
        { t: 'pearl', text: 'Traction only works when the weight hangs free. If the weights rest on the floor or the bed frame, or the rope is caught on the pulley, the limb is not being pulled. Look at the weights at every round.' },
        { t: 'mistakes', items: [
          'Applying traction on a limb with a suspected hip or pelvic fracture.',
          'Heavy weights on skin traction.',
          'Pressure over the fibular head causing a foot drop.',
          'Weights resting on the bed frame or floor.',
          'Not rechecking pulses after application.',
          'Missing pin-site infection until the pin loosens.'
        ] }
      ]
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'Traction restores length, reduces bleeding and pain.',
          'Thomas splint: ring on the ischium; check the heel and fibular head.',
          'Skin traction only for light loads.',
          'Skeletal pins: choose the direction that protects the nerve or vessel.'
        ] }
      ]
    }
  ]
};
