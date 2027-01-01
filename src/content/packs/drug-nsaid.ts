import { EO_FIG } from '../courtesy';
import { drugPage, quickFig, cards, dodont, sequence } from './drug-kit';
import { table } from './kit';


export const drugNsaid = drugPage({
  id: 'drug-nsaid-guide', title: 'Paracetamol and NSAIDs: One Card for Each Drug', place: 'drugNsaid',
  summary: 'Paracetamol, ibuprofen, diclofenac, naproxen, aceclofenac, etoricoxib, celecoxib, ketorolac and indomethacin: what each is for, what goes wrong in stomach, kidney, heart and bone healing, doses only where a book prints them',
  aliases: ['paracetamol', 'acetaminophen', 'ibuprofen', 'diclofenac', 'naproxen', 'aceclofenac', 'etoricoxib', 'celecoxib', 'COX-2 inhibitor', 'ketorolac', 'indomethacin', 'NSAID', 'painkiller tablets', 'anti-inflammatory', 'NSAIDs and fracture healing', 'NSAID stomach ulcer', 'NSAID kidney', 'NSAID heart risk', 'heterotopic ossification prophylaxis', 'acute gout NSAID', 'pain tablet kaun si', 'dard ki goli', 'brufen', 'voveran'],
  badges: ['Essential Orthopedics ch. 114', 'Apley 10e'],
  basis: 'Essential Orthopedics ch. 114 (pain), ch. 11 (OA, gout), ch. 86 (back pain); Apley 10e ch. 4, 5, 18; DeLee & Drez ch. 6',
  tagline: 'Paracetamol is the quiet background drug. NSAIDs add pain and swelling relief and save opioid, but cost stomach, kidney, heart and possibly bone healing. Pick the drug from the patient, not the habit.',
  stats: [
    ['20 to 30%', 'Less opioid needed after major surgery when an NSAID is added', 'ok', 'Essential Orthopedics ch. 114: NSAIDs have a significant opioid-sparing effect of 20 to 30% after major surgery.'],
    ['40 to 50%', 'Less opioid when paracetamol is combined with tramadol or an NSAID', 'ok', 'Essential Orthopedics ch. 114, acetaminophen: up to a 40 to 50% reduction in opioid requirement.'],
    ['4 g a day', 'The most paracetamol the OA chapter mentions, with good relief and fewer side effects', 'info', 'Essential Orthopedics ch. 11, p. 379.']
  ],
  look: [
    ['Before any NSAID: stomach (past dyspepsia or ulcer), kidney, heart disease, asthma, age, blood thinners, and whether a fracture or fusion is healing.', 'Essential Orthopedics ch. 114: caution in older age, borderline renal or blood status, previous dyspepsia. Reduced bone healing is a listed toxicity.'],
    ['Ask what the patient already takes, including over-the-counter pills, so two NSAIDs are not taken together.', 'DeLee ch. 6: athletes overlap NSAIDs.']
  ],
  act: [
    ['After major surgery, give a regular (around-the-clock) paracetamol, NSAID or COX-2 drug unless something forbids it.', 'Essential Orthopedics ch. 114, quoting practice guidelines for acute pain.'],
    ['In OA, start with paracetamol and a topical NSAID. Step up to an oral NSAID or COX-2 drug if that is not enough.', 'Apley ch. 5, p. 101.']
  ],
  flags: [
    ['Stomach bleeding, falling kidney function, a new heart problem, or asthma after the first dose: stop the NSAID and review.', 'Essential Orthopedics ch. 114: GI ulcers, bleeding, reduced renal function; aspirin may induce asthma.'],
    ['A fracture, fusion or osteotomy that is slow to heal on a regular NSAID: think of the drug.', 'Essential Orthopedics ch. 114: reduced bone healing is a listed toxicity of NSAIDs and COX-2 drugs.']
  ],
  numbers: ['Opioid saved: 20 to 30% with an NSAID, 40 to 50% with paracetamol plus tramadol or NSAID', 'Acute gout drugs as Apley prints them: indomethacin 50 to 75 mg twice daily, naproxen 500 mg twice daily, etoricoxib 120 mg', 'Indomethacin to prevent elbow heterotopic bone: 25 mg three times a day or 75 mg slow-release for 6 weeks'],
  key: [
    ['NSAIDs block prostaglandin production through the COX enzymes. That lowers pain and swelling, and also protects the stomach lining and platelets less.', 'Essential Orthopedics ch. 114: prostaglandins from arachidonic acid cause inflammation and pain; non-selective NSAIDs cause GI ulcers and platelet-related bleeding.'],
    ['COX-2 selective drugs spare the stomach and platelets, but still affect the kidney and the heart, and do not remove the bone-healing concern.', 'Essential Orthopedics ch. 114 and ch. 11: all NSAIDs and COX-2 inhibitors may cause cardiovascular and renal side effects.'],
    ['Paracetamol is a good partner but a weak solo drug after orthopaedic surgery.', 'Essential Orthopedics ch. 114: good for soft tissue pain, poor alone after orthopaedic surgery, very effective with NSAIDs or tramadol.']
  ],
  glance: [
    cards('Nine drugs in one line each', ['Pill', 'Paracetamol', 'Background pain drug, little anti-inflammatory effect', 'ok'], ['Flame', 'Ibuprofen, naproxen, diclofenac', 'Common NSAIDs. Same class risks', 'warn'], ['Shield', 'Etoricoxib, celecoxib', 'COX-2 selective: kinder to stomach and platelets, not to kidney or heart', 'op'], ['Siren', 'Ketorolac, indomethacin', 'Strong, short-term use. Check the card first', 'danger']),
    sequence('Before an NSAID', 'Stomach, kidney, heart, asthma', 'Age and other tablets', 'Is something healing?', 'Pick the least risky drug', 'Shortest course', 'Review'),
    dodont(['Combine paracetamol with an NSAID or tramadol', 'Use a topical NSAID for a joint near the skin', 'Check kidney function in the old and dry'], ['Give two NSAIDs together', 'Use a COX-2 drug in a patient with past heart events', 'Leave a regular NSAID running on a slow-healing fracture without thinking'])
  ],
  mistakes: [
    ['Giving paracetamol alone for pain after major orthopaedic surgery', 'It is a poor solo drug there and the patient needs more opioid.', 'Give it with an NSAID or tramadol (Essential Orthopedics ch. 114).'],
    ['Treating COX-2 drugs as safe for everyone', 'They still affect kidney and heart, and are avoided after a heart event.', 'Check heart and kidney history first (Essential Orthopedics ch. 11 and ch. 86).'],
    ['Adding a second NSAID because the first was weak', 'The risks add and the benefit does not.', 'Change drug or add a different class (DeLee ch. 6).']
  ],
  from: 'Essential Orthopedics ch. 114, ch. 11, ch. 86; Apley 10e ch. 4, 5, 18; DeLee & Drez ch. 6.',
  refs: ['eo-ch114-pain', 'eo-ch11-joint-drugs', 'apley10-oa-drugs', 'apley10-lbp-drugs', 'apley10-ch4', 'delee-4e-ch6', 'eo-ch86-lbp'],
  verify: [
    'Doses are given only where a book prints them: paracetamol (Essential Orthopedics), indomethacin, naproxen and etoricoxib for acute gout (Apley p. 86), indomethacin for heterotopic bone (Essential Orthopedics). No book prints a dose for ibuprofen, diclofenac, aceclofenac, ketorolac or celecoxib.',
    'Essential Orthopedics (2016) says celecoxib and rofecoxib are no longer in use because of heart events. Celecoxib is still sold in many countries. The statement is quoted as printed, not endorsed.',
    'The effect on bone healing is listed as a toxicity in Essential Orthopedics ch. 114 without a size or a time. The books opened do not tell how long a short course is safe after a fracture.',
    'Paracetamol liver safety and the usual maximum are not printed in the pages used. Check the formulary.',
    'Aceclofenac is not mentioned in any opened book.'
  ],
  which: {
    head: ['Situation', 'Choice the books give', 'Care'],
    rows: [
      ['Mild to moderate OA pain', 'Paracetamol, regular or when needed, with a topical NSAID. Then oral NSAID, COX-2 drug or opioid if still not enough (Apley ch. 5, p. 101)', 'Apley p. 562: in hip OA trials paracetamol was no better than placebo; the placebo effect is large'],
      ['After major surgery', 'Round-the-clock NSAID, COX-2 drug or paracetamol unless contraindicated, plus regional blocks (Essential Orthopedics ch. 114)', 'Stomach, kidney, bleeding, bone healing'],
      ['Acute gout, no other illness', 'An NSAID: indomethacin, naproxen or etoricoxib at the doses on their cards, high at first then tapered over 5 to 7 days (Apley p. 86)', 'Not with kidney disease, heart failure, ulcer or anticoagulant: a steroid is the better choice'],
      ['Acute low back pain', 'Paracetamol and NSAIDs, short course of opioid (Apley p. 519)', 'Past gastritis: COX-2 drug or paracetamol with an opioid. Past heart events: no COX-2 (Essential Orthopedics ch. 86)'],
      ['Stop heterotopic bone after hip or elbow surgery', 'Indomethacin is the first-ranked drug, then ibuprofen, then diclofenac (Essential Orthopedics, heterotopic ossification)', 'Doses and length are not agreed in the book'],
      ['Ankylosing spondylitis', 'Indomethacin 75 to 150 mg is the initial agent of choice (Essential Orthopedics ch. 11)', 'Class cautions apply'],
      ['An athlete before a game', 'Not an injection. Topical NSAID if enough (DeLee ch. 6)', 'Ketorolac can mask an injury']
    ],
    credit: 'Source: as named in each row.',
    fig: { quick: quickFig('drug-oa-algorithm', 'Algorithm for osteoarthritis management by Kellgren-Lawrence grade: where paracetamol, NSAIDs, opioids and injections come in.', EO_FIG(11, '6', '379')) },
    note: [
      table('The class rules for every NSAID', ['Point', 'What the books say'], [
        ['How they work', 'Block COX enzymes, so fewer prostaglandins: less pain and swelling (Essential Orthopedics ch. 114)'],
        ['What they add', 'Save opioid by 20 to 30% after major surgery and cut opioid side effects: sedation, nausea, ileus, urinary retention (ch. 114)'],
        ['Stomach and blood', 'Ulcer and bleeding with non-selective drugs. COX-2 selective drugs spare platelets, so are safer for bleeding if given before or during surgery (ch. 114). A proton pump inhibitor lowers stomach harm (DeLee ch. 6)'],
        ['Kidney', 'Lower kidney function, especially in low-flow states (ch. 114)'],
        ['Heart', 'All NSAIDs and COX-2 drugs can cause heart and kidney problems (ch. 11, p. 380)'],
        ['Bone healing', 'Listed as reduced with both selective and non-selective drugs (ch. 114). No size or timing is given'],
        ['Asthma', 'Aspirin may bring on asthma; COX-2 selective drugs do not seem to (ch. 114)'],
        ['Be careful in', 'Older patients, borderline kidney or blood status, past dyspepsia (ch. 114)']
      ], 'Source: Essential Orthopedics ch. 11 and 114; DeLee & Drez ch. 6.')
    ]
  },
  drugs: [
    { name: 'Paracetamol', alias: ['acetaminophen'],
      what: 'A pain and fever drug with poor anti-inflammatory effect. Its pain effect comes from central actions (descending serotonin pathways, central COX and nitric oxide synthase).',
      use: 'Soft-tissue pain. A background drug in a multimodal plan after surgery. First step in OA, with a topical NSAID. Acute low back pain.',
      avoid: 'On its own it is poor for pain after orthopaedic surgery (Essential Orthopedics ch. 114). In hip OA trials it did no better than placebo (Apley p. 562).',
      interacts: 'Synergy with NSAIDs and tramadol: together they cut opioid need by 40 to 50% (Essential Orthopedics ch. 114).',
      dose: 'OA: up to 4 g a day gave good relief with fewer side effects (Essential Orthopedics ch. 11, p. 379). Before surgery: 10 to 15 mg/kg by mouth one hour before (ch. 114). Intravenous: 10 mg/ml in a 100 ml vial over 15 to 30 minutes; onset 5 to 10 minutes, peak 1 to 2 hours (ch. 114).',
      tell: 'It eases pain and fever but does not reduce swelling. It works best together with other drugs after surgery.',
      mistake: 'Using it alone after a major operation, or expecting it to calm inflammation.',
      src: 'Essential Orthopedics ch. 114, pp. 1861\u20131862 and ch. 11, p. 379; Apley ch. 5, p. 101 and hip chapter p. 562; Apley ch. 18, p. 519.' },
    { name: 'Ibuprofen',
      what: 'An NSAID. The books name it with aspirin and naproxen as the common NSAIDs for pain and inflammation (for example thoracic outlet syndrome).',
      use: 'Pain and inflammation (class use). To prevent heterotopic bone it ranks after indomethacin and before diclofenac.',
      avoid: 'All the class rules in the table above.',
      interacts: 'No interaction is listed in the opened books. Do not add a second NSAID (DeLee ch. 6).',
      mistake: 'Taking it together with another over-the-counter NSAID.',
      src: 'Essential Orthopedics: thoracic outlet syndrome and heterotopic ossification sections; DeLee & Drez ch. 6.' },
    { name: 'Diclofenac', alias: ['diclofenac sodium', 'voveran'],
      what: 'An NSAID. As a gel it has lower stomach side effects than the tablet (see the topical page).',
      use: 'Pain and inflammation (class use). Last of the three ranked for heterotopic bone prevention.',
      avoid: 'Older diclofenac injections contained a preservative that scars. If injected into or beside a nerve they caused chemical neuritis and a nerve injury (Essential Orthopedics, nerve injury). Inject only into the proper muscle site.',
      mistake: 'Injecting near a nerve: older diclofenac injections with a fibrosing preservative caused chemical neuritis.',
      src: 'Essential Orthopedics, heterotopic ossification section and nerve injury section (injection injury); ch. 11, p. 379 (topical form).' },
    { name: 'Naproxen',
      what: 'An NSAID, named by Apley among the drugs of choice in acute gout.',
      use: 'Acute gout without other illness.',
      avoid: 'NSAIDs do not suit many gout patients: kidney disease, heart failure, peptic ulcer, or anticoagulant treatment. A steroid is probably the best alternative (Apley p. 86).',
      dose: 'Acute gout: 500 mg twice daily as the example, starting large and tapering over 5 to 7 days (Apley p. 86).',
      mistake: 'Continuing the full dose for weeks after the attack has settled.',
      src: 'Apley 10e ch. 4, p. 86; Essential Orthopedics (thoracic outlet syndrome).' },
    { name: 'Aceclofenac',
      what: 'Not covered in any opened book. Treat it under the class rules above.',
      mistake: 'Adding it to another NSAID.',
      src: 'No opened book mentions it.' },
    { name: 'Etoricoxib and celecoxib (COX-2 drugs)', alias: ['etoricoxib', 'celecoxib', 'COX-2 selective', 'coxib'],
      what: 'NSAIDs that block mainly COX-2, the enzyme made at sites of inflammation.',
      use: 'OA: as effective as non-selective NSAIDs with fewer stomach problems. Before or during surgery: no effect on platelets, so less bleeding risk. Acute gout: etoricoxib. Etoricoxib also lowers uric acid a little.',
      avoid: 'Past heart events (they have been shown to deteriorate with COX-2 drugs, Essential Orthopedics ch. 86). Kidney and heart effects stay. Essential Orthopedics ch. 114 says celecoxib is no longer in use because of heart events.',
      interacts: 'Aspirin-sensitive asthma does not seem to be triggered by COX-2 drugs.',
      dose: 'Etoricoxib 120 mg in acute gout, as the example (Apley p. 86). No dose is printed for celecoxib.',
      mistake: 'Calling them safe because the stomach is spared.',
      src: 'Essential Orthopedics ch. 11, pp. 380 and 457; ch. 86, p. 1343; ch. 114, pp. 1860\u20131861; Apley ch. 4, p. 86.' },
    { name: 'Ketorolac',
      what: 'A strong NSAID. Used in two ways in the books.',
      use: 'As an additive mixed into local anaesthetic to lengthen the effect of an infiltration or block (Essential Orthopedics ch. 114). As an intramuscular injection before sport: onset from 10 minutes, peak 30 to 60 minutes, effect 4 to 8 hours (DeLee ch. 6).',
      avoid: 'It can hide an injury and carries every NSAID risk (DeLee ch. 6). Oral drugs may do as well.',
      mistake: 'A routine injection before a game to play through pain.',
      src: 'Essential Orthopedics ch. 114, p. 1856; DeLee & Drez ch. 6.' },
    { name: 'Indomethacin',
      what: 'A strong NSAID with four uses in the books.',
      use: 'Acute gout. Ankylosing spondylitis (first agent of choice). To prevent heterotopic bone after hip surgery or an elbow contracture release (the first-ranked drug).',
      avoid: 'Class rules. If it cannot be used, radiotherapy is the other option for heterotopic bone (Essential Orthopedics).',
      dose: 'Acute gout: 50 to 75 mg twice daily (Apley p. 86). Ankylosing spondylitis: 75 to 150 mg (Essential Orthopedics ch. 11). Elbow bone prevention: 25 mg three times a day or 75 mg slow-release for 6 weeks after surgery (Essential Orthopedics, elbow stiffness).',
      mistake: 'Using it after the bone has already formed: it prevents, it does not remove.',
      src: 'Apley ch. 4, p. 86; Essential Orthopedics ch. 11 (spondyloarthropathy), heterotopic ossification, elbow stiffness chapter.' }
  ],
  links: [
    ['/topic/sports-nsaid-medicines-guide', 'NSAIDs and medicines in athletes', 'Ketorolac before games, banned drugs'],
    ['/topic/drug-topical-guide', 'Topical drugs', 'Diclofenac gel and the others'],
    ['/topic/drug-opioid-guide', 'Opioids', 'The next step of the ladder'],
    ['/topic/mbd-gout-guide', 'Gout', 'Attack, urate targets, which drug'],
    ['/topic/knee-oa-nonoperative-guide', 'Knee OA: non-operative care']
  ]
});
