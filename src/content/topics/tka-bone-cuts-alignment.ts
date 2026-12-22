import type { Topic } from '../types';

const SCOTT = (fig: string) => `Courtesy: Scott RD, ed. Total Knee Arthroplasty: A Technique Manual, 3rd ed. (Elsevier, 2020), chapter 2, Figure ${fig}.`;
const CAMPBELL = (fig: string, page: string) => `Courtesy: Campbell’s Operative Orthopaedics (Elsevier, 2021 edition), chapter 7 “Arthroplasty of the Knee” (Mihalko), Figure ${fig}, p. ${page}.`;

export const tkaBoneCutsAlignment: Topic = {
  id: 'tka-bone-cuts-alignment',
  title: 'TKA Bone Cuts and Alignment',
  area: 'cold',
  category: 'knee-arthroplasty',
  region: 'Knee',
  crumb: 'Knee Arthroplasty / Primary TKA / Bone cuts',
  summary: 'The axes, the five femoral cuts, the tibial cut, rotation, and how to fix a gap mismatch',
  aliases: ['TKA', 'TKR', 'total knee replacement', 'bone cuts', 'mechanical axis', 'anatomic axis', 'femoral rotation', 'Whiteside line', 'transepicondylar axis', 'posterior tibial slope', 'gap balancing', 'measured resection', 'flexion gap', 'extension gap', 'distal femoral cut', 'valgus cut angle'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Technique numbers (7 mm / 9 mm distal femoral resection, 5 degrees slope, 6 mm ankle-clamp shift, 20 lb spreader tension) are Scott’s personal preferences from his technique manual. They are labelled “Scott” in the text. Many systems and surgeons differ.',
    'Campbell’s alignment figures (femoral cut in 5 to 7 degrees valgus, tibial cut square to the mechanical axis, 3 degrees external rotation) are the textbook default. Kinematic and restricted-kinematic alignment are mentioned only as debated; no registry or trial data were opened.',
    'No guideline or registry document was opened for this topic. Add AAOS / AJRR / NJR alignment evidence before calling it complete.',
    'Implant brand and robot or navigation steps are not covered: brand-neutral on purpose.'
  ],
  updated: '2026-12-22',
  badges: ['Scott TKA manual', 'Campbell ch. 7'],
  quickCard: {
    basis: 'Campbell’s Operative Orthopaedics ch. 7 · Scott, Total Knee Arthroplasty: A Technique Manual, 3e ch. 2',
    look: [
      'Standing long-leg film: hip-to-ankle mechanical axis, and the angle between femoral mechanical and anatomic axis (usually 5 to 7 degrees).',
      'Lateral film: trochlea shape (a flat, hypoplastic trochlea makes notching more likely) and the tibial slope you must not copy blindly.'
    ],
    act: [
      'Aim for a neutral mechanical axis: distal femoral cut in 5 to 7 degrees of valgus, tibial cut square to the tibial mechanical axis.',
      'Set femoral rotation by flexion gap symmetry, checked against the Whiteside line, the transepicondylar axis and about 3 degrees off the posterior condyles.',
      'Check both gaps with trials. Fix extension and flexion separately: distal femur for extension, posterior femur and slope for flexion.'
    ],
    flags: [
      'Entering the femoral canal at the true centre of the notch turns a 7 degree bushing into 9 to 10 degrees of valgus (Scott).',
      'Tibial component in more than 5 degrees of varus tends to subside into more varus (Campbell).'
    ],
    numbers: [
      'Femur: cut 5 to 7 degrees valgus. Tibia: 90 degrees to its mechanical axis.',
      'External rotation of the femoral component: about 3 degrees on average, around 5 degrees after gap balancing (Scott).',
      'Posterior slope: about 5 degrees (Scott). Many systems build in 3.'
    ]
  },
  keyPoints: [
    'The limb has one mechanical axis: centre of the hip to centre of the ankle. It should pass through the knee centre.',
    'Distal femur: cut 5 to 7 degrees of valgus to the shaft. Measure the angle on your long film.',
    'Tibia: cut square to the tibial mechanical axis in the coronal plane, with about 5 degrees of posterior slope (Scott).',
    'Femoral rotation sets the flexion gap. Use all four landmarks, trust the balanced gap.',
    'Extension gap: distal femur. Flexion gap: posterior femur. The tibial cut changes both.'
  ],
  refs: ['scott-tka-3e-ch2', 'campbell-2021-ch7'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'figure', src: 'figures/campbell-7-18-limb-axes.webp', caption: 'The axes of the lower limb. The mechanical axis runs from the centre of the hip to the centre of the ankle. The femoral shaft is 6 degrees off it; the knee joint line is 3 degrees off it on each side. Tap a number.', credit: CAMPBELL('7.18', '417'), always: true },
        { t: 'table', caption: 'The numbers to know', head: ['What', 'Value'], rows: [
          ['Mechanical axis of the limb', 'Hip centre to ankle centre; passes through or near the knee centre (“neutral”)'],
          ['Femoral anatomic axis to mechanical axis', '6 ± 2 degrees (usually 5 to 7)'],
          ['Normal femoral joint line', 'About 9 degrees valgus to the femoral anatomic axis (the femoral joint line is square to the mechanical axis)'],
          ['Normal tibial joint line', 'About 3 degrees varus to the tibial mechanical axis']
        ], credit: 'Campbell ch. 7, Figure 7.18 and text.', always: true },
        { t: 'why', text: 'You replace a knee that was 3 degrees varus on the tibia and 9 degrees valgus on the femur with two cuts that add up to a straight limb. That is why the tibial cut is square and the femoral cut is in valgus.', always: true }
      ],
      detailed: [
        { t: 'figure', src: 'figures/scott-2-13-mechanical-anatomic-axis.webp', caption: 'Long-leg film in a varus knee: the thin line is the femoral shaft (anatomic axis), the thick line is the mechanical axis. The angle between them is usually 5 to 7 degrees. This is the number you set on the distal femoral cutting guide.', credit: SCOTT('2.13') },
        { t: 'p', text: 'Campbell lists kinematic alignment (a 3-degree varus tibial joint line with more distal femoral valgus) as an option some surgeons advocate. Opponents point out that outliers reaching 4 or more degrees of varus show higher short- and mid-term failure. Campbell’s own recommendation is a neutral mechanical axis with a joint line parallel to the ground.' }
      ],
      refs: ['campbell-2021-ch7', 'scott-tka-3e-ch2']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'list', items: [
          'Standing alignment: varus or valgus, and whether it corrects with a hand. A fixed deformity needs soft-tissue release as well as the cuts.',
          'Flexion contracture: Scott takes more than the anatomic amount from the distal femur and adds no tibial slope.',
          'Patellar tracking and MCL state: a weak MCL in a valgus knee is one reason to accept 1 to 2 degrees of residual mechanical varus (Scott).'
        ], always: true }
      ],
      refs: ['scott-tka-3e-ch2']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Take a long AP film from hip to ankle in neutral rotation, standing.',
          'Draw the mechanical axis of the femur: centre of the femoral head to centre of the knee.',
          'Draw a line 90 degrees to it at the knee. The angle between that line’s perpendicular and the shaft axis is your valgus cut angle, usually 5 to 7 degrees.',
          'Find where the shaft line exits at the notch: that is the intramedullary entry point.'
        ], ordered: true, always: true },
        { t: 'figure', src: 'figures/scott-2-14-neutral-axis-varus-knee.webp', caption: 'A neutral cut in a varus knee touches bone medially and intact cartilage laterally. Expect to cut a little more from the medial side.', credit: SCOTT('2.14'), always: true }
      ],
      detailed: [
        { t: 'warn', text: 'Rotation changes how the axis looks on an AP film (Insall, quoted by Campbell). Take the film with the patella forward, and treat small differences with caution.' }
      ],
      refs: ['scott-tka-3e-ch2', 'campbell-2021-ch7']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', caption: 'Alignment targets', head: ['Philosophy', 'Idea'], rows: [
          ['Mechanical (default)', 'Neutral mechanical axis. Femur cut 5 to 7 degrees valgus, tibia square. Joint line parallel to the ground.'],
          ['Kinematic', 'Restore the native joint lines, for example a 3 degree varus tibial joint line. Advocated by some; outliers at 4 or more degrees varus fail more often (Campbell).']
        ], credit: 'Campbell ch. 7. Campbell recommends the neutral mechanical axis.', always: true }
      ],
      refs: ['campbell-2021-ch7']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', caption: 'Which cut changes which gap', head: ['Cut', 'Flexion gap', 'Extension gap'], rows: [
          ['Distal femur', 'No', 'Yes'],
          ['Posterior femoral condyles (and size)', 'Yes', 'No'],
          ['Tibial resection (and slope for flexion)', 'Yes', 'Yes']
        ], credit: 'Scott, chapter 2.', always: true },
        { t: 'table', caption: 'Mismatch: what to do (Scott)', head: ['Trial finding', 'Action'], rows: [
          ['Both gaps too loose', 'Thicker tibial insert'],
          ['Both gaps too tight', 'More tibial resection'],
          ['Extension tighter than flexion', 'Take more distal femur (about 2 mm). The easy fix.'],
          ['Flexion tighter than extension, PCL kept', 'More slope (not above 10 degrees), release the PCL, or downsize the femur without notching. The hard fix.']
        ], credit: 'Scott, chapter 2, “Adjusting Flexion and Extension Gaps”.', always: true },
        { t: 'pearl', text: 'Set the flexion gap first. Then correct any extension tightness or laxity.', always: true }
      ],
      refs: ['scott-tka-3e-ch2']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'steps', items: [
          { title: '1. Femoral canal entry', text: 'About 1 cm above the PCL origin and 1 to 2 mm medial to the Whiteside line. Entering at the true centre adds valgus.' },
          { title: '2. Distal femoral cut', text: '5 to 7 degrees valgus. Scott: 7 mm off for a 9 mm component with the PCL kept, 9 mm if the PCL is sacrificed. Cut less if in doubt: you can recut 2 mm.' },
          { title: '3. Size the femur', text: 'Size from the posterior condyles. If between sizes, choose the smaller (Scott), but avoid notching the anterior cortex.' },
          { title: '4. Set rotation', text: 'Start at 3 degrees external to the posterior condyles. Check Whiteside line and transepicondylar axis. Adjust for a rectangular flexion gap.' },
          { title: '5. Anterior, posterior and chamfer cuts', text: 'Protect the MCL on the medial posterior cut. Do not notch the anterior cortex.' },
          { title: '6. Tibial cut', text: 'Square to the tibial mechanical axis, about 5 degrees posterior slope (Scott). Measured resection from the high side.' },
          { title: '7. Trials and gaps', text: 'Test flexion and extension separately. Fix each gap with the cut that controls it.' }
        ], always: true }
      ],
      detailed: [
        { t: 'figure', src: 'figures/scott-2-16-whiteside-line.webp', caption: 'Whiteside line: a line down the deepest part of the trochlear groove. The femoral component is set perpendicular to it.', credit: SCOTT('2.16') },
        { t: 'figure', src: 'figures/scott-2-17-transepicondylar-axis.webp', caption: 'The transepicondylar axis is usually parallel to the Whiteside line.', credit: SCOTT('2.17') },
        { t: 'figure', src: 'figures/scott-2-18-three-degree-rotation-block.webp', caption: 'Most systems let you build in 3 degrees of external rotation off the posterior condylar axis. Here the upper pinhole is used medially and the lower laterally (arrows).', credit: SCOTT('2.18') },
        { t: 'figure', src: 'figures/scott-2-19a-flexion-gap-jig.webp', caption: 'Gap balancing: with the medial and lateral tissues tensioned at 90 degrees, the femoral rotation is related to the external tibial alignment jig to get a rectangular flexion gap.', credit: SCOTT('2.19A') },
        { t: 'figure', src: 'figures/scott-2-19b-pinholes-parallel.webp', caption: 'The cutting-block pinholes should end up parallel to the alignment jig.', credit: SCOTT('2.19B') },
        { t: 'p', text: 'Scott: using a calibrated lateral spreader (he uses 20 lb) well over 90% of knees end up in about 5 degrees of external rotation to the posterior condylar line. Exceptions are a severe valgus knee with a hypoplastic lateral posterior condyle (7 to 8 degrees) and a severe varus knee with a hyperplastic medial posterior condyle (up to 7 degrees).' },
        { t: 'warn', text: 'Rarely a knee needs no external rotation, or even internal rotation: a lax anterior MCL, or a tibia in healed valgus after a high tibial osteotomy. Gap balancing handles these; landmarks alone do not (Scott).' },
        { t: 'figure', src: 'figures/scott-2-34-ankle-clamp-medial.webp', caption: 'Extramedullary tibial guide: move the distal ankle clamp medially, up to 6 mm, to centre it over the distal tibial crest. This offsets the 3 mm medial shift at the top and the 3 mm at the ankle, and avoids a varus cut.', credit: SCOTT('2.34') },
        { t: 'figure', src: 'figures/scott-2-35-upslope-xray.webp', caption: 'Do not add posterior slope when the tibia has an upward slope, for example after a healed osteotomy or fracture.', credit: SCOTT('2.35') },
        { t: 'list', items: [
          'Tibial resection depth (Scott): remove the composite thickness of the component from the more prominent plateau, usually lateral. For a 10 mm component, take 10 mm from the high side, residual cartilage included.',
          'Or take 0 to 2 mm from the deficient side, but not if that means more than 12 to 13 mm from the lateral side: then augment.',
          'Slope: about 1 to 2 degrees for every 5 mm the jig is moved forward, depending on limb length (Scott).',
          'No slope: severe flexion contracture, upsloping tibia, or a design with limited hyperextension tolerance, such as many posterior-stabilised designs.',
          'Varus knee: Scott cuts most varus knees in no more than 5 degrees of valgus to ease ligament balance.',
          'Femoral component flush with the lateral cortex. Avoid overhang; remove osteophytes at the popliteus origin.'
        ] }
      ],
      refs: ['scott-tka-3e-ch2', 'campbell-2021-ch7']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Confirm alignment on a long-leg film. Compare the femoral and tibial component angles with what you planned.',
          'Check for overhang, notching and a component sitting proud of the cuts.'
        ], always: true }
      ],
      refs: ['campbell-2021-ch7']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'link', to: '/topic/knee-arthroplasty-rehab', label: 'Knee replacement rehabilitation', sub: 'Planned topic in this track', always: true }
      ]
    },
    {
      kind: 'complications',
      quick: [
        { t: 'list', items: [
          'Excess valgus on the femur: canal entry at the true notch centre with a 7 degree bushing gives 9 to 10 degrees (Scott).',
          'Tibial varus: component in more than 5 degrees of varus tends to subside (Campbell).',
          'Anterior femoral notching: oversized trochlear cut or a downsized femur cut without flexion; precut the trochlea to check.',
          'Femoral component that goes into flexion: trial it with an extension force; check for an under-resected medial posterior condyle (Scott).',
          'Tibial tray overhang in front of the mid-coronal plane can hurt; choose the smaller size when between sizes (Scott).'
        ], always: true }
      ],
      refs: ['scott-tka-3e-ch2', 'campbell-2021-ch7']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'This topic rests on two textbooks. Alignment guidance from AAOS, AJRR or NJR has not been added yet.', always: true }
      ]
    },
    { kind: 'references', quick: [], refs: ['scott-tka-3e-ch2', 'campbell-2021-ch7'] }
  ]
};
