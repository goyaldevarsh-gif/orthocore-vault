import type { Topic } from '../types';
import { DRAFT } from '../review';

export const shoulderApproaches: Topic = {
  id: 'shoulder-approaches',
  dept: 'anatomy',
  title: 'Surgical Approaches to the Shoulder and Humerus',
  summary: 'Deltopectoral, deltoid-split and posterior shoulder approaches, plus anterolateral and posterior humeral shaft: plane, position and the nerve you must not lose.',
  aliases: ['deltopectoral approach', 'anterior approach shoulder', 'deltoid split', 'posterior approach shoulder', 'humerus approach', 'anterolateral approach humerus', 'posterior approach humerus', 'triceps split', 'radial nerve spiral groove', 'axillary nerve', 'musculocutaneous nerve', 'cephalic vein', 'beach chair position'],
  tags: ['approaches', 'shoulder', 'humerus', 'anatomy', 'OT'],
  order: 3,
  review: {
    ...DRAFT,
    checkpoints: ['Paraphrased from Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics 4e, Ch. 1 (shoulder) and Ch. 2 (humerus). The deltoid-split distances and the humeral shaft planes are standard teaching, not checked against a cited page: consultant to confirm against the unit\'s technique.']
  },
  references: ['hoppenfeld4'],
  related: ['proximal-humerus-fracture', 'humeral-shaft-fracture', 'shoulder-dislocation', 'ot-checklist-positioning', 'shoulder-examination'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Which approach',
      quick: [
        { t: 'table', head: ['Approach', 'Interval', 'Use', 'Nerve to protect'], rows: [
          ['Deltopectoral (anterior)', 'Deltoid (axillary) and pectoralis major (pectoral nerves). Cephalic vein runs in the groove.', 'Proximal humerus plating, arthroplasty, anterior stabilisation, biceps, sepsis drainage', 'Axillary nerve below subscapularis; musculocutaneous nerve under the conjoint tendon'],
          ['Deltoid split (lateral)', 'Between anterior and middle deltoid, no true internervous plane', 'Minimal-access plating, nail entry, cuff repair', 'Axillary nerve about 5 cm below the acromion edge: do not split further'],
          ['Posterior shoulder', 'Infraspinatus and teres minor', 'Posterior glenoid and posterior instability', 'Axillary nerve and posterior circumflex vessels at the lower border of teres minor; suprascapular nerve above'],
          ['Anterolateral humerus', 'Biceps and brachialis, brachialis split for the distal part', 'Proximal to mid shaft plating', 'Radial nerve lateral and distal, musculocutaneous nerve medial'],
          ['Posterior humerus', 'Triceps split or lateral and long head', 'Distal and mid shaft, nerve exploration', 'Radial nerve in the spiral groove, ulnar nerve distally']
        ] },
        { t: 'pearl', text: 'Name the nerve before you cut: axillary for the shoulder, radial for the shaft, musculocutaneous for the front of the arm.' }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'deltopectoral',
      kind: 'surgical',
      title: 'Deltopectoral',
      quick: [
        { t: 'steps', items: [
          { title: 'Position', text: 'Supine with the head of the table raised 30 to 45 degrees (beach chair) to reduce venous bleeding. A bolster under the medial scapula pushes the shoulder forward. Drape the arm free. Check that the image intensifier can see the joint before you drape.' },
          { title: 'Incision', text: 'About 10 to 15 cm straight along the deltopectoral groove, starting just above the coracoid process. The coracoid is felt about an inch below the clavicle, deep under pectoralis major.' },
          { title: 'Groove', text: 'Find the cephalic vein. Keep it with the deltoid (most surgeons) or with pectoralis. Control the skin and subcutaneous bleeding before going deeper.' },
          { title: 'Deep', text: 'Retract deltoid laterally and pectoralis medially. Incise the clavipectoral fascia lateral to the conjoint tendon. Externally rotate to put subscapularis on stretch; the anterior circumflex vessels at its lower border (the three sisters) need ligation.' },
          { title: 'Joint', text: 'Divide subscapularis (tenotomy or lesser tuberosity osteotomy) 1 cm from its insertion with the arm externally rotated, then open the capsule.' }
        ] },
        { t: 'redflag', title: 'Structures at risk', items: [
          'Axillary nerve at the lower border of subscapularis, close to the capsule: keep external rotation and stay on the muscle',
          'Musculocutaneous nerve enters coracobrachialis 5 to 8 cm below the coracoid: avoid strong retraction of the conjoint tendon',
          'Cephalic vein and anterior circumflex humeral vessels: bleeding',
          'Long head of biceps lies in the groove between the tuberosities; it guides you to the rotator interval'
        ] },
        { t: 'warning', text: 'Do not retract the conjoint tendon hard or dissect medial to it. The musculocutaneous nerve and the brachial plexus are there.' }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'lateral-posterior',
      kind: 'surgical',
      title: 'Deltoid split and posterior',
      quick: [
        { t: 'p', text: 'Deltoid split: incision from the lateral acromion edge distally 5 cm, split the raphe between the anterior and middle thirds. Place a stay suture at the lower end of the split so the muscle does not tear down onto the axillary nerve, which crosses roughly 5 cm below the acromion.' },
        { t: 'p', text: 'Posterior shoulder: lateral decubitus or prone. Incision along the spine of the scapula then distally. Detach deltoid from the spine if needed, then go between infraspinatus (suprascapular nerve) and teres minor (axillary nerve). Stay medial to the lower border of teres minor.' },
        { t: 'redflag', title: 'Do not cross', items: [
          'Deltoid split lower than 5 cm from the acromion',
          'Suprascapular nerve in the spinoglenoid notch about 2 cm medial to the glenoid rim when working medially'
        ] }
      ],
      detailed: [
        { t: 'p', text: 'The deltoid-split distance of 5 cm is the commonly taught safe zone; the nerve position varies with arm position and body size, so check on the table with the arm at the side.' }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'humerus',
      kind: 'surgical',
      title: 'Humeral shaft',
      quick: [
        { t: 'table', head: ['Level', 'Plane', 'Radial nerve'], rows: [
          ['Proximal third (anterolateral)', 'Extends the deltopectoral approach. Deltoid insertion elevated, shaft exposed.', 'Not usually seen'],
          ['Middle third (anterolateral)', 'Between biceps (medial) and brachialis. Split brachialis in its centre: medial half is musculocutaneous, lateral half is radial nerve.', 'Crosses lateral and distal; seen between brachialis and brachioradialis'],
          ['Middle and distal (posterior)', 'Split the long head of triceps or go between the long and lateral heads.', 'Runs in the spiral groove; identify and protect before any deep work']
        ] },
        { t: 'pearl', text: 'Anterolateral works best for plating fractures where the radial nerve must be seen distally. Posterior approach is easier for distal-third fractures and for exploration of a nerve palsy.' },
        { t: 'warning', text: 'The radial nerve pierces the lateral intermuscular septum about 10 to 15 cm above the lateral epicondyle. Plate positions and long screws near that point put it at risk.' }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'During a deltopectoral approach for a plate on the proximal humerus you split the deltoid distally to place a screw. Which nerve is at risk?',
            options: ['Suprascapular nerve', 'Axillary nerve', 'Long thoracic nerve', 'Musculocutaneous nerve'],
            answer: 1,
            explain: 'The axillary nerve runs below the capsule and across the deltoid undersurface about 5 cm below the acromion.'
          },
          {
            q: 'You expose the middle third of the humerus anterolaterally and split brachialis. Which nerve supplies the lateral half?',
            options: ['Musculocutaneous nerve', 'Radial nerve', 'Median nerve', 'Axillary nerve'],
            answer: 1,
            explain: 'Brachialis has dual supply: musculocutaneous to the medial half and radial to the lateral half, which is why it can be split.'
          },
          {
            q: 'A patient needs a posterior approach to a distal third humeral shaft fracture. What do you identify and protect first?',
            options: ['Ulnar nerve only', 'Radial nerve in the spiral groove', 'Median nerve', 'Cephalic vein'],
            answer: 1,
            explain: 'The radial nerve winds around the shaft behind the humerus under the lateral head of triceps and must be seen before deep dissection.'
          }
        ] }
      ]
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'Deltopectoral is the workhorse: cephalic vein in the groove, axillary nerve below subscapularis.',
          'Deltoid split: stay within about 5 cm of the acromion.',
          'Shaft: radial nerve is the structure that decides the approach.'
        ] }
      ]
    }
  ]
};
