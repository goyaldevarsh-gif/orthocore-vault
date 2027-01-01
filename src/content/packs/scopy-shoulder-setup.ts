import { cards, dodont, facts, fig, how, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

const DEL = (ch: number, authors: string, f: string, pg: string) => `Courtesy: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter ${ch} (${authors}), Fig. ${f}, p. ${pg}.`;
const D45 = (f: string, pg: string) => DEL(45, 'DeBerardino TM, Scordino L', f, pg);
const D52 = (f: string, pg: string) => DEL(52, 'Rudolph GH, Moen T, Garofalo R, Krishnan SG', f, pg);

/* ------------------------------------------------------------------ S14 */
export const scopyShoulderPositioning = pack({
  id: 'scopy-shoulder-positioning-guide', title: 'Shoulder Set-up: Positions, Traction and Pressure', place: 'scopyShoulderSetup', updated: '2026-12-23',
  summary: 'Lateral decubitus or beach chair for shoulder arthroscopy: how each is set up, arm position and traction, nerve and brain risks, and the fluid pressure rules',
  aliases: ['shoulder arthroscopy position', 'lateral decubitus shoulder', 'beach chair shoulder', 'shoulder traction', 'arm holder', 'shoulder pump pressure', 'neurapraxia shoulder arthroscopy', 'cerebral hypoperfusion', 'dinner chair position', 'shoulder arthroscopy indications'],
  badges: ['DeLee & Drez ch. 45, 52'],
  basis: 'DeLee & Drez ch. 45 (DeBerardino, Scordino) and ch. 52 (Rudolph et al.) · other set-up pages in this app',
  tagline: 'Two positions, both fine. Lateral pulls the joint open but needs traction. Beach chair is free and easy to open but watch the brain’s blood pressure. Pad every nerve.',
  stats: [
    ['20°', 'Back tilt of the body in the lateral position, so the glenoid faces the floor', 'info', 'DeLee ch. 45: the torso is tilted back about 20° to place the glenoid parallel to the floor.'],
    ['10–15 lb', 'Traction on the arm in the lateral position', 'info', 'DeLee ch. 45. The arm sits at about 70° of abduction and 20° of forward flexion.'],
    ['~10%', 'Nerve bruising (neurapraxia) reported with lateral traction. Most clear in 48 hours', 'warn', 'DeLee ch. 45: thought to come from traction on the brachial plexus.']
  ],
  look: [
    ['Which side, and is it marked? Is the head neutral and padded?', 'Standard checks. DeLee ch. 45 says neck flexion and headrest pressure are avoided in the beach chair.'],
    ['Pad the fibular neck in the lateral position', 'DeLee ch. 45: the peroneal nerve passes there.']
  ],
  act: [
    ['Choose by habit and by the case. DeLee says neither position wins for every operation.', 'DeLee ch. 45: the choice is surgeon preference.'],
    ['Beach chair: measure blood pressure on the other arm', 'DeLee ch. 45: this is how the sitting brain pressure is estimated. The page on positioning gives the limits.'],
    ['Never give a local anaesthetic infusion into the joint after surgery', 'DeLee ch. 45: linked with chondrolysis.']
  ],
  flags: [
    ['Traction too heavy or too long', 'DeLee ch. 45: nerve bruising with traction in the lateral position.'],
    ['Low blood pressure in a sitting patient', 'DeLee ch. 45: the brain can be short of blood with hypotensive anaesthesia.'],
    ['Heat probe used freely inside the joint', 'DeLee ch. 45: cartilage cells die from about 45°C. Heat on the capsule has been linked with chondrolysis.']
  ],
  numbers: ['Lateral: torso back 20°, arm 70° abduction, 20° forward flexion, 10–15 lb.', 'Arthroscope: 4 mm, usually 30°. Keep a 70° ready.', 'Burkhart and Lo: systolic 90–100 mm Hg, pump about 60 mm Hg.'],
  key: [
    ['The set-up page for all joints is the positioning page. This page only adds shoulder details from DeLee.', 'No repeat: see the positioning and fluid pages for the common rules.'],
    ['The arm position changes which space opens. Plan it for each step.', 'DeLee ch. 52: the compartments open or close as the arm moves.'],
    ['Pressure is a three-way balance: blood pressure, pump pressure and bleeding.', 'DeLee ch. 45, quoting Burkhart and Lo: keep the blood pressure low enough and the pump high enough, without turbulence.']
  ],
  glance: [
    cards('Two positions, side by side', ['Repeat', 'Lateral decubitus', 'Joint opens with traction. Glenoid parallel to floor. Risk: nerve bruising. Awkward to open.', 'info'], ['ArrowUp', 'Beach chair', 'No traction. Arm free. Easy to open. Risk: low brain blood pressure, neck nerve bruising.', 'info']),
    sequence('Shoulder set-up in order', 'Position and pad', 'Mark the bone landmarks', 'Prep and drape the whole arm', 'Set the pump and blood pressure', 'Posterior portal first'),
    dodont(['Pad bony points and the fibular neck', 'Keep the head neutral in the beach chair', 'Check the blood pressure at the right arm height'], ['Leave the belt under the blankets', 'Use traction without need', 'Infuse local anaesthetic into the joint afterwards'])
  ],
  mistakes: [
    ['Putting the belt under the blankets in the lateral position', 'You cannot see that it is tight and in place, so the patient can shift or be pressed.', 'Put the belt over the blankets so everyone can see it is in place (DeLee ch. 45).'],
    ['Treating the headrest and neck as safe in the beach chair', 'Pressure on the headrest and neck bending have caused nerve bruising in the neck skin nerves.', 'Pad the headrest and keep the neck straight (DeLee ch. 45).'],
    ['Leaving a pain pump running in the joint after surgery', 'Local anaesthetic given into the joint has been linked with cartilage loss (chondrolysis).', 'Do not infuse local anaesthetic into the joint (DeLee ch. 45).']
  ],
  from: 'DeBerardino TM, Scordino L, DeLee & Drez ch. 45; Rudolph GH et al., ch. 52.',
  refs: ['delee-4e-ch45', 'delee-4e-ch52'],
  verify: [
    'DeLee ch. 45 says the systolic blood pressure and the pump pressure are kept “within 49 mm Hg of each other”. This number is printed as in the chapter. Other pages in this app give limits as a share of the starting blood pressure (McDermott 2023) and a starting pump pressure (Higgins 2017). They are different rules from different sources, and we show them side by side.',
    'The 10% nerve bruising figure and the cadaver finding (45° of forward flexion with 0° or 90° of abduction gave the best view with the least strain on the brachial plexus) are quoted in DeLee ch. 45 from other studies that we have not opened.',
    'The lateral position is described by DeLee with a distal forearm holder and longitudinal traction. Other books use other holders. The traction weight in other chapters is on the positioning page.'
  ],
  parts: [
    { id: 'two', title: 'Lateral decubitus or beach chair', blocks: [
      quickFig('scopy-sh-dl45_1', 'A The right shoulder prepped in the lateral decubitus position with a distal forearm holder and traction. B The left shoulder prepped in the beach chair position.', D45('45-1', '489')),
      link('/topic/scopy-positioning-guide', 'Positioning: knee and shoulder', 'Beach chair table, blood pressure limits, anaesthesia, padding. Read this first'),
      table('The two positions in DeLee ch. 45', ['', 'Lateral decubitus', 'Beach chair'], [
        ['Body', 'Turned to the side. Torso tilted back about 20° so the glenoid is parallel to the floor. Axillary roll. Legs padded. Bean bag inflated. Belt over the blankets', 'Special table that bends to a semi-seated position. Head fixed. Padded face mask, side posts and a pillow under the knees. Heels padded'],
        ['Arm', 'About 70° abduction and 20° forward flexion. Arm in a distal forearm holder. 10 to 15 lb of traction on the arm', 'Arm is prepped free. An arm holder is optional. No traction'],
        ['Good for', 'The traction opens the joint', 'Easy change to an open operation. The whole arm is free for movement during surgery'],
        ['Risk', 'Nerve bruising (neurapraxia) about 10%, mostly gone in 48 hours', 'Headrest and neck bending can bruise the skin nerves of the neck. Low blood pressure can starve the brain']
      ], 'Source: DeLee & Drez ch. 45 (DeBerardino, Scordino).'),
      facts(
        ['In the lateral position the patient is intubated supine on the table with the bean bag already under them, then turned.', 'DeLee ch. 45.'],
        ['The bean bag is inflated after the patient is turned. The belt goes over the blankets so you can see it.', 'DeLee ch. 45.'],
        ['One cadaver study found 45° of forward flexion with the arm at 0° or at 90° of abduction gave the best view with the least strain on the brachial plexus.', 'DeLee ch. 45, quoted from another study.']
      ),
      remember(
        ['Lateral = Look Along the joint', 'The traction opens the joint. The cost is traction nerve bruising.'],
        ['Beach chair = Brain watch', 'Free arm, easy conversion. The cost is blood pressure to the brain.']
      )
    ] },
    { id: 'arm', title: 'Arm position and traction', blocks: [
      p('The arm is a retractor. Each position opens one space and closes another. Plan it before each step.'),
      table('Arm position and what opens', ['Working in', 'Arm position', 'Why'], [
        ['Glenohumeral joint', 'Slight abduction, slight forward flexion, about 30° of external rotation, in the plane of the scapula', 'Tension comes off the supraspinatus and the joint is easy to distract'],
        ['Same joint, cuff footprint', 'Abduct and turn the arm in', 'The cuff attachment is brought medially into the view'],
        ['Subacromial space, decompression', 'Arm adducted with traction', 'Pulls the head down and away from the acromion. But the deltoid space collapses, so the cuff is harder to see'],
        ['Subacromial space, seeing the cuff', 'Flex and abduct the arm', 'This relaxes the deltoid and opens the space']
      ], 'Source: DeLee & Drez ch. 52 (Rudolph et al.), set-up and arm positioning.'),
      pearl('Ch. 52 calls its beach chair variant the “dinner chair”: the patient is more upright and the acromion is brought parallel to the floor, with a sterile articulated arm holder.'),
      facts(
        ['Some surgeons feel the lateral position gives better view of the joint because of the traction.', 'DeLee ch. 45: this is an opinion in the chapter.'],
        ['In the beach chair, the arm is free and a holder is useful but not essential.', 'DeLee ch. 45.']
      )
    ] },
    { id: 'pressure', title: 'Blood pressure, pump and fluid', blocks: [
      link('/topic/scopy-fluid-guide', 'Fluid and pump pressure', 'The general rules, outflow and swelling'),
      table('Pressure rules in DeLee ch. 45', ['Item', 'What the chapter says'], [
        ['Blood pressure in the beach chair', 'Measure on the other arm. Keep the systolic blood pressure and the pump pressure within 49 mm Hg of each other (as printed)'],
        ['Burkhart and Lo: four factors for a clear view', 'Systolic blood pressure about 90 to 100 mm Hg. Pump about 60 mm Hg, with brief rises to 75 mm Hg for 10 to 15 minutes. A separate 8 mm inflow cannula. Keep turbulence low'],
        ['Turbulence', 'Fast flow past the scope tip makes bubbles and a poor view (Bernoulli effect). A finger on skin portals reduces leaks'],
        ['Epinephrine in the fluid', 'Some studies show a better view with no heart effects. Others suggest cartilage harm in the lab. The authors use the most dilute mix. Pump or gravity is a preference'],
        ['Heat', 'Use sparingly. Cartilage cells die from about 45°C. Heat on the capsule has been linked with chondrolysis']
      ], 'Source: DeLee & Drez ch. 45 (DeBerardino, Scordino), quoting Burkhart and Lo.'),
      warn('Low blood pressure in a sitting patient can starve the brain. DeLee ch. 45 reports ischaemic brain and spinal cord injury in sitting patients under hypotensive anaesthesia. Measure on the other arm and do not go lower than needed.'),
      facts(
        ['Outflow runs through the shaver suction in most set-ups, with the pump and gravity as choices.', 'DeLee ch. 45: pump or gravity is surgeon preference.'],
        ['The arthroscope is 4 mm, most often 30°. Have a 70° scope available.', 'DeLee ch. 45: each scope shows a different part of the joint.']
      )
    ] },
    { id: 'risk', title: 'Indications and risks', blocks: [
      table('Indications and risks (DeLee ch. 45)', ['Topic', 'What the chapter lists'], [
        ['Indications', 'Cuff repair and revision cuff repair, instability, labral repair or debridement, loose bodies, synovectomy or biopsy, washout of a septic shoulder, glenoid fracture repair, biceps tenodesis or tenotomy, subacromial decompression, distal clavicle excision'],
        ['Contraindications', 'Medical problems that stop elective surgery. Infection of the joint or of the skin over it, unless surgery is to clear the infection'],
        ['Bleeding and infection', 'Bleeding is minimal. Infection can be shallow or deep'],
        ['Blood clot', 'Deep vein thrombosis was 0.08% with shoulder arthroscopy, about one tenth of the risk after shoulder arthroplasty. No firm advice on preventive drugs. The authors give enteric coated aspirin 325 mg for 2 weeks'],
        ['Chondrolysis', 'Loss of cartilage on the head and glenoid. Pain and stiffness begin weeks to months later. X-ray: narrow joint space and cysts without spurs. Linked with heat, contrast and especially a local anaesthetic infusion into the joint. One review of 375 shoulder arthroscopies found 13%, all with an infusion']
      ], 'Source: DeLee & Drez ch. 45.'),
      link('/checklists/scopy-shoulder-survey', 'Shoulder survey checklist', 'Positions to look at, one by one')
    ] }
  ]
});

/* ------------------------------------------------------------------ S15 */
export const scopyShoulderDiagnostic = pack({
  id: 'scopy-shoulder-diagnostic-guide', title: 'Diagnostic Arthroscopy of the Glenohumeral Joint', place: 'scopyShoulderSetup', updated: '2026-12-23',
  summary: 'Posterior portal first, then a fixed order: cartilage, biceps and labrum, rotator interval, subscapularis, Bankart zone, cuff, bare area, pouch. With normal variants and monitor pictures',
  aliases: ['diagnostic shoulder arthroscopy', 'glenohumeral survey', 'sublabral foramen', 'Buford complex', 'bare area', 'posterior portal shoulder', 'anterior portal shoulder', 'rotator interval portal', 'portal landmarks shoulder', 'shoulder portals', 'shoulder survey order'],
  badges: ['DeLee & Drez ch. 45, 52'],
  basis: 'DeLee & Drez ch. 45 (DeBerardino, Scordino) and ch. 52 (Rudolph et al.) · Crimmins 2019 and AANA Shoulder ch. 2 and 3 on the portals page',
  tagline: 'Same order every time, even if you plan one repair. Biceps first as the landmark. Know the normal variants so you do not “repair” a foramen.',
  stats: [
    ['2 cm / 1–2 cm', 'Posterior portal: 2 cm below and 1–2 cm medial to the back corner of the acromion', 'info', 'DeLee ch. 45. Ch. 52’s “high posterior” portal is about 1 cm below and 1 cm medial.'],
    ['8 looks', 'Cartilage, biceps and labrum, interval, subscapularis, Bankart zone, cuff, bare area, pouch', 'op', 'Our summary of the order in DeLee ch. 45.'],
    ['Fluid drip', 'Synovial fluid dripping from the cannula shows you are in the joint', 'ok', 'DeLee ch. 45.']
  ],
  look: [
    ['Biceps follows from the labrum to its exit under the interval', 'DeLee ch. 45: the biceps is an early landmark.'],
    ['Pit-like vascular marks on the bare area are normal', 'DeLee ch. 45: a gap and pitting are normal at the posterior head.']
  ],
  act: [
    ['Do the same survey on every shoulder, whatever the plan', 'DeLee ch. 45: so no lesion is missed.'],
    ['Probe the labrum, and pull the biceps into the joint to look at the part that sits in the groove', 'DeLee ch. 45.'],
    ['Look again from the anterior portal for the back of the joint', 'DeLee ch. 45: the posterior anatomy can be seen better from the front.']
  ],
  flags: [
    ['Anterior portal through the wrong place, below or medial to the coracoid', 'DeLee ch. 45: it must be lateral to the coracoid, through the interval.'],
    ['Thick, tight superior glenohumeral ligament in the interval', 'DeLee ch. 45: seen with a frozen shoulder. A loose one goes with laxity.'],
    ['A cord-like middle ligament with a small foramen', 'DeLee ch. 45: this is a normal variant, often.']
  ],
  numbers: ['Anterior portal: lateral to the coracoid, outside-in, spinal needle first.', 'Lateral portal: below the acromion, 1–2 cm behind the anterolateral corner.', 'Chapter 45 Fig. 45-4: 1 posterior, 2 anterior, 3 anterolateral, 4 lateral.'],
  key: [
    ['The scope drives the survey. The probe tests it.', 'DeLee ch. 45: the probe is used on the labrum and biceps.'],
    ['Know the normal: foramen, cord-like ligament, bare area pitting.', 'DeLee ch. 45 describes each as normal.'],
    ['A survey in a fixed order is the best way not to miss a second lesion.', 'DeLee ch. 45.']
  ],
  glance: [
    sequence('Survey order', 'Orient: glenoid and head', 'Cartilage, both surfaces', 'Biceps and the labrum above', 'Rotator interval ligaments', 'Subscapularis edge', 'Front labrum and ligaments (Bankart zone)', 'Cuff edge, then the bare area behind', 'Axillary pouch, then back labrum'),
    cards('Normal, not disease', ['Link', 'Sublabral foramen', 'A hole under the front-upper labrum, often with a cord-like ligament', 'ok'], ['Droplet', 'Bare area pitting', 'Vascular pits at the posterior head', 'ok']),
    dodont(['Use the anterior portal to see the back of the joint', 'Place the spinal needle before the cannula'], ['Place the anterior portal below or medial to the coracoid', 'Skip the survey because the plan is clear'])
  ],
  mistakes: [
    ['Starting at the lesion and not surveying', 'A second lesion, such as a labral tear next to a cuff tear, is missed.', 'Do the same survey on every shoulder first (DeLee ch. 45).'],
    ['Repairing a normal foramen', 'A hole under the front-upper labrum with a cord-like ligament is a normal variant.', 'Check that the labrum is torn or loose and not just a foramen (DeLee ch. 45).'],
    ['Cutting the anterior portal low and medial', 'It lies close to the neurovascular structures near the coracoid.', 'Keep it lateral to the coracoid through the interval, outside-in with a needle (DeLee ch. 45).']
  ],
  from: 'DeBerardino TM, Scordino L, DeLee & Drez ch. 45; Rudolph GH et al., ch. 52.',
  refs: ['delee-4e-ch45', 'delee-4e-ch52'],
  verify: [
    'The distances for the portals are from DeLee ch. 45 (posterior portal 2 cm inferior and 1–2 cm medial) and ch. 52 (high posterior portal about 1 cm inferior and 1 cm medial). Other books give other numbers. The portal page shows those, and we do not pick one.',
    'The survey order is DeLee’s, put in steps. Other books start in another place. All surveys cover the same structures. The checklist on the survey page is a longer list of positions.',
    'Chapter 45 gives no numbers for how often a normal foramen or cord-like ligament is seen, so none are given here.'
  ],
  parts: [
    { id: 'portals', title: 'Portals and landmarks', blocks: [
      quickFig('scopy-sh-dl45_4', 'Left shoulder: portal sites on the skin. 1 posterior portal, made first. 2 anterior portal through the rotator interval. 3 anterolateral border of the acromion, for anchors in a leading-edge supraspinatus tear. 4 lateral portal for instruments and the subacromial view.', D45('45-4', '491')),
      link('/topic/scopy-portals-guide', 'Portals and the systematic survey', 'The 14 positions, knee portals, and the shoulder two-circle approach'),
      how(
        ['Mark the bone', 'Draw the clavicle, AC joint, anterior and posterior of the acromion and the coracoid. Mark the depth of bone too, because the trocar goes below the edge of the bone.', 'DeLee ch. 45. A soft triangle just medial to the acromion helps you find the place.'],
        ['Posterior portal', 'A deep cut with a scalpel, 2 cm below and 1 to 2 cm medial to the back corner of the acromion. The trocar goes up, forwards and medially toward the coracoid.', 'DeLee ch. 45: a soft give between the glenoid and the head can be felt.'],
        ['Is it in the joint?', 'Turn the arm. If the trocar moves with it, it is on the head, so aim a bit more medially. A pop through the capsule and a drip of fluid mean you are in.', 'DeLee ch. 45.'],
        ['Anterior portal', 'Outside-in. A spinal needle is seen through the scope, lateral to the coracoid and through the rotator interval. Cut the skin only, not deeper.', 'DeLee ch. 45: not below or medial to the coracoid, where the neurovascular structures lie.'],
        ['Extra portals by the case', 'Anterolateral for anchors in a leading-edge tear. A lateral portal for work in the subacromial space. More for instability work.', 'DeLee ch. 45.']
      ),
      warn('Make the anterior portal outside-in under vision with a needle. A portal made inside-out or too low and medial can come close to the vessels and nerves near the coracoid.')
    ] },
    { id: 'tour', title: 'The tour, in order', blocks: [
      fig('scopy-sh-dl45_5', 'A diagnostic shoulder scope from the posterior portal. A Initial view: glenoid on the left, humeral head on the right, labrum faintly seen around the edge. B Biceps at the upper right, its insertion into the superior labrum and glenoid. C Biceps followed from the middle-left portion as it exits the joint. The intact supraspinatus inserts at the articular margin of the head. D Intact inferior labrum and glenohumeral ligament at the bottom.', D45('45-5', '492')),
      table('What to look at, in order', ['Step', 'Look at', 'Notes'], [
        ['1 Orient', 'Glenoid and head', 'Keep the glenoid and head upright, as the patient sits in the beach chair. Check cartilage for wear or arthritis'],
        ['2 Biceps and upper labrum', 'Biceps insertion, its exit, the superior labrum', 'The biceps is an early landmark. Use a probe to test the labrum and to pull the biceps into the joint to see inflammation'],
        ['3 Rotator interval', 'The superior glenohumeral ligament between biceps and subscapularis', 'Thick in a frozen shoulder, loose with laxity'],
        ['4 Subscapularis', 'Upper edge, followed to the lesser tuberosity', 'Follow the edge laterally to its insertion on the lesser tuberosity'],
        ['5 Bankart zone', 'Front labrum and the anterior inferior glenohumeral ligament', 'Together they are the classic Bankart lesion in a front dislocation'],
        ['6 Cuff', 'Edge of the supraspinatus lateral to the biceps exit, then behind with the arm abducted and turned out', 'Vascular pitting at the bare area is normal'],
        ['7 Hill-Sachs, pouch', 'Back of the head, axillary pouch', 'Check for loose bodies'],
        ['8 Back', 'Back labrum and capsule', 'Pull the scope out slowly, or switch to the anterior portal for a better view']
      ], 'Source: DeLee & Drez ch. 45 (DeBerardino, Scordino).'),
      facts(
        ['A small hole between the front-upper labrum and the glenoid is a normal sublabral foramen, often with a cord-like middle glenohumeral ligament.', 'DeLee ch. 45.'],
        ['The back of the humeral head shows a gap and small vascular pits where the infraspinatus stops. This is the bare area and it is normal.', 'DeLee ch. 45.'],
        ['To see the back of the cuff, hold the scope just lateral to the biceps exit and abduct and turn the arm out.', 'DeLee ch. 45.']
      )
    ] },
    { id: 'lesions', title: 'What you will see: SLAP and Bankart', blocks: [
      fig('scopy-sh-dl45_6', 'A SLAP tear. A Fraying of the superior glenoid labrum. B The SLAP lesion being prepared for repair: separated from the glenoid, glenoid surface roughened to make a bed. C After repair with three anchors (not seen) and sutures round the superior labrum.', D45('45-6', '493')),
      fig('scopy-sh-dl45_7', 'A traumatic Bankart lesion: the inferior glenohumeral ligament and labrum complex separated from the inferior glenoid, with the glenoid prepared as a bed for anchors and sutures.', D45('45-7', '493')),
      p('These are the two lesions the survey is most likely to find. The repairs are on their own pages. The tests and MRI views that suggest them are on the exam and imaging pages.'),
      link('/topic/scopy-labrum-mri-guide', 'Labrum, SLAP, HAGL and pulley on MRI', 'What each lesion looks like before you scope'),
      link('/topic/scopy-biceps-slap-exam-guide', 'Biceps, SLAP and AC examination', 'Why the biceps is looked at first in the survey')
    ] }
  ]
});

/* ------------------------------------------------------------------ S16 */
export const scopySubacromial = pack({
  id: 'scopy-subacromial-guide', title: 'Subacromial Space: Entry, Bursa and Decompression', place: 'scopyShoulderSetup', updated: '2026-12-23',
  summary: 'How to enter the subacromial space, what to clear, what to look for on the cuff, and the steps of decompression from DeLee',
  aliases: ['subacromial space', 'bursectomy', 'subacromial decompression', 'acromioplasty', 'lateral portal', 'anterolateral portal', 'posterolateral portal', 'coracoacromial ligament', 'cuff bursal side', 'subacromial bursa', 'bursa view', 'footprint'],
  badges: ['DeLee & Drez ch. 45, 52'],
  basis: 'DeLee & Drez ch. 45 (DeBerardino, Scordino) and ch. 52 (Rudolph, Moen, Garofalo, Krishnan) · anatomy on the shoulder anatomy pages',
  tagline: 'Enter through the same posterior portal, slide under the acromion, clear the bursa, then see the cuff from above. Switch scope and instrument to check the decompression from two sides.',
  stats: [
    ['Same skin portal', 'The trocar re-enters the same posterior portal, aimed higher, under the acromion', 'info', 'DeLee ch. 45 and 52.'],
    ['2 portals', 'Ch. 52 uses an anterolateral and a posterolateral portal, not one single lateral “50-yard line” portal', 'info', 'DeLee ch. 52: more access to the anterior and posterior from the side.'],
    ['90° switch', 'Swap scope and burr portals to check the decompression from the other side', 'op', 'DeLee ch. 52: this gives a biplanar check.']
  ],
  look: [
    ['Bursal side of the cuff: fraying, redness or a tear', 'DeLee ch. 45: signs of impingement.'],
    ['Front of the acromion and the coracoacromial ligament', 'DeLee ch. 45: both are checked for impingement.']
  ],
  act: [
    ['Slide the trocar under the back of the acromion and across the space, then clear the bursa', 'DeLee ch. 52: the trocar can exit at the front through the anterior portal.'],
    ['To prove a partial tear is full thickness, pass a marker suture from the joint through the cuff', 'DeLee ch. 45: if it shows on the bursal side, the tear goes through.'],
    ['Put the lateral portal in with a spinal needle, parallel to the acromion', 'DeLee ch. 45 and ch. 52.']
  ],
  flags: [
    ['Arm adducted: the space collapses and the cuff is hard to see', 'DeLee ch. 52: flex and abduct to relax the deltoid.'],
    ['Adhesions of the back of the cuff to the deltoid or of the front to the coracoid', 'DeLee ch. 52: resect them with the shaver.'],
    ['Bleeding that clouds the view', 'DeLee ch. 45: the pressure and fluid pages show the fixes.']
  ],
  numbers: ['Lateral portal: just below the acromion edge, 1–2 cm behind the anterolateral corner.', 'Place a needle first and make the portal parallel to the acromion.', 'Ch. 52: arm adducted for decompression, flexed and abducted to see the cuff.'],
  key: [
    ['The subacromial view shows the bursal side of the cuff, the joint view shows the articular side.', 'DeLee ch. 45: a full survey uses both.'],
    ['Do the joint survey first, then the subacromial work.', 'DeLee ch. 45: a full examination uses the joint view and the bursal view.'],
    ['The cause of cuff disease is mixed: outlet and degeneration both play a part.', 'DeLee ch. 52: debated. Do not decompress by habit.']
  ],
  glance: [
    sequence('Entering and working', 'Joint survey first', 'Posterior portal again, trocar under the acromion', 'Out at the front through the anterior portal', 'Needle, then the lateral portal', 'Bursectomy', 'Look at the cuff from above', 'Decompress if needed, then check from the other portal'),
    cards('What the arm does', ['ArrowDown', 'Adduct + traction', 'Head pulled down. More room under the acromion. The deltoid space shrinks.', 'info'], ['ArrowUp', 'Flex + abduct', 'The deltoid relaxes. The cuff comes into view.', 'info']),
    dodont(['Place the lateral portal after a needle test', 'Remove adhesions to the deltoid and the coracoid', 'Check decompression from two sides'], ['Decompress without a reason', 'Work with the arm in the wrong position and fight the view'])
  ],
  mistakes: [
    ['Decompressing every cuff tear as a reflex', 'Cuff disease is a mix of outlet pressure and degeneration. Acromial shape may be a result as much as a cause.', 'Decide from the findings and the plan. DeLee ch. 52 calls this a debate that is still open.'],
    ['Trying to see the cuff with the arm adducted', 'The deltoid space collapses and the view closes.', 'Flex and abduct the arm so the deltoid relaxes (DeLee ch. 52).'],
    ['Cutting the lateral portal without a needle', 'The angle may not run parallel to the acromion and the instruments become hard to use.', 'Place a spinal needle first and judge the angle (DeLee ch. 45).']
  ],
  from: 'DeBerardino TM, Scordino L, DeLee & Drez ch. 45; Rudolph GH et al., ch. 52.',
  refs: ['delee-4e-ch45', 'delee-4e-ch52'],
  verify: [
    'Chapter 52 uses a “high posterior” portal and two lateral portals. These are the authors’ own choices. Chapter 45 uses one lateral portal. Both are shown. Other books place portals differently.',
    'Chapter 52 describes how its authors prepare the footprint for repair. This page keeps to entering the space. The repair details are on the cuff repair pages.',
    'Chapter 52 mentions that acromial shape may be a cause or a result of cuff disease. It cites studies we have not opened.'
  ],
  parts: [
    { id: 'enter', title: 'Entering the space', blocks: [
      quickFig('scopy-sh-dl52_19', 'Right shoulder marked with the authors’ preferred portals for cuff repair.', D52('52-19', '598')),
      how(
        ['Same posterior portal', 'After the joint work, take the scope out and use the same skin cut. Aim the trocar more upwards until it meets the acromion.', 'DeLee ch. 45 and 52.'],
        ['Feel the acromion', 'Use the other hand to feel the front of the acromion and push the trocar under it. Slide across the space.', 'DeLee ch. 45: this gives a good sign that you are in the bursa.'],
        ['Out at the front', 'In ch. 52, the trocar is pushed out at the anterior portal skin cut, just lateral to the coracoacromial ligament. A 5.5 mm cannula is slid over it from the front.', 'DeLee ch. 52.'],
        ['Lateral portal', 'Test with a spinal needle. Aim parallel to the acromion, centred between the acromion above and the head below.', 'DeLee ch. 45 and 52.'],
        ['Clear the bursa', 'Work medial to lateral. Resect adhesions of the back of the cuff to the deltoid and the front of the cuff to the coracoid.', 'DeLee ch. 45 and 52.']
      ),
      link('/topic/scopy-shoulder-anatomy-guide', 'Shoulder anatomy for the arthroscopist', 'The bursa, the arch and the nerves'),
      link('/topic/scopy-cuff-biceps-anatomy-guide', 'Rotator cuff and biceps anatomy', 'Footprint and interval')
    ] },
    { id: 'look', title: 'What to look for and the arm', blocks: [
      fig('scopy-sh-dl52_20', 'For cuff repair the arthroscope is in the posterolateral portal. The anterolateral portal is the working portal. Sutures are handled through the anterior and posterior portals.', D52('52-20', '598')),
      table('Findings and what they mean', ['Finding', 'Means', 'Source'], [
        ['Fraying or redness of the cuff on the bursal side', 'Signs of impingement or a partial bursal-sided tear', 'DeLee ch. 45'],
        ['Hooked front of the acromion or a tight coracoacromial ligament', 'Possible outlet impingement', 'DeLee ch. 45'],
        ['Partial articular-sided tear that you want to check', 'Pass a marker suture (the chapter names a Prolene) from the joint through the cuff. If the suture shows on the bursal side at the rent, the tear is full thickness', 'DeLee ch. 45'],
        ['Cuff tear not easy to see from above', 'Place a marker suture through a spinal needle from the joint side before you go up', 'DeLee ch. 52']
      ], 'Source: DeLee & Drez ch. 45 and ch. 52.'),
      facts(
        ['The viewing portal for repair is the posterolateral portal, placed between the middle and back thirds of the tear. The anterolateral portal is the working portal.', 'DeLee ch. 52: authors’ method for full-thickness repair.'],
        ['The anterior and back portals are used to manage sutures.', 'DeLee ch. 52.']
      ),
      link('/topic/scopy-shoulder-mri-read-guide', 'Shoulder MRI systematic read', 'To plan the space before you go in')
    ] },
    { id: 'sad', title: 'Decompression in steps', blocks: [
      pearl('This page keeps to what DeLee ch. 52 states for decompression. Open or mini-open comparisons in the athlete are in the chapter text. Results are shown there as varied, and we do not give a rate.'),
      how(
        ['Scope back, ablator then burr', 'The scope is in the posterior portal. A radiofrequency ablator, then a burr, are used from the anterolateral portal.', 'DeLee ch. 52. Use of the ablator follows the heat rule on the set-up page.'],
        ['Switch for a 90° view', 'Swap scope and burr portals. This gives a view from another plane to check that the decompression is adequate.', 'DeLee ch. 52: biplanar confirmation.'],
        ['Bursectomy', 'A shaver in the posterior portal. Remove adhesions. Find the tear from the bursal side.', 'DeLee ch. 52.']
      ),
      warn('Whether to decompress is a decision, not a habit. DeLee ch. 52 says the cause of cuff tears is probably a mix of outside pressure and degeneration. Think about the arm position and the plan before you pick up the burr.'),
      link('/topic/scopy-shoulder-stability-guide', 'How the shoulder stays stable and moves', 'Why cuff and scapula matter as well as the acromion')
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-shoulder-book'], blocks: [
      p('Chapter 23. Steps from AANA Shoulder ch. 23 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Shoulder, Ryu and Angelo eds, SLACK 2015).'),
      how([ 'A small stab incision is made approximately 3 cm medial to the inferomedial angle and a 30-degree arthroscope is inserted, taking care to remain as parallel to the chest wall as possible.', 'Care should be taken to maintain a fluid pump pressure of less than 50 mm Hg throughout the procedure to avoid excessive fluid extravasation into surrounding tissues. A spinal needle is inserted approximately 3 cm medial to the medial scapular border at a point just inferior to the level of the scapular spine, marking the location of the medial working portal. Once this portal is established, diagnostic arthroscopy is performed using both the 30- and 70-degree arthroscopes to accurately localize the superomedial scapular angle. Another spinal needle is inserted at the location of the superomedial angle for orientation during arthroscopy and to confirm adequate bony resection at the conclusion of the procedure (Figure 23-4).' ],[ 'Debridement and resection of the infraserratus bursa is then performed using an arthroscopic radiofrequency ablator or shaver (Figure 23-5).', 'Using the previously placed spinal needle for orientation, debridement is continued until the superomedial scapular angle is completely exposed. When necessary, access to the supraserratus bursa can be achieved by bluntly penetrating the laterally positioned serratus anterior muscle.10 At this point, dynamic examination is performed to identify the location and extent of osseous impingement between the superomedial scapular angle and the posterior thorax. If mechanical crepitus is still present and skeletal impingement is still visible following complete bursectomy, superomedial angle resection is then performed.' ],[ 'Although a triangular section of bone is typically removed approximately 2 cm superoinferiorly and 3 cm mediolaterally, it is important to mark the extent of the planned resection in every case using several spinal needles, depending on the degree and location of scapulothoracic impingement.', 'This method facilitates complete, accurate bony resection of the superomedial angle without increasing the risk to nearby vascular structures.20 Resection is typically performed using a high-speed arthroscopic burr until the deep surface of the supraspinatus muscle is identified. A rasp is typically used to smooth the edges of the resection. The operative extremity is again placed through a range of motion while directly visualizing the scapulothoracic space through both portals to confirm both adequate resection and the presence of a smooth articulating surface. The portal sites are closed using a standard technique, a simple sling is applied, and the patient is transferred to the post-anesthesia care unit. Because the scapulothoracic articulation is not surrounded by a joint capsule, some patients may experience significant swelling that can extend down the arm or around the torso within the immediate postoperative period; however, this side effect typically resolves over a period of days. Postoperative radiographs or CT scans may be obtained in some cases to evaluate the adequacy of superomedial angle resection (Figure 23-6).' ])
    ] }
  ]
});

