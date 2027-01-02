import { HKB_FIG as HKB, SCOTT_FIG as SCOTT } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const advUka = pack({
  id: 'adv-uka-guide', title: 'Unicompartmental Knee Arthroplasty (UKA): From Selection to Conversion', place: 'kneeAdvanced', updated: '2026-12-23',
  summary: 'Old and new selection rules, the operation step by step, how to balance two small gaps, why UKAs fail, and how to change one to a TKR',
  aliases: ['half knee', 'half knee replacement', 'UKA technique', 'UKR technique', 'unicompartmental knee steps', 'partial knee', 'Oxford knee technique', 'Kozinn and Scott criteria', 'TOPKAT', 'lateral UKA', 'anteromedial osteoarthritis', 'UKA failure', 'UKA to TKA', 'bearing dislocation', 'tibial plateau fracture after UKA', 'UKA in obese', 'UKA ACL deficient', 'cementless UKA'],
  badges: ['Scott', 'TOPKAT trial', 'NJR data', 'AAOS 2022'],
  basis: 'Scott TKA manual ch. 16 and 17 · TOPKAT, Lancet 2019 · Mohammad 2019 (National Joint Registry) · Mittal 2020',
  tagline: 'You are not correcting the leg. You are filling the space that arthritis has made. Do it in the right knee, often enough, and never overcorrect.',
  stats: [
    ['Equal', 'Oxford score at 5 years, half against full knee', 'ok', 'TOPKAT: 528 patients in 27 hospitals, by lot. The UKA also cost less.'],
    ['93% / 90%', 'Cementless / cemented UKA in place at 10 years', 'info', '14,814 matched Oxford knees in the National Joint Registry.'],
    ['20%', 'Share of UKAs among your knees for good results', 'warn', 'Below 5% the revision rate is high. The share counts more than the total number.'],
    ['2–5°', 'Valgus (anatomic) you aim for in an medial UKA', 'op', 'Scott. This leaves the leg slightly under the full correction. Over it, the lateral side wears out.']
  ],
  look: ['Pain at one place, on the joint line?', ['Stress film: medial side bone on bone, lateral side thick, bow corrects?', 'It answers three questions in one picture.']],
  act: [
    ['Tibia first, and as little as possible.', 'If you must revise later, there is still bone for a normal TKR.'],
    ['Take away osteophytes, never the medial ligament.', 'They lift the ligament like a tent pole. Without them the bow corrects by itself.'],
    ['Look at the ACL and the lateral side before the first cut.', 'After the cut it is too late to change your mind cheaply.']
  ],
  flags: [
    ['One pin only, away from the medial edge.', 'Pin holes near the medial cortex have caused plateau fractures.'],
    ['Eburnated bone on the lateral facet of the patella, with grooves: no UKA.', 'This is the one patella finding that all groups still respect.']
  ],
  numbers: ['Each millimetre of lift corrects about 1 degree.', 'Slope 3 to 5 degrees. lateral UKA or weak ACL: 0 to 3.'],
  key: [
    ['An UKA is revised more often, but not always because it is worse.', 'With the same bad score, 63% of UKAs were revised and only 12% of full knees. The operation is easier, so the threshold is lower.'],
    ['The old limits of weight and age have softened.', 'In a cementless mobile-bearing UKA, 10-year results were the same in all BMI groups.'],
    ['Wear in a bowed knee is anteromedial.', 'If it is posterior, the ACL is not working. That is a warning.']
  ],
  glance: [
    sequence('The operation', 'Look and decide', 'Clear osteophytes', 'Thin tibial cut', 'Test both gaps', 'Femur', 'Trial, 2 mm play'),
    cards('How they fail', ['ArrowDown', 'Loosening', 'Early, often tibia', 'danger'], ['Shuffle', 'Other side wears', 'Late, or overcorrected', 'warn'], ['Unlink', 'Insert jumps out', 'Mobile type only', 'warn'], ['Zap', 'Plateau breaks', 'Pin holes, deep cut', 'danger']),
    dodont(['Leave 1 to 2 mm of play', 'Shift the femur outward on the condyle', 'Have a TKR set ready'], ['Overcorrect', 'Release the MCL', 'Turn the femur inward'])
  ],
  mistakes: [
    ['UKA because the knee is “not so bad yet”', 'Half-thickness cartilage loss gives unreliable relief and early revision.', 'Medial side must be bone on bone.'],
    ['Thick insert to make the leg straight', 'The healthy lateral side takes the load and wears out.', 'Fill the gap only until the ligament is as it was. A little bow stays.'],
    ['Checking component match in bending', 'Bent, with the patella held aside, the tibia is turned outward and the match looks right when it is not.', 'Judge it with the knee straight.']
  ],
  from: 'Scott TKA manual ch. 16 and 17; Mittal 2020; Rodríguez-Merchán 2018.',
  refs: ['scott-tka-3e-ch16', 'scott-tka-3e-ch17', 'topkat-2019', 'mohammad-2020-uka', 'mittal-2020-uka', 'rodriguez-merchan-2018-uka', 'mohammad-2021-uka-bmi', 'aaos-knee-surgical-2022'],
  verify: [
    'Scott accepts a missing ACL in rare cases, when wear is in the anterior two thirds and there is no side shift. The Oxford group and most reviews do not accept it. Both are shown.',
    'The 1989 limits are quoted with small differences in the sources (weight 80 to 90 kg in Scott, 82 kg in the reviews). Bend that will not straighten: 15 degrees in Scott, 5 in Mittal.',
    'The cementless against cemented numbers (93% and 90% at 10 years, fractures 0.26% against 0.09%) come from the cited National Joint Registry paper (Mohammad 2021). They were not re-read in the books.',
    'Survival differs a lot between expert series (up to 98% at 10 years) and registries (90 to 93%). Registry figures are nearer to daily practice.',
    'The steps are for a fixed onlay tibia (Scott). A mobile bearing has its own instruments and exact gap rules.'
  ],
  parts: [
    { id: 'who', title: 'Who fits? Old rules, new rules', refs: ['scott-tka-3e-ch16', 'mittal-2020-uka', 'rodriguez-merchan-2018-uka', 'mohammad-2021-uka-bmi'], blocks: [
      p('In 1989 Kozinn and Scott wrote strict rules. Only 6% of patients passed. Later work asked a simpler question: is the disease really in one compartment, and are the ligaments good? If yes, most other limits matter less.'),
      table('What stayed and what changed', ['Point', '1989', 'Now'], [
        ['Medial side', 'Isolated arthritis', 'Bone on bone. Still a must'],
        ['ACL', 'Intact', 'Intact. Still a must for a mobile insert'],
        ['Lateral side', 'Healthy', 'Full thickness on the stress film. Osteophytes alone are allowed'],
        ['Weight', 'Under 80 to 90 kg', 'High BMI is no bar for the cementless mobile type'],
        ['Age', 'Old patient', 'Any. Young ones will probably need a later TKR'],
        ['Patella', 'No bare bone', 'Only severe lateral facet loss with grooves is a bar'],
        ['Inflammatory arthritis', 'No', 'No'],
        ['Fixed bow', 'No', 'No']
      ], 'Scott ch. 16; Mittal 2020; Rodríguez-Merchán 2018; Mohammad 2021.'),
      quickFig('scott-17-9-wear', 'The cut medial plateau of a good candidate. The worn bowl is anteromedial. The posterior part still has cartilage.', SCOTT('17.9')),
      fig('hkb-uka-fixed-vs-mobile', 'Two bearing types. Fixed: the insert is locked to the tray and all movement is between the femur and the plastic, on a small area. Mobile: the insert also slides on the tray, so the femoral contact is larger and the plastic wears less, but the insert can spin out.', HKB('https://hipandkneebook.com/tka-implants/2017/3/15/uka-unicondylar-implant', 'TKA implants, Unicondylar implant')),
      facts(['Wear in the posterior plateau: do not go on.', 'The femur slides posteriorly because the ACL is gone. The implant would be loaded on its edge.']),
      link('/topic/tkr-alternatives-guide', 'Osteotomy, UKA or full knee?', 'With the simple yes and no table')
    ] },
    { id: 'steps', title: 'The operation, step by step', refs: ['scott-tka-3e-ch17'], blocks: [
      how(
        ['Plan on the film', 'Draw a line 8 to 10 mm below the lateral joint line, square to the tibia. Your medial cut is never lower. Usually it takes 0 to 2 mm at the medial edge.', 'It is the same line as in a TKR. So a later TKR is still a normal one.'],
        ['Skin 10 to 12 cm, patella moved aside, not turned over', 'Knee at 30 to 40 degrees. Feel the patella and look at the lateral side.', 'Fast recovery comes from leaving the quadriceps alone, not from the short skin cut.'],
        ['Protect the medial ligament', 'Curved osteotome between ligament and plateau, then a retractor.', 'The saw tip ends exactly there.'],
        ['Take off osteophytes', 'Femur, tibia and the notch.', 'The bow corrects, the ACL is not rubbed, and the saw has room.'],
        ['Mark the wear track', 'Pen or diathermy on both bones.', 'It shows you how to turn both components.'],
        ['Flat tibial cut', 'Square to the tibia, slope 3 to 5 degrees, one pin near the middle.', 'A pin near the medial cortex weakens it.'],
        ['Upright tibial cut', 'Reciprocating saw, half way up the medial spine, parallel to the wear track.', 'Too far in and you cut the ACL footprint.'],
        ['Take the piece out with the knee straight', 'Hold it with a clamp in bending, then extend.', 'The posterior cartilage blocks it in bending.'],
        ['Test the gaps', 'Thinnest trial, straight: 2 to 5 degrees valgus, 1 to 2 mm spring. Same trial at 90: slides in easily.', 'A little loose in bending is better than a little tight.'],
        ['Femur', 'Take as much as the metal. Largest size that does not stick out anteriorly.', 'A wide base does not sink in.'],
        ['Place it a little outward and turned slightly outward', 'Check the match with the knee straight.', 'It keeps the metal off the medial edge of the plastic.']
      ),
      fig('scott-17-3-uka-exposure', 'Excellent exposure comes from a short arthrotomy and lateral subluxation of the patella (the patella is pushed to the side, not turned over). A short cut leaves the extensor mechanism alone and speeds recovery (our reasoning).', SCOTT('17.3')),
      fig('scott-16-8-osteophytes', 'A: osteophytes lift the medial ligament like a tent. B: after removal the leg corrects without any release.', SCOTT('16.8')),
      fig('scott-17-10-trial', 'The thinnest trial goes in with the knee straight.', SCOTT('17.10'))
    ], more: [
      fig('kim-uka-3-views', 'How the result is measured. Left: mechanical axis. Middle: leg angle. Right: angle of the tibial component.', 'Courtesy: Mittal A, Meshram P, Kim WH, Kim TK. J Orthop Traumatol 2020;21:15, Figure 3. CC BY 4.0.'),
      facts(
        ['Keep the tibial component within 3 degrees of the old line on the AP view and 2 degrees on the lateral view.', 'Larger changes were linked with earlier failure.'],
        ['lateral UKA: smaller femur, placed laterally, countersunk anteriorly.', 'The patella runs on the lateral side and would hit the edge.']
      )
    ] },
    { id: 'gaps', title: 'Balance two small gaps', refs: ['scott-tka-3e-ch17'], blocks: [
      p('It is the same thinking as in a TKR, but the ligament is never touched. Only bone and plastic change.'),
      table('What to do', ['Straight', 'Bent', 'Answer'], [
        ['Loose', 'Loose', 'Thicker insert'],
        ['Tight', 'Tight', 'A little more tibia. Stay careful'],
        ['Loose', 'Good', 'Cut less from the end of the femur'],
        ['Tight', 'Good', 'Cut a little more from the end of the femur'],
        ['Good', 'Tight', 'Shave 1 to 2 mm from the posterior condyle, mostly cartilage'],
        ['Good', 'Slightly loose', 'Accept']
      ], 'Scott ch. 17.'),
      warn('Relax the medial retractor before you test in bending. It pulls the ligament and makes the gap feel tight.'),
      remember(['1 mm = 1°', 'A 7 mm component on an untouched edge corrects about 7 degrees.'])
    ] },
    { id: 'results', title: 'Half or full: the numbers', refs: ['topkat-2019', 'mohammad-2020-uka', 'mohammad-2021-uka-bmi', 'mittal-2020-uka', 'aaos-knee-surgical-2022'], blocks: [
      table('Best evidence', ['Question', 'Answer', 'Source'], [
        ['Function at 5 years', 'No difference (1 point on a 48-point score)', 'TOPKAT, randomised'],
        ['Cost', 'UKA cheaper by 910 pounds and slightly more healthy years', 'TOPKAT'],
        ['Cement or not', '10 years: 93% cementless, 90% cemented', 'National Joint Registry'],
        ['Price of no cement', 'More fractures: 0.26% against 0.09%', 'National Joint Registry'],
        ['Revision risk against TKR', 'About 3 times in registry data', 'Mittal 2020'],
        ['Heavy patients', 'Same 10-year revision in all BMI groups', 'Mohammad 2021']
      ]),
      rec('AAOS 2022', 'In mainly medial knee arthritis, an UKA may be used in place of a full knee replacement.', 'aaos-knee-surgical-2022', 'Moderate'),
      facts(
        ['If fewer than 1 in 20 of your knees are UKAs, results are poor. At 1 in 5 they are acceptable.', 'It is a learned skill, and the wrong cases are chosen when it is done rarely.'],
        ['A thin dark line under the tibial component is common.', 'Seen in more than half of cemented Oxford knees. It is fibrocartilage, not loosening. Do not revise a painful UKA because of this line alone.']
      )
    ] },
    { id: 'fail', title: 'Why it fails and what next', refs: ['scott-tka-3e-ch16', 'scott-tka-3e-ch17', 'mittal-2020-uka', 'rodriguez-merchan-2018-uka'], blocks: [
      fig('scott-17-6-pinhole', 'A: pin hole near the medial edge. B: the plateau broke through it.', SCOTT('17.6')),
      fig('scott-17-15-internal-rotation', 'Femur turned inward. Its anterior edge rides on the rim of the plastic.', SCOTT('17.15')),
      table('Read the failure', ['Finding', 'Cause', 'Act'], [
        ['Pain, component moved', 'Loosening', 'Change to TKR'],
        ['Lateral side narrow', 'Disease moved on, or overcorrected', 'TKR'],
        ['Sudden block, plastic not in place', 'Mobile insert jumped out', 'New insert if gaps and ligament are good. If not, TKR'],
        ['Pain on the medial tibia in the first weeks', 'Stress fracture of the plateau', 'Repeat the film. Look for a line through a pin hole'],
        ['Warm, swollen', 'Infection', 'Aspirate first, as in every replaced joint'],
        ['Pain, all films fine', 'Often wrong indication', 'Look for hip, back, patella. Do not hurry to revise']
      ], 'Scott ch. 16 and 17; Mittal 2020; Rodríguez-Merchán 2018. Last column partly our own summary.'),
      ifthen('Changing an UKA to a TKR', [
        ['Thin first cut, no subsidence', 'Normal primary TKR', 'Results were like a first TKR when the first operation spared bone (Levine, quoted by Scott).'],
        ['Medial plateau sunk or broken', 'Metal wedge or graft, and a stem', 'The hole is on the medial tibia. This is usually the only missing bone.'],
        ['Rotation unclear', 'Use the epicondyles and the trochlear line', 'The medial posterior condyle is metal now, so the back line lies.']
      ], 'Scott ch. 16.'),
      pearl('Tell the patient before surgery: an UKA is a real operation for years, not a test. But if it fails, the next step is easier than after a TKR.'),
      fig('scott-16-2-subsidence', 'Heavy patient. The narrow femoral component has sunk into the bone. Modern components are wider.', SCOTT('16.2')),
      otTips('Scott ch. 17.',
        ['Narrow saw blade', 'A wide one undercuts the spine or the medial ligament.'],
        ['Clear the posterior condyle', 'A small curved osteotome along the metal edge. Bone left there hits the plastic in deep bending.'],
        ['Take the guide off before you bend the knee', 'The block can lever the knee open and pull off the ACL.']
      ),
      link('/topic/revision-tkr-guide', 'Revision TKR'), link('/videos', 'Videos: UKA')
    ] }
  ]
});
