import { CAMPBELL_HIP_FIG as CAMPBELL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const thrComplications = pack({
  id: 'thr-complications-guide', title: 'THR Complications: Early to Late', place: 'hipAfter', updated: '2026-12-23',
  summary: 'What can go wrong, on which day, how often, what the patient says, and what to do first: bleeding, clot, nerve, dislocation, extra bone, trochanter',
  aliases: ['THR complications', 'hip replacement complications', 'foot drop after THR', 'sciatic nerve palsy', 'peroneal palsy', 'femoral nerve palsy', 'LFCN', 'meralgia', 'heterotopic ossification', 'Brooker', 'HO prophylaxis', 'trochanteric nonunion', 'haematoma after THR', 'vascular injury', 'limp after THR', 'leg length after THR', 'mortality after THR', 'counselling THR risks'],
  badges: ['Campbell'],
  basis: 'Campbell ch. 3, pp. 253–272',
  tagline: 'Every complication has its own day. Know the calendar, and you know what to look for.',
  stats: [
    ['0.65%', 'Death in the first 90 days', 'danger', 'Campbell. 0.3% in the first 30 days. Most from heart disease or a clot.'],
    ['0.5%', 'Nerve palsy after a first THR', 'warn', '2.3% in dysplasia, 3.5% after a revision. The peroneal part of the sciatic nerve suffers most.'],
    ['0.21%', 'Lung clot with modern prevention', 'ok', 'Without any prevention, older studies found clots in half of the patients and fatal ones in 2%.'],
    ['3–4 weeks', 'Extra bone is first seen on the film', 'info', 'It needs 1 to 2 years to become mature.']
  ],
  look: ['Which day after surgery is it?', 'Can the patient lift the foot and straighten the knee?', 'Are the legs equal, and is the foot turned?'],
  act: [
    ['Test the foot and the knee in recovery and write it down.', 'Later nobody can say if the weakness is new.'],
    ['New foot drop: remove tight dressings, bend the knee, look for a haematoma.', 'The knee bent and hip straight takes the pull off the sciatic nerve.'],
    ['Growing swelling with pain or weak foot: go back to theatre.', 'Blood under pressure kills the nerve and feeds bacteria.']
  ],
  flags: [
    ['Breathless, chest pain or sudden fast pulse: treat as lung clot until you know.', 'It is the complication that kills in hours.'],
    ['Leg short, turned in, cannot move: dislocated behind. Turned out: in front, or a fracture.', 'Film before you touch it.']
  ],
  numbers: ['Vessel injury: 0.04% first THR, 0.2% revision.', 'Deep clots appear between days 4 and 17. So the risk goes home with the patient.'],
  key: [
    ['Nerve palsy after 1.9 to 3.7 cm of lengthening: peroneal. After 4 to 5 cm: the whole sciatic.', 'The peroneal part is fixed at two points and cannot slide.'],
    ['Three of four femoral nerve palsies recover.', 'A knee brace lets the patient walk while waiting.'],
    ['Extra bone: prevent it in those at risk, not in everybody.', 'Radiation and NSAID both work. Both have a price.'],
    ['Leg length: the patient sees it every day.', 'It is a common reason for complaints. Talk about it before surgery.']
  ],
  glance: [
    cards('The calendar', ['Droplet', 'Hours', 'Bleeding, nerve, vessel', 'danger'], ['Siren', 'Days', 'Clot, heart, wound', 'danger'], ['TriangleAlert', 'Weeks', 'Dislocation, infection', 'warn'], ['CalendarDays', 'Months', 'Extra bone, fracture, trochanter', 'info'], ['Layers', 'Years', 'Wear, loosening, late infection', 'warn']),
    sequence('Look at the leg', 'Test foot and knee', 'Feel the pulse', 'Look at the wound', 'Film', 'Compare'),
    dodont(['Write nerve and pulse before and after', 'Tell the honest numbers', 'Film every new pain'], ['Blame the block for a foot drop', 'Wait with a tense haematoma', 'Promise equal legs'])
  ],
  mistakes: [
    ['“The foot drop is from the spinal”', 'A haematoma presses the nerve for a day.', 'Block should be gone and is not? Examine, film, scan.'],
    ['Antibiotics for a wound that leaks after a week', 'A deep infection is hidden and comes back.', 'Leak for more than a few days needs a senior and often a washout.'],
    ['Cutting out extra bone in the first months', 'It comes back larger.', 'Wait until it is mature.']
  ],
  from: 'Campbell ch. 3, pp. 253–272.',
  refs: ['campbell-2021-ch3'],
  verify: [
    'All rates come from studies quoted in Campbell 2021. Your own unit may differ.',
    'NSAID for extra bone: Campbell gives 7 days to 6 weeks as the range in studies. No drug dose is given here. Check kidney, stomach and the drug that prevents clots.',
    'Position for a new foot drop (hip straight, knee bent) and going back for a haematoma are in the book. How many hours one may wait is not.',
    'Wound leak: the exact day to operate differs between guidelines. The PJI topic will show them.'
  ],
  parts: [
    { id: 'calendar', title: 'What on which day', blocks: [
      table('Problem and time', ['When', 'Think of', 'First step'], [
        ['Recovery room', 'Nerve, vessel, fracture, wrong length', 'Foot, knee, pulse, film'],
        ['Day 0–3', 'Bleeding, heart, lung clot, confusion', 'Pressure, Hb, ECG, oxygen'],
        ['Day 4–17', 'Leg clot, wound leak', 'Ultrasound of the leg, look at the wound'],
        ['Week 1–12', 'Dislocation, early infection, fracture', 'Film, CRP'],
        ['Month 1–12', 'Extra bone, trochanter, stem sinking', 'Compare films'],
        ['Years', 'Wear, loosening, late infection', 'Compare films, blood tests']
      ], 'Based on Campbell ch. 3, pp. 253–285.'),
      facts(
        ['Death is rare, but say the number.', 'About 1 in 330 in 30 days and 1 in 150 in 90 days in the studies in Campbell. Old age, male sex and heart disease raise it.'],
        ['Readmission is mostly for the wound or a dislocation.', 'So this is what to teach the family.']
      ),
      link('/topic/instability-dislocation-guide', 'Dislocation'), link('/topic/vte-prophylaxis', 'Clot prevention'), link('/topic/arthroplasty-periprosthetic-fractures-guide', 'Fracture around the implant')
    ] },
    { id: 'blood', title: 'Bleeding and vessels', blocks: [
      p('Most bleeding is stopped on the table. What is missed shows itself on the ward: a tense thigh, more pain, falling Hb.'),
      table('Usual bleeders', ['Vessel', 'Where'], [
        ['Branches of the obturator', 'Near the transverse ligament'],
        ['First perforating branch', 'Under the gluteus maximus tendon'],
        ['Femoral or iliac', 'In front of the cup'],
        ['Superior and inferior gluteal', 'Behind, in the notch']
      ], 'Campbell ch. 3, pp. 253 and 256–257.'),
      ifthen('Haematoma: when to open again?', [
        ['Wound edges come apart', 'Theatre'], ['New nerve weakness', 'Theatre, soon', 'Pressure on the nerve can be removed.'], ['Infected', 'Theatre'], ['None of these', 'Watch, stop drugs that thin the blood if safe', 'Most go away.']
      ], 'Campbell ch. 3, p. 253.'),
      fig('camp-hip-3-107-aneurysm', 'Bleeding for months after a revision. A stitch had gone through a branch of the gluteal artery (arrow).', CAMPBELL('3.107', '257')),
      warn('A large bleed about a week after surgery is not normal. Think of a false aneurysm or a muscle that rubs on the cup.')
    ], more: [
      fig('camp-hip-3-104-iliopsoas', 'CT: blood in the iliopsoas sheath. The front edge of the cup rubs the muscle.', CAMPBELL('3.104', '253')),
      facts(['Vessel injury can cost the leg or the life.', 'Death 7 to 9%, amputation 15%, lasting disability 17% in Campbell.'], ['Who is at risk?', 'Revision, and a cup that has moved deep into the pelvis. Before you take such a cup out: CT with contrast and a vascular surgeon in the house.'])
    ] },
    { id: 'nerve', title: 'Weak foot or weak knee', blocks: [
      p('Two questions tell you which nerve. Can you lift the foot? Can you straighten the knee?'),
      table('Which nerve?', ['Nerve', 'Patient cannot', 'Usual cause'], [
        ['Sciatic, peroneal part', 'Lift the foot', 'Too long, retractor behind, haematoma'],
        ['Femoral', 'Straighten the knee, climb stairs', 'Retractor in front, anterior approach'],
        ['Superior gluteal', 'Keep the pelvis level', 'Split of the medius more than 5 cm above the trochanter'],
        ['Skin nerve of the thigh (LFCN)', 'Nothing. Numb outer thigh', 'Direct anterior approach'],
        ['Obturator', 'Pull the leg in. Groin pain', 'Cement or screw in the pelvis']
      ], 'Campbell ch. 3, pp. 255–256.'),
      how(
        ['Open tight bandages', 'And the abduction pillow straps over the fibula.', 'The peroneal nerve lies on bare bone there.'],
        ['Hip straight, knee bent', 'Takes the pull off the sciatic nerve.'],
        ['Look for a cause that can be removed', 'Haematoma, leg too long, screw, cable.', 'CT or ultrasound if in doubt.'],
        ['Ankle splint and physio', 'On the same day.', 'Otherwise the foot becomes stiff in a bad position.'],
        ['Tell the patient the truth', 'Recovery takes months, sometimes it stays.'])
      ,
      facts(
        ['Femoral palsy: mostly good.', '75% recovered in one large series. It was 15 times as common with front approaches.'],
        ['LFCN: up to 8 of 10 notice something after a direct anterior approach.', 'It is numbness, not weakness. Say it before the operation.'],
        ['No cause in many cases.', 'So a careful operation can still have a nerve palsy.']
      )
    ] },
    { id: 'ho', title: 'Extra bone around the hip', blocks: [
      p('Muscle that was hurt turns into bone. Most patients have only small islands and feel nothing. A few cannot move the hip any more.'),
      table('Brooker grades', ['Grade', 'On the front film', 'Problem'], [
        ['I', 'Islands of bone', 'None'],
        ['II', 'Spurs with at least 1 cm between them', 'None'],
        ['III', 'Less than 1 cm between them', 'Stiff'],
        ['IV', 'Bone bridge. The hip is fused', 'No movement']
      ], 'Campbell ch. 3, pp. 253–254.'),
      facts(
        ['Who gets it?', 'Extra bone in the past, men with large osteophytes, ankylosing spondylitis, DISH, Paget disease, old injury.'],
        ['Radiation: one dose, from 8 hours before to 72 hours after.', 'It stops young cells before they become bone cells. Later it has no effect. Shield the parts that must grow in.'],
        ['NSAID after surgery is the other way.', 'Same effect. Problems are stomach, kidney and bleeding.']
      ),
      fig('camp-hip-3-105-ho-rt', 'Radiation field. The surfaces that must join with bone are covered.', CAMPBELL('3.105', '254')),
      link('/classifications/brooker', 'Brooker classification')
    ] },
    { id: 'length', title: 'Leg length and limp', blocks: [
      p('First ask: is it real? In the first months many legs only feel long, because tight muscles tilt the pelvis.'),
      ifthen('The patient says “my leg is long”', [
        ['Pelvis tilts, films show equal legs', 'Stretching and time', 'The muscles need weeks to months.'],
        ['Really longer, less than 1 cm', 'Explain. Shoe insert if wanted', 'Most people do not notice this.'],
        ['Really longer and pain or weak foot', 'Look for the cause', 'Revision is rare. The hip may become unstable when you shorten it.'],
        ['Limp without length difference', 'Test the abductors', 'Tendon, nerve or lost offset.']
      ], 'Campbell ch. 3, pp. 224–226 and 257–259.'),
      facts(['The order of aims.', 'Campbell: first no pain, then stability, then movement, and then equal length. Tell the patient this order before surgery.']),
      link('/topic/thr-offset-length-guide', 'How to get it right'), link('/topic/painful-arthroplasty-guide', 'Painful joint after replacement')
    ] },
    { id: 'trochanter', title: 'Trochanter does not heal', blocks: [
      p('Only after a trochanteric cut or fracture. If the piece stays close, there is little pain. If it moves up more than 2 cm, the abductors have no strength.'),
      quickFig('camp-hip-3-127-troch-nonunion', 'Not united, but in place. Little pain, small limp.', CAMPBELL('3.127', '271')),
      fig('camp-hip-3-128-troch-migr', 'Broken wires, the trochanter has gone up. Weak abductors.', CAMPBELL('3.128', '271')),
      facts(
        ['3 to 8% after a first THR, 9 to 13% after a revision.', 'Rates after a trochanteric cut in Campbell.'],
        ['Dislocation 17.6% against 2.8%.', 'With and without migration of the trochanter. The muscle no longer holds the head in.'],
        ['Rising from a chair is the test.', 'Then the trochanter is pushed forward, not up. This breaks the wire first.']
      )
    ], more: [
      fig('camp-hip-3-129-cable-debris', 'Broken cable. Small pieces go into the joint and scratch it.', CAMPBELL('3.129', '272')),
      pearl('Tender over the wires but healed on the film? Then it is the wire. An injection there gives the answer.'),
      remember(['HOURS, DAYS, WEEKS, MONTHS, YEARS', 'Bleed, clot, dislocate, stiffen, loosen.'])
    ] }
  ]
});
