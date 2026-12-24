import { cards, dodont, facts, fig, link, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

const DEL = (ch: number, authors: string, f: string, pg: string) => `Courtesy: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter ${ch} (${authors}), ${f}, p. ${pg}.`;
const D39 = (f: string, pg: string) => DEL(39, 'Paine R, Hariri T', `Fig. ${f}`, pg);
const D50T = (f: string, pg: string) => DEL(50, 'Economopoulos K, Brockmeier SF', `Table ${f}`, pg);

/* ------------------------------------------------------------------ S33 (S32 is folded in here) */
export const scopyRehabShoulder = pack({
  id: 'scopy-rehab-shoulder-guide', title: 'Shoulder Rehab by Operation', place: 'scopyShoulderAfter', updated: '2026-12-24',
  summary: 'One table per group of operations: sling, first motion, strength and sport. Cuff, subscapularis, patch and fracture repairs; Bankart, bone block, Latarjet and posterior repairs; biceps, SLAP, release and others',
  aliases: ['shoulder rehab', 'rehabilitation after rotator cuff repair', 'rehab after Bankart', 'rehab after Latarjet', 'sling after shoulder surgery', 'when to start strengthening', 'subscapularis rehab', 'biceps tenodesis rehab', 'SLAP rehab', 'return to sport shoulder', 'shoulder protocol', 'pendulum exercises', 'passive range of motion', 'abduction pillow'],
  badges: ['AANA Shoulder ch. 2 to 25', 'DeLee & Drez ch. 46 to 55'],
  basis: 'The postoperative sections of the AANA Shoulder chapters and DeLee & Drez ch. 46, 47, 48, 50, 51, 53. These are the authors’ own plans, not trials',
  tagline: 'Protect the repair for 4 to 6 weeks, get motion back, add strength at about 12 weeks, return to sport at about 6 months. Latarjet and the biceps are the main exceptions.',
  stats: [
    ['12 weeks', 'Tendon healing time. Start cuff strength after this', 'warn', 'AANA ch. 12: most re-tears happen early.'],
    ['4–6 weeks', 'Usual sling after a cuff or labral repair', 'info', 'Most AANA chapters. Latarjet and biceps tenotomy are different.'],
    ['~6 months', 'Full sport after most repairs. Contact sport after Latarjet at 3 months', 'ok', 'AANA ch. 5, 12, 17, 21; DeLee ch. 46.']
  ],
  look: [
    ['Is the repair secure? Tear size, tissue quality, age and comorbidity set the pace', 'AANA ch. 5 and 6.'],
    ['Is the shoulder stiff or at risk of stiffness (adhesive capsulitis before surgery)?', 'AANA ch. 6.']
  ],
  act: [
    ['Hand, wrist and elbow move on day 1 in every plan', 'AANA and DeLee chapters.'],
    ['Passive motion first, then helped, then active. Strength last', 'AANA ch. 5, 6, 12, 19.'],
    ['Fix the plan with the physiotherapist before the operation', 'DeLee ch. 50.']
  ],
  flags: [
    ['Strengthening before 12 weeks after a cuff repair', 'AANA ch. 12: tendon healing takes about 12 weeks.'],
    ['Pushing up on the arm after an AC repair', 'AANA ch. 7: it can break the repair.'],
    ['Pain with every exercise', 'AANA ch. 15: keep the motion painless.']
  ],
  numbers: ['Cuff repair: sling 6 weeks, strength 12 weeks, full activity 6 months (AANA ch. 12).', 'Bankart: sport at 4 to 8 months. Revision Bankart: sling 4 weeks (AANA ch. 2 and 4).', 'Latarjet: contact sport at 3 months when the X-ray shows union (AANA ch. 17).'],
  key: [
    ['Cuff repairs wait 12 weeks for strength. After instability repairs light strength starts between 4 and 12 weeks and full strength comes later.', 'AANA ch. 2, 4, 5, 11, 12, 21.'],
    ['The plan changes with the repair: a massive tear is slower, a stiff shoulder is faster.', 'AANA ch. 6.'],
    ['Latarjet is different: the graft, not the soft tissue, sets the time.', 'AANA ch. 17 and DeLee ch. 46.']
  ],
  glance: [
    { k: 'timeline', title: 'A typical cuff repair', items: [
      { when: 'Day 1', what: 'Sling. Hand, wrist and elbow. Pendulums in week 1', tone: 'info' },
      { when: '6 weeks', what: 'Sling off. Passive, then helped motion', tone: 'op' },
      { when: '12 weeks', what: 'Cuff strengthening starts', tone: 'warn' },
      { when: '6 months', what: 'Full activity, including throwing', tone: 'ok' }
    ] },
    cards('Fast or slow?', ['Activity', 'Faster', 'Small tear with adhesive capsulitis, or a stiff shoulder', 'info'], ['Lock', 'Slower', 'Massive tear that needed releases', 'warn'], ['Anchor', 'Graft-based', 'Latarjet and bone block: wait for the X-ray', 'op'], ['Zap', 'Special', 'Biceps tenodesis: no resisted elbow bend for 2 months', 'danger']),
    dodont(['Start motion on day 1 with the hand and elbow', 'Keep each exercise painless', 'Check the X-ray before strength after a bone procedure'], ['Strengthen a cuff at 6 weeks', 'Use one plan for every shoulder', 'Push up on the arm after an AC repair'])
  ],
  mistakes: [
    ['One plan for every shoulder', 'A massive tear needs slow care. A small tear with a stiff capsule needs motion early. One plan fails one of them.', 'Set the plan by tear size, repair security, tissue and the risk of stiffness (AANA ch. 5 and 6).'],
    ['Strengthening a cuff early', 'The tendon takes about 12 weeks to heal and most re-tears happen in this time.', 'Hold strength until 12 weeks. There is no need to rush motion because stiffness after a repair is uncommon in that chapter (AANA ch. 12).'],
    ['Treating a Latarjet like a Bankart', 'The graft and the bone decide the pace. The sling can be short and motion is free in these chapters.', 'Follow the Latarjet plan and the 3-month X-ray (AANA ch. 17, DeLee ch. 46).']
  ],
  from: 'AANA The Shoulder ch. 2, 3, 4, 5, 6, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25; DeLee & Drez ch. 39, 46, 47, 48, 50, 51, 53.',
  refs: ['delee-4e-ch39', 'delee-4e-ch46', 'delee-4e-ch47', 'delee-4e-ch48', 'delee-4e-ch50', 'delee-4e-ch51', 'delee-4e-ch53', 'aana-shoulder-ch2', 'aana-shoulder-ch5', 'aana-shoulder-ch12', 'aana-shoulder-ch17', 'aana-shoulder-ch19', 'aana-shoulder-ch20'],
  verify: [
    'Every time and angle here is the authors’ own plan, not a trial result. The books differ, so we show them side by side. A local protocol or the operating surgeon’s plan comes first.',
    'Superior capsular reconstruction and tendon transfers are not described: our opened books give no technique or rehab for them. (This page also covers what was planned as a separate cuff, subscapularis and SCR rehab page. The cuff rehab numbers were already on the cuff pages and are collected here.)',
    'Stiffness after a cuff repair is 2 to 7% in AANA ch. 5 and called very low in ch. 12. The authors’ rehab speeds differ for that reason.',
    'The AANA ch. 11 plan is for capsular plication in general. The AANA ch. 4 plan is for a revision Bankart. Check the home page of an operation for the steps of the surgery.',
    'The numbers on this page are copied from the home pages of each operation. If one is corrected there, check it here.',
    'DeLee ch. 46 says the length or position of a sling after a first dislocation does not change the chance of another, in pooled trials. That is for non-operative care.'
  ],
  parts: [
    { id: 'rules', title: 'Rules for all shoulders', blocks: [
      quickFig('scopy-sh-dl39_12', 'Plyoball closed-chain perturbations: the therapist taps the ball and the patient holds the position. This trains the reflex that holds the joint.', D39('39-12', '415')),
      facts(
        ['The plan depends on the age and health of the patient, the quality of the tissue and the repair, and the size of the tear.', 'AANA ch. 5.'],
        ['After a repair with big releases or a massive tear, go slower. In a small tear with adhesive capsulitis, go faster because stiffness is the risk.', 'AANA ch. 6.'],
        ['Cuff tendon healing takes about 12 weeks and most re-tears happen early, so strength waits. Motion does not need to be pushed, since stiffness after a cuff repair is low in that chapter.', 'AANA ch. 12.'],
        ['Keep every exercise painless. Strength starts when motion is nearly full and painless.', 'AANA ch. 15.'],
        ['Shoulder rehab is not only strength: after instability, the sense of joint position is lower and can be trained. Surgery that tightens the capsule helps that feedback.', 'DeLee ch. 39.'],
        ['After a first dislocation the length and position of the sling do not change the risk of another dislocation in pooled trials.', 'DeLee ch. 46.']
      ),
      fig('scopy-sh-dl39_13', 'Wall bounce: the patient bounces a small plyoball around a circle on the wall to train position sense.', D39('39-13', '415')),
      remember(['Day 1 hand, week 6 motion, week 12 strength, month 6 sport', 'The cuff timetable in one line. Instability repairs are close to it.']),
      link('/topic/scopy-shoulder-complications-guide', 'What can go wrong', 'Stiffness, nerve and re-tear'),
      link('/topic/scopy-throwing-guide', 'Throwing athletes', 'Conditioning and return to throwing')
    ] },
    { id: 'cuff', title: 'Cuff, subscapularis, patch and fracture', blocks: [
      table('Cuff and related repairs', ['Operation', 'Sling', 'Motion', 'Strength and sport'], [
        ['Cuff repair (AANA ch. 5)', 'Abduction sling', 'Pendulums in week 1. Active lying motion at 4 to 6 weeks (6 if the repair is poor). Full active motion and shoulder blade work at 6 to 8 weeks', 'Cuff strength at 12 weeks. Full recovery at 6 months or more. Scores and strength plateau at 12 months'],
        ['Linked double-row repair (AANA ch. 12)', '6 weeks. Wrist and elbow move. Passive outward turn if the subscapularis is intact. Table slides at once for a single tendon', 'At 6 weeks the sling is off, outward turn and rope and pulley start', 'Strength and inward turn at 12 weeks. Full activity, including throwing, tennis and golf, at 6 months'],
        ['Thrower with a cuff repair (DeLee ch. 50)', 'Sling with an abduction pillow, 6 weeks', 'Elbow, wrist and hand at once. No overhead stretching until 6 weeks', 'Strength at 12 weeks. Interval throwing at 4 months. Throwing from the mound at 6 months if motion and strength are full and there are no symptoms'],
        ['With releases or a massive tear (AANA ch. 6)', 'Sling 6 weeks', 'Passive outward turn at the side at once. Forward lift from about 6 weeks (passive, helped, active)', 'Strength at 12 to 14 weeks. Work and sport training at 6 to 8 months'],
        ['Patch or matrix graft (AANA ch. 9)', 'Sling with a 15° abduction pillow, 6 weeks (5 to 6 in one pearl)', 'Pendulums and elbow, wrist and hand 3 times a day. Therapy at about 6 weeks', 'Only after full painless active lift'],
        ['Partial tear, transtendon (AANA ch. 20)', 'Sling 4 weeks', 'Pendulums from day 2, 4 times a day. Passive motion at 2 weeks. Goal 90% of passive motion at 12 weeks and full at 4 months', 'Light cuff isometrics and shoulder blade work at 6 weeks. Light resistance at 12 weeks. Full activity at 6 months'],
        ['Subscapularis (AANA ch. 19)', 'No outward turn beyond neutral for 6 weeks', 'Passive forward lift (dangling) at 1 to 2 weeks. Passive outward turn at 2 to 3 weeks. After 6 weeks active motion grows 10 to 15° a week. Inward turn waits 6 to 8 weeks', 'Strength at 3 months. Full return at 6 months or later'],
        ['Subscapularis (DeLee ch. 53)', 'Sling with a small pillow, off after week 5', 'Passive outward turn to 20° after week 1, then to 30°. Inward turn stretches at 8 to 9 weeks', 'Resistance at 10 to 12 weeks'],
        ['Greater tuberosity fracture (AANA ch. 22)', 'Sling at the side with a waist strap, 6 weeks', 'Elbow, wrist, hand and shoulder blade exercises from day 1. Therapy within 7 to 10 days. Passive lift and outward turn lying down for 6 weeks. Passive inward turn at 6 weeks. Active motion once the X-ray shows healing (X-rays at 2 weeks, 6 weeks, 3 months)', 'Gentle strength at 12 weeks. All activity usually by 6 months']
      ], 'Source: AANA The Shoulder and DeLee & Drez chapters as named. Authors’ plans, not trials. See the verify list.'),
      warn('Superior capsular reconstruction and tendon transfers: no technique or rehab is given in the books we opened, so none is shown here.'),
      table('If it goes wrong (AANA ch. 20)', ['Situation', 'Idea'], [
        ['Stiff and stuck', 'No clear window. If the shoulder has plateaued for 1 month, at least 5 to 6 months after surgery, and it limits function: arthroscopic release of adhesions and a gentle manipulation can be considered'],
        ['Stiff soon after surgery with a good response to an injection', 'May be an inflammatory adhesive capsulitis. Use steroid with care'],
        ['A defect that does not heal and hurts', 'A revision full-thickness repair can be considered. After a medial failure, medialise the footprint 5 to 7 mm in the revision']
      ], 'Source: AANA The Shoulder ch. 20 (Angelo).'),
      link('/topic/scopy-cuff-repair-guide', 'Cuff repair', 'Steps and a table of three sources'),
      link('/topic/scopy-cuff-mobilise-guide', 'Cuff mobilisation', 'Releases and slides'),
      link('/topic/scopy-cuff-irreparable-guide', 'Irreparable cuff and revision', 'Patch and augmentation'),
      link('/topic/scopy-subscapularis-guide', 'Subscapularis repair', 'Steps and two rehab plans')
    ] },
    { id: 'instab', title: 'Instability and bone procedures', blocks: [
      table('Instability repairs', ['Operation', 'Sling', 'Motion', 'Strength and sport'], [
        ['Bankart (AANA ch. 2)', 'Week 1 in a sling', 'Pendulums and helped outward turn to 20° in weeks 2 to 5. Lift to 150° and outward turn to 40° in weeks 5 to 8', 'Cuff and shoulder blade strength at 8 to 12 weeks. Sport motion at 12 to 16 weeks. Return at 4 to 8 months'],
        ['Revision Bankart (AANA ch. 4)', '4 weeks. Lift to 90°, outward turn 40°, abduction 45°', 'Sling off at 4 weeks. Lift 140°, abduction 60° at 4 to 8 weeks. Gentle stretching to full at 8 to 12 weeks', 'Isometrics and light bands at 4 to 8 weeks. Sport rehab at 3 months. Throwing at 4.5 months. Mound at 6 months. Full recovery at 1 year'],
        ['HAGL repair (AANA ch. 3)', 'Sling 4 weeks', 'Lift to 90° (helped) and outward turn to 30°. Lift to 140° at 4 to 6 weeks. Full motion at 8 weeks', 'Strength after 3 months. Return at 5 to 6 months'],
        ['Bony Bankart (AANA ch. 13)', 'Sling with an abduction pillow, 3 weeks. Out twice a day for elbow exercises', 'Therapy from week 3. Avoid combined abduction and outward turn until week 12', 'Return to sport at 4 to 6 months'],
        ['Remplissage (AANA ch. 10)', 'Neutral turn sling, 4 weeks. Pendulums after week 1', 'Supervised therapy at 4 weeks to restore motion and shoulder blade rhythm', 'Strength after 3 months. Sport at about 6 months'],
        ['Bone block (AANA ch. 16)', 'Sling for 3 weeks', 'Passive and helped motion at 3 weeks', 'Cuff and shoulder blade strength after 6 weeks. Non-contact sport at 3 months. Throwing and contact at 6 months'],
        ['Latarjet (AANA ch. 17)', 'Abduction sling for comfort only', 'No therapy at first. The patient lifts and moves freely. No limit on inward or outward turn', 'Contact sport at 3 months once the 3-month X-ray shows union'],
        ['Latarjet (DeLee ch. 46)', 'Simple sling, full time for 2 weeks', 'Out of the sling for daily use after 2 weeks. Free motion exercises at 1 month', 'Contact sport at 3 months with X-ray healing of the graft'],
        ['Posterior Bankart (AANA ch. 21)', 'Immobiliser in about 15° outward turn, arm kept behind the trunk, 4 weeks', 'Helped motion in the shoulder blade plane and outward turn from 4 weeks. No inward turn with the arm raised. Free motion at 8 weeks', 'Sport training at 3 to 4 months. Collision sport and free weights at 6 months'],
        ['Posterior repair (DeLee ch. 47)', 'Abduction pillow sling at 30°, no inward turn. Off at 6 weeks', 'Passive motion from week 1. Full active motion by 3 months', 'Strength from 2 to 3 months. Sport-specific work at 80% strength. Return at 6 to 9 months'],
        ['Capsular plication (AANA ch. 11)', 'Abduction pillow brace 4 to 6 weeks', 'Active motion alone for 3 weeks. Therapy at 8 weeks. No strict passive motion', 'Isometrics and shoulder blade work in the third month. Full strength in the fourth. Contact sport at about 6 months'],
        ['Multidirectional instability (DeLee ch. 48)', 'Neutral turn sling, small pillow, 6 weeks', 'Isometric cuff and shoulder blade work from day 1', 'Most motion at 3 months. Full activity at about 6 months'],
        ['Panlabral repair (AANA ch. 24)', 'Immobiliser in outward turn, 6 weeks, elbow against the hip', 'Full active and passive motion after 6 weeks', 'Strength at 12 weeks, or later if motion is not full. Sport at 4 to 6 months']
      ], 'Source: AANA The Shoulder and DeLee & Drez chapters as named. Authors’ plans, not trials.'),
      fig('scopy-sh-dl39_14', 'The 90/90 position: tossing a 2-pound plyoball into a rebounder (A, B). A late-stage drill for throwers.', D39('39-14', '415')),
      link('/topic/scopy-instability-repair-guide', 'Bankart repair', 'Steps, anchors and the rehab table'),
      link('/topic/scopy-remplissage-bone-guide', 'Remplissage and bone procedures', 'Principles'),
      link('/topic/scopy-posterior-mdi-guide', 'Posterior and multidirectional instability', 'Repair and rehab')
    ] },
    { id: 'other', title: 'Biceps, SLAP, release and others', blocks: [
      table('Other shoulder operations', ['Operation', 'Plan'], [
        ['Biceps tenodesis (AANA ch. 14)', 'Brace 4 weeks. Progressive motion from 3 weeks. No resisted elbow bend or palm-up turn for 2 months. Strength and slow return to sport at 3 to 5 months. X-ray and MRI before heavy activity'],
        ['Biceps tenodesis (DeLee ch. 51)', 'Phase 1, to 4 weeks: protect the repair, passive motion, elbow motion without resistance. Phase 2, 4 to 12 weeks: sling off at 4 to 6 weeks, active motion, cuff and shoulder blade strength. Phase 3, 12 weeks to 6 months: strength. Throwers start throwing at 3 months and use the mound at 4.5 months. Sport at 4 to 6 months'],
        ['SLAP repair (AANA ch. 25)', 'Sling 4 weeks. Gentle supervised motion. Isometrics at 6 weeks. Light weights at 8 weeks. Eccentric strength at 12 weeks. Pitchers start throwing at 4.5 months and use the mound at 6 months'],
        ['Stiff shoulder release (AANA ch. 15)', 'Therapy on day 0 or 1, five times a week for 3 weeks. Home exercises 4 to 5 times a day for 5 to 6 minutes. A continuous passive motion machine between sessions. Strength only when motion is near full and painless'],
        ['AC joint repair or reconstruction (AANA ch. 7 and 8)', 'Sling 6 weeks. Pendulums at once. Strength at 3 months. Full sport at 4 to 6 months after a repair. After a graft reconstruction normal activity at 12 to 16 weeks'],
        ['Suprascapular nerve release (AANA ch. 18)', 'Sling for comfort in week 1. Motion from day 1. Full overhead activity within 6 weeks. Strength at 6 weeks if it is the only procedure. If a SLAP repair was done too: sling 3 to 4 weeks then the SLAP plan. A nerve test at 6 months'],
        ['Scapulothoracic bursectomy (AANA ch. 23)', 'Shoulder blade motion starts at once. Shoulder strength from about 4 weeks, then shoulder blade strength. Return to sport after about 3 months of supervised rehab']
      ], 'Source: AANA The Shoulder and DeLee & Drez chapters as named. Authors’ plans, not trials.'),
      pearl('If two plans differ, follow the one of the operating surgeon and look at the X-ray or the healing, not at the calendar alone. Every plan in these books is the authors’ own (AANA and DeLee).'),
      link('/topic/scopy-slap-guide', 'SLAP lesions', 'Repair or tenodesis'),
      link('/topic/scopy-biceps-guide', 'Biceps tenotomy and tenodesis', 'Steps and rehab'),
      link('/topic/scopy-stiff-shoulder-guide', 'Stiff shoulder', 'Capsular release'),
      link('/topic/scopy-ac-joint-guide', 'AC joint', 'Repair and reconstruction')
    ] }
  ]
});

/* ------------------------------------------------------------------ S34 */
export const scopyThrowing = pack({
  id: 'scopy-throwing-guide', title: 'The Thrower: Conditioning and Return to Throwing', place: 'scopyShoulderAfter', updated: '2026-12-24',
  summary: 'Treat the whole chain, restore motion and shoulder blade control, train position sense, then follow a stepped throwing programme',
  aliases: ['throwing athlete', 'interval throwing program', 'return to throwing', 'GIRD', 'scapular strengthening', 'cuff strengthening', 'external rotator strengthening', 'proprioception shoulder', 'plyoball', 'rebounder', 'overhead athlete rehab', 'long toss', 'mound'],
  badges: ['DeLee & Drez ch. 39, 50, 52'],
  basis: 'DeLee & Drez ch. 50 (Economopoulos, Brockmeier: the thrower’s shoulder), ch. 52 (stretching and strengthening) and ch. 39 (Paine, Hariri: proprioception)',
  tagline: 'Treat the whole chain from the legs to the hand. Get motion and shoulder blade control back first. Then go up the throwing steps and go back a step if it hurts.',
  stats: [
    ['4 months', 'Interval throwing after a cuff repair in a thrower', 'info', 'DeLee ch. 50.'],
    ['6 months', 'Mound after a cuff repair, if motion and strength are full', 'ok', 'DeLee ch. 50.'],
    ['6–12 weeks', 'Usual time for the throwing programme itself', 'warn', 'DeLee ch. 50.']
  ],
  look: [
    ['Loss of inward turn on the throwing arm (GIRD), a weak outward turn, a poor shoulder blade', 'DeLee ch. 50 and ch. 52.'],
    ['Pain at any throwing step: go back one step', 'DeLee ch. 50.']
  ],
  act: [
    ['Rest first. Then restore motion, treat GIRD, and strengthen the shoulder blade, cuff and legs together', 'DeLee ch. 50.'],
    ['Add position-sense work: wall drills and a rebounder', 'DeLee ch. 39.'],
    ['Start throwing only with a good exam, painless motion and a good strength test', 'DeLee ch. 50.']
  ],
  flags: [
    ['Loss of motion', 'DeLee ch. 50: the most common problem. Throwers feel even a small loss.'],
    ['Resisted turning at 90° of abduction while the shoulder still hurts', 'DeLee ch. 52: keep the arm at the side first.'],
    ['Returning to full competition too fast', 'DeLee ch. 50: watch innings, pitch count and rest.']
  ],
  numbers: ['GIRD over 20° can be treated without surgery (DeLee ch. 50).', 'Position players progress to throws from 180 ft. Pitchers to long toss at 120 ft, then the mound (DeLee ch. 50).', 'Each step 2 to 3 times on separate days (DeLee ch. 50).'],
  key: [
    ['Four phases: acute, intermediate, strengthening, return to throwing.', 'DeLee ch. 50 (Wilk and colleagues).'],
    ['The shoulder cannot be treated alone: core, legs and shoulder blade all count.', 'DeLee ch. 50 and ch. 52.'],
    ['Never skip a step in the throwing programme. If it hurts, go back one step.', 'DeLee ch. 50.']
  ],
  glance: [
    sequence('Four phases', 'Acute: rest, settle pain, restore motion, treat GIRD', 'Intermediate: more strength and flexibility, shoulder blade and core', 'Strengthening: power, endurance, plyometrics, start the throwing programme', 'Return to throwing: 6 to 12 weeks of steps, then competition'),
    cards('Train these', ['Activity', 'Outward turners', 'Tubing, arm at the side first', 'info'], ['Layers', 'Shoulder blade', 'Retractors, protractors, depressors', 'op'], ['Zap', 'Position sense', 'Wall drills, plyoball, rebounder', 'ok'], ['Ruler', 'Motion', 'Sleeper’s stretch, cross-body stretch', 'warn']),
    dodont(['Go back one step when it hurts', 'Warm up until you sweat lightly, then stretch', 'Treat the legs, core and shoulder blade too'], ['Skip steps in the programme', 'Throw with pain', 'Return to full competition without watching pitch count'])
  ],
  mistakes: [
    ['Treating only the shoulder', 'The throw uses legs, hips, trunk and shoulder blade. A fault below can overload the shoulder.', 'Correct the whole chain from the legs to the arm (DeLee ch. 50).'],
    ['Starting to throw too early', 'Throwing loads the repair or the tendon before motion and strength are ready.', 'Start the programme only with a good exam, painless motion and a good strength test (DeLee ch. 50).'],
    ['Pushing through pain at a step', 'It shows the shoulder is not ready for that load.', 'Rest a short time and go back one step. Move on when pain-free (DeLee ch. 50).']
  ],
  from: 'DeLee & Drez ch. 50 (Economopoulos K, Brockmeier SF), ch. 52 (Rudolph GH and colleagues) and ch. 39 (Paine R, Hariri T).',
  refs: ['delee-4e-ch39', 'delee-4e-ch50', 'delee-4e-ch52'],
  verify: [
    'The throwing steps are from one table in DeLee ch. 50 taken from another study (a reference in the chapter). Table 50-2 in the copy we have repeats most of Table 50-1 for the first steps. We show the tables as printed.',
    'Time points (interval throwing at 4 months, mound at 6 months) are the chapter authors’ plan for a cuff repair. For SLAP and biceps tenodesis other chapters give other times. See the rehab-by-operation page.',
    'The throwing programme in the tables is for baseball. DeLee ch. 50 does not give a plan for other sports.',
    'No numbers are given for the strength test or the exam needed to start throwing: DeLee ch. 50 only says satisfactory.',
    'The position-sense drills are from the rehabilitation chapter (ch. 39). Studies of proprioception after instability and with fatigue are quoted there and we did not open them.'
  ],
  parts: [
    { id: 'phases', title: 'Four phases of rehab', blocks: [
      quickFig('scopy-sh-dl39_14', 'The 90/90 position: tossing a 2-pound plyoball into a rebounder (A, B). A late-stage drill for throwers.', D39('39-14', '415')),
      facts(
        ['Most shoulder injuries in throwers start with non-operative care: rest and then rehab.', 'DeLee ch. 50.'],
        ['The rehab aims at every fault in the chain: legs, hip, trunk, shoulder blade, shoulder and arm.', 'DeLee ch. 50.'],
        ['Acute phase: local treatment for pain and swelling (anti-inflammatory drugs, injections, ice). All throwing stops. Normalise motion and treat GIRD with stretches such as the sleeper’s stretch. Start work on the outward turners, the shoulder blade and the legs.', 'DeLee ch. 50.'],
        ['GIRD over 20° has been shown to settle without surgery.', 'DeLee ch. 50.'],
        ['Intermediate phase: more isotonic strength and flexibility. Outward turners, shoulder blade retractors, protractors and depressors. Side-lying outward turn and prone rowing into outward turn are favoured. Core, jogging and sprinting.', 'DeLee ch. 50.'],
        ['Strengthening phase: stronger drills, power and endurance, plyometrics and dynamic stability work, then the interval throwing programme.', 'DeLee ch. 50.'],
        ['Return to throwing: a stepped programme that usually takes 6 to 12 weeks. Short throws, long toss, then position-specific throwing or the mound. Pain means a short rest and a step back.', 'DeLee ch. 50.'],
        ['Return to competition is cautious, with attention to innings, pitch count and rest.', 'DeLee ch. 50.']
      ),
      link('/topic/scopy-dyskinesis-guide', 'Shoulder blade dyskinesis', 'Exam and the sleeper’s stretch picture'),
      link('/topic/scopy-biceps-slap-exam-guide', 'Exam for biceps and SLAP', 'Where the pain comes from')
    ] },
    { id: 'condition', title: 'Motion, shoulder blade, cuff and position sense', blocks: [
      facts(
        ['More outward turn than inward turn is linked to shoulder problems in throwers, and so is lack of flexibility. Stretch before activity: inward turn and across the chest, and inward turn with extension behind the back.', 'DeLee ch. 52.'],
        ['Strength is the mainstay for most athletes with cuff or biceps trouble. Emphasise the outward turners. Rubber tubing is simple and works.', 'DeLee ch. 52.'],
        ['Start with the arm at the side until pain is gone. Avoid resisted turning at 90° of abduction while there is pain. Bring the arm to 45° when pain has fully gone, then to the working range.', 'DeLee ch. 52.'],
        ['Most recreational and non-throwing athletes do not need strength at 90° of abduction.', 'DeLee ch. 52.'],
        ['If a poor shoulder blade is the main cause, retraining and strengthening the stabilisers can cure the problem. If it is the result of another lesion, therapy may still be needed after the lesion is fixed.', 'DeLee ch. 52.'],
        ['Core stability matters. The shoulder cannot be treated alone.', 'DeLee ch. 52.'],
        ['Position sense is lower in a shoulder with recurrent instability. It also falls with fatigue of the inward and outward turners. The latter may explain more injuries late in a long game.', 'DeLee ch. 39.'],
        ['Drills: wall perturbations with a plyoball, the wall bounce, and tossing into a rebounder at 90/90. Surgery that tightens the capsule may help the feedback loop.', 'DeLee ch. 39.']
      ),
      fig('scopy-sh-dl39_12', 'Plyoball closed-chain perturbations against the wall.', D39('39-12', '415')),
      fig('scopy-sh-dl39_13', 'The wall bounce: bouncing a small plyoball in a circle on the wall.', D39('39-13', '415')),
      remember(['Side first, then 45°, then 90°', 'How to bring the arm up when you strengthen the outward turners.']),
      link('/topic/scopy-rehab-shoulder-guide', 'Rehab by operation', 'Times after each operation')
    ] },
    { id: 'throw', title: 'The throwing programme', blocks: [
      facts(
        ['Before throwing, jog or cycle until you sweat lightly. Heat may be used before stretching. Stretch all muscles. Throw at less than full strength and without pain.', 'DeLee ch. 50.'],
        ['Each step is done 2 to 3 times on separate days. To move on, there must be no pain or stiffness during or after, and the throw must look easy. If pain comes, go back a step.', 'DeLee ch. 50.'],
        ['The programme has two phases. Phase 1 is long toss. Phase 2 is throwing off the mound for pitchers.', 'DeLee ch. 50.'],
        ['After a cuff repair, phase 1 starts at 4 months. Pitchers throw long toss out to 120 ft, then 60 ft with the windup on level ground, then phase 2 on the mound. Position players go to 180 ft and then do fielding drills for their position.', 'DeLee ch. 50.'],
        ['At 6 months pitchers can throw from the mound at full effort, if the motion and strength are full and there are no symptoms.', 'DeLee ch. 50.'],
        ['Watch the mechanics closely. A changed action can lead to the next injury.', 'DeLee ch. 50.']
      ),
      fig('scopy-sh-dl50_t1', 'Level 1 of the throwing programme for position players and pitchers: 15 steps in three stages. Fastballs at 50% then 75% effort, then batting practice, then breaking pitches, then a simulated game.', D50T('50-1', '565')),
      fig('scopy-sh-dl50_t2', 'Level 2: the interval programme for throwing from the mound.', D50T('50-2', '566')),
      table('The steps in plain words (DeLee ch. 50)', ['Stage', 'What'], [
        ['1: steps 1 to 8', 'Fastballs only. 15 to 70 throws at 50% from 120 ft. Then a mix of 50% and 75% throws'],
        ['2: steps 9 to 11', 'Fastballs at 75% plus batting practice, in growing amounts'],
        ['3: steps 12 to 14', 'Breaking balls start at 50%, then 75%. More batting practice'],
        ['Step 15', 'A simulated game, adding 15 throws to the pitch count each workout']
      ], 'Source: DeLee & Drez ch. 50, Tables 50-1 and 50-2.'),
      warn('Other sports: the chapter gives only a baseball programme. Use the same ideas (steps, no pain, back one step) but not these numbers.'),
      pearl('If the throw stops looking effortless, go back a step. Stiffness is the commonest problem in throwers, so a clear plan from day 1 is the best protection (DeLee ch. 50).'),
      link('/topic/scopy-slap-guide', 'SLAP lesions', 'Return-to-throwing results'),
      link('/topic/scopy-shoulder-complications-guide', 'What can go wrong', 'Stiffness in throwers')
    ] }
  ]
});
