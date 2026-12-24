import { HOPPENFELD_FIG as HOP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, table, warn } from './kit';

const H5 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapter 5 (The Wrist and Hand).';

export const traumaApproachC = pack({
  id: 'trauma-approach-wrist-scaphoid-guide', title: 'Approaches: Wrist and Scaphoid', place: 'traumaApproachC', updated: '2026-12-24',
  summary: 'Surgical exposures of the wrist for fractures: dorsal approach, volar approach, and the volar and dorsolateral approaches to the scaphoid, with the radial artery, superficial radial nerve and median nerve branches as the key dangers',
  aliases: ['dorsal approach wrist', 'volar approach wrist', 'scaphoid approach', 'volar scaphoid approach', 'dorsolateral scaphoid approach', 'superficial radial nerve', 'radial artery wrist', 'carpal tunnel approach', 'distal radius approach', 'extensor retinaculum', 'palmar cutaneous branch', 'perilunate approach', 'scaphoid blood supply'],
  badges: ['Approach', 'Operative'],
  basis: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed., chapter 5 (wrist) with chapter 4 for the distal radius (single anatomical source)',
  tagline: 'Wrist: dorsal for the carpus and tendons, volar for the front of the radius and carpus. Scaphoid: volar keeps the dorsal blood supply, dorsolateral risks the superficial radial nerve; a screw may need both.',
  stats: [
    ['Radial artery', 'Lies at the lateral edge of the volar scaphoid wound: find it early', 'warn', 'Hoppenfeld ch. 5, volar approach to the scaphoid.'],
    ['Superficial radial n.', 'Sits directly over extensor pollicis longus at the snuff-box: easy to cut', 'warn', 'Hoppenfeld ch. 5, dorsolateral approach to the scaphoid.'],
    ['Distal two thirds', 'The volar scaphoid approach shows the distal two thirds; dorsiflex the wrist for the proximal pole', 'info', 'Hoppenfeld ch. 5.'],
    ['Volar plate', 'Volar approaches are now usually preferred for plating distal radius fractures', 'info', 'Hoppenfeld ch. 5, dorsal approach to the wrist.']
  ],
  look: [
    'Which side is the fragment on: dorsal lip, volar lip, scaphoid pole?',
    'Where do the radial artery and the radial nerve branches run?',
    'Will one approach hold the implant, or does a screw need two?'
  ],
  act: [
    'Distal radius plate: volar, using the distal end of the Henry approach',
    'Scaphoid: volar between FCR and radial artery; add dorsolateral if a screw needs it',
    'Dorsal lip or perilunate: dorsal wrist approach'
  ],
  flags: [
    'The superficial radial nerve branches cross the interval between EPL and EPB, superficial to the tendons',
    'Dorsal plates irritate the extensor tendons'
  ],
  numbers: ['Dorsal incision 3 cm above to 5 cm below the wrist joint', 'Volar scaphoid incision 2 to 3 cm', 'S-shaped incision from first metacarpal base to 3 cm above the snuff-box'],
  key: [
    ['The volar approach to the scaphoid avoids the dorsal blood supply to the proximal half and the superficial radial nerve; it endangers the radial artery.', 'Hoppenfeld ch. 5, volar approach to the scaphoid.'],
    ['Scaphoid screw insertion can need a combined dorsal and volar approach; bone grafting can be done through the volar approach alone.', 'Hoppenfeld ch. 5.'],
    ['Plates on the dorsal distal radius frequently irritate the many extensor tendons that cross them, so volar approaches are now usually preferred for plating, particularly with locked implants.', 'Hoppenfeld ch. 5, dorsal approach, uses.']
  ],
  glance: [
    cards('Wrist and scaphoid approaches', ['Dorsal wrist', 'Carpus, dorsal radius lip, perilunate', 'Extensor tendons', 'info'], ['Volar wrist', 'Volar lip, carpus, carpal tunnel', 'Median nerve branches', 'warn'], ['Volar scaphoid', 'Distal two thirds, grafting', 'Radial artery', 'warn'], ['Dorsolateral scaphoid', 'Proximal pole, with volar for screw', 'Superficial radial n.', 'warn']),
    dodont(['Identify the radial artery early in the volar scaphoid approach', 'Make the carpal tunnel incision on the ulnar side of the median nerve under direct vision', 'Dorsiflex the wrist to see the proximal scaphoid pole'], ['Cut the retinaculum blind', 'Mobilise EPL without finding the superficial radial nerve branches', 'Cross the flexion crease at a right angle on the volar side'])
  ],
  mistakes: [
    ['Dividing the flexor retinaculum without seeing it', 'The motor and palmar cutaneous branches of the median nerve vary and the superficial palmar arch lies just distal.', 'Do it under direct vision on the ulnar side of the nerve (Hoppenfeld ch. 5, volar approach).'],
    ['Cutting the superficial radial nerve branches at the snuff-box', 'They lie over extensor pollicis longus and cross the EPL/EPB interval; division gives a neuroma and numbness on the back of the hand.', 'Find and retract the branches before mobilising the tendons (Hoppenfeld ch. 5, dorsolateral scaphoid).'],
    ['Stripping the dorsal scaphoid blood supply', 'The dorsal carpal branch of the radial artery feeds the proximal fragment; damage risks necrosis.', 'Keep soft-tissue attachments; preserve those branches (Hoppenfeld ch. 5, scaphoid blood supply).']
  ],
  from: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed. (2009), chapter 5, text and figures.',
  refs: ['hop4-ch4', 'hop4-ch5'],
  verify: [
    'ATLS is not among our sources.',
    'Single source: one anatomical atlas of approaches; fracture indications are listed there but outcomes of one approach against another are not given.',
    'The midlateral approach for phalangeal fractures and the hand infection drainage chapters were not opened.',
    'Carpal tunnel steps are given as the approach to the volar carpus; for plating the distal radius the source points to the distal part of the anterior approach to the radius (see the elbow and forearm approaches page).',
    'Approaches were not cross-checked against Rockwood or AO surgical reference chapters.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', refs: ['hop4-ch5', 'hop4-ch4'], blocks: [
      ifthen('Pick the wrist approach', [
        ['Displaced dorsal lip of the radius, dorsal metacarpal dislocation, transscaphoid perilunate dislocation', 'Dorsal approach to the wrist', 'Excellent view of the dorsal carpus and extensor tendons; dorsal plates irritate tendons, so not first choice for plating.'],
        ['Distal radius with volar lip fracture, volar carpus, locked volar plate', 'Volar approach (distal end of the anterior radius approach)', 'The source names this as the most convenient route to the volar distal radius; the carpal tunnel route reaches the volar carpus.'],
        ['Scaphoid: bone graft for nonunion, or distal two thirds', 'Volar approach to the scaphoid', 'Spares the dorsal blood supply and the superficial radial nerve; radial artery at risk.'],
        ['Scaphoid screw, proximal pole, or fragment excision', 'Dorsolateral approach, often combined with volar', 'Excellent view; risk to superficial radial nerve and dorsal blood supply.']
      ], H5),
      table('Approach limits', ['Approach', 'Limit'], [
        ['Dorsal wrist', 'No internervous plane; ECRL / ECRB plane used (both radial nerve, supplied above the field)'],
        ['Volar carpal tunnel route', 'No internervous plane; true anatomical dissection of the nerves'],
        ['Volar scaphoid', 'Distal two thirds; incision extends only a limited amount proximally'],
        ['Dorsolateral scaphoid', 'Interval between EPL and EPB; no true plane but denervation does not occur']
      ], H5),
      p('Single source: no disagreement to show. Scaphoid fixation choice (cast, percutaneous or open) is on the scaphoid fracture page.'),
      link('/topic/trauma-scaphoid-guide', 'Scaphoid fracture'),
      link('/topic/trauma-dr-treatment-guide', 'Distal radius: cast, wires, plate, fixator'),
      link('/topic/trauma-approach-elbow-forearm-guide', 'Approaches: elbow and forearm', 'Henry approach to the distal radius')
    ] },
    { id: 'dorsal', title: 'Dorsal approach to the wrist', refs: ['hop4-ch5'], blocks: [
      quickFig('tr-ap-wr-dor-4th', 'Fourth compartment opened: tendons of extensor digitorum communis and extensor indicis lifted to show the radius and dorsal capsule.', HOP('5-4', '187')),
      facts(
        ['Gives access to the extensor tendons, the dorsal carpus and the dorsal proximal metacarpals; uses include open reduction of dorsal lip fractures of the radius and transscaphoid perilunate dislocation.', 'Hoppenfeld ch. 5, dorsal approach, uses.'],
        ['Incision from 3 cm proximal to 5 cm distal to the wrist joint; the pliable skin does not contract the wrist even when a crease is crossed.', 'Hoppenfeld ch. 5, incision.'],
        ['The plane between the extensor carpi radialis longus and brevis is used; both are supplied by the radial nerve proximal to the field.', 'Hoppenfeld ch. 5, internervous plane.']
      ),
      fig('tr-ap-wr-dor-pos', 'Supine, forearm pronated on an arm board.', HOP('5-1', '185')),
      fig('tr-ap-wr-dor-inc', 'Skin incision over the dorsal wrist with the extensor compartments in cross-section.', HOP('5-2', '186')),
      fig('tr-ap-wr-dor-cap', 'Capsule opened longitudinally over the radius and carpus.', HOP('5-5', '188')),
      how(['Superficial', 'Divide the fat to expose the extensor retinaculum over the six compartments.']),
      how(['Full joint exposure', 'Open the fourth compartment, lift the tendons radially and ulnarly, open the dorsal capsule; retract the ECRL and ECRB tendons radially to see the whole carpus.']),
      pearl('After closure preserve the retinaculum between the tendons and the bone ends as added protection. (Hoppenfeld ch. 5, Fig. 5-6)')
    ] },
    { id: 'volar', title: 'Volar approach to the wrist', refs: ['hop4-ch5', 'hop4-ch4'], blocks: [
      quickFig('tr-ap-wr-vol-ret', 'Median nerve identified and the retinaculum divided on the ulnar side of the nerve, over a flat instrument.', HOP('5-18', '198')),
      facts(
        ['No internervous plane: a true anatomical dissection in which the major nerves are found and kept; the tunnel must be opened through a full incision under direct vision.', 'Hoppenfeld ch. 5, volar approach.'],
        ['Uses include open reduction of certain fractures and dislocations of the distal radius and carpus, including volar lip fractures of the radius.', 'Hoppenfeld ch. 5, uses.'],
        ['For the volar surface of the distal radius, the most convenient approach is the distal part of the anterior approach to the radius.', 'Hoppenfeld ch. 5.']
      ),
      fig('tr-ap-wr-vol-pos', 'Supine, forearm supinated on a hand table.', HOP('5-13', '195')),
      fig('tr-ap-wr-vol-inc', 'Curved incision ulnar to the thenar crease, bending to the ulnar side before the wrist crease.', HOP('5-14', '196')),
      fig('tr-ap-wr-vol-nerve', 'Median nerve between palmaris longus and flexor carpi radialis, closer to palmaris longus.', HOP('5-16', '197')),
      how(['Incision', 'Start just ulnar to the thenar crease about a third of the way into the palm, curve proximally to near the wrist crease and then toward the ulnar side of the forearm so the crease is not crossed at right angles.']),
      how(['Nerves', 'The palmar cutaneous branch usually lies ulnar to flexor carpi radialis and arises about 5 cm proximal to the wrist; the motor branch is variable: cut the retinaculum ulnar to the median nerve.']),
      how(['Volar wrist joint', 'Retract the median nerve radially, mobilise the flexor tendons, open the base of the tunnel longitudinally; extend proximally to see the joint and the distal radius.']),
      warn('The superficial palmar arch crosses the palm at the level of the outstretched thumb: blind slitting of the retinaculum can reach it.')
    ] },
    { id: 'scaphoid', title: 'Scaphoid: volar and dorsolateral approaches', refs: ['hop4-ch5'], blocks: [
      quickFig('tr-ap-sc-vol-exp', 'Volar approach: radial artery retracted laterally, flexor carpi radialis retracted medially, volar capsule opened over the scaphoid.', HOP('5-51', '227')),
      facts(
        ['Volar: 2 to 3 cm incision based on the scaphoid tuberosity and extended proximally between the flexor carpi radialis tendon and the radial artery; shows the distal two thirds; forceful dorsiflexion exposes the proximal pole.', 'Hoppenfeld ch. 5, volar approach to the scaphoid.'],
        ['Volar approach is suitable for bone grafting; inserting a screw may need a combined dorsal and volar approach.', 'Hoppenfeld ch. 5.'],
        ['Dorsolateral: gently curved S-shaped incision over the snuff-box from the first metacarpal base to about 3 cm above it; plane between extensor pollicis longus and brevis.', 'Hoppenfeld ch. 5, dorsolateral approach.']
      ),
      fig('tr-ap-sc-vol-inc', 'Volar scaphoid incision at the wrist, based on the scaphoid tuberosity.', HOP('5-50', '226')),
      fig('tr-ap-sc-vol-dors', 'Dorsiflexing the wrist shows the proximal scaphoid.', HOP('5-53', '228')),
      fig('tr-ap-sc-dl-inc', 'S-shaped incision over the snuff-box; the superficial radial nerve crosses directly beneath it.', HOP('5-54', '229')),
      fig('tr-ap-sc-dl-sup', 'Interval between EPL (dorsal) and EPB (volar); superficial radial nerve branches lie on the tendons.', HOP('5-55', '230')),
      fig('tr-ap-sc-dl-jt', 'Capsule reflected to show the scaphoid and the distal radius, with the wrist in ulnar deviation.', HOP('5-58', '231')),
      fig('tr-ap-sc-blood', 'Dorsal carpal branches of the radial artery supply the proximal fragment and must be preserved.', HOP('5-59', '232')),
      how(['Volar: first', 'Find the radial artery at the lateral edge of the wound; divide the retinaculum over the FCR tendon and retract it medially.']),
      how(['Dorsolateral: first', 'Open the fascia between EPL and EPB, taking care of the sensory nerve branches over EPL; retract ECRL and EPL dorsally and ulnarly; open the capsule longitudinally.']),
      pearl('If the fracture site is unclear, mark the site and take an on-table radiograph. (Hoppenfeld ch. 5)'),
      warn('Modern aiming guides have greatly reduced the need for radial dissection in scaphoid fixation; the exposure here is the open option.')
    ] }
  ]
});
