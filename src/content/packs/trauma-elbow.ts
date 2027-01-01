import { KOVAL_CH, MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, sequence, table, warn } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(10, 'Elbow', fig, page);

export const traumaDistalHumerus = pack({
  id: 'trauma-distal-humerus-guide', title: 'Distal Humerus Fracture: Two Plates and Early Motion', place: 'traumaElbow', updated: '2026-12-24',
  summary: 'Elbow examination, X-ray lines and sail sign, AO and Bryan-Morrey, plating by the trans-olecranon approach, stiffness and ulnar nerve',
  aliases: ['distal humerus', 'supracondylar fracture adult', 'intercondylar fracture', 'capitellum fracture', 'bicolumn', 'parallel plates', '90/90 plating', 'olecranon osteotomy', 'elbow stiffness', 'sail sign', 'anterior humeral line', 'radiocapitellar line', 'bag of bones', 'elbow arthroplasty', 'ulnar nerve'],
  badges: ['Rockwood ch. 39', 'McRae ch. 10'],
  basis: 'McRae 4e ch. 10 (Distal humeral fractures). Cross-checked against Rockwood and Green 10e ch. 39 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Fix both columns with strong plates, then move early. A stiff elbow is the usual price of waiting.',
  stats: [
    ['Under 1%', 'Of adult fractures; two peaks (young high energy, older women falls)', 'info', 'McRae ch. 10.'],
    ['30° to 130°', 'Minimum functional arc of elbow movement', 'info', 'McRae ch. 10.'],
    ['Over 20°', 'Angulation that makes an extra-articular fracture significant', 'warn', 'McRae ch. 10.'],
    ['8 weeks', 'Average time to union after fixation', 'info', 'McRae ch. 10.']
  ],
  look: [
    ['Swollen, deformed elbow; bruising comes hours later. Check the inverted triangle (two epicondyles and the olecranon tip).', 'McRae ch. 10, Fig. 10.3.'],
    ['Check median (OK sign for the AIN), ulnar and radial nerves, and the radial pulse. A brachial artery injury often shows as an expanding haematoma, not a cold hand.', 'McRae ch. 10.'],
    'Open wound, forearm swelling, other injuries'
  ],
  act: [
    ['AP and lateral. Anterior humeral line should cross the capitellum; look for a sail sign. CT for complex articular fractures.', 'McRae ch. 10.'],
    ['Realign, above-elbow backslab from mid-humerus to the metacarpal necks, then repeat neurovascular check and X-ray.', 'McRae ch. 10.'],
    ['Almost all displaced fractures are fixed. Elderly low transcondylar fractures may need an elbow replacement.', 'McRae ch. 10.']
  ],
  flags: [
    ['Open fracture, neurovascular compromise or intra-articular displacement: inpatient referral.', 'McRae ch. 10.'],
    ['Never let a plate set sit on pelvic reconstruction plates or K-wires alone: they fail.', 'McRae ch. 10, Complications.']
  ],
  numbers: ['Two plates, absolute stability', 'Lift nothing heavier than a glass of water until union', 'Review at 1, 6 and 12 weeks'],
  key: [
    ['Reduce and fix the articular block first, then fix it to the shaft; it is a column-and-arch problem.', 'McRae ch. 10.'],
    ['The ulnar nerve lies in the operative field: find it, protect it, and mark it.', 'McRae ch. 10.'],
    ['Stiffness, especially loss of the last extension, is the commonest late problem.', 'McRae ch. 10.']
  ],
  glance: [
    sequence('Distal humerus in ED', 'Look and nerve and pulse check', 'AP and lateral X-ray', 'Realign and backslab', 'Repeat check and X-ray', 'Inpatient referral', 'CT, plan fixation'),
    cards('Options', ['Excise', 'Tiny shell fragment (Kocher-Lorenz)', 'Avoids a block to motion', 'info'], ['Fix', 'Most displaced fractures', 'Absolute stability, two plates', 'op'], ['Replace', 'Elderly, osteoporotic, low transcondylar', 'Primary arthroplasty', 'warn']),
    dodont(['Mark the ulnar nerve early', 'Use plates on both columns', 'Start gentle active motion'], ['Use K-wires or one-third tubular plates in adults', 'Rely on a lone reconstruction plate on each column', 'Push forceful motion (heterotopic bone)'])
  ],
  mistakes: [
    ['Missing the ulnar nerve before and after surgery', 'It is the nerve most often hurt, and the first one to ask about.', 'Test before the operation and protect it in surgery (McRae ch. 10).'],
    ['Under-fixing with wires or thin plates', 'The fixation fails during rehabilitation.', 'Use two strong plates (McRae ch. 10).'],
    ['Waiting for the swelling to settle before movement', 'Stiffness follows.', 'Early gentle active movement after stable fixation (McRae ch. 10).']
  ],
  from: 'McRae 4e ch. 10; Handbook of Fractures 6e ch. 17.',
  refs: ['rg10-ch39', 'koval-hof6', 'mcrae4-c10'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 10 and Handbook of Fractures 6e ch. 17 were used. Implant sizes are as printed in McRae; confirm against your own set.', 'Rockwood and Green 10e ch. 39 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'assess', title: 'Examine and read the X-ray', refs: ['mcrae4-c10'], blocks: [
      quickFig('tr-el-exam', 'Elbow examination. Feel the triangle of epicondyles and olecranon, and move: 0° to 150° flexion, 80° pronation and 80° supination.', C('10.3 and 10.4', '185')),
      fig('tr-el-lines', 'The anterior humeral line should cross the capitellum and a line through the radial neck should hit its centre.', C('10.6', '186')),
      fig('tr-el-sail', 'The sail sign: a haemarthrosis lifts the fat pads. The commonest occult fracture is an undisplaced radial head or neck.', C('10.7', '187')),
      facts(
        ['Radial head and coronoid fractures occur with the elbow under 80° flexion, olecranon fractures at about 90°, distal humerus fractures above 110°.', 'McRae ch. 10.'],
        ['The three nerves cross the elbow between the two heads of a muscle: median in pronator teres, ulnar in flexor carpi ulnaris, PIN in supinator.', 'McRae ch. 10.'],
        ['The brachial artery is not often cut, and a rich collateral supply can keep the hand pink.', 'McRae ch. 10.']
      )
    ] },
    { id: 'classify', title: 'Classify', refs: ['mcrae4-c10'], blocks: [
      fig('tr-el-ao', 'AO classification: A extra-articular, B partial articular, C complete articular.', C('10.8', '188')),
      fig('tr-el-bm', 'Bryan and Morrey for the capitellum: I Hahn-Steinthal, II Kocher-Lorenz shell, III comminuted, IV coronal shear with the double-arc sign.', C('10.9', '189')),
      fig('tr-el-capit', 'Capitellar fracture fixation: A coronal shear (type IV, double-arc sign); B and C after two 2-mm lag screws.', C('10.11', '190'))
    ] },
    { id: 'treat', title: 'Choose treatment and fix it', refs: ['mcrae4-c10'], blocks: [
      ifthen('Which treatment?', [
        ['Minimally displaced', 'Splint or cast, regular X-rays', 'McRae ch. 10.'],
        ['Extra-articular A, displaced over 20° in any plane', 'Plate', 'McRae ch. 10.'],
        ['Partial articular B1 or B2', 'Lag screws or buttress plate', 'McRae ch. 10.'],
        ['B3 coronal split', 'Kocher approach, small screws or headless screws', 'McRae ch. 10.'],
        ['Complete articular C', 'Two-plate fixation by the trans-olecranon approach (or triceps split)', 'McRae ch. 10.'],
        ['Elderly, frail, cannot be fixed', 'Elbow replacement or the "bag of bones" method (functionally poor)', 'McRae ch. 10.']
      ]),
      table('Approaches to the back of the distal humerus', ['Approach', 'What it gives'], [
        ['Olecranon osteotomy', 'Widest articular view; chevron in the bare area, repaired with a tension band, plate or one large screw'],
        ['Triceps split', 'Olecranon kept intact; limited joint view; repair with a transosseous suture'],
        ['Triceps-sparing', 'Restricted view; mainly for A-type fractures']
      ], 'Courtesy: McRae 4e ch. 10, Surgical techniques.'),
      facts(
        ['Lateral decubitus, arm over a bolster, tourniquet. Check the image intensifier can reach AP and lateral before draping.', 'McRae ch. 10.'],
        ['Reduce the shortened, anteriorly rotated condyles with a clamp, hold with K-wires, then plate both columns. There are usually more articular fragments than on the pre-op films.', 'McRae ch. 10.'],
        ['Two plates: parallel, or orthogonal 90/90 (medial plate on the medial column, lateral plate posteriorly). Long interdigitating distal screws rebuild the arch.', 'McRae ch. 10.']
      ),
      table('Review', ['Week', 'Do'], [
        ['1', 'Neurovascular check, wound, X-ray; start active movement'],
        ['6', 'Range of movement, X-ray; physiotherapy'],
        ['12', 'Clinical and radiological union: lift restrictions']
      ], 'Courtesy: McRae 4e ch. 10, Outpatient management (average union 8 weeks).')
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch39'], blocks: [
      p('ORIF of Extra-Articular and Complete Articular Distal Humerus Fractures (OTA/AO Types A and C Fractures). Key surgical steps from Rockwood and Green 10e, ch. 39.'),
      how([ 'Posterior skin incision' ],[ 'Elevation of full-thickness medial and lateral fasciocutaneous flaps' ],[ 'Prepare the ulnar nerve for anterior subcutaneous transposition' ],[ 'Chevron-shaped olecranon osteotomy in patients with comminuted intra-articular OTA/AO type C3 fractures' ],[ 'Paratricipital approach in patients with simple articular fractures (OTA/AO type C1 and C2) and extra-articular fractures (OTA/AO type A2 and' ],[ 'A3)' ],[ 'The origins of the common flexor and extensor tendons are preserved on the epicondyles as are the collateral ligament origins.' ],[ 'Fracture hematoma is evacuated and the raw fracture surfaces are cleaned of loose debris.' ],[ 'Utilized K-wires for manipulation and provisional reduction of fracture fragments.' ],[ 'Achieve provisional fixation of the articular segment with K-wires.' ],[ 'Definitive fixation of the articular segment can be done with one or two centrally placed screws along the capitellar–trochlear axis or by screws placed through plates that are applied in a parallel fashion.' ],[ 'Longitudinal K-wires are used to temporarily fix the reconstructed articular segment to the shaft to allow columnar plate application.' ],[ 'The articular segment is then attachment to the medial and lateral columns or distal humerus shaft via orthogonal, parallel, or triple plating.' ],[ 'Many well-positioned screws are inserted through the plates into the articular segment.' ],[ 'Ideally, the screws should be as long as possible and engage as many articular fragments as possible.' ],[ 'The plates are then fixated to the humeral shaft with the first diaphyseal screws inserted in an eccentric fashion to provide supracondylar fracture compression.' ],[ 'Ideally, the plates should end at different levels on the humeral shaft to minimize the stress riser effect.' ],[ 'The elbow is placed through a range of motion to ensure there is no impingement or instability.' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch39', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Classification', 'OTA/AO (13), Mehne and Matta (single-column, bicolumn, articular), Jupiter; capitellum and trochlea shear fractures have Dubberley and Ring subtypes', 'AO type (A, B, C) with the Milch note in the Handbook section'],
        ['Pattern frequency', 'Extra-articular about 40% and bicolumn or complete articular fractures about 37% in one series', 'Not given'],
        ['Fixation', 'Bicolumn fixation with orthogonal or parallel plating; as many screws as possible into the articular segment; plates as distal as possible for low transcolumn fractures. No study shows one plate arrangement is better; know both', 'Two plates, parallel or orthogonal. Same'],
        ['Approach', 'Olecranon osteotomy, or a triceps-sparing paratricipital approach, chosen using the CT; in a small series (28 patients) the triceps-tongue approach gave a larger flexion-extension arc (108° against 93°) and ulnar neuritis in 0% against 33% with olecranon osteotomy', 'Olecranon osteotomy; osteotomy non-union 5% to 15% (Handbook)'],
        ['Ulnar nerve', 'Incomplete ulnar neuropathy at presentation in some; whether you transpose the nerve at fixation made no difference to postoperative neuropathy in one study; another found four times more with transposition. Either strategy is acceptable', 'Ulnar nerve injury up to 15% (Handbook). No rule on transposition'],
        ['Total elbow replacement', 'Option for elderly patients with articular fragmentation and comminution', 'Not on this page']
      ], RG10_CH(39, 'Distal Humerus Fractures', 'George S. Athwal and Ryan Gao')),
      warn('Not compared: Rockwood also gives results by pattern (Ring classification of articular fractures): worse outcome as the pattern gets more complex. Not reproduced here.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c10'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Non-operative supracondylar', 'Posterior long arm splint at 90° or more for 1 to 2 weeks, then hinged brace; stop at about 6 weeks', 'Cast or splint; plate if displaced over 20°'],
        ['Approaches', 'Triceps split, paratricipital, TRAP, Bryan-Morrey, Campbell, olecranon osteotomy (most extensile)', 'Olecranon osteotomy, triceps split, triceps-sparing'],
        ['Condylar fractures', 'Under 5% of distal humerus fractures; Milch I (lateral trochlear ridge intact) versus II (less stable)', 'Not classified by Milch'],
        ['Capitellum', 'Under 1% of elbow fractures; anterior fragment can block flexion', 'Bryan and Morrey I to IV'],
        ['Complications', 'Nerve injury up to 15%, osteotomy nonunion 5% to 15%, heterotopic bone, stiffness', 'Stiffness, implant irritation, heterotopic ossification']
      ], KOVAL_CH(17, 'Distal Humerus Fractures'))
    ] }
  ]
});

