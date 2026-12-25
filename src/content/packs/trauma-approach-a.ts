import { HOPPENFELD_FIG as HOP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, table, warn } from './kit';

const H1 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapter 1 (The Shoulder).';
const H2 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapter 2 (The Humerus).';

export const traumaApproachA = pack({
  id: 'trauma-approach-shoulder-humerus-guide', title: 'Approaches: Clavicle, Shoulder and Humerus', place: 'traumaApproachA', updated: '2026-12-24',
  summary: 'Surgical exposures for fixing fractures of the clavicle, proximal humerus, scapular neck and humeral shaft: position, incision, internervous plane, dissection, dangers and how to enlarge each one',
  aliases: ['approaches', 'surgical approach', 'deltopectoral approach', 'anterior approach humerus', 'posterior approach humerus', 'lateral approach proximal humerus', 'clavicle approach', 'radial nerve spiral groove', 'minimal access humerus', 'hoppenfeld', 'surgical exposures', 'axillary nerve deltoid split', 'internervous plane'],
  badges: ['Approach', 'Operative'],
  basis: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed., chapters 1 and 2 (single anatomical source; fracture indications from the same chapters)',
  tagline: 'Pick the approach by where the bone is and where the nerve runs: deltopectoral for the shoulder and upper shaft, lateral deltoid split for the tuberosity, posterior for the lower humerus. Radial nerve first, always.',
  stats: [
    ['Radial n.', 'Greatest risk of all humeral exposures: spiral groove and the distal anterior compartment', 'warn', 'Hoppenfeld ch. 2: the radial nerve is the structure at greatest risk at the humeral shaft.'],
    ['5 cm', 'Deltoid split from the acromion tip stops here; the axillary nerve lies about 7 cm below the tip', 'warn', 'Hoppenfeld ch. 1, lateral approach to the proximal humerus.'],
    ['No tourniquet', 'A tourniquet only gets in the way for the anterior and posterior humerus', 'info', 'Hoppenfeld ch. 2, position of the patient.'],
    ['5 cm', 'Stop the anterior incision about 5 cm above the elbow flexion crease', 'info', 'Hoppenfeld ch. 2, anterior approach.']
  ],
  look: [
    'Where is the fracture: clavicle, head and tuberosity, upper, middle or lower shaft',
    'Is the radial nerve already out (palsy)? Expose it first',
    'Do you need the fracture seen, or only the bone ends reached?'
  ],
  act: [
    'Clavicle: direct subcutaneous approach, no plane',
    'Shoulder and upper shaft: deltopectoral; tuberosity: lateral split',
    'Lower shaft: posterior, nerve identified before bone'
  ],
  flags: [
    'Middle-third anterior plate: drills or screws can reach the radial nerve behind the bone',
    'Never go to bone in the upper two thirds of the posterior approach before the radial nerve is seen'
  ],
  numbers: ['Axillary n. ~7 cm below acromion tip', 'Deltoid split at most 5 cm', 'Incision ends 5 cm above elbow crease'],
  key: [
    ['The anterior and posterior approaches are the most versatile for the humerus; the anterior can be taken up into the deltopectoral approach, the posterior cannot reach above the spiral groove.', 'Hoppenfeld ch. 2, introduction and "How to enlarge the approach".'],
    ['All humeral approaches are risky because the axillary, radial and ulnar nerves lie close to the bone.', 'Hoppenfeld ch. 2, introduction.'],
    ['The anterior shoulder approach and the clavicle approach have deltoid and pectoralis, or no plane, as their intervals; the humeral shaft uses two different planes in one incision.', 'Hoppenfeld ch. 1 and ch. 2, internervous planes.']
  ],
  glance: [
    cards('Which approach for which bone', ['Clavicle', 'Direct, over the bone', 'No internervous plane', 'info'], ['Head, neck, upper shaft', 'Deltopectoral', 'Deltoid / pectoralis major', 'info'], ['Tuberosity, neck (small)', 'Lateral deltoid split', 'Max 5 cm; axillary nerve', 'warn'], ['Lower three quarters, nerve', 'Posterior, triceps split', 'Radial nerve first', 'warn']),
    dodont(['Stay subperiosteal when you go round the humerus', 'Split brachialis in its midline so the lateral part cushions the radial nerve', 'Flex the elbow to relax biceps and brachialis'], ['Split the deltoid more than 5 cm', 'Cut down to bone in the upper two thirds of the arm posteriorly before finding the radial nerve', 'Use a tourniquet for anterior or posterior humerus'])
  ],
  mistakes: [
    ['Taking drills and screws through the back of the bone in the middle third', 'The radial nerve lies in the spiral groove on the back of the middle third; anteroposterior drills, taps and screws from an anterior plate can reach it.', 'Control the drill depth and stay on the anterior surface; use subperiosteal dissection only (Hoppenfeld ch. 2, dangers).'],
    ['Splitting the deltoid too far in the lateral approach', 'The axillary nerve runs on the underside of the deltoid about 7 cm below the acromion tip and has no internervous plane to protect it.', 'Keep the split to 5 cm or less and place a stay suture at its lower end (Hoppenfeld ch. 1).'],
    ['Going to bone in the posterior approach before the radial nerve is seen', 'The nerve and the profunda brachii artery run in the spiral groove under the triceps heads and are only safe once identified.', 'Develop the interval between the lateral and long heads, find the nerve, then split the medial head in its midline (Hoppenfeld ch. 2).']
  ],
  from: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed. (2009), chapters 1 and 2, text and figures.',
  refs: ['hop4-ch1', 'hop4-ch2'],
  verify: [
    'ATLS is not among our sources.',
    'Single source: one anatomical atlas of approaches. Fracture-specific choice between plate, nail and approach is not argued there; the fracture pages carry fixation choices from McRae and Rockwood.',
    'Posterior shoulder approach (scapular neck, posterior glenoid) read in text only; no figure reproduced yet.',
    'Anterolateral and lateral distal humerus approaches and the minimal-access nailing approach are listed in the table only; their steps were not opened.',
    'Humeral shaft and shoulder approaches were not checked against Rockwood or AO surgical reference chapters.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', refs: ['hop4-ch1', 'hop4-ch2'], blocks: [
      ifthen('Pick the approach', [
        ['Clavicle fracture or sternoclavicular/acromioclavicular fixation', 'Anterior approach over the bone', 'Direct subcutaneous exposure; no internervous plane, only cutaneous nerves to protect.'],
        ['Proximal humerus fracture, head or upper shaft, needs a wide view', 'Anterior deltopectoral approach', 'Uses the deltoid / pectoralis major interval and extends to the shaft.'],
        ['Greater tuberosity or surgical neck fracture, short exposure', 'Lateral approach, deltoid split of 5 cm or less', 'Quick access to the lateral proximal humerus; axillary nerve ~7 cm below the acromion tip.'],
        ['Scapular neck, posterior glenoid or posterior fracture-dislocation', 'Posterior shoulder approach', 'Plane between infraspinatus and teres minor; cannot be usefully extended.'],
        ['Humeral shaft, upper or middle, plate on the front', 'Anterior approach to the shaft', 'Extends proximally into the shoulder; cannot go distally.'],
        ['Humeral shaft, protect the fracture blood supply', 'Minimal-access anterior approach (two windows)', 'Keeps the zone vascular; the cost is that the fracture is not exposed, so reduction is harder to judge.'],
        ['Lower three quarters of the humerus, radial nerve to be seen, retrograde nail', 'Posterior approach', 'Classically extensile and shows the radial nerve; cannot go above the spiral groove.']
      ], H2),
      table('Nerve at risk, by approach', ['Approach', 'Nerve', 'How it is hurt'], [
      ['Clavicle', 'Supraclavicular branches; plexus below', 'Cutting cutaneous branches; drill plunging below the bone'],
      ['Deltopectoral', 'Musculocutaneous, axillary', 'Retraction of the conjoint tendon; hard deltoid retractor'],
      ['Lateral deltoid split', 'Axillary', 'Split carried more than 5 cm below the acromion'],
      ['Anterior humeral shaft', 'Radial', 'Anterior drills and screws; dissection onto the back of the bone'],
      ['Posterior humerus', 'Radial, then ulnar', 'Before the nerve is found; medial head lifted off the bone in the lower third']
    ], H2),
      table('What each approach cannot do', ['Approach', 'Limit'], [
        ['Anterior humerus', 'Cannot be extended distally'],
        ['Posterior humerus', 'Cannot expose bone above the spiral groove; the deltoid crosses the field there'],
        ['Posterior shoulder', 'Cannot be usefully extended'],
        ['Lateral deltoid split', 'Cannot extend below the axillary nerve; distal fractures need anterior or minimal-access']
      ], H1),
      p('Where these sources agree or disagree: this page rests on one atlas, so there is nothing to compare. The fracture pages hold fixation choice; this page holds the exposure.'),
      link('/topic/trauma-humeral-shaft-guide', 'Humeral shaft fracture', 'Treatment choice, plate or nail'),
      link('/topic/trauma-prox-humerus-guide', 'Proximal humerus fracture', 'Treatment choice'),
      link('/topic/trauma-clavicle-guide', 'Clavicle fracture', 'Plate or conservative'),
      link('/topic/trauma-approach-shoulder-more-guide', 'Approaches: AC joint, posterior shoulder, portals, distal humerus')
    ] },
    { id: 'clavicle', title: 'Clavicle: anterior approach', refs: ['hop4-ch1'], blocks: [
      quickFig('tr-ap-clav-skin', 'The incision is deepened through the platysma to the subcutaneous surface of the clavicle.', HOP('1-2', '3')),
      facts(
        ['Direct subcutaneous approach with no internervous plane; the cutaneous supraclavicular nerves are the only structures crossed.', 'Hoppenfeld ch. 1, anterior approach to the clavicle.'],
        ['The brachial plexus and the subclavian vessels lie just below the middle third of the clavicle, so stay on the subcutaneous and posterior surfaces and keep drill penetration of the lower cortex to a minimum.', 'Hoppenfeld ch. 1, dangers.']
      ),
      how(['Position', 'Supine, table head up, sandbag under the medial border of the scapula so the shoulder drops back.']),
      how(['Incision', 'Longitudinal over the bone; site and length depend on the pathology and the implant.']),
      how(['Deepen', 'Through the platysma to the subcutaneous surface; strip soft tissue off the clavicle subperiosteally.']),
      fig('tr-ap-clav-vessels', 'The subclavian artery and vein and the brachial plexus lie directly beneath the middle third of the clavicle.', HOP('1-1', '2')),
      fig('tr-ap-clav-plexus', 'Incision opened: platysma divided, supraclavicular nerve in the field.', HOP('1-3', '3')),
      pearl('Enlarge along the clavicle as needed; distally the approach can join the deltopectoral interval. (Hoppenfeld ch. 1)'),
      warn('Drill and screw tips below the clavicle are the danger: the plexus and the subclavian vessels are within a few millimetres.')
    ] },
    { id: 'shoulder', title: 'Shoulder: deltopectoral approach', refs: ['hop4-ch1'], blocks: [
      quickFig('tr-ap-sh-plane', 'The internervous plane lies between the deltoid (axillary nerve) and pectoralis major (medial and lateral pectoral nerves); the cephalic vein marks the groove.', HOP('1-8', '7')),
      facts(
        ['Internervous plane: deltoid (axillary nerve) and pectoralis major (medial and lateral pectoral nerves).', 'Hoppenfeld ch. 1, anterior approach to the shoulder.'],
        ['The musculocutaneous nerve enters the coracobrachialis from its medial side about 5 to 8 cm below the coracoid: keep retraction of the conjoint tendon gentle and stay lateral.', 'Hoppenfeld ch. 1, dangers.'],
        ['Adduct the arm to relax the axillary sheath when the coracoid is divided; drill and tap the coracoid before the osteotomy.', 'Hoppenfeld ch. 1, deep dissection.']
      ),
      fig('tr-ap-sh-pos', 'Supine, table head up 30 to 45 degrees, a sandbag under the medial scapular border so the shoulder falls back.', HOP('1-4', '5')),
      fig('tr-ap-sh-inc', 'Incision along the deltopectoral groove from just above the coracoid, 10 to 15 cm.', HOP('1-5', '5')),
      how(['Incision', '10 to 15 cm along the deltopectoral groove from just above the coracoid; the axillary incision (8 to 10 cm) is an alternative.']),
      how(['Superficial', 'Find the groove with the cephalic vein; retract the vein medially or laterally, whichever is easier.']),
      how(['Deep', 'Retract the conjoint tendon medially; divide subscapularis about 2.5 cm (1 in) from its insertion and coagulate the vessels along its lower border.']),
      how(['Enlarge', 'Extend distally along the groove (this becomes the anterior humeral approach); proximal extension needs a clavicular osteotomy.']),
      warn('Dangers: musculocutaneous nerve, axillary artery, cephalic vein. A hard deltoid retractor can paralyse the anterior deltoid through the axillary nerve.')
    ] },
    { id: 'lateral', title: 'Proximal humerus: lateral deltoid split', refs: ['hop4-ch1'], blocks: [
      quickFig('tr-ap-lat-split', 'Deltoid split in line with its fibres from the acromion tip, with a stay suture at the lower end.', HOP('1-37', '32')),
      facts(
        ['Make a 5 cm longitudinal incision from the tip of the acromion; split the deltoid in line with its fibres for 5 cm at most and protect the lower end with a stay suture.', 'Hoppenfeld ch. 1, lateral approach to the proximal humerus.'],
        ['The axillary nerve runs about 7 cm below the acromion tip; this approach has no internervous plane.', 'Hoppenfeld ch. 1.'],
        ['Use for greater tuberosity and surgical-neck fractures; for fractures lower down use the anterior or minimal-access approach.', 'Hoppenfeld ch. 1.']
      ),
      fig('tr-ap-lat-pos', 'Table elevated 45 degrees with a sandbag under the shoulder to lift it off the table.', HOP('1-35', '30')),
      fig('tr-ap-lat-inc', 'Five-centimetre incision from the acromion tip down the lateral arm.', HOP('1-36', '31')),
      fig('tr-ap-lat-deep', 'Bursa incised to show the supraspinatus insertion into the greater tuberosity.', HOP('1-39', '33')),
      pearl('Proximal extension is possible through an acromial split. (Hoppenfeld ch. 1)')
    ] },
    { id: 'shaft', title: 'Humeral shaft: anterior approach', refs: ['hop4-ch2'], blocks: [
      quickFig('tr-ap-hum-radial', 'The radial nerve is at risk at two points: in the spiral groove on the back of the middle third, and in the distal anterior compartment between brachialis and brachioradialis.', HOP('2-7', '79')),
      facts(
        ['Position: supine, arm on an arm board abducted about 60 degrees, patient tilted away from the arm; no tourniquet.', 'Hoppenfeld ch. 2, position of the patient.'],
        ['Incision from the coracoid tip down the deltopectoral groove to the deltoid insertion, then along the lateral border of biceps; stop about 5 cm above the elbow flexion crease.', 'Hoppenfeld ch. 2, incision.'],
        ['Two internervous planes: proximally deltoid / pectoralis major; distally the medial fibres of brachialis (musculocutaneous) and its lateral fibres (radial).', 'Hoppenfeld ch. 2, Fig. 2-3.']
      ),
      fig('tr-ap-hum-pos', 'Arm on an arm board, abducted about 60 degrees.', HOP('2-1', '74')),
      fig('tr-ap-hum-inc', 'Incision from the coracoid down the groove, then along the lateral border of biceps.', HOP('2-2', '75')),
      fig('tr-ap-hum-plane-p', 'Proximal plane: deltoid and pectoralis major.', HOP('2-3A', '76')),
      fig('tr-ap-hum-plane-d', 'Distal plane: split brachialis between its musculocutaneous and radial parts.', HOP('2-3B', '76')),
      fig('tr-ap-hum-deep', 'Biceps retracted medially; the musculocutaneous nerve is identified; pectoralis major insertion partly released.', HOP('2-5', '78')),
      how(['Proximal shaft', 'Periosteum incised just lateral to the pectoralis major tendon; stay lateral to the long head of biceps; ligate the anterior circumflex humeral artery.']),
      how(['Distal shaft', 'Split brachialis longitudinally in its midline, so its lateral part cushions the radial nerve from the retractors; flex the elbow.']),
      how(['Around the bone', 'Strictly subperiosteal; the radial nerve crosses the back of the middle third from medial to lateral.']),
      pearl('Anterior circumflex humeral vessels cross the interval in the upper third and cannot be avoided: ligate or cauterise them.'),
      warn('Anterior plating of the middle third: take care with drill, tap and screw length through the back cortex; the radial nerve is behind the bone there.')
    ] },
    { id: 'minimal', title: 'Humeral shaft: minimal-access windows', refs: ['hop4-ch2'], blocks: [
      p('Two soft-tissue windows, proximal and distal, joined by an epiperiosteal tunnel on the front of the humerus. Used almost only for plate fixation of fractures. It keeps the blood supply to the fracture zone; the fracture is not seen, so reduction is harder to judge.'),
      fig('tr-ap-hum-win-inc', 'Two incisions of 6 to 8 cm: one based on the coracoid, one over the lateral border of biceps.', HOP('2-9', '81')),
      fig('tr-ap-hum-win-open', 'Both incisions deepened (Fig. 2-10).', HOP('2-10', '81')),
      fig('tr-ap-hum-win-plate', 'Distal window: biceps retracted medially, brachialis split in line with its fibres to expose the anterior humerus.', HOP('2-12', '82')),
      how(['Proximal window', 'Deltopectoral groove from the coracoid-based incision; stay lateral to the long head of biceps tendon; detach part of the pectoralis major and deltoid insertions only if needed for the plate.']),
      how(['Distal window', 'Split brachialis longitudinally; develop an epiperiosteal plane between brachialis and the periosteum.']),
      how(['Join them', 'Blunt elevator, close to the anterior surface of the bone; flex the elbow to slacken brachialis.'])
    ] },
    { id: 'posterior', title: 'Lower humerus: posterior approach', refs: ['hop4-ch2'], blocks: [
      quickFig('tr-ap-post-nerve', 'The radial nerve and the profunda brachii artery are found between the lateral and long heads of triceps, above the medial head.', HOP('2-24', '91')),
      facts(
        ['Gives excellent access to the lower three quarters of the posterior humerus; cannot expose bone above the spiral groove.', 'Hoppenfeld ch. 2, posterior approach to the distal humerus.'],
        ['Incision in the midline from 8 cm below the acromion to the olecranon fossa; lateral or prone position, shoulder sandbag, no tourniquet.', 'Hoppenfeld ch. 2, incision and position.'],
        ['Use for fractures (including a transected radial nerve in a transverse mid-shaft fracture), osteomyelitis, tumour, nonunion, radial nerve exploration and retrograde nails.', 'Hoppenfeld ch. 2, uses.']
      ),
      fig('tr-ap-post-pos', 'Lateral or prone position with the forearm hanging.', HOP('2-20', '88')),
      fig('tr-ap-post-inc', 'Midline incision down the back of the arm.', HOP('2-21', '89')),
      fig('tr-ap-post-triceps', 'Gap between the lateral and long heads of triceps found proximally by blunt dissection.', HOP('2-23', '90')),
      fig('tr-ap-post-deep', 'Medial head split in its midline and lifted epiperiosteally.', HOP('2-25', '92')),
      how(['Find the interval', 'Start proximally where the two heads fuse into one tendon; blunt dissection between the lateral head (laterally) and the long head (medially).']),
      how(['Identify the nerve', 'Radial nerve and profunda brachii artery: only then go to bone.']),
      how(['Medial head', 'Split in its midline and strip epiperiosteally; the ulnar nerve lies deep to it in the lower third.']),
      how(['Enlarge', 'Distally over the olecranon, with an olecranon osteotomy to reach the elbow joint.']),
      warn('Never carry the dissection to bone in the proximal two thirds until the radial nerve is positively identified.')
    ] }
  ]
});

