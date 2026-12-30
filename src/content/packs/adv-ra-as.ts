import { SCOTT_FIG as SCOTT } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, rec, sequence, table, warn } from './kit';

const OOMMEN = (n: number) => `Courtesy: Oommen AT, Hariharan TD, Chandy VJ, et al. World J Orthop 2021;12(12):970–982, Figure ${n}. CC BY-NC 4.0.`;

export const advRaAs = pack({
  id: 'adv-ra-as-guide', title: 'Rheumatoid Arthritis and Ankylosing Spondylitis', place: 'commonAdvanced', updated: '2026-12-23',
  summary: 'What changes in TKR for rheumatoid arthritis and THR for ankylosing spondylitis: medicines, neck, contracture, cysts, fused hip and the stiff spine',
  aliases: ['rheumatoid arthritis TKR', 'RA knee replacement', 'ankylosing spondylitis THR', 'AS hip', 'fused hips AS', 'bamboo spine hip replacement', 'methotrexate before surgery', 'biologic before surgery', 'adalimumab', 'infliximab', 'etanercept', 'rituximab', 'tofacitinib', 'JAK inhibitor surgery', 'DMARD perioperative', 'inflammatory arthritis arthroplasty', 'juvenile arthritis'],
  badges: ['ACR/AAHKS 2022', 'Scott', 'Vellore review 2021'],
  basis: 'ACR/AAHKS guideline 2022 · Scott TKA manual ch. 9 · Oommen, World J Orthop 2021 · Zhao, Global Spine J 2021 · Campbell ch. 3',
  tagline: 'Osteoarthritis makes hard bone and tight ligaments. Rheumatoid makes soft bone and loose ligaments. Spondylitis makes everything stiff. Three patients, three plans.',
  stats: [
    ['Day 14', 'Restart the biologic, if the wound is healed', 'op', 'Stitches out, no redness, no drainage, no infection elsewhere (ACR/AAHKS 2022).'],
    ['100%', 'Rheumatoid knees: main parts in place at 10 years', 'ok', '81 knees of one expert (Scott), except 2% metal-backed patellae.'],
    ['Under 10°', 'Pelvis movement, standing to sitting, in spondylitis', 'warn', 'The spine is fused, so the hip must do all the bending.'],
    ['13%', 'Extra bone after THR in spondylitis', 'warn', 'Dislocation 1.9 to 2.9%, fracture in the operation 4.3%, stiff again 6%.']
  ],
  look: [
    ['Neck: flexion and extension films in rheumatoid.', 'C1 may slip. In spondylitis the neck is fused, and the tube is difficult.'],
    ['Which medicine, and when was the last dose?', 'The operation date follows the injection date.']
  ],
  act: [
    ['Methotrexate: go on. Biologic: skip one cycle.', 'Stopping methotrexate brings a flare. The biologic lowers the defence against infection.'],
    ['Rheumatoid knee: resurface the patella and clean every cyst.', 'Cartilage left behind can bring the synovitis back.'],
    ['Spondylitis hip: cut the neck in place. Do not twist.', 'A fused, thin femur breaks when you try to dislocate it.']
  ],
  flags: [
    ['Fused spine with a pelvis rolled back: do not add anteversion.', 'Standing, the cup already looks forward. More, and the hip goes out at the front.'],
    ['Swollen rheumatoid TKR with many cells: exclude infection first.', 'A flare can give 20,000 to 30,000 cells too, but the neutrophils stay below the high 90s.']
  ],
  numbers: ['JAK tablets: stop 3 days before.', 'Steroid: usual daily dose, no extra.'],
  key: [
    ['Do the operation when the next biologic dose would be due.', 'The drug is lowest at that time. You lose one dose, not two.'],
    ['In rheumatoid a small bend may be left.', 'Rule of one third: the last third comes out later with exercise, because it is soft tissue, not bone.'],
    ['In spondylitis patients come for movement, not for pain.', 'Two fused hips under a fused spine mean that they cannot sit.']
  ],
  glance: [
    cards('Three knees and hips', ['Bone', 'Osteoarthritis', 'Hard bone, tight side', 'info'], ['Droplet', 'Rheumatoid', 'Soft bone, slack ligament', 'warn'], ['Lock', 'Spondylitis', 'Fused hip and spine', 'danger']),
    sequence('Before the date is fixed', 'Which drug?', 'Last dose', 'Skip one cycle', 'Operate', 'Wound dry, day 14', 'Restart'),
    dodont(['Keep methotrexate and the usual steroid', 'Fix cup with extra screws in soft bone', 'Plan prevention of extra bone in spondylitis'], ['Force a stiff neck for the tube', 'Lever on rheumatoid bone', 'Judge the cup only by the table'])
  ],
  mistakes: [
    ['All rheumatoid drugs stopped weeks before', 'A flare, stiff joints and no rehabilitation.', 'Only biologics, JAK tablets and a few lupus drugs are paused.'],
    ['Usual cup angle in a fused spine', 'The hip goes out at the front when the patient stands.', 'Films standing and sitting. Then set the cup for the standing pelvis.'],
    ['Cement packed on a cyst with its lining', 'A dark line grows around it and the part loosens.', 'Scrape to clean bone, then graft.']
  ],
  from: 'ACR/AAHKS 2022; Scott ch. 9; Oommen 2021.',
  refs: ['acr-aahks-periop-2022', 'scott-tka-3e-ch9', 'scott-tka-3e-ch10', 'as-tha-2021', 'as-pso-2021', 'campbell-2021-ch3'],
  verify: [
    'Removed "protrusio about 17%" (not found in Campbell or the cited case series). Replaced by Campbell\'s Sloof result (90% survival at 12 years).',
    'ACR/AAHKS 2022: all recommendations are conditional and rest on low or moderate evidence. Timings here are from the summary table on the AAHKS site.',
    'JAK inhibitors: 3 days before surgery in 2022. Older texts still say 7 days.',
    'PCL in rheumatoid: Scott keeps it with good 10-year results. Laskin found late instability and prefers a PS knee. Both are shown.',
    'Cemented or cementless in spondylitis: the review found good long-term results with both.'
  ],
  parts: [
    { id: 'drugs', title: 'Medicines: the calendar', refs: ['acr-aahks-periop-2022'], blocks: [
      p('Take the dosing interval of the drug and add one week. That is when you operate. A drug given every 4 weeks means surgery in week 5.'),
      table('Rheumatoid, spondylitis, psoriatic arthritis', ['Medicine', 'Given', 'Operate'], [
        ['Methotrexate, leflunomide, sulfasalazine, hydroxychloroquine, apremilast', 'Daily or weekly', 'Any time. Do not stop'],
        ['Etanercept', 'Every week', 'Week 2'],
        ['Adalimumab', 'Every 2 weeks', 'Week 3'],
        ['Infliximab', 'Every 4, 6 or 8 weeks', 'Week 5, 7 or 9'],
        ['Secukinumab, ixekizumab', 'Every 4 weeks', 'Week 5'],
        ['Tocilizumab', 'Weekly or every 4 weeks', 'Week 2 or 5'],
        ['Abatacept', 'Weekly or monthly', 'Week 2 or 5'],
        ['Ustekinumab', 'Every 12 weeks', 'Week 13'],
        ['Rituximab', 'Every 4 to 6 months', 'Month 7'],
        ['Tofacitinib, baricitinib, upadacitinib', 'Daily', 'Day 4 (3 days off)']
      ], 'ACR/AAHKS 2022, summary table (aahks.org).'),
      rec('ACR/AAHKS 2022', 'Continue the usual daily steroid dose. Do not give extra high doses on the day of surgery.', 'acr-aahks-periop-2022'),
      facts(
        ['Restart when the wound is healing, about day 14.', 'Stitches out, no swelling, redness or drainage, no infection elsewhere.'],
        ['Severe lupus is the exception.', 'There the lupus drugs go on, because a flare can destroy an organ. Plan it with the rheumatologist.'],
        ['Steroid since childhood, or adrenal disease: tell the anaesthetist.', 'These patients may still need extra steroid. The rule above was not made for them.']
      ),
      link('/topic/preop-evaluation-guide', 'All other medicines', 'Blood thinners, diabetes, heart')
    ] },
    { id: 'ra-knee', title: 'The rheumatoid knee', refs: ['scott-tka-3e-ch9', 'scott-tka-3e-ch10'], blocks: [
      p('The knee is often valgus, bent, and soft like chalk. The synovium is the enemy, not the osteophyte. These knees do very well when you are gentle.'),
      quickFig('scott-9-7-osteopenia', 'Bone as thin as this breaks under a retractor or a hard hammer blow.', SCOTT('9.7')),
      table('What is different', ['Point', 'Osteoarthritis', 'Rheumatoid'], [
        ['Contracture', 'Bone block behind', 'Inflamed soft tissue'],
        ['Ligaments', 'Tight on one side', 'Stretch out with time'],
        ['Patella', 'May be left in chosen cases', 'Resurface always'],
        ['Cysts', 'Small', 'Large. Scrape and graft'],
        ['Fit of the insert', 'Normal', 'On the tighter side, small first cuts'],
        ['Hip on the same side', 'Sometimes', 'Often. Film it']
      ], 'Scott ch. 9.'),
      ifthen('Bent knee in rheumatoid (measured under anaesthesia)', [
        ['Under 15°', 'Normal cut, strip the posterior capsule if needed', 'Soft tissue gives way.'],
        ['15 to 45°', '2 mm more distal femur for every further 15°', 'Never more than 13 mm in all, or you reach the ligament origins.'],
        ['45 to 60°', 'Think of stretching and plaster first. PS knee', 'The PCL is part of the contracture.'],
        ['Over 60°', 'The same, with a constrained knee ready', 'The joint line has moved up, so the knee is loose in bending.']
      ], 'Scott ch. 9.'),
      fig('scott-9-2-cyst', 'Large cyst filled with cement only. A dark line has formed (arrows) and the part is loose.', SCOTT('9.2')),
      facts(
        ['PS or CR? Both are used.', 'Scott keeps the PCL: 10-year results were excellent when the knee was not left slack. Others change to PS because the PCL may stretch.'],
        ['Cement or not? A cementless femur lasted 19 years in one of Scott’s patients.', 'It is possible, but he shows it as a long follow-up of one patient, not as a rule.'],
        ['Aim for 105 degrees of bend or more.', 'That is what it takes to rise from a chair without pushing up. Sore hands and shoulders cannot help. Plan a platform crutch too.'],
        ['Lift the leg gently while you paint it.', 'With a stiff hip above, Scott has seen the femur break just above the knee during preparation.'],
        ['Never notch the anterior femur.', 'Stress fractures after a notch were first noted in rheumatoid patients. If it happens, think of a long stem.'],
        ['Red, active synovium at surgery: take it out.', 'Quiet synovium can stay.']
      ),
      link('/topic/adv-bilateral-guide', 'Hip or knee first?'), link('/topic/tka-deformity-correction', 'Contracture, step by step')
    ] },
    { id: 'as-hip', title: 'The fused hip in spondylitis', refs: ['as-tha-2021', 'campbell-2021-ch3'], blocks: [
      p('Usually a young man, both hips, both stiff. In 40% bone has already grown across the joint. The operation is technically hard, but few operations change a life so much.'),
      fig('as-1-fused', 'Man of 43. Both hips are fused: bone lines run across the joint.', OOMMEN(1)),
      fig('as-2-after', 'The same man after THR on both sides.', OOMMEN(2)),
      how(
        ['Airway plan', 'Stiff neck and stiff chest. Talk to the anaesthetist early.', 'Lung capacity is low because the ribs do not move.'],
        ['Release for the direction of the contracture', 'Bent hip: anterior capsule. Leg stuck outwards: lateral side and iliotibial band.', 'A new joint does not move if the soft tissue stays short.'],
        ['Cut the neck in place', 'Protect the trochanter and the posterior wall.', 'No dislocation is possible in a fused hip.'],
        ['Find the true floor', 'Ream into the head until you see soft fatty tissue.', 'The pulvinar is the only soft landmark left. Without it you ream too deep or too high.'],
        ['Cup on the rim, screws if the bone is soft', 'Graft the floor when there is protrusio (Campbell: impaction grafting survived 90% at 12 years in rheumatoid protrusio, Sloof).', 'Unused bone is weak.'],
        ['Wash out all bone dust', 'Gentle with muscle.', 'Bone dust seeds new bone.']
      ),
      warn('No trochanteric osteotomy just for a better view. In spondylitis it was linked with more extra bone and hips that fused again.')
    ], more: [
      fig('as-7-protrusio', 'Protrusio on both sides. Graft from the head on the floor, cup on the rim. Right: healed at 1 year.', OOMMEN(7)),
      fig('as-9-ho', 'Extra bone (Brooker 3) on the left side at follow-up. The hip still works well.', OOMMEN(9)),
      facts(['Extra bone: plan prevention before surgery.', 'Spondylitis is a high-risk group in Campbell. An NSAID or a single low dose of radiation are the two ways.']),
      link('/classifications/brooker', 'Brooker grade')
    ] },
    { id: 'spine', title: 'Cup in a fused spine', refs: ['as-tha-2021', 'as-pso-2021'], blocks: [
      p('Normally the pelvis rolls back when you sit, and the cup opens to make room for the thigh. In spondylitis the pelvis and spine are one block. The cup stays as you put it, standing and sitting.'),
      fig('as-5-spine', 'Same patient standing and sitting, before and after THR. The angle of the sacrum changes by less than 10 degrees.', OOMMEN(5)),
      ifthen('Read the side film, standing and sitting', [
        ['Pelvis fixed, rolled back (stuck sitting)', 'Less anteversion than usual', 'Standing, the cup faces forward too much. The neck hits behind and the head leaves at the front.'],
        ['Pelvis fixed, upright (stuck standing)', 'Do not reduce it', 'In sitting the cup does not open. The neck hits in front and the head leaves at the back.'],
        ['Fused spine, any type', 'Think of dual mobility', 'More free movement before the neck hits.']
      ], 'Oommen 2021. The second line follows the rule on our page about the pelvis.'),
      facts(
        ['Spine correction planned as well? Tell each other.', 'After straightening the lumbar spine the cup anteversion on standing films fell from 19 to 6 degrees on average (20 patients).'],
        ['A severe hunch may be corrected before the hips.', 'The cup is then set for the final pelvis. Most patients still have the hips first, because they want to sit and walk.']
      ),
      otTips('Oommen 2021.', ['Lying on the side is not the standing pelvis', 'Look at the standing film again before you set the cup.'], ['Cannot sit for the film?', 'Common with fused hips. The standing film alone already shows a rolled-back pelvis.']),
      pearl('In spondylitis both hips are bad in 50 to 90%. Look at the other side on the first day.'),
      link('/topic/thr-spinopelvic-guide', 'Pelvis sitting and standing', 'The full explanation'), link('/tools/spinopelvic', 'Spinopelvic numbers')
    ] }
  ]
});
