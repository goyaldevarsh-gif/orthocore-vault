import { CAMPBELL_HIP_FIG as CAMPBELL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const thrTroubleshooting = pack({
  id: 'thr-troubleshooting-guide', title: 'THR Troubleshooting in the OT', place: 'hipSurgery', updated: '2026-12-23',
  summary: 'The hip will not dislocate, the calcar cracks, the cup spins, the canal is perforated, the hip pops out, the leg is long, sudden bleeding: what to do in which order',
  aliases: ['THR intraoperative problems', 'calcar crack', 'calcar fracture', 'femoral perforation', 'canal perforation', 'cup not stable', 'cup spinning', 'cup loose on table', 'acetabular fracture in theatre', 'stem will not sit', 'stem sinks', 'unstable hip on table', 'hip will not reduce', 'cannot dislocate hip', 'shuck', 'long leg on table', 'bleeding in THR', 'bail out', 'intraoperative fracture'],
  badges: ['Campbell', 'Gordon 2024'],
  basis: 'Campbell ch. 3, pp. 218–229, 257, 262–266 and 277 · Gordon 2024 (calcar fracture)',
  tagline: 'Stop. Look at the whole problem. Fix the cause, not the sign. Then test again.',
  stats: [
    ['1.7%', 'Femur breaks in a first THR', 'warn', 'Mayo Clinic data in Campbell. In revision it is about 12%.'],
    ['3.0%', 'The same with a cementless stem', 'warn', 'The press-fit that holds the stem is also the force that splits the bone.'],
    ['0.4%', 'Acetabulum breaks', 'info', '7121 first THRs. All were cementless cups. Most were stable and could stay.'],
    ['1 size', 'Smaller broach in the canal while you tighten the cable', 'ok', 'Without it, the cable crushes the bone and the pieces overlap.']
  ],
  look: ['What changed? A new sound, a sudden easy step, blood, a stem deeper than before?', 'Is it the cup, the stem or the soft tissue?'],
  act: [
    ['Sudden give or a new sound: stop hammering.', 'The next blow makes a small crack long.'],
    ['Crack: see all of it, with the broach still inside.', 'When the broach comes out, the crack closes and you think it is short.'],
    ['Loose cup: find out why before you add screws.', 'A cup that sits on a rim osteophyte or on soft tissue will never be stable.']
  ],
  flags: [
    ['Bright blood from the pelvis, or falling pressure without a visible reason: call for help now.', 'Vessels lie just inside the thin front wall. Death after a major vessel injury is 7 to 9%.'],
    ['Never leave the table with a hip that dislocates in the test.', 'It will not become stable on the ward.']
  ],
  numbers: ['Calcar crack in one series: 17 of 1596. 15 of them came with the last blows on the real stem.', 'Shuck of 2 to 4 mm is usual.'],
  key: [
    ['Most cracks come with the final stem, not with the broach.', 'The real stem is a little larger than the broach because of its coating.'],
    ['A crack is never “probably stable”.', 'Campbell knows no test that proves it. So put a cable in all of them.'],
    ['Do not lengthen the leg to stop a dislocation.', 'First look for a bone that hits, then cup position, then offset. Length is last.'],
    ['Have the bail-out kit in the room.', 'Cables, screws, a longer stem, a cemented stem, constrained or dual mobility parts.']
  ],
  glance: [
    cards('Six bad moments', ['Lock', 'Will not dislocate', 'Clear the rim, cut the neck', 'warn'], ['Zap', 'Crack', 'Expose, cable, retest', 'danger'], ['Crosshair', 'Perforation', 'See the hole, bypass it', 'danger'], ['RotateCw', 'Cup spins', 'Depth, size, screws', 'warn'], ['TriangleAlert', 'Hip pops out', 'What hits? Then parts', 'danger'], ['Droplet', 'Bleeding', 'Pack, call, control', 'danger']),
    sequence('Stop', 'See it all', 'Find the cause', 'Fix', 'Test again', 'Film', 'Write it down'),
    dodont(['Leave the broach in while you look', 'Film when you are not sure', 'Say it aloud to the team'], ['One more blow', 'Longer neck for every problem', 'Pull hard on a stiff hip'])
  ],
  mistakes: [
    ['Seeing the crack and removing the broach at once', 'The crack closes. You cable the top and the rest runs down later.', 'Expose to the lower end first.'],
    ['Three screws into a cup that is not seated', 'It looks fixed and becomes loose in months.', 'Take it out. Look for soft tissue, rim bone or a gap at the floor.'],
    ['Longer head because the hip feels loose', 'Stable, but the leg is long and the nerve is tight.', 'Check impingement, version and offset first.']
  ],
  from: 'Campbell ch. 3, pp. 218–229, 253–257, 262–266; Gordon 2024.',
  refs: ['campbell-2021-ch3', 'gordon-2024-calcar'],
  verify: [
    'The order of steps for a cup that is not stable, and for a hip that will not reduce, is our summary of the technique pages in Campbell. The book gives the single steps, not this list.',
    'Walking after a calcar crack: full weight at once worked in one series of 17 patients (Gordon 2024), all fixed with a cable. Many surgeons protect for some weeks.',
    'Major bleeding: the steps for the first minutes are general emergency practice.',
    'Cable or wire: Campbell prefers cobalt-chrome cables because they are stiffer.'
  ],
  parts: [
    { id: 'dislocate', title: 'It will not dislocate', blocks: [
      p('Force on a stiff hip is the first cause of a broken femur. The femur is a long lever, and it breaks before the hip moves.'),
      how(
        ['Stop pulling', 'Feel what holds: capsule, muscle or bone.'],
        ['Release more', 'Lower capsule and the upper part of the gluteus maximus tendon.', 'It is quick and heals well.'],
        ['Take off the rim osteophytes', 'Especially at the back.', 'They lock the head like a lid.'],
        ['Pull with a bone hook on the neck', 'The assistant turns gently. You lift.', 'The force goes to the head, not to the knee.'],
        ['Still stuck? Cut the neck in place', 'Two cuts, take out a slice, then the head with a corkscrew or in pieces.', 'This is the safe way in protrusio, old infection and stiff hips.']
      ),
      warn('Old metal inside? Dislocate first, then remove it. Empty screw holes are weak points when you turn the leg.'),
      link('/topic/thr-special-hips-guide', 'Special hips: protrusio, fused hip, old metal')
    ] },
    { id: 'crack', title: 'Crack in the femur', blocks: [
      p('The sign is small: the broach goes in suddenly easier, sinks deeper, or the sound becomes dull. Look at the calcar after every size.'),
      quickFig('camp-hip-3-118', 'Where is it? A, top. B, shaft near the stem. C, far below. 1 is a hole, 2 a crack, 3 a displaced break.', CAMPBELL('3.118', '265')),
      how(
        ['Leave the broach or stem in', 'It keeps the crack open, so you see its real length.'],
        ['Expose to the lower end', 'Split the vastus if you must.', 'What you do not see will grow.'],
        ['Take the implant out', 'Put in a broach one size smaller.', 'It protects the canal from being crushed.'],
        ['Cable around the bone', 'One of them below the end of the crack.', 'It stops the crack from running down when the stem goes in.'],
        ['Put the stem in slowly', 'The cables become tighter.', 'This is what you want.'],
        ['Turn and push the stem', 'It moves? Longer stem that holds below the crack.', 'A cable holds bone. It does not hold a loose stem.'],
        ['Film the whole femur', 'Two views.']
      ),
      fig('camp-hip-3-118b', 'Flow chart: type of break, is the stem stable, what to do.', CAMPBELL('3.118', '266')),
      facts(
        ['Who cracks?', 'Older women, soft bone, wide or odd-shaped canal, old holes, revision.'],
        ['Why at the front and inside?', 'The neck cut is thin there, and the wedge of the stem pushes against it.'],
        ['Thin bone? Cable before you broach.', 'Campbell advises to think of it when the bone is thin or has holes.']
      )
    ], more: [
      link('/topic/thr-stem-guide', 'Stem step by step', 'How to broach without a crack'),
      link('/topic/arthroplasty-periprosthetic-fractures-guide', 'Fracture around an implant', 'Later fractures and Vancouver types'),
      link('/classifications/vancouver', 'Vancouver classification')
    ] },
    { id: 'perforation', title: 'Hole in the canal', blocks: [
      p('You meet it with a stiff reamer, a bent femur, an old cement plug or the hard bone after a nail. Feel the canal with a thin rod: four walls and a floor. If the rod finds a soft place, stop.'),
      ifthen('Where is the hole?', [
        ['Top, near the trochanter', 'Bone graft from the head', 'The stem does not need this bone.'],
        ['Shaft, above the stem tip', 'Bone graft, stem that passes the hole, cable above and below if weak', 'Two shaft widths past the hole.'],
        ['At or below the stem tip', 'Longer stem or a bone strut', 'If the stem ends at the hole, the bone breaks there.'],
        ['You want to use cement', 'Close the hole first', 'Cement leaks out, burns tissue and gives no pressure.']
      ], 'Campbell ch. 3, pp. 244–245 and 264–266.'),
      otTips('Campbell ch. 3, pp. 220–222 and 245.', ['Start at the back and outside', 'Most holes come from starting too far to the inside.'], ['Use a guide wire and fluoroscopy', 'For every bent or blocked canal.'], ['Hard bone after a nail', 'Break it with a small burr first. A reamer slides away.'], ['Look at both views', 'A stem that is good on the front film can be through the front wall.'])
    ] },
    { id: 'cup', title: 'The cup is not stable', blocks: [
      p('Hold the inserter and move it. If the whole pelvis moves, the cup is good. If the cup moves alone, it is not.'),
      ifthen('Look for the cause', [
        ['Gap between cup and floor', 'Ream a little deeper, not wider', 'The cup sits only on the rim.'],
        ['Soft tissue under the cup', 'Take it out, clean, try again', 'Labrum or ligament holds it off the bone.'],
        ['It spins but it sits fully', 'One size larger, or screws', 'The rim is too wide for it.'],
        ['Bone is soft', 'Do not go up again and again. Use screws', 'Every larger size takes more wall away.'],
        ['The wall is broken', 'Cup with many screws. Fix the column if it moves', 'A cup cannot bridge a pelvis that moves.'],
        ['Nothing holds', 'Cemented cup, or cage', 'A dry cemented cup is better than a loose modern one.']
      ], 'Campbell ch. 3, pp. 218–220 and 265–266; order of steps is ours.'),
      facts(
        ['Screws go up and back.', 'The bone is thick there, and big vessels are far away. In front lie the external iliac vessels, only millimetres from the drill.'],
        ['Cup held but turned wrong? Change it now.', 'It takes five minutes today. Later it is a revision.'],
        ['Check the lock of the liner with your finger.', 'Soft tissue in the groove, and the liner comes out in the first weeks.']
      ),
      fig('camp-hip-3-117', 'Liner not locked. Six weeks later the hip came out on a low chair. The dark ring (arrows) is the plastic.', CAMPBELL('3.117', '263')),
      link('/topic/thr-cup-guide', 'Cup step by step', 'Quadrants for safe screws')
    ] },
    { id: 'unstable', title: 'It pops out in the test', blocks: [
      p('Watch how it comes out. Is something hitting, or is it just loose? These are two different problems.'),
      ifthen('What do you see?', [
        ['Comes out behind when bent and turned in', 'Remove bone and capsule in front. Then check cup and stem anteversion', 'Front bones hit and lever the head out.'],
        ['Comes out in front when straight and turned out', 'Look for bone at the back. Then too much anteversion', 'The neck hits the back rim.'],
        ['Loose in every direction', 'More offset, then a little length', 'Muscles have no tension.'],
        ['Parts are fine, still not safe', 'Larger head, lipped liner', 'It must jump further.'],
        ['No abductors, or still out', 'Dual mobility or constrained liner', 'The last step, because constrained cups loosen more.']
      ], 'Campbell ch. 3, pp. 226 and 257–263.'),
      fig('camp-hip-3-115', 'Stem turned 70 degrees too far to the front. No head size will save this hip.', CAMPBELL('3.115', '261')),
      link('/topic/thr-stability-guide', 'All tests of stability')
    ] },
    { id: 'length', title: 'Too long, or it will not go back', blocks: [
      p('The broach stands high, the head is long, or the cup sits low. Look at the film of the plan before you change anything.'),
      how(
        ['Is the stem fully down?', 'Compare with the trial mark.', 'One step of the rasp that did not go down is 5 mm of leg.'],
        ['Shorter head', 'If offset stays good.'],
        ['Cut the neck lower and broach deeper', 'Then the same offset, but shorter.'],
        ['High-offset stem with a short head', 'Tension comes from the side, not from length.'],
        ['Release what is short', 'Lower capsule, psoas, gluteus maximus tendon.', 'Do this before you use force.'],
        ['High hip that still will not come down', 'Shorten the femur.', 'Do not stretch the nerve.'])
      ,
      pearl('Feel the sciatic nerve with the hip bent and the knee straight. If it is like a violin string, the leg is too long.'),
      link('/topic/thr-offset-length-guide', 'Length and offset')
    ] },
    { id: 'bleeding', title: 'Sudden bleeding', blocks: [
      p('It is rare: about 1 in 2500 first hips. Mostly a retractor over the front wall, a drill, a screw or a reamer that went through the floor.'),
      table('Where from?', ['Place', 'Vessel', 'What did it'], [
        ['In front of the cup', 'External iliac or femoral', 'Retractor, drill or screw in front'],
        ['Below, near the ligament', 'Obturator', 'Retractor or screw below'],
        ['Behind, in the notch', 'Superior gluteal', 'Long screw or approach too high'],
        ['Through the floor', 'Vessels in the pelvis', 'Reamer, cement']
      ], 'Campbell ch. 3, pp. 219 and 256–257.'),
      how(
        ['Press with a pack', 'Tell the anaesthetist. Ask for blood.'],
        ['Do not pull the screw or retractor blindly', 'It may be closing the hole.'],
        ['Call a vascular surgeon', 'Early, not after an hour.'],
        ['Bleeding goes into the pelvis', 'Belly becomes hard, pressure falls, but you see little blood.', 'Think of opening the front or of angiography.'])
      ,
      remember(['PRESS, SPEAK, CALL', 'Three things in the first minute. Everything else comes after.'])
    ] }
  ]
});
