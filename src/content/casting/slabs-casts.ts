import type { Topic } from '../types';
import { DRAFT } from '../review';

export const slabsCasts: Topic = {
  id: 'slabs-and-casts',
  dept: 'casting',
  title: 'Plaster Slabs & Casts: Materials, Sizing, Application',
  summary: 'Why a cast works, slab versus cast, how to size and apply a backslab step by step, and how to spot a cast that is causing harm.',
  aliases: ['POP', 'plaster of Paris', 'backslab', 'slab', 'cast', 'fibreglass', 'three-point moulding', 'plaster', 'cast complications', 'cast removal', 'U slab', 'sugar tong'],
  tags: ['casting', 'plaster', 'splint', 'procedure'],
  order: 1,
  review: {
    ...DRAFT,
    checkpoints: [
      'Layer counts and slab lengths are commonly taught ranges that differ between units; consultant to confirm the unit standard.',
      'Add step-by-step figures when licensed or reviewed images are available.'
    ]
  },
  references: ['rockwood10', 'campbell14'],
  related: ['emergency-immobilisation', 'closed-fracture-assessment', 'neurovascular-assessment', 'compartment-syndrome'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      safety: [
        { t: 'warning', text: 'Never put a circumferential cast on a fresh, swollen limb. Use a slab, leave room to swell, and give written warning advice.' }
      ],
      quick: [
        { t: 'list', items: [
          'A cast or slab holds a fracture in the reduced position while it heals, protects it and eases pain.',
          'It must include the joint above and below the fracture.',
          'Fresh fracture: slab first. A full cast only after the swelling has settled.',
          'After application: check circulation, sensation and movement, elevate, and give written advice.'
        ] },
        { t: 'redflag', title: 'Cut or split the cast at once if there is', items: [
          'Pain that is increasing or out of proportion, especially on passive stretch of the fingers or toes',
          'Numbness, pins and needles, or a pale, blue or cold limb',
          'Tight swelling of fingers or toes that is not relieved by elevation',
          'A burning feeling under the cast, or a smell or discharge'
        ] }
      ]
    },
    {
      id: 'concept',
      kind: 'concepts',
      title: 'Understand the Concept',
      detailed: [
        { t: 'concept', c: {
          understand: 'Plaster of Paris is a powder that sets hard when water is added. The cast works by wrapping the limb in a firm shell that stops movement at the fracture.',
          why: 'A cast holds a fracture in place using three points of pressure, not by simply covering it. Good moulding keeps the position; a loose cast lets it slip.',
          principles: [
            'Immobilise the joint above and below.',
            'Three-point moulding: two points on one side of the fracture, one on the opposite side.',
            'Pad bony prominences and nerve points to avoid pressure sores.',
            'Setting plaster gives off heat; thick layers and hot water can burn.',
            'Leave room for swelling in the first days.'
          ],
          application: 'Before you start, say what position you want and how you will hold it while it sets. If you cannot, ask the plaster technician or the surgeon to hold the position while you apply.'
        } }
      ],
      refs: ['rockwood10', 'campbell14']
    },
    {
      id: 'choose',
      kind: 'management',
      title: 'Slab or Cast, Plaster or Fibreglass',
      quick: [
        { t: 'table', head: ['Choice', 'When', 'Points'], rows: [
          ['Slab / backslab', 'Fresh fractures, swollen limbs, before surgery', 'Does not encircle the limb, so allows swelling. Held with a bandage that can be loosened.'],
          ['Full cast', 'After swelling settles or for stable fractures', 'More support, less chance of slipping, but a swelling risk.'],
          ['Plaster of Paris', 'Moulding to shape, cheap, easy to adjust', 'Heavy, weaker when wet, takes longer to set.'],
          ['Fibreglass', 'Lighter, stronger, can get wet more safely', 'Sets quickly, less easy to mould; edges can be sharp.']
        ] }
      ]
    },
    {
      id: 'sizing',
      kind: 'surgical',
      title: 'Sizing a Slab',
      quick: [
        { t: 'steps', items: [
          { title: 'Measure', text: 'Hold the dry plaster roll or stockinette along the limb to the length needed, joint above to joint below, with a little to spare.' },
          { title: 'Choose the width', text: 'Wide enough to cover about two thirds of the limb circumference, narrow enough not to wrap round and become a cast.' },
          { title: 'Layers', text: 'Fold into layers: fewer for the upper limb, more for the lower limb and weight-bearing slabs. Unit standards differ; follow your plaster room\'s standard.' },
          { title: 'Cut and prepare', text: 'Cut to length, trim the corners so the ends are not sharp, and check it is the right size by laying it on the limb before wetting.' }
        ] },
        { t: 'warning', text: 'Layer counts and widths depend on the slab type, the limb and the unit; treat any number you read as a guide and confirm locally.' }
      ],
      refs: ['rockwood10', 'campbell14']
    },
    {
      id: 'application',
      kind: 'surgical',
      title: 'Applying a Backslab',
      quick: [
        { t: 'steps', items: [
          { title: 'Prepare', text: 'Check the X-ray, side and neurovascular status; collect stockinette, padding, plaster, bucket of water, bandage, tape.' },
          { title: 'Analgesia and position', text: 'Give analgesia. Have an assistant hold the limb in the position you want.' },
          { title: 'Stockinette and padding', text: 'Apply a smooth layer of stockinette and soft padding with extra at bony points (heel, malleoli, elbow, fibular head, ulnar styloid).' },
          { title: 'Wet the plaster', text: 'Dip the prepared slab in room-temperature or lukewarm water until bubbles stop, squeeze out the excess.' },
          { title: 'Lay it on', text: 'Smooth the slab flat on the limb; fold the stockinette edges back over the ends so they are padded.' },
          { title: 'Mould', text: 'Use the flat of the palms, not the fingertips, to mould three-point pressure. Hold the position until it is firm.' },
          { title: 'Bandage', text: 'Secure with a bandage that is firm but not tight, without a tight turn over the swelling.' },
          { title: 'Check and advise', text: 'Check circulation, sensation and movement of the digits; elevate; X-ray if needed; give written advice.' }
        ] },
        { t: 'checklist', id: 'cl-slab', title: 'After applying a slab', items: [
          'Position correct and maintained until set',
          'Joint above and below included',
          'No sharp edges; stockinette folded back over the ends',
          'Fingers or toes free, pink and warm',
          'Capillary refill and sensation normal, movement possible',
          'Limb elevated',
          'Written advice and follow-up given',
          'Warning signs explained (pain, numbness, colour change, swelling)'
        ] }
      ],
      detailed: [
        { t: 'p', text: 'Wet plaster that is pressed with fingertips leaves dents which become pressure points; mould with the whole palm and keep the shape until the plaster is firm. Water that is too hot speeds setting and increases the heat given off; this is a burn risk in thick layers.' }
      ],
      refs: ['rockwood10', 'campbell14']
    },
    {
      id: 'complications',
      kind: 'complications',
      title: 'Cast Complications and Removal',
      quick: [
        { t: 'table', head: ['Problem', 'Why it happens', 'What to do'], rows: [
          ['Compartment syndrome', 'Swelling in a tight cast', 'Split the cast and all padding down to skin, then call the on-call orthopaedic consultant.'],
          ['Pressure sore', 'Poor padding or a dented cast', 'Window or remove the cast, treat the skin.'],
          ['Burn', 'Thick layers or hot water', 'Remove, cool, assess the skin.'],
          ['Loss of position', 'Loose cast after swelling goes down', 'Re-check and re-apply or review.'],
          ['Skin irritation, smell', 'Moisture or sweat under the cast', 'Open, inspect, and re-apply.']
        ] }
      ],
      detailed: [
        { t: 'p', text: 'Cast removal uses an oscillating saw: it vibrates rather than rotates, so it cuts hard plaster but not skin that moves away from it. Use short, lifting strokes, avoid dragging, and take care over bony points.' }
      ],
      refs: ['rockwood10', 'campbell14']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'Why is a backslab used instead of a full cast for a fresh swollen fracture?',
            options: ['It is cheaper', 'It allows the limb to swell without becoming too tight', 'It is faster to remove', 'It looks neater'],
            answer: 1,
            explain: 'A slab does not encircle the limb, so swelling has room to expand and the risk of compartment syndrome is lower.'
          },
          {
            q: 'What does three-point moulding mean?',
            options: ['Three layers of plaster', 'Three bandages', 'Two pressure points on one side of the fracture and one on the opposite side', 'Three joints included'],
            answer: 2,
            explain: 'Opposing pressures hold the reduced fracture.'
          },
          {
            q: 'A patient in a new cast has increasing pain out of proportion and pain on passively stretching the toes. What is the first action?',
            options: ['Give more painkillers and review tomorrow', 'Elevate and wait', 'Split the cast and padding to skin and call the on-call orthopaedic consultant', 'Re-apply a tighter bandage'],
            answer: 2,
            explain: 'This suggests compartment syndrome; release the cast and padding at once and escalate.'
          }
        ] }
      ]
    },
    {
      id: 'mistakes',
      kind: 'mistakes',
      title: 'Common Mistakes',
      quick: [
        { t: 'pearl', text: 'Pain that is more than expected under a cast, or pain when the fingers or toes are passively stretched, is compartment syndrome until proven otherwise. Split the cast and padding fully down to skin, then inform the treating surgeon at once.' },
        { t: 'mistakes', items: [
          'Full cast on a fresh swollen limb.',
          'Forgetting to include the joint above and below.',
          'Moulding with fingertips, leaving pressure dents.',
          'No padding at bony prominences.',
          'Not checking circulation and sensation after application.',
          'Discharging without written warning advice.'
        ] }
      ]
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'Slab first for a fresh fracture; cast later.',
          'Joint above and below; pad bony points.',
          'Mould with palms, three-point pressure.',
          'Pain out of proportion in a cast: split it and call.'
        ] }
      ]
    }
  ]
};
