import { APLEY_FIG as APLEY, CAMPBELL_HIP_FIG as CAMPBELL } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const hipOA = pack({
  id: 'hip-osteoarthritis-tha', title: 'Hip Osteoarthritis', place: 'hipBasics', updated: '2026-12-23',
  summary: 'Why a hip wears out, how to find the cause on the X-ray, how to be sure of the diagnosis and what comes next',
  aliases: ['hip OA', 'hip arthritis', 'coxarthrosis', 'femoroacetabular impingement', 'FAI', 'cam', 'pincer', 'groin pain', 'dysplasia', 'DDH in adults', 'protrusio', 'rapidly destructive arthritis', 'pistol grip', 'THA', 'THR', 'total hip replacement', 'total hip arthroplasty', 'ankylosing spondylitis hip', 'rheumatoid hip'],
  badges: ['Apley', 'NICE NG226', 'AAOS 2023', 'Campbell'],
  basis: 'Apley 10th ed. ch. 5 and 19 · NICE NG226 (2022) · AAOS hip OA guideline (2023) · Campbell ch. 3',
  tagline: 'Ask why. Behind most worn hips there is a socket that covers too little, a socket that covers too much, or a head that is not round.',
  stats: [
    ['Groin', 'Pain, with stiffness and a limp', 'op', 'At first it comes with activity. Later it stays, and wakes the patient at night.'],
    ['Rotation', 'Internal rotation is lost first', 'danger', 'It is one of the most constant signs. Pain at the end of rotation that copies the patient’s own pain points to the hip.'],
    ['1 in 3', 'Lifetime revision risk if replaced before 50', 'warn', 'It is 1 in 5 at 50 to 59, 1 in 10 at 60 to 69 and 1 in 20 from 70 (Mayo Clinic data in Apley).'],
    ['90%', 'Of hip replacements in Europe are for arthritis', 'info', 'The average age is 68 years.']
  ],
  look: ['Groin pain, stiffness, trouble with socks and toenails.', 'Later: the leg is bent, turned out and pulled in, and looks short.'],
  act: [
    ['Find the cause on the film: dysplasia, impingement, old slip, fracture, necrosis.', 'It changes the treatment when the patient is young, and the operation when the patient is old.'],
    ['Start with exercise, weight and a stick in the opposite hand.', 'These lower the load on the joint. NICE puts them first for everyone.'],
    ['Replace the hip when pain and lost function are no longer acceptable.', 'It is a decision about life, not about the X-ray grade.']
  ],
  flags: [
    ['Head disappears over weeks or months: rapidly destructive arthritis or infection.', 'Do blood tests and aspirate. Do not wait for the next yearly review.'],
    ['Young adult with dysplasia or impingement: refer early.', 'Joint-saving surgery works only while there is good cartilage.']
  ],
  numbers: ['5 to 15% still have long-lasting pain after a joint replacement without a technical fault (Apley).'],
  key: [
    ['Think “mechanical or not”, not “primary or secondary”.', 'Apley calls the old split outdated. Most “primary” arthritis has a small shape problem that nobody saw.'],
    ['Too little cover: dysplasia. Too much cover or a bump: impingement.', 'Too little puts all the load on the edge. Too much makes the neck hit the rim.'],
    ['Cam: the head-neck junction has a bump. Typical in younger men.', 'The bump is forced into the socket and peels off the cartilage.'],
    ['Pincer: the socket covers too much. Typical in women over 40.', 'The rim crushes the labrum between two bones.'],
    ['Loss of joint space is usually the first sign on the film.', 'It is loss of cartilage. Osteophytes, dense bone and cysts come later.'],
    ['Metal-on-metal bearings have gone out of use.', 'Metal debris can cause a destructive soft tissue reaction.']
  ],
  glance: [
    cards('Why did this hip wear out?', ['CircleDashed', 'Too little cover', 'Dysplasia', 'warn'], ['Circle', 'Too much cover', 'Pincer, protrusio, retroversion', 'info'], ['CircleDot', 'Head not round', 'Cam, Perthes, slipped epiphysis', 'info'], ['Flame', 'Not mechanical', 'Necrosis, rheumatoid, ankylosing spondylitis', 'danger']),
    sequence('How it goes', 'Shape does not fit', 'Labrum tears', 'Cartilage peels', 'Space narrows', 'Osteophytes and cysts', 'Fixed deformity'),
    dodont(['Diagnose from story and examination', 'Look for the cause on the film', 'Examine the spine too'], ['Order an MRI by routine in clear arthritis', 'Refuse referral for age or weight', 'Treat the X-ray'])
  ],
  mistakes: [
    ['Treating buttock pain as hip arthritis because the film shows some wear', 'The hip is replaced and the pain stays.', 'Check that rotation of the hip brings on the pain. An injection of local anaesthetic into the joint can settle the doubt.'],
    ['Missing dysplasia in a woman of 35 with groin pain', 'The chance to save the joint is lost.', 'Measure the centre-edge angle in every young patient.'],
    ['“You are too young, come back at 60”', 'Years of life are lost.', 'Explain the revision risk by age, and decide together.']
  ],
  from: 'Apley ch. 5 and 19, pp. 553–566; NICE NG226; AAOS 2023; Campbell ch. 3, pp. 230–241.',
  refs: ['apley10-ch19', 'apley10-ch5', 'nice-ng226', 'aaos-hip-oa-2023', 'campbell-2021-ch3', 'measure-msk-ch12'],
  verify: [
    'AAOS 2023: only the infographic was readable. The full text and the limited recommendations were not read.',
    'Lifetime revision risk by age comes from a Mayo Clinic study quoted in Apley. The study itself was not opened.',
    '“Most primary arthritis has a shape problem” is our short version of Apley, who writes that X-rays often reveal the underlying problem.',
    'Diagnostic injection of local anaesthetic: Apley shows it as an anaesthetic arthrogram (Figure 19.28).'
  ],
  parts: [
    { id: 'why', title: 'Why did it wear out?', blocks: [
      p('A ball and a socket can last a lifetime if they are round and fit well. Trouble starts when they do not. Find the misfit and you understand the hip.'),
      table('Causes', ['Group', 'Problem', 'Examples'], [
        ['Mechanical', 'Too little cover', 'Dysplasia'],
        ['Mechanical', 'Too much cover', 'Pincer impingement, protrusio'],
        ['Mechanical', 'Head not round', 'Cam, Perthes, slipped epiphysis'],
        ['Mechanical', 'Surface broken', 'Old fracture or dislocation'],
        ['Not mechanical', 'Bone dies', 'Osteonecrosis'],
        ['Not mechanical', 'Synovium attacks', 'Rheumatoid, ankylosing spondylitis, lupus']
      ], 'Apley ch. 19, Box 19.6.'),
      fig('apley-19-33-fai-over-coverage', 'Too much cover. (a) Coxa profunda: the floor of the socket passes the ilioischial line. (b) Protrusio: the head itself passes it.', APLEY('19.33', '555')),
      fig('apley-19-35-pincer', 'Pincer impingement. (a) The front and back rims cross. (b) After the extra rim was removed and the labrum repaired.', APLEY('19.35', '556')),
      quickFig('apley-19-39-dysplasia-oa', 'Too little cover. Dysplasia on both sides, now with arthritis.', APLEY('19.39', '557')),
      fig('apley-19-44-post-traumatic', 'Surface broken. Arthritis after an old fracture of the socket.', APLEY('19.44', '559')),
      link('/topic/hip-xray-guide', 'Hip X-ray', 'Lines and angles that show the cause')
    ] },
    { id: 'diagnose', title: 'Be sure: story, signs, film', blocks: [
      p('The story is usually clear: pain in the groin, stiff in the morning for a short time, worse with walking, and trouble with socks.'),
      facts(
        ['Early on, the pelvis and the spine hide the lost movement.', 'The patient bends the back instead. So the stiff hip is noticed late.'],
        ['In late disease the leg is bent, turned out and pulled in.', 'The capsule and the adductors shorten in the position of least pain.'],
        ['The leg looks shorter than it is.', 'Bone loss makes it a little short. The fixed adduction pulls the pelvis up and makes it look shorter still.']
      ),
      fig('apley-19-32-hip-oa-xray', 'The four signs: narrow space, osteophytes, dense bone and cysts. The big cyst in the roof is called a geode.', APLEY('19.32', '554')),
      ifthen('When the picture does not fit', [
        ['Rotation is free and painless', 'Look at the spine', 'A worn hip always loses rotation.'],
        ['Normal film, real groin pain', 'MRI', 'Necrosis, stress fracture or a labral tear.'],
        ['Both hip and spine are worn', 'Inject local anaesthetic into the hip', 'If the pain goes for some hours, it came from the hip.'],
        ['Fever, high CRP, fast loss of bone', 'Aspirate', 'Infection must be ruled out first.']
      ], 'Apley ch. 19; Campbell ch. 3, p. 202.'),
      rec('NICE NG226', 'Do not image routinely to diagnose osteoarthritis. Image for atypical features or when another diagnosis is possible.', 'nice-ng226', 'Standard')
    ] },
    { id: 'types', title: 'Patterns that change the operation', blocks: [
      table('Same word, different hip', ['Pattern', 'On the film', 'In theatre'], [
        ['Common arthritis', 'Osteophytes, dense bone', 'Hard bone. Floor hidden by osteophytes'],
        ['Rapid (atrophic)', 'Head melts, no osteophytes', 'Soft bone. Rule out infection'],
        ['Hypertrophic', 'Huge osteophytes', 'Hard to dislocate. More new bone later'],
        ['Rheumatoid', 'Even loss, thin bone, protrusio', 'Bone breaks and perforates easily'],
        ['Ankylosing spondylitis', 'Stiff or fused', 'Stiff spine: the cup target changes'],
        ['Dysplasia', 'Shallow, high head', 'Small cup, twisted neck, nerve at risk']
      ], 'Apley ch. 5 and 19; Campbell ch. 3, pp. 230–241.'),
      fig('apley-19-40-ddh-spectrum', 'Dysplasia is a wide range. (a) Arthritis in middle life, never operated. (b) A younger patient after more than ten operations.', APLEY('19.40', '558')),
      fig('camp-hip-3-84-dysplasia', 'From left to right: a shallow socket, a middle dislocation with a false socket, and a high dislocation.', CAMPBELL('3.84', '236')),
      facts(
        ['In dysplasia the aim is the true socket.', 'The best bone is there, and the muscles work from the right length.'],
        ['If the leg must come down more than about 4 cm, the femur is shortened.', 'Otherwise the sciatic nerve is stretched. This is Apley’s rule of thumb.'],
        ['In rheumatoid disease check the neck of the patient.', 'An unstable cervical spine can injure the cord during intubation.']
      ),
      link('/classifications/crowe', 'Crowe', 'How high is the head?'),
      link('/classifications/hartofilakidis', 'Hartofilakidis', 'Which socket is it in?')
    ] },
    { id: 'next', title: 'What next?', blocks: [
      p('First the simple things, for everyone. Then a decision with the patient.'),
      table('AAOS 2023 in short', ['Advice', 'Evidence label'], [
        ['Oral anti-inflammatory drugs, when safe', 'Strong'],
        ['Physiotherapy for mild to moderate disease', 'Moderate'],
        ['Steroid injection for short-term relief', 'Moderate'],
        ['Tranexamic acid during replacement', 'Strong'],
        ['Cemented stem in older adults', 'Moderate'],
        ['No single best approach', 'Moderate']
      ], 'Courtesy: AAOS, Management of Osteoarthritis of the Hip, 2023 (infographic).'),
      rec('NICE NG226', 'Do not exclude people from referral for joint replacement because of age, sex, smoking, comorbidities or weight.', 'nice-ng226', 'Standard'),
      warn('Do not offer strong opioids, glucosamine, hyaluronan injections, acupuncture or arthroscopic washout for osteoarthritis (NICE).'),
      pearl('Severe hip arthritis can sometimes settle by itself. Nobody can predict it. So review the patient before you book the operation (Apley).'),
      remember(['COVER, SHAPE, SURFACE', 'Ask three questions of each worn hip: is it covered, is it round, is the surface smooth?'], ['SOCKS and NAILS', 'If the patient cannot reach them, the hip has lost flexion and rotation.']),
      link('/pathways/hip-pain-pathway', 'Hip pain: step by step', 'From the first visit to the diagnosis'),
      link('/pathways/hip-oa-treatment', 'Simple care or replacement?', 'Step by step'),
      link('/topic/hip-nonoperative-guide', 'Hip arthritis without surgery', 'What works and what does not'),
      link('/topic/thr-indications-guide', 'THR: when to operate', 'And when to wait')
    ] }
  ]
});
