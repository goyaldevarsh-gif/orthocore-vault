import { KOVAL_CH, MCRAE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const MC = (fg: string, page: string, ch = 2, title = 'Management of the injured patient') => MCRAE_FIG(ch, title, fg, page);

export const traumaPrimarySurvey = pack({
  id: 'trauma-primary-survey-guide', title: 'Primary Survey: xABCDE in the Resuscitation Room', place: 'traumaCasualty', updated: '2026-12-23',
  summary: 'The first minutes of a major trauma: stop the bleeding, then airway, breathing, circulation, disability and exposure, in that order',
  aliases: ['primary survey', 'xABCDE', 'ABCDE', 'ATLS', 'airway', 'cervical spine protection', 'breathing', 'circulation', 'disability', 'exposure', 'AVPU', 'GCS', 'ATOM FC', 'tension pneumothorax', 'haemothorax', 'flail chest', 'tamponade', 'FAST', 'polytrauma', 'multiply injured', 'major trauma', 'trauma team', 'log roll', 'trauma series', 'shock', 'catastrophic haemorrhage'],
  badges: ['Rockwood & Green ch. 14', 'McRae ch. 2'],
  basis: 'Rockwood and Green 10e ch. 14 (Brahmbhatt, Vallier) · McRae 4e ch. 2 · ATLS manual not among our sources',
  tagline: 'Treat what kills first. Do not move to the next letter until the last one is safe. Shout for help early. Every pale, fast, agitated patient is bleeding until proven otherwise.',
  stats: [
    ['A → B → C → D → E', 'Order of the primary survey', 'op', 'Rockwood ch. 14: death from airway obstruction is quicker than from a pneumothorax, and a pneumothorax kills quicker than bleeding. The order follows how fast each one kills.'],
    ['2', 'Large cannulae (14 or 16 gauge)', 'info', 'Rockwood ch. 14. Flow depends on the radius to the fourth power and falls with length, so short and wide is best.'],
    ['≤ 8', 'GCS that calls for a secured airway', 'warn', 'Rockwood ch. 14: patients with severe brain injury (GCS 8 or less) are best managed by intubation.'],
    ['30 min', 'Trauma CT target after arrival', 'ok', 'McRae ch. 2: a major trauma protocol will usually include a contrast CT, vertex to proximal femur, within 30 minutes of arrival.']
  ],
  look: [
    ['Is the patient talking in whole sentences? Then the airway is open.', 'McRae ch. 2: a patient who talks coherently has a patent airway and adequate brain oxygenation.'],
    'Colour, pulse rate and volume, capillary refill, blood pressure, SpO2',
    ['AVPU or GCS, and any movement of all four limbs', 'Rockwood ch. 14: a quick check of the brain and of the level of any spinal injury. The full ASIA score waits for the secondary survey.']
  ],
  act: [
    ['Stop bleeding you can see first: direct pressure, then a tourniquet on a limb.', 'Rockwood ch. 14: direct pressure is the easiest control. A tourniquet can save life but makes the limb ischaemic.'],
    'Oxygen, collar and in-line hold, two large cannulae with bloods',
    ['Pelvic binder at once if a pelvic injury is possible.', 'McRae ch. 2: apply it during the primary survey to steady the pelvis and limit bleeding.'],
  ],
  flags: [
    ['Tension pneumothorax: needle decompression now, drain after.', 'Rockwood ch. 14: it kills by cutting the return of blood to the heart. Needle decompression is a temporary step and a chest drain must follow.'],
    ['GCS 8 or less: secure the airway and call anaesthesia and the ICU', 'Rockwood ch. 14: severe brain injury is managed by intubation and ICU monitoring.']
  ],
  numbers: ['Palpable pulse sites: carotid about 60, femoral 70, radial 90, foot 100 mmHg systolic (Rockwood, rough guide only)', 'Blood issued: group O at once, group specific about 10 min, cross-matched about 45 min (McRae)', 'Shock: lost blood under 15% is grade I, over 40% is grade IV (McRae table 2.1)'],
  key: [
    ['Do the letters in order and fix each problem when you find it.', 'Rockwood ch. 14: the diagnosis is less important than removing what threatens life, and each letter buys time for the next.'],
    ['Every shocked trauma patient is bleeding until you prove otherwise.', 'Rockwood ch. 14: haemorrhage is the commonest cause of shock after trauma.'],
    ['A broken pelvis or femur that moves keeps bleeding. Stabilise it in the primary survey.', 'McRae ch. 2: movement stops the clot forming or knocks off one that has formed. A binder, traction or a splint is part of the primary survey.'],
    ['Handle the team like a pit crew: one leader, each person one job.', 'Rockwood ch. 14: a horizontal resuscitation with a named team leader works better than one doctor doing everything.']
  ],
  glance: [
    sequence('xABCDE in seven moves', 'x: stop bleeding you can see', 'A: airway with the neck held still', 'B: breathing, 100% oxygen', 'C: circulation, two cannulae, find the bleed', 'D: AVPU or GCS, limbs', 'E: expose, log roll, keep warm', 'Then the trauma CT or the trauma series'),
    cards('The six chest killers: ATOM FC', ['Siren', 'Airway obstruction', 'Open the airway first', 'warn'], ['Zap', 'Tension pneumothorax', 'Needle, then drain', 'warn'], ['Circle', 'Open pneumothorax', 'Penetrating chest wound: needle or drain', 'op'], ['Droplet', 'Massive haemothorax', 'Drain. Surgeon if 1500 mL or 500 mL an hour', 'warn'], ['Layers', 'Flail chest', 'Many rib fractures: may need intubation', 'op'], ['Heart', 'Cardiac tamponade', 'Fluid round the heart on FAST', 'warn']),
    dodont(['Fix each letter before the next', 'Reassess after every intervention', 'Re-examine if the patient gets worse: go back to A'], ['Wait for the X-ray before you act on a tension pneumothorax', 'Take the collar off for comfort', 'Send a bleeding patient to the scanner']),
    { k: 'flow', title: 'After the primary survey: where does the patient go?', steps: [
      { q: 'Did blood pressure and pulse improve after the fluid and blood?', branches: [
        { label: 'Yes (responder)', text: 'Stable enough for scans and a trauma CT', tone: 'ok' },
        { label: 'Briefly, then worse (transient)', text: 'Still bleeding. Emergency surgery', tone: 'warn' },
        { label: 'No (non-responder)', text: 'Straight to theatre for bleeding control', tone: 'warn' }
      ] }
    ] }
  ],
  mistakes: [
    ['Going to the scanner while the patient is still bleeding', 'The patient arrests in the scanner, with no one trained to resuscitate in that room.', 'Non-responders and transient responders go to theatre. Only responders go to the scanner (McRae ch. 2).'],
    ['Leaving a broken pelvis or femur unstabilised in the primary survey', 'Movement keeps the bleeding going and clot is lost.', 'Binder for the pelvis, traction splint for the femur, as part of C (McRae ch. 2).'],
    ['Blaming drink or head injury for an agitated, confused patient', 'Agitation is a sign of shock or low oxygen. The cause is missed.', 'Treat shock and hypoxia first and exclude them before you blame anything else (Rockwood ch. 14).']
  ],
  from: 'Rockwood and Green 10e ch. 14; McRae 4e ch. 2. ATLS is not in our sources, so wording follows these two books.',
  refs: ['rg10-ch14', 'mcrae4-c2'],
  verify: [
    'The ATLS manual is not among our sources. The order and content follow Rockwood and Green ch. 14 and McRae ch. 2, which both teach the ABCDE method. Newer ATLS editions put catastrophic external bleeding first (the “x” of xABCDE). Our two books put direct pressure and tourniquet under “C”. We show “x” first as a practice point and say so here.',
    'Doses and local protocols (drugs for intubation, blood product packs) are not given, because they vary by hospital. Follow your major haemorrhage protocol.',
    'The pulse-site pressures (carotid 60, femoral 70, radial 90, foot 100 mmHg) are a rough guide that Rockwood calls controversial.'
  ],
  parts: [
    { id: 'order', title: 'The order and why', refs: ['rg10-ch14', 'mcrae4-c2'], blocks: [
      p('Primary survey means a fast check for the things that kill in minutes, with a fix as you go. The team leader keeps the order. Everyone else has one job.'),
      quickFig('tr-haem-sources', 'The five places a trauma patient can bleed: chest, belly, retroperitoneum (pelvis), thighs, and the floor.', MC('2.1', '23')),
      how(
        ['x: stop bleeding you can see', 'Direct pressure first. A tourniquet on the limb if pressure fails. Remove the prehospital tourniquet only when you can control the bleeding another way.', 'Rockwood ch. 14: direct pressure is the easiest method, and a tourniquet in the field can be life-saving, but it is removed in hospital when direct control is possible.'],
        ['A: airway with the neck held', 'Talk to the patient. If they cannot talk, open the airway, suck, and use an airway adaptor. Hold the neck in line by hand, then fit a collar with blocks and tape.', 'McRae ch. 2: a patient who talks coherently has an open airway. Manual in-line stabilisation comes before the collar.'],
        ['B: breathing and oxygen', 'High-flow oxygen by mask with reservoir. Look, feel and listen for the six chest killers (ATOM FC). Request a chest X-ray.', 'McRae ch. 2.'],
        ['C: circulation and bleeding', 'Pulse, blood pressure, saturation. Two large cannulae and bloods. Look for the five places blood hides. Bind the pelvis, splint the femur.', 'McRae ch. 2 and Rockwood ch. 14.'],
        ['D: disability', 'AVPU and movement of all four limbs. Use GCS when you have time.', 'McRae ch. 2.'],
        ['E: exposure and warmth', 'Cut off clothes, log roll to see the back, then cover and warm the patient.', 'McRae ch. 2: cold impairs clotting and consumes oxygen.']
      ),
      pearl('Repeat the survey whenever the patient changes. If something goes wrong, go back to A.')
    ], more: [
      p('Rockwood ch. 14 describes two ways to run a resuscitation. In a vertical one a single clinician does everything alone. In a horizontal one many people work in parallel under a team leader, like a pit crew. When a task is done, that person steps back and leaves space for others. The horizontal method is the one that matches a real hospital.'),
      table('Who does what in a horizontal resuscitation', ['Role', 'Job'], [
        ['Team leader', 'Stands back, keeps the order, makes decisions, calls the disposition'],
        ['Airway', 'Neck hold, airway, oxygen, intubation if needed'],
        ['Circulation', 'Cannulae, bloods, fluids and blood, tourniquet or binder'],
        ['Exposure and scribe', 'Strip, cover, warm, record times and doses'],
        ['Orthopaedic doctor', 'Binder, traction splint, reduction of dislocations, limb examination during the secondary survey']
      ], 'Roles follow the description of the horizontal resuscitation in Rockwood ch. 14; the list of jobs is ours.'),
      p('The mnemonic ABCDE exists to give a simple routine in a stressful, chaotic room (Rockwood ch. 14). Death from airway obstruction comes quicker than from a pneumothorax, which comes quicker than from bleeding: that is why the order is fixed.')
    ] },
    { id: 'airway-breathing', title: 'A and B: airway, neck and chest', refs: ['rg10-ch14', 'mcrae4-c2'], blocks: [
      facts(
        ['A patient who talks clearly has an open airway and enough oxygen reaching the brain.', 'McRae ch. 2.'],
        ['Noisy or absent breath sounds mean a compromised airway. First open it with positioning, suction and an oropharyngeal airway.', 'McRae ch. 2.'],
        ['If simple measures fail, or the patient cannot protect the airway, an anaesthetist secures it with a cuffed tube.', 'McRae ch. 2: this normally needs a rapid-sequence induction.'],
        ['GCS 8 or less: intubate.', 'Rockwood ch. 14.'],
        ['Hold the neck in line by hand. Then fit a semi-rigid collar, blocks and tape.', 'McRae ch. 2.'],
        ['Treat every trauma patient as having a spine injury until proven otherwise.', 'Rockwood ch. 14.']
      ),
      table('The six chest killers: ATOM FC', ['Letter', 'Problem', 'First action'], [
        ['A', 'Airway obstruction', 'Open the airway, suction, adjunct, definitive airway'],
        ['T', 'Tension pneumothorax', 'Needle decompression, then chest drain (needle is temporary)'],
        ['O', 'Open pneumothorax', 'Penetrating neck or chest wound with absent breath sounds: needle decompression or drain'],
        ['M', 'Massive haemothorax', 'Chest drain. Thoracotomy if 1500 mL drains at once or 500 mL an hour continues (McRae). Rockwood is stricter: 1000 to 1500 mL at once, or 200 to 300 mL an hour'],
        ['F', 'Flail chest', 'Multiple rib fractures can stop good ventilation: may need intubation'],
        ['C', 'Cardiac tamponade', 'FAST view below the breastbone: fluid around the heart. Surgeon at once']
      ], 'ATOM FC and the drain figures are from McRae ch. 2. Rockwood ch. 14 gives the needle decompression and drain steps.'),
      fig('tr-chest-xr', 'AP chest radiograph in the resuscitation room. Check lung fields, mediastinum, ribs and the diaphragm.', MC('2.3', '25')),
      ifthen('Neck: when can it be cleared without imaging?', [
        ['Alert, sober, no neurological deficit, no posterior midline neck tenderness, no painful distracting injury', 'Clinical clearance is possible', 'Rockwood ch. 14, citing validated guidelines.'],
        ['Any of the above not true, and the patient is high-energy', 'CT of the neck', 'Rockwood ch. 14: CT is obtained in most high-energy patients who cannot be cleared clinically.']
      ])
    ], more: [
      fig('tr-cspine-xr', 'Cross-table lateral cervical spine radiograph. Count all seven vertebrae down to the top of T1. A lateral and an open-mouth view are often added. CT has largely replaced it.', MC('2.2', '24')),
      p('Rockwood ch. 14 notes that hypoxic or hypercarbic patients often look uncooperative or combative. Consider low oxygen before you call a patient difficult.')
    ] },
    { id: 'circulation', title: 'C: circulation and bleeding', refs: ['rg10-ch14', 'mcrae4-c2'], blocks: [
      p('Shock is not enough blood reaching the organs. After trauma it is bleeding until proven otherwise. Find the source and control it.'),
      table('Grades of blood loss in shock (70 kg adult)', ['', 'I', 'II', 'III', 'IV'], [
        ['Blood lost, mL', 'Up to 750', '750 to 1500', '1500 to 2000', '2000 or more'],
        ['Blood lost, %', 'Under 15', '15 to 30', '30 to 40', 'Over 40'],
        ['Pulse /min', 'Under 100', '100 to 120', '120 to 140', 'Over 140'],
        ['Blood pressure', 'Normal', 'Normal', 'Low', 'Low'],
        ['Pulse pressure', 'Normal or high', 'Low', 'Low', 'Low'],
        ['Breaths /min', '14 to 20', '20 to 30', '30 to 40', 'Over 35'],
        ['Urine mL/h', 'Over 30', '20 to 30', '5 to 15', 'Almost none'],
        ['Mind', 'Slightly anxious', 'Mildly anxious', 'Confused', 'Lethargic']
      ], MC('Table 2.1', '22')),
      warn('A fit young adult can hide 2 litres of blood loss before the pressure falls. These numbers are a guide, not a rule (McRae ch. 2).'),
      facts(
        ['Look in five places for blood: the chest, the belly, behind the belly (pelvis), the thighs, and on the floor.', 'McRae ch. 2, Fig. 2.1.'],
        ['A closed femoral shaft fracture can hide as much as 2 litres of blood.', 'McRae ch. 2.'],
        ['Bleeding into the pelvis is mostly from veins. Binder first.', 'Rockwood ch. 14: nearly 90% of pelvic bleeding is venous.'],
        ['In a shocked patient with fluid on FAST, go to theatre for the belly.', 'McRae ch. 2: free fluid on FAST with no response to resuscitation takes the patient to laparotomy.'],
        ['A pelvic binder is not a cure for everything. In a vertical shear injury put on skeletal traction before you squeeze the pelvis.', 'Rockwood ch. 14: a binder may further displace some patterns, and in vertical shear injuries traction comes first.']
      ),
      link('/topic/trauma-shock-resuscitation-guide', 'Shock, blood and the lethal triad', 'The next page: how much fluid, blood product ratios, and when to stop')
    ], more: [
      p('Rockwood ch. 14 describes the FAST scan: with the patient flat, look at the area below the breastbone for fluid around the heart, then the space between the liver and kidney (Morrison’s pouch), the spleen and kidney, and the area above the bladder. It must be done before a urinary catheter is passed. It does not look at the retroperitoneum, so a negative FAST does not clear the pelvis. E-FAST adds the front of the lungs for a pneumothorax.'),
      table('What each source of bleeding needs', ['Source', 'Clue', 'What to do'], [
        ['Chest', 'Absent breath sounds, drain blood', 'Drain. Thoracotomy for 1500 mL, or 500 mL an hour (McRae); Rockwood: 1000 to 1500 mL, or 200 to 300 mL an hour'],
        ['Belly', 'Peritonism, FAST fluid', 'Laparotomy if not responding'],
        ['Pelvis (retroperitoneum)', 'Pelvic fracture on X-ray', 'Binder, then CT or angiography per protocol'],
        ['Thigh', 'Swollen, deformed thigh', 'Traction splint, then surgery'],
        ['External', 'Blood on the floor or in dressings', 'Direct pressure, tourniquet']
      ], 'McRae ch. 2.')
    ] },
    { id: 'disability-exposure', title: 'D and E: brain, spine and exposure', refs: ['rg10-ch14', 'mcrae4-c2'], blocks: [
      facts(
        ['AVPU: Awake, responds to Voice, responds to Pain, Unresponsive.', 'McRae ch. 2: the first quick check.'],
        ['GCS is eye, verbal and motor, added together (3 to 15). 13 and over is mild, 9 to 12 moderate, 8 or less severe.', 'Rockwood ch. 14. The motor score is the best predictor of outcome.'],
        ['Write the parts, not only the total. A tube is marked T, swollen closed eyes C.', 'Rockwood ch. 14: E, V and M, then the sum.'],
        ['Agitation may be shock or low oxygen. Do not blame drink or head injury until they are excluded.', 'Rockwood ch. 14.']
      ),
      table('Glasgow Coma Scale', ['Eyes', 'Verbal', 'Motor'], [
        ['4 spontaneous', '5 orientated', '6 obeys commands'],
        ['3 to speech', '4 confused', '5 localises pain'],
        ['2 to pain', '3 inappropriate words', '4 withdraws from pain'],
        ['1 none', '2 incomprehensible sounds', '3 abnormal flexion'],
        ['', '1 none', '2 abnormal extension'],
        ['', '', '1 none']
      ], MC('Table 2.2', '24')),
      p('E is exposure. Remove all clothing and dressings and look at every square centimetre. A cold patient bleeds more, because clotting needs warmth. Cover with blankets and warm the patient. Collars and splints come off briefly for the exam and go back on (Rockwood ch. 14, McRae ch. 2).'),
      pearl('Log roll with the spine held in line to see the back. If a pelvic injury is suspected, do not log roll or spring the pelvis: a formed clot can be dislodged (McRae ch. 15).')
    ], more: [
      p('A full ASIA score waits for the secondary survey. In the primary survey only find the approximate level of a spinal injury (Rockwood ch. 14).')
    ] },
    { id: 'imaging', title: 'Imaging in the primary survey', refs: ['rg10-ch14', 'mcrae4-c2'], blocks: [
      p('Where a trauma CT is not at hand, the trauma series is three plain films. Order a limb film only when the examination points to one.'),
      table('Trauma imaging', ['When', 'What'], [
        ['Trauma CT available and patient stable', 'Contrast CT, vertex to proximal femur, within 30 minutes of arrival. Include legs if they are injured.'],
        ['No trauma CT', 'Trauma series: cross-table lateral neck (plus open-mouth view), AP chest, AP pelvis'],
        ['Hypotensive', 'Chest X-ray and FAST first, pelvis X-ray if the mechanism fits']
      ], 'McRae ch. 2; Rockwood ch. 14.'),
      fig('tr-pelvis-xr', 'AP pelvis radiograph in the trauma series. Check Shenton’s lines, the pubic rami, the symphysis and both sacroiliac joints.', MC('2.4', '25')),
      warn('Where there is any suspicion of a pelvic fracture, put on the pelvic binder as part of the primary survey, before the X-ray (McRae ch. 2).')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'rg10-ch14', 'mcrae4-c2'], blocks: [
      table('Handbook of Fractures against this page', ['Point', 'Handbook of Fractures', 'This page (McRae, Rockwood)'], [
        ['Order', 'ABCDE: airway, breathing, circulation, disability, exposure, with ATLS named as the framework (ATLS is not among our sources)', 'xABCDE; stop visible bleeding first'],
        ['Neck and airway', 'Treat as a cervical spine injury, but nobody should die for lack of an airway; gentle axial traction allows safe intubation', 'Airway with the neck held still'],
        ['Tension pneumothorax', 'Tracheal deviation, absent breath sounds, tympany, distended neck veins; large-bore needle in the second intercostal space, midclavicular line, then chest tube', 'Needle decompression now, drain after'],
        ['Intubate if', 'Loss or expected loss of airway control, aspiration risk in an unconscious patient, hyperventilation for raised intracranial pressure, facial trauma obstruction', 'GCS 8 or less: secure the airway'],
        ['Pulse and pressure rule of thumb', 'Radial pulse about 80 mm Hg, femoral 70, carotid 60 systolic', 'Carotid about 60, femoral 70, radial 90, foot 100 (Rockwood): the radial figure differs, 80 against 90'],
        ['Access', 'Two large-bore lines, antecubital or groin, away from injured limbs; intraosseous tibial infusion in children under 6', 'Two cannulae, find the bleed'],
        ['Disability', 'Consciousness, pupils, limb sensation and movement, rectal tone; GCS under 13, systolic under 90 or respiratory rate over 29 or under 10 goes to a trauma centre', 'AVPU or GCS; GCS 13 and over mild, 9 to 12 moderate, 8 or less severe'],
        ['Neck imaging', 'NEXUS: posterior midline tenderness, neurological deficit, painful distracting injury, altered alertness or intoxication means image; CT has replaced plain films', 'Neck clearance on the secondary survey page']
      ], KOVAL_CH(2, 'Multiple Trauma')),
      p('Both agree on sequence and on needle then drain. The pulse-pressure rule of thumb differs for the radial pulse (80 or 90 mm Hg); treat it as a rough guide only.')
    ] }
  ]
});
