import { CAMPBELL_HIP_FIG as HIP, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, quickFig, remember, sequence, table, warn } from './kit';

export const instabilityDislocation = pack({
  id: 'instability-dislocation-guide', title: 'Instability and Dislocation', place: 'complications', updated: '2026-12-23',
  summary: 'The hip that comes out and the knee that gives way: find the cause, reduce safely, and choose the right repair',
  aliases: ['hip dislocation after THR', 'recurrent dislocation', 'reduction of dislocated THR', 'dual mobility', 'constrained liner', 'Lewinnek safe zone', 'spinopelvic', 'impingement', 'flexion instability', 'unstable TKR', 'mid-flexion instability', 'recurvatum', 'jump distance', 'Wera classification', 'hip precautions'],
  badges: ['Campbell', 'Insall & Scott'],
  basis: 'Campbell (2021) ch. 3 · Insall & Scott 6th ed. ch. 169 and 173',
  tagline: 'Do not ask “how do I hold it?” Ask “why did it leave?”',
  stats: [
    ['About 3%', 'of hips dislocate (older data)', 'warn', 'After revision it is about 9%. Repair of the back capsule and bigger heads have lowered it.'],
    ['3 months', 'Most hips come out before this', 'info', 'Muscles are weak and the capsule has not healed.'],
    ['1 in 4', 'early knee revisions: unstable', 'danger', 'In the first year infection and instability share the first place (Insall & Scott).'],
    ['90 degrees', 'Test the knee here', 'ok', 'Many unstable knees are stable when straight. They are loose only when bent.']
  ],
  look: ['Hip: short, turned, sudden pain.', ['Knee: swells, stairs are hard, bends very well.', 'A loose flexion gap bends easily. This is not good news here.'], 'Sciatic nerve before you pull.'],
  act: [['Hip out: X-ray, nerve check, sedation, gentle reduction, X-ray again.', 'Force breaks the femur or tears the liner out.'], ['Second time out: look for the cause, with CT.', 'A third reduction without a cause only delays the answer.']],
  flags: [['Head not in the centre after reduction.', 'The plastic liner has come out. It needs an operation.'], ['New dislocation after years: wear, infection or spine.', 'Late ones come back in more than half.']],
  numbers: ['Cup: 40 ± 10 degrees open, 15 ± 10 forward (Lewinnek). A guide, not a guarantee.', 'Cup plus stem forward: about 35 degrees, 25 to 50 accepted.'],
  key: [
    ['Position, tension, impingement, patient. Always these four.', 'Each dislocation has one or more of them.'],
    ['Weak abductors are the hardest cause.', 'No implant position replaces a muscle.'],
    ['Knee: a thicker insert does not fix a loose bend.', 'It makes the straight knee too tight. The gaps stay unequal.'],
    ['Use as little constraint as is needed.', 'Each lock sends force into bone and cement.']
  ],
  glance: [
    sequence('Hip is out', 'X-ray', 'Nerve', 'Sedate', 'Gentle pull', 'X-ray', 'Why?'),
    cards('Four causes', ['Compass', 'Position', 'Cup or stem turned wrong', 'danger'], ['Dumbbell', 'Tension', 'Short offset, weak abductors', 'warn'], ['Zap', 'Impingement', 'Bone or neck hits the rim', 'warn'], ['User', 'Patient', 'Spine, memory, alcohol, falls', 'info']),
    dodont(['Repair capsule and rotators', 'Look at the spine before THR', 'Teach the patient which moves are risky'], ['Pull hard without sedation', 'Constrain a cup that is in a bad position', 'Upsize only the insert in a loose knee'])
  ],
  mistakes: [
    ['Third closed reduction, no CT', 'The cup faces backwards and nobody has measured it.', 'After the second time: measure cup and stem on CT.'],
    ['Constrained liner in a badly placed cup', 'Neck hits the rim, and the liner or the whole cup comes out.', 'Correct the cup first.'],
    ['Thick insert for flexion instability', 'Knee does not straighten, and still slides.', 'Bigger femur behind, less slope, PS or CCK.']
  ],
  from: 'Campbell ch. 3, pp. 259–263; Insall & Scott ch. 173, pp. 1927–1934, and ch. 169, pp. 1865–1868.',
  refs: ['campbell-2021-ch3', 'insall-6e-ch173', 'insall-6e-ch169'],
  verify: [
    'The Lewinnek zone is from 300 hips. Many hips dislocate inside it. The book says so.',
    'Hip precautions after surgery: evidence is very weak for and against. Follow your unit.',
    'Brace after dislocation: often used, but one review found no difference.',
    'Mid-flexion instability of the knee is still debated. No proven treatment.'
  ],
  parts: [
    { id: 'hip-now', title: 'Hip: it is out now', refs: ['campbell-2021-ch3'], blocks: [
      p('Which way did it go? Backwards is most common: hip bent, leg turned in and short. Forwards: leg straight and turned out.'),
      table('Read the position', ['Way out', 'What the patient did', 'Leg looks'], [
        ['Backwards', 'Low chair, tying shoes', 'Short, turned in'],
        ['Forwards', 'Turned on the standing leg, reached behind', 'Turned out'],
        ['Upwards', 'Standing, leg crossed in', 'Short. Cup is often too steep']
      ], 'Campbell ch. 3, pp. 260–261.'),
      how(
        ['Check and write the sciatic nerve', 'Foot up, big toe up, feeling on the foot.', 'If it is weak after reduction you must know if it was weak before.'],
        ['X-ray in two views', 'Look for fracture, a loose stem and a loose liner.'],
        ['Sedation, or general anaesthesia', 'Muscles must be soft.'],
        ['Pull along the leg, a little abduction', 'Allis (patient on the back) or Stimson (face down). C-arm helps.'],
        ['X-ray again', 'Head must sit in the centre of the cup.'],
        ['Now find the cause', 'Do not send the patient home with only “it is in”.']
      ),
      quickFig('camp-hip-3-117', 'After reduction the head sits off centre: the plastic liner has come out. This needs an open operation.', HIP('3.117', '263')),
      warn('Never use force. An old femur breaks before the hip goes in.')
    ] },
    { id: 'hip-why', title: 'Hip: why did it come out?', refs: ['campbell-2021-ch3'], blocks: [
      quickFig('camp-hip-3-113', 'Cup open to 65 degrees. The hip came out upwards while standing.', HIP('3.113', '261')),
      table('Cause and clue', ['Cause', 'Clue', 'Test'], [
        ['Cup turned back', 'Out when sitting', 'CT, cross-table side view'],
        ['Cup too steep', 'Out when standing with the leg in', 'Front film'],
        ['Stem turned wrong', 'Foot position, out forwards', 'CT with femoral condyles'],
        ['Osteophyte or cement in the way', 'Pain at the end of a movement', 'CT'],
        ['Soft tissue too loose', 'Short leg, small offset', 'Compare both hips'],
        ['Weak abductors', 'Trendelenburg, trochanter pulled up', 'Examine, MRI'],
        ['Stiff spine', 'Earlier fusion', 'Side film, sitting and standing'],
        ['Worn plastic', 'Years later', 'Head is not in the centre']
      ], 'Campbell ch. 3, pp. 259–262.'),
      fig('camp-hip-3-112', 'A, the cup looks fine from the front. B, CT: it faces 20 degrees backwards.', HIP('3.112', '260')),
      fig('camp-hip-3-116', 'A bony spur in front (arrow) pushes the hip out backwards.', HIP('3.116', '262')),
      fig('camp-hip-3-115', 'Stem turned 70 degrees forward. The hip came out in front.', HIP('3.115', '261'))
    ], more: [
      table('Cup for each spine (Ike, Dorr)', ['Spine', 'Cup open', 'Cup forward'], [
        ['Normal', '35 to 45', '15 to 25'],
        ['Stiff', '45 to 50', '20 to 25'],
        ['Bent forward (kyphotic)', '35 to 40', '15 to 20'],
        ['Very mobile', '35 to 40', '12 to 20']
      ], 'Campbell Table 3.1, p. 260, from Ike et al., JBJS Am 2018. All in degrees.'),
      facts(
        ['When you sit, the pelvis rolls back and opens the cup.', 'A stiff spine cannot roll. The neck then hits the front of the cup, and the head goes out behind.'],
        ['The trochanter that does not heal and moves up: 17.6% dislocate. If it stays in place: 2.8%.', 'The abductors have lost their lever.']
      )
    ] },
    { id: 'hip-fix', title: 'Hip: what to do about it', refs: ['campbell-2021-ch3'], blocks: [
      ifthen('Treat the cause (Wera types)', [
        ['I and II. Cup or stem in a wrong position', 'Revise that part', 'Nothing else holds for long.'],
        ['III. Weak abductors', 'Dual mobility or constrained liner', 'The implant must do the work of the muscle. Highest risk that it comes back.'],
        ['IV. Impingement', 'Remove bone, restore offset, bigger head', 'More free movement before the neck hits.'],
        ['V. Worn liner', 'New liner and bigger head', 'If the cup is fixed and well placed.'],
        ['VI. No cause found', 'Dual mobility or constrained liner', 'Last step, not the first.']
      ], 'Campbell ch. 3, p. 263. In that series 14.6% dislocated again.'),
      table('Two ways to hold a hip', ['Dual mobility', 'Constrained liner'], [
        ['Small head inside a big plastic ball', 'A ring locks the head'],
        ['More movement, big jump distance', 'Less movement'],
        ['Out again: 0.9% primary, 1.3% revision', 'Out again: about 10%'],
        ['Special risk: small head comes out of the ball', 'Special risk: rim is hit, cup gets loose']
      ], 'Campbell ch. 3, pp. 262–263 (reviews quoted there).'),
      quickFig('camp-hip-3-111', 'Best prevention in a posterior approach: sew capsule and short rotators back to the trochanter.', HIP('3.111', '259')),
      facts(
        ['With repair 0.4%, without repair 4.5%.', 'Meta-analysis of posterior approaches. Ten times less.'],
        ['First dislocation, good position: closed reduction is enough.', 'Then move again. A brace is optional.'],
        ['Approach alone does not decide.', 'High-level trials found no difference between direct anterior and posterior.']
      )
    ] },
    { id: 'knee-why', title: 'Knee: what kind of loose?', refs: ['insall-6e-ch173', 'insall-6e-ch169'], blocks: [
      p('Test at three points: straight, 30 degrees and 90 degrees. Sit the patient on the edge of the table for the last one.'),
      quickFig('insall-173-6', 'Knee bent to 90 degrees. A, the tibia sags back. B, you can push it back.', INSALL('173.6', '1931')),
      table('Where is it loose?', ['Loose', 'Story', 'Usual reason'], [
        ['Straight, both sides', 'Wobbles on every step', 'Too much bone taken'],
        ['Straight, one side', 'Leg slides in or out', 'Deformity not fully corrected, or MCL cut'],
        ['Bent', 'Stairs, getting up, swelling, bends too well', 'Femur too small, too much slope, PCL torn'],
        ['Goes too far back', 'Knee snaps backwards', 'Weak quadriceps, polio']
      ], 'Insall & Scott ch. 173, pp. 1927–1934.'),
      fig('insall-173-4', 'Bow knee, not enough released. Inner side stays tight, outer side is lax. The bow comes back.', INSALL('173.4', '1930')),
      fig('insall-169-7', 'MCL cut: the inner side opens.', INSALL('169.7', '1866')),
      fig('insall-169-10', 'A PS knee has jumped over its post. A, out. B, after reduction.', INSALL('169.10', '1868'))
    ], more: [facts(
      ['PS dislocation: under 0.5%. Risk: big valgus corrected, quick good bend.', 'Crossing the leg to put on a sock can do it.'],
      ['“It gives way” is not always the implant.', 'Weak quadriceps, bent knee, spine, hip or patella do the same.'],
      ['Figure-of-four test in theatre: foot over the other leg, knee at 90.', 'If the post jumps out, the outer side is too loose.']
    )] },
    { id: 'knee-fix', title: 'Knee: what to do about it', refs: ['insall-6e-ch173'], blocks: [
      ifthen('Treat the gap', [
        ['Loose when bent, CR knee', 'Revise to PS with a bigger femur behind', '19 of 22 did well. Only a thicker insert often failed.'],
        ['Loose when straight, both sides, femur cut too much', 'Metal under the distal femur', 'It moves the joint line back down.'],
        ['Loose in both', 'Thicker insert', 'This is the only place for it.'],
        ['One side weak, but there', 'Balance, then CCK', 'The big post holds side to side.'],
        ['Ligament gone, or loose everywhere', 'Rotating hinge', 'Nothing else is left to hold it.'],
        ['PS knee out for the first time', 'Reduce, brace, avoid that movement', 'Second time: revise.']
      ], 'Insall & Scott ch. 173, pp. 1928–1934; Campbell ch. 7, p. 471.'),
      how(
        ['Take away the slope', 'About 5 degrees on average.'],
        ['Correct rotation and axis', 'Both parts.'],
        ['Fill the back', 'Bigger femur, or a stem that lets it sit further back.'],
        ['Raise the femur until both gaps match', 'About 9.5 mm in total with the step before.']
      ),
      quickFig('insall-173-5', 'More constraint did not help: the gaps were not equal, and it came out again.', INSALL('173.5', '1930')),
      otTips('Insall & Scott ch. 173.',
        ['At 90 degrees the tibia should move less than 5 mm', 'Test with the patella in its place.'],
        ['Do the figure-of-four with trials', 'Before cement, not after.']),
      remember(['0 – 30 – 90', 'Test straight, at 30 and at 90 degrees. Three positions, three answers.'])
    ], more: [
      fig('insall-173-9', 'Knee that went backwards before surgery: take less distal femur and leave a few degrees of bend.', INSALL('173.9', '1933')),
      link('/topic/tka-gap-balancing', 'Gap grid'),
      link('/checklists/painful-arthroplasty', 'Painful arthroplasty checklist')
    ] }
  ]
});
