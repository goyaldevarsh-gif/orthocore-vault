import type { Topic } from '../types';
import { DRAFT } from '../review';

export const elbowForearmApproaches: Topic = {
  id: 'elbow-forearm-approaches',
  dept: 'anatomy',
  title: 'Approaches to the Elbow, Forearm and Wrist',
  summary: 'Posterior, lateral and medial elbow, Henry and Thompson for the radius, subcutaneous ulna, volar and dorsal wrist: which nerve decides each one.',
  aliases: ['Henry approach', 'Thompson approach', 'Kocher approach', 'Kaplan approach', 'olecranon osteotomy', 'triceps split', 'posterior interosseous nerve', 'radial head approach', 'volar approach radius', 'dorsal approach wrist', 'ulna approach', 'Boyd approach', 'scaphoid approach', 'carpal tunnel'],
  tags: ['approaches', 'elbow', 'forearm', 'wrist', 'anatomy', 'OT'],
  order: 4,
  review: {
    ...DRAFT,
    checkpoints: ['Planes follow Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics 4e, Chs 3, 4 and 5 (paraphrased, no page-level check). Pronation and supination rules for protecting the posterior interosseous nerve and the olecranon osteotomy detail are standard teaching: consultant to confirm.']
  },
  references: ['hoppenfeld4'],
  related: ['olecranon-fracture', 'radial-head-fracture', 'forearm-shaft-fracture', 'distal-radius-fracture', 'scaphoid-fracture', 'distal-humerus-fracture', 'forearm-orif'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Which approach',
      quick: [
        { t: 'table', head: ['Region', 'Approach', 'Plane', 'Nerve at risk'], rows: [
          ['Elbow, posterior', 'Triceps split, triceps reflection or olecranon osteotomy', 'Midline posterior; ulnar nerve found and protected medially', 'Ulnar nerve'],
          ['Elbow, lateral', 'Kocher (anconeus and extensor carpi ulnaris)', 'Radial head, capitellum, lateral ligament', 'Posterior interosseous nerve if the plane goes anterior; keep forearm pronated'],
          ['Elbow, medial', 'Between flexor-pronator and brachialis, or flexor carpi ulnaris', 'Coronoid, medial collateral ligament, medial epicondyle', 'Ulnar nerve, median nerve'],
          ['Radius, volar', 'Henry (brachioradialis and flexor carpi radialis)', 'Whole radius', 'Radial artery, superficial radial nerve, posterior interosseous nerve proximally'],
          ['Radius, dorsal', 'Thompson (extensor digitorum and extensor carpi radialis brevis)', 'Proximal and mid radius', 'Posterior interosseous nerve'],
          ['Ulna', 'Subcutaneous border, between flexor and extensor carpi ulnaris', 'Whole shaft', 'Dorsal ulnar sensory branch distally'],
          ['Wrist, volar', 'Between flexor carpi radialis and radial artery', 'Distal radius plating', 'Palmar cutaneous branch of median nerve, radial artery'],
          ['Wrist, dorsal', 'Third and fourth compartments, or Lister tubercle', 'Dorsal plating, carpus', 'Extensor pollicis longus, superficial radial nerve']
        ] },
        { t: 'pearl', text: 'Most arm approaches are chosen to keep one nerve safe. Pronate for the posterior interosseous nerve, supinate to keep the radial artery clear, and always find the ulnar nerve before working medially or posteriorly at the elbow.' }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'elbow',
      kind: 'surgical',
      title: 'Elbow',
      quick: [
        { t: 'steps', items: [
          { title: 'Posterior', text: 'Lateral decubitus or supine with the arm across the chest or on a bolster, tourniquet on. Midline incision curving laterally to the olecranon tip. Find the ulnar nerve in the cubital tunnel and protect it. Go through triceps (split, reflect or olecranon osteotomy for articular distal humerus fractures).' },
          { title: 'Lateral (Kocher)', text: 'Incision from the lateral epicondyle towards the radial head. Develop the interval between anconeus and extensor carpi ulnaris. Pronate the forearm to bring the posterior interosseous nerve away from the radial neck.' },
          { title: 'Medial', text: 'Incision over the medial epicondyle. Identify the ulnar nerve. Work between flexor carpi ulnaris and the flexor-pronator mass for the coronoid.' }
        ] },
        { t: 'warning', text: 'An olecranon osteotomy needs a chevron cut and planned fixation (tension band or plate) before the cut. Do not finish the cut with a saw; crack the last cortex so the joint surface is not damaged.' }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'forearm',
      kind: 'surgical',
      title: 'Radius, ulna and wrist',
      quick: [
        { t: 'p', text: 'Henry approach: incision from the biceps tendon to the radial styloid. Between brachioradialis and flexor carpi radialis distally (radial artery between), and between brachioradialis and pronator teres more proximally. Supinate the proximal radius to move the posterior interosseous nerve away.' },
        { t: 'p', text: 'Thompson approach: from the lateral epicondyle to Lister tubercle. Between extensor carpi radialis brevis and extensor digitorum communis. The posterior interosseous nerve lies within supinator, so do not retract supinator off the radius without seeing the nerve.' },
        { t: 'p', text: 'Ulna: plate on the subcutaneous border through the interval between flexor and extensor carpi ulnaris; no major nerve in the way proximally.' },
        { t: 'p', text: 'Volar distal radius: incision radial to flexor carpi radialis, retract it ulnarly with the median nerve, reflect pronator quadratus radially and plate.' }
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
            q: 'During a Kocher approach to the radial head, which forearm position helps keep the posterior interosseous nerve away from the surgical field?',
            options: ['Full supination', 'Pronation', 'Wrist extension', 'Elbow extension only'],
            answer: 1,
            explain: 'Pronation moves the nerve distally and anteriorly, away from the radial neck.'
          },
          {
            q: 'In the Henry approach the superficial radial nerve lies under which muscle?',
            options: ['Brachioradialis', 'Pronator teres', 'Flexor carpi radialis', 'Supinator'],
            answer: 0,
            explain: 'The superficial radial nerve runs under brachioradialis and is protected if that muscle is retracted laterally.'
          },
          {
            q: 'For an intra-articular distal humerus fracture, which posterior exposure gives the best articular view?',
            options: ['Kocher', 'Olecranon osteotomy', 'Medial approach', 'Henry'],
            answer: 1,
            explain: 'Chevron olecranon osteotomy opens the joint widely; triceps-sparing options trade visibility for preserving the extensor mechanism.'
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
          'Ulnar nerve first at the elbow; posterior interosseous nerve for lateral and dorsal radius.',
          'Henry is anterior and extensile; Thompson is dorsal and risks the posterior interosseous nerve.',
          'Pronate for Kocher, supinate for the proximal volar radius.'
        ] }
      ]
    }
  ]
};
