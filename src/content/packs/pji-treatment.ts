import { CAMPBELL_HIP_FIG as HIP, INSALL_FIG as INSALL, PJI_FIG as PJI } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const pjiTreatment = pack({
  id: 'pji-treatment-guide', title: 'PJI: Keep It, Change It, or Two Steps', place: 'complications', updated: '2026-12-23',
  summary: 'DAIR, one-stage and two-stage revision: who gets which, how to do each, how long antibiotics, and what remains when all fails',
  aliases: ['DAIR', 'debridement antibiotics implant retention', 'one-stage revision', 'single-stage', 'two-stage revision', 'spacer', 'antibiotic cement', 'PROSTALAC', 'KLIC score', 'CRIME80', 'reimplantation', 'suppression', 'Girdlestone', 'resection arthroplasty', 'arthrodesis', 'amputation', 'rifampicin', 'DATIPO', 'OVIVA', 'INFORM trial', 'infected TKR treatment'],
  badges: ['BOA 2024', 'ICM 2025', 'DATIPO', 'INFORM', 'Campbell'],
  basis: 'BOA SpecS PJI (2024) · ICM 2025 (Nordic review, Acta Orthop 2026) · DATIPO (NEJM 2021) · OVIVA (NEJM 2019) · INFORM (BMJ 2022) · Campbell (2021) ch. 3, pp. 274–277 · Insall & Scott 6th ed. ch. 172 · Springer & Parvizi ch. 11–16',
  tagline: 'Two questions decide: is the implant firm, and how old is the slime?',
  stats: [
    ['30 days', 'Symptoms longer than this: do not keep the implant', 'warn', 'Biofilm is then old and strong. Earlier is better: for S. aureus even 2 days matter.'],
    ['12 weeks', 'of antibiotics beat 6 weeks', 'op', 'DATIPO: infection persisted in 18.1% after 6 weeks and 9.4% after 12.'],
    ['75 = 75', 'Function after one or two stages, hip', 'ok', 'INFORM: WOMAC at 18 months 75.2 and 75.7. One stage was better at 3 months.'],
    ['85 to 95%', 'Success of two stages in the knee', 'ok', 'Insall & Scott. In reality some patients never reach the second stage and are not counted.']
  ],
  look: ['Loose or firm?', 'Sinus? Skin good enough to close?', 'Bug known? Drug that works?'],
  act: [
    ['Discuss every case in a team: surgeon, microbiologist, plastic surgeon.', 'The first operation has the best chance. A failed one makes the next harder.'],
    ['In DAIR change every loose part: insert, head, liner.', 'Slime sits below the insert, and only without it can you reach the back of the knee.']
  ],
  flags: [
    ['Arthroscopic washout is no treatment.', 'BOA: only to save a life or gain time. You cannot change the insert or clean the back.'],
    ['Do not treat a chronic infection with DAIR.', 'It fails in most, and wastes the good first chance.']
  ],
  numbers: ['Spacer cement: 4 to 6 g antibiotic per 40 g. For fixing an implant: under 2 g.', 'Two-stage: 90-day death 2.6% in a series of over 10,000 (Campbell).'],
  key: [
    ['Cutting is the treatment. The antibiotic helps.', 'No drug saves dead tissue. Cut until it bleeds.'],
    ['One stage is a full tumour-like operation, not a quick one.', 'It works because everything infected goes out in one day.'],
    ['Tablets can be as good as drips.', 'OVIVA: failure 13.2% with tablets, 14.6% with a drip. The bug must be sensitive and the drug must reach bone.'],
    ['Normal CRP does not prove cure.', 'And a high one does not prove failure. Look at the trend and the patient.']
  ],
  glance: [
    cards('Three roads', ['Shield', 'DAIR', 'Young infection, firm implant', 'ok'], ['RefreshCw', 'One stage', 'Known bug, good skin', 'info'], ['Repeat', 'Two stages', 'Unknown bug, bad skin, sick', 'warn']),
    sequence('Two stages', 'Out', 'Cut', 'Spacer', 'About 6 weeks drug', 'Check', 'New joint'),
    dodont(['Second table and new drapes for the new implant', 'Cement cones into the canals too'], ['Tubes and irrigation left inside', 'High-dose cement to fix an implant'])
  ],
  mistakes: [
    ['DAIR on a loose implant', 'Slime lives between cement and bone. It cannot be reached.', 'Test every part by hand. Loose means out.'],
    ['A sinus closed with antibiotics', 'It opens again next month, now with a resistant bug.', 'Revision, sinus cut out.'],
    ['Spacer and forget', 'Subluxation, bone loss, stiff scar.', 'Date for the second stage on the day of the first.']
  ],
  from: 'BOA SpecS 2024; ICM 2025 (Nordic review); Bernard 2021 (DATIPO); Li 2019 (OVIVA); Blom 2022 (INFORM); Campbell ch. 3, pp. 274–277; Insall & Scott ch. 172, pp. 1920–1926; Springer & Parvizi ch. 11 and 12.',
  refs: ['swiss-ims-2016', 'boa-specs-pji-2024', 'boast-pji-2023', 'icm-2025-nordic', 'datipo-2021', 'oviva-2019', 'inform-2022', 'campbell-2021-ch3', 'insall-6e-ch172', 'parvizi-pji-2014'],
  verify: [
    'Second source added (Swiss guideline 2016, ch. 7.3). Its algorithm keeps the implant only if all four hold: symptoms for 3 weeks or less, a stable implant, no sinus or severe soft-tissue damage, and an organism sensitive to a drug that works on biofilm. Otherwise remove: one stage if the soft tissue is intact; two stages with a spacer and a short interval of 2 to 4 weeks if the soft tissue is damaged or there is a sinus; two stages with no spacer and an interval of at least 8 weeks for resistant or hard-to-treat organisms (enterococci, small-colony variants, quinolone-resistant Pseudomonas, multi-resistant organisms, fungi); suppressive antibiotics if the patient is too ill for surgery. The authors quote a success rate of at least 80 to 90% when the algorithm is followed. They do not exchange mobile parts at DAIR on their own data, which differs from the view of most experts. The 3-week window is shorter than the 4 weeks on this page; local protocol decides.',
    'The 30-day limit for DAIR comes from old series (Insall & Scott). Campbell says 5 days to 3 months is discussed. ICM 2025 only says “acute infection with stable implants”.',
    'DATIPO groups by operation are small and exploratory. DAIR: 30.7% against 14.5%. One stage: 4.0% against 2.8%.',
    'INFORM was in hips only. In the knee no such trial was read by us.',
    'KLIC and CRIME80 failure rates are from the ICM figure in Campbell. Other countries found different rates. They warn, they do not decide.',
    'Antibiotic names and doses are not given here on purpose. The microbiologist decides. ICM 2025: the value of rifampicin is not settled.',
    'High-dose antibiotic cement can harm kidneys and hearing. Watch creatinine.'
  ],
  parts: [
    { id: 'choose', title: 'Which road?', refs: ['boa-specs-pji-2024', 'icm-2025-nordic', 'campbell-2021-ch3'], blocks: [
      p('Think of a stain on a shirt. Fresh: wash it. Old: change the shirt. If the cupboard is dirty too: clean the cupboard, wait, then buy a new shirt.'),
      ifthen('Choose', [
        ['Less than about 4 weeks, firm implant, no sinus', 'DAIR'],
        ['Good joint, sudden infection from the blood, firm', 'DAIR, soon'],
        ['Late, one known sensitive bug, good skin, fit patient', 'One stage may fit'],
        ['Late, bug unknown, fungus or resistant, bad skin, septic', 'Two stages'],
        ['One stage failed', 'Two stages'],
        ['Too ill for big surgery, bug sensitive', 'Tablets for life to keep it quiet'],
        ['Many failures, no bone, no muscle', 'Fusion, resection or amputation']
      ], 'BOA SpecS 2024; Campbell ch. 3, pp. 274–277; Insall & Scott ch. 172.'),
      quickFig('camp-hip-3-131-klic', 'Will DAIR fail? Add the points. A, KLIC for infection soon after surgery. B, CRIME80 for infection from the blood.', HIP('3.131', '275')),
      rec('ICM 2025', 'DAIR for acute PJI with stable implants (76.5% agreement).', 'icm-2025-nordic', 'Consensus'),
      rec('BOA 2024', 'Decide one or two stages in a multidisciplinary meeting.', 'boa-specs-pji-2024', 'Standard'),
      link('/topic/pji-diagnosis-guide', 'First prove it'), link('/classifications/tsukayama', 'Tsukayama types')
    ] },
    { id: 'dair', title: 'DAIR, step by step', refs: ['parvizi-pji-2014', 'insall-6e-ch172', 'boa-specs-pji-2024'], blocks: [
      how(
        ['Before', 'Know the implant. Order insert, head and liner in all sizes.', 'Without new parts it is only a wash.'],
        ['Open', 'Old scar, full approach. Fluid and 5 + 2 samples first. Then the antibiotic.', ''],
        ['Take out the moving parts', 'Insert out. In the hip dislocate, head and liner out.', 'Now you reach the back.'],
        ['Cut', 'All synovium, front, gutters, back. Until everything bleeds.', 'This is the operation. The rest is decoration.'],
        ['Test', 'Hammer and pull each part. Loose: change the plan.', ''],
        ['Wash', 'Litres of fluid. Change gloves, drapes and tools.', ''],
        ['New parts, close in layers', 'Dry wound, one drain if you need it.', 'A dripping wound after DAIR is a failed DAIR.']
      ),
      table('How often does it work?', ['Study group', 'Success'], [
        ['All reports in the hip', '20% to 100%'],
        ['Hip, early infection', '71 to 79% in several series'],
        ['Knee, most reports', 'Below 60%'],
        ['Knee, S. aureus', 'Much lower, 8 to 35% in older series'],
        ['Streptococcus, within 10 days', 'About 90%']
      ], 'Campbell ch. 3, p. 275; Springer & Parvizi ch. 11, pp. 153–156; Insall & Scott ch. 172, p. 1920.'),
      warn('A second DAIR may be tried in a few. A third one is hope, not surgery.')
    ] },
    { id: 'one', title: 'One stage', refs: ['inform-2022', 'icm-2025-nordic', 'parvizi-pji-2014'], blocks: [
      p('Everything out, everything clean, everything new, in one anaesthesia. The rule of the centres that do it best: know the bug before you start.'),
      quickFig('pji-12-2', 'How much must go. Here even the collateral ligaments were infected. The new knee needs a hinge.', PJI('12.2', '162')),
      table('One or two?', ['', 'One stage', 'Two stages'], [
        ['Patients (hips)', '65', '75'],
        ['Score at 3 months', 'Better by 11.5 points', ''],
        ['Score at 18 months', '75.2', '75.7'],
        ['Problems during surgery', '8%', '27%'],
        ['Operated again', '15%', '27% (difference not certain)']
      ], 'INFORM trial, Blom et al., BMJ 2022.'),
      otTips('Springer & Parvizi ch. 12, pp. 161–165; ICM 2025.',
        ['Two operations in one: dirty half, clean half.', 'After the cutting: cover the wound, new gowns, new drapes, new tools. ICM 2025 supports two set-ups.'],
        ['Knee: start without a tourniquet.', 'Living tissue bleeds, dead tissue does not. Inflate later for cement.'],
        ['Have a hinge ready.', 'In one centre over 90% of the knees needed one after proper cutting.'],
        ['Cement carries the right powder, at most 10%.', 'Powder, never liquid. Liquid ruins the cement.']),
      rec('ICM 2025', 'No absolute contraindication to one stage. Relative: sepsis and poor soft tissue (90.1%).', 'icm-2025-nordic', 'Consensus')
    ] },
    { id: 'two', title: 'Two stages', refs: ['insall-6e-ch172', 'campbell-2021-ch3', 'parvizi-pji-2014', 'icm-2025-nordic'], blocks: [
      how(
        ['Stage 1', 'All metal, all cement, all dead tissue out. Look into both canals.', 'In a third of infected knees the canal is infected even without a stem.'],
        ['Spacer', 'Cement with 4 to 6 g antibiotic per 40 g, cones into the canals.', 'It holds the space and gives drug to the place.'],
        ['Drug', 'Usually about 6 weeks, chosen by the bug.', ''],
        ['Check', 'Dry wound, no fever, CRP going down. Aspirate if in doubt.', 'No single test proves that it is clean.'],
        ['Stage 2', 'New samples, cut again, spacer out in pieces, new joint with low-dose cement.', 'If the tissue looks bad: new spacer, no new joint.']
      ),
      fig('insall-172-3', 'Fixed spacer: a block of cement. Knee stays straight. For big bone loss or no ligaments.', INSALL('172.3', '1922')),
      quickFig('insall-172-7', 'Moving spacer: the knee can bend, and the second operation is easier.', INSALL('172.7', '1925')),
      fig('pji-16-10', 'How the spacer is made: antibiotic cement sets in a soft mould, then the mould is peeled off.', PJI('16.10', '203')),
      fig('pji-16-15', 'Moving spacer in the wound, made of cement with moulds.', PJI('16.15', '205')),
      fig('camp-hip-3-132', 'Hip spacer: cement on a simple stem, with a plastic cup. The patient can walk with crutches.', HIP('3.132', '277')),
      fig('insall-172-8', 'After stage 2: new knee with stems and more constraint.', INSALL('172.8', '1926')),
      facts(
        ['Two weeks without antibiotics before stage 2: not proven.', 'ICM 2025: no clear benefit (90.7%).'],
        ['Waiting longer than needed does not help.', 'ICM 2025: early second stage gave results similar to 4 to 12 weeks. Weak evidence.'],
        ['High-dose cement is only for spacers.', 'Over 4.5 g per 40 g makes cement weak.']
      )
    ] },
    { id: 'drug', title: 'Drugs, and when all fails', refs: ['datipo-2021', 'oviva-2019', 'icm-2025-nordic', 'campbell-2021-ch3', 'insall-6e-ch172'], blocks: [
      table('6 or 12 weeks?', ['Infection still there', '6 weeks', '12 weeks'], [
        ['All', '18.1%', '9.4%'], ['After DAIR', '30.7%', '14.5%'], ['After two stages', '15.0%', '4.9%'], ['After one stage', '4.0%', '2.8%']
      ], 'DATIPO, Bernard et al., NEJM 2021. The three groups are small.'),
      rec('ICM 2025', 'Tablets are acceptable when the bug is sensitive and the drug is well absorbed (91.2%).', 'icm-2025-nordic', 'Consensus'),
      table('Salvage', ['Way', 'For whom', 'Price'], [
        ['Tablets for life', 'Too ill, firm implant, sensitive bug', 'Side effects, resistance'],
        ['Hip resection', 'Little walking, many failures', 'Short leg, crutches'],
        ['Knee fusion', 'No extensor, young, one bad knee', 'Stiff leg, but it carries'],
        ['Amputation', 'Life in danger, no other way', 'Many elderly do not walk again']
      ], 'Campbell ch. 3, pp. 274–277; Insall & Scott ch. 172.'),
      fig('camp-hip-3-133', 'Hip resection in an elderly person who walked little. The sinus dried. The leg is short.', HIP('3.133', '277')),
      pearl('Tell the family at the start: this is a year, not a week. Trust breaks when the plan changes without warning.'),
      link('/topic/arthroplasty-antibiotics-guide', 'Prevention'), link('/topic/revision-tkr-guide', 'Revision TKR'), link('/topic/revision-thr-guide', 'Revision THR'),
      remember(['FRESH AND FIRM: KEEP. KNOWN AND CLEAN SKIN: ONE. ELSE: TWO', 'Three lines for the round.'])
    ] }
  ]
});
