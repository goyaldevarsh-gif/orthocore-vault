import type { Topic } from '../types';
import { DRAFT } from '../review';

export const braces: Topic = {
  id: 'braces-and-orthoses',
  dept: 'casting',
  title: 'Braces, Orthoses & Functional Bracing',
  summary: 'How braces differ from casts, which brace for which problem, how to fit one, and how to check that it is doing its job safely.',
  aliases: ['brace', 'orthosis', 'functional brace', 'Sarmiento brace', 'humeral brace', 'hinged knee brace', 'knee brace', 'CAM boot', 'walking boot', 'cervical collar', 'Philadelphia collar', 'TLSO', 'thoracolumbar brace', 'cast brace', 'wrist splint', 'ankle brace', 'sling', 'figure of eight', 'Aspen collar'],
  tags: ['brace', 'orthosis', 'casting', 'rehab'],
  order: 3,
  review: {
    ...DRAFT,
    checkpoints: [
      'Indications and timing for each brace vary by unit and fracture; consultant to confirm protocol.',
      'Add fitting figures when licensed or reviewed images are available.'
    ]
  },
  references: ['rockwood10', 'campbell14'],
  related: ['slabs-and-casts', 'thomas-splint-traction', 'emergency-immobilisation', 'spinal-injury'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      quick: [
        { t: 'p', text: 'A cast stops movement. A brace controls movement: it holds alignment but lets the joints work, so muscles and joints stay healthier while the bone heals.' },
        { t: 'table', caption: 'Which brace for which problem', head: ['Brace / orthosis', 'Typical use', 'Main point'], rows: [
          ['Arm sling / collar and cuff', 'Proximal humerus and clavicle fractures, shoulder injuries', 'Rests the arm; keep elbow, wrist and hand moving.'],
          ['Functional humeral brace', 'Humeral shaft fractures after initial slab', 'Gentle compression of soft tissue holds alignment; allows shoulder and elbow movement.'],
          ['Hinged knee brace', 'Ligament injuries, after some fractures and surgeries', 'Limits the arc of motion to protect healing structures.'],
          ['Functional tibial brace / cast brace', 'Stable tibial shaft fractures once swelling settles', 'Allows weight bearing and knee and ankle movement.'],
          ['Walking boot (CAM)', 'Ankle and foot injuries, some post-operative care', 'Removable; allows controlled loading and hygiene.'],
          ['Cervical collar', 'Neck injuries and some post-operative care', 'Limits neck movement; check skin and fit often.'],
          ['TLSO', 'Selected thoracolumbar injuries', 'Rigid shell limiting trunk movement; fit and skin care are key.']
        ] },
        { t: 'redflag', title: 'Review the patient if', items: [
          'New or increasing pain, swelling, numbness or colour change',
          'Skin redness, blisters or pressure marks under the brace',
          'The brace has loosened, slipped or no longer fits',
          'Alignment on X-ray has changed'
        ] }
      ]
    },
    {
      id: 'concept',
      kind: 'concepts',
      title: 'Understand the Concept',
      detailed: [
        { t: 'concept', c: {
          understand: 'The muscles and soft tissue around a long bone form a sleeve. A well-fitted brace squeezes this sleeve evenly so it holds the fragments the way a cuff of water would.',
          why: 'Joints stiffen quickly when they are immobilised. A brace keeps them moving and the muscle working, which also promotes healing, while the sleeve of soft tissue maintains alignment.',
          principles: [
            'Brace only once the fracture is stable enough and swelling has settled; start with a slab or cast.',
            'The brace works through snug, even soft-tissue compression; a loose brace does nothing.',
            'Hinges must line up with the joint axis.',
            'Check the skin and fit at every visit; swelling and muscle bulk change.',
            'Review alignment with X-rays; stop and rethink if it drifts.'
          ],
          application: 'Before applying a brace, say what it is meant to control (alignment, range of motion, weight bearing) and how you will know it is working.'
        } }
      ],
      refs: ['rockwood10', 'campbell14']
    },
    {
      id: 'fitting',
      kind: 'surgical',
      title: 'Fitting a Brace',
      quick: [
        { t: 'steps', items: [
          { title: 'Check the indication', text: 'Confirm that the fracture or injury is ready for bracing; review the X-ray.' },
          { title: 'Inspect the skin and limb', text: 'Document skin, swelling, pulses, sensation.' },
          { title: 'Choose and size', text: 'Use the manufacturer\'s sizing guide or a custom-made brace; measure the limb as required.' },
          { title: 'Apply a sleeve', text: 'Put a stockinette or liner over the limb to protect skin and absorb sweat.' },
          { title: 'Position the brace', text: 'Align hinges with the joint, shells or panels over the correct segment; secure straps from one end to the other.' },
          { title: 'Tighten evenly', text: 'Firm and even, with no pressure point; the patient should feel support, not pinching.' },
          { title: 'Check function', text: 'Ask the patient to move through the permitted range; confirm that the brace does not slip.' },
          { title: 'Teach', text: 'How to put it on, how long to wear it, skin care, and warning signs.' }
        ] },
        { t: 'checklist', id: 'cl-brace', title: 'Before the patient leaves', items: [
          'Fit snug, even, and not slipping',
          'Hinges aligned; range of motion set as ordered',
          'No pressure areas; skin checked',
          'Pulses and sensation normal',
          'Patient can put it on and take it off if allowed',
          'Weight-bearing and movement instructions written',
          'Follow-up and X-ray arranged'
        ] }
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
            q: 'What is the key difference between a cast and a functional brace?',
            options: ['A brace is heavier', 'A brace holds alignment but allows joint movement', 'A cast allows more movement', 'A brace is only used for children'],
            answer: 1,
            explain: 'Functional bracing controls alignment through soft-tissue compression while keeping joints moving.'
          },
          {
            q: 'When is a functional brace usually applied to a tibial or humeral fracture?',
            options: ['Immediately, before any slab', 'After initial immobilisation, once swelling has settled and the fracture is stable enough', 'Only after the fracture has fully united', 'Never'],
            answer: 1,
            explain: 'A slab or cast is used first because swelling would make a brace loose and ineffective.'
          },
          {
            q: 'What is the commonest reason a brace fails to hold alignment?',
            options: ['It is too colourful', 'It has loosened as swelling and muscle bulk changed', 'It is too short', 'It was made abroad'],
            answer: 1,
            explain: 'The brace depends on snug soft-tissue compression; as swelling falls it needs to be re-tightened or refitted.'
          }
        ] }
      ]
    },
    {
      id: 'mistakes',
      kind: 'mistakes',
      title: 'Common Mistakes',
      quick: [
        { t: 'pearl', text: 'A brace only works if it is worn. Before the patient leaves, check that it fits, that skin is not pinched or rubbed, and that the patient can put it on and take it off without help.' },
        { t: 'mistakes', items: [
          'Bracing too early, while the limb is still swollen.',
          'Hinges not aligned with the joint.',
          'No skin check at follow-up.',
          'Not re-tightening the brace as swelling falls.',
          'No clear instructions on weight bearing and range of motion.'
        ] }
      ]
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'Cast first, brace later.',
          'A brace needs a snug, even fit to work.',
          'Check skin and alignment at every visit.',
          'Teach the patient how to wear and care for it.'
        ] }
      ]
    }
  ]
};
