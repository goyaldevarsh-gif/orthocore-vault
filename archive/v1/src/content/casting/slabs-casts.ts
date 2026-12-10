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
      'The Charnley section is paraphrased from a 1999 (4th ed.) text first written in 1950: compare padding, setting-time and window advice with current practice.',
      'Add step-by-step figures when licensed or reviewed images are available.'
    ]
  },
  references: ['rockwood10', 'campbell14', 'charnley4'],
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
      id: 'charnley-technique',
      kind: 'surgical',
      title: 'Plaster Craft: Charnley\u2019s Principles',
      quick: [
        { t: 'p', text: 'Charnley (4th ed., Ch. 5, pp. 88 to 97) holds that many failures of closed treatment come from poor plaster technique, not poor reduction: a good reduction is often lost while the plaster is being put on. This is an older text; the principles of technique below still apply, but check the choices (padding, setting times, windows) against your unit\u2019s routine and newer sources.' },
        { t: 'table', caption: 'Three kinds of plaster (Charnley, pp. 88 to 90)', head: ['Type', 'How it is made', 'Points'], rows: [
          ['Badly padded', 'Loose wool or lumpy padding', 'Loose on the limb, so it cannot fix the fragments'],
          ['Unpadded (skin-tight)', 'Wet bandage rolled straight on the skin, or over stockinette only. Never pull the roll tight; lay it on the limb and push it round with the flat of the hand', 'Easier to learn; Charnley keeps it for slabs, scaphoid and Bennett fractures'],
          ['Padded', 'Even layer of rolled wadding about half an inch thick, then plaster bandage applied under tension', 'The book\u2019s preferred general method: the wool springs back and keeps the cast snug as swelling falls']
        ] },
        { t: 'steps', title: 'Applying a padded cast the way the book describes (pp. 89 to 93)', items: [
          { title: 'Prepare the wool', text: 'Roll the sheet wadding beforehand and bandage it on as a smooth even layer. Lumpy wool is the commonest padding fault.' },
          { title: 'Push, do not pull', text: 'Press each turn round the limb with the thenar eminence at the middle of the bandage width so the edges never dig in and make a ridge.' },
          { title: 'Tuck at the taper', text: 'At tapering parts of the limb make a small tuck with the index finger before smoothing each turn into place.' },
          { title: 'Tension where the limb is fleshy', text: 'In a below-knee cast bandage the proximal fleshy part tighter than the ankle, or the finished cast will be loose at the top like a boot.' },
          { title: 'Even thickness end to end', text: 'Work in a steady backward and forward rhythm and avoid putting two turns in the same place except at the ends. A cast thick over the injury and thin at the ends is functionally short.' },
          { title: 'Smooth every layer', text: 'Strength comes from smoothing each layer onto the last, not only the first and last layers.' },
          { title: 'Leave the toes free', text: 'Wrap each toe in a wisp of wool before the plaster so the digits can move when the wool is picked out.' }
        ] },
        { t: 'list', items: [
          'Keep the first bandage soft until the last turn is on, so you can feel a mobile fracture through the plaster. Quick-setting plaster is a mistake with the padded method, which takes longer to apply.',
          'Use wide bandages (the book names 6-inch for the forearm and 8-inch for the ankle) and few of them; many narrow bandages make the plaster set before you finish.',
          'A cast is meant to last the whole treatment, so apply it with the intention of not changing it; changing casts can delay union (p. 92 to 94).',
          'Windows are best avoided: oedematous tissue can herniate through. If one is used, make it with a firm lump of wool over the site that shows as a bulge to cut off (p. 96 to 97).'
        ] },
        { t: 'steps', title: 'Reduce and plaster in three phases (pp. 94 to 95)', items: [
          { title: '1. Examine and rehearse', text: 'Study the displacement, work out how gravity helps or hinders, and find the key point where a small force holds the reduction. Do not start until you can reduce it in one or two decisive movements.' },
          { title: '2. Plaster', text: 'The assistant holds the limb roughly reduced while you apply plaster fast, only enough to hold the reduction temporarily, still soft at the end. Do not try to hold a precise reduction while plastering.' },
          { title: '3. Reduce and hold', text: 'Take the limb, repeat the rehearsed movement while the plaster is soft, and hold still without further fiddling until it sets. Finish the thickness and edges afterwards.' }
        ] },
        { t: 'mistakes', items: [
          'Trying to plaster and hold a precise reduction at the same time.',
          'Lumpy, unrolled wool.',
          'Too loose a turn; a loose cast cannot hold fragments.',
          'Quick-setting plaster that sets before the surgeon can feel the reduction.',
          'Planning to change the cast later if it is poor.',
          'Removing the cast when the patient cannot yet use the limb well in it (p. 95).'
        ] },
        { t: 'warning', text: 'Charnley\u2019s advice to bandage tightly over wool is for a stable limb that has been through the swelling phase. Never apply a tight circumferential cast over a fresh swollen fracture; the safety rules above apply.' }
      ],
      refs: ['charnley4']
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
