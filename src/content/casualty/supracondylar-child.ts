import type { Topic } from '../types';
import { DRAFT } from '../review';

export const supracondylarChild: Topic = {
  id: 'supracondylar-humerus-child',
  dept: 'casualty',
  title: 'Child Supracondylar Humerus Fracture: Staying Out of Trouble',
  summary: 'Which child needs the theatre tonight, the pulseless hand, compartment syndrome, nerve checks, pinning pitfalls and the criteria for an acceptable reduction.',
  aliases: ['supracondylar fracture', 'SCH', 'paediatric elbow', 'child elbow fracture', 'pulseless hand', 'Baumann angle', 'anterior humeral line', 'cubitus varus', 'lateral entry pins', 'lacertus fibrosus', 'pink pulseless hand', 'Gartland'],
  tags: ['casualty', 'paediatric', 'elbow', 'supracondylar', 'vascular'],
  order: 14,
  review: {
    ...DRAFT,
    checkpoints: [
      'Paraphrased from one source: Skaggs DL, Flynn JM, Kocher MS, Noonan KJ, Vitale MG (eds), Staying Out of Trouble in Pediatric Orthopaedics, 2nd edition (Wolters Kluwer, 2021), Ch. 6 Trauma About the Elbow I, Supracondylar Fractures section. The text file has no page numbers, so citations are to the chapter section. Page numbers to be added from the printed book.',
      'It is a surgeon-to-surgeon book written for a specialist paediatric setting. Escalate to the on-call orthopaedic consultant for any displaced fracture, and follow your unit protocol on timing.',
      'Classification (Gartland types) is in the Classifications hub from the Handbook of Fractures.'
    ]
  },
  references: ['skaggs2021'],
  related: ['neurovascular-assessment', 'compartment-syndrome', 'reduction-manoeuvres', 'dislocations'],
  sections: [
    {
      id: 'urgency',
      kind: 'assessment',
      title: 'Is It Emergent, Urgent or Can It Wait?',
      safety: [
        { t: 'redflag', title: 'Emergency', items: ['A white, cool hand with no radial pulse: call the on-call orthopaedic consultant now.'] }
      ],
      quick: [
        { t: 'p', text: 'Source: Staying Out of Trouble in Pediatric Orthopaedics, 2e, Ch. 6, Supracondylar Fractures: Timing and Vascular Compromise.' },
        { t: 'list', items: [
          'Many type II and III fractures without undue swelling, skin puckering, significant vascular impairment or signs of compartment syndrome can wait until the morning. Retrospective studies show mean delays of 8 to 21 hours did not raise complications. Treat this cautiously: it relies on sound clinical judgement about who is at risk.',
          'While waiting, splint the elbow in 20 to 45 degrees of flexion, elevate, and have someone able to recognise trouble recheck the child every hour or two.',
          'Urgent surgery: marked swelling, skin puckering or antecubital bruising (the proximal fragment has gone through brachialis), vascular compromise, or signs of compartment syndrome.'
        ] },
        { t: 'table', caption: 'The three hand scenarios', head: ['Hand', 'Pulse', 'What to do'], rows: [
          ['Pink and warm', 'Present', 'Routine pathway; recheck regularly.'],
          ['Pink and warm', 'Absent', 'Controversial after reduction. Often close observation in hospital for at least 48 hours with mild elevation, because collateral flow at the elbow is good. A Doppler signal at the wrist helps. Return urgently to theatre if the hand loses perfusion or compartment syndrome develops.'],
          ['White and cool', 'Absent', 'Emergency. Gentle traction and put the elbow in 20 to 40 degrees of flexion without delay. This is not an attempt to reduce the fracture.']
        ] },
        { t: 'warning', text: 'Do not send a child with a pulseless, poorly perfused hand for an angiogram. The book says it delays care and rarely adds useful information. Do not leave the arm splinted in full extension, which keeps the artery kinked over the fragment.' }
      ],
      refs: ['skaggs2021']
    },
    {
      id: 'exam',
      kind: 'assessment',
      title: 'Examine and Document Before Reduction',
      quick: [
        { t: 'p', text: 'About 15% of displaced fractures have a nerve or vascular problem at presentation. Record it before anyone reduces the fracture, or you will not know whether a deficit afterwards is new.' },
        { t: 'table', caption: 'Nerve check in a frightened child', head: ['Nerve', 'Test'], rows: [
          ['Radial', 'Thumb up (extend the thumb).'],
          ['Median', 'OK sign; confirm flexion at the thumb IP joint and index DIP joint (anterior interosseous).'],
          ['Ulnar', 'Cross the fingers; or let the child pinch your finger and feel the first dorsal interosseous contract.']
        ] },
        { t: 'pearl', text: 'If sensation is hard to test, a hand soaked in a wet cloth wrinkles where the nerve is intact and stays smooth where it is completely denervated.' },
        { t: 'list', items: [
          'Skin puckering and antecubital bruising are red flags that timely surgery is needed.',
          'An arm that needs more than 90 degrees of flexion to hold the reduction should be pinned, not casted: flexing more than 90 degrees raises forearm compartment pressure and lowers brachial artery flow.',
          'Worsening pain is the most useful sign of developing compartment syndrome in a child; paraesthesia is hard to interpret. Consider avoiding opioids in high-risk children so the examination stays reliable.',
          'Any child with a median nerve injury or reduced sensation is at higher risk of an unrecognised compartment syndrome: consider a posterior splint or bivalved cast so the volar forearm can be felt.'
        ] }
      ],
      refs: ['skaggs2021']
    },
    {
      id: 'treat',
      kind: 'management',
      title: 'Treatment and What Counts as an Acceptable Reduction',
      quick: [
        { t: 'list', items: [
          'Type I: long arm cast for about 3 weeks.',
          'Displaced fractures (types II and III): the book favours closed reduction and pinning. Reducing a type II without pins needs 120 degrees or more of flexion, which is less predictable. Remodelling in the distal humerus is limited, so do not rely on it.',
          'Look for medial comminution or impaction on an apparently minimally displaced fracture, with a changed Baumann angle. It looks like type I but in varus; casting it gives cubitus varus. The book calls the buckled medial column the "osteotomy generator".',
          'Reduction method: traction in line with the humerus with the elbow slightly flexed (never in full extension), correct translation then varus or valgus, then flex the elbow while pushing the olecranon forward. If the fragment is stuck in brachialis, sustained traction for about a minute or milking the muscle can free it.'
        ] },
        { t: 'checklist', id: 'cl-sch-reduction', title: 'Accept the reduction only if', items: [
          'Baumann angle is restored (at least 10 degrees)',
          'The anterior humeral line crosses the capitellum',
          'Medial and lateral columns make substantial contact',
          'A few millimetres of translation or some rotation is acceptable; varus is not'
        ] },
        { t: 'warning', text: 'A rubbery feel with a gap at the fracture on imaging can mean the median nerve or brachial artery is trapped. The book says open the fracture through the anterior approach and look.' }
      ],
      detailed: [
        { t: 'p', text: 'Open reduction is used to remove interposed tissue, after a patient closed attempt has failed. The book prefers an anterior approach, with a transverse incision and the lacertus fibrosus (just medial to the biceps tendon) divided over a clamp to expose the brachial artery and median nerve. If the hand is still poorly perfused after exploration, ask for a vascular or general surgical opinion.' }
      ],
      refs: ['skaggs2021']
    },
    {
      id: 'pins',
      kind: 'surgical',
      title: 'Pinning: Lateral Entry and Pitfalls',
      quick: [
        { t: 'list', items: [
          'The book favours lateral-entry pins. Iatrogenic ulnar nerve injury from a medial pin was reported in 5 to 6% in two large series. Avoid a medial pin, and never place one with the elbow flexed (in under-5s with the elbow beyond 90 degrees the ulnar nerve sat over or in front of the medial epicondyle in 61%).',
          'Technique points: spread the pins as far apart as possible at the fracture, engage both columns proximal to the fracture, get enough bone in both fragments, and have a low threshold for a third lateral pin.',
          'Failures of lateral pin fixation in the series were always from placement errors, such as pins crossing at or adjacent to each other at the fracture so they work as one.',
          'Before leaving theatre, stress the fracture under live imaging (varus, valgus, rotation, flexion and extension). Re-check the Baumann angle with the arm straight.',
          'If a medial-pin ulnar palsy happens, removal is probably wise, but in a potentially unstable fracture place an extra lateral pin first.'
        ] },
        { t: 'pearl', text: 'Cubitus varus comes from inadequate frontal-plane reduction, not medial growth arrest. Check a good AP image with Baumann angle at least 10 degrees before leaving theatre. After pinning the elbow may not extend fully, so the clinical carrying angle is unreliable.' }
      ],
      detailed: [
        { t: 'p', text: 'After pinning, apply a padded long arm splint or bivalved cast in about 30 to 70 degrees of flexion depending on swelling, and not within 30 degrees of the extension at which the pulse disappears. Bending the pins outside the skin and padding with sterile felt or petroleum gauze reduces migration. Sterile foam directly on the skin with no circumferential bandage underneath leaves room to swell. Document pain and neurovascular status before discharge.' },
        { t: 'p', text: 'Flexion-type fractures are reduced with the elbow extended; placing two lateral pins in the distal fragment first, and rotating the image intensifier instead of the arm, helps hold the reduction. A rare type IV fracture (little intact periosteum) may move in both flexion and extension; plan for it, and use an arm board that lets the C-arm rotate.' }
      ],
      refs: ['skaggs2021']
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'White, cool, pulseless hand: gentle traction, flex 20 to 40 degrees, call the consultant, no angiogram.',
          'Document nerve and pulse before any manipulation.',
          'Skin puckering, antecubital bruise, tense swelling or a pulse problem: do not wait.',
          'Never hold a reduction above 90 degrees of flexion; pin instead.',
          'Lateral pins, widely spread, two columns, third pin if in doubt.',
          'Baumann angle at least 10 degrees, anterior humeral line through the capitellum, columns in contact.'
        ] }
      ]
    }
  ]
};
