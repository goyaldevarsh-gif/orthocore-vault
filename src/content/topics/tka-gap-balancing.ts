import type { Topic } from '../types';
import { CAMPBELL_FIG as CAMPBELL, INSALL_FIG as INSALL, SCOTT_FIG as SCOTT } from '../courtesy';
import { RELEASE_LADDER } from '../releases';

export const tkaGapBalancing: Topic = {
  id: 'tka-gap-balancing',
  title: 'Gap Balancing and Soft-Tissue Release',
  area: 'cold',
  category: 'knee-arthroplasty',
  region: 'Knee',
  crumb: 'Knee Arthroplasty / Primary TKR: surgical principles',
  summary: 'Test the gaps, read the grid, release in order, and balance the PCL',
  aliases: ['TKA', 'TKR', 'soft tissue balancing', 'ligament balancing', 'flexion gap', 'extension gap', 'medial release', 'lateral release', 'pie crusting', 'varus knee', 'valgus knee', 'flexion contracture', 'PCL balancing', 'POLO test', 'lift off', 'mid-flexion instability', 'recurvatum', 'constrained implant', 'spacer block'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'The reasons behind the “i” buttons (src/content/why.ts) are partly our own explanations from anatomy and mechanics. Where a reason names a book, it comes from that book.',
    'PCL and flexion contracture: Campbell says that the PCL does not contribute to the contracture. Insall & Scott says that it can be part of the deformity in severe cases, and Scott removes it there to reach the posterior capsule. Both views are shown.',
    'The gap grid and its animated knee are our own drawing. The two corner cells combine two of Campbell’s single rules.',
    'Release order: Campbell says that the lateral order varies with the knee. Scott releases the lateral retinaculum and iliotibial band, and rarely touches the LCL or popliteus. Confirm the order your unit teaches.',
    'Scott rarely releases the MCL formally and prefers shift and resect. Campbell describes stepwise medial release. Both are shown.',
    'Extra distal femur for a contracture: 4 mm is Campbell’s limit. Scott goes up to 6 mm extra in contractures over 45 degrees and accepts more constraint. His table is in the topic on varus, valgus and flexion contracture.',
    'The lift-off and gap-shape studies are quoted from Insall & Scott, chapter 151, written by surgeons who prefer gap balancing. The original papers were not opened.'
  ],
  updated: '2026-12-22',
  badges: ['AAOS 2022', 'Campbell', 'Insall & Scott', 'Scott'],
  quickCard: {
    basis: 'Campbell ch. 7 · Insall & Scott 6th ed. ch. 150, 151 · Scott ch. 2–4',
    look: [
      'Does the deformity correct when you stress the knee? If not, plan a release.',
      'At trial, test two sides (medial, lateral) in two positions (straight, 90 degrees).'
    ],
    act: [
      'Clear every osteophyte before you release anything.',
      'One side tight: release. One position tight: change the femur. Both positions: tibia or insert.',
      'Release one structure at a time, and test again after each one.'
    ],
    flags: [
      'Severe valgus with flexion contracture: risk of peroneal nerve palsy. Check the foot after surgery.',
      'Over-release: the knee may need a constrained implant. Have one available.'
    ],
    numbers: [
      'Aim for 1 to 2 mm of opening on each side.',
      'Extra distal femur for a flexion contracture: 2 mm, then 2 mm more. Stop at 4 mm (Campbell).',
      'PCL: 1 to 2 mm of give at 90 degrees. More than 75% released: use a more constrained insert.'
    ]
  },
  keyPoints: [
    'A balanced knee has two gaps that are rectangular and equal.',
    'The distal femur changes only extension. The posterior femur changes only flexion. The tibia changes both.',
    'Osteophytes tent the ligaments. Removing them may be all the release you need.',
    'Front structures open flexion. Back structures open extension.',
    'Releasing the PCL opens the flexion gap. By itself, it does not correct a flexion contracture.'
  ],
  refs: ['campbell-2021-ch7', 'insall-6e-ch150', 'insall-6e-ch151', 'scott-tka-3e-ch2', 'scott-tka-3e-ch3', 'scott-tka-3e-ch4', 'scott-tka-3e-ch6', 'aaos-knee-surgical-2022'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'p', text: 'The gap is the space between the cut femur and the cut tibia when the ligaments are pulled tight. You make one gap with the knee straight and one with the knee at 90 degrees. The implant fills both with the same thickness, so both gaps must be the same size, and each must be equal on the medial and lateral sides.' },
        { t: 'figure', quick: true, src: 'figures/insall-150-107-bone-cuts-gaps.webp', caption: 'Learn this one. A, the tibial cut changes both gaps. B, the distal femoral cut changes only the extension gap. C, the size of the femur changes only the flexion gap.', credit: INSALL('150.107', '1718') },
        { t: 'remember', items: [
          { hook: 'Rectangle first, then equal.', text: 'Side to side makes a rectangle. That is ligament work. Then make flexion match extension. That is bone work.' },
          { hook: 'Distal is for straight. Posterior is for bent.', text: 'The tibia is for both.' },
          { hook: 'Front opens flexion. Back opens extension.', text: 'This is true of the MCL fibres, the capsule and most lateral structures.' }
        ] }
      ],
      refs: ['insall-6e-ch150', 'campbell-2021-ch7']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'p', text: 'Plan the release before surgery, then prove it at trial.' },
        { t: 'list', items: [
          'Stress the knee in extension. A deformity that corrects may need only osteophyte removal.',
          'Measure the flexion contracture and any hyperextension.',
          'Feel the MCL. If it is stretched in a valgus knee, tell the team that a constrained implant may be needed.',
          'Record the peroneal nerve before surgery, especially in severe valgus.'
        ] },
        { t: 'steps', items: [
          { title: 'Straight', text: 'Trials in. The knee should reach full extension without force.' },
          { title: 'Straight, side to side', text: 'Stress medially and laterally. Aim for 1 to 2 mm of opening on each side.' },
          { title: 'Bent to 90 degrees', text: 'Repeat the side-to-side test with the patella back in its groove.' },
          { title: 'Pull out (is flexion loose?)', text: 'Try to pull the tibial trial out from under the femur at 90 degrees. If it slides out, the flexion gap is too loose.' },
          { title: 'Lift off (is flexion tight?)', text: 'Watch the front of the tray at 80 to 100 degrees. If it lifts off the tibia, the PCL is too tight.' }
        ] },
        { t: 'pearl', text: 'The pull-out, lift-off (POLO) test is for PCL-retaining fixed-bearing knees. An everted patella makes the PCL look too tight, so put the patella back first.' }
      ],
      refs: ['campbell-2021-ch7', 'scott-tka-3e-ch2', 'scott-tka-3e-ch4']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Standing films: look for a wide joint space on the stretched side.',
          'Varus knee: the deformity usually comes from the tibia, and the medial plateau is worn.',
          'Valgus knee: it usually comes from the femur, and the lateral condyle is small at the end and at the back.',
          'Lateral film: posterior osteophytes and loose bodies that will block extension.',
          'Varus knee, medial defect: measure from the lateral joint line to the bottom of the defect. At 10 mm or less, no augment is needed. At 15 mm or more, plan one (Scott).'
        ] }
      ],
      refs: ['scott-tka-3e-ch3', 'scott-tka-3e-ch4']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', caption: 'Two philosophies', head: ['', 'Measured resection', 'Gap balancing'], rows: [
          ['Idea', 'Replace what you remove', 'Make the space, then fit the femur into it'],
          ['Femoral rotation comes from', 'Bony landmarks', 'Ligament tension'],
          ['When you release', 'After the cuts, as needed', 'Before the posterior femoral cuts'],
          ['Depends most on', 'Finding the landmarks', 'A square tibial cut and healthy ligaments'],
          ['Typical error', 'Trapezoidal flexion gap', 'Femoral rotation copies a crooked tibial cut']
        ], credit: 'Insall & Scott ch. 151 and ch. 152, Table 152.1.' },
        { t: 'p', text: 'In practice the two now overlap. Scott, for example, starts with the landmarks and fine-tunes with the gap.' }
      ],
      detailed: [
        { t: 'table', caption: 'What the studies found', head: ['Finding', 'Measured resection', 'Gap balancing'], rows: [
          ['Trapezoidal flexion gap', '45% of knees (Fehring)', 'Not reported in this study'],
          ['Femoral condyle lifts off by more than 1 mm', '60% PCL-retaining, 45% posterior-stabilised (Dennis)', '0%'],
          ['Largest lift-off', '3.1 mm and 2.5 mm', '0.9 mm']
        ], credit: 'Quoted in Insall & Scott ch. 151, pp. 1724–1725. These are small motion studies, not proof of better long-term results.' }
      ],
      refs: ['insall-6e-ch151']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'gapgrid', quick: true },
        { t: 'ifthen', title: 'Cut or release?', items: [
          { if: 'Tight or loose in one position, both sides equal', then: 'Change the bone or the implant', why: 'Use the grid.' },
          { if: 'One side tight in extension', then: 'Release that side' },
          { if: 'One side tight only in flexion', then: 'Check femoral rotation first', why: 'If rotation is right and it is still tight, release the structure that opens flexion.' },
          { if: 'One side loose', then: 'Release the tight side to match', why: 'Then use a thicker insert. If the ligament has failed, tighten it or use a constrained implant.' }
        ], credit: 'Campbell ch. 7, pp. 442–447; Scott ch. 2–4.' },
        RELEASE_LADDER,
        { t: 'ifthen', title: 'PCL-retaining knee: read the PCL', items: [
          { if: 'The tray lifts off at the front in flexion', then: 'PCL too tight: recess it', why: 'Lift it off the tibia 1 to 2 mm at a time, and test after each step.' },
          { if: 'Still tight', then: 'Check the slope, then downsize the femur' },
          { if: 'The trial pulls out at 90 degrees', then: 'Flexion too loose: use the grid' },
          { if: 'More than 75% of the PCL is released', then: 'Deep-dish or posterior-stabilised insert' }
        ], credit: 'Campbell ch. 7, Technique 7.9, pp. 448–449; Scott ch. 2.' }
      ],
      refs: ['campbell-2021-ch7', 'insall-6e-ch150', 'scott-tka-3e-ch2', 'scott-tka-3e-ch3', 'scott-tka-3e-ch4']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'p', text: 'One reliable workflow is extension first, then flexion.' },
        { t: 'steps', items: [
          { title: 'Distal femur and tibia', text: 'Make both cuts, close to the thickness of the implant. Measure the pieces with a caliper.' },
          { title: 'Osteophytes', text: 'Remove them all, including those at the back. A thin first cut of the posterior condyles gives access.' },
          { title: 'Extension gap', text: 'Insert a spacer block. Release the tight side in order until the gap is a rectangle and the limb is straight.' },
          { title: 'Flexion gap', text: 'Bend to 90 degrees and tension both sides. Set the femoral block parallel to the tibial cut.' },
          { title: 'Match', text: 'Use the same spacer block in flexion. If it does not fit, adjust the block before you cut.' },
          { title: 'Finish and trial', text: 'Make the remaining cuts, and test again in both positions.' }
        ] },
        { t: 'figure', src: 'figures/insall-150-82-varus-release.webp', caption: 'Varus release. E, complete release of the deep and superficial MCL and the semimembranosus. F, the MCL and pes anserinus are lifted off the bone as one sleeve.', credit: INSALL('150.82', '1703') },
        { t: 'figure', src: 'figures/campbell-7-49-pie-crusting.webp', caption: 'Pie-crusting in a valgus knee. A, the extension gap is a trapezoid. B, after the posterolateral capsule is released and the iliotibial band is pie-crusted, it is a rectangle. C, the small stab cuts.', credit: CAMPBELL('7.49', '447') },
        { t: 'warn', text: 'At the posterolateral corner, the peroneal nerve is within 1.5 cm of your blade. Keep the knee bent when you pie-crust there: the nerve moves away.' }
      ],
      detailed: [
        { t: 'figure', src: 'figures/scott-3-6-shift-and-resect.webp', caption: 'Shift and resect. A, a smaller tray is moved laterally. B, the uncovered medial tibia is removed, which relaxes the medial side without cutting the MCL.', credit: SCOTT('3.6').replace(/\.$/, '') + ' (from Dixon MC et al., J Arthroplasty 2004;19:19–22).' },
        { t: 'figure', src: 'figures/campbell-7-48-pcl-medial-tether.webp', caption: 'The PCL is a medial structure. In a varus knee it can hold the medial gap tight, mostly in flexion, after the other structures are released.', credit: CAMPBELL('7.48', '446') },
        { t: 'figure', src: 'figures/campbell-7-51-pcl-recession.webp', caption: 'PCL recession: the ligament is lifted off the top and back of the tibia a little at a time.', credit: CAMPBELL('7.51', '449') },
        { t: 'figure', src: 'figures/campbell-7-52-tight-flexion-liftoff.webp', caption: 'Lift-off of the trial insert in flexion. The flexion gap is tight.', credit: CAMPBELL('7.52', '449') },
        { t: 'figure', src: 'figures/campbell-7-50-mcl-advancement.webp', caption: 'MCL advancement for a stretched medial side. The femoral origin is moved proximally and fixed with a screw and washer.', credit: CAMPBELL('7.50', '447') },
        { t: 'figure', src: 'figures/insall-150-108-extension-gap-too-large.webp', caption: 'When only the extension gap is too large, no bone cut can fix it. The distal femur must be built up.', credit: INSALL('150.108', '1719') },
        { t: 'why', text: 'Why do some surgeons still remove the PCL in a severe flexion contracture? Because it is in the way. With the PCL gone, the posterior capsule is easier to reach and release, and it is the capsule release that lets the knee straighten. A posterior-stabilised implant then does the work of the PCL (Scott ch. 6; Insall & Scott ch. 150, p. 1710).' },
        { t: 'link', to: '/topic/tka-deformity-correction', label: 'Varus, valgus and flexion contracture', sub: 'Each deformity in detail, with Scott’s table for distal femoral depth' },
        { t: 'list', items: [
          'Hyperextending knee (recurvatum): look for a neuromuscular cause first. Take 2 to 3 mm less distal femur, and choose the smaller femoral size with anterior referencing (Campbell).',
          'With the PCL removed, a varus knee needs less medial release. Do not strip the whole sleeve by habit (Campbell).',
          'Valgus knee, extension: Scott divides the lateral retinaculum and iliotibial band in an inverted cross, below the lateral superior genicular vessels.'
        ] }
      ],
      refs: ['insall-6e-ch151', 'insall-6e-ch150', 'campbell-2021-ch7', 'scott-tka-3e-ch3', 'scott-tka-3e-ch4', 'scott-tka-3e-ch6']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Examine the foot in recovery, and again over the next 24 to 48 hours. A peroneal palsy can appear late.',
          'If ankle or toe extension is weak: loosen the dressing and bend the knee to 50 to 70 degrees. This takes the stretch off the nerve (Scott).',
          'A little lateral looseness after a big varus correction can be accepted if the limb is no longer in varus and the lateral side does not gap open at rest (Scott).'
        ] },
        { t: 'warn', text: 'New foot drop after a valgus correction: bend the knee and loosen the dressing at once. Do not wait for the morning round.' }
      ],
      refs: ['scott-tka-3e-ch3', 'scott-tka-3e-ch4', 'campbell-2021-ch7']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'ifthen', title: 'Balance changes the rehabilitation', items: [
          { if: 'Flexion contracture corrected', then: 'Protect full extension', why: 'A knee immobiliser at night is an option. Scott sometimes uses a dynamic splint if more than 15 degrees remains.' },
          { if: 'Lateral side left loose in flexion', then: 'Go slower with bending', why: 'Give the soft tissues time to stick down (Insall).' },
          { if: 'Severe valgus and flexion contracture corrected', then: 'Straighten gradually', why: 'Some surgeons rest the knee slightly bent at first to spare the peroneal nerve (Campbell).' }
        ], credit: 'Scott ch. 2; Insall & Scott ch. 150, p. 1717; Campbell ch. 7, p. 446.' },
        { t: 'link', to: '/topic/tka-patella-final-checks', label: 'Rehabilitation after TKA, week by week', sub: 'In Patella and Final Checks' }
      ],
      refs: ['scott-tka-3e-ch2', 'insall-6e-ch150', 'campbell-2021-ch7']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', caption: 'What the patient feels, and which gap to suspect', head: ['Complaint', 'Suspect', 'Typical cause'], rows: [
          ['Cannot straighten the knee', 'Tight extension gap', 'Posterior osteophytes left behind, too little distal femur removed'],
          ['Cannot bend the knee', 'Tight flexion gap', 'Tight PCL, femur too large, too little slope'],
          ['Unstable on stairs or standing up', 'Loose in flexion or mid-flexion', 'Femur too small, joint line raised'],
          ['Knee gives way sideways', 'Loose on one side', 'Over-release or MCL injury'],
          ['Hyperextends', 'Loose extension gap', 'Too much distal femur removed, or weak quadriceps'],
          ['Foot drop', 'Peroneal nerve stretch', 'Correction of severe valgus with flexion contracture']
        ], credit: 'Campbell ch. 7, pp. 442–449; Insall & Scott ch. 150, pp. 1668 and 1717–1719.' },
        { t: 'pearl', text: 'Mid-flexion instability: the knee is stable when straight because the tight back of the knee holds it, but it wobbles after a few degrees of bending. Common causes are a tight posterior capsule left uncorrected, or too much distal femur removed for a flexion contracture.' }
      ],
      refs: ['campbell-2021-ch7', 'insall-6e-ch150']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'The AAOS 2022 statements we read do not compare gap balancing with measured resection.' },
        { t: 'rec', org: 'AAOS 2022', strength: 'Strong', text: 'Cruciate-retaining and posterior-stabilised designs give similar outcomes. Either is acceptable.', ref: 'aaos-knee-surgical-2022' },
        { t: 'rec', org: 'AAOS 2022', strength: 'Strong', text: 'Kinematic and mechanical alignment show no difference in function or complications.', ref: 'aaos-knee-surgical-2022' }
      ],
      refs: ['aaos-knee-surgical-2022']
    },
    { kind: 'references', quick: [], refs: ['campbell-2021-ch7', 'insall-6e-ch150', 'insall-6e-ch151', 'scott-tka-3e-ch2', 'scott-tka-3e-ch3', 'scott-tka-3e-ch4', 'scott-tka-3e-ch6', 'aaos-knee-surgical-2022'] }
  ]
};
