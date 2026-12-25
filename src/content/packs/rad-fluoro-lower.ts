import { TIPS_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig } from './kit';

export const radPlateauFluoro = pack({
  id: 'rad-plateau-fluoro-guide', title: 'Tibial Plateau in Theatre: True AP, 10° Caudal Tilt and the Modified Laterals', place: 'radFluoro', updated: '2026-12-25',
  summary: 'How to know the knee AP and lateral are true, the 10° caudal-tilt AP that sees the joint line, the adducted and abducted laterals that profile the medial and lateral plateau, and the preoperative and external fixator rules that keep fluoroscopy clear',
  aliases: ['tibial plateau fluoroscopy', 'caudal tilt tibial plateau', 'plateau lateral view adduction', 'plateau posterior slope 8 degrees', 'plateau varus 3 degrees', 'ex fix tibial plateau imaging', 'schanz pin away from joint', 'knee ap rotation fibular head overlap', 'femoral distractor plateau'],
  badges: ['Tips and Tricks ch. 23'],
  basis: 'Illustrated Tips and Tricks for Intraoperative Imaging in Fracture Surgery (2018), chapter 23 (Tibial plateau fractures; B Sampathi, JA Scolaro)',
  tagline: 'Tilt the beam 10° to see the joint line. Adduct or abduct the leg to bring the medial or lateral plateau into profile.',
  stats: [
    ['10° caudal', 'AP tilt that is parallel to the joint surface: use it to judge articular reduction', 'ok', 'Tips and Tricks ch. 23.'],
    ['About 8°', 'Normal posterior slope of the plateau', 'info', 'Tips and Tricks ch. 23.'],
    ['About 3°', 'Varus between the tibial shaft and a line across the articular surface', 'info', 'Tips and Tricks ch. 23.']
  ],
  look: [
    ['True AP: the patella is centred between the femoral condyles and the fibular head overlaps one-third to one-half of the lateral tibia. Too much external rotation: patella over the lateral condyle and more overlap. Too much internal rotation: patella over the medial condyle and little or no overlap.', 'Tips and Tricks ch. 23.'],
    ['True lateral: the posterior femoral condyles are exactly superimposed. The uninjured lateral plateau lies proximal to the medial one.', 'Tips and Tricks ch. 23.']
  ],
  act: [
    ['Adduct the leg (towards the midline, away from the x-ray source) to raise the medial plateau into view; abduct it to raise the lateral plateau into view.', 'Tips and Tricks ch. 23.'],
    ['Take standard AP and lateral films first. Decide whether a fixator is needed for the fracture or the soft tissue. Get the CT after external fixation, with axial, coronal and sagittal reconstructions.', 'Tips and Tricks ch. 23.'],
    ['Place fixator clamps so they do not block the AP or lateral, and Schanz pins away from the joint surface and the planned implant.', 'Tips and Tricks ch. 23.']
  ],
  flags: [['The lateral plateau is convex in both planes and sits higher than the medial plateau, which is concave. A depressed lateral plateau lies lower than the uninjured medial plateau on the lateral view.', 'Tips and Tricks ch. 23.']],
  numbers: ['10° caudal AP tilt', 'Posterior slope about 8°', 'Plateau varus about 3°'],
  key: [
    ['A split-depression lateral plateau fracture widens the lateral joint line and increases the posterior slope; the normal gentle convexity is lost.', 'Tips and Tricks ch. 23, figure legend.'],
    ['A posteromedial coronal shear fragment is unstable and prone to articular step-off.', 'Tips and Tricks ch. 23, figure legend.'],
    ['Position supine on a radiolucent table with a small bump under the ipsilateral ischium so the patella points to the ceiling. Raise the leg on a radiolucent foam ramp, blankets or a triangle to allow AP and lateral views without moving the limb.', 'Tips and Tricks ch. 23.'],
    ['Put the C-arm opposite the surgeon. If both medial and lateral approaches are needed, work on the same side as the C-arm or swap sides of the room during the case.', 'Tips and Tricks ch. 23.']
  ],
  glance: [
    cards('Which view, what it answers', ['Ruler', 'True AP', 'Alignment, width, fibular overlap', 'info'], ['Ruler', '10° caudal AP', 'Joint surface step and depression', 'ok'], ['Ruler', 'True lateral', 'Posterior slope, shear fragment', 'info'], ['Target', 'Adducted or abducted lateral', 'Profile medial or lateral plateau', 'warn']),
    dodont(['Check patella and fibular overlap before judging the AP', 'Tilt 10° caudal to see the joint line', 'Place fixator pins out of the way of the joint and plate'], ['Judge articular reduction on a plain AP', 'Place clamps in the view line', 'Place Schanz pins where the plate will sit'])
  ],
  mistakes: [
    ['Judging articular reduction on a plain AP', 'The plateau slopes about 8° backwards, so the joint line is not edge-on.', 'Tilt the beam 10° caudal (Tips and Tricks ch. 23).'],
    ['Accepting a rotated AP', 'Rotation changes fibular overlap and the look of the plateau.', 'Check patella position and one-third to one-half overlap first (Tips and Tricks ch. 23).'],
    ['Putting fixator pins in the way of the plate or the view', 'Pins and clamps block fluoroscopy and contaminate the later incision.', 'Plan them away from the joint, the fixation site and the C-arm beam (Tips and Tricks ch. 23).']
  ],
  from: 'Illustrated Tips and Tricks for Intraoperative Imaging in Fracture Surgery (Mamczak, Smith, Gardner, 2018), ch. 23 (Sampathi B, Scolaro JA)',
  refs: ['tips-imaging-2018'],
  verify: [
    'Read: chapter 23 from bony anatomy through intraoperative positioning and the start of the lateral plateau techniques. Reduction manoeuvres (distractor, elevation of the depressed segment, buttress plating) and their images were not read in full.',
    'No numbers for acceptable step-off or depression were in the pages read; none are given.',
    'The numbers (10°, 3°, 8°) are those printed in the chapter; the chapter cites a source for slope that was not opened.',
    'Classification (Schatzker, AO/OTA) is in the app’s trauma pages, not repeated here.'
  ],
  parts: [
    { id: 'views', title: 'The views', blocks: [
      quickFig('rad-fl-tp-caudal', 'AP with 10° caudal tilt: (A) image, (B) the C-arm tilted to be parallel with the tibial plateau.', TIPS_FIG('23-2', '')),
      quickFig('rad-fl-tp-lat', 'True lateral of a split-depression lateral plateau fracture. The depressed lateral plateau (yellow arrow) lies lower than the uninjured medial plateau (blue arrow).', TIPS_FIG('23-3', ''))
    ], more: [
      quickFig('rad-fl-tp-adduct', 'Adducting the leg raises the medial plateau into view: (A) image, (B) limb position relative to the true lateral.', TIPS_FIG('23-4', ''))
    ] },
    { id: 'plan', title: 'Set up for clear pictures', blocks: [
      facts(
        ['External fixation first when soft tissue or the fracture needs it; the CT is taken after the fixator so it shows the reduced limb.', 'Tips and Tricks ch. 23.'],
        ['The lateral plateau is convex and the medial is concave, which is why the same sagittal view reads them differently.', 'Tips and Tricks ch. 23.']
      ),
      link('/topic/rad-carm-guide', 'The C-arm: parts, centring and movements'),
      link('/topic/rad-knee-xray-guide', 'The knee film: alignment, slope, patellar height')
    ], more: [] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Judge articular surface or depression', 'AP with 10° caudal tilt.', 'Tips and Tricks ch. 23.'],
        ['See the medial plateau or a posteromedial fragment', 'Adducted lateral.', 'Tips and Tricks ch. 23.'],
        ['See the lateral plateau in profile', 'Abducted lateral.', 'Tips and Tricks ch. 23.'],
        ['Plan the case', 'AP and lateral, fixator if needed, then CT with three reconstructions.', 'Tips and Tricks ch. 23.']
      ], 'Tips and Tricks ch. 23.')
    ] }
  ]
});

