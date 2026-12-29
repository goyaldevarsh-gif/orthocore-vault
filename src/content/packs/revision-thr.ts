import { CAMPBELL_HIP_FIG as HIP, REVISION_FIG as REV } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const revisionThr = pack({
  id: 'revision-thr-guide', title: 'Revision THR: Find Bone That Holds', place: 'complications', updated: '2026-12-23',
  summary: 'When to revise, how to open, how to take out cup, stem and cement, and how to rebuild socket and femur by the bone that is left',
  aliases: ['ETO', 'liner exchange', 'isolated liner exchange', 'extended trochanteric osteotomy', 'femoral stem removal', 'revision THA', 'revision hip', 'extended trochanteric osteotomy', 'ETO', 'Wagner osteotomy', 'cup removal', 'Explant', 'cement removal', 'tantalum cup', 'augment hip', 'cup-cage', 'triflange', 'antiprotrusio cage', 'pelvic discontinuity', 'tapered fluted stem', 'modular stem', 'impaction bone grafting', 'Exeter', 'proximal femoral replacement', 'cement in cement', 'liner exchange'],
  badges: ['Campbell', 'Rodríguez-Merchán', 'NJR 2026'],
  basis: 'Campbell (2021) ch. 3, pp. 286–321 · Rodríguez-Merchán, Revision Total Joint Arthroplasty (2020) ch. 4–6 · NJR 2026',
  tagline: 'Go where the bone is good. Rebuild the rest around it.',
  stats: [
    ['Over 50%', 'living bone against the cup: a porous cup can hold', 'ok', 'Bone grows only into metal that it touches. Below half you need a better metal, an augment or a cage.'],
    ['6 cm', 'of good shaft left below the osteotomy', 'op', 'The new stem needs this tube. So plan the length of the bone cut on the film.'],
    ['4 cm', 'Less good shaft: no smooth long stem', 'warn', 'Use a tapered fluted stem or impaction grafting.'],
    ['22.9%', 'of hip revisions in the last 5 years: infection', 'danger', 'NJR 2026. Rule it out before every revision.']
  ],
  look: ['Groin pain: cup. Thigh pain: stem.', 'Pain with the first steps: loose', 'Which implant? Which head size?'],
  act: [
    ['CRP, ESR and a needle if in doubt.', 'The answer changes the whole operation.'],
    ['Film of the whole femur in two planes, CT for the socket.', 'You see the bow, the cement plug and the holes.']
  ],
  flags: [
    ['Cup or cement inside the pelvis: vascular study first.', 'Vessels may be stuck to it. Call a vascular surgeon before, not during.'],
    ['Growing holes without pain: do not wait for pain.', 'Bone disappears silently. A small liner change now, or a big revision later.']
  ],
  numbers: ['Osteotomy: a third of the round, plus a cable 2 cm below it.', 'Tapered fluted stems: 96% still in place at 10 years in one series.'],
  key: [
    ['Loose stem comes out easily. Firm stem needs a plan.', 'A planned bone cut heals. An accidental break does not follow your plan.'],
    ['Firm cup, worn plastic: change only the liner.', 'Less surgery. But the hip may dislocate more often after it.'],
    ['Fill holes with graft, never stand on it.', 'Chips carry no load at first. The implant must hold before the graft goes in.'],
    ['Think of dislocation at every step.', 'Muscles and capsule are weak. Bigger head, right length, dual mobility if the abductors are poor.']
  ],
  glance: [
    sequence('In theatre', 'Open', 'Samples', 'Dislocate', 'Stem out', 'Cup out', 'Class', 'Socket', 'Femur', 'Trial', 'Close'),
    cards('Socket ladder', ['CircleDot', 'Porous cup, screws', 'Most hips', 'ok'], ['Layers', 'Augment', 'Roof gone', 'info'], ['Lock', 'Cup-cage, triflange', 'Pelvis broken', 'danger']),
    dodont(['Clear the shoulder of the stem before you pull', 'Drill the cement plug under C-arm'], ['Lever on a thin rim', 'Push the trochanter sideways'])
  ],
  mistakes: [
    ['Stem pulled with bone on its shoulder', 'The greater trochanter breaks.', 'Clear cement and bone lateral to the stem first.'],
    ['Osteotomy too short', 'The cement plug is still below. A second cut, a weak femur.', 'Measure on the film: to the plug or the end of the coating.'],
    ['Only the head revised, liner forgotten', 'Mismatch, or old worn plastic with a new head.', 'Know both parts and order both.']
  ],
  from: 'Campbell ch. 3, pp. 286–321; Rodríguez-Merchán ch. 5, pp. 59–72; NJR 2026 executive summary.',
  refs: ['campbell-2021-ch3', 'rodriguez-merchan-revision-2015', 'njr-2026'],
  verify: [
    '50% host bone is a rule from follow-up studies. Highly porous metal may need less. Long results are missing (Campbell).',
    'Six cm of shaft below the osteotomy is from the Rodríguez-Merchán book. Paprosky uses 4 cm to choose the stem. They are two different questions.',
    'Many revision series are small, and from expert centres.',
    'Liner change and dislocation: general teaching, seen in several series.'
  ],
  parts: [
    { id: 'decide', title: 'Revise or not?', refs: ['campbell-2021-ch3'], blocks: [
      p('Pain is the main reason, but only pain that you can explain. Bone that disappears is the second reason, even without pain.'),
      ifthen('Decide', [
        ['Start-up pain, line around the implant', 'Loose: revise'],
        ['Holes growing, implant firm', 'Liner and graft, before it is loose'],
        ['Broken stem or crack in it', 'Revise soon'],
        ['Metal bearing, pain, high ions, mass', 'Revise. Do not wait'],
        ['Only stiff, or leg a little long', 'Usually no revision'],
        ['Pain, no cause', 'Search again. Surgery is a lottery'],
        ['Very ill, bed-bound', 'Pain relief, or resection']
      ], 'Campbell ch. 3, pp. 286–287.'),
      link('/topic/hip-implant-failure-guide', 'Why hips fail'), link('/topic/painful-arthroplasty-guide', 'Painful replacement'), link('/topic/pji-diagnosis-guide', 'Rule out infection')
    ] },
    { id: 'open', title: 'Open, and the bone window', refs: ['campbell-2021-ch3', 'rodriguez-merchan-revision-2015'], blocks: [
      p('Use the old scar if you can. The posterior approach reaches everything and can run down the femur. When stem or cement is firm, open the femur like a book.'),
      quickFig('camp-hip-3-146', 'Extended trochanteric osteotomy. A long lid with gluteus above and vastus below: the muscles keep it alive.', HIP('3.146', '289')),
      how(
        ['Measure', 'From the tip of the trochanter to the plug or the end of the coating.', 'Too short does not help, too long leaves no tube.'],
        ['Cable first', '2 cm below the planned end.', 'It stops a crack.'],
        ['Cut from behind', 'Along the linea aspera, one third of the round.', 'Many small drill holes, then saw. Round corners below.'],
        ['Crack it open', 'Wide osteotomes from back to front, all together.', 'One alone breaks the lid.'],
        ['Keep the muscles on', 'Turn the lid forward.', 'A lid without muscle is a dead piece of bone.'],
        ['Close', 'New stem first, then 2 to 3 cables.', '']
      ),
      fig('rev-5-6', 'The same in theatre: cable below, lid open, lid closed with cables.', REV('5.6', '68'))
    ] },
    { id: 'out', title: 'Take it out', refs: ['campbell-2021-ch3', 'rodriguez-merchan-revision-2015'], blocks: [
      table('What is inside?', ['Part', 'Way out'], [
        ['Loose stem', 'Clear the shoulder, extractor, straight pull'],
        ['Polished cemented stem', 'Tap out of the cement. Good old cement may stay'],
        ['Firm cementless, coating above', 'Thin flexible osteotomes from the top'],
        ['Firm cementless, coated all the way', 'Osteotomy, wire saw, cut the stem, trephine'],
        ['Broken stem', 'Window or trephine'],
        ['Cemented cup', 'Curved osteotomes between plastic and cement, or ream it'],
        ['Firm porous cup', 'Liner out, screws out, curved blades around it']
      ], 'Rodríguez-Merchán ch. 5, pp. 68–71; Campbell ch. 3, pp. 289–301.'),
      quickFig('camp-hip-3-151', 'Fully coated stem: cut it, take out the top, then go over the rest with a hollow drill.', HIP('3.151', '292')),
      fig('camp-hip-3-161', 'Cemented cup: a curved osteotome breaks the plastic from the cement, then the cup is levered out gently.', HIP('3.161', '300')),
      fig('camp-hip-3-165', 'Curved blades turn around the centre of the cup. Short blade first, then long. Very little bone is lost.', HIP('3.165', '301')),
      fig('rev-5-9', 'Old-school tools: straight and curved osteotomes, hooks for the plug, stem extractor.', REV('5.9', '71')),
      otTips('Campbell ch. 3, pp. 289–301; Rodríguez-Merchán ch. 5, pp. 68–71.',
        ['Keep the liner in when you use the blades.', 'It is the centre of the tool. Screws out first, then the liner back.'],
        ['Cement: three floors.', 'Above the lesser trochanter, below it, then the plug.'],
        ['Drill in the middle of the plug, under the C-arm, with a sleeve.', 'The drill slides off cement and goes through the soft bone.'],
        ['Cool the burr and the trephine.', 'Heat kills the bone you want to save.'],
        ['Send 5 + 2 samples, always.', 'Some “loose” hips grow a bug.']),
      link('/topic/cementing-guide', 'Taking old cement out'),
    ] },
    { id: 'cup', title: 'Rebuild the socket', refs: ['campbell-2021-ch3'], blocks: [
      p('Three jobs: bring the centre back down, touch as much living bone as possible, and hold firm on day one.'),
      quickFig('camp-hip-3-168', 'Holes posterior to the cup. Filled with chips, porous cup on the intact rim. At 4 years it looks like a first hip.', HIP('3.168', '305')),
      ifthen('What is left?', [
        ['Rim intact, holes', 'Chips, cup 1 to 2 mm bigger, screws'],
        ['Roof gone', 'Metal augment or solid graft, porous cup'],
        ['Little bone, columns weak', 'Highly porous cup, cage over it'],
        ['Pelvis in two pieces, can heal', 'Plate behind plus porous cup'],
        ['Pelvis in two pieces, cannot heal', 'Stretch it apart with a big cup, cup-cage or triflange']
      ], 'Campbell ch. 3, pp. 302–311.'),
      fig('camp-hip-3-173', 'Augment above, porous cup below, joined with a little cement.', HIP('3.173', '308')),
      fig('camp-hip-3-176', 'Cup-cage on the left side of the pelvis: porous cup, augment, cage over it, cemented liner.', HIP('3.176', '310')),
      fig('camp-hip-3-178', 'Cup-cage in theatre. Screws go through cage and cup together.', HIP('3.178', '310')),
      link('/topic/revision-classifications-guide', 'Paprosky'), link('/topic/thr-cup-guide', 'Cup position')
    ] },
    { id: 'stem', title: 'Rebuild the femur', refs: ['campbell-2021-ch3'], blocks: [
      p('Find the first good tube below the damage and hold there. Then set length, offset and rotation.'),
      table('Which stem?', ['Stem', 'Good for', 'Watch'], [
        ['Primary stem', 'Type I', 'Only with a good trumpet'],
        ['Fully coated, long', 'II, IIIA', 'Thigh pain, thinning above. Not under 4 cm'],
        ['Tapered, fluted, modular', 'II, IIIA, IIIB', 'Sinking, break at the junction without bone support'],
        ['Cement in old cement', 'Old mantle firm', 'Dry it, roughen it'],
        ['Impaction graft and cement', 'IIIB, IV, young', 'Slow, needs skill, cracks'],
        ['Proximal femoral replacement', 'IV, elderly', 'Dislocates: muscles have no home']
      ], 'Campbell ch. 3, pp. 312–321; Rodríguez-Merchán ch. 5, p. 69.'),
      fig('camp-hip-3-183', 'Stem had sunk, leg 5 cm short. A stem with a built-up neck brought the length back.', HIP('3.183', '315')),
      fig('camp-hip-3-184', 'Impaction grafting: wide empty femur, filled with chips and a polished cemented stem.', HIP('3.184', '318')),
      fig('camp-hip-3-186', 'Proximal femoral replacement when there is no bone to hold.', HIP('3.186', '320')),
      facts(['Second cement into a smooth canal holds badly.', 'In the laboratory it had only about a fifth of the first strength. So either new cement into good old cement, or no cement.']),
      warn('Test in bend, twist and stretch. If it still jumps out: length, bigger head, dual mobility. A constrained liner is the last step.'),
      link('/topic/instability-dislocation-guide', 'Dislocation'), link('/topic/thr-offset-length-guide', 'Length and offset'),
      pearl('Say to the patient: the pain will be better, the limp may stay. Revision is not a second first hip.'),
      remember(['RIM ABOVE, TUBE BELOW', 'Hold in these two. Everything else is filling.'])
    ] }
  ]
});
