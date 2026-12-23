import { CAMPBELL_HIP_FIG as HIP, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table } from './kit';

export const consentCounselling = pack({
  id: 'consent-counselling-guide', title: 'Consent: The Talk Before the Knife', place: 'planning', updated: '2026-12-23',
  summary: 'What to say, which risks to name with real numbers, what Indian law asks for, what surgeons get sued for, and how to write it down',
  aliases: ['consent', 'informed consent', 'counselling', 'medicolegal', 'Samira Kohli', 'malpractice', 'negligence', 'litigation', 'patient expectations', 'shared decision', 'consent for TKR', 'consent for THR', 'consent form', 'leg length complaint', 'documentation'],
  badges: ['Samira Kohli 2008', 'Campbell', 'Scott ch. 14'],
  basis: 'Supreme Court of India, Samira Kohli v. Prabha Manchanda (2008), as read in two Indian law and ethics reviews · Scott ch. 14 · Campbell (2021) ch. 3 and 7 · Insall & Scott 6th ed. ch. 169',
  tagline: 'Consent is a talk, not a signature. The paper only proves that the talk took place.',
  stats: [
    ['Over 90%', 'would do it again after one year', 'ok', 'Scott asks three questions: are you glad, did it do what you hoped, would you do it again? This is success as the patient sees it.'],
    ['About 0.65%', 'die within 90 days of a THR', 'danger', 'Campbell. Mostly from the heart or a clot. Say it calmly, and say it to the family too.'],
    ['Nerve injury', 'The top claim against joint surgeons', 'warn', 'In a survey of American joint surgeons nerve injury led the list, followed by leg length, infection, vessel injury and dislocation.'],
    ['The patient', 'signs. Not the relative', 'info', 'In India the Supreme Court was clear: a competent adult decides alone. A mother’s consent did not count.']
  ],
  look: ['Can this patient understand, decide and say it back?', 'What does he or she hope to do after surgery?', 'Which risk matters most to this person?'],
  act: [
    ['Talk in the patient’s language, days before surgery.', 'On the trolley nobody can think. A consent under time pressure is weak in court, and unkind.'],
    ['Ask the patient to repeat it in own words.', 'You find the misunderstanding now, not after the operation.']
  ],
  flags: [
    ['Never add another operation without consent, unless life is in danger.', 'This is exactly why the Samira Kohli case was lost.'],
    ['“Doctor, do what you think is best” is not consent.', 'Explain anyway. Then write that the patient left the choice to you.']
  ],
  numbers: ['Second operation after TKR: about 0.5 to 1% per year (Scott).', 'Average bend one year after TKR: about 115 degrees.'],
  key: [
    ['Name the operation, the side and the possible extras.', 'Half knee may become a whole knee. A cementless stem may need cement or a wire. If you say it before, you may do it.'],
    ['Say what will not get better.', 'Back pain, the other knee, sitting on the floor. Unspoken hopes become complaints.'],
    ['Explain the choice of doing nothing.', 'This operation is not an emergency. Nobody dies of arthritis.'],
    ['After a complication: go to the bed, explain, write.', 'Patients sue silence more than error. This is general teaching, not a number from a trial.']
  ],
  glance: [
    cards('Five things to say', ['ClipboardCheck', 'What', 'Operation and purpose', 'info'], ['CheckCircle2', 'Gain', 'Pain first, then walking', 'ok'], ['TriangleAlert', 'Risk', 'Common and serious', 'danger'], ['Compass', 'Other ways', 'Exercise, injection, half joint', 'op'], ['Clock', 'If we wait', 'What happens without surgery', 'warn']),
    sequence('Good consent', 'Talk', 'Paper to take home', 'Questions', 'Say it back', 'Sign', 'Ask again on the day'),
    dodont(['Use numbers and pictures', 'Write what this patient asked', 'Record nerve, pulse and leg length before surgery'], ['Leave it to the most junior person', 'Promise equal legs or full squat', 'Change the notes afterwards'])
  ],
  mistakes: [
    ['A signed blank or printed form, and nothing in the notes', 'It proves that a pen was used. Not that the patient understood.', 'Two lines in the notes: what was said, what was asked.'],
    ['Foot weakness never tested before surgery', 'An old weakness from the back becomes your nerve injury.', 'Test and write ankle and toe power on both sides.'],
    ['Leg length first mentioned after surgery', 'Before: an explanation. After: an excuse.', 'Measure, show, and say that a stable hip comes before an equal leg.']
  ],
  from: 'Samira Kohli v. Dr Prabha Manchanda, Supreme Court of India, 2008, through Subramani (IJME 2017) and a 2009 Indian review; Scott ch. 14; Campbell ch. 3, pp. 253–259; Insall & Scott ch. 169; McGrory 2009.',
  refs: ['subramani-2017-consent', 'consent-india-2009', 'mcgrory-2009-malpractice', 'scott-tka-3e-ch14', 'campbell-2021-ch3', 'insall-6e-ch169', 'icm-2018-contraindications'],
  verify: [
    'We read the Samira Kohli case through two Indian journal articles, not the full judgment. The full judgment also speaks on extra procedures and emergencies. Ask your hospital’s legal cell for the wording to use.',
    'This page is education, not legal advice. State rules, NMC rules and hospital policy may ask for more, for example a witness or an audio-visual record in some procedures.',
    'The claims ranking comes from a survey of American surgeons (490 claims). A Turkish study of 74 hip cases found death, nerve injury, fracture and leg length at the top. No Indian series was found.',
    'Risk numbers come from books and large series. Use your own unit’s numbers when you have them.',
    '“Patients sue silence more than error” is general teaching. No study was opened for it.'
  ],
  parts: [
    { id: 'law', title: 'What the law asks', refs: ['subramani-2017-consent', 'consent-india-2009'], blocks: [
      p('The Indian landmark: a woman agreed to a look with a camera. While she slept, the surgeon removed the uterus and both ovaries, with her mother’s signature. The operation may have been right in medicine. The court still called it an unauthorised invasion of the body.'),
      table('What the case teaches the joint surgeon', ['Rule', 'In our theatre'], [
        ['Consent is for one named operation', 'Write “right total knee replacement”, not “knee surgery”'],
        ['A competent adult decides alone', 'The son may listen. He does not sign for his mother'],
        ['No emergency? Then wait', 'Found an unexpected problem? Close, wake, talk. Unless it was agreed'],
        ['Explain what a sensible group of doctors would explain', 'Nature, purpose, benefit, other ways, real risks, what happens without it'],
        ['Not every remote risk', 'But every serious one that really happens']
      ], 'Summarised from Subramani, IJME 2017, and the Indian consent review of 2009.'),
      ifthen('Difficult situations', [
        ['Dementia or confusion', 'Find who may decide by law, and write why the patient cannot'],
        ['The patient refuses blood', 'Special plan, separate consent, talk to the anaesthetist early'],
        ['Different language', 'A trained interpreter, not the grandchild'],
        ['Patient wants no details', 'Respect it, but say the serious risks exist, and write it down']
      ], 'Our own practical list. Check it with your hospital policy.')
    ] },
    { id: 'say', title: 'Say it with numbers', refs: ['campbell-2021-ch3', 'insall-6e-ch169', 'scott-tka-3e-ch14'], blocks: [
      p('“Small risk” means one in ten to one person and one in a million to another. A number is honest. A picture is better: a hall with 100 chairs, and one or two are red.'),
      table('Numbers to use', ['Risk', 'TKR', 'THR'], [
        ['Infection', 'About 1.5% in 2 years', '1 to 2%'],
        ['Nerve injury', '0.12 to 2%', '0.5%. In dysplasia 2.3%'],
        ['Artery injury', '0.03 to 0.2%', '0.04%'],
        ['Lung clot', '0.8% in 3 months', '0.2% with prevention'],
        ['Death', 'See heart risk', '0.3% in 30 days, 0.65% in 90 days'],
        ['Not happy with the result', 'Up to 1 in 10 (Scott)', 'Less often'],
        ['Second operation', '0.5 to 1% per year', 'Young patient: much higher']
      ], 'Insall & Scott ch. 169; Campbell ch. 3, pp. 253–285; Scott ch. 14. THR infection: usual textbook range.'),
      quickFig('camp-hip-3-44-leg-length', 'Show this in the clinic: how we measure length and offset during a THR. Stable comes first, equal comes second.', HIP('3.44', '208')),
      fig('insall-172-1', 'This is what “infection” means. One honest picture explains more than ten sentences.', INSALL('172.1', '1918')),
      fig('insall-106-2', 'A separate form for smokers. It names the extra risks, and it asks for at least three weeks without nicotine before and after. Use the idea in your own language.', INSALL('106.2', '1153')),
      link('/topic/tkr-complications-guide', 'TKR complications'), link('/topic/thr-complications-guide', 'THR complications')
    ] },
    { id: 'expect', title: 'Honest expectations', refs: ['scott-tka-3e-ch14', 'campbell-2021-ch3'], blocks: [
      p('A new joint is a very good spare part. It is not the joint of a 20-year-old.'),
      table('What the patient asks', ['Question', 'TKR', 'THR'], [
        ['Walk without support?', 'After about 4 weeks at home', 'When limp and pain are gone'],
        ['Drive?', 'Left knee: when comfortable. Right: about 4 weeks', 'About 2 to 4 weeks, by strength'],
        ['Desk work?', 'When comfortable, without strong tablets', 'About 4 weeks'],
        ['Heavy work?', 'Up to 3 months', 'Better not'],
        ['Fly?', 'Better after 1 month', 'Ask your surgeon'],
        ['Sports?', 'Walk, swim, cycle, golf', 'Same. No running'],
        ['Full recovery?', 'About 3 months, sometimes longer', 'Strength needs up to a year']
      ], 'Scott ch. 14; Campbell ch. 3, pp. 322–323.'),
      fig('insall-130-23', 'What patients said on the phone. Overall 8 to 9 of 10 are satisfied. But only about 2 of 3 with a TKR (blue) call it a normal knee. Tell them before.', INSALL('130.23', '1462')),
      facts(
        ['Normal after a TKR: click, warm knee, numb skin on the outer side, swelling in the evening.', 'If you say it before, it is expected. If not, it is a phone call at night.'],
        ['Call at once: more redness, more pain, fever above 38.3 °C, any fluid from the wound, swollen calf.', 'Give this list on paper.'],
        ['Squatting and sitting on the floor.', 'Ask about toilet, prayer and work. Then say honestly what the implant allows.']
      )
    ] },
    { id: 'write', title: 'Write it and defend it', refs: ['mcgrory-2009-malpractice', 'icm-2018-contraindications'], blocks: [
      how(
        ['Before', 'Nerves, pulse, leg length, skin, bend. Both sides, with date.', 'Most claims are about something that nobody had checked.'],
        ['The talk', 'Who was there, which language, which risks, which questions.', 'Two lines are enough.'],
        ['The operation', 'Findings, steps, problems, implant stickers, power in recovery.', 'The sticker finds the patient again if an implant is recalled.'],
        ['The problem', 'Time, what was seen, what was done, who was told.', 'Facts only. No blame.'],
        ['The correction', 'New line, date, signature.', 'Never erase. A changed record loses a case that could be won.']
      ),
      table('What surgeons are sued for', ['Claim', 'How to prevent it'], [
        ['Nerve injury', 'Test before and after. Warn the stiff valgus knee and the long lengthening'],
        ['Leg length', 'Measure, template, talk'],
        ['Infection', 'Optimise, time-out, act early on a leaking wound'],
        ['Vessel', 'Feel the pulse. Vascular surgeon early'],
        ['Dislocation', 'Test with trials, explain positions']
      ], 'Order from McGrory et al. 2009, 490 claims. Prevention: our own summary.'),
      link('/checklists/periop-optimisation', 'Before elective replacement'), link('/topic/preop-evaluation-guide', 'Pre-op evaluation'),
      pearl('Best sentence of the clinic: “If this were my mother, I would tell her the same.” But only when it is true.'),
      remember(['TALK, SHOW, ASK BACK, WRITE', 'The signature comes last.'])
    ] }
  ]
});
