import { KOVAL_CH, MCRAE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

export const traumaSecondarySurvey = pack({
  id: 'trauma-secondary-survey-guide', title: 'Secondary and Tertiary Survey: Head to Toe', place: 'traumaCasualty', updated: '2026-12-23',
  summary: 'After the life-threats are safe: the history, the full examination, the log roll, clearing the neck, and the second look that finds the missed fracture',
  aliases: ['secondary survey', 'tertiary survey', 'AMPLE', 'head to toe', 'log roll', 'missed injuries', 'clearing the cervical spine', 'clear the neck', 'C-spine clearance', 'rectal examination', 'urinary catheter', 'mechanism of injury', 'trauma history', 'orthopaedic examination in trauma', 'SCIWORA', 'distracting injury'],
  badges: ['Rockwood & Green ch. 14', 'McRae ch. 2 and 14'],
  basis: 'Rockwood and Green 10e ch. 14 · McRae 4e ch. 2 (secondary and tertiary survey) and ch. 14 (log roll, clearing the neck)',
  tagline: 'Primary survey saves life. Secondary survey finds the other injuries. Tertiary survey finds the ones you missed. Examine every patient twice.',
  stats: [
    ['5', 'People for a safe log roll: one for the head, three for the body, one to examine', 'op', 'McRae ch. 14, Box 14.1: a minimum of five. One holds the head and directs, three turn the body, the fifth examines.'],
    ['AMPLE', 'Allergies, Medicines, Past illness, Last meal, Events', 'info', 'Rockwood ch. 14, citing ATLS: the history that you take in the secondary survey.'],
    ['2–3 mm', 'Helical CT slice for clearing the neck in an unconscious adult', 'ok', 'McRae ch. 14: reported by a consultant musculoskeletal or neuro-radiologist.'],
    ['Under 16', 'CT alone cannot clear a child’s neck', 'warn', 'McRae ch. 14: ligament injuries are commoner in children (SCIWORA).']
  ],
  look: [
    ['History by AMPLE, and how the injury happened.', 'Rockwood ch. 14: the mechanism helps you suspect injuries that the primary survey did not show.'],
    'Head to toe: scalp, face, ears, nose, mouth, neck, chest, belly, pelvis, limbs, back',
    ['Back by log roll. Rectal examination for tone, power and sensation.', 'McRae ch. 14, Box 14.1: the log roll is also when you do the rectal examination.']
  ],
  act: [
    ['Place a urinary catheter, to measure fluid balance.', 'McRae ch. 2.'],
    'Order X-rays only where the examination points to a fracture, and CT as per the trauma protocol',
    ['Repeat the whole examination after admission (tertiary survey).', 'Rockwood ch. 14 and McRae ch. 2: missed injuries are common, especially in bones.']
  ],
  flags: [
    ['Patient with a head injury going to theatre: highest risk of a missed injury.', 'Rockwood ch. 14: patients with brain injury who need emergency surgery are at the highest risk.'],
    ['Child with a neck injury and a normal CT: not cleared.', 'McRae ch. 14: in children under 16, ligament injuries mean CT alone is not enough.']
  ],
  numbers: ['Neck clearable by examination only if alert, sober, no head injury, no distracting injury, normal neurology (McRae)', 'Trauma CT: vertex to proximal femur within 30 minutes (McRae)', 'Fine-slice CT 2 to 3 mm for the unconscious adult neck (McRae)'],
  key: [
    ['Do the secondary survey only after the primary survey is complete and the patient is stable enough.', 'Rockwood ch. 14: it follows the primary survey once the immediate life-threats have been dealt with.'],
    ['The back is part of the examination. Roll the patient, with the spine held.', 'McRae ch. 14.'],
    ['Examine again later. Patients who could not co-operate at first hide fractures.', 'Rockwood ch. 14: the uncooperative or obtunded patient cannot take part in the first surveys.'],
    ['The orthopaedic surgeon helps early: reduce, splint and plan.', 'Rockwood ch. 14: fast reduction of fractures and dislocations can help to stabilise the patient.']
  ],
  glance: [
    sequence('Secondary survey in order', 'AMPLE history and mechanism', 'Head, face, ears, nose, mouth', 'Neck and chest', 'Belly, pelvis, then each limb with pulses and nerves', 'Log roll: back, spine, rectal examination', 'Catheter, tests and X-rays as the findings point', 'Tertiary survey on the ward'),
    cards('Who hides injuries', ['Brain', 'Head injury needing surgery', 'Highest risk of a missed injury', 'warn'], ['Moon', 'Drunk or sedated', 'Cannot give a reliable history or feel pain', 'op'], ['Bone', 'One big fracture', 'Distracts from the others', 'op'], ['Baby', 'Child', 'Neck ligaments can fail with a normal scan', 'warn']),
    dodont(['Take the history in the secondary survey, as AMPLE', 'Examine the whole limb with the joint above and below', 'Document the nerves and pulses before and after any reduction'], ['Clear the neck when the patient is drunk or has a distracting injury', 'Leave the back unseen', 'Stop at the first fracture you find'])
  ],
  mistakes: [
    ['Stopping at the first obvious fracture', 'A second injury, often in the hand, foot or spine, is missed.', 'Examine every limb and the back, and repeat the examination later (Rockwood ch. 14).'],
    ['Clearing the neck in a drunk patient or one with a broken femur', 'A distracting injury or sedation hides neck pain.', 'Clear the neck clinically only when the patient is alert, sober, has no head or distracting injury and a normal neurology (McRae ch. 14).'],
    ['Not logging a rectal examination in a patient with a back or pelvic injury', 'You cannot tell later whether the cord was working at the start.', 'Record tone, voluntary power and sensation at the log roll (McRae ch. 14).']
  ],
  from: 'Rockwood and Green 10e ch. 14; McRae 4e ch. 2 and ch. 14.',
  refs: ['rg10-ch14', 'mcrae4-c2', 'mcrae4-c14'],
  verify: [
    'The ATLS manual is not among our sources. The content follows Rockwood ch. 14 and McRae ch. 2 and 14.',
    'The secondary survey list of body areas follows McRae ch. 2 (ears, nose, oropharynx, rectum and vagina are named there). The detailed orthopaedic examination of each region is covered in the fracture pages.',
    'Neck clearance rules differ slightly between McRae and Rockwood: McRae says no head injury at all, Rockwood says alert, not intoxicated, no neurological deficit, no midline tenderness, no painful distracting injury. Both are shown.'
  ],
  parts: [
    { id: 'secondary', title: 'The secondary survey', refs: ['rg10-ch14', 'mcrae4-c2'], blocks: [
      p('Once the life-threats are controlled, take the history and examine from head to toe, front and back.'),
      facts(
        ['A is for allergies, M for medicines, P for past illness, L for the last meal, E for events and environment of the injury.', 'Rockwood ch. 14.'],
        ['Include the ears and nose, the mouth, the rectum and the vagina in the examination.', 'McRae ch. 2.'],
        ['Place a urinary catheter, to monitor fluid balance. Do the FAST scan first, before the catheter.', 'McRae ch. 2 for the catheter. Rockwood ch. 14: do FAST before the catheter.'],
        ['Take X-rays that the findings call for. Most major trauma patients have a trauma CT.', 'McRae ch. 2.'],
        ['Reduce and splint fractures and dislocations early if you can. This can help to stabilise the patient.', 'Rockwood ch. 14.']
      ),
      table('Where each injury hides', ['Area', 'Check'], [
        ['Head and face', 'Scalp, eyes, bleeding from ears or nose, mouth'],
        ['Neck', 'Midline tenderness, swelling, trachea'],
        ['Chest', 'Ribs, breath sounds, wounds'],
        ['Belly and pelvis', 'Tenderness and rigidity. Do not spring the pelvis'],
        ['Each limb', 'Look, feel, move, pulses and nerves. Joint above and below'],
        ['Back', 'By log roll: spine steps, bruising, rectal examination']
      ], 'Areas as listed in McRae ch. 2 and ch. 14; our grouping.'),
      link('/topic/trauma-primary-survey-guide', 'Primary survey: xABCDE')
    ], more: [
      p('Rockwood ch. 14 asks the orthopaedic surgeon to take part in the first assessment. Fast reduction of fractures and dislocations before imaging can give more useful X-rays and reduce the number needed. In theatre several teams can work at once: for example a craniotomy along with a femoral external fixator or a splenectomy. Tell theatre early about a radiolucent table and the C-arm.')
    ] },
    { id: 'logroll', title: 'Log roll', refs: ['mcrae4-c14'], blocks: [
      p('The log roll lets you see and feel the back and do the rectal examination without moving the spine.'),
      quickFig('tr-logroll', 'Log roll with five people. The leader holds the head and neck and counts. Three people on the side to be turned put their hands on the shoulder, chest and pelvis (1 to 3) and the thigh, calf and ankle (4 to 6), with hands crossed.', MCRAE_FIG(14, 'Spine', '14.6', '300')),
      how(
        ['Five people', 'One at the head and neck, three on the turning side, one to examine.', 'McRae ch. 14, Box 14.1.'],
        ['Collar off, in-line hold on', 'Take the collar off to see the neck and the back of the head. Clothing, debris and jewellery come off.', 'McRae ch. 14.'],
        ['Tell the patient and the team', 'The patient: “we will roll you, you do not need to help”. The team: count three, then “roll”.', 'McRae ch. 14.'],
        ['Examine the back', 'Wounds, bruises, swelling, steps or uneven spacing between spinous processes, tenderness (ask yes or no at each point), tone, power and sensation by rectal examination.', 'McRae ch. 14.'],
        ['Roll back and re-immobilise', 'Sandbags and straps or tape. The spinal board usually comes off at this point.', 'McRae ch. 14.']
      ),
      warn('Do not log roll or spring the pelvis if a pelvic injury is suspected. The danger of dislodging the first clot outweighs the benefit when a CT is easy to get (McRae ch. 15).'),
    ] },
    { id: 'neck', title: 'Clearing the neck', refs: ['mcrae4-c14', 'rg10-ch14'], blocks: [
      p('Every trauma patient is treated as having a spine injury until it is cleared. Long immobilisation causes pressure sores and chest problems, so clear it as soon as it is safe.'),
      ifthen('When can the neck be cleared by examination alone?', [
        ['Alert and orientated, no head injury, not drunk or sedated, no distracting injury, normal and documented neurology', 'Examine the neck. If no midline tenderness, ask the patient to turn the head to each shoulder and then flex the chin to the chest. No pain means the neck is clear and no X-ray is needed', 'McRae ch. 14, Box 14.2.'],
        ['Any of these not true', 'Image the neck. CT in a high-energy patient', 'Rockwood ch. 14.'],
        ['Unconscious adult', 'Fine-slice helical CT (2 to 3 mm) reported by a consultant musculoskeletal or neuro-radiologist', 'McRae ch. 14.'],
        ['Child under 16', 'CT alone is not enough. Ligament injury may be hidden', 'McRae ch. 14.']
      ]),
      table('Cervical spine series if CT is not available', ['View', 'Note'], [
        ['Lateral neck', 'Must show the occiput to T1. Add a swimmer’s view if the lower vertebrae are hidden'],
        ['Open mouth (odontoid peg)', 'For C1 and C2'],
        ['AP neck', 'Spinous processes and alignment']
      ], 'McRae ch. 14.'),
      fig('tr-cspine-xr', 'Cross-table lateral cervical spine radiograph in the resuscitation room.', MCRAE_FIG(2, 'Management of the injured patient', '2.2', '24')),
      p('If X-rays are normal but the patient has moderate to severe neck pain, keep the collar and ask a senior to review. Further CT or MRI may be needed (McRae ch. 14).')
    ] },
    { id: 'tertiary', title: 'Tertiary survey', refs: ['rg10-ch14', 'mcrae4-c2'], blocks: [
      p('A second full head-to-toe examination, some hours later and again once the patient can co-operate. It is done on the ward or in the ICU, or after a transfer.'),
      facts(
        ['Missed injuries, especially bone injuries, are common in multiply injured patients.', 'Rockwood ch. 14.'],
        ['The patient with a brain injury who needs an emergency operation is at the highest risk of a missed injury.', 'Rockwood ch. 14.'],
        ['An obtunded or uncooperative patient cannot take part in the first surveys. Examine again when awake.', 'Rockwood ch. 14.'],
        ['Look again at the X-rays and CT with the radiologist.', 'Our practice point. McRae ch. 2 says the tertiary survey excludes injuries missed during resuscitation.']
      ),
      pearl('Signs of sepsis in a ward patient after trauma should make you look again for a missed injury (Rockwood ch. 14).')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'rg10-ch14', 'mcrae4-c2'], blocks: [
      table('Handbook of Fractures against this page', ['Point', 'Handbook of Fractures', 'This page (McRae, Rockwood)'], [
        ['Exposure', 'Undress completely and examine the whole body', 'Head to toe, log roll'],
        ['Neck clearance', 'Image if any NEXUS criterion: posterior midline tenderness, neurological deficit, distracting injury, altered alertness, intoxication; CT replaced plain films; MRI for disc, epidural haematoma, cord or ligament injury', 'Cross-table lateral and clinical clearance (McRae, Rockwood wording differs on clearing the neck)'],
        ['Imaging', 'AP chest; AP pelvis when the mechanism suggests; CT as an adjunct; FAST replaced diagnostic peritoneal lavage', 'As needed by mechanism'],
        ['Tertiary survey', 'Serial careful examination of the injured patient (named in the clinical evaluation of open fractures)', 'Repeat the whole examination after admission: missed injuries are common'],
        ['Triage scores', 'Revised Trauma Score (respiratory rate, systolic pressure, GCS) and ISS: sum of the squares of the three worst body regions, range 1 to 75, any region at 6 gives 75; NISS takes the three worst injuries regardless of region', 'Not covered'],
        ['Early surgery', 'Femur or pelvic fractures (fat embolism, ARDS risk), compartment syndrome, open fractures, vascular injury; most patients are stable within 4 to 6 hours', 'Damage control and timing on the shock and fixation pages'],
        ['Thromboprophylaxis', 'VTE risk up to 58% in the multiply injured, highest with spinal cord, femur, tibia and pelvic fractures; LMWH beats compression devices unless bleeding risk', 'VTE page']
      ], KOVAL_CH(2, 'Multiple Trauma')),
      p('No disagreement. The Handbook adds RTS and ISS formulas that are not elsewhere on the trauma pages.')
    ] }
  ]
});
