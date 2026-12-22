import { APLEY_FIG as APLEY } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const thrIndications = pack({
  id: 'thr-indications-guide', title: 'THR: When to Operate and When to Wait', place: 'hipBasics', updated: '2026-12-23',
  summary: 'Who gains from a hip replacement, who should wait, who should never have one, and what to say before the patient signs',
  aliases: ['indications for THR', 'indications for THA', 'contraindications THR', 'hip replacement indications', 'when to replace the hip', 'consent for THR', 'bilateral THR', 'Harris hip score', 'HOOS', 'hip or knee first', 'alternatives to THR', 'arthrodesis', 'osteotomy', 'resurfacing', 'Girdlestone', 'patient selection'],
  badges: ['Campbell', 'ACR/AAHKS 2023', 'NICE NG226', 'Apley'],
  basis: 'Campbell ch. 3, pp. 200–203 · ACR/AAHKS 2023 · NICE NG226 · Apley 10th ed. ch. 19',
  tagline: 'Pain is the reason. The X-ray is the proof. The patient makes the choice.',
  stats: [
    ['Pain', 'The main reason to operate', 'op', 'Pain at rest, at night and with each step, in spite of simple treatment. The film must show a disease that explains it.'],
    ['Never', 'For a limp or short leg without pain', 'danger', 'Campbell is clear: with little or no pain the patient is not a candidate. You can only make this patient worse.'],
    ['1 in 20', 'Lifetime revision risk from age 70', 'ok', 'Under 50 it is 1 in 3. This does not forbid the operation in the young. It must be told.'],
    ['Over 90%', 'Of European hip replacements are for arthritis', 'info', 'Necrosis, fracture, dysplasia and inflammatory disease share the rest.']
  ],
  look: ['Rest pain, night pain, short walking distance, cannot reach the foot.', 'Film that shows real damage in the same hip.'],
  act: [
    ['Match the pain, the examination and the film. All three must agree.', 'If one does not fit, the pain may come from the back, and a new hip will not help.'],
    ['Try simple treatment first, but do not make the patient wait for the sake of waiting.', 'ACR/AAHKS advises against a fixed three-month delay or another round of conservative care once surgery is indicated and agreed.'],
    ['Tell the patient the revision risk for the age, and the common complications.', 'A patient who was told about a limp or a small length difference accepts it. A surprised patient does not.']
  ],
  flags: [
    ['Active infection anywhere: no replacement.', 'Bacteria in the blood settle on metal and make a film that antibiotics cannot enter.'],
    ['Unstable heart, lung or other illness: treat it first.', 'This is a planned operation. There is time.']
  ],
  numbers: ['Average age at hip replacement in Europe: 68 years.'],
  key: [
    ['Pain with a destroyed joint is the indication.', 'The operation is excellent at removing pain. It is less certain at removing a limp.'],
    ['Age, sex and weight alone are not reasons to refuse referral (NICE).', 'They change the risk. The patient must know the risk and can then choose.'],
    ['Asymptomatic bacteria in the urine are not a contraindication.', 'They have not been shown to cause infection of the new joint.'],
    ['Hip and knee both bad: usually the hip first.', 'A stiff hip makes the knee operation and the rehabilitation hard. The new hip also changes the line of the leg.'],
    ['Young patient: ask first if the joint can be saved.', 'Osteotomy for dysplasia, surgery for impingement, decompression for early necrosis.'],
    ['Diabetes out of control and smoking are good reasons for a short delay.', 'Both can be improved in weeks, and both lower the risk of infection.']
  ],
  glance: [
    cards('Green, amber, red', ['CheckCircle2', 'Go', 'Rest pain, bad film, simple treatment failed.', 'ok'], ['Clock', 'Wait and improve', 'High HbA1c, smoking, anaemia, skin wounds.', 'warn'], ['CircleX', 'Stop', 'Active infection, unstable illness, no pain.', 'danger']),
    sequence('Decide in this order', 'Is the pain from the hip?', 'Is the joint destroyed?', 'Has simple treatment failed?', 'Can the joint be saved?', 'Is the patient fit?', 'Does the patient want it?'),
    dodont(['Decide together', 'Write down leg length and nerve status', 'Correct what can be corrected'], ['Operate on an X-ray', 'Promise equal legs', 'Refuse for age alone'])
  ],
  mistakes: [
    ['Replacing a hip for pain that comes from the spine', 'The pain is still there after surgery.', 'Inject local anaesthetic into the hip if you are not sure.'],
    ['Making the patient wait until he or she cannot walk', 'Muscles waste, the hip gets stiff and recovery is slower.', 'Once surgery is agreed, fix what can be fixed and go ahead.'],
    ['Not talking about leg length before surgery', 'It becomes the main complaint, even when it is small.', 'Measure it, show it and explain that stability comes first.']
  ],
  from: 'Campbell ch. 3, pp. 200–203; ACR/AAHKS 2023; NICE NG226; Apley ch. 19, pp. 562–563.',
  refs: ['campbell-2021-ch3', 'acr-aahks-2023-timing', 'nice-ng226', 'apley10-ch19', 'arco-aaos-onfh-2026'],
  verify: [
    'ACR/AAHKS 2023 recommendations are conditional and rest on low or very low certainty evidence.',
    'Lifetime revision risk by age is from a Mayo Clinic study quoted in Apley.',
    '“Muscles waste and recovery is slower” after a long wait is common clinical reasoning. No study was opened for it.',
    'Costs and access in India were not looked at.'
  ],
  parts: [
    { id: 'who', title: 'Who gains from it', blocks: [
      p('A hip replacement was once called the operation of the century. It earns the name only in the right patient.'),
      quickFig('apley-19-32-hip-oa-xray', 'This film fits a painful, stiff hip: no space left, osteophytes, a large cyst.', APLEY('19.32', '554')),
      table('Diseases that lead to it', ['Disease', 'Remember'], [
        ['Osteoarthritis', 'By far the most common'],
        ['Osteonecrosis', 'After collapse. Often both sides, often young'],
        ['Inflammatory arthritis', 'Thin bone, many joints, special drugs'],
        ['Dysplasia', 'Small bones, twisted neck, short leg'],
        ['Neck of femur fracture', 'Active older patient, or arthritis already there'],
        ['Old fracture or failed fixation', 'Metal, scar and risk of hidden infection'],
        ['Fused hip', 'For back or knee pain. Check the abductors']
      ], 'Campbell ch. 3, Box 3.1; Apley ch. 19.'),
      fig('apley-6-5-avn-xrays', 'Osteonecrosis. In (c) the head has collapsed: this hip is past saving.', APLEY('6.5', '110')),
      fig('apley-19-44-post-traumatic', 'Arthritis after an old fracture of the socket. Expect scar, defects and perhaps old metal.', APLEY('19.44', '559')),
      facts(
        ['Harris score, HOOS-JR and WOMAC measure the hip in numbers.', 'They help you to follow the patient and to compare. No score alone tells you when to operate.'],
        ['The very old gain too.', 'They have more complications and stay longer, but pain and function improve well (meta-analysis quoted in Campbell).']
      )
    ] },
    { id: 'wait', title: 'Who should wait, who should not have it', blocks: [
      ifthen('Before you book', [
        ['Active infection', 'Stop. Treat it first', 'Any site counts, not only the hip.'],
        ['Unstable heart or lungs', 'Stop. Physician first', 'The operation can wait, the heart cannot.'],
        ['Poorly controlled diabetes', 'Short delay', 'High sugar weakens white cells and healing.'],
        ['Smoker', 'Short delay, help to stop', 'Campbell advises at least 6 weeks.'],
        ['Open skin wound, bad teeth, blocked urine', 'Treat first', 'All are sources of bacteria.'],
        ['High BMI', 'Do not refuse by the number alone', 'Explain the risk. ACR/AAHKS does not ask for a delay to reach a weight limit.']
      ], 'Campbell ch. 3, pp. 200–202; ACR/AAHKS 2023.'),
      rec('ACR/AAHKS 2023, conditional', 'Do not delay surgery to meet a rigid three-month waiting period once it is indicated and agreed.', 'acr-aahks-2023-timing'),
      rec('ACR/AAHKS 2023, conditional', 'Delay surgery to improve glycaemic control in people with poorly controlled diabetes.', 'acr-aahks-2023-timing'),
      rec('ACR/AAHKS 2023, conditional', 'Delay surgery for nicotine cessation or reduction.', 'acr-aahks-2023-timing'),
      link('/topic/preop-evaluation-guide', 'Pre-OT evaluation', 'HbA1c, albumin, Hb and the rest, with cut-offs')
    ] },
    { id: 'young', title: 'Young patient: can the hip be saved?', blocks: [
      p('Before you replace a hip in a patient under 50, ask if there is something between tablets and metal.'),
      table('Other operations', ['Operation', 'For whom'], [
        ['Osteotomy of the socket (PAO)', 'Dysplasia, good cartilage, good movement'],
        ['Reshaping for impingement', 'Good cartilage. Joint space over 2 mm'],
        ['Core decompression', 'Necrosis before collapse'],
        ['Resurfacing', 'Selected young, active men with good bone'],
        ['Fusion', 'Rare. One stiff young hip, healthy back and knees'],
        ['Removal of the joint (Girdlestone)', 'Salvage, mostly for infection']
      ], 'Campbell ch. 3, p. 200; Apley ch. 19; Measurements ch. 12, p. 464.'),
      fig('apley-19-39-dysplasia-oa', 'Dysplasia that already has arthritis. An osteotomy helps only before this stage.', APLEY('19.39', '557')),
      facts(
        ['An osteotomy that lasts ten years is a success.', 'The patient stays active, keeps bone and is older when the replacement comes.'],
        ['With too little space left, joint-saving fails.', 'A space of 2 mm or less predicted a poor result after arthroscopy for impingement.'],
        ['Resurfacing is mostly metal on metal.', 'It was cut back sharply because of reactions to metal debris.']
      ),
      link('/topic/hip-avn', 'Osteonecrosis', 'Save or replace?')
    ] },
    { id: 'talk', title: 'What to tell the patient', blocks: [
      p('Use plain words, and write down that you said them.'),
      table('Be honest about', ['Topic', 'Say'], [
        ['Pain', 'It works very well for pain. A few keep some pain'],
        ['Limp', 'It often gets better, but may stay'],
        ['Leg length', 'We aim for equal. Stability comes first'],
        ['Dislocation', 'Possible, mostly in the first months'],
        ['Infection', 'Rare, serious, may need more operations'],
        ['Clots', 'We give medicine and make you walk early'],
        ['Nerve', 'Rare. The foot can be weak'],
        ['Life of the implant', 'Long. Another operation is more likely if you are young']
      ], 'Campbell ch. 3; Apley ch. 19.'),
      facts(
        ['Both hips in one operation: only for a fit patient.', 'The best reason is severe stiffness on both sides, because one new hip cannot be trained beside a fixed one. A heart defect with a shunt is an absolute contraindication.'],
        ['Fear of the leg being too long is common after surgery.', 'Many feel it in the first weeks because the muscles are tight. Most of this settles.']
      ),
      warn('Little or no pain, but a limp, stiffness or a short leg: this is not an indication (Campbell).'),
      pearl('Ask the patient: “What do you want to do again?” If a new hip cannot give that, say so now.'),
      remember(['PAIN, PROOF, PATIENT', 'Pain from the hip, proof on the film, and a patient who is fit and wants it.'], ['HIP before KNEE', 'When both are bad.']),
      link('/topic/hip-nonoperative-guide', 'Hip arthritis without surgery', 'Try this first')
    ] }
  ]
});
