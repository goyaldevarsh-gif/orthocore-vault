import { CAMPBELL_HIP_FIG as HIP, INSALL_FIG as INSALL, REVISION_FIG as REV } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const revisionClassifications = pack({
  id: 'revision-classifications-guide', title: 'Revision Classifications That Change the Plan', place: 'complications', updated: '2026-12-23',
  summary: 'AORI for the knee, Paprosky for cup and stem, Vancouver for the fracture: read the film, name the type, and know what to order',
  aliases: ['AORI', 'Paprosky', 'Paprosky acetabular', 'Paprosky femoral', 'Vancouver', 'bone defect', 'bone loss classification', 'pelvic discontinuity', 'Kohler line', 'segmental defect', 'cavitary defect', 'D’Antonio', 'AAOS acetabular', 'F2B', 'T2A', 'IIIA', 'IIIB'],
  badges: ['Campbell', 'Insall & Scott', 'Rodríguez-Merchán'],
  basis: 'Campbell (2021) ch. 3, pp. 302–314 and Table 3.8 · Insall & Scott 6th ed. ch. 174 · Rodríguez-Merchán, Revision Total Joint Arthroplasty (2020) ch. 2 and 5',
  tagline: 'A class is not a name. It is a shopping list for theatre.',
  stats: [
    ['4 lines', 'read the acetabulum', 'info', 'Kohler line, teardrop, ischium, height of the centre. Each stands for one part of the bone.'],
    ['2 cm', 'Cup moved up: under or over?', 'warn', 'Paprosky: over 2 cm means type III. The dome is gone, and a simple cup will not hold.'],
    ['4 cm', 'of good shaft left?', 'op', 'Paprosky femur: over 4 cm is IIIA, less is IIIB. A stem needs a tube to grip.'],
    ['Worse', 'in theatre than on the film', 'danger', 'Film underestimates bone loss, and removal adds more. Order one level higher.']
  ],
  look: ['Rim or wall gone, or only a hole?', 'Is there still a tube below?', 'Is the pelvis in two pieces?'],
  act: [
    ['Get old films and the operation note.', 'You see how fast bone disappears, and which implant is inside.'],
    ['CT when you see a hole around a cup.', 'Metal hides bone on the film.']
  ],
  flags: [
    ['Broken Kohler line plus a twisted obturator ring: pelvic discontinuity.', 'The upper and lower pelvis are separate. A plain cup fails.'],
    ['Fast bone loss: think of infection.', 'Wear needs years. Bacteria need months.']
  ],
  numbers: ['AORI: 1 hole, 2 one or both sides damaged, 3 no metaphysis.', 'Cup IIIA: 10 to 2 o’clock lost. IIIB: 9 to 5 o’clock.'],
  key: [
    ['Contained or not: the first question for every hole.', 'A cup of tea with a rim holds tea. Without a rim it needs a wall. Graft for the first, metal for the second.'],
    ['Give the final class after removal.', 'Before it you guess, after it you know. So the trolley must be ready for the next class.'],
    ['Femur and tibia get separate AORI numbers.', 'F2B T1 is common: both condyles gone, tibia fine.'],
    ['Vancouver B2 looks like B1.', 'A loose stem missed in a fracture is the classic reason for a failed plate.']
  ],
  glance: [
    cards('Which class for which?', ['Bone', 'Knee bone loss', 'AORI', 'info'], ['CircleDot', 'Cup', 'Paprosky', 'op'], ['ArrowDown', 'Stem', 'Paprosky', 'op'], ['Zap', 'Fracture', 'Vancouver', 'warn']),
    sequence('Read', 'Old films', 'Lines', 'Rim or hole', 'Tube left?', 'Class', 'Order one higher'),
    dodont(['Write the class in the operation note', 'Have the next bigger solution in the room'], ['Trust one AP film', 'Classify without a treatment in mind'])
  ],
  mistakes: [
    ['Only augments ordered for a film “type 1”', 'After removal the metaphysis is a funnel.', 'Cones or sleeves and stems in the room.'],
    ['Discontinuity seen in theatre for the first time', 'No plate, no cage, no big cup.', 'Look for the line and the twist before. CT.'],
    ['Long smooth stem in IIIB', 'No tube, no grip. It sinks.', 'Tapered fluted stem or impaction grafting.']
  ],
  from: 'Campbell ch. 3, pp. 302–314; Insall & Scott ch. 174, pp. 1936–1945; Rodríguez-Merchán ch. 2, pp. 20–23 and ch. 5, pp. 63–65.',
  refs: ['campbell-2021-ch3', 'insall-6e-ch174', 'insall-6e-ch171', 'rodriguez-merchan-revision-2015'],
  verify: [
    'AORI: the books differ in small words. Insall & Scott calls a segmental defect of one plateau or both plateaus with cancellous loss 2B; the Rodríguez-Merchán book uses A for one side and B for both. We use A = one side, B = both.',
    'What to use in each class is a summary of the authors’ advice, not a guideline.',
    'Campbell’s caption under Figure 3.180 E and F says “Type IIA”. The text and the 4 cm rule show that it means IIIA.'
  ],
  parts: [
    { id: 'idea', title: 'Hole or missing wall', refs: ['campbell-2021-ch3', 'insall-6e-ch171'], blocks: [
      p('All systems ask the same three things. Is the rim there? How far has the implant moved? Is there a good tube further away?'),
      quickFig('camp-hip-3-166', 'Same socket, seven kinds of loss. A and B: wall gone. C and D: only a hole. F: pelvis in two pieces.', HIP('3.166', '303')),
      table('Two words you need', ['', 'Hole (cavitary)', 'Wall gone (segmental)'], [
        ['Rim', 'There', 'Missing'], ['Bone chips stay in', 'Yes', 'No'], ['Repair', 'Graft', 'Metal augment or solid graft']
      ], 'Campbell ch. 3, pp. 302–303.'),
      fig('insall-171-20', 'The same idea in the tibia: a flat loss, one side gone, or an ice cream cone.', INSALL('171.20', '1908')),
      link('/classifications/aaos-acetabular', 'AAOS acetabulum'), link('/classifications/aaos-femoral', 'AAOS femur')
    ] },
    { id: 'aori', title: 'Knee: AORI', refs: ['insall-6e-ch174', 'rodriguez-merchan-revision-2015'], blocks: [
      p('F for femur, T for tibia. The number says how bad. A letter says one side or both.'),
      quickFig('rev-2-7', 'AORI. Top row femur, bottom row tibia. From left to right: 1, 2A, 2B, 3.', REV('2.7', '21')),
      table('From class to trolley', ['Type', 'What you see', 'What you use'], [
        ['1', 'Small holes, rim fine, joint line fine', 'Cement, screws, bone chips'],
        ['2A', 'One condyle or plateau damaged', 'Metal block on that side, stem'],
        ['2B', 'Both sides damaged', 'Blocks, cone or sleeve, stem'],
        ['3', 'Metaphysis gone, ligament origin gone', 'Cone or sleeve, big graft, hinge, or tumour-type implant']
      ], 'Rodríguez-Merchán ch. 2, Table 2.2; Insall & Scott ch. 174.'),
      fig('rev-2-6', 'This is what you see after removal. Now give the final class.', REV('2.6', '20')),
      fig('insall-174-1', 'A hole in the medial tibia with the rim intact, before and after revision.', INSALL('174.1', '1937')),
      facts(['Blocks for 5 to 10 mm, graft or cone for more than about 15 mm.', 'A block sits on flat bone. A deep hole needs something that fills the funnel.']),
      link('/classifications/aori', 'AORI tool'), link('/topic/revision-tkr-guide', 'Revision TKR')
    ] },
    { id: 'cup', title: 'Hip: Paprosky, cup', refs: ['campbell-2021-ch3', 'rodriguez-merchan-revision-2015'], blocks: [
      table('Four lines on the film', ['Look at', 'It stands for'], [
        ['How high is the centre?', 'Dome'], ['Kohler line broken?', 'Anterior column'], ['Teardrop gone?', 'Medial wall'], ['Ischium dark?', 'Posterior column']
      ], 'Rodríguez-Merchán ch. 5, p. 63.'),
      quickFig('camp-hip-3-167', 'A: type I. B, C, D: IIA up and in, IIB up and out, IIC only in. E: IIIA. F: IIIB.', HIP('3.167', '304')),
      table('From class to trolley', ['Type', 'Loss', 'Usual answer'], [
        ['I', 'Rim fine, no move', 'Standard porous cup'],
        ['II', 'Moved less than 2 cm, columns fine', 'Bigger porous cup with screws, chips'],
        ['IIIA', 'Over 2 cm, Kohler intact, 10 to 2 o’clock', 'Highly porous cup plus augment, or solid graft'],
        ['IIIB', 'Over 2 cm, Kohler broken, 9 to 5 o’clock', 'Augments, cup-cage, triflange. Look for discontinuity']
      ], 'Campbell ch. 3, Table 3.8 and pp. 302–311.'),
      fig('camp-hip-3-175', 'Discontinuity after radiation. A, crack through the posterior column. B, cage and graft.', HIP('3.175', '309')),
      warn('If less than half of the cup touches living bone, a plain cup often fails. Then plan a cage, a highly porous cup with augments, or a custom part.'),
      link('/classifications/paprosky-acetabular', 'Paprosky acetabulum tool')
    ] },
    { id: 'stem', title: 'Hip: Paprosky, stem', refs: ['campbell-2021-ch3', 'rodriguez-merchan-revision-2015'], blocks: [
      p('The femur is a trumpet on a tube. When the trumpet is broken, hold in the tube. When the tube is broken too, hold with cement and graft, or replace the bone.'),
      quickFig('rev-5-4', 'Types I to IV. The bracket shows how much good tube is left: more or less than 4 cm.', REV('5.4', '65')),
      fig('camp-hip-3-180', 'Bones and films: A–B type I, C–D type II, E–F type IIIA, G–H type IIIB. Lines show the tube that is left.', HIP('3.180', '314')),
      table('From class to trolley', ['Type', 'Tube', 'Usual answer'], [
        ['I', 'All fine', 'Primary stem, cemented or not'],
        ['II', 'Fine, trumpet weak', 'Stem that holds in the shaft, calcar replacement'],
        ['IIIA', 'More than 4 cm', 'Long fully coated or tapered fluted stem'],
        ['IIIB', 'Less than 4 cm', 'Tapered fluted stem or impaction grafting'],
        ['IV', 'None, wide and thin', 'Impaction grafting, big graft, proximal femoral replacement']
      ], 'Campbell ch. 3, pp. 312–314; Rodríguez-Merchán ch. 5, pp. 63–65.'),
      link('/classifications/paprosky-femoral', 'Paprosky femur tool'), link('/classifications/endo-klinik', 'Endo-Klinik', 'For loose cemented stems')
    ] },
    { id: 'fracture', title: 'Fracture: Vancouver', refs: ['campbell-2021-ch3'], blocks: [
      ifthen('Three questions', [
        ['Where?', 'A trochanter, B around the stem, C far below'],
        ['B: is the stem firm?', 'Firm is B1: fix. Loose is B2: revise'],
        ['B, loose: is there bone?', 'Poor bone is B3: revise and rebuild']
      ], 'Campbell ch. 3.'),
      how(['Test the stem in theatre', 'In every B fracture, when you are not sure.', 'Films call many loose stems firm.']),
      link('/classifications/vancouver', 'Vancouver tool'), link('/topic/arthroplasty-periprosthetic-fractures-guide', 'Fractures around implants', 'Figures and treatment'),
      pearl('On the round say it in one sentence: “AORI F2B T2A, so augments, two stems and a cone in the room.” Nobody will ask more.'),
      remember(['RIM, MOVE, TUBE', 'Three words behind all systems.'])
    ] }
  ]
});
