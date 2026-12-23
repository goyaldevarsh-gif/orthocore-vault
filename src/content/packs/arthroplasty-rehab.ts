import { CAMPBELL_HIP_FIG as HIP, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const arthroplastyRehab = pack({
  id: 'arthroplasty-rehab-guide', title: 'Rehab After TKR and THR', place: 'perioperative', updated: '2026-12-23',
  summary: 'Week by week: what to train, how far to bend, when to drop the stick, drive, work and play, and when slow progress is an alarm',
  aliases: ['rehabilitation', 'physiotherapy', 'exercises after TKR', 'exercises after THR', 'CPM', 'continuous passive motion', 'cryotherapy', 'ice', 'hip precautions', 'abduction pillow', 'driving after TKR', 'driving after THR', 'return to sport', 'weight bearing', 'NMES', 'quadriceps', 'stairs after TKR', 'walker', 'sex after THR', 'rehab protocol', 'range of motion after TKR'],
  badges: ['APTA guideline 2020', 'Campbell', 'Scott', 'ERAS Society 2020'],
  basis: 'APTA guideline for TKR (Phys Ther 2020) · Campbell (2021) ch. 3, pp. 321–323, and ch. 7 · Scott ch. 2 and 14 · Insall & Scott 6th ed. ch. 186–187 · Crompton 2020 · MacKenzie 2019',
  tagline: 'Knee: win the movement early. Hip: win the strength slowly. Both: walk today.',
  stats: [
    ['24 hours', 'First session within this time', 'ok', 'APTA. Best on the day of surgery. It lowers fear, clots and stiffness.'],
    ['0 to 90°', 'Knee goal in the first weeks', 'op', 'Straight first. Then bend. 90 degrees is enough for most stairs.'],
    ['1 year', 'Hip muscles may still be weak', 'warn', 'Gait studies found weak abductors after a year (Campbell). So “no pain” does not mean “finished”.'],
    ['No CPM', 'The machine is not routine any more', 'danger', 'APTA advises against it. In the trials the gain was gone after some weeks.']
  ],
  look: ['Can the patient lift the straight leg?', 'Does the knee go fully straight?', 'Wound dry? Calf soft?'],
  act: [
    ['Give pain tablets 30 to 60 minutes before the session.', 'A patient in pain guards. Guarding makes the knee stiff.'],
    ['Teach before surgery.', 'After it the patient is tired, and forgets.']
  ],
  flags: [
    ['Knee under 90 degrees at 6 weeks: act now.', 'Manipulation works best early. Later the scar is hard.'],
    ['Hip suddenly short, turned and painful: dislocated. Film first.', 'Do not let anybody “exercise it back”.']
  ],
  numbers: ['Walk flat 70°, stairs up 90°, down 100°, low chair 105° (Scott).', 'Drive: 2 to 4 weeks after THR, 4 weeks after a right TKR.'],
  key: [
    ['Never a pillow below the knee.', 'It feels good and makes a bent knee for life. Put it below the ankle.'],
    ['No straight leg raise in the first weeks after a THR.', 'It hurts in the groin and twists the stem (Campbell). After a TKR the same exercise is excellent.'],
    ['Hard training is allowed.', 'APTA: go on to high-intensity strength work early after a TKR.'],
    ['Strict hip rules are no longer for everybody.', '6900 patients with a posterior approach: 2.2% dislocations with rules, 2.0% without.'],
    ['Stick in the opposite hand.', 'It works with a long lever and takes load off the operated hip.']
  ],
  glance: [
    cards('Two joints, two jobs', ['Footprints', 'TKR', 'Straight, bend, quadriceps', 'info'], ['PersonStanding', 'THR', 'Abductors, gait, safe positions', 'op']),
    sequence('The road', 'Stand', 'Walk to the toilet', 'Stairs', 'Home', 'Stick', 'No stick', 'Work', 'Sport'),
    dodont(['Little and often, every hour', 'Ice, leg up, then exercise'], ['Pillow below the knee', 'Running and jumping'])
  ],
  mistakes: [
    ['Looking only at the bend', 'A knee that bends 120 but stays 10 degrees bent limps and hurts in front.', 'First straight. Heel on a roll, several times a day.'],
    ['Same sheet for THR and TKR', 'Straight leg raises for a new hip, no abductor work.', 'Two sheets.'],
    ['Letting go of the stick too early', 'The patient limps, and the limp becomes a habit.', 'Stick until pain and limp are gone.']
  ],
  from: 'Jette 2020 (APTA); Campbell ch. 3, pp. 321–323, ch. 7; Scott ch. 2 and 14; Insall & Scott ch. 186–187 (pp. 2014–2020); Crompton 2020; MacKenzie 2019; Bull 2024.',
  refs: ['apta-tka-2020', 'campbell-2021-ch3', 'campbell-2021-ch7', 'scott-tka-3e-ch2', 'scott-tka-3e-ch14', 'insall-6e-ch186', 'insall-6e-ch187', 'crompton-2020-precautions', 'mackenzie-2019-driving', 'bull-2024-hypertrophy', 'wainwright-2020-eras'],
  verify: [
    'Tablets 30 to 60 minutes before the session, the weekly targets and the test for the thigh are our own practical advice.',
    'There is no accepted standard programme after THR (Campbell says so). The weekly table is our summary of the books, not a guideline.',
    'APTA is for the usual, uncomplicated first TKR.',
    'Hip precautions: only 2 of the 7 studies were randomised. For high-risk hips (weak muscles, revision, fused spine, dementia) most surgeons still give rules.',
    'Driving: studies give 2 to 8 weeks. No law gives a number. Insurance and your surgeon decide.',
    'Weight on a cementless hip: full weight did not harm in the review quoted by Campbell. Follow the surgeon when bone was grafted, broken or cut.'
  ],
  parts: [
    { id: 'knee', title: 'Knee: week by week', refs: ['apta-tka-2020', 'scott-tka-3e-ch2', 'scott-tka-3e-ch14', 'campbell-2021-ch7'], blocks: [
      p('A new knee is like wet cement in the first weeks. Every day that it does not move, it sets a little. After 6 weeks it is hard to change its shape.'),
      table('TKR road map', ['Time', 'Do', 'You should reach'], [
        ['Day 0–1', 'Stand, walk, ankle pumps, tighten the thigh', 'Toilet, chair'],
        ['Day 2–14', 'Heel on roll, bend at the edge of the bed, straight leg raise', 'Fully straight, about 90°, dry wound'],
        ['Week 2–6', 'Bicycle, stairs, step-ups, balance', '100° or more, one stick or none'],
        ['Week 6–12', 'Strength against load, longer walks', 'Normal stairs, work'],
        ['3–12 months', 'Keep the strength, sport', 'About 115° on average at 1 year']
      ], 'Our summary of Scott ch. 2 and 14, Campbell ch. 7 and APTA 2020.'),
      how(
        ['Heel on a roll', 'Roll below the ankle, knee free, press down for 5 seconds.', 'Gravity opens the back of the knee.'],
        ['Edge of the bed', 'Let the leg hang. The good foot pushes it back softly.', '“Drop and dangle” gave better extension and earlier discharge than CPM in one trial.'],
        ['Straight leg raise', 'Tighten, lift a hand high, hold.', 'If it does not lift, the quadriceps still sleeps. No walk without help.'],
        ['Sit to stand', 'Same weight on both feet.', 'Patients cheat to the good side for months.'],
        ['Stairs', 'Up with the good leg, down with the operated leg.', 'The good go up, the bad go down.']
      ),
      link('/topic/stiffness-extensor-guide', 'The stiff knee')
    ] },
    { id: 'hip', title: 'Hip: week by week', refs: ['campbell-2021-ch3', 'crompton-2020-precautions', 'bull-2024-hypertrophy'], blocks: [
      p('The hip moves well almost by itself. What is missing is strength: the abductors hold the pelvis level at each step. That takes months.'),
      quickFig('camp-hip-3-188-pillow', 'After a posterior approach: a triangular pillow keeps the hip apart and straight. Straps loose, away from the fibular neck, or the foot will drop.', HIP('3.188', '322')),
      table('THR road map', ['Time', 'Do', 'Remember'], [
        ['Day 0–1', 'Ankle, buttock and thigh squeezes, stand, walk', 'No straight leg raise'],
        ['Week 1–6', 'Walk more each day, abduction standing, raised toilet seat', 'Two pillows between the knees on the side'],
        ['Week 2–4', 'Drive, desk work', 'When leg control is back'],
        ['Week 6–12', 'Abductor strength, balance, step-ups', 'Stick until the limp is gone'],
        ['3–12 months', 'Load, swim, cycle, golf', 'No jogging, no racquet sports']
      ], 'Campbell ch. 3, pp. 321–323; Bull 2024.'),
      table('Positions to avoid', ['Approach', 'Dangerous move'], [
        ['Posterior', 'Deep bend, knee across the middle, foot turned in'],
        ['Anterior', 'Leg far back, foot turned out']
      ], 'Campbell ch. 3. Your own approach decides which list you teach.'),
      facts(['Strength training started one week after THR in several trials.', 'Leg press and hip abduction, a few heavy repeats, supervised. It was safe in small studies.']),
      link('/topic/instability-dislocation-guide', 'Dislocation')
    ] },
    { id: 'works', title: 'What helps, what does not', refs: ['apta-tka-2020', 'insall-6e-ch186', 'insall-6e-ch187'], blocks: [
      table('APTA for TKR', ['Yes', 'Strength', 'No'], [
        ['Balance and gait training', 'Strong', 'CPM as routine (moderate)'],
        ['Exercise before surgery', 'Moderate', ''],
        ['Ice', 'Moderate', ''],
        ['Electric stimulation of the quadriceps', 'Moderate', ''],
        ['Hard strength training', 'Moderate', ''],
        ['Knee bent 30 to 90° at rest in week 1', 'Weak', '']
      ], 'Summarised from Jette et al., Phys Ther 2020 (APTA).'),
      fig('insall-186-1', 'CPM machine. It moves the knee, but after some weeks there was no difference.', INSALL('186.1', '2015')),
      fig('insall-187-1', 'Cold cuff with ice water. Good against pain. A simple ice bag did as well in one trial.', INSALL('187.1', '2019')),
      rec('APTA 2020', 'Do not use CPM for a usual first TKR.', 'apta-tka-2020', 'Moderate'),
      rec('APTA 2020', 'Include training of balance, walking and equal movement of both legs.', 'apta-tka-2020', 'Strong'),
      warn('Ice needs a cloth, and breaks. Two patients in a report lost the skin over the patella.')
    ] },
    { id: 'life', title: 'Back to life', refs: ['scott-tka-3e-ch14', 'campbell-2021-ch3', 'mackenzie-2019-driving'], blocks: [
      table('When may I?', ['', 'TKR', 'THR'], [
        ['Walk without support', 'After about 4 weeks at home', 'When limp and pain are gone'],
        ['Shower', 'With a tight dressing, at once', 'When the wound is fine'],
        ['Bath, pool', '3 weeks, wound healed', 'When healed'],
        ['Drive', 'Left (automatic): when comfortable. Right: about 4 weeks', '2 to 4 weeks'],
        ['Desk work', 'When comfortable', '4 weeks'],
        ['Heavy work', 'Up to 3 months', 'Not advised'],
        ['Sex', 'When comfortable', 'When comfortable, lying on the back'],
        ['Fly', 'Better after 1 month', 'Ask'],
        ['Sports', 'Walk, swim, cycle, golf', 'Same. No running'],
        ['Full recovery', 'About 3 months, sometimes longer', 'Strength needs up to a year']
      ], 'Scott ch. 2 and 14; Campbell ch. 3, pp. 322–323.'),
      ifthen('Slow or worse? Think of', [
        ['Knee stiff at 6 weeks', 'Stiffness page. Manipulation at 6 to 8 weeks'],
        ['Pain at rest and at night', 'Infection first'],
        ['Limp stays after THR', 'Abductor torn, stem loose, or leg length'],
        ['Cannot lift the straight leg', 'Quadriceps or patellar tendon torn, or nerve'],
        ['Calf new and painful', 'Clot']
      ]),
      link('/topic/painful-arthroplasty-guide', 'Painful replacement'), link('/checklists/knee-followup', 'TKR follow-up'), link('/checklists/hip-followup', 'THR follow-up'),
      pearl('Ask for one goal: “What do you want to do again?” Walk to the temple, carry the grandchild. Train for that.'),
      remember(['STRAIGHT, BEND, STRONG, BRAVE', 'The order after a TKR.'])
    ] }
  ]
});
