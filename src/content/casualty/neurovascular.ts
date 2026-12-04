import type { Topic } from '../types';
import { DRAFT } from '../review';

export const neurovascular: Topic = {
  id: 'neurovascular-assessment',
  dept: 'casualty',
  title: 'Neurovascular Assessment & Documentation',
  summary: 'Pulses, perfusion, and each nerve\'s motor and sensory test — before and after every reduction or splint.',
  aliases: ['NV check', 'neurovascular', 'distal neurovascular status', 'nerve injury', 'vascular injury', 'ABI', 'ankle brachial index', 'MRC grading', 'myotomes'],
  tags: ['examination', 'nerve', 'artery', 'documentation', 'limb'],
  levels: ['JR1', 'JR2', 'JR3', 'SR'],
  order: 7,
  emergency: true,
  review: { ...DRAFT },
  references: ['mrc1976', 'isncsci2019', 'mills2004', 'boast-open', 'rockwood10'],
  related: ['dislocations', 'open-fractures', 'compartment-syndrome', 'closed-fracture-assessment', 'spinal-injury'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      safety: [
        { t: 'warning', text: 'Document neurovascular status BEFORE and AFTER every reduction, splint or cast. A deficit found only after manipulation cannot otherwise be interpreted.' }
      ],
      quick: [
        { t: 'list', items: [
          'Vascular: pulses (palpate / Doppler), capillary refill, colour, temperature — compare with the other limb.',
          'Nerves: test each named nerve\'s motor AND sensory function; record muscle power with the MRC grade.',
          'Record the time; repeat after any intervention and at intervals.',
          '"NV intact" alone is not documentation — name what you tested.'
        ] }
      ]
    },
    {
      id: 'concept',
      kind: 'concepts',
      title: 'Understand the Concept',
      detailed: [
        { t: 'concept', c: {
          understand: 'Nerves and arteries run close to bone at predictable points (axillary nerve at the surgical neck, radial nerve in the spiral groove, popliteal artery behind the knee, common peroneal nerve at the fibular neck). Fractures and dislocations at these points stretch, contuse or trap them.',
          why: 'Recognising a vascular injury early saves a limb (warm ischaemia time matters). Documenting a nerve deficit before you touch the limb protects the patient and you, and guides whether exploration is needed.',
          principles: [
            'Test function, not just "feeling": a nerve can transmit light touch while motor function is lost.',
            'Use autonomous sensory zones, where one nerve supplies the skin with little overlap.',
            'A pulse can be present with an intimal tear; ABI helps detect occult arterial injury after knee dislocation.'
          ],
          application: 'Learn one motor and one sensory test per nerve and do them the same way every time.'
        } }
      ]
    },
    {
      id: 'upper',
      kind: 'assessment',
      title: 'Upper Limb Nerves',
      quick: [
        { t: 'table', head: ['Nerve', 'Motor test', 'Sensory (autonomous zone)'], rows: [
          ['Axillary', 'Deltoid — shoulder abduction (feel deltoid contract)', 'Lateral upper arm ("regimental badge")'],
          ['Musculocutaneous', 'Biceps — elbow flexion in supination', 'Lateral forearm'],
          ['Radial', 'Wrist and finger (MCP) extension, thumb extension', 'Dorsum of first web space'],
          ['Posterior interosseous', 'Finger MCP and thumb extension (wrist extension partly preserved)', 'None'],
          ['Median', 'Thumb abduction (abductor pollicis brevis)', 'Palmar tip of index finger'],
          ['Anterior interosseous', '"OK" sign — FPL and index FDP', 'None'],
          ['Ulnar', 'Finger abduction (first dorsal interosseous); little finger FDP', 'Palmar tip of little finger']
        ] }
      ],
      refs: ['mrc1976']
    },
    {
      id: 'lower',
      kind: 'assessment',
      title: 'Lower Limb Nerves',
      quick: [
        { t: 'table', head: ['Nerve', 'Motor test', 'Sensory'], rows: [
          ['Femoral', 'Quadriceps — knee extension', 'Anteromedial thigh'],
          ['Obturator', 'Hip adduction', 'Medial thigh'],
          ['Sciatic', 'Knee flexion + all below-knee muscles', 'Foot (via its branches)'],
          ['Deep peroneal', 'Ankle dorsiflexion, EHL (great toe extension)', 'Dorsal first web space'],
          ['Superficial peroneal', 'Foot eversion', 'Dorsum of foot'],
          ['Tibial', 'Ankle plantarflexion, toe flexion', 'Sole of foot']
        ] }
      ]
    },
    {
      id: 'mrc',
      kind: 'assessment',
      title: 'MRC Muscle Power & Key Myotomes',
      quick: [
        { t: 'table', caption: 'MRC grading of muscle power', head: ['Grade', 'Finding'], rows: [
          ['0', 'No contraction'],
          ['1', 'Flicker or trace of contraction'],
          ['2', 'Active movement with gravity eliminated'],
          ['3', 'Active movement against gravity'],
          ['4', 'Active movement against gravity and some resistance'],
          ['5', 'Normal power']
        ] },
        { t: 'table', caption: 'ISNCSCI key muscles (myotomes)', head: ['Root', 'Key muscle group'], rows: [
          ['C5', 'Elbow flexors'], ['C6', 'Wrist extensors'], ['C7', 'Elbow extensors'], ['C8', 'Finger flexors (middle finger distal phalanx)'], ['T1', 'Little finger abductors'],
          ['L2', 'Hip flexors'], ['L3', 'Knee extensors'], ['L4', 'Ankle dorsiflexors'], ['L5', 'Long toe extensors'], ['S1', 'Ankle plantar flexors']
        ] }
      ],
      refs: ['mrc1976', 'isncsci2019']
    },
    {
      id: 'vascular',
      kind: 'assessment',
      title: 'Vascular Assessment',
      quick: [
        { t: 'redflag', title: 'Hard signs of arterial injury — urgent vascular surgery', items: [
          'Pulsatile bleeding',
          'Expanding or pulsatile haematoma',
          'Absent distal pulses',
          'Palpable thrill or audible bruit',
          'Signs of distal ischaemia (pale, cold, pulseless, painful, paraesthetic, paralysed)'
        ] },
        { t: 'list', items: [
          'Realign a deformed limb, then reassess the pulses — many pulse deficits are positional.',
          'After knee dislocation, measure the ankle–brachial index (ABI). In Mills et al. (2004), ABI < 0.90 identified arterial injuries needing surgery; ABI ≥ 0.90 had a high negative predictive value.'
        ] }
      ],
      refs: ['mills2004', 'boast-open']
    },
    {
      id: 'template',
      kind: 'checklist',
      title: 'Documentation Template',
      quick: [
        { t: 'template', title: 'Copy into notes', text: 'Neurovascular examination — [R/L] [upper/lower] limb — [time] — [pre/post] [reduction/splint]\nVascular: radial/ulnar (or DP/PT) pulses [present/absent/Doppler], CRT [ ] s, colour [ ], temperature [ ]\nMotor (MRC): [nerve: test = grade] ...\nSensory: [nerve zone: normal/reduced/absent] ...\nCompartments: [soft/tense], pain on passive stretch [yes/no]\nExaminer: [name, grade]' }
      ]
    },
    {
      id: 'mistakes',
      kind: 'mistakes',
      title: 'Common Mistakes',
      quick: [
        { t: 'mistakes', items: [
          'Writing "NVI" without stating what was tested.',
          'Testing only sensation and missing a motor palsy (e.g. PIN, AIN).',
          'Not repeating the examination after reduction.',
          'Accepting a palpable pulse after knee dislocation without an ABI.'
        ] }
      ]
    }
  ]
};
