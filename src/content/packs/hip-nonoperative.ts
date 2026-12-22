import { APLEY_FIG as APLEY, CAMPBELL_HIP_FIG as CAMPBELL, HOPPENFELD_EXAM_FIG as EXAM } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const hipNonoperative = pack({
  id: 'hip-nonoperative-guide', title: 'Hip Arthritis and AVN Without Surgery', place: 'hipBasics', updated: '2026-12-23',
  summary: 'What really helps a worn or dying hip, what does not, which hand holds the stick, and when to stop trying',
  aliases: ['conservative treatment hip', 'hip OA exercise', 'walking stick', 'cane opposite hand', 'steroid injection hip', 'NSAIDs hip arthritis', 'glucosamine', 'hyaluronan hip', 'PRP hip', 'bisphosphonate AVN', 'alendronate AVN', 'protected weight bearing AVN', 'physiotherapy hip'],
  badges: ['AAOS 2023', 'NICE NG226', 'ARCO/AAOS 2026', 'Apley'],
  basis: 'AAOS hip OA guideline (2023) · NICE NG226 (2022) · ARCO/AAOS osteonecrosis (2026) · Apley 10th ed. ch. 5, 6 and 19',
  tagline: 'Lower the load, strengthen the muscles, calm the pain. In necrosis add one more thing: watch the clock.',
  stats: [
    ['Exercise', 'First treatment, for everyone', 'ok', 'Strong abductors hold the pelvis with less effort and share the load. NICE puts exercise at the centre of care.'],
    ['Other hand', 'Hold the stick on the good side', 'op', 'There it has a long lever and lifts the pelvis for the abductors. The muscle can then pull less, and the joint is pressed less.'],
    ['Strong', 'AAOS grade for oral anti-inflammatory drugs', 'info', 'They reduce pain and improve function when there is no contraindication. Check the stomach, kidney and heart first.'],
    ['Short term', 'What a steroid injection gives', 'warn', 'Moderate evidence. It must go into the joint with imaging. It does not change the disease.']
  ],
  look: ['Arthritis with bearable pain, or a patient who is not ready or not fit for surgery.', 'Necrosis that is small, painless and away from the load.'],
  act: [
    ['Teach exercise, weight loss if overweight, and a stick in the opposite hand.', 'All three lower the force through the joint. They cost little and do no harm.'],
    ['Give the lowest useful dose of an anti-inflammatory drug for the shortest time.', 'It treats pain, not the disease. Side effects grow with dose and time.'],
    ['Fix a date to look again.', 'Simple treatment must not become a waiting room without a door.']
  ],
  flags: [
    ['Rest pain, night pain or shrinking walking distance: talk about replacement.', 'Simple treatment has done what it can.'],
    ['Necrosis with new sharp pain: repeat the imaging.', 'The head may have cracked.']
  ],
  numbers: ['ACR/AAHKS 2023: once surgery is indicated and agreed, no extra round of simple treatment is needed first.'],
  key: [
    ['Arthritis slowly gets worse, but not in a straight line.', 'There are good months and bad months. So one bad month is not yet a reason to operate.'],
    ['Paracetamol is hardly better than a dummy pill.', 'NICE does not offer it routinely for osteoarthritis.'],
    ['No tablet, powder or injection grows cartilage back.', 'Say this openly. Patients spend a lot of money on hope.'],
    ['Exercise may hurt a little at first.', 'This does not mean damage. NICE advises telling the patient that regular exercise pays off later.'],
    ['In necrosis, simple treatment does not stop a large lesion.', 'The dead bone cracks under normal walking. Tablets have weak evidence.'],
    ['Do not inject a hip that will soon be replaced.', 'An injection shortly before the operation may raise the risk of infection. ICM 2018 asks for a gap of at least 3 months.']
  ],
  glance: [
    cards('What works?', ['CheckCircle2', 'Yes', 'Exercise, weight, stick, anti-inflammatory drugs', 'ok'], ['Clock', 'For a while', 'Steroid injection', 'warn'], ['CircleX', 'No', 'Glucosamine, hyaluronan, strong opioids', 'danger']),
    sequence('Ladder for arthritis', 'Explain', 'Exercise and weight', 'Stick and shoes', 'Anti-inflammatory drug', 'Injection', 'Replacement'),
    dodont(['Stick in the opposite hand', 'Shoes that slip on, a high chair', 'Review by date'], ['Bed rest', 'Repeat injections again and again', 'Long-term strong opioids'])
  ],
  mistakes: [
    ['Stick in the hand of the painful side', 'The body leans to the wrong side and the load is not relieved.', 'Opposite hand. Stick and bad leg move together.'],
    ['Telling a patient with arthritis to rest', 'Muscles waste, the hip gets stiffer and hurts more.', 'Keep moving. Change the type of exercise, not the habit.'],
    ['Treating necrosis with tablets and no new imaging', 'The head collapses under your eyes.', 'Follow the size of the lesion, and refer early when it is large.']
  ],
  from: 'AAOS 2023; NICE NG226; ARCO/AAOS 2026; Apley ch. 5, 6 and 19.',
  refs: ['aaos-hip-oa-2023', 'nice-ng226', 'arco-aaos-onfh-2026', 'apley10-ch19', 'apley10-ch5', 'apley10-ch6', 'acr-aahks-2023-timing', 'icm-2018-contraindications'],
  verify: [
    'AAOS 2023 was read as an infographic only. The guideline text was not opened.',
    'No drug doses are given.',
    'PRP and stem cells for hip arthritis: no recommendation from an opened source, so they are not discussed.',
    'Exercise plan: Apley and NICE advise strengthening and aerobic exercise. The simple examples are ours.'
  ],
  parts: [
    { id: 'load', title: 'Take the load off', blocks: [
      p('When you stand on one leg, the abductors must pull hard to hold the pelvis level. This pull presses the head into the socket. Help the muscle, and you rest the joint.'),
      quickFig('camp-hip-3-1-lever-arms', 'The body pulls down on a long lever (B–X). The abductors pull on a short one (A–B). A stick in the opposite hand helps the short side.', CAMPBELL('3.1', '179')),
      how(
        ['Hold the stick in the hand of the good side', 'Handle at the height of the wrist crease.', 'From there it has the longest lever.'],
        ['Move the stick together with the bad leg', 'Both touch the ground at the same time.', 'The stick must work at the moment when the bad hip carries the body.'],
        ['Press gently', 'A light push is enough.', 'A small push on a long lever takes a lot of work from the abductors.']
      ),
      facts(
        ['Every kilo lost counts several times at the hip.', 'The joint carries several times the body weight in walking, because of the muscle pull.'],
        ['High chair, raised toilet seat, long shoe horn.', 'These avoid deep bending, which is the movement that hurts.']
      ),
      link('/topic/hip-biomechanics-guide', 'Hip biomechanics', 'The lever in detail')
    ] },
    { id: 'move', title: 'Exercise that helps', blocks: [
      p('Not a big programme. A few movements, done most days.'),
      table('Three kinds', ['Kind', 'Example', 'Why'], [
        ['Strength', 'Lift the leg to the side, squeeze the buttock', 'The abductors hold the pelvis'],
        ['Movement', 'Gentle bending and turning', 'Slows stiffness'],
        ['Fitness', 'Walk, cycle, swim', 'Helps pain, weight, sleep and heart']
      ], 'Kinds of exercise: NICE NG226 and Apley ch. 19. The examples are simple everyday ones.'),
      fig('hoppexam-6-51-abductor-power', 'The most useful exercise is also a test: lie on the side and lift the leg. This trains the abductors.', EXAM('51', '162')),
      rec('NICE NG226', 'Offer tailored therapeutic exercise to all people with osteoarthritis.', 'nice-ng226', 'Standard'),
      rec('AAOS 2023', 'Physical therapy for mild to moderate symptomatic hip osteoarthritis, to improve function and reduce pain.', 'aaos-hip-oa-2023', 'Moderate')
    ] },
    { id: 'drugs', title: 'Drugs and injections: honest table', blocks: [
      table('What to offer', ['Treatment', 'Use it?', 'Note'], [
        ['Oral anti-inflammatory', 'Yes, if safe', 'AAOS strong. Protect the stomach'],
        ['Steroid injection', 'Sometimes', 'Weeks to a few months. Guided by imaging'],
        ['Paracetamol', 'Not by routine', 'Little better than placebo'],
        ['Strong opioids', 'No', 'More harm than help'],
        ['Glucosamine', 'No', 'No good evidence'],
        ['Hyaluronan injection', 'No', 'No benefit in the hip'],
        ['Acupuncture, electrical devices', 'No', 'NICE: do not offer']
      ], 'AAOS 2023; NICE NG226 (2022); Apley ch. 5 and 19.'),
      warn('Before an anti-inflammatory drug ask about: ulcer, kidney disease, heart disease, blood thinners and age.'),
      pearl('An injection into the hip also tells you something. If the pain goes for a few hours, it came from the hip and not from the back.')
    ] },
    { id: 'avn', title: 'Necrosis: when may you wait?', blocks: [
      ifthen('Wait or refer?', [
        ['Small, painless, away from the load', 'Watch with imaging', 'Many of these never collapse.'],
        ['Large, under the roof', 'Refer now, even without pain', 'Usually collapses within about three years.'],
        ['Painful, head still round', 'Refer now', 'This is the window for joint-saving surgery.'],
        ['Already collapsed', 'Simple treatment only until surgery', 'The shape does not come back.']
      ], 'ARCO/AAOS 2026; Apley ch. 6 and 19.'),
      fig('apley-6-6-avn-mri', 'Same disease, different future. (a) A small dead area. (b) A large one that is likely to collapse.', APLEY('6.6', '111')),
      facts(
        ['Treat the cause at the same time.', 'Ask the physician about a lower steroid dose. Help with alcohol. The other hip is at risk too.'],
        ['Walking with less load relieves pain, but it has not been shown to stop collapse.', 'Use crutches for comfort. Do not promise a cure.'],
        ['Bisphosphonates, statins and blood thinners have been tried.', 'The studies are small and do not agree. ARCO makes no firm recommendation.']
      ),
      link('/topic/hip-avn', 'Osteonecrosis', 'Stages and surgery')
    ] },
    { id: 'stop', title: 'When to stop trying', blocks: [
      p('The goal is a good life, not a long list of failed treatments.'),
      table('Time to talk about surgery', ['Sign', 'Ask'], [
        ['Night pain', 'How often does the hip wake you?'],
        ['Short distance', 'Can you walk to the shop?'],
        ['Lost tasks', 'Can you put on your socks?'],
        ['Tablets every day', 'What happens without them?'],
        ['Deformity', 'Is the hip fixed in flexion?']
      ], 'Our own checklist from Campbell ch. 3 and Apley ch. 19.'),
      remember(['STICK: Opposite', 'Good hand, bad leg, same time.'], ['No tablet grows cartilage', 'Pain relief is the honest goal.'], ['Necrosis has a CLOCK', 'Arthritis can wait for the patient. A large necrosis cannot.']),
      link('/topic/thr-indications-guide', 'THR: when to operate', 'Who gains and who should wait')
    ] }
  ]
});
