import type { Topic } from '../types';
import { CAMPBELL_FIG as CAMPBELL, INSALL_FIG as INSALL, SCOTT_FIG as SCOTT } from '../courtesy';
import { RELEASE_LADDER } from '../releases';

const REFS = ['alesi-2021-valgus', 'campbell-2021-ch7', 'insall-6e-ch150', 'scott-tka-3e-ch3', 'scott-tka-3e-ch4', 'scott-tka-3e-ch7', 'aaos-knee-surgical-2022'];

export const tkaDeformityCorrection: Topic = {
  id: 'tka-deformity-correction',
  title: 'Varus, Valgus and Flexion Contracture',
  area: 'cold',
  category: 'knee-arthroplasty',
  region: 'Knee',
  crumb: 'Knee Arthroplasty / Primary TKR: surgical principles',
  summary: 'Where each deformity comes from, what to cut, what to release, and what to leave alone',
  aliases: ['TKA', 'TKR', 'deformity correction', 'varus knee', 'bow leg', 'genu varum', 'valgus knee', 'knock knee', 'genu valgum', 'fixed flexion deformity', 'FFD', 'flexion contracture', 'shift and resect', 'inverted cruciform', 'Krackow classification', 'Ranawat classification', 'valgus knee TKR steps', 'lateral parapatellar approach', 'peroneal nerve palsy', 'hypoplastic lateral condyle', 'peroneal nerve palsy', 'foot drop', 'posterior capsule release', 'windblown knees', 'recurvatum', 'augment'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Ranawat grades were read in a 2021 review (Alesi), not in Ranawat’s own paper. The step table for the valgus knee joins several sources. “Leave the outer side a little open” is common practice that we did not find in the opened books.',
    'Distal femoral depth in a flexion contracture is the main disagreement. Campbell adds 2 mm, then 2 mm more, and warns against raising the joint line by more than 4 mm. Scott goes up to 13 mm of bone (6 mm more than his usual 7 mm) for contractures over 45 degrees, and then expects to need a PCL-substituting or more constrained implant. Both are shown. Confirm which one your unit follows.',
    'Varus release: Insall & Scott and Campbell describe a stepwise medial release. Scott hardly ever releases the superficial MCL formally, and uses a smaller tray with shift and resect. Both are shown.',
    'Valgus release: Insall used the posterolateral capsule and iliotibial band (pie-crusting). Scott uses an inverted cross through the lateral retinaculum and iliotibial band. Campbell says that the order varies. All three avoid the LCL and popliteus where possible.',
    'PCL in severe varus: Laskin (quoted in Insall & Scott) had better results with PCL removal above 15 degrees. Ritter and Kubiak (same chapter) had good results keeping it. Scott keeps it in more than 90% of varus knees under 20 degrees.',
    'Distance from the peroneal nerve to the posterolateral corner: Campbell says within 1.5 cm. A cadaver study quoted in Insall & Scott found 6 to 12 mm with the knee straight.',
    'Scott’s “rule of one-third” is his own experience, in inflammatory arthritis only.',
    'The reasons behind the “i” buttons (src/content/why.ts) are partly our own explanations from anatomy and mechanics. Where a reason names a book, it comes from that book.'
  ],
  updated: '2026-12-22',
  badges: ['AAOS 2022', 'Campbell', 'Insall & Scott', 'Scott'],
  quickCard: {
    basis: 'Campbell ch. 7 · Insall & Scott 6th ed. ch. 150 · Scott ch. 3, 4, 7',
    look: [
      'Does the deformity correct when you stress the knee? A fixed deformity needs a release.',
      'Is the ligament on the open side stretched? If it has failed, no release will balance the knee.',
      'Measure the flexion contracture again under anaesthesia. That number guides the cuts.'
    ],
    act: [
      'Varus: osteophytes, then the deep MCL. Balance extension before flexion.',
      'Valgus: cut from the good medial side. Do not cut back to the small lateral condyle.',
      'Contracture: osteophytes and posterior capsule first. Extra distal femur comes after.'
    ],
    flags: [
      'Valgus with flexion contracture: the peroneal nerve is stretched twice. Check the foot in recovery and again at 24 to 48 hours.',
      'MCL stretched by 10 mm or more: lateral release alone cannot match it. Have a constrained implant ready.'
    ],
    numbers: [
      'Medial tibial defect: 10 mm needs no augment, 15 mm or more does (Scott).',
      'Valgus knee: cut the distal femur in 5 degrees of valgus or less.',
      'Residual flexion contracture: up to 10 degrees is accepted, 15 degrees or more is not (Scott).'
    ]
  },
  keyPoints: [
    'Varus usually comes from the tibia. Valgus usually comes from the femur.',
    'Release the tight side. Protect the stretched side.',
    'In a varus knee, balance extension first. In a valgus knee, flexion can be set on its own by rotating the femur.',
    'In a valgus knee, a trial that will not go straight needs more lateral release, not more distal femur.',
    'In osteoarthritis, a flexion contracture is mostly bone: osteophytes at the back and in the notch.',
    'A knee left 5 degrees bent is better than a knee that hyperextends by 5 degrees.'
  ],
  refs: REFS,
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'table', caption: 'Varus and valgus are opposites', head: ['', 'Varus', 'Valgus'], rows: [
          ['Comes from', 'Tibia: worn medial plateau', 'Femur: small lateral condyle, at the end and at the back'],
          ['Tight side', 'Medial', 'Lateral'],
          ['Stretched side', 'Lateral', 'Medial (MCL)'],
          ['First move', 'Osteophytes and deep MCL', 'Conservative cuts, then lateral release'],
          ['Leave alone', 'Superficial MCL, if you can', 'Biceps tendon, and usually the LCL and popliteus'],
          ['Main danger', 'Losing the MCL', 'Peroneal nerve palsy']
        ], credit: 'Scott ch. 3 and 4; Campbell ch. 7, pp. 444–447; Insall & Scott ch. 150, pp. 1698–1705.' },
        { t: 'table', caption: 'Flexion contracture at a glance', head: ['', 'Flexion contracture'], rows: [
          ['Comes from', 'Osteophytes in osteoarthritis. Capsule in inflammatory arthritis'],
          ['Tight', 'The back of the knee'],
          ['First move', 'Posterior osteophytes, then capsule'],
          ['Hold back on', 'Deep distal femoral cuts, until the rest is done'],
          ['Main danger', 'Raising the joint line']
        ], credit: 'Scott ch. 7; Campbell ch. 7, pp. 447–448.' },
        { t: 'p', text: 'A deformity starts with lost cartilage and bone on one side. At this stage the knee is loose, and it corrects when you stress it. Later the ligament on the closed side shortens and the ligament on the open side stretches. Now the deformity is fixed, and bone cuts alone cannot correct it.' },
        { t: 'figure', src: 'figures/insall-150-73-fixed-varus.webp', caption: 'Fixed varus. A, at rest. B, when the knee is pulled apart, the short medial ligament holds the medial side closed.', credit: INSALL('150.73', '1698') },
        { t: 'figure', src: 'figures/insall-150-74-fixed-valgus.webp', caption: 'Fixed valgus. The picture is reversed: the lateral side is short and the medial side opens.', credit: INSALL('150.74', '1699') },
        { t: 'figure', src: 'figures/insall-150-92-flexion-contracture.webp', caption: 'Flexion contracture. The posterior capsule is short and stuck to the femur. The quadriceps is stretched over the front.', credit: INSALL('150.92', '1709') },
        { t: 'remember', items: [
          { hook: 'Varus = tibia. Valgus = femur.', text: 'It tells you which bone is missing, and so which bone to respect.' },
          { hook: 'AF / PE', text: 'Anterior fibres open Flexion. Posterior fibres open Extension (Scott’s memory aid for the MCL).' },
          { hook: 'Release the short side, never the stretched side.', text: 'The stretched side is all that holds the knee.' }
        ] }
      ],
      refs: ['insall-6e-ch150', 'scott-tka-3e-ch3', 'scott-tka-3e-ch4', 'scott-tka-3e-ch7']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'steps', items: [
          { title: 'Watch the patient walk', text: 'A lateral thrust means that the lateral side is stretched in a varus knee. A medial thrust means the same for the MCL in a valgus knee.' },
          { title: 'Stress the knee, close to straight', text: 'Does it correct to neutral? If yes, osteophyte removal and good cuts may be enough. If no, plan a release.' },
          { title: 'Feel the end point on the open side', text: 'A firm stop means that the ligament still works. A soft stop means that it may have failed.' },
          { title: 'Measure the flexion contracture', text: 'Repeat it under anaesthesia. Muscle spasm disappears and the true contracture remains.' },
          { title: 'Record the peroneal nerve', text: 'Ankle and toe extension, and feeling over the top of the foot. You need this for comparison after surgery.' },
          { title: 'Check the hip, the ankle and the other knee', text: 'A stiff hip or a bent opposite knee pulls the corrected knee back into flexion.' }
        ] },
        { t: 'list', items: [
          'Typical valgus patient: an elderly woman with thin bones, a thin patella that tracks laterally, and a stretched MCL (Scott).',
          'Windblown knees (one varus, one valgus): the varus knee usually hurts more, so Scott operates on it first.',
          'Two severely contracted knees: replace both together or within a few weeks. Otherwise the bent knee pulls the corrected one back.'
        ] }
      ],
      refs: ['insall-6e-ch150', 'scott-tka-3e-ch4', 'scott-tka-3e-ch7', 'campbell-2021-ch7']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'list', items: [
          'Varus knee, standing AP: worn medial plateau. The tibia often slides laterally under the femur.',
          'Valgus knee, standing AP: small lateral condyle, and a wide medial joint space if the MCL is stretched.',
          'Valgus knee, long film: look for a valgus bow of the tibia or femur. A straight rod will not follow it.',
          'Lateral film: osteophytes behind the condyles and in the notch, and a low patella (patella baja).'
        ] },
        { t: 'steps', items: [
          { title: 'Varus knee: draw the tibial axis', text: 'A line down the shaft of the tibia on the AP film.' },
          { title: 'Draw the cut line', text: 'At 90 degrees to the axis, through the lateral joint line.' },
          { title: 'Measure down to the bottom of the medial defect', text: '10 mm: no augment needed. 15 mm or more: plan an augment. Between the two: decide at surgery (Scott).' }
        ] },
        { t: 'figure', src: 'figures/scott-3-11-measure-augment.webp', caption: 'Will this knee need an augment? The arrow is the distance from the rebuilt joint line to the bottom of the medial defect.', credit: SCOTT('3.11') },
        { t: 'figure', src: 'figures/scott-3-1-varus-xray.webp', caption: 'Varus knee. The medial plateau is worn and the tibia has moved laterally.', credit: SCOTT('3.1') },
        { t: 'figure', src: 'figures/scott-4-2-valgus-xray.webp', caption: 'Valgus knee. The lateral joint space is gone and the MCL is stretched.', credit: SCOTT('4.2') },
        { t: 'figure', src: 'figures/scott-4-10-valgus-entry-point.webp', caption: 'Valgus bow near the end of the femur. The entry point of the rod must move medially.', credit: SCOTT('4.10') },
        { t: 'figure', src: 'figures/scott-4-4-valgus-tibial-bow.webp', caption: 'Valgus bow of the tibia. An intramedullary tibial guide would be unreliable here.', credit: SCOTT('4.4') },
        { t: 'figure', src: 'figures/scott-7-1-posterior-osteophytes.webp', caption: 'Osteophytes at the back of the knee and in the notch (arrows). They block extension.', credit: SCOTT('7.1') }
      ],
      refs: ['scott-tka-3e-ch3', 'scott-tka-3e-ch4', 'scott-tka-3e-ch7']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', caption: 'Valgus knee: Krackow types', head: ['Type', 'What is wrong', 'What it means'], rows: [
          ['I', 'Lateral bone loss and tight lateral side. MCL intact', 'Lateral release balances the knee'],
          ['II', 'Type I, and the MCL is stretched', 'Release, then judge the MCL. It may need tightening or constraint'],
          ['III', 'Severe valgus with an abnormal upper tibia, for example after an osteotomy', 'Plan for the tibial deformity too']
        ], credit: 'Types: Krackow et al., in Insall & Scott ch. 150, p. 1702. The last column is our reading of the same chapter.' },
        { t: 'table', caption: 'Valgus knee: Ranawat grades', head: ['Grade', 'Valgus and MCL', 'Implant'], rows: [
          ['I (about 80%)', 'Under 10 degrees, corrects, MCL works', 'CR or PS'],
          ['II (about 15%)', '10 to 20 degrees, MCL stretched but there', 'PS. CCK ready'],
          ['III (about 5%)', 'Over 20 degrees, MCL does not work', 'Constrained or hinge']
        ], credit: 'Ranawat grades as given by Alesi D, et al. Musculoskelet Surg. 2022;106:1–8.' },
        { t: 'table', caption: 'Valgus knee from skin to closure', head: ['Step', 'Do', 'Because'], rows: [
          ['Approach', 'Medial parapatellar for most. Lateral only if you are trained in it', 'You know the way, and it can be extended. The lateral way goes through the tight side but is harder'],
          ['Inner side', 'Release as little as possible', 'The MCL is already long'],
          ['Entry point', 'More medial, from the long film', 'The femur bows above the condyles'],
          ['Distal cut', '3 to 5 degrees. Depth from the good inner side', 'A normal angle leaves the knee in valgus'],
          ['Rotation', 'AP line or gap. Not the posterior condyles', 'The outer condyle is small at the back too'],
          ['Release', 'Osteophytes, posterolateral capsule, iliotibial band by stab cuts. LCL and popliteus last', 'Inside-out (Ranawat): cut only what is tight'],
          ['Insert', 'Thickness that steadies the inner side', 'Then match the outer side to it'],
          ['Patella', 'Check with no thumb. Rotation first, lateral release last', 'It has lived on the outer side for years'],
          ['Closing', 'Leave the outer side a little open if it is tight', 'Common practice in valgus. Check with your seniors'],
          ['Recovery', 'Knee slightly bent, test the foot at once and for 2 days', 'The peroneal nerve has been stretched']
        ], credit: 'Alesi 2022; Scott ch. 4; Insall & Scott ch. 150. Our summary.' },
        { t: 'table', caption: 'Flexion contracture left after surgery (Scott)', head: ['Left at the end', 'Verdict'], rows: [
          ['Up to 10 degrees', 'Accepted. Patients rarely complain'],
          ['10 to 15 degrees', 'Borderline'],
          ['15 degrees or more', 'Not accepted. Keep working']
        ], credit: 'Scott ch. 7.' }
      ],
      detailed: [
        { t: 'p', text: 'Insall & Scott calls a varus knee moderate to severe above 15 to 20 degrees from the mechanical axis. The chapter itself says that this limit is arbitrary.' }
      ],
      refs: ['insall-6e-ch150', 'scott-tka-3e-ch7', 'alesi-2021-valgus', 'scott-tka-3e-ch4']
    },
    {
      kind: 'decision',
      quick: [
        RELEASE_LADDER,
        { t: 'table', caption: 'How much distal femur in a flexion contracture?', head: ['Contracture under anaesthesia', 'Bone to remove (9 mm component)', 'Also plan'], rows: [
          ['0 to 15 degrees', '7 mm', 'Osteophytes, posterior capsule if needed'],
          ['15 to 30 degrees', '9 mm', 'Osteophytes and posterior capsule'],
          ['30 to 45 degrees', '11 mm', 'PCL is often in the way'],
          ['45 to 60 degrees', '13 mm, the most he allows', 'PCL-substituting. Consider casting before surgery'],
          ['Over 60 degrees', '13 mm, the most he allows', 'Casting first. More constraint is often needed']
        ], credit: 'Scott ch. 7.' },
        { t: 'warn', text: 'The books differ. Campbell adds 2 mm, then at most 2 mm more, because a joint line raised by more than 4 mm can make the knee unstable in mid-flexion. Scott goes further, but accepts more constraint. The collateral ligaments start just above a 13 mm cut.' },
        { t: 'ifthen', title: 'When releases are not enough', items: [
          { if: 'MCL stretched by about 5 mm', then: 'Release the lateral side to match it', why: 'Overlengthening the lateral side by about 5 mm is possible (Krackow).' },
          { if: 'MCL stretched by 10 mm or more', then: 'Tighten the MCL, or use a constrained implant', why: 'The lateral side cannot be lengthened that far. Low-demand patients do well with constraint.' },
          { if: 'Varus corrected, lateral side still a little loose', then: 'Accept it if the limb cannot be pushed into varus when straight', why: 'And if the lateral side does not gap open at rest (Scott).' },
          { if: 'Valgus knee, trial will not go straight', then: 'Release more of the lateral side', why: 'The insert already fits the medial side. Cutting more femur only makes the medial side looser.' },
          { if: 'Contracture with a low patella (patella baja)', then: 'Take extra tibia, not extra femur', why: 'A higher joint line makes a low patella relatively lower.' }
        ], credit: 'Insall & Scott ch. 150, p. 1705; Scott ch. 3, 4 and 7.' }
      ],
      refs: ['scott-tka-3e-ch7', 'scott-tka-3e-ch4', 'scott-tka-3e-ch3', 'campbell-2021-ch7', 'insall-6e-ch150']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'p', text: 'All three start the same way: remove osteophytes, make conservative cuts, then test. You can always take more bone later.' },
        { t: 'figure', src: 'figures/scott-3-3-osteophytes-tent-mcl.webp', caption: 'Start here in a varus knee. The osteophytes (arrows) hold the MCL out like a tent pole. Remove them, and the ligament relaxes.', credit: SCOTT('3.3') },
        { t: 'figure', src: 'figures/scott-3-6-shift-and-resect.webp', caption: 'Varus: shift and resect. A, a smaller tray is moved laterally. B, the uncovered medial tibia is removed, which relaxes the medial side without cutting the MCL.', credit: SCOTT('3.6').replace(/\.$/, '') + ' (from Dixon MC et al., J Arthroplasty 2004;19:19–22).' },
        { t: 'figure', quick: true, src: 'figures/insall-150-106-lateral-femoral-augment.webp', caption: 'Valgus: the cut is set from the good medial condyle, so it may miss the small lateral condyle completely. Fill the space. Do not cut up to it.', credit: INSALL('150.106', '1717') },
        { t: 'figure', src: 'figures/insall-150-94-posterior-capsulotomy.webp', caption: 'Contracture: free the back. A, the capsule is stuck to the femur. B, it is stripped off, so the pouch behind the condyles returns. C, in resistant knees it is divided.', credit: INSALL('150.94', '1710') },
        { t: 'steps', items: [
          { title: 'Varus: open and release the deep MCL', text: 'Lift it off the upper tibia, back to the semimembranosus bursa. This is part of the exposure.' },
          { title: 'Varus: remove the osteophytes', text: 'From the femur and the tibia. Scott also takes a 2 to 3 mm rim of uncovered medial tibia. Many knees are now balanced.' },
          { title: 'Varus: cut the tibia conservatively', text: 'About 10 mm from the good lateral side, cartilage included, at 90 degrees to the long axis.' },
          { title: 'Varus: still tight? Shift and resect', text: 'Use a tray one size smaller, move it laterally, mark the uncovered medial bone, and remove it. Protect the MCL.' },
          { title: 'Varus: balance extension, then flexion', text: 'Turn the femur outward until the flexion gap is a rectangle. A large medial condyle may need well over 3 degrees.' }
        ] },
        { t: 'steps', items: [
          { title: 'Valgus: enter the femur more medially', text: 'Plan the entry point on the long film, because the femur often bows into valgus above the condyles.' },
          { title: 'Valgus: cut the distal femur in 5 degrees of valgus or less', text: 'Scott uses 4 to 5 degrees. Set the depth from the medial condyle. The lateral cut may be zero.' },
          { title: 'Valgus: do not trust the posterior condyles', text: 'The lateral one is small at the back too. Use the AP line and the tensioned flexion gap. Scott may need 7 to 8 degrees of external rotation.' },
          { title: 'Valgus: choose the insert that steadies the medial side', text: 'Apply valgus stress and find the thickness that fills the medial gap.' },
          { title: 'Valgus: release the lateral side until the knee is straight', text: 'Iliotibial band and posterolateral capsule by pie-crusting (Insall), or the inverted cross (Scott). Keep the LCL and popliteus if you can.' }
        ] },
        { t: 'steps', items: [
          { title: 'Contracture: standard first cuts', text: 'Then clear the notch.' },
          { title: 'Contracture: clear the back', text: 'Put in the trial femur, bend the knee and lift the thigh. Run a curved osteotome along the back of the metal condyles. This removes the hidden osteophytes and strips the capsule.' },
          { title: 'Contracture: no tibial slope if it is severe', text: 'Each degree of slope adds a degree to the bend at the knee.' },
          { title: 'Contracture: only now, more distal femur', text: 'Use the table in the Treatment Decision part.' },
          { title: 'Contracture: tighten the front as you close', text: 'Move the medial capsule distally on the lateral side. It takes up the slack in the extensor mechanism and limits an extensor lag.' }
        ] },
        { t: 'warn', text: 'At the back outer corner, the peroneal nerve lies within 1.5 cm of your blade (Campbell). In a cadaver study it was 6 to 12 mm away with the knee straight, and a No. 11 blade is 16 mm long. Keep the knee bent.' }
      ],
      detailed: [
        { t: 'steps', items: [
          { title: 'Inverted cross (Scott): find the lateral superior genicular vessels', text: 'Keep them. They feed the patella and the skin flap.' },
          { title: 'Inverted cross: vertical cut', text: 'Through the retinaculum just below the vessels, down to the level of the tibial cut.' },
          { title: 'Inverted cross: two side cuts', text: 'About 1 cm above the tibial cut. Go 2 cm backwards, then 2 cm forwards towards the patellar tendon, with gentle varus stress.' }
        ] },
        { t: 'list', items: [
          'If the superficial MCL must be released, Scott pie-crusts it: back fibres for extension, front fibres for flexion.',
          'Never release the biceps tendon in a valgus knee: it shields the peroneal nerve from stretch (Scott).',
          'Valgus after an overcorrected tibial osteotomy: Scott accepts up to 5 degrees of internal rotation of the femur. This is the exception.',
          'Extensive stripping of the lateral condyle is no longer advised: it can leave the knee unstable at the back outer corner, and the condyle can lose its blood supply (Insall).',
          'Varus with flexion contracture: free the medial half of the posterior capsule from the femur and the tibia (Insall).',
          'Hyperextending knee (recurvatum): under 1% of knees. Look for a neuromuscular cause, and take 2 to 3 mm less distal femur (Campbell).'
        ] },
        { t: 'figure', src: 'figures/insall-150-82-varus-release.webp', caption: 'Full varus release. E, deep and superficial MCL and semimembranosus. F, the MCL and pes anserinus lifted as one sleeve.', credit: INSALL('150.82', '1703') },
        { t: 'figure', src: 'figures/scott-3-10-hyperplastic-medial-condyle.webp', caption: 'Severe varus. A, 3 degrees of rotation (yellow line) is not enough for a rectangle (black line). B, the medial pinhole has been raised.', credit: SCOTT('3.10') },
        { t: 'figure', src: 'figures/scott-4-6-hypoplastic-lateral-condyle.webp', caption: 'Valgus knee at surgery. The lateral condyle is small at the end and at the back.', credit: SCOTT('4.6') },
        { t: 'figure', src: 'figures/scott-4-8-do-not-resect-to-deficiency.webp', caption: 'Severe valgus. The dashed line reaches up to the small lateral condyle. This cut is too deep: avoid it.', credit: SCOTT('4.8') },
        { t: 'figure', src: 'figures/insall-150-84-itb-release.webp', caption: 'First stage of a lateral release: the iliotibial band is freed from Gerdy’s tubercle.', credit: INSALL('150.84', '1704') },
        { t: 'figure', src: 'figures/campbell-7-49-pie-crusting.webp', caption: 'Pie-crusting in a valgus knee. A, the extension gap is a trapezoid. B, after release of the posterolateral capsule and iliotibial band, it is a rectangle. C, the small stab cuts.', credit: CAMPBELL('7.49', '447') },
        { t: 'figure', src: 'figures/insall-150-88-limits-of-balancing.webp', caption: 'The limit. When the MCL is badly stretched, matching it by lateral release leaves a very large gap.', credit: INSALL('150.88', '1707') },
        { t: 'figure', src: 'figures/campbell-7-50-mcl-advancement.webp', caption: 'MCL advancement. The femoral origin is moved proximally and fixed with a screw and washer.', credit: CAMPBELL('7.50', '447') },
        { t: 'figure', src: 'figures/scott-7-3-severe-contracture.webp', caption: 'Severe flexion contracture with the tibia displaced backwards. This knee needed a PCL-substituting implant.', credit: SCOTT('7.3') }
      ],
      refs: ['scott-tka-3e-ch3', 'scott-tka-3e-ch4', 'scott-tka-3e-ch7', 'insall-6e-ch150', 'campbell-2021-ch7']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'list', items: [
          'Valgus or contracture corrected: test ankle and toe extension in recovery, and again over the next 24 to 48 hours.',
          'Foot weak? Loosen the dressing and bend the knee to 50 to 70 degrees (Scott).',
          'Severe deformity corrected: tell the patient that the limb can become slightly longer (Insall).',
          'AP film: a wedge-shaped gap that hinges on the medial side means that the varus is not fully corrected.'
        ] },
        { t: 'warn', text: 'A peroneal palsy can appear late, even after a normal first check. Repeat the examination on day 1 and day 2.' }
      ],
      refs: ['scott-tka-3e-ch4', 'insall-6e-ch150', 'campbell-2021-ch7']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'ifthen', title: 'Rehabilitation by deformity', items: [
          { if: 'Varus or valgus, balanced, standard implant', then: 'Normal programme from day 1', why: 'A good release needs no protection (Insall).' },
          { if: 'Flexion contracture corrected', then: 'Extension first', why: 'What you gain in theatre is what the patient keeps, so guard it from the first night.' },
          { if: 'Lateral side loose in flexion after a valgus release', then: 'Go slower with bending', why: 'Give the soft tissues time to stick down (Insall).' },
          { if: 'Peroneal nerve at risk', then: 'Straighten gradually', why: 'Some surgeons rest the knee slightly bent at first (Campbell).' }
        ], credit: 'Insall & Scott ch. 150, pp. 1702 and 1717; Scott ch. 7; Campbell ch. 7, p. 446.' },
        { t: 'list', items: [
          'Never rest with a pillow under the knee. Put the roll under the ankle.',
          'Knee immobiliser at night for the first week or so.',
          'Contracture coming back and not responding: a dynamic splint for several weeks (Scott).'
        ] },
        { t: 'link', to: '/topic/tka-patella-final-checks', label: 'Rehabilitation after TKA, week by week', sub: 'In Patella and Final Checks' }
      ],
      detailed: [
        { t: 'p', text: 'Rule of one-third (Scott). In inflammatory arthritis with a contracture over 40 degrees, correct it at surgery to one-third of the starting value, for example from 60 to 20 degrees. The rest usually resolves with physiotherapy and splints. Do not use this rule in osteoarthritis, where bone blocks the knee.' }
      ],
      refs: ['scott-tka-3e-ch7', 'insall-6e-ch150', 'campbell-2021-ch7']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', caption: 'What goes wrong, and why', head: ['Problem', 'Usual cause', 'Prevent it'], rows: [
          ['Varus comes back, tray sinks', 'Medial side left tight', 'Balance before you cement'],
          ['MCL lost at surgery', 'Aggressive release or saw injury', 'Osteophytes and shift-and-resect first. Retractor by the MCL'],
          ['Foot drop', 'Nerve stretched by the correction', 'Knee bent during release. Watch for 48 hours'],
          ['Knee slips at the back outer corner in flexion', 'LCL and popliteus released', 'Use small cuts. Keep the popliteus'],
          ['Patella tracks laterally', 'Tight lateral side, or an internally rotated femur', 'Set rotation from two landmarks'],
          ['Wobble in mid-flexion', 'Too much distal femur removed', 'Free the capsule before you recut']
        ], credit: 'Insall & Scott ch. 150, pp. 1700–1710; Scott ch. 3, 4 and 7; Campbell ch. 7, pp. 444–448.' },
        { t: 'pearl', text: 'Peroneal palsy is seen in less than 1% of all knee replacements, but in 3% to 4% of valgus knees (quoted in Insall & Scott).' }
      ],
      detailed: [
        { t: 'p', text: 'Smaller cuts are safer. In the series quoted in Insall & Scott, wide stripping of the lateral condyle left 24% of valgus knees unstable at the back outer corner. With small stab cuts it was 6%.' }
      ],
      refs: ['insall-6e-ch150', 'scott-tka-3e-ch3', 'scott-tka-3e-ch4', 'campbell-2021-ch7']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'p', text: 'The AAOS 2022 statements we read give no advice on release order or on how to correct a deformity. This topic rests on textbooks and surgeons’ series. These two statements still apply.' },
        { t: 'rec', org: 'AAOS 2022', strength: 'Strong', text: 'Cruciate-retaining and posterior-stabilised designs give similar outcomes. Either is acceptable.', ref: 'aaos-knee-surgical-2022' },
        { t: 'rec', org: 'AAOS 2022', strength: 'Strong', text: 'Kinematic and mechanical alignment show no difference in function or complications.', ref: 'aaos-knee-surgical-2022' },
        { t: 'p', text: 'Keep or remove the PCL in a severe deformity? The series disagree. Laskin had better pain relief, correction and movement when he removed it in varus knees over 15 degrees. Kubiak kept it in knees with at least 15 degrees of deformity, and 93% were free of revision at 10 years (both quoted in Insall & Scott).' }
      ],
      refs: ['aaos-knee-surgical-2022', 'insall-6e-ch150']
    },
    { kind: 'references', quick: [], refs: REFS }
  ]
};
