import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, remember, sequence, table, warn, quickFig } from './kit';
import { INSALL_FIG as INSALL } from '../courtesy';

export const outcomesRegistries = pack({
  id: 'outcomes-registries-guide', title: 'Outcomes: How Good Is It Really?', place: 'perioperative', updated: '2026-12-23',
  summary: 'Scores that ask the patient, what a real improvement is, how to read a survival curve, and what the joint registries of the UK and India tell us',
  aliases: ['PROM', 'patient reported outcome', 'Oxford knee score', 'Oxford hip score', 'KOOS', 'HOOS', 'KOOS JR', 'WOMAC', 'forgotten joint score', 'Knee Society Score', 'Harris hip score', 'MCID', 'minimal clinically important difference', 'registry', 'NJR', 'National Joint Registry', 'AOANJRR', 'AJRR', 'Indian Joint Registry', 'ISHKS', 'survivorship', 'Kaplan-Meier', 'revision rate', 'beyond compliance', 'ODEP'],
  badges: ['NJR 23rd report 2026', 'Indian Joint Registry', 'APTA 2020'],
  basis: 'National Joint Registry, 23rd Annual Report (2026), executive summary · Vaidya 2020 (Indian Joint Registry) · Harris 2013 · APTA 2020 · Insall & Scott 6th ed. ch. 193 · Scott ch. 14',
  tagline: 'The surgeon sees a perfect film. The patient sees a staircase. Measure both.',
  stats: [
    ['2.5%', 'of hips revised at 10 years', 'ok', 'NJR 2026, metal-on-metal left out. Earlier it was 3.4%. So we are getting better.'],
    ['5.22%', 'of the most common TKR type revised at 20 years', 'ok', 'NJR 2026: cemented, PCL kept, fixed plastic. Nineteen of twenty still in place.'],
    ['+17 and +22', 'points in the Oxford score after TKR and THR', 'info', 'Out of 48. Knee from 18.5 to 35.5, hip from 17.2 to 39.6. The hip gains more.'],
    ['9 to 11 points', 'Change that patients really feel', 'warn', 'Oxford score within one group: 9 for the knee, 11 for the hip. A change of 2 points may be “significant” and still mean nothing.']
  ],
  look: ['Score before surgery. Without it the score after means nothing.', 'End point of the curve: revision, or pain?'],
  act: [
    ['Take one simple score before, at 6 months and at 1 year.', 'Oxford, KOOS JR or HOOS JR. Few questions, done in the waiting room.'],
    ['Report every joint to a registry.', 'One surgeon sees 5 failures and calls it bad luck. A registry sees 500 and stops the implant.']
  ],
  flags: [
    ['Fast rise in early revisions of one implant: stop and check.', 'This is how the big metal-on-metal hips were found.'],
    ['A study with “98% survival” where many patients are lost: be careful.', 'The unhappy ones often go to another hospital.']
  ],
  numbers: ['Infection now causes 22.9% of hip revisions (last 5 years, NJR).', 'After an early knee revision within one year, 1 in 5 is revised again by 5 years.'],
  key: [
    ['Not revised is not the same as happy.', 'Revision is a decision. Many people live with a painful knee that nobody revises.'],
    ['Loosening is still the top reason for hip revision. Infection comes closer.', 'NJR: loosening 39.8% over all years, 31% in the last five.'],
    ['Registries show links, not causes.', 'Surgeons choose cement for old people. Then cement “looks” different because the patients are.'],
    ['Boring implants win.', 'The implants with 15 years of data are safer than the ones with a new brochure.']
  ],
  glance: [
    cards('Three ways to measure', ['Users', 'Patient', 'Pain, stairs, sleep', 'info'], ['Ruler', 'Surgeon', 'Bend, line, film', 'op'], ['Clock', 'Time', 'How long until revision', 'ok']),
    sequence('Read any result', 'Who was in it?', 'How many were lost?', 'What was the end point?', 'How long?', 'Is the change big enough to feel?'),
    dodont(['Ask the three Scott questions', 'Look at your own results once a year'], ['Compare your young patients with somebody’s old ones', 'Believe a p value alone'])
  ],
  mistakes: [
    ['Only the film in the notes', '“Good position” and the patient cannot climb stairs.', 'One score, one sentence from the patient.'],
    ['Confusing revision rate and survival', '5% revised at 20 years is 95% survival, not 5 years less.', 'Read the axis first.'],
    ['Changing the implant because of one good paper', 'New learning curve, new tray, new problems.', 'Look at registry data of at least 10 years.']
  ],
  from: 'NJR 23rd Annual Report 2026, executive summary; Vaidya 2020; Harris 2013; Jette 2020; Scott ch. 14.',
  refs: ['njr-2026', 'vaidya-2020-ijr', 'harris-2013-mic', 'apta-tka-2020', 'scott-tka-3e-ch14', 'insall-6e-ch193', 'pass-ohs-2021', 'pass-oks-2021'],
  verify: [
    'NJR numbers come from the executive summary of the 2026 report, not from its tables. The first gain in 10-year hip revision (3.4 to 2.5%) leaves out metal-on-metal hips.',
    'Oxford change values are from a conference abstract (Harris 2013, English national data). Other papers give other values.',
    'Oxford gain in points (+17, +22) is our own subtraction of the NJR averages. Only about 15% of patients filled in both forms.',
    'The Indian registry is voluntary. Its numbers (up to 2019) show who reported, not the whole country.',
    'Some scores need a licence (for example WOMAC, Oxford for some uses). Check before you print them.'
  ],
  parts: [
    { id: 'proms', title: 'Ask the patient', refs: ['harris-2013-mic', 'apta-tka-2020', 'scott-tka-3e-ch14'], blocks: [
      p('Two knees, both 115 degrees, both perfect on film. One patient dances at a wedding. The other sits at the edge. Only a question shows the difference.'),
      table('Scores in one look', ['Score', 'Who answers', 'What for'], [
        ['Oxford knee and hip', 'Patient, 12 questions', 'Before and after, registries'],
        ['KOOS JR, HOOS JR', 'Patient, short', 'Quick follow-up'],
        ['WOMAC', 'Patient', 'Arthritis in general, trials'],
        ['Forgotten joint', 'Patient', 'Very good joints: do you still notice it?'],
        ['Knee Society, Harris hip', 'Surgeon and patient', 'Movement, line, walking']
      ], 'General overview. APTA 2020 asks for KOOS JR, 30-second chair rise and timed up-and-go after TKR.'),
      table('Big enough to feel?', ['Oxford score', 'Knee', 'Hip'], [
        ['One patient: more than the error of the test', '4', '5'],
        ['Two groups in a trial', 'About 5', 'About 5'],
        ['One group, before and after', 'About 9', 'About 11']
      ], 'Harris et al., Trials 2013 (abstract).'),
      table('Good enough? The score at which most patients say “I am fine”', ['After', 'Oxford hip', 'Oxford knee'], [
        ['3 months', '34', '27'],
        ['1 year', '40', '30'],
        ['2 years', '39', '30']
      ], 'Galea 2021 (597 hips); Ingelsrud 2021 (knees). Out of 48. This is called PASS. It helps to read a group, it is not a pass mark for one patient.'),
      link('/tools/oxford-score', 'Oxford score'), link('/tools/kss-1989', 'Knee Society Score'), link('/tools/harris-hip', 'Harris hip score'), link('/tools/fjs-12', 'Forgotten joint score'),
      fig('insall-130-21', 'Same registry, two truths. Half knees (blue) are revised more often, yet more of them reach an excellent Oxford score (over 41). Always read revision and score together.', INSALL('130.21', '1460')),
      pearl('Scott’s three questions are the shortest score in the world: Are you glad? Did it do what you hoped? Would you do it again?')
    ] },
    { id: 'curve', title: 'Read a survival curve', blocks: [
      p('A curve starts at 100%. Each revision is a small step down. Patients who die or are lost leave the count, without a step.'),
      quickFig('insall-193-1', 'A curve from a registry: clots after TKR and THR. Read three things: axis, steepest part, and where it becomes flat.', INSALL('193.1', '2039')),
      fig('insall-130-22', 'Half knees: the more a surgeon does, the fewer are revised. Steep up to about 10 cases, flat after 30.', INSALL('130.22', '1461')),
      ifthen('Ask the curve', [
        ['Steep in the first year', 'Infection, dislocation, fracture: the operation'],
        ['Flat for ten years, then steep', 'Wear and loosening: the implant'],
        ['Very wide band at the end', 'Few patients left. Do not trust the last years'],
        ['Two curves cross', 'Better early, worse late. Look at the age of your patient']
      ], 'General teaching.'),
      facts(
        ['End point “revision for any reason” is the honest one.', '“Revision for loosening” hides infections and pain.'],
        ['Lost patients.', 'If more are lost than have failed, the result can be very different.']
      )
    ] },
    { id: 'njr', title: 'What the registries say', refs: ['njr-2026', 'vaidya-2020-ijr'], blocks: [
      p('The British registry holds 1.8 million hips and 1.95 million knees that can be studied. No single surgeon will ever see so many.'),
      table('NJR 2026 for the OPD', ['', 'Number'], [
        ['First hips in 2025', '113,472'], ['First knees in 2025', '143,972'],
        ['Hip revised at 10 years', '2.5%, before 3.4%'],
        ['Hip revised at 13 years', '3.6%, before 5%'],
        ['Best half knees at 10 years', 'Under 5%'],
        ['TKR at 10 and 15 years, better types', 'Under 2%, under 4%'],
        ['Death in 90 days after knee revision', '0.94%']
      ], 'National Joint Registry, 23rd Annual Report 2026, executive summary.'),
      table('India', ['', 'Indian Joint Registry'], [
        ['Started', '2005 by the ISHKS, voluntary'],
        ['Surgeons', '14 in 2006, 712 in 2020'],
        ['TKR in one year', 'About 27,000 reported in 2019'],
        ['Reason for TKR', 'Arthritis in 98.5%'],
        ['Type', 'Three of four are PS, one of five CR'],
        ['THR', '93% cementless'],
        ['Reason for revision TKR', 'Infection first, about 30%']
      ], 'Vaidya et al., Indian J Orthop 2020.'),
      warn('Of about 4700 recalled hips of one type in India, only 1056 (882 patients) could be traced by 2019. An implant sticker in the notes and a registry entry would have found the rest.')
    ] },
    { id: 'own', title: 'Your own registry', refs: ['njr-2026'], blocks: [
      p('You do not need a computer team. You need a list, and honesty.'),
      table('Ten columns are enough', ['Before', 'Operation', 'After'], [
        ['Age, sex, BMI', 'Date, surgeon', 'Wound at 2 weeks'],
        ['Diagnosis', 'Implant and size', 'Bend or limp at 6 weeks'],
        ['Oxford score', 'Approach, cement', 'Oxford at 1 year'],
        ['HbA1c, Hb', 'Problems', 'Second operation, why']
      ], 'Our own suggestion.'),
      facts(
        ['Look at it once a year with the whole team.', 'Not to blame. To find the pattern: same tray, same month, same ward.'],
        ['Protect the data.', 'No names on a phone sheet. Use hospital numbers and a password.']
      ),
      link('/topic/tkr-complications-guide', 'TKR complications'), link('/topic/hip-implant-failure-guide', 'Why hips fail'),
      remember(['SCORE BEFORE, SCORE AFTER, COUNT EVERY FAILURE', 'Then you know how good you are.'])
    ] }
  ]
});
