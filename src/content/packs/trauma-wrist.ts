import { KOVAL_CH, MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(12, 'Wrist and carpus', fig, page);

export const traumaWristXray = pack({
  id: 'trauma-wrist-xray-guide', title: 'Wrist X-rays: How to Read Them', place: 'traumaWrist', updated: '2026-12-24',
  summary: 'Radial inclination, volar tilt, ulnar variance, radiocarpal alignment, Gilula lines, scapholunate angle and the scaphoid series',
  aliases: ['wrist xray', 'radial inclination', 'volar tilt', 'ulnar variance', 'radiocarpal alignment', 'Gilula lines', 'scapholunate angle', 'scaphoid series', 'carpal alignment', 'wrist radiograph views', 'dorsal tilt'],
  badges: ['Rockwood ch. 43', 'McRae ch. 12'],
  basis: 'McRae 4e ch. 12 (Wrist and carpus: radiographs). Cross-checked against Rockwood and Green 10e ch. 43 (see the Rockwood section)',
  tagline: 'Angles change with rotation. Radiocarpal alignment on the lateral view tells you more.',
  stats: [
    ['22°', 'Normal radial inclination (PA view)', 'ok', 'McRae ch. 12, Fig. 12.7.'],
    ['11°', 'Normal volar tilt (lateral view)', 'ok', 'McRae ch. 12, Fig. 12.7.'],
    ['30–60°', 'Normal scapholunate angle', 'info', 'McRae ch. 12: outside this suggests scapholunate ligament injury.'],
    ['4 views', 'Scaphoid series', 'op', 'McRae ch. 12: PA in ulnar deviation, lateral, oblique, scaphoid view.']
  ],
  look: [
    ['Include the distal quarter of the forearm, the whole carpus and all metacarpals.', 'McRae ch. 12.'],
    ['Radius a few millimetres longer than the ulna.', 'McRae ch. 12: ulnar variance.'],
    ['Lines through the radius and capitate should meet in the carpus.', 'McRae ch. 12: if not, the fracture is displaced.']
  ],
  act: [
    ['Name each carpal bone, check contours and equal joint spaces.', 'McRae ch. 12.'],
    ['Draw Gilula lines I, II and III. They must be smooth arcs.', 'McRae ch. 12, Fig. 12.9.'],
    ['Pain at the scaphoid or a ligament injury: scaphoid series.', 'McRae ch. 12.']
  ],
  flags: [
    ['A wide gap between scaphoid and lunate on the PA view.', 'McRae ch. 12: scapholunate ligament disruption.'],
    ['Normal X-ray but tender wrist: re-examine, consider MRI.', 'McRae ch. 12: MRI excludes an occult scaphoid fracture.']
  ],
  numbers: ['Inclination 22°, volar tilt 11°', 'Scapholunate angle 30 to 60°', 'Significant displacement: dorsal tilt over 10° (more than 20° from normal), ulnar variance over 5 mm, step over 2 mm'],
  key: [
    ['Angles depend on rotation. Two films of the same fracture can give very different numbers.', 'McRae ch. 12.'],
    ['Radiocarpal alignment is more helpful than angles.', 'McRae ch. 12.'],
    ['A subtle fracture shows as an increase in dorsal concavity with kinking, a break in the anterior cortex, or irregularity on the lateral radius.', 'McRae ch. 12, Fig. 12.16.']
  ],
  glance: [
    sequence('Read a wrist in order', 'PA: inclination, ulnar variance', 'Lateral: volar tilt', 'Lateral: radiocarpal alignment', 'PA: each carpal bone, joint spaces', 'Gilula lines I, II, III', 'Scapholunate angle on lateral'),
    cards('Normal numbers', ['Incl', '22°', 'Radial inclination', 'ok'], ['Tilt', '11°', 'Volar tilt', 'ok'], ['SL', '30 to 60°', 'Scapholunate angle', 'info'], ['Ulna', 'Radius a few mm longer', 'Ulnar variance', 'info'])
  ],
  mistakes: [
    ['Trusting an angle from a rotated film', 'Measured angles change a lot with rotation.', 'Use radiocarpal alignment as well (McRae ch. 12).'],
    ['Looking only at the radius', 'Carpal injuries are missed.', 'Name every carpal bone and check Gilula lines (McRae ch. 12).'],
    ['Ordering a plain wrist for a suspected scaphoid fracture only', 'The oblique scaphoid is poorly seen.', 'Order the scaphoid series (McRae ch. 12).']
  ],
  from: 'McRae 4e ch. 12.',
  refs: ['rg10-ch43', 'rg10-ch44', 'mcrae4-c12'],
  verify: ['ATLS is not among our sources.', 'The measuring method is from McRae ch. 12 only. The exam-guide pages on measurements in the arthroplasty and arthroscopy sections use other sources.', 'Rockwood and Green 10e ch. 43 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'angles', title: 'Angles and alignment', refs: ['mcrae4-c12'], blocks: [
      quickFig('tr-wr-incl', 'Normal wrist: A, PA view with radial inclination 22°. B, lateral view with volar tilt 11°.', C('12.7', '235')),
      facts(
        ['PA view: hand palm down. Lateral: ulnar side of the wrist on the plate.', 'McRae ch. 12.'],
        ['Normal volar tilt 11°, radial inclination 22°.', 'McRae ch. 12.'],
        ['The radius should be a few millimetres longer than the ulna (ulnar variance).', 'McRae ch. 12.']
      ),
      fig('tr-wr-align', 'Radiocarpal alignment on the lateral view: the scaphoid, lunate and capitate form a chain, like an egg (capitate) in an eggcup (lunate) on a table (radius).', C('12.8', '235')),
      p('Lines through the centre of the radius and the centre of the capitate should meet within the carpus. If they do not, treat the fracture as displaced (McRae ch. 12).')
    ] },
    { id: 'carpus', title: 'Carpus: Gilula lines and the scaphoid series', refs: ['mcrae4-c12'], blocks: [
      fig('tr-wr-gilula', 'Gilula lines. I: proximal curve of scaphoid, lunate, triquetrum. II: distal curve of the same bones. III: proximal curve of capitate and hamate.', C('12.9', '236')),
      fig('tr-wr-scaphoid-series', 'The scaphoid series: PA in ulnar deviation, lateral (scapholunate angle), oblique with the hand supinated 30°, and the scaphoid view (PA with the tube tilted 30° distally).', C('12.10', '236')),
      facts(
        ['Carpal alignment on PA: joint spaces should be equal. A wide scaphoid-lunate gap suggests scapholunate ligament disruption.', 'McRae ch. 12.'],
        ['CT for complex distal radius fractures or carpal instability. MRI for occult carpal fractures, ligament injuries and the TFCC, but not for acute wrist fractures.', 'McRae ch. 12.']
      ),
      link('/topic/trauma-dr-fracture-guide', 'Distal radius fracture: patterns and decisions')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch43', 'rg10-ch44'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Normal volar tilt', 'Average 11° to 12° (range 0° to 28°)', '11°. Same'],
        ['Normal radial inclination', 'Average 22° to 23° (range 12° to 30°)', '22°. Same'],
        ['Normal radial height', '11 to 12 mm (range 8 to 18 mm); measured on a true PA view; ulnar variance is a different measure', 'Not shown. Page uses ulnar variance over 5 mm as significant'],
        ['Scapholunate angle', 'Normal 45° (30° to 60°)', '30° to 60°. Same'],
        ['Gilula arcs and carpal height', 'Three arcs on the neutral PA; carpal height ratio normal 50% (45% to 60%), under 45% means carpal collapse', 'Gilula lines named. Same; carpal height not given'],
        ['Rotation changes the numbers', 'A 5° rotation changes volar tilt by 1.6°; measure on a true lateral', 'Not stated. Same advice: true lateral']
      ], RG10_CH(43, 'Fractures of the Distal Radius and Ulna', 'Marc J. Richard and David S. Ruch'))
    ] }
  ]
});

