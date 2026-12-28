import { CAMPBELL_HIP_FIG as HIP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

export const advAbductor = pack({
  id: 'adv-abductor-guide', title: 'Lost Abductors After THR: Repair or Transfer', place: 'hipAdvanced', updated: '2026-12-23',
  summary: 'Limp and outer hip pain after a THR: nerve, tendon or trochanter? MRI fat grade decides between repair and gluteus maximus transfer',
  aliases: ['abductor deficiency', 'abductor insufficiency', 'gluteus medius tear', 'abductor avulsion', 'gluteus maximus transfer', 'Whiteside transfer', 'Trendelenburg after THR', 'limp after THR', 'Goutallier hip', 'gluteal tendon repair', 'Achilles allograft abductor', 'superior gluteal nerve injury'],
  badges: ['Campbell', 'Maslaris 2021', 'Kaiser 2023', 'Morgan 2024'],
  basis: 'Campbell ch. 3 (Technique 3.8) · Maslaris 2021 · Kaiser 2023 · Morgan 2024 (review)',
  tagline: 'Surgery for lost abductors treats pain well and limp badly. Say it before you operate.',
  stats: [
    ['97%', 'Had less pain after tendon repair', 'ok', 'Maslaris 2021: 38 patients, 11 of them with a hip replacement.'],
    ['Half', 'Lost the limp or gained power', 'warn', 'Limp better in 53%, power in 54%, in the same study.'],
    ['Grade 2', 'Fat on MRI where results fall', 'danger', 'With moderate fat or more: more limp, lower scores and 37.5% complications against 0%.'],
    ['1 in 3', 'Still limp after muscle transfer', 'warn', 'Pooled: 10 studies, 125 hips (Song 2023, quoted in Morgan 2024).']
  ],
  look: [
    ['Pelvis drops when standing on that leg, pain over the trochanter?', 'Do the Trendelenburg test in every painful THR.'],
    ['Which approach was used?', 'The direct lateral approach cuts the anterior third of the muscle. In Maslaris, most torn first hips had been done that way.']
  ],
  act: [
    ['MRI with metal reduction: tear, pull-back, fat.', 'The fat grade tells you if the muscle is still alive.'],
    ['Exclude infection, loosening, lost offset and nerve damage first.', 'A tendon repair cannot help any of them.'],
    ['Good muscle: repair. Fat muscle: transfer.', 'A repaired tendon on a dead muscle does not pull.']
  ],
  flags: [['Weak gluteus maximus or a nerve lesion: no transfer.', 'You would move a muscle that does not work.']],
  numbers: ['Six months of physiotherapy before surgery in chronic cases.', 'Protected walking 6 weeks. Full benefit takes 6 to 12 months.'],
  key: [
    ['Three causes, one limp: nerve, tendon, trochanter.', 'Each needs a different answer. The film shows the trochanter, MRI the tendon, EMG the nerve.'],
    ['Transfer is salvage.', 'In one careful series pain fell from 5 to 2.5, all tendons healed on MRI, and all eight patients still had the sign.'],
    ['No abductors and dislocating: change the cup too.', 'Muscle alone will not hold it. Dual mobility or a locked liner.']
  ],
  glance: [
    sequence('Work-up', 'Test and film', 'Exclude infection', 'MRI: fat grade', 'EMG if unsure', 'Repair or transfer'),
    cards('Why it is lost', ['Scissors', 'Tendon pulled off', 'After lateral approach', 'danger'], ['Zap', 'Nerve', 'Split higher than 5 cm', 'danger'], ['Bone', 'Trochanter', 'Not united, moved up', 'warn'], ['Clock', 'Wear and age', 'Degenerative tear', 'info']),
    dodont(['Promise pain relief', 'Tension with the leg out on a table', 'Protect 6 weeks'], ['Promise a normal walk', 'Repair a fat muscle', 'Forget the cup'])
  ],
  mistakes: [
    ['“Trochanteric bursitis” for a year after a THR', 'The tendon pulls back, the muscle turns to fat, and the time for a repair passes.', 'Weak and painful outside: MRI.'],
    ['Direct repair of a fat muscle', 'High complication rate and the limp stays.', 'Fat grade 2 or more: tell the patient, think of augmentation or transfer.'],
    ['Transfer sutured with the leg hanging down', 'The flap is loose and does nothing.', 'Leg supported in abduction while you tie.']
  ],
  from: 'Campbell ch. 3; Maslaris 2021; Kaiser 2023; Inclan 2023.',
  refs: ['campbell-2021-ch3', 'maslaris-2021-gluteal', 'kaiser-2023-gmax', 'gmax-technique-2023', 'morgan-2024-gluteal'],
  verify: [
    'All evidence here is small case series. There is no randomised trial and no accepted order of repair methods.',
    'Results of transfer differ: Whiteside and pooled data report gain in power, the Zurich series (8 patients, MRI checked) found none that was significant.',
    'After surgery Campbell allows touch-down walking for 6 weeks with the hip free. The Zurich group used a pelvis-leg cast, the Washington group a brace for 8 weeks. Follow the note of the person who did the repair.'
  ],
  parts: [
    { id: 'find', title: 'Find the cause', refs: ['campbell-2021-ch3', 'maslaris-2021-gluteal', 'gmax-technique-2023'], blocks: [
      p('The abductors carry the pelvis on one leg. Without them the patient lurches, hurts on the outside and the hip can jump out.'),
      table('Nerve, tendon or bone?', ['', 'Clue', 'Proof'], [
        ['Tendon pulled off', 'Lateral approach, weeks to months later, pain on the trochanter', 'MRI with metal reduction, ultrasound'],
        ['Superior gluteal nerve', 'Weak from day one, little pain', 'EMG'],
        ['Trochanter not united', 'Wires broken, piece has moved up', 'Film'],
        ['Lost offset or short leg', 'Loose hip, limp from the start', 'Compare both sides on the film'],
        ['Back problem', 'Numbness, other muscles weak', 'Examine the spine, EMG'],
        ['Metal reaction', 'Swelling, metal bearing or modular neck', 'Ions, MRI']
      ], 'Campbell ch. 3; Maslaris 2021; Inclan 2023. Table put together by us.'),
      quickFig('abd-kaiser-1-mri', 'MRI: the medius and minimus tendons are off the trochanter and the muscles have turned to fat (bright).', 'Courtesy: Kaiser D, Hoch A, Sutter R, Zingg PO. Hip Int 2024;34(2):240-247, Figure 1. CC BY.'),
      table('Fat in the muscle (Goutallier-Fuchs)', ['Grade', 'MRI'], [
        ['0', 'Normal'], ['1', 'A few streaks'], ['2', 'Clear fat, but more muscle'], ['3', 'As much fat as muscle'], ['4', 'More fat than muscle']
      ], 'Maslaris 2021.'),
      link('/topic/hip-examination-guide', 'Trendelenburg test and abductor power'), link('/topic/thr-offset-length-guide', 'Offset')
    ] },
    { id: 'choose', title: 'Choose the operation', refs: ['maslaris-2021-gluteal', 'morgan-2024-gluteal', 'kaiser-2023-gmax', 'campbell-2021-ch3'], blocks: [
      ifthen('Muscle first, then tendon', [
        ['Little fat, tendon reaches the bone', 'Direct repair with anchors or bone tunnels', 'No study has shown that one is better than the other.'],
        ['Little fat, tendon short or thin', 'Repair plus augmentation: Achilles or skin allograft', 'It bridges the gap. Outcome data are few.'],
        ['Much fat, tendon gone, gluteus maximus good', 'Gluteus maximus transfer', 'A living muscle takes over the pull.'],
        ['Nerve lesion', 'No tendon surgery', 'The muscle gets no signal. A new fixation changes nothing.'],
        ['Dislocating as well', 'Add dual mobility or a locked liner', 'Soft tissue alone does not hold it.'],
        ['Frail, little pain', 'Stick in the opposite hand', 'It takes the load off the hip at once.']
      ], 'Morgan 2024; Kaiser 2023; Campbell ch. 3. Order put together by us.'),
      table('What the patient can expect', ['', 'Repair', 'Transfer'], [
        ['Pain', 'Better in 97%', 'Falls by about 4 points of 10'],
        ['Limp', 'Better in about half', 'Stays in about one third'],
        ['Torn again', '5 to 35% in different studies', '2.4%'],
        ['Complications', '0% with good muscle, 37.5% with fat muscle', '5.6%']
      ], 'Maslaris 2021; Inclan 2023; Song 2023 quoted in Morgan 2024.')
    ] },
    { id: 'transfer', title: 'Gluteus maximus transfer, step by step', refs: ['campbell-2021-ch3', 'gmax-technique-2023'], blocks: [
      p('Whiteside’s idea: take the anterior part of the gluteus maximus, turn it forward and sew it into the trochanter. The tensor muscle covers it.'),
      fig('camp-hip-3-130-gmax', 'A, flap of gluteus maximus lifted (d). B, sewn into a trough in the trochanter. C, tensor and fascia lata laid over it and fixed under the vastus lateralis.', HIP('3.130', '272')),
      how(
        ['Before: is the maximus alive?', 'Patient prone, lift the thigh back. EMG if there is any back or nerve problem.', 'The inferior gluteal nerve must work.'],
        ['On the side, posterior cut', 'Parallel to the maximus above, along the femur for 10 cm below the trochanter.', 'Same position and field as a THR.'],
        ['Split the maximus in its middle third', 'Only half of its length.', 'Nerve and vessels enter further back and must stay.'],
        ['Free the flap', 'Release its anterior edge from the fascia lata up to the iliac crest. Small cross cut in the anterior fascia.', 'The cut lets you set the tension.'],
        ['Prepare the trochanter', 'Trough 4 cm long in the lateral cortex, holes in its edges.', 'Tendon heals to bleeding bone.'],
        ['Sew it in', 'Hip in neutral abduction, strong non-absorbable sutures.', 'Neither slack nor over-tight.'],
        ['Cover with the tensor flap', 'Over the trochanter, fixed under the vastus lateralis. Join the flaps.', 'Second layer, second pull.'],
        ['Check', 'Bring the leg slightly in after each row.', 'Shows a flap that is too tight before you close.']
      ),
      warn('The sciatic nerve lies just posterior. Keep a swab posterior to the trochanter while you drill.'),
      otTips('Inclan 2023.',
        ['Support the leg on a padded table', 'Arms free, abduction constant while you tie.'],
        ['No small-cut version', 'You cannot judge flap length and tension through it.'],
        ['Tranexamic acid', 'The flap leaves a large raw area. The danger is a haematoma.']
      )
    ] },
    { id: 'after', title: 'Afterwards, and how to avoid it all', refs: ['campbell-2021-ch3', 'kaiser-2023-gmax', 'gmax-technique-2023'], blocks: [
      table('Protection', ['Time', 'Do'], [
        ['0 to 6 weeks', 'Touch-down walking, two crutches, no active abduction, no crossing of the legs'],
        ['6 to 12 weeks', 'Load step by step, still no active side lifting'],
        ['From 3 months', 'Abductor training, gait training'],
        ['6 to 12 months', 'Judge the result now, not before']
      ], 'Campbell Technique 3.8; Kaiser 2023; Inclan 2023.'),
      facts(
        ['Lateral approach: repair the anterior third through bone.', 'Campbell: function is better when a thin bone wafer heals back than when only tendon is sewn.'],
        ['Never split the medius more than 5 cm above the trochanter.', 'The superior gluteal nerve crosses there.'],
        ['Give the offset back.', 'A lax muscle limps even if it is whole.']
      ),
      pearl('A patient who knows “less pain, the limp may stay” is satisfied. The same result without that sentence is a failure to them.'),
      link('/topic/adv-dual-mobility-guide', 'Dual mobility cup'), link('/topic/thr-approaches-guide', 'Approaches')
    ] }
  ]
});
