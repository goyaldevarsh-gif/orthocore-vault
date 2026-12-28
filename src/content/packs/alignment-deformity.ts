import { APLEY_FIG as APLEY, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const alignmentDeformity = pack({
  id: 'alignment-deformity-guide', title: 'Alignment and Deformity: Find the Crooked Bone', place: 'implantScience', updated: '2026-12-23',
  summary: 'Read a long leg film in two minutes, find where the bend really is, and decide: correct inside the joint or cut the bone',
  aliases: ['deformity analysis', 'CORA', 'centre of rotation of angulation', 'mechanical axis', 'anatomical axis', 'mLDFA', 'MPTA', 'HKA angle', 'long leg film', 'scanogram', 'extra-articular deformity', 'constitutional varus', 'malunion and TKR', 'varus', 'valgus', 'Hueter-Volkmann', 'osteotomy rules', 'femoral bowing'],
  badges: ['Insall & Scott', 'Apley'],
  basis: 'Insall & Scott 6th ed. ch. 148 and 164 · Apley 10th ed. ch. 12',
  tagline: 'First ask where it bends. Then ask how much. Only then ask how to correct it.',
  stats: [
    ['0 ± 3°', 'Classic aim for the whole leg after TKR', 'ok', 'Load is spread over both sides. The best proven aim, although newer series show good results outside it too.'],
    ['32% and 17%', 'Healthy men and women born to be 3° or more in varus', 'info', 'Bellemans, 250 young people without knee trouble. A straight leg is not normal for everyone.'],
    ['20° / 30°', 'Limit in femur / tibia for correcting inside the joint', 'warn', 'Below this the bend can usually be hidden in the bone cuts, if it is not close to the joint. Some authors stop at 15 degrees.'],
    ['1 thing', 'you must not cut: the seat of a side ligament', 'danger', 'If the corrected cut would remove the epicondyle, the ligament goes with it. Then the bone needs its own osteotomy.']
  ],
  look: ['Full-length standing film, hip to ankle, patella facing forward.', 'Is the bend in the joint, in the femur, in the tibia, or in two places?'],
  act: [
    ['Draw the line of load from hip centre to ankle centre.', 'Where it crosses the knee tells you how bad it is. It does not tell you where the bend is.'],
    ['Measure femur and tibia apart.', 'Each bone has its own angle to the joint line. The abnormal one is the culprit.']
  ],
  flags: [
    ['The line may be normal although two bones are bent.', 'One bend cancels the other. The joint line is then oblique and will be loaded badly.'],
    ['Old plate, long hip stem or closed canal: your rod will not pass.', 'Plan navigation, extramedullary guides or a robot before the day of surgery.']
  ],
  numbers: ['Femur, lateral side (anatomical axis): 80 ± 2°.', 'Tibia, medial side: 87 ± 2°.', 'Neck–shaft: 128 ± 3°.'],
  key: [
    ['The nearer the bend to the knee, the more it matters.', 'A bend of 10 degrees just above the knee changes the joint line fully. The same bend near the hip changes it only a little.'],
    ['Femoral correction inside the joint opens only the extension gap.', 'The distal cut is not used in flexion. So you may balance the straight knee and spoil the bent knee.'],
    ['Tibial correction changes both gaps.', 'The tibia is used in every position. This is why tibial deformity is easier.'],
    ['A little looseness on the lateral side is tolerated, on the medial side not.', 'Muscles and the iliotibial band protect the lateral side. Nothing protects the medial side.']
  ],
  glance: [
    sequence('Two-minute analysis', 'Is the film true?', 'Line of load', 'Femur angle', 'Tibia angle', 'Joint gap angle', 'Name the culprit'),
    cards('Where is the bend?', ['Disc', 'In the joint', 'Lost cartilage. TKR corrects it', 'ok'], ['Bone', 'In the bone, far away', 'Often hidden in the cuts', 'info'], ['AlertTriangle', 'In the bone, near the knee', 'Think of osteotomy', 'warn']),
    dodont(['Compare with the other leg', 'Check for flexion contracture before you believe the film'], ['Measure on a short knee film', 'Correct a femoral bend in the tibia'])
  ],
  mistakes: [
    ['Film with the foot turned out', 'A bent, turned knee looks like varus. You plan a correction that nobody needs.', 'Patella forward, both hips and ankles on the film.'],
    ['Looking only at the line of load', 'You correct the leg in the wrong bone. The leg is straight, the joint line is oblique.', 'Always measure both bones.'],
    ['A very large wedge cut to hide a malunion', 'The side ligament is cut from its seat and the knee needs a constrained implant.', 'Draw the planned cut on the film. If it reaches the epicondyle: osteotomy.']
  ],
  from: 'Insall & Scott ch. 148 (pp. 1647–1651) and ch. 164 (pp. 1818–1822); Apley ch. 12 (pp. 325–329).',
  refs: ['insall-6e-ch148', 'insall-6e-ch164', 'insall-6e-ch121', 'apley10-ch12', 'macdessi-cpak-2021'],
  verify: [
    'Limits for correction inside the joint differ: under 20 degrees in the femur and 30 degrees in the tibia (Insall & Scott, quoting three papers), or 15 degrees in the same chapter. Both are shown.',
    'Alignment other than neutral is still debated. A tibial tray in varus had more loosening in the largest series in the chapter (Ritter, 6070 knees).',
    'Normal angles in Apley are measured to the anatomical axis. CPAK and robots use the mechanical axis (87 degrees for both bones). Do not mix them.'
  ],
  parts: [
    { id: 'normal', title: 'What is straight?', blocks: [
      p('Hang a string from the centre of the hip to the centre of the ankle. In a straight leg it passes through, or just inside, the middle of the knee. The joint line itself is not level to this string. It is tilted by about 3 degrees.'),
      quickFig('insall-148-2', 'The normal joint line is tilted by 3 degrees to the line of load.', INSALL('148.2', '1648')),
      table('Four normal angles', ['Where', 'Normal', 'Side'], [
        ['Neck and shaft of the femur', '128 ± 3°', 'Inner'],
        ['Shaft of the femur and knee line', '80 ± 2°', 'Outer'],
        ['Shaft of the tibia and knee line', '87 ± 2°', 'Inner'],
        ['Shaft of the tibia and ankle line', '89 ± 2°', 'Outer']
      ], 'Apley ch. 12, pp. 326–327.'),
      fig('apley-12-5', 'The four angles on one leg.', APLEY('12.5', '326')),
      facts(
        ['Not everybody is straight.', 'Bellemans measured healthy young adults: men on average 1.9 degrees varus, women 0.8.'],
        ['Much sport in the growing years makes more varus.', 'Pressure slows a growth plate, relief speeds it up. The medial side of the knee gets more pressure in sport (Hueter–Volkmann law).']
      ),
      fig('insall-148-4', 'Born in varus: making this leg fully straight means that the medial ligament must be released.', INSALL('148.4', '1649')),
      link('/tools/cpak', 'CPAK calculator', 'Which of nine knee types is it?')
    ] },
    { id: 'find', title: 'Find the bend', blocks: [
      how(
        ['Check the film', 'Patella forward, knee straight, hip and ankle visible.', 'A bent or turned knee gives a false bow.'],
        ['Line of load', 'Inside the middle: varus. Outside: valgus.', 'It screens. It does not locate.'],
        ['Angle of the femur', 'Compare with the other leg and with normal.'],
        ['Angle of the tibia', 'The same.'],
        ['Angle between the two joint surfaces', 'Normally almost parallel.', 'Opens when cartilage is lost or a ligament is loose.'],
        ['Side view', 'Look for bending forward or backward and for the tibial slope.', 'A deformity lives in three planes.'],
        ['Turn the hips and feet', 'A twist is not visible on any plain film. CT if in doubt.'])
      ,
      fig('apley-12-4', '(a) One bend moves the line of load. (b) Two bends can cancel each other, and the line looks normal.', APLEY('12.4', '326')),
      p('Now find the exact point. Draw the axis of the piece above and the axis of the piece below. They cross at the CORA, the centre of rotation of angulation.'),
      quickFig('apley-12-6', 'CORA: where the two axes cross.', APLEY('12.6', '327')),
      facts(
        ['CORA and visible bend at the same level: only an angle.', 'One osteotomy there makes it straight.'],
        ['CORA at another level: the pieces are also shifted.', 'The bone has an angle and a step. Turn around the CORA, but you may cut at the visible bend.'],
        ['CORA outside the bone: more than one bend.', 'Look for the second one.']
      )
    ], more: [
      fig('apley-12-7', 'The hinge on the lateral edge opens a wedge. Further out it also makes the bone longer.', APLEY('12.7', '328')),
      fig('insall-121-1', 'The longer a knee stays bowed, the more the lateral ligaments stretch: single, double and triple varus.', INSALL('121.1', '1324'))
    ] },
    { id: 'decide', title: 'Inside the joint or osteotomy?', blocks: [
      p('A malunited femur or a bowed tibia can often be corrected during the TKR itself, by cutting a crooked wedge from the joint. It is one operation, no bone has to heal. But it has a price: the ligaments.'),
      ifthen('Decide', [
        ['Femur below 20°, tibia below 30°, bend not near the knee', 'Correct inside the joint', 'One operation, quick rehabilitation.'],
        ['Planned cut goes through the epicondyle', 'Osteotomy', 'The ligament would be cut from its seat.'],
        ['Bend very near the joint, or very large', 'Osteotomy, together with the TKR or before it', 'The nearer, the more it upsets the ligaments.'],
        ['Canal closed by plate, nail or stem', 'Navigation, robot or guides outside the bone', 'The rod cannot pass.'],
        ['Bend in the tibia only', 'Easier: wedge in the joint', 'Changes flexion and extension equally.']
      ], 'Insall & Scott ch. 164, pp. 1818–1820.'),
      quickFig('insall-164-2', 'A, old femoral fracture. Correcting it in the joint would cost the lateral ligament. B, osteotomy held by a long stem. C, healed after 3 years.', INSALL('164.2', '1820')),
      fig('insall-164-4', 'Old plate in the way. With navigation it could stay inside.', INSALL('164.4', '1821')),
      warn('Skin first. Old scars and a second cut for the osteotomy can kill the skin bridge between them. Plan the incision with the osteotomy.'),
      otTips('Insall & Scott ch. 164, pp. 1818–1822.',
        ['Draw both cuts on the long film', 'If one cut passes a ligament seat, change the plan at home, not in theatre.'],
        ['Have stems ready', 'A stem across the osteotomy is your internal splint.'],
        ['Have a constrained insert ready', 'After a big wedge the ligaments may not balance.'],
        ['Check rotation twice', 'A malunion is rarely only sideways. The posterior condyles may mislead you: use the epicondylar line as well.'])
    ] },
    { id: 'target', title: 'Which line shall I aim for?', blocks: [
      p('For 40 years the answer was: straight for everybody. Today the question is open. But one warning stays the same in all studies.'),
      table('What the series say', ['Study', 'Result'], [
        ['Mayo, 398 knees, 15 years', 'Straight: 15.4% revised. Not straight: 13%. No difference'],
        ['Bonner, 501 knees, 15 years', 'No difference'],
        ['Vanlommel, 132 varus knees', 'Mild varus left: better scores than fully straight. Over 6 degrees: worse'],
        ['Ritter, 6070 knees', 'Tibial tray in varus: 3.3 to 4.7% loosening. Tray straight: 0 to 0.2%']
      ], 'All from Insall & Scott ch. 148, pp. 1650–1651.'),
      facts(
        ['A little varus of the leg can be accepted. Varus of the tray is the risky part.', 'The tray sits on soft bone. If it leans inward, the medial bone is crushed.'],
        ['Mechanical cuts move the lateral joint line down.', 'The metal is thicker than the bone that was removed there. This can tighten the patella in bending.']
      ),
      fig('insall-148-7', 'Left on purpose in the patient’s own 3 degrees of varus.', INSALL('148.7', '1650')),
      pearl('If you are still learning: aim for straight with an even gap. It is forgiving and best proven. The finer philosophies need precise tools.'),
      remember(['FILM, LINE, TWO ANGLES, CULPRIT', 'The order in which you read every long leg film.']),
      link('/topic/tka-bone-cuts-alignment', 'Mechanical, kinematic, functional alignment'), link('/topic/tka-deformity-correction', 'Releasing varus and valgus knees'), link('/topic/thr-special-hips-guide', 'Deformed femur in THR')
    ] }
  ]
});
