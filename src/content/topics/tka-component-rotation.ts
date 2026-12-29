import type { Topic } from '../types';
import { CAMPBELL_FIG as CAMPBELL, INSALL_FIG as INSALL, SCOTT_FIG as SCOTT } from '../courtesy';

export const tkaComponentRotation: Topic = {
  id: 'tka-component-rotation',
  title: 'Femoral Rotation and Tibial Position',
  area: 'cold',
  category: 'knee-arthroplasty',
  region: 'Knee',
  crumb: 'Knee Arthroplasty / Primary TKR: surgical principles',
  summary: 'Four ways to set femoral rotation, then the tibial tray: cut, guide, size, direction and checks',
  aliases: ['condyle', 'posterior condyle line', 'which line for rotation', 'measured resection vs gap balancing', 'four methods femoral rotation', 'post cut ant cut referencing', 'TKA', 'TKR', 'femoral component rotation', 'tibial component rotation', 'malrotation', 'Whiteside line', 'AP axis', 'transepicondylar axis', 'TEA', 'posterior condylar axis', 'PCA', 'external rotation', 'tibial tubercle', 'Berger', 'flexion gap', 'posterior condylar angle', 'Akagi line', 'internal rotation femoral component', 'tibial tubercle rotation', '3 degrees external rotation', 'tray rotation', 'CT rotation TKR'],
  format: 'guide',
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'The reasons behind the “i” buttons (src/content/why.ts) are partly our own explanations from anatomy and mechanics. Where a reason names a book, it comes from that book.',
    'WEPT is our own memory aid. The four methods behind it are the ones Scott lists.',
    'Insall’s rule is never to rotate the femur internally from the posterior condyles. Scott describes rare exceptions. Both are shown.',
    'Tibial rotation: Campbell and Insall use the medial third of the tubercle. Scott prefers to match the femur in extension for fixed bearings.',
    'Ankle centre is medial to the midpoint of the malleoli by 2 mm (Campbell), 3 mm (Scott) or 5 to 10 mm (Insall). The books differ, so the figures are shown by author.',
    'Slope: Scott about 5 degrees, Insall 3 to 5, Campbell depends on the system. Our rule is to follow your system.',
    'Akagi line is defined from Takagi et al. 2018 (open access, PMC6301685), because Insall ch. 156 names it without a definition.',
    'The four-question frame, the checklist order and the “How do I know the tray is right” table are our own summaries of the sources.',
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
      'Point the centre of the tray at the medial third of the tibial tubercle.',
      'Cut the tibia 9 to 10 mm from the less worn side, square to the shaft. Size the tray to cover the bone with no overhang; between two sizes, take the smaller.'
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
  refs: ['insall-6e-ch150', 'insall-6e-ch145', 'insall-6e-ch151', 'insall-6e-ch156', 'takagi-2018-akagi', 'campbell-2021-ch7', 'scott-tka-3e-ch2'],
  sections: [
    {
      kind: 'guide', id: 'why-outward', title: 'Why the femur turns outward',
      quick: [
        { t: 'p', text: 'The tibia normally slopes about 3 degrees into varus. You cut it square, so more bone comes off laterally. If you now cut both posterior condyles equally, the flexion gap becomes a wedge that is loose on the lateral side. Turning the femoral component outward makes it a rectangle again.' },
        { t: 'figure', quick: true, src: 'figures/insall-150-15-16-trapezoid-to-rectangle.webp', caption: 'The whole topic in one picture. Left: equal posterior cuts leave a trapezoid. Right: the block is turned outward, more medial bone is removed, and the flexion gap is a rectangle.', credit: INSALL('150.15 and 150.16', '1673') },
        { t: 'remember', items: [
          { hook: 'Outward opens medial.', text: 'External rotation of the femur opens the medial flexion gap. Internal rotation closes it.' },
          { hook: 'Rotation changes flexion, not extension.', text: 'You are turning the posterior cut. The distal cut, and so the extension gap, does not change.' },
          { hook: 'In or out? Out is safer.', text: 'Internal rotation of either component pulls the patella laterally.' }
        ], credit: 'Scott ch. 2 and 3; Insall & Scott ch. 145 and 150.' },
        { t: 'why', text: 'The patella runs in the trochlea of the femoral component and is pulled by the tibial tubercle. Rotate either one inward and the Q angle grows, so the patella is pulled laterally.' },
        { t: 'figure', src: 'figures/insall-145-23-malrotation-q-angle.webp', caption: 'Internal rotation of the tibial (A) or femoral (B) component increases the Q angle. Internal rotation of both (C) adds up.', credit: INSALL('145.23', '1604') }
      ]
    },
    {
      kind: 'guide', id: 'landmarks', title: 'Four landmarks, and when each misleads',
      quick: [
        { t: 'remember', title: 'Four methods: WEPT', items: [
          { hook: 'W: Whiteside (AP) line', text: 'Deepest part of the trochlea to the top of the notch. Cut at 90 degrees to it.' },
          { hook: 'E: Epicondylar axis', text: 'Lateral epicondyle (most prominent point) to the medial sulcus. Cut parallel to it.' },
          { hook: 'P: Posterior condyles + 3', text: 'Turn outward by about 3 degrees from the line along the back of both condyles.' },
          { hook: 'T: Tension', text: 'Knee at 90 degrees, both sides tensioned. Cut parallel to the tibial cut.' }
        ], credit: 'Methods from Scott ch. 2. The word is our own memory aid: forget rotation, and the patella wept.' },
        { t: 'figure', quick: true, src: 'figures/insall-150-17-rotation-references.webp', caption: 'All the reference lines. A, epicondylar axis. B, Whiteside line. C, tibial shaft axis. D, posterior condylar angle. E, the epicondylar axis is at 90 degrees to the Whiteside line and the tibial shaft. F, a worn condyle tricks you into internal rotation.', credit: INSALL('150.17', '1673') },
        { t: 'table', caption: 'When each landmark misleads', head: ['Method', 'Do not trust it when', 'What happens if you do'], rows: [
          ['Whiteside line', 'Trochlear dysplasia, severe patellofemoral wear, revision', 'Often too much external rotation'],
          ['Epicondylar axis', 'You cannot feel the epicondyles clearly', 'Surgeons were within 3 degrees in only 75% of knees in one CT study'],
          ['Posterior condyles + 3', 'Valgus knee, or worn posterior condyle', 'Internal rotation'],
          ['Tension (gap)', 'Tibial cut is not square, or a collateral ligament is damaged', 'Follows the error: see the next table']
        ], credit: 'Insall & Scott ch. 150, pp. 1671–1674, and ch. 151, pp. 1724–1725; Campbell ch. 7, p. 418.' },
        { t: 'table', caption: 'How precise is each method?', head: ['Method', 'Knees more than 5 degrees off the true epicondylar axis on CT'], rows: [
          ['Gap balancing', '20%'], ['Epicondylar axis by touch', '52%'], ['AP axis', '60%'], ['Posterior condylar axis', '72%']
        ], credit: 'Yau et al., quoted in Insall & Scott ch. 151, p. 1725. One in vivo study, in a chapter written by surgeons who prefer gap balancing.' },
        { t: 'p', text: 'The natural twist between the posterior condyles and the epicondylar axis also varies, from 1 degree internal to 7 degrees external in one series. A fixed 3 degrees is an average, not a rule.' }
      ]
    },
    {
      kind: 'guide', id: 'which-one', title: 'Which landmark today?',
      quick: [
        { t: 'ifthen', title: 'Which landmark today?', items: [
          { if: 'Ordinary varus knee', then: 'Posterior condyles + 3, checked by the AP line and the gap' },
          { if: 'Valgus knee', then: 'AP line or epicondylar axis', why: 'The posterior condylar line would turn the femur inward.' },
          { if: 'Severe varus, gap still tight medially', then: 'Add external rotation', why: 'Raise the medial pin until the block is parallel to the tibial cut. Balance extension first (Scott).' },
          { if: 'Trochlea is flat or destroyed', then: 'Epicondylar axis and the gap' },
          { if: 'Revision', then: 'Epicondylar axis' },
          { if: 'The landmarks disagree', then: 'Stop and recheck the tibial cut', why: 'A tibia cut in varus or valgus is one of the listed reasons.' }
        ], credit: 'Campbell ch. 7, pp. 418 and 440; Scott ch. 2–4; Insall & Scott ch. 151, Table 151.1.' },
        { t: 'figure', src: 'figures/campbell-7-42-hypoplastic-lateral-condyle.webp', caption: 'The valgus knee trap. The lateral condyle is small, so the posterior condylar line would leave the component internally rotated.', credit: CAMPBELL('7.42', '440') },
        { t: 'figure', src: 'figures/scott-3-10-hyperplastic-medial-condyle.webp', caption: 'Severe varus knee. A, 3 degrees (yellow line) is not enough for a rectangular gap (black line). B, the medial pinhole has been raised.', credit: SCOTT('3.10') },
        { t: 'table', caption: 'Gap balancing copies your mistakes', head: ['Hidden error', 'Femur ends up'], rows: [
          ['Tibia cut in varus', 'Internally rotated'],
          ['Tibia cut in valgus', 'Too much external rotation'],
          ['Superficial MCL not working', 'Internally rotated'],
          ['LCL and popliteus not working', 'Too much external rotation']
        ], credit: 'Insall & Scott ch. 151, pp. 1722–1724.' }
      ]
    },
    {
      kind: 'guide', id: 'steps', title: 'Set the rotation, step by step',
      quick: [
        { t: 'steps', items: [
          { title: 'Draw the AP line', text: 'From the bottom of the trochlea to the top of the notch.' },
          { title: 'Mark both epicondyles', text: 'Lateral: the most prominent point. Medial: the sulcus between the deep and superficial MCL.' },
          { title: 'Pin the sizing guide', text: 'Most guides sit on the posterior condyles and build in 3 degrees of external rotation.' },
          { title: 'Read the size', text: 'From the back: keeps the joint line in flexion (Scott’s way). At half a size or more he goes up, below that he goes down. Too wide at the sides, or a stiff knee: the smaller one.' },
          { title: 'Tension the flexion gap', text: 'Knee at 90 degrees, a spreader on each side. A little more tension laterally makes up for the pull of a laterally displaced patella.' },
          { title: 'Compare', text: 'The block should be parallel to the tibial cut, parallel to the epicondylar axis and at 90 degrees to the AP line.' },
          { title: 'Adjust', text: 'For more external rotation, raise the medial pinhole and keep the lateral one (Scott).' },
          { title: 'Expose the lateral tibia and place the tray', text: 'Centre it on the medial third of the tubercle. No overhang.' },
          { title: 'Move the knee with the trials in', text: 'Patella in its groove. Bring the knee to full extension and see where the tray settles.' },
          { title: 'Mark the tibia', text: 'Mark the tray position on the bone. A tray on a central stem can spin inward while you cement it.' }
        ] },
        { t: 'figure', src: 'figures/insall-145-24-rotation-axes.webp', caption: 'The femoral reference lines at 90 degrees. WL, Whiteside line. TEA, transepicondylar axis. PCA, posterior condylar axis, about 3 degrees off.', credit: INSALL('145.24', '1604', '(Adapted from Krackow KA.)') },
        { t: 'figure', src: 'figures/scott-2-16-whiteside-line.webp', caption: 'Whiteside line at surgery, drawn down the deepest part of the trochlear groove. The guide is set at 90 degrees to it.', credit: SCOTT('2.16') },
        { t: 'figure', src: 'figures/scott-2-17-transepicondylar-axis.webp', caption: 'Transepicondylar axis marked across the cut distal femur.', credit: SCOTT('2.17') },
        { t: 'figure', src: 'figures/campbell-7-43-tensioned-flexion-gap.webp', caption: 'Setting rotation by tension. Both collateral ligaments are equally tight, and the guide is parallel to the tibial cut.', credit: CAMPBELL('7.43', '441') },
        { t: 'list', items: [
          'With a tensioned gap, Scott finds that well over 90% of knees end at about 5 degrees of external rotation.',
          'Severe valgus with a small lateral condyle may need 7 to 8 degrees (Scott).',
          'Every 4 degrees of femoral rotation moves the trochlear groove by about 2 mm (Scott).',
          'Insall: never rotate the femur internally from the posterior condyles. Scott accepts it in two rare situations: a lax anterior MCL, or a tibial osteotomy that healed in too much valgus.'
        ] }
      ]
    },
    {
      kind: 'guide', id: 'tibia-first', title: 'The tibial tray: what it is and what it sits on',
      quick: [
        { t: 'p', text: 'The tibial tray (also called the baseplate or tibial component) is the metal plate that is fixed to the top of the cut tibia. The plastic (polyethylene) insert clips onto it, and the femoral component rolls on that plastic. Three things decide whether the tray works: the bone cut under it, its size, and the direction it points. All three are set in the next four parts.' },
        { t: 'remember', title: 'Tray in four questions', items: [
          { hook: 'How much bone off?', text: 'About 9 to 10 mm from the less worn side. This room is for tray plus plastic.' },
          { hook: 'Square or tilted?', text: 'Square (90 degrees) to the tibial shaft in the front view. A small backward slope in the side view, set by the system.' },
          { hook: 'How big?', text: 'Cover as much cut bone as you can, with no overhang. If between two sizes, take the smaller.' },
          { hook: 'Which way?', text: 'Centre on the medial third of the tibial tubercle, and make it agree with the femur in full extension.' }
        ], credit: 'Insall & Scott ch. 150; Scott ch. 2; Campbell ch. 7. The four-question frame is our own.' },
        { t: 'why', text: 'A varus tibial cut gives uneven load and ligament imbalance (Insall). Overhang causes pain and stiffness (Insall, Scott). A tray turned inward pulls the patella outward (Insall, Scott). So cut, size and rotation each need their own check.' }
      ]
    },
    {
      kind: 'guide', id: 'tibia-cut', title: 'Cut the tibia: depth, square, slope',
      quick: [
        { t: 'table', caption: 'Three decisions in the tibial cut', head: ['Decision', 'Usual answer', 'Why / what to watch'], rows: [
          ['Depth', 'About 9 to 10 mm below the least worn cartilage. Or about 2 mm below the most worn point.', 'The tray plus the thinnest plastic is about this thick. Depth changes both the flexion and the extension gap. Cut much deeper and you need a smaller tray, because the tibia tapers, which can mismatch the femur and force thick plastic (Insall).'],
          ['Coronal angle (front view)', 'Square to the tibial shaft', 'A varus cut loads the medial side of the tray and is linked to loosening (Ritter: tray in varus 3.3 to 4.7% loosening, straight tray 0 to 0.2%).'],
          ['Slope (side view)', 'About 3 to 5 degrees backward in most systems. 0 degrees in some.', 'Follow your system. Some build the slope into the plastic, so cut 0 degrees. Slope opens the flexion gap.']
        ], credit: 'Insall & Scott ch. 150, pp. 1685–1687; Scott ch. 2; Campbell ch. 7, p. 441; Ritter data from Insall & Scott.' },
        { t: 'figure', quick: true, src: 'figures/insall-150-46-tibial-stylus.webp', caption: 'The stylus. It hangs from the cutting block and touches the cartilage, so the block is set to take exactly the thickness you want. A, in the knee. B, set at 10 mm, measured from the less worn surface.', credit: INSALL('150.46', '1687') },
        { t: 'ifthen', title: 'Where do I measure the depth from?', items: [
          { if: 'Varus knee (medial worn)', then: 'Measure about 9 to 10 mm from the lateral plateau, or about 2 mm from the worn medial side', why: 'The lateral plateau is the unworn reference. The medial side is eroded and would give a cut that is too shallow.' },
          { if: 'Valgus knee (lateral worn)', then: 'Measure from the medial plateau', why: 'Same rule the other way: the unworn side is the reference.' },
          { if: 'Measuring from the worn side would remove more than 12 to 13 mm from the other side', then: 'Do not use the worn side. Plan an augment on the worn side', why: 'Scott: a cut that deep on the good side removes too much bone.' }
        ], credit: 'Scott ch. 2 (stylus, 0 to 2 mm from deficient side, 12 to 13 mm limit); Insall & Scott ch. 150 (9 to 10 mm); Campbell ch. 7 (8 to 10 mm from the unaffected side; 2 mm or less from the worn side).' },
        { t: 'pearl', text: 'Stylus note: it is set on the surface with the most cartilage left (Insall), and the number includes that cartilage (Scott). So the bone cut is a little less than the number if cartilage remains.' }
      ]
    },
    {
      kind: 'guide', id: 'tibia-guide', title: 'Guide the cut: extramedullary, slope, and the varus trap',
      quick: [
        { t: 'p', text: 'A cutting block must be held in the right direction before the saw touches bone. There are two ways. Intramedullary (IM) means a rod inside the tibial canal. Extramedullary (EM) means a long rod outside the leg that lines up with the ankle. Both are accurate in a normal tibia. In a bowed tibia (common in valgus knees) an IM rod hits the cortex and gives a wrong cut, so EM is preferred.' },
        { t: 'figure', quick: true, src: 'figures/insall-150-44-bowed-tibia-im-guide.webp', caption: 'Why an IM rod fails in a bowed tibia. A, the rod through the central hole hits the lateral cortex. B, the entry hole is moved medially to pass the rod, and the cut ends up in varus.', credit: INSALL('150.44', '1686') },
        { t: 'table', caption: 'How accurate is each guide?', head: ['Study', 'Result'], rows: [
          ['Neutral tibial cut with an IM guide', '83% of varus knees, but only 37% of valgus knees (Simmons; bowing seen in two thirds of valgus tibias)'],
          ['Tibial component within 2 degrees of 90', 'IM 94% vs EM 85% in one study. EM 88% vs IM 72% in another']
        ], credit: 'Insall & Scott ch. 150, p. 1687; Campbell ch. 7, p. 439. Studies disagree, so the practical rule is: EM or a long-leg film check when the tibia is bowed.' },
        { t: 'steps', items: [
          { title: 'Look at the long-leg film first', text: 'Check for tibial bow and where the canal runs. A bowed tibia means EM.' },
          { title: 'Proximal end of the EM guide', text: 'Over the centre of the tibial plateau, in line with the medial third of the tibial tubercle (Insall). In practice the guide sits a few mm medial of centre because the tubercle, patellar tendon and fat pad push it there (Scott: about 3 mm).' },
          { title: 'Distal end', text: 'Over the middle of the ankle. Use the sharp anterior crest of the tibia, which you can feel through the skin even in an obese leg, as the lower landmark. Do not use the second metatarsal: a foot deformity distorts it (Scott).' },
          { title: 'Move the ankle end medially', text: 'The true centre of the ankle is medial to the midpoint of the two malleoli: Scott 3 mm, Insall 5 to 10 mm, Campbell about 2 mm. Scott shifts the ankle clamp up to 6 mm medially to cancel the proximal and distal errors.' },
          { title: 'Check rotation of the guide', text: 'Line the guide up with the front-to-back axis of the upper tibia, not with the foot. If you line it with the ankle, the lower end slides laterally and the cut becomes varus (Insall ch. 156, Fig. 156.8).' },
          { title: 'Set the slope', text: 'Move the ankle end forward, away from the leg, to add backward slope. Scott: each 5 mm forward gives 1 to 2 degrees, more in a short leg.' },
          { title: 'Pin, check, and brace', text: 'Pin the block. Check it against the tibial shaft once more. Hold your arm against the tibia so the saw cannot slip out of hard bone, and put a retractor between the MCL and the bone.' }
        ] },
        { t: 'figure', src: 'figures/scott-2-33-em-guide-medial.webp', caption: 'An extramedullary guide on the tibia. It sits slightly medial of the true centre, as it always does.', credit: SCOTT('2.33') },
        { t: 'link', to: '/topic/tka-bone-cuts-alignment', label: 'Bone cuts: the ankle clamp picture and the other cuts', sub: 'Shifting the ankle end medially, seen on the leg' },
        { t: 'figure', src: 'figures/insall-150-45-posterior-slope-mri.webp', caption: 'MRI of a knee. The bone surface slopes back about 5 to 7 degrees, but with the menisci in place the joint surface is close to square to the shaft.', credit: INSALL('150.45', '1686') },
        { t: 'warn', text: 'Slope-cut trap (Insall): if you make a large backward slope with the guide turned outward, you cut a slope that also tilts into varus. Turned inward, it tilts into valgus. Keep the guide in the neutral position when you add slope.' },
        { t: 'ifthen', title: 'When not to add backward slope', items: [
          { if: 'Severe fixed flexion contracture', then: 'No slope. Take more bone off the front than the back', why: 'Scott: removing more anterior bone helps the knee come straight.' },
          { if: 'Tibial plateau already tilts upward (after a high tibial osteotomy or an old plateau fracture)', then: 'No slope', why: 'Adding slope on top of an upward tilt would make the cut wrong the other way (Scott, Fig. 2.35).' },
          { if: 'Posterior-stabilised design that gives little hyperextension', then: 'Use the slope your system wants or less', why: 'The post can hit the front of the femoral box in extension (Scott). Systems differ, so read your system guide.' },
          { if: 'Cruciate-retaining (CR) knee', then: 'Keep the slope close to the knee’s own', why: 'It keeps PCL tension similar to the native knee (Insall & Scott ch. 156).' }
        ], credit: 'Scott ch. 2 (posterior tibial slope); Insall & Scott ch. 150 and ch. 156, p. 1764; Campbell ch. 7, p. 441.' }
      ]
    },
    {
      kind: 'guide', id: 'tray-size', title: 'Size the tray: cover, but do not overhang',
      quick: [
        { t: 'p', text: 'After the cut, hold the sizing plate (or trial tray) on the flat bone. The aim is to cover as much of the cut surface as you can without any part of the tray sticking out past the bone. Covering the bone supports the tray. Overhang rubs on soft tissue. Under-sizing leaves the tray sitting on soft central bone.' },
        { t: 'figure', quick: true, src: 'figures/scott-2-37-tray-overhang-xray.webp', caption: 'X-ray of a tibial tray. Overhang in front of the middle of the tibia (the midcoronal plane) must be avoided: it can cause pain from the soft tissue.', credit: SCOTT('2.37') },
        { t: 'table', caption: 'Where overhang matters', head: ['Where', 'How much is acceptable', 'Why'], rows: [
          ['Front (anterior to the midcoronal plane)', 'None', 'Painful soft-tissue irritation (Scott)'],
          ['Back-lateral corner', 'A few mm are well tolerated', 'The lateral plateau is shorter front-to-back than the medial plateau, so a symmetrical tray usually overhangs here. More than a few mm may touch the popliteus tendon (Scott).'],
          ['Medial and lateral edges', 'None', 'Capsule stretching and stiffness (Insall)']
        ], credit: 'Scott ch. 2 (sizing the tibia); Insall & Scott ch. 150, p. 1688.' },
        { t: 'figure', src: 'figures/insall-150-49-symmetrical-tray-overhang.webp', caption: 'A, the cut top of the tibia. B, a symmetrical tray on it. Some overhang at the posterolateral corner (shaded) is expected, because the medial plateau is larger than the lateral.', credit: INSALL('150.49', '1689') },
        { t: 'ifthen', title: 'Between two sizes?', items: [
          { if: 'Doubt between two sizes', then: 'Take the smaller one', why: 'Scott: avoid symptomatic overhang. A small gap at the edge is better than a tray that sticks out.' },
          { if: 'Severe varus with a medial release planned', then: 'Choose a smaller tray and shift it laterally', why: 'The uncovered medial bone is trimmed off. This shortens the distance between the MCL origin and insertion, so it works as a medial release (Scott). Insall: the same for cruciate-substituting designs, with the bone that overhangs excised vertically.' },
          { if: 'You cut much deeper than 10 mm', then: 'The tray you need is smaller', why: 'The tibia gets narrower as you go down, so the cut surface is smaller (Insall).' },
          { if: 'Femur and tibia want different sizes', then: 'It is allowed. Most systems size them separately, one size up or down is normal', why: 'Scott: a two-size difference is rare, and may be from Paget disease or an old fracture.' }
        ], credit: 'Scott ch. 2 and ch. 3; Insall & Scott ch. 150, pp. 1688–1689.' },
        { t: 'figure', src: 'figures/scott-2-36-tibial-exposure.webp', caption: 'How to see the whole cut surface for sizing: a Z-retractor or bent Hohmann on the medial side, a bent Hohmann on the lateral side, and a fork retractor behind that straddles the PCL attachment.', credit: SCOTT('2.36') },
        { t: 'warn', text: 'See the whole cut surface before you choose the size, as in the picture above. A hidden lateral plateau also hides rotation errors (see the next part).' }
      ]
    },
    {
      kind: 'guide', id: 'tray', title: 'Point the tray',
      quick: [
        { t: 'p', text: 'Rotation of the tray means which way the tray points around the long axis of the tibia. It is the part most often done wrong. The tibia has no flat round top: it is wider on the medial side. If you simply fit the tray to the bone edge you copy the shape of the bone, and the tray usually ends up turned inward.' },
        { t: 'figure', quick: true, src: 'figures/insall-150-57-tibial-rotation.webp', caption: 'Where to point the tray. A, aim slightly medial to the tubercle. B, matching a symmetrical tray to the back edge of the tibia usually turns it inward.', credit: INSALL('150.57', '1692') },
        { t: 'warn', text: 'A small medial exposure hides the lateral plateau, and the tray slides into internal rotation. If you cannot see the whole lateral plateau, extend the exposure.' },
        { t: 'remember', title: 'Landmarks for the tray direction', items: [
          { hook: 'Medial third of the tubercle', text: 'The point where the medial third meets the lateral two thirds of the tibial tubercle (the bump where the patellar tendon attaches). The middle of the front edge of the tray points at it.' },
          { hook: 'Akagi line', text: 'A line from the middle of the PCL attachment to the medial edge of the patellar tendon attachment at the tubercle. In a normal knee it is at 90 degrees to the surgical epicondylar axis of the femur. You must draw it before the cut, because the PCL attachment is hard to find after the cut.' },
          { hook: 'Femur in extension', text: 'With the trial femur in and the knee in full extension, let the tray turn to where it sits with the femur. Mark that line on the bone.' },
          { hook: 'Ankle', text: 'The malleoli lie about 30 degrees outward from the correct tray direction (Insall). Use only as a rough check. The angle varies a lot between people.' }
        ], credit: 'Campbell ch. 7, p. 450; Scott ch. 2; Insall & Scott ch. 150, p. 1688, and ch. 156, p. 1764; Akagi line as defined in Takagi et al., PLoS ONE 2018 (PMC6301685).' },
        { t: 'table', caption: 'Four ways to set the tray, and the weak point of each', head: ['Method', 'How', 'Weak point'], rows: [
          ['Medial third of the tubercle', 'Centre of the tray to the junction of the medial third and the lateral two thirds', 'Ignores where the femur points. Most used.'],
          ['Akagi line', 'Draw it before the cut. Tray points along it', 'Harder to find after the cut. Needs the PCL attachment.'],
          ['Self-seating', 'Femur in, stemless tibial trial, bring the knee to full extension, mark where the tray settles', 'Copies a malrotated femur. Do not compress the joint during the test'],
          ['Best bony cover', 'Match the tray to the cut surface', 'Usually leaves the tray internally rotated']
        ], credit: 'Campbell ch. 7, p. 450 and Scott ch. 2: methods and weak points. Akagi line: Insall & Scott ch. 156, p. 1764; Takagi et al., PLoS ONE 2018.' },
        { t: 'pearl', text: 'Do both: self-seat the tray, then check it against the medial third of the tubercle. If the two disagree, look at the femoral rotation again.' },
        { t: 'figure', src: 'figures/scott-2-38-tibial-rotation-extension.webp', caption: 'Setting tibial rotation with the knee in full extension, so that the tray matches the femur.', credit: SCOTT('2.38') },
        { t: 'p', text: 'Fixed-bearing knees (the plastic is locked to the tray) need the tray and femur to agree, because any twist between them goes into the plastic and the cement. A rotating-platform knee lets the plastic turn, so it forgives a mismatch (Scott).' },
        { t: 'warn', text: 'Too much external rotation is also wrong: it can cause patellar maltracking and, in a posterior-stabilised design, notch-cam impingement (Insall). Rotation errors go both ways, but internal rotation is the common one.' }
      ]
    },
    {
      kind: 'guide', id: 'tray-order', title: 'Tray from start to finish, and how to check',
      quick: [
        { t: 'steps', items: [
          { title: 'Plan on the long-leg film', text: 'Tibial bow, canal, planned depth, and the size you expect.' },
          { title: 'Mark the tray line first', text: 'Draw the Akagi line before the cut, because the PCL attachment is hard to find after it. The tubercle mark stays, but marking it early is easy.' },
          { title: 'Place the guide', text: 'EM guide: proximal centre, ankle shifted medially, rotation matched to the upper tibia.' },
          { title: 'Set depth and slope', text: 'Stylus to the less worn side, about 9 to 10 mm. Slope as your system says.' },
          { title: 'Protect and cut', text: 'Retractor on the MCL, a way to protect the PCL, saw braced against the tibia.' },
          { title: 'Check the cut', text: 'Put the cut surface flat on a trial or a flat plate. It should lie flat, with no rocking. Check against the shaft with an alignment rod.' },
          { title: 'Expose and size', text: 'Whole plateau in view. Take the size that covers without overhang.' },
          { title: 'Trial and rotate', text: 'Femoral trial in, knee to full extension, let the tray settle, compare with the tubercle mark.' },
          { title: 'Mark and prepare the keel or stem', text: 'Mark the position on the bone. Fix the tray with a pin so that it cannot spin, then punch or drill.' },
          { title: 'Cement without turning it', text: 'Seat the real tray on the same marks. Final check of position before the cement sets.' }
        ] },
        { t: 'table', caption: 'How do I know the tray is right?', head: ['Check', 'Good', 'Warning sign'], rows: [
          ['Trial in the flat position', 'Sits flat on the bone, with no rocking', 'Rocking: the cut is not flat, or soft tissue or an osteophyte is in the way'],
          ['Edges', 'Tray edge level with or just inside the bone', 'Edge hanging out in front or at the sides'],
          ['Knee bends with the trials in', 'Patella stays in the groove. Tray does not shift', 'Patella tilts, or the tray turns when the knee moves'],
          ['Full extension', 'Tray points along the tubercle mark', 'Tray differs a lot from the mark: recheck femoral rotation'],
          ['After surgery, front-view X-ray', 'Tray square to the shaft, no gap under the plate', 'Lines under the tray, or tray tilted in varus'],
          ['After surgery, if the knee is painful in front', 'Normal', 'CT for rotation. Barrack: tibial component on average 6.2 degrees internally rotated in painful knees, 0.4 degrees in pain-free ones']
        ], credit: 'Our order of steps from Campbell ch. 7, Scott ch. 2, Insall & Scott ch. 145 and 150. The CT figures are Barrack et al., quoted in Insall & Scott ch. 145.' },
        { t: 'list', items: [
          'Common mistake 1: fitting the tray to the back edge of the tibia. It turns inward.',
          'Common mistake 2: taking the slope from the wrong place, or with the guide turned, so the cut is varus.',
          'Common mistake 3: a big tray that overhangs because "more cover is better".'
        ] }
      ]
    },
    {
      kind: 'guide', id: 'wrong', title: 'When it goes wrong',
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
        { t: 'figure', src: 'figures/insall-145-22-femoral-internal-rotation.webp', caption: 'Internal rotation of the femoral component pulls the patella laterally. It also puts the lower leg into valgus when the knee bends.', credit: INSALL('145.22', '1603') },
        { t: 'list', items: [
          'Skyline view before surgery: look at the depth of the trochlea and the position of the patella.',
          'After surgery, a tilted or shifted patella on the skyline view is a warning sign of malrotation.',
          'Plain X-rays are too crude to measure rotation. CT is the test of choice when malrotation is suspected.'
        ] },
        { t: 'figure', src: 'figures/scott-5-7-internal-rotation-skyline.webp', caption: 'Skyline view of marked internal rotation of the femoral component. The patella is unstable. It was also cut unevenly and left too thick.', credit: SCOTT('5.7') },
        { t: 'figure', src: 'figures/insall-145-26-ct-rotation.webp', caption: 'CT of a knee replacement. Left: the femoral component is 6 degrees internally rotated from the epicondylar axis. Right: the tibial component is lined up with the medial third of the tubercle.', credit: INSALL('145.26', '1605') },
        { t: 'p', text: 'In patients with front-of-knee pain after knee replacement, the tibial component was on average 6.2 degrees internally rotated. In patients without pain it was 0.4 degrees (Barrack et al., quoted in Insall & Scott).' },
        { t: 'warn', text: 'Do not treat a malrotated knee with a lateral release alone. Look for the rotation error first.' },
        { t: 'pearl', text: 'Good tracking with the trials but bad tracking after cementing usually means that a component has moved, most often the tray turning inward (Insall). Marking the tray position prevents this.' }
      ]
    },
    { kind: 'references', quick: [], refs: ['insall-6e-ch150', 'insall-6e-ch145', 'insall-6e-ch151', 'insall-6e-ch156', 'takagi-2018-akagi', 'campbell-2021-ch7', 'scott-tka-3e-ch2', 'scott-tka-3e-ch3', 'scott-tka-3e-ch4', 'scott-tka-3e-ch5'] }
  ]
};
