import { HOPPENFELD_FIG as HOP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, table, warn } from './kit';

const H12 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapters 1 (The Shoulder) and 2 (The Humerus).';

export const traumaApproachR = pack({
  id: 'trauma-approach-shoulder-more-guide', title: 'Approaches: Acromioclavicular and Subacromial, Posterior Shoulder, Portals, Distal Humerus', place: 'traumaApproachR', updated: '2026-12-25',
  summary: 'The shoulder and humerus exposures not on the main page: the anterolateral approach to the acromioclavicular joint and subacromial space (cuff repair, decompression), the minimal-access lateral window for proximal humerus plating, the posterior approach to the shoulder joint, the two standard shoulder arthroscopy portals with the diagnostic tour, and the anterolateral and lateral approaches to the distal humerus. Position, incision, plane, dangers, with the book figures.',
  aliases: ['anterolateral approach acromioclavicular', 'subacromial decompression open approach', 'open rotator cuff repair approach', 'ac joint approach', 'minimal access proximal humerus', 'axillary nerve window', 'posterior approach shoulder', 'posterior bankart approach', 'shoulder arthroscopy portals', 'beach chair position', 'posterior portal shoulder', 'anterior portal shoulder', 'anterolateral approach distal humerus', 'lateral approach distal humerus', 'lateral epicondyle approach', 'radial nerve distal humerus exposure'],
  badges: ['Approach', 'Operative'],
  basis: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed., chapters 1 and 2 (single anatomical source)',
  tagline: 'Split the deltoid no more than 5 cm from the acromion, stay between infraspinatus and teres minor behind, and find the radial nerve at the elbow in front.',
  stats: [
    ['Axillary nerve', 'Runs across the under surface of the deltoid about 7 cm below the acromial tip; use a stay suture at the apex of the split', 'warn', 'Hoppenfeld ch. 1.'],
    ['Posterior portal', '8 mm stab 2 cm below and 1 cm medial to the posterolateral acromial tip', 'info', 'Hoppenfeld ch. 1.'],
    ['Anterior portal', '8 mm stab halfway between the coracoid tip and the front of the acromion', 'info', 'Hoppenfeld ch. 1.'],
    ['Radial nerve', 'Find it between brachioradialis and brachialis at the level of the elbow joint', 'warn', 'Hoppenfeld ch. 2.']
  ],
  look: [
    'What is the target: AC joint or subacromial space, proximal humerus plate, posterior glenoid, diagnostic arthroscopy, or distal humerus?',
    'Which nerve limits the exposure: axillary, suprascapular, radial?',
    'Can the approach be extended? Most of these cannot, so choose the one that reaches the pathology'
  ],
  act: [
    'AC and subacromial: beach-chair 45 degrees, sandbag under the scapula, transverse incision from the anterolateral acromion to just lateral to the coracoid, split the deltoid in line from the AC joint for 5 cm with a stay suture',
    'Posterior shoulder: lateral position, incision along the whole scapular spine, plane between deltoid and infraspinatus, then between infraspinatus and teres minor',
    'Distal humerus, anterolateral: incision over the lateral border of biceps from 10 cm above the elbow crease, plane between brachialis and brachioradialis'
  ],
  flags: [
    'Never split the deltoid more than 5 cm below the acromion or the AC joint: axillary nerve',
    'Never go below teres minor: axillary nerve and posterior circumflex humeral artery',
    'Identify the radial nerve before working on bone in the proximal two thirds of the arm'
  ],
  numbers: ['Axillary nerve about 7 cm below the acromial tip', 'Deltoid split no more than 5 cm'],
  key: [
    ['Anterolateral AC approach: no internervous plane; deltoid is detached well proximal to its nerve supply.', 'Hoppenfeld ch. 1.'],
    ['Posterior shoulder: internervous planes are deltoid (axillary) and infraspinatus (suprascapular), then infraspinatus (suprascapular) and teres minor (axillary).', 'Hoppenfeld ch. 1.'],
    ['Anterolateral distal humerus: no true internervous plane, safe because radial nerve branches to brachialis and brachioradialis arise above the incision; extensile both ways.', 'Hoppenfeld ch. 2.']
  ],
  glance: [
    cards('Shoulder and humerus, more exposures', ['AC and subacromial', 'AC joint, coracoacromial ligament, supraspinatus, biceps long head', 'Axillary nerve, acromial artery', 'warn'], ['Posterior shoulder', 'Posterior instability, glenoid neck, scapular neck fracture, tumour', 'Axillary nerve, suprascapular nerve, posterior circumflex artery', 'warn'], ['Minimal access lateral', 'Proximal humerus plating with a shaft extension', 'Axillary nerve between the two windows', 'warn']),
    cards('Portals and distal humerus', ['Shoulder portals', 'Posterior for the scope, anterior for instruments', 'Axillary, suprascapular, musculocutaneous nerves', 'info'], ['Distal humerus anterolateral', 'Lower humerus, radial nerve exploration', 'Radial nerve, lateral cutaneous nerve of the forearm', 'warn'], ['Distal humerus lateral', 'Lateral epicondyle, supracondylar ridge fractures, tennis elbow', 'Radial nerve proximally, posterior interosseous nerve distally', 'warn']),
    dodont(['Place a stay suture at the apex of the deltoid split', 'Stay in the plane above teres minor', 'Expose the radial nerve before the bone'], ['Strip the deltoid off the acromion more than needed', 'Retract the infraspinatus too far medially', 'Extend the lateral approach proximally'])
  ],
  mistakes: [
    ['Deltoid split extended too far distally', 'The axillary nerve crosses its under surface about 7 cm below the acromial tip, so a long split can denervate it.', 'Limit the split to 5 cm and put a stay suture in the apex (Hoppenfeld ch. 1).'],
    ['Dissecting below teres minor', 'The axillary nerve and posterior circumflex humeral artery run in the quadrangular space; bleeding is hard to control.', 'Find the plane between infraspinatus and teres minor and stay in it (Hoppenfeld ch. 1).'],
    ['Working on the distal humerus without seeing the radial nerve', 'The nerve is vulnerable in the spiral groove, and may be stretched when fractures are manipulated.', 'Identify it at the elbow between brachialis and brachioradialis first (Hoppenfeld ch. 2).']
  ],
  from: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed. (2009), chapters 1 and 2, text and figures.',
  refs: ['hop4-ch1', 'hop4-ch2'],
  verify: [
    'ATLS is not among our sources.',
    'Single source: one anatomical atlas of approaches; no outcome comparison, and arthroscopic technique beyond the two standard portals and the diagnostic tour is not described.',
    'Not described here: the approach to the proximal humerus for arthroplasty beyond the deltopectoral approach (main shoulder page) and the superior approach to the shoulder.',
    'Not cross-checked against Rockwood, AO or Campbell.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', refs: ['hop4-ch1', 'hop4-ch2'], blocks: [
      ifthen('Shoulder and humerus', [
        ['AC joint, subacromial decompression, coracoacromial ligament, open cuff repair, biceps long head', 'Anterolateral approach', 'Superseded by arthroscopy in many cases, still used for extensive cuff disease.'],
        ['Proximal humerus plate with shaft extension, soft-tissue-friendly', 'Minimal-access lateral approach (two windows)', 'Image intensifier for the distal window; the axillary nerve lies between them.'],
        ['Posterior instability repair, posterior glenoid, scapular neck, tumour, drainage', 'Posterior approach', 'Rarely needed; cannot be extended.'],
        ['Diagnostic arthroscopy, labrum, loose bodies', 'Posterior and anterior portals', 'Scope posterior, instruments anterior.'],
        ['Lower humerus fracture or radial nerve exploration, extensile', 'Anterolateral approach to the distal humerus', 'Can be extended proximally and distally, unlike the brachialis-splitting anterior approach.'],
        ['Lateral epicondyle, supracondylar ridge fixation, tennis elbow surgery', 'Lateral approach to the distal humerus', 'Does not open the elbow joint itself.']
      ], H12),
      table('Limits', ['Approach', 'Limit'], [
        ['Anterolateral AC', 'No useful extension; extensive deltoid detachment is not recommended'],
        ['Posterior shoulder', 'Cannot be extended usefully'],
        ['Lateral distal humerus', 'Cannot be extended proximally (radial nerve); distally only to the radial head via anconeus and extensor carpi ulnaris']
      ], H12),
      p('Single source: no disagreement to show. For the deltopectoral and the lateral deltoid split see the main page.'),
      link('/topic/trauma-approach-shoulder-humerus-guide', 'Approaches: clavicle, shoulder and humerus (main page)'),
      link('/topic/scopy-portals-guide', 'Arthroscopy portals'),
      link('/topic/trauma-prox-humerus-guide', 'Proximal humerus fracture'),
      link('/topic/trauma-humeral-shaft-guide', 'Humeral shaft fracture')
    ] },
    { id: 'ac', title: 'Anterolateral approach to the AC joint and subacromial space', refs: ['hop4-ch1'], blocks: [
      quickFig('tr-ap-sx-ac-split', 'Deltoid split from the AC joint with a stay suture at the apex; the axillary nerve below.', HOP('1-33', '28')),
      facts(
        ['Excellent exposure of the AC joint, coracoacromial ligament and supraspinatus; for AC repair, cuff repair, biceps long head repair, anterior decompression.', 'Hoppenfeld ch. 1.'],
        ['Supine, sandbag under the spine and medial scapular border, head of the table up 45 degrees, arm draped free.', 'Hoppenfeld ch. 1.'],
        ['Transverse incision from the anterolateral acromial corner to just lateral to the coracoid.', 'Hoppenfeld ch. 1.']
      ),
      fig('tr-ap-sx-ac-inc', 'Incision between the acromion and the coracoid process.', HOP('1-30', '26')),
      fig('tr-ap-sx-ac-a', 'Deltoid fascia exposed.', HOP('1-31', '27')),
      fig('tr-ap-sx-ac-b', 'Deltoid detached from the AC joint and 1 cm of the front of the acromion; the coracoacromial ligament below.', HOP('1-32', '27')),
      fig('tr-ap-sx-ac-cuff', 'Coracoacromial ligament cut and the supraspinatus tendon and bursa exposed; the biceps long head below.', HOP('1-34', '29')),
      warn('Axillary nerve: about 7 cm below the acromial tip across the under surface of the deltoid; use a stay suture. The acromial branch of the coracoacromial artery must be coagulated or it obscures the plane. Do not detach more deltoid than necessary.')
    ] },
    { id: 'minimal', title: 'Minimal-access lateral approach to the proximal humerus', refs: ['hop4-ch1'], blocks: [
      quickFig('tr-ap-sx-mi-e', 'Fingers advanced above and below the axillary nerve under the deltoid; the humerus between the two windows.', HOP('1-45', '37')),
      facts(
        ['Access to the head, surgical neck and proximal third of the humerus through two windows either side of the axillary nerve; for plates in proximal fractures that extend into the shaft.', 'Hoppenfeld ch. 1.'],
        ['Supine, same as for the lateral approach, with image-intensifier access confirmed before draping.', 'Hoppenfeld ch. 1.'],
        ['5 to 6 cm longitudinal incision from the tip of the acromion; a second 5 cm incision distally in line, placed with the image intensifier.', 'Hoppenfeld ch. 1.']
      ),
      fig('tr-ap-sx-mi-a', 'Proximal and distal incisions.', HOP('1-41', '35')),
      fig('tr-ap-sx-mi-b', 'Deltoid exposed in both windows.', HOP('1-42', '35')),
      fig('tr-ap-sx-mi-c', 'Finger finds the axillary nerve beneath the deltoid.', HOP('1-43', '36')),
      fig('tr-ap-sx-mi-d', 'Proximal split no more than 5 cm; distal deltoid split in its fibres.', HOP('1-44', '36')),
      warn('The axillary nerve lies on the under surface of the deltoid: safe if work stays on bone, but strong proximal or distal retraction of the deltoid fibres can give a traction lesion. The proximal incision can be extended proximally but not distally.')
    ] },
    { id: 'posterior', title: 'Posterior approach to the shoulder joint', refs: ['hop4-ch1'], blocks: [
      quickFig('tr-ap-sx-po-cap1', 'Infraspinatus retracted upward and teres minor downward; the posterior capsule opened.', HOP('1-62', '52')),
      facts(
        ['Rarely needed: posterior dislocation or subluxation repair, glenoid and scapular neck fractures with clavicle fractures, biopsy and excision of tumour, loose bodies in the posterior recess, dependent drainage of sepsis.', 'Hoppenfeld ch. 1.'],
        ['Lateral position, affected side up, arm draped free; incision along the whole spine of the scapula to the posterior corner of the acromion.', 'Hoppenfeld ch. 1.'],
        ['Internervous planes: deltoid and infraspinatus, then infraspinatus (suprascapular nerve) and teres minor (axillary nerve).', 'Hoppenfeld ch. 1.']
      ),
      fig('tr-ap-sx-po-pos', 'Lateral position.', HOP('1-56', '46')),
      fig('tr-ap-sx-po-inc', 'Incision along the scapular spine.', HOP('1-57', '47')),
      fig('tr-ap-sx-po-plane', 'Infraspinatus and teres minor planes with the nerves.', HOP('1-58', '48')),
      fig('tr-ap-sx-po-del', 'Deltoid detached from the spine and the fascia over infraspinatus.', HOP('1-59', '49')),
      fig('tr-ap-sx-po-deep', 'Plane between infraspinatus and teres minor.', HOP('1-60', '50')),
      fig('tr-ap-sx-po-ret', 'Retractors on infraspinatus and teres minor, posterior capsule seen.', HOP('1-61', '51')),
      fig('tr-ap-sx-po-cap2', 'Capsule opened, humeral head and glenoid labrum.', HOP('1-63', '53')),
      fig('tr-ap-sx-po-bone', 'Infraspinatus detached for a posterior bone block, suprascapular nerve at the base of the spine.', HOP('1-64', '54')),
      warn('Axillary nerve and posterior circumflex humeral artery run in the quadrangular space under teres minor: do not dissect below it. Do not retract infraspinatus too far medially (suprascapular nerve stretched around the spine); neurapraxia is not uncommon after infraspinatus detachment for a bone block.')
    ] },
    { id: 'portals', title: 'Shoulder arthroscopy: posterior and anterior portals', refs: ['hop4-ch1'], blocks: [
      quickFig('tr-ap-sx-ar-v4', 'Views 4 to 6: anterior triangle, anterior glenohumeral complex, space beneath subscapularis.', HOP('1-80', '68')),
      facts(
        ['Beach-chair position, table elevated 60 degrees, shoulder off the edge of the table; reduces venous pressure and bleeding.', 'Hoppenfeld ch. 1.'],
        ['Posterior portal: 8 mm stab 2 cm below and 1 cm medial to the posterolateral acromial tip; aim the scope toward a finger on the coracoid; enters just above the equator, usually through infraspinatus.', 'Hoppenfeld ch. 1.'],
        ['Anterior portal: 8 mm stab halfway between the coracoid tip and the front of the acromion, inside the anterior triangle (biceps, upper edge of subscapularis, glenoid).', 'Hoppenfeld ch. 1.'],
        ['Scope posterior, instruments anterior; either portal can serve either role.', 'Hoppenfeld ch. 1.']
      ),
      fig('tr-ap-sx-ar-a', 'Deep anatomy from the lateral side with the humeral head removed.', HOP('1-72', '62')),
      fig('tr-ap-sx-ar-b', 'Beach-chair position, 60 degrees.', HOP('1-73', '62')),
      fig('tr-ap-sx-ar-c', 'Posterior portal landmarks: 2 cm and 1 cm from the posterolateral acromial tip.', HOP('1-74', '63')),
      fig('tr-ap-sx-ar-d', 'Anterior portal landmarks between coracoid and acromion.', HOP('1-75', '63')),
      fig('tr-ap-sx-ar-e', 'Scope toward the finger on the coracoid.', HOP('1-76', '64')),
      fig('tr-ap-sx-ar-v1', 'Views 1 and 2: biceps tendon, supraspinatus.', HOP('1-78', '66')),
      fig('tr-ap-sx-ar-v2', 'View 3: infraspinatus and teres minor with the humeral head rotated.', HOP('1-79', '67')),
      fig('tr-ap-sx-ar-v7', 'View 7: posterior recess.', HOP('1-81', '69')),
      how(['Tour', 'Biceps tendon, supraspinatus, infraspinatus and teres minor (rotate the humeral head), anterior triangle, anterior glenohumeral complex (traction or a 70-degree scope), space under subscapularis (loose bodies), posterior recess.']),
      warn('Axillary nerve lies about 3 cm below a correctly placed posterior portal; suprascapular nerve about 2 cm medial. Musculocutaneous nerve enters coracobrachialis 2 to 8 cm below the coracoid tip, so a portal lateral and superior to the coracoid is safe. Cephalic vein lies between deltoid and pectoralis major.')
    ] },
    { id: 'distal-humerus', title: 'Distal humerus: anterolateral and lateral approaches', refs: ['hop4-ch2'], blocks: [
      quickFig('tr-ap-dh-al-c', 'Brachioradialis retracted laterally and brachialis medially; the radial nerve between them above the elbow.', HOP('2-17', '86')),
      facts(
        ['Anterolateral: exposes the distal fourth of the humerus; extensible proximally and distally, unlike the brachialis-splitting approach; used for the lower half of the humerus and radial nerve exploration.', 'Hoppenfeld ch. 2.'],
        ['Supine, arm on a board abducted about 60 degrees, tourniquet as high as possible; curved incision over the lateral border of biceps from 10 cm above the crease to just above it.', 'Hoppenfeld ch. 2.'],
        ['Find the radial nerve between brachialis and brachioradialis at the elbow joint level: it is the easiest place, and the point where the nerve should be found in all surgery here.', 'Hoppenfeld ch. 2.'],
        ['Lateral: 4 to 6 cm incision over the lateral supracondylar ridge, supine with the arm across the chest; plane between brachioradialis and triceps; does not reach the joint.', 'Hoppenfeld ch. 2.']
      ),
      fig('tr-ap-dh-al-inc', 'Incision over the lateral border of biceps.', HOP('2-14', '84')),
      fig('tr-ap-dh-al-a', 'Deep fascia and the lateral border of biceps; lateral cutaneous nerve of the forearm.', HOP('2-15', '85')),
      fig('tr-ap-dh-al-b', 'Biceps retracted medially, brachialis and brachioradialis exposed.', HOP('2-16', '85')),
      fig('tr-ap-dh-al-d', 'Radial nerve identified between the muscles and followed to the septum.', HOP('2-18', '87')),
      fig('tr-ap-dh-al-e', 'Brachialis and periosteum retracted to show the front of the distal humerus.', HOP('2-19', '87')),
      fig('tr-ap-dh-la-b', 'Lateral approach: arm across the chest.', HOP('2-28', '95')),
      fig('tr-ap-dh-la-a', 'Incision over the lateral supracondylar ridge.', HOP('2-29', '95')),
      fig('tr-ap-dh-la-c', 'Brachioradialis, extensor carpi radialis longus and triceps with their nerve supply.', HOP('2-30', '96')),
      fig('tr-ap-dh-la-d', 'Plane between brachioradialis and triceps cut to the supracondylar ridge.', HOP('2-31', '97')),
      fig('tr-ap-dh-la-e', 'Extended view: anconeus and extensor carpi ulnaris plane toward the radial head.', HOP('2-32', '97')),
      warn('Radial nerve: lies lateral to the anterolateral approach between brachialis and brachioradialis; do not stretch it while manipulating fractures; lateral cutaneous nerve of the forearm runs along the line of approach. Lateral approach: cannot go proximally (radial nerve) nor beyond the radial head distally (posterior interosseous nerve).')
    ] }
  ]
});
