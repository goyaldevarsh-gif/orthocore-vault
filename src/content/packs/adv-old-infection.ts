import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

export const advOldInfection = pack({
  id: 'adv-old-infection-guide', title: 'TKR or THR After Old Infection or TB', place: 'commonAdvanced', updated: '2026-12-23',
  summary: 'The joint was infected once, by pus or by tuberculosis. Is it quiet now, how to prove it, one stage or two, how long the drugs, and how often it comes back',
  aliases: ['arthroplasty after septic arthritis', 'TKR after septic arthritis', 'THR after septic arthritis', 'tuberculosis knee replacement', 'TB hip replacement', 'TB knee TKR', 'tubercular arthritis arthroplasty', 'healed TB hip', 'anti-tubercular therapy before THR', 'ATT', 'reactivation', 'quiescent infection', 'evolutive septic arthritis', 'spacer native joint'],
  badges: ['Hip TB: 855 patients', 'Knee TB: 75 knees', 'Campbell'],
  basis: 'Zheng 2025 (hip TB review) · Nizar 2024 (knee TB review) · Li 2016 (two-stage hip TB) · Portier 2022 · Xu 2019 · Campbell ch. 3',
  tagline: 'An old infection may be dead, asleep or awake. A normal ESR does not tell you which one. So ask, aspirate, biopsy, and send the tissue even when everything looks clean.',
  stats: [
    ['6×', 'Risk of infection of the new joint after old septic arthritis', 'danger', 'In knees 6.1 times, 9% at 10 years, against knees with plain arthritis (Bettencourt, quoted by Portier 2022).'],
    ['84–89%', 'Two-stage success when the joint is still infected', 'warn', '74 hips and knees, about 5 years (Xu 2019). Another series reached 91 to 92%.'],
    ['34 of 855', 'Hip TB that woke up after THR', 'ok', '38 studies together, 4% (Zheng 2025).'],
    ['10 of 75', 'Knee TB that woke up after TKR', 'warn', 'Nearly all had no TB drugs before the operation (Nizar 2024).']
  ],
  look: [
    ['Old scars, sinus, childhood drip or plaster, fused joint?', 'Patients often forget. The scar does not.'],
    ['TB in the past, how many months of drugs, finished or not?', 'A long course with several drugs is what keeps it quiet (Zheng 2025).']
  ],
  act: [
    ['Aspirate every joint with a past infection.', 'It found live bacteria in patients with no symptoms (Portier 2022).'],
    ['Take several samples in the operation, TB culture and histology too.', 'In 16% something grew. Without a TB request the laboratory will not look for it.'],
    ['Active pus or a sinus: two stages.', 'A sinus in TB usually means a second germ, most often Staph. aureus.']
  ],
  flags: [
    ['Normal ESR and CRP do not exclude infection.', 'Before the second stage they were hardly better than tossing a coin (area under the curve 0.58 to 0.62).'],
    ['No TB drugs before surgery in a known TB joint: do not start.', 'This is the clearest difference between knees that stayed quiet and knees that did not.']
  ],
  numbers: ['TB drugs: at least 2 weeks before, 6 to 18 months after.', 'Childhood pus quiet for 10 years: no relapse in 170 hips.'],
  key: [
    ['For pus, how long you wait matters less than how clean it is.', 'In 207 joints no safe number of months was found. Two years is the old rule, many now accept shorter.'],
    ['For TB, the drugs do the main work.', 'The TB germ makes little slime on metal. So a new joint can survive when drugs are given for long enough.'],
    ['New infections after septic arthritis are often a new germ.', 'The patient and the scar are weak, not only the old germ. Correct sugar, skin and nutrition as well.']
  ],
  glance: [
    cards('Dead, asleep or awake?', ['CircleCheck', 'Dead', 'Years quiet, sterile tap', 'ok'], ['Moon', 'Asleep', 'Hole on the film, cells in tissue', 'warn'], ['Flame', 'Awake', 'Pus, sinus, warm joint', 'danger']),
    sequence('The work-up', 'History and scars', 'ESR and CRP', 'Film and MRI', 'Aspirate', 'Biopsy if TB possible', 'Decide: one or two stages'),
    dodont(['Send samples from every old infection', 'Hold the antibiotic until the samples are out, if you need the germ', 'Continue TB drugs after surgery'], ['Trust a normal ESR', 'Close a sinus over a new joint', 'Stop TB drugs because the X-ray looks good'])
  ],
  mistakes: [
    ['ESR normal, so it is safe', 'A sleeping infection meets new metal.', 'Tap, tissue and frozen section. Any one positive means two stages.'],
    ['TB drugs started after the histology report', 'The germ had weeks alone with the implant.', 'Biopsy before the replacement when TB is possible.'],
    ['Standard implants only on the table', 'Canal small and twisted, socket too shallow, femur breaks.', 'CT, small stems, graft and long skin planning.']
  ],
  from: 'Campbell ch. 3, p. 252; Portier 2022; Xu 2019; Nizar 2024; Zheng 2025.',
  refs: ['tb-tha-2025', 'tb-tka-2024', 'tb-tha-2016', 'sa-tja-2022', 'sa-two-stage-2019', 'sa-two-stage-2021', 'campbell-2021-ch3', 'parvizi-pji-2014'],
  verify: [
    'Zheng 2025 was read as a published summary, not as the full text.',
    'Nizar 2024: the text says that none of the 10 knees with a relapse had drugs before surgery. Its own table shows one that had them, and one where it is not stated. We write “nearly all”.',
    'TB drugs before surgery: 2 weeks in the hip reviews, 3 months or more in several knee series. The length after surgery runs from 6 to 18 months.',
    'No doses are given. Drug choice depends on the culture and on resistance.'
  ],
  parts: [
    { id: 'quiet', title: 'Is it really quiet?', refs: ['campbell-2021-ch3', 'sa-tja-2022', 'sa-two-stage-2019'], blocks: [
      p('Three patients come with the same stiff joint. In one the infection died 30 years ago. In one it sleeps in a small bone hole. In one it was never cured. The film often looks the same.'),
      table('Clues', ['Looks quiet', 'Be suspicious'], [
        ['Solid fusion, even bone lines across the joint', 'Dark holes with a white, uneven border'],
        ['Many years without pain or fever', 'Pain at night, new swelling'],
        ['Clean old scar', 'Scar that opens, sinus'],
        ['MRI without marrow signal', 'MRI with fluid or marrow change'],
        ['Sterile fluid', 'Many cells, or a germ']
      ], 'Campbell ch. 3, p. 252; Portier 2022.'),
      facts(
        ['MRI found every active infection in one study of old bone infection.', 'Quoted in Campbell. It is the best picture test here.'],
        ['ESR, CRP and IL-6 together: area under the curve 62%.', 'Before the second stage they could not tell a quiet joint from a still infected one (Xu 2019, 74 patients). 50% would be a coin toss. Do not rely on blood tests alone.'],
        ['Frozen section in the operation.', 'Many neutrophils under the microscope: stop, clean, put in a spacer.']
      ),
      link('/topic/pji-diagnosis-guide', 'How to diagnose joint infection', 'Tests and cut-offs')
    ] },
    { id: 'pus', title: 'After septic arthritis', refs: ['sa-tja-2022', 'sa-two-stage-2019', 'sa-two-stage-2021', 'campbell-2021-ch3'], blocks: [
      ifthen('One stage or two?', [
        ['Quiet for years, all tests clean', 'One stage, with samples', 'In 170 hips after childhood infection none relapsed after 10 quiet years.'],
        ['Treated some months ago, joint destroyed', 'Aspirate. Clean: one stage. Doubt: two', '87% of experts accept 3 months as the shortest wait. No fixed interval was proven.'],
        ['Still active', 'Two stages with a spacer', 'New metal in pus is colonised at once.']
      ], 'Campbell ch. 3; Portier 2022 (consensus of 2019).'),
      table('Two stages in active septic arthritis', ['', 'Xu 2019', 'Russo 2021'], [
        ['Patients', '74', '47'],
        ['Hip without infection', '89%', '92%'],
        ['Knee without infection', '84%', '91%']
      ]),
      facts(['Old age, a high CRP and a resistant germ: more failures.', 'The resistant germ counted most by far (Xu 2019).'], ['The time between the two stages was about 14 weeks.', 'With at least 2 weeks of antibiotic through the vein and 4 weeks after that (Russo 2021).']),
      fig('sa-2-survival', 'Joints without infection after replacement for old septic arthritis. The curve still falls after 5 years: follow these patients for life.', 'Courtesy: Portier E, Zeller V, Kerroumi Y, et al. J Bone Jt Infect 2022;7:81–90, Figure 2. CC BY 4.0.'),
      facts(['Expect difficult bone.', 'After childhood infection the femur is small and turned forward, the head is gone, the skin is thin. The poor results come from this, not from infection (Campbell).']),
      link('/topic/pji-treatment-guide', 'Spacer and second stage'), link('/topic/arthroplasty-antibiotics-guide', 'Antibiotics')
    ] },
    { id: 'tb-hip', title: 'Tuberculosis of the hip', refs: ['tb-tha-2025', 'tb-tha-2016', 'campbell-2021-ch3'], blocks: [
      p('The hip is the second commonest bone site of TB after the spine. A THR is possible even in active disease, if three things come together: diagnosis from tissue, drugs before and after, and a real clean-out.'),
      quickFig('tb-hip-2-stages', 'a, right hip destroyed by TB. b, CT with a sinus into the pelvis (arrow). c, head removed, antibiotic spacer. d, THR months later. e, four years later, quiet.', 'Courtesy: Li L, Chou K, Deng J, et al. J Orthop Surg Res 2016;11:38, Figure 2. CC BY 4.0.'),
      table('One stage or two?', ['One stage', 'Two stages'], [
        ['Quiet, or active but dry', 'Sinus or abscess'],
        ['All dead tissue can be removed', 'Joint destroyed, clean-out not complete'],
        ['Germ and sensitivity known', 'Second germ present'],
        ['Most patients in the reviews', 'All 9 with advanced disease stayed quiet']
      ], 'Campbell ch. 3, p. 252; Li 2016; Zheng 2025.'),
      how(
        ['Tissue first', 'Biopsy, TB culture and sensitivity.', 'Resistant strains exist. The culture tells which drugs will work (Campbell).'],
        ['Drugs for 2 weeks or more', 'Started with the physician.', 'It lowers the number of live germs before bone is opened.'],
        ['Radical clean-out', 'All soft, cheesy and dead tissue, and the sinus tract.', 'Drugs do not reach dead bone.'],
        ['Implant', 'Cemented or not: both worked.', 'Bone quality decides, not the germ.'],
        ['Drugs for 6 to 18 months after', 'Watch liver, ESR and CRP.', 'Long treatment with several drugs is what prevents relapse (Zheng 2025). 6 to 18 months after surgery is from the review quoted in Campbell (Tiwari).']
      ),
      facts(['Relapse is not the end of the joint.', 'The TB germ sticks badly to metal. Cleaning and drugs often save the implant (Campbell).'])
    ] },
    { id: 'tb-knee', title: 'Tuberculosis of the knee', refs: ['tb-tka-2024', 'parvizi-pji-2014'], blocks: [
      p('The knee is less forgiving than the hip. The studies are few and small: six papers, 75 knees.'),
      table('What the 75 knees teach', ['Point', 'Finding'], [
        ['Relapse', '10 of 75. Nearly all without TB drugs before surgery'],
        ['Two stages', 'None of 16 relapsed (spacer, or clean-out first)'],
        ['Found only after the operation', '9 of 75'],
        ['ESR', 'Normal in all 6 knees of one series, high in all 10 of another'],
        ['Movement', 'About 60° before, 90 to 100° after']
      ], 'Nizar 2024. Two-stage knees: 12 of Oztürkmen and 4 of Zeng.'),
      ifthen('Plan', [
        ['Quiet for a year or more', 'One stage, drugs around the operation', 'Relapse was more likely after only 3 to 4 quiet months (Kim).'],
        ['Active, but soft tissue good', 'Drugs first, then one or two stages', 'Opinions differ. The clean-out must be complete.'],
        ['Abscess, sinus or poor skin', 'Two stages', 'Clean and cover first, the implant later.']
      ], 'Nizar 2024.'),
      warn('Painful, stiff TKR with negative cultures and a patient from a TB area: ask for TB culture and histology. Ordinary cultures never show it.'),
      otTips('Campbell ch. 3, p. 252; Li 2016.', ['Use the old scar, cut out the whole sinus', 'Bring healthy edges together. Plan a flap before surgery if the skin is thin.'], ['Label the TB samples yourself', 'Dry pot for culture, formalin for histology. Tissue in formalin cannot be cultured.']),
      pearl('Write the end date of the TB drugs on the discharge card. The patient will feel well long before that date.'),
      link('/topic/thr-special-hips-guide', 'Other special hips'), link('/topic/complex-primary-guide', 'Complex primary')
    ] }
  ]
});
