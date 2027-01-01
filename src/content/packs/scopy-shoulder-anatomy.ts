import { cards, dodont, facts, fig, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const DEL = (ch: number, authors: string, f: string, pg: string) => `Courtesy: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter ${ch} (${authors}), Fig. ${f}, p. ${pg}.`;
const D42 = (f: string, pg: string) => DEL(42, 'Mologne TS', f, pg);
const D43 = (f: string, pg: string) => DEL(43, 'Matzkin EG, Hampton DM, Gill TA', f, pg);

/* ------------------------------------------------------------------ S1 */
export const scopyShoulderAnatomy = pack({
  id: 'scopy-shoulder-anatomy-guide', title: 'Shoulder Anatomy for the Arthroscopist', place: 'scopyShoulderAnat', updated: '2026-12-23',
  summary: 'The four joints and two spaces of the shoulder, the glenoid, the acromion and coracoacromial arch, the bursa, the coracoid and the nerves you must not hurt',
  aliases: ['shoulder anatomy', 'glenoid', 'acromion', 'coracoacromial ligament', 'subacromial bursa', 'coracoid', 'suprascapular nerve', 'axillary nerve', 'musculocutaneous nerve', 'AC joint', 'clavicle', 'scapula', 'bare spot', 'glenoid version'],
  badges: ['DeLee & Drez ch. 42'],
  basis: 'DeLee & Drez ch. 42 (Mologne), Shoulder Anatomy and Biomechanics',
  tagline: 'The shoulder is a team of four joints, two spaces and 30 muscles. In the scope, learn the bony landmarks first: glenoid, acromion, coracoid. Then know where the nerves lie.',
  stats: [
    ['4 joints', 'Glenohumeral, acromioclavicular, sternoclavicular, scapulothoracic', 'info', 'DeLee ch. 42. The scapulothoracic “joint” is a gliding surface, not a true joint.'],
    ['5 cm', 'Axillary nerve below the lateral acromion (as little as 3 cm)', 'warn', 'DeLee ch. 42. The distance gets smaller when the arm is abducted.'],
    ['1.5 cm', 'Suprascapular nerve medial to the back of the glenoid rim', 'danger', 'DeLee ch. 42. Matters for posterior dissection and for screws across the glenoid.']
  ],
  look: [
    ['Glenoid: pear-shaped, wider below. Bare spot at the centre of the lower half.', 'DeLee ch. 42. The bare spot is the reference for measuring bone loss in front and below.'],
    ['Acromion shape and any anterior hook or spur.', 'DeLee ch. 42. Aggressive anterior hooks go with cuff tears.']
  ],
  act: [
    ['In the subacromial space, find the coracoacromial ligament first. It is your landmark.', 'DeLee ch. 42. It runs from the front-underside of the acromion to the coracoid.'],
    ['Keep deltoid splits short. Do not split the deltoid far below the acromion.', 'DeLee ch. 42. The axillary nerve lies about 5 cm down and nearer with the arm abducted.'],
    ['Stay on bone at the back of the glenoid when drilling or passing screws.', 'DeLee ch. 42. The suprascapular nerve is 1.5 cm medial to the posterior rim.']
  ],
  flags: [
    ['Cutting the coracoacromial ligament in a massive cuff tear can let the head escape forwards and upwards.', 'DeLee ch. 42.'],
    ['Pulling hard on the conjoined tendon risks the musculocutaneous nerve: it can enter the muscle only 17 mm from the coracoid tip.', 'DeLee ch. 42.'],
    ['Weak infraspinatus only: look at the spinoglenoid notch.', 'DeLee ch. 42. The nerve can be squeezed there, sometimes by a ligament.']
  ],
  numbers: ['Glenoid: 39 mm tall, about 29 mm wide in the lower half (DeLee ch. 42).', 'Glenoid tilt about 5° upward; retroversion 1–3° on average (range 14° anteversion to 12° retroversion).', 'Cuff comes closest to the acromion at 60–120° of elevation.'],
  key: [
    ['The glenoid is a small, shallow, pear-shaped dish. The labrum deepens it. Bone loss in the lower anterior part is the key problem in instability.', 'DeLee ch. 42.'],
    ['The coracoacromial arch (acromion, ligament and coracoid) is the roof over the cuff. The bursa lies under it.', 'DeLee ch. 42.'],
    ['Three nerves are at risk in surgery: suprascapular (behind), axillary (below), musculocutaneous (front, in the conjoined tendon).', 'DeLee ch. 42.']
  ],
  glance: [
    cards('Where the danger is', ['Zap', 'Suprascapular nerve', '1.5 cm medial to the posterior glenoid rim', 'danger'], ['Zap', 'Axillary nerve', '5 cm below the acromion', 'warn'], ['Zap', 'Musculocutaneous nerve', 'Near the coracoid tip', 'warn'], ['Anchor', 'Coracoid', 'Landmark and bone-block donor', 'info']),
    sequence('Landmarks in the scope, from bone to soft tissue', 'Glenoid and bare spot', 'Coracoid, in front', 'Acromion, above', 'Coracoacromial ligament', 'Bursa and cuff'),
    dodont(['Compare both sides before you judge a shape', 'Learn the notch and ligament by sight'], ['Split the deltoid far down', 'Drill blind behind the glenoid'])
  ],
  mistakes: [
    ['Calling a normal gap in front of the labrum a tear', 'A hole under the labrum at the front-top (sublabral foramen) is common, and a cord-like middle ligament with no front-top labrum (Buford complex) is a normal variant. Repairing it can stiffen the shoulder.', 'Probe it. A normal labrum is firmly attached and smooth at the edge. Look at the whole story, not just one gap.'],
    ['Splitting the deltoid too far down', 'The axillary nerve is about 5 cm below the lateral acromion, and closer when the arm is abducted. Split too far and it is cut or stretched.', 'Keep the split within 3–4 cm of the acromion and stay-suture the lower end.'],
    ['Forgetting the nerve behind the glenoid', 'The suprascapular nerve is only about 1.5 cm medial to the posterior glenoid rim, so a long screw or a blind drill can hit it.', 'Measure the depth, and keep drills and screws short and aimed away from the nerve.']
  ],
  from: 'Mologne TS, Shoulder Anatomy and Biomechanics. In: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter 42.',
  refs: ['delee-4e-ch42'],
  verify: [
    'This page uses one book chapter (DeLee ch. 42). The Buford complex and sublabral foramen are named in that chapter; the advice to leave them alone is our reading of why they are normal variants, not a quoted rule.',
    'The "3–4 cm" safe deltoid split is our simple rule built from the 5 cm average and 3 cm minimum in DeLee, which says the distance falls with abduction. It is not a published number.',
    'Glenoid version varies a lot between studies and imaging methods (14° of anteversion to 12° of retroversion); DeLee says plain axillary views overestimate retroversion and CT is better.'
  ],
  parts: [
    { id: 'joints', title: 'Joints, bones and spaces', blocks: [
      quickFig('scopy-sh-dl42_3', 'The roof and the strut of the shoulder seen from the front: acromioclavicular joint, coracoclavicular ligaments (conoid and trapezoid), coracoacromial ligament, and the transverse humeral ligament over the biceps.', D42('42-3', '438')),
      facts(
        ['The shoulder complex has four joints: glenohumeral (ball and socket), acromioclavicular (AC), sternoclavicular, and scapulothoracic (the scapula gliding on the ribs).', 'DeLee ch. 42.'],
        ['It also has two spaces: the glenohumeral joint space, and the subacromial space above the cuff.', 'DeLee ch. 42.'],
        ['More than 30 muscles act on it. Together they work like an orchestra: one weak player changes the whole sound.', 'DeLee ch. 42.'],
        ['Humeral head: cartilage 0.2–2.0 mm thick, thickest in the centre. Radius of about 24 mm. Neck angle 30–55° to the shaft. Retroversion 0–55°, average 30°.', 'DeLee ch. 42.'],
        ['The top of the head sits about 8 mm above the greater tuberosity.', 'DeLee ch. 42.']
      ),
      table('The glenoid in numbers', ['Feature', 'Value'], [
        ['Shape', 'Pear: narrower above, wider below'],
        ['Height', 'About 39 mm'],
        ['Width, lower half', 'About 29 mm'],
        ['Tilt', 'About 5° upward'],
        ['Version', '1–3° back on average; range 14° forward to 12° back'],
        ['Curve', 'Radius about 2.3 mm larger than the humeral head'],
        ['Cartilage', 'Thickest at the edge, thinnest in the centre (opposite of the head)'],
        ['Bare spot', 'Centre of the lower part: the reference for bone loss in the front and below']
      ], 'Source: DeLee & Drez ch. 42.'),
      pearl('Memory aid: the glenoid is a pear, a small plate on a big ball. Everything that makes the shoulder stable is soft tissue plus a thin rim of bone.')
    ], more: [
      fig('scopy-sh-dl42_4', 'The socket is angled slightly down and back, so there is little bone to hold the arm when it hangs at the side.', D42('42-4', '438')),
      facts(
        ['The glenoid tilt of about 5° upward helps stop the head slipping down when the arm hangs.', 'DeLee ch. 42, Fig. 42-4.'],
        ['The scapula lies about 30° forward of the coronal plane, between the 2nd and 7th ribs.', 'DeLee ch. 42.'],
        ['Superior angle variants may cause snapping scapula.', 'DeLee ch. 42.'],
        ['The clavicle is S-shaped and a strut that keeps the scapula in place. After a short malunion the scapula sits and moves differently.', 'DeLee ch. 42.']
      )
    ] },
    { id: 'arch', title: 'The roof: acromion, ligament, coracoid, bursa', blocks: [
      facts(
        ['The acromion is the outer and front end of the scapular spine. The coracoacromial ligament is attached to its front and underside.', 'DeLee ch. 42.'],
        ['A sharp hook or spur on the front of the acromion goes with rotator cuff tears. The ligament in these shoulders is shorter and thicker on its outer part.', 'DeLee ch. 42.'],
        ['The ligament also gives some upward stability. Taking it out in a massive cuff tear can allow the head to escape forwards and upwards.', 'DeLee ch. 42.'],
        ['The subacromial bursa lies at the front of the space, under the arch and the deltoid. It cushions the cuff when the arm is raised.', 'DeLee ch. 42.'],
        ['The bursa has many nerve endings and is a source of pain when inflamed.', 'DeLee ch. 42.'],
        ['The cuff comes closest to the underside of the acromion between 60° and 120° of elevation. That is where it can rub.', 'DeLee ch. 42.']
      ),
      table('The coracoid', ['Fact', 'Value'], [
        ['Tip to the anterior edge of the coracoclavicular ligament', '22–28 mm'],
        ['Width / thickness', 'About 15.9 mm / 10.4 mm'],
        ['What attaches', 'Short head of biceps and coracobrachialis (conjoined tendon), pectoralis minor, coracoacromial and coracoclavicular ligaments'],
        ['Use in surgery', 'Can be moved to the front of the glenoid as a bone block']
      ], 'Source: DeLee & Drez ch. 42.')
    ], more: [
      facts(
        ['The AC joint is a small joint with a disc. Its capsule and the two coracoclavicular ligaments (trapezoid and conoid) hold the clavicle to the coracoid.', 'DeLee ch. 42, Fig. 42-3.'],
        ['The AC joint capsule gives the main stability to front-to-back sliding. The coracoclavicular ligaments hold it up and down.', 'DeLee ch. 42.'],
        ['In some people the superior transverse scapular ligament, which is the roof of the suprascapular notch, is partly or fully bone.', 'DeLee ch. 42.']
      )
    ] },
    { id: 'nerves', title: 'Nerves you must not hurt', blocks: [
      table('Where the nerves lie', ['Nerve', 'Where', 'What it does', 'Danger'], [
        ['Suprascapular', 'Through the suprascapular notch (roof is the transverse ligament), then the spinoglenoid notch. About 1.5 cm medial to the back of the glenoid rim.', 'Supraspinatus and infraspinatus', 'Drills, screws and dissection behind the glenoid. Squeeze at the spinoglenoid notch causes isolated infraspinatus weakness.'],
        ['Axillary', 'Leaves the quadrilateral space and wraps around the lateral shoulder. About 5 cm below the lateral acromion (can be 3 cm). Nearer when the arm is abducted.', 'Deltoid and teres minor', 'Deltoid splits that go too far down; lower capsule work.'],
        ['Musculocutaneous', 'Pierces the coracobrachialis and short head of biceps, usually 5 cm below the coracoid, but a branch can be 17 mm from the tip.', 'Biceps, brachialis and coracobrachialis', 'Pulling hard on the conjoined tendon; coracoid cuts.']
      ], 'Source: DeLee & Drez ch. 42. “Medial” means towards the body midline.'),
      facts(
        ['The suprascapular nerve gives its branch to the supraspinatus within 1 cm of the notch.', 'DeLee ch. 42.'],
        ['A ligament over the spinoglenoid notch is present in 14–61% of people.', 'DeLee ch. 42.'],
        ['The quadrilateral space is bounded by teres minor above, teres major below, long head of triceps inside and humeral shaft outside. The posterior circumflex artery passes through it with the axillary nerve.', 'DeLee ch. 42.']
      ),
      warn('Know where the nerve lies before you pick up a drill or a retractor. Nerve injury is not seen on the monitor.'),
      link('/topic/scopy-shoulder-stability-guide', 'How the shoulder stays stable and moves'),
      link('/topic/scopy-subacromial-guide', 'Subacromial space: entry, bursa, decompression', 'The bursa and arch as seen at arthroscopy'),
      link('/topic/scopy-subscapularis-guide', 'Subscapularis tears: find, classify, repair', 'The front of the cuff on the monitor'),
      link('/topic/scopy-slap-guide', 'SLAP lesions: repair or tenodesis', 'Types, decision and repair'),
      link('/topic/scopy-biceps-guide', 'Biceps tenotomy and tenodesis', 'When to cut, when to fix, and how')
    ] }
  ]
});

/* ------------------------------------------------------------------ S2 */
export const scopyCuffBicepsAnatomy = pack({
  id: 'scopy-cuff-biceps-anatomy-guide', title: 'Rotator Cuff and Biceps Anatomy', place: 'scopyShoulderAnat', updated: '2026-12-23',
  summary: 'The four cuff muscles, the footprint, the rotator interval, the biceps tendon, its pulley and anchor, and why the cuff tears where it does',
  aliases: ['rotator cuff anatomy', 'supraspinatus', 'infraspinatus', 'teres minor', 'subscapularis', 'footprint', 'rotator interval', 'biceps pulley', 'long head of biceps', 'biceps anchor', 'superior labrum', 'critical zone', 'bicipital groove', 'transverse humeral ligament', 'coracohumeral ligament', 'rotator cable'],
  badges: ['DeLee & Drez ch. 42'],
  basis: 'DeLee & Drez ch. 42 (Mologne), Shoulder Anatomy and Biomechanics',
  tagline: 'SITS: Supraspinatus, Infraspinatus, Teres minor, Subscapularis. Three go behind, one in front. The biceps tendon runs through the middle of the joint and out through the rotator interval.',
  stats: [
    ['14.7 mm', 'Width of the supraspinatus footprint on the humerus', 'info', 'DeLee ch. 42. The tendon inserts less than 1 mm from the joint surface.'],
    ['6.24 cm²', 'Area of the whole cuff footprint on the greater tuberosity', 'info', 'DeLee ch. 42.'],
    ['70%', 'Of external rotation strength is infraspinatus', 'ok', 'DeLee ch. 42, quoting Gerber 2007.']
  ],
  look: [
    ['Footprint: is bone bare at the greater tuberosity next to the cartilage edge?', 'DeLee ch. 42. The tendon inserts within 1 mm of the cartilage, so bare bone there means a tear.'],
    ['Biceps in the groove: is it sitting, or has it slipped medially with the pulley torn?', 'DeLee ch. 42. The pulley holds the tendon in the groove.']
  ],
  act: [
    ['Inspect both sides of the cuff: the joint side and the bursal side.', 'DeLee ch. 42. Partial tears are commoner on the joint side.'],
    ['Pull the biceps tendon into the joint with a probe to see the part that lies in the groove.', 'DeLee ch. 42. A part of the tendon hides in the groove.'],
    ['Know what you are cutting in the rotator interval.', 'DeLee ch. 42. The coracohumeral and superior glenohumeral ligaments lie there.']
  ],
  flags: [
    ['Weakness in external rotation with the arm up: teres minor and infraspinatus.', 'DeLee ch. 42.'],
    ['Subscapularis tears are easily missed. Look for the biceps tendon sliding out.', 'DeLee ch. 42. The subscapularis forms part of the pulley.'],
    ['Narrow gap between the lesser tuberosity and coracoid: subcoracoid impingement can tear the subscapularis.', 'DeLee ch. 42.']
  ],
  numbers: ['Supraspinatus gives 50% of scapular-plane abduction power; losing supraspinatus plus infraspinatus loses 75%.', 'Infraspinatus gives about 45% of abduction strength.', 'Subscapularis insertion: upper 60% is 2.5 cm wide on average.'],
  key: [
    ['Cuff tendons weave together into one broad insertion. The supraspinatus is the front-top part, the infraspinatus the back, teres minor the back-bottom, subscapularis the front.', 'DeLee ch. 42.'],
    ['The cuff keeps the ball centred in the socket and presses it down. That is its main job, more than moving the arm.', 'DeLee ch. 42.'],
    ['The biceps tendon begins on the superior labrum and the supraglenoid tubercle, and leaves the joint through the rotator interval.', 'DeLee ch. 42.']
  ],
  glance: [
    cards('Cuff at a glance', ['Anchor', 'Supraspinatus', 'Lifts the arm, top of the footprint. Suprascapular nerve.', 'info'], ['Anchor', 'Infraspinatus', 'Turns the arm out. 70% of external rotation. Suprascapular nerve.', 'info'], ['Anchor', 'Teres minor', 'Turns out, mainly high up. Axillary nerve.', 'info'], ['Anchor', 'Subscapularis', 'Turns in and holds the front. Upper and lower subscapular nerves.', 'info']),
    sequence('Biceps from top to bottom', 'Starts on the superior labrum', 'Passes through the joint', 'Leaves through the rotator interval', 'Held by the pulley', 'Runs in the bicipital groove'),
    dodont(['Check the biceps whenever you see a cuff tear', 'Look at both sides of the tendon'], ['Cut the rotator interval without a reason', 'Treat a groove tendon as normal without probing'])
  ],
  mistakes: [
    ['Looking only at the joint side of the cuff', 'Bursal-sided tears are invisible from inside the joint, and the tendon can look intact from the joint while torn on top.', 'Look from the joint and from the subacromial space. Probe the footprint.'],
    ['Missing the subscapularis', 'It lies at the very front, partly under the coracoid, and its top edge is easy to miss. A torn upper part lets the biceps slip out.', 'Look at the lesser tuberosity insertion and the biceps pulley, and put the camera in a lateral or anterior position if needed.'],
    ['Assuming supraspinatus does all the lifting', 'Loss of supraspinatus plus infraspinatus loses 75% of abduction strength. The supraspinatus alone is 50%.', 'Test all cuff muscles one by one and repair the whole tear pattern.']
  ],
  from: 'Mologne TS, Shoulder Anatomy and Biomechanics. In: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter 42.',
  refs: ['delee-4e-ch42'],
  verify: [
    'One book chapter. The percentages (50% and 75% of abduction, 70% of external rotation, 45% of abduction for the infraspinatus) are quoted by DeLee from other studies we did not open.',
    'DeLee states that the supraspinatus does not seem to push the head down by itself in laboratory studies; the subscapularis and the external rotators do. Other authors may say otherwise.',
    'The second row of the "rotator cable" is mentioned only in passing in DeLee; we do not describe it further.',
    'The advice to look from both sides and to probe the footprint is standard arthroscopy practice; DeLee gives the anatomy reason (bursal-sided tears are avascular, joint-sided tears more common) but not this exact instruction.'
  ],
  parts: [
    { id: 'cuff', title: 'The four cuff muscles', blocks: [
      quickFig('scopy-sh-dl42_8', 'The cuff: left, the anterior view shows the subscapularis; right, the back view shows the infraspinatus and teres minor; the supraspinatus lies in its fossa above the spine.', D42('42-8', '442')),
      table('Cuff muscles', ['Muscle', 'From', 'To', 'Action', 'Nerve'], [
        ['Supraspinatus', 'Supraspinatus fossa', 'Top of greater tuberosity', 'Abduction (50% in scapular plane)', 'Suprascapular'],
        ['Infraspinatus', 'Infraspinatus fossa', 'Back of greater tuberosity', 'External rotation (70%), also 45% of abduction; works best at low elevation', 'Suprascapular (via spinoglenoid notch)'],
        ['Teres minor', 'Back of scapula', 'Lower back tubercle of greater tuberosity', 'External rotation, mainly at high elevation', 'Axillary'],
        ['Subscapularis', 'Front surface of scapula', 'Lesser tuberosity', 'Internal rotation, holds the front from 0–45° of abduction', 'Upper and lower subscapular']
      ], 'Source: DeLee & Drez ch. 42.'),
      pearl('Memory aid: SITS. For nerves: both big back muscles (supra and infra) use the suprascapular nerve. Teres minor uses the axillary nerve.')
    ], more: [
      facts(
        ['The supraspinatus passes under the coracoacromial arch. The whole cuff footprint on the greater tuberosity is about 6.24 cm².', 'DeLee ch. 42.'],
        ['Tendon fibres are in layers: one parallel and tight, one oblique and loose, and capsule layers.', 'DeLee ch. 42.'],
        ['The supraspinatus tendon has a poor blood supply near its insertion. In bursal-sided tears the tissue was found to be avascular.', 'DeLee ch. 42.'],
        ['The joint side of the tendon takes more tension, which may explain why partial tears are commoner on the joint side.', 'DeLee ch. 42.'],
        ['The subscapularis passes under the coracoid. A narrow space between the lesser tuberosity and the coracoid may lead to a subscapularis tear.', 'DeLee ch. 42.'],
        ['A balanced pull between the subscapularis in front and the infraspinatus and teres minor behind allows nearly normal lifting even with a supraspinatus tear.', 'DeLee ch. 42.']
      )
    ] },
    { id: 'biceps', title: 'The biceps tendon, anchor and pulley', blocks: [
      facts(
        ['The long head of biceps starts from the superior labrum and the supraglenoid tubercle.', 'DeLee ch. 42.'],
        ['Variants: it may start as two heads, start outside the joint, or start from the rotator cable.', 'DeLee ch. 42.'],
        ['It runs through the joint, leaves through the rotator interval, and goes down the bicipital groove between the two tuberosities.', 'DeLee ch. 42.'],
        ['In the first part of the groove it is held by the biceps pulley: fibres of the superior glenohumeral ligament, the coracohumeral ligament and the lowest fibres of the subscapularis. The transverse humeral ligament roofs the groove further down.', 'DeLee ch. 42, Fig. 42-3.'],
        ['The tendon helps keep the shoulder stable. Loading it reduces front-back and up-down sliding and adds resistance to rotation.', 'DeLee ch. 42.']
      ),
      table('The rotator interval', ['Part', 'What lies there'], [
        ['Shape', 'A triangle: subscapularis below, supraspinatus above, glenoid inside'],
        ['Contents', 'Coracohumeral ligament, superior glenohumeral ligament, capsule and the biceps tendon as it leaves the joint'],
        ['Capsule', 'Thin: can be as thin as 0.06 mm. Defects are found in up to 75% of specimens'],
        ['Linked problems', 'Instability, adhesive capsulitis, isolated defects and tears']
      ], 'Source: DeLee & Drez ch. 42.'),
      warn('A torn pulley lets the biceps slip out of the groove. Look for it whenever the subscapularis or supraspinatus is torn.')
    ], more: [
      fig('scopy-sh-dl42_6', 'Side view of the socket: labrum, the three glenohumeral ligaments (superior, middle, anterior band of the inferior), and the biceps tendon entering the rotator interval.', D42('42-6', '440')),
      facts(
        ['The superior glenohumeral ligament starts at the anterosuperior labrum, runs next to the biceps, and ends on the lesser tuberosity.', 'DeLee ch. 42.'],
        ['Cutting the coracohumeral ligament in specimens increased lower and back sliding. Closing the interval was not shown to add back or lower stability in a cadaver study.', 'DeLee ch. 42.']
      ),
      link('/topic/scopy-shoulder-stability-guide', 'How the shoulder stays stable and moves')
    ] }
  ]
});

/* ------------------------------------------------------------------ S3 */
export const scopyShoulderStability = pack({
  id: 'scopy-shoulder-stability-guide', title: 'How the Shoulder Stays Stable and Moves', place: 'scopyShoulderAnat', updated: '2026-12-23',
  summary: 'Static and dynamic stabilisers, the labrum and the three ligaments, scapulohumeral rhythm, the scapula, and the rules for movement',
  aliases: ['shoulder stability', 'static stabilisers', 'dynamic stabilisers', 'labrum', 'glenohumeral ligaments', 'inferior glenohumeral ligament', 'middle glenohumeral ligament', 'superior glenohumeral ligament', 'capsule', 'negative pressure', 'concavity compression', 'scapulohumeral rhythm', 'scapulothoracic', 'serratus anterior', 'kinetic chain', 'Buford complex', 'range of motion'],
  badges: ['DeLee & Drez ch. 42'],
  basis: 'DeLee & Drez ch. 42 (Mologne), Shoulder Anatomy and Biomechanics',
  tagline: 'The shoulder trades stability for movement. Bone holds little. The labrum, ligaments and capsule hold when the arm is out, the cuff holds when it moves.',
  stats: [
    ['+50%', 'Labrum deepens the glenoid by about half', 'ok', 'DeLee ch. 42. It also acts as a bumper and increases the contact area.'],
    ['8–14 mm', 'Normal translation with manual testing in all three directions', 'info', 'DeLee ch. 42. This is why a looser shoulder is not automatically unstable.'],
    ['Up to 36%', 'Middle glenohumeral ligament is absent', 'warn', 'DeLee ch. 42. It is the most variable ligament.']
  ],
  look: [
    ['Anteroinferior labrum: well attached and part of the cartilage, or detached?', 'DeLee ch. 42. The lower front labrum is firmly attached in normal shoulders.'],
    ['Cord-like middle ligament with no front-top labrum (Buford complex)?', 'DeLee ch. 42. A normal variant; do not repair it.']
  ],
  act: [
    ['Name the restraint that matters at each arm position: subscapularis at the side, middle ligament at 45°, inferior ligament at 90°.', 'DeLee ch. 42 (Turkel 1981).'],
    ['Compare both shoulders before you call a shoulder loose.', 'DeLee ch. 42.'],
    ['Watch the scapula as well as the ball. Scapular dyskinesis goes with instability and impingement.', 'DeLee ch. 42.']
  ],
  flags: [
    ['A hole in the capsule destroys the vacuum and reduces stability.', 'DeLee ch. 42.'],
    ['A sulcus sign that stays in external rotation points to a rotator interval problem.', 'DeLee ch. 43.'],
    ['Posterior capsule tightness in throwers turns the head back and up.', 'DeLee ch. 42.']
  ],
  numbers: ['Taking out the anteroinferior labrum reduces contact area by up to 15%.', 'Capsule 1.3–4.5 mm thick; thickest in front and below.', 'Biggest scapular rotation between 80° and 140° of abduction.'],
  key: [
    ['Stability has three layers: the joint itself (suction, fit), static restraints (labrum, ligaments, capsule), and dynamic restraints (cuff and biceps).', 'DeLee ch. 42.'],
    ['Inferior glenohumeral ligament is the main brake when the arm is raised to the side.', 'DeLee ch. 42 (O’Brien 1995).'],
    ['The shoulder moves as a team: scapula, clavicle and ball all move together.', 'DeLee ch. 42.']
  ],
  glance: [
    cards('Three layers of stability', ['Lock', 'Joint fit', 'Suction and a deep socket', 'info'], ['Link', 'Static', 'Labrum, ligaments, capsule', 'ok'], ['Activity', 'Dynamic', 'Cuff, biceps and scapular muscles', 'warn']),
    sequence('Which brake when (arm out to the side)', 'Arm at the side: subscapularis', 'About 45° out: middle ligament', 'Near 90° out: inferior ligament complex'),
    dodont(['Protect the labrum rim and its attachment', 'Rehab the scapula as well as the cuff'], ['Tighten a loose shoulder without checking why', 'Repair a normal variant'])
  ],
  mistakes: [
    ['Treating all looseness as instability', 'Normal shoulders translate 8–14 mm, and under anaesthesia many slip over the glenoid rim. Looseness is not a symptom.', 'Match the exam to symptoms and the story. Instability is a shoulder that gives way and hurts.'],
    ['Forgetting the capsule is a vacuum seal', 'A hole in the capsule destroys the suction that helps stability.', 'Close portal and capsular openings after surgery where the technique asks for it, and avoid large capsule cuts.'],
    ['Ignoring the scapula', 'Scapula position changes the socket direction. Dyskinesis is common with instability and cuff disease.', 'Watch the scapula as the arm goes up and fix it in rehab.']
  ],
  from: 'Mologne TS, Shoulder Anatomy and Biomechanics. In: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter 42; Matzkin EG et al., ch. 43.',
  refs: ['delee-4e-ch42', 'delee-4e-ch43'],
  verify: [
    'One book chapter. The numbers are quoted from many studies in cadavers that we did not open.',
    'DeLee reports that the superior ligament, the coracohumeral ligament and the inferior ligament have each been called "most important" for lower stability by different studies. We show the debate rather than pick one.',
    'We did not use the Shoulderology (Itoi 2023) stability chapter on this page. A later update will add its why-reasons.',
    'The "close portal openings" advice in the mistakes box is our reading of the vacuum fact, not a published rule.'
  ],
  parts: [
    { id: 'layers', title: 'Three layers of stability', blocks: [
      quickFig('scopy-sh-dl42_6', 'Side view of the socket: the labrum, the three glenohumeral ligaments and the biceps tendon.', D42('42-6', '440')),
      facts(
        ['Joint fit: the socket is shallow, but the negative pressure (a vacuum) inside the joint and the wet surfaces holding together (adhesion-cohesion) add stability.', 'DeLee ch. 42.'],
        ['Concavity-compression: the cuff presses the ball into the dish. This is the main dynamic stabiliser.', 'DeLee ch. 42.'],
        ['Static: labrum, three glenohumeral ligaments, capsule.', 'DeLee ch. 42.'],
        ['Dynamic: cuff, biceps and the scapular muscles.', 'DeLee ch. 42.'],
        ['Under anaesthesia, the head subluxes over the glenoid rim in 81.6% in front and 57.5% behind. This is normal looseness.', 'DeLee ch. 42.']
      ),
      table('The three glenohumeral ligaments', ['Ligament', 'What it does'], [
        ['Superior (SGHL)', 'Starts at the front-top labrum next to the biceps and ends at the lesser tuberosity. Part of the biceps pulley. Help with lower stability with the arm at the side.'],
        ['Middle (MGHL)', 'Most variable. Absent in up to 36%. Important for front stability at 45° of abduction.'],
        ['Inferior (IGHL)', 'A hammock with a front band, a back band and a pouch between. Main stabiliser when the arm is out to the side (about 90°). The front band tightens in external rotation.']
      ], 'Source: DeLee & Drez ch. 42; Turkel 1981 and O’Brien 1995 quoted there.'),
      pearl('Memory aid: S = side (subscapularis), M = middle (45°), I = high up (90°). Low arm, middle ligament, high arm, inferior ligament.')
    ], more: [
      facts(
        ['The labrum is a wedge of fibrocartilage. It deepens the socket by about 50%, makes a bumper, and is the anchor for the ligaments and capsule.', 'DeLee ch. 42.'],
        ['Taking away the front-lower labrum reduces the contact area by up to 15%.', 'DeLee ch. 42.'],
        ['Lower labrum is firmly fixed to the bone and looks like a continuation of cartilage. Top and front-top labrum are looser and may look like a meniscus. A sublabral hole there is common.', 'DeLee ch. 42.'],
        ['The biceps starts from the top of the labrum.', 'DeLee ch. 42.'],
        ['Capsule: 1.3–4.5 mm thick. Thickest in the front-lower part (front band of the IGHL). Thinnest in the rotator interval and behind.', 'DeLee ch. 42.'],
        ['Receptor nerve endings (Ruffini and Pacinian) lie in the ligaments and tell the muscles to protect the shoulder.', 'DeLee ch. 42.'],
        ['A tight posterior capsule in throwers loses internal rotation and pushes the head back and up when the arm is cocked.', 'DeLee ch. 42.']
      )
    ] },
    { id: 'motion', title: 'How the shoulder moves', blocks: [
      table('The joints in movement', ['Part', 'Rule'], [
        ['Glenohumeral', 'Six degrees of freedom. The most mobile joint in the body.'],
        ['Scapula', 'Rotates up, tilts back and moves around the chest. Largest rotation between 80° and 140° of arm abduction.'],
        ['Clavicle', 'Most movement is at the sternoclavicular joint: up to 15° elevation, 30° retraction and 30° rotation with active elevation.'],
        ['Humerus in elevation', 'Turns out as it goes up (in front of the scapular plane). Needs internal rotation from full elevation behind the scapular plane.'],
        ['Serratus anterior and trapezius', 'Most active in elevation. They rotate the scapula upward.']
      ], 'Source: DeLee & Drez ch. 42.'),
      facts(
        ['Normal motion needs the scapula to move with the arm. A tight capsule that stops rotation limits lifting.', 'DeLee ch. 42.'],
        ['The scapula links the legs and trunk to the arm: the kinetic chain. Energy moves from the legs and trunk through the scapula to the hand in throwing.', 'DeLee ch. 42 (Kibler 1998).'],
        ['Scapular dyskinesis is common with instability and impingement. Causes include weak scapular muscles, poor posture, and joint stiffness.', 'DeLee ch. 42.']
      ),
      link('/topic/scopy-dyskinesis-guide', 'Scapular dyskinesis and the overhead athlete'),
      link('/topic/scopy-shoulder-anatomy-guide', 'Shoulder anatomy for the arthroscopist')
    ], more: [
      table('Muscles of the scapula', ['Muscle', 'Job', 'Nerve'], [
        ['Serratus anterior', 'Holds the blade on the chest; protracts and rotates up', 'Long thoracic (C5–C7)'],
        ['Trapezius', 'Upper and lower rotate up; middle retracts', 'Spinal accessory (and C3–C4)'],
        ['Rhomboids', 'Hold and retract the blade', 'Dorsal scapular (C5)'],
        ['Levator scapulae', 'Elevates the inner corner of the blade', 'C3–C4'],
        ['Pectoralis minor', 'Pulls the blade down and forward', 'Medial pectoral']
      ], 'Source: DeLee & Drez ch. 42.')
    ] }
  ]
});

/* ------------------------------------------------------------------ S4 */
export const scopyShoulderPain = pack({
  id: 'scopy-shoulder-pain-guide', title: 'Approach to Shoulder Pain', place: 'scopyShoulderAssess', updated: '2026-12-23',
  summary: 'History by age and pain pattern, the five common sports diagnoses, inspection, range of motion, nerve problems and neck versus shoulder',
  aliases: ['shoulder pain approach', 'shoulder history', 'OPQRST', 'TUBS', 'AMBRI', 'neck vs shoulder', 'cervical radiculopathy', 'shoulder atrophy', 'scapular winging', 'night pain', 'shoulder range of motion'],
  badges: ['DeLee & Drez ch. 43'],
  basis: 'DeLee & Drez ch. 43 (Matzkin, Hampton, Gill), Shoulder Diagnosis and Decision Making',
  tagline: 'History first. Under 30 think instability, over 30 think cuff. Then look, move, and only then test. Always rule out the neck.',
  stats: [
    ['Under 30', 'Instability more likely, often sport', 'info', 'DeLee ch. 43.'],
    ['Over 30', 'Rotator cuff more likely', 'info', 'DeLee ch. 43. The cuff weakens with age.'],
    ['Night pain', 'Goes with cuff disease and adhesive capsulitis', 'warn', 'DeLee ch. 43.']
  ],
  look: [
    ['Shirt off, both sides, anterior and posterior: wasting, asymmetry, old clavicle fracture, skin.', 'DeLee ch. 43. Wasting suggests a nerve problem.'],
    ['Scapula at rest and in forward flexion: winging or dyskinesis.', 'DeLee ch. 43.']
  ],
  act: [
    ['Ask the patient to point to the most painful spot.', 'DeLee ch. 43. It separates AC, joint, subacromial, deep and neck pain.'],
    ['Compare active and passive range with the other side.', 'DeLee ch. 43.'],
    ['Pick tests to match your question. Do not do every test on everyone.', 'DeLee ch. 43.']
  ],
  flags: [
    ['Numbness in the fingers, neck pain or shooting arm pain: think neck.', 'DeLee ch. 43.'],
    ['Pain with no clear spot: it may not be from the shoulder.', 'DeLee ch. 43.'],
    ['Slow-onset pain with a stiff shoulder in a diabetic: frozen shoulder.', 'DeLee ch. 43.']
  ],
  numbers: ['Normal range: forward flexion about 180°, external rotation 80–90°, internal rotation reaching T5–T8.', 'Frozen shoulder: both active and passive motion are lost.'],
  key: [
    ['The history is the most informative part of the examination. Tests are only useful in the light of the history.', 'DeLee ch. 43.'],
    ['Most single tests have low specificity. Combine several, and add imaging.', 'DeLee ch. 43.'],
    ['Check the neck: nerve root pain can look like shoulder pain.', 'DeLee ch. 43.']
  ],
  glance: [
    cards('Where it hurts, what it may be', ['Search', 'Top of the shoulder', 'AC joint', 'info'], ['Search', 'Side, near the deltoid', 'Cuff', 'warn'], ['Search', 'Deep inside', 'SLAP or stiff shoulder', 'danger'], ['Search', 'Back', 'Cuff tendon, back labrum, or neck', 'info']),
    sequence('Order of the examination', 'History by age and pain pattern', 'Inspect both sides', 'Feel for tenderness', 'Active then passive movement', 'Strength and lag signs', 'Special tests for your question'),
    dodont(['Ask what the sport or job does to the shoulder', 'Examine the neck when pain is unclear'], ['Rely on one test', 'Start with the special tests'])
  ],
  mistakes: [
    ['Starting with special tests', 'A test without a history is hard to read, and many have low specificity.', 'Take the history first and use tests to answer a question.'],
    ['Missing the neck', 'Nerve root pain, pain near the posterior neck and finger numbness can look like a shoulder problem.', 'Ask about numbness, neck pain and shooting pains and examine the neck when in doubt.'],
    ['Examining one shoulder only', 'Normal motion, laxity and wasting vary from person to person.', 'Always compare with the other side.']
  ],
  from: 'Matzkin EG, Hampton DM, Gill TA, Shoulder Diagnosis and Decision Making. In: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter 43.',
  refs: ['delee-4e-ch43'],
  verify: [
    'One book chapter, written for athletes. Rules by age (under or over 30) are patterns from that chapter, not strict.',
    'Test-by-test accuracy numbers are on the exam pages. DeLee names meta-analyses (Hegedus 2008, Luime 2004) but we did not open them.',
    'Nerve causes of weakness (suprascapular, long thoracic) are in the anatomy chapter (DeLee ch. 42) and the exam appendix; a fuller nerve section will come with the winging page.'
  ],
  parts: [
    { id: 'history', title: 'History: age, onset, pain pattern', blocks: [
      quickFig('scopy-sh-dl43_1', 'Range of motion: A external rotation, B external rotation at 90° of abduction, C internal rotation at 90° of abduction, D internal rotation up the back.', D43('43-1', '448')),
      table('Quick guide from the story', ['Clue', 'Think of'], [
        ['Under 30, sport, fall or giving way', 'Instability (and SLAP lesion)'],
        ['Over 30, pain on lifting, night pain', 'Rotator cuff disease'],
        ['Fall on outstretched hand', 'Fracture, labrum tear, instability'],
        ['Slow onset with stiffness, diabetes or thyroid disease', 'Frozen shoulder'],
        ['“Catching” or “popping”', 'Labral tear (SLAP)'],
        ['“It feels like it will come out”', 'Instability'],
        ['Pain behind', 'Cuff tendon, back labrum, or neck'],
        ['Pain on lifting overhead', 'Impingement, cuff, SLAP']
      ], 'Source: DeLee & Drez ch. 43.'),
      facts(
        ['Use OPQRST: onset, provocation, quality, radiation, severity, timing.', 'DeLee ch. 43.'],
        ['Ask the patient to point to the most painful part. Top: AC joint. Side near the deltoid: cuff. Deep: SLAP or stiffness. Back near the spine: neck.', 'DeLee ch. 43.'],
        ['Ask about sport-specific movement: blocking, serving, throwing. Often it reproduces the pain.', 'DeLee ch. 43.']
      )
    ], more: [
      facts(
        ['TUBS: traumatic, unilateral, Bankart lesion, surgery. AMBRI: atraumatic, multidirectional, bilateral, rehab, rarely inferior capsular shift.', 'DeLee ch. 43.'],
        ['Frozen shoulder is more common with diabetes, thyroid disease, autoimmune disease or after cuff tears, fractures or surgery.', 'DeLee ch. 43.'],
        ['Cuff disease: the “intrinsic” theory puts the problem in the tendon (poor blood supply, overload). The “extrinsic” theory blames pressure from the acromion, coracoid or bone spurs.', 'DeLee ch. 43.'],
        ['Impingement stages: 1 oedema and bleeding, 2 fibrosis and tendinitis, 3 cuff tear, biceps rupture and bone change.', 'DeLee ch. 43.']
      ),
      link('/topic/scopy-instability-exam-guide', 'Instability examination'),
      link('/topic/scopy-cuff-exam-guide', 'Cuff and impingement examination'),
      link('/topic/scopy-biceps-slap-exam-guide', 'Biceps, SLAP and AC examination'),
      link('/topic/scopy-subacromial-guide', 'Subacromial space: entry, bursa, decompression', 'The arthroscopic view of the space under the acromion'),
      link('/topic/scopy-subscapularis-guide', 'Subscapularis tears: find, classify, repair', 'The front of the cuff on the monitor'),
      link('/topic/scopy-slap-guide', 'SLAP lesions: repair or tenodesis', 'Types, decision and repair'),
      link('/topic/scopy-biceps-guide', 'Biceps tenotomy and tenodesis', 'When to cut, when to fix, and how')
    ] },
    { id: 'examine', title: 'Look, feel, move', blocks: [
      facts(
        ['Inspect with the shirt off, anterior and posterior. Look for asymmetry, old clavicle fracture, skin change, and wasting of deltoid, supraspinatus, infraspinatus or teres minor.', 'DeLee ch. 43.'],
        ['Wasting suggests a nerve cause.', 'DeLee ch. 43.'],
        ['Feel: AC joint tenderness, biceps groove tenderness, back muscle spasm (may be neck).', 'DeLee ch. 43.'],
        ['Move: forward flexion, external rotation at the side, internal rotation up the back, abduction, and rotations at 90°. Active and passive, both sides.', 'DeLee ch. 43.'],
        ['Watch the scapula as the arm goes up. Winging shows when the patient lifts or pushes on a wall. Holding the blade still may ease pain.', 'DeLee ch. 43.']
      ),
      table('What the movement pattern says', ['Pattern', 'Think of'], [
        ['Full or excess motion', 'Instability (limited only by fear)'],
        ['Active loss, passive normal', 'Cuff weakness or nerve'],
        ['Active and passive both lost, pain at the end', 'Adhesive capsulitis']
      ], 'Source: DeLee & Drez ch. 43.')
    ], more: [
      table('Normal values', ['Movement', 'Approximate range'], [
        ['Forward flexion', '180°'],
        ['External rotation at the side', '80–90°'],
        ['Internal rotation (how high up the back)', 'T5 to T8']
      ], 'Source: DeLee & Drez ch. 43.')
    ] },
    { id: 'neck', title: 'Nerves and the neck', blocks: [
      facts(
        ['Ask: numbness in fingers? neck pain? shooting arm pain? These can mean a nerve root problem.', 'DeLee ch. 43.'],
        ['If a neck cause is likely, involve a spine specialist and take extra care when moving the shoulder.', 'DeLee ch. 43.'],
        ['Pain that spreads across the back near the spine suggests the neck. Pain you cannot point to may not be from the shoulder.', 'DeLee ch. 43.'],
        ['Elbow pain can spread to the shoulder, though this is rare.', 'DeLee ch. 43.']
      ),
      warn('Weakness with wasting and no clear shoulder cause needs a nerve work-up (neck, suprascapular nerve, long thoracic nerve) before any shoulder surgery.')
    ] }
  ]
});
