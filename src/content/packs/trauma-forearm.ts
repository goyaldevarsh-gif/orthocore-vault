import { KOVAL_CH, MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, sequence, table, warn } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(11, 'Forearm', fig, page);
const ZH = (f: string) => `Courtesy: Zhang R, Wang X, Xu J, Kang Q, Hamdy RC. Neglected Monteggia fracture: a review. EFORT Open Rev 2022;7(4):287\u2013295 (doi:10.1530/EOR-21-0087), ${f}. CC BY-NC 4.0.`;

export const traumaForearmRing = pack({
  id: 'trauma-forearm-ring-guide', title: 'Forearm Injuries: Galeazzi, Essex-Lopresti and the Radius', place: 'traumaForearm', updated: '2026-12-24',
  summary: 'The forearm as a ring, six injury patterns, X-rays that include elbow and wrist, radial shaft fracture, Galeazzi, Essex-Lopresti, Henry approach',
  aliases: ['forearm', 'radial shaft fracture', 'Galeazzi', 'DRUJ', 'distal radio-ulnar joint', 'Essex-Lopresti', 'Henry approach', 'radial bow', 'interosseous membrane', 'TFCC', 'volar approach radius', 'radius plating', 'forearm rotation'],
  badges: ['Rockwood ch. 42', 'McRae ch. 11'],
  basis: 'McRae 4e ch. 11 (Forearm: general principles, radial shaft). Cross-checked against Rockwood and Green 10e ch. 42 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Radius and ulna are one ring. A broken bone means look for a second injury at the elbow or wrist.',
  stats: [
    ['6', 'Injury patterns to exclude: isolated ulna, Monteggia, isolated radius, Galeazzi, Essex-Lopresti, both bones', 'info', 'McRae ch. 11, Fig. 11.3.'],
    ['15 cm', 'Henry approach incision, centred on the fracture', 'op', 'McRae ch. 11.'],
    ['6 weeks', 'Average union; wire or screw out at 6 weeks', 'info', 'McRae ch. 11.'],
    ['Radial bow', 'Must be restored for rotation', 'warn', 'McRae ch. 11.']
  ],
  look: [
    ['Deformity along the whole forearm; check the open wound over the subcutaneous ulna.', 'McRae ch. 11.'],
    ['Palpate radial head and the DRUJ; wrist pain means a DRUJ injury.', 'McRae ch. 11.'],
    'Radial, median, ulnar nerves, radial pulse, compartments'
  ],
  act: [
    ['AP and lateral of the whole forearm including elbow and wrist. If only one joint is shown and you suspect more, order more views.', 'McRae ch. 11.'],
    ['Realign under sedation, above-elbow backslab (metacarpal heads to upper arm), collar and cuff, repeat check and X-ray.', 'McRae ch. 11.'],
    ['Undisplaced isolated radial shaft: clinic. Everything displaced or with a DRUJ injury: inpatient.', 'McRae ch. 11.']
  ],
  flags: [
    ['Galeazzi, Essex-Lopresti, any displaced radial shaft: inpatient referral.', 'McRae ch. 11.'],
    ['Increasing pain or new paraesthesia: split the backslab; think compartment syndrome.', 'McRae ch. 11.']
  ],
  numbers: ['Galeazzi: radius plate, then test the DRUJ', 'Radial head excision alone: never in Essex-Lopresti', 'Wires or screw out at 6 weeks'],
  key: [
    ['Fix the radius anatomically and restore the bow; then test the DRUJ.', 'McRae ch. 11.'],
    ['A DRUJ injury can accompany a radial fracture at any level.', 'McRae ch. 11.'],
    ['Essex-Lopresti shortens the radius and dislocates the DRUJ; the radial head must be fixed or replaced.', 'McRae ch. 11.']
  ],
  glance: [
    cards('Radial injuries', ['Isolated radial shaft', 'Direct blow', 'Check the DRUJ', 'info'], ['Galeazzi', 'Radial shaft plus DRUJ', 'Plate, then DRUJ', 'op'], ['Essex-Lopresti', 'Radial head plus DRUJ', 'Fix or replace head', 'warn']),
    dodont(['Examine elbow and wrist in every forearm injury', 'Restore the radial bow', 'Test the DRUJ after plating'], ['Excise the radial head alone', 'Accept a rotation block', 'Forget the dorsal branch of the ulnar nerve'])
  ],
  mistakes: [
    ['X-raying only the forearm', 'The joint above or below can be dislocated.', 'Include the elbow and wrist in the series (McRae ch. 11).'],
    ['Plating the radius and forgetting the DRUJ', 'Galeazzi injuries stay unstable.', 'Test congruity and stability after fixation (McRae ch. 11).'],
    ['Straight plate on a bowed radius with no check', 'Loss of the radial bow limits pronation and supination.', 'Restore the bow; each end of the plate sits radially (McRae ch. 11).']
  ],
  from: 'McRae 4e ch. 11; Handbook of Fractures 6e ch. 21.',
  refs: ['rg10-ch42', 'koval-hof6', 'mcrae4-c11'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 11 was used for Galeazzi. Handbook of Fractures 6e ch. 21 describes the forearm in general and mentions Galeazzi only briefly.', 'Rockwood and Green 10e ch. 42 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'ring', title: 'Anatomy and injury patterns', refs: ['mcrae4-c11'], blocks: [
      quickFig('tr-fa-inj', 'Forearm injuries: isolated ulna, Monteggia, isolated radius, Galeazzi, Essex-Lopresti, both bones.', C('11.3', '216')),
      fig('tr-fa-anat', 'Osseoligamentous anatomy: annular ligament, interosseous membrane, DRUJ and the triangular fibrocartilage complex (TFCC).', C('11.1', '216')),
      fig('tr-fa-rot', 'Forearm rotation about an axis from the ulnar styloid base to the radial head centre.', C('11.2', '216')),
      facts(
        ['The ulna is straight and the radius is bowed; loss of the normal shape of either bone limits rotation.', 'McRae ch. 11.'],
        ['Flexor and extensor muscles lie in separate tight fascial envelopes: compartment syndrome follows high-energy fractures.', 'McRae ch. 11.'],
        ['The ulna is subcutaneous, so open fractures are relatively common.', 'McRae ch. 11.']
      )
    ] },
    { id: 'galeazzi', title: 'Galeazzi and Essex-Lopresti', refs: ['mcrae4-c11'], blocks: [
      fig('tr-fa-gal', 'Galeazzi fracture-dislocation: radial shaft fracture with DRUJ dislocation, AP and lateral.', C('11.5', '218')),
      fig('tr-fa-el', 'Essex-Lopresti injury: the DRUJ is disrupted and the ulna looks too long (A); the cause is an impacted radial neck fracture (B).', C('11.6', '219')),
      ifthen('After plating the radius in Galeazzi', [
        ['DRUJ stable and congruent, full rotation', 'No more surgery', 'McRae ch. 11.'],
        ['Reduces closed but redisplaces', 'Fix the ulnar styloid if fractured (wire, screw or suture), or fix with wires across the DRUJ for 6 weeks in a cast metacarpal heads to upper arm', 'McRae ch. 11.'],
        ['Incongruent and irreducible', 'Open the DRUJ (extensor carpi ulnaris often blocks); protect the dorsal branch of the ulnar nerve', 'McRae ch. 11.']
      ]),
      fig('tr-fa-gal-fix', 'Galeazzi with ulnar styloid fixation (K-wire and suture anchor) and a plate on the radius.', C('11.7', '220')),
      fig('tr-fa-gal-wire', 'Galeazzi with DRUJ stabilised by two wires.', C('11.8', '220')),
      p('Essex-Lopresti: fix or replace the radial head first, then assess the DRUJ. Excision alone causes inexorable radial shortening (McRae ch. 11).')
    ] },
    { id: 'henry', title: 'Plating the radius: Henry approach', refs: ['mcrae4-c11'], blocks: [
      fig('tr-fa-henry', 'Henry approach: incision from the biceps tendon to the radial styloid, then the plane between brachioradialis and flexor carpi radialis or pronator teres.', C('11.9 and 11.10', '223')),
      fig('tr-fa-henry2', 'Henry approach in three thirds: proximal (supinate to protect the posterior interosseous nerve), middle (pronate), distal (supinate to reach pronator quadratus).', C('11.11 to 11.13', '224')),
      fig('tr-fa-muscle', 'Muscle attachments to the radius: two origins and five insertions guide the safe corridor.', C('11.14', '225')),
      facts(
        ['Supine on an arm table with a tourniquet; small fragment set, 1.6-mm K-wires and a 3.5-mm dynamic compression plate.', 'McRae ch. 11.'],
        ['Deliver each end into the wound, strip periosteum only 1 to 2 mm, exaggerate the deformity then let the posterior cortices meet.', 'McRae ch. 11.'],
        ['Pre-contour the plate on the flat volar surface; the plate is straight and the radius is bowed.', 'McRae ch. 11.'],
        ['After surgery allow unrestricted active movement and lift nothing heavier than a glass of water until union.', 'McRae ch. 11.']
      ),
      link('/topic/trauma-radial-head-guide', 'Radial head and neck fracture')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch42', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Galeazzi share', '7% to 25% of isolated radial shaft fractures (another count: 23% of forearm fractures). An associated DRUJ injury in 10 of 36 isolated radial shaft fractures', 'Handbook: not detailed in chapter 21'],
        ['Risk of DRUJ injury', 'Radial shaft fracture within 7.5 cm of the lunate facet, or 5 mm of radial shortening, was linked to DRUJ injury, but a later study found both values unreliable. Rockwood advises an intraoperative DRUJ examination after fixation', 'McRae: test congruity and stability after fixation. Same advice'],
        ['Compartment syndrome', 'Forearm is the second most frequent site; 3% of forearm fractures, mostly males under 35', 'Check the compartments (McRae). Handbook: 10% of gunshot forearm fractures'],
        ['Classification', 'AO/OTA; Galeazzi types A2.3 and B2.3 by whether the radial fracture is simple or wedged', 'Not used on this page']
      ], RG10_CH(42, 'Diaphyseal Fractures of the Radius and Ulna', 'Philipp N. Streubel and Leonid S. Grossman')),
      warn('Not compared: Essex-Lopresti injury is not covered in Rockwood chapter 42; the radial head rule on this page stays with McRae.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c11'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Forearm as a ring', 'A fracture that shortens one bone causes a fracture or dislocation of the other at a radio-ulnar joint', 'Radius and ulna mechanically linked'],
        ['Deforming forces', 'Radial fracture between supinator and pronator teres insertions: proximal fragment supinated', 'Not described'],
        ['Approaches to the radius', 'Volar (Henry) or dorsal (Thompson, shows the PIN); volar better for distal metaphysis', 'Henry approach'],
        ['Plate principles', 'Restore length, rotational alignment and radial bow', 'Anatomical reduction, restore the bow'],
        ['Galeazzi', 'Not detailed in chapter 21', 'Plate then test DRUJ']
      ], KOVAL_CH(21, 'Radius and Ulna Shaft Fractures'))
    ] }
  ]
});

