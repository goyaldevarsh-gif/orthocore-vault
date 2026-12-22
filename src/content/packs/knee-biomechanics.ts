import { CAMPBELL_FIG as CAMPBELL, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const kneeBiomechanics = pack({
  id: 'knee-biomechanics-guide', title: 'Knee Biomechanics and Kinematics', place: 'kneeBasics', updated: '2026-12-22',
  summary: 'How the knee rolls, twists and carries load, in plain words, and what this means for an implant',
  aliases: ['kinematics', 'rollback', 'femoral rollback', 'screw-home mechanism', 'medial pivot', 'mechanical axis', 'anatomic axis', 'joint line', 'Q angle', 'patellofemoral forces', 'lever arm', 'deep flexion', 'squatting', 'cross-legged sitting', 'instant centre', 'paradoxical motion', 'constitutional varus', 'Asian knee', 'adduction moment'],
  badges: ['Campbell', 'Insall & Scott'],
  basis: 'Campbell ch. 7, pp. 413–420 · Insall & Scott 6th ed. ch. 1, 25 and 72',
  tagline: 'A door hinge only bends. A knee bends, rolls back and twists, with the medial side as its pivot.',
  stats: [
    ['2 vs 21 mm', 'Backward slide in flexion: medial vs lateral condyle', 'op', 'The medial condyle sits in a dish and is held by the MCL. The lateral condyle sits on a dome. So the knee turns around its medial side.'],
    ['67°', 'Flexion needed to walk', 'ok', 'The foot must clear the ground in the swing phase.'],
    ['93°', 'Flexion needed to rise from a chair', 'info', 'This is why 90 degrees is only just enough after a knee replacement.'],
    ['60–70%', 'Of the load goes through the medial side', 'warn', 'When you stand on one leg, the body’s weight falls medial to the knee. The medial side is squeezed, so it wears first.']
  ],
  look: ['Mechanical axis: hip centre to ankle centre. It should pass close to the centre of the knee.', 'Ask what the patient needs to do on the floor: squat, kneel, sit cross-legged.'],
  act: [
    ['Give back flexion in both ways: bend and rollback.', 'If the femur does not move back as the knee bends, the back of the tibia hits the femur early, and flexion stops.'],
    ['Restore the joint line and the posterior condyles.', 'The ligaments are set for one centre of rotation. Move the joint line, and they become too tight or too loose at some angle.'],
    ['Tell the patient what movement to expect before surgery.', 'Squatting needs about 157 degrees. Most knee replacements do not reach that.']
  ],
  flags: [
    ['Tibial tray in more than 5 degrees of varus tends to fail.', 'All the load falls on the medial bone. It is already the weaker bone in a varus knee, and the tray sinks.'],
    ['Limited rollback: the femur slides forward in flexion instead. This is called paradoxical motion.', 'Without the ACL, and often without a working PCL, nothing guides the femur back.']
  ],
  numbers: ['Femoral shaft to mechanical axis: 6 degrees. This is why the distal femur is cut in about 5 to 7 degrees of valgus.', 'Patellofemoral force: 2 to 5 times body weight in daily life, 7 to 8 times in a squat to 120 degrees.'],
  key: [
    ['The knee moves in three planes: it bends, it rotates and it tilts slightly.', 'An implant that allows only bending sends the twist into the cement, and it loosens.'],
    ['In flexion the lateral condyle rolls back. The medial condyle almost stays in place.', 'So the tibia turns inward as the knee bends. The medial side is the pivot.'],
    ['In the last degrees of extension the tibia turns outward. This is the screw-home movement.', 'It winds the ligaments tight, so you can stand straight with little muscle effort. Popliteus undoes it.'],
    ['The natural joint line tilts about 3 degrees: the tibia is in slight varus and the femur in slight valgus.', 'With the feet close together in walking, this tilt makes the joint line parallel to the ground.'],
    ['The patella is a pulley. It lengthens the lever arm of the quadriceps most at 20 to 30 degrees of flexion.', 'Without it, the muscle needs more force for the last degrees of extension, and the patient gets a lag.'],
    ['A varus knee puts even more load on the medial side.', 'The line of weight moves further medially. This wears more cartilage, which adds more varus. It is a vicious circle.']
  ],
  glance: [
    cards('Three movements at once', ['ArrowRight', 'Bend', '0 to about 150 degrees.', 'ok'], ['RotateCcw', 'Roll back', 'Lateral side 21 mm, medial side 2 mm.', 'info'], ['Compass', 'Twist', 'Tibia turns inward in flexion, outward in extension.', 'op']),
    sequence('From hip to ankle', 'Centre of the femoral head', 'Centre of the knee', 'Centre of the ankle'),
    dodont(['Restore the joint line', 'Restore the posterior condyles', 'Discuss floor activities'], ['Leave the tray in varus over 5 degrees', 'Promise full squatting'])
  ],
  mistakes: [
    ['Thinking of the knee as a hinge', 'Rotation is ignored, and the patella tracks badly.', 'Remember bend, rollback and twist.'],
    ['Confusing the shaft axis with the mechanical axis', 'The distal femur is cut in the wrong valgus.', 'The two differ by about 6 degrees in the femur. In the tibia they are almost the same line.'],
    ['Promising that a new knee will squat', 'An unhappy patient with a good X-ray.', 'Explain: walking needs 67 degrees, a chair 93, a squat about 157.']
  ],
  from: 'Campbell ch. 7, pp. 413–420; Insall & Scott ch. 25, Table 25.1.',
  refs: ['campbell-2021-ch7', 'insall-6e-ch1', 'insall-6e-ch25', 'insall-6e-ch72'],
  verify: [
    'The 2 mm and 21 mm values are averages from one fluoroscopy study (Dennis et al., quoted in Campbell).',
    'Axis angles differ slightly between books. Campbell: mechanical axis 3 degrees from vertical, femoral shaft 6 degrees from the mechanical axis, tibial shaft 2 to 3 degrees of varus. The measurement textbook gives 87 to 88 degrees for the medial tibial angle.',
    'Force in squatting: one report in Insall & Scott gives 2.2 to 2.3 times body weight between the tibia and the femur, close to walking. Others found higher forces while going down and getting up.',
    'In many healthy adults the mechanical axis is in slight varus. Table 25.2 of Insall & Scott gives averages of about 0.6 to 2.5 degrees, depending on the population.'
  ],
  parts: [
    { id: 'motion', title: 'How the knee moves', blocks: [
      p('Imagine a car door. It turns around one fixed hinge. The knee is different. Its hinge moves as the knee bends, because the condyle is not a circle. The curve is wide in front and tight at the back.'),
      fig('campbell-7-13', 'The centre of rotation is not fixed. It follows a J-shaped curve as the knee bends from 0 to 120 degrees.', CAMPBELL('7.13', '414')),
      fig('campbell-7-12', 'Three planes: bend and straighten, rotate, and tilt.', CAMPBELL('7.12', '413')),
      table('Movement while walking', ['Plane', 'How much'], [
        ['Flexion, swing phase', 'About 70 degrees'], ['Flexion, stance phase', 'About 20 degrees'], ['Tilt (abduction and adduction)', 'About 10 degrees'], ['Rotation', '10 to 15 degrees']
      ], 'Campbell ch. 7, p. 414–415.'),
      facts(
        ['The condyle rolls and slides at the same time.', 'With rolling alone, the femur would fall off the back of the tibia. With sliding alone, it would hit the back edge early. The cruciates mix the two.'],
        ['After an ACL tear the medial side is no longer a steady pivot: 5 mm instead of 2 mm.', 'The ACL also guides rotation. Standard knee replacements remove it, and this is one reason why they do not move like a normal knee.']
      )
    ] },
    { id: 'rollback', title: 'Rollback and the medial pivot', blocks: [
      p('Rollback means that the femur moves backward on the tibia as the knee bends. It does two useful things. It clears space for deep flexion, and it gives the quadriceps a longer lever.'),
      table('Rollback at a glance', ['', 'Medial condyle', 'Lateral condyle'], [
        ['Moves back by', '2 mm', '21 mm'], ['Sits on', 'A shallow dish', 'A dome'], ['Role', 'Pivot', 'Swings around the pivot']
      ], 'Dennis et al., quoted in Campbell ch. 7, p. 413.'),
      quickFig('insall-1-89-screw-home', 'Screw-home. As the knee straightens, the tibia turns outward, so the tubercle ends lateral to the centre of the patella.', INSALL('1.89', '47')),
      remember(['Straight = screwed home. Bent = unscrewed.', 'Extension: tibia turns outward. Flexion: tibia turns inward.'], ['“Medial stays, lateral strays.”', '2 mm against 21 mm.']),
      fig('campbell-7-6', 'After a cruciate-retaining replacement, the medial condyle often slides forward (red) instead of back.', CAMPBELL('7.6', '409')),
      fig('campbell-7-3', 'Why it matters. If the femur moves forward or the posterior condyles are cut too short, the back of the tibia hits the femur, and flexion stops.', CAMPBELL('7.3', '408')),
      ifthen('What each implant does about it', [
        ['PCL kept (CR)', 'The ligament has to pull the femur back', 'It works only if it is balanced. Too tight limits flexion, too loose gives no rollback.'],
        ['PCL removed (PS)', 'A cam hits a post and pushes the femur back', 'It acts only after the cam meets the post, at about 70 degrees in the original design.'],
        ['Medial-pivot insert', 'A deep medial cup holds the medial side', 'It copies the natural pivot.']
      ], 'Campbell ch. 7, pp. 407–416.')
    ] },
    { id: 'axes', title: 'Axes and the joint line', blocks: [
      p('There are only two kinds of lines. The mechanical axis joins the centres of the joints, and shows where the weight goes. The anatomic axis follows the shaft of the bone, and is where your rod goes.'),
      fig('campbell-7-18', 'The axes of the leg. The femoral shaft leans 6 degrees away from the mechanical axis.', CAMPBELL('7.18', '417')),
      table('The numbers to know', ['Angle', 'Normal'], [
        ['Femoral shaft to mechanical axis', '6 degrees'],
        ['Shaft to shaft (tibiofemoral angle)', '6 ± 2 degrees of valgus'],
        ['Tibial joint line', '3 degrees of varus'],
        ['Femoral joint line', '3 degrees of valgus to the mechanical axis, 9 to the shaft'],
        ['Mechanical axis to vertical', '3 degrees']
      ], 'Campbell ch. 7, p. 417.'),
      facts(
        ['In classic alignment both bones are cut at 90 degrees to the mechanical axis.', 'It shares the load evenly between the two sides of the tray. But it removes the natural 3-degree tilt, so the femur is usually turned 3 degrees outward to keep the flexion gap a rectangle.'],
        ['Many normal knees are slightly varus, by 1 to 2.5 degrees.', 'This is one reason why some surgeons leave a little varus. It is still under study.']
      ),
      fig('insall-25-5', 'Lateral bowing of the femur, common in Asian patients. A straight rod inside a bowed femur can give a wrong cut.', INSALL('25.5', '381')),
      link('/topic/tka-bone-cuts-alignment', 'From these axes to the bone cuts', 'Mechanical, kinematic and functional alignment')
    ] },
    { id: 'loads', title: 'Load: who carries what', blocks: [
      p('In normal walking the knee carries three to five times body weight. More than half of it goes through the medial side.'),
      table('Patellofemoral force', ['Activity', 'Times body weight'], [['Daily activities', '2 to 5'], ['Squat to 120 degrees', '7 to 8']], 'Campbell ch. 7, p. 420.'),
      facts(
        ['In medial arthritis, the force that pushes the knee into varus is higher: 4.2% against 3.3% of body weight times height.', 'This is the adduction moment. A stick in the other hand or a lateral shift of the trunk reduces it.'],
        ['Each kilogram of body weight is multiplied at the knee.', 'With every step the knee carries several times body weight. That is why a small weight loss is felt by the knee.']
      ),
      fig('campbell-7-21-extensor-lever-arm', 'The patella pushes the tendon forward and gives the quadriceps a longer lever.', CAMPBELL('7.21', '419')),
      fig('campbell-7-24-patellar-contact', 'Contact moves up the patella as the knee bends.', CAMPBELL('7.24', '420')),
      fig('campbell-7-25', 'The direction of the force on the patella changes with flexion.', CAMPBELL('7.25', '421')),
      warn('Do not make the patella thicker than it was. It stretches the quadriceps, limits flexion and raises the pressure.'),
      pearl('Stairs hurt first in patellofemoral arthritis, because the load on the patella rises as the knee bends.')
    ] },
    { id: 'floor', title: 'Daily life and floor activities', blocks: [
      p('Books from the West stop at the chair. Many of our patients pray, eat, cook and use the toilet on the floor. Ask about this before surgery.'),
      table('How much flexion does it need?', ['Activity', 'Knee flexion'], [
        ['Walking', '67 degrees'], ['Stairs up', '83 degrees'], ['Stairs down', '90 degrees'], ['Rising from a chair', '93 degrees'],
        ['Sitting cross-legged', '130 to 142 degrees'], ['Kneeling (namaz, seiza)', '144 to 158 degrees'], ['Full squat', '157 ± 6 degrees']
      ], 'Campbell ch. 7, p. 414; Insall & Scott ch. 25, Table 25.1.'),
      fig('insall-25-2', 'Floor activities: kneeling, seiza, namaz, cross-legged sitting and squatting.', INSALL('25.2', '376')),
      fig('insall-25-10', 'Some patients do manage these positions after replacement. They are the exception, so do not promise it.', INSALL('25.10', '386')),
      facts(
        ['Cross-legged sitting also needs a mobile hip: about 36 to 52 degrees of external rotation.', 'A stiff hip will not allow it, even with a perfect knee. Examine the hip before you discuss it.'],
        ['The best predictor of flexion after surgery is flexion before surgery.', 'The quadriceps and the capsule have adapted to the old range. The implant cannot lengthen them.']
      )
    ] }
  ]
});
