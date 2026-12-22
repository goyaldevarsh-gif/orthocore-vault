import { CAMPBELL_FIG as CAMPBELL, CAMPBELL_HIP_FIG as HIP, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const cementing = pack({
  id: 'cementing-guide', title: 'Cementing: The Complete Guide', place: 'implantScience', updated: '2026-12-23',
  summary: 'Bone cement from the packet to the mantle: how it works, how to mix, how to prepare the bone, TKR, THR stem and cup, antibiotic cement, cement reaction and removal',
  aliases: ['cement', 'bone cement', 'PMMA', 'polymethylmethacrylate', 'cement technique', 'cementing technique', 'cement generations', 'third generation cementing', 'vacuum mixing', 'cement gun', 'cement restrictor', 'cement plug', 'pressurisation', 'cement mantle', 'Barrack grading', 'antibiotic cement', 'BCIS', 'bone cement implantation syndrome', 'cement reaction', 'cement removal', 'canal preparation', 'femoral canal preparation', 'cement phases', 'working time', 'setting time', 'dough phase', 'taper slip', 'composite beam', 'polished tapered stem', 'Exeter', 'Charnley stem'],
  badges: ['TKR and THR', 'Step by step', 'Campbell', 'Insall & Scott'],
  basis: 'Campbell (2021) ch. 3 and 7 · Insall & Scott 6th ed. ch. 143, 144, 150 · AAGBI/BOA/BGS 2015 · Khanuja 2022 · Vaishya 2013',
  tagline: 'Cement is a grout, not a glue. Clean, dry, press, hold still.',
  stats: [
    ['Grout', 'It locks into bone. It does not stick to it', 'info', 'Cement has no adhesive power (Insall & Scott, p. 1069). It holds because it flows into the small holes of the bone and hardens there. No holes, or holes full of blood, means no grip.'],
    ['3–4 mm', 'Depth into the tibia', 'ok', 'Less than 1.5 mm gives a weak hold. Much more than 5 mm brings extra heat and makes a revision harder.'],
    ['2–4 mm', 'Mantle around a stem', 'ok', 'Campbell: 2 to 4 mm above, 2 mm below. A thin mantle cracks.'],
    ['20 min', 'Warn the anaesthetist before a cemented stem', 'danger', 'Blood pressure can fall when cement is pressed into the canal. They need time to fill the patient and to have the drugs ready.']
  ],
  look: ['Is the bone clean, dry and full of open holes?', ['Fat and marrow coming out at the neck while you press.', 'This is the sign that pressure works: cement is pushing marrow out of the bone (Campbell).']],
  act: [
    ['Wait until the cement no longer sticks to the glove.', 'Earlier it is too runny and mixes with blood. Later it does not enter the bone.'],
    ['Once the part is seated, do not move it.', 'Movement leaves a gap at the interface that never closes.']
  ],
  flags: [
    ['Sudden fall in oxygen, blood pressure or carbon dioxide during cementing: cement reaction.', 'Marrow, fat and air are pressed into the veins and reach the lung.'],
    ['Bubbles or blood at the edge when you push the cup: it is loose.', 'The interface has not locked. Take it out and cement again while you still can.']
  ],
  numbers: ['Antibiotic for prevention: under 2 g in 40 g of cement.', 'Stem goes in at about 6 minutes (Campbell).'],
  key: [
    ['A dry bed decides the result.', 'Blood lifts the cement away from the bone, and makes a layer that later becomes a radiolucent line.'],
    ['Pressure must last until the cement can resist the blood.', 'Bleeding pressure pushes back from inside the bone. If you let go early, blood fills the space.'],
    ['Polished stem slides a little. Rough stem must not.', 'These two ideas need opposite surfaces. Never mix them up.'],
    ['Cement surface and metal surface must also be clean.', 'Fat or saline on the back of the tray lowers the bond between metal and cement.'],
    ['Know the clock of your own brand.', 'Low and high viscosity cements have different waiting and working times, and a warm theatre shortens all of them.']
  ],
  glance: [
    sequence('Same order for every joint', 'Cut or ream', 'Lavage', 'Dry', 'Mix', 'Wait', 'Fill', 'Press', 'Insert', 'Hold', 'Clear'),
    cards('The clock of cement', ['Blend', 'Mixing', 'Powder and liquid become one mass', 'info'], ['Hourglass', 'Waiting', 'Sticks to the glove: do not touch', 'warn'], ['Hand', 'Working', 'No longer sticks: use it now', 'ok'], ['Lock', 'Hardening', 'Gets hot and hard: do not move', 'danger']),
    dodont(['Tell the anaesthetist before you start', 'Change gloves before you touch cement', 'Hold pressure until it is hard'], ['Put cement on wet bone', 'Rock or twist a stem as it sets', 'Leave loose cement in the joint'])
  ],
  mistakes: [
    ['Cement on a wet, fatty surface', 'Poor grip. A dark line on the first X-ray, and early loosening.', 'Pulse lavage, then dry with suction and sponges. Look again just before the cement goes in.'],
    ['Reaming away all cancellous bone', 'The canal wall is smooth. Cement cannot lock into it.', 'Stop a few millimetres before the cortex. Keep the dense cancellous bone.'],
    ['Stem in varus', 'The mantle is thin at the tip and at the calcar. It cracks there.', 'Clear bone from the trochanter side first. Aim at the medial femoral condyle.']
  ],
  from: 'Campbell ch. 3, pp. 211–221 and 295–297; ch. 7, p. 454; Insall & Scott ch. 143, 144 and 150; AAGBI 2015; Khanuja 2022.',
  refs: ['campbell-2021-ch3', 'campbell-2021-ch7', 'insall-6e-ch143', 'insall-6e-ch144', 'insall-6e-ch150', 'scott-tka-3e-ch2', 'vaishya-2013-cement', 'khanuja-2022-stems', 'aagbi-2015-cement', 'refsum-2019-cement', 'dimaria-2024-lavage', 'bistolfi-2019-cement', 'parvizi-pji-2014', 'rodriguez-merchan-revision-2015'],
  verify: [
    'Times in minutes (4 minutes to inject, 6 minutes to insert) are Campbell’s for one brand in his theatre. Always follow the leaflet of your cement and the room temperature.',
    'Penetration depth in the knee: Campbell 2–5 mm, Insall & Scott 3–4 mm, Refsum 3–5 mm. All three are shown.',
    'Routine antibiotic cement in every primary joint is debated. The books support it in revision and in high-risk patients.',
    'The generations table follows Khanuja 2022. Other authors divide the generations slightly differently.',
    'The cement reaction grades and rates are from the AAGBI/BOA/BGS 2015 guideline and are for hip fracture surgery. They are not rates for planned hip replacement.',
    'Setting temperature (82–86 °C) is a laboratory value for a lump of cement (Vaishya 2013). In the body it is lower.',
    'Cementing a new stem into a sound old mantle is common teaching. We did not read a primary source for it. That polished taper stems fail more often by fracture, and composite beams by loosening, is from Khanuja 2022.',
    'Bubble or blood test and the 6 mm cup holes are from Campbell only.',
    'Brand names are given only to explain a stem philosophy. This is not a recommendation.'
  ],
  parts: [
    { id: 'science', title: 'What cement is', refs: ['vaishya-2013-cement', 'insall-6e-ch143', 'khanuja-2022-stems'], blocks: [
      p('Think of tiles on a wall. The cement behind the tile does not glue it. It flows into the roughness, hardens, and shares the load. Bone cement does the same between metal and bone.'),
      table('Two packets', ['Powder', 'Liquid'], [
        ['Ready-made PMMA grains', 'Monomer (MMA): joins the grains together'],
        ['Benzoyl peroxide: starts the reaction', 'DMPT: speeds it up'],
        ['Barium or zirconia: makes it white on X-ray', 'Hydroquinone: stops it from setting in the bottle'],
        ['Antibiotic, if added', 'n/a']
      ], 'Vaishya R, et al. 2013.'),
      table('Four phases', ['Phase', 'What you see', 'What you do'], [
        ['Mixing', 'Wet sand, then cream', 'Mix fully, best under vacuum'],
        ['Waiting', 'Sticks to the glove, pulls strings', 'Wait. Dry the bone again now'],
        ['Working', 'Smooth, does not stick', 'Fill, press, insert'],
        ['Hardening', 'Warm, then hard', 'Hold still']
      ], 'Vaishya R, et al. 2013. The third column is our summary.'),
      table('What changes the clock?', ['Sets faster', 'Sets slower'], [
        ['Warm theatre or warm packets', 'Cold theatre or chilled packets'],
        ['Vacuum mixing', 'Large, cold implant'],
        ['Much handling in warm hands', 'Little handling']
      ], 'Vaishya R, et al. 2013. The cold implant is our remark.'),
      facts(
        ['Low viscosity: long liquid phase, short working time. High viscosity: short sticky phase, long working time.', 'Low viscosity suits a gun. High viscosity suits the knee and hand packing. Ask which one is on the table before you start.'],
        ['Keep the packets at theatre temperature for 24 hours.', 'A cold packet from the store sets late and surprises the whole team.']
      )
    ], more: [
      table('Generations: how technique grew', ['Generation', 'What was new'], [
        ['First', 'Mixed by hand, pushed in by finger. No plug, no gun'],
        ['Second', 'Plug in the canal, washed and dried canal, cement gun from below upwards'],
        ['Third', 'Vacuum or centrifuge mixing, pulse lavage, pressurising'],
        ['Fourth', 'Adds centralisers above and below, for an even mantle']
      ], 'Khanuja HS, et al. 2022.'),
      facts(['Why vacuum?', 'Air bubbles are weak points where a crack starts. Vacuum also keeps the fumes away from the staff.']),
      remember(['WASH, DRY, PRESS, STILL', 'If you remember four words from this page, take these.'])
    ] },
    { id: 'antibiotic', title: 'Antibiotic cement', refs: ['parvizi-pji-2014', 'campbell-2021-ch7', 'insall-6e-ch143', 'rodriguez-merchan-revision-2015'], blocks: [
      p('The antibiotic leaves the surface of the cement slowly. The joint gets a high dose, and the blood gets very little.'),
      table('Two different uses', ['', 'To prevent', 'To treat (spacer)'], [
        ['Dose', 'Less than 2 g per 40 g', 'High: for example tobramycin 3.6 g with vancomycin 3 g per packet'],
        ['Strength', 'Stays strong enough to hold an implant', 'Weaker, but it only has to last until the next operation'],
        ['Mixing', 'Ready-made by the factory', 'By hand in theatre'],
        ['Stays', 'For years', 'Comes out at stage two']
      ], 'Insall & Scott ch. 143; Campbell ch. 7; Springer & Parvizi ch. 3 and spacer chapter.'),
      facts(
        ['More than 2 g in a packet makes the cement weaker.', 'The powder grains leave holes. That is fine in a spacer and bad under a tray.'],
        ['Factory-mixed cement releases the drug more evenly than hand-mixed cement.', 'The grains are spread better.'],
        ['Most of the drug leaves in the first nine weeks.', 'So it covers the time of the operation and wound healing. It does not protect for life.'],
        ['The drug must survive heat.', 'This is why gentamicin, tobramycin and vancomycin are used.']
      )
    ], more: [
      ifthen('When do I ask for it?', [
        ['Revision for any reason', 'Yes', 'Campbell uses it routinely in knee revision. The risk of infection is higher.'],
        ['High-risk primary: diabetes, weak immunity, old infection', 'Reasonable', 'Higher risk, little extra harm.'],
        ['Every primary joint', 'Follow your unit', 'Common in Europe. Evidence and cost are debated.'],
        ['Allergy to the drug', 'No', 'Read the packet: gentamicin is often already inside.']
      ], 'Campbell ch. 7; Springer & Parvizi ch. 3. Row three is our summary of the debate.')
    ] },
    { id: 'canal', title: 'THR: prepare the canal', refs: ['campbell-2021-ch3', 'khanuja-2022-stems'], blocks: [
      p('The canal decides everything. If you start in the wrong place, the stem goes into varus, and no cement can save it.'),
      how(
        ['Bring the femur into view', 'From behind: bend, turn in, adduct, until the shin is vertical. A flat retractor lifts the bone.', 'You need a straight line into the canal. Muscle in the way pushes the broach into varus.'],
        ['Find the door', 'Piriformis fossa: a little behind and to the outer side of the neck centre.', 'The canal lies further back and out than it looks from the cut neck.'],
        ['Open it with the box chisel', 'Take the outer remnant of the neck.', 'Leaving this bone is the most common reason for a varus stem.'],
        ['Canal finder by hand', 'Aim at the medial femoral condyle. Let it find its way.', 'Force makes a hole in the cortex. A hand tool tells you when it touches.'],
        ['Work into the trochanter side', 'With a rasp or reamer.', 'This gives the straight line.'],
        ['Broach', '10 to 15 degrees of anteversion. Small to large. Even blows.', 'Follow the turn of the neck. If the broach stops moving, stop hitting.'],
        ['Keep a few millimetres of dense cancellous bone', 'Do not ream down to smooth cortex.', 'Cement needs a rough wall to lock into. In a cementless stem it is the opposite: the metal needs firm bone.']
      ),
      quickFig('camp-hip-3-51-box-osteotome', 'Box chisel: take away the outer part of the neck to enter in line with the shaft.', HIP('3.51', '214')),
      fig('camp-hip-3-52-canal-lateralise', 'Work into the trochanter side, so that the stem does not end in varus.', HIP('3.52', '215')),
      table('Cemented or cementless: the canal is different', ['', 'Cemented', 'Cementless'], [
        ['Aim', 'Room for 2 mm or more of cement', 'Metal tight on bone'],
        ['Cancellous bone', 'Keep it', 'Compress or remove it, down to firm bone'],
        ['Last broach', 'Larger than the stem', 'Same size or slightly smaller than the stem'],
        ['Lavage', 'Pulse, then dry', 'Gentle. Leave the bed alone'],
        ['Main danger', 'Wet bed, varus, cement reaction', 'Crack of the calcar, stem too small']
      ], 'Campbell ch. 3, pp. 214–221.')
    ], more: [
      facts(
        ['Sudden loss of resistance or a broach that goes deeper at once: think of a crack.', 'Take it out, look at the calcar, and pass a wire before you go on.'],
        ['Not sure if you are in the canal? Take a picture.', 'An X-ray in two planes costs two minutes. A hole in the femur costs far more.'],
        ['Bone thin, wide canal, old patient: this is where cement is strongest.', 'Campbell lists thin or weak cortex as the reason to cement.']
      ),
      link('/topic/ot-setup-guide', 'Position of the leg', 'How to hold the femur')
    ] },
    { id: 'stem', title: 'THR: cement the stem', refs: ['campbell-2021-ch3', 'khanuja-2022-stems', 'aagbi-2015-cement'], blocks: [
      how(
        ['Tell the anaesthetist', 'Before you wash the canal.', 'They raise the pressure and get the drugs ready.'],
        ['Plug the canal', '1 to 2 cm below the tip of the stem. Then try the stem again.', 'Without a plug the cement runs down, and you cannot build pressure. If the plug sits too high, the stem will not go home.'],
        ['Pulse lavage, brush, lavage', 'Until the fluid is clear.', 'Marrow fat that you wash out cannot go to the lung.'],
        ['Dry', 'A sponge or tampon in the canal, with suction. Adrenaline 1 in 500 000 may be added (Campbell).', 'Blood between cement and bone is the enemy.'],
        ['Mix two packets, or three in a wide canal', 'Under vacuum. New gloves.'],
        ['Fill from the bottom up', 'Gun with a long nozzle, when the cement no longer sticks to the glove. Let the cement push the nozzle out.', 'From above you trap air and blood below.'],
        ['Press', 'Seal the neck and press for about 30 seconds. Look for fat at the neck.', 'Fat coming out means that cement is going in.'],
        ['Insert the stem', 'In one slow, straight push. Set the anteversion before it is deep.', 'Turning inside the cement leaves a hollow behind the stem.'],
        ['Hold until hard', 'Do not hang the leg on it. Do not lift your hand.', 'Small movements make an invisible gap.']
      ),
      quickFig('camp-hip-3-58-cement-gun', 'Cement gun: fill from below, and let the cement push the nozzle back.', HIP('3.58', '220')),
      fig('camp-hip-3-57-canal-plug', 'The plug sits 1 to 2 cm below the tip of the stem.', HIP('3.57', '219')),
      fig('camp-hip-3-59-femoral-pressurizer', 'A seal at the neck keeps the pressure inside.', HIP('3.59', '220')),
      otTips('Campbell ch. 3, pp. 217–221.',
        ['Try the stem after the plug', 'It is the last chance to find a high plug.'],
        ['One person watches the clock', 'And says each minute aloud.'],
        ['Centraliser at least 4 mm wider than the tip', 'This leaves 2 mm of cement on each side.'],
        ['One firm blow for the head', 'On a clean, dry taper, after the cement is hard.']
      )
    ], more: [
      fig('camp-hip-3-60-manual-cement', 'No gun? Roll the cement into a sausage and push it down, with a thin suction tube in the canal to let air and blood out.', HIP('3.60', '221')),
      table('Grade the mantle on the first film (Barrack)', ['Grade', 'What you see'], [
        ['A', 'Canal fully white. No line between cement and bone'],
        ['B', 'A dark line on less than half of the interface'],
        ['C', 'A dark line on 50 to 99 percent, or holes in the mantle'],
        ['D', 'A dark line all round, or no cement below the tip']
      ], 'Barrack grading, as described in Khanuja HS, et al. 2022. Short wording is ours.'),
      p('Grades C and D loosen more often. The grade tells you about your technique, not about the implant.')
    ] },
    { id: 'philosophy', title: 'Two kinds of cemented stem', refs: ['campbell-2021-ch3', 'khanuja-2022-stems'], blocks: [
      p('A polished stem works like a wedge in wood. Each step drives it a hair deeper, and it holds tighter. A rough stem works like a rod in concrete. It must never move at all.'),
      table('Taper slip and composite beam', ['', 'Taper slip', 'Composite beam'], [
        ['Picture', 'Wedge in wood', 'Rod in concrete'],
        ['Surface', 'Highly polished', 'Matt, rough or ridged'],
        ['Shape', 'Tapers in two or three planes', 'Often with a collar and grooves'],
        ['Collar', 'No collar: it must sink a little', 'Collar allowed'],
        ['Moves?', '1 to 2 mm in the first two years is normal', 'Any sinking means loosening'],
        ['Tip', 'Hollow centraliser, a space to sink into', 'Solid centraliser'],
        ['Load on the cement', 'Mostly pressing', 'Shear at the interface'],
        ['At 8 years (UK registry)', '97.9% still in place', '97.5% still in place'],
        ['Examples', 'Exeter, CPT', 'Charnley, Spectron']
      ], 'Khanuja HS, et al. 2022; Campbell ch. 3, pp. 186–188.'),
      warn('Do not mix them. A rough stem that slips grinds the cement. A polished stem with a collar cannot sink, so it cannot tighten.'),
      ifthen('Which one?', [
        ['Your unit does one of them well', 'Stay with it', 'The results are nearly the same. Technique matters more.'],
        ['Hip fracture or very wide canal', 'Either, well cemented', 'Polished taper stems fail more often by fracture, composite beams by loosening (Khanuja 2022). Tell the patient about falls.'],
        ['Later revision likely', 'Taper slip is easier', 'The smooth stem can be tapped out, and a new one can be cemented into the old mantle.']
      ], 'Khanuja HS, et al. 2022. The third row is common teaching. Check it with your own seniors.')
    ], more: [
      facts(
        ['Why did the matt version of a polished stem fail more?', 'It could neither slide smoothly nor hold for ever. It moved, and its rough face made cement dust (Campbell, p. 187).'],
        ['A line at the shoulder of a polished stem after a year is usually only the small sinking.', 'Compare with the first film. More than 2 mm, or still moving after two years, needs a closer look.']
      )
    ] },
    { id: 'cup', title: 'THR: cement the cup', refs: ['campbell-2021-ch3'], blocks: [
      how(
        ['Ream to bleeding bone, keep the hard plate', 'Remove cartilage and soft tissue.', 'The plate under the cartilage carries the load. Cement needs small holes in it, not its removal.'],
        ['Try the cup', 'It must be covered, with room for 3 mm of cement.'],
        ['Drill holes', '6 mm wide, several, in the ilium and ischium. Not through the inner wall.', 'These are the anchors. A hole through the inner wall lets cement and drill reach the vessels.'],
        ['Lavage and dry', 'Pack sponges. Lower the blood pressure if safe.', 'The cup is hard to dry, because bone bleeds from all sides and you cannot plug it.'],
        ['Fill and press', 'Balloon or pressuriser over the rim.'],
        ['Insert the cup', 'Lower edge first. Correct angle at once.'],
        ['Hold and clear', 'Then push on the rim and watch the edge.', 'Bubbles, blood or movement mean that it is loose: remove and repeat.']
      ),
      fig('camp-hip-3-48-cup-cement-holes', 'Anchor holes for cement in the bone of the socket.', HIP('3.48', '213')),
      quickFig('camp-hip-3-49-cup-pressurizer', 'A pressuriser seals the rim and pushes the cement into the bone.', HIP('3.49', '213')),
      facts(['The film on the first day predicts the future of a cemented cup.', 'Campbell: a dark line on the immediate film goes with a poorer long-term result. It means that the bed was not dry.'])
    ] },
    { id: 'knee', title: 'TKR: cement the knee', refs: ['campbell-2021-ch7', 'insall-6e-ch150', 'scott-tka-3e-ch2', 'refsum-2019-cement', 'dimaria-2024-lavage'], blocks: [
      p('The tray is the part that loosens. So give the tibia the best bone, the best drying and the first cement.'),
      table('Three surfaces', ['Part', 'Do', 'Avoid'], [
        ['Tibia', 'Drill hard white bone. Pulse lavage, dry, cement on bone and on the tray, under the keel too', 'Pushing the tray in at an angle'],
        ['Femur', 'Cement on the front, distal and chamfer cuts. Only a thin film behind', 'A thick layer behind: it ends up in the back of the knee'],
        ['Patella', 'Cement in the peg holes, then the clamp', 'Clamping a thin patella too hard']
      ], 'Scott ch. 2; Campbell ch. 7, p. 454; Insall & Scott ch. 150.'),
      quickFig('insall-150-71-cement-quality', 'B, an even layer under the tray. C, too much cement and a tray in varus.', INSALL('150.71', '1697')),
      link('/topic/tkr-cementing-closure-guide', 'Knee cementing step by step', 'With tourniquet, fixation choice and closure')
    ] },
    { id: 'bcis', title: 'Cement reaction (BCIS)', refs: ['aagbi-2015-cement', 'insall-6e-ch143'], blocks: [
      p('Bone cement implantation syndrome: oxygen or blood pressure falls around the time when cement, stem or cup goes in, or when the tourniquet comes down. Marrow, fat and air are pressed into the veins and reach the lung.'),
      table('How bad is it?', ['Grade', 'Oxygen', 'Systolic pressure'], [
        ['1', 'Below 94%', 'Falls by more than 20%'],
        ['2', 'Below 88%', 'Falls by more than 40%, or the patient loses consciousness'],
        ['3', 'Collapse', 'Needs CPR']
      ], 'Donaldson grading, as used in the AAGBI/BOA/BGS 2015 guideline.'),
      ifthen('Who is at risk?', [
        ['Old, frail, heart or lung disease, on diuretics', 'Talk before surgery', 'Decide together: cement or not, and how gently.'],
        ['Hip fracture', 'Expect it', 'Some reaction in about one in five cemented fracture operations, serious in about 3%, collapse in about 1%.'],
        ['Healthy patient, planned hip', 'Rare, still say it aloud', 'The same habits protect everyone.']
      ], 'AAGBI/BOA/BGS 2015.'),
      table('Two jobs, one moment', ['Surgeon', 'Anaesthetist'], [
        ['Say: “Cementing now”', 'Answer. Stay at the head end'],
        ['Wash and dry the canal well', 'Fill the patient. Keep the pressure within 20% of normal'],
        ['Suction tube in the canal, plug, fill from below', 'Drugs to raise pressure ready in the hand'],
        ['No hard pressurising in a high-risk patient', 'Watch the end-tidal carbon dioxide: a sudden fall is the first sign']
      ], 'AAGBI/BOA/BGS 2015.'),
      warn('If it happens: stop, tell everyone, 100% oxygen, fluids and vasopressor by the anaesthetist, and help to turn the patient on the back if CPR is needed.')
    ], more: [
      facts(
        ['Small emboli are seen in almost every patient on heart ultrasound.', 'Most are harmless. Trouble starts when the load is large or the heart is weak (Insall & Scott, p. 1070).'],
        ['In TKR the danger moment is the release of the tourniquet.', 'What was pressed into the veins goes to the heart in one wave.']
      )
    ] },
    { id: 'removal', title: 'Take cement out', refs: ['campbell-2021-ch3', 'rodriguez-merchan-revision-2015'], blocks: [
      p('Cement comes out in pieces, not in one block. Break it first, then lift it. The bone is weaker than you think.'),
      how(
        ['Light, space, patience', 'Headlight, long tools, wide exposure.', 'Most holes in the femur are made in the dark.'],
        ['Clear the trochanter first', 'Before you pull the stem.', 'Cement or bone over the shoulder breaks the trochanter when the stem comes out.'],
        ['Split the cement lengthwise', 'V-shaped osteotome, from the canal outwards.', 'It turns a ring into loose plates.'],
        ['Then go between cement and bone', 'Lift each plate into the empty canal.', 'If you wedge first, the bone breaks before the cement does.'],
        ['The plug below', 'Drill in the centre with a guide sleeve, then hook it out.', 'An off-centre drill leaves the bone.'],
        ['Hard to reach?', 'Extended trochanteric osteotomy.', 'A planned cut heals better than an accident.']
      ),
      quickFig('camp-hip-3-156-cement-splits', 'Split the mantle lengthwise first.', HIP('3.156', '297')),
      fig('camp-hip-3-157-cement-osteotome', 'Then separate the pieces at the interface.', HIP('3.157', '297')),
      fig('camp-hip-3-158-cement-hook', 'Hooks pull the loose pieces and the plug.', HIP('3.158', '297')),
      fig('camp-hip-3-155-cement-perforation', 'What goes wrong: the tool leaves the canal.', HIP('3.155', '296'))
    ], more: [
      ifthen('Must all of it come out?', [
        ['Infection', 'Yes, all of it', 'Bacteria live on cement. A piece left behind is a piece of infection.'],
        ['No infection, firm old mantle', 'May stay in part', 'A plug far below can be left. A smooth stem can be cemented into a sound mantle.'],
        ['Thin cortex', 'Wire first, then work', 'A cerclage stops a crack from running.']
      ], 'Campbell ch. 3, pp. 295–297.'),
      pearl('In the knee: thin saw or osteotome between metal and cement, never between cement and bone. Then lift the cement off the bone in pieces.')
    ] },
    { id: 'proof', title: 'Cement or no cement?', refs: ['insall-6e-ch143', 'insall-6e-ch144', 'campbell-2021-ch3', 'khanuja-2022-stems'], blocks: [
      table('Quick guide', ['Part', 'Usual choice', 'Reason'], [
        ['TKR, most patients', 'Cement', '94 to 96% still in place at 10 years even under 55 years (Insall & Scott)'],
        ['TKR, young, strong bone, perfect cuts', 'Cementless is an option', 'AAOS found the same results. A gap over 0.5 mm fills with scar, not bone'],
        ['THR cup', 'Mostly cementless', 'The cup bed is hard to dry'],
        ['THR stem, thin or weak bone', 'Cement', 'Fewer cracks and fewer later fractures'],
        ['THR stem, strong bone', 'Cementless', 'Bone grows onto the metal']
      ], 'Insall & Scott ch. 143 and 144; Campbell ch. 3; AAOS 2022.'),
      fig('insall-143-1-cemented-22-years', 'A cemented knee 22 years after surgery.', INSALL('143.1', '1573')),
      fig('insall-143-2-ingrowth-failure', 'A cementless tray that did not grow in.', INSALL('143.2', '1575')),
      fig('campbell-7-30', 'A cementless tray with a porous surface.', CAMPBELL('7.30', '424'))
    ] }
  ]
});
