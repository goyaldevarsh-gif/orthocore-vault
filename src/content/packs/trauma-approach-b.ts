import { HOPPENFELD_FIG as HOP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, table, warn } from './kit';

const H3 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapter 3 (The Elbow).';
const H4 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapter 4 (The Forearm).';

export const traumaApproachB = pack({
  id: 'trauma-approach-elbow-forearm-guide', title: 'Approaches: Elbow and Forearm', place: 'traumaApproachB', updated: '2026-12-24',
  summary: 'Surgical exposures for elbow and forearm fractures: posterior with olecranon osteotomy, medial, anterolateral, posterolateral to the radial head, and the Henry, ulnar and posterior approaches to the forearm bones, with the posterior interosseous nerve as the key danger',
  aliases: ['olecranon osteotomy', 'posterior approach elbow', 'kocher approach radial head', 'kaplan', 'henry approach', 'thompson approach', 'posterior interosseous nerve', 'ulnar nerve elbow approach', 'medial approach elbow', 'anterolateral approach elbow', 'radius plating approach', 'ulna approach', 'both bone forearm approach', 'distal humerus approach'],
  badges: ['Approach', 'Operative'],
  basis: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed., chapters 3 and 4 (single anatomical source)',
  tagline: 'Elbow: posterior for the complex joint, small local approaches for one side. Forearm: ulna is subcutaneous; radius by Henry (front) or posterior (back). Know where the posterior interosseous nerve is before you retract.',
  stats: [
    ['PIN', 'The posterior interosseous nerve winds round the radial neck inside supinator and can touch the bone', 'warn', 'Hoppenfeld ch. 4, anterior approach to the radius, dangers.'],
    ['Pronate', 'Pronating the forearm moves the posterior interosseous nerve away from the field in the radial head approach', 'info', 'Hoppenfeld ch. 3, posterolateral approach.'],
    ['Distal fourth', 'Do not extend the posterior elbow approach above the distal fourth of the humerus', 'warn', 'Hoppenfeld ch. 3, posterior approach.'],
    ['V-osteotomy', 'A V-shaped olecranon osteotomy is more stable than a transverse cut', 'info', 'Hoppenfeld ch. 3, Fig. 3-3.']
  ],
  look: [
    'Joint or shaft? Which column or bone is hurt?',
    'Where do the ulnar and radial nerves run in this field?',
    'Does the plan need an osteotomy to see the joint?'
  ],
  act: [
    'Complex distal humerus or elbow: posterior, nerve taped, olecranon osteotomy',
    'Radial head: posterolateral, forearm pronated, retractors on bone',
    'Radius shaft: Henry in front, or posterior with the nerve seen'
  ],
  flags: [
    'Never retract with the tape on the ulnar nerve',
    'Posterior retractors on the radial neck can crush the posterior interosseous nerve'
  ],
  numbers: ['PIN emerges ~1 cm proximal to supinator edge', 'Medial approach incision 8 to 10 cm', 'Radial head incision about 5 cm'],
  key: [
    ['The posterior approach gives the best view of all surfaces of the elbow and is used most often for complex fractures; its price is an olecranon osteotomy that must be fixed.', 'Hoppenfeld ch. 3, introduction and posterior approach.'],
    ['The ulna has a subcutaneous border along its whole length; the upper two thirds of the radius are wrapped in muscle with the posterior interosseous nerve beside it.', 'Hoppenfeld ch. 4, introduction.'],
    ['For plating the radius from behind, the dorsal side is the tension side and is where plates should go if possible.', 'Hoppenfeld ch. 4, posterior approach to the radius.']
  ],
  glance: [
    cards('Elbow approaches', ['Posterior', 'All surfaces; olecranon osteotomy', 'Distal humerus', 'info'], ['Medial', 'Medial epicondyle, coronoid (rare)', 'Ulnar nerve in field', 'warn'], ['Anterolateral', 'Capitulum, proximal radius', 'Radial nerve first', 'warn'], ['Posterolateral', 'Radial head only', 'Anconeus / ECU, pronate', 'info']),
    cards('Forearm approaches', ['Henry (anterior)', 'Whole radius', 'Supinator protects PIN', 'info'], ['Posterior', 'Dorsal radius, tension side', 'Find PIN first', 'warn'], ['Ulna', 'Subcutaneous border', 'ECU / FCU, ulnar nerve', 'info']),
    dodont(['Pronate for the radial head approach', 'Pre-drill the olecranon before the osteotomy', 'Keep the ulnar nerve in tapes, not in retractors'], ['Cut the capsule far anteriorly at the radial head', 'Extend the radial head incision below the annular ligament', 'Place posterior retractors blindly around the radial neck'])
  ],
  mistakes: [
    ['Using the ulnar nerve tape as a retractor', 'Pulling on the tape makes a traction lesion of the nerve.', 'Tape only for identification; keep the nerve clear of the field and consider transposition (Hoppenfeld ch. 3).'],
    ['Extending the radial head exposure below the annular ligament', 'The posterior interosseous nerve lies in the substance of supinator and is hurt by distal or anterior retraction.', 'Stay at or above the annular ligament; pronate; keep retractors on bone (Hoppenfeld ch. 3).'],
    ['Not marking and pre-drilling before the olecranon osteotomy', 'A screw track is easier to prepare before the cut, and flat osteotomy surfaces are hard to realign.', 'Drill and tap first and score the bone so the pieces key together; V-shape for stability (Hoppenfeld ch. 3).']
  ],
  from: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed. (2009), chapters 3 and 4, text and figures.',
  refs: ['hop4-ch3', 'hop4-ch4'],
  verify: [
    'ATLS is not among our sources.',
    'Single source: an anatomical atlas of approaches. Choice between approaches by fracture type is only partly argued there; fixation choice sits on the fracture pages.',
    'The anterior approach to the cubital fossa (neurovascular exploration) is listed in the table only; its steps were not opened.',
    'Henry approach: the middle- and distal-third dissection is described in the "Deep" part; figures for those levels are not all reproduced.',
    'Approaches were not cross-checked against Rockwood or AO surgical reference chapters.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', refs: ['hop4-ch3', 'hop4-ch4'], blocks: [
      ifthen('Elbow', [
        ['Distal humerus, complex or intra-articular; nonunion; loose bodies', 'Posterior approach with olecranon osteotomy', 'Best view of all surfaces of the elbow; costs an osteotomy to fix.'],
        ['Medial humeral condyle or epicondyle; rare coronoid; medial loose bodies', 'Medial approach (epicondylar osteotomy for best view)', 'Good medial access; poor lateral access: not for routine exploration.'],
        ['Capitulum fracture, proximal radius lesion, biceps avulsion, radial nerve branches', 'Anterolateral approach', 'Lateral half of the joint and proximal third of the anterior radius; extensile.'],
        ['Radial head fracture, excision or replacement', 'Posterolateral approach (anconeus / extensor carpi ulnaris)', 'Designed only for the radial head; cannot go below the annular ligament.'],
        ['Median nerve, brachial or radial artery in front of the elbow', 'Anterior approach to the cubital fossa', 'For neurovascular structures; steps not covered here.']
      ], H3),
      ifthen('Forearm', [
        ['Radius, any level, wide exposure', 'Anterior (Henry) approach', 'Whole length of the radius; supinator stripped subperiosteally protects the posterior interosseous nerve.'],
        ['Radius, dorsal plate on the tension side, or the posterior interosseous nerve itself', 'Posterior approach', 'Needs the nerve found and kept in view.'],
        ['Ulna shaft, nonunion, osteotomy', 'Direct approach on the subcutaneous border', 'Plane between extensor carpi ulnaris and flexor carpi ulnaris; stay on the bone.']
      ], H4),
      table('Limits', ['Approach', 'Limit'], [
        ['Posterior elbow', 'Not more proximal than the distal third of the humerus (radial nerve)'],
        ['Posterolateral radial head', 'Not below the annular ligament; not on to the radial shaft'],
        ['Henry', 'Full length of radius; distal extension to the wrist; proximal extension to the elbow rarely needed'],
        ['Anterolateral elbow', 'Can join the anterolateral humerus and the anterior radius, shoulder to wrist']
      ], H3),
      p('Single source: no disagreement to show. Where two approaches reach the same bone, the source lists the uses and dangers of each; it does not give outcome data comparing them.'),
      link('/topic/trauma-distal-humerus-guide', 'Distal humerus fracture'),
      link('/topic/trauma-olecranon-guide', 'Olecranon fracture'),
      link('/topic/trauma-radial-head-guide', 'Radial head fracture'),
      link('/topic/trauma-both-bones-guide', 'Forearm shaft fractures')
    ] },
    { id: 'posterior', title: 'Elbow: posterior approach', refs: ['hop4-ch3'], blocks: [
      quickFig('tr-ap-el-post-uln', 'Ulnar nerve dissected out and held with a tape (not for retraction); olecranon predrilled before a V-shaped osteotomy.', HOP('3-3', '114')),
      facts(
        ['No true internervous plane: the approach detaches the extensor mechanism; the triceps nerve supply enters well above the field.', 'Hoppenfeld ch. 3.'],
        ['Prone, padded, tourniquet as high as possible, arm abducted 90 degrees over a small sandbag so the forearm hangs.', 'Hoppenfeld ch. 3, position.'],
        ['Do not carry the dissection above the distal fourth of the humerus: the radial nerve crosses there.', 'Hoppenfeld ch. 3, dangers.']
      ),
      fig('tr-ap-el-post-pos', 'Prone with the arm abducted and the forearm hanging.', HOP('3-1', '112')),
      fig('tr-ap-el-post-inc', 'Incision from 5 cm above the olecranon, curved round its lateral side, back over the ulnar subcutaneous border.', HOP('3-2', '113')),
      fig('tr-ap-el-post-osteo', 'Olecranon osteotomy completed and retracted proximally with the triceps.', HOP('3-4', '115')),
      fig('tr-ap-el-post-exp', 'Distal humerus exposed by subperiosteal dissection round the medial and lateral borders.', HOP('3-5', '116')),
      how(['Incision', '5 cm above the olecranon in the midline, curve laterally round the tip, then medially over the ulna: moves the scar off the implant and the weight-bearing tip.']),
      how(['Nerve', 'Open the fascia over the ulnar nerve in its groove, dissect it free and tape it; some surgeons routinely transpose it anteriorly at closure.']),
      how(['Osteotomy', 'Drill and tap first if a screw will be used; score the bone; V-shape; cut nearly through and snap the last cortex so the surfaces key together.']),
      how(['Close', 'Realign the olecranon carefully; fractures fit like a jigsaw, osteotomies have flat surfaces and are harder.']),
      pearl('Enlarge distally along the subcutaneous border of the ulna to expose its whole length. (Hoppenfeld ch. 3)')
    ] },
    { id: 'medial', title: 'Elbow: medial approach', refs: ['hop4-ch3'], blocks: [
      quickFig('tr-ap-el-med-plane', 'Internervous plane: brachialis (musculocutaneous) with triceps (radial) above, and brachialis with pronator teres (median) below.', HOP('3-8', '118')),
      facts(
        ['Uses: loose bodies (now usually arthroscopic), coronoid fixation (rarely indicated), medial condyle and epicondyle fractures.', 'Hoppenfeld ch. 3.'],
        ['The ulnar nerve crosses the field; the median nerve and the brachial artery are also at risk.', 'Hoppenfeld ch. 3.'],
        ['Poor access to the lateral side: not for routine exploration of the elbow.', 'Hoppenfeld ch. 3.']
      ),
      fig('tr-ap-el-med-pos', 'Arm abducted and fully externally rotated, elbow flexed 90 degrees, so the medial epicondyle faces forwards.', HOP('3-6', '117')),
      fig('tr-ap-el-med-inc', 'Curved 8 to 10 cm incision centred on the medial epicondyle.', HOP('3-7', '118')),
      fig('tr-ap-el-med-uln', 'Ulnar nerve isolated through the length of the incision.', HOP('3-10', '119')),
      fig('tr-ap-el-med-epi', 'Medial epicondyle osteotomy; the medial collateral ligament stays on the epicondyle.', HOP('3-12', '120')),
      how(['Nerve first', 'Open the fascia over the ulnar nerve proximal to the epicondyle and free it along the incision.']),
      how(['Interval', 'Retract the pronator teres medially off the brachialis, protecting the median nerve that enters the pronator near its midline.']),
      how(['Osteotomy', 'Retract the ulnar nerve inferiorly, place an elevator beneath the medial collateral ligament so it stays with the epicondyle, then osteotomise.'])
    ] },
    { id: 'anterolateral', title: 'Elbow: anterolateral approach', refs: ['hop4-ch3'], blocks: [
      quickFig('tr-ap-el-al-rn', 'The radial nerve is found between brachialis and brachioradialis and followed to its three branches.', HOP('3-18', '124')),
      facts(
        ['Exposes the lateral half of the joint, the capitulum and the proximal third of the anterior radius; can be extended to link the anterolateral humerus and the anterior radius.', 'Hoppenfeld ch. 3.'],
        ['Plane: brachialis (musculocutaneous) and brachioradialis (radial) proximally; brachioradialis and pronator teres (median) distally.', 'Hoppenfeld ch. 3, Fig. 3-16.'],
        ['Find the radial nerve in the oblique plane between brachialis and brachioradialis before the interval is opened up; ligate the recurrent radial branches.', 'Hoppenfeld ch. 3.']
      ),
      fig('tr-ap-el-al-pos', 'Supine with the arm on an arm board.', HOP('3-14', '122')),
      fig('tr-ap-el-al-inc', 'Incision along the biceps border, curved laterally at the joint, then down the medial border of brachioradialis.', HOP('3-15', '123')),
      fig('tr-ap-el-al-plane', 'Internervous planes of the approach.', HOP('3-16', '123')),
      fig('tr-ap-el-al-capit', 'Capsule opened between the radial nerve (lateral) and brachialis (medial) to see the capitulum; supinator reflected for the proximal radius.', HOP('3-20', '126')),
      how(['Skin nerve', 'Identify and protect the lateral antebrachial cutaneous nerve in the distal arm.']),
      how(['Joint', 'Incise the anterior capsule between the radial nerve (laterally) and brachialis (medially).']),
      how(['Proximal radius', 'Fully supinate; incise the origin of supinator down to bone just lateral to the biceps tendon; strip it subperiosteally.'])
    ] },
    { id: 'radialhead', title: 'Elbow: radial head approach', refs: ['hop4-ch3'], blocks: [
      quickFig('tr-ap-el-rh-pin', 'The posterior interosseous nerve lies in supinator and may touch the radial neck; keep retractors on bone and the forearm pronated.', HOP('3-34', '137')),
      facts(
        ['For all surgery of the radial head, including excision and prosthetic replacement; cannot be extended below the annular ligament without risking the posterior interosseous nerve.', 'Hoppenfeld ch. 3.'],
        ['Internervous plane: anconeus (radial nerve) and extensor carpi ulnaris (posterior interosseous nerve); proximally the two share an aponeurosis.', 'Hoppenfeld ch. 3, Fig. 3-31.'],
        ['In trauma the interval is hard to see: it is safe to dissect straight down to the lateral epicondyle, which is always palpable.', 'Hoppenfeld ch. 3.']
      ),
      fig('tr-ap-el-rh-pos', 'Supine with the arm across the chest and the forearm pronated.', HOP('3-29', '133')),
      fig('tr-ap-el-rh-inc', 'Curved incision from the posterior lateral epicondyle to the posterior border of the ulna about 6 cm below the olecranon tip, or a 5 cm longitudinal incision over the radial head.', HOP('3-30', '134')),
      fig('tr-ap-el-rh-plane', 'Interval between anconeus and extensor carpi ulnaris.', HOP('3-31', '135')),
      fig('tr-ap-el-rh-deep', 'Elbow capsule opened to show capitulum, radial head and annular ligament.', HOP('3-33', '136')),
      how(['Landmark', 'The radial head is felt in the depression 2.5 cm distal to the lateral epicondyle, moving as the forearm is rotated.']),
      how(['Deep', 'Fully pronate to move the posterior interosseous nerve away; open the capsule longitudinally but not too far forwards, where the radial nerve crosses the capsule.']),
      warn('Do not continue below the annular ligament and do not retract hard distally or anteriorly.')
    ] },
    { id: 'henry', title: 'Forearm: Henry (anterior) approach to the radius', refs: ['hop4-ch4'], blocks: [
      quickFig('tr-ap-fa-hen-plane', 'Proximally the plane is brachioradialis (radial nerve) and pronator teres (median nerve); distally brachioradialis and flexor carpi radialis.', HOP('4-3', '150')),
      facts(
        ['Exposes the whole length of the radius; the posterior interosseous nerve is protected by stripping supinator off the radius subperiosteally and using the muscle as a shield.', 'Hoppenfeld ch. 4.'],
        ['Use a tourniquet but do not fully exsanguinate: venous blood left in the arm makes vessels easier to identify.', 'Hoppenfeld ch. 4, position.'],
        ['Superficial radial nerve runs under brachioradialis; the radial artery lies under it in the middle of the forearm.', 'Hoppenfeld ch. 4, dangers.']
      ),
      fig('tr-ap-fa-hen-pos', 'Supine, arm on an arm board, forearm supinated.', HOP('4-1', '149')),
      fig('tr-ap-fa-hen-inc', 'Straight incision from the elbow flexor crease, lateral to the biceps tendon, to the radial styloid.', HOP('4-2', '149')),
      fig('tr-ap-fa-hen-sup', 'Proximal third: supinate fully and detach supinator from the radius subperiosteally.', HOP('4-7', '153')),
      fig('tr-ap-fa-hen-dist', 'Distal third: pronator quadratus and flexor pollicis longus lifted medially off the radius.', HOP('4-10', '154')),
      table('Which muscle to detach, by level', ['Level', 'Forearm', 'Do'], [
        ['Proximal third', 'Fully supinated', 'Detach supinator insertion, strip subperiosteally'],
        ['Middle third', 'Pronated', 'Detach pronator teres insertion and the origin of flexor digitorum superficialis; strip medially'],
        ['Distal third', 'Partly supinated', 'Incise periosteum lateral to pronator quadratus and flexor pollicis longus; lift them medially']
      ], H4),
      how(['Vessels', 'Ligate the recurrent radial arteries to mobilise the artery and the superficial radial nerve.']),
      warn('Posteriorly placed retractors at the radial neck can compress the posterior interosseous nerve against the bone.')
    ] },
    { id: 'ulna', title: 'Forearm: ulna and posterior radius', refs: ['hop4-ch4'], blocks: [
      quickFig('tr-ap-fa-ul-plane', 'Ulna: plane between extensor carpi ulnaris (posterior interosseous nerve) and flexor carpi ulnaris (ulnar nerve); the two share an aponeurosis on the bone.', HOP('4-21', '167')),
      facts(
        ['Ulna: cut directly onto the subcutaneous border, centre the incision on the fracture; extensor carpi ulnaris fibres usually have to be detached from the aponeurosis.', 'Hoppenfeld ch. 4.'],
        ['Straying to the flexor side of the ulna endangers the ulnar nerve and artery.', 'Hoppenfeld ch. 4, dangers.'],
        ['Posterior radius: plane between extensor carpi radialis brevis and extensor digitorum communis; the nerve must be identified before the proximal third is exposed.', 'Hoppenfeld ch. 4.']
      ),
      fig('tr-ap-fa-ul-pos', 'Ulna: supine with the arm across the chest.', HOP('4-19', '166')),
      fig('tr-ap-fa-ul-inc', 'Longitudinal incision over the subcutaneous border of the ulna.', HOP('4-20', '166')),
      fig('tr-ap-fa-pr-pos', 'Posterior radius: arm across the chest, forearm pronated or supinated to bring the dorsum into view.', HOP('4-25', '171')),
      fig('tr-ap-fa-pr-inc', 'Incision from just in front of the lateral epicondyle to just distal to Lister’s tubercle, centred on the fracture.', HOP('4-26', '172')),
      fig('tr-ap-fa-pr-pin', 'Posterior interosseous nerve in the substance of supinator.', HOP('4-30', '174')),
      how(['Find the nerve', 'Either follow it from proximal to distal after detaching the origin of extensor carpi radialis brevis, or from where it emerges (about 1 cm proximal to the distal edge of supinator) back through the muscle.']),
      how(['Then', 'Supinate fully, detach the supinator insertion and strip it subperiosteally to expose the proximal third.']),
      pearl('The dorsal plate sits on the tension side of the radius; the posterior approach gives access to it. (Hoppenfeld ch. 4)')
    ] }
  ]
});
