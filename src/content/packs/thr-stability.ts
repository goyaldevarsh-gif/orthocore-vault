import { CAMPBELL_HIP_FIG as CAMPBELL, HKB_FIG as HKB } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const thrStability = pack({
  id: 'thr-stability-guide', title: 'THR Stability: Test It Before You Close', place: 'hipSurgery', updated: '2026-12-23',
  summary: 'Why a new hip comes out, how cup and stem add up, the three trial tests, the Ranawat sign, and what to change when it is not stable',
  aliases: ['jumping distance', 'cerebral palsy hip replacement', 'Parkinson hip replacement', 'neurological disease THR', 'stability THR', 'combined anteversion', 'Ranawat sign', 'coplanar test', 'trial reduction', 'position of sleep', 'shuck test', 'impingement', 'jump distance', 'head size', 'dislocation prevention', 'femur first', 'hip precautions', 'range of motion test', 'spinopelvic', 'stiff spine THR', 'intraoperative stability hip'],
  badges: ['Campbell', 'Ranawat', 'Lewinnek 1978', 'Blumenfeld 2017'],
  basis: 'Campbell ch. 3, pp. 185–186, 204–206, 216–217 and 259–263 · Blumenfeld 2017 (Ranawat’s sign) · Lewinnek 1978',
  tagline: 'A hip comes out for four reasons: wrong angle, something hits, too loose, or no muscle. Check all four on the table.',
  stats: [
    ['About 35°', 'Cup and stem anteversion together', 'op', '25 to 50 degrees is accepted. If the stem gives little, the cup must give more. One alone tells you nothing.'],
    ['90° + 45°', 'Bend to 90, turn in 45: it must stay', 'info', 'This is sitting on a low chair and leaning over. It tests the back.'],
    ['40°', 'Straight leg, turned out 40: it must stay', 'info', 'This is a step backwards. It tests the front.'],
    ['About 3%', 'Of first hips dislocate (older data)', 'warn', 'Repair of the capsule and larger heads have brought it down. After revision it is about 9%.']
  ],
  look: ['Does the neck hit the liner, or bone hit bone?', 'Does the head lift off before it comes out?'],
  act: [
    ['Do three tests with the trials in, every time.', 'Anterior, posterior and position of sleep. It takes one minute.'],
    ['Do the Ranawat sign to check the sum of cup and stem.', 'It costs nothing and needs no machine.'],
    ['Take away what hits before you change the implant.', 'A bone spur is the simplest cause and the one most often left behind.']
  ],
  flags: [
    ['It comes out in flexion at 60 degrees: do not close.', 'It will not become stable on the ward. Look at the cup first.'],
    ['Fused or stiff spine: plan a different angle before the operation.', 'The pelvis cannot tilt posteriorly in sitting, so the cup does not open. These patients dislocate twice as often.']
  ],
  numbers: ['36 mm heads and larger: 0.05% dislocation in one large series.', 'Above 38 mm the head gives no more movement: then bone hits bone.'],
  key: [
    ['Bigger head, two gifts.', 'It turns further before the neck hits, and it must climb higher before it is out.'],
    ['Skirted head takes both gifts back.', 'The neck becomes thicker.'],
    ['Offset is stability.', 'It keeps the trochanter away from the pelvis and the muscles tight.'],
    ['A raised liner helps in one direction and hurts in the other.', 'It covers the head posteriorly, but the neck can hit it in extension.'],
    ['A constrained liner is not a repair for a bad cup.', 'The force goes into the cup and pulls it out of the bone.'],
    ['Most dislocations happen in the first three months.', 'Muscle is weak and the capsule has not healed.']
  ],
  glance: [
    cards('Four reasons', ['RotateCw', 'Wrong angle', 'Cup or stem', 'danger'], ['Zap', 'Something hits', 'Osteophyte, neck, skirt', 'warn'], ['MoveHorizontal', 'Too loose', 'Offset, length, capsule', 'warn'], ['Activity', 'No muscle', 'Abductors, trochanter, nerve disease', 'info']),
    sequence('Trial tests', 'Reduce gently', 'Straight + out 40°', 'Bend 90° + in 45°', 'Bend 40° + across + push', 'Pull', 'Ranawat sign', 'Length'),
    dodont(['Test with the final head size', 'Remove anterior osteophytes', 'Repair the capsule'], ['Accept it because it is late', 'Use length to hide a bad cup', 'Trust the safe zone alone'])
  ],
  mistakes: [
    ['Looking only at the cup', 'Cup is fine, stem is turned back, the hip comes out.', 'Check the sum: combined anteversion.'],
    ['Constrained liner for a badly placed cup', 'Liner breaks, or the whole cup comes loose.', 'Change the cup.'],
    ['Not testing extension after a posterior approach', 'It dislocates anteriorly at the first long step.', 'Test the front as well.']
  ],
  from: 'Campbell ch. 3, pp. 185–186, 204–206, 216–217, 259–263; Blumenfeld 2017; Lewinnek 1978; Stefl 2017.',
  refs: ['campbell-2021-ch3', 'blumenfeld-2017-ranawat', 'lewinnek-1978', 'stefl-2017', 'neuro-tha-2023', 'pd-tha-2020'],
  verify: [
    'Ranawat’s sign is described from Blumenfeld 2017, read through a web tool. It gives only the sum of cup and stem. Accuracy against CT is not given in that paper.',
    'Three trial tests and their angles: Campbell, p. 216. Other schools use other angles.',
    'Dislocation about 3% is a historical number. Modern series with repair and larger heads are lower.',
    'Hip precautions: Campbell cites a review of three trials that could not recommend for or against them. Follow your unit.'
  ],
  parts: [
    { id: 'sum', title: 'Cup and stem add up', blocks: [
      p('Think of a door and a door frame. If the door opens less, the frame must be wider. The cup is the frame and the stem is the door.'),
      table('The sum', ['Stem', 'Cup', 'Together'], [
        ['5 to 15 degrees', '15 to 25 degrees', 'About 35'],
        ['0, or slightly back', 'Needs more', 'Watch the front edge'],
        ['25 or more (dysplasia)', 'Needs less', 'Or a modular stem'],
        ['Accepted range', '', '25 to 50']
      ], 'Campbell ch. 3, pp. 211 and 261. The middle rows show how to use the sum.'),
      how(
        ['Ranawat’s sign: leg straight', 'Hip in extension, pelvis steady on the side.', 'Bending the hip changes the angle.'],
        ['Turn the leg in by 45 degrees', 'Use the shin as the pointer.', 'If cup and stem add up to 45, the neck now stands square in the cup.'],
        ['Look at the head and the cup', 'Base of the head parallel to the face of the liner?', 'Parallel at 45 means a sum of 45. Parallel earlier means the sum is smaller.'],
        ['Remember its limit', 'It gives the sum, not each part.', 'Two mistakes can cancel each other out in this test.']
      ),
      fig('camp-hip-3-114-version-114', 'Read the stem: compare the neck with the shin, knee at 90 degrees.', CAMPBELL('3.114', '261')),
      pearl('Femur first: broach first, read its version, then place the cup to fit. This is how Dorr used the idea. The stem has little freedom in a cementless femur, the cup has more.')
    ] },
    { id: 'tests', title: 'Three tests on the table', blocks: [
      table('Test, meaning, answer', ['Test', 'Real life', 'If it comes out'], [
        ['Straight, turned out 40°', 'Long step, turning in bed', 'Dislocates anteriorly: too much anteversion, or a spur behind'],
        ['Bent 90°, turned in 45°', 'Low chair, picking something up', 'Dislocates posteriorly: too little anteversion, or a spur in front'],
        ['Bent 40°, leg across, push', 'Sleeping on the side', 'Loose, or low offset'],
        ['Pull on the leg', 'Muscle tension', 'More than a few millimetres: more offset or more length'],
        ['Straighten fully', 'Standing', 'Stays bent: too long, or a tight front capsule']
      ], 'Campbell ch. 3, pp. 216–217.'),
      facts(
        ['Watch how it comes out, not only if.', 'Does the neck lever on the liner? Does the trochanter hit the pelvis? You see the cause while it happens.'],
        ['Put a finger anteriorly and one posteriorly while the assistant moves the leg.', 'You can feel the bone that hits before you see it.']
      ),
      quickFig('camp-hip-3-13-rom', 'A, wide free movement with a normal neck. B, the same hip with a skirted head: much less.', CAMPBELL('3.13', '186')),
      fig('hkb-tha-motion-overlap', 'Picture the free movement of the natural hip (red) and of the implant (orange) as two ovals. The hip can only move where they overlap. Left: the ovals do not match, so movement is limited to the overlap. Right: a badly placed cup shifts the implant oval, so the neck hits the rim before the natural hip has finished its movement.', HKB('https://hipandkneebook.com/tha-complications/2017/3/13/instability', 'THA complications, Instability')),
      link('/topic/hip-biomechanics-guide', 'Head size and jump distance'),
    ] },
    { id: 'change', title: 'Not stable: what do I change?', blocks: [
      ifthen('From simple to big', [
        ['Bone or cement hits', 'Take it off', 'Costs nothing.'],
        ['Neck hits a raised liner', 'Turn the liner, or take a flat one', 'The help has become the problem.'],
        ['Small head', 'Biggest head that leaves about 5 mm of plastic', 'More movement, more jump.'],
        ['Comes out early in one direction', 'Change the cup. If it is right, change the stem version', 'A wrong angle cannot be hidden.'],
        ['All correct, but no abductors', 'Dual mobility. Constrained as the last choice', 'No muscle, no tension.']
      ], 'Campbell ch. 3, pp. 216–217 and 259–263. The order is our summary.'),
      link('/topic/thr-offset-length-guide', 'Loose, with the length right or short', 'Offset or neck: which one to change'),
      otTips('Campbell ch. 3. The last tip is ours.',
        ['Pull the front retractor less', 'Strong pull tips the patient forward, and the cup ends up turned back.'],
        ['Trial again after the final stem', 'A cementless stem may sit a few millimetres higher or lower than the broach.'],
        ['Check the liner edge', 'Tissue between head and liner feels like tightness.'],
        ['Say it aloud', 'Anterior stable, posterior stable, sleep stable, length equal. Then close.']),
      link('/topic/thr-approaches-guide', 'Repair of the back capsule'),
    ] },
    { id: 'risk', title: 'Who dislocates? Plan for it', blocks: [
      table('High risk', ['Patient', 'Hip', 'You'], [
        ['Dementia, Parkinson, alcohol', 'Neck fracture, dysplasia', 'Cup angle'],
        ['Stiff or fused lower spine', 'Earlier hip surgery, revision', 'No capsule repair'],
        ['Woman, high age', 'Weak abductors, loose trochanter', 'Small head, low offset']
      ], 'Campbell ch. 3, p. 259.'),
      facts(['Neurological disease: cerebral palsy 10.6% dislocated, Parkinson 1.6 to 8.3%, polio 5.1%.', 'A review of 36,251 hips in 45 studies. Pain and function still improved, so the diagnosis alone is not a no. No single cup type was proven best (O’Driscoll 2023; Fontalis 2020).']),
      warn('Fused spine: twice as many early dislocations and more than three times as many revisions (Campbell). Ask about spine surgery in every THR clinic.'),
      facts(
        ['Dual mobility is a good plan for high risk.', 'Dislocation was about 0.9% in first hips. The inner head can come out of the plastic ball, which is rare but always needs surgery.'],
        ['Precautions after surgery: the evidence is poor.', 'Teach the risky movement for your approach. Posterior: bent, across and turned in. Anterior: straight and turned out.']
      ),
      remember(['SIT, STEP, SLEEP', 'Three positions, three tests.'], ['SUM, not single', 'Cup plus stem.'], ['SPUR first', 'Remove bone before you change metal.']),
      link('/topic/thr-spinopelvic-guide', 'Hip and spine', 'Which cup angle for which spine'),
      link('/topic/instability-dislocation-guide', 'It has dislocated', 'Reduction and treatment'),
      link('/topic/thr-cup-guide', 'Cup position')
    ] }
  ]
});
