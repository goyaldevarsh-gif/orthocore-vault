import { CAMPBELL_FIG as CAMPBELL, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const tkrIndications = pack({
  id: 'tkr-indications-guide', title: 'TKR: When to Operate and When to Wait', place: 'kneeBasics', updated: '2026-12-22',
  summary: 'Who needs a knee replacement, who should wait, who should never have one, and what to fix before the day',
  aliases: ['indications of TKR', 'indications for TKA', 'contraindications of TKR', 'when to do knee replacement', 'timing of TKR', 'optimisation', 'BMI cut-off', 'obesity', 'smoking', 'bilateral TKR', 'patient selection', 'who needs surgery', 'age for knee replacement'],
  badges: ['ACR/AAHKS 2023', 'NICE NG226', 'Campbell'],
  basis: 'ACR/AAHKS timing guideline (2023) · NICE NG226 (2022) · Campbell (2021) ch. 7 · Insall & Scott 6th ed. ch. 125',
  tagline: 'Operate for pain and lost function that match the X-ray. Wait only for something that waiting can fix.',
  stats: [
    ['4 yes', 'Bad pain, bad X-ray, tried other care, patient wants it', 'ok', 'All four belong together. If one is missing, the result is less predictable.'],
    ['0', 'Months of extra delay once those four are there', 'info', 'The 2023 ACR/AAHKS guideline found no benefit from a fixed waiting period, only longer pain.'],
    ['2', 'Reasons that are worth a delay: poor sugar control, nicotine', 'warn', 'Both raise the risk of infection and wound trouble, and both can improve within weeks to months.'],
    ['1 in 5–10', 'Patients are not fully satisfied afterwards', 'danger', 'Insall & Scott quote 10 to 20%. Tell every patient before surgery, not after it.']
  ],
  look: [
    ['Pain that limits walking or sleep, and an X-ray that fits it.', 'Pain with a mild X-ray usually has another cause, or gives a less satisfied patient (Campbell).'],
    'Hip, spine and pulses examined. Something other than the knee can cause the same pain.'
  ],
  act: [
    ['Try non-surgical care first. When it fails, refer without a fixed waiting time.', 'Longer waiting does not improve the result, but muscle and movement are lost.'],
    ['Delay for poorly controlled diabetes and for nicotine.', 'These are the two delays that the ACR/AAHKS guideline supports.'],
    ['Do not refuse because of age or BMI alone.', 'NICE and ACR/AAHKS both say so. Explain the higher risk and decide together.']
  ],
  flags: [
    ['Never with an infection in the knee, or an active infection anywhere else.', 'Bacteria settle on metal and plastic and form a film that antibiotics cannot clear.'],
    ['Never if the extensor mechanism does not work.', 'The new knee needs the quadriceps and patellar tendon to stand, to walk and to stay stable.']
  ],
  numbers: ['HbA1c above 7.5, albumin below 3.5 g/dL: higher risk, correct them first (Campbell).', 'Survival of a TKR: 92 to 93% at 15 years (Insall & Scott).'],
  key: [
    ['The main reason for a TKR is to relieve pain from severe arthritis.', 'Straightening the leg is a bonus. A painless crooked knee is rarely a reason by itself.'],
    ['The symptom, the examination and the X-ray must tell the same story.', 'If they disagree, look at the hip, the spine and the arteries before you plan the knee.'],
    ['Once it is indicated, a fixed waiting period does not help (ACR/AAHKS 2023).', 'Three more months, more injections or more physiotherapy did not lead to better results after surgery. The evidence is of low certainty.'],
    ['Fix what can be fixed: sugar, nicotine, nutrition, skin, teeth, urine.', 'Most serious failures start as an infection or a wound that did not heal.'],
    ['Severe arthritis in the hip on the same side: replace the hip first.', 'Rehabilitation is easier with a new hip and an arthritic knee than the other way round (Campbell).']
  ],
  glance: [
    cards('Traffic lights', ['CircleCheck', 'Go', 'Severe pain, matching X-ray, other care has failed.', 'ok'], ['Clock', 'Wait and fix', 'High sugar, nicotine, poor nutrition, bad skin.', 'warn'], ['CircleX', 'Stop', 'Infection. No working extensor mechanism.', 'danger']),
    sequence('Ask in this order', 'Is it the knee?', 'Is it bad enough?', 'Has other care failed?', 'Is the body ready?', 'What does the patient expect?'),
    dodont(['Look at the walk, the hip and the pulses', 'Decide together with the patient', 'Say clearly that not everyone is happy afterwards'], ['Operate on an X-ray', 'Use one BMI number as a wall', 'Promise floor sitting to everyone'])
  ],
  mistakes: [
    ['Operating on a mild X-ray because the pain is severe', 'More patients stay unhappy. The cause of the pain is still there.', 'Search for the true source. Look at the hip and spine again.'],
    ['Refusing a patient only because of weight', 'Years of pain, less movement and often more weight.', 'Explain the risks, offer real help with weight, and decide together.'],
    ['Finding the leg ulcer or the septic tooth on the day of surgery', 'Cancelled list, or an infected implant.', 'Check skin, teeth, urine and feet at the first visit.']
  ],
  from: 'Campbell ch. 7, pp. 425–435; Insall & Scott ch. 125, pp. 1405–1407; ACR/AAHKS 2023.',
  refs: ['acr-aahks-2023-timing', 'nice-ng226', 'campbell-2021-ch7', 'insall-6e-ch125', 'insall-6e-ch123', 'apley10-knee-oa', 'aaos-knee-surgical-2022', 'aaos-auc-2016-knee'],
  verify: [
    'BMI: Campbell lists a BMI of 45 or more as a relative contraindication. NICE and ACR/AAHKS do not accept a BMI cut-off. Both are shown.',
    'Waiting: Apley advises at least three months of non-operative care. ACR/AAHKS advises no further fixed delay once non-operative care has failed and surgery is agreed.',
    'All ACR/AAHKS 2023 recommendations are conditional and rest on low or very low certainty evidence.',
    'Laboratory limits (HbA1c 7.5, albumin 3.5 g/dL, lymphocytes 1200, fructosamine 293) are from Campbell. Follow your hospital’s own limits.',
    'Survival and satisfaction figures are quoted in Insall & Scott from older implant series. Registry figures for your own country may differ.',
    'The advice on teeth, urine and feet as a routine check list is our arrangement of the infection sources that Campbell names.'
  ],
  parts: [
    { id: 'right-patient', title: 'The right patient', blocks: [
      p('A knee replacement is good at one thing: it takes away the pain of a worn joint. So look for a patient whose main problem is pain, whose pain comes from the joint surface, and whose life is small because of it.'),
      quickFig('insall-5-1', 'The same knee, standing (A) and lying down (B). Decide on the standing film.', INSALL('5.1', '87')),
      table('The four conditions', ['Ask', 'Yes means'], [
        ['Is the pain bad?', 'Moderate to severe pain, or real loss of function'],
        ['Does the X-ray agree?', 'Moderate to severe arthritis on a standing film'],
        ['Has other care failed?', 'At least one non-surgical treatment was given a fair trial'],
        ['Does the patient want it?', 'The benefits and risks have been discussed, and the choice is shared']
      ], 'Population of the ACR/AAHKS 2023 guideline.'),
      facts(
        ['An X-ray with cartilage left predicts a less satisfied patient.', 'The operation replaces a surface. If the surface is still there, the pain may come from somewhere else (Campbell, p. 425).'],
        ['Ask the patient to point at the pain with one finger.', 'A pointed joint line fits a mechanical cause. A pain that is everywhere and that you must not touch is a warning sign for a poor result (Insall & Scott).'],
        ['Ask what the patient wants to do after surgery.', 'Kneeling, squatting and running are the usual disappointments. It is better to hear this before the operation.']
      )
    ], more: [
      how(
        ['Hip', 'Rotate it. Pain in the groin or on rotation means hip.', 'The hip and the knee share nerves, so hip pain can be felt in the knee.'],
        ['Spine', 'Ask for pain that runs below the knee, numbness, and pain on standing that eases on sitting.'],
        ['Arteries', 'Feel both foot pulses. If they are absent, get a vascular opinion.', 'Poor flow means poor wound healing, and the tourniquet adds risk.'],
        ['Soft tissue', 'Press the pes anserinus and the patella.', 'A bursitis can be treated without a new knee.']
      )
    ] },
    { id: 'when', title: 'Is it time?', blocks: [
      p('There is no clock and no birthday for a knee replacement. The time is right when life is limited, other care has failed, and nothing needs fixing first.'),
      rec('ACR/AAHKS 2023, conditional', 'Do not delay surgery to meet a rigid three-month waiting period once it is indicated and agreed.', 'acr-aahks-2023-timing'),
      rec('ACR/AAHKS 2023, conditional', 'Do not delay surgery to add a further trial of physiotherapy, NSAIDs, braces, walking aids, or steroid or hyaluronan injections.', 'acr-aahks-2023-timing'),
      rec('NICE NG226', 'Do not exclude anyone from referral because of age, sex, smoking, comorbidities or weight.', 'nice-ng226', 'Standard'),
      ifthen('Sooner is better when', [
        ['Bone is being lost, or the leg bends more each year', 'Do not wait to optimise everything', 'Bone defects and stretched ligaments force a more constrained implant with a shorter life.'],
        ['Contracture passes 20 degrees', 'Surgery can be justified even with moderate pain', 'Walking becomes very costly, and full extension is hard to regain later.'],
        ['Side-to-side laxity keeps growing', 'Operate before a constrained implant is needed', 'An unconstrained implant has better survival.']
      ], 'Campbell ch. 7, p. 425; ACR/AAHKS 2023.'),
      pearl('“Failed non-operative care” does not mean that every injection on the list has been given.')
    ], more: [
      table('What the AAOS appropriateness tool looks at', ['Factor', 'Pushes towards surgery'], [
        ['Pain', 'Limits function, or is there at rest'], ['Movement', 'Contracture, or less bending'], ['Stability', 'Loose ligaments'], ['X-ray', 'Severe, more than one compartment'], ['Alignment', 'Varus or valgus'], ['Mechanical signs', 'Locking and catching'], ['Age', 'Older']
      ], 'AAOS Appropriate Use Criteria, 2016. The tool gives a score of 1 to 9: 7 to 9 is appropriate, 4 to 6 may be, 1 to 3 is rarely.'),
      p('NICE says that scoring tools should not decide who is referred. Use a score to describe, not to refuse.')
    ] },
    { id: 'never', title: 'When not to operate', blocks: [
      table('Do not operate', ['Problem', 'Why'], [
        ['Infection in the knee, now or recently', 'The implant will be infected too'],
        ['Active infection somewhere else', 'Bacteria reach the implant through the blood'],
        ['Extensor mechanism broken or very weak', 'The knee cannot lock and will give way'],
        ['Backward knee from muscle weakness', 'It will bend backwards again and loosen the implant'],
        ['A solid, painless fusion', 'It already does its job']
      ], 'Absolute contraindications, Campbell ch. 7, p. 425. The reasons are partly ours.'),
      table('Think twice', ['Problem', 'What to do'], [
        ['Poor circulation', 'Vascular opinion first'], ['Psoriasis or ulcer in the field', 'Clear the skin first'], ['Repeated cellulitis or urinary infection', 'Treat and wait until clean'], ['Old osteomyelitis near the knee', 'Work up for hidden infection'], ['Charcot (neuropathic) knee', 'Special planning and more constraint'], ['BMI 45 or more', 'Honest talk about risk. Not a wall'], ['Very unfit for anaesthesia', 'Shared decision with the anaesthetist']
      ], 'Relative contraindications, Campbell ch. 7, p. 425. The second column is our summary.'),
      warn('Severe arthritis of the hip on the same side: replace the hip first.')
    ] },
    { id: 'ready', title: 'Get the body ready', blocks: [
      p('Think of two lists. The first list is worth a delay. The second list deserves help, but not a closed door.'),
      table('Delay or not?', ['Finding', 'ACR/AAHKS 2023'], [
        ['Poorly controlled diabetes', 'Delay, to improve sugar control'], ['Nicotine', 'Delay, to stop or reduce it'], ['BMI 35 to 39, 40 to 49, 50 or more', 'Do not delay to reach a weight'], ['Bone loss with severe deformity', 'Do not delay'], ['Neuropathic joint', 'Do not delay']
      ], 'ACR/AAHKS 2023. All conditional.'),
      rec('ACR/AAHKS 2023, conditional', 'Delay surgery to improve glycaemic control in people with poorly controlled diabetes.', 'acr-aahks-2023-timing'),
      rec('ACR/AAHKS 2023, conditional', 'Delay surgery for nicotine cessation or reduction.', 'acr-aahks-2023-timing'),
      facts(
        ['HbA1c: aim below 7.5.', 'High sugar weakens white cells and slows healing (Campbell gives the limit).'],
        ['Albumin: aim for 3.5 g/dL or more.', 'It is a simple sign of nutrition. An obese patient can still be malnourished.'],
        ['BMI below 20 is a risk too.', 'Thin patients have poor reserves for wound healing.'],
        ['Taking up to 8 months to improve a risk factor does not harm the result.', 'This is the AAOS position quoted by Campbell. So a useful delay is safe, and an empty delay is not needed.']
      ),
      link('/topic/preop-evaluation-guide', 'Pre-OT evaluation: every value and what to do')
    ] },
    { id: 'which', title: 'Is it a total knee?', blocks: [
      p('Not every worn knee needs three new surfaces. Match the size of the operation to the size of the disease.'),
      ifthen('Match the operation', [
        ['Under 40, one side worn', 'Osteotomy is the best choice', 'The patient will outlive any implant, and it keeps every later option open.'],
        ['One compartment, ligaments intact, deformity corrects', 'Partial replacement or osteotomy', 'The healthy compartments and the cruciates stay.'],
        ['Three compartments, or inflammatory arthritis', 'Total replacement', 'The disease is in the whole joint, so a partial solution fails early.'],
        ['Stiff varus or fixed flexion of more than 15 degrees', 'Total replacement', 'A partial knee cannot balance a fixed deformity.']
      ], 'Insall & Scott ch. 125, pp. 1405–1407.'),
      fig('insall-125-1-algorithm', 'The same choice as a flow chart.', INSALL('125.1', '1407')),
      table('How long do they last?', ['Operation', 'Survival'], [
        ['High tibial osteotomy', 'About 50% at 20 years'], ['Partial replacement', '96% at 10 years, 93% at 15 years (expert centres)'], ['Total replacement', '92 to 93% at 15 years']
      ], 'Series quoted in Insall & Scott ch. 125. Registries show more revisions for partial knees than for total knees.'),
      link('/pathways/knee-surgery-pathway', 'Which knee operation: step by step')
    ] },
    { id: 'both', title: 'Both knees, and the talk', blocks: [
      p('Two bad knees are common in India, and patients often ask for both on the same day.'),
      table('Both on one day?', ['For', 'Against'], [
        ['One anaesthetic, one hospital stay, lower cost', 'More complications and deaths in a database of over 4 million patients'],
        ['Similar scores and infection rates in many series', 'More heart and brain problems over the age of 70'],
        ['One rehabilitation', 'Higher risk of fat embolism']
      ], 'Campbell ch. 7, p. 431.'),
      fig('campbell-7-34', 'The mechanical axis on a long standing film. This is the plan that you show the patient.', CAMPBELL('7.34', '434')),
      how(
        ['Say what it does well', 'It takes away most of the arthritis pain. The leg gets straighter.'],
        ['Say what it does not do', 'It never feels like the original knee. Kneeling and floor sitting may stay difficult.', 'Metal and plastic have no nerves, and the implant does not copy the rolling and turning of a normal knee.'],
        ['Give the honest number', 'One or two patients in ten are not fully satisfied.'],
        ['Name the risks', 'Infection, clot, stiffness, and a second operation some day.'],
        ['Name their part of the work', 'The exercises decide the movement.', 'Early bending and straightening prevent scar tissue from closing the joint.']
      ),
      remember(['Pain, Picture, Prior care, Preference.', 'The four conditions. If one is missing, stop and think again.']),
      link('/topic/tkr-commandments', 'The commandments of TKR')
    ] }
  ]
});