export const traumaRadialHead = pack({
  id: 'trauma-radial-head-guide', title: 'Radial Head and Neck Fracture: Mason and the Wrist Check', place: 'traumaElbow', updated: '2026-12-24',
  summary: 'Mason I to IV, who is sent home, when to fix or replace, the safe zone, Essex-Lopresti and why you never excise alone',
  aliases: ['radial head', 'radial neck', 'Mason classification', 'Essex-Lopresti', 'radial head replacement', 'overstuffing', 'safe zone', 'Kocher approach', 'Kaplan approach', 'PIN', 'occult elbow fracture', 'sail sign'],
  badges: ['Rockwood ch. 41', 'McRae ch. 10'],
  basis: 'McRae 4e ch. 10 (Radial head and neck fractures). Cross-checked against Rockwood and Green 10e ch. 41 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Most are Mason I and need only movement. Look for the unstable ones: wrist pain, dislocation, ulna fracture.',
  stats: [
    ['One third', 'Of elbow fractures are radial head', 'info', 'Handbook of Fractures ch. 20.'],
    ['5° to 10°', 'Last extension lost in most patients', 'info', 'McRae ch. 10.'],
    ['90°', 'Safe zone for plates, between radial styloid and Lister tubercle', 'op', 'McRae ch. 10.'],
    ['8 weeks', 'Average union', 'info', 'McRae ch. 10.']
  ],
  look: [
    ['Fall on the outstretched hand; ask about a dislocation sensation.', 'McRae ch. 10.'],
    ['Check ulna shaft and the wrist (distal radio-ulnar joint). Wrist pain suggests Essex-Lopresti.', 'McRae ch. 10, key point.'],
    'Pronation and supination, block to rotation'
  ],
  act: [
    ['AP and lateral. A sail sign alone with no visible fracture is treated as a radial head fracture.', 'McRae ch. 10.'],
    ['Mason I and II: advice, simple exercises, move freely within comfort.', 'McRae ch. 10.'],
    ['Mason II and III go to the trauma clinic; Mason I with an isolated sail sign can be discharged.', 'McRae ch. 10.']
  ],
  flags: [
    ['Essex-Lopresti, Monteggia or terrible triad: inpatient referral.', 'McRae ch. 10.'],
    ['Never excise the head with an Essex-Lopresti or Monteggia injury.', 'McRae ch. 10.']
  ],
  numbers: ['Mason I to IV', 'Fix with 2 or 3 fragments, replace if more', 'Early active movement'],
  key: [
    ['Look at the wrist in every radial head fracture.', 'McRae ch. 10, key point.'],
    ['Overstuffing the joint with a prosthesis causes pain and cartilage loss.', 'McRae ch. 10.'],
    ['Pronate the forearm in a lateral approach: this moves the PIN away.', 'McRae ch. 10.']
  ],
  glance: [
    cards('Mason', ['I', 'Minimally displaced', 'Movement, no splint needed', 'info'], ['II', 'Simple, some displacement', 'Movement; surgery if block', 'info'], ['III', 'Comminuted or displaced', 'Fix or replace if unstable', 'warn'], ['IV', 'With dislocation', 'Treat as complex', 'warn']),
    dodont(['Examine the wrist', 'Tell patients to move the arm', 'Match prosthesis height to the radial notch'], ['Excise the head in an unstable elbow', 'Forget the PIN in a lateral approach', 'Immobilise for weeks'])
  ],
  mistakes: [
    ['Not examining the wrist', 'Essex-Lopresti is missed and the radius migrates.', 'Examine the distal radio-ulnar joint every time (McRae ch. 10).'],
    ['Excising the head in a complex injury', 'The elbow or forearm becomes unstable.', 'Fix or replace instead (McRae ch. 10).'],
    ['Oversizing the prosthesis', 'Overstuffing damages the capitellum.', 'Check parallel ulnohumeral joint lines on the X-ray (McRae ch. 10).']
  ],
  from: 'McRae 4e ch. 10; Handbook of Fractures 6e ch. 20.',
  refs: ['rg10-ch41', 'koval-hof6', 'mcrae4-c10'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 10 and Handbook of Fractures 6e ch. 20 were used.', 'Rockwood and Green 10e ch. 41 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'class', title: 'Mason classification', refs: ['mcrae4-c10'], blocks: [
      fig('tr-rh-mason', 'Modified Mason classification of radial head and neck fractures, types I to IV (Handbook Fig. 20.2).', KOVAL_CH(20, 'Radial Head')),
      fig('tr-rh-view', 'Radial head-capitellum (Greenspan) view: forearm in neutral rotation, beam angled 45 degrees cephalad; it shows the radiocapitellar joint (Handbook Fig. 20.1).', KOVAL_CH(20, 'Radial Head')),
      quickFig('tr-el-mason', 'Mason classification of radial head and neck fractures: I minimally displaced, II simple displaced, III comminuted, IV with elbow dislocation.', C('10.17', '197')),
      link('/classifications/mason', 'Mason classification: live tool'),
      facts(
        ['Radial head fractures often follow a fall on the outstretched hand; most are isolated, minimally displaced and stable.', 'McRae ch. 10.'],
        ['Three unstable patterns to hunt for: Essex-Lopresti (head fracture plus distal radio-ulnar joint injury), Monteggia (head dislocation plus ulna fracture) and the terrible triad.', 'McRae ch. 10.'],
        ['Anaesthetic into the joint can show whether a block to motion is a mechanical block.', 'Handbook of Fractures ch. 20.']
      )
    ] },
    { id: 'treat', title: 'When to operate', refs: ['mcrae4-c10'], blocks: [
      ifthen('Radial head decisions', [
        ['Mason I or II without a block', 'No operation; early movement', 'McRae ch. 10.'],
        ['Mason II or III with persistent loss of rotation, crepitus or pain', 'Operation', 'McRae ch. 10.'],
        ['Two or three fragments, no metaphyseal comminution', 'Fix with 1.5-mm or 2-mm screws; plate in the safe zone', 'McRae ch. 10.'],
        ['More comminuted', 'Prosthetic replacement (acts as a spacer)', 'McRae ch. 10.'],
        ['Unstable elbow or forearm', 'Fix or replace; do not excise', 'McRae ch. 10.']
      ]),
      fig('tr-el-pin', 'Pronating the forearm moves the posterior interosseous nerve away from the field during a lateral approach.', C('10.20', '199')),
      fig('tr-el-safe', 'The safe zone: a 90° arc between the radial styloid and Lister tubercle, where plates will not block rotation.', C('10.21', '200')),
      fig('tr-el-stuff', 'Prosthesis length: the replacement should align with the radial notch of the ulna; diverging joint lines mean it is overstuffed.', C('10.23', '200')),
      facts(
        ['Kocher interval: anconeus and extensor carpi ulnaris. Kaplan: extensor digitorum communis and extensor carpi radialis brevis.', 'McRae ch. 10.'],
        ['Incise the lateral ligament complex at its mid-axial point; a more posterior cut can cause posterolateral rotatory instability.', 'McRae ch. 10.'],
        ['After surgery: wound check at 1 week and movement; at 6 weeks, a prosthesis needs no restriction, a fixation waits for union.', 'McRae ch. 10.']
      )
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch41'], blocks: [
      p('Open Surgical Excision of Radial Head Fragment or Radial Head Excision. Key surgical steps from Rockwood and Green 10e, ch. 41.'),
      how([ 'Perform elbow and forearm stability examination with fluoroscopy' ],[ 'Lateral skin incision' ],[ 'Exposure through either the extensor splitting, Kaplan, or Kocher intervals' ],[ 'Removal of fragments of the radial head' ],[ 'Reevaluate elbow and forearm stability with fluoroscopy (axial, valgus, posterolateral stability)' ],[ 'Repair the annular ligament or LCL if needed' ]),
      p('Open Reduction and Internal Fixation. Key surgical steps from Rockwood and Green 10e, ch. 41.'),
      how([ 'Lateral or posterior incision' ],[ 'Expose radial head/neck with preservation of periosteal attachment' ],[ 'Divide the annular ligament' ],[ 'Provisionally reduce with K-wires' ],[ 'Address articular impaction if needed' ],[ 'Fixation with headless/countersunk screws or with plate as needed' ],[ 'Address any ligamentous injury if needed with primary repair or suture anchor repair' ]),
      p('Radial Head Arthroplasty. Key surgical steps from Rockwood and Green 10e, ch. 41.'),
      how([ 'Lateral or posterior-based incision' ],[ 'Expose radial head and neck with sectioning of the annular ligament' ],[ 'Use microsagittal saw at the head and neck junction or at level of fracture' ],[ 'Reassemble the radial head to measure diameter and thickness' ],[ 'Typically use an implant one size smaller than measured diameter and thickness' ],[ 'Deliver radial neck with assistance of bump under elbow and also with gentle retraction with Hohmann retractors' ],[ 'Rasp the radial canal and trial stem implant that is one size smaller than the tightly fitting rasp' ],[ 'Trial reduction with implant' ],[ 'Check the following under fluoroscopy: size of the implant, radial head congruency with capitellum during range of motion, medial-sided gapping, radial length' ],[ 'Insert final prosthesis' ],[ 'Repair annular ligament and any concomitant ligament injury' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch41', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Classification', 'Mason as modified by Broberg and Morrey: type II is at least 30% of the articular surface and displaced over 2 mm; reliability is only moderate even for the best classification', 'Mason with Broberg-Morrey added. Handbook: relative over 2 mm and over 25% of the head'],
        ['Mason I', 'Early motion; immobilisation over 2 weeks loses extension (randomised trial)', 'Sling, motion at 24 to 48 hours. Same'],
        ['Mason II', 'Controversial. 22-year follow-up: operated stable Mason II had a 31% complication rate and no appreciable long-term benefit over non-operative care; fixation is advised for over 2 mm and over 30% of the surface or a block to rotation, but this remains controversial', 'Fix if block to motion; relative over 2 mm and over 25%. Same direction'],
        ['Fix or replace', 'Fix when a few fragments can be held; plate in the safe zone (Hotchkiss 110°; Caputo: between the radial styloid and Lister tubercle); headless screws avoid the safe zone problem; arthroplasty for an irreconstructable head and neck; excision only for isolated multifragmentary heads not amenable to fixation', 'Fix with 2 or 3 fragments, replace if more; safe zone 90° between radial styloid and Lister tubercle. Same'],
        ['Excision', 'Complete excision can be considered for isolated, multifragmentary fractures without instability', 'Rarely used acutely; late excision good in 80% (Handbook)']
      ], RG10_CH(41, 'Fractures of the Proximal Forearm: Olecranon, Proximal Radius, and Radial Head', 'Abhishek Ganta and Nirmal C. Tejwani')),
      warn('Not compared: The chapter also contains the olecranon section, which sits on the olecranon page.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c10'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Frequency', '1.7% to 5.4% of all fractures; one third of elbow fractures; one third have associated injuries', 'Common ED presentation'],
        ['Mason', 'I nondisplaced; II marginal displaced; III comminuted entire head; IV with dislocation', 'Same four types'],
        ['Surgery for Mason II', 'Block to motion (confirm with lidocaine); relative: over 2 mm of a fragment over 25% of the head', 'Persistent loss of rotation, crepitus or pain'],
        ['Early motion', 'Sling, motion at 24 to 48 hours; aspiration of the joint can help pain', 'Move freely within comfort'],
        ['Excision', 'Rarely used acutely; never in a potentially unstable injury; late excision gives good to excellent results in 80%', 'Only when rotation does not recover; not with Essex-Lopresti or Monteggia'],
        ['Essex-Lopresti', 'Wrist pain is the most sensitive sign; assess the distal radio-ulnar joint on the lateral wrist film', 'Examine the wrist; pain at the distal radio-ulnar joint']
      ], KOVAL_CH(20, 'Radial Head'))
    ] }
  ]
});