export const traumaDrFracture = pack({
  id: 'trauma-dr-fracture-guide', title: 'Distal Radius Fracture: Patterns and Decisions', place: 'traumaWrist', updated: '2026-12-24',
  summary: 'Colles, Smith, Barton, chauffeur, lunate fossa and die-punch; what makes a fracture unstable; who needs a cast, wires or a plate',
  aliases: ['distal radius fracture', 'Colles fracture', 'Smith fracture', 'Barton fracture', 'chauffeur fracture', 'die punch', 'wrist fracture', 'Frykman', 'dinner fork deformity', 'unstable distal radius', 'DRF'],
  badges: ['Rockwood ch. 43', 'McRae ch. 12'],
  basis: 'McRae 4e ch. 12 (Distal radial fractures). Cross-checked against Rockwood and Green 10e ch. 43 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Smith and Barton are unstable: surgery. Colles: reduce if displaced, and watch for slip.',
  stats: [
    ['Smith, Barton', 'Unstable: usually surgery', 'warn', 'McRae ch. 12: inherently unstable and usually not suitable for closed reduction.'],
    ['1 week', 'Review with X-ray after a week', 'info', 'McRae ch. 12: for undisplaced or reduced fractures.'],
    ['Over 10°', 'Dorsal tilt considered significant (beyond neutral)', 'op', 'McRae ch. 12: more than 10° dorsal tilt, i.e. more than 20° from the normal volar tilt.']
  ],
  look: [
    ['Fall on an outstretched hand; dinner-fork deformity means dorsal displacement.', 'McRae ch. 12.'],
    ['Look for open wounds, and examine the elbow above and fingers below.', 'McRae ch. 12.'],
    'Median nerve before and after any reduction'
  ],
  act: [
    ['Undisplaced: removable splint. No reduction.', 'McRae ch. 12.'],
    ['Displaced Colles without nerve or skin problem: planned reduction under Bier or haematoma block, then cast.', 'McRae ch. 12.'],
    ['Smith or Barton: Colles backslab for comfort, then surgery.', 'McRae ch. 12.']
  ],
  flags: [
    ['Median nerve palsy: acute carpal tunnel syndrome, may need urgent decompression.', 'McRae ch. 12.'],
    ['High-energy injury: forearm compartment syndrome.', 'McRae ch. 12: a surgical emergency.']
  ],
  numbers: ['Significant: loss of radiocarpal alignment, dorsal tilt over 10°, ulnar variance over 5 mm, step over 2 mm', 'Review with X-ray at 1 week', 'Frykman: 8 types, odd = joint, even = plus ulnar styloid'],
  key: [
    ['Dorsal comminution in osteoporotic bone makes a Colles unstable.', 'McRae ch. 12.'],
    ['There is no consensus on what is significant displacement. Think of age, hand dominance, work and function.', 'McRae ch. 12.'],
    ['Referral: open, grossly displaced or comminuted, failed closed reduction, or neurovascular compromise.', 'McRae ch. 12, inpatient referral.']
  ],
  glance: [
    cards('Eponyms', ['Colles', 'Extra-articular, dorsal displacement', 'Elderly, fall on hand', 'info'], ['Smith', 'Volar displacement', 'Unstable', 'warn'], ['Barton', 'Intra-articular rim fracture, volar', 'Unstable', 'warn'], ['Chauffeur', 'Radial styloid', 'Look for scaphoid', 'op'], ['Die-punch', 'Impacted articular piece', 'Needs levers and wires', 'op']),
    dodont(['Check the median nerve before and after', 'Review at 1 week with X-ray', 'Document function and hand dominance'], ['Reduce an undisplaced fracture', 'Cast in the cotton-loader position', 'Rely on one rotated X-ray'])
  ],
  mistakes: [
    ['Trying closed reduction of a Smith or Barton fracture', 'They are inherently unstable and slip.', 'Backslab for comfort, then plan surgery (McRae ch. 12).'],
    ['Missing an acute carpal tunnel syndrome', 'Median nerve damage and later pain.', 'Test median sensation after reduction and watch for a palsy (McRae ch. 12).'],
    ['Calling a fracture stable at the first film', 'Dorsal comminution can collapse in the cast.', 'Review at 1 week with X-ray (McRae ch. 12).']
  ],
  from: 'McRae 4e ch. 12.',
  refs: ['rg10-ch43', 'koval-hof6', 'mcrae4-c12', 'mcrae4-c4'],
  verify: ['ATLS is not among our sources.', 'Age-based thresholds for an acceptable reduction are in the live tool. McRae gives the numbers above and says there is no consensus.', 'Rockwood and Green 10e ch. 43 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'patterns', title: 'Fracture patterns', refs: ['mcrae4-c12'], blocks: [
      fig('tr-dr-meas', 'Normal distal radius measurements: radial length 11 mm (8 to 18), palmar tilt 11 to 12 degrees (0 to 28), radial inclination 23 degrees (13 to 30) (Handbook Fig. 22.2).', KOVAL_CH(22, 'Distal Radius Fractures')),
      fig('tr-dr-epon', 'Eponymic distal radius fractures: Colles, Barton, Smith, Chauffeur, and the Malone four-part pattern that stresses the DRUJ and ulnar column (Handbook Fig. 22.4).', KOVAL_CH(22, 'Distal Radius Fractures')),
      quickFig('tr-wr-patterns', 'Wrist fracture patterns: Colles (dorsal), Smith (volar), Barton (volar), radial styloid (chauffeur), lunate fossa, die-punch.', C('12.11', '238')),
      table('Patterns', ['Pattern', 'What it is'], [
        ['Colles', 'Common extra-articular fracture with dorsal displacement, usually elderly after a fall'],
        ['Smith', 'Oblique extra-articular fracture with volar displacement. Unstable, treated surgically'],
        ['Barton', 'Intra-articular fracture with volar displacement. The dorsal form is a reverse Barton'],
        ['Chauffeur', 'Isolated radial styloid fracture, loading of the scaphoid against the radius'],
        ['Lunate fossa', 'Volar lunate fossa carries the extrinsic ligaments. Displacement can subluxate the whole carpus'],
        ['Die-punch', 'Articular surface impacted below the adjacent cartilage: needs levers and wires']
      ], 'Courtesy: McRae 4e ch. 12, Figs 12.11 to 12.15.'),
      fig('tr-wr-colles-xr', 'Colles fracture: A, PA view. B, lateral view.', C('12.12', '238')),
      p('Classifications: AO (extra-articular, partial articular, complete articular) and Frykman (eight types: odd numbers for joint involvement, even numbers add an ulnar styloid fracture). Both are quoted widely; in practice describe stability and displacement (McRae ch. 12).')
    ] },
    { id: 'decide', title: 'Stable or unstable? Cast or surgery?', refs: ['mcrae4-c12'], blocks: [
      facts(
        ['Significant displacement is commonly taken as: loss of radiocarpal alignment, dorsal tilt over 10° (more than 20° from the normal volar tilt), positive ulnar variance over 5 mm, or an articular step over 2 mm.', 'McRae ch. 12. There is no consensus, so age, hand dominance, occupation and function count too.'],
        ['Undisplaced or minimally displaced: removable splint.', 'McRae ch. 12.'],
        ['Displaced Colles without nerve or skin problems: planned reduction under a Bier block or haematoma block, then a backslab.', 'McRae ch. 12.'],
        ['Urgent reduction under sedation if there is acute nerve compromise or skin at risk.', 'McRae ch. 12.'],
        ['Very comminuted, unstable, or displaced into the joint: consider primary surgical fixation.', 'McRae ch. 12.']
      ),
      ifthen('Conservative or operative?', [
        ['Minimally displaced, or reduced and holding', 'Splint or cast, X-ray review at 1 week', 'McRae ch. 12.'],
        ['Displaced, but cognitive impairment, serious illness or low demand', 'Cast treatment is acceptable', 'McRae ch. 12.'],
        ['Unstable, grossly displaced, irreducible, or slips in the cast', 'Consider surgical fixation', 'McRae ch. 12.'],
        ['Smith or Barton', 'Surgery', 'McRae ch. 12.']
      ]),
      warn('Median nerve palsy means acute carpal tunnel syndrome and may need urgent decompression. Forearm compartment syndrome can follow high-energy injuries (McRae ch. 12).'),
      link('/tools/drf-check', 'Distal radius: acceptable reduction? (by age)'),
      link('/topic/trauma-dr-treatment-guide', 'Distal radius: cast, wires, plate, fixator')
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch43'], blocks: [
      p('Closed Reduction and Percutaneous Pinning. Key surgical steps from Rockwood and Green 10e, ch. 43.'),
      how([ 'Reduce fracture' ],[ 'Small stab incision over radial styloid, spread to protect radial sensory nerve' ],[ 'Insert pin in tip of styloid in midsagittal plane of radius toward ulnar cortex proximal to the fracture and place bicortical. Place second pin slightly more proximal in the same sagittal plane and diverging coronally pinning using two radial styloid pins and a single dorsal ulnar pin.' ]),
      p('ORIF Through a Volar Approach. Key surgical steps from Rockwood and Green 10e, ch. 43.'),
      how([ 'Incision along the flexor carpi radialis (FCR) tendon' ],[ 'Develop plane between radial artery and FCR, retracting FCR ulnarly' ],[ 'Lift PQ off the volar surface of the radius' ],[ 'Obtain a sigmoid notch view of the distal radius and maintain that view for plate positioning and evaluation' ],[ 'Position plate along the radial shaft proximally' ],[ 'Distally, position the plate as distal as it needs to be to capture subchondral bone and as ulnar as it can be to capture the lunate facet' ],[ 'Avoid placing the plate distal to watershed line' ],[ 'Place a screw in the radial shaft, ideally through an oblong hole to allow adjustments as needed' ],[ 'Place initial distal locking screw and confirm reduction fluoroscopically' ],[ 'Fill-in remaining screw holes and confirm extra-articular positioning' ],[ 'If desired, repair PQ over distal edge of the plate' ]),
      p('ORIF Through a Dorsal Approach. Key surgical steps from Rockwood and Green 10e, ch. 43.'),
      how([ 'Incision between third and fourth extensor compartments' ],[ 'Incision extensor retinaculum for easy repair' ],[ 'Elevate compartments subperiosteally and leave intact' ],[ 'Mobilize EPL for transposition at closing' ],[ 'Excise posterior interosseous nerve (PIN) for later pain relief and take down Lister tubercle for plate placement' ],[ 'Place plate centrally and distal enough to capture subchondral bone' ],[ 'Place screws in the radial shaft' ],[ 'Place initial distal screw and confirm reduction fluoroscopically' ],[ 'Finish screw placement and confirm extra-articular screw position' ]),
      p('Fragment-Specific Fixation of the Distal Radius. Key surgical steps from Rockwood and Green 10e, ch. 43.'),
      how([ 'Plan incisions carefully for best access to fracture fragments' ],[ 'Most common: first extensor compartment for radial fragments, fourth extensor compartment for dorsal fragments, volar for ulnar fragments' ],[ 'Choose hardware carefully for best fixation and least prominence' ]),
      p('Bridging External Fixation of the Distal Radius. Key surgical steps from Rockwood and Green 10e, ch. 43.'),
      how([ 'Longitudinal incision over the radial aspect of the distal radial diaphysis' ],[ 'Blunt dissection to bone, protecting the superficial radial nerve and the lateral antebrachial cutaneous nerve (LABC)' ],[ 'Two bicortical pins placed in midlateral radius proximal to fracture' ],[ 'Incision over second metacarpal between first dorsal interosseous (DI) and index digital extensors' ],[ 'Two pins placed across second metacarpal and into one cortex of the third metacarpal for tricortical fixation' ],[ 'Construct external fixator with clamps and bars' ],[ 'Reduce fracture and check reduction under fluoroscopy' ],[ 'Tighten external fixator and confirm maintenance of reduction' ]),
      p('Dorsal Spanning Fixation of the Distal Radius. Key surgical steps from Rockwood and Green 10e, ch. 43.'),
      how([ 'Incision over the “bare area” of the radius between BR and ECRL' ],[ 'Second incision over the dorsum of the second or third metacarpal' ],[ 'If the spanning plate is to be applied to the third metacarpal, an additional incision is made just ulnar to Lister tubercle to facilitate passage of the plate below the third and fourth compartment tendons' ],[ 'Use a key elevator to tunnel between the incisions in preparation for plate passage' ],[ 'Place the plate from distal to proximal, confirming that the plate is deep to the extensor tendons' ],[ 'Affix the plate to the metacarpal first utilizing a single cortical screw. Provisionally secure the plate to the radius using a serrated bone-holding clamp and confirm reduction with fluoroscopy.' ],[ 'Complete fixation using at least three screws in both radius and metacarpal' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch43', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Normal values', 'Volar tilt average 11 to 12° (normal range 0° to 28°); radial height 11 to 12 mm (8 to 18 mm); radial inclination 22 to 23° (12° to 30°); ulnar variance measured on a neutral-rotation PA view', 'Page uses significant displacement: dorsal tilt over 10°, ulnar variance over 5 mm, step over 2 mm'],
        ['Dorsal tilt over 10°', 'Best-known example of a change that alters radiocarpal, ulnocarpal and DRUJ kinematics; but how radiographs relate to clinical results is still controversial', 'Dorsal tilt over 10° counts as significant. Same'],
        ['Predicting instability', 'Lafontaine: three or more of dorsal angulation over 20°, dorsal comminution, intra-articular fracture, associated ulna fracture, age over 60. One validation found only age mattered; large series: initial displacement, age, ulnar variance, comminution', 'Not given on this page; use age and comminution as a warning'],
        ['Measure on a true lateral', 'Rotation changes the numbers: 5° of rotation changes volar tilt by 1.6°; pronation reduces apparent radial length by up to 0.5 mm', 'Not given. Always measure on a true lateral'],
        ['Pattern share', 'Hand and wrist fractures 1.5% of emergency visits; distal radius is the second most common fracture in the elderly', 'Not given']
      ], RG10_CH(43, 'Fractures of the Distal Radius and Ulna', 'Marc J. Richard and David S. Ruch')),
      warn('Not compared: AO and Frykman classifications are kept as McRae gives them; Rockwood uses AO/OTA and the Fernandez classification, not compared line by line.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c12'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Acceptable healed radius (active, healthy patient)', 'Radial length within 2 to 3 mm of the other wrist; palmar tilt neutral (0°); articular step-off under 2 mm; radial inclination loss under 5°', 'Dorsal tilt over 10°, ulnar variance over 5 mm or step over 2 mm counts as significant displacement; no consensus'],
        ['Best predictor of outcome', 'Carpal alignment on the lateral view: a line along the radial shaft and a line through the capitate should meet inside the carpus', 'Radiocarpal alignment on the lateral view (capitate in the lunate cup)'],
        ['Redisplacement after closed reduction', 'More initial displacement (especially shortening), older osteopenic bone, more metaphyseal comminution; displacement in the cast predicts instability and a repeat manipulation seldom works', 'Unstable, grossly displaced or slipping in the cast: consider surgery'],
        ['Reduce first?', 'Close-reduce every fracture, even if surgery is expected: it limits swelling, relieves pain and relieves the median nerve', 'Planned reduction under a Bier or haematoma block, urgent if nerve or skin at risk'],
        ['Operate if', 'High-energy injury, loss of reduction, articular comminution or step, metaphyseal comminution or bone loss, loss of volar buttress, DRUJ incongruity, open, associated carpal, nerve or tendon injury, bilateral fractures, impaired other limb', 'Very comminuted, unstable or displaced into the joint; Smith and Barton'],
        ['Smith and Barton', 'Smith notoriously unstable, often needs ORIF; almost all Barton fractures unstable, buttress plate', 'Smith or Barton: surgery'],
        ['Carpal tunnel symptoms', 'Common (13% to 23%): traction in hyperextension, fragments, haematoma, raised compartment pressure', 'Median palsy means acute carpal tunnel syndrome: may need urgent decompression']
      ], KOVAL_CH(22, 'Distal Radius Fractures')),
      p('The two books agree on direction; the numbers differ in what they measure (Handbook: target for a healed radius; McRae: what counts as significant displacement). Neither gives age-adjusted limits: use the tool for that.')
    ] }
  ]
});

