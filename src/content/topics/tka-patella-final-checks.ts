import type { Topic } from '../types';
import { CAMPBELL_FIG as CAMPBELL, INSALL_FIG as INSALL, SCOTT_FIG as SCOTT } from '../courtesy';

export const tkaPatellaFinalChecks: Topic = {
  id: 'tka-patella-final-checks',
  title: 'Patella and Final Checks',
  area: 'cold',
  category: 'knee-arthroplasty',
  region: 'Knee',
  crumb: 'Knee Arthroplasty / Primary TKR: surgical principles',
  summary: 'Resurface or not, cut the patella, fix maltracking, cement, close, and rehabilitate',
  aliases: ['TKA', 'TKR', 'patella', 'patellar resurfacing', 'patellar tracking', 'maltracking', 'no thumb test', 'lateral release', 'Q angle', 'patellar thickness', 'overstuffing', 'patellar clunk', 'anterior knee pain', 'cementing', 'closure', 'rehabilitation', 'physiotherapy', 'manipulation under anaesthesia', 'MUA', 'driving after knee replacement'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'The reasons behind the “i” buttons (src/content/why.ts) are partly our own explanations from anatomy and mechanics. Where a reason names a book, it comes from that book.',
    'Average patellar thickness: Scott gives 22 to 24 mm in women and 24 to 26 mm in men. Insall & Scott chapter 145 gives 22 to 24 mm for both. We show Scott’s figures.',
    'Bone to leave on the patella: Insall & Scott chapter 145 says at least 12 mm, and chapter 150 says 10 to 15 mm. We use 12 mm as the safe minimum.',
    'Resurfacing: AAOS 2022 finds no difference (strong). Scott resurfaces almost every patella. Both are shown.',
    'The rehabilitation timeline is mostly one surgeon’s routine (Scott). AAOS 2022 rehabilitation statements were not found on the part of the page we could read. Confirm with your unit’s protocol.',
    'Scott’s use of drains and a tourniquet differs from the AAOS 2022 statements. The guideline is shown first.'
  ],
  updated: '2026-12-22',
  badges: ['AAOS 2022', 'Insall & Scott', 'Campbell', 'Scott'],
  quickCard: {
    basis: 'AAOS 2022 (knee OA surgery) · Insall & Scott 6th ed. ch. 145, 150 · Campbell ch. 7 · Scott ch. 2, 5',
    look: [
      'Measure the patella before you cut it. Skyline view: is it thin, tilted or out of the groove?',
      'With the trials in, bend the knee with no thumb on the patella.'
    ],
    act: [
      'Resurface or not: both are supported (AAOS, strong). Usually resurface in inflammatory arthritis.',
      'Rebuild the original thickness, never more. Place the button medially.',
      'Patella tilts? Find the cause first: rotation, thickness, button position. Lateral release comes last.'
    ],
    flags: [
      'Too thick: the knee bends less, and the patella tracks badly.',
      'Too thin: the patella can fracture.'
    ],
    numbers: [
      'Average thickness: women 22 to 24 mm, men 24 to 26 mm. Leave at least 12 mm of bone.',
      'Each extra 2 mm of patella costs about 3 degrees of bending.',
      'Not bending enough at 6 to 8 weeks: consider manipulation.'
    ]
  },
  keyPoints: [
    'Most tracking problems start at the femur or tibia, not at the patella.',
    'Remove as much thickness as you put back.',
    'More bone comes off the medial facet than the lateral facet. An equal cut leaves a tilted patella.',
    'Medialise the button. Let the tray and femur sit slightly lateral.',
    'Bending against gravity after the capsule is closed is the best predictor of final movement (Scott).'
  ],
  refs: ['aaos-knee-surgical-2022', 'insall-6e-ch145', 'insall-6e-ch150', 'campbell-2021-ch7', 'scott-tka-3e-ch5', 'scott-tka-3e-ch2'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'p', text: 'The patella holds the quadriceps away from the centre of the knee, so the muscle has a longer lever. The quadriceps pulls along the femur and the tendon pulls towards the tubercle. The angle between them, the Q angle, always tries to pull the patella laterally.' },
        { t: 'figure', src: 'figures/campbell-7-21-extensor-lever-arm.webp', caption: 'The patella lengthens the extensor lever arm by moving the pull away from the centre of rotation.', credit: CAMPBELL('7.21', '419') },
        { t: 'figure', quick: true, src: 'figures/campbell-7-22-q-angle.webp', caption: 'The Q angle. Anything that makes it bigger pulls the patella laterally.', credit: CAMPBELL('7.22', '419') },
        { t: 'remember', items: [
          { hook: 'Bigger Q, lateral queue.', text: 'Valgus limb, internally rotated femur, internally rotated tibia, medially placed femur: all make the Q angle bigger.' },
          { hook: 'Out what you put in.', text: 'Remove the same thickness of bone as the button you will add.' },
          { hook: 'Button medial, femur lateral.', text: 'Both moves relax the lateral retinaculum.' },
          { hook: 'Rotation before release.', text: 'Never cut the lateral retinaculum to hide a rotation error.' }
        ], credit: 'Insall & Scott ch. 145, pp. 1602–1608; Campbell ch. 7, pp. 450–451. The hooks are ours.' }
      ],
      detailed: [
        { t: 'table', caption: 'Where the patella touches as the knee bends', head: ['Flexion', 'Contact on the patella'], rows: [
          ['0 degrees', 'None'], ['About 20 degrees', 'Lower part'], ['60 degrees', 'Middle'], ['90 degrees', 'Upper part'], ['Over 120 degrees', 'Only the medial and lateral edges']
        ], credit: 'Campbell ch. 7, p. 420.' },
        { t: 'figure', src: 'figures/campbell-7-24-patellar-contact.webp', caption: 'Contact areas move up the patella as the knee bends.', credit: CAMPBELL('7.24', '420') },
        { t: 'p', text: 'The load across this joint is 2 to 5 times body weight in daily activities and 7 to 8 times in a deep squat (Campbell).' }
      ],
      refs: ['campbell-2021-ch7', 'insall-6e-ch145']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'list', items: [
          'Ask about pain at the front of the knee, dislocation and inflammatory arthritis.',
          'Look at tracking before surgery. A patella that is already lateral will need more care.',
          'Large long-standing swelling: the medial side is stretched, and the patella may slip later even if it tracks well in theatre (Scott).',
          'At surgery: look for bare bone, thickness, and shape.'
        ] }
      ],
      refs: ['scott-tka-3e-ch5']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Skyline view: joint space, tilt, shift and thickness.',
          'Draw the planned cut on the skyline view if the patella is thin or misshapen (Scott).',
          'Lateral view: a high patella may miss the groove at the start of bending.'
        ] },
        { t: 'figure', src: 'figures/insall-145-29-patellar-errors-xray.webp', caption: 'What can go wrong. Right knee: uneven patellar cut, button too lateral, and tilt. Left knee: patella dislocated, with the button too lateral and the femur internally rotated.', credit: INSALL('145.29', '1607') },
        { t: 'figure', src: 'figures/campbell-7-60-improper-patellar-cut.webp', caption: 'Skyline view after an uneven cut and poor button position.', credit: CAMPBELL('7.60', '453') }
      ],
      refs: ['scott-tka-3e-ch5', 'insall-6e-ch145', 'campbell-2021-ch7']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', caption: 'Resurface or leave it?', head: ['', 'Resurface', 'Leave it'], rows: [
          ['Best for', 'Inflammatory arthritis, crystal disease, bare bone, poor tracking', 'Good cartilage, central tracking, non-inflammatory arthritis, a patella-friendly femoral groove'],
          ['For', 'Fewer second operations in Scott’s series', 'Keeps bone. No button to wear, loosen or break'],
          ['Against', 'Fracture, loosening, wear', 'Some patients need a button later'],
          ['Typical person', 'Most patients in resurfacing units', 'Young, heavy, active man (Scott)']
        ], credit: 'Scott ch. 5; Insall & Scott ch. 150, p. 1690.' },
        { t: 'rec', org: 'AAOS 2022', strength: 'Strong', text: 'Resurfacing and not resurfacing the patella give no difference in outcome. Either is acceptable.', ref: 'aaos-knee-surgical-2022' }
      ],
      detailed: [
        { t: 'table', caption: 'Why opinions differ', head: ['Study', 'Result'], rows: [
          ['Waters and Bentley, 514 knees, randomised', 'Front-of-knee pain in 25.1% without and 5.3% with resurfacing'],
          ['Wood et al., randomised', 'Less pain with resurfacing, but similar reoperation rates (10% against 12%)'],
          ['Scott, 4993 knees, own series', 'Reoperation in 7 of 178 not resurfaced (4%), and 9 of 4815 resurfaced']
        ], credit: 'Quoted in Insall & Scott ch. 150, p. 1690, and Scott ch. 5.' }
      ],
      refs: ['aaos-knee-surgical-2022', 'scott-tka-3e-ch5', 'insall-6e-ch150']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'ladder', title: 'The patella tilts at trial: search in this order', tabs: [{ label: 'Maltracking', tight: 'Bend the knee with no thumb on the patella. If it tilts or slips, work down the list.', steps: [
          { name: 'Repeat the test properly', gap: 'start', tag: 'Test', text: 'One stitch at the upper pole of the patella, then the tourniquet down. In one study, 48% of knees that tracked badly became normal once it was released.' },
          { name: 'Tray turned inward?', gap: 'ext', tag: 'Tibia', text: 'Point it at the medial third of the tubercle.' },
          { name: 'Femur turned inward, too medial or in too much valgus?', gap: 'ext', tag: 'Femur', text: 'Recheck the epicondylar axis and AP line. Move the femur laterally without overhang.' },
          { name: 'PCL too tight?', gap: 'ext', tag: 'PCL', text: 'It pulls the femur back and can make the patella look tilted.' },
          { name: 'Patella too thick or cut unevenly?', gap: 'flex', tag: 'Patella', text: 'Measure it. Recut if needed.' },
          { name: 'Button too lateral?', gap: 'flex', tag: 'Patella', text: 'Use one size smaller and shift it medially. Trim the uncovered lateral bone.' },
          { name: 'Lateral release', gap: 'last', tag: 'Last', text: 'Only when all of the above are right. Save the lateral superior genicular artery.' }
        ] }], credit: 'Campbell ch. 7, pp. 450–453; Scott ch. 2 and 5; Insall & Scott ch. 145. The order is our arrangement.' },
        { t: 'figure', quick: true, src: 'figures/insall-145-25-tracking-measures.webp', caption: 'A, a button placed laterally tightens the lateral side, and the patella tilts. B, move the button medially and the femur slightly laterally, with slight external rotation.', credit: INSALL('145.25', '1605') }
      ],
      refs: ['campbell-2021-ch7', 'scott-tka-3e-ch5', 'scott-tka-3e-ch2', 'insall-6e-ch145']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'steps', items: [
          { title: 'Clear the edges', text: 'Remove synovium from the back of the quadriceps tendon, just above the patella. This prevents crepitus and clunk.' },
          { title: 'Measure', text: 'Use a caliper. Original thickness minus button thickness is the bone to leave.' },
          { title: 'Cut', text: 'Parallel to the front of the patella, from medial edge to lateral edge. More bone comes off medially.' },
          { title: 'Feel and measure again', text: 'Pinch the remnant between finger and thumb. It should be even all round, with at least 12 mm of bone.' },
          { title: 'Place the button', text: 'Medial, not central. Do not overhang.' },
          { title: 'Trim the lateral rim', text: 'Bevel the uncovered lateral bone so that it does not rub on the metal.' },
          { title: 'Measure the total', text: 'It should equal the original thickness, or be 1 to 2 mm less.' },
          { title: 'No thumb test', text: 'The patella should stay in the groove, touching medially, through the whole movement.' }
        ] },
        { t: 'figure', quick: true, src: 'figures/insall-145-27-patella-thickness.webp', caption: 'The sum. Whole patella 22 to 24 mm, minus an 8 to 10 mm button, leaves 12 to 16 mm of bone.', credit: INSALL('145.27', '1606') },
        { t: 'figure', src: 'figures/insall-150-60-patellar-resection-line.webp', caption: 'The cut line. The joint surface comes off and 10 to 15 mm of bone stays.', credit: INSALL('150.60', '1692') },
        { t: 'figure', src: 'figures/campbell-7-59-medial-button.webp', caption: 'The natural high point of the patella is medial, so the button goes medially too.', credit: CAMPBELL('7.59', '452') },
        { t: 'warn', text: 'Do not leave the patella thicker than it was. It tightens the lateral side, limits bending and increases maltracking.' }
      ],
      detailed: [
        { t: 'figure', src: 'figures/insall-145-28-freehand-patellar-cut.webp', caption: 'Freehand cut and clamp. Stay just above the insertions of the quadriceps and patellar tendons.', credit: INSALL('145.28', '1606') },
        { t: 'figure', src: 'figures/insall-145-21-composite-thickness.webp', caption: 'A and B, the original space is rebuilt. C, too little patella removed. D, too little femur removed. C and D are overstuffed.', credit: INSALL('145.21', '1603') },
        { t: 'figure', src: 'figures/insall-145-30-patellar-high-point.webp', caption: 'The dashed line is the natural high point. A dome button must sit medially to match it. An anatomic button can sit centrally.', credit: INSALL('145.30', '1607') },
        { t: 'figure', src: 'figures/scott-2-30-medial-patellar-template.webp', caption: 'The template moved medially (arrow).', credit: SCOTT('2.30') },
        { t: 'figure', src: 'figures/scott-2-31-chamfer-lateral-bone.webp', caption: 'The uncovered lateral bone is outlined, then bevelled.', credit: SCOTT('2.31') },
        { t: 'figure', src: 'figures/insall-150-67-lateral-release.webp', caption: 'A, a tight lateral capsule tilts the patella. B, after lateral release it sits level.', credit: INSALL('150.67', '1694') },
        { t: 'figure', src: 'figures/campbell-7-61-lateral-release.webp', caption: 'Lateral release. A, from inside out. B, from outside in, which keeps the synovium and lets you see and save the artery.', credit: CAMPBELL('7.61', '453') },
        { t: 'figure', src: 'figures/scott-5-8-lateral-superior-genicular.webp', caption: 'The lateral superior genicular vessels (arrow), at the level of the upper pole of the patella.', credit: SCOTT('5.8') },
        { t: 'p', text: 'Do not move the button medially by more than about 2.5 mm. Beyond that the patella tends to tilt, and the uncovered lateral bone can rub (Anglin et al., quoted in Insall & Scott).' }
      ],
      refs: ['insall-6e-ch145', 'insall-6e-ch150', 'campbell-2021-ch7', 'scott-tka-3e-ch2', 'scott-tka-3e-ch5']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'remember', title: 'Before you cement: GAPS', items: [
          { hook: 'G: Gaps equal', text: 'Full extension, and 1 to 2 mm of opening on each side, straight and bent.' },
          { hook: 'A: Alignment straight', text: 'Limb straight. Trays flush, with no overhang.' },
          { hook: 'P: Patella tracks', text: 'No thumb needed. Total thickness not increased.' },
          { hook: 'S: Spin marked', text: 'Tray rotation is marked on the tibia so that it cannot turn while you cement.' }
        ], credit: 'Checks from Campbell ch. 7, Scott ch. 2 and Insall & Scott ch. 150. The word is our own memory aid.' },
        { t: 'steps', items: [
          { title: 'Take the trials out', text: 'Do not hyperextend the empty knee. The vessels are just behind it.' },
          { title: 'Prepare the bone', text: 'Plug the rod holes. Drill hard bone. Wash with pulsed lavage, then dry.' },
          { title: 'Cement the tibia, then the femur', text: 'Press cement into the bone. Use only a thin layer at the back of the femur, where you cannot remove the excess.' },
          { title: 'Hold the knee straight', text: 'With a trial insert that is thick enough. If the knee was in varus, add a gentle valgus push (Scott).' },
          { title: 'Search for loose cement and bone', text: 'Then lock in the final insert.' },
          { title: 'Close', text: 'Tourniquet down, stop the bleeding, match the marks on the capsule.' },
          { title: 'Let gravity bend the knee', text: 'After the capsule is closed. Write the angle in the operation note.' }
        ] },
        { t: 'figure', quick: true, src: 'figures/scott-2-40-flexion-against-gravity.webp', caption: 'Bending against gravity after closing the capsule. This is the best predictor of the final range.', credit: SCOTT('2.40') }
      ],
      refs: ['campbell-2021-ch7', 'scott-tka-3e-ch2', 'insall-6e-ch150']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'table', caption: 'Rehabilitation after a routine cemented TKA', head: ['When', 'What to do', 'What to check'], rows: [
          ['Day 0', 'Stand and walk the same day if possible. Full weight as comfortable, with a walker. Ankle pumps, thigh and buttock squeezes', 'Pulses, foot movement, pain'],
          ['Day 1 to discharge', 'Bend as far as comfortable, straighten fully. Remove the bulky dressing on day 1', 'Wound at about 48 hours, straight-leg raise'],
          ['Weeks 1 to 4', 'Walker, then stick. Physiotherapy about twice a week, or guided exercises at home', 'Stitches out at 12 to 14 days. Swelling, calf, fever'],
          ['Week 4', 'Stop walking aids, except a stick for distance. Drive when off strong painkillers: about 4 weeks for a right knee', 'Range, wound, X-rays: standing AP, lateral, skyline'],
          ['Weeks 6 to 8', 'Keep strengthening', 'Bending still poor? Consider manipulation'],
          ['3 months, then 1 year', 'Normal life', 'Function, X-ray at 1 year, then at intervals']
        ], credit: 'Scott ch. 2, Perioperative Management; Insall & Scott ch. 150, p. 1719. One surgeon’s routine for the timings: follow your unit’s protocol.' },
        { t: 'pearl', text: 'Two goals for the first month: a knee that goes fully straight, and one that bends a little more every week. Ask the patient to report the bend weekly if it is behind.' }
      ],
      detailed: [
        { t: 'list', items: [
          'Night splint: an option at first to keep the knee straight, mainly if there was a flexion contracture.',
          'Dynamic splint: Scott sometimes uses one when more than 15 degrees of contracture remains.',
          'Manipulation: only 1% to 2% of Scott’s patients needed it.',
          'Femoral nerve block: the quadriceps is weak while it works. Protect the patient from falls.'
        ] }
      ],
      refs: ['scott-tka-3e-ch2', 'insall-6e-ch150']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', caption: 'Patellar complications', head: ['Problem', 'Clue', 'What to do'], rows: [
          ['Maltracking or dislocation', 'Tilt on the skyline view, giving way', 'CT for rotation. Correct the cause, not only the soft tissues'],
          ['Patellar fracture', 'Sudden pain, or found on X-ray', 'Brace for several weeks if the extensor works and the button is fixed. Otherwise operate'],
          ['Clunk', 'Catch as the knee straightens, posterior-stabilised knee', 'Prevent it: clear the synovium above the patella'],
          ['Loosening or wear', 'Late pain, swelling', 'Avoid metal-backed buttons. Three small pegs hold best'],
          ['Pain, patella not resurfaced', 'Pain at the front of the knee', 'Exclude infection, malrotation and instability before you add a button']
        ], credit: 'Scott ch. 5; Insall & Scott ch. 145.' }
      ],
      refs: ['scott-tka-3e-ch5', 'insall-6e-ch145']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'rec', org: 'AAOS 2022', strength: 'Strong', text: 'Give tranexamic acid if there is no contraindication. It reduces blood loss and transfusion.', ref: 'aaos-knee-surgical-2022' },
        { t: 'rec', org: 'AAOS 2022', strength: 'Strong', text: 'Peripheral nerve block reduces pain and opioid use after surgery.', ref: 'aaos-knee-surgical-2022' },
        { t: 'rec', org: 'AAOS 2022', strength: 'Strong', text: 'Local infiltration around the joint reduces pain after surgery.', ref: 'aaos-knee-surgical-2022' },
        { t: 'rec', org: 'AAOS 2022', strength: 'Moderate', text: 'Cemented and cementless components give similar function, complications and reoperations.', ref: 'aaos-knee-surgical-2022' },
        { t: 'rec', org: 'AAOS 2022', strength: 'Moderate', text: 'Do not use drains routinely in primary knee replacement.', ref: 'aaos-knee-surgical-2022' },
        { t: 'rec', org: 'AAOS 2022', strength: 'Strong', text: 'Operating with or without a tourniquet gives no difference in outcomes, function, pain or transfusions.', ref: 'aaos-knee-surgical-2022' }
      ],
      refs: ['aaos-knee-surgical-2022']
    },
    { kind: 'references', quick: [], refs: ['aaos-knee-surgical-2022', 'insall-6e-ch145', 'insall-6e-ch150', 'campbell-2021-ch7', 'scott-tka-3e-ch2', 'scott-tka-3e-ch5'] }
  ]
};
