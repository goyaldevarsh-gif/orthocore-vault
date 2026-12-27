import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

const PAS = (n: number) => `Courtesy: Personalized Arthroplasty Society, EFORT Open Rev 2025;10, Figure ${n}. CC BY 4.0.`;

export const advAlignment = pack({
  id: 'adv-alignment-guide', title: 'Alignment: Which Philosophy for Which Knee?', place: 'kneeAdvanced', updated: '2026-12-23',
  summary: 'Mechanical, adjusted, kinematic, restricted and functional alignment side by side: what you cut, where the limits are, and what the trials show',
  aliases: ['mechanical alignment', 'kinematic alignment', 'restricted kinematic alignment', 'inverse kinematic alignment', 'functional alignment', 'adjusted mechanical alignment', 'anatomic alignment', 'constitutional varus', 'joint line obliquity', 'personalised alignment', 'personalized alignment', 'rKA', 'KA', 'MA', 'FA', 'iKA', 'phenotype', 'CPAK alignment', 'Vendittoli', 'Howell calipered'],
  badges: ['PAS 2025', 'Insall & Scott', 'Lustig 2021', 'ESSKA 2023'],
  basis: 'Personalized Arthroplasty Society, EFORT Open Rev 2025 · Insall & Scott ch. 148 · Lustig 2021 · Karasavvidis 2023',
  tagline: 'Every method asks two questions. How should the joint line sit? And who gives way when the gaps do not match: the ligament, the tibia or the femur?',
  stats: [
    ['32% / 17%', 'Healthy men and women with 3° or more of natural varus', 'info', '250 healthy adults aged 20 to 27 (Bellemans). They were bow-legged since they stopped growing. This is called constitutional varus.'],
    ['0.1%', 'TKR patients whose own joint lines are both at 90°', 'warn', 'So a mechanical TKR changes the anatomy of nearly everybody.'],
    ['± 3°', 'Leg limit in restricted kinematic', 'ok', 'Outside this range the load on the medial tibia climbs.'],
    ['± 5°', 'Limit for each bone cut in restricted kinematic', 'ok', 'Femur and tibia are each kept within 5 degrees of the mechanical axis.']
  ],
  look: ['Long leg film: angle of the leg, the femur and the tibia.', ['Does the bow correct when you stress it?', 'A bow that corrects is mostly lost cartilage. You can restore the old line without cutting ligaments.']],
  act: [
    ['Choose the method before you cut.', 'Each method fixes a different cut first. If you mix them in the middle, nobody knows what the gap means.'],
    ['Know your limits: leg ± 3°, each cut ± 5°.', 'These are the published limits for restricted kinematic alignment.']
  ],
  flags: [
    ['Tibial tray in varus had more loosening in the largest old series.', '6070 knees (Ritter): 3.3 to 4.7% with a varus tray, 0 to 0.2% with a straight tray.'],
    ['Kinematic without limits in a 10° or 15° bow: 25 to 32% more stress on the tibia.', 'A computer model (Nakamura) compared it with mechanical alignment.']
  ],
  numbers: ['Most trials at 2 years: no difference between kinematic and mechanical.', 'Kinematic, no limits, 220 knees: 97.5% in place at 10 years.'],
  key: [
    ['Mechanical changes the ligaments. Kinematic changes the bone cuts.', 'In mechanical alignment the cuts are fixed, so a tight side must be released. In kinematic alignment the ligaments are left alone, so the cut must follow them.'],
    ['No method has won yet.', 'Four of five trials showed equal scores at 2 years. Long results exist mainly for mechanical alignment.'],
    ['Constitutional alignment is the line the patient had before arthritis.', 'It is estimated from the two bone angles: MPTA minus LDFA. Lost cartilage does not disturb this sum.']
  ],
  glance: [
    sequence('Who gives way?', 'Mechanical: the ligament', 'Kinematic: the tibial cut', 'Inverse kinematic: the femoral cut', 'Functional: the 3D position'),
    cards('How personal is it?', ['Square', 'Mechanical', 'Same for all', 'info'], ['Ruler', 'Adjusted mechanical', 'Up to 3° of bow is left', 'info'], ['ShieldCheck', 'Restricted kinematic', 'Own anatomy, with a fence', 'ok'], ['Bot', 'Functional', 'Own anatomy and own ligaments', 'ok']),
    dodont(['Measure MPTA and LDFA first', 'Stay inside the fence', 'Write the target in the notes'], ['Copy a pathological bow', 'Put the tray in deep varus', 'Try fine angles with a rough jig'])
  ],
  mistakes: [
    ['Calling every slightly bowed TKR “kinematic”', 'It was only a tilted tibial cut. The gaps are not planned.', 'Kinematic means: measured cuts that put back what was worn, checked with a caliper.'],
    ['Restoring the arthritic line, not the old line', 'The implant copies the disease.', 'Add the lost cartilage first, about 2 mm on a fully worn side of the femur.'],
    ['Unlimited kinematic in a very crooked knee', 'High stress on the medial tibia.', 'Use limits, or choose mechanical.']
  ],
  from: 'Personalized Arthroplasty Society 2025; Lustig 2021; Insall & Scott ch. 148.',
  refs: ['pas-2025-alignment', 'insall-6e-ch148', 'lustig-2021-alignment', 'karasavvidis-2023-alignment', 'jeffrey-2024-functional'],
  verify: [
    'The limits for restricted kinematic and functional alignment are proposals by the groups that use them. They are not registry-proven borders.',
    'The society paper gives a leg target of 174 to 180 degrees for functional alignment. Other groups use 177 to 183.',
    'The functional alignment result (Jeffrey 2024) is a matched comparison, not a randomised trial.'
  ],
  parts: [
    { id: 'why', title: 'Why not straight for all?', refs: ['insall-6e-ch148', 'pas-2025-alignment'], blocks: [
      p('The classic aim is simple: a straight leg spreads the load evenly, and the implant lasts. That is still true. But many people never had a straight leg. If you make such a leg straight, you must cut healthy ligaments to do it.'),
      facts(
        ['About one man in three and one woman in six grew up with 3 degrees or more of varus.', 'More load on the medial growth plate slows it, so sport during the last growth years makes the leg bow (Hueter-Volkmann law).'],
        ['The normal joint line is tilted about 3 degrees.', 'The tibia leans in by 3 and the femur leans out by 3. Both together make a straight leg with an oblique line.'],
        ['Two square cuts push the lateral joint line down.', 'The metal is thicker than the bone removed there. The patella side can feel tight in bending.']
      ),
      quickFig('pas-align-1-ma', 'Mechanical: both cuts at 90 degrees, leg at 180. The dial at the bottom shows “same for all”.', PAS(1)),
      fig('pas-align-4-ka', 'Kinematic: equal cuts after adding the lost cartilage. No limit for the leg. The dial points to “personal”.', PAS(4)),
      link('/topic/alignment-deformity-guide', 'What the old series say about straight and not straight')
    ] },
    { id: 'grid', title: 'All six side by side', refs: ['pas-2025-alignment', 'karasavvidis-2023-alignment'], blocks: [
      table('What do you cut?', ['Method', 'Femur', 'Tibia', 'Leg'], [
        ['Mechanical', '90°', '90°', '180°'],
        ['Anatomic', '2–3° valgus', '2–3° varus', '180°'],
        ['Adjusted mechanical', '± 3°', '± 3°', '177–183°'],
        ['Kinematic', 'Own, no limit', 'Own, no limit', 'Own, no limit'],
        ['Restricted kinematic', '± 5°', '± 5°', '177–183°'],
        ['Functional', '3° varus to 6° valgus', '0–6° varus', '174–180°']
      ], 'Personalized Arthroplasty Society 2025, Figures 1 to 6.'),
      table('When one side is tight', ['Method', 'You change'], [
        ['Mechanical', 'The ligament. Release it'],
        ['Adjusted mechanical', 'The distal femur, up to 3°'],
        ['Kinematic', 'The tibial cut'],
        ['Inverse kinematic', 'The femoral cuts. The tibia is done first'],
        ['Functional', 'The position in all planes, before cutting']
      ], 'Lustig 2021; Karasavvidis 2023.'),
      remember(['ANATOMIC', 'The average knee for everybody. Only about 1 in 5 knees really looks like that.'], ['INVERSE', 'Kinematic from the tibia side. Leg kept between 174 and 183 degrees.'])
    ] },
    { id: 'steps', title: 'How each one is done', refs: ['pas-2025-alignment', 'lustig-2021-alignment'], blocks: [
      how(
        ['Kinematic: femur first', 'Distal and posterior cuts parallel to the joint line. Add back the worn cartilage, about 2 mm.', 'The femur decides around which axis the knee bends. So it is copied first.'],
        ['Check every piece with a caliper', 'Bone piece + saw blade (about 1 mm) + wear = thickness of the implant.', 'The caliper is the whole safety of this method. Without it you are guessing.'],
        ['Then the tibia', 'Parallel to its own line. If the knee is not balanced, recut the tibia, not the ligament.', 'The ligaments still have their natural length.'],
        ['Restricted: look at the fence', 'Each cut within 5°, leg within 3°. If outside, correct the tibia first.', 'The femur matters more for movement, so its anatomy is protected.'],
        ['Functional: test the gaps before cutting', 'Remove osteophytes, stress the knee straight and at 90°, then shift the plan on the screen.', 'The computer shows in millimetres what each small shift does to all gaps.']
      ),
      fig('pas-align-5-rka', 'Restricted kinematic: own anatomy, but 85 to 95 degrees for each bone and 177 to 183 for the leg.', PAS(5)),
      fig('pas-align-6-fa', 'Functional: the plan moves in three planes. Femoral flexion and tibial slope together stay below 10 degrees.', PAS(6)),
      facts(
        ['Target gap in functional alignment: under 2 mm of play in extension, and about 2 mm more on the lateral side in bending.', 'The lateral side of a normal knee opens in bending. That lets the femur roll back.'],
        ['About half of all TKR patients need some correction to come inside the restricted limits.', 'Many worn knees are beyond 5 or 3 degrees.']
      )
    ], more: [
      fig('lustig-align-3-rka-plan', 'The restricted plan as a tree. Half of the knees need no change at all.', 'Courtesy: Lustig S et al. SICOT-J 2021;7:19, Figure 3. CC BY 4.0.'),
      facts(['Deep tibial cut, 14 mm or more: more valgus looseness between 30 and 90 degrees.', 'The cut comes close to the lower attachment of the medial ligament. This is a limit of the kinematic recut.'])
    ] },
    { id: 'evidence', title: 'What the trials show', refs: ['lustig-2021-alignment', 'pas-2025-alignment', 'jeffrey-2024-functional', 'insall-6e-ch148'], blocks: [
      table('Results in one look', ['Study', 'Result'], [
        ['Kinematic or mechanical, 5 randomised trials, 2 years', 'Four: no difference. One (Dossett): kinematic better'],
        ['One knee each way, same patient (Shelton)', '56% liked the kinematic knee more, 8% the mechanical, 36% no difference'],
        ['Kinematic, no limits, 220 knees', '97.5% in place at 10 years'],
        ['Restricted, 121 knees, against mechanical', '93% satisfied against 81%'],
        ['Functional, 64 pairs, about 16 months', 'Oxford score 40.8 against 34.9. More “no symptoms”: 73% against 58%'],
        ['Mechanical', 'The only one with 20 years of follow-up']
      ], 'Lustig 2021; Personalized Arthroplasty Society 2025; Jeffrey 2024.'),
      pearl('Read it like this: the personal methods feel a little better early on. Whether they last as long is not known yet.'),
      warn('Most of these studies left out the very crooked knees. Do not use their results to justify a tray in 8 degrees of varus.')
    ] },
    { id: 'choose', title: 'Which one for this knee?', refs: ['pas-2025-alignment', 'lustig-2021-alignment', 'karasavvidis-2023-alignment'], blocks: [
      ifthen('Match the method to the knee and the tools', [
        ['Standard jigs, no navigation', 'Mechanical, or adjusted mechanical in varus', 'It works with every tool and has the longest follow-up.'],
        ['Mild natural varus, bow corrects', 'Leaving up to 3° is supported', 'Knees left in mild varus scored better than fully straight ones (Vanlommel).'],
        ['Own angles outside 5°, or leg outside 3°', 'Restricted, not unlimited', 'It avoids copying an extreme shape.'],
        ['Robot or navigation in the theatre', 'Restricted or functional becomes practical', 'Both need accuracy that jigs seldom give.'],
        ['Big deformity outside the joint', 'First find the bend', 'Alignment methods assume that the bend is at the knee.']
      ], 'Personalized Arthroplasty Society 2025; Insall & Scott ch. 148.'),
      otTips('Personalized Arthroplasty Society 2025; Lustig 2021.',
        ['Keep the bone pieces', 'Lay them on the table in order and measure each one. A wrong cut shows at once.'],
        ['Very valgus femur', 'In this type a standard femoral component can lead the patella badly. Check tracking twice.'],
        ['Osteophytes before testing', 'They stretch the ligament and fake a tight side.']
      ),
      link('/tools/cpak', 'CPAK calculator', 'Put in MPTA and LDFA'), link('/topic/tkr-robotics-navigation-guide', 'Robot and navigation'), link('/topic/tka-gap-balancing', 'Gap balancing')
    ] }
  ]
});
