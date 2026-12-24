import { DELEE_TABLE } from '../courtesy';
import { cards, dodont, facts, how, ifthen, link, pack, pearl, quickFig, table, warn } from './kit';

const CH = 'Johnson RM, Paine R';
const BOOK = 'DeLee JC, Drez D Jr, Miller MD. Orthopaedic Sports Medicine 4e, chapter 37 (Johnson RM, Paine R), pp. 385\u2013400.';
const OVERRIDE = 'These are the weeks printed in one chapter. The operating surgeon\u2019s protocol overrides every number on this page.';

export const rehabPathShoulder = pack({
  id: 'rehab-path-shoulder-guide', title: 'What to Advise After Shoulder Surgery or Injury', place: 'rehabPathUpper', updated: '2026-12-24',
  summary: 'For the shoulder: what the surgeon restricts and allows by week after cuff repair, SLAP repair, anterior and posterior stabilisation, and where a non-operative patient starts, with the exercise groups to choose',
  aliases: ['shoulder rehab advice', 'rotator cuff repair rehab', 'SLAP repair rehab', 'Bankart repair rehab', 'posterior stabilisation rehab', 'shoulder instability rehab', 'what to tell patient after shoulder surgery', 'shoulder restrictions by week', 'non operative shoulder rehab'],
  badges: ['DeLee & Drez ch. 37'],
  basis: 'DeLee & Drez 4e ch. 37 (Johnson, Paine), shoulder protocols for cuff, SLAP, anterior and posterior stabilisation',
  tagline: 'Know what the repair cannot yet take. Cuff: passive first. SLAP: no biceps contraction. Bankart: limit external rotation. Posterior: no internal rotation or adduction.',
  stats: [
    ['Week 6', 'Full passive motion goal after cuff repair', 'op', 'DeLee ch. 37, rotator cuff repairs.'],
    ['Week 8 / 12', 'SLAP repair: full motion by 8, thrower\u2019s motion by 12 weeks', 'op', 'DeLee ch. 37, SLAP repairs.'],
    ['Week 12', 'Full motion goal after anterior or posterior stabilisation', 'op', 'DeLee ch. 37, stabilisation sections.']
  ],
  look: [
    ['Which operation, and how many weeks ago? The advice changes with both.', 'DeLee ch. 37: the protocol is based on the structures treated and the underlying cause.'],
    ['Is there a written surgeon protocol? In the acute phase the prescription is often protocol and physician specific.', 'DeLee ch. 37, acute phase.']
  ],
  act: [
    ['Tell the patient the one thing the repair cannot take, in plain words, using the table below.', 'DeLee ch. 37, shoulder protocols.'],
    ['Prescribe early safe motion (passive, then active-assisted) to prevent stiffness, then strengthening by the phase.', 'DeLee ch. 37: avoiding stiffness through early mobility without compromising the repair.']
  ],
  flags: [
    ['Increasing pain, loss of motion that is not recovering by the stated week, or new weakness: call the surgeon.', 'Our reading: the chapter\u2019s goals are dated (weeks 6, 8, 12).'],
    ['A patient who pushes ahead \u201cbecause it feels fine\u201d risks the repair.', 'DeLee ch. 37: tissue healing governs progress.']
  ],
  numbers: ['Cuff: passive 6 weeks; stronger work from about month 4', 'SLAP: elevation under 90\u00b0 for 4 weeks; no biceps work before week 8', 'Anterior: external rotation under 30\u00b0 for 3 weeks, 45\u00b0 by week 6'],
  key: [
    ['Cuff repair: therapist-performed passive motion supine, then active-assisted once healing allows. Full passive motion by week 6. More advanced training in about the 4th month.', 'DeLee ch. 37, rotator cuff repairs.'],
    ['SLAP repair: no isolated biceps contraction, passive elevation under 90\u00b0, closed-chain upper limb work withheld until week 8.', 'DeLee ch. 37, SLAP repairs.'],
    ['Anterior stabilisation: external rotation under 30\u00b0 for 3 weeks (cadaver study), then 45\u00b0 by week 6; flexion under 90\u00b0 for 3 weeks, 135\u00b0 by week 6.', 'DeLee ch. 37, anterior stabilisation.']
  ],
  glance: [
    cards('Avoid first, by operation', ['Shield', 'Cuff repair', 'Active lifting and strong cuff work; passive only at first', 'warn'], ['Shield', 'SLAP repair', 'Isolated biceps contraction, elevation above 90\u00b0, closed chain', 'warn'], ['Shield', 'Anterior (Bankart)', 'External rotation beyond the week limit; active cuff work early', 'warn'], ['Shield', 'Posterior', 'Internal rotation and adduction for 6 weeks', 'warn']),
    dodont(['Name the restriction by week for the operation', 'Start safe motion early to avoid stiffness', 'Match exercises to the phase'], ['Let the patient decide the pace by feel', 'Start resisted internal rotation early after posterior repair', 'Give the same programme to every operation'])
  ],
  mistakes: [
    ['Starting biceps curls after a SLAP repair', 'Isolated biceps contraction strains the repaired biceps-labrum complex. It is withheld until week 8.', 'Avoid it, and teach the patient to avoid lifting with the biceps alone.'],
    ['Allowing full external rotation early after a Bankart repair', 'External rotation, mostly above 90\u00b0 abduction, stresses the repaired anterior capsule most.', 'Under 30\u00b0 for 3 weeks, 45\u00b0 by week 6 in this protocol.'],
    ['Treating a posterior repair like an anterior one', 'The posterior capsule is much less robust and internal rotation and adduction shear it.', 'Avoid internal rotation and adduction for 6 weeks.']
  ],
  from: BOOK,
  refs: ['delee-4e-ch37', 'delee-4e-ch36'],
  verify: [
    OVERRIDE,
    'Re-tear and stiffness rates, and how fast to go after large or massive tears, are not in this chapter. See the cuff repair pages for those.',
    'The 30\u00b0 external rotation limit is from a cadaveric study quoted in the chapter. It is not a clinical trial.',
    'Subscapularis, biceps tenodesis, Latarjet and release protocols are not in this chapter. See the arthroscopy rehab page by operation.'
  ],
  parts: [
    { id: 'by-op', title: 'By operation: what is restricted and the goal', blocks: [
      quickFig('rh-ex-cuff', 'Cuff-specific exercises chosen from the intermediate phase on, by the muscle that is weak.', DELEE_TABLE(37, CH, '37-4', '390')),
      table('Restrictions and goals in DeLee ch. 37', ['Operation', 'Restrict first', 'Goal and timing'], [
        ['Rotator cuff repair', 'Active motion; strong cuff work. Passive motion by the therapist, supine.', 'Full passive motion by week 6. More advanced strength work from about month 4.'],
        ['SLAP repair', 'Isolated biceps contraction; passive elevation kept under 90\u00b0 for 4 weeks; external rotation done carefully (peel-back); closed-chain work until week 8.', 'Gradual motion 4 weeks, full motion by week 8, full thrower\u2019s motion by week 12. Rotation at 90\u00b0 abduction from week 4.'],
        ['Anterior capsulolabral stabilisation', 'External rotation under 30\u00b0 for 3 weeks, flexion under 90\u00b0 for 3 weeks; active motion and cuff strengthening withheld early.', 'External rotation 45\u00b0 and flexion 135\u00b0 by week 6; full motion in all planes by week 12.'],
        ['Posterior capsulolabral stabilisation', 'All internal rotation and adduction for 6 weeks; often a longer immobilisation. Resisted internal rotation and horizontal adduction not before 6 to 10 weeks; closed-chain work until week 8 to 12.', 'Full internal rotation and horizontal adduction sought by week 12.']
      ], 'Source: DeLee & Drez ch. 37, shoulder protocols.')
    ], more: [
      link('/topic/scopy-rehab-shoulder-guide', 'Shoulder rehab by operation', 'Subscapularis, Latarjet, tenodesis, release and more')
    ] },
    { id: 'phase', title: 'By phase: what to prescribe', blocks: [
      ifthen('What do I prescribe now?', [
        ['Early after surgery', 'Passive and active-assisted motion in safe ranges, submaximal pain-free isometrics of the cuff and scapula, pain and swelling control, patient education.', 'DeLee ch. 37, acute phase.'],
        ['Non-operative shoulder problem, or past the early restrictions', 'Start in the intermediate phase: activate weak scapular and cuff muscles, arms below shoulder level, pain free.', 'DeLee ch. 37: a non-operative patient would likely begin in the intermediate phase.'],
        ['Good motion, early strength', 'Advanced phase: strength, power and endurance with cuff, deltoid and scapular work. Add sport-specific ranges for the thrower.', 'DeLee ch. 37, advanced phase.'],
        ['Strong and functional', 'Return to activity: advance resistance and volume, add the demands of work or sport.', 'DeLee ch. 37, return-to-activity phase.']
      ], 'Our reading of DeLee & Drez ch. 37, shoulder protocols.'),
      how(['Name the operation and week', 'Look up the restriction in the table.'], ['Order the motion', 'Passive, then active-assisted, as an arc if a brace is used.'], ['Pick the exercise groups', 'From the Shoulder exercise menu, one dumbbell routine, the weak cuff muscle, one scapular pull and push.'], ['Set the review', 'Ask for review at the week the next restriction lifts.'])
    ], more: [
      link('/topic/rehab-ex-shoulder-guide', 'Shoulder exercise menu', 'Each exercise: how, what it trains, when'),
      link('/topic/rehab-orders-guide', 'Rehab orders', 'How to write motion and weight-bearing')
    ] }
  ]
});

