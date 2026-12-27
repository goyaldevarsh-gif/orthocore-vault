import { CAMPBELL_FIG as CAMPBELL, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, quickFig, remember, sequence, table, warn } from './kit';

export const kneeImplantFailure = pack({
  id: 'knee-implant-failure-guide', title: 'Knee Implant Wear and Loosening', place: 'kneeAfter', updated: '2026-12-23',
  summary: 'Why a good knee fails after years: plastic dust, bone holes, loose parts and broken parts, and what to do for each',
  aliases: ['polyethylene wear knee', 'osteolysis knee', 'aseptic loosening knee', 'polyethylene wear', 'osteolysis', 'aseptic loosening', 'backside wear', 'post fracture', 'metallosis', 'tibial tray fracture', 'delamination', 'oxidation', 'liner exchange', 'insert exchange', 'why do knees fail'],
  badges: ['Insall & Scott', 'Campbell'],
  basis: 'Insall & Scott 6th ed. ch. 13, 169, 171 · Campbell (2021) ch. 7',
  tagline: 'Plastic makes dust. Dust eats bone. Metal gets loose.',
  stats: [
    ['8 mm', 'Thinnest plastic that is safe', 'warn', 'Thin plastic has high stress inside. It cracks and flakes. The 8 mm include the metal in many systems, so read the box.'],
    ['8 of 48', 'bone holes seen on X-ray', 'danger', 'CT found 48. The metal hides the rest. So the hole in theatre is always bigger.'],
    ['After 2 years', 'Holes begin to show', 'info', 'None before 2 years, 15% up to 5 years and 39% later in one series of older designs.'],
    ['Tibia', 'gets loose more often than femur', 'info', 'It carries the load on soft bone, and dust falls down to it.']
  ],
  look: ['Pain with the first steps, then better.', 'New swelling in an old, happy knee.', ['Leg slowly turns bow or knock.', 'One side has worn, or the tray has sunk.']],
  act: [['CRP and ESR first, always.', 'Infection looks the same on the film. It needs a different operation.'], ['Hole seen: CT, then follow each year or operate.', 'It grows without pain until something breaks.']],
  flags: [['Metal on metal, or a white line around the joint.', 'Metal dust destroys tissue quickly. Revise soon.'], ['Component has moved.', 'It will not become fixed again.']],
  numbers: ['Today: loosening, infection and instability lead. Wear has become rare.', 'Loose femur 1 to 2%, loose patella about 1%.'],
  key: [
    ['Wear is the cause, osteolysis is the reaction.', 'Body cells eat the plastic dust, cannot digest it, and then call cells that eat bone.'],
    ['Alignment protects the plastic.', 'A bow knee puts the load on one small spot.'],
    ['No pain does not mean no hole.', 'Fixed implants with holes are often silent.'],
    ['Only change the plastic when metal is fixed and straight.', 'A new insert on a bad position wears out again.']
  ],
  glance: [
    sequence('How it fails', 'Load', 'Plastic dust', 'Cells react', 'Bone hole', 'Loose', 'Break'),
    cards('Four ways to fail', ['Layers', 'Wear', 'Gap gets smaller on the film', 'warn'], ['Circle', 'Osteolysis', 'Hole with a clear edge', 'danger'], ['Move', 'Loose', 'Line over 2 mm, or it moves', 'danger'], ['Scissors', 'Break', 'Post, tray or button', 'warn']),
    dodont(['Follow every knee for life', 'Keep the old films', 'Ask for infection tests each time'], ['Tell a patient “no pain, no need to come”', 'Trust the X-ray for hole size', 'Revise without a cause'])
  ],
  mistakes: [
    ['Loose on the film, so revise', 'It was infected. The new implant fails too.', 'CRP, ESR and aspiration before every revision.'],
    ['Hole looks small, so a standard set is ready', 'In theatre there is no bone for the tray.', 'CT, and augments, cones and stems in the room.'],
    ['New insert in a knee that stands in varus', 'It wears again on the same side.', 'Correct the position. This means changing metal.']
  ],
  from: 'Insall & Scott ch. 169, pp. 1870–1880, ch. 171, pp. 1897–1910, ch. 13; Campbell ch. 7, pp. 420–423 and 470–471.',
  refs: ['insall-6e-ch169', 'insall-6e-ch171', 'insall-6e-ch13', 'campbell-2021-ch7'],
  verify: [
    'Rates of osteolysis come from older plastic that was sterilised in air. Modern plastic does better.',
    'Whether highly crosslinked plastic helps in the knee as much as in the hip is not settled in the opened chapters.',
    '8 mm is a book rule for plastic thickness. Modern inserts may be marked with metal plus plastic.',
    'Osteolysis medicine (bisphosphonate) is named in the book as possible. We do not advise it as a standard.'
  ],
  parts: [
    { id: 'wear', title: 'Wear: how plastic becomes dust', refs: ['insall-6e-ch169', 'campbell-2021-ch7'], blocks: [
      p('The knee does not only roll. It also slides and turns. Sliding under load tears small flakes out of the plastic.'),
      quickFig('insall-169-21', 'Five years after surgery. The medial gap is gone: metal touches metal.', INSALL('169.21', '1877')),
      table('What makes it worse?', ['Factor', 'Why'], [
        ['Thin plastic', 'High stress inside, cracks below the surface'],
        ['Bow or knock knee', 'All load on one side'],
        ['Loose or flat insert', 'Femur slides like on ice'],
        ['Loose cement bits', 'Work like sandpaper'],
        ['Sterilised with gamma rays in air', 'Oxygen makes the plastic brittle, even on the shelf'],
        ['Rough tray under the insert', 'The posterior side of the insert wears too'],
        ['Heavy, young, active', 'More steps, more load']
      ], 'Insall & Scott ch. 169, pp. 1874–1879; Campbell ch. 7, pp. 420–423.'),
      fig('insall-173-2', 'Tray in varus. The medial polyethylene is worn through and broken.', INSALL('173.2', '1929')),
      facts(
        ['Better plastic and a polished tray brought osteolysis down from 24% to 2% in one design.', 'Less oxygen in the plastic, less rubbing below (Collier).'],
        ['Metal-backed patella: avoid.', 'The plastic over the metal is thin, wears through, and metal rubs on metal.']
      ),
      link('/topic/implant-materials-guide', 'Oxidised plastic in a picture'),
    ], more: [
      fig('campbell-7-77', 'Patella. Bad cut or bad tracking gives high load on one edge.', CAMPBELL('7.77', '466')),
    ] },
    { id: 'osteolysis', title: 'Osteolysis: bone holes', refs: ['insall-6e-ch169', 'insall-6e-ch13'], blocks: [
      p('Dust travels with joint fluid to every place where the implant is not sealed. Cells there swallow it and send a signal: remove bone.'),
      quickFig('insall-169-17', 'Dark holes around the tibial part.', INSALL('169.17', '1872')),
      ifthen('Hole found', [
        ['Small, no pain, implant fixed', 'Film every year', 'Some never grow.'],
        ['Growing or large, implant fixed and straight', 'New insert, clean and graft the hole', 'In one series 84% did well at 44 months.'],
        ['Implant loose or crooked', 'Full revision', 'A graft does not fix a moving implant.'],
        ['Screw holes in the tray', 'Look along the screws', 'They are a road for dust.']
      ], 'Insall & Scott ch. 169, pp. 1875–1876, and ch. 171, p. 1897.'),
      facts(
        ['The tibia shows it more than the femur.', 'Gravity, body weight on the medial side, and the femoral metal hides its own holes.'],
        ['The knee has less osteolysis than the hip.', 'Knee flakes are bigger, and big flakes irritate the cells less.'],
        ['Oblique view of the posterior femur helps.', 'It shows bone that the metal box hides.']
      ),
      fig('campbell-7-98', 'A, holes in femur and patella. B, after revision with porous metal.', CAMPBELL('7.98', '476'))
    ] },
    { id: 'loose', title: 'Loosening', refs: ['insall-6e-ch169', 'campbell-2021-ch7', 'insall-6e-ch13'], blocks: [
      p('Typical story: the first steps hurt, then it gets better. The loose part settles into its bed, and moves again after rest.'),
      table('How each part gets loose', ['Part', 'Moves to', 'Usual reason'], [
        ['Tibia', 'Varus, sinks on the medial side', 'Varus cut, soft bone, heavy patient'],
        ['Femur', 'Bends forward into flexion', 'Poor bone or cement at the back'],
        ['Patella', 'Tilts, breaks off', 'Fracture, dead bone, bad tracking']
      ], 'Insall & Scott ch. 169, pp. 1870–1874.'),
      quickFig('insall-169-13', 'Tray put in slight varus. After 5 years the medial bone has collapsed.', INSALL('169.13', '1871')),
      fig('campbell-7-86', 'Loose femur, seen from the side.', CAMPBELL('7.86', '471')),
      ifthen('How sure are you?', [
        ['Line under 2 mm, not growing', 'Not loose'],
        ['Complete line of 2 mm or more', 'Loose', 'After infection has been ruled out.'],
        ['Part has moved', 'Loose, no doubt'],
        ['Pain, but film looks normal', 'Film with the beam along the tray (fluoroscopy)', 'In 14 of 20 such knees it showed the loose part.']
      ], 'Campbell ch. 7, p. 470; Insall & Scott ch. 169, p. 1882.')
    ] },
    { id: 'broken', title: 'Broken parts', refs: ['insall-6e-ch169'], blocks: [
      p('Rare today. Think of it when a stable knee becomes unstable in one day, often with a snap.'),
      table('What breaks?', ['Part', 'Why', 'Clue'], [
        ['Post of a PS insert', 'Femur hits it when the knee goes too straight', 'Sudden give way, swelling'],
        ['Tray', 'No bone under one side', 'New bow leg'],
        ['Patellar button', 'Thin plastic, pegs shear off', 'Clicks, loose piece on film'],
        ['Hinge', 'High load in a stiff link', 'Pain and new deformity']
      ], 'Insall & Scott ch. 169, pp. 1876–1877.'),
      facts(['Femur bent up plus too much slope: the post is hit from the anterior side.', 'Already in a neutral position the parts sit about 10 degrees hyperextended against each other.']),
      warn('Broken metal scratches everything. Do not wait for months.')
    ] },
    { id: 'revise', title: 'When and how to revise', refs: ['insall-6e-ch171', 'campbell-2021-ch7'], blocks: [
      p('Do not operate without a cause. Know the cause, know the bone, then order the parts.'),
      quickFig('insall-171-21', 'Bone loss, three grades. Small: cement or chips. Middle: metal blocks. Large: cones or bulk graft.', INSALL('171.21', '1909')),
      ifthen('Match the bone loss', [
        ['Rim whole, small holes', 'Cement or bone chips', 'The rim carries the load.'],
        ['One or both sides worn', 'Metal blocks and a stem', 'Restores the joint line at once.'],
        ['Big funnel in the bone', 'Porous cone or sleeve, stem', 'Fixes in the deeper, better bone.'],
        ['Ends are missing', 'Hinge or tumour type implant', 'No ligament, no bone.']
      ], 'Insall & Scott ch. 171, pp. 1903–1910, and ch. 174.'),
      remember(['CAUSE, CULTURE, CT, KIT', 'Four Cs before a revision: cause, culture, CT, complete kit.']),
      link('/classifications/aori', 'AORI bone loss classification'),
      link('/topic/tkr-implant-designs-guide', 'Constraint explained'),
      link('/topic/revision-classifications-guide', 'Bone loss: AORI'),
      link('/topic/constraint-principles-guide', 'How much constraint'),
    ] }
  ]
});
