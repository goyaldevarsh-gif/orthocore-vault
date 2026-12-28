import { CAMPBELL_HIP_FIG as HIP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const PD = (n: string) => `Courtesy: Babis GC, Nikolaou VS. EFORT Open Rev 2021;6:459-471, Figure ${n}. CC BY-NC.`;
const TRI = (n: string) => `Courtesy: Berend ME, Berend KR, Lombardi AV, Cates H, Faris P. Bone Joint J 2018;100-B(1 Suppl A):50-54, Figure ${n}. Open access.`;

export const advCupBoneLoss = pack({
  id: 'adv-cup-bone-loss-guide', title: 'Cup With Little Bone Left: Augment, Cage, Triflange', place: 'hipAdvanced', updated: '2026-12-23',
  summary: 'Read the defect in four lines, pick jumbo cup, augment, cup-cage, distraction or triflange, and find the pelvis that is in two pieces',
  aliases: ['acetabular bone loss', 'acetabular defect', 'jumbo cup', 'metal augment', 'cup-cage', 'antiprotrusio cage', 'triflange', 'custom acetabulum', 'pelvic discontinuity', 'acetabular distraction', 'Paprosky 3B', 'structural allograft', 'number 7 graft', 'half cage', 'Burch-Schneider', 'oblong cup', 'impaction grafting', 'high hip centre'],
  badges: ['Campbell', 'EFORT 2021', 'EFORT 2023', 'BJJ 2018'],
  basis: 'Campbell ch. 3 (Techniques 3.23 to 3.29) · Babis 2021 (discontinuity) · Mancino 2020 · Broekhuis 2023 (triflange)',
  tagline: 'Two questions decide everything: will the bone grow onto a porous cup, and is the pelvis still one piece?',
  stats: [
    ['50%', 'Living bone a normal porous cup should touch', 'op', 'Campbell. Below it, results fall and the cup needs help.'],
    ['92%', 'Cup-cages still in place, pelvis in two pieces', 'ok', '158 of 172 hips in the pooled series quoted by Babis 2021.'],
    ['12%', 'Triflange cups failed at about 4 years', 'warn', 'Broekhuis 2023: 1,218 patients. New generation 6.4%, old 16%.'],
    ['Dislocation', 'Commonest failure in all of them, then infection', 'danger', 'Large dissection, poor muscle and small inner space.']
  ],
  look: [
    ['Four lines on the AP film: hip centre, teardrop, ischium, Köhler’s line.', 'They stand for roof, medial wall, posterior column and front column.'],
    ['Break in Köhler’s line, uneven obturator rings, a visible crack?', 'Signs of a pelvis in two pieces. All three together are rare.']
  ],
  act: [
    ['CT with metal reduction and 3D when the centre is up more than 2 cm.', 'Films show less bone loss than there is.'],
    ['After cup removal, push on the ischium.', 'If top and bottom move against each other, you have the diagnosis.'],
    ['Exclude infection every time.', 'A cage over infected bone fails.']
  ],
  flags: [
    ['Old pelvic radiation: the bone will not grow in.', 'Plan a cage, cup-cage or custom cup, not a plain porous cup.'],
    ['Trace the sciatic nerve before you work on the ischium.', 'The lower flange lies next to it.']
  ],
  numbers: ['Jumbo cup: 66 mm or larger in men, 62 mm or larger in women.', 'Structural support when the centre would be more than 2.5 cm too high.'],
  key: [
    ['Fix the rim first, fill the holes after.', 'The rim holds the cup. Chips behind it only fill.'],
    ['Fresh split: squeeze together. Old split: stretch apart.', 'A fresh one can heal like a fracture. An old one is a dead nonunion, so the elastic recoil of the pelvis is used to grip a large cup.'],
    ['Screws above and below.', 'Fixation only in the ilium lets the lower half swing out.']
  ],
  glance: [
    sequence('Thinking', 'Infection out', 'Four lines', 'Cup out, push test', 'Rim', 'Holes', 'Screws up and down'),
    cards('Tools', ['CircleDot', 'Large porous cup', 'Rim still holds', 'ok'], ['Layers', 'Augment', 'Roof or wall missing', 'info'], ['Shield', 'Cup-cage', 'Little contact, split', 'warn'], ['Settings', 'Triflange', 'Nothing left to hold', 'danger']),
    dodont(['Ream in reverse', 'Two firm points before screws', 'Large head or dual mobility'], ['Ream the posterior column away', 'Trust cement in a hole', 'Leave a split unseen'])
  ],
  mistakes: [
    ['Not looking for the split', 'Plain cup on two moving halves loosens. It is the commonest cause of failure.', 'Push test in every revision with migration.'],
    ['Reaming to make a long oval hole round', 'The anterior and posterior columns disappear.', 'Fill the top of the oval with an augment.'],
    ['Solid graft as the main support', 'It is resorbed and the cup tilts.', 'Metal augment, or at least half of the cup on living bone.']
  ],
  from: 'Campbell ch. 3, pp. 301–311; Babis 2021; Mancino 2020.',
  refs: ['campbell-2021-ch3', 'pd-2021', 'cup-loss-2020', 'ctac-2023', 'berend-2018-triflange'],
  verify: [
    'No method has been shown to be better than the others in a controlled trial. The groups in each series are not alike.',
    'Survival depends on what is counted. In the triflange series of Berend, 1 of 94 implants failed, but 19 of 94 hips needed another operation for any cause.',
    'Triflange dislocation is 21% in one large series and 0 to 8% in others.',
    'Highly porous metal may work with less than half contact. Campbell calls long-term results still open.'
  ],
  parts: [
    { id: 'read', title: 'Read the defect', refs: ['campbell-2021-ch3', 'cup-loss-2020', 'pd-2021'], blocks: [
      p('The film tells you what was lost before you open. The final answer comes when the old cup is out.'),
      table('Four lines, four walls', ['Line on the film', 'Means', 'If lost'], [
        ['Hip centre', 'Roof', 'Moved up: over 2 cm is severe'],
        ['Teardrop', 'Medial wall, lower part', 'Medial support poor'],
        ['Ischium', 'Posterior column', 'Lysis: lower screws will not hold'],
        ['Köhler’s line', 'Anterior column and medial wall', 'Broken: cup in the pelvis, think of a split']
      ], 'Mancino 2020; Campbell ch. 3.'),
      facts(
        ['Rim gap or hole? That is the first split.', 'A hole inside a good rim is easy: fill it. A missing rim needs support.'],
        ['Anterior rim gap: usually leave it.', 'The posterior column and the roof carry the load. If they hold, nothing more is needed.']
      ),
      fig('camp-hip-3-170-anterior', 'Anterior column gone (arrows), posterior column whole. A large porous cup and chips were enough.', HIP('3.170', '306')),
      link('/topic/revision-classifications-guide', 'Paprosky types with pictures'), link('/topic/revision-thr-guide', 'Revision THR: the whole operation')
    ] },
    { id: 'pick', title: 'Pick the tool', refs: ['cup-loss-2020', 'campbell-2021-ch3'], blocks: [
      table('From simple to large', ['Tool', 'When', 'Price'], [
        ['Large or jumbo porous cup', 'Rim holds at two points', 'Stands proud in front, takes bone'],
        ['High hip centre', 'Good bone only above', 'Weak lever, more dislocation'],
        ['Oblong cup', 'Oval hole, roof gone', 'Tends to stand too vertical. Largely replaced by augments'],
        ['Metal augment plus cup', 'Roof or posterior wall gap', 'Costs, screws needed in both parts'],
        ['Impacted chips with mesh', 'Young patient, contained hole', 'Slow. Mesh can break'],
        ['Solid graft', 'Young patient, restore bone', 'Resorption'],
        ['Cage over graft', 'Old patient, short life, no ingrowth expected', 'No biological fixation: breaks with time'],
        ['Cup-cage', 'Little contact, split pelvis', 'Small inner space, small head'],
        ['Custom triflange', 'Nothing else fits', 'CT, weeks to make, large exposure']
      ], 'Mancino 2020; Campbell ch. 3; Babis 2021.'),
      quickFig('camp-hip-3-174-seven', 'Solid graft shaped like a 7 from a donor femur: holds the roof, screwed to the ilium, then reamed for the cup. Today mostly done with metal.', HIP('3.174', '309')),
      fig('cup-hook-porous', 'Porous cup with a hook below and fins above, for a rim that will not hold alone.', 'Courtesy: Mancino F, et al. Orthop Rev 2020;12(Suppl 1):8655, Figure 2. CC BY-NC.')
    ] },
    { id: 'augment', title: 'Cup with augment', refs: ['campbell-2021-ch3'], blocks: [
      how(
        ['Ream 1 mm at a time', 'Stop when the reamer is held at two points.', 'Two points make it stable. More reaming loses the columns.'],
        ['Trial one size larger', 'Wobbles? Then an augment.', 'You decide by feel, not by the film.'],
        ['Prepare the bed for the augment', 'Burr or small reamer. Take as little as you can.', 'The augment adapts to the bone, not the other way round.'],
        ['Cup first, two screws, then back them out 2 to 3 turns', 'Now the augment can slide in.', 'The cup sits on living bone in the right place, the augment follows.'],
        ['Doughy cement only between cup and augment', 'Push it in, tighten the cup screws.', 'The two metals must not rub. No cement on bone.'],
        ['Screws through both', 'Up into the ilium and down into ischium or pubis.', 'The lower screws stop the cup from tilting out.'],
        ['Liner for a head of 32 mm or more', 'Dual mobility if abductors are weak.', 'Dislocation is the commonest failure.']
      ),
      otTips('Campbell Techniques 3.23 to 3.27.',
        ['Reamer in reverse', 'Packs chips and shapes thin bone without removing it.'],
        ['Cup 1 to 2 mm larger than the last reamer', 'It grips on the rim, not on the graft.'],
        ['Screws into graft do not count', 'Only host bone gives hold.']
      )
    ] },
    { id: 'split', title: 'Pelvis in two pieces', refs: ['pd-2021', 'campbell-2021-ch3'], blocks: [
      p('Pelvic discontinuity: a crack runs through anterior and posterior column. The upper half stays with the spine, the lower half swings.'),
      table('Fresh or old?', ['', 'Fresh', 'Old'], [
        ['Cause', 'Hammering in a tight cup, cup removal, fall', 'Years of lysis and loosening, radiation'],
        ['Edges', 'Bleeding, close together', 'Scar, hard white bone, gap'],
        ['Can it heal?', 'Yes', 'Hardly'],
        ['Plan', 'Plate the posterior column, squeeze, porous cup', 'Bridge or stretch']
      ], 'Babis 2021.'),
      fig('pd-5-cupcage', 'a: cup has gone into the pelvis through a split. b: cup-cage.', PD('5')),
      table('Results', ['Method', 'Still in place', 'Commonest trouble'], [
        ['Plate and porous cup', '80% at 5 years', 'Dislocation, infection'],
        ['Cage alone', '72% at 13 years in one series', 'Loosening'],
        ['Cup-cage', '92% pooled', 'Dislocation, loosening'],
        ['Distraction', '31 of 32 not revised for loosening at 5 years', 'Loosening on film in some'],
        ['Triflange', '95% stable at 5 years', 'Dislocation 21%']
      ], 'Series listed in Babis 2021, Table 1 and text.')
    ], more: [
      how(
        ['Cup-cage', 'Porous cup with screws, cage laid over it, lower flange in a slot in the ischium, at least one screw through cage and cup, liner cemented in the right direction.', 'The cage protects the cup until bone grows in. The half cage leaves out the lower flange and spares the nerve.'],
        ['Distraction', 'Clear the scar, spread the two halves over pins, ream in reverse, wedge in a porous cup 6 to 8 mm larger than the last reamer, many screws.', 'When you let go, the pelvis springs back and grips the cup.'],
        ['After surgery', 'Touch-down walking for 6 to 12 weeks, then with a stick until 3 months.', 'Ingrowth needs rest.']
      ),
      fig('pd-2-porous', 'a: split pelvis with a broken spacer on the left. b: porous cup on porous wedges, stable at 6 years though the split never united.', PD('2')),
      fig('camp-hip-3-169-cage', 'Cage over chips in an 85-year-old with very poor bone.', HIP('3.169', '305'))
    ] },
    { id: 'custom', title: 'Triflange: made for one patient', refs: ['berend-2018-triflange', 'ctac-2023', 'campbell-2021-ch3', 'pd-2021'], blocks: [
      p('A thin-cut CT becomes a model of the half pelvis. On it the cup is drawn with three wings: ilium, ischium, pubis. You approve the position and every screw.'),
      fig('triflange-1-before', 'Before: loose cup and a split pelvis.', TRI('1')),
      fig('triflange-2-plan', 'The plan with cup, wings and screw paths.', TRI('2')),
      fig('triflange-5-after', 'After.', TRI('5')),
      how(
        ['Find the sciatic nerve and follow it up to the notch', 'Leg abducted, no pull on the abductors.', 'The ischial wing lies beside it, and the upper nerve to the abductors is close to the iliac wing.'],
        ['Lift the medius off the ilium, part of the hamstrings off the ischium', 'Under the periosteum.', 'Space for the wings.'],
        ['Chips along the split', '', 'It may still unite.'],
        ['Ischial wing first, many screws', '', 'This is the weak side. Get it perfect while the implant can still move.'],
        ['Then the iliac screws', 'They pull the ilium to the wing.', 'It reduces the split.'],
        ['Liner', 'Dual mobility or locked if the abductors are poor.', 'Dislocation is the price of this operation.']
      ),
      ifthen('Before you order', [
        ['Bone changes while you wait', 'Do not lose months', 'The CT must still match the patient.'],
        ['Infection not excluded', 'Do not order'],
        ['Augment and cup would hold', 'Take the simple way']
      ], 'Our own summary.'),
      pearl('These operations belong in a centre that does them often. Knowing when to refer is part of the skill (Campbell says the same).'),
      warn('Tell the patient: about one in four has a complication (Broekhuis 2023: 24%).'),
      fig('pd-6-triflange', 'a, b: massive lysis. c: the CT model shows the split. d: custom cup with a cemented dual mobility cup inside.', PD('6'))
    ] }
  ]
});