export const traumaOlecranon = pack({
  id: 'trauma-olecranon-guide', title: 'Olecranon Fracture: Tension Band or Plate', place: 'traumaElbow', updated: '2026-12-24',
  summary: 'Mayo classification, who can be left alone, tension band wire step by step, plate for comminution and fracture-dislocation',
  aliases: ['olecranon', 'Mayo classification', 'tension band wire', 'olecranon plate', 'triceps', 'proximal ulna', 'elderly olecranon fracture', 'metalwork irritation', 'trans-olecranon', 'excision olecranon'],
  badges: ['McRae ch. 10'],
  basis: 'McRae 4e ch. 10 (Olecranon fractures)',
  tagline: 'If the triceps still works, an elderly patient may need nothing. Otherwise match fixation to the joint surface.',
  stats: [
    ['70 years', 'Mayo 2 displaced fractures over 70 can be treated without surgery', 'info', 'McRae ch. 10.'],
    ['6 weeks', 'Average union', 'info', 'McRae ch. 10.'],
    ['40 mm', 'Distance of the tension band drill hole from the fracture', 'op', 'McRae ch. 10.'],
    ['3 twists', 'Left on the tension band wire', 'op', 'McRae ch. 10.']
  ],
  look: [
    ['Direct fall on the elbow; the proximal fragment is pulled away by triceps.', 'McRae ch. 10.'],
    'Wound over the subcutaneous ulna border',
    ['Can the patient extend against gravity? Check the ulnar nerve.', 'McRae ch. 10.']
  ],
  act: [
    ['Lateral X-ray: Mayo type. Type 3 is a fracture-dislocation.', 'McRae ch. 10.'],
    ['Collar and cuff for types 1 and 2 (backslab only if very sore); backslab for type 3.', 'McRae ch. 10.'],
    ['Type 1: free gentle movement. Type 2 under 70 and type 3: surgery.', 'McRae ch. 10.']
  ],
  flags: [
    ['Open wound, neurovascular compromise: inpatient referral.', 'McRae ch. 10.'],
    ['Tension band wire needs an intact joint surface: it collapses a comminuted one.', 'McRae ch. 10.']
  ],
  numbers: ['Mayo 1, 2, 3 with A or B', 'Two 1.6-mm K-wires, one 1.2-mm wire', 'Discharge at 6 weeks if satisfied'],
  key: [
    ['Which one: 2A simple, stable elbow, joint intact: tension band wire (or plate). 2B comminuted, 3 unstable, or fracture below the coronoid: plate. Over 70 and stable: consider no surgery.', 'McRae ch. 10; Rockwood and Green 10e; Handbook of Fractures 6e.'],
    ['The tension band wire must pass deep to the triceps and rest on the K-wires.', 'McRae ch. 10.'],
    ['Metalwork irritation under the skin is the commonest problem.', 'McRae ch. 10.']
  ],
  glance: [
    cards('Mayo', ['1', 'Undisplaced', 'Collar and cuff, move', 'info'], ['2', 'Displaced, stable', 'Wire or plate (age 70 or under)', 'op'], ['3', 'Unstable fracture-dislocation', 'Plate, backslab first', 'warn']),
    dodont(['Use a plate when the joint surface is comminuted', 'Bury K-wire ends in the triceps', 'Allow early movement'], ['Tension band a comminuted joint', 'Leave the wire ends sticking out', 'Use an excision in a dislocation'])
  ],
  mistakes: [
    ['Using a tension band on a comminuted fracture', 'The articular surface shortens and loses congruity.', 'Plate it (McRae ch. 10).'],
    ['Passing the wire superficial to the triceps', 'The triceps levers the construct off the bone.', 'Pass the wire deep to the tendon (McRae ch. 10).'],
    ['Operating on every displaced olecranon fracture in the elderly', 'Results without surgery are surprisingly good.', 'Consider non-operative management over 70 (McRae ch. 10).']
  ],
  from: 'McRae 4e ch. 10; Handbook of Fractures 6e ch. 19.',
  refs: ['rg10-ch41', 'koval-hof6', 'mcrae4-c10'],
  verify: ['ATLS is not among our sources.', 'Rockwood and Green 10e chapter 41 (Ganta and Tejwani) is used in the choice block; the olecranon part of the chapter was not compared line by line with McRae.', 'McRae ch. 10 and Handbook of Fractures 6e ch. 19 were used. Wire sizes are as printed in McRae.'],
  parts: [
    { id: 'class', title: 'Mayo classification', refs: ['mcrae4-c10'], blocks: [
      quickFig('tr-el-mayo', 'Mayo classification: I undisplaced, II displaced and stable, III unstable; A non-comminuted, B comminuted.', C('10.24', '202')),
      facts(
        ['Type 1 fractures can heal with free active movement and a collar and cuff.', 'McRae ch. 10.'],
        ['Type 2 fractures in patients over 70 often do well without surgery, with a slight loss of extension power but no surgical complications. A splint may be needed for 2 weeks.', 'McRae ch. 10.'],
        ['Reduction in ED is only for type 3 and aims to restore the joint with the trochlea; reducing the proximal fragment is not possible.', 'McRae ch. 10.']
      )
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c10', 'rg10-ch41', 'koval-hof6'], blocks: [
      table('Choose the treatment', ['Situation', 'Choice', 'Source'], [
        ['Mayo 1, undisplaced, or displaced but stable in an older low-demand patient', 'No surgery: collar and cuff or splint 1 to 2 weeks, then movement. Check X-ray at about 2 weeks', 'McRae; Rockwood'],
        ['Mayo 2A, simple transverse fracture, stable elbow, joint intact, proximal to the coronoid', 'Tension band wire. A plate is equally acceptable', 'McRae; Rockwood; Handbook'],
        ['Mayo 2B, comminuted joint surface', 'Plate. Tension band collapses a comminuted joint', 'McRae; Rockwood'],
        ['Mayo 3, elbow unstable, transolecranon fracture-dislocation, or fracture extending distal to the coronoid', 'Plate (use a stronger plate below the coronoid)', 'McRae; Rockwood; Handbook'],
        ['Elderly, osteoporotic, so comminuted that fixation will not hold', 'Excision with triceps advancement, only if the fragment is under 75% of the joint surface, no instability, low demand', 'Rockwood; Handbook (up to 50%)']
      ], 'Courtesy: McRae 4e ch. 10; Rockwood and Green 10e, proximal ulna fractures; Egol et al., Handbook of Fractures 6e, ch. 19.'),
      table('Tension band versus plate: what the trials show', ['Point', 'Tension band wire', 'Plate'], [
        ['Result at 1 year', 'Similar function to plate', 'Similar function to tension band'],
        ['Hardware removal', 'Higher (about 50% in one trial; more than half in another series)', 'Lower (about 22% in the same trial; 15% in a large series)'],
        ['Other', 'Cheaper; wire migration, prominent K-wires', 'More infections and revisions in one trial, not significant']
      ], 'Courtesy: Rockwood and Green 10e, proximal ulna fractures (numbers quoted from the studies it cites).'),
      p('Where the books differ: McRae gives the plan by Mayo type and age (70 years). Rockwood says either method suits a simple fracture and leaves the choice to the surgeon, and some surgeons plate every olecranon fracture to avoid wire problems. Both views are shown; neither source gives an age cut-off beyond McRae’s 70.')
    ] },
    { id: 'fix', title: 'Tension band or plate', refs: ['mcrae4-c10'], blocks: [
      fig('tr-ol-tbw', 'Figure-of-eight tension band with two parallel K-wires in the medullary canal or anterior cortex (Handbook Fig. 19.3).', KOVAL_CH(19, 'Olecranon')),
      fig('tr-el-tbw-xr', 'Tension band fixation of a Mayo 2A olecranon fracture, lateral and AP.', C('10.26', '203')),
      fig('tr-el-tbw', 'Tension band wire in six steps: drill the ulna, place two K-wires, pass the wire deep to the triceps, tension, bend the wires, bury them.', C('10.27', '204')),
      fig('tr-el-plate', 'Mayo 2B fracture fixed with a plate: A before, B after.', C('10.28', '204')),
      table('Tension band wire steps', ['Step', 'Do'], [
        ['1', 'Drill a 2.5-mm transverse hole in the ulna, 40 mm from the fracture and 5 mm back from the ulnar border'],
        ['2', 'Two parallel 1.6-mm K-wires across the fracture, just through the volar cortex; withdraw 10 mm'],
        ['3', 'Pass the 1.2-mm wire through the distal hole and deep to the triceps (use a large cannula to guide it)'],
        ['4', 'Pull and twist; the wire is at its limit when it goes dull; leave three full twists, bend toward the bone'],
        ['5 and 6', 'Bend the K-wire ends 180° and cut them, then drive them into the triceps to capture the loop']
      ], 'Courtesy: McRae 4e ch. 10, Surgical technique: olecranon tension band wiring.'),
      p('Set-up: supine with the arm across the chest, or lateral. Incision from 2 cm proximal to the tip along the ulna for 12 cm. The ulnar nerve is not exposed (McRae ch. 10).'),
      table('Review', ['Week', 'Do'], [
        ['1', 'Wound check, congruent joint, start movement'],
        ['6', 'Range and stability; discharge if satisfied']
      ], 'Courtesy: McRae 4e ch. 10, Outpatient management (union at about 6 weeks, review at 10 weeks if delayed).')
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch41'], blocks: [
      p('Tension band wire (Rockwood ch. 41). Key surgical steps from Rockwood and Green 10e, ch. 41.'),
      how([ 'Clean the fracture edges and reduce with a pointed reduction clamp' ],[ 'Place two 1.6 mm (0.062 inch) K-wires from the tip of the olecranon, exiting the anteromedial cortex of the ulna distal to the fracture. Keep them at least 15 mm from the tip of the coronoid and no more than 10 mm through the anterior cortex' ],[ 'Back the wires out about 1 cm so the fragment can impact' ],[ 'Drill a 2.0 mm hole from medial to lateral through the dorsal cortex of the ulna, about 2 cm distal to the fracture' ],[ 'Pass an 18 or 20 gauge wire through the hole and under the triceps tendon in a figure-of-eight' ],[ 'Tighten the figure-of-eight at both twists together, then cut and bend the wire' ],[ 'Bend the K-wires over and bury them deep in the triceps tendon, so that they catch the figure-of-eight wire' ]),
      p('Plate (Rockwood ch. 41). Key surgical steps from Rockwood and Green 10e, ch. 41.'),
      how([ 'Reduce with a pointed clamp and hold with provisional K-wires' ],[ 'Split the triceps tendon at its insertion so the plate sits flat on the bone' ],[ 'Fix the plate distally with a cortical screw in the oblong hole, if there is one' ],[ 'Tighten the home-run screw (from the proximal plate down the canal) and the distal screw one after the other to compress' ],[ 'Place the home-run screw just under the subchondral bone to support comminution' ],[ 'Aim screws medially and keep clear of the proximal radio-ulnar joint (PRUJ)' ],[ 'Add a tension band, triceps suture or another plate if the fixation is still not enough' ]),
      p('Intramedullary screw with tension band (Rockwood ch. 41). Key surgical steps from Rockwood and Green 10e, ch. 41.'),
      how([ 'Reduce with a pointed clamp and hold with K-wires' ],[ 'Starting point: centre of the olecranon in the AP view, and lateral to the midline in the lateral view (the ulna bows)' ],[ 'Drill 3.2 mm, then 4.5 mm in the proximal fragment, for a 6.5 mm screw. A starting point that is too medial makes the drill hit the cortex and the fracture shifts' ],[ 'Pass the tension band as above' ],[ 'Tighten the tension band and advance the screw with a washer one after the other' ],[ 'Bury the screw head under the split in the triceps tendon' ]),
      p('Excision and triceps advancement (Rockwood ch. 41). Key surgical steps from Rockwood and Green 10e, ch. 41.'),
      how([ 'Remove all the olecranon fragments' ],[ 'Put a Krackow (interlocking) no. 2 FiberWire suture in the triceps tendon' ],[ 'Drill 2 mm holes in the proximal ulna beside the dorsal surface' ],[ 'Tie the knots away from the dorsal surface so they do not stick out. Dorsal placement is stronger than placement next to the joint surface' ]),
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c10'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Non-operative', 'Long arm cast or splint at 45° to 90°; X-ray at 5 to 7 days; protected motion at 3 weeks; union 6 to 8 weeks', 'Collar and cuff; free movement; splint 2 weeks if needed'],
        ['Indications', 'Any displaced fracture (extensor mechanism) or articular incongruity', 'Mayo 2 under 70, Mayo 3'],
        ['Fixation', 'Tension band; 6.5-mm intramedullary screw; locked nail; plate (especially distal to the coronoid)', 'Tension band 2A; plate 2B and 3'],
        ['Excision', 'Up to 50% of the olecranon with triceps repair; not in fracture-dislocation or radial head fracture', 'Not described'],
        ['Complications', 'Symptomatic hardware up to 80%; removal 34% to 66%; stiffness up to 50%; nonunion 5%', 'Hardware irritation commonest']
      ], KOVAL_CH(19, 'Olecranon'))
    ] }
  ]
});

