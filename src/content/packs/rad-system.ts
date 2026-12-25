import { MCRAE_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, sequence } from './kit';

const T = 'Fractures and fracture management';

export const radPresentFilm = pack({
  id: 'rad-present-film-guide', title: 'Looking at and Presenting Any Film: Rule of Twos and the ABCS', place: 'radSystem', updated: '2026-12-25',
  summary: 'A fixed way to look at an injury film and say it aloud: check the demographics, apply the rule of twos, then describe Adequacy and alignment, Bone quality and configuration, Cartilage (joint) and Soft tissues; plus the union rule and where to find the other reading routines in this track',
  aliases: ['how to present a radiograph', 'abcs radiograph', 'describe a fracture', 'rule of twos xray', 'two orthogonal views', 'fracture description viva', 'union three of four cortices', 'radiograph presentation', 'systematic xray review'],
  badges: ['McRae ch. 1'],
  basis: 'McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed., chapter 1 (radiological assessment; how to present a radiograph; assessment of healing)',
  tagline: 'Say who, which view and when. Then A, B, C, S. A good description tells the next doctor what the film shows without a picture.',
  stats: [
    ['3 of 4 cortices', 'Fracture line obliterated or bridged on a long bone means united on film', 'ok', 'McRae ch. 1, assessment of healing.']
  ],
  look: [
    ['Do not accept a poor film. Two views at 90° to each other, and for a shaft fracture the joint above and below.', 'McRae ch. 1.'],
    ['Some injuries need a special series (scaphoid, calcaneus, shoulder). The regional pages give them.', 'McRae ch. 1.']
  ],
  act: [
    ['Start with demographics: which view, patient name, date of the film, and whether the physeal plates have closed (skeletal maturity).', 'McRae ch. 1.'],
    ['Then the ABCS (below). Use an eponym or a classification only after the description, never instead of it.', 'McRae ch. 1.'],
    ['If a fracture is not seen on the day (a scaphoid is the classic), repeat the film about 10 days later when the edges have resorbed. Compare with the other side for a congenital variant or children’s physes.', 'McRae ch. 1.']
  ],
  flags: [['Radiographic union is hard to read. Healing is also judged by no tenderness, no abnormal movement, and no pain on loading.', 'McRae ch. 1.']],
  numbers: ['Rule of twos: views, joints, time points, limbs', 'Union: 3 of 4 cortices bridged'],
  key: [
    ['Rule of twos: two orthogonal views, two joints (above and below a diaphyseal fracture), two time points, and two limbs when comparison helps.', 'McRae ch. 1.'],
    ['Adequacy and alignment: is the film adequate, is the bone in line, how much angulation, shortening and displacement.', 'McRae ch. 1, how to present a radiograph.'],
    ['Bone quality and fracture configuration: osteopenic or normal bone, simple (transverse, oblique, spiral) or multifragmentary, open or closed.', 'McRae ch. 1.'],
    ['Cartilage: does the fracture enter the joint? Soft tissues: swelling, gas, foreign body.', 'McRae ch. 1.']
  ],
  glance: [
    cards('A, B, C, S', ['Ruler', 'Adequacy and alignment', 'Is the film good; angle, shortening', 'info'], ['Ruler', 'Bone and configuration', 'Quality and pattern', 'info'], ['Target', 'Cartilage', 'Joint involvement', 'warn'], ['Compass', 'Soft tissues', 'Swelling, wounds', 'info']),
    sequence('Say it in this order', 'Demographics', 'A: adequacy and alignment', 'B: bone and configuration', 'C: cartilage (joint)', 'S: soft tissues'),
    dodont(['Check name, date and view first', 'Use two views and two joints', 'Describe before you classify'], ['Accept a single view', 'Say “Colles” without describing the fracture', 'Call union from one film alone'])
  ],
  mistakes: [
    ['Giving an eponym and stopping', 'The listener cannot tell the displacement or the joint involvement.', 'Describe with the ABCS and add the name at the end (McRae ch. 1).'],
    ['Reading a single view', 'A lateral can hide what the AP shows, and the reverse.', 'Insist on two orthogonal views (McRae ch. 1).'],
    ['Missing the joint above or below a shaft fracture', 'Fracture extensions and a rotational error can be hidden.', 'Include both joints (McRae ch. 1).']
  ],
  from: 'McRae’s Orthopaedic Trauma and Emergency Fracture Management (White, Mackenzie), 4th ed., ch. 1',
  refs: ['mcrae4-ch1'],
  verify: [
    'Read: McRae ch. 1 sections on radiological assessment, assessment of healing, and how to present a radiograph (printed pp. 13 to 19). The AO classification pages in the same chapter are covered in the app’s trauma pages.',
    'The routines for MRI, arthritis and bone lesions in this track come from other books and are linked, not merged here.',
    'No accuracy figures for the ABCS exist in the source: it is a teaching method.'
  ],
  parts: [
    { id: 'twos', title: 'Before you describe: the rule of twos', blocks: [
      quickFig('rad-sys-ortho', 'Orthogonal radiographs of the ankle: (A) AP, (B) lateral.', MCRAE_FIG(1, T, '1.25', '14')),
      facts(
        ['Two orthogonal views of the injured part.', 'McRae ch. 1.'],
        ['Two joints, above and below, for a shaft fracture; one joint is enough for a simple joint injury such as a distal radius.', 'McRae ch. 1.'],
        ['Two time points and two limbs when the answer is uncertain.', 'McRae ch. 1.']
      )
    ], more: [] },
    { id: 'abcs', title: 'The ABCS in order', blocks: [
      quickFig('rad-sys-wrist', 'AP and lateral of a left wrist used in the book’s example: a simple transverse fracture of the distal radius, dorsal tilt 20°, shortening, extra-articular, little soft-tissue swelling.', MCRAE_FIG(1, T, '1.31', '19')),
      facts(
        ['Demographics first: view, name, date, and whether the physes are open.', 'McRae ch. 1.'],
        ['A, adequacy and alignment: film quality, angulation, shortening, displacement.', 'McRae ch. 1.'],
        ['B, bone and configuration: bone quality, simple or multifragmentary, open or closed.', 'McRae ch. 1.'],
        ['C, cartilage: is the joint involved. S, soft tissues: swelling and wounds.', 'McRae ch. 1.']
      )
    ], more: [] },
    { id: 'routines', title: 'Other routines in this track', blocks: [
      link('/topic/rad-mri-routine-guide', 'Reading any MRI in five steps'),
      link('/topic/rad-arthritis-film-guide', 'Arthritis: the seven-point film routine'),
      link('/topic/rad-bone-lesion-guide', 'A bone lesion: age, margin, periosteal reaction, matrix'),
      link('/topic/rad-xray-views-guide', 'The plain film: views and loaded films')
    ], more: [] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Fresh injury film', 'Rule of twos, then ABCS.', 'McRae ch. 1.'],
        ['Painful joint, no injury', 'Arthritis seven-point routine.', 'Grainger ch. 44 (see the arthritis page).'],
        ['Unexplained bone lesion', 'Age, margin, periosteal reaction, matrix.', 'Grainger ch. 40 (see the bone lesion page).'],
        ['MRI', 'Five-step routine.', 'See the MRI routine page.']
      ], 'McRae ch. 1 and the linked pages.')
    ] }
  ]
});
