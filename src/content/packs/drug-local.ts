import { EO_FIG } from '../courtesy';
import { drugPage, quickFig, cards, dodont, sequence } from './drug-kit';

/* ------------------------------------------------------------------ topical */
export const drugTopical = drugPage({
  id: 'drug-topical-guide', title: 'Topical Gels, Patches and Sprays: What the Books Say', place: 'drugTopical',
  summary: 'Topical diclofenac, topical ketoprofen and piroxicam, capsaicin, lidocaine patch, methyl salicylate and vapocoolant spray: where each fits in joint and soft-tissue pain, and which ones no opened book describes',
  aliases: ['topical diclofenac', 'diclofenac gel', 'pain gel', 'pain spray', 'capsaicin cream', 'lidocaine patch', 'ketoprofen gel', 'piroxicam gel', 'methyl salicylate', 'counter irritant', 'balm', 'volini', 'topical NSAID', 'ice spray', 'vapocoolant', 'skin patch for pain'],
  badges: ['Apley 10e', 'Essential Orthopedics ch. 11 and 114'],
  basis: 'Apley 10e ch. 7 (OA, hand OA); Essential Orthopedics ch. 11 (OA drugs) and ch. 114 (capsaicin)',
  tagline: 'Topical drugs are the safest first step for a superficial joint such as the knee or the hand: little reaches the blood. The books describe only topical diclofenac and capsaicin.',
  stats: [
    ['2 of 6', 'Only diclofenac and capsaicin are described in the opened books', 'warn', 'The other four on the list of this page, ketoprofen, piroxicam, lidocaine patch, methyl salicylate and vapocoolant spray, are not covered by any opened book.'],
    ['3\u20134 weeks', 'Capsaicin needs this long before benefit is judged', 'info', 'Essential Orthopedics ch. 11, p. 380: capsaicin was effective only after 3 to 4 weeks of use.'],
    ['First line', 'Topical NSAIDs are the first drug step in knee and hand OA', 'ok', 'Apley 10e ch. 7, p. 101: paracetamol and topical NSAIDs are offered first.']
  ],
  look: [
    ['Look at the joint: topical drugs reach only superficial joints (knee, hand), not the hip or spine.', 'Apley 10e p. 127: topical NSAIDs and capsaicin are of proven value for interphalangeal joint disease.'],
    ['Ask what else is taken by mouth. An ACE inhibitor or raised liver enzymes need care with capsaicin.', 'Essential Orthopedics ch. 114: capsaicin caution with elevated liver enzymes and ACE inhibitors.']
  ],
  act: [
    ['Offer a topical NSAID before an oral one for knee or hand OA.', 'Apley 10e p. 101.'],
    ['Warn that capsaicin must be used regularly for weeks before it is judged.', 'Essential Orthopedics ch. 11, p. 380.']
  ],
  flags: [
    ['Skin rash, burning or blistering where the drug was applied: stop it.', 'Essential Orthopedics ch. 114: capsaicin acts on TRPV-1 receptors, which is why it burns at first. This is a class caution, not a printed rate.']
  ],
  numbers: ['Capsaicin: 3 to 4 weeks before benefit', 'No dose or strength is printed for any topical drug in the opened books'],
  key: [
    ['Topical diclofenac is effective in OA in the books, and it is the topical drug named in Essential Orthopedics.', 'Essential Orthopedics ch. 11, p. 379.'],
    ['Capsaicin acts on the TRPV-1 receptor and works on nerve-ending pain; give it weeks, not days.', 'Essential Orthopedics ch. 114 and ch. 11.'],
    ['For the hip, topical drugs are not the answer: use the oral route and physical therapy.', 'Apley 10e p. 127: hip OA responds to physical therapy and walking aids.']
  ],
  glance: [
    cards('Topical drugs in a line', ['Pill', 'Diclofenac gel', 'First step for knee and hand OA', 'ok'], ['Flame', 'Capsaicin', 'Burns at first; weeks to work', 'warn'], ['Info', 'The rest', 'Not covered in opened books', 'info']),
    sequence('Topical step', 'Is the joint superficial?', 'Skin intact?', 'Topical NSAID', 'Review after weeks', 'Move up only if needed'),
    dodont(['Use on knee or hand', 'Give capsaicin weeks', 'Check the formulary for strength'], ['Expect it to treat the hip', 'Judge capsaicin in a week', 'Apply to broken skin'])
  ],
  mistakes: [
    ['Stopping capsaicin after a few days', 'It was effective only after 3 to 4 weeks in the trials.', 'Tell the patient to continue for weeks (Essential Orthopedics ch. 11).'],
    ['Using a gel for a deep joint such as the hip', 'The hip is not reached by a skin drug.', 'Use physical therapy and an oral drug (Apley p. 127).'],
    ['Quoting a strength or a patch schedule from memory', 'No opened book prints one.', 'Check the formulary.']
  ],
  from: 'Apley 10e ch. 7; Essential Orthopedics ch. 11 and 114.',
  refs: ['apley10-oa-drugs', 'eo-ch11-joint-drugs', 'eo-ch114-pain'],
  verify: [
    'Topical ketoprofen, piroxicam, lidocaine patch, methyl salicylate and vapocoolant spray are not described in any opened book. Their cards say so and carry no clinical statement.',
    'Lidocaine appears in Essential Orthopedics only as an injected local anaesthetic, not as a skin patch.',
    'No strength, amount or schedule is printed for any topical drug.'
  ],
  which: {
    head: ['Situation', 'Choice the books give', 'Care'],
    rows: [
      ['Knee or hand OA, first step', 'Topical NSAID, with or without paracetamol (Apley p. 101); diclofenac named (Essential Orthopedics ch. 11)', 'Superficial joints only'],
      ['Nerve-ending pain in OA', 'Capsaicin cream (Essential Orthopedics ch. 11, p. 380)', 'Weeks to work; liver enzymes and ACE inhibitor'],
      ['Hand interphalangeal OA', 'Topical NSAID or capsaicin (Apley p. 127)', ''],
      ['Hip OA', 'Physical therapy and walking aids rather than a gel (Apley p. 127)', '']
    ],
    credit: 'Source: as named in each row.',
    fig: { quick: quickFig('drug-oa-algorithm', 'Algorithm for osteoarthritis management by Kellgren-Lawrence grade: where topical drugs, paracetamol and NSAIDs come in.', EO_FIG(11, '6', '379')) },
    note: []
  },
  drugs: [
    { name: 'Topical diclofenac', alias: ['diclofenac gel'],
      what: 'A non-steroidal anti-inflammatory drug in a gel or cream. It acts on the skin and joint nearest to where it is rubbed.',
      use: 'Knee and hand OA. Offered with or before oral drugs.',
      avoid: 'Oral NSAID cautions are fewer, but the books give no list for the topical form.',
      tell: 'Rub it on the painful joint. It is not a replacement for exercise.',
      mistake: 'Using it on the hip.',
      src: 'Essential Orthopedics ch. 11, p. 379; Apley 10e p. 101 and p. 127.' },
    { name: 'Topical ketoprofen and piroxicam', alias: ['ketoprofen gel', 'piroxicam gel'],
      what: 'Not covered in any opened book.',
      src: 'No opened book describes these two. Use the hospital formulary.' },
    { name: 'Capsaicin', alias: ['capsaicin cream'],
      what: 'A cream that acts on the TRPV-1 receptor of pain nerve endings.',
      use: 'OA of superficial joints, nerve-ending pain. Effective in the OA trials only after 3 to 4 weeks (Essential Orthopedics ch. 11, p. 380).',
      avoid: 'Care with raised liver enzymes and with ACE inhibitors (Essential Orthopedics ch. 114).',
      tell: 'It burns at first. Wash hands after applying. Use it daily for weeks.',
      mistake: 'Expecting relief in a few days.',
      src: 'Essential Orthopedics ch. 11, p. 380 and ch. 114; Apley 10e p. 127.' },
    { name: 'Lidocaine patch',
      what: 'Not covered in any opened book. Lidocaine is described only as an injected local anaesthetic (see the injectables page).',
      src: 'No opened book describes the patch.' },
    { name: 'Methyl salicylate and counter-irritants',
      what: 'Not covered in any opened book.',
      src: 'No opened book describes these.' },
    { name: 'Vapocoolant spray', alias: ['ice spray', 'cold spray'],
      what: 'Not covered in any opened book as a pain drug.',
      src: 'No opened book describes it.' }
  ],
  links: [
    ['/topic/drug-nsaid-guide', 'Paracetamol and NSAIDs', 'The oral step'],
    ['/topic/knee-oa-nonoperative-guide', 'Knee OA non-operative care'],
    ['/topic/drug-which-guide', 'Which drug for which problem']
  ]
});

