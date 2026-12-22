import type { Topic } from '../types';
import { RELEASE_LADDER } from '../releases';

const SCOTT = (fig: string) => `Courtesy: Scott RD. Total Knee Arthroplasty: A Technique Manual, 3rd ed. (Elsevier), chapter 2, Figure ${fig}.`;
const CAMPBELL = (fig: string, page: string) => `Courtesy: Campbell’s Operative Orthopaedics (Elsevier, 2021), chapter 7, Arthroplasty of the Knee (WM Mihalko), Figure ${fig}, p. ${page}.`;

export const tkaBoneCutsAlignment: Topic = {
  id: 'tka-bone-cuts-alignment',
  title: 'TKA Bone Cuts and Alignment',
  area: 'cold',
  category: 'knee-arthroplasty',
  region: 'Knee',
  crumb: 'Knee Arthroplasty / Primary TKR: surgical principles',
  summary: 'The axes, each bone cut, femoral and tibial rotation, and how to fix a gap mismatch',
  aliases: ['TKA', 'TKR', 'total knee replacement', 'bone cuts', 'mechanical axis', 'anatomic axis', 'femoral rotation', 'Whiteside line', 'transepicondylar axis', 'posterior tibial slope', 'gap balancing', 'measured resection', 'flexion gap', 'extension gap', 'distal femoral cut', 'valgus cut angle', 'kinematic alignment', 'why each cut', 'significance of bone cuts', 'saw', 'oscillating saw', 'bone saw technique'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'The reasons behind the “i” buttons (src/content/why.ts) are partly our own explanations from anatomy and mechanics. Where a reason names a book, it comes from that book.',
    'Resection depths differ between the two books. For a 9 mm femoral component Scott takes 7 mm of bone if the PCL is kept and 9 mm if it is sacrificed. Campbell matches the component thickness, with an extra 2 mm for a PCL-substituting design. Both are shown; confirm which one your unit teaches.',
    'Tibial slope: Scott aims for about 5 degrees. Campbell says it depends on the implant, and many inserts already contain 3 degrees. Always check the implant’s own technique guide.',
    'AAOS 2022 alignment, navigation, robotics and patient-specific guide statements were read on the AAOS guideline page, not in the full PDF.',
    'The gap diagram and the animated knee in the gap grid are our own drawings. The two corner cells (tight in one position, loose in the other) combine two of Campbell’s rules. Check that they match how you teach it.',
    'Using the saw: slot, blade match, levering and hand rest are from the two books. “Start the motor before you touch the bone” and “do not push” are our advice. Cooling the blade with saline is common practice, but we did not find it in the opened books.',
    'Release order: Campbell says the lateral order varies with the knee. Scott releases the lateral retinaculum and iliotibial band, and rarely touches the LCL or popliteus.'
  ],
  updated: '2026-12-23',
  badges: ['AAOS 2022', 'Campbell', 'Scott'],
  quickCard: {
    basis: 'AAOS 2022 (knee OA surgery) · technique from Campbell ch. 7 and Scott ch. 2',
    look: [
      'Hip-to-knee standing film: measure the angle between the mechanical and anatomic axes of the femur.',
      'Tibial film: look for a bow. It can make an intramedullary tibial rod unusable.'
    ],
    act: [
      'Distal femur in 5 to 7 degrees of valgus. Tibia at 90 degrees to its mechanical axis.',
      'Set femoral rotation using more than one landmark, and aim for a rectangular flexion gap.',
      'Remove all osteophytes, then compare the flexion and extension gaps.'
    ],
    flags: [
      'Femoral component internally rotated: patellar tilt or instability.',
      'Tibial component in more than 5 degrees of varus: tends to subside.'
    ],
    numbers: [
      'Femoral rotation: about 3 degrees external to the posterior condyles.',
      'Tibial depth: 8 to 10 mm from the good side, or 2 mm or less from the worn side.',
      'Slope depends on the implant. Many inserts already contain 3 degrees.'
    ]
  },
  keyPoints: [
    'The mechanical axis runs from the centre of the hip to the centre of the ankle. The classic aim is for it to pass through the centre of the knee.',
    'The femoral cut is in 5 to 7 degrees of valgus because the femoral shaft is not in line with the mechanical axis.',
    'A square tibial cut removes the tibia’s natural 3 degrees of varus. External rotation of the femur by about 3 degrees makes up for this in flexion.',
    'Distal femur controls the extension gap. Posterior femur controls the flexion gap. The tibia changes both.',
    'Mechanical and kinematic alignment give the same function and complication rates (AAOS 2022, strong).'
  ],
  refs: ['aaos-knee-surgical-2022', 'campbell-2021-ch7', 'scott-tka-3e-ch2', 'insall-6e-ch150'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'p', text: 'Every cut in a knee replacement answers one of two questions. Is the limb straight? Are the ligaments equally tight in extension and in flexion? Start with the axes, because every angle you set on a jig comes from them.' },
        { t: 'figure', quick: true, src: 'figures/campbell-7-18-limb-axes.webp', caption: 'Axes of the lower limb. The mechanical axis runs from the centre of the femoral head to the centre of the ankle, and passes near or through the centre of the knee.', credit: CAMPBELL('7.18', '417') },
        { t: 'table', caption: 'Four numbers that explain the cuts', head: ['Measurement', 'Normal value', 'What it means for you'], rows: [
          ['Femoral shaft to mechanical axis', 'About 6 degrees', 'This is why the distal femur is cut in 5 to 7 degrees of valgus'],
          ['Tibial joint surface', 'About 3 degrees of varus', 'A square cut removes slightly more bone laterally'],
          ['Femur to tibia, shaft to shaft', '6 ± 2 degrees of valgus', 'The limb still looks slightly valgus when it is mechanically straight'],
          ['Femoral rotation needed', 'About 3 degrees external', 'Matches the square tibial cut, so the flexion gap becomes a rectangle']
        ], credit: 'Campbell ch. 7, pp. 417–418.' },
        { t: 'why', text: 'A natural tibia slopes 3 degrees into varus. When you cut it square, the flexion gap becomes a wedge unless the femoral component is turned outward by about the same amount. This single idea explains femoral external rotation.' }
      ],
      refs: ['campbell-2021-ch7']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'list', items: [
          'Varus or valgus: does it correct when you stress the knee? A deformity that does not correct will need soft-tissue release.',
          'Flexion contracture: extra distal femur can be removed to help correct it. Avoid raising the joint line by more than 4 mm (Campbell). Scott adds no tibial slope if the contracture is severe.',
          'Medial collateral ligament: if it is stretched in a severe valgus knee, Scott accepts 1 to 2 degrees of mechanical varus to take load off it.',
          'Obese patient with bulky inner thighs: a straight limb can look valgus. Warn the patient before surgery (Scott).',
          'Previous high tibial osteotomy or tibial fracture: the slope and joint line may be abnormal.'
        ] }
      ],
      refs: ['scott-tka-3e-ch2', 'campbell-2021-ch7']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'steps', items: [
          { title: 'Take a long film', text: 'AP from hip to knee in neutral rotation. Rotation changes the apparent axis.' },
          { title: 'Draw the mechanical axis of the femur', text: 'Centre of the femoral head to the centre of the knee.' },
          { title: 'Draw the cut line', text: 'At 90 degrees to that axis, across the distal femur.' },
          { title: 'Draw the shaft axis and read the angle', text: 'The angle between the shaft and the mechanical axis is your valgus cut angle, usually 5 to 7 degrees.' },
          { title: 'Mark the entry point', text: 'Where the shaft line leaves the notch is where the rod should go in. It is usually a few millimetres medial to the centre.' }
        ] },
        { t: 'figure', src: 'figures/campbell-7-19-femoral-valgus-cut.webp', caption: 'Placing the femoral component in 5 to 7 degrees of valgus usually restores a neutral mechanical axis of the femur.', credit: CAMPBELL('7.19', '418') },
        { t: 'figure', src: 'figures/scott-2-13-mechanical-anatomic-axis.webp', caption: 'The same measurement close up. The difference between the mechanical axis and the anatomic axis is usually 5 to 7 degrees.', credit: SCOTT('2.13') },
        { t: 'figure', src: 'figures/scott-2-14-neutral-axis-varus-knee.webp', caption: 'In most varus knees, the neutral cut line touches bone medially and intact cartilage laterally. If your jig sits differently from this, check the plan again.', credit: SCOTT('2.14') },
        { t: 'figure', src: 'figures/campbell-7-40-bowed-tibia-em-guide.webp', caption: 'A, a bowed tibia may rule out an intramedullary guide. B, use an extramedullary guide in this situation.', credit: CAMPBELL('7.40', '439') }
      ],
      refs: ['scott-tka-3e-ch2', 'campbell-2021-ch7']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', caption: 'Two ways to choose the target alignment', head: ['', 'Mechanical', 'Kinematic'], rows: [
          ['Aim', 'Neutral mechanical axis', 'Closer to the patient’s own joint line'],
          ['Tibial cut', '90 degrees to the mechanical axis', 'About 3 degrees of varus'],
          ['Femoral cut', '5 to 7 degrees of valgus', 'More valgus than the mechanical cut'],
          ['Main argument', 'Long-established and reproducible', 'Easier balancing of the varus knee'],
          ['Main concern', 'Changes the natural joint line', 'Higher failure if the tibia ends up in 4 degrees of varus or more']
        ], credit: 'Campbell ch. 7, p. 417. Campbell’s authors continue to recommend mechanical alignment.' },
        { t: 'table', caption: 'Two ways to set femoral rotation', head: ['', 'Measured resection', 'Gap balancing'], rows: [
          ['Guide', 'Bony landmarks', 'Ligament tension'],
          ['Method', 'Remove what the implant will replace', 'Cut the posterior femur parallel to the tibial cut, with the ligaments tensioned'],
          ['Can mislead when', 'Landmarks are worn, hypoplastic or hard to find', 'A ligament is stretched or contracted']
        ], credit: 'Campbell ch. 7, pp. 418 and 440; Scott ch. 2. Scott uses the landmarks first, then fine-tunes by the gap.' }
      ],
      refs: ['campbell-2021-ch7', 'scott-tka-3e-ch2']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'figure', quick: true, src: 'figures/ocv-gap-cuts.svg', caption: 'Which cut changes which gap. Learn this picture and the grid below follows from it.', credit: 'Courtesy: OrthoCore Vault. Original diagram, based on Scott ch. 2 and Campbell Technique 7.2.' },
        { t: 'gapgrid' },
        { t: 'remember', items: [
          { hook: 'Same problem in both: tibia side. Different: femur.', text: 'On the grid, the diagonal is tibia or insert. Everything off the diagonal needs the femur.' },
          { hook: 'Distal is for straight. Posterior is for bent.', text: 'The distal femoral cut changes only the extension gap. The posterior cut changes only the flexion gap.' },
          { hook: 'Match first, fill last.', text: 'Make the two gaps equal, then choose the insert thickness.' }
        ] },
        { t: 'ifthen', title: 'Cut or release?', items: [
          { if: 'One position is tight, both sides equal', then: 'Cut bone', why: 'Use the grid above. Clear the back of the knee first if extension is tight.' },
          { if: 'One side is tight in extension', then: 'Release that side', why: 'Medial in a varus knee, lateral in a valgus knee.' },
          { if: 'One side is tight only in flexion', then: 'Check femoral rotation first', why: 'Turning the femoral component can make the flexion gap a rectangle. Release only if it is still tight.' }
        ], credit: 'Campbell ch. 7, pp. 440–445; Scott ch. 2–4.' },
        RELEASE_LADDER,
        { t: 'remember', title: 'Which MCL fibres? Think AF/PE', items: [
          { hook: 'AF: Anterior fibres, Flexion', text: 'Releasing the front of the superficial MCL opens the flexion gap.' },
          { hook: 'PE: Posterior fibres, Extension', text: 'Releasing the back opens the extension gap. Scott’s hook: atrial fibrillation, pulmonary embolus.' }
        ], credit: 'Scott ch. 3.' },
        { t: 'pearl', text: 'Remove osteophytes before you judge a gap. Posterior osteophytes block flexion and also tent the capsule in extension.' }
      ],
      refs: ['campbell-2021-ch7', 'scott-tka-3e-ch2', 'insall-6e-ch150']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'p', text: 'The femur or the tibia can be cut first. The order below starts with the femur.' },
        { t: 'steps', items: [
          { title: 'Open the femoral canal', text: 'About 1 cm above the PCL origin and a few millimetres medial to the centre of the notch. Make the hole wider than the rod.' },
          { title: 'Cut the distal femur', text: '5 to 7 degrees of valgus. Campbell: remove the thickness of the component, plus 2 mm for a PCL-substituting design. Scott, for a 9 mm component: 7 mm of bone if the PCL is kept, 9 mm if it is sacrificed.' },
          { title: 'Size the femur', text: 'Know whether your system references from the front or the back. Front referencing has less risk of notching. Back referencing recreates the original size more accurately.' },
          { title: 'Set the rotation', text: 'Start at 3 degrees external to the posterior condyles. Check against the AP (Whiteside) line and the epicondylar axis. Adjust until the flexion gap is a rectangle.' },
          { title: 'Finish the femur', text: 'Anterior cut without notching the cortex. Posterior cuts with a retractor protecting the medial collateral ligament. Then the chamfers, and a box if the design needs one.' },
          { title: 'Cut the tibia', text: '90 degrees to its mechanical axis. Take 8 to 10 mm from the good side, or 2 mm or less from the worn side. Protect the patellar tendon and collateral ligaments.' },
          { title: 'Set tibial rotation', text: 'Line the tray up with the junction of the medial third and lateral two thirds of the tubercle, or let it settle under the femoral trial as the knee moves.' },
          { title: 'Trial and balance', text: 'Check flexion first, then extension. Match the gaps before you cement.' }
        ] },
        { t: 'table', caption: 'Why each cut?', head: ['Cut', 'What it sets', 'If it is wrong'], rows: [
          ['Distal femur', 'Extension gap, joint line, varus or valgus of the femur', 'Too much: joint line goes up, loose when straight. Too little: the knee stays bent'],
          ['Front of the femur', 'Seat of the front flange, height of the groove', 'Too deep: notch. Too shallow: the patella is pushed forward, stiff bend'],
          ['Back of the femur', 'Flexion gap and rotation', 'Too much: loose in flexion. Turned in: the patella tilts'],
          ['Chamfers', 'Let the component sit fully', 'Uneven: the component stands proud, and the cement is thick on one side'],
          ['Box (PS only)', 'Room for the cam and post', 'Too narrow or off centre: a condyle can crack'],
          ['Tibia', 'Both gaps together, slope, varus or valgus of the tray', 'Varus: the tray sinks on the inner side. Too deep: weak bone, thick insert'],
          ['Patella', 'Total thickness and tracking', 'Too thick: tight bend. Too thin: fracture']
        ], credit: 'Campbell ch. 7, pp. 417–418 and 438–453; Scott ch. 2 and 5. Short wording is ours.' },
        { t: 'remember', title: 'Using the saw properly', items: [
          { hook: 'Blade first', text: 'Use the blade that matches the slot. A thin blade in a wide slot wanders. A wide blade keeps the plane, a narrow one finishes the corners.' },
          { hook: 'Start the motor, then touch the bone', text: 'Move forward and back slowly and let the teeth work. Do not push (our advice).' },
          { hook: 'Rest your hand', text: 'Fist or forearm on the leg. A free hand jumps when the blade breaks through (Scott).' },
          { hook: 'Never lever the blade in the slot', text: 'It bends the blade, cuts metal dust from the block and changes the plane.' },
          { hook: 'Hard white bone pushes the blade up', text: 'This happens on the inner side of a varus tibia. Go slowly, then check with the block again.' },
          { hook: 'Know where the tip is', text: 'A closed slot hides it. Mark the depth on the blade, and finish the back edge with an osteotome.' },
          { hook: 'Guard first, cut second', text: 'A metal retractor at the exact level of the cut for the MCL, one for the patellar tendon, one behind for the vessels, and an osteotome or a bone island for the PCL.' },
          { hook: 'Check every cut', text: 'Put the block or a flat plate back on. A wedge of light under it means one more light pass.' }
        ], credit: 'Insall & Scott ch. 150, p. 1684; Scott ch. 2 and 13.' },
        { t: 'figure', src: 'figures/insall-150-39-slotted-saw.webp', caption: 'A slot guides the blade and limits its play, but it also hides the tip.', credit: 'Courtesy: Insall & Scott Surgery of the Knee, 6th ed. (Elsevier), chapter 150, Figure 150.39, p. 1684.' },
        { t: 'figure', src: 'figures/scott-13-6-tibial-mcl-retractor.webp', caption: 'Retractor between the MCL and the saw during the tibial cut.', credit: SCOTT('13.6').replace('chapter 2', 'chapter 13') },
        { t: 'warn', text: 'Tibial slope: check the implant’s technique guide first. Many inserts already contain 3 degrees, so adding a full slope with the cutting block gives too much.' },
        { t: 'figure', src: 'figures/campbell-7-20-rotation-flexion-gap.webp', caption: 'Femoral rotation. A, after a square tibial cut, the posterior femoral cuts are turned about 3 degrees outward to give a rectangular flexion gap (green). B, the AP axis and epicondylar axis at surgery.', credit: CAMPBELL('7.20', '418') },
        { t: 'figure', quick: true, src: 'figures/campbell-7-41-rotation-axes.webp', caption: 'Rotation landmarks in a normal knee. The cut line (x) is parallel to the epicondylar axis and at 90 degrees to the AP axis. It sits about 3 degrees external to the posterior condylar line.', credit: CAMPBELL('7.41', '440') },
        { t: 'figure', src: 'figures/campbell-7-42-hypoplastic-lateral-condyle.webp', caption: 'The valgus knee trap. The lateral condyle is small, so the posterior condylar line is misleading and would leave the femoral component internally rotated. Use the AP axis here.', credit: CAMPBELL('7.42', '440') }
      ],
      detailed: [
        { t: 'figure', src: 'figures/scott-2-16-whiteside-line.webp', caption: 'Whiteside line at surgery, drawn down the deepest part of the trochlear groove. The guide is set at 90 degrees to it.', credit: SCOTT('2.16') },
        { t: 'figure', src: 'figures/scott-2-17-transepicondylar-axis.webp', caption: 'Transepicondylar axis marked across the cut distal femur.', credit: SCOTT('2.17') },
        { t: 'figure', src: 'figures/scott-2-18-three-degree-rotation-block.webp', caption: 'How a sizing guide builds in 3 degrees of external rotation. In this system the upper hole is pinned medially and the lower hole laterally.', credit: SCOTT('2.18') },
        { t: 'figure', src: 'figures/campbell-7-43-tensioned-flexion-gap.webp', caption: 'Gap balancing. With both collateral ligaments under equal tension, the femoral cutting guide is turned until it is parallel to the tibial cut.', credit: CAMPBELL('7.43', '441') },
        { t: 'list', items: [
          'With a tensioned technique, Scott finds that well over 90% of knees end at about 5 degrees of external rotation.',
          'Severe valgus with a small lateral condyle may need 7 to 8 degrees. Some severe varus knees need up to 7 degrees (Scott).',
          'Rarely, no external rotation or even internal rotation is needed: a lax anterior medial collateral ligament, or an osteotomy healed in too much valgus (Scott).'
        ] },
        { t: 'figure', src: 'figures/campbell-7-44-chamfer-and-box-cuts.webp', caption: 'Finishing the femur. A, chamfer cuts for a cruciate-retaining knee. B, the notch (box) cut for a cruciate-substituting knee.', credit: CAMPBELL('7.44', '441') },
        { t: 'figure', src: 'figures/scott-2-34-ankle-clamp-medial.webp', caption: 'Avoiding a varus tibial cut. The ankle clamp is moved medially by up to 6 mm and centred over the tibial crest. This makes up for about 3 mm of error at the knee and 3 mm at the ankle.', credit: SCOTT('2.34') },
        { t: 'figure', src: 'figures/scott-2-35-upslope-xray.webp', caption: 'Do not add posterior slope when the tibia slopes upward after a healed osteotomy or fracture.', credit: SCOTT('2.35') },
        { t: 'list', items: [
          'Scott aims for about 5 degrees of slope. Moving the ankle end of the jig forward by 5 mm adds 1 to 2 degrees, more in a short leg.',
          'Scott adds none in three situations: severe flexion contracture, an upward-sloping tibia, or a design that allows little hyperextension, most often posterior stabilised.',
          'If a 2 mm or smaller cut from the worn side would take more than 12 to 13 mm from the good side, stop. Fill the defect instead (Scott).',
          'Place the femoral component flush with the lateral cortex, and avoid overhang on either side (Scott).'
        ] }
      ],
      refs: ['campbell-2021-ch7', 'scott-tka-3e-ch2']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'p', text: 'Before you close, repeat the checks that cannot be corrected later without another operation.' },
        { t: 'list', items: [
          'The flexion and extension gaps are equal and rectangular.',
          'The insert does not lift off at the front in flexion. If it does, the PCL is too tight. Test with the patella back in its groove, because an everted patella gives a false result.',
          'The patella tracks centrally.',
          'The knee flexes against gravity after the capsule is closed. Scott considers this the best predictor of final movement.'
        ] },
        { t: 'figure', src: 'figures/campbell-7-52-tight-flexion-liftoff.webp', caption: 'Lift-off of the trial insert in flexion: a sign of a tight flexion gap in a cruciate-retaining knee.', credit: CAMPBELL('7.52', '449') }
      ],
      refs: ['campbell-2021-ch7', 'scott-tka-3e-ch2']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'Good rehabilitation cannot make up for a poorly balanced knee. If movement stays limited in one direction, think of the gap: a tight extension gap limits straightening, and a tight flexion gap limits bending.' }
      ],
      refs: ['campbell-2021-ch7']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', caption: 'From the error to the problem', head: ['Error', 'What goes wrong', 'How to avoid it'], rows: [
          ['Rod enters at the true centre of the notch', 'Too much valgus: a 7 degree guide cuts 9 to 10 degrees (Scott)', 'Enter slightly medial; plan it on the film'],
          ['Femoral component internally rotated', 'Patellar tilt or instability', 'Check more than one landmark, especially in valgus knees'],
          ['Too much external rotation', 'Medial flexion gap opens; unstable in flexion', 'Check for a rectangular gap'],
          ['Tibia cut in varus (over 5 degrees)', 'Component subsides further into varus', 'Move the ankle clamp medially'],
          ['Front of the femur notched', 'Damages the anterior cortex', 'Check the cut level; recut in slight flexion if needed'],
          ['Too much distal femur removed', 'Joint line raised; loose in extension', 'Clear osteophytes first; recut 2 mm at a time'],
          ['Tray overhangs at the front or side', 'Painful soft tissues', 'If between tibial sizes, choose the smaller (Scott)']
        ], credit: 'Campbell ch. 7, pp. 417 and 439–442; Scott ch. 2.' }
      ],
      refs: ['campbell-2021-ch7', 'scott-tka-3e-ch2']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'rec', org: 'AAOS 2022', strength: 'Strong', text: 'Kinematic and mechanical alignment show no difference in function or complications.', ref: 'aaos-knee-surgical-2022' },
        { t: 'rec', org: 'AAOS 2022', strength: 'Strong', text: 'Do not use patient-specific guides or cutting blocks. They do not improve pain, function, operating time, blood loss or complications.', ref: 'aaos-knee-surgical-2022' },
        { t: 'rec', org: 'AAOS 2022', strength: 'Moderate', text: 'Navigation and conventional technique give the same outcomes, function and pain.', ref: 'aaos-knee-surgical-2022' },
        { t: 'rec', org: 'AAOS 2022', strength: 'Limited', text: 'Robotic-assisted and conventional knee replacement show no significant short-term difference in function or complications.', ref: 'aaos-knee-surgical-2022' }
      ],
      refs: ['aaos-knee-surgical-2022']
    },
    { kind: 'references', quick: [], refs: ['aaos-knee-surgical-2022', 'campbell-2021-ch7', 'scott-tka-3e-ch2', 'insall-6e-ch150'] }
  ]
};
