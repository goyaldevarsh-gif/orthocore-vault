import { INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const kneeAnatomy = pack({
  id: 'knee-anatomy-guide', title: 'Knee Anatomy', place: 'kneeBasics', updated: '2026-12-22',
  summary: 'The bones, ligaments, layers and vessels that you meet in a knee replacement, and why each one matters',
  aliases: ['surgical anatomy of the knee', 'MCL', 'LCL', 'ACL', 'PCL', 'meniscus', 'popliteus', 'posterolateral corner', 'Gerdy tubercle', 'genicular arteries', 'popliteal artery', 'peroneal nerve', 'infrapatellar branch', 'saphenous nerve', 'pes anserinus', 'patella facets', 'Warren and Marshall layers', 'Seebacher layers', 'epicondylar axis', 'MPFL', 'Humphry', 'Wrisberg'],
  badges: ['Insall & Scott', 'Campbell'],
  basis: 'Insall & Scott 6th ed. ch. 1 · Campbell ch. 7',
  tagline: 'Flat and fixed on the medial side, round and mobile on the lateral side. Most of knee surgery follows from this.',
  stats: [
    ['4.6 cm', 'Superficial MCL insertion, below the joint line', 'op', 'It inserts low, just posterior to the pes anserinus. That is why you can lift the deep MCL and the upper sleeve and still keep the main ligament.'],
    ['95%', 'Of the restraint to backward slide comes from the PCL', 'info', 'It is the thickest and strongest cruciate. If you remove it, the implant must do its work.'],
    ['50–60%', 'Of the restraint to lateral patellar shift comes from the MPFL', 'info', 'It works in the first 20 to 30 degrees of flexion, before the patella has entered the groove.'],
    ['2–3 cm', 'Gerdy’s tubercle, lateral to the tibial tubercle', 'warn', 'The iliotibial band inserts here. It is the landmark for a lateral approach and for a lateral release.']
  ],
  look: ['Medial side: wide flat plateau, fixed C-shaped meniscus.', 'Lateral side: convex plateau, mobile round meniscus, popliteus behind it.'],
  act: [
    ['Protect the superficial MCL. It is the main restraint to valgus.', 'The deep MCL is a weak second restraint. If the superficial part is lost, a standard implant cannot hold the medial side.'],
    ['Keep the knee bent and stay on bone when you work posteriorly.', 'The popliteal artery is the deepest structure in the fossa. At the joint line it rests on the posterior capsule, anterior to the vein and the nerve.'],
    ['Look for the lateral superior genicular artery during a lateral release.', 'It is one of the vessels that feed the patella. A medial arthrotomy has already cut the medial supply.']
  ],
  flags: [
    ['Biceps tendon: the common peroneal nerve runs along it and then around the neck of the fibula.', 'It is superficial and tethered there, so a retractor, a tight dressing or a corrected valgus knee can injure it.'],
    ['Expect a numb patch lateral to the anterior incision. Tell the patient before surgery.', 'The infrapatellar branch of the saphenous nerve crosses from medial to lateral, so a midline cut divides it.']
  ],
  numbers: ['Epicondylar axis: about 3.5 degrees externally rotated to the posterior condyles in men, 1 degree in women. Up to 10 degrees in valgus arthritis.', 'Meniscus: only the outer 30% has a blood supply.'],
  key: [
    ['The medial plateau is large and flat. The lateral plateau is smaller and convex.', 'The medial condyle stays in place while the lateral condyle rolls back over its rounded plateau. This is why the knee turns as it bends.'],
    ['The PCL is stronger than the ACL and is tight in flexion.', 'So cutting the PCL opens the flexion gap much more than the extension gap.'],
    ['Superficial MCL: the main restraint to valgus. LCL: the main restraint to varus.', 'They lie furthest from the centre of the knee on each side, so they have the longest lever arm.'],
    ['The ACL has two bundles: anteromedial, tight in flexion, and posterolateral, tight in extension.', 'So the Lachman test near extension mainly tests the posterolateral bundle, and the anterior drawer at 90 degrees tests the anteromedial one.'],
    ['At the joint line, the popliteal artery lies against the capsule. The vein is behind it, and the tibial nerve is the most superficial.', 'An instrument that goes through the posterior capsule meets the artery first.'],
    ['The patella gets its blood from a ring of genicular arteries.', 'A medial arthrotomy cuts one side of the ring. A lateral release can cut the other side.']
  ],
  glance: [
    cards('Three compartments', ['Disc', 'Medial', 'Carries most of the load. Usually the first to wear.', 'warn'], ['CircleDot', 'Lateral', 'Convex plateau, mobile meniscus. The side that rolls back.', 'info'], ['Triangle', 'Patellofemoral', 'The thickest cartilage in the body, up to 6.5 mm.', 'info']),
    sequence('Medial side, outside to inside', 'Sartorius and its fascia', 'Gracilis and semitendinosus', 'Superficial MCL', 'Deep MCL and capsule', 'Medial meniscus'),
    dodont(['Know which bone you are standing on', 'Mark the epicondyles by touch', 'Keep the knee bent when working posteriorly'], ['Strip the whole medial sleeve by habit', 'Cut the biceps tendon', 'Force a retractor posterior to the tibia'])
  ],
  mistakes: [
    ['Taking the ridge of the medial epicondyle as the landmark', 'The epicondylar axis is drawn in the wrong place.', 'Feel for the groove inside the C-shaped ridge. The MCL starts there.'],
    ['Thinking that all of the MCL inserts at the joint line', 'You believe that it is safe, and cut it lower down.', 'Its main insertion is 4.6 cm below the joint line, behind the pes.'],
    ['Pushing a retractor blindly posterior to the tibia', 'It can injure the popliteal vessels.', 'Stay on bone, near the midline and next to the PCL, with the knee bent.']
  ],
  from: 'Insall & Scott ch. 1, pp. 2–48; Campbell ch. 7, p. 436.',
  refs: ['insall-6e-ch1', 'insall-6e-ch25', 'campbell-2021-ch7'],
  verify: [
    'The thickest patellar cartilage is given as up to 6.5 mm in Insall & Scott chapter 1 and as 4 to 6 mm in chapter 18.',
    'Posterior tibial slope is about 10 degrees in Insall & Scott chapter 1, and 5 to 6 degrees in the measurement textbook. The Knee X-ray topic shows both.',
    'The tip about placing a posterior retractor next to the PCL is common operative teaching. We did not find that exact wording in the chapters that we read.',
    'Some percentages (95% for the PCL, 50 to 60% for the MPFL) come from cutting studies in cadavers that Insall & Scott quotes.'
  ],
  parts: [
    { id: 'bones', title: 'Bones: where the shapes matter', blocks: [
      p('Start with one idea. The two sides of the knee are not the same. The medial side is broad and stable. The lateral side is rounded and mobile. A knee implant has to respect both.'),
      table('Medial and lateral side by side', ['', 'Medial', 'Lateral'], [
        ['Femoral condyle', 'Larger, more symmetrical', 'Slightly shorter, wider in front'],
        ['Tibial plateau', 'Larger, almost flat', 'Smaller, convex'],
        ['Meniscus', 'C-shaped, fixed', 'Almost a circle, mobile'],
        ['On a lateral X-ray', 'Posterior edge of the plateau is squared off, easy to spot', 'Convex surface, no squared-off edge'],
        ['Main ligament', 'MCL: broad and flat', 'LCL: a round cord'],
        ['In flexion', 'Stays in place', 'Rolls back']
      ], 'Insall & Scott ch. 1, pp. 5–23 and 45.'),
      fig('insall-1-9-distal-femur', 'The end of the femur, with the epicondyles and the notch. The trochlear groove lies slightly lateral, and its lateral edge is higher.', INSALL('1.9', '6')),
      fig('insall-1-12-lateral-xray-plateau', 'A, AP film: the medial (white arrow) and lateral (black arrow) tibial tubercles. B, lateral film (patella on the right): the black arrows at the left, posterior, margin mark the squared-off edge of the larger medial tibial plateau. The large white arrows show the larger medial femoral condyle.', INSALL('1.12', '7')),
      p('Why this matters: on a lateral film the two condyles and the two plateaus lie on top of each other. The medial plateau is the larger one with the squared-off posterior edge (Insall & Scott), so it is your landmark for telling medial from lateral on that film.'),
      fig('insall-1-32-tibial-plateau-top', 'The tibial plateau from above. The medial meniscus is a wide C. The lateral meniscus is nearly a full circle.', INSALL('1.32', '17')),
      facts(
        ['The groove of the trochlea is slightly lateral to the midline.', 'The quadriceps pulls the patella laterally. The groove sits where the patella wants to go, and the high lateral edge stops it from slipping out.'],
        ['The ACL starts on the lateral wall of the notch. The PCL starts on the medial wall.', 'They cross like an X. This lets one or the other stay tight through the whole range.'],
        ['The adductor tubercle lies just above and posterior to the medial epicondyle.', 'It is easy to feel. Use it to find the epicondyle, which lies in front of it and lower.'],
        ['Popliteus lies in a groove below the lateral epicondyle.', 'The LCL starts at the epicondyle itself. Two structures close together, two different jobs: LCL for varus, popliteus for rotation.']
      ),
      fig('insall-1-11-epicondylar-axis', 'The epicondylar axis is turned slightly outward compared with the posterior condyles. This small angle is the basis of femoral rotation in knee replacement.', INSALL('1.11', '6')),
      link('/topic/tka-component-rotation', 'How this angle is used in surgery', 'Femoral rotation and tibial positioning')
    ], more: [
      p('Knees are not the same everywhere. In Asian patients the femur is usually smaller, and the surgical epicondylar axis can be externally rotated by up to 9 degrees. A tray or femur that overhangs by more than 3 mm can hurt, so size matters. Lateral bowing of the femur was found in 44% to 88% of Asian arthritic knees, and it can mislead an intramedullary rod.')
    ] },
    { id: 'patella', title: 'Patella and extensor mechanism', blocks: [
      p('The patella works like a pulley. It holds the quadriceps tendon away from the centre of the knee, so the muscle needs less force to straighten it. The cost is pressure. This is why the patella has the thickest cartilage in the body.'),
      fig('insall-1-7-patella-contact-areas', 'Where the patella touches the femur. The contact moves up the patella as the knee bends. The odd facet touches only in deep flexion.', INSALL('1.7', '4')),
      table('Contact as the knee bends', ['Flexion', 'Part of the patella that touches'], [
        ['Straight', 'Almost none'],
        ['10 to 20 degrees', 'Lower part'],
        ['45 degrees', 'Middle: the largest area'],
        ['90 degrees', 'Upper part'],
        ['Deep squat', 'Two separate patches, and the odd facet']
      ], 'Insall & Scott ch. 1, p. 4.'),
      fig('insall-1-60-q-angle', 'The Q angle: anterior superior iliac spine to patella, then patella to tibial tubercle. On average 14 degrees in men and 17 degrees in women.', INSALL('1.60', '30')),
      facts(
        ['VMO fibres run at 50 to 55 degrees and hold the patella medially.', 'The vastus lateralis pulls at only 14 degrees, so it pulls upward and laterally. The VMO is the counterweight.'],
        ['The patellar tendon is about 5 cm long.', 'It does not stretch. If scar shortens it, the patella sits low and the knee loses flexion.'],
        ['An effusion of more than 60 mL switches the quadriceps off.', 'Stretch receptors in the capsule block the muscle by reflex. A swollen knee cannot be strengthened well, so treat the swelling first.']
      ),
      fig('insall-1-58-quadriceps', 'The four parts of the quadriceps.', INSALL('1.58', '29'))
    ] },
    { id: 'cruciates-menisci', title: 'Cruciates and menisci', blocks: [
      table('ACL and PCL', ['', 'ACL', 'PCL'], [
        ['Stops', 'Tibia sliding forward', 'Tibia sliding backward'],
        ['Share of the restraint', 'Up to 86%', 'About 95%'],
        ['Size', '38 × 11 mm', '38 × 13 mm, much stronger'],
        ['Tight in', 'Extension (posterolateral bundle)', 'Flexion'],
        ['Tibial attachment', 'Front, between the spines', 'Back, up to 1 cm below the joint line']
      ], 'Insall & Scott ch. 1, pp. 23–27.'),
      fig('insall-1-50-acl-bundles', 'The ACL. In extension most of it is tight. In flexion only the small anteromedial band is tight.', INSALL('1.50', '26')),
      quickFig('insall-1-56-pcl-tension', 'The PCL is the opposite: slack in extension, tight in flexion. Cut it, and the flexion gap opens.', INSALL('1.56', '28')),
      remember(['ACL: tight when straight. PCL: tight when bent.', 'It explains the drawer tests, and it explains the gaps.'], ['“AM flexes, PL extends.”', 'Anteromedial bundle tight in flexion, posterolateral in extension.']),
      facts(
        ['The menisci cover the outer two-thirds of the plateau.', 'They fill the gap between a round condyle and a flat plateau. Without them the load falls on a small point.'],
        ['The medial meniscus is tied to the deep MCL. The lateral meniscus is not tied to the LCL.', 'So the medial one cannot move out of the way. That is one reason why it tears more often.'],
        ['The lateral meniscus can move by up to 1 cm.', 'It has to follow the lateral condyle as it rolls back.'],
        ['A tear of the posterior root behaves almost like a total meniscectomy.', 'The meniscus works as a hoop. Once the hoop is cut at its root, it slides out and carries no load. The cartilage wears fast.']
      ),
      fig('insall-1-86-meniscal-blood', 'Vessels enter only from the outer edge. The inner part cannot heal.', INSALL('1.86', '45')),
      fig('insall-1-35-meniscofemoral', 'Posterior view of the knee. Humphry passes anterior to the PCL, Wrisberg posterior to it.', INSALL('1.35', '18')),
      pearl('Alphabetical order works: Humphry anterior, then the PCL, then Wrisberg posterior.')
    ] },
    { id: 'medial', title: 'Medial side: three layers', blocks: [
      p('Think of three sheets of cloth, one under the other. The middle sheet holds the knee. In a varus knee you work on the deepest sheet first and keep the middle one.'),
      table('Medial layers (Warren and Marshall)', ['Layer', 'What is in it', 'Why you care'], [
        ['1, superficial', 'Sartorius and its fascia', 'The saphenous nerve comes out here'],
        ['Between 1 and 2', 'Gracilis and semitendinosus', 'Pes anserinus tendons'],
        ['2, middle', 'Superficial MCL and MPFL', 'Main restraint to valgus. Keep it'],
        ['3, deep', 'Capsule and deep MCL', 'Lifted off in every medial exposure']
      ], 'Insall & Scott ch. 1, pp. 30–35.'),
      fig('insall-1-62-medial-layer1', 'Layer 1: sartorius and the fascia over it.', INSALL('1.62', '31')),
      fig('insall-1-64-medial-layer2', 'Layer 2: the superficial MCL, seen when the pes tendons are pulled away.', INSALL('1.64', '32')),
      fig('insall-1-66-medial-layer3', 'Layer 3: the capsule and the deep MCL, under the superficial ligament.', INSALL('1.66', '34')),
      fig('insall-1-91-mcl-flexion', 'The anterior fibres of the superficial MCL tighten in flexion. The posterior fibres tighten in extension. You can release one group and keep the other.', INSALL('1.91', '47')),
      facts(['Semimembranosus has five insertions at the posteromedial corner.', 'It is a strong stabiliser of this corner. In a severe varus knee with a flexion contracture it is part of what is tight.'])
    ] },
    { id: 'lateral', title: 'Lateral side and the posterolateral corner', blocks: [
      table('Lateral layers (Seebacher)', ['Layer', 'What is in it', 'Why you care'], [
        ['1, superficial', 'Iliotibial band and biceps', 'The peroneal nerve lies posterior to the biceps'],
        ['2, middle', 'Patellar retinaculum', 'Cut in a lateral release'],
        ['3, deep', 'Capsule, LCL, arcuate and popliteus', 'Holds the posterolateral corner']
      ], 'Insall & Scott ch. 1, pp. 35–39.'),
      fig('insall-1-70-lateral-layer1', 'Layer 1: iliotibial band in front, biceps behind, and the common peroneal nerve beside the biceps.', INSALL('1.70', '36')),
      fig('insall-1-73-lateral-retinaculum', 'The lateral retinaculum, which holds the patella to the iliotibial band.', INSALL('1.73', '38')),
      fig('insall-1-71-lateral-layer3', 'Layer 3 and the anterolateral ligament, with MRI views.', INSALL('1.71', '37')),
      facts(
        ['Popliteus unlocks the straight knee.', 'With the foot on the ground it turns the femur outward. This undoes the last twist of extension, and the knee can bend.'],
        ['The iliotibial band is tight mainly in extension.', 'In extension it lies anterior to the axis of the knee and holds the lateral side. So a knee that is tight laterally only when straight often needs an iliotibial band release.']
      ),
      ifthen('Lateral side tight in a valgus knee', [
        ['Tight only in extension', 'Think of the iliotibial band and the posterolateral capsule', 'Both are stretched when the knee is straight.'],
        ['Tight in flexion too', 'Think of the LCL and popliteus', 'They stay tight through the range. Release them last.']
      ], 'Insall & Scott ch. 150, pp. 1702–1705.'),
      link('/topic/tka-gap-balancing', 'Which structure to release, and in what order', 'Gap balancing')
    ] },
    { id: 'danger', title: 'Nerves and vessels: what you must not hit', blocks: [
      table('Four structures, four moments of danger', ['Structure', 'Where it is', 'When it is at risk'], [
        ['Popliteal artery', 'On the posterior capsule, near the midline', 'Tibial cut, posterior release, retractor posterior to the tibia'],
        ['Common peroneal nerve', 'Beside the biceps, then around the fibular neck', 'Lateral release, and correction of valgus with a contracture'],
        ['Infrapatellar branch', 'Crosses below the patella', 'Every anterior incision: a numb patch'],
        ['Lateral superior genicular artery', 'At the upper outer edge of the patella', 'Lateral release']
      ], 'Insall & Scott ch. 1, pp. 40–45; Campbell ch. 7, p. 436.'),
      fig('insall-1-81-popliteal-fossa', 'The popliteal fossa. Nerve, vein and artery lie on top of each other, and the artery is the deepest.', INSALL('1.81', '43')),
      fig('insall-1-83-popliteal-artery', 'Branches of the popliteal artery. At the joint line the artery rests directly on the posterior capsule.', INSALL('1.83', '44')),
      fig('insall-1-79-anterior-nerves', 'Anterior knee. The infrapatellar branch crosses the midline below the patella.', INSALL('1.79', '42')),
      fig('insall-1-87-genicular-anastomosis', 'The ring of vessels around the patella: four genicular arteries, joined from above and below.', INSALL('1.87', '46')),
      how(
        ['Use the more lateral of two old scars', 'The skin gets most of its blood from the medial side.', 'A cut on the medial side leaves the strip between the scars without its supply.'],
        ['Keep the skin flaps thick', 'Lift skin and fascia together.', 'The vessels to the skin run just above the fascia. A thin flap leaves them behind.'],
        ['Bend the knee before you work posteriorly', 'The vessels move away a little, and the capsule relaxes.', 'It helps, but it is not a guarantee. Stay on bone.']
      ),
      warn('The inferior medial genicular artery passes under the MCL, about two fingerbreadths below the joint line. A long medial release often meets it. Coagulate it.')
    ] }
  ]
});

