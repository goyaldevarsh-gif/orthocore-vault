import { cards, dodont, facts, how, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const DEL = (ch: number, authors: string, f: string, pg: string) => `Courtesy: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter ${ch} (${authors}), Fig. ${f}, p. ${pg}.`;

/* ------------------------------------------------------------------ K38 */
export const scopyRehabMeniscus = pack({
  id: 'scopy-rehab-meniscus-guide', title: 'Rehab After Meniscus Surgery', place: 'scopyKneeAfter', updated: '2026-12-23',
  summary: 'Three phases after meniscus repair, what changes for radial, root and transplant surgery, trimming (meniscectomy), and what to check before play',
  aliases: ['meniscus rehab', 'meniscus repair rehabilitation', 'meniscectomy recovery', 'weight bearing after meniscus repair', 'brace after meniscus repair', 'return to play meniscus', 'hop test', 'crossover hop', 'root repair rehab', 'meniscus transplant rehab', 'knee bending limit 90 degrees', 'meniscus repair weight bearing'],
  badges: ['DeLee & Drez ch. 96', 'AANA Knee ch. 6–9'],
  basis: 'DeLee & Drez ch. 96 (Maak, Rodeo), postoperative management · AANA Knee ch. 6, 7, 8 and 9',
  tagline: 'Trimming is quick, a repair is slow. After a repair, protect the back of the meniscus from deep bending and the repair from pulling apart. Move early, load late, and return by what the knee can do, not by the date.',
  stats: [
    ['About 6 months', 'Usual return to sport after a repair', 'ok', 'DeLee ch. 96: it depends on progress.'],
    ['90°', 'Bending limit early after a back-horn, radial or complex repair', 'warn', 'DeLee ch. 96: deep bending shears and pulls the back of the meniscus.'],
    ['Over 80%', 'Strength of the other leg needed before play', 'info', 'DeLee ch. 96.']
  ],
  look: [
    ['Before play: full motion, no catching or locking, strength over 80% of the other leg.', 'DeLee ch. 96: no hard data exist, these tests have proved useful.'],
    ['Single-leg hop and crossover hop with under 15% deficit.', 'DeLee ch. 96: they need strength and balance.']
  ],
  act: [
    ['Start motion in the recovery room. Quadriceps work (isometrics, straight-leg raises) at once.', 'DeLee ch. 96.'],
    ['Vertical or bucket-handle repair: early weight bearing with the knee straight. Radial or complex: toe-touch for 4–6 weeks.', 'DeLee ch. 96: weight in extension compresses a vertical tear, but pulls a radial one apart.'],
    ['Strength work only after full normal motion.', 'DeLee ch. 96.']
  ],
  flags: [
    ['Back-horn repair: no deep bending early.', 'DeLee ch. 96.'],
    ['Radial repair: weight is delayed longer (6–8 weeks in AANA ch. 7).', 'AANA Knee ch. 7.'],
    ['A transplant has its own plan. Do not copy a repair plan.', 'DeLee ch. 96; AANA Knee ch. 9.']
  ],
  numbers: ['Phase 1 to about week 6. Phase 2 weeks 6–14. Phase 3 weeks 14–22 (DeLee ch. 96).', 'Meniscectomy: crutches only until the limp is small, usually a few days (AANA Knee ch. 6).', 'Root repair: full weight over 8 weeks, activity at about 4 months (AANA Knee ch. 8).'],
  key: [
    ['The back of the meniscus moves and is pulled when you bend deeply, so bending is limited to 90° for the first weeks after some repairs.', 'DeLee ch. 96.'],
    ['Weight on a straight knee presses a vertical tear together. Weight on a radial tear pulls it apart. So the two get different weight plans.', 'DeLee ch. 96.'],
    ['The dates are rough guides. Move on when the knee is ready.', 'DeLee ch. 96.']
  ],
  glance: [
    cards('Three phases', ['Lock', 'Phase 1, to week 6', 'Protect. Motion to 90°, quadriceps', 'warn'], ['Repeat', 'Phase 2, weeks 6–14', 'Normal motion, then strength', 'op'], ['Activity', 'Phase 3, weeks 14–22', 'Run, agility, sport drills', 'ok']),
    sequence('Repair rehab', 'Motion on day 0', 'Weight by tear type', 'Normal gait, brace off', 'Strength after full motion', 'Run, then sport tests'),
    dodont(['Fit weight bearing to the tear shape', 'Test hops before clearing'], ['Deep bending early after a back-horn repair', 'Return by the calendar'])
  ],
  mistakes: [
    ['One plan for every repair', 'A radial or root repair is pulled apart by loads that help a vertical repair.', 'Choose the weight and bending plan by tear type and repair.'],
    ['Strengthening before the knee moves', 'A stiff knee swells and loses more motion.', 'Get full normal motion, then strength.'],
    ['Return on a date', 'No study gives strict criteria, and a repair heals at its own pace.', 'Check motion, symptoms, strength and hop tests.']
  ],
  from: 'Maak TG, Rodeo SA, DeLee & Drez ch. 96; AANA Knee ch. 6 (resection), 7 (repair), 8 (root), 9 (transplant).',
  refs: ['delee-4e-ch96', 'aana-knee-ch6', 'aana-knee-ch7', 'aana-knee-ch8', 'aana-knee-ch9'],
  verify: [
    'Weight-bearing plans differ between sources. DeLee ch. 96: early weight in extension for vertical and bucket-handle repairs, toe-touch 4–6 weeks for radial and complex. AANA ch. 7: crutches with early weight bearing, but radial repairs restricted for 6–8 weeks. AANA ch. 8 (root): none at first, full weight over 8 weeks. We show all of them.',
    'Transplant: DeLee ch. 96 says toe-touch with a double-upright hinged brace for 4 weeks, full weight by 6 weeks, light jogging at 4–6 months. AANA ch. 9 says no weight for 4 weeks, full weight at 4 weeks and jogging at about 4 months. We show both.',
    'The 80% strength and 15% hop limits are the DeLee authors’ own rules, not trial-tested criteria. The chapter says no strict criteria exist.',
    'The meniscectomy line comes from AANA ch. 6. We did not use a trimming protocol from DeLee ch. 96.',
    'Root repair plans differ between papers. See the root tears page.'
  ],
  parts: [
    { id: 'table', title: 'By operation', blocks: [
      quickFig('scopy-reh-dl96_16', 'All-inside repair on the scope: the tear (A, B), the device (C), the first anchor (D), after the second anchor and tensioning (E), and the final stitches (F).', DEL(96, 'Maak TG, Rodeo SA', '96-16', '1128')),
      table('Plans in the sources', ['Operation', 'Weight', 'Bending', 'Sport'], [
        ['Trim (meniscectomy)', 'Crutches until the limp is small, a few days', 'Early motion, quadriceps work', 'No fixed rule. Therapy only in some'],
        ['Vertical or bucket-handle repair', 'Early, knee straight, using crutches', '90° for 3 weeks if not displaced, 4–6 weeks if displaced bucket-handle', 'Pivoting at 4–6 months (AANA ch. 7); about 6 months (DeLee ch. 96)'],
        ['Radial or complex repair', 'Toe-touch 4–6 weeks (DeLee), none for 6–8 weeks (AANA)', 'Limit to 90° for 4 weeks', 'About 6 months'],
        ['Root repair', 'None at first, full over 8 weeks (AANA ch. 8)', '0–90° at first', 'About 4 months (AANA ch. 8)'],
        ['Transplant', 'Toe-touch or none for 4 weeks, full by 4–6 weeks', 'Limit to 90° for 4 weeks', 'Jog at 4–6 months. High impact only if the patient accepts the risk, at 6–8 months']
      ], 'Source: DeLee & Drez ch. 96; AANA Knee ch. 6, 7, 8, 9. The sources differ, see the notes.'),
      link('/topic/scopy-meniscus-repair-guide', 'Repair techniques'),
      link('/topic/scopy-meniscus-root-guide', 'Root tears: rehab in three papers'),
      link('/topic/scopy-meniscus-transplant-guide', 'Transplant')
    ] },
    { id: 'phases', title: 'The three phases after repair', blocks: [
      table('DeLee & Drez phases', ['Phase', 'Aim', 'What you do'], [
        ['1: day 0 to about week 6', 'Protect and wake up the knee', 'Passive and assisted motion from the recovery room, goal straight to 90°. Straight-leg raises and quadriceps isometrics. Weight by repair type. A normal gait before the crutches go.'],
        ['2: weeks 6–14', 'Normal motion, start strength', 'Full normal arc, then strengthening and balance. Brace off when the quadriceps control the knee. Pool and bike work.'],
        ['3: weeks 14–22', 'Sport', 'Running early in this phase, then agility and sport drills. Isokinetic and jump training. Deep bending and pivoting last.']
      ], 'Source: DeLee & Drez ch. 96, postoperative management.'),
      pearl('The time spans are rough. Each phase starts when the knee is ready, not when the week comes.')
    ] },
    { id: 'play', title: 'Ready for play?', blocks: [
      facts(
        ['Needed: full motion, no mechanical symptoms, strength over 80% of the other leg.', 'DeLee ch. 96.'],
        ['Single-leg hop and crossover hop with under 15% deficit. Both test balance and strength on one leg.', 'DeLee ch. 96.'],
        ['Pivoting sports at 4–6 months and no point tenderness or effusion, with full extension and painless last bending.', 'AANA Knee ch. 7.'],
        ['Most return at about 6 months, according to progress.', 'DeLee ch. 96.']
      ),
      link('/topic/scopy-return-sport-guide', 'Return to running and sport')
    ] }
  ]
});

/* ------------------------------------------------------------------ K39 */
export const scopyRehabAcl = pack({
  id: 'scopy-rehab-acl-guide', title: 'Rehab After ACL Reconstruction', place: 'scopyKneeAfter', updated: '2026-12-23',
  summary: 'What the evidence says about weight bearing, bracing, extension, motion machines, open and closed chain work, balance training and swelling, and the authors’ own plan',
  aliases: ['ACL rehab', 'ACL rehabilitation', 'accelerated ACL rehab', 'closed chain exercise', 'open chain exercise', 'bracing after ACL', 'CPM after ACL', 'proprioception training', 'neuromuscular training', 'ACL prevention programme', 'cryotherapy', 'extension first', 'quadriceps strength after ACL', 'EMG biofeedback'],
  badges: ['DeLee & Drez ch. 98', 'AANA Knee ch. 25–28'],
  basis: 'DeLee & Drez ch. 98 (Niska, Petrigliano, McAllister), rehabilitation section · AANA Knee ch. 25, 26, 27, 28 · ACL surgery pages in this app',
  tagline: 'Early weight bearing and early motion are safe. Full extension comes first. Closed-chain work first, open-chain work later. Train balance for a year. The plans in the books differ, so the table shows them side by side.',
  stats: [
    ['Early weight', 'Safe: it does not loosen the graft', 'ok', 'DeLee ch. 98: and it gives less front knee pain than no weight.'],
    ['10° a day', 'Aim for bending once full extension is kept', 'info', 'DeLee ch. 98.'],
    ['6–12 months', 'Balance sense stays weaker after ACL injury', 'warn', 'DeLee ch. 98: so keep training balance.']
  ],
  look: [
    ['Every visit: full extension, effusion, quadriceps lag, bending.', 'DeLee ch. 98 and ch. 107.'],
    ['Before sport: stability, no effusion, strength and fatigue hop tests.', 'DeLee ch. 98.']
  ],
  act: [
    ['Weight bearing with crutches and a hinged brace locked straight, from day 1. Therapy starts at once.', 'DeLee ch. 98.'],
    ['Brace off at 1–2 weeks (authors). Bike when the brace is off.', 'DeLee ch. 98.'],
    ['Start with closed-chain work. Add open-chain work later, for example from about 6 weeks.', 'DeLee ch. 98.']
  ],
  flags: [
    ['Lost extension: act early, with the other knee as the guide.', 'DeLee ch. 98 and ch. 107.'],
    ['Functional tests done rested miss risk: 68% failed the hop test when tired.', 'DeLee ch. 98.'],
    ['A repaired meniscus does not change the DeLee rehab. The AANA all-inside authors delay weight bearing after a hard repair.', 'DeLee ch. 98; AANA Knee ch. 27.']
  ],
  numbers: ['Neuromuscular training lowers the ACL injury rate in female athletes (systematic review, DeLee ch. 98).', 'Closed-chain trial: better stability and less front knee pain. In both groups 95% regained full motion (DeLee ch. 98).', 'Agility drills are safe when motion is 0–120° and quadriceps strength is 60% of the other leg (DeLee ch. 98).'],
  key: [
    ['Protecting the graft by not loading it does not help. Loading it early and carefully helps motion and pain without loosening the graft.', 'DeLee ch. 98.'],
    ['Closed chain (foot fixed) is thought safer early than open chain (foot free). The best plan starts closed and later adds open chain.', 'DeLee ch. 98.'],
    ['Balance is part of the programme, not an extra. It is weak for 6–12 months.', 'DeLee ch. 98.']
  ],
  glance: [
    cards('Principles', ['Lock', 'Extension first', 'A straight knee before anything else', 'warn'], ['Activity', 'Move and load early', 'Safe for the graft', 'ok'], ['Repeat', 'Closed chain, then open', 'Open chain from about 6 weeks', 'op'], ['Zap', 'Train balance', 'For a year', 'info']),
    sequence('Phases', 'Straight, cold, quadriceps', 'Bending, walking, bike', 'Strength, closed then open chain', 'Straight-line running at about 3 months', 'Agility, then sport tests'),
    dodont(['Keep the knee straight and cold early', 'Test hops tired'], ['Skip the balance work', 'Let one week’s date decide return'])
  ],
  mistakes: [
    ['A long period without weight', 'Early weight did not loosen the graft and gave less front knee pain.', 'Start weight bearing in the brace with crutches.'],
    ['Only open-chain leg extensions', 'The joint force falls on the knee, and the literature advises starting closed chain.', 'Start closed chain and add open chain, for example from about 6 weeks.'],
    ['Clearing on a rested hop test', 'Hop symmetry was normal at rest, but 68% were abnormal when tired (mean 11 months).', 'Include fatigue and weight-bearing tests.']
  ],
  from: 'Niska JA, Petrigliano FA, McAllister DR, DeLee & Drez ch. 98 (rehabilitation, return to play); AANA Knee ch. 25, 26, 27, 28.',
  refs: ['delee-4e-ch98', 'aana-knee-ch25', 'aana-knee-ch26', 'aana-knee-ch27', 'aana-knee-ch28'],
  verify: [
    'DeLee ch. 98 quotes studies we did not open for each of these statements: early weight bearing, brace in hyperextension, closed against open chain, electrical stimulation, proprioception, neuromuscular training, cryotherapy.',
    'The “10° a day” aim is the DeLee authors’ goal for bending after surgery. AANA ch. 25 raises a motion machine by 5–10° a day. Both are authors’ choices.',
    'Open chain: DeLee says closed chain is thought safer early, but one report found similar results in weeks 2–6 and another found open plus closed chain from week 6 gave more quadriceps torque and sport 2 months earlier. We show both.',
    'Rehab plans from the AANA chapters (25, 26, 27, 28) and Atlas ch. 3 are in the ACL pages and are not repeated here.',
    'The 60% strength agility rule and the 4–5 week start come from DeLee ch. 98 citing one study.'
  ],
  parts: [
    { id: 'evidence', title: 'What the evidence says', blocks: [
      quickFig('scopy-reh-dl98_14', 'Closed-chain exercise (A) and open-chain exercise (B) after ACL reconstruction.', DEL(98, 'Niska JA, Petrigliano FA, McAllister DR', '98-14', '1161')),
      facts(
        ['Early weight bearing and early rehab do not make the knee looser, and they bring less front knee pain than staying off the leg.', 'DeLee ch. 98.'],
        ['Bracing in full or even hyper-extension early helps to reach full extension at 3 months, and lowers swelling and pain. Long-term outcome is the same.', 'DeLee ch. 98.'],
        ['The aim is to keep full extension and gain about 10° of bending a day.', 'DeLee ch. 98.'],
        ['A motion machine is not routine.', 'DeLee ch. 98.'],
        ['Closed chain (foot fixed: squat, leg press) is thought safer early than open chain (foot free: leg extension). The shin slides forward less at 10–40° of bending, but more beyond 70°. Squats with the body weight behind the feet give the least slide.', 'DeLee ch. 98.'],
        ['In one trial closed chain gave better stability, less front knee pain and more satisfaction. In both groups 95% got full motion. Another review found similar results for open and closed chain in the first 2–6 weeks.', 'DeLee ch. 98.'],
        ['Adding open-chain work at about 6 weeks gave more quadriceps torque and sport about 2 months earlier in one study.', 'DeLee ch. 98.'],
        ['Electrical stimulation: results are mixed but it is safe. Biofeedback (muscle signal on a screen) was better than electrical stimulation for peak torque.', 'DeLee ch. 98.'],
        ['Balance and position sense are weak for 6–12 months and improve with training. Keep training for a year.', 'DeLee ch. 98.'],
        ['Cold helps pain but has no long-term effect on the result. Compression and elevation also help.', 'DeLee ch. 98.']
      ),
      warn('The sources disagree on weight bearing after a hard meniscus repair done at the same time. DeLee changes nothing. The all-inside authors give 3 weeks off the leg (AANA Knee ch. 27).')
    ] },
    { id: 'authors', title: 'One plan, and the other books', blocks: [
      table('The DeLee authors’ plan', ['Time', 'What happens'], [
        ['Day 1', 'Weight bearing with crutches in a hinged brace locked straight. Physical therapy begins: motion, then patella mobilisation, then strength.'],
        ['1–2 weeks', 'The brace is stopped. Stationary bike when out of the brace.'],
        ['3 months', 'Straight-line running, if motion and strength are back.'],
        ['8–9 months', 'Full sport.']
      ], 'Source: DeLee & Drez ch. 98, rehabilitation protocol. A repaired meniscus does not change the plan.'),
      link('/topic/scopy-acl-graft-guide', 'Graft type and rehab'),
      link('/topic/scopy-acl-single-bundle-guide', 'Single-bundle plan (AANA ch. 25)'),
      link('/topic/scopy-acl-double-bundle-guide', 'Double-bundle plan (AANA ch. 26)'),
      link('/topic/scopy-acl-allinside-guide', 'All-inside plan (AANA ch. 27)'),
      link('/topic/scopy-acl-revision-guide', 'Revision plan (AANA ch. 28)'),
      link('/topic/scopy-complications-ligament-guide', 'Stiff knee: how to treat it')
    ] },
    { id: 'results', title: 'Results to expect', blocks: [
      facts(
        ['Satisfaction is over 90%. About 95% report normal or near-normal function at long-term follow-up.', 'DeLee ch. 98.'],
        ['70–90% return to the same or a higher level of sport.', 'DeLee ch. 98.'],
        ['Patellar tendon and hamstring grafts give no overall difference in laxity, outcome, return to sport, hop test or motion in level I trials.', 'DeLee ch. 98.']
      ),
      link('/topic/scopy-return-sport-guide', 'When to run and play')
    ] }
  ]
});

/* ------------------------------------------------------------------ K40 */
export const scopyRehabOther = pack({
  id: 'scopy-rehab-other-guide', title: 'Rehab After PCL, Multiligament and Cartilage Surgery', place: 'scopyKneeAfter', updated: '2026-12-23',
  summary: 'One table by procedure: PCL, outer corner, inner corner, multiligament, microfracture, plug transfer, allograft, cell implant and OCD, with the DeLee four-phase and three-phase plans',
  aliases: ['PCL rehab', 'multiligament rehab', 'PLC rehab', 'cartilage rehab', 'microfracture rehab', 'OATS rehab', 'ACI rehab', 'MACI rehab', 'toe-touch weight bearing', 'four phase rehab', 'hamstring avoid', 'rehab table by procedure', 'rehabilitation protocol table', 'OCD rehab'],
  badges: ['DeLee & Drez ch. 97, 101', 'AANA Knee ch. 15–20, 29–34'],
  basis: 'Table built from the PCL, corners, multiligament and cartilage pages of this app · DeLee & Drez ch. 101 (Table 101-2) and ch. 97 (Gomoll, Cole) · AANA Knee ch. 15–20, 29–34',
  tagline: 'These knees heal slowly. Most start with a brace locked straight, little or no weight, and early gentle motion. Cartilage repair needs 9–12 months before impact. Use the table to compare, and the linked page for the full plan.',
  stats: [
    ['6 weeks', 'Toe-touch or no weight after a corner reconstruction', 'warn', 'DeLee ch. 101 and AANA Knee ch. 32.'],
    ['9–12 months', 'Before pivoting and impact after cartilage repair', 'info', 'DeLee ch. 97.'],
    ['1 year', 'Not sooner than this for multiligament reconstruction', 'danger', 'AANA Knee ch. 33.']
  ],
  look: [
    ['Match the plan to the exact operation, graft and repair site.', 'Each chapter writes its plan for its own technique.'],
    ['Check swelling, stiffness and strength before each step.', 'DeLee ch. 97: a protracted healing time is not obvious to the patient.']
  ],
  act: [
    ['PCL and corners: brace locked straight, no hamstring work early, limit shin sag.', 'DeLee ch. 99 and 101.'],
    ['Cartilage repair: protect the repair (touch-down weight), early motion, patience.', 'DeLee ch. 97.'],
    ['Use the linked page for the full plan.', 'Each page holds the source detail.']
  ],
  flags: [
    ['Hamstring work and external rotation in the first weeks after PCL or corner surgery.', 'DeLee ch. 99 and 101.'],
    ['Open-chain exercise after a patellofemoral graft.', 'DeLee ch. 97: avoid it altogether.'],
    ['Impact too soon: the patient feels fine long before the repair has matured.', 'DeLee ch. 97.']
  ],
  numbers: ['Corner plan: four phases of 0–8, 9–12, 13–24 and 24+ weeks (DeLee ch. 101).', 'Cell-based cartilage repair: 3 phases, touch-down weight for 6 weeks, impact not before 9–12 months (DeLee ch. 97).', 'Cartilage graft maturation takes 12–24 months (DeLee ch. 97).'],
  key: [
    ['Ligament plans protect the graft from the forces it will see, that is, the shin sliding back for the PCL and varus or external rotation for the corner.', 'DeLee ch. 99 and 101.'],
    ['Cartilage plans follow the biology: fill, integrate, harden.', 'DeLee ch. 97.'],
    ['Protection costs motion. Stiffness is more likely when motion is protected (MPFL graft).', 'AANA Knee ch. 12.']
  ],
  glance: [
    cards('What sets the plan', ['Link', 'Ligament graft', 'Protect from the forces it meets', 'warn'], ['Layers', 'Cartilage repair', 'Follow healing: fill, integrate, harden', 'op'], ['Lock', 'Brace and weight', 'Most start locked straight, with little weight', 'info']),
    sequence('Cartilage repair', 'Touch-down weight 6 weeks', 'Motion machine, early bending', 'Full weight over weeks', 'Strengthen from about 3 months', 'Impact at 9–12 months'),
    dodont(['Watch swelling and motion at each step', 'Remind the patient of the limits'], ['Allow open chain on a patella graft', 'Run because the knee feels fine'])
  ],
  mistakes: [
    ['Using the ACL plan for a PCL or corner', 'Hamstring pull and external rotation load these grafts.', 'Use the plan for the graft that was done.'],
    ['Early impact after cartilage repair', 'The repair tissue matures for 12–24 months.', 'Impact at 9–12 months, and not before.'],
    ['Copying one weight-bearing time', 'The books give different times for the same operation.', 'Follow the surgeon’s plan for the technique used.']
  ],
  from: 'AANA Knee ch. 12, 15–20, 29–34; DeLee & Drez ch. 97 (Gomoll AH, Cole BJ), ch. 99 and ch. 101 (Table 101-2).',
  refs: ['delee-4e-ch97', 'delee-4e-ch99', 'delee-4e-ch101', 'aana-knee-ch15', 'aana-knee-ch16', 'aana-knee-ch17', 'aana-knee-ch18', 'aana-knee-ch19', 'aana-knee-ch20', 'aana-knee-ch29', 'aana-knee-ch30', 'aana-knee-ch31', 'aana-knee-ch32', 'aana-knee-ch33', 'aana-knee-ch34'],
  verify: [
    'This page reuses the numbers of the PCL, corners, multiligament and cartilage pages in a table. If a plan there changes, change it here.',
    'Sources disagree on timing and weight, for example microfracture touch-down for 2 weeks (AANA ch. 16) against 6 weeks (DeLee ch. 97), and cell implant partial weight for 6–8 weeks (AANA ch. 20).',
    'DeLee ch. 101 Table 101-2 is the authors’ protocol for corner reconstruction. AANA ch. 32 gives no weight for 6 weeks. We show both.',
    'Rehab after MPFL, reefing and tubercle transfer is on the patella page and is not repeated.',
    'Allograft and OCD plans come from the AANA chapters only.'
  ],
  parts: [
    { id: 'table', title: 'By operation', blocks: [
      quickFig('scopy-reh-dl97_6', 'Microfracture on the scope: a full-thickness defect on the femoral condyle (A), after preparing the edges (B), and with the pick holes in the base (C).', DEL(97, 'Gomoll AH, Cole BJ', '97-6', '1142')),
      table('Plans in the sources', ['Operation', 'Weight', 'Motion and brace', 'Impact or sport'], [
        ['PCL, transtibial (ch. 29)', 'None for 3–5 weeks, straight', 'Motion from week 3–5', 'Sport after 9–12 months'],
        ['PCL, inlay (ch. 31)', 'Half weight at 4–6 weeks', 'Locked 2 weeks, then 0–90° prone', 'Jog 10–12 weeks, sport 6–9 months'],
        ['PCL, all-inside (ch. 30)', 'Not stated', 'Therapy at once', 'Non-contact about 6 months, contact about 8, if over 80%'],
        ['Outer corner (ch. 32, DeLee 101)', 'None for 6 weeks (toe-touch in DeLee)', '0–90° passive from the start (DeLee: locked 2 weeks)', '7 months isolated, 9 combined'],
        ['Inner corner (ch. 33)', 'Toe-touch 6 weeks in the brace', 'Full motion from week 1', 'Not before 1 year if multiligament'],
        ['Multiligament (ch. 34)', 'In a brace locked straight', 'Motion machine 0–60° from day 1', 'Not before about 1 year'],
        ['Microfracture (ch. 16)', 'Touch-down 2 weeks, then +25% a week', 'Motion machine 6–8 hours a day', 'Jog 4 months, sport 6–8 months'],
        ['Plug transfer (ch. 17)', 'None for 1–3 weeks, full by 6', 'Early motion', 'Sport 3–6 months'],
        ['Allograft plug (ch. 18)', 'Toe-touch 6 weeks (condyle)', 'Patella graft: flexion limited to 30–45°', 'Not stated here'],
        ['Cell implant (ch. 19, 20)', '15–20 lb for 6–8 weeks', 'Brace and motion machine early', 'Impact up to 12 months, full recovery up to 18'],
        ['OCD drilling (ch. 15)', 'None for 6 weeks, then as tolerated', 'No routine motion machine', 'Sport only when healing is shown']
      ], 'Source: AANA Knee ch. 15–20, 29–34; DeLee & Drez ch. 99, 101, 97 (as already shown on the linked pages).'),
      link('/topic/scopy-pcl-guide', 'PCL: rehab table'),
      link('/topic/scopy-corners-surgery-guide', 'Corners: rehab'),
      link('/topic/scopy-multiligament-guide', 'Multiligament: after surgery'),
      link('/topic/scopy-cartilage-choose-guide', 'Microfracture: rehab'),
      link('/topic/scopy-cartilage-restore-guide', 'Plugs, allograft and cells: rehab'),
      link('/topic/scopy-ocd-guide', 'OCD'),
      link('/topic/scopy-patella-surgery-guide', 'Patella surgery: rehab')
    ] },
    { id: 'corner', title: 'Corner reconstruction in four phases', blocks: [
      table('DeLee & Drez Table 101-2', ['Phase', 'Aim', 'Plan'], [
        ['1: weeks 0–8', 'Protect the graft', 'Locked straight for 2 weeks, then passive motion 0–90°. Toe-touch weight for 6 weeks. Quadriceps sets and patella mobilisation. Avoid hamstring stretches and external rotation or varus stress.'],
        ['2: weeks 9–12', 'Normal gait', 'Full motion, balance work, closed-chain strength, no swelling.'],
        ['3: weeks 13–24', 'Strength and running', 'Strength at least 85% of the other leg, run on level ground, start plyometrics, build endurance.'],
        ['4: week 24 on', 'Sport', 'Equal strength, balance, no pain with running, agility, jumping. Pass sport-specific screens.']
      ], 'Source: DeLee & Drez ch. 101, Table 101-2.')
    ] },
    { id: 'cart', title: 'Cartilage in three phases', blocks: [
      table('DeLee & Drez ch. 97', ['Phase', 'Plan'], [
        ['Fill (proliferative)', 'Touch-down weight for 6 weeks. Motion machine 6–8 hours a day to avoid adhesions. Patellofemoral defects limited at first to 40–60° of bending, but many centres now go to 90° in 2 weeks.'],
        ['Integration (transition)', 'Full weight over several weeks. Exercises depend on the defect site. No open-chain work at all for patellofemoral grafts.'],
        ['Hardening (remodelling), about 3 months on', 'More load: strength and impact. Pivoting and high impact not before 9–12 months. Full maturation 12–24 months.']
      ], 'Source: DeLee & Drez ch. 97, postoperative management. Plug and allograft transfer: 6 weeks protected weight, then faster. No long-distance running in the first year after allograft.'),
      pearl('Stationary biking is allowed as early as 8–12 weeks. Basketball and soccer wait 9–12 months (DeLee ch. 97).')
    ] }
  ]
});

/* ------------------------------------------------------------------ K41 */
export const scopyReturnSport = pack({
  id: 'scopy-return-sport-guide', title: 'Return to Running and Sport', place: 'scopyKneeAfter', updated: '2026-12-23',
  summary: 'The tests and times the books use before running and sport, by operation, how to build sport back step by step, and how to lower the chance of an injury again',
  aliases: ['return to sport', 'return to running', 'return to play', 'reinjury', 'hop test', 'functional testing', 'fatigue testing', 'straight-line running', 'agility drills', 'ACL prevention programme', 'neuromuscular training', 'sport progression', 'sit on heels', 'when can I run', 'when can I play'],
  badges: ['DeLee & Drez ch. 96–98, 101, 107', 'AANA Knee ch. 25–34'],
  basis: 'DeLee & Drez ch. 98 (return to play), ch. 96, 97, 101 and ch. 107 (return to sports) · AANA Knee ch. 25–34',
  tagline: 'No book gives one standard test. All agree on a pattern: full motion, no swelling, equal strength, then a step-by-step return of speed, cutting and contact. Test when tired. Train balance. Wait longer after grafts and cartilage repair.',
  stats: [
    ['3 months', 'Earliest straight-line running after ACL reconstruction', 'info', 'DeLee ch. 98 and AANA Knee ch. 26, 27.'],
    ['8–9 months', 'Full sport after ACL in the DeLee authors’ plan', 'ok', 'DeLee ch. 98.'],
    ['68%', 'Failed the hop test when tired, though normal at rest', 'warn', 'DeLee ch. 98: at a mean of 11 months.']
  ],
  look: [
    ['Full motion, no effusion, stability, and strength: over 80% (meniscus, PCL), 85% (corner) or within 10% (stiff knee).', 'DeLee ch. 96, 101, 107; AANA Knee ch. 30.'],
    ['Single-leg and crossover hops, tested when tired, under 15% deficit.', 'DeLee ch. 96 and 98.']
  ],
  act: [
    ['Add speed and change of direction slowly. Then sport drills, then against a defender, then play.', 'DeLee ch. 107.'],
    ['Impact every other day at first.', 'DeLee ch. 107.'],
    ['Do the injury-prevention exercises before clearing.', 'AANA Knee ch. 27 and DeLee ch. 98.']
  ],
  flags: [
    ['Hamstring graft: most re-ruptures were in the first year.', 'AANA Knee ch. 24, on the ACL graft page.'],
    ['Cartilage and allograft: do not rush. Matures 12–24 months.', 'DeLee ch. 97.'],
    ['A knee that loses motion or swells with a new step: go back one step.', 'DeLee ch. 107.']
  ],
  numbers: ['ACL: 5–9 months in one programme, 8–9 months in the DeLee authors’ plan, 9 ± 2 months (double-bundle authors), 9–12 months after revision.', 'Meniscus repair about 6 months. Root repair about 4 months. PCL 6–9 months or more. Corner 7–9 months.', 'Cartilage repair and multiligament: 9–12 months and not before a year.'],
  key: [
    ['A rested test is not enough. Test with fatigue and with weight on the leg.', 'DeLee ch. 98.'],
    ['Movement quality matters as much as strength: balance, landing and cutting drills lower the injury rate.', 'DeLee ch. 98.'],
    ['Each step is passed on what the knee does, not on the date.', 'DeLee ch. 96 and 107.']
  ],
  glance: [
    cards('Before running', ['Lock', 'Full motion', 'Equal to the other knee', 'ok'], ['Droplet', 'No swelling', 'No effusion', 'ok'], ['Activity', 'Strength', 'Over 80% (meniscus, PCL)', 'info']),
    sequence('Build sport', 'Straight-line running', 'Speed and direction change', 'Sport drills alone', 'Drills against a defender', 'Training, then game'),
    dodont(['Test tired and under load', 'Check motion every day at first'], ['Clear on one rested hop test', 'Skip the balance programme'])
  ],
  mistakes: [
    ['Clearing on a calendar date', 'The times are averages. Some knees need a year.', 'Clear on motion, swelling, strength and hop tests.'],
    ['Only testing at rest', 'Rested hops look normal when tired hops are not.', 'Test with weight and fatigue.'],
    ['Going back to full sport in one step', 'A knee that is strong in a line may fail on a cut.', 'Add speed, direction, a defender, then play.']
  ],
  from: 'DeLee & Drez ch. 96, 97, 98, 101, 107; AANA Knee ch. 24–34.',
  refs: ['delee-4e-ch96', 'delee-4e-ch97', 'delee-4e-ch98', 'delee-4e-ch101', 'delee-4e-ch107', 'aana-knee-ch24', 'aana-knee-ch25', 'aana-knee-ch26', 'aana-knee-ch27', 'aana-knee-ch28', 'aana-knee-ch30', 'aana-knee-ch32', 'aana-knee-ch33', 'kim-2021-ch12'],
  verify: [
    'Kim ch. 12 and the other books give slightly different times and limits (see the Kim part). Kim’s 70% pass at 3 months and 85 to 90% at 6 to 9 months are that author group’s plan, not trial-tested criteria.',
    'DeLee ch. 98 states that no standard or objective return-to-play criteria exist. The limits in this page are the authors’ own and are not trial-tested.',
    'Strength limits differ: 60% to start agility work, 80% for meniscus and PCL, 85% for the corner, within 10% for a stiff knee. We show the source of each.',
    'Hop-test limits: the under-15% limit is from DeLee ch. 96 (meniscus). DeLee ch. 98 does not give a number.',
    'The ACL return time is a range, 5–9 months to 9–12 months, because the books differ and graft type matters.',
    'Prevention evidence: the neuromuscular training review quoted by DeLee ch. 98 is about female athletes. We did not open it.'
  ],
  parts: [
    { id: 'times', title: 'Times by operation', blocks: [
      quickFig('scopy-reh-dl107_2', 'Self-check for full bending: sit back on the heels. If bending is short, the pelvis tilts away from the stiff knee.', DEL(107, 'Shelbourne KD, Freeman H', '107-2', '1290')),
      table('When the sources allow running and sport', ['Operation', 'Running', 'Sport', 'Source'], [
        ['ACL (DeLee authors)', 'Straight line at 3 months', 'Full sport at 8–9 months', 'DeLee ch. 98'],
        ['ACL (single bundle)', 'Not stated', 'High-risk activity not before 4.5 months (patellar tendon), 6–9 months (soft tissue)', 'AANA ch. 25'],
        ['ACL (double bundle)', 'Jogging after 3 months', 'About 9 ± 2 months, sometimes a year', 'AANA ch. 26'],
        ['ACL (all-inside)', 'By 3 months', 'Not before 6 months, after the prevention exercises', 'AANA ch. 27'],
        ['ACL revision', 'No jogging 4 months, no running 5', '9–12 months by quadriceps strength', 'AANA ch. 28'],
        ['Meniscus repair', 'Early in phase 3, from week 14', 'About 6 months', 'DeLee ch. 96'],
        ['Root repair', 'Not stated', 'About 4 months', 'AANA ch. 8'],
        ['Meniscus transplant', 'Light jog at 4–6 months', 'High impact at 6–8 months only after talking through the risk', 'DeLee ch. 96'],
        ['PCL', 'Jog at 10–12 weeks (inlay)', 'Non-contact about 6 months, contact about 8, over 80% strength', 'AANA ch. 30, 31'],
        ['Corner', 'Run on level ground in phase 3', '7 months isolated, 9 combined', 'DeLee ch. 101; AANA ch. 32'],
        ['Multiligament', 'Not stated', 'Not before about 1 year', 'AANA ch. 33'],
        ['Cartilage repair', 'Bike from 8–12 weeks', 'Pivoting and impact 9–12 months', 'DeLee ch. 97']
      ], 'Source: as listed. The pages on each operation hold the full plan.'),
      link('/topic/scopy-rehab-acl-guide', 'ACL rehab'),
      link('/topic/scopy-rehab-meniscus-guide', 'Meniscus rehab'),
      link('/topic/scopy-rehab-other-guide', 'PCL, multiligament, cartilage rehab')
    ] },
    { id: 'tests', title: 'What to test', blocks: [
      table('Tests and limits in the sources', ['Test', 'Limit', 'Source'], [
        ['Motion', 'Equal to the other knee, including hyperextension', 'DeLee ch. 107'],
        ['Effusion and stability', 'No effusion, a stable knee', 'DeLee ch. 98'],
        ['Strength, meniscus', 'Over 80% of the other leg', 'DeLee ch. 96'],
        ['Strength, corner', 'At least 85%', 'DeLee ch. 101'],
        ['Strength, stiff knee', 'Within 10%', 'DeLee ch. 107'],
        ['Hops: single-leg and crossover', 'Under 15% deficit', 'DeLee ch. 96'],
        ['Fatigue testing', 'Hop test again when tired and with weight on the leg', 'DeLee ch. 98'],
        ['Agility drills may start', 'Motion 0–120° and quadriceps at 60%', 'DeLee ch. 98']
      ], 'Source: as listed. No standard objective criteria exist (DeLee ch. 98).'),
      warn('Self-check at home: sit on the heels. A tilt of the pelvis means the knee does not bend fully, and the end feel of a towel stretch tells you if extension is short (DeLee ch. 107).')
    ] },
    { id: 'kim', title: 'ACL: the Kim 2021 view, beside AANA and DeLee', blocks: [
      p('Kim, Knee Arthroscopy (2021) ch. 12 agrees with the others that there is no standard test. It gives a five-step plan and a set of limits. They are one author group’s plan.'),
      table('Kim ch. 12 five-step plan after an ACL', ['Step', 'Weeks', 'Aim'], [
        ['1', '0 to 3', 'Control swelling. Wake up the quadriceps with full extension. Bend to 90 degrees by week 1 and at least 130 by week 3. Weight shifting from day 2 to 3, normal walking by 2 to 3 weeks.'],
        ['2', '4 to 6', 'Normal gait on a treadmill. Single-leg balance. Start light strength. Active leg curls without weight.'],
        ['3', '7 to 12', 'More strength: leg press at a limited angle, leg extension from 90 to 45 degrees only, leg curl with weight.'],
        ['4', '13 to 18', 'Test at 3 months (strength, balance, laxity, questionnaire; pass at 70% of the other leg). Light running if passed. Jumping, plyometrics, balance disturbance training.'],
        ['5', '19 to 24', 'Speed, agility and sport-specific work. Return to sport when the knee reaches 85 to 90% of the other side at 6 to 9 months.']
      ], 'Kim ch. 12 (Kim, Lee).'),
      table('Where the books differ', ['Point', 'AANA and DeLee', 'Kim ch. 12'], [
        ['Straight-line running', 'About 3 months (DeLee ch. 98, AANA ch. 26, 27)', 'About 3 months, if the 3-month test is passed at 70%'],
        ['Return to full sport', '8 to 9 months (DeLee). AANA: 4.5 to 9 months by graft, 9 ± 2 months for double bundle', '6 to 9 months, when 85 to 90% of the other side on every test'],
        ['Open-chain leg extension', 'DeLee: open chain can be added at about 6 weeks', 'Only 90 to 45 degrees (from 6 weeks, up to 12 weeks); the full range after 12 weeks'],
        ['Hamstring graft, leg curl', 'Not specified in this page', 'Isolated curls from 6 weeks (from 3 weeks if pain allows); eccentric work at 5 months'],
        ['Using time alone', 'No standard exists (DeLee ch. 98)', 'Time was the only criterion in 42% of 209 studies, and over 80% allowed return before 9 months']
      ], 'DeLee ch. 98, AANA ch. 25–27, Kim ch. 12.'),
      facts(
        ['Of 7556 patients in a review: 81% returned to any sport, 65% to their pre-injury level, 55% to competitive level.', 'Kim ch. 12.'],
        ['Three steps in return: return to participation, return to sport, return to performance.', 'Kim ch. 12, consensus statement.'],
        ['Laxity limit used for clearance in some studies: side-to-side difference under 3 mm. A pivot shift that is back to normal is a key condition.', 'Kim ch. 12.'],
        ['After a hamstring graft, flexor strength is down 10 to 30%. After a patellar tendon graft the extensors are weaker.', 'Kim ch. 12.'],
        ['A functional brace is helpful in theory, but there is no proof.', 'Kim ch. 12.']
      ),
      link('/topic/scopy-acl-pivot-guide', 'High-grade pivot shift')
    ] },
    { id: 'build', title: 'Building sport back, and avoiding reinjury', blocks: [
      how(
        ['1', 'Equal motion and strength.'],
        ['2', 'Speed and change of direction, a little at a time.'],
        ['3', 'Drills for the sport, alone.'],
        ['4', 'Drills against a defender.'],
        ['5', 'Scrimmage, then the game.']
      ),
      facts(
        ['Start impact when motion and strength are equal, and use it every other day at first.', 'DeLee ch. 107.'],
        ['Check motion every day to find an early loss, and adjust the load.', 'DeLee ch. 107.'],
        ['Neuromuscular training (jumps, technique, strength, balance, core) lowered the ACL injury rate in female athletes in a review.', 'DeLee ch. 98.'],
        ['After a revision: a sleeve from 2 months, and a functional brace for contact sport for the first year.', 'AANA Knee ch. 28.'],
        ['Hamstring grafts: the first year carries most of the re-ruptures. Wait.', 'AANA Knee ch. 24.'],
        ['About 32% of ACL failures are now a new injury, not a technical error.', 'DeLee ch. 98.']
      ),
      link('/topic/scopy-acl-child-guide', 'Growing child'),
      link('/topic/scopy-acl-graft-guide', 'Graft choice and re-rupture risk')
    ] }
  ]
});
