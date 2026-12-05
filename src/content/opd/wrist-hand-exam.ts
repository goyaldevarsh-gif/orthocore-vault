import type { Topic } from '../types';
import { DRAFT } from '../review';

export const wristHandExam: Topic = {
  id: 'wrist-hand-examination',
  dept: 'opd',
  title: 'Wrist and Hand Examination and Special Tests',
  summary: 'Look, feel, move, then the nerve screen and the tests for carpal tunnel, De Quervain, thumb, DRUJ, TFCC and carpal instability.',
  aliases: ['Phalen', 'reverse Phalen', 'Durkan', 'carpal tunnel', 'Finkelstein', 'Eichhoff', 'De Quervain', 'Allen test', 'gamekeeper thumb', 'skier thumb', 'Bunnell-Littler', 'piano key', 'TFCC', 'fovea sign', 'DRUJ', 'scapholunate', 'Kirk Watson', 'Froment', 'snuffbox', 'grind test', 'first CMC'],
  tags: ['OPD', 'wrist', 'hand', 'examination', 'special tests'],
  order: 5,
  review: {
    ...DRAFT,
    checkpoints: ['Methods follow Pandey & Shah, Musculoskeletal Examination 2e, Ch. 6 (pp. 168-184); consultant to confirm the preferred set.']
  },
  references: ['pandey2022', 'rockwood10', 'campbell14'],
  related: ['msk-exam-approach', 'neurovascular-assessment', 'slabs-and-casts'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      quick: [
        { t: 'steps', items: [
          { title: 'Look', text: 'Wrist deformity and swelling (ganglion is common); palmar and dorsal hand; Dupuytren contracture; wasting of thenar, hypothenar and interossei; finger deformity; nails and pulps.' },
          { title: 'Feel', text: 'Warmth, then sequential tenderness around the wrist: anatomical snuffbox (scaphoid), radial styloid, Lister tubercle, DRUJ, lunate, ulnar styloid, fovea (between ulnar styloid and FCU: TFCC), ECU and FCU tendons, dorsal joint line.' },
          { title: 'Move', text: 'Active and passive range at the wrist, thumb, MCP and IP joints; compare with the other side.' },
          { title: 'Nerve screen', text: 'Ulnar: abduct the fingers against resistance, Froment sign. Median: thumb IP and index DIP flexion (OK sign, anterior interosseous); palmar abduction of the thumb (pen test, recurrent branch). Radial: extension at the wrist, MCP and thumb IP.' },
          { title: 'Vascular', text: 'Radial and ulnar pulses, capillary refill and Allen test.' },
          { title: 'Special tests', text: 'By the condition you suspect (below).' }
        ] },
        { t: 'pearl', text: 'Snuffbox tenderness after a fall on the outstretched hand is a scaphoid fracture until proven otherwise, even with a normal first X-ray.' }
      ]
    },
    {
      id: 'tests',
      kind: 'assessment',
      title: 'Special Tests',
      quick: [
        { t: 'table', head: ['Condition', 'Test', 'Method and reading'], rows: [
          ['Carpal tunnel syndrome', 'Phalen; reverse Phalen; Durkan', 'Phalen: both wrists fully flexed, backs of the hands together, tingling or numbness in the median territory within 60 seconds. Reverse Phalen: wrists fully extended, palms together, 60 seconds. Durkan (median nerve compression): thumb pressure over the flexor retinaculum for 30 seconds; the most sensitive test.'],
          ['De Quervain tenosynovitis', 'Finkelstein; Eichhoff', 'Eichhoff: thumb flexed inside the fist, then ulnar deviate the wrist; sharp pain along the radial border of the wrist. Pain 5 cm above the wrist on the dorsoradial side suggests intersection syndrome instead.'],
          ['First CMC arthritis', 'Grind test', 'Hold the thumb, apply axial load and rotation while the wrist is stable; pain suggests first CMC arthritis.'],
          ['Radial and ulnar artery', 'Allen test', 'Compress both arteries, open and close the fist until the hand blanches, release one artery at a time and watch the hand turn pink.'],
          ['Thumb MCP collateral ligaments', 'Stress test at 0° and 30° flexion', 'Radial deviation of the proximal phalanx tests the ulnar collateral ligament (gamekeeper or skier thumb); ulnar deviation tests the radial collateral. Pain or abnormal opening suggests injury.'],
          ['PIP stiffness', 'Bunnell–Littler', 'Compare PIP flexion with the MCP extended (ROM 1) and flexed (ROM 2). ROM 2 greater: intrinsic muscle tightness. Equal: capsular tightness. ROM 2 less: extrinsic tightness.'],
          ['DRUJ instability', 'Piano key; table-top', 'Forearm in mid-prone, steady the radius and ballot the ulna dorsally and volarly, in pronation and supination. About 3 mm dorsal and 5 mm volar translation is normal in neutral. Excess or crepitus: instability or arthritis.'],
          ['TFCC injury', 'Ulnar deviation with pronation; fovea sign; grind', 'Pain on the ulnar side of the wrist; tenderness at the fovea; pain on compressing and rotating the forearm. DRUJ and TFCC injuries often occur together.'],
          ['Scapholunate instability', 'Kirk Watson (scaphoid shift)', 'Thumb on the scaphoid tuberosity as the wrist moves from ulnar to radial deviation. Abnormal if the scaphoid subluxes dorsally with pain or a clunk.']
        ] },
        { t: 'warning', text: 'Always compare with the normal side and combine tests with the history. Carpal tunnel is a clinical diagnosis; confirm with nerve conduction when surgery is planned.' }
      ],
      refs: ['pandey2022', 'rockwood10', 'campbell14']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'Which test is the most sensitive for carpal tunnel syndrome?',
            options: ['Reverse Phalen', 'Phalen', 'Durkan median nerve compression', 'Allen'],
            answer: 2,
            explain: 'Direct thumb compression over the flexor retinaculum for 30 seconds is described as the most sensitive.'
          },
          {
            q: 'What does tenderness at the fovea (between the ulnar styloid and FCU) suggest?',
            options: ['Scaphoid fracture', 'TFCC injury', 'Lunate necrosis', 'De Quervain disease'],
            answer: 1,
            explain: 'Foveal tenderness is a sign of TFCC injury.'
          },
          {
            q: 'What does the Eichhoff test look for?',
            options: ['De Quervain tenosynovitis', 'Carpal tunnel syndrome', 'DRUJ instability', 'Radial artery patency'],
            answer: 0,
            explain: 'Sharp radial wrist pain with thumb in the fist and ulnar deviation suggests De Quervain tenosynovitis.'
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
          'Look, feel (snuffbox to fovea), move, nerves, tests.',
          'Carpal tunnel: Phalen, reverse Phalen, Durkan.',
          'De Quervain: Eichhoff. Ulnar side: piano key, fovea, ulnar deviation.',
          'Snuffbox tenderness after a fall: treat as a scaphoid fracture.'
        ] }
      ]
    }
  ]
};
