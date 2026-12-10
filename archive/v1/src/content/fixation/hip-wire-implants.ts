import type { Topic } from '../types';
import { DRAFT } from '../review';

export const hipFractureImplants: Topic = {
  id: 'hip-fracture-implants',
  dept: 'implants',
  title: 'Hip Fracture Implants: DHS, Nail, Screws, Arthroplasty',
  summary: 'The implants for hip fractures side by side: parts, how they work, when each is chosen, and the technical numbers that prevent failure.',
  aliases: ['DHS', 'dynamic hip screw', 'sliding hip screw', 'PFN', 'gamma nail', 'cephalomedullary nail', 'helical blade', 'tip apex distance', 'hemiarthroplasty', 'bipolar', 'unipolar', 'total hip replacement hip fracture', 'cannulated hip screws', 'cut out', 'lag screw cutout'],
  tags: ['implants', 'hip', 'fracture', 'OT'],
  order: 5,
  review: {
    ...DRAFT,
    checkpoints: [
      'Numbers and indications paraphrased from the Handbook of Fractures 6th edition (Egol), Ch. 29 femoral neck, Ch. 30 intertrochanteric and Ch. 31 subtrochanteric fractures. Implant names differ by manufacturer.',
      'Cement versus uncemented and bipolar versus unipolar choice is surgeon and unit specific.'
    ]
  },
  references: ['egol2020'],
  related: ['hip-fracture-femoral-neck', 'intertrochanteric-fracture', 'subtrochanteric-fracture', 'plate-fixation', 'screw-fixation'],
  sections: [
    {
      id: 'compare',
      kind: 'overview',
      title: 'Which Implant for Which Fracture',
      quick: [
        { t: 'table', head: ['Fracture', 'Implant', 'Why'], rows: [
          ['Femoral neck, nondisplaced or young displaced', 'Three parallel cannulated screws (inverted triangle) or sliding hip screw with an anti-rotation screw for high Pauwels angle', 'Fixation preserving the head; reduction quality matters most'],
          ['Femoral neck, displaced, elderly', 'Hemiarthroplasty (low demand) or total hip replacement (active, good bone)', 'Avoids nonunion, osteonecrosis, fixation failure'],
          ['Intertrochanteric, stable', 'Sliding hip screw (DHS) or cephalomedullary nail', 'SHS is cheapest and as good as a nail in stable fractures'],
          ['Intertrochanteric, unstable, reverse oblique, subtrochanteric extension', 'Cephalomedullary nail', 'Lower bending load; limits collapse'],
          ['Subtrochanteric', 'Cephalomedullary (reconstruction) nail; 95-degree plate for both trochanters involved', 'High stress region']
        ] },
        { t: 'figure', asset: 'fig-implant-dhs' },
        { t: 'figure', asset: 'fig-implant-cephalomedullary' }
      ],
      refs: ['egol2020']
    },
    {
      id: 'dhs',
      kind: 'management',
      title: 'Sliding Hip Screw (DHS): Parts and Rules',
      quick: [
        { t: 'list', items: [
          'Parts: lag screw (threaded into the head), barrel, side plate (130 to 150 degrees), cortical screws in the shaft, compression screw.',
          'The lag screw slides in the barrel so the fracture can impact and collapse in a controlled way.',
          'Place the lag screw within 1 cm of the subchondral bone and central in the head on both views.',
          'Tip-apex distance (AP plus lateral, corrected for magnification) under 25 mm reduces cutout.',
          'Two cortical screws in the side plate are as good as four.'
        ] },
        { t: 'mistakes', items: [
          'High or anterior lag screw position: cutout.',
          'Failure to impact the fracture when inserting the screw.',
          'Unstable pattern (reverse oblique) treated with an SHS: excess shortening and failure.'
        ] }
      ],
      refs: ['egol2020']
    },
    {
      id: 'nail',
      kind: 'management',
      title: 'Cephalomedullary Nail: Parts and Rules',
      quick: [
        { t: 'list', items: [
          'Parts: intramedullary nail with a proximal lag screw or helical blade into the head, set screw, distal interlocking holes.',
          'Inserted closed with less blood loss, with a shorter lever arm than an SHS (lower bending moment).',
          'Entry at the tip of the greater trochanter (needs a nail with a valgus bend).',
          'Short nails are for pertrochanteric fractures; long nails when the fracture extends distally or for subtrochanteric fractures.'
        ] },
        { t: 'mistakes', items: [
          'Varus and flexion malreduction of the proximal fragment before nailing.',
          'Stress riser and fracture at the nail tip or distal screw (older designs).',
          'Anterior perforation of the distal femur from a radius-of-curvature mismatch.'
        ] }
      ],
      refs: ['egol2020']
    },
    {
      id: 'arthroplasty',
      kind: 'management',
      title: 'Hemiarthroplasty vs Total Hip Replacement in Fracture',
      quick: [
        { t: 'table', head: ['Choice', 'Points'], rows: [
          ['Unipolar versus bipolar', 'No proven benefit of bipolar; bipolar inner bearing can lose motion; unipolar is cheaper.'],
          ['Cemented versus uncemented', 'Cemented: lower risk of intraoperative fracture and thigh pain; cement pressurisation can drop blood pressure and risk cardiac events (tell the anaesthetist).'],
          ['Total hip replacement', 'Becoming standard for active patients: better function than hemiarthroplasty and removes acetabular erosion; higher dislocation risk to discuss.'],
          ['Versus fixation', 'Avoids the 20 to 40% reoperation rate of fixed displaced fractures; more blood loss and a bigger operation.']
        ] }
      ],
      refs: ['egol2020']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          { q: 'After DHS fixation of a stable IT fracture, the lag screw cuts out 8 weeks later. What was the most likely technical cause?', options: ['Screw too long in the shaft', 'High or anterior screw position with tip-apex distance over 25 mm and poor impaction', 'Using two plate screws', 'A 135 degree plate'], answer: 1, explain: 'Cutout is mostly a placement error: centre-centre position and TAD under 25 mm.' },
          { q: 'Which is NOT an advantage of a cephalomedullary nail over a sliding hip screw?', options: ['Lower bending moment', 'Limits collapse in unstable patterns', 'Closed insertion with less blood loss', 'Always clinically better in stable fractures'], answer: 3, explain: 'In stable fractures studies show no clinical advantage of nails over an SHS.' }
        ] }
      ]
    }
  ]
};

