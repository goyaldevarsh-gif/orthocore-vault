import { APLEY_FIG as APLEY, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const kneeOA = pack({
  id: 'knee-osteoarthritis', title: 'Knee Osteoarthritis', place: 'kneeBasics', updated: '2026-12-22',
  summary: 'What happens inside the knee, how to be sure of the diagnosis, how to grade it, and what comes next',
  aliases: ['OA knee', 'osteoarthritis knee', 'degenerative knee', 'gonarthrosis', 'Kellgren Lawrence', 'KL grade', 'Outerbridge', 'subchondral sclerosis', 'osteophytes', 'bone marrow lesion', 'synovitis', 'MMP-13', 'aggrecanase', 'SONK', 'osteonecrosis of knee', 'varus knee', 'risk factors for OA', 'pathophysiology of OA', 'knee replacement'],
  badges: ['NICE NG226', 'Insall & Scott', 'Apley'],
  basis: 'NICE NG226 (2022) · Insall & Scott 6th ed. ch. 72 · Apley 10th ed. ch. 5 and 20',
  tagline: 'Not just “wear and tear”. Cartilage, bone, meniscus and synovium all fail together, and load drives it.',
  stats: [
    ['45+', 'Age: with activity pain and short stiffness, no X-ray is needed', 'ok', 'At this age, with typical symptoms, osteoarthritis is by far the most likely cause. An X-ray would not change the first treatment.'],
    ['30 min', 'Morning stiffness: osteoarthritis lasts no longer', 'info', 'Longer stiffness points to an inflammatory arthritis, where the synovium is the first problem.'],
    ['75%', 'Of the disease is on the medial side (up to)', 'warn', 'The medial side carries 60 to 70% of the load, even in a straight leg.'],
    ['4–5×', 'Faster progression with varus or valgus malalignment (up to)', 'danger', 'Once the axis has shifted, one side carries most of the load at each step.']
  ],
  look: [['Pain on use, stiffness of 30 minutes or less, age 45 or over.', 'This is the NICE definition. It is a clinical diagnosis.'], 'Varus, crepitus, joint line tenderness, a few degrees of lost extension.'],
  act: [
    ['Diagnose it by history and examination. Use an X-ray only for doubt or for planning surgery.', 'X-ray changes and pain do not match well. Many people with a bad film have little pain.'],
    ['Start with exercise, information, and weight loss if needed.', 'Strong muscles take over part of the load. Less weight means less load at every step.'],
    ['Refer for surgery when pain and function are bad in spite of this.', 'The decision rests on life quality, not on the grade, the age or the weight (NICE).']
  ],
  flags: [
    ['Hot joint, fever, pain at rest or at night, weight loss: this is not osteoarthritis.', 'Think of infection, crystals, inflammatory arthritis or tumour.'],
    ['Sudden severe pain on the medial condyle after 60: think of osteonecrosis or a stress fracture of the bone under the cartilage.', 'The bone collapses before the cartilage wears, so an early X-ray can be normal.']
  ],
  numbers: ['Lifetime risk of symptomatic knee OA: about 45%. With a BMI of 30 or more: about 60%.', 'Joint fluid: under 2000 white cells per mm³.'],
  key: [
    ['Osteoarthritis is a disease of the whole joint, driven by load.', 'Damaged cartilage sheds fragments. The synovium reacts and releases enzymes, which damage more cartilage.'],
    ['Diagnose it without an X-ray: 45 or over, pain on activity, stiffness of 30 minutes or less (NICE).', 'Imaging would not change the first steps, and it often frightens the patient.'],
    ['Cartilage has no nerves. The pain comes from bone, synovium and capsule.', 'So a bare X-ray can hurt little, and a swollen knee with a good X-ray can hurt a lot.'],
    ['Varus and medial wear feed each other.', 'Wear creates varus. Varus moves the load further medially. More wear follows.'],
    ['Late disease changes the soft tissues too: contracture, stretched ligaments, weak quadriceps.', 'This is why a late knee replacement is technically harder than an early one.'],
    ['Decide on surgery from symptoms and function, not from the grade.', 'A replacement treats pain and lost function. It does not treat an X-ray.']
  ],
  glance: [
    cards('Which part hurts?', ['Bone', 'Bone', 'Bone marrow lesions. Pain on loading, rest pain late.', 'danger'], ['Waves', 'Synovium', 'Swelling, stiffness, warm knee.', 'warn'], ['Activity', 'Muscle', 'Weakness, giving way, slow stairs.', 'info']),
    sequence('The vicious circle', 'Overload or injury', 'Cartilage fragments', 'Synovitis and enzymes', 'Cartilage loss', 'Varus', 'More overload'),
    dodont(['Diagnose clinically', 'Ask for standing films if you need any', 'Examine the hip'], ['Treat the X-ray', 'Order an MRI by routine', 'Tell the patient that it is just age'])
  ],
  mistakes: [
    ['“It is only wear and tear. Come back when it is worse.”', 'The patient stops moving, gets weaker and hurts more.', 'Explain that muscle and weight can be changed, and start exercise now.'],
    ['Blaming the knee film for pain from the hip', 'The wrong joint is treated.', 'Rotate the hip in every patient.'],
    ['MRI, then arthroscopy for a torn meniscus in an arthritic knee', 'No lasting benefit. The tear is part of the arthritis.', 'Treat the arthritis. NICE advises against arthroscopic washout.']
  ],
  from: 'NICE NG226; Insall & Scott ch. 72, pp. 992–996; Apley ch. 20, pp. 594–597.',
  refs: ['nice-ng226', 'insall-6e-ch72', 'insall-6e-ch1', 'insall-6e-ch25', 'apley10-knee-oa', 'kellgren-1957', 'aaos-knee-surgical-2022'],
  verify: [
    'Kellgren–Lawrence wording is as commonly reproduced from the 1957 paper.',
    'Lifetime risk figures come from one American cohort (Johnston County, quoted in Insall & Scott). There may be different numbers for India.',
    'Progression up to four times with varus and up to five times with valgus is quoted in Insall & Scott from cohort studies.',
    'The remark that late surgery is technically harder is our own reasoning. The ACR/AAHKS guideline of 2023 advises against delaying surgery once it is indicated.',
    'The Outerbridge grades are written as in Insall & Scott, chapter 1.'
  ],
  parts: [
    { id: 'story', title: 'What happens inside', blocks: [
      p('Think of a road. First the surface cracks. Then water gets in and the base below goes hard and uneven. Then the edges swell up. In the knee, the surface is cartilage, the base is bone, and the edges are osteophytes.'),
      table('Step by step', ['Tissue', 'What happens', 'What you see'], [
        ['Cartilage', 'Collagen and aggrecan are broken down by enzymes', 'Narrow joint space'],
        ['Bone below', 'Carries more load, becomes dense, then cracks', 'Sclerosis, cysts, marrow lesions on MRI'],
        ['Edges', 'New bone tries to widen the joint', 'Osteophytes'],
        ['Meniscus', 'Tears and is pushed out', 'More load on the cartilage'],
        ['Synovium', 'Reacts to fragments', 'Effusion, warmth'],
        ['Capsule and muscle', 'Shortens, and wastes', 'Contracture, weakness']
      ], 'Insall & Scott ch. 72, pp. 993–995; Apley ch. 5.'),
      quickFig('insall-1-15-cartilage-grades', 'From smooth to bare bone. Arthroscopic views of cartilage, Outerbridge grade 0 to IV.', INSALL('1.15', '10')),
      facts(
        ['Cartilage has almost no power to heal.', 'It has no blood vessels. The few cells inside make new matrix very slowly, and the collagen lasts a lifetime.'],
        ['The fluid is not very inflamed: under 2000 white cells per mm³.', 'There is inflammation, but a mild one. A higher count should make you think again.'],
        ['Osteophytes are not only bad: they may steady a loose joint.', 'They widen the surface and fill the slack. That is why a knee can feel looser after they are removed.']
      )
    ], more: [
      p('For those who want the molecules: load releases fragments of type II collagen. They switch on MMP-13 and aggrecanase, the two main enzymes that destroy cartilage. The synovium adds small amounts of TNF and interleukins. So there is a biological fire under the mechanical problem.')
    ] },
    { id: 'who', title: 'Who gets it, and who gets worse', blocks: [
      table('Lifetime risk of a painful arthritic knee', ['BMI', 'Risk'], [['Under 25', '30%'], ['25 to 29.9', '47%'], ['30 or more', '61%']], 'Johnston County study, quoted in Insall & Scott ch. 72, p. 993.'),
      facts(
        ['You can change these: weight, muscle strength, and injury.', 'Start with them. Age, sex and genes cannot be changed.'],
        ['Malalignment is the strongest factor for getting worse.', 'It decides which side carries the load. Weight and malalignment together are worse than either alone.'],
        ['A torn ACL or a damaged meniscus makes arthritis progress faster.', 'The load is no longer spread over a wide area, and the joint moves in an abnormal way.']
      ),
      p('In Asia, the knee is affected far more often than the hip: about 9 knees for every hip, against 2 to 3 knees for every hip in Western countries. Patients often come late, with severe varus. Daily deep bending is one possible reason.'),
      fig('apley-20-17-deformity', 'Common deformities. Varus fits osteoarthritis. Valgus is more typical of rheumatoid arthritis.', APLEY('20.17', '580'))
    ] },
    { id: 'diagnosis', title: 'Make the diagnosis', blocks: [
      rec('NICE NG226', 'Diagnose osteoarthritis clinically, without imaging, in people aged 45 or over with activity-related joint pain and either no morning stiffness or stiffness lasting no more than 30 minutes.', 'nice-ng226', 'Standard'),
      how(
        ['Ask', 'Pain on use, better with rest. Stiff for a few minutes after sitting. Stairs, and getting up from the floor.', 'Pain on stairs points to the patellofemoral joint, because the load on the patella rises with flexion.'],
        ['Look', 'Varus, wasting of the thigh, swelling, thrust in walking.'],
        ['Feel', 'Tender joint line, hard edges (osteophytes), crepitus.'],
        ['Move', 'The last degrees of extension are lost first.', 'The posterior capsule shortens because the painful knee is kept slightly bent.'],
        ['Rotate the hip', 'Always.', 'Hip disease can present as knee pain.']
      ),
      table('Not every old knee is osteoarthritis', ['Think of', 'Because'], [
        ['Osteonecrosis', 'Sudden pain on the medial condyle, over 60'], ['Rheumatoid arthritis', 'Long morning stiffness, several joints, valgus'], ['Gout or pseudogout', 'Sudden attacks, hot knee'], ['Infection', 'Fever, very painful movement'], ['Tuberculosis', 'Slow swelling, severe wasting, thin bone on X-ray'], ['Charcot joint', 'Severe destruction with little pain']
      ], 'Apley ch. 20, pp. 593–598.'),
      fig('apley-20-33', 'Osteonecrosis. The bone under the medial condyle has collapsed, but the joint space is still there.', APLEY('20.33', '597')),
      warn('Hot, swollen knee with fever: take fluid from the joint before you give antibiotics.')
    ] },
    { id: 'grade', title: 'X-ray and grades', blocks: [
      rec('NICE NG226', 'Do not image routinely to diagnose osteoarthritis. Image for atypical features or a possible other diagnosis. Do not image routinely to follow non-surgical care.', 'nice-ng226', 'Standard'),
      fig('apley-20-32-knee-oa-standing', 'Stand the patient up. Lying (a, b) hides what standing (c, d) shows.', APLEY('20.32', '596')),
      table('Kellgren–Lawrence', ['Grade', 'X-ray'], [
        ['0', 'Normal'], ['1, doubtful', 'Possible osteophytes'], ['2, mild', 'Definite osteophytes, space perhaps narrow'], ['3, moderate', 'Several osteophytes, definite narrowing, some sclerosis'], ['4, severe', 'Large osteophytes, marked narrowing, severe sclerosis, deformed bone ends']
      ], 'Kellgren & Lawrence, Ann Rheum Dis 1957.'),
      remember(['1 maybe, 2 osteophytes, 3 narrow, 4 bone on bone.', 'A quick way to remember the grades. Grade 4 may still show a thin line of space.']),
      table('Outerbridge (seen at surgery or arthroscopy)', ['Grade', 'Cartilage'], [
        ['0', 'Normal'], ['I', 'Soft and swollen'], ['II', 'Cracks, in a small area (under half an inch, about 1.3 cm)'], ['III', 'The same, over a larger area'], ['IV', 'Bare bone']
      ], 'Insall & Scott ch. 1, p. 9.'),
      pearl('X-ray grade and pain do not match well. Treat the patient, and use the grade to describe the film.'),
      link('/topic/knee-xray-guide', 'How to read and measure a knee X-ray')
    ] },
    { id: 'deformity', title: 'How the deformity grows', blocks: [
      p('Early, the knee is loose, because cartilage is missing. You can push it straight. Later, the short side becomes tight and the other side stretches. Now it is fixed. The surgeon has to release and balance.'),
      table('Early and late', ['', 'Early', 'Late'], [
        ['Varus', 'Corrects when you stress it', 'Fixed'], ['Medial side', 'Normal length', 'Short and tight'], ['Lateral side', 'Normal length', 'Stretched, thrust in walking'], ['Extension', 'Full or almost', 'Contracture'], ['Bone', 'Intact', 'Medial tibial defect']
      ], 'Insall & Scott ch. 150, pp. 1698–1703.'),
      fig('apley-20-31', 'Varus from medial wear.', APLEY('20.31', '595')),
      fig('insall-150-73-fixed-varus', 'A fixed varus knee. The short medial ligament keeps the medial side closed.', INSALL('150.73', '1698')),
      link('/topic/tka-deformity-correction', 'How the surgeon corrects it', 'Varus, valgus and flexion contracture')
    ] },
    { id: 'next', title: 'What comes next', blocks: [
      p('Most patients never need surgery. Climb one step at a time, and do not skip the first one.'),
      table('The ladder of care (NICE)', ['Step', 'What'], [
        ['1. Everyone', 'Exercise, information, weight loss if overweight'], ['2. Add', 'Topical NSAID. A walking aid if needed'], ['3. Add', 'Oral NSAID with a PPI, lowest dose, shortest time'], ['4. Consider', 'Steroid injection: relief for 2 to 10 weeks'], ['5. Refer', 'When quality of life is badly affected and the steps above have failed']
      ], 'NICE NG226, 2022.'),
      rec('NICE NG226', 'Do not offer glucosamine, strong opioids, hyaluronan injections, or arthroscopic lavage or debridement.', 'nice-ng226', 'Standard'),
      rec('NICE NG226', 'Do not exclude anyone from referral for joint replacement because of age, sex, smoking, comorbidities or weight.', 'nice-ng226', 'Standard'),
      ifthen('Which operation fits?', [
        ['Under about 55, varus, medial side only', 'Think of an osteotomy', 'It moves the load to the healthy side and keeps the joint (Apley).'],
        ['One compartment, ACL intact, deformity corrects', 'Think of a partial replacement', 'Only the worn part is replaced. The revision rate is higher than for a total replacement.'],
        ['More than one compartment, or a fixed deformity', 'Think of a total replacement', 'All worn surfaces are replaced and the ligaments are balanced.']
      ], 'Apley ch. 20, pp. 596–606; Insall & Scott ch. 125.'),
      link('/pathways/knee-surgery-pathway', 'Which knee operation: step by step'),
      link('/topic/tkr-indications-guide', 'TKR: when to operate and when to wait')
    ] }
  ]
});