export const traumaDrTreatment = pack({
  id: 'trauma-dr-treatment-guide', title: 'Distal Radius: Cast, Wires, Plate, Fixator', place: 'traumaWrist', updated: '2026-12-24',
  summary: 'How to appraise a cast, and what each operation offers: K-wires, volar locked plate, dorsal plate, bridging and non-bridging external fixation',
  aliases: ['distal radius cast', 'K wire distal radius', 'volar locking plate', 'dorsal plate', 'external fixator wrist', 'bridging external fixation', 'Kapandji', 'joystick technique', 'lift technique', 'buttress plate', 'cotton loader'],
  badges: ['Rockwood ch. 43', 'McRae ch. 12'],
  basis: 'McRae 4e ch. 12 (Colles fractures: orthopaedic management, surgical techniques). Cross-checked against Rockwood and Green 10e ch. 43 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'No technique has proven superiority. Pick by fracture pattern. A Colles volar plate must be locked.',
  stats: [
    ['No winner', 'No objective evidence that one technique is clearly better', 'info', 'McRae ch. 12.'],
    ['Locked', 'A volar plate for a Colles-type fracture must be locked', 'op', 'McRae ch. 12: it must resist collapse into dorsal tilt.'],
    ['6 weeks', 'External fixator removed after union, in clinic', 'info', 'McRae ch. 12.']
  ],
  look: [
    ['Cast edge must not pass the palmar crease or block the thumb.', 'McRae ch. 12, Fig. 12.17.'],
    ['Cotton-loader position: excessive wrist flexion, avoid.', 'McRae ch. 12: risk of acute carpal tunnel syndrome.']
  ],
  act: [
    ['Reassess nerves and vessels after the backslab, before the repeat X-ray.', 'McRae ch. 12.'],
    ['Review at 1 week. Fixation if it slips.', 'McRae ch. 12.'],
    ['Smith and Barton: use a buttress plate, not a locked plate unless the dorsal cortex is also broken.', 'McRae ch. 12.']
  ],
  flags: [
    ['Dorsal plate: extensor tendon attrition.', 'McRae ch. 12.'],
    ['Pin-track infection with external fixation.', 'McRae ch. 12.']
  ],
  numbers: ['1.6 mm K-wires', 'Non-bridging fixator: pins in distal fragment and radial shaft', 'Bridging fixator: pins in second metacarpal; does not restore volar tilt'],
  key: [
    ['K-wires are simple and cheap, but can loosen in osteoporotic comminuted bone. Augment with an external fixator.', 'McRae ch. 12.'],
    ['A bridging fixator cannot correct dorsal tilt: ligamentotaxis through a tighter volar capsule leaves dorsal tilt, so add K-wires.', 'McRae ch. 12.'],
    ['Dorsal plates are mainly for augmenting a volar plate when small dorsal fragments are loose.', 'McRae ch. 12.']
  ],
  glance: [
    cards('Which fixation', ['Wires', 'Simple extra-articular, no intra-articular step', 'Cheap, can loosen', 'info'], ['Volar locked plate', 'Colles type, most common choice', 'Locked to resist collapse', 'ok'], ['Buttress plate', 'Smith and Barton', 'Anti-glide', 'op'], ['Fixator, non-bridging', 'Extra-articular, no joint step', 'Pins in the radius', 'info'], ['Fixator, bridging', 'Comminuted, not plateable', 'Add wires', 'warn']),
    dodont(['Trim the cast at the palmar crease and thumb', 'Check the nerve after the slab', 'Review at 1 week'], ['Use a dorsal plate for simple fractures', 'Rely on a bridging fixator for volar tilt', 'Leave a failing reduction'])
  ],
  mistakes: [
    ['Cast extends past the palmar crease', 'Finger stiffness and skin abrasion.', 'Trim to allow free finger and thumb movement (McRae ch. 12).'],
    ['Bridging fixator alone for a dorsally tilted fracture', 'It cannot restore volar tilt.', 'Add K-wires (McRae ch. 12).'],
    ['Locked plate for a Smith fracture', 'No added benefit unless the dorsal cortex is fractured.', 'Use an anti-glide buttress plate (McRae ch. 12).']
  ],
  from: 'McRae 4e ch. 12.',
  refs: ['rg10-ch43', 'koval-hof6', 'mcrae4-c12'],
  verify: ['ATLS is not among our sources.', 'McRae describes techniques only briefly. For full surgical steps use AO Principles 3e Vol. 2 (forearm and hand), to be added.', 'Rockwood and Green 10e ch. 43 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'cast', title: 'Cast appraisal', refs: ['mcrae4-c12'], blocks: [
      quickFig('tr-wr-cast-appraisal', 'Cast appraisal. A and B, the cast must be trimmed where it blocks the fingers or the thumb. C, the cotton-loader position of excessive flexion must be avoided.', C('12.17', '241')),
      facts(
        ['The plaster should not pass the palmar crease, block thumb metacarpal movement, or dig into the first web space.', 'McRae ch. 12.'],
        ['Conservative treatment is for minimally displaced fractures in a splint, reduced displaced fractures in a cast with X-ray review, and displaced fractures in patients with low demand or illness.', 'McRae ch. 12.']
      ),
      link('/topic/trauma-reduction-guide', 'Closed reduction: reduce, hold, move')
    ] },
    { id: 'choose', title: 'Which operation, and when', refs: ['mcrae4-c12', 'koval-hof6'], blocks: [
      p('McRae states that there is no objective evidence that any one technique is clearly better. Use the fracture pattern to choose.'),
      table('Choose the fixation', ['Fracture', 'Usual choice', 'Why'], [
        ['Extra-articular or simple two-part, no articular displacement', 'K-wires (Kapandji for dorsal tilt). Handbook: also good in older patients', 'Simple and cheap; wires can loosen in soft osteoporotic bone, so add a fixator if comminuted'],
        ['Colles-type with dorsal comminution that collapses in a cast', 'Volar locked plate', 'Locking resists collapse into dorsal tilt. Now the most popular method'],
        ['Smith or volar Barton', 'Buttress (anti-glide) plate', 'These are unstable and cannot be held by closed reduction'],
        ['Small isolated dorsal fragment a volar plate cannot hold', 'Dorsal plate to add to the volar plate', 'Dorsal plates irritate extensor tendons'],
        ['Intra-articular or comminuted, cannot be plated', 'Bridging fixator (add K-wires for volar tilt)', 'Restores length and inclination but rarely volar tilt; avoid over-distraction'],
        ['Fixator wanted but a large intact segment of volar cortex (over 1 cm)', 'Non-bridging fixator', 'Allows wrist movement and better volar tilt than bridging (Handbook)']
      ], 'Courtesy: McRae 4e ch. 12, Surgical techniques; Egol et al., Handbook of Fractures 6e, ch. 22 (Distal radius), Operative techniques.')
    ] },
    { id: 'surgery', title: 'Operations', refs: ['mcrae4-c12'], blocks: [
      how(
        ['K-wires', 'Closed reduction and 1.6 mm wires. One through the radial styloid in the coronal plane to the medial radial cortex, one near Lister’s tubercle in the sagittal plane out through the volar cortex. The Kapandji technique levers the dorsal segment forward with a wire driven into the volar cortex as a buttress.', 'McRae ch. 12, Fig. 12.18.'],
        ['Volar locked plate', 'Locked, to resist collapse into dorsal tilt. Reduce with temporary wires, or fix the plate to the shaft and flex the wrist, or apply it to the distal fragment first and lift it (lift technique).', 'McRae ch. 12, Figs 12.19 to 12.21.'],
        ['Dorsal plate', 'Mechanically good, but irritates the extensor tendons. Used to augment a volar plate for small dorsal fragments.', 'McRae ch. 12.'],
        ['Non-bridging fixator', 'Percutaneous, dorsal, removable. Pins into the distal fragment and the radial shaft. Allows some wrist movement. Pin-track infections occur. Removed after union at 6 weeks.', 'McRae ch. 12, Fig. 12.22.'],
        ['Bridging fixator', 'For intra-articular or comminuted fractures that cannot be plated. Distal pins in the second metacarpal. Cannot restore volar tilt: add K-wires.', 'McRae ch. 12, Fig. 12.23.']
      ),
      fig('tr-wr-volar-plate', 'Volar locked plate fixation. A, PA view. B, lateral view.', C('12.19', '243')),
      fig('tr-wr-joystick', 'K-wire joystick technique: the joystick wire is levered to restore volar tilt, then locking screws give definitive fixation.', C('12.20', '243')),
      fig('tr-wr-lift', 'Lift technique: the plate is fixed to the distal fragment first and lifted into reduction as the shaft screw is tightened.', C('12.21', '244')),
      pearl('Smith and Barton fractures are stabilised with a buttress (anti-glide) plate. Cancellous screws in the distal fragment help resist flexion and extension and forearm rotation forces (McRae ch. 12).')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch43', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Cast time', 'Minimally displaced: short arm cast, 4 to 6 weeks in total. Reduced and stable: splint, review weekly 2 to 3 weeks, then short arm cast 3 more weeks. Low demand: 3 to 4 weeks', 'About 6 weeks or until union. Same range'],
        ['Truly undisplaced', '82 undisplaced fractures: none displaced or needed surgery; a cast and one visit to confirm union are likely enough', 'Review at 1 week with X-ray. Rockwood needs less follow-up'],
        ['Elderly: cast or plate?', 'Conflicting trials. 300 patients: no clear difference at 12 or 24 months; 122 elderly: volar plating better scores at 3 months and 1 year. "Elderly" is undefined. Shared decision with age, function, comorbidity', 'Fix if it slips. Same: no single rule'],
        ['Volar locking plate', 'Standard for displaced, unstable fractures; mobilise fingers at once; splint off about 2 weeks; 6 weeks of cast if DRUJ unstable or bone poor', 'Buttress plate for Smith and Barton; wires for simple two-part fractures'],
        ['External fixator', 'Usually left about 6 weeks, removed in clinic without anaesthetic', 'Off at 6 to 8 weeks (Handbook). Rockwood: about 6 weeks'],
        ['Malunion', 'Common in elderly managed non-operatively; correct by symptoms; early osteotomy from about 6 weeks is now supported', 'Not covered here']
      ], RG10_CH(43, 'Fractures of the Distal Radius and Ulna', 'Marc J. Richard and David S. Ruch')),
      warn('Not compared: Wire configuration (radial styloid and Lister wires) was not compared; Rockwood chapter 43 describes plate fixation in more detail than this page.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c12'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Splint after reduction', 'Well-molded sugar-tong splint, wrist neutral to slight flexion, MCP joints free; short arm splints do as well with better satisfaction; avoid extreme flexion (raises carpal canal pressure)', 'Backslab after reduction; Colles-type cast'],
        ['Immobilisation', 'Cast about 6 weeks or until union; ideal position, duration and need for a long arm cast remain controversial', 'Cast appraisal and follow-up as on this page'],
        ['Percutaneous pins', 'For extra-articular and simple two-part articular fractures; remove at 6 to 8 weeks, cast 2 to 3 weeks more', 'K-wires; Kapandji for dorsal tilt'],
        ['External fixator', 'Spanning restores length and inclination, seldom volar tilt; avoid over-distraction; off at 6 to 8 weeks; non-spanning needs over 1 cm of intact volar cortex', 'Bridging fixator for comminuted fractures; avoid over-distraction'],
        ['Approaches', 'Volar through the floor of FCR with the pronator quadratus lifted (most used with locked plates); dorsal through the third compartment; radial between first and second compartments', 'Volar and dorsal plates as described on this page']
      ], KOVAL_CH(22, 'Distal Radius Fractures'))
    ] }
  ]
});

