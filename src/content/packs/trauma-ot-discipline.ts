import { MCRAE_FIG } from '../courtesy';
import { cards, dodont, facts, how, ifthen, link, p, pack, quickFig, remember, sequence, table, warn } from './kit';

const MC = (fig: string, page: string) => MCRAE_FIG(26, 'Getting the most from your orthopaedic training', fig, page);
const TBL = (what: string) => `${what}. Sources: McRae 4e ch. 26 (pp. 621–623); AO Principles 3e ch. 2.4 (pp. 105–106), ch. 5.3 (Table 5.3-2) and ch. 4.9 (pp. 485–488); WHO Surgical Safety Checklist manual.`;

export const traumaOtDiscipline = pack({
  id: 'trauma-ot-discipline-guide', title: 'OT Ethics and Discipline: Before, During, After', place: 'traumaOtDiscipline', updated: '2026-12-25',
  summary: 'How a surgeon behaves in the operating theatre: know the patient, check consent and side, take the time-out, protect the sterile field, set up the room (TULIPS), position and protect the patient, protect the team from radiation, and write an honest record',
  aliases: ['OT ethics', 'theatre ethics', 'operating theatre ethics', 'OT discipline', 'OT etiquette', 'theatre etiquette', 'surgical ethics', 'surgical discipline', 'wrong site surgery', 'wrong side surgery', 'wrong level surgery', 'universal protocol', 'time out', 'sign in sign out', 'WHO checklist', 'surgical safety checklist', 'consent check', 'TULIPS', 'McRae TULIPS', 'theatre set up', 'OT set up', 'sterile discipline', 'laminar flow', 'theatre traffic', 'team conduct', 'documentation', 'operation notes', 'OT ke rules', 'OT mein kya dhyan rakhe', 'ot me discipline', 'AO Principles planning', 'McRae', 'Mackenzie', 'White'],
  badges: ['McRae ch. 26', 'AO Principles', 'WHO checklist'],
  basis: 'McRae 4e ch. 26 (Getting the most from your orthopaedic training: theatre time, TULIPS, dictation) · AO Principles 3e ch. 2.4, 4.9, 5.3 · WHO Surgical Safety Checklist manual · consent as on our consent page',
  tagline: 'Know the patient. Check the side. Stop for the time-out. Keep the field sterile. Protect the patient, the team and yourself. Write what happened, honestly.',
  stats: [
    ['3 stops', 'Sign in, time-out, sign out: three pauses of the WHO checklist', 'info', 'Each pause catches a different error: before anaesthesia (who and which side), before the cut (everyone agrees and the antibiotic is in), before leaving (counts, samples, plan).'],
    ['About 1.5%', 'Of orthopaedic operations end in a postoperative infection', 'warn', 'AO Principles ch. 5.3. The room is one of three groups of risk factors, with the patient and the surgery.'],
    ['Number of people and traffic', 'Theatre factors that raise infection risk', 'warn', 'AO Principles Table 5.3-2 lists ventilation and laminar flow, number of people and amount of traffic as room-related risk factors.'],
    ['Every case', 'Lead glasses, thyroid shield and apron when the C-arm is on', 'ok', 'AO Principles ch. 4.9 recommends leaded glasses for every case. A thyroid shield lowers the dose to the thyroid and the apron covers most active bone marrow.']
  ],
  look: [
    'Do you know this patient: history, examination, films, consent, side?',
    'Is the plan written: steps, implants, table, C-arm, tourniquet?',
    'Does the team know the case before the first cut?'
  ],
  act: [
    'Speak to and examine the patient yourself, then consent and mark the limb',
    'Stop for the time-out: names, side, antibiotic, films, implants, special steps',
    'Set the room (TULIPS) and position the patient before you scrub'
  ],
  flags: [
    'Side or level in doubt: stop. Check consent, films and the patient himself or herself',
    'Wrong implant, wrong size or missing equipment found after the incision',
    'Lead protection missing while the C-arm is running'
  ],
  numbers: ['Time-out is before the first cut, not after it', 'Antibiotic: in the last 60 minutes (WHO time-out question)'],
  key: [
    ['Do not operate on a patient you have not met. Speak to and examine the patient on the morning of surgery, before the written consent and the limb marking.', 'McRae ch. 26: “If you don’t know the patient, you won’t be allowed to operate on them.” The same chapter puts consent and marking after your own examination.'],
    ['Wrong-side and wrong-level surgery is a systems failure, not carelessness. Four checks in a row stop it: consent, films, marked limb, time-out.', 'No single check is enough. Each one fails on some days, so the next one catches it. WHO checklist and Universal Protocol.'],
    ['Plan on paper, and keep the plan in the notes.', 'AO Principles ch. 2.4: planned operations have fewer problems and take less time. A written plan also shows a professional approach and is easier to defend in a complaint.'],
    ['Few people, little traffic, doors closed.', 'AO Principles Table 5.3-2 lists the number of people and the amount of traffic as theatre risk factors for infection.'],
    ['Never say or write a judgement about a patient or a colleague in the record.', 'McRae ch. 26: records may be read out in court one day. Write facts and the plan.']
  ],
  glance: [
    sequence('One case, in order', 'Meet patient', 'Consent', 'Mark', 'Sign in', 'TULIPS', 'Position', 'Time-out', 'Operate', 'Counts', 'Sign out', 'Write notes'),
    cards('Three groups of infection risk', ['User', 'Patient', 'Age, severity of illness; sugar, weight, nutrition, smoking, immunosuppression', 'info'], ['Scissors', 'Surgery', 'Skin and hair, drapes, antibiotics, attire, assistants, duration, technique, warmth', 'warn'], ['Users', 'Theatre', 'Air flow, number of people and traffic', 'warn']),
    dodont(['Examine the patient yourself on the day', 'Read the implant label aloud before it is opened', 'Wear lead for every C-arm case', 'Dictate: diagnosis, date, short summary, plan'], ['Start without the films on the screen', 'Walk in and out of a running theatre', 'Fold a lead apron on a chair', 'Write opinions about a person in the notes'])
  ],
  mistakes: [
    ['Meeting the patient for the first time on the table', 'You cannot check side, consent or the real problem. The patient is the last safety check and, once sedated, cannot correct you.', 'See, examine, consent and mark on the morning of surgery, while the patient is awake.'],
    ['Treating the time-out as a formality', 'The pause only works if everyone really stops and speaks. A rushed time-out misses a missing antibiotic, a wrong implant or the wrong side.', 'Everyone stops. Say the names, side, operation, antibiotic and special steps aloud. Anyone may speak up.'],
    ['Setting the room after the patient is draped', 'A table, C-arm or screen in the wrong place is hard to fix once the field is sterile, and extra moving adds traffic.', 'Walk through TULIPS before the patient comes in. Take rehearsal C-arm images before painting and draping.']
  ],
  from: 'McRae 4e ch. 26, pp. 621–623 (theatre time, TULIPS, dictation); AO Principles 3e ch. 2.4 pp. 105–106, ch. 4.9 pp. 485–488, ch. 5.3 Table 5.3-2; WHO Surgical Safety Checklist manual.',
  refs: ['mcrae4-c26', 'aop3-2-4', 'aop3-4-9', 'aop3-5-3', 'who-checklist-2009', 'stahel-2009-marking', 'subramani-2017-consent'],
  verify: [
    'None of our books has a chapter on theatre ethics as such. This page puts together what McRae, AO Principles and the WHO checklist say about behaviour in theatre.',
    'WHO and Universal Protocol wording is taken from the WHO implementation manual and Stahel 2009 as already used on our OT setup page, read through a web reader. Check your hospital’s own checklist form.',
    'Consent: see our consent page. It rests on the Samira Kohli judgment (2008) as read through two Indian reviews, not the full judgment. Use your hospital’s form.',
    'The infection rate of about 1.5% is the figure printed in AO Principles ch. 5.3. Rates differ by operation and hospital.',
    'Swab and instrument counts are part of the WHO sign-out. We did not find a count rule in McRae, Rockwood or AO Principles, so no counting method is described here.',
    'Pressure-point padding and nerve checks for each position are on the OT setup page (arthroplasty) and in the Hoppenfeld approach pages. Rockwood only says to pad and protect all pressure points in prone spine surgery.',
    'Radiation dose limits and C-arm technique are on the radiation safety page. Only the protection habits are repeated here.'
  ],
  parts: [
    { id: 'before', title: 'Before the patient comes', refs: ['mcrae4-c26', 'aop3-2-4'], blocks: [
      p('Most theatre errors are born before the patient enters. The surgeon’s first duty is to know the patient and the plan.'),
      how(
        ['Read the records and the list the day before', 'Know the procedure, the implants and the instruments.', 'McRae: obtain the list in good time and read up the patient and the operation.'],
        ['See and examine the patient on the morning of surgery', 'Then take written consent and mark the limb (see the next part).', 'This is the order McRae gives. You cannot check side or consent for a patient you have not seen.'],
        ['Plan the steps and find the implants', 'Go and look for them on the shelf yourself.', 'AO lists what goes wrong without a plan: implants not available, instruments not resterilised, C-arm booked elsewhere, wrong table, incision in the wrong place.'],
        ['Brief the team', 'AO: with a plan the theatre staff and anaesthetist can follow the steps. Planned operations have fewer problems and take less time.']
      ),
      remember(['TULIPS', 'McRae’s room checklist: Table, Utilities (Gas, Water, Electricity), Lights, Imaging, Patient positioning, Staff and equipment.']),
      table('TULIPS, one letter at a time', ['Letter', 'Ask yourself'], [
        ['T: Table', 'Which table or attachment: split legs, traction, radiolucent top? The body part (not the belly) should sit in the middle of the laminar-flow area.'],
        ['U: Utilities', 'Gas = the anaesthetist and machine. Water = drips, irrigation, suction, cell salvage. Electricity = diathermy, arthroscopy stack. Keep them off the C-arm and your own space.'],
        ['L: Lights', 'Light the field. Place jointed lights far apart so they do not tangle.'],
        ['I: Imaging', 'Films displayed. C-arm direction and screen where you can see it without turning. Move it before you drape, not during.'],
        ['P: Patient position', 'Supine, lateral, prone, banana curve, beach chair: know how to do it safely and what the pitfalls are.'],
        ['S: Staff and equipment', 'Scrub nurse and trays close, but not blocking you or the C-arm. Tourniquet: decide yes or no, and the pressure.']
      ], TBL('McRae 4e ch. 26, “Getting the best from your theatre time” and TULIPS')),
      quickFig('mcrae-26-1-tulips-femoral-nail', 'TULIPS for a right femoral nail: table pushed to the left of the laminar-flow space, anaesthetist at the head end, water and electricity on the opposite side, C-arm between the legs with its screen at the foot, scrub nurse beside and behind the surgeon.', MC('26.1', '622'))
    ], more: [
      facts(
        ['Rehearse the C-arm before painting and draping.', 'McRae: metal bars under the table can hide the key area on the image. It is far easier to fix the table before the field is sterile.'],
        ['Be polite and learn the names of the theatre staff.', 'McRae: the relationships last beyond one placement and good communication is a safety tool. Know your trainer’s preferences and take ownership of your patients’ care.'],
        ['Some positions and tables are different for each operation.', 'A wrist case followed by an ankle case needs a different set-up. McRae shows a second example (distal humerus ORIF in the lateral position).']
      ),
      link('/topic/preop-evaluation-guide', 'Pre-op evaluation', 'Is the patient fit and ready?'),
      link('/topic/consent-counselling-guide', 'Consent and counselling', 'What the Indian Supreme Court asks, and how to write it')
    ] },
    { id: 'check', title: 'Right patient, right side, right operation', refs: ['who-checklist-2009', 'stahel-2009-marking', 'subramani-2017-consent', 'mcrae4-c26'], blocks: [
      p('Wrong-side and wrong-level surgery does not happen to careless people. It happens to busy ones. Layered checks catch what one person misses.'),
      table('The three WHO stops', ['When', 'Say aloud'], [
        ['Sign in: before anaesthesia', 'Identity, side, consent. Site marked? Allergy? Airway risk?'],
        ['Time-out: before the cut', 'Names and roles. Patient, operation, side. Antibiotic in the last 60 minutes? Films on display? Implants and sterility confirmed? Critical steps?'],
        ['Sign out: before leaving', 'Operation recorded. Counts complete. Samples labelled. Equipment problems. Plan for recovery.']
      ], 'WHO Surgical Safety Checklist, implementation manual; the same table is used on our OT setup page.'),
      ifthen('Something does not match. What now?', [
        ['Consent says right, marking says left', 'Stop. Ask the patient while awake. Check films and notes. Do not start until all agree.'],
        ['Films show the wrong side or the wrong film', 'Stop. Find the correct films before anaesthesia.'],
        ['Implant label does not match the plan', 'Do not open it. Resolve it aloud with the team.'],
        ['Someone in the team is unsure', 'Anyone may stop the case. A short pause is cheaper than an operation on the wrong site.']
      ], 'Our summary of the WHO checklist logic and the Universal Protocol (Stahel 2009).'),
      warn('Do not add a second operation that the patient did not consent to, unless the patient’s life is in danger. Details on the consent page.')
    ], more: [
      facts(
        ['Ask the patient to say the side. Do not ask “right knee, correct?”.', 'An open question is harder to answer wrongly. Most people simply say yes to a yes/no question.'],
        ['The marking must be done by someone who will be at the operation, with the patient awake.', 'Stahel 2009: this is part of the Universal Protocol. Details and the marking rules are on the landmarks page.'],
        ['Spine surgery has its own wrong-site error: the wrong level.', 'Hoppenfeld ch. 6: confirm the level with a needle and a lateral film before you go deep.']
      ),
      link('/topic/trauma-ot-landmarks-guide', 'Mark the landmarks', 'Why, what and how, with the C-arm'),
      link('/topic/ot-setup-guide', 'OT setup (knee and hip)', 'Mark, position, paint, drape, with the TKR and THR positions')
    ] },
    { id: 'field', title: 'Sterile field and team conduct', refs: ['aop3-5-3', 'mcrae4-c26'], blocks: [
      p('The theatre is one of three places infection comes from. You control it with habits more than with equipment.'),
      table('What raises infection risk (AO Principles, Table 5.3-2)', ['Patient', 'Surgery', 'Theatre'], [
        ['Age, severity of illness', 'Skin preparation, hair, drapes, antibiotic', 'Ventilation and laminar flow'],
        ['Sugar, weight, nutrition, smoking, immunosuppression (you can change these)', 'Surgeon attire, assistants', 'Number of people and amount of traffic'],
        ['', 'Operation time, technique, keeping the patient warm', '']
      ], 'AO Principles 3e, ch. 5.3, Table 5.3-2 (adapted from refs 37 and 38 there).'),
      facts(
        ['Keep the doors shut and the number of people to the minimum.', 'AO lists the number of people and the traffic as theatre-related risk factors.'],
        ['Put the operated part, trays and scrub nurse inside the laminar-flow zone.', 'McRae ch. 26: the limb, not the patient’s belly, should be in the centre of the laminar-flow area. Trolleys stay within the zone.'],
        ['Shorter operations, better planned.', 'AO: the surgery time is a risk factor, and planned operations take less time.']
      ),
      table('Do and do not', ['Do', 'Do not'], [
        ['Plan so that nobody needs to fetch things mid-case', 'Open the door for the C-arm to be moved during the case'],
        ['Keep the patient warm (AO: avoid hypothermia)', 'Shout across the field'],
        ['Tell the team what you will do next', 'Touch anything outside the sterile area and carry on']
      ], 'Our summary of AO Principles ch. 5.3 and McRae ch. 26.')
    ], more: [
      facts(
        ['Skin, hair, antibiotic and drapes are covered on the OT setup page.', 'Clip, do not shave; antibiotic within 60 minutes; the paint must dry. Check the sources there.'],
        ['Take ownership.', 'McRae: one day you will have nobody senior to take responsibility. Act as the person responsible for the patient now.']
      ),
      link('/topic/antibiotic-prophylaxis-txa', 'Antibiotic and TXA', 'Which, when, how long')
    ] },
    { id: 'position', title: 'Position, protect, shield', refs: ['mcrae4-c26', 'aop3-4-9'], blocks: [
      p('The patient is asleep and cannot protect themselves. You and the anaesthetist are responsible for every pressure point and every nerve.'),
      how(
        ['Know the position before the patient is on the table', 'Supine, lateral, prone, banana curve for a femoral nail, beach chair for some shoulders.', 'McRae: know how to achieve it safely and what the pitfalls in patient safety are.'],
        ['Pad and check every bony prominence', 'McRae’s lateral humerus example: pelvis supported and bony prominences checked.', 'Rockwood on prone spine surgery: all pressure points protected, arms at the side, knees slightly bent.'],
        ['Look at the skin before you start', 'Rockwood (hip fractures): note pressure sores. They raise wound infection risk and may delay walking.'],
        ['Check again after any move', 'Tilting the table or moving the leg can move the pad or the pelvis.']
      ),
      table('Radiation protection: your habits', ['Do', 'Why'], [
        ['Lead apron, thyroid shield and lead glasses for every case with the C-arm', 'AO ch. 4.9: glasses are recommended for every case (cataract risk), the shield cuts the thyroid dose a great deal, and a circumferential apron covers most active marrow.'],
        ['Hang the apron, never fold it on a chair', 'Folding can crack the lead sheet.'],
        ['X-ray tube under the table on the AP view; far from you on the lateral', 'Scatter goes mostly to the floor. The tube above the table throws more scatter to your upper body.'],
        ['Never use the C-arm as a hand table', 'Scatter from metal on it reaches your eyes and thyroid.'],
        ['Mark the floor with tape for the C-arm position', 'No need to move it again during the case.'],
        ['Collimate, shorten the shots, step back', 'ALARA: as low as reasonably achievable.']
      ], 'AO Principles 3e, ch. 4.9 Imaging and radiation hazards, pp. 485–488.')
    ], more: [
      facts(
        ['Pregnant staff and patients, and children, need special thought.', 'AO ch. 4.9: immature cells are more radiosensitive. Use less radiation where an open reduction can replace a percutaneous one in a pregnant patient.'],
        ['Hands in the beam: use thin sterile lead gloves if needed.', 'AO: they protect the hands but reduce feel.']
      ),
      link('/topic/rad-radiation-safety-guide', 'Radiation safety', 'Dose, limits, C-arm technique'),
      link('/topic/ot-setup-guide', 'TKR and THR positions', 'Pad points, nerves, pelvis control')
    ] },
    { id: 'after', title: 'After: counts, notes, honesty', refs: ['mcrae4-c26', 'aop3-2-4', 'who-checklist-2009'], blocks: [
      p('The operation is not finished at skin closure. The record is part of the care.'),
      how(
        ['Sign out aloud', 'Operation recorded, counts complete, samples labelled, equipment problems, recovery plan.', 'WHO sign-out.'],
        ['Dictate the notes the same day', 'McRae’s headings: diagnosis, date of injury or surgery, short summary of history, examination and imaging, plan.'],
        ['Write facts, not opinions', 'McRae: do not make judgements about a patient, and do not criticise a colleague in the record.'],
        ['Include the plan you made before', 'AO: a recorded plan shows the thought behind the operation and helps if a complaint comes.']
      ),
      warn('The medical record may be read in court one day. Write only what you are happy to see read aloud there (McRae).')
    ], more: [
      facts(
        ['Be short and clear.', 'McRae: a short note takes more thought than a long one. Say the important points first.'],
        ['Arrange follow-up with purpose.', 'McRae: choose the most distant time at which you would still make a meaningful surgical decision. Do not make the patient come back for nothing.']
      ),
      link('/topic/consent-counselling-guide', 'Consent page', 'Writing it and defending it')
    ] }
  ]
});
