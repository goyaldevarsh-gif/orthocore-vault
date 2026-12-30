import { SCOTT_FIG as SCOTT } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const advBilateral = pack({
  id: 'adv-bilateral-guide', title: 'Both Joints: Together or Staged? Hip or Knee First?', place: 'commonAdvanced', updated: '2026-12-23',
  summary: 'Who may have both knees or both hips in one operation, who must wait, how long to wait, and which joint goes first when hip and knee are both bad',
  aliases: ['bilateral TKR same day', 'simultaneous bilateral TKR', 'bilateral THR same day', 'bilateral TKR', 'bilateral TKA', 'simultaneous bilateral TKA', 'staged TKA', 'SBTKA', 'both knees together', 'bilateral THR', 'bilateral THA', 'both hips together', 'hip or knee first', 'interval between two TKR', 'second knee when'],
  badges: ['568,000 patients pooled', 'Insall & Scott', 'Scott', 'Campbell'],
  basis: 'Boutros 2025 (42 studies, knees) · Ramezani 2022 and Muskus 2018 (hips) · Insall & Scott ch. 81 · Scott ch. 9 and 11 · Campbell ch. 3',
  tagline: 'One operation is quicker and cheaper. It also puts the whole load on the heart, lungs and blood in one morning. So the question is not the knees, it is the patient.',
  stats: [
    ['4×', 'Odds of a blood transfusion, both knees at once', 'danger', '42 studies pooled (Boutros 2025).'],
    ['0.66 / 0.43%', 'Deaths: both knees together / staged', 'danger', '37 studies (Alshaikh 2023). The odds are 1.5 times higher.'],
    ['−35%', 'Odds of another operation, both knees at once', 'ok', 'Also less joint infection in hospital. One reason: fitter patients are chosen.'],
    ['3 months', 'Wait for the second knee if one operation is not safe', 'op', 'Rule of the New York centre in Insall & Scott, to lower the risk of a clot.']
  ],
  look: [
    ['Ask: “If the worse knee were normal, would you come for the other one?”', 'If no, do one knee. The second can often wait for years (Scott).'],
    'Age, ASA grade, heart, lungs, kidneys, old clot, haemoglobin'
  ],
  act: [
    ['Start with the worse side.', 'If the anaesthetist asks you to stop, the more important knee is done.'],
    ['Agree with the anaesthetist on a stop point after side one.', 'The second side is a new decision.'],
    ['Hip before knee, with few exceptions.', 'Hip pain is felt in the knee, and a stiff hip spoils the knee exercises.']
  ],
  flags: [
    ['Over 75, ASA 3 or 4, heart failure, old clot, haemoglobin under 11: not together.', 'From the exclusion list in Insall & Scott, Table 81.1.'],
    ['Open duct or a hole in the heart: never both hips together.', 'Fat and marrow from the canal can cross to the brain. Campbell calls it an absolute bar.']
  ],
  numbers: ['Both hips together: best up to 65 years, ASA 1 or 2.', 'Never let down two tourniquets at the same moment.'],
  key: [
    ['Both together is a choice for fit people with two bad joints.', 'The extra risk is in the heart, lungs and brain, and it falls mostly on the old and the ill.'],
    ['A very bent or crooked second knee is a reason to do both.', 'The patient cannot stand on it, and the first knee bends again to match it.'],
    ['Do not do the second hip in the same hospital stay.', 'Two operations days apart in one stay had more complications (Muskus 2018).']
  ],
  glance: [
    cards('Three ways', ['Users', 'Together', 'Fit, both bad', 'ok'], ['Clock', 'Staged, months apart', 'Most patients', 'info'], ['Ban', 'Same stay, days apart', 'Avoid for hips', 'danger']),
    sequence('Both knees in one operation', 'Drape both', 'Worse side first', 'Tourniquet down', 'Anaesthetist says go', 'Fresh gloves and tools', 'Second side'),
    dodont(['Correct two severe contractures together', 'Tranexamic acid if allowed', 'Tell the patient about transfusion'], ['Choose it only to save money', 'Inflate both tourniquets together', 'Use closing instruments of side one on side two'])
  ],
  mistakes: [
    ['Both knees because the patient asks for it', 'A heart attack on day two in someone with silent heart disease.', 'Go through the exclusion list first. Then let the patient choose.'],
    ['Second knee on the plan from the start', 'Many patients never need it.', 'Ask again 3 months after the first one.'],
    ['Knee first although the hip is stiff', 'Pain stays, bend is lost, and the new knee is twisted during the hip operation.', 'Examine and film the hip in every knee patient.']
  ],
  from: 'Insall & Scott ch. 81; Scott ch. 9 and 11; Campbell ch. 3, p. 200.',
  refs: ['bilat-tka-2025', 'bilat-tka-2023', 'bilat-tka-2019', 'insall-6e-ch81', 'scott-tka-3e-ch11', 'scott-tka-3e-ch9', 'bilat-tha-2022', 'bilat-tha-2018', 'bilat-tha-2019', 'bilat-tha-2020', 'campbell-2021-ch3'],
  verify: [
    'No large randomised trial exists. Fit patients are chosen for one operation, so its results look better than they would in everybody.',
    'Clots: some pooled studies show more after both knees together (Liu 2019), Insall & Scott quotes others with fewer. For hips, deep vein clots were fewer but lung clots more frequent in Ramezani 2022.',
    'Transfusion after both hips: total blood given was higher together than staged in one large series (Guo 2020). Blood loss was lower in the pooled studies.',
    'The exclusion list is the rule of one centre. Other centres use other limits, for example 70 or 80 years.'
  ],
  parts: [
    { id: 'knees', title: 'Both knees', refs: ['bilat-tka-2025', 'bilat-tka-2023', 'insall-6e-ch81', 'scott-tka-3e-ch11'], blocks: [
      p('Three words are often mixed up. Together (simultaneous) means one anaesthetic. Staged means two anaesthetics, whether days or months apart. Most patients with two bad knees are best served one at a time.'),
      quickFig('scott-11-1-bilateral', 'Two crooked knees. Neither can carry the patient while the other heals. A strong reason to do both.', SCOTT('11.1')),
      table('Together compared with staged (42 studies)', ['Better together', 'Worse together', 'Same'], [
        ['Another operation: odds 0.65', 'Transfusion: odds 4.0', 'Function score'],
        ['Joint infection in hospital: 0.59', 'Death in the first year: 2.4', 'Lasting pain'],
        ['Fracture in the first year: 0.46', 'Nerve and brain problems: 1.5', 'Stiffness'],
        ['Theatre time: 67 minutes less', 'Lung problems at 1 to 2 years: 1.4', 'Instability']
      ], 'Boutros 2025. Odds under 1 mean less often, over 1 more often.'),
      ifthen('Decide', [
        ['Both very crooked or bent, patient fit', 'Together', 'One straight leg next to a bent one cannot walk well.'],
        ['Anaesthetic is difficult (stiff neck, juvenile arthritis)', 'Think of together', 'The risky step is done once.'],
        ['One knee clearly worse', 'Only that one', 'The other often settles when it is no longer overloaded.'],
        ['Anything on the exclusion list', 'Staged, 3 months or more apart', 'The load of two operations would come at once.']
      ], 'Scott ch. 11; Insall & Scott ch. 81. The reasons are partly ours.')
    ] },
    { id: 'exclude', title: 'Who should not have both', refs: ['insall-6e-ch81', 'campbell-2021-ch3'], blocks: [
      p('Use the list like a checklist. One tick is enough for staged surgery.'),
      table('Not together if…', ['System', 'Limit'], [
        ['Age', 'Over 75'],
        ['General', 'ASA 3 or 4. BMI 40 or more'],
        ['Heart', 'Positive stress test, ejection fraction under 50%, heart failure in the past'],
        ['Lungs', 'Needs oxygen, steroid-dependent asthma or COPD, lung artery pressure over 45 mm Hg'],
        ['Sleep apnoea', 'Proven and untreated, or STOP-Bang over 5'],
        ['Kidney and liver', 'Creatinine over 1.6 mg/dL, Child B or worse'],
        ['Brain', 'Stroke or cerebral vascular disease'],
        ['Blood', 'Haemoglobin under 11 g/dL, refuses blood, clopidogrel or strong blood thinner'],
        ['Clot', 'Any DVT or lung clot in the past'],
        ['Diabetes', 'On insulin with sugar over 180 mg/dL']
      ], 'Insall & Scott ch. 81, Table 81.1 (NYU Langone).'),
      warn('A normal ECG is not enough in doubt. Ask for an echo when the right heart may be strained, for example in sleep apnoea.'),
      link('/tools/stop-bang', 'STOP-Bang'), link('/tools/charlson', 'Charlson index'), link('/topic/preop-evaluation-guide', 'Pre-OT evaluation')
    ] },
    { id: 'how', title: 'How to do both safely', refs: ['scott-tka-3e-ch11', 'insall-6e-ch81'], blocks: [
      how(
        ['Regional anaesthesia', 'Spinal or epidural when possible.', 'Fewer clots, and good pain relief for two knees.'],
        ['Drape both legs at the start', 'Worse knee first.', 'You may have to stop after one.'],
        ['Antibiotic before the first tourniquet', 'Repeat as your policy says when the first cuff is down.', 'The second knee starts an hour or more later. The tissue level must still be high.'],
        ['Let the first tourniquet down and wait', 'Ask: pressure, oxygen, heart rhythm?', 'Marrow and debris go to the lungs at this moment.'],
        ['Only then inflate the second', 'One team may close while the other starts.', 'Two cuffs opened together have caused cardiac arrest.'],
        ['New gloves, new instruments', 'Hand off the closing set of side one.', 'It has touched the skin edge.'],
        ['Same rules after surgery', 'Full weight, walker, early standing. Recovery 3 to 6 months.', 'It is longer than one knee, but shorter than two separate recoveries.']
      ),
      pearl('Epidural in place and two severe contractures? Correct both. If one stays bent, the good one bends back to match it.'),
      link('/topic/arthroplasty-antibiotics-guide', 'Antibiotics: dose and repeat'), link('/topic/blood-management-guide', 'Save blood')
    ] },
    { id: 'hips', title: 'Both hips', refs: ['bilat-tha-2022', 'bilat-tha-2018', 'bilat-tha-2019', 'bilat-tha-2020', 'campbell-2021-ch3'], blocks: [
      p('Hips behave a little better than knees. Patients are younger, often with AVN, dysplasia or ankylosing spondylitis, and recovery is easier.'),
      table('Together compared with staged', ['Point', 'What the studies show'], [
        ['Death', 'No clear difference (59,257 patients)'],
        ['Deep vein clot', 'Fewer together'],
        ['Lung clot', 'More together in the newest review, fewer in an older one'],
        ['Fracture around the implant', 'More together'],
        ['Stay and cost', 'Lower together'],
        ['Transfusion', 'Higher in one series of 1145 patients']
      ], 'Ramezani 2022; Huang 2019; Guo 2020.'),
      facts(
        ['Best reason: both hips stiff or bent, in a fit patient.', 'With one hip corrected the other holds the pelvis crooked and blocks the exercises (Campbell).'],
        ['Second hip within 30 days: more blood needed.', 'The patient is still anaemic from the first one (Guo 2020).']
      )
    ] },
    { id: 'first', title: 'Hip and knee both bad: which first?', refs: ['scott-tka-3e-ch9'], blocks: [
      p('The usual answer is the hip. Scott gives six reasons, and they are easy to remember when you think of the leg from the top down.'),
      fig('scott-9-1-hip-injection', 'In doubt, ask the hip. Local anaesthetic in the hip joint: if the knee pain goes, the hip is the source.', SCOTT('9.1')),
      table('Six reasons for hip first', ['Reason', 'In plain words'], [
        ['Referred pain', 'Knee pain may leave with the hip'],
        ['Confidence', 'The hip hurts less, so the patient is ready for the knee'],
        ['Exercise', 'You can train a hip over a bad knee, not a knee under a stiff hip'],
        ['Two-joint muscles', 'Hamstrings change length with the hip. Balance the knee afterwards'],
        ['Bent knee', 'It can be stretched and casted under the same anaesthetic'],
        ['Safety', 'You do not twist a new knee to dislocate a stiff hip']
      ], 'Scott ch. 9.'),
      facts(['Exception: a very bent knee that would push the new hip out.', 'With the knee bent the patient lies with the hip bent and turned in.']),
      remember(['TOP DOWN', 'Spine balance, hip, then knee.'])
    ] }
  ]
});
