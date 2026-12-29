import { INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

const CUI = (n: number) => `Courtesy: Cui X, et al. BMC Anesthesiol. 2024;24:220, Figure ${n}. CC BY 4.0.`;

export const anaesthesiaEras = pack({
  id: 'anaesthesia-eras-guide', title: 'ERAS and Nerve Blocks', place: 'perioperative', updated: '2026-12-23',
  summary: 'Walk on the same day: the ERAS list, spinal or general, which block for knee and hip, a pain plan with few opioids, and blood thinners before a spinal',
  aliases: ['spinal vs general anaesthesia arthroplasty', 'spinal anaesthesia TKR', 'dexamethasone arthroplasty', 'PONV TKR', 'nausea after knee replacement', 'ERAS', 'enhanced recovery', 'fast track', 'day care arthroplasty', 'outpatient TKR', 'nerve block', 'adductor canal block', 'ACB', 'femoral nerve block', 'fascia iliaca block', 'PENG block', 'iPACK', 'LIA', 'local infiltration analgesia', 'periarticular injection', 'spinal anaesthesia', 'general anaesthesia', 'pain after TKR', 'multimodal analgesia', 'spinal and LMWH', 'epidural', 'fasting before surgery', 'PROSPECT'],
  badges: ['ERAS Society 2020', 'PROSPECT TKA 2022', 'PROSPECT THA 2026'],
  basis: 'ERAS Society hip and knee consensus (Acta Orthop 2020) · PROSPECT knee 2022 and hip 2026 · ESAIC/ESRA antithrombotic guideline 2022 · Insall & Scott 6th ed. ch. 91–93',
  tagline: 'No single trick makes a patient walk on day 0. Seventeen small things do.',
  stats: [
    ['2 hours', 'Clear fluids allowed until this time before surgery', 'ok', 'And solid food until 6 hours. “Nothing since midnight” only gives a thirsty, dizzy patient.'],
    ['Day 0', 'First steps', 'op', 'ERAS: as early as possible. It lowers clots, lung trouble and fear.'],
    ['Adductor canal', 'The block for the knee', 'info', 'It takes the pain in front and leaves the quadriceps awake. The femoral block weakens it, and the patient falls.'],
    ['12 / 24 hours', 'Low / high dose LMWH before a spinal', 'danger', 'Earlier than that, a needle can start a bleed in the spinal canal, and paralysis. Longer with bad kidneys.']
  ],
  look: ['Who can go home early: fit, motivated, someone at home.', 'Blood thinners, spine disease, bad kidneys.'],
  act: [
    ['Give paracetamol plus an NSAID to everybody who may have them. By the clock.', 'This pair is the base of every plan. Opioids only when it is not enough.'],
    ['Plan the block so that the patient can walk.', 'Pain-free with a dead leg is not recovery. It is a fall.']
  ],
  flags: [
    ['Back pain, weak legs or a full bladder after a spinal or epidural: MRI now.', 'Blood in the spinal canal. Hours decide.'],
    ['Metal taste, ringing ears, twitching after a block: local anaesthetic poisoning.', 'Stop, call for help, lipid emulsion. The anaesthetist leads.']
  ],
  numbers: ['Dexamethasone once into the vein: 10 mg or more for TKR, up to 10 mg for THR (PROSPECT).', 'Stop smoking at least 4 weeks before.'],
  key: [
    ['Spinal and modern general anaesthesia are both accepted.', 'ERAS does not name a winner. Choose with patient and anaesthetist.'],
    ['Knee: adductor canal plus injection around the joint.', 'The block covers the front. The injection covers the back.'],
    ['Hip: fascia iliaca above the ligament, or PENG.', 'The new 2026 advice prefers them. If no block is possible, inject around the joint.'],
    ['No routine gabapentin.', 'Little effect on pain, and a sleepy old patient falls.'],
    ['Discharge by ability, not by calendar.', 'Walks, climbs, eats, passes urine, pain under control. Then home.']
  ],
  glance: [
    cards('Knee or hip?', ['Footprints', 'Knee', 'Adductor canal + injection', 'ok'], ['PersonStanding', 'Hip', 'Fascia iliaca or PENG', 'info'], ['Ban', 'Avoid', 'Femoral, sciatic, epidural', 'danger']),
    sequence('One ERAS day', 'Drink until 2 h before', 'Tablets', 'Block', 'Spinal or GA', 'TXA, warm, antibiotic', 'Eat', 'Walk', 'Home by criteria'),
    dodont(['Same plan for every patient, on one sheet', 'Look at your own results'], ['Leave drains, catheters and drips “just in case”', 'Start with morphine'])
  ],
  mistakes: [
    ['Femoral block for a TKR and early walking', 'The quadriceps sleeps. The knee gives way. A fracture around a one-day-old implant.', 'Adductor canal. Test straight leg raise before the first step.'],
    ['Calling a block a full plan', 'It ends at 2 at night. The patient wakes up in terrible pain.', 'Tablets by the clock from the start, and a rescue drug written up.'],
    ['Not telling the anaesthetist about the blood thinner', 'Surgery cancelled, or worse, a spinal haematoma.', 'Write drug, dose, last tablet and kidney function on the front page.']
  ],
  from: 'Wainwright 2020 (ERAS Society); Lavand’homme 2022 and Carella 2026 (PROSPECT); Kietaibl 2022 (ESAIC/ESRA); Insall & Scott ch. 91–93 (pp. 1087–1096); Cui 2024.',
  refs: ['wainwright-2020-eras', 'prospect-tka-2022', 'prospect-tha-2026', 'esaic-esra-2022', 'insall-6e-ch91', 'insall-6e-ch92', 'insall-6e-ch93', 'cui-2024-peng', 'insall-6e-ch184', 'campbell-2021-ch7'],
  verify: [
    'Times for blood thinners are the grade 1C statements of the ESAIC/ESRA guideline (2022). For high-dose rivaroxaban, apixaban, edoxaban and dabigatran it says 72 hours. The American guideline (ASRA, 5th edition, 2025) could not be opened, so its numbers are not shown.',
    'PROSPECT 2026 for the hip was read as an abstract only.',
    'Sources disagree on the hip: ERAS (2020) does not recommend injection around the hip joint. PROSPECT (2026) accepts it when a block is not possible.',
    'Adductor canal and fall risk: less weakness is proven, fewer falls are likely but not proven (Insall & Scott).',
    'No local anaesthetic dose is given on purpose. It depends on weight and drug, and belongs to the anaesthetist.'
  ],
  parts: [
    { id: 'eras', title: 'ERAS: many small wins', refs: ['wainwright-2020-eras'], blocks: [
      p('Think of a relay race. The baton goes from clinic to anaesthesia, theatre, ward and home. One runner who drops it ruins the race. ERAS means: everyone runs with the same plan.'),
      table('The ERAS list', ['Before', 'During', 'After'], [
        ['Teach the patient', 'Spinal or modern general', 'Walk as early as possible'],
        ['Stop smoking 4 weeks before', 'Tranexamic acid', 'Paracetamol and NSAID'],
        ['Less alcohol', 'Antibiotic on time', 'Few opioids'],
        ['Find and treat anaemia', 'Keep warm', 'Eat and drink early'],
        ['Drink until 2 h, eat until 6 h', 'Not too much, not too little fluid', 'Prevent clots'],
        ['Plan against vomiting', 'Injection around the knee', 'Home by criteria, then audit']
      ], 'Summarised from Wainwright et al., Acta Orthop 2020 (ERAS Society).'),
      rec('ERAS Society 2020', 'Mobilise as early as the patient is able. Discharge by team-based, functional criteria.', 'wainwright-2020-eras', 'Strong'),
      facts(
        ['The approach to the joint does not decide how fast the patient goes home.', 'ERAS found no proof that one approach is better for that.'],
        ['Anaemia found six weeks before can be treated.', 'Found the evening before, it can only be transfused.']
      ),
      link('/topic/preop-evaluation-guide', 'Pre-op evaluation'), link('/topic/hypotensive-anaesthesia-guide', 'Hypotensive anaesthesia')
    ] },
    { id: 'sameday', title: 'Home on the same day?', refs: ['insall-6e-ch184', 'campbell-2021-ch7'], blocks: [
      p('Same-day joint replacement is not a special operation. It is ERAS that works on every step.'),
      table('Who was chosen in the first series', ['Yes', 'No'], [
        ['Age 50 to 80', 'Heart attack or lung clot in the last year'],
        ['First case of the day', 'On blood thinners'],
        ['Someone at home who was taught too', 'BMI over 40'],
        ['Lives within about 1 hour', 'More than 3 other illnesses']
      ], 'Berger and Kolisek series, as told in Insall & Scott ch. 184; Campbell ch. 7, p. 431 for the family coach.'),
      facts(
        ['Chosen patients: 98 of the first 100 went home the same day.', 'In a later group of 111 with almost no selection it was 94%, but 7.2% came back to hospital within 3 months.'],
        ['Start inside a hospital.', 'Move to a day centre only when the whole team does it easily.']
      ),
      link('/tools/stop-bang', 'Sleep apnoea check', 'Before you plan a night at home')
    ] },
    { id: 'knee', title: 'Block for the knee', refs: ['prospect-tka-2022', 'insall-6e-ch91', 'insall-6e-ch92'], blocks: [
      p('High in the thigh the femoral nerve carries power and feeling. Lower down, in the adductor canal, mostly feeling is left. Block low, and the patient walks.'),
      quickFig('insall-92-1', 'Adductor canal: the artery, the saphenous nerve and the branch to the vastus medialis run together below the sartorius.', INSALL('92.1', '1092')),
      fig('insall-92-2', 'The same on ultrasound. Find the artery (red). The nerve (yellow) lies next to it, below the sartorius.', INSALL('92.2', '1092')),
      fig('insall-91-3', 'For comparison the groin: the femoral nerve (green) lies lateral to the artery. A block here weakens the quadriceps.', INSALL('91.3', '1087')),
      fig('insall-98-9', 'Injection around the joint. Red dots: capsule, retinaculum, fat pad, periosteum. Many small spots, not one big pool.', INSALL('98.9', '1121')),
      fig('insall-98-7', 'The posterior capsule, seen from the front with the knee open. The artery and the nerve run just behind the dots. Go shallow and draw back first.', INSALL('98.7', '1120')),
      table('What PROSPECT says for TKR', ['Yes', 'No'], [
        ['Paracetamol + NSAID or COX-2', 'Gabapentin'],
        ['Single adductor canal block', 'Femoral or sciatic block'],
        ['Injection around the joint', 'Epidural'],
        ['Dexamethasone 10 mg or more, once', 'Ketamine, dexmedetomidine as routine'],
        ['Opioid only as rescue', 'Catheter into the joint']
      ], 'Summarised from Lavand’homme et al., Eur J Anaesthesiol 2022.'),
      pearl('Pain posterior to the knee is not covered by the adductor canal block. That is the job of your injection into the posterior capsule. Draw back first: the artery is near.')
    ] },
    { id: 'hip', title: 'Block for the hip', refs: ['prospect-tha-2026', 'cui-2024-peng', 'insall-6e-ch93'], blocks: [
      p('The anterior hip capsule gets its feeling from small branches of the femoral and obturator nerves. Two blocks reach them.'),
      fig('insall-93-1', 'Fascia iliaca block above the inguinal ligament: the local anaesthetic spreads under one sheet and reaches several nerves.', INSALL('93.1', '1095')),
      fig('cui-2024-sifib', 'Fascia iliaca block on ultrasound. The dashed line is the fascia. The iliacus muscle (IM) lies below.', CUI(2)),
      quickFig('cui-2024-peng', 'PENG block: the needle (dashed) goes to the bone between the iliac spine (AIIS) and the iliopubic eminence (IPE), beside the psoas tendon.', CUI(1)),
      table('Which one?', ['', 'Fascia iliaca (above)', 'PENG'], [
        ['Idea', 'Big sheet, many nerves', 'Small spot, joint branches'],
        ['Strength', 'May weaken the quadriceps', 'Mostly kept'],
        ['Outer thigh skin', 'Often covered', 'Not covered'],
        ['PROSPECT 2026', 'Preferred', 'Preferred']
      ], 'PROSPECT 2026 for the last line. The other lines: Insall & Scott ch. 93 and Cui 2024.'),
      facts(['One trial with 72 patients: fascia iliaca gave slightly less pain and a calmer pressure.', 'Small study, one hospital, patients of 60 to 75 years.']),
      warn('Lumbar plexus, quadratus lumborum and erector spinae blocks are not advised as routine for the hip: unsure effect, and weak legs.')
    ] },
    { id: 'thinners', title: 'Blood thinner and spinal', refs: ['esaic-esra-2022'], blocks: [
      p('A spinal needle passes veins that cannot be compressed. With thin blood they bleed into a closed box, and the cord is pressed.'),
      table('Last dose before the needle', ['Drug', 'Prevention dose', 'Treatment dose'], [
        ['Aspirin up to 200 mg', 'Go on', 'n/a'],
        ['LMWH', '12 h (24 h with bad kidneys)', '24 h (48 h with bad kidneys)'],
        ['Fondaparinux', '36 h (72 h with bad kidneys)', 'No spinal. If it cannot be avoided: 4 days'],
        ['Rivaroxaban, edoxaban', '24 h (30 h with bad kidneys)', '72 h'],
        ['Apixaban', '36 h', '72 h'],
        ['Dabigatran', '48 h', '72 h'],
        ['Ticagrelor', '5 days', 'n/a'],
        ['Clopidogrel', '5 to 7 days', 'n/a'],
        ['Prasugrel', '7 days', 'n/a'],
        ['Warfarin', 'n/a', 'Until the INR is normal']
      ], 'ESAIC/ESRA guideline 2022 (Kietaibl et al.). Treatment dose with bad kidneys: a drug level can be measured. “Bad kidneys”: clearance below 30, for fondaparinux below 50.'),
      ifthen('After the spinal', [
        ['Next dose is due', 'Follow the anaesthetist’s time, not the ward routine'],
        ['Epidural catheter still in', 'No treatment dose. Pulling it out is as risky as putting it in'],
        ['Weak legs longer than expected', 'Do not wait for the block to end. MRI']
      ]),
      link('/topic/arthroplasty-vte-guide', 'VTE prophylaxis'),
      remember(['DRINK, WARM, BLOCK LOW, WALK', 'Four words of ERAS.'])
    ] }
  ]
});