export const traumaScaphoid = pack({
  id: 'trauma-scaphoid-guide', title: 'Scaphoid Fracture and the Clinical Scaphoid', place: 'traumaWrist', updated: '2026-12-24',
  summary: 'Why it is missed, how to examine, which views, what to do when the X-ray is normal, and who needs a screw',
  aliases: ['scaphoid fracture', 'clinical scaphoid', 'snuffbox tenderness', 'scaphoid compression test', 'occult scaphoid', 'Herbert classification', 'scaphoid nonunion', 'SNAC wrist', 'avascular necrosis scaphoid', 'scaphoid screw', 'proximal pole'],
  badges: ['Rockwood ch. 44', 'McRae ch. 12'],
  basis: 'McRae 4e ch. 12 (Scaphoid fractures, Table 12.2). Cross-checked against Rockwood and Green 10e ch. 44 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'It hides on the first X-ray. Waist fractures can lose the blood supply to the proximal pole.',
  stats: [
    ['Waist', 'About 85% unite, in 8 weeks (McRae); Handbook says 8 to 12 weeks', 'info', 'McRae ch. 12, Table 12.2.'],
    ['Proximal pole', 'About 70% unite, in 12 weeks', 'warn', 'McRae ch. 12, Table 12.2: tenuous blood supply.'],
    ['About 5%', 'Of normal-X-ray cases show any carpal abnormality on MRI', 'ok', 'McRae ch. 12: a waist fracture or need for surgery is exceptionally remote.']
  ],
  look: [
    ['Male, high-energy fall or sport, positive compression test, pain on ulnar deviation.', 'McRae ch. 12: more features, more likely a fracture.'],
    ['Pain in the snuff-box on ulnar deviation is highly suggestive. None is highly against.', 'McRae ch. 12.'],
    'Palpate away from the pain first; then tubercle and snuff-box'
  ],
  act: [
    ['Scaphoid series of four views.', 'McRae ch. 12.'],
    ['Splint or below-elbow backslab for comfort. A thumb-enclosing cast is not proven to help.', 'McRae ch. 12.'],
    ['Clinical scaphoid: review at 2 weeks with repeat series, or MRI.', 'McRae ch. 12: practice varies.']
  ],
  flags: [
    ['Displaced or hump-back deformity: surgery.', 'McRae ch. 12.'],
    ['Proximal pole injury, or associated perilunate injury: surgery.', 'McRae ch. 12.']
  ],
  numbers: ['Union (McRae): distal third and tuberosity 6 weeks (100%), waist 8 weeks (85%), proximal pole 12 weeks (70%). Handbook: 6 to 8, 8 to 12 and 12 to 24 weeks', 'Confirmed fracture: review within 1 week', 'Suspected: review at 2 weeks'],
  key: [
    ['Snuff-box tenderness is a poor sign. Palpate the poles and use the compression test.', 'McRae ch. 12.'],
    ['No reduction manoeuvre works for a displaced scaphoid fracture.', 'McRae ch. 12.'],
    ['Surgery for undisplaced fractures is an option to speed a return to activity, depending on age, work and hand dominance.', 'McRae ch. 12.']
  ],
  glance: [
    sequence('Scaphoid in order', 'History: sport or high-energy fall, young male', 'Palpate away from pain, then snuff-box, tubercle', 'Compression test, ulnar deviation', 'Scaphoid series', 'Normal: splint, review at 2 weeks, MRI if still unsure', 'Confirmed: review at 1 week'),
    cards('Where it breaks decides the outcome', ['Distal', 'Distal third and tuberosity', '6 weeks, 100% union', 'ok'], ['Waist', 'Most common site', '8 weeks, 85%', 'info'], ['Proximal', 'Proximal pole', '12 weeks, 70%, AVN risk', 'warn'])
  ],
  mistakes: [
    ['Discharging a tender wrist with a normal film without follow-up', 'Acute fractures are not always visible.', 'Splint, give written advice and arrange a repeat series or MRI (McRae ch. 12).'],
    ['Relying on snuff-box tenderness alone', 'Many structures lie there.', 'Use the compression test and pain on ulnar deviation (McRae ch. 12).'],
    ['A long thumb spica cast for everyone', 'Burden for the patient, no proven benefit.', 'A Colles-type cast or splint is enough for undisplaced fractures (McRae ch. 12).']
  ],
  from: 'McRae 4e ch. 12.',
  refs: ['rg10-ch44', 'koval-hof6', 'mcrae4-c12'],
  verify: ['ATLS is not among our sources.', 'The suspected-scaphoid pathway varies between hospitals (McRae notes this is contentious). Use your unit protocol.', 'Other carpal fractures (hamate, avulsion flakes) are in McRae ch. 12 and not copied here.', 'Rockwood and Green 10e ch. 44 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'diagnosis', title: 'Examination and imaging', refs: ['mcrae4-c12'], blocks: [
      fig('tr-scaph-vasc', 'Blood supply of the scaphoid: it enters mainly through the distal part, so proximal pole fractures risk osteonecrosis (Handbook Fig. 23.7).', KOVAL_CH(23, 'Wrist Fractures')),
      quickFig('tr-scaph-compress', 'Scaphoid compression test: thumb on the tubercle and index finger on the proximal pole, pressing along the scaphoid.', C('12.29', '253')),
      facts(
        ['Fractures are rare without a clear injury, and commoner in men.', 'McRae ch. 12.'],
        ['Rule out tenderness over the metacarpals and distal radius and ulna first. Then the snuff-box and the tubercle (felt just distal to the wrist crease, radial to the flexor carpi radialis tendon).', 'McRae ch. 12.'],
        ['Scaphoid series: look for cortical lines. The scaphoid ridge is normal.', 'McRae ch. 12.'],
        ['MRI is highly sensitive but also shows bruising and soft tissue injury. CT is also sensitive and does not show ligament injury.', 'McRae ch. 12.']
      ),
      link('/topic/trauma-wrist-xray-guide', 'Wrist X-rays: how to read them')
    ] },
    { id: 'treatment', title: 'Classification and treatment', refs: ['mcrae4-c12'], blocks: [
      fig('tr-scaph-herbert', 'Herbert classification of scaphoid fractures: A stable, B unstable, C delayed union, D non-union.', C('12.28', '252')),
      ifthen('Which way?', [
        ['Confirmed undisplaced, or suspected occult', 'Wrist splint or backslab, then Colles-type cast. Review within 1 week if confirmed', 'McRae ch. 12.'],
        ['Displaced, hump-back, proximal pole, perilunate injury', 'Operative fixation', 'McRae ch. 12.'],
        ['Undisplaced, young or active', 'Percutaneous screw is an option for earlier return to activity', 'McRae ch. 12.']
      ]),
      fig('tr-scaph-screw', 'Percutaneous screw fixation of a scaphoid fracture.', C('12.31', '254')),
      table('Follow-up of suspected and undisplaced waist fractures', ['Week', 'What to do'], [
        ['1', 'Confirmed fracture: review, repeat scaphoid series for displacement, discuss early surgery in the young or active, full Colles cast'],
        ['2', 'Suspected: reassess and repeat series if still tender. Resolved: discharge. Fracture seen: definitive treatment. Uncertain: MRI'],
        ['6 / 8 / 12', 'Distal pole / waist / proximal pole: clinical review and series. Pain-free and united: discharge. Delayed union: CT or MRI and consider surgery']
      ], 'Courtesy: McRae 4e ch. 12, outpatient management summary.'),
      warn('Non-union ends in SNAC wrist (radioscaphoid, then scaphocapitate, then lunocapitate arthritis), which may need a proximal row carpectomy or a fusion (McRae ch. 12).')
    ] },
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch44'], blocks: [
      p('Percutaneous screw, volar approach. Key surgical steps from Rockwood and Green 10e, ch. 44.'),
      how([ 'Put the wrist extended and ulnar deviated over a bump or in a thumb traction tower' ],[ 'Find the starting point on X-ray: 2 mm dorsal to the scaphoid tubercle, against the trapezium in the sagittal plane, and in the radial third of the tubercle in the coronal plane' ],[ 'Push a 14 gauge needle onto the subchondral bone there, then advance the guidewire toward the proximal pole along the central axis of the scaphoid' ],[ 'Make a small incision once the guidewire is right, to allow drilling and the screw' ],[ 'Check the wire on several views: AP, lateral, and 30 to 45 degree supinated and pronated obliques' ],[ 'The wire should lie along the central axis and end at the cortex of the proximal pole; stop it just short of the subchondral bone' ],[ 'Measure the wire length and subtract 4 mm (an adult male scaphoid is often 20 to 22 mm)' ],[ 'Advance the wire through the cortex and out dorsally, and clamp it with a mosquito for drilling' ],[ 'Add an antirotation K-wire if the fracture seems unstable' ],[ 'Overdrill or ream over the wire, then place the screw (watch compression through the MCU or MCR portal if you use the arthroscope)' ]),
      p('Percutaneous screw, dorsal approach. Key surgical steps from Rockwood and Green 10e, ch. 44.'),
      how([ 'Flex the wrist 30 to 45 degrees. The starting point is next to the scapholunate ligament, at the middle of the proximal pole' ],[ 'Use a mini-open incision to avoid the sensory nerves and the 2nd to 4th extensor compartment tendons' ],[ 'Find the start with a 14 gauge needle and advance the guidewire along the central axis, aiming toward the tip of the thumb' ],[ 'Confirm on AP, lateral and pronated/supinated obliques that the wire is central or perpendicular to the fracture' ],[ 'Measure the wire that stopped in the subchondral bone and subtract 4 mm' ],[ 'If the wrist stays flexed, push the wire out into the palm and clamp it. If you will extend the wrist, advance the wire volarly until it clears the radiocarpal joint, extend the wrist, then bring it back out dorsally to clamp it' ],[ 'Place the screw over the wire, checking the depth often on X-ray' ]),
      p('Open Reduction and Internal Fixation of Unstable or Displaced Scaphoid Fractures. Key surgical steps from Rockwood and Green 10e, ch. 44.'),
      how([ 'A dorsal or volar approach, and/or arthroscopic assistance, may be used depending on the fracture location, displacement, and surgeon familiarity.' ],[ 'Wrist extension and ulnar deviation helps to use ligamentotaxis to reduce the proximal and distal aspects of the fracture to each other.' ],[ 'Temporary joystick K-wires are placed into the fragments to facilitate reduction, as well as a scaphocapitate K-wire.' ],[ 'Reduction is held with the K-wires, and can be viewed arthroscopically using the MCR or MCU portal.' ],[ 'Additional arthroscopically assisted reduction maneuvers, including using a dental pick, probe, K-wire, or elevator through the MCR portal manipulating the proximal while viewing through the MCU portal.' ],[ 'A centrally placed compression screw may be placed as described for percutaneous fixation or stabilization with multiple K-wires.' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch44', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Share', '2% to 3% of all fractures; 60% to 80% of carpal fractures; 2.5 : 1 male to female', 'Not given'],
        ['Hidden fracture', 'In 260 patients with a painful wrist and normal X-ray, 28% had a scaphoid fracture at 2 weeks. Four predictors (male, sports injury, snuffbox pain on ulnar deviation at 72 hours, tubercle tenderness) gave a 91% chance of fracture. Compression test plus tenderness within 24 hours: sensitivity 100%, specificity 74%', 'Suspected: splint, review at 2 weeks with repeat series or MRI. Handbook: non-diagnostic up to 25%. Rockwood supports early MRI'],
        ['Non-displaced waist: cast or screw?', 'Cast 6 to 12 weeks avoids surgery; screw avoids long casting. SWIFFT: minimal difference at 1 year; under 2 mm displacement should get a cast, with suspected non-union operated. Systematic review needed 12 to 14 weeks; newer CT-based studies suggest 4 to 10 weeks', 'Colles-type cast for undisplaced fractures; waist 8 weeks (85%). Handbook: long arm thumb spica 6 weeks then short arm, position controversial'],
        ['Cast check', 'CT at 6 weeks to confirm more than 50% union; if the fracture line persists, 2 to 4 more weeks', 'Review at 6, 8 and 12 weeks (Handbook)'],
        ['Operate', 'Displaced, comminuted or unstable fractures are routinely fixed; proximal pole non-displaced usually fixed', 'Handbook: over 1 mm, over 10° angulation, SL angle over 60°. Rockwood uses SL angle over 60° as a sign of displacement'],
        ['Tubercle', 'Benign avulsion; splint or cast 4 weeks; can end in fibrous union with no disability', 'Distal third and tuberosity 6 weeks, 100% union. Same idea'],
        ['Union figures', 'Waist and proximal pole union rates are not tabulated in the text we searched; blood supply: dorsal branch supplies 70% to 80% of the proximal scaphoid, no vessels perforate the waist', 'Page: 85% waist, 70% proximal pole (McRae); Handbook 80% to 90% and 60% to 70%']
      ], RG10_CH(44, 'Carpal Fractures and Dislocations', 'Eric R. Wagner, Sanjeev Kakar, and Michael B. Gottschalk')),
      warn('Not compared: Rockwood gives no single union percentage per site; the percentages on this page stay with McRae and the Handbook.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c12'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Where it breaks', 'Waist 80%, proximal pole 10% to 20%, distal pole and tuberosity 5%', 'Hump-back, displaced and proximal pole fractures are operative'],
        ['Normal early X-ray', 'Non-diagnostic in up to 25%; immobilise in a thumb spica 1 to 2 weeks, repeat films; MRI if still unclear, or at once if an early answer is needed', 'Repeat scaphoid series at 1 to 2 weeks; MRI if uncertain'],
        ['Unstable means', 'More than 1 mm displacement, more than 10° angulation, comminution, radiolunate angle over 15°, scapholunate angle over 60°, intrascaphoid angle over 35°', 'Displaced or hump-back'],
        ['Cast', 'Long arm thumb spica 6 weeks then short arm until union, but long versus short arm, position and thumb inclusion are all controversial', 'Colles-type cast'],
        ['Time to union and healing', 'Union: distal third 6 to 8 weeks, middle 8 to 12, proximal 12 to 24. Healing: distal and tuberosity 100%, waist 80% to 90%, proximal pole 60% to 70%', 'Review at 6, 8 and 12 weeks for distal, waist and proximal fractures'],
        ['Surgery', 'Screw in the middle third of the central axis; volar approach between FCR and radial artery gentlest on the proximal pole vessels, needs the radioscapholunate ligament cut and repaired; return to sport after at least 3 months', 'Percutaneous screw is an option for earlier return in young or active patients']
      ], KOVAL_CH(23, 'Carpal Fractures and Dislocations')),
      p('No real conflict: the Handbook gives the numbers (unstable criteria, union times, healing rates) that McRae gives qualitatively.')
    ] }
  ]
});
