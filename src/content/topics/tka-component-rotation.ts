import type { Topic } from '../types';
import { CAMPBELL_FIG as CAMPBELL, INSALL_FIG as INSALL, SCOTT_FIG as SCOTT } from '../courtesy';

export const tkaComponentRotation: Topic = {
  id: 'tka-component-rotation',
  title: 'Femoral Rotation and Tibial Position',
  area: 'cold',
  category: 'knee-arthroplasty',
  region: 'Knee',
  crumb: 'Knee Arthroplasty / Primary TKR: surgical principles',
  summary: 'Four ways to set femoral rotation, when each one misleads, and where to point the tibial tray',
  aliases: ['TKA', 'TKR', 'femoral component rotation', 'tibial component rotation', 'malrotation', 'Whiteside line', 'AP axis', 'transepicondylar axis', 'TEA', 'posterior condylar axis', 'PCA', 'external rotation', 'tibial tubercle', 'Berger', 'flexion gap'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'The reasons behind the “i” buttons (src/content/why.ts) are partly our own explanations from anatomy and mechanics. Where a reason names a book, it comes from that book.',
    'WEPT is our own memory aid. The four methods behind it are the ones Scott lists.',
    'Insall’s rule is never to rotate the femur internally from the posterior condyles. Scott describes rare exceptions. Both are shown; confirm what your unit teaches.',
    'Tibial rotation: Campbell and Insall use the medial third of the tubercle. Scott prefers to match the femur in extension for fixed bearings.',
    'The malrotation figures (Berger, Barrack) are quoted from Insall & Scott, chapter 145. The original papers were not opened.'
  ],
  updated: '2026-12-22',
  badges: ['Insall & Scott', 'Campbell', 'Scott'],
  quickCard: {
    basis: 'Insall & Scott 6th ed. ch. 145, 150, 151 · Campbell ch. 7 · Scott ch. 2–4',
    look: [
      'Valgus knee: the small lateral condyle makes the posterior condylar line unreliable.',
      'Severe varus knee: a large medial condyle often needs more than 3 degrees of external rotation.'
    ],
    act: [
      'Mark two landmarks, then confirm with the tensioned flexion gap. It must be a rectangle.',
      'Expose the whole lateral tibial plateau before you place the tray.',
      'Point the centre of the tray at the medial third of the tibial tubercle.'
    ],
    flags: [
      'Femur and tibia both internally rotated: the errors add up, and the patella tilts, subluxes or dislocates.',
      'A varus tibial cut turns the femur inward if you set rotation by the gap.'
    ],
    numbers: [
      'Femur: about 3 degrees external to the posterior condyles, at 90 degrees to the AP line, parallel to the epicondylar axis.',
      'Combined internal rotation of 7 to 17 degrees: patellar dislocation in Berger’s series.'
    ]
  },
  keyPoints: [
    'Femoral rotation decides the shape of the flexion gap. It also decides where the patella runs.',
    'No single landmark is safe in every knee. Use at least two, and check them with ligament tension.',
    'External rotation of the femur opens the medial flexion gap. Internal rotation closes it.',
    'Fitting the tray to the back edge of the tibia usually turns it inward. If in doubt, err towards external rotation of the tray (Insall).',
    'Internal rotation of the tray is described as the leading cause of patellar instability.'
  ],
  refs: ['insall-6e-ch150', 'insall-6e-ch145', 'insall-6e-ch151', 'campbell-2021-ch7', 'scott-tka-3e-ch2', 'aaos-knee-surgical-2022'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'p', text: 'The tibia normally slopes about 3 degrees into varus. You cut it square, so more bone comes off laterally. If you now cut both posterior condyles equally, the flexion gap becomes a wedge that is loose on the lateral side. Turning the femoral component outward makes it a rectangle again.' },
        { t: 'figure', quick: true, src: 'figures/insall-150-15-16-trapezoid-to-rectangle.webp', caption: 'The whole topic in one picture. Left: equal posterior cuts leave a trapezoid. Right: the block is turned outward, more medial bone is removed, and the flexion gap is a rectangle.', credit: INSALL('150.15 and 150.16', '1673') },
        { t: 'remember', items: [
          { hook: 'Outward opens medial.', text: 'External rotation of the femur opens the medial flexion gap. Internal rotation closes it.' },
          { hook: 'Rotation changes flexion, not extension.', text: 'You are turning the posterior cut. The distal cut, and so the extension gap, does not change.' },
          { hook: 'In or out? Out is safer.', text: 'Internal rotation of either component pulls the patella laterally.' }
        ], credit: 'Scott ch. 2 and 3; Insall & Scott ch. 145 and 150.' }
      ],
      detailed: [
        { t: 'figure', src: 'figures/insall-150-14-lateral-laxity-solution.webp', caption: 'A, a block set parallel to the natural slope of the tibia. B, the lateral ligament is then lax in flexion. C, the solution is to turn the block outward, parallel to the tibial cut.', credit: INSALL('150.14', '1672') },
        { t: 'why', text: 'The patella runs in the trochlea of the femoral component and is pulled by the tibial tubercle. Rotate either one inward and the Q angle grows, so the patella is pulled laterally.' },
        { t: 'figure', src: 'figures/insall-145-23-malrotation-q-angle.webp', caption: 'Internal rotation of the tibial (A) or femoral (B) component increases the Q angle. Internal rotation of both (C) adds up.', credit: INSALL('145.23', '1604') }
      ],
      refs: ['insall-6e-ch150', 'insall-6e-ch145']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'p', text: 'Before surgery, ask which landmark will be unreliable in this knee.' },
        { t: 'list', items: [
          'Valgus knee: the lateral femoral condyle is small at the back as well as at the end.',
          'Severe varus knee: the medial posterior condyle can be large, so more external rotation is often needed (Scott).',
          'Trochlear dysplasia or severe patellofemoral wear: the AP line is hard to trust.',
          'Previous high tibial osteotomy healed in valgus: the tibial joint line is abnormal.',
          'Revision knee: the epicondylar axis is usually the only natural landmark left (Campbell).'
        ] }
      ],
      refs: ['scott-tka-3e-ch3', 'scott-tka-3e-ch4', 'insall-6e-ch151', 'campbell-2021-ch7']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Skyline view before surgery: look at the depth of the trochlea and the position of the patella.',
          'After surgery, a tilted or shifted patella on the skyline view is a warning sign of malrotation.',
          'Plain X-rays are too crude to measure rotation. CT is the test of choice when malrotation is suspected.'
        ] },
        { t: 'figure', src: 'figures/insall-145-26-ct-rotation.webp', caption: 'CT of a knee replacement. Left: the femoral component is 6 degrees internally rotated from the epicondylar axis. Right: the tibial component is lined up with the medial third of the tubercle.', credit: INSALL('145.26', '1605') },
        { t: 'figure', src: 'figures/scott-5-7-internal-rotation-skyline.webp', caption: 'Skyline view of marked internal rotation of the femoral component. The patella is unstable. It was also cut unevenly and left too thick.', credit: SCOTT('5.7') }
      ],
      refs: ['insall-6e-ch145', 'scott-tka-3e-ch5']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'remember', title: 'Four methods: WEPT', items: [
          { hook: 'W: Whiteside (AP) line', text: 'Deepest part of the trochlea to the top of the notch. Cut at 90 degrees to it.' },
          { hook: 'E: Epicondylar axis', text: 'Lateral epicondyle (most prominent point) to the medial sulcus. Cut parallel to it.' },
          { hook: 'P: Posterior condyles + 3', text: 'Turn outward by about 3 degrees from the line along the back of both condyles.' },
          { hook: 'T: Tension', text: 'Knee at 90 degrees, both sides tensioned. Cut parallel to the tibial cut.' }
        ], credit: 'Methods from Scott ch. 2. The word is our own memory aid: forget rotation, and the patella wept.' },
        { t: 'table', caption: 'When each landmark misleads', head: ['Method', 'Do not trust it when', 'What happens if you do'], rows: [
          ['Whiteside line', 'Trochlear dysplasia, severe patellofemoral wear, revision', 'Often too much external rotation'],
          ['Epicondylar axis', 'You cannot feel the epicondyles clearly', 'Surgeons were within 3 degrees in only 75% of knees in one CT study'],
          ['Posterior condyles + 3', 'Valgus knee, or worn posterior condyle', 'Internal rotation'],
          ['Tension (gap)', 'Tibial cut is not square, or a collateral ligament is damaged', 'Follows the error: see the next table']
        ], credit: 'Insall & Scott ch. 150, pp. 1671–1674, and ch. 151, pp. 1724–1725; Campbell ch. 7, p. 418.' },
        { t: 'figure', quick: true, src: 'figures/insall-150-17-rotation-references.webp', caption: 'All the reference lines. A, epicondylar axis. B, Whiteside line. C, tibial shaft axis. D, posterior condylar angle. E, the epicondylar axis is at 90 degrees to the Whiteside line and the tibial shaft. F, a worn condyle tricks you into internal rotation.', credit: INSALL('150.17', '1673') }
      ],
      detailed: [
        { t: 'table', caption: 'How precise is each method?', head: ['Method', 'Knees more than 5 degrees off the true epicondylar axis on CT'], rows: [
          ['Gap balancing', '20%'], ['Epicondylar axis by touch', '52%'], ['AP axis', '60%'], ['Posterior condylar axis', '72%']
        ], credit: 'Yau et al., quoted in Insall & Scott ch. 151, p. 1725. One in vivo study, in a chapter written by surgeons who prefer gap balancing.' },
        { t: 'p', text: 'The natural twist between the posterior condyles and the epicondylar axis also varies, from 1 degree internal to 7 degrees external in one series. A fixed 3 degrees is an average, not a rule.' }
      ],
      refs: ['insall-6e-ch150', 'insall-6e-ch151', 'scott-tka-3e-ch2', 'campbell-2021-ch7']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'ifthen', title: 'Which landmark today?', items: [
          { if: 'Ordinary varus knee', then: 'Posterior condyles + 3, checked by the AP line and the gap' },
          { if: 'Valgus knee', then: 'AP line or epicondylar axis', why: 'The posterior condylar line would turn the femur inward.' },
          { if: 'Severe varus, gap still tight medially', then: 'Add external rotation', why: 'Raise the medial pin until the block is parallel to the tibial cut. Balance extension first (Scott).' },
          { if: 'Trochlea is flat or destroyed', then: 'Epicondylar axis and the gap' },
          { if: 'Revision', then: 'Epicondylar axis' },
          { if: 'The landmarks disagree', then: 'Stop and recheck the tibial cut', why: 'A tibia cut in varus or valgus is one of the listed reasons.' }
        ], credit: 'Campbell ch. 7, pp. 418 and 440; Scott ch. 2–4; Insall & Scott ch. 151, Table 151.1.' },
        { t: 'table', caption: 'Gap balancing copies your mistakes', head: ['Hidden error', 'Femur ends up'], rows: [
          ['Tibia cut in varus', 'Internally rotated'],
          ['Tibia cut in valgus', 'Too much external rotation'],
          ['Superficial MCL not working', 'Internally rotated'],
          ['LCL and popliteus not working', 'Too much external rotation']
        ], credit: 'Insall & Scott ch. 151, pp. 1722–1724.' },
        { t: 'figure', quick: true, src: 'figures/insall-150-57-tibial-rotation.webp', caption: 'Where to point the tray. A, aim slightly medial to the tubercle. B, matching a symmetrical tray to the back edge of the tibia usually turns it inward.', credit: INSALL('150.57', '1692') },
        { t: 'warn', text: 'A small medial exposure hides the lateral plateau, and the tray slides into internal rotation. If you cannot see the whole lateral plateau, extend the exposure.' }
      ],
      detailed: [
        { t: 'table', caption: 'Three ways to set the tray', head: ['Method', 'How', 'Weak point'], rows: [
          ['Medial third of the tubercle', 'Centre of the tray to the junction of the medial third and the lateral two thirds', 'Ignores where the femur points'],
          ['Self-seating', 'Femur in, stemless tibial trial, bring the knee to full extension, mark where the tray settles', 'Copies a malrotated femur. Do not compress the joint during the test'],
          ['Best bony cover', 'Match the tray to the cut surface', 'Usually leaves the tray internally rotated']
        ], credit: 'Campbell ch. 7, p. 418; Scott ch. 2; Insall & Scott ch. 145, p. 1604, and ch. 150, p. 1692.' },
        { t: 'pearl', text: 'Do both: self-seat the tray, then check it against the medial third of the tubercle. If the two disagree, look at the femoral rotation again.' }
      ],
      refs: ['campbell-2021-ch7', 'scott-tka-3e-ch2', 'insall-6e-ch151', 'insall-6e-ch150', 'insall-6e-ch145']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'steps', items: [
          { title: 'Draw the AP line', text: 'From the bottom of the trochlea to the top of the notch.' },
          { title: 'Mark both epicondyles', text: 'Lateral: the most prominent point. Medial: the sulcus between the deep and superficial MCL.' },
          { title: 'Pin the sizing guide', text: 'Most guides sit on the posterior condyles and build in 3 degrees of external rotation.' },
          { title: 'Tension the flexion gap', text: 'Knee at 90 degrees, a spreader on each side. A little more tension laterally makes up for the pull of a laterally displaced patella.' },
          { title: 'Compare', text: 'The block should be parallel to the tibial cut, parallel to the epicondylar axis and at 90 degrees to the AP line.' },
          { title: 'Adjust', text: 'For more external rotation, raise the medial pinhole and keep the lateral one (Scott).' },
          { title: 'Expose the lateral tibia and place the tray', text: 'Centre it on the medial third of the tubercle. No overhang.' },
          { title: 'Move the knee with the trials in', text: 'Patella in its groove. Bring the knee to full extension and see where the tray settles.' },
          { title: 'Mark the tibia', text: 'Mark the tray position on the bone. A tray on a central stem can spin inward while you cement it.' }
        ] },
        { t: 'figure', src: 'figures/insall-145-24-rotation-axes.webp', caption: 'The femoral reference lines at 90 degrees. WL, Whiteside line. TEA, transepicondylar axis. PCA, posterior condylar axis, about 3 degrees off.', credit: INSALL('145.24', '1604', '(Adapted from Krackow KA.)') },
        { t: 'figure', src: 'figures/campbell-7-42-hypoplastic-lateral-condyle.webp', caption: 'The valgus knee trap. The lateral condyle is small, so the posterior condylar line would leave the component internally rotated.', credit: CAMPBELL('7.42', '440') },
        { t: 'figure', src: 'figures/campbell-7-43-tensioned-flexion-gap.webp', caption: 'Setting rotation by tension. Both collateral ligaments are equally tight, and the guide is parallel to the tibial cut.', credit: CAMPBELL('7.43', '441') }
      ],
      detailed: [
        { t: 'figure', src: 'figures/scott-3-10-hyperplastic-medial-condyle.webp', caption: 'Severe varus knee. A, 3 degrees (yellow line) is not enough for a rectangular gap (black line). B, the medial pinhole has been raised.', credit: SCOTT('3.10') },
        { t: 'figure', src: 'figures/scott-2-38-tibial-rotation-extension.webp', caption: 'Setting tibial rotation with the knee in full extension, so that the tray matches the femur.', credit: SCOTT('2.38') },
        { t: 'list', items: [
          'With a tensioned gap, Scott finds that well over 90% of knees end at about 5 degrees of external rotation.',
          'Severe valgus with a small lateral condyle may need 7 to 8 degrees (Scott).',
          'Every 4 degrees of femoral rotation moves the trochlear groove by about 2 mm (Scott).',
          'Insall: never rotate the femur internally from the posterior condyles. Scott accepts it in two rare situations: a lax anterior MCL, or a tibial osteotomy that healed in too much valgus.'
        ] }
      ],
      refs: ['insall-6e-ch150', 'insall-6e-ch151', 'campbell-2021-ch7', 'scott-tka-3e-ch2', 'scott-tka-3e-ch3']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'p', text: 'Check rotation before you close. After that, it can only be corrected by revision.' },
        { t: 'list', items: [
          'The patella tracks with no thumb on it.',
          'The knee opens equally on both sides at 90 degrees.',
          'The tray matches the mark you made on the tibia.',
          'First X-rays: include a skyline view and look for tilt.'
        ] },
        { t: 'pearl', text: 'Good tracking with the trials but bad tracking after cementing usually means that a component has moved, most often the tray turning inward (Insall). Marking the tray position prevents this.' }
      ],
      refs: ['insall-6e-ch150', 'scott-tka-3e-ch2']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'Rehabilitation is the same as after any knee replacement. Rotation matters when progress is poor: pain at the front of the knee, stiffness or a patella that slips should make you think of malrotation before you blame the patient.' },
        { t: 'link', to: '/topic/tka-patella-final-checks', label: 'Rehabilitation after TKA, week by week', sub: 'In Patella and Final Checks' }
      ],
      refs: ['insall-6e-ch145', 'scott-tka-3e-ch2']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', caption: 'Combined internal rotation (femur + tibia) and the patella', head: ['Total', 'What was found'], rows: [
          ['1 to 4 degrees', 'Lateral tracking and tilt'],
          ['3 to 8 degrees', 'Subluxation'],
          ['7 to 17 degrees', 'Dislocation']
        ], credit: 'Berger et al., 30 knees with patellar tracking problems, quoted in Insall & Scott ch. 145, p. 1604.' },
        { t: 'table', caption: 'From the error to the problem', head: ['Error', 'In flexion', 'At the patella'], rows: [
          ['Femur internally rotated', 'Tight medially, loose laterally', 'Lateral tilt or subluxation'],
          ['Femur too externally rotated', 'Loose medially', 'No lateral pull'],
          ['Tray internally rotated', 'Mismatch between femur and tray', 'Tubercle moves laterally: tilt, pain, instability'],
          ['Tray does not match the femur', 'Twisting load on the insert, more wear', 'Variable']
        ], credit: 'Campbell ch. 7, pp. 418 and 450; Scott ch. 2; Insall & Scott ch. 145.' },
        { t: 'warn', text: 'Do not treat a malrotated knee with a lateral release alone. Look for the rotation error first.' }
      ],
      detailed: [
        { t: 'p', text: 'In patients with front-of-knee pain after knee replacement, the tibial component was on average 6.2 degrees internally rotated. In patients without pain it was 0.4 degrees (Barrack et al., quoted in Insall & Scott).' },
        { t: 'figure', src: 'figures/insall-145-22-femoral-internal-rotation.webp', caption: 'Internal rotation of the femoral component pulls the patella laterally. It also puts the lower leg into valgus when the knee bends.', credit: INSALL('145.22', '1603') }
      ],
      refs: ['insall-6e-ch145', 'campbell-2021-ch7', 'scott-tka-3e-ch2']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'The AAOS 2022 statements we read do not choose a rotation landmark. They do cover the tools used to set it.' },
        { t: 'rec', org: 'AAOS 2022', strength: 'Moderate', text: 'Navigation and conventional technique give the same outcomes, function and pain.', ref: 'aaos-knee-surgical-2022' },
        { t: 'rec', org: 'AAOS 2022', strength: 'Strong', text: 'Do not use patient-specific guides or cutting blocks. They do not improve pain, function, operating time, blood loss or complications.', ref: 'aaos-knee-surgical-2022' }
      ],
      refs: ['aaos-knee-surgical-2022']
    },
    { kind: 'references', quick: [], refs: ['insall-6e-ch150', 'insall-6e-ch145', 'insall-6e-ch151', 'campbell-2021-ch7', 'scott-tka-3e-ch2', 'scott-tka-3e-ch3', 'scott-tka-3e-ch4', 'scott-tka-3e-ch5', 'aaos-knee-surgical-2022'] }
  ]
};
