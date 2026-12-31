import { INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const kneeExtensorPatella = pack({
  id: 'knee-extensor-patella-guide', title: 'Extensor Mechanism and Patella Biomechanics', place: 'kneeBasics', updated: '2026-12-31',
  summary: 'What the patella does, how the moment arm changes from 0 to 140 degrees, and what goes wrong in patellofemoral problems',
  aliases: ['extensor mechanism', 'patella function', 'role of patella', 'patella biomechanics', 'patellofemoral biomechanics', 'patellofemoral joint', 'moment arm', 'quadriceps moment arm', 'lever arm', 'extensor lever arm', 'patellar ligament moment arm', 'patellectomy', 'Q angle', 'quadriceps angle', 'patellar tracking', 'maltracking', 'J sign', 'patella alta', 'patella baja', 'patella infera', 'patellofemoral joint reaction force', 'patellofemoral contact', 'patellofemoral pain', 'anterior knee pain', 'quadriceps lag', 'extensor lag', 'vastus medialis obliquus', 'VMO', 'MPFL', 'trochlea', 'patella pulley', 'patella kinematics', 'patellar tilt', 'patellar shift', 'overstuffing the patella', 'ghutne ki katori', 'kneecap'],
  badges: ['Insall & Scott', 'Campbell'],
  basis: 'Insall & Scott 6th ed. ch. 12, 18, 20, 70, 110 · Campbell ch. 7, pp. 419–421',
  tagline: 'The patella is a pulley. It moves the quadriceps away from the knee’s centre, so the same muscle gives a longer lever.',
  stats: [
    ['~14%', 'Shorter patellar ligament moment arm after patellectomy', 'op', 'Insall & Scott ch. 18: the moment arm falls by about 14% and the power of the extensor mechanism by at least 15%.'],
    ['20–30°', 'Flexion where the extensor lever arm is longest', 'info', 'Campbell ch. 7. The in vivo patellar ligament moment arm in Insall & Scott ch. 18 stays high from about 20 to 60 degrees. The two measure slightly different things.'],
    ['2–5× / 7–8×', 'Patellofemoral force in daily life / in a squat to 120°', 'warn', 'The force is shown as multiples of body weight. It rises with flexion because the quadriceps and patellar tendon pull more nearly in the same direction.'],
    ['>20 mm', 'TT-TG seen in recurrent dislocation', 'op', 'Insall & Scott ch. 12: recurrent dislocators had TT-TG above 20 mm. The tibial tubercle sits too far lateral, so the patellar tendon pulls the patella laterally.']
  ],
  look: [
    ['Straight leg raise: can the patient lift the leg with the knee fully straight, and is there an extensor lag?', 'An inability, or a lag, means the extensor mechanism is broken or weak. In a rupture, intact retinacula may still allow some active extension.'],
    'Watch the patella as the knee approaches full extension: does it jump laterally (J sign)?',
    'Patella height on the lateral X-ray: Insall-Salvati ratio.'
  ],
  act: [
    ['Name the lever problem first: short lever (patella alta/baja, patellectomy, joint line raised) or poor tracking (Q angle, trochlea, VMO)?', 'The two need different treatment, and the numbers differ: a short lever costs strength, poor tracking costs stability.'],
    ['In a knee replacement, keep the joint line, the patella thickness and the component rotation as they were.', 'Each one changes the moment arm or the lateral pull on the patella.'],
    ['For instability go on to the classification page, and for tendon rupture to the trauma page.', 'This page explains why; those pages decide what to do.']
  ],
  flags: [
    ['Patella alta (Insall-Salvati above 1.3): the patella meets the groove late.', 'Until the trochlea takes over, only soft tissue holds it. Dislocation risk rises.'],
    ['After a knee replacement: patella thicker than before, femur or tibia turned inward, joint line raised.', 'These cause lateral maltracking, stiffness, a shorter moment arm and anterior knee pain.']
  ],
  numbers: [
    'Patellar tendon: about 4.6 cm long (3.5 to 5.5 cm).',
    'Patella thickens the lever: up to 50% more extensor force; last 15 degrees need twice the torque.',
    'Quadriceps force peaks at 90 to 120 degrees of flexion, and falls beyond 120.'
  ],
  key: [
    ['The extensor mechanism is a chain: quadriceps muscle, quadriceps tendon, patella, patellar tendon, tibial tubercle.', 'A break anywhere in the chain gives the same finding: the patient cannot straighten the knee against gravity.'],
    ['The patella has three jobs: it lengthens the lever, it joins the four muscle pulls into one, and it guards the front of the joint.', 'These are mechanical jobs. That is why removing it weakens the knee.'],
    ['A moment arm is the shortest (perpendicular) distance from the knee’s centre of rotation to the line of the pull.', 'Torque equals force times moment arm. A longer arm needs less force for the same torque.'],
    ['Two effects compete as the knee bends: the quadriceps line tilts toward the tibia, which shortens the arm, and the condyles slide back, which lengthens it.', 'The two nearly cancel from 0 to 90 degrees, so the arm stays fairly constant.'],
    ['Patellofemoral force is several times body weight and rises with flexion.', 'Stairs and squats are the first activities that hurt a worn patellofemoral joint.'],
    ['The quadriceps pulls the patella laterally. The lateral femoral condyle, the vastus medialis and the medial retinaculum hold it back.', 'The lateral pull is described by the Q angle. When any of the restraints fails, the patella maltracks or dislocates.']
  ],
  glance: [
    cards('Three jobs of the patella', ['Ruler', 'Lever', 'Lifts the quadriceps and patellar tendons away from the knee centre.', 'ok'], ['GitMerge', 'Pulley', 'Joins four muscle pulls and guides them through the trochlea.', 'info'], ['Shield', 'Shield', 'Takes the pressure in front of the joint and keeps the femur from sliding forward on the tibia.', 'op']),
    sequence('The extensor chain', 'Quadriceps muscle', 'Quadriceps tendon', 'Patella', 'Patellar tendon', 'Tibial tubercle'),
    dodont(['Ask which link of the chain is weak', 'Check patella height and tubercle position', 'Keep patella thickness and joint line in TKR'], ['Call anterior knee pain “just chondromalacia” without looking at tracking', 'Overstuff the patella', 'Release the lateral retinaculum before checking component rotation'])
  ],
  mistakes: [
    ['Thinking the patella is just a protective cap', 'Patellectomy leaves a weaker knee: the moment arm falls by about 14% and strength by 15 to 50%.', 'It is a lever and a pulley first, and a shield second.'],
    ['Looking only at the Q angle', 'Instability has several causes: a flat trochlea, patella alta, a weak vastus medialis, a lateral tubercle, a torn MPFL.', 'Look at all of them. The classification page lists them.'],
    ['Making the patella thicker or the joint line higher in a TKR', 'The patella is overstuffed, the moment arm falls and flexion is lost.', 'Measure the patella before and after the cut, and restore the joint line.']
  ],
  from: 'Insall & Scott 6th ed. ch. 12, 18, 20, 70 and 110; Campbell ch. 7, pp. 419–421.',
  parts: [
    { id: 'parts', title: 'What the extensor mechanism is', blocks: [
      p('Think of a rope, a pulley and a lever. The quadriceps muscle is the engine. Its tendon is the rope. The patella is a small pulley set in the rope. The patellar tendon is the rope’s second half, tied to the tibial tubercle. When the engine pulls, the tibia swings forward and the knee straightens.'),
      table('Parts of the chain', ['Part', 'What to know'], [
        ['Rectus femoris', 'Most superficial and central. The only part that crosses the hip too. Its fibres run about 7 to 10 degrees medial to the femur.'],
        ['Vastus medialis', 'Two parts: longus and obliquus (VMO). They reach the patella at about 15 and 50 degrees. The VMO is the dynamic brake on lateral shift.'],
        ['Vastus lateralis', 'Reaches the patella at about 30 degrees and blends with the iliotibial band and lateral retinaculum.'],
        ['Vastus intermedius', 'The deepest part. Inserts straight into the upper border of the patella.'],
        ['Quadriceps tendon', 'Three layers. Starts about 3 to 5 cm above the patella.'],
        ['Patellar tendon', 'Mainly the central fibres of rectus femoris. About 4.6 cm long (3.5 to 5.5 cm) and 4 to 7 mm thick.'],
        ['Retinacula and MPFL', 'Hold the patella from both sides. The medial patellofemoral ligament (MPFL) gives about 53% of the restraint against lateral shift.']
      ], 'Insall & Scott ch. 70, pp. 967–968; ch. 110, p. 1195; ch. 18, p. 312.'),
      fig('insall-18-2-quadriceps-vectors-q-angle', 'The muscles pull in different directions. Vastus medialis (VM), vastus lateralis (VL), rectus femoris with vastus intermedius (labelled R-F plus V-I in the picture) join the patella. The patellar ligament pulls down to the tubercle. The net lateral pull is the Q angle.', INSALL('18.2', '314')),
      facts(
        ['The patella is the largest sesamoid bone in the body. It has seven facets and the thickest articular cartilage in the body (4 to 6 mm).', 'A sesamoid sits inside a tendon. Thick cartilage shares the load: patellofemoral contact stress can be high.'],
        ['The patella is held in place like a cross: patellar tendon below, quadriceps tendon above, retinacula medial and lateral.', 'A tear of any of the four loosens the hold.']
      ),
      pearl('The extensor mechanism can carry loads of up to about 17.5 times body weight before it fails. Ruptures nearly always happen in a tendon that was already weak.')
    ], more: [
      p('Tendon ends are poorly supplied with blood and are mostly fibrocartilage. This is why they are the usual place of rupture. A rupture is sudden and the muscle pulls hard while it lengthens (eccentric contraction), usually with the knee flexed. The trauma page covers diagnosis and repair.'),
      link('/topic/trauma-extensor-mechanism-guide', 'Quadriceps and patellar tendon rupture', 'Straight leg raise, ultrasound, repair, brace'),
      link('/topic/knee-anatomy-guide', 'Knee anatomy', 'Retinacula, trochlea and the rest of the front of the knee')
    ] },
    { id: 'patella-job', title: 'What the patella does', blocks: [
      p('The patella does three things.'),
      remember(['Lever', 'It holds the quadriceps and patellar tendons away from the centre of the knee. The tendons pass in front of the patella, so the pull acts through a longer lever.'], ['Pulley', 'It receives the pulls of four muscles and the retinacula, and passes them on to the tibia. It slides in the groove of the femur, so it guides the pull.'], ['Shield', 'It is a bony block in front of the joint, with cartilage on the back. It also stops the femur from sliding forward over the tibia.']),
      quickFig('insall-110-5-patella-lengthens-lever', 'A: with a patella, the line of the extensor mechanism sits further from the centre of rotation (dot). B: after patellectomy it lies close to the centre, so the lever is shorter and more force is needed.', INSALL('110.5', '1197', 'Redrawn by the book from Sanders R, Browner BD (ed.), Skeletal Trauma.')),
      table('What patellectomy costs', ['Measure', 'Result', 'Source'], [
        ['Patellar ligament moment arm', 'About 14% shorter', 'Ch. 18'],
        ['Power of the extensor mechanism', 'At least 15% less', 'Ch. 18'],
        ['Isokinetic strength', 'Up to 50% less in several studies', 'Ch. 110'],
        ['Extensor force with a patella', 'Up to 50% more', 'Ch. 110']
      ], 'Insall & Scott ch. 18, p. 312; ch. 110, p. 1196. The books give different numbers because the measures differ.'),
      facts(
        ['The last 15 degrees of extension need about twice the torque of the rest of the arc.', 'The knee is nearly straight and the patella is not yet well in the groove.'],
        ['Patellectomy was once thought harmless (1937). Research since then has shown weakness.', 'Today the patella is kept wherever possible.']
      ),
      fig('insall-18-1-patellar-ligament-moment-arm', 'Patellar ligament moment arm in a healthy knee (A, green) and in the same knee after a simulated patellectomy (B, red). In E, the average curve falls from about 55 mm to about 47 mm at the peak.', INSALL('18.1', '313'))
    ], more: [
      p('The patella does not only lengthen the lever. It is also free to move in six directions (three shifts and three rotations). This lets it find the best position in the groove as the knee bends. Because of this it also tracks, and maltracks.'),
      link('/topic/knee-biomechanics-guide', 'Knee biomechanics', 'Rollback, axes, loads and floor activities')
    ] },
    { id: 'moment-arm', title: 'The moment arm through 0 to 140 degrees', blocks: [
      p('A moment arm is the shortest distance from the centre of rotation to the line of the force. It is easy to remember with a door: push near the hinge and it is hard, push at the handle and it is easy. The distance from the hinge is the moment arm. Torque is force times that distance.'),
      table('How the knee moves from 0 to 140 degrees', ['Flexion', 'What happens', 'Source'], [
        ['0 to 20°', 'The patella sits above the groove, not yet engaged. Soft tissue alone holds it. The last 15 degrees need extra torque.', 'Ch. 18, 110'],
        ['20 to 30°', 'The extensor lever arm is the longest.', 'Campbell'],
        ['20 to 60°', 'The in vivo patellar ligament moment arm stays high, near 50 mm or more (average peak at about 45 to 50°).', 'Ch. 18, Fig. 18.1'],
        ['0 to 90°', 'Quadriceps force generally rises with flexion.', 'Ch. 20'],
        ['60°', 'Greatest force in the patellar tendon.', 'Ch. 70'],
        ['90 to 120°', 'Quadriceps force peaks. The quadriceps wraps around the femur and the angle to the tibia stays the same.', 'Ch. 20'],
        ['Above 120°', 'Force falls. Beyond 120° the quadriceps tendon lies on the trochlea.', 'Ch. 20; Campbell']
      ], 'Insall & Scott ch. 18, 20, 70, 110; Campbell ch. 7, pp. 419–420.'),
      fig('insall-20-2-moment-arm-flexion', 'Left: knee straight. Right: knee flexed. The condyles stay at the same place (distance b), but the quadriceps line tilts toward the tibia, so the moment arm falls (c shorter than a).', INSALL('20.2', '331')),
      fig('insall-20-3-moment-arm-condyles-wrap', 'Left and middle: when the femoral condyles slide back (d longer than b), the moment arm grows (c longer than a). Right: past 90 degrees the quadriceps wraps around the femur, so only the position of the condyles (f) decides the arm (e).', INSALL('20.3', '331')),
      pearl('Two effects work against each other: the quadriceps tilts toward the tibia (shorter arm), and the condyles roll back (longer arm). This is why the moment arm stays roughly the same through the working range, and why a knee replacement that stops the rollback shortens it.')
    ], more: [
      facts(
        ['For the same torque, a longer arm needs a smaller muscle force.', 'This is the whole reason for the patella. Less force means less tendon load and less patellofemoral pressure.'],
        ['Femoral rollback increases the moment arm.', 'Campbell ch. 7: the joint works with a larger extensor lever arm when the PCL keeps the femur rolling back.']
      ),
      warn('Do not use one number as if it were a fact for every knee. The graphs are from one healthy subject (Insall & Scott Fig. 18.1) and from one computer model (Fig. 20.2 and 20.3). Look at the shape, not the exact millimetre.'),
      link('/topic/knee-biomechanics-guide', 'Rollback in a picture', 'The medial pivot and why the femur rolls back')
    ] },
    { id: 'forces', title: 'Forces and where the patella touches', blocks: [
      p('Imagine pulling a rope around a pulley. If the rope is nearly straight, the pulley feels little. If you bend the rope sharply around it, the pulley is pressed hard. The patella feels the same: the more the knee bends, the more the two tendons pull at an angle, and the harder the patella is pressed into the groove.'),
      table('Patellofemoral joint reaction force', ['Situation', 'Force (× body weight)'], [
        ['Daily activities', '2 to 5'], ['Squat to 120 degrees', '7 to 8'], ['Highest quoted in the fracture chapter', 'up to 7.6']
      ], 'Campbell ch. 7, pp. 419–420; Insall & Scott ch. 110, p. 1196. Cartilage compression up to 12.9 × body weight is quoted in ch. 18.'),
      fig('insall-110-6-patellofemoral-contact-zones', 'Contact zones on the femur (left) and the patella (right). Contact starts at the lower patella in early flexion and moves up with flexion. At 120 degrees there are two separate areas.', INSALL('110.6', '1197', 'From Aglietti P, Insall JN, Walker PS et al., Clin Orthop Relat Res 1975.')),
      table('Where the patella touches the trochlea', ['Knee flexion', 'Contact on the patella'], [
        ['0 to about 20°', 'Little or none. The patella is above the groove.'], ['About 20°', 'The lower pole first touches.'], ['About 60°', 'The middle of the patella.'], ['About 90°', 'The upper part.'], ['More than 90 to 120°', 'Two areas, medial and lateral, with the odd facet at deep flexion (about 135° in one study). The quadriceps tendon now lies in the groove.']
      ], 'Campbell ch. 7, p. 420; Insall & Scott ch. 20, p. 330.'),
      facts(
        ['The patella flexes about two-thirds as much as the knee does (0.68 degrees for each degree of knee flexion).', 'This is why the contact moves up the patella as the knee bends.'],
        ['In an implant knee the patella follows the same rule (0.67 degrees per degree).', 'A good replacement keeps this rhythm.']
      )
    ], more: [
      p('Contact area and contact force do not move together. At 20 degrees the patella has just touched, so a small area carries the load. At 90 degrees the force is large but the area is wider. In deep flexion, the force is shared with the quadriceps tendon and the femoral condyles.'),
      warn('The sources differ on details: the first contact is at about 20 degrees (Campbell) and the odd facet touches at about 90 (Campbell) or 135 degrees (Insall & Scott ch. 20). Use the pattern, not one angle.')
    ] },
    { id: 'tracking', title: 'Tracking: Q angle and what holds the patella', blocks: [
      p('The quadriceps pulls up and a little outward, because the femur slopes inward from the hip to the knee. The patellar tendon pulls down toward a tubercle that lies lateral to the patella. The two lines do not meet in a straight line. The angle between them is the Q angle (Q for quadriceps). It means the patella is always being pulled laterally when the muscle works.'),
      table('What stops the patella going lateral', ['Restraint', 'When it works'], [
        ['Vastus medialis (VMO) and medial retinaculum, MPFL', 'First 20 to 30 degrees. The MPFL gives about 53% of the restraint.'],
        ['Trochlear groove with a high lateral ridge', 'From about 30 degrees onward. The trochlea is the main restraint after that.'],
        ['Fall of the Q angle in flexion', 'The tibia turns inward as the knee flexes, so the tubercle comes toward the midline.']
      ], 'Insall & Scott ch. 12, p. 232; ch. 18, pp. 312–317; Campbell ch. 7, p. 419.'),
      facts(
        ['Q angle (Campbell): the angle between the line of the femur’s anatomic axis and the line from the patella’s centre to the tibial tubercle. Insall & Scott describe it as the angle between the quadriceps pull and the patellar tendon.', 'The two definitions look at the same thing. A larger Q angle gives a larger lateral pull.'],
        ['Normal movement of the patella: lateral at full extension, then medial until about 30 degrees, then it is guided by the groove.', 'At full extension the quadriceps is tight and the patella is above the groove, so it moves laterally.'],
        ['The patella normally tilts medially in the first 30 degrees and then laterally. Its upper end turns outward as the knee flexes.', 'The sizes vary widely between studies: in some under 5 degrees, in others over 10.']
      ),
      warn('A positive J sign is a sudden lateral jump of the patella as the knee comes into full extension (in a leg raise, not weight-bearing). It means maltracking. It was seen in patellofemoral pain patients, whose patella was also shifted more laterally than in healthy people.')
    ], more: [
      p('Weight-bearing changes the picture. The lateral shift near full extension is smaller when standing (closed chain) than when lying and extending the leg (open chain). Test the patient in both positions.'),
      link('/topic/scopy-patella-classify-guide', 'Patella instability: classify, measure, then choose', 'Dejour groups, trochlear dysplasia, patellar height, TT-TG, tilt and the algorithm')
    ] },
    { id: 'problems', title: 'What changes in patellofemoral problems', blocks: [
      ifthen('If you find this, then this changes', [
        ['Patella alta (Insall-Salvati ratio above 1.3)', 'The patella reaches the groove late, so only soft tissue holds it in the first degrees.', 'Insall & Scott ch. 12. The knee must flex more before the trochlea gives support.'],
        ['Patella baja, or pseudo-baja after the joint line was raised', 'The lever arm is shorter. Flexion is limited and the patella may hit the tibia in deep flexion.', 'Insall & Scott ch. 18: lower moment arm, less movement, mid-flexion instability, anterior knee pain, more joint forces.'],
        ['Trochlear dysplasia (flat or shallow groove)', 'The main restraint after 30 degrees is missing.', 'Seen in 96% of patients with patellar instability and in up to 85% of recurrent ones (ch. 12).'],
        ['Large Q angle or lateral tibial tubercle (TT-TG above about 20 mm)', 'More lateral pull. Tracking worsens in extension.', 'Recurrent dislocation series, ch. 12.'],
        ['Weak or hypoplastic vastus medialis, torn MPFL', 'The first 20 to 30 degrees lose their medial hold.', 'Ch. 12 and ch. 110: the MPFL gives about 53% of lateral restraint.'],
        ['Patellofemoral pain (anterior knee pain)', 'The patella sits further lateral. Often lateral hypermobility and a positive J sign.', 'Ch. 18. One of the commonest knee problems. The cause is often unclear.'],
        ['Quadriceps or patellar tendon rupture', 'No force reaches the tibia. Cannot raise the straight leg. Low-lying patella with quadriceps rupture; high patella with patellar tendon rupture.', 'Ch. 70. Part function can survive if the retinacula or iliotibial band are intact. Missed in 10 to 50%.'],
        ['After patellectomy', 'Shorter lever, weaker extension.', 'Ch. 18 and ch. 110.']
      ], 'Insall & Scott ch. 12, 18, 70, 110.')
    ], more: [
      p('Patellar height. The Insall-Salvati ratio is the length of the patellar tendon divided by the length of the patella on a lateral X-ray. Insall & Scott give above 1.3 for alta on the imaging chapter and above 1.2 in the fracture chapter. Below 0.8 is baja. Use the same method on the same view each time.'),
      link('/topic/scopy-mri-patella-guide', 'The patella on imaging', 'Dislocation, MPFL and the measurements'),
      link('/topic/scopy-patella-surgery-guide', 'Patellar instability surgery', 'Lateral release limits, MPFL, tubercle transfer, rehab')
    ] },
    { id: 'tkr', title: 'In a knee replacement', blocks: [
      p('A replacement changes the three things that set the moment arm and tracking: the shape of the front of the femur, the joint line and the patella thickness. Insall & Scott list what causes maltracking after TKR.'),
      ifthen('Cause in TKR → effect on the patella', [
        ['Femoral component turned inward', 'Lateral maltracking', 'The groove points the wrong way, so the patella is pulled out of it.'],
        ['Tibial component turned inward', 'Lateral tubercle, larger Q angle', 'The tubercle is moved laterally.'],
        ['Patella “overstuffed” (thicker than before)', 'More force, less flexion', 'The tendon is stretched (Campbell). Do not make the patella thicker than it was.'],
        ['Patellar button set lateral', 'Tilt and lateral subluxation', 'It adds to the lateral pull.'],
        ['Joint line raised (distal bone loss, small femoral component, tight gap)', 'Pseudo-patella baja, a shorter lever, more contact forces', 'Restore the joint line wherever possible (Insall & Scott ch. 18).']
      ], 'Insall & Scott ch. 18, p. 314; Campbell ch. 7, p. 419.'),
      facts(
        ['Modern femoral components have a higher lateral flange and a groove that runs from top-lateral to bottom-medial (up to about 7 degrees in some designs).', 'It copies the natural groove and “catches” a patella that tracks laterally.'],
        ['Three strategies for the patella: always resurface, never resurface, or selectively resurface. The book says there is no agreement on which is best.', 'Do not argue for one. Choose by the knee in front of you, and make the surfaced or unsurfaced patella track centrally.'],
        ['Mobile bearing inserts can self-align, which reduced the need for a lateral release in one study.', 'It is a small effect. Do not choose an implant for this.']
      ),
      link('/topic/tka-component-rotation', 'Femoral rotation and tibial positioning', 'How to set rotation and avoid lateral maltracking'),
      link('/topic/tka-patella-final-checks', 'Patella management and final checks', 'Resurfacing, thickness, tracking test')
    ] },
    { id: 'choose', title: 'Which page, and when', blocks: [
      table('Start from your problem', ['Problem', 'Mechanical cause', 'Go to'], [
        ['Dislocating patella', 'Groove, height, tubercle, MPFL', 'Patella instability: classify, measure, then choose'],
        ['Cannot straight-leg raise, high or low patella', 'Break in the extensor chain', 'Quadriceps and patellar tendon rupture'],
        ['Fractured patella', 'The lever is broken', 'Patellar fracture and dislocation'],
        ['Anterior knee pain after TKR', 'Rotation, thickness, joint line, tracking', 'Patella management and final checks'],
        ['Stiff knee and extensor lag after TKR', 'Short lever, scar, tendon problem', 'Stiffness and extensor mechanism complications']
      ], 'Based on the pages of this app.'),
      link('/topic/scopy-patella-classify-guide', 'Patella instability: classify, measure, then choose'),
      link('/topic/trauma-extensor-mechanism-guide', 'Quadriceps and patellar tendon rupture'),
      link('/topic/trauma-patella-guide', 'Patellar fracture and dislocation'),
      link('/topic/tka-patella-final-checks', 'Patella management and final checks'),
      link('/topic/stiffness-extensor-guide', 'Stiffness and extensor mechanism complications')
    ] }
  ],
  refs: ['insall-6e-ch12', 'insall-6e-ch18', 'insall-6e-ch20', 'insall-6e-ch70', 'insall-6e-ch110', 'campbell-2021-ch7'],
  verify: [
    'Moment arm: Campbell gives the extensor lever arm as longest at 20 to 30 degrees. The in vivo patellar ligament moment arm in Insall & Scott Fig. 18.1 (one subject) stays high from about 20 to 60 degrees, with the average peak at about 45 to 50 degrees. The two measure slightly different things, so both are shown.',
    'Patellectomy: Insall & Scott ch. 18 gives a 14% fall in moment arm and at least 15% less power. Ch. 110 gives up to 50% less isokinetic strength and up to 50% more force with a patella. The studies and the measures differ. Both are shown.',
    'Insall-Salvati ratio: alta above 1.3 (ch. 12), above 1.2 (ch. 110), baja below 0.8. The sources differ.',
    'Patellofemoral forces: 2 to 5 and 7 to 8 times body weight (Campbell); up to 7.6 (ch. 110); cartilage compression up to 12.9 times (ch. 18). These come from models and differ by method.',
    'First contact angles differ between Campbell and Insall & Scott ch. 20. The odd facet touches at above 90 degrees (Campbell) or about 135 degrees (ch. 20).',
    'Patellar tilt and shift: the studies in ch. 18 disagree on size and even on direction at some angles. Only the main pattern is given.',
    'The effect of weight-bearing on lateral shift is from real-time MRI (ch. 18). Clinical tests were not described in the books opened.',
    'Exercises and treatment for patellofemoral pain are not given. No source on this was opened for this page.'
  ]
});