export const wiresPins: Topic = {
  id: 'wires-pins-tension-band',
  dept: 'implants',
  title: 'K-Wires, Pins and Tension Band: Basics',
  summary: 'Smooth wires, Steinmann pins, cerclage and the tension band principle: what each does and how to use it safely.',
  aliases: ['K wire', 'Kirschner wire', 'Steinmann pin', 'cerclage', 'tension band wiring', 'figure of eight', 'percutaneous pinning', 'pin migration', 'wire cutter', 'pin tract', 'olecranon tension band', 'patella tension band', 'medial malleolus tension band'],
  tags: ['implants', 'wires', 'principles', 'OT'],
  order: 6,
  review: {
    ...DRAFT,
    checkpoints: [
      'Standard orthopaedic technique. Tension band examples (olecranon, patella, medial malleolus) match the Handbook of Fractures 6th edition (Egol) Chapters 19, 35, 38. Wire gauges and pin sizes vary with set and site.'
    ]
  },
  references: ['egol2020'],
  related: ['olecranon-fracture', 'patella-fracture', 'screw-fixation', 'plate-fixation'],
  sections: [
    {
      id: 'types',
      kind: 'overview',
      title: 'Which Wire for What',
      quick: [
        { t: 'table', head: ['Item', 'What it is', 'Use'], rows: [
          ['K-wire', 'Thin smooth wire (about 0.8 to 2.5 mm); can be trocar or drill tip', 'Temporary fixation, small fragments, percutaneous pinning, hand fractures, olecranon and patella tension band'],
          ['Steinmann pin', 'Larger smooth pin', 'Skeletal traction, bigger fragments, ex-fix half-pins (threaded pins)'],
          ['Cerclage wire', 'Stainless steel wire or cable around the bone', 'Periprosthetic fractures, long oblique fractures (adjunct to a nail or plate), not as a primary fixation'],
          ['Tension band', 'Wire in figure of eight over the tension surface plus K-wires', 'Olecranon, patella, medial malleolus, greater trochanter']
        ] },
        { t: 'figure', asset: 'fig-olecranon-tension-band' }
      ],
      refs: ['egol2020']
    },
    {
      id: 'principle',
      kind: 'concepts',
      title: 'The Tension Band Principle',
      quick: [
        { t: 'p', text: 'A bone loaded eccentrically (like the olecranon or patella) has a tension side and a compression side. A wire on the tension side converts the distracting force into compression across the joint surface when the joint moves.' },
        { t: 'list', items: [
          'Needs an intact opposite cortex to take the compression.',
          'Works for simple transverse fractures; fails in comminuted fractures or those extending past the coronoid (olecranon).',
          'Parallel K-wires into the anterior cortex (olecranon) resist back-out; wires too long block rotation.'
        ] }
      ],
      refs: ['egol2020']
    },
    {
      id: 'safety',
      kind: 'mistakes',
      title: 'Safe Use',
      quick: [
        { t: 'mistakes', items: [
          'Leaving K-wires protruding through skin without a plan and a stop date; infection and migration.',
          'Wire migration into joint, chest or vessels: bend the ends, cut short under the skin, and follow with X-rays.',
          'Crossing a physis in children without planning (smooth pins can cross briefly; avoid threaded pins).',
          'Unprotected nerves: pass wires under direct vision near the ulnar, radial sensory or peroneal nerve.'
        ] }
      ],
      refs: ['egol2020']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          { q: 'A comminuted olecranon fracture extends distal to the coronoid. Is a tension band appropriate?', options: ['Yes, always', 'No, use a plate; tension band suits simple fractures proximal to the coronoid', 'Only with screws', 'Cast only'], answer: 1, explain: 'Tension band fails with comminution and distal extension.' },
          { q: 'How does a tension band work?', options: ['It converts tension to compression at the joint surface', 'It increases the tension', 'It does nothing', 'It only holds the bone'], answer: 0, explain: 'By the wire on the tension side and a stable opposite cortex.' }
        ] }
      ]
    }
  ]
};
