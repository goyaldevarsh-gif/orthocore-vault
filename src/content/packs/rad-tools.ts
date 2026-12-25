import { MEASURE_FIG } from '../courtesy';
import { cards, dodont, ifthen, link, pack, quickFig } from './kit';

export const radToolsLibrary = pack({
  id: 'rad-tools-guide', title: 'Imaging Tools Library: Which Measuring Tool for Which Film', place: 'radTools', updated: '2026-12-25',
  summary: 'One page that lists every angle and measurement tool in the app by the question you are asking, with the film each needs and the book each range comes from',
  aliases: ['radiology tools', 'angle calculators', 'xray measurement tools', 'which angle tool', 'imaging calculators', 'measurement library', 'xray measure tool', 'radiology calculators list'],
  badges: ['Tools'],
  basis: 'The app’s own tools; ranges are those printed in Measurements in Musculoskeletal Radiology and Grainger & Allison, as each tool page states',
  tagline: 'Pick the tool by the film you hold. Each tool shows the book range and what the result means, and none replaces your own look at the film.',
  stats: [],
  look: [
    ['Every range in these tools is printed in a book that the tool names. A value outside the range is a prompt to look again, not a diagnosis.', 'Tool pages.']
  ],
  act: [
    ['Use the right film: weight-bearing where the tool says so, a true AP, and a true lateral.', 'Each tool lists its film.'],
    ['Where the book prints no range, the tool says so and leaves the angle out.', 'Tool pages.']
  ],
  flags: [['The measure tool on a photographed film is a tap-to-measure aid. Nothing is uploaded and no result is saved.', 'X-ray measure tool page.']],
  numbers: ['Upper limb: shoulder, elbow, wrist', 'Spine: cervical, slip grade', 'Lower limb: hip, knee, ankle, foot, child foot'],
  key: [
    ['Upper limb tools: shoulder (critical shoulder angle, acromial index, version), elbow (Baumann, carrying angle), wrist (scapholunate, ulnar variance, tilt).', 'App tools.'],
    ['Spine tools: cervical measurements and the Meyerding slip grade.', 'App tools.'],
    ['Hip tools: child hip (acetabular index, migration, alpha) and slipped epiphysis (Klein, Southwick).', 'App tools.'],
    ['Foot tools: adult foot angles and the child’s foot (clubfoot) angles. The ankle tool checks syndesmosis and talocrural angle.', 'App tools.']
  ],
  glance: [
    cards('Which tool, by region', ['Ruler', 'Shoulder and elbow', 'Version, Baumann, carrying angle', 'info'], ['Ruler', 'Wrist', 'SL angle, ulnar variance', 'info'], ['Ruler', 'Hip', 'Child hip and SUFE', 'info'], ['Ruler', 'Foot and ankle', 'Adult, child, syndesmosis', 'info']),
    dodont(['Check the film is the one the tool needs', 'Read the book range printed in the tool', 'Compare with the other side'], ['Take an outside-range value as a diagnosis', 'Measure on a rotated film', 'Use a tool for a range the book does not print'])
  ],
  mistakes: [
    ['Measuring an angle on a film that is not the type the tool needs', 'Rotation and non-weight-bearing change many angles.', 'Check the “film” note on the tool before measuring (each tool page).'],
    ['Treating a normal number as proof of a normal joint', 'Ranges are population values with wide spread.', 'Read the film and the patient too (tool pages).'],
    ['Looking for a tool for every angle', 'Where the book gives no range, the tool leaves it out on purpose.', 'Use the page’s verify note to see what was left out (tool pages).']
  ],
  from: 'The app’s imaging tools and the books named on each tool page',
  refs: ['rad-meas-16'],
  verify: [
    'This page lists tools; it adds no new numbers. Each tool’s own “read in” note says which chapters were opened and which were not.',
    'Knee and hip alignment sets in the X-ray measure tool were taken from Measurements ch. 11 to 14 and 17 and were not re-read for this page.',
    'Not built: Cobb angle tool, Meary angle in the adult foot (no printed range), and DICOM support.'
  ],
  parts: [
    { id: 'upper', title: 'Shoulder, elbow, wrist, spine', blocks: [
      quickFig('rad-ft-hva', 'Example of what the tools measure: the hallux valgus angle (a) and hallux interphalangeal angle (b).', MEASURE_FIG('16.33', '661')),
      link('/tools/rad-shoulder-check', 'Shoulder measurements'),
      link('/tools/rad-elbow-check', 'Elbow lines and angles'),
      link('/tools/rad-wrist-check', 'Wrist measurements'),
      link('/tools/rad-cervical-check', 'Cervical spine measurements'),
      link('/tools/rad-meyerding', 'Meyerding slip grade')
    ], more: [] },
    { id: 'lower', title: 'Hip, knee, ankle, foot', blocks: [
      link('/tools/rad-child-hip-check', 'Child hip: acetabular index, migration, alpha'),
      link('/tools/rad-sufe-check', 'Slipped epiphysis: Klein, Southwick, neck-shaft'),
      link('/tools/xray', 'X-ray measure tool: knee alignment, slope, patella, hip coverage, templating'),
      link('/tools/rad-ankle-check', 'Ankle: syndesmosis and talocrural angle'),
      link('/tools/rad-foot-check', 'Adult foot angles'),
      link('/tools/rad-child-foot-check', 'Child’s foot: clubfoot, hallux valgus, metatarsus adductus')
    ], more: [
      link('/tools/mirels', 'Mirels score: impending pathological fracture'),
      link('/tools/cpak', 'CPAK: knee alignment phenotype')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['A photographed knee or hip film', 'X-ray measure tool (tap points yourself).', 'X-ray measure tool page.'],
        ['A number to check against a printed range', 'The region tool above.', 'Each tool page.'],
        ['A metastasis in a long bone', 'Mirels score, then the bone lesion page.', 'Calculator page and Grainger ch. 40.'],
        ['A knee before arthroplasty', 'CPAK and the knee film page.', 'Calculator page.']
      ], 'Tool pages.')
    ] }
  ]
});