export const traumaElbowDislocation = pack({
  id: 'trauma-elbow-dislocation-guide', title: 'Elbow Dislocation and Terrible Triad', place: 'traumaElbow', updated: '2026-12-24',
  summary: 'Reduce, backslab, repeat X-ray; simple versus complex; coronoid, Regan-Morrey and Wrightington; terrible triad steps',
  aliases: ['elbow dislocation', 'terrible triad', 'coronoid fracture', 'Regan Morrey', 'Wrightington', 'posteromedial rotatory instability', 'lateral ligament complex', 'LCL', 'elbow reduction', 'posterolateral rotatory instability', 'fracture dislocation elbow', 'external fixator elbow'],
  badges: ['Rockwood ch. 40', 'McRae ch. 10'],
  basis: 'McRae 4e ch. 10 (Elbow dislocation). Cross-checked against Rockwood and Green 10e ch. 40 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'A simple dislocation is benign. Any bone injury, even a tiny coronoid chip, changes the plan.',
  stats: [
    ['90%', 'Are posterior', 'info', 'McRae ch. 10.'],
    ['50%', 'Are simple (ligaments only); 50% have a bone injury', 'info', 'McRae ch. 10.'],
    ['1 to 2 weeks', 'Backslab for a simple dislocation', 'op', 'McRae ch. 10.'],
    ['50%', 'Coronoid size separating Regan-Morrey II and III', 'warn', 'McRae ch. 10.']
  ],
  look: [
    ['Deformed elbow held near extension; olecranon and epicondyle triangle lost.', 'McRae ch. 10.'],
    ['Ulnar neurapraxia is common. Compare the radial pulse with the other side.', 'McRae ch. 10.'],
    'Children: think supracondylar fracture'
  ],
  act: [
    ['AP and lateral X-ray, then reduce with sedation and analgesia.', 'McRae ch. 10.'],
    ['Backslab at 90° from wrist to upper humerus. Repeat X-ray and nerve check.', 'McRae ch. 10.'],
    ['Look for any triangle of bone in front of the elbow: coronoid until proved otherwise.', 'McRae ch. 10.']
  ],
  flags: [
    ['Complex dislocation, neurovascular compromise, open injury: inpatient referral.', 'McRae ch. 10.'],
    ['Loose body in the joint or a non-congruent reduction.', 'McRae ch. 10.']
  ],
  numbers: ['Simple: 1 to 2 weeks backslab', 'Terrible triad: radial head plus coronoid plus dislocation', 'Ex-fix for 2 to 3 weeks if still unstable'],
  key: [
    ['Simple dislocations have a good outlook and low redislocation.', 'McRae ch. 10, key point.'],
    ['Never simply excise the radial head in this setting.', 'McRae ch. 10.'],
    ['Inability to flex beyond 90° suggests posteromedial rotatory instability.', 'McRae ch. 10.']
  ],
  glance: [
    sequence('Reduction', 'Sedation', 'Counter-traction', 'Centre olecranon between epicondyles', 'In-line traction, feel the clunk', 'Flex to 90', 'Check triangle and movement'),
    cards('Triad', ['Dislocation', 'Elbow out', 'Reduce', 'info'], ['Radial head', 'Fractured', 'Fix or replace', 'op'], ['Coronoid', 'Fracture, even a chip', 'Fix or repair capsule', 'warn']),
    dodont(['Check the whole forearm and wrist', 'Look at the radial head and coronoid on the post-reduction film', 'Start movement early if stable'], ['Immobilise for weeks', 'Excise the radial head', 'Ignore a small anterior bone fragment'])
  ],
  mistakes: [
    ['Calling it simple without looking for fractures', 'A tiny coronoid fracture means an unstable elbow.', 'Examine the films carefully after reduction (McRae ch. 10).'],
    ['Forgetting nerve and pulse checks after reduction', 'Ulnar neurapraxia is common and arterial injury is easy to miss.', 'Repeat the assessment (McRae ch. 10).'],
    ['Long immobilisation', 'Stiffness is the rule after elbow injury.', 'Early movement once stable (McRae ch. 10, Handbook ch. 18).']
  ],
  from: 'McRae 4e ch. 10; Handbook of Fractures 6e ch. 18.',
  refs: ['rg10-ch40', 'koval-hof6', 'mcrae4-c10'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 10 and Handbook of Fractures 6e ch. 18 were used. Sedation drugs and doses are not included: follow local protocol.', 'Rockwood and Green 10e ch. 40 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'reduce', title: 'Reduce it', refs: ['mcrae4-c10'], blocks: [
      quickFig('tr-el-disl', 'Simple elbow dislocation: lateral and AP views.', C('10.31', '209')),
      fig('tr-el-red1', 'Closed reduction technique 1: A counter-traction and traction in line, B centre the olecranon, C flex to 90°.', C('10.33', '210')),
      fig('tr-el-red2', 'Closed reduction technique 2: push the olecranon distally, anteriorly and medially while an assistant gives traction and flexion.', C('10.34', '210')),
      p('Landmark to judge the result: the tip of the olecranon and the two epicondyles form an equilateral triangle when the elbow is bent to 90 degrees. If the triangle is gone, the elbow is still out.'),
      how(
        ['Prepare', 'Patient supine on the trolley, with sedation and pain relief. A muscular patient may need a lot of force. Check the pulse and the nerves first.'],
        ['Counter-traction', 'An assistant holds the upper arm.'],
        ['Take hold', 'One hand grips the wrist. The other hand cradles the back of the elbow.'],
        ['Centre the olecranon', 'With the cradling hand, correct any sideways shift so the olecranon sits between the two epicondyles.'],
        ['Pull in line', 'Steady traction along the forearm with both hands. A clunk means it is reduced.'],
        ['Flex to 90 degrees', 'Check the triangle again and that the elbow flexes, extends and rotates.'],
        ['Second method, if the first fails', 'Hold the upper arm and push the olecranon down, forward and inward with your thumbs while an assistant pulls and bends the elbow a little.'],
        ['Splint and re-check', 'Above-elbow back slab at 90 degrees, wrist to upper arm. Repeat X-rays: the joint must be congruent, with no loose bone in it, and any triangular fragment in front of the elbow is a coronoid fracture until proved otherwise. Re-check the pulse and the nerves, the ulnar nerve especially.']
      ),
      facts(
        ['Supine on the trolley with sedation and analgesia; a muscular patient may need considerable force.', 'McRae ch. 10.'],
        ['After reduction: above-elbow backslab at 90°, repeat X-ray, check that the joint is congruent with no loose body, repeat nerve and pulse check, especially the ulnar nerve.', 'McRae ch. 10.'],
        ['Simple stable dislocations: backslab for 1 to 2 weeks and early rehabilitation.', 'McRae ch. 10.']
      )
    ] },
    { id: 'classify', title: 'Coronoid and complex patterns', refs: ['mcrae4-c10'], blocks: [
      fig('tr-el-rm', 'Regan and Morrey classification of coronoid fractures: I tip avulsion, II under 50%, III over 50%.', C('10.29', '207')),
      link('/classifications/regan-morrey', 'Regan-Morrey classification: live tool'),
      fig('tr-el-wr', 'Wrightington classification: anteromedial, basal, combined (terrible triad) and diaphyseal.', C('10.30', '208')),
      fig('tr-el-triad', 'Terrible triad: after reduction the coronoid is blunted, there is a bone fragment in front of the humerus and the radius remains subluxed.', C('10.32', '209')),
      facts(
        ['The elbow is held by the humero-ulnar joint, the medial collateral ligament and the lateral ligament complex (primary stabilisers). Secondary: radiocapitellar joint, capsule, flexor and extensor origins.', 'McRae ch. 10, Box 10.1.'],
        ['If primary and secondary stabilisers are both lost, the elbow is inherently unstable.', 'McRae ch. 10.']
      )
    ] },
    { id: 'surgery', title: 'Terrible triad: the four steps', refs: ['mcrae4-c10'], blocks: [
      ifthen('Terrible triad plan', [
        ['Radial head', 'Fix if two or three large fragments; otherwise replace. Never simply excise', 'McRae ch. 10.'],
        ['Coronoid', 'Small fragment: transosseous suture; large type III: screw', 'McRae ch. 10.'],
        ['Lateral ligament complex', 'Reattach with suture anchors in the bare area of the lateral epicondyle', 'McRae ch. 10.'],
        ['Still unstable', 'Repair the medial collateral ligament; if still unstable, a hinged external fixator for 2 or 3 weeks', 'McRae ch. 10.']
      ]),
      facts(
        ['Elbow utility incision, longitudinal posterior; Kocher approach between anconeus and extensor carpi ulnaris; pronate the forearm to protect the PIN.', 'McRae ch. 10.'],
        ['Check stability and congruity clinically and with the image intensifier.', 'McRae ch. 10.']
      )
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch40'], blocks: [
      p('ORIF of Simple Elbow Dislocation. Key surgical steps from Rockwood and Green 10e, ch. 40.'),
      how([ 'Posterior midline incision' ],[ 'Approach lateral side first' ],[ 'Inspect and clean joint' ],[ 'Repair LCL and extensor muscle origin to the lateral epicondyle of the humerus and repair fascia' ],[ 'Test for stability using gravity extension in supination to assess LCL repair and pronation to assess for posteromedial instability' ],[ 'If still unstable, repair MCL and flexor–pronator origin' ],[ 'If still unstable, apply a static external fixator or an internal joint stabilizer' ],[ 'Consider cross-pin or cross-screw as a salvage' ],[ 'Temporary bridge plating can also be employed' ]),
      p('ORIF of Terrible Triad Injuries. Key surgical steps from Rockwood and Green 10e, ch. 40.'),
      how([ 'Fluoroscopic examination of elbow under anesthesia' ],[ 'Lateral surgical approach to elbow through posterior midline or lateral skin incision' ],[ 'Deep Kocher approach' ],[ 'Fix coronoid from lateral surgical approach if possible using posterior-to-anterior screws if larger fragment or suture fixation of anterior capsule if smaller fragment(s)' ],[ 'Fix or replace radial head' ],[ 'Repair LCL and common extensor muscles using transosseous sutures or suture anchors' ],[ 'Reevaluate elbow stability using fluoroscopy' ],[ 'Perform medial surgical approach if unable to fix coronoid fracture from lateral surgical approach or if residual instability is present following repair of coronoid, radial head, and LCL' ],[ 'Use floor of ulnar nerve approach to access coronoid and MCL' ],[ 'Perform in situ release or transpose ulnar nerve' ],[ 'Fix coronoid with posterior-to-anterior screws or buttress plate' ],[ 'Repair MCL and common flexor muscles using transosseous sutures or suture anchors' ],[ 'Reevaluate elbow stability using fluoroscopy' ],[ 'If the elbow is still unstable, apply external fixator, internal fixator or temporary bridge plate' ]),
      p('ORIF of PMRI of the Elbow. Key surgical steps from Rockwood and Green 10e, ch. 40.'),
      how([ 'Fluoroscopic examination of elbow under anesthesia' ],[ 'Medial surgical approach to elbow through posterior midline or medial skin incision' ],[ 'Split FCU and perform an in situ release of ulnar nerve; transpose if needed' ],[ 'Use floor of ulnar nerve approach to coronoid' ],[ 'Elevate flexor–pronator muscles off ulna from distal to proximal, preserving the MCL insertion on the sublime tubercle' ],[ 'Fix anteromedial coronoid fracture with a buttress plate' ],[ 'Use small screws or threaded K-wires for fixation of smaller fragment(s)' ],[ 'Repair MCL if injured and reattach flexor–pronator mass' ],[ 'Reevaluate elbow stability using fluoroscopy' ],[ 'Perform lateral Kocher approach and repair LCL if required using transosseous sutures or suture anchors' ],[ 'Reevaluate elbow stability using fluoroscopy' ],[ 'If elbow still unstable or coronoid fixation is tenuous, apply external fixator or temporary bridge plate' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch40', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['After reduction', 'Take the elbow through flexion and extension in pronation, neutral and supination; pronation often improves stability. If it redislocates at more than 30° of flexion consider surgery; varus-valgus laxity alone is not an indication', 'Unstable under 30°: pronate and reassess; over 30°: consider surgery (Handbook). Same'],
        ['Immobilisation', 'Light plaster splint at 90°; remove at 1 week and test stability; active motion within the stable arc, an overhead protocol; residual extension block reduced by 10° a week', 'Backslab 1 to 2 weeks (McRae); Handbook splint then hinged brace after 3 to 5 days. Rockwood: about 1 week'],
        ['Outcome', 'Most have some stiffness or pain; under 10% report residual instability; recurrent dislocation is uncommon', 'Stiffness usual. Same'],
        ['Coronoid fracture', 'Occurs in 2% to 15% of ulnohumeral dislocations; Regan and Morrey types I to III by height (II under 50%); anteromedial facet fractures go with posteromedial rotatory instability', 'Regan and Morrey I tip, II under 50%, III over 50%. Same'],
        ['Terrible triad', 'Dislocation with radial head and coronoid fracture; treated by fixing or replacing the radial head, fixing the coronoid, and repairing the lateral ligament, with the medial side added only if still unstable', 'Repair MCL and hinged fixator if unstable (McRae)']
      ], RG10_CH(40, 'Elbow Dislocations and Terrible Triad Injuries', 'Graham J. W. King, Daphne M. Beingessner, and J. Whitcomb Pollock')),
      warn('Not compared: Rockwood describes the steps of coronoid and ligament repair in detail; this page does not teach the operation.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c10'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Stable simple dislocation', 'Splint at 90° then hinged orthosis after 3 to 5 days; hinged brace to 6 weeks; recovery 3 to 6 months', 'Backslab 1 to 2 weeks, then early rehabilitation'],
        ['Instability', 'Unstable under 30° flexion: pronate the forearm and reassess; unstable over 30°: consider surgery', 'Redisplacement means surgery'],
        ['Surgery for simple', 'LCL repair first; MCL if still unstable; hinged external fixation as an option', 'Four principles including LCL repair'],
        ['Terrible triad', 'Radial head fix or replace, coronoid fixation or capsule repair, LCL repair; most do not advocate acute MCL repair', 'Same steps; MCL occasionally'],
        ['Complications', 'Stiffness usual; ulnar nerve most common; brachial artery; do not immobilise beyond 2 weeks; exploration if no recovery at 3 months', 'Ulnar neurapraxia common']
      ], KOVAL_CH(18, 'Elbow Dislocation'))
    ] }
  ]
});