export const rehabPathKnee = pack({
  id: 'rehab-path-knee-guide', title: 'What to Advise After Knee Surgery or Injury', place: 'rehabPathLower', updated: '2026-12-24',
  summary: 'For the knee: weight-bearing, brace, motion and exercises to choose or avoid after ACL reconstruction, PCL reconstruction and in patellofemoral pain, with the phase of each',
  aliases: ['knee rehab advice', 'ACL reconstruction rehab', 'PCL reconstruction rehab', 'patellofemoral pain rehab', 'what to tell patient after knee surgery', 'knee brace locked in extension', 'immediate weight bearing ACL', 'knee exercises to avoid'],
  badges: ['DeLee & Drez ch. 37'],
  basis: 'DeLee & Drez 4e ch. 37 (Johnson, Paine), knee protocols: ACL, PCL and patellofemoral considerations',
  tagline: 'ACL: full extension at once, load early, build strength and control. PCL: more careful, locked in extension, quadriceps work, no active flexion for 8 weeks. Patellofemoral pain: strengthen the hip as well as the quadriceps.',
  stats: [
    ['ACL', 'Immediate full passive extension and partial weight-bearing', 'ok', 'DeLee ch. 37: protocols that emphasise these have the most favourable outcomes (guidelines and systematic reviews).'],
    ['PCL', 'Partial weight-bearing in a hinged brace locked in extension', 'op', 'DeLee ch. 37, PCL reconstruction.'],
    ['8 weeks', 'No active knee flexion after PCL reconstruction', 'warn', 'DeLee ch. 37: hamstrings can subluxate the tibia back.']
  ],
  look: [
    ['Which ligament, graft or condition? ACL and PCL protocols differ sharply.', 'DeLee ch. 37: PCL rehab needs to be more conservative than ACL rehab.'],
    ['Is it a non-operative anterior knee pain? Check hip abduction and external rotation strength.', 'DeLee ch. 37, patellofemoral considerations.']
  ],
  act: [
    ['ACL: full passive extension, partial weight-bearing from the start, progressive functional exercise, strength plus balance and neuromuscular control.', 'DeLee ch. 37, ACL reconstruction.'],
    ['PCL: brace locked in extension, quadriceps setting and straight leg raises, squat and lunge only in 0\u201360\u00b0.', 'DeLee ch. 37, PCL reconstruction.']
  ],
  flags: [
    ['Do not allow active hamstring flexion in the first 8 weeks after PCL reconstruction.', 'DeLee ch. 37.'],
    ['A knee that stays stiff or swollen, or cannot reach full extension, needs the surgeon early.', 'Our reading: DeLee ch. 36 and 37 on stiffness and effusion.']
  ],
  numbers: ['ACL: full passive extension at once', 'PCL: 0\u201360\u00b0 for squats, leg press, step-ups, lunges', 'PCL: no active flexion for 8 weeks'],
  key: [
    ['ACL: immediate full passive knee extension, immediate partial weight-bearing, graduated functional exercise and progressive strengthening have the best outcomes. Train proprioception, dynamic stability and neuromuscular control too.', 'DeLee ch. 37, ACL reconstruction.'],
    ['Female athletes show more genu valgum, less relative hamstring strength, a more extended landing knee and hip and trunk weakness. The programme should correct these in all athletes.', 'DeLee ch. 37, ACL reconstruction.'],
    ['PCL: the mainstay is quadriceps strengthening, which counteracts posterior tibial subluxation.', 'DeLee ch. 37, PCL reconstruction.']
  ],
  glance: [
    cards('ACL or PCL?', ['Footprints', 'ACL', 'Extension at once, early partial weight-bearing, progressive load', 'ok'], ['Lock', 'PCL', 'Locked extension brace, quadriceps, 0\u201360\u00b0 only, no active flexion 8 weeks', 'warn'], ['Activity', 'Anterior knee pain', 'Hip abduction and rotation strength plus quadriceps balance', 'info']),
    dodont(['Win full extension early after ACL', 'Use 0\u201360\u00b0 for PCL squats and lunges', 'Add hip work for patellofemoral pain'], ['Treat PCL like an ACL', 'Allow active flexion early after PCL', 'Rely on one single exercise for anterior knee pain'])
  ],
  mistakes: [
    ['Running the PCL like an ACL protocol', 'The PCL rehab needs to be more conservative: the hamstrings can pull the tibia back and the graft stretches.', 'Locked brace, quadriceps work, no active flexion for 8 weeks.'],
    ['Ignoring the hip in anterior knee pain', 'Weak hip abduction and external rotation raise lateral patellofemoral forces.', 'Add hip and trunk strengthening to the quadriceps programme.'],
    ['Strength only after ACL surgery', 'Landing and cutting control, not strength alone, decide the next injury.', 'Add proprioception, dynamic stability and neuromuscular training.']
  ],
  from: BOOK,
  refs: ['delee-4e-ch37', 'delee-4e-ch36'],
  verify: [
    OVERRIDE,
    'The chapter gives no week numbers for ACL phases and no date for meniscus or cartilage procedures. See the arthroscopy rehab pages for those, and for criteria to return to sport.',
    'The female injury rates are quoted from studies in the chapter, not checked here. They support the neuromuscular emphasis only.',
    'For patellofemoral pain the chapter says no single intervention was the most effective. No ladder of treatments is given.'
  ],
  parts: [
    { id: 'lig', title: 'ACL and PCL: what differs', blocks: [
      quickFig('rh-ex-knee-1', 'Exercise choices that fit the early knee programme: activation first, then squatting and single-leg work.', DELEE_TABLE(37, CH, '37-9', '397')),
      table('ACL against PCL reconstruction', ['Item', 'ACL', 'PCL'], [
        ['Weight-bearing', 'Immediate partial weight-bearing', 'Partial weight-bearing in a hinged long-leg brace locked in extension'],
        ['Motion', 'Immediate full passive extension', 'Active flexion avoided for 8 weeks'],
        ['Main exercise', 'Strength, proprioception, dynamic stability, neuromuscular control', 'Quadriceps setting and straight leg raises in the extended brace; squats, leg press, step-ups, lunges only in 0\u201360\u00b0'],
        ['Why', 'Best outcomes in guidelines and systematic reviews', 'Extended position keeps the tibia reduced and lowers forces on the PCL; hamstrings pull the tibia back']
      ], 'Source: DeLee & Drez ch. 37, knee protocols.')
    ], more: [
      link('/topic/scopy-rehab-acl-guide', 'ACL rehab after arthroscopy', 'Phases, brace, weeks'),
      link('/topic/scopy-rehab-other-guide', 'PCL, multiligament and cartilage rehab', 'Table by operation'),
      link('/topic/rehab-ex-knee-guide', 'Knee exercise menu', 'Each exercise: how, what it trains, when')
    ] },
    { id: 'pf', title: 'Anterior knee pain without surgery', blocks: [
      facts(
        ['A multi-part approach is needed. Best outcomes come from programmes that restore strength and alignment at the trunk and hip and quadriceps balance at the knee.', 'DeLee ch. 37, patellofemoral considerations.'],
        ['People with patellofemoral pain are weaker in hip abduction and external rotation than controls.', 'DeLee ch. 37, citing several studies.']
      ),
      pearl('Check the hip before you blame the knee. Ask the patient to stand on one leg and squat a little: does the knee fall in?'),
      warn('This chapter does not cover taping, bracing or injections. Add them only from another opened source.')
    ] }
  ]
});
