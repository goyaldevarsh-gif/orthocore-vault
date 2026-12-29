import { CAMPBELL_FIG as CAMPBELL, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, quickFig, remember, sequence, table, warn } from './kit';

export const stiffnessExtensor = pack({
  id: 'stiffness-extensor-guide', title: 'Stiff Knee and Extensor Problems', place: 'complications', updated: '2026-12-23',
  summary: 'The knee that does not bend, and the patella or tendon that fails: when to push, when to wait and when to operate',
  aliases: ['arthrofibrosis', 'manipulation under anaesthesia', 'MUA', 'stiff knee after TKR', 'patellar clunk', 'patellar maltracking', 'patellar fracture', 'quadriceps tendon rupture', 'patellar tendon rupture', 'extensor lag', 'extensor mechanism allograft', 'mesh reconstruction', 'patella baja', 'lateral release', 'heterotopic ossification'],
  badges: ['Insall & Scott', 'Campbell'],
  basis: 'Insall & Scott 6th ed. ch. 169 and 171 · Campbell (2021) ch. 7',
  tagline: 'Stiff: find why, then push early. Cannot lift: protect first.',
  stats: [
    ['6 weeks', 'Decide now if the knee is stiff', 'warn', 'The wound has healed, and scar is still soft. This is the usual time for manipulation.'],
    ['67 to 117', 'degrees of bend after manipulation', 'ok', 'Average of one series of 1,188 knees. Early ones did better.'],
    ['1 to 17%', 'of knees get stiff', 'info', 'The range is wide because “stiff” is not defined in the same way.'],
    ['0.1 to 0.5%', 'lose the extensor tendon', 'danger', 'Rare, but the worst problem to repair.']
  ],
  look: [['How far did it bend before surgery?', 'This is the best guide to the bend after it.'], 'Can the patient lift the straight leg?', 'Warm, red, painful at rest: infection?'],
  act: [['The books name the 6-week time for a stiff knee, not one fixed angle. The 90 degrees here is a working line.', 'After about 3 months scar is hard and gains are smaller.'], ['Cannot lift the leg: splint straight, X-ray, look at the tendons.', 'Bending tears the last fibres.']],
  flags: [['Stiff and painful at rest.', 'Infection until shown otherwise.'], ['Sudden pop during physiotherapy.', 'Tendon or patella has torn.']],
  numbers: ['Patellar fracture: under 1%.', 'Clunk happens at 30 to 45 degrees when the knee straightens.'],
  key: [
    ['A stiff knee has a reason. Scar is what remains when you have ruled out the rest.', 'Infection, size, rotation, hip and spine come first.'],
    ['Pain control is part of the treatment.', 'A knee that hurts is not moved. A knee that is not moved gets stiff.'],
    ['Patella tilts? Look at rotation of femur and tray.', 'The patella only shows the mistake that lies below it.'],
    ['Broken patella with a leg that lifts: no operation.', 'Results of fixation are poor. Bone is thin and has little blood.']
  ],
  glance: [
    sequence('Stiff knee', 'Infection?', 'Position?', 'Hip and spine?', 'Pain and physio', '6 weeks: MUA', 'Scope', 'Revise'),
    cards('Which one is it?', ['Lock', 'Stiff', 'Does not bend or straighten', 'warn'], ['Shuffle', 'Tracks badly', 'Tilts, slides out', 'warn'], ['Zap', 'Clunk', 'Catches at 30 to 45', 'info'], ['Bone', 'Patella broken', 'Lifts or not?', 'danger'], ['Scissors', 'Tendon torn', 'Cannot lift', 'danger']),
    dodont(['Tell the patient the likely bend before surgery', 'Push early and gently', 'CT for rotation when the patella slides'], ['Manipulate a knee with a leaking wound', 'Force with a long lever', 'Fix a patella that still lifts the leg'])
  ],
  mistakes: [
    ['Wait 6 months: “physio will do it”', 'Scar is hard. Manipulation does little.', 'See the knee at 6 weeks and decide.'],
    ['Big push at the ankle', 'Femur or tendon breaks.', 'Hands near the knee, slow, hip bent to 90.'],
    ['Lateral release for a component that is turned in', 'The patella slides out again.', 'CT first. Correct the rotation.']
  ],
  from: 'Insall & Scott ch. 169, pp. 1869–1882, ch. 171, p. 1898; Campbell ch. 7, pp. 465–468.',
  refs: ['insall-6e-ch169', 'insall-6e-ch171', 'campbell-2021-ch7', 'insall-6e-ch13'],
  verify: [
    'Mesh result (9 of 13 patients, lag 10 degrees or less, 3 grafts failed) matched to the abstract of Browne and Hanssen 2011; the full paper was not read. Case series only.',
    'Under 90 degrees at 6 weeks as a limit is common practice. The books name the 6-week time, not one fixed angle.',
    'Late manipulation (after 90 days) still helped in one series. The gain was smaller.',
    'A hip that is stiff from new bone (heterotopic ossification) has its own topic. Only a short note is here.',
    'Physiotherapy times after tendon repair differ between surgeons.'
  ],
  parts: [
    { id: 'why', title: 'Why is it stiff?', refs: ['insall-6e-ch169', 'insall-6e-ch171'], blocks: [
      p('Do not start with “scar”. Go through three circles: the patient, the operation, and what happened later.'),
      table('Three circles', ['Patient', 'Operation', 'After'], [
        ['Stiff before surgery (most important)', 'Femur too big', 'Infection'],
        ['Earlier knee operations', 'Patella too thick', 'Pain not controlled'],
        ['Inflammatory joint disease', 'Femur or tray turned in', 'No movement for weeks'],
        ['Diabetes, high BMI, depression', 'A gap too tight, tight PCL', 'Wound problem'],
        ['Stiff hip on the same side', 'Joint line moved up', 'Scar (arthrofibrosis)']
      ], 'Insall & Scott ch. 169, p. 1869, and ch. 171, p. 1898.'),
      ifthen('It does not…', [
        ['Bend', 'Flexion gap, patella, size of the femur', 'Something is too thick at the back or the front.'],
        ['Straighten', 'Extension gap, back osteophytes, hamstrings', 'Manipulation helps less here.'],
        ['Do both', 'Insert too thick, or infection, or scar', 'Both gaps are full.']
      ]),
      facts(['One stiff knee: the other one may do the same.', 'After the second side 27% needed manipulation, against 8% in others. Final bend was good.'])
    ] },
    { id: 'mua', title: 'Manipulation, step by step', refs: ['insall-6e-ch169'], blocks: [
      p('This is a gentle act. You hear and feel soft scar giving way. A crack is a fracture.'),
      how(
        ['Be sure', 'CRP normal, wound closed, X-ray good, no fracture, no notch.', 'A notched femur breaks here.'],
        ['Full relaxation', 'General or spinal anaesthesia. A block or catheter for the days after.'],
        ['Hip to 90 degrees', 'Let the weight of the leg bend the knee.'],
        ['Hands close to the knee', 'On the upper tibia. Slow, even pressure.', 'A long lever at the ankle makes a big force without feeling.'],
        ['Stop at a firm end', 'Move the patella from side to side too.'],
        ['Write down and take a photo', 'The patient must see the bend. It helps.'],
        ['Same day physiotherapy', 'What you gained is lost in days without it.']
      ),
      table('Next steps if it is not enough', ['When', 'What', 'Gives'], [
        ['Up to about 3 months', 'Manipulation', 'Around 40 to 50 degrees'],
        ['3 to 6 months', 'Arthroscopic release, then manipulation', 'About 30 degrees'],
        ['Later, wrong size or rotation', 'Revision of both parts', 'Modest gain'],
        ['Later, good position', 'Open release', 'Not sure. Results differ']
      ], 'Insall & Scott ch. 169, pp. 1869–1870, and ch. 171, p. 1898.'),
      warn('Only a thinner insert and scar removal: poor results in the Mayo series.')
    ] },
    { id: 'patella', title: 'Patella: tilt, clunk, fracture', refs: ['campbell-2021-ch7', 'insall-6e-ch169'], blocks: [
      quickFig('campbell-7-74', 'Tangent view: the patella slides to the lateral side.', CAMPBELL('7.74', '465')),
      ifthen('Patella problem', [
        ['Tilts or slides out', 'CT for rotation. Turned in: revise. Position good: lateral release and tighten the medial side', 'Moving the tubercle is the last choice. It may not heal.'],
        ['Clunk at 30 to 45 degrees', 'Arthroscopy: shave the lump', 'If it comes back or the button is badly placed: open.'],
        ['Fracture, leg lifts, button fixed (type I)', 'Straight splint 6 weeks', 'Heals well enough, often by fibre.'],
        ['Fracture, cannot lift (type II)', 'Repair the extensor. Wires or part removal', 'Many complications. Tell the patient.'],
        ['Fracture, button loose (type III)', 'Take the button out, no new one now', 'A new button stops the bone from healing.']
      ], 'Campbell ch. 7, pp. 465–467; Insall & Scott ch. 169, pp. 1880–1882.'),
      fig('insall-169-28', 'Clunk: the lump falls into the box when the knee bends. It jumps out when the knee straightens.', INSALL('169.28', '1881')),
      fig('campbell-7-76', 'A, whole patella. B, six weeks later: broken and pulled apart.', CAMPBELL('7.76', '466'))
    ], more: [
      fig('insall-169-24', 'Tray turned far in: the patella is out of its groove.', INSALL('169.24', '1879')),
      facts(
        ['What breaks a patella?', 'Too much bone cut, lateral release (less blood), bad tracking, raised joint line, heat of cement, a fall.'],
        ['Clunk was up to 21% in the first PS design. With a longer groove it almost went away.', 'The tendon no longer falls into the box.'],
        ['Cut the synovium at the lower quadriceps in a PS knee.', 'Insall did this to prevent the lump.'])
    ] },
    { id: 'tendon', title: 'Tendon torn: cannot lift the leg', refs: ['campbell-2021-ch7'], blocks: [
      p('Direct stitches alone fail often. The tissue is thin and has little blood. Add strong tissue and keep the leg straight.'),
      table('Which tendon?', ['', 'Quadriceps', 'Patellar tendon'], [
        ['Gap felt', 'Above the patella', 'Below the patella'],
        ['Patella sits', 'Low', 'High'],
        ['After', 'Lateral release, fall', 'Stiff knee, manipulation, exposure'],
        ['Part torn', 'Splint, no operation', 'Splint if it still lifts'],
        ['Fully torn', 'Repair. Expect weakness', 'Repair plus graft']
      ], 'Campbell ch. 7, p. 467. First three rows: anatomy.'),
      quickFig('campbell-7-79', 'Semitendinosus used to rebuild the patellar tendon.', CAMPBELL('7.79', '467')),
      ifthen('Late or failed repair', [
        ['Good patella', 'Hamstring graft and a wire that protects it'],
        ['Poor tissue, small budget', 'Polypropylene mesh, cemented into the tibia', '9 of 13 patients had a lag of 10 degrees or less (Browne and Hanssen 2011).'],
        ['No patella or no tendon', 'Donor extensor mechanism, or muscle flap', 'Fix the graft tight with the knee fully straight. If loose, the lag stays.']
      ], 'Campbell ch. 7, pp. 467–468.'),
      otTips('Campbell ch. 7; Scott ch. 13.', ['Tension in full extension', 'It always stretches later.'], ['Splint straight for 6 weeks or more', 'Do not test the bend to please the patient.'])
    ] },
    { id: 'rehab', title: 'Prevent it', refs: ['insall-6e-ch169'], blocks: [
      p('Most stiff knees can be seen coming. Tell the patient before surgery what bend to expect, and give targets.'),
      facts(
        ['Best chance: move on the day of surgery.', 'Swelling and fear grow every day in bed.'],
        ['Bend and straighten. Both.', 'A knee that stays 10 degrees bent tires the thigh at every step.'],
        ['No pillow under the knee.', 'Comfortable now, bent later.'],
        ['CPM machine: no lasting gain.', 'It can be used, but it does not replace exercise.']
      ),
      remember(['90 BY 6', '90 degrees by 6 weeks. If not, call the surgeon.']),
      link('/topic/tka-patella-final-checks', 'Patella and final checks'),
      link('/topic/tkr-troubleshooting-guide', 'Tendon comes off in theatre')
    ] }
  ]
});