export const radCalcaneusFluoro = pack({
  id: 'rad-calcaneus-fluoro-guide', title: 'Calcaneus in Theatre: Lateral, Harris Axial, AP and Broden Views', place: 'radFluoro', updated: '2026-12-25',
  summary: 'The four views for a calcaneal fracture and what each shows (Böhler and Gissane angles on the lateral, varus and width on the Harris axial, calcaneocuboid on the AP, posterior facet on the Broden views), how to position the limb and the C-arm, and the Broden tilts',
  aliases: ['calcaneus fracture fluoroscopy', 'harris beath axial', 'broden view', 'broden 10 20 30 40', 'bohler angle calcaneus intraop', 'critical angle of gissane', 'essex lopresti', 'calcaneal height loss', 'extensile lateral approach imaging', 'sustentaculum fragment'],
  badges: ['Tips and Tricks ch. 28'],
  basis: 'Illustrated Tips and Tricks for Intraoperative Imaging in Fracture Surgery (2018), chapter 28 (Calcaneus fractures; BJ Yoo, JE Meeker)',
  tagline: 'Four views, four questions: height and angles (lateral), varus and width (axial), the cuboid (AP) and the facet (Broden).',
  stats: [
    ['4 views', 'Lateral heel, Harris-Beath axial, AP foot and Broden series', 'info', 'Tips and Tricks ch. 28.'],
    ['10 / 20 / 30 / 40°', 'Broden cephalad tilts, taken 45° from true lateral', 'info', 'Tips and Tricks ch. 28.']
  ],
  look: [
    ['Lateral heel: posterior facet involvement, Böhler angle, critical angle of Gissane, tuberosity position (cranial migration). Look for loss of height and length and incongruity of the posterior facet.', 'Tips and Tricks ch. 28.'],
    ['Harris-Beath axial: tuberosity varus or valgus, the primary fracture line, height loss, widening (lateral wall translation) and part of the posterior facet.', 'Tips and Tricks ch. 28.'],
    ['AP foot: secondary fracture lines into the anterior process and the calcaneocuboid joint.', 'Tips and Tricks ch. 28.']
  ],
  act: [
    ['Save the preoperative lateral and Harris axial of the other foot: they are the template for the reduction.', 'Tips and Tricks ch. 28.'],
    ['Wait for soft tissue to settle: fine wrinkles and mobile skin mark readiness. Operating early raises wound complications and infection.', 'Tips and Tricks ch. 28.'],
    ['Use a radiolucent table and a flexed operative limb on blankets, the other limb extended, so laterals are not overlapped; flexing the knee relaxes the Achilles and helps tuberosity reduction.', 'Tips and Tricks ch. 28.']
  ],
  flags: [['Soft tissue injury counts almost as much as the fracture pattern, and the film does not show it. Examine the foot.', 'Tips and Tricks ch. 28.']],
  numbers: ['Böhler angle about 20 to 40° on the lateral', 'Broden: 10° posterior facet, 40° anterior, 20 and 30° the middle'],
  key: [
    ['Primary fracture line runs from superolateral, distal to the posterior facet, to medial, below the sustentaculum. It makes a tuberosity and posterior facet fragment and an anterior process and medial facet fragment.', 'Tips and Tricks ch. 28.'],
    ['Joint depression fracture: a sagittal secondary line proximally gives a separate posterior facet fragment. Tongue-type: an axial secondary line detaches the tuberosity with some of the facet (both Essex-Lopresti).', 'Tips and Tricks ch. 28.'],
    ['Broden views: patient lateral, ankle neutral, beam through the subtalar joint 45° from true lateral. Four tilts, 10, 20, 30 and 40° cephalad. The 10° image shows the back of the joint and 40° the front; 20 and 30° show the middle and the sustentaculotalar articulation.', 'Tips and Tricks ch. 28.'],
    ['In theatre the C-arm comes in from the foot of the bed for the lateral; parallel to the floor it gives the Harris axial; rotate the limb through the hip, or reposition the C-arm, for the AP foot.', 'Tips and Tricks ch. 28.']
  ],
  glance: [
    cards('Which view, what it answers', ['Ruler', 'Lateral heel', 'Height, length, Böhler, Gissane', 'info'], ['Ruler', 'Harris axial', 'Varus, width, primary line', 'info'], ['Ruler', 'AP foot', 'Anterior process, cuboid', 'info'], ['Target', 'Broden 10 to 40°', 'Posterior facet articular surface', 'warn']),
    dodont(['Keep the other foot’s axial and lateral as a template', 'Wait for the wrinkle sign', 'Use Broden views to check the facet'], ['Operate on a swollen foot', 'Judge the facet on the lateral alone', 'Forget the AP for the cuboid'])
  ],
  mistakes: [
    ['Checking the posterior facet on the lateral alone', 'A lateral shows only the edge of the facet.', 'Add the Broden series (Tips and Tricks ch. 28).'],
    ['Operating before the swelling settles', 'Early wounds break down and get infected.', 'Wait for wrinkles and skin mobility (Tips and Tricks ch. 28).'],
    ['Overlooking varus of the tuberosity', 'It is only visible on the Harris axial.', 'Take the axial before and after reduction (Tips and Tricks ch. 28).']
  ],
  from: 'Illustrated Tips and Tricks for Intraoperative Imaging in Fracture Surgery (Mamczak, Smith, Gardner, 2018), ch. 28 (Yoo BJ, Meeker JE)',
  refs: ['tips-imaging-2018'],
  verify: [
    'Read: chapter 28 anatomy, radiographic anatomy, positioning and Broden views, and the start of the technique. The steps of reduction and fixation and the post-operative section were not read in full.',
    'The 20 to 40° Böhler range is read from the chapter’s labelled lateral figure; the adult foot page and the foot tool give the book-sourced ranges from Measurements ch. 16.',
    'No reduction accuracy (millimetres of step-off) was printed in the pages read.',
    'Sanders and Essex-Lopresti classes are in the trauma pages, not repeated.'
  ],
  parts: [
    { id: 'views', title: 'What each view shows', blocks: [
      quickFig('rad-fl-calc-lat', 'Lateral calcaneus with Böhler angle (20 to 40°) and the critical angle of Gissane marked.', TIPS_FIG('28-7', '')),
      quickFig('rad-fl-calc-harris', 'Harris-Beath axial: bone model and film with the posterior facet, middle facet, sustentaculum tali, fibula and lateral wall marked.', TIPS_FIG('28-8', ''))
    ], more: [
      quickFig('rad-fl-calc-broden', 'Broden view: the posterior facet (marked) seen through the subtalar joint.', TIPS_FIG('28-10', '')),
      link('/topic/rad-foot-angles-guide', 'Foot angles: Böhler, pitch, hallux valgus')
    ] },
    { id: 'setup', title: 'Position and C-arm set-up', blocks: [
      facts(
        ['Extensile lateral approach: lateral position, injured side up, tourniquet on the thigh first, axillary roll for the down side. A prone position on padded rolls can be used for both sides.', 'Tips and Tricks ch. 28.'],
        ['Put the operative limb at the distal posterior corner of the radiolucent table so the C-arm can enter from the foot end.', 'Tips and Tricks ch. 28.']
      ),
      link('/topic/rad-carm-guide', 'The C-arm: parts, centring and movements')
    ], more: [] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Is height and the Böhler angle restored?', 'Lateral heel.', 'Tips and Tricks ch. 28.'],
        ['Is the tuberosity in varus, is it too wide?', 'Harris-Beath axial.', 'Tips and Tricks ch. 28.'],
        ['Is the posterior facet reduced?', 'Broden series 10 to 40°, with direct view.', 'Tips and Tricks ch. 28.'],
        ['Is the calcaneocuboid joint congruent?', 'AP foot.', 'Tips and Tricks ch. 28.']
      ], 'Tips and Tricks ch. 28.')
    ] }
  ]
});
