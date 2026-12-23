import { INSALL_FIG as INSALL, SCOTT_FIG as SCOTT } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, rec, sequence, table, warn } from './kit';

export const tkrCementingClosure = pack({
  id: 'tkr-cementing-closure-guide', title: 'TKR: Tourniquet, Cement, Closure', place: 'kneeSurgery', updated: '2026-12-23',
  summary: 'The last third of the knee: tourniquet or not, tranexamic acid, cementing step by step, choice of fixation, and a dry closure',
  aliases: ['tourniquet', 'tourniquet pressure', 'tourniquet time', 'TKR cementing', 'tibial cementing', 'cement knee', 'cemented TKR', 'cementless TKR', 'fixation TKR', 'closure', 'wound closure', 'capsule closure', 'drain', 'tranexamic acid knee', 'TXA', 'wound drainage'],
  badges: ['AAOS 2022', 'Scott', 'Campbell', 'Insall & Scott'],
  basis: 'AAOS 2022 · Scott, 3rd ed. ch. 2 and 13 · Campbell (2021) ch. 7 · Insall & Scott 6th ed. ch. 143, 144, 150',
  tagline: 'Dry bone, straight knee, steady hand, sealed wound.',
  stats: [
    ['Optional', 'Tourniquet for the whole case', 'info', 'AAOS 2022 (strong): no difference in short-term results. Many surgeons now use it only for exposure and cementing.'],
    ['3–4 mm', 'Cement depth in the tibia', 'ok', 'Enough to lock, not so much that it burns bone or makes revision hard (Insall & Scott).'],
    ['0°', 'Knee fully straight while cement sets', 'warn', 'Straightening presses both parts into the bone with equal force. A bent knee tips the tray.'],
    ['Sealed', 'The capsule', 'danger', 'A leak is an open road from the skin to the implant.']
  ],
  look: ['Is the cut bone clean, dry and open?', ['Cement comes out evenly all round the tray.', 'If it comes out on one side only, the tray is tilted.']],
  act: [
    ['Tibia first, then femur, then patella.', 'The tibia is easiest to see and most likely to loosen.'],
    ['Search behind the condyles for loose cement before the real insert goes in.', 'With the insert in, you cannot see the back any more.']
  ],
  flags: [
    ['Bright bleeding at the back after deflation: vascular injury until proven otherwise.', 'Always feel the foot pulse before you close.'],
    ['Wound still leaking after a few days: act, do not only change the dressing.', 'Each day of drainage raises the risk of deep infection.']
  ],
  numbers: ['Tourniquet: 250 mmHg, up to 325 (Scott).', 'Nerve palsy risk rises after 90 minutes.'],
  key: [
    ['Tranexamic acid does more for blood loss than the tourniquet.', 'It works for hours after surgery, when most of the bleeding happens.'],
    ['Never cement with the knee pushed to one side.', 'Side force opens the tray on the other side. The cement sets like that.'],
    ['The gravity test after closure predicts the final bend.', 'Scott: the bend that the knee reaches by its own weight on the table is what the patient can win back.'],
    ['Drains are not needed as a routine.', 'AAOS 2022 (moderate): no difference in results or complications.']
  ],
  glance: [
    sequence('The last third', 'Trial', 'Lavage', 'Dry', 'Tibia', 'Femur', 'Extend', 'Patella', 'Clear', 'Insert', 'Deflate', 'Close'),
    cards('Three ways to use a tourniquet', ['Timer', 'Whole case', 'Dry field. More thigh pain, longer pressure', 'warn'], ['TimerReset', 'Twice, short', 'Exposure and cement only (Scott)', 'ok'], ['Ban', 'None', 'Bad arteries, bypass graft, very short thigh', 'info']),
    dodont(['Say aloud when cement mixing starts', 'Mark the capsule before you open it', 'Bend the knee after closing the capsule'], ['Lean on the leg while cement sets', 'Leave cement behind the femur', 'Accept a wound that oozes'])
  ],
  mistakes: [
    ['Tray pushed down at the back or on one side', 'Thick cement on the other side. The tray is tilted for life.', 'Push straight down in the middle. Look at the edge all round.'],
    ['Thick cement on the posterior condyles', 'It is pushed into the back of the knee, where nobody sees it.', 'Thin film only (Scott). Then look and feel behind.'],
    ['Judging the patella with the tourniquet up', 'The cuff ties down the quadriceps. The patella looks tight, and you release for nothing.', 'Deflate first, then judge.']
  ],
  from: 'Scott ch. 2 and 13; Campbell ch. 7, pp. 435, 453–454 and 468; Insall & Scott ch. 143, 144 and 150.',
  refs: ['aaos-knee-surgical-2022', 'scott-tka-3e-ch2', 'scott-tka-3e-ch13', 'campbell-2021-ch7', 'insall-6e-ch143', 'insall-6e-ch144', 'insall-6e-ch150', 'refsum-2019-cement', 'dimaria-2024-lavage', 'aahks-txa-2018'],
  verify: [
    'Tourniquet pressure: 250 mmHg is Scott’s usual value. Many units set it from the patient’s own limb occlusion pressure. That method was not in the sources we opened.',
    'Position for closing the capsule: Scott closes in extension. Campbell then bends the knee past 90 degrees to test. Your unit may close in flexion.',
    'Swedish registry figure (cementless tray 1.4 times more revision) is older data quoted in the book. AAOS 2022 found cemented and cementless equal.',
    'The dose of tranexamic acid follows Campbell. Check the total daily dose, kidney function and your local protocol. NICE NG157 limits the total to 3 g.',
    'Order of the parts: Scott cements tibia, femur, then patella. Other surgeons cement all three at the same time.'
  ],
  parts: [
    { id: 'tourniquet', title: 'Tourniquet and bleeding', refs: ['aaos-knee-surgical-2022', 'scott-tka-3e-ch2', 'campbell-2021-ch7', 'aahks-txa-2018'], blocks: [
      p('The cuff gives you a dry view. The price is thigh pain, a squeezed nerve and a muscle without oxygen. So use it with a plan, not by habit.'),
      ifthen('Cuff or no cuff?', [
        ['Normal pulses, normal thigh', 'Your choice', 'Same results with and without (AAOS 2022).'],
        ['Calcified vessels, no pulse, bypass graft', 'No cuff. Ask the vascular surgeon', 'The cuff can break a plaque or block the graft. Arterial injury is rare, and one in four of them loses the leg (Campbell).'],
        ['Short, thick thigh', 'Better without', 'It slides and works as a venous cuff: more bleeding, not less (Scott).']
      ], 'Campbell ch. 7, p. 468; Scott ch. 2; AAOS 2022.'),
      how(
        ['Antibiotic first', 'At least 10 minutes before the cuff goes up (Scott).', 'After inflation nothing reaches the knee.'],
        ['Lift the leg for 30 seconds', 'No tight rubber bandage (Scott).', 'Gravity empties the veins. A tight bandage can push clots or infected material upwards.'],
        ['Inflate to 250 mmHg', 'Up to 325 in high blood pressure or a big thigh.'],
        ['Use it twice', 'Up to 5 minutes for exposure. About 15 minutes for cementing (Scott).'],
        ['Let it down before you close', 'Find bleeders: lateral genicular, middle genicular, behind the knee.', 'Under the cuff you cannot see what will bleed tonight.']
      ),
      table('Tranexamic acid', ['Way', 'Dose', 'When'], [
        ['Vein', '10 to 15 mg/kg, or 1 g', '20 minutes before the cuff. Again 15 minutes before release'],
        ['Into the joint', '1.5 to 3 g in 100 mL saline', 'Leave for 5 minutes at the end']
      ], 'Campbell ch. 7, p. 435.'),
      fig('insall-85-1', 'A thigh is a cone, not a pipe. A straight cuff (green) presses hard at one edge. A curved cuff (blue) spreads the pressure, so less of it is needed.', INSALL('85.1', '1064')),
      rec('AAOS 2022', 'Tourniquet use shows no difference in short-term outcomes.', 'aaos-knee-surgical-2022', 'Strong')
    ], more: [
      facts(
        ['After 90 minutes, peroneal nerve palsy becomes more likely.', 'The nerve suffers from pressure and from lack of blood.'],
        ['Bipolar or plain cautery, spinal anaesthesia and controlled blood pressure also help.', 'Less bleeding means drier bone for the cement.']
      ),
      link('/topic/ot-setup-guide', 'Position and paint', 'Where the cuff goes and why paint must not run under it')
    ] },
    { id: 'cement', title: 'Cement, step by step', refs: ['scott-tka-3e-ch2', 'campbell-2021-ch7', 'insall-6e-ch150', 'refsum-2019-cement', 'dimaria-2024-lavage'], blocks: [
      how(
        ['Final check with trials', 'Gaps, tracking, tray rotation. Mark the front of the tibia.', 'After this point nothing can be changed.'],
        ['Drill the hard bone', '2 mm drill, 3 to 4 mm deep, in the white, hard areas.', 'Cement cannot enter hard bone. The worn side of a varus knee needs it most.'],
        ['Plug the femoral canal', 'With bone from the cuts.', 'It lowers blood loss by 20 to 25% (Campbell).'],
        ['Pulse lavage, then dry', 'Sponges, and suction in a pin hole of the tibia.', 'The suction pulls blood down and cement in.'],
        ['New gloves', 'Before anybody touches metal or cement.', 'Fat on the metal weakens the bond.'],
        ['Tibia', 'Cement on bone and on the tray. Press with the finger or gun. Tray straight down.', 'Cement on both surfaces gives the best depth.'],
        ['Clear round the tray', 'Back edge first.'],
        ['Femur', 'Cement on the cut bone. A thin film on the posterior condyles.', 'What is pushed out in front you can reach. What is pushed out behind you cannot.'],
        ['Trial insert, straight leg', 'Full extension, no side push. A knee that was in varus: gentle valgus (Scott).'],
        ['Bend once to 30 to 45 degrees', 'Remove cement. Then straight again until hard.', 'Early, while it is still soft. Later the movement breaks the lock.'],
        ['Patella', 'Clamp on.'],
        ['Look behind, then the real insert', 'Mirror or finger. Rinse.', 'One loose crumb scratches the plastic for years.']
      ),
      quickFig('insall-150-71-cement-quality', 'B, good and even. C, too much cement, and the tray sits in varus.', INSALL('150.71', '1697')),
      otTips('Scott ch. 2; Campbell ch. 7, p. 454; Refsum 2019.',
        ['Insert thick enough', 'A loose trial lets the knee fall into hyperextension, and the front of the tray lifts.'],
        ['Slow team? Mix twice', 'One batch for the tibia, one for femur and patella.'],
        ['Apply early', 'About 2 to 3 minutes, in the soft dough phase.'],
        ['No spatula', 'Gun or finger packing goes deeper.']
      ),
      warn('The lateral genicular vessels and the back capsule are the usual bleeders. Look once more after the cuff is down.')
    ], more: [
      table('How deep is right?', ['Source', 'Depth'], [
        ['Campbell', '2 to 5 mm'], ['Insall & Scott', '3 to 4 mm'], ['Refsum 2019', '3 to 5 mm. Under 1.5 mm is poor']
      ]),
      link('/topic/cementing-guide', 'Cementing, complete', 'Science, clock, antibiotic cement, cement reaction'),
      link('/topic/tka-patella-final-checks', 'Final checks before cement', 'Patella and tracking')
    ] },
    { id: 'fixation', title: 'Cemented or cementless?', refs: ['insall-6e-ch143', 'insall-6e-ch144', 'aaos-knee-surgical-2022', 'campbell-2021-ch7'], blocks: [
      table('Side by side', ['', 'Cemented', 'Cementless'], [
        ['How it holds', 'At once, by locking', 'Press-fit first, then bone grows in'],
        ['Needs', 'Dry, open bone', 'Perfect cuts and strong bone'],
        ['Forgives', 'Small gaps', 'Nothing: a gap over 0.5 mm fills with scar'],
        ['Time', '15 to 20 minutes more', 'Shorter'],
        ['Long results', '94 to 96% at 10 years, even under 55', 'New porous metals look equal so far'],
        ['Worry', 'Cement ages, third body wear', 'Tray that never grows in']
      ], 'Insall & Scott ch. 143 and 144.'),
      rec('AAOS 2022', 'Cemented and cementless fixation show similar function and complication rates.', 'aaos-knee-surgical-2022', 'Moderate'),
      quickFig('insall-144-8-cementless-tray', 'Cementless tray: porous surface, with pegs that stop it from rocking.', INSALL('144.8', '1583')),
      ifthen('Who gets what?', [
        ['Weak or soft bone, inflammatory arthritis', 'Cement', 'The bone cannot hold a press-fit.'],
        ['Young, heavy, strong bone', 'Both possible', 'The idea is a living bond that does not age.'],
        ['Cuts not perfect', 'Cement', 'It fills small gaps.']
      ], 'Insall & Scott ch. 143 and 144; the short wording is ours.')
    ], more: [
      fig('insall-143-1-cemented-22-years', 'Cemented knee, 22 years later.', INSALL('143.1', '1573')),
      fig('insall-143-2-ingrowth-failure', 'Failure of ingrowth under a cementless tray.', INSALL('143.2', '1575')),
      fig('insall-144-7-cementless-femur', 'Cementless femoral component.', INSALL('144.7', '1582'))
    ] },
    { id: 'close', title: 'Close dry, test, dress', refs: ['scott-tka-3e-ch2', 'scott-tka-3e-ch13', 'campbell-2021-ch7', 'aaos-knee-surgical-2022'], blocks: [
      how(
        ['Cuff down, stop the bleeding', 'Then wash.'],
        ['Match the marks', 'Lines drawn at the upper pole before opening come together again.', 'Closing one step too high or low pulls the patella down or up, and tightens the bend.'],
        ['Close the capsule', 'Interrupted strong sutures, knee straight (Scott).', 'If one breaks, the others still hold.'],
        ['Bend it', 'Past 90 degrees. No suture may break, and the patella must stay central (Campbell).'],
        ['Gravity test', 'Lift the thigh. Let the shin fall. Write down the angle.', 'This is the best guess of the final bend (Scott).'],
        ['Fat, then skin', 'Knee bent about 40 degrees (Campbell). Press for 5 minutes on oozing skin (Scott).', 'The edges meet without a step.'],
        ['Before leaving', 'Pulse, foot colour, dressing not tight.']
      ),
      quickFig('scott-2-40-flexion-against-gravity', 'Gravity test after closure.', SCOTT('2.40')),
      ifthen('The wound is wet', [
        ['Much blood in the drain in the first hours', 'Bend for 30 minutes, or clamp for 30 minutes', 'Pressure inside the knee stops small vessels (Scott).'],
        ['Still leaking on the ward', 'Stop bending. Reseal. Wait until dry for 24 hours', 'Every bend opens the leak again.'],
        ['Still leaking after that', 'Back to theatre: wash and close again', 'Do not start tablets and wait. They only hide an infection.'],
        ['Tense, painful haematoma, skin at risk or nerve signs', 'Evacuate it', 'Otherwise a haematoma may be left alone (Scott).']
      ], 'Scott ch. 13.'),
      rec('AAOS 2022', 'Drains make no difference to outcomes or complications.', 'aaos-knee-surgical-2022', 'Moderate')
    ], more: [
      facts(
        ['Check the wound at 48 hours.', 'Scott’s routine. Early trouble shows by then.'],
        ['No knee is finished before the foot has been checked.', 'Pulse, and lifting the big toe, as soon as the block allows.']
      ),
      link('/checklists/tkr-theatre', 'Tick-off list: TKR before closing'),
      pearl('A good closure takes ten minutes. A second operation for a leaking wound takes a year of worry.')
    ] }
  ]
});
