import { CAMPBELL_FIG, EO_FIG, INSALL_FIG, SCOTT_FIG } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, pack, quickFig, sequence } from './kit';
import { tool } from './instr-kit';

const INS = (f: string, pg: string) => INSALL_FIG(f, pg);
const EO = (f: string, pg: string) => EO_FIG(127, f, pg);

export const tkrInstruments = pack({
  id: 'tkr-instruments-guide', title: 'TKR Instruments: What Each Tool Does and When to Use It', place: 'kneeSurgery', updated: '2026-12-27',
  summary: 'Every instrument in a total knee tray: what it is, how it works, what it is for, which one to choose and when, with a picture of each',
  aliases: ['tkr instruments', 'tka instruments', 'knee replacement instruments', 'knee replacement tray', 'cutting block', 'cutting guide', 'intramedullary guide', 'im rod', 'extramedullary guide', 'em guide', 'tibial stylus', 'ankle clamp', 'spacer block', 'drop rod', 'alignment rod', 'laminar spreader', 'lamina spreader', 'tensiometer', 'ap sizing guide', 'femoral sizer', 'four in one block', '4 in 1 block', 'chamfer guide', 'notch guide', 'box cut guide', 'trial component', 'tibial template', 'tibial punch', 'tibial broach', 'patellar clamp', 'patellar jig', 'patella caliper', 'oscillating saw', 'reciprocating saw', 'saw blade', 'osteotome', 'slap hammer', 'extractor', 'cement gun', 'pulse lavage', 'tourniquet', 'Hohmann retractor', 'bent Hohmann', 'knee retractor', 'custom cutting block', 'patient specific instruments', 'PSI'],
  badges: ['Insall & Scott ch. 140', 'Scott TKA ch. 2, 13, 17', 'Campbell ch. 7'],
  basis: 'Insall & Scott Surgery of the Knee 6e ch. 85, 98, 129, 140 · Scott: Total Knee Arthroplasty, 3e ch. 2, 13, 17 · Campbell’s Operative Orthopaedics ch. 7',
  tagline: 'Each tool answers one question: where to cut, how much to cut, how tight is the gap, or where to put the implant. Know the question and the tool is easy.',
  stats: [
    ['3°', 'Built-in flexion of the usual distal femoral guide', 'op', 'Insall ch. 140: the standard distal femoral cutting guide has 3° of built-in flexion.'],
    ['3°', 'External rotation set on the AP sizing guide', 'op', 'Insall ch. 140: in a varus knee the femoral rotation is set at 3° external, up to 5° if the lateral condyle is deficient.'],
    ['90°', 'Tibial cut to the tibial mechanical axis', 'info', 'Insall ch. 140: the ideal tibial cut is 90° to the mechanical axis of the tibia in the coronal plane, with a slight posterior slope.'],
    ['2', 'Ways to find the tibial axis: inside the bone or outside the leg', 'info', 'Scott ch. 2 and Insall ch. 140 describe an intramedullary and an extramedullary tibial guide.']
  ],
  look: [
    ['Before skin: the full tray is in the room, the sizes templated, the saw blades new, the tourniquet cuff fitted and the suction working.', 'A missing size or blade found after the knee is open delays the case. Our own point from how trays are used.'],
    ['Know which cut each guide makes before you pin it: distal femur, AP sizing, four-in-one, notch, tibia, patella.', 'Insall ch. 140 lists the cuts in a fixed order, each with its own guide.']
  ],
  act: [
    ['Set the femoral IM guide to the valgus angle measured on the long-leg film (often 5 or 6°).', 'Insall ch. 140.'],
    ['Check the tibial cut with a spacer block and a drop rod aimed at the centre of the ankle.', 'Insall ch. 140: if the rod is not over the ankle centre, look at the tibial cut again.'],
    ['Put in the thinnest trial insert first, then add.', 'Scott ch. 2: start thin and go up.']
  ],
  flags: [
    ['A guide that wobbles on the bone or is pinned on an osteophyte.', 'Every later cut copies the error. Our own point from the guide principle in Insall ch. 140.'],
    ['Saw blade cutting into the MCL or the patellar tendon.', 'Scott ch. 13: a retractor is placed exactly at the level of the cut to protect the MCL.']
  ],
  numbers: ['IM guide: 3° built-in flexion. Femoral valgus from the film, often 5 to 6°.', 'AP guide: 3° external (up to 5°). Tibia: 90° to axis. Patella: leave more than 12 mm.'],
  key: [
    ['Every guide copies the one before it. A wrong first reference makes every cut wrong.', 'Insall ch. 140: each guide is pinned to a surface cut by the previous step.'],
    ['Check the tibial cut and the rod over the ankle before you go on to the femur.', 'Insall ch. 140: the spacer block with drop rod confirms the tibial cut.'],
    ['Intramedullary guides are used on the femur. Extramedullary or intramedullary guides on the tibia.', 'Insall ch. 140 (femoral IM guide, tibial EM guide) and Scott ch. 2 (EM tibial guide).'],
    ['If the knee cannot extend with the spacer, release the posterior capsule first. Do not use a thinner tibial tray.', 'Insall ch. 140: a thinner tray gives flexion laxity.']
  ],
  glance: [
    cards('Which question, which tool', ['Ruler', 'Where is the axis?', 'IM rod (femur), EM guide or IM rod (tibia), ankle clamp', 'info'], ['Scissors', 'Where to cut?', 'Distal, 4-in-1, notch, tibial and patellar cutting guides', 'op'], ['Scale', 'How tight is it?', 'Spacer blocks, laminar spreaders, trial inserts', 'ok'], ['ShieldCheck', 'Does it fit?', 'Trials, template, calipers, patellar gauge', 'info']),
    sequence('Order of the guides in a standard TKR', 'Tourniquet and retractors', 'Femoral entry, IM rod, distal cut', 'AP sizing, rotation pins, 4-in-1 cuts', 'Tibial guide, tibial cut, spacer and drop rod', 'Notch guide, trials, tibial template', 'Patellar cut, lavage, cement'),
    dodont(['Pin each guide on flat, clean bone', 'Check with a drop rod', 'Protect the MCL and tendon before every saw pass'], ['Trust a guide sitting on an osteophyte', 'Use force when a trial does not seat', 'Thin the tibial tray to fix a tight extension'])
  ],
  mistakes: [
    ['Pinning a cutting guide on an osteophyte or soft tissue', 'The cut is off by the thickness of the lump, and every later cut copies it.', 'Clear osteophytes and remove tissue under the guide first. Check the guide is flat.'],
    ['Skipping the spacer block and drop-rod check after the tibial cut', 'A varus or valgus tibial cut passes unnoticed and shows up as a tight or loose gap.', 'Put in the spacer block with the drop rod and confirm the rod points at the ankle centre before you cut the femur.'],
    ['Using a thinner tibial tray when the knee will not extend', 'The gap opens in flexion, so the knee is loose in flexion.', 'Release the posterior capsule first, then, if still tight, a small extra distal femoral cut (Insall ch. 140).']
  ],
  from: 'Insall & Scott 6e ch. 85, 98, 129, 140; Scott TKA 3e ch. 2, 13, 17; Campbell ch. 7.',
  refs: ['insall-6e-ch140', 'insall-6e-ch85', 'insall-6e-ch98', 'insall-6e-ch129', 'scott-tka-3e-ch2', 'scott-tka-3e-ch13', 'scott-tka-3e-ch17', 'campbell-2021-ch7', 'varshney-2016', 'neder-2025-tourniquet', 'ramirez-2025-lavage', 'wu-2025-tensor'],
  verify: [
    'Osteotome size for notch osteophytes: Insall ch. 140 names a ¾-inch straight osteotome, Scott ch. 2 a ⅜-inch osteotome for intercondylar osteophytes. Both are shown.',
    'Tourniquet pressure: Scott uses about 250 mmHg (up to 325 for a venous effect). Insall ch. 85 favours a pressure based on the limb occlusion pressure plus 50 to 75 mmHg. Both are shown, not ranked.',
    'The cement-gun figure comes from the unicompartmental chapter (Insall ch. 129); the gun is the same for a TKR. The reciprocating-saw figure comes from a Scott chapter on a unicompartmental cut.',
    'Pulse lavage: the picture shows the result (clean bone before and after), not the lavage tool. We have no photograph of the lavage handpiece itself that matches a source we opened.',
    'Oscillating saw: no photograph of the oscillating saw in a total knee was found in our books or in open papers. The saw part keeps the reciprocating-saw figure from the unicompartmental chapter and says so.',
    'Maker sizes, saw speeds and blade thicknesses are not in our sources and are left out. Brand names in the figure captions are not used.'
  ],
  parts: [
    { id: 'which', title: 'Which one, and when', refs: ['insall-6e-ch140', 'scott-tka-3e-ch2'], blocks: [
      quickFig('instr-ins-140-17-spacer-drop-rod', 'A spacer block and drop rod in the flexion space. The rod should point at the centre of the ankle, which confirms the tibial cut.', INS('140.17', '1537')),
      ifthen('Which one, and when', [
        ['Femur: finding the axis', 'Use the intramedullary (IM) rod through a hole above the PCL origin. Set it to the valgus angle from the film.', 'Insall ch. 140 and Scott ch. 2: the IM rod references the femoral shaft, which the eye cannot see.'],
        ['Tibia: finding the axis', 'Use an extramedullary (EM) guide with an ankle clamp. Use an IM tibial rod only if the system and anatomy suit it.', 'Scott ch. 2 and Insall ch. 140 describe the EM guide with the ankle clamp. An IM tibial rod is the alternative.'],
        ['Femoral rotation', 'Use the AP sizing guide with its two feet on the posterior condyles, then set 3° external.', 'Insall ch. 140.'],
        ['Is the tibial cut right?', 'Use the spacer block with a drop rod. The rod must be over the ankle centre.', 'Insall ch. 140.'],
        ['Lateral side tight in a valgus knee', 'Use the laminar spreader to tension it before releasing.', 'Insall ch. 140: laminar spreaders tension the lateral structures before pie-crusting.'],
        ['Patella thin', 'Measure with calipers and leave more than 12 mm of bone.', 'Insall ch. 140.'],
        ['Hard sclerotic tibial bone', 'Use a wide blade first, then a narrow blade or osteotome, and brace the arm on the tibia.', 'Scott ch. 2: bracing the arm on the tibia stops the saw cutting out of sclerotic bone.']
      ])
    ] },
    tool('tourniquet', 'Tourniquet', { file: 'instr-ins-85-1-tourniquet-cuff', cap: 'A straight cuff does not fit a conical thigh (left). A wide curved cuff fits better (right). Drawing.', credit: INS('85.1', '1064') }, [
      ['What it is', 'An air-filled cuff on the upper thigh that stops blood flow to the leg so the field is dry.', 'Insall ch. 85, The Pneumatic Tourniquet.'],
      ['How it works', 'The cuff pressure is raised above the pressure that stops the artery. The leg is raised for about 30 seconds before it is inflated.', 'Scott ch. 2: elevate the limb for 30 seconds.'],
      ['Use', 'Scott uses it for exposure (under 5 minutes) and for cementing (about 15 minutes), at about 250 mmHg, up to 325 for a venous effect.', 'Scott ch. 2.'],
      ['Choose', 'A wide, curved (conical) cuff on padding without wrinkles for a conical thigh. Insall ch. 85 favours a pressure of the limb occlusion pressure plus 50 to 75 mmHg, or 75 to 100 mmHg above systolic if it cannot be measured.', 'Insall ch. 85.'],
      ['Watch', 'Do not use it on a short, very fat thigh or in severe vascular disease.', 'Scott ch. 2.']
    ], ['insall-6e-ch85', 'scott-tka-3e-ch2', 'neder-2025-tourniquet'], [
      fig('instr-tourniquet-types', 'Types of tourniquet: A, a single pneumatic cuff. B, a double cuff, which lets you switch the inflation site. C, a sterile silicone ring. D, an Esmarch bandage.', 'Courtesy: Neder Filho AT, Campos TVO. Recommendations and protocols for the safe use of tourniquets in upper- and lower-extremity surgeries. Rev Bras Ortop 2025, Figure 3. Licence CC BY 4.0 (open access, PMC12307037).')
    ]),
    tool('retractors', 'Retractors', { file: 'scott-13-5-mcl-retractor', cap: 'The retractor stands between the MCL and the saw during the posterior femoral cut.', credit: SCOTT_FIG('13.5') }, [
      ['What it is', 'Flat or curved metal blades, such as a bent Hohmann, that hold soft tissue away from the saw.', 'Scott ch. 2 and ch. 13.'],
      ['How it works', 'The tip is placed on bone, exactly at the level of the cut, so the blade stands between the saw and the ligament.', 'Scott ch. 13: the retractor sits exactly at the level of the tibial cut.'],
      ['Use', 'Medial for the MCL, lateral bent Hohmann for the outer side, and a fork behind the tibia.', 'Scott ch. 2: the best view of the tibia uses a medial retractor, a lateral bent Hohmann and a fork behind.'],
      ['Watch', 'A retractor in the wrong place cuts the MCL or the patellar tendon with the saw.', 'Scott ch. 13.']
    ], ['scott-tka-3e-ch13', 'scott-tka-3e-ch2', 'varshney-2016'], [
      fig('scott-2-36-tibial-exposure', 'The best view of the tibia: medial retractor, lateral bent Hohmann, and a fork behind.', SCOTT_FIG('2.36')),
      fig('instr-eo-127-38-hohmann', 'A Hohmann retractor.', EO('38', '1948')),
      fig('instr-eo-127-31-smillie-retractor', 'Smillie knee joint retractors.', EO('31', '1947')),
      link('/topic/ot-setup-guide', 'Retractors and the instrument tray', 'Full tray list')
    ]),
    tool('osteotome', 'Osteotome and rongeur', { file: 'instr-scott-2-5-curved-osteotome', cap: 'A curved 1-cm osteotome dissects a plane between the deep medial collateral ligament and the proximal tibia (shown here for exposure).', credit: SCOTT_FIG('2.5') }, [
      ['What it is', 'A chisel with a flat blade, straight or curved, used with a mallet.', 'Scott ch. 2 and Insall ch. 140.'],
      ['How it works', 'The sharp edge shaves bone. A curved blade follows the back of the condyle.', 'Insall ch. 140: a curved osteotome for posterior osteophytes.'],
      ['Use', 'Straight for notch osteophytes, curved for posterior osteophytes.', 'Insall ch. 140.'],
      ['Choose', 'Sources differ on the size. Insall ch. 140 names a ¾-inch straight osteotome, Scott ch. 2 names ⅜-inch for the intercondylar notch.', 'Both books are shown, not ranked.'],
      ['Watch', 'Remove back osteophytes before you balance, because they tent the capsule and tighten the knee.', 'Insall ch. 140 and Scott ch. 2 remove posterior osteophytes as part of balancing.']
    ], ['scott-tka-3e-ch2', 'insall-6e-ch140']),
    tool('femoral-entry', 'Femoral entry drill and IM rod', { file: 'instr-ins-140-14-femoral-im-guide', cap: 'The femoral intramedullary guide is in place. The distal cutting guide is pinned to the distal femur with 3° of built-in flexion.', credit: INS('140.14', '1536'), quick: true }, [
      ['What it is', 'A drill that makes a hole in the femur, and a long rod that passes into the canal.', 'Scott ch. 2 and Insall ch. 140.'],
      ['How it works', 'The rod lines up with the shaft of the femur. The cutting guide fixed to it is then set to the valgus angle.', 'Insall ch. 140: the IM guide is set to the valgus angle from the radiograph.'],
      ['Use', 'Entry about 1 cm above the PCL origin, a few mm medial to the notch centre. Start with a gouge, drill with a ⅜-inch drill, pass a ¼-inch fluted rod.', 'Scott ch. 2.'],
      ['Choose', 'If the rod will not pass, use a smaller rod first to show the direction, then the larger one. The hole must be larger than the rod.', 'Scott ch. 2 (Fig 2.11).'],
      ['Watch', 'Vent the hole to lower pressure in the canal. Use a slap hammer to take out the guide.', 'Insall ch. 140: the hole is routinely vented.']
    ], ['insall-6e-ch140', 'scott-tka-3e-ch2'], [
      fig('instr-scott-2-11-ic-rod', 'Putting in an undersized rod (circle) shows how to re-aim the larger rod so that it passes more easily.', SCOTT_FIG('2.11'))
    ]),
    tool('ap-sizing', 'AP sizing guide', { file: 'instr-ins-140-15-ap-sizing-guide', cap: 'The anteroposterior sizing guide is pinned in place. Both feet touch the posterior condyles, the front boom lies on the front of the femur.', credit: INS('140.15', '1536') }, [
      ['What it is', 'A block with two feet and a front arm (boom) that measures femur size and sets rotation.', 'Insall ch. 140.'],
      ['How it works', 'The body sits on the cut distal femur, both feet on the posterior condyles, the boom on the front cortex at the start of the lateral trochlear upslope.', 'Insall ch. 140.'],
      ['Use', 'Two headless pins are placed at 3° external rotation (up to 5° if the lateral condyle is deficient) and checked parallel to the epicondylar axis.', 'Insall ch. 140.'],
      ['Watch', 'The boom must not rest on an osteophyte or a hollow.', 'Insall ch. 140.']
    ], ['insall-6e-ch140']),
    tool('four-in-one', 'Four-in-one (AP and chamfer) cutting guide', { file: 'instr-ins-140-16-four-in-one', cap: 'The four-in-one femoral guide of the right size is pinned to the distal femur. Front, back and chamfer cuts are made through it.', credit: INS('140.16', '1537') }, [
      ['What it is', 'A block with slots that guides four saw cuts: front, back and two chamfers.', 'Insall ch. 140.'],
      ['How it works', 'It is pinned over the two rotation pins, so it takes on the rotation you set.', 'Insall ch. 140.'],
      ['Use', 'Cuts are made in sequence through the slots. A slotted guide holds the blade. An open guide only checks the cut.', 'Scott ch. 2 (Fig 2.23): chamfer cut through a slotted guide, and an open guide confirms its accuracy.'],
      ['Watch', 'Protect the collaterals while cutting. Front cut first, and avoid notching the front cortex.', 'Insall ch. 140 and Scott ch. 2: the main concern with the front cut is not notching the anterior cortex.']
    ], ['insall-6e-ch140', 'scott-tka-3e-ch2'], [
      fig('instr-scott-2-21-ap-cutting-jig', 'The front cut (A) and the back cut (B) made through the cutting jig.', SCOTT_FIG('2.21')),
      fig('instr-scott-2-23-chamfer-guide', 'A: the chamfer cut through a slotted guide. B: an open guide confirms that the cut is flat.', SCOTT_FIG('2.23'))
    ]),
    tool('notch-guide', 'Notch (box) cutting guide', { file: 'instr-ins-140-19-notch-guide', cap: 'The notch guide of the right size is placed slightly lateral to the midpoint.', credit: INS('140.19', '1538') }, [
      ['What it is', 'A guide that marks the box for a posterior-stabilised femoral component.', 'Insall ch. 140 is a PCL-substituting technique.'],
      ['How it works', 'It is set slightly lateral of the midline, never medial. The box is cut with a mill, an oscillating or reciprocating saw, or an osteotome.', 'Insall ch. 140.'],
      ['Use', 'Only when the implant is posterior-stabilised. Lateral placement lowers the risk of medial condyle fracture and helps patellar tracking.', 'Insall ch. 140.'],
      ['Watch', 'Never place the box medially.', 'Insall ch. 140.']
    ], ['insall-6e-ch140']),
    tool('femoral-trial', 'Femoral trial and inserter', { file: 'instr-scott-2-24-femoral-trial', cap: 'The femoral trial is applied for the first time.', credit: SCOTT_FIG('2.24') }, [
      ['What it is', 'A copy of the final implant that is easy to put on and take off.', 'Scott ch. 2.'],
      ['How it works', 'It is held firmly in an inserter, with an extension force so that it seats.', 'Scott ch. 2.'],
      ['Use', 'Test fit, size, and range of motion before cement.', 'Scott ch. 2.'],
      ['Watch', 'Femoral components tend to go into flexion when first applied.', 'Scott ch. 2 gives two reasons, among them a trochlear cut that diverges slightly.']
    ], ['scott-tka-3e-ch2']),
    tool('tibial-guide', 'Tibial guides: EM guide, ankle clamp, stylus', { file: 'instr-ins-140-13-em-tibial-guide', cap: 'The extramedullary tibial guide in place for the tibial cut.', credit: INS('140.13', '1535'), quick: true }, [
      ['What it is', 'A rod parallel to the tibia, held at the ankle by a clamp, with a cutting block on top and a stylus that sets cut depth.', 'Scott ch. 2.'],
      ['How it works', 'The guide is applied slightly medial of centre, because soft tissue lies there. The ankle end is moved up to 6 mm medially, over the anterior tibial crest, as the ankle centre is about 3 mm medial to the midpoint between the malleoli.', 'Scott ch. 2.'],
      ['Use', 'The stylus is hooked on the high or low side. Scott usually removes 10 mm from the more prominent plateau, or 0 to 2 mm from the deficient side.', 'Scott ch. 2.'],
      ['Choose', 'Do not use the foot or second metatarsal as the landmark. Insall also gives an ankle centre offset of 5 to 10 mm, so books differ here.', 'Scott ch. 2. The books disagree: see the checks list.'],
      ['Watch', 'The ideal cut is 90° to the tibial axis in the coronal plane with a slight posterior slope. Do not take more than 12 to 13 mm from the lateral side.', 'Insall ch. 140 and Scott ch. 2.']
    ], ['scott-tka-3e-ch2', 'insall-6e-ch140'], [
      fig('instr-scott-2-33-em-guide', 'Extramedullary tibial guides are usually applied slightly medial of centre.', SCOTT_FIG('2.33')),
      fig('instr-scott-2-34-ankle-clamp', 'The distal ankle adjustment moves up to 6 mm medially and is centred over the anterior crest of the tibia.', SCOTT_FIG('2.34')),
      fig('instr-scott-2-32-tibial-stylus', 'The stylus measures how much tibia is cut, from the high or the low side.', SCOTT_FIG('2.32'))
    ]),
    tool('saws', 'Saws and blades', { file: 'instr-scott-17-8-recip-saw', cap: 'A reciprocating saw makes the vertical cut of a unicompartmental knee. A TKR also uses an oscillating saw.', credit: SCOTT_FIG('17.8') }, [
      ['What it is', 'Powered saws: oscillating (side to side) and reciprocating (back and forth).', 'Scott ch. 2 and ch. 17.'],
      ['How it works', 'A thin blade runs through a slot in the cutting guide, which keeps the cut flat.', 'Insall ch. 140.'],
      ['Use', 'Wide blade first, then a narrow blade or an osteotome to finish near the PCL.', 'Scott ch. 2.'],
      ['Choose', 'To protect the PCL, cut a slot and use a 1 cm osteotome, or keep a wedge of tibial spine.', 'Scott ch. 2.'],
      ['Watch', 'Brace the arm on the tibia so that the saw cannot cut out of sclerotic bone. A retractor guards the MCL.', 'Scott ch. 2 and ch. 13.']
    ], ['scott-tka-3e-ch2', 'scott-tka-3e-ch17']),
    tool('spacer-block', 'Spacer block and drop rod', { file: 'instr-ins-140-18-spacer-extension', cap: 'The same spacer block is used in extension.', credit: INS('140.18', '1537') }, [
      ['What it is', 'A metal block of known thickness that fills the gap between femur and tibia, with a rod that drops to the ankle.', 'Insall ch. 140.'],
      ['How it works', 'In flexion the rod shows if the tibial cut is square. In extension the same block shows if the gap is the same on both sides.', 'Insall ch. 140.'],
      ['Use', 'Put it in extension, then apply varus and valgus stress. Aim for even tension.', 'Insall ch. 140.'],
      ['Choose', 'If the knee will not extend with the spacer: release the posterior capsule, then a small extra distal femoral cut if needed.', 'Insall ch. 140.'],
      ['Watch', 'A thinner tibial tray is not acceptable, because it gives flexion laxity.', 'Insall ch. 140.']
    ], ['insall-6e-ch140']),
    tool('spreader', 'Laminar spreader and tensor', { file: 'instr-ins-98-6-laminar-spreaders', cap: 'Laminar spreaders placed in the knee joint give a view of the posteromedial and posterolateral capsule.', credit: INSALL_FIG('98.6', '1120', 'The chapter is on local anaesthetic infiltration; the figure shows the spreaders in the joint.') }, [
      ['What it is', 'A pair of jaws opened with a ratchet that spreads the femur and tibia apart.', 'Insall ch. 140.'],
      ['How it works', 'It stretches the ligaments evenly so that you can see the gap shape.', 'Scott ch. 2.'],
      ['Use', 'In the lateral space at 90° flexion. In valgus knees, tension the lateral side before pie-crusting with a no. 15 blade.', 'Insall ch. 140.'],
      ['Choose', 'Scott uses a calibrated spreader at about 20 lb, and finds that over 90% of knees end at about 5° external rotation to the posterior condylar line.', 'Scott ch. 2.'],
      ['Watch', 'Too much force opens the gap on a loose side and gives a false rotation.', 'Our own point, from the principle that spreaders measure tension.']
    ], ['insall-6e-ch140', 'scott-tka-3e-ch2', 'insall-6e-ch98', 'wu-2025-tensor'], [
      fig('instr-pmc-mechanical-tensors', 'Six designs (A to F) of mechanical tensor, a device that spreads the knee with a known force and reads the gap.', 'Courtesy: Wu XD, Zhang Y, Ma Z, et al. From empirical to analytical: soft-tissue tension gauging in total knee arthroplasty. Knee Surg Relat Res 2025, Figure 2. Licence CC BY 4.0 (open access, PMC12487167).'),
      facts(
        ['A tensor spreads the femur and tibia with a controlled force, on the medial and lateral side together or one at a time, and measures the gap.', 'Wu 2025: the tensors were designed to apply controlled distraction equally to both compartments and to quantify the force.'],
        ['Many have a see-saw plate that rocks to show imbalance and a gauge, dial or calliper that reads the gap or angle.', 'Wu 2025: the common parts of a mechanical tensor.']
      )
    ]),
    tool('tibial-template', 'Tibial template, drill guide and broach', { file: 'instr-ins-140-20-tibial-template', cap: 'The tibial template of the largest size without overhang is chosen. The handle points to the medial third of the tubercle.', credit: INS('140.20', '1538') }, [
      ['What it is', 'A metal plate in the shape of the tray that sits on the cut tibia, then a drill guide and a broach.', 'Insall ch. 140.'],
      ['How it works', 'The template is pinned, then the drill guide, then the broach makes the keel slot.', 'Insall ch. 140.'],
      ['Use', 'Choose the largest that fits without overhang, with external rotation, as far back as possible.', 'Insall ch. 140.'],
      ['Watch', 'The handle points at the medial third of the tibial tubercle.', 'Insall ch. 140.']
    ], ['insall-6e-ch140'], [link('/topic/tka-component-rotation', 'Component rotation', 'How to set the tray and femur rotation')]),
    tool('patella', 'Patellar jig, clamp and calipers', { file: 'instr-scott-2-29-patellar-jig', cap: 'The patellar cutting jig is applied.', credit: SCOTT_FIG('2.29') }, [
      ['What it is', 'A clamp that holds the patella and guides the saw.', 'Insall ch. 140 and Scott ch. 2.'],
      ['How it works', 'Set the jig to leave the pre-cut thickness minus the thickness of the button.', 'Scott ch. 2.'],
      ['Use', 'Measure with calipers. Cut medial to lateral.', 'Insall ch. 140 and Scott ch. 2.'],
      ['Watch', 'Leave more than 12 mm of bone. Do not oversize the button. If undersized, medialise.', 'Insall ch. 140 and Scott ch. 2.']
    ], ['insall-6e-ch140', 'scott-tka-3e-ch2']),
    tool('cement', 'Pulse lavage and cement gun', { file: 'instr-ins-129-12-cement-gun', cap: 'A cement gun places cement into the prepared bone. This figure is from the unicompartmental knee chapter.', credit: INS('129.12', '1443') }, [
      ['What it is', 'A pulsed jet of fluid that cleans bone, and a gun that injects cement.', 'Scott ch. 2.'],
      ['How it works', 'Lavage washes blood and loose debris out of the bone so that cement can lock into it.', 'Our own explanation of why Scott ch. 2 uses pulsatile lavage before cement.'],
      ['Use', 'Lavage except for a cementless implant. The tibia is cemented first, then the femur.', 'Scott ch. 2.'],
      ['Watch', 'Keep the knee still and apply pressure until the cement sets.', 'Insall ch. 140: pressure is held on the components.']
    ], ['scott-tka-3e-ch2', 'insall-6e-ch129', 'ramirez-2025-lavage'], [
      fig('instr-pmc-lavage-before-after', 'The cut femur and tibia before (A) and after (B) high-pressure pulsatile lavage. The marrow and debris are washed out and the bone is clean for cement.', 'Courtesy: Ramírez-Bermejo E, Fa-Binefa M, Pilco-Inga J, et al. Effect of high-pressure pulsatile lavage versus manual rinsing on bone cement penetration in total knee arthroplasty: a randomized clinical trial. Knee Surg Relat Res 2025;37:47, Figure 3. Licence CC BY 4.0 (open access, PMC12584548).'),
      link('/topic/cementing-guide', 'Cementing in full')
    ]),
    tool('slap-hammer', 'Slap hammer and extractors', { file: 'instr-camp-7-92-slap-hammer', cap: 'A slap hammer delivers a straight pull during femoral component extraction in revision, which lowers the risk of fracturing the condyle.', credit: CAMPBELL_FIG('7.92', '473') }, [
      ['What it is', 'A sliding weight on a rod that hits a stop to give a controlled pull.', 'Campbell ch. 7.'],
      ['Use', 'Taking out the IM guide, and in revision for taking out a loose femoral component.', 'Insall ch. 140 (guide removal) and Campbell ch. 7 (extraction).'],
      ['Watch', 'A straight pull protects the condyle from fracture.', 'Campbell ch. 7.']
    ], ['campbell-2021-ch7', 'insall-6e-ch140']),
    tool('navigation', 'Navigation and patient-specific blocks', { file: 'instr-camp-7-45-navigation', cap: 'Navigation markers are removable from a reference base anchored to the bone. The camera needs a clear line of sight.', credit: CAMPBELL_FIG('7.45', '442') }, [
      ['What it is', 'A camera and bone markers (navigation) or cutting blocks made from a scan before the operation (patient-specific).', 'Campbell ch. 7.'],
      ['How it works', 'Markers on the bone let the computer show cut angles live. Custom blocks copy the scan.', 'Campbell ch. 7.'],
      ['Watch', 'The camera needs a clear line of sight.', 'Campbell ch. 7.']
    ], ['campbell-2021-ch7'], [
      fig('instr-camp-7-47-custom-block', 'A custom cutting block made from a pre-operative MRI.', CAMPBELL_FIG('7.47', '443')),
      link('/topic/tkr-robotics-navigation-guide', 'Robots and navigation', 'When to use them')
    ])
  ]
});