export const traumaBothBones = pack({
  id: 'trauma-both-bones-guide', title: 'Both-Bones Forearm Fracture, Night Stick and Forearm Compartment Syndrome', place: 'traumaForearm', updated: '2026-12-24',
  summary: 'Plate both bones, separate incisions, restore the radial bow, check rotation, night stick ulna, forearm fasciotomy, synostosis',
  aliases: ['both bones forearm', 'night stick fracture', 'isolated ulna fracture', 'forearm compartment syndrome', 'fasciotomy forearm', 'synostosis', 'radioulnar synostosis', 'ulna plating', 'forearm malunion', 'dynamic compression plate'],
  badges: ['Rockwood ch. 42', 'McRae ch. 11'],
  basis: 'McRae 4e ch. 11 (Ulnar shaft, both-bones, compartment syndrome). Cross-checked against Rockwood and Green 10e ch. 42 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Adults need anatomy. Plate both bones through two incisions and check rotation before you leave theatre.',
  stats: [
    ['6 weeks', 'Average union', 'info', 'McRae ch. 11.'],
    ['3% to 9%', 'Radioulnar synostosis after forearm fracture', 'warn', 'Handbook of Fractures ch. 21.'],
    ['Over 10°', 'Night stick angulation that justifies a plate (or over 50% displacement)', 'op', 'Handbook of Fractures ch. 21.'],
    ['2 weeks', 'Delay to surgery that raises synostosis risk', 'warn', 'Handbook of Fractures ch. 21.']
  ],
  look: [
    ['Deformed forearm; high-energy mechanism; open wounds over the ulnar border.', 'McRae ch. 11.'],
    ['Disproportionate pain or new paraesthesia after the backslab: split it and think compartment syndrome.', 'McRae ch. 11.'],
    'Elbow and wrist above and below'
  ],
  act: [
    ['Gently realign under sedation, above-elbow backslab, collar and cuff.', 'McRae ch. 11.'],
    ['All both-bones injuries are inpatient. Only completely undisplaced fractures are non-operative.', 'McRae ch. 11.'],
    ['Night stick: assume Monteggia until the radial head is proved normal. Undisplaced ones go to clinic.', 'McRae ch. 11.']
  ],
  flags: [
    ['Compartment syndrome is a surgical emergency: fasciotomy, usually with fracture stabilisation.', 'McRae ch. 11.'],
    ['Loss of radial bow or poor reduction: restricted rotation.', 'McRae ch. 11.']
  ],
  numbers: ['Radius first, then ulna, separate incisions', 'Early active movement after stable fixation', 'Glass of water until union'],
  key: [
    ['The forearm acts as a joint, so the final position has to be anatomical.', 'McRae ch. 11.'],
    ['Restricted rotation after fixation means inadequate reduction: revise.', 'McRae ch. 11.'],
    ['One incision for both bones raises the risk of synostosis.', 'McRae ch. 11.']
  ],
  glance: [
    sequence('Both bones', 'Realign and backslab', 'Neurovascular and compartment check', 'Radius via Henry', 'Ulna via a separate incision', 'Check pronation and supination', 'Early movement'),
    dodont(['Plate both bones', 'Restore the radial bow', 'Test rotation before closing'], ['Use one incision for both bones', 'Accept restricted rotation', 'Forget the DRUJ and radial head'])
  ],
  mistakes: [
    ['Missing a compartment syndrome under a plaster', 'Forearm compartments are tight and swell after high-energy injury.', 'Split the backslab, review, fasciotomy if symptoms continue (McRae ch. 11).'],
    ['Leaving a night stick as isolated without examining the elbow', 'It may be a Monteggia injury.', 'Check the radial head line on every view (McRae ch. 11).'],
    ['Waiting weeks for surgery', 'Delay beyond 2 weeks raises synostosis risk.', 'Operate early (Handbook ch. 21).']
  ],
  from: 'McRae 4e ch. 11; Handbook of Fractures 6e ch. 21.',
  refs: ['rg10-ch42', 'koval-hof6', 'mcrae4-c11'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 11 and Handbook of Fractures 6e ch. 21 were used.', 'Rockwood and Green 10e ch. 42 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'plan', title: 'Plate both bones', refs: ['mcrae4-c11'], blocks: [
      quickFig('tr-fa-both', 'Both-bones forearm fracture after open reduction and plating, AP and lateral.', C('11.18', '229')),
      facts(
        ['The fracture is most often off-ended; in ED aim to reduce angular deformity. Normal length is not needed yet.', 'McRae ch. 11.'],
        ['Step 1: radius by the Henry approach, anatomical reduction, compression plate. Step 2: ulna through a separate incision with compression. Step 3: check pronation and supination and the image; restricted rotation means revise (loosen screws, correct, retighten).', 'McRae ch. 11.'],
        ['The ulna incision runs on the subcutaneous border between the olecranon tip and the ulnar styloid, between extensor and flexor carpi ulnaris.', 'McRae ch. 11.'],
        ['After surgery movement is unrestricted at once; review at 1, 6 and 8 weeks as needed.', 'McRae ch. 11.']
      ),
      table('Plate or something else?', ['Situation', 'Choice', 'Source'], [
        ['Usual displaced both-bones fracture', 'Plate both bones (compression plating). The nail is not offered as the first choice in either book', 'McRae; Handbook'],
        ['Comminuted', 'Bridge plate', 'Handbook'],
        ['Bone loss', 'Plate with acute bone graft; external fixator if severe', 'Handbook'],
        ['Segmental, open, or a failed plate', 'Intramedullary nail', 'Handbook'],
        ['Undisplaced, adult', 'Long arm cast, neutral rotation, 90° elbow, frequent review', 'Handbook']
      ], 'Courtesy: McRae 4e ch. 11; Egol et al., Handbook of Fractures 6e, ch. 21 (Radius and ulna shaft).'),
      link('/topic/trauma-forearm-ring-guide', 'Forearm injuries: Galeazzi, Essex-Lopresti and the radius')
    ] },
    { id: 'nightstick', title: 'Night stick ulna', refs: ['mcrae4-c11'], blocks: [
      p('A direct blow, often a defensive injury. The joints above and below are intact, but treat it as a Monteggia injury until the radial head is shown to be normal (McRae ch. 11).'),
      ifthen('Night stick plan', [
        ['Undisplaced', 'Cast or functional brace; fracture clinic', 'McRae ch. 11.'],
        ['Angulated or translated', 'Compression plate to protect rotation', 'McRae ch. 11.']
      ])
    ] },
    { id: 'compartment', title: 'Forearm compartment syndrome', refs: ['mcrae4-c11'], blocks: [
      facts(
        ['Less common than in the leg but can follow high-energy radius and ulna fractures. A surgical emergency.', 'McRae ch. 11.'],
        ['Anterior compartment: longitudinal incision as for Henry; open the deep fascia and the envelopes of flexor digitorum superficialis and flexor carpi ulnaris; consider the bicipital aponeurosis and carpal tunnel.', 'McRae ch. 11.'],
        ['Then open the posterior compartment widely to inspect the muscle.', 'McRae ch. 11.']
      ),
      link('/topic/trauma-compartment-guide', 'Compartment syndrome: recognise and release')
    ] },
    { id: 'compl', title: 'Complications', refs: ['mcrae4-c11'], blocks: [
      table('Complications', ['Problem', 'Cause', 'Source'], [
        ['Malunion', 'Poor reduction or loss of the radial bow limits rotation', 'McRae ch. 11.'],
        ['Synostosis', 'Crush injury, wide soft tissue stripping, both bones through one approach', 'McRae ch. 11.'],
        ['Nerve injury', 'High energy or surgery, especially the PIN', 'McRae ch. 11.'],
        ['Delayed or non-union', 'Relatively rare', 'McRae ch. 11.']
      ], 'Courtesy: McRae 4e ch. 11, Complications.')
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch42'], blocks: [
      p('Open Reduction With Plate and Screw Fixation of Forearm Fractures. Key surgical steps from Rockwood and Green 10e, ch. 42.'),
      how([ 'Exsanguinate upper extremity' ],[ 'Insufflate tourniquet' ],[ 'Approach less comminuted fracture first' ],[ 'Debridement, reduction, and fixation of the less comminuted fracture with minimal soft tissue disruption' ],[ 'Determine fixation method: compression plate, lag screw with neutralization, or bridge plating' ],[ 'Apply plate(s)' ],[ 'Obtain orthogonal x-ray to check alignment' ],[ 'Irrigation' ],[ 'Release of tourniquet, control of hemostasis' ],[ 'Closure subcutaneous and cutaneous tissue' ],[ 'Application of soft dressing' ]),
      p('IM Nailing of Forearm Fractures. Key surgical steps from Rockwood and Green 10e, ch. 42.'),
      how([ 'If closed reduction is planned, start with obtaining starting point for the ulna and radius' ],[ 'If open reduction is planned, the fracture is exposed first and reduction obtained, followed by reaming and obtaining starting points' ],[ 'The starting point is created proximally for the ulna and distally for the radius' ],[ 'The surgical approach to the radius is dorsal for proximal half and volar for distal half. The ulna is approached with an ulnar approach' ],[ 'Shaft segments are reamed to 0.5 to 1 mm above final nail diameter' ],[ 'Nail advancement is performed for the more simple fracture first to allow secondary alignment of the other fracture' ],[ 'Ensure adequate apposition of the fracture surfaces, avoiding fracture gapping' ],[ 'Perform near interlocking using aiming jig followed by far interlocking if required using perfect circle technique' ],[ 'Confirm full pronosupination of the forearm and flexion–extension of the elbow and wrist' ],[ 'Confirm adequate reduction and implant placement under fluoroscopic vision' ],[ 'Wound irrigation, closure, and immobilization in a long-arm splint' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch42', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Isolated ulna (night stick)', 'Stable if under 50% displacement and under 10° angulation; short arm brace about 6 weeks in a minimally displaced case. This is the accepted rule for choosing operation or not', 'Plate if angulation justifies it or over 50% displaced. Handbook: plate if over 10° or over 50%. Same'],
        ['Compartment syndrome', '3% of forearm fractures; second most frequent site of acute compartment syndrome', '3% to 9% (Handbook). Same range'],
        ['Stable isolated ulna fracture', 'Below-elbow immobilisation is the treatment of choice (it compares well with a long arm cast); in one series non-union was 8% with a long arm cast against none with under 2 weeks of immobilisation', 'Brace or splint. Same; avoid a long arm cast for an isolated ulna'],
        ['Both bones', 'Plate and screws are the gold standard of operative treatment; an intramedullary nail may be considered in some patients', 'Radius by the Henry approach, then the ulna by a separate incision. Same'],
        ['Monteggia and Galeazzi', 'Handled in separate chapters in the book; only mentioned here', 'Treat as Monteggia until the radial head is shown to be normal']
      ], RG10_CH(42, 'Diaphyseal Fractures of the Radius and Ulna', 'Philipp N. Streubel and Leonid S. Grossman')),
      warn('Not compared: Radioulnar synostosis rates were not compared (Handbook 3% to 9% on this page).')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c11'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Undisplaced both bones', 'Long arm cast, neutral rotation, 90° elbow, frequent review', 'Only undisplaced fractures non-operative'],
        ['Night stick', 'Sugar-tong 7 to 10 days then functional brace 8 weeks; plate if over 10° or over 50% displaced', 'Plate if angulated or translated'],
        ['Fixation extras', 'Bridge plating for comminution; acute graft for bone loss; IM nail for segmental, open or failed plate; external fixation for severe loss', 'Dynamic compression plating'],
        ['Synostosis', '3% to 9%; risks: same-level fractures (11%), closed head injury, delay over 2 weeks, one incision, crush', 'Separate approaches advised'],
        ['Other', 'Infection 3% after plating; nerve palsy observe for 3 months; compartment syndrome in 10% of gunshot forearm fractures', 'Neurovascular injury and compartment syndrome']
      ], KOVAL_CH(21, 'Radius and Ulna Shaft Fractures'))
    ] }
  ]
});

