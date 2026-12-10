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
      'Stewart (1975) is an older text with an OCR-scanned copy; weights and pin sites are from the book as written. The upper tibial and lower femoral pin distances were unreadable and are left out. Confirm all weights with the unit protocol.',
      'Add step-by-step figures when licensed or reviewed images are available.'
    ]
  },
  references: ['rockwood10', 'campbell14', 'atls11', 'stewart1975'],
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
      id: 'stewart-principles',
      kind: 'concepts',
      title: 'Fixed and Sliding Traction, Weights and Splint Sizing',
      quick: [
        { t: 'warning', text: 'From Stewart (1975), an older text with weights in pounds. Your consultant sets the actual weight for the patient; treat the numbers as the book\u2019s starting points and confirm with the unit protocol.' },
        { t: 'p', text: 'Traction needs counter-traction, or the whole body is simply pulled along and the muscle spasm is not overcome. Fixed traction takes its counter-traction from a fixed point on the body (the ring of a Thomas splint at the groin and ischial tuberosity). Sliding traction uses body weight: the foot of the bed is raised and the patient tends to slide the other way; the splint then only cradles the limb (Ch. 1).' },
        { t: 'table', caption: 'Fixed against sliding traction (Ch. 1, 3 and 4)', head: ['', 'Fixed', 'Sliding'], rows: [
          ['Counter-traction', 'The splint ring against the root of the limb', 'Raised foot of the bed and body weight'],
          ['Good for', 'Holding a reduction already obtained (a reduced transverse femoral fracture suits best); does not obtain reduction', 'Obtaining reduction of oblique, spiral or shortened fractures and holding it until union'],
          ['Weight', 'Cords tied to the splint end; about 5 lb (2.3 kg) on the splint end eases the ring pressure', 'Weight on a cord over a pulley; heavier weight needs a higher bed foot'],
          ['Risks', 'Pressure sores at the ring (daily skin check); cords can stretch and strapping slide', 'Splint slipping down the limb; distraction at the fracture if the weight stays too heavy'],
          ['Moving the patient', 'Self-contained, so the patient can be lifted with less risk', 'Depends on gravity; needs the bed tilt kept']
        ] },
        { t: 'table', caption: 'Weights named in the book', head: ['Situation', 'Weight (as written)'], rows: [
          ['Skin traction, maximum', '15 lb (6.7 kg)'],
          ['Femoral shaft, starting weight, adult', '10 to 20 lb (4.5 to 9.0 kg)'],
          ['Femoral shaft, child', '2 to 10 lb (1.0 to 4.5 kg)'],
          ['Sliding traction in a \u201cfixed\u201d Thomas splint, most adults', '18 lb (8.2 kg)'],
          ['Fisk splint: reduce after six weeks to', '6 to 8 lb (2.7 to 3.6 kg)'],
          ['Buck\u2019s traction', '5 to 7 lb (2.3 to 3.2 kg)'],
          ['Hamilton Russell, adult', '8 lb (3.6 kg)']
        ] },
        { t: 'pearl', text: 'The initial weight to reduce a fracture is greater than the weight to hold it. Once length is restored, cut the weight down to what holds the reduction and check length with a tape measure and X-ray, so the fracture is not distracted. The right weight is found by trial, watching the fracture (Ch. 4).' },
        { t: 'steps', title: 'Choosing a Thomas splint (Ch. 2)', items: [
          { title: 'Ring size', text: 'Measure the thigh girth just below the gluteal fold and ischial tuberosity along the slope of the ring (an oblique line). That equals the inside circumference of the padded ring. If the injured thigh cannot be measured, use the other thigh; add 5 cm if the injured thigh is swollen. Accuracy matters for fixed traction, much less for sliding traction.' },
          { title: 'Length', text: 'Measure crotch to heel and add 15 to 23 cm. That is the inner side bar length.' },
          { title: 'Slings', text: 'Make slings of 15 cm domette or calico between the side bars, lined with gamgee. Cut them long and trim later. The distal sling must end about 6 cm above the heel to avoid pressure over the tendo Achillis.' },
          { title: 'Thigh pad', text: 'Put one pad roughly 15 by 23 cm and about 5 cm thick transversely under the lower thigh to keep the normal forward bow of the femur.' },
          { title: 'Knee flexion', text: 'In fixed traction, the book allows 15 to 20 degrees of knee flexion. With a knee-flexion piece in sliding traction, 20 to 30 degrees, hinge level with the adductor tubercle.' }
        ] },
        { t: 'steps', title: 'Applying fixed traction for a femoral shaft fracture (Ch. 3)', items: [
          { title: 'Pin and splint', text: 'Under anaesthesia insert an upper tibial pin (a Denham pin in older bone), attach the stirrup, thread the prepared splint over the limb. Check the pulses and the X-rays so you know which way the fragments need to move.' },
          { title: 'Reduce the distal to the proximal', text: 'An assistant pulls in the long axis and seats the ring against the ischial tuberosity. You hold the limb above and below the fracture and move the distal fragment to meet the proximal one, because the proximal fragment is held by its muscles.' },
          { title: 'Check apposition', text: 'Briefly ease the traction; no telescoping means the ends are in contact.' },
          { title: 'Lower onto the splint', text: 'Lower the limb with traction maintained, tie a cord from each pin end to the splint end, release the stirrup.' },
          { title: 'Image and pulses', text: 'A and P and lateral X-rays. Feel the dorsalis pedis and posterior tibial pulses; if they are lost, ease the traction, and if they do not return call the on-call orthopaedic consultant at once.' }
        ] },
        { t: 'table', caption: 'Named tractions in the book (Ch. 4)', head: ['Traction', 'Use', 'Note'], rows: [
          ['Buck\u2019s', 'Temporary hold for femoral neck fractures; femoral shaft in older, larger children', 'Skin traction above the knee; does not control rotation'],
          ['Hamilton Russell', 'Femoral shaft; after hip arthroplasty', 'Knee sling and pulleys; the pulley system roughly doubles the pull on the limb before friction'],
          ['Bryant\u2019s (gallows)', 'Femoral shaft fracture in children', 'Buttocks just off the mattress. Safe under 2 years; vascular risk 2 to 4 years; contraindicated over 4 years'],
          ['Tulloch Brown', 'After cup arthroplasty; femoral shaft in adults; not in children', 'U-loop on a tibial pin with footplate to prevent equinus'],
          ['Fisk splint', 'Femoral shaft and tibial condyles', 'Early assisted movement of the limb as one unit'],
          ['Well-leg (Anderson)', 'Correcting abduction or adduction deformity of the hip', 'Rarely used for fractures now']
        ] },
        { t: 'redflag', title: 'Bryant\u2019s traction: check every few hours in the first 72 hours', items: [
          'Colour and temperature of both feet',
          'Passive ankle dorsiflexion in both feet must be full and painless; limited or painful dorsiflexion suggests muscle ischaemia',
          'If in doubt lower the limbs and take off all bandaging and strapping at once'
        ] }
      ],
      refs: ['stewart1975']
    },
    {
      id: 'stewart-pins',
      kind: 'surgical',
      title: 'Skin Traction Details and Skeletal Pins (Stewart)',
      quick: [
        { t: 'table', caption: 'Skin traction (Ch. 1)', head: ['Point', 'What the book says'], rows: [
          ['Maximum weight', '15 lb (6.7 kg)'],
          ['Where', 'Only on the limb distal to the fracture; otherwise efficiency drops'],
          ['Adhesive strapping', 'Shave; pad the malleoli; leave a 10 to 15 cm loop beyond the sole; widest possible strips either side, parallel to a line from lateral malleolus to greater trochanter, lateral strip slightly behind and medial slightly in front to encourage medial rotation; smooth out wrinkles; avoid malleoli, tibial crest and patella; crepe bandage over it (15 cm adults, 10 cm children)'],
          ['Non-adhesive foam', 'For thin, atrophic or strapping-sensitive skin; grips less well so it needs reapplication'],
          ['Do not use with', 'Skin abrasions or lacerations, poor circulation (varicose veins, stasis dermatitis), or when marked shortening means more weight is needed than skin can bear'],
          ['Complications', 'Allergy, skin excoriation, pressure sores at the malleoli and tendo Achillis, common peroneal nerve palsy (the limb tends to roll laterally so the nerve is compressed against the fibular head under the bandage)']
        ] },
        { t: 'p', text: 'Skeletal traction is seldom needed in the upper limb and is for cases where skin traction is contraindicated or too weak. A serious complication is bone infection (Ch. 1).' },
        { t: 'table', caption: 'Pin types (Ch. 1)', head: ['Pin', 'Notes'], rows: [
          ['Steinmann', 'Rigid stainless steel, 4 to 6 mm. A B\u00f6hler stirrup lets you change the direction of pull without turning the pin in the bone'],
          ['Denham', 'A Steinmann pin with a short threaded section that bites the cortex and resists sliding; for cancellous or osteoporotic bone such as the calcaneus'],
          ['Kirschner wire', 'Thin; only stiff once tensioned in a special stirrup; cuts out with heavy weights; used more in the upper limb']
        ] },
        { t: 'steps', title: 'Inserting a Steinmann pin (Ch. 1)', items: [
          { title: 'Anaesthesia and prep', text: 'General or local, infiltrating down to the periosteum. Shave, paint, and full aseptic technique with towels under and around the limb.' },
          { title: 'Position', text: 'An assistant holds the limb with the foot straight up; identify the entry point and hold the pin horizontally.' },
          { title: 'Drive', text: 'Use a gentle twisting motion, with the pin end against your body for steadiness. The book advises not cutting the skin with a blade: the skin then grips the pin more tightly, which lessens infection. If the skin tents, make a tiny nick or place a stitch.' },
          { title: 'Seal and guard', text: 'Put a small compress around the pin at each end, fit the B\u00f6hler stirrup and cover the pin ends so they cannot injure anyone.' }
        ] },
        { t: 'table', caption: 'Sites the book names', head: ['Site', 'Notes'], rows: [
          ['Calcaneus', 'About 2 cm below and behind the tip of the lateral malleolus; keep out of the subtalar joint. Use a Denham pin'],
          ['Upper tibia', 'Preferred for femoral traction; pin position is near the tibial tubercle (see the book\u2019s Fig. 1.4 for the exact point)'],
          ['Lower femur', 'Prolonged traction through the lower femur stiffens the knee (fibrosis in the extensor apparatus), so a pin here is removed after two to three weeks and replaced by an upper tibial pin'],
          ['Lower tibia', 'Above the ankle joint (see Fig. 1.5)']
        ] },
        { t: 'warning', text: 'The exact distances for the upper tibial and lower femoral pin points are unreadable in the supplied scan. Use the figures and measure from landmarks as taught locally or by your consultant, not from the numbers here.' }
      ],
      refs: ['stewart1975']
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
