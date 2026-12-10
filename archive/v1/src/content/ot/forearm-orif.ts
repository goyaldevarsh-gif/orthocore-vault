import type { Topic } from '../types';
import { DRAFT } from '../review';

export const forearmOrif: Topic = {
  id: 'forearm-orif',
  dept: 'ot',
  title: 'Forearm Fractures: Plating (Both-Bone ORIF)',
  summary: 'Why adult both-bone forearm fractures are plated, what to plan, the volar Henry approach to the radius and midline approach to the ulna, plating rules, closure, and the complications to watch.',
  aliases: ['both bone forearm', 'radius and ulna shaft', 'forearm plating', 'Henry approach', 'volar approach', 'Thompson approach', 'radioulnar synostosis', 'DC plate', '3.5 mm plate', 'forearm ORIF', 'tourniquet'],
  tags: ['OT', 'forearm', 'ORIF', 'plating', 'trauma'],
  order: 3,
  review: {
    ...DRAFT,
    checkpoints: [
      'Paraphrased from one source, the AAOS QuickRef Orthopaedic Procedures Atlas (2015), Chapter 59, pp. 433 to 440. It is a summary of an atlas chapter, so confirm technique against your consultant and a full text before operating.',
      'Tourniquet pressure (100 to 125 mmHg above systolic) is the book’s figure. Use your unit protocol.',
      'Surgical exposure details here supplement, not replace, the Hoppenfeld approaches.'
    ]
  },
  references: ['aaos-qr2015'],
  related: ['ot-checklist-positioning', 'compartment-syndrome', 'elbow-examination', 'suturing'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      quick: [
        { t: 'p', text: 'The forearm is a joint-like unit: the radius and ulna rotate round each other, so any malalignment costs pronation and supination. For adult shaft fractures, plating to a stable, rigid, anatomical fixation is the standard (Ch. 59, p. 433). Restoring length and rotation of both bones also restores the radioulnar joints indirectly.' },
        { t: 'list', items: [
          'Plating allows early movement and avoids stiffness, wasting, skin atrophy and complex regional pain.',
          'Few contraindications. Severe contamination or burns: use a temporary external fixator until the soft tissues allow plating.',
          'Examine and record sensation, power and circulation, and look for a wound that makes it an open fracture.',
          'X-rays: AP, lateral and oblique, including the joint above and below. CT and MRI are rarely needed.'
        ] }
      ],
      refs: ['aaos-qr2015']
    },
    {
      id: 'planning',
      kind: 'checklist',
      title: 'Plan Before Theatre',
      quick: [
        { t: 'checklist', id: 'cl-forearm-plan', title: 'Before the case', items: [
          'Drawing of the fracture and planned plate and screw positions',
          'List of equipment and implants, in the order they will be used',
          'Image intensifier and a radiolucent arm table',
          'Splint or cast material and dressings',
          'Antibiotic prophylaxis arranged as per unit protocol',
          'Tourniquet checked'
        ] },
        { t: 'p', text: 'Position the patient supine with the arm out on an arm table (Ch. 59, p. 434). Exsanguinate and inflate the tourniquet to 100 to 125 mmHg above systolic (p. 434).' }
      ],
      refs: ['aaos-qr2015']
    },
    {
      id: 'technique',
      kind: 'surgical',
      title: 'Technique',
      quick: [
        { t: 'steps', title: 'Radius first or ulna first? (Ch. 59, pp. 434 to 439)', items: [
          { title: 'Start with the simpler fracture', text: 'Fixing the easier bone first helps with the harder one.' },
          { title: 'Approach the radius', text: 'The authors use the volar Henry approach. Proximally the interval is between brachioradialis and flexor digitorum superficialis; distally between brachioradialis and flexor carpi radialis, with pronator quadratus deep. For more proximal radial fractures a dorsal Thompson approach may be considered.' },
          { title: 'Protect the nerve and vessels', text: 'A leash of vessels from the radial artery supplies brachioradialis and must be ligated to retract it laterally; the superficial radial nerve goes with the muscle. In the mid-forearm the nerve runs on the deep surface of brachioradialis; cauterise small perforating vessels early.' },
          { title: 'Expose only what you need', text: 'Expose only the bone surface the plate will sit on, keep soft-tissue attachments on the fragments, and do not strip the biology.' },
          { title: 'Reduce and check', text: 'Clean the ends, hold with clamps or wires, and confirm length, rotation and radial bow under the image intensifier.' },
          { title: 'Plate', text: 'Contour the plate to an aluminium template. Use rigid 3.5 mm plates for the radial shaft; 4.5 mm plates are too large and rigid and cause stress shielding. Place three bicortical screws on each side of the fracture, or two with a longer working length if bridging comminution. Standard plates are usual; locking plates may be used in metadiaphyseal or pathological bone.' },
          { title: 'Ulna', text: 'Incision along the ulnar midlateral border between flexor and extensor carpi ulnaris. The principles are the same as for the radius.' }
        ] },
        { t: 'pearl', text: 'Use separate incisions for the radius and ulna. Do not fix both bones through one incision (Ch. 59, p. 440), and avoid connecting the two fracture sites, especially when using bone graft, because of the risk of synostosis (p. 439).' },
        { t: 'steps', title: 'Closing (Ch. 59, p. 438)', items: [
          { title: 'Haemostasis', text: 'Let the tourniquet down and cauterise bleeders before closing.' },
          { title: 'Layers', text: 'Close in layers, but do not close the deep fascia watertight, so swelling has somewhere to go and compartment syndrome is avoided.' },
          { title: 'Splint', text: 'Small non-adherent dressing and the smallest splint you can use; never a circumferential one.' }
        ] }
      ],
      refs: ['aaos-qr2015']
    },
    {
      id: 'aftercare',
      kind: 'complications',
      title: 'Aftercare and Complications',
      quick: [
        { t: 'list', items: [
          'Elevate, ice and encourage finger movement. Review at 7 to 10 days and start gentle active movement of wrist, elbow, forearm and shoulder.',
          'Begin strengthening at about 6 weeks. Do not judge healing by callus: these fractures make little. Look for little pain on movement and no local warmth, usually 12 to 16 weeks.'
        ] },
        { t: 'table', head: ['Complication', 'Points from the book'], rows: [
          ['Infection', 'Persistent drainage or malaise means return to theatre for washout. Do not wait for CRP or ESR; delay costs time. Early treatment is often successful'],
          ['Nonunion', 'Suspect if there is pain, tenderness or warmth at the site beyond 3 to 4 months. CT can confirm'],
          ['Radioulnar synostosis', 'Bone bridge between radius and ulna blocks rotation. High risk with comminuted fractures of both bones at the same level and prominent hardware. Routine prophylaxis with radiotherapy or indomethacin is not recommended'],
          ['Loss of movement', 'Expected in some degree; warn the patient before and after surgery'],
          ['Implant removal', 'Current evidence favours leaving plates in; remove only for discomfort, infection or nonunion'],
          ['Nerve or vessel injury', 'Avoidable with anatomy knowledge and a documented preoperative neurological exam']
        ] }
      ],
      refs: ['aaos-qr2015']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'Why are the radius and ulna plated through separate incisions?',
            options: ['It is faster', 'To lower the risk of a bone bridge (synostosis) between them', 'The plates are larger', 'It avoids a tourniquet'],
            answer: 1,
            explain: 'A single incision risks connecting the two fracture sites; the book says to avoid it.'
          },
          {
            q: 'What size plate does the book use on the radial shaft?',
            options: ['2.0 mm', '3.5 mm', '4.5 mm', 'Any size'],
            answer: 1,
            explain: '3.5 mm. The 4.5 mm plate is too stiff and large and causes stress shielding.'
          },
          {
            q: 'Why is the deep fascia not closed tightly?',
            options: ['To drain pus', 'To allow swelling and avoid compartment syndrome', 'To save time', 'Because it cannot hold a suture'],
            answer: 1,
            explain: 'A watertight closure of the deep fascia can raise compartment pressure.'
          }
        ] }
      ]
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'Both-bone forearm fractures need rigid anatomical plating to keep rotation.',
          'Volar Henry for the radius, ulnar midline incision for the ulna, two incisions.',
          '3.5 mm plates; three bicortical screws each side.',
          'Loose fascial closure and a non-circumferential splint.',
          'Judge healing by pain and warmth at 12 to 16 weeks, not callus.'
        ] }
      ]
    }
  ]
};