/* ------------------------------------------------------------------ injectables */
export const drugInject = drugPage({
  id: 'drug-injectable-guide', title: 'Injectable Drugs: Steroid, Hyaluronic Acid, PRP and Local Anaesthetic', place: 'drugInject',
  summary: 'The drug side of injections: corticosteroid, hyaluronic acid, PRP and local anaesthetic, what each is, what the books print about dose and duration, local anaesthetic toxicity, and links to where the technique pages sit',
  aliases: ['steroid injection', 'cortisone injection', 'corticosteroid injection', 'depomedrol', 'methylprednisolone', 'triamcinolone', 'kenalog', 'hyaluronic acid', 'viscosupplement', 'PRP', 'platelet rich plasma', 'local anaesthetic', 'lidocaine', 'bupivacaine', 'ropivacaine', 'LA toxicity', 'epidural steroid', 'intra-articular injection'],
  badges: ['Essential Orthopedics', 'Apley 10e'],
  basis: 'Essential Orthopedics ch. 11 (intra-articular steroid, hyaluronans), ch. 114 (local anaesthetics) and epidural steroid technique; Apley 10e (OA, WALANT)',
  tagline: 'Injections are drugs too. Steroid lasts weeks, hyaluronic acid is a modest short-term aid, and local anaesthetic is safe in the standard strengths.',
  stats: [
    ['4\u20136 wk', 'Intra-articular steroid relief lasts about this long', 'info', 'Essential Orthopedics ch. 11, p. 380.'],
    ['4 months', 'Not more than one steroid injection into a joint in this time', 'warn', 'Essential Orthopedics ch. 11, p. 380 (spacing of intra-articular steroid).'],
    ['1\u20131.5%', 'Pseudoseptic reaction after hyaluronic acid', 'warn', 'Essential Orthopedics ch. 11, p. 381.']
  ],
  look: [
    ['Decide the aim: pain relief to enable exercise, diagnosis, or both.', 'Essential Orthopedics ch. 11, p. 380.']
  ],
  act: [
    ['Recheck needle position if the injection is painful or meets resistance.', 'Essential Orthopedics epidural steroid technique: on pain on injection, needle position should be rechecked.'],
    ['Record the date of every steroid injection to keep the 4-month gap.', 'Essential Orthopedics ch. 11, p. 380.']
  ],
  flags: [
    ['A pseudoseptic reaction after hyaluronic acid looks like infection: examine the joint and decide, do not assume.', 'Essential Orthopedics ch. 11, p. 381: pseudoseptic reaction in 1 to 1.5%.']
  ],
  numbers: ['Steroid in a joint: relief 4 to 6 weeks, not more than once in 4 months', 'Epidural: methylprednisolone acetate 40 to 80 mg or triamcinolone 40 to 80 mg', 'Local anaesthetic for infiltration: lidocaine 0.5%, bupivacaine 0.25%, ropivacaine 0.2%'],
  key: [
    ['Intra-articular steroid helps for weeks, not months, and it should not be repeated too often.', 'Essential Orthopedics ch. 11, p. 380.'],
    ['Hyaluronic acid has only a modest short-term effect, and Apley does not recommend it for OA.', 'Essential Orthopedics ch. 11, p. 381; Apley 10e p. 101.'],
    ['The standard infiltration strengths of local anaesthetic are low risk for toxicity.', 'Essential Orthopedics ch. 114: lidocaine 0.5%, bupivacaine 0.25%, levobupivacaine 0.25%, ropivacaine 0.2%.']
  ],
  glance: [
    cards('Four injectable drugs', ['Flame', 'Steroid', 'Weeks of relief', 'warn'], ['Droplet', 'Hyaluronic acid', 'Modest, short-term', 'info'], ['Heart', 'PRP', 'Not described as a drug in opened books', 'info'], ['Siren', 'Local anaesthetic', 'Safe at standard strength', 'ok']),
    sequence('Before a steroid injection', 'Indication clear', 'Date of the last injection', 'Technique page open', 'Tell the patient what to expect'),
    dodont(['Space steroid injections', 'Recheck needle position when painful', 'Use the technique page'], ['Repeat steroid within 4 months', 'Push against resistance', 'Promise a lasting cure'])
  ],
  mistakes: [
    ['Repeating steroid every few weeks for pain', 'The books limit it to once in 4 months per joint.', 'Space injections and look for another plan (Essential Orthopedics ch. 11).'],
    ['Pushing against resistance during an injection', 'The needle may not be in the right place.', 'Recheck the needle position (Essential Orthopedics).'],
    ['Quoting a PRP preparation or schedule', 'No opened book gives one.', 'See the sports injection pages.']
  ],
  from: 'Essential Orthopedics ch. 11 and ch. 114; Apley 10e.',
  refs: ['eo-ch11-joint-drugs', 'eo-ch114-pain', 'apley10-oa-drugs'],
  verify: [
    'PRP is not described as a drug with dose or schedule in any opened book for joint or tendon use. See the live sports pages for what is already on the app.',
    'The local anaesthetic toxicity treatment is not printed in the opened books used here; only the strengths and the statement of low toxicity risk.',
    'Epidural doses are from the epidural technique section of Essential Orthopedics (interventional pain).'
  ],
  which: {
    head: ['Situation', 'Choice the books give', 'Care'],
    rows: [
      ['OA flare when oral drugs fail', 'Intra-articular steroid, 4 to 6 weeks of relief, not more than once in 4 months (Essential Orthopedics ch. 11, p. 380)', 'Spacing'],
      ['Long-term OA pain', 'Hyaluronic acid is modest and short-term in Essential Orthopedics; Apley does not recommend it (p. 101)', 'Pseudoseptic reaction 1 to 1.5%'],
      ['Radicular back or leg pain', 'Epidural steroid: methylprednisolone acetate 40 to 80 mg or triamcinolone 40 to 80 mg (Essential Orthopedics, epidural technique)', 'Recheck needle on pain'],
      ['Infiltration for surgery or block', 'Lidocaine 0.5%, bupivacaine 0.25%, ropivacaine 0.2% (Essential Orthopedics ch. 114)', 'Standard strengths are low risk']
    ],
    credit: 'Source: as named in each row.',
    fig: { quick: quickFig('drug-oa-algorithm', 'Algorithm for osteoarthritis management by Kellgren-Lawrence grade: where each drug and injection comes in.', EO_FIG(11, '6', '379')) },
    note: []
  },
  drugs: [
    { name: 'Corticosteroid injection', alias: ['steroid injection', 'depomedrol', 'kenalog'],
      what: 'A depot steroid injected into a joint, a soft-tissue site or the epidural space to reduce inflammation.',
      use: 'OA flare, epidural for radicular pain.',
      avoid: 'Repeating more often than once in 4 months in a joint.',
      dose: 'Epidural: methylprednisolone acetate 40 to 80 mg or triamcinolone acetonide 40 to 80 mg in 1 to 2 mL (Essential Orthopedics, epidural technique). Joint doses are not printed in the pages used.',
      tell: 'Relief lasts weeks; it is a bridge, not a cure.',
      mistake: 'Repeating it too soon.',
      src: 'Essential Orthopedics ch. 11, p. 380 and the epidural technique section.' },
    { name: 'Hyaluronic acid', alias: ['viscosupplement'],
      what: 'A viscous solution injected into a joint (viscosupplement).',
      use: 'OA when other options have failed; effect modest and short.',
      watch: 'Pseudoseptic reaction in 1 to 1.5% (Essential Orthopedics ch. 11, p. 381); allergic reactions are also reported.',
      dose: 'Not printed in the opened books.',
      mistake: 'Promising long-lasting cartilage repair.',
      src: 'Essential Orthopedics ch. 11, p. 381; Apley 10e p. 101 (not recommended).' },
    { name: 'Platelet-rich plasma',  alias: ['PRP'],
      what: 'A concentrate of platelets from the patient\'s own blood. The opened books mention it as a bone biology adjunct, not with a dose for joint or tendon injection.',
      src: 'Essential Orthopedics lists it among osteoinductive agents. The live sports PRP page holds the clinical guidance.' },
    { name: 'Local anaesthetic toxicity',
      what: 'Lidocaine, bupivacaine, levobupivacaine and ropivacaine are used in set strengths. Toxicity is rare at these strengths.',
      use: 'Infiltration for surgery and nerve blocks.',
      dose: 'Infiltration: lidocaine 0.5%, bupivacaine 0.25%, levobupivacaine 0.25%, ropivacaine 0.2%. Peripheral nerve block: bupivacaine 0.125 to 0.25% or ropivacaine 0.1 to 0.2% by infusion after a loading dose of 0.25 to 0.5% (bupivacaine) or 0.5 to 0.75% (ropivacaine) (Essential Orthopedics ch. 114).',
      watch: 'Nerve blocks in a fracture patient: discuss with the surgeon first because they can mask compartment syndrome (Apley p. 666).',
      mistake: 'Large volumes at high strength.',
      src: 'Essential Orthopedics ch. 114; Apley 10e p. 666. The management of toxicity is not printed in the opened books used.' }
  ],
  links: [
    ['/topic/sports-inject-choose-guide', 'Choosing an injection', 'Live sports page'],
    ['/topic/sports-prp-biologics-guide', 'PRP and biologics'],
    ['/topic/trauma-analgesia-blocks-guide', 'Casualty pain relief and blocks'],
    ['/topic/drug-which-guide', 'Which drug for which problem']
  ]
});
