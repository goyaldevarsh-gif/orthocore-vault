import type { Topic } from '../types';
import { DRAFT } from '../review';

export const interlockingNailing: Topic = {
  id: 'interlocking-nailing',
  dept: 'implants',
  title: 'Interlocking Nailing: Tibia and Femur',
  summary: 'Indications, positioning, entry point, reaming, nail length and size, distal locking with the C-arm, dynamization, and the common intra-operative problems.',
  aliases: ['IM nail', 'intramedullary nail', 'locked nail', 'tibial nail', 'femoral nail', 'distal locking', 'perfect circle', 'reaming', 'dynamization', 'entry point', 'piriformis', 'broken drill bit', 'Tanna'],
  tags: ['implants', 'nail', 'tibia', 'femur', 'OT'],
  order: 2,
  review: {
    ...DRAFT,
    checkpoints: [
      'Paraphrased from one source: DD Tanna, Interlocking Nailing, 3rd edition (Jaypee, 2010), Ch. 2 pp. 3 to 16, Ch. 5 pp. 32 to 38, Ch. 10 pp. 60 to 63, Ch. 12 pp. 78 to 79. The author gives his own practice in places; nail designs have moved on since 2010, so confirm entry point and technique against the implant manufacturer’s technique guide and your consultant.',
      'Page numbers are the printed numbers in the book.'
    ]
  },
  references: ['tanna2010'],
  related: ['open-fractures', 'external-fixation', 'ot-checklist-positioning', 'femur-approaches'],
  sections: [
    {
      id: 'tibia-plan',
      kind: 'overview',
      title: 'Tibia: When and How to Plan',
      quick: [
        { t: 'p', text: 'Source: Tanna, Ch. 2, pp. 5 to 6.' },
        { t: 'list', items: [
          'Indications listed: closed tibial shaft fractures except near the ends, aseptic nonunion, pathological fracture, malunion and deformity correction, septic nonunion in two stages, open fractures up to grade IIIB, limb lengthening, arthrodesis.',
          'Fractures near the ends of the bone, especially with intra-articular extension, are not suitable for a nail. A very narrow canal is a contraindication.',
          'Open fractures: an external fixator gave delayed union and frequent pin-track infection, so the book converts to a nail or plaster once the wound is stable. Many centres nail up to IIIB after debridement.',
          'Very osteoporotic bone with a wide canal may not hold a nail well; the book says a locking plate has largely replaced the nail there.'
        ] }
      ],
      refs: ['tanna2010']
    },
    {
      id: 'tibia-steps',
      kind: 'surgical',
      title: 'Tibia: Steps',
      quick: [
        { t: 'steps', items: [
          { title: 'Position', text: 'Supine with the knee at 90 degrees. Either on a fracture table with a calcaneal pin parallel to the ankle axis, or at the edge of an ordinary table with the leg hanging. The knee may need more than 100 degrees at nail insertion.' },
          { title: 'Reduce', text: 'Traction slightly into distraction, confirmed on the C-arm. Keep the reduction while passing wires, reamers and nail.' },
          { title: 'Entry point', text: 'Split or retract the patellar tendon. The book opens the cortex 1 to 1.5 cm below the joint line, on the medial half of the tibial tuberosity (not medial to it), with a curved awl directed backwards then down the canal.' },
          { title: 'Connect to the canal', text: 'Pass a small rigid reamer (7 then 8 mm) until the entry is joined to the medullary canal. Do this before the guidewire, otherwise the nail does not follow the canal.' },
          { title: 'Guidewire and reaming', text: 'Olive-tip guidewire across the fracture into the distal fragment (felt as grating, then a firm end point). Ream over it. Choose a nail 1 to 1.5 mm smaller than the last reamer.' },
          { title: 'Length', text: 'Compare an identical guidewire at the bone entry with the one in the canal; the difference gives nail length. In mid-shaft fractures the tip stays 1.5 to 2 cm short of the end of the bone to allow dynamization. In distal fractures it goes subchondral for stability.' },
          { title: 'Insert', text: 'Push by hand; hammer only after the nail has crossed the fracture and entered the distal fragment. Hold the reduction while it passes. Then release traction and thump the heel to impact.' },
          { title: 'Lock', text: 'Distal screws first (distal-most first, confirmed by the guidewire sound against the screw), then back-slap through the jig for impaction and place proximal screws. Check limb rotation before the proximal screw.' }
        ] },
        { t: 'pearl', text: 'Do not lock with the fracture distracted. Keep the nail 1 to 1.5 mm below the last reamer so it passes by hand.' }
      ],
      refs: ['tanna2010']
    },
    {
      id: 'tibia-pitfalls',
      kind: 'mistakes',
      title: 'Tibia: Entry Point Mistakes',
      quick: [
        { t: 'list', items: [
          'Entry on the tuberosity itself: the tuberosity is not connected to the canal and can avulse as the nail goes in, leaving the nail exposed.',
          'Entry too medial: reaming works because the reamer is flexible, but the stiffer nail can split the upper metaphysis.',
          'After a malunion, choose the entry in line with the existing canal, wherever that falls.'
        ] }
      ],
      refs: ['tanna2010']
    },
    {
      id: 'distal-locking',
      kind: 'surgical',
      title: 'Distal Locking (Free-Hand With C-arm)',
      quick: [
        { t: 'p', text: 'Source: Tanna, Ch. 2, pp. 12 to 16. The book prefers C-arm distal locking because a nail changes shape in the canal, so a jig on the proximal end does not reliably line up with the distal holes.' },
        { t: 'steps', items: [
          { title: 'Make the hole a perfect circle', text: 'Centre the hole on the screen and magnify. An oval hole is not acceptable. Fix an oval by moving the C-arm (in one or both arcs), not by moving the limb when the leg is hanging.' },
          { title: 'Mark the skin', text: 'Draw a line along the nail axis, then a line at 90 degrees through the level of the hole; their crossing is the skin entry for the screw.' },
          { title: 'Make a start point', text: 'Mark the bone with a pin or K-wire so the drill does not skid. In dense cortical bone, drill directly through the sleeve instead of tapping the pin.' },
          { title: 'Drill in line', text: 'Keep the drill exactly in the line of the hole under the C-arm. A change of direction after the near hole can send the bit into the metal of the nail.' },
          { title: 'Check', text: 'Measure with the depth gauge, insert the screw, and confirm by passing the guidewire down the nail: a metallic sound shows it is inside.' }
        ] },
        { t: 'pearl', text: 'Early in the learning curve the book finds an open incision down to bone, long enough for both screws, quicker than percutaneous locking, because the drill skids less.' },
        { t: 'warning', text: 'Keep the space between leg and C-arm as large as possible so the drill has room. Keep hands out of the beam.' }
      ],
      detailed: [
        { t: 'p', text: 'Other methods named in the book: C-arm mounted aiming device, radiolucent drill handles, laser, sonography, an Orthofix nail-mounted jig (not fully reliable in long thin nails) and navigation. If the C-arm fails after the nail is in, the author describes locating the holes by matching an identical nail against the skin and opening the near cortex under direct vision (Ch. 2, pp. 14 to 16); this is an emergency method, not a routine one.' }
      ],
      refs: ['tanna2010']
    },
    {
      id: 'femur-steps',
      kind: 'surgical',
      title: 'Femur: Steps and Rotation Checks',
      quick: [
        { t: 'p', text: 'Source: Tanna, Ch. 5, pp. 32 to 38. Closed nailing needs a fracture table and C-arm; it is harder if the fracture is more than 10 days old.' },
        { t: 'steps', items: [
          { title: 'Traction', text: 'A boot is usually enough in early surgery; use a distal femoral pin in obese patients or late surgery, parallel to the knee axis and out of the nail path. Gentle over-distraction helps. Traction can cause a transient pudendal nerve palsy.' },
          { title: 'Position', text: 'Supine gives easy length and rotation control; adduct the limb and tilt the trunk away to reach the trochanter. Lateral is used in obese patients but the distal fragment drifts into valgus and rotation is harder to judge.' },
          { title: 'Incision', text: 'Start at the level of the greater trochanter and go proximally about 10 cm. Centring it on the trochanter is the common mistake and needs extension.' },
          { title: 'Entry', text: 'Rigid nails (the book’s AO type) enter at the piriform fossa, at the junction of the anterior two-thirds and posterior one-third; nails with a 6 degree proximal bend enter at the tip of the trochanter. Follow the manufacturer. Too medial an entry makes the nail hard to pass and can fracture the neck.' },
          { title: 'Guidewire', text: 'A bent olive-tip wire can be rotated to find the distal fragment. Correct sagging (by hand or a crutch under the fracture) before passing wire, reamer and nail. Put the wire into the distal metaphysis so it does not back out.' },
          { title: 'Ream', text: 'Start with an end-cutting reamer to 9 mm, then 0.5 or 1 mm steps. Ream the whole length; do not ream the comminuted area, just push through.' },
          { title: 'Insert', text: 'Choose a nail 1 to 1.5 mm thinner than the last reamer (the author prefers 1.5). Push, do not hammer, until the tip is 2 cm past the fracture; then hammer. Remove the guidewire before the nail is fully embedded.' },
          { title: 'Lock', text: 'Distal locking as for the tibia, proximal through the jig.' }
        ] },
        { t: 'table', caption: 'Checking rotation on the C-arm', head: ['Sign', 'What to look for'], rows: [
          ['Cortical step sign', 'Cortical thickness at the fracture should match on both sides. A mismatch means rotational malalignment.'],
          ['Canal diameter', 'The canal of proximal and distal fragments should look the same width.'],
          ['Lesser trochanter', 'With the patella facing straight up, a prominent lesser trochanter means the proximal fragment is externally rotated relative to the distal.']
        ] },
        { t: 'warning', text: 'For lower-third fractures the guidewire must sit in the centre of the distal fragment. An eccentric wire guides the reamer and nail into varus or valgus.' }
      ],
      refs: ['tanna2010']
    },
    {
      id: 'dynamization',
      kind: 'concepts',
      title: 'Static, Dynamic and Dynamization',
      quick: [
        { t: 'p', text: 'Source: Tanna, Ch. 12, pp. 78 to 79.' },
        { t: 'list', items: [
          'Static locking: screws in round holes at both ends. Holds length and alignment, but does not allow axial loading. Dynamic: screws at one end only, or one end in an oval hole.',
          'About 80% of fractures unite without dynamization. Do it only if there are no signs of consolidation between 8 and 12 weeks, judged from the X-ray, not from a fixed date.',
          'Dynamize by removing the screw from the longer fragment. Proximal screw removal can let the nail migrate and irritate the patellar ligament in the tibia.',
          'It does not work if the nail was driven subchondral in a distal fracture, if bone has grown over the nail tip, or if bone has filled an empty screw hole.'
        ] }
      ],
      refs: ['tanna2010']
    },
    {
      id: 'problems',
      kind: 'complications',
      title: 'Intra-operative Problems',
      quick: [
        { t: 'p', text: 'Source: Tanna, Ch. 10, pp. 60 to 63.' },
        { t: 'list', items: [
          'Broken drill bit: usually the jig has loosened after hammering, or the drill direction changed once in the near nail hole. If the bit is in the nail and engaged in the far cortex it may block nail removal. The author taps it out with a bolt or Steinmann pin from the near side, pushing the bit and far cortex away so the nail can come out. Keep drill bits sharp.',
          'Broken screw: a 4.5 mm screw breaks sooner than a bolt. Remove it the same way as a broken drill bit. Screws can also fracture from fatigue years later, so the book advises removing the locking screws once the fracture has healed (the nail can stay).',
          'Bent nail: more likely with thin nails; use a thicker nail, and manipulate under anaesthesia to straighten it if the fracture has not united.'
        ] },
        { t: 'warning', text: 'Never hammer a nail across a fracture that is not reduced; the book lists iatrogenic fracture as a main trap.' }
      ],
      refs: ['tanna2010']
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'Connect the entry point to the canal before the guidewire.',
          'Nail 1 to 1.5 mm thinner than the last reamer; push across the fracture, hammer only after.',
          'Distal locking: perfect circle, drill in line, confirm with the guidewire sound.',
          'Lock distal first, back-slap, then proximal; do not lock a distracted fracture.',
          'Dynamize only on X-ray evidence of delayed union at 8 to 12 weeks.'
        ] }
      ]
    }
  ]
};
