import { CAMPBELL_FIG as CAMPBELL, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, otTips, p, pack, quickFig, rec, remember, sequence, table, warn } from './kit';

export const tkrAlternatives = pack({
  id: 'tkr-alternatives-guide', title: 'Alternatives to TKR', place: 'kneeBasics', updated: '2026-12-23',
  summary: 'Osteotomy, half knee and patellofemoral replacement: who fits, who does not, and what to expect',
  aliases: ['HTO', 'high tibial osteotomy', 'UKA', 'UKR', 'unicompartmental knee', 'unicondylar knee', 'half knee replacement', 'partial knee replacement', 'Oxford knee', 'patellofemoral arthroplasty', 'PFA', 'distal femoral osteotomy', 'DFO', 'opening wedge', 'closing wedge', 'arthrodesis knee', 'knee fusion', 'joint preservation knee', 'Kozinn Scott', 'Fujisawa point'],
  badges: ['AAOS 2022', 'Insall & Scott', 'Campbell'],
  basis: 'AAOS 2022 · Insall & Scott 6th ed. ch. 121, 126, 127, 129, 130 · Campbell (2021) ch. 7 · Apley 10th ed.',
  tagline: 'One compartment worn? Do not replace three.',
  stats: [
    ['62.5%', 'Where the new load line passes after an HTO', 'info', 'Measured from the inner edge of the tibia. A little outside the middle, so that the worn inner side rests.'],
    ['15°', 'A bend that will not straighten beyond this rules out a half knee', 'danger', 'A fixed contracture of this size means that the whole joint is sick, and a half knee cannot correct it.'],
    ['ACL', 'Must work for a mobile half knee', 'warn', 'Without it the femur slides backwards and wears the posterior tibia. The implant loosens.'],
    ['60 years', 'Rough line between osteotomy and half knee', 'info', 'Cost studies quoted in Insall & Scott favour osteotomy below 60 and a half knee above. It is a guide, not a wall.']
  ],
  look: ['Where is the pain? One finger or the whole hand?', ['Stress X-rays: does the bow correct, and is the other side thick?', 'This one film tells you if a half knee can work.']],
  act: [
    ['Leave a half knee slightly undercorrected.', 'If you push the leg into valgus, the healthy side takes the load and wears out.'],
    ['Active, under 60, bow leg, good range: think of an osteotomy.', 'It keeps the joint and allows heavy work.']
  ],
  flags: [
    ['Inflammatory arthritis: no osteotomy, no half knee.', 'The disease affects the whole lining, so the other compartments will follow.'],
    ['No bone-on-bone on the inner side: do not do a half knee.', 'With partial loss, pain relief is unreliable, and early revision is more common.']
  ],
  numbers: ['Half knee at 10 years: about 94% in expert hands.', 'Recovery after osteotomy: about 6 months.'],
  key: [
    ['Three questions decide: which compartment, is the ACL alive, does the bow correct?', 'Age and weight matter less than we used to think.'],
    ['Osteotomy moves the load. A half knee replaces the surface.', 'So the osteotomy needs some cartilage left, and the half knee needs none left on that side.'],
    ['A half knee is revised more often than a full knee in registries.', 'It is easier to revise, so surgeons do it earlier. Results are better in high-volume hands.'],
    ['Opening wedge raises the slope and lowers the patella.', 'This can make a later knee replacement harder.']
  ],
  glance: [
    cards('Four ways to avoid a full knee', ['Ruler', 'Osteotomy', 'Move the load to the good side', 'info'], ['CircleDashed', 'Half knee', 'Replace one side only', 'ok'], ['Circle', 'Patellofemoral', 'Replace the groove and the patella', 'ok'], ['Lock', 'Fusion', 'Stiff but strong. Last resort', 'danger']),
    sequence('How to choose', 'Point to the pain', 'Standing film', 'Stress film', 'ACL', 'Age and work', 'Decide'),
    dodont(['Take a long standing film', 'Correct to the plan, not more', 'Talk about a later TKR'], ['Do a half knee without an ACL', 'Overcorrect a half knee', 'Offer an osteotomy to a smoker without a talk'])
  ],
  mistakes: [
    ['Half knee for a painful knee with cartilage left', 'Pain stays, and revision comes early.', 'Wait until it is bone on bone. Treat without surgery first.'],
    ['Correcting a half knee to neutral or valgus', 'Arthritis on the other side.', 'Leave 2 to 3 mm of play. Do not release the MCL.'],
    ['Osteotomy with too little correction', 'The bow comes back, and so does the pain.', 'Plan the line on a long film. Check it in theatre.']
  ],
  from: 'Insall & Scott ch. 121, 126, 127, 129 and 130; Campbell ch. 7, pp. 411 and 426–427; AAOS 2022.',
  refs: ['aaos-knee-surgical-2022', 'aaos-knee-oa-2021', 'insall-6e-ch121', 'insall-6e-ch126', 'insall-6e-ch127', 'insall-6e-ch129', 'insall-6e-ch130', 'campbell-2021-ch7', 'apley10-knee-oa', 'lhf-2023'],
  verify: [
    'Age limits differ: Insall & Scott about 60 years for osteotomy, Apley about 55. Both are guides.',
    'Limits for a half knee differ: Campbell lists a bend of 90 degrees or more, the Oxford group 100 degrees under anaesthesia.',
    'Weight above 82 kg, age below 60 and heavy work were limits in 1989 (Kozinn and Scott). The Oxford group calls them unnecessary. Units still differ.',
    'Survival numbers come from the series quoted in the books. Expert centres do better than registries.',
    'Valgus target after osteotomy (3 to 6 degrees) is the classic teaching. Many surgeons now aim for less.'
  ],
  parts: [
    { id: 'choose', title: 'Which one fits?', refs: ['insall-6e-ch121', 'insall-6e-ch130', 'campbell-2021-ch7', 'aaos-knee-surgical-2022', 'apley10-knee-oa'], blocks: [
      table('Side by side', ['', 'Osteotomy', 'Half knee'], [
        ['Best patient', 'Under 60, active, non-smoker', 'Older, wants quick recovery'],
        ['Worn side', 'Inner, some cartilage left', 'Inner, bone on bone'],
        ['Bow', 'Comes from the bone', 'Comes from lost cartilage, and corrects on stress'],
        ['ACL', 'Can be weak', 'Must work'],
        ['After surgery', 'Bone must heal, about 6 months', 'Walks at once'],
        ['Sport and heavy work', 'Allowed', 'Light sport'],
        ['10 years', '67 to 90%', '89 to 98%'],
        ['Later TKR', 'Harder: slope, scar, plate', 'Usually simple, sometimes a wedge']
      ], 'Insall & Scott ch. 121, 129 and 130; Campbell ch. 7, pp. 411 and 426.'),
      rec('AAOS 2022', 'In mainly medial knee arthritis, a half knee may be used in place of a full knee replacement.', 'aaos-knee-surgical-2022', 'Moderate'),
      rec('AAOS 2022', 'Either a half knee or an osteotomy may be used for medial compartment arthritis.', 'aaos-knee-surgical-2022', 'Limited'),
      ifthen('Read the patient', [
        ['One finger on the inner joint line', 'Osteotomy or half knee', 'One compartment.'],
        ['Pain in front, stairs and squatting', 'Look at the patella', 'Patellofemoral arthritis.'],
        ['Whole hand over the knee', 'Full knee replacement', 'More than one compartment.'],
        ['Young, infection, no extensor, no muscle power', 'Fusion stays possible', 'Rare today, but strong.']
      ], 'Our summary of the chapters named above.')
    ] },
    { id: 'hto', title: 'Osteotomy', refs: ['insall-6e-ch121', 'aaos-knee-oa-2021'], blocks: [
      p('The bow leg presses on the worn side. Cut the bone, turn it by a few degrees, and the load walks over to the healthy side.'),
      quickFig('insall-121-3', 'Planning: lines from the hip and from the ankle meet at 62% of the width. The angle between them is the correction.', INSALL('121.3', '1326')),
      table('Fits or not?', ['Good', 'Bad'], [
        ['Under 60, active, not smoking', 'Over 60'],
        ['Only the inner side is worn', 'All three compartments, or painful patella'],
        ['Good movement', 'Stiff, or will not straighten'],
        ['Stable outer side', 'Inflammatory arthritis']
      ], 'Insall & Scott ch. 121, Table 121.1.'),
      table('Opening or closing wedge?', ['', 'Opening, inner side', 'Closing, outer side'], [
        ['How', 'Cut and open a gap', 'Take a wedge out'],
        ['Good', 'Easy to fine-tune, no fibula cut', 'Bone on bone, heals fast'],
        ['Bad', 'Gap must fill, slope goes up, patella goes down', 'Fibula, peroneal nerve, shorter leg'],
        ['10 years', '90%', '75%'],
        ['Plate removed', '71%', '48%']
      ], 'Insall & Scott ch. 121, pp. 1323–1335.'),
      fig('insall-121-5', 'Opening wedge: the gap in the tibia.', INSALL('121.5', '1327')),
      fig('insall-121-6', 'Measured wedges open it step by step.', INSALL('121.6', '1327')),
      warn('Valgus knee? The deformity sits in the femur. Then the femur is cut, and the line is placed at 48 to 50%, not at 62%.')
    ], more: [
      fig('insall-121-10', 'Valgus knee: the line is brought to the middle, 48 to 50%.', INSALL('121.10', '1332')),
      facts(
        ['Half the knees hold for 15 years or less.', 'Closing wedge: 95% at 5 years and 60% at 15 in one series. Tell the patient that a knee replacement will probably follow.'],
        ['Numb skin on the foot after a closing wedge: about 4%.', 'The peroneal nerve runs around the neck of the fibula.'],
        ['The hinge on the other side must not break.', 'It keeps the correction stable. Keep 5 to 10 mm of bone between the cut and the far cortex (Franulic 2023).']
      )
    ] },
    { id: 'uka', title: 'Half knee (UKA)', refs: ['insall-6e-ch127', 'insall-6e-ch129', 'insall-6e-ch130', 'campbell-2021-ch7'], blocks: [
      p('You replace only the worn inner side. Both cruciates stay. So the knee feels more like a knee.'),
      quickFig('insall-130-3', 'Stress films. A, the inner side is bone on bone. B, with valgus stress the bow corrects and the outer side stays thick. This knee fits.', INSALL('130.3', '1450')),
      table('Check before you say yes', ['Must have', 'Rules it out'], [
        ['Bone on bone on the inner side', 'Cartilage left there'],
        ['Working ACL and MCL', 'ACL gone'],
        ['Outer side full thickness on the stress film', 'Loss in the middle of the outer side'],
        ['Bow corrects', 'Fixed bow'],
        ['Straight, or less than 15 degrees missing', '15 degrees or more missing'],
        ['Bends to 100 degrees or more', 'Inflammatory arthritis, old osteotomy']
      ], 'Insall & Scott ch. 130, pp. 1449–1450; Campbell ch. 7, p. 426.'),
      fig('insall-130-1', 'Mobile-bearing half knee. The insert slides on a flat, polished tray.', INSALL('130.1', '1447')),
      fig('campbell-7-10', 'Fixed bearing (A) and mobile bearing (B).', CAMPBELL('7.10', '412')),
      table('Fixed or mobile insert?', ['', 'Fixed', 'Mobile'], [
        ['Contact', 'Small area, more pressure', 'Large area, little wear'],
        ['Technique', 'More forgiving', 'Gaps must match exactly'],
        ['Special problem', 'Wear of the plastic', 'The insert can jump out'],
        ['Long results', '98% at 10 years (Berger)', '94% at 10, 91% at 20 years (Oxford)']
      ], 'Insall & Scott ch. 129 and 130; Campbell ch. 7.'),
      otTips('Insall & Scott ch. 127, 129 and 130.',
        ['Do not release the MCL', 'The gap gives you the tension. The ligament must stay as it is.'],
        ['Leave 2 to 3 mm', 'Test at 0, 20 and 90 degrees with feeler gauges.'],
        ['Look at the ACL yourself', 'Pull it with a hook. If it is gone, change the plan to a full knee.'],
        ['Have the full knee on the trolley', 'Say this to the patient before surgery.'],
        ['Take out osteophytes in the notch', 'They cut the ACL later.']
      )
    ], more: [
      fig('insall-129-1', 'Before (A to C) and after (D, E) a fixed-bearing half knee.', INSALL('129.1', '1438')),
      fig('insall-127-8', 'Leave the axis just inside the middle: a small undercorrection.', INSALL('127.8', '1426')),
      fig('insall-130-19', 'What it should look like from the front.', INSALL('130.19', '1459')),
      fig('insall-130-20', 'And from the side.', INSALL('130.20', '1459')),
      fig('insall-130-26', 'The insert has jumped into the upper pouch. Gaps were not equal, or the MCL was hurt.', INSALL('130.26', '1466')),
      facts(['After a failed osteotomy a half knee does badly: 66% at 10 years against 96%.', 'The bone is already turned. The half knee then overcorrects the leg.'])
    ] },
    { id: 'pfa', title: 'Patellofemoral replacement', refs: ['insall-6e-ch126', 'campbell-2021-ch7'], blocks: [
      p('Only the groove and the patella are worn, and the rest of the knee is clean. This is often a woman in her fifties with a shallow groove.'),
      quickFig('insall-126-1', 'Top: advanced wear posterior to the patella, with a healthy joint line. Bottom: after replacement of the groove and patella only.', INSALL('126.1', '1411')),
      table('Fits or not?', ['Good', 'Bad'], [
        ['Wear only posterior to the patella, or a shallow groove', 'Wear in the main joint'],
        ['Pain on stairs, squatting, getting up', 'Pain along the joint line'],
        ['Straight leg', 'Valgus over 8 or varus over 5 degrees'],
        ['Bends to 120 degrees or more', 'Missing 10 degrees of extension or more'],
        ['Normal patellar height', 'Low patella, inflammatory arthritis, high BMI']
      ], 'Campbell ch. 7, p. 427; Insall & Scott ch. 126.'),
      fig('insall-126-6', 'Groove and patella replaced. Both condyles are untouched.', INSALL('126.6', '1414')),
      facts(['Good results in 66 to 100% at 3 to 17 years.', 'The wide range shows how much depends on the choice of patient. Failures come mostly from arthritis in the main joint later.'])
    ] },
    { id: 'talk', title: 'What to tell the patient', refs: ['aaos-knee-surgical-2022', 'insall-6e-ch121', 'insall-6e-ch130'], blocks: [
      table('In plain words', ['They ask', 'You say'], [
        ['Will it last?', 'Osteotomy: often 10 years. Half knee: most last 10 to 15 years'],
        ['Can I sit on the floor?', 'Osteotomy: usually yes. Half knee: often, but deep squatting wears it'],
        ['Why not a full knee now?', 'You lose less bone and keep your ligaments. A full knee is still possible later'],
        ['What if you find more wear?', 'Then I do a full knee in the same operation, if you agree now']
      ], 'Our wording, based on the chapters named above.'),
      remember(['ONE SIDE, ONE ACL, ONE FINGER', 'One side worn, one working ACL, pain under one finger: think half knee.']),
      link('/topic/tkr-indications-guide', 'TKR: when to operate'), link('/topic/knee-oa-nonoperative-guide', 'Knee OA without surgery')
    ] }
  ]
});
