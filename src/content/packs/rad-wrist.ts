import { MEASURE_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, warn } from './kit';

export const radWristMeasures = pack({
  id: 'rad-wrist-measures-guide', title: 'Wrist Films: Carpal Angles, Scapholunate Gap, Radius and Ulnar Variance', place: 'radWrist', updated: '2026-12-25',
  summary: 'The lines and numbers on a neutral PA and a true lateral wrist: scapholunate gap and angle (DISI and VISI), carpal height ratio, radial inclination, radial length, palmar tilt, ulnar variance',
  aliases: ['scapholunate gap', 'scapholunate angle', 'disi', 'visi', 'carpal height ratio', 'ulnar variance', 'radial inclination', 'radial length', 'palmar tilt', 'volar tilt', 'wrist xray measurements', 'carpal instability', 'kienbock xray', 'distal radius xray'],
  badges: ['Measurements ch. 10', 'Tool'],
  basis: 'Measurements in Musculoskeletal Radiology ch. 10 (Drapé and Theumann): wrist and hand, sections 10.2 (1, 2, 4, 6, 19 to 22, 27)',
  tagline: 'Two films, a handful of numbers: the gap and the angles tell you carpal instability; inclination, length and tilt tell you if a distal radius fracture is acceptable.',
  stats: [
    ['2 / 4 mm', 'Scapholunate gap at the midpoint: normal to 2 mm, abnormal over 4 mm', 'info', 'Measurements 10.2: Gilula and Weeks. Between 2 and 4 mm is uncertain; adults over 3 mm are suggestive of dissociation.'],
    ['30 to 60°', 'Normal scapholunate angle. Above 60° = DISI, below 30° = VISI', 'info', 'Measurements 10.1 and 10.2.'],
    ['9 mm', 'Radial length below which an impacted distal radius fracture is likely', 'op', 'Measurements 10.2, radial length.']
  ],
  look: [
    ['A true neutral PA: the third metacarpal and radius in line, the third carpometacarpal joint in clear profile.', 'Measurements 10.1: flexion and extension profile the wider palmar and dorsal parts of the scapholunate joint and give a false wide gap.'],
    ['A strict lateral: arm against the trunk, elbow 90°, forearm and wrist neutral.', 'Measurements 10.2, palmar tilt.']
  ],
  act: [
    ['Painful wrist after a fall, normal-looking film: measure the gap at the joint midpoint and add a clenched-fist PA.', 'Measurements 10.1, Fig. 10.6.'],
    ['Lateral film: read the lunate. Tilted dorsal (angles up) = DISI; tilted volar (angles down) = VISI.', 'Measurements 10.1.'],
    ['Distal radius fracture: inclination, length and tilt, each against the other wrist.', 'Measurements 10.2, radial length.']
  ],
  flags: [['In children the scapholunate gap is wider: the scaphoid ossifies eccentrically and the median is about 9 mm at 7 years against 3 mm at 15 years. Compare with the other side.', 'Measurements 10.2: Leicht et al.']],
  numbers: ['Scapholunate angle 30 to 60° (mean about 46 to 50°)', 'Capitolunate and radiolunate -15 to +15°', 'Carpal height ratio 0.46 to 0.60 (mean 0.53)', 'Radial inclination 22° (13 to 30); radial length 12 mm (8 to 17); palmar tilt 12° (4 to 23)', 'Ulnar variance mean +0.3 to +0.7 mm; more than 2 mm either way is significant'],
  key: [
    ['The scapholunate gap is measured at the midpoint of the joint on a neutral PA. Normal up to 2 mm; abnormal over 4 mm. The older proximal-corner method gives a mean of 3.7 mm (2.5 to 5 mm), so say which method you used.', 'Measurements 10.1 and 10.2.'],
    ['An angle above 60° between scaphoid and lunate (or a capitolunate angle above +15°) is DISI. Below 30° is VISI.', 'Measurements 10.1: Linscheid et al. 1972.'],
    ['Carpal height ratio falls in carpal collapse: Kienböck disease, SLAC, SNAC and rheumatoid arthritis.', 'Measurements 10.2, carpal height ratio.'],
    ['After a distal radius fracture, compare inclination, length and palmar tilt with the other wrist. Radial length under 9 mm suggests an impacted fracture.', 'Measurements 10.2.'],
    ['Negative ulnar variance goes with Kienböck disease and scapholunate injury; positive with ulnar impaction and TFCC tears. Measure in neutral rotation and, if relevant, in pronated grip, which raises the variance.', 'Measurements 10.2, ulnar variance (Gelberman method).']
  ],
  glance: [
    cards('Which number, which question', ['Ruler', 'Scapholunate gap', 'Scapholunate ligament injury', 'op'], ['Compass', 'SL angle, capitolunate angle', 'DISI or VISI on the lateral', 'op'], ['Ruler', 'Carpal height ratio', 'Carpal collapse over time', 'info'], ['Compass', 'Inclination, length, tilt', 'Distal radius fracture reduction', 'warn'], ['Ruler', 'Ulnar variance', 'Impaction or Kienböck risk', 'info']),
    dodont(['Take a true neutral PA and strict lateral', 'Measure the gap at the joint midpoint', 'Compare with the other wrist'], ['Measure on a flexed or extended hand', 'Trust one number on its own', 'Call a child’s wide gap abnormal without comparing sides'])
  ],
  mistakes: [
    ['Measuring the scapholunate gap on a flexed or extended wrist', 'Flexion and extension show the wider palmar and dorsal parts of the joint and give a false wide gap.', 'Repeat in true neutral with the third metacarpal in line with the radius (Measurements 10.1).'],
    ['Reading ulnar variance only on a static neutral film', 'Pronation and grip raise ulnar variance; a static film can understate the impaction.', 'Measure in neutral rotation; add a pronated grip film if impaction is suspected (Measurements 10.2).'],
    ['Accepting a distal radius reduction without the other wrist as a reference', 'Normal inclination, length and tilt vary widely between people.', 'Compare with the uninjured side (Measurements 10.2).']
  ],
  from: 'Measurements in Musculoskeletal Radiology ch. 10 (Drapé J-L, Theumann N), pp. 331 to 386',
  refs: ['rad-meas-10'],
  verify: [
    'Read in chapter 10: 10.1, and measure 1, 2, 4, 6, 19 to 22 and 27 of 10.2. Cut-offs for DISI and VISI are the book’s “as a guide” values.',
    'The book prints no verdict for the carpal height in mm (27.4 to 40 mm normal limits depend on hand size); the ratio is used instead.',
    'Scaphoid fracture imaging, the hand and MRI of the wrist (MRI book ch. 6) are not covered on this page.',
    'Distal radius fracture treatment is on the Trauma pages and is not repeated.'
  ],
  parts: [
    { id: 'carpus', title: 'The carpus: gap, angles, height', blocks: [
      quickFig('rad-wr-sl-angle', 'Scapholunate angle: the scaphoid axis (SA) and the lunate axis (L). Normal 30 to 60°.', MEASURE_FIG('10.16', '350')),
      facts(
        ['Scapholunate gap, midpoint, neutral PA: normal up to 2 mm, uncertain 2 to 4 mm, abnormal over 4 mm. Adults over 3 mm are suggestive of dissociation.', 'Measurements 10.1 and 10.2.'],
        ['Scapholunate angle 30 to 60°. Above 60° = DISI (lunate tilts dorsally). Below 30° = VISI (lunate tilts volarly).', 'Measurements 10.1.'],
        ['Capitolunate and radiolunate angles are each normally between -15° and +15°.', 'Measurements 10.1, Figs. 10.14 and 10.15.']
      )
    ], more: [
      quickFig('rad-wr-carpal-height', 'Carpal height (L2) against third metacarpal length (L1): carpal height ratio = L2 / L1.', MEASURE_FIG('10.23', '359')),
      facts(
        ['Carpal height ratio: mean 0.53, normal limits 0.46 to 0.60. It falls in carpal collapse.', 'Measurements 10.2, carpal height ratio.'],
        ['A difference of more than 5° between carpal angles of the two wrists is significant.', 'Measurements 10.2, scapholunate angle.']
      ),
      warn('A clenched-fist PA can unmask a dynamic scapholunate gap that a relaxed film hides.'),
      link('/tools/rad-wrist-check', 'Check your numbers: wrist measurement tool')
    ] },
    { id: 'radius', title: 'Radius and ulna: inclination, length, tilt, variance', blocks: [
      quickFig('rad-wr-palmar-tilt', 'Palmar tilt on the lateral: line Y across the distal radial articular surface against line Z, perpendicular to the radial axis (X).', MEASURE_FIG('10.36', '377')),
      facts(
        ['Palmar tilt: mean 12° (range 4 to 23°). Strict lateral, forearm and wrist neutral.', 'Measurements 10.2, palmar tilt.'],
        ['Radial inclination: about 22° (13 to 30°). Radial length: about 12 mm (8 to 17 mm); under 9 mm in an adult suggests an impacted fracture.', 'Measurements 10.2, radial inclination and radial length.'],
        ['Always compare with the other wrist; a loss of inclination under 5° after a fracture is associated with a worse outcome.', 'Measurements 10.2, radial inclination.']
      )
    ], more: [
      quickFig('rad-wr-ulnar-var', 'Ulnar variance (Gelberman): distance between line X (ulna) and line Y (radius), both perpendicular to the radial axis Z.', MEASURE_FIG('10.40', '382')),
      facts(
        ['Ulnar variance averages +0.27 mm (Gelberman) to +0.7 mm (Friberg). More than 2 mm positive or negative is significant.', 'Measurements 10.2, ulnar variance.'],
        ['Pronated grip increases ulnar variance; measure in neutral rotation first and add a pronated grip film if ulnocarpal impaction is the question.', 'Measurements 10.2: Jung et al. 2001, Tomiano 2000.']
      ),
      link('/topic/trauma-distal-radius-guide', 'Distal radius fracture: management')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Wrist pain after a fall, film looks normal', 'Neutral PA gap at the midpoint and a lateral for the SL angle; add a clenched-fist PA.', 'Measurements 10.1.'],
        ['Lunate tilted on the lateral', 'Scapholunate and capitolunate angle: above 60° or +15° DISI; below 30° VISI.', 'Measurements 10.1.'],
        ['Distal radius fracture after reduction', 'Inclination, radial length and palmar tilt against the other wrist.', 'Measurements 10.2.'],
        ['Chronic ulnar-sided pain or Kienböck suspected', 'Ulnar variance in neutral and pronated grip; carpal height ratio over time.', 'Measurements 10.2.']
      ], 'Measurements in Musculoskeletal Radiology ch. 10.')
    ] }
  ]
});