export const traumaMonteggia = pack({
  id: 'trauma-monteggia-guide', title: 'Monteggia Fracture-Dislocation: Fix the Ulna, Then the Radial Head', place: 'traumaForearm', updated: '2026-12-24',
  summary: 'Bado types 1 to 4, radial head line on every view, ulna compression plate, PUDA, when the head will not reduce',
  aliases: ['Monteggia', 'Bado classification', 'radial head dislocation', 'proximal ulna fracture', 'PUDA', 'proximal ulnar dorsal angulation', 'annular ligament', 'ulna plate', 'posterior interosseous nerve'],
  badges: ['Rockwood ch. 42', 'McRae ch. 11'],
  basis: 'McRae 4e ch. 11 (Monteggia fracture-dislocation). Cross-checked against Rockwood and Green 10e ch. 42 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Reduce the ulna exactly and the radial head follows. If it does not, the ulna is not right.',
  stats: [
    ['4', 'Bado types by direction of the radial head', 'info', 'McRae ch. 11.'],
    ['Most', 'Radial heads reduce and stay stable after anatomical ulnar plating', 'info', 'McRae ch. 11.'],
    ['Over 90%', 'Radial head stable after ulna fixation (Handbook of Fractures)', 'info', 'Handbook of Fractures ch. 21.'],
    ['Type 2', 'Posterior: nerve injury and nonunion more common', 'warn', 'Handbook of Fractures ch. 21.']
  ],
  look: [
    ['Ulna fracture with a prominent radial head, elbow pain on rotation.', 'McRae ch. 11.'],
    ['Radial nerve or PIN: finger and thumb extension.', 'Handbook of Fractures ch. 21.'],
    'Full forearm and elbow views'
  ],
  act: [
    ['Line through the radial neck must bisect the capitellum on every view; ask for elbow views if unsure.', 'McRae ch. 11.'],
    ['Realign under sedation, above-elbow backslab, repeat neurovascular check and X-ray.', 'McRae ch. 11.'],
    ['All Monteggia injuries are inpatient and operative.', 'McRae ch. 11.']
  ],
  flags: [
    ['Radial head still displaced after ulna fixation: look first for a poor ulna reduction.', 'McRae ch. 11.'],
    ['Radial head or neck fracture with an unstable elbow: reconstruct or usually replace.', 'McRae ch. 11.']
  ],
  numbers: ['Compression plate to the ulna', 'Open Kocher approach if still displaced', 'Plate to the tension side, especially type 2'],
  key: [
    ['Anatomical ulna first.', 'McRae ch. 11.'],
    ['The natural dorsal bow (PUDA) must be copied in the plate.', 'McRae ch. 11.'],
    ['Interposed annular ligament is a rare cause of persisting dislocation.', 'McRae ch. 11.']
  ],
  glance: [
    cards('Bado', ['1', 'Anterior head, anterior angulation', 'Forced pronation', 'info'], ['2', 'Posterior head, posterior angulation', 'Plate the dorsal side', 'warn'], ['3', 'Lateral head, metaphyseal ulna', 'Forced abduction', 'info'], ['4', 'Anterior head, both bones', 'Radius also fractured', 'op']),
    dodont(['Contour the plate to the ulnar bow', 'Check the head under the image intensifier', 'Test full elbow and forearm movement'], ['Accept a displaced radial head', 'Excise the head alone', 'Cast an adult Monteggia'])
  ],
  mistakes: [
    ['Calling it an isolated ulna fracture', 'The radial head dislocation is missed.', 'Check the radiocapitellar line on every view (McRae ch. 11).'],
    ['Ignoring PUDA', 'Reduction is lost as the plate is applied and the head is pushed forward.', 'Contour to the proximal ulnar dorsal angulation, using the other side for reference (McRae ch. 11).'],
    ['Ignoring the radial nerve branches', 'PIN injury is more common in type 2.', 'Test and document before surgery (Handbook ch. 21).']
  ],
  from: 'McRae 4e ch. 11; Handbook of Fractures 6e ch. 21.',
  refs: ['rg10-ch42', 'koval-hof6', 'mcrae4-c11', 'zhang-2022-monteggia'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 11 and Handbook of Fractures 6e ch. 21 were used.', 'Rockwood and Green 10e ch. 42 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'bado', title: 'Recognise and classify', refs: ['mcrae4-c11', 'zhang-2022-monteggia'], blocks: [
      quickFig('tr-fa-mont-xr', 'Monteggia fracture-dislocation: ulnar fracture with a dislocated radial head.', C('11.15', '225')),
      fig('tr-fa-bado', 'Bado classification: 1 anterior, 2 posterior, 3 lateral, 4 anterior with both-bones fracture.', C('11.16', '225')),
      fig('tr-mont-ulnar-bow', 'Ulnar bow sign. Draw a line along the dorsal border of the ulna from the olecranon to its distal end on a lateral view. Any point of the ulnar shaft that passes this line by more than 1 mm means the ulna is bent.', ZH('Figure 1')),
      fig('tr-mont-storen', 'The Storen line. The axis of a normal radius runs through the centre of the capitellum, best seen on a lateral view. If the line misses the capitellum, the radial head is out.', ZH('Figure 2')),
      facts(
        ['A fracture of the proximal ulna with radial head dislocation; highly unstable.', 'McRae ch. 11.'],
        ['Mechanisms (Handbook): type 1 forced pronation; type 2 axial load with the elbow flexed; type 3 forced abduction; type 4 as type 1 with the radius failing.', 'Handbook of Fractures ch. 21.']
      ),
      link('/topic/trauma-forearm-ring-guide', 'Forearm injuries: the six patterns')
    ] },
    { id: 'fix', title: 'Fix and check', refs: ['mcrae4-c11'], blocks: [
      ifthen('After the ulna is plated', [
        ['Head reduces and the elbow and forearm move fully', 'No more surgery (most cases)', 'McRae ch. 11.'],
        ['Head still displaced', 'Re-examine the ulna reduction first; revise it', 'McRae ch. 11.'],
        ['Head displaced despite a good ulna (rare)', 'Open the radiocapitellar joint (Kocher); free the annular ligament and repair it over the head', 'McRae ch. 11.'],
        ['Radial head or neck fractured, elbow unstable', 'Reconstruct or, more often, replace the head', 'McRae ch. 11.']
      ]),
      fig('tr-fa-puda', 'Proximal ulnar dorsal angulation (PUDA): a natural bow the plate must follow.', C('11.17', '226')),
      p('Ulna approach: 15 cm incision along the subcutaneous border between the olecranon and the ulnar styloid, between extensor and flexor carpi ulnaris. Unrestricted movement afterwards (McRae ch. 11).')
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch41'], blocks: [
      p('ORIF for Monteggia Fracture-Dislocation. Key surgical steps from Rockwood and Green 10e, ch. 41.'),
      how([ 'Posterior approach with thick subcutaneous flaps' ],[ 'Interval between ECU and FCU' ],[ 'Repair or replace the radial head if a radial head fracture is present' ],[ 'Repair the ulnar shaft with provisional fixation of mini-fragment plates or screws' ],[ 'Repair the coronoid fracture (if present) with mini-fragment plates, screws, or sutures' ],[ 'Plate fixation of the proximal ulna' ],[ 'Evaluate the LCL and repair as needed' ]),
      p('ORIF for Transolecranon Fracture-Dislocation. Key surgical steps from Rockwood and Green 10e, ch. 41.'),
      how([ 'Posterior approach with thick subcutaneous flaps' ],[ 'Interval between ECU and FCU' ],[ 'Temporary fixation with K-wires, mini fragment plates, or lag screws' ],[ 'Visualize articular surface with each step of reduction' ],[ 'Apply a posterior precontoured proximal ulna locking plate' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch42', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Bado classification', 'Type I anterior dislocation with anterior angulation of the ulna; II posterior or posterolateral with posterior angulation; III lateral; IV with both-bone fracture. AO: A1.3 and B1.3', 'Bado 1 to 4. Same'],
        ['Share', 'Monteggia 13% of forearm fractures in one count', 'Not given'],
        ['What breaks', 'Disruption of the interosseous membrane from the ulnar fracture to the proximal radioulnar joint', 'Fix the ulna, then check the radial head. Same'],
        ['Treatment detail', 'The chapter describes Monteggia only briefly and refers to the proximal forearm chapter (41) for the rest', 'Compression plate on the tension side (McRae and Handbook)']
      ], RG10_CH(42, 'Diaphyseal Fractures of the Radius and Ulna', 'Philipp N. Streubel and Leonid S. Grossman')),
      warn('Not compared: Rockwood chapter 42 does not give a full Monteggia treatment plan, so PUDA, annular ligament and nerve points stay with McRae and the Handbook.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c11'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Treatment', 'Operative; closed casting only in children; 3.5-mm DC or reconstruction plate; dorsal tension side plate especially in type 2', 'Anatomical reduction and compression plating'],
        ['Radial head', 'Stable in over 90% after ulna fixation; otherwise think malreduced ulna, annular ligament, rarely radial nerve or PIN', 'Same reasoning'],
        ['After surgery', 'Posterior elbow splint 5 to 7 days, then active motion', 'Unrestricted active movement'],
        ['Complications', 'Nonunion mostly type 2; nerve injury mostly types 2 and 3 (radial, PIN, median, AIN)', 'Neurovascular injury, malunion']
      ], KOVAL_CH(21, 'Radius and Ulna Shaft Fractures'))
    ] }
  ]
});
