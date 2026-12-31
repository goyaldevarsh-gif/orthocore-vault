import { APLEY_FIG, EO_FIG } from '../courtesy';
import { drugPage, quickFig, cards, dodont, sequence } from './drug-kit';

/* ------------------------------------------------------------------ opioids */
export const drugOpioid = drugPage({
  id: 'drug-opioid-guide', title: 'Opioids: One Card for Each Drug, and the Pain Ladder', place: 'drugOpioid',
  summary: 'Tramadol, tapentadol, codeine, morphine and buprenorphine: where each sits on the WHO ladder, equivalent doses, side effects to expect, what to avoid in the injured patient, doses only where a book prints them',
  aliases: ['tramadol', 'tapentadol', 'codeine', 'morphine', 'buprenorphine', 'buprenorphine patch', 'opioid', 'narcotic', 'WHO pain ladder', 'analgesic ladder', 'opioid equivalent dose', 'morphine equivalent', 'PCA morphine', 'patient controlled analgesia', 'opioid side effects', 'opioid constipation', 'naloxone', 'fentanyl', 'ketamine', 'strong painkiller', 'dard ki injection'],
  badges: ['Apley 10e', 'Essential Orthopedics ch. 114'],
  basis: 'Apley 10e ch. 10 (pain ladder), ch. on major trauma (intravenous analgesia); Essential Orthopedics ch. 114 (opioids, tramadol, tapentadol, PCA)',
  tagline: 'Opioids work on rest pain but not on pain with movement, and each one brings sedation, nausea, constipation and breathing risk. Use the weakest that works, with a non-opioid beside it, for the shortest time.',
  stats: [
    ['10 mg', 'Morphine equals 100 mg tramadol, 100 mg pethidine, 100 \u00b5g fentanyl, 0.3 mg buprenorphine, 30 mg pentazocine', 'info', 'Essential Orthopedics ch. 114, p. 1859: equipotent doses of commonly used opioids.'],
    ['10%', 'Tramadol is about one tenth as strong as morphine', 'info', 'Essential Orthopedics ch. 114, p. 1860.'],
    ['3 steps', 'WHO pain ladder: non-opioid, weak opioid, strong opioid, each with or without an adjuvant', 'ok', 'Apley 10e ch. 10, Fig. 10.44, p. 275.']
  ],
  look: [
    ['Before an opioid: age, breathing, kidney function, sedatives or other nerve-acting drugs, and the pain type (rest pain or movement pain).', 'Essential Orthopedics ch. 114: respiratory depression especially in the elderly; opioids have no anti-inflammatory property so control pain on movement poorly.'],
    ['Ask what other tablets are being taken. Tapentadol clashes with noradrenaline-uptake drugs and tricyclics.', 'Essential Orthopedics ch. 114, tapentadol.']
  ],
  act: [
    ['Climb the ladder only as far as needed, and keep a non-opioid beside the opioid at every step.', 'Apley ch. 10, Fig. 10.44.'],
    ['After the acute phase, step down to a controlled-release opioid or to non-opioids for late recovery and rehabilitation.', 'Essential Orthopedics ch. 114: controlled-release opioids are an optimal step-down choice.']
  ],
  flags: [
    ['Drowsiness, slow or shallow breathing, or confusion after a dose, especially in an older patient: stop and treat.', 'Essential Orthopedics ch. 114: respiratory depression, sedation.'],
    ['In an injured patient do not use a partial agonist such as buprenorphine: naloxone does not fully reverse it.', 'Apley p. 666.']
  ],
  numbers: ['Morphine 10 mg = tramadol 100 mg = buprenorphine 0.3 mg = fentanyl 100 \u00b5g', 'Tapentadol: highest daily dose 600 to 700 mg', 'Ketamine as an analgesic in the injured: 0.1 to 0.5 mg/kg intravenously'],
  key: [
    ['The ladder is for any pain: start with a non-opioid, add a weak opioid, then a strong one, each with or without an adjuvant. It was built for cancer pain but is used for acute and chronic pain.', 'Apley ch. 10: the concept can be adapted for the management of acute or chronic pain in other settings.'],
    ['Opioids lack anti-inflammatory action, so they control rest pain better than pain on moving. That is why they are given with NSAIDs, paracetamol and nerve blocks after surgery.', 'Essential Orthopedics ch. 114.'],
    ['Titrate morphine against the patient. The response varies widely between people.', 'Apley p. 666: diluted and titrated against patient response because of wide variation in effect.']
  ],
  glance: [
    cards('Five opioids in a line', ['Pill', 'Codeine', 'Step 2 of the ladder', 'info'], ['Activity', 'Tramadol', 'Weak: 10% of morphine; little constipation or breathing depression', 'ok'], ['Gauge', 'Tapentadol', 'Strong but kind to kidney; many interactions', 'warn'], ['Siren', 'Morphine', 'The standard strong drug. Titrate', 'danger']),
    sequence('Before an opioid', 'Non-opioid and block first?', 'Breathing, age, kidney', 'Other tablets', 'Lowest dose, shortest time', 'Bowel plan', 'Review and step down'),
    dodont(['Combine with paracetamol, NSAID or a block', 'Give an antiemetic with morphine', 'Plan the step-down at the start'], ['Use buprenorphine in an acutely injured patient', 'Give intramuscular opioids for routine post-operative pain', 'Rely on opioid for pain on movement'])
  ],
  mistakes: [
    ['Giving buprenorphine to a fresh trauma patient', 'A partial agonist is not fully reversed by naloxone.', 'Use a pure agonist such as morphine and titrate (Apley p. 666).'],
    ['Using tramadol above the recommended dose', 'Seizures can occur.', 'Stay in the recommended range (Essential Orthopedics ch. 114).'],
    ['Treating movement pain with opioid alone', 'Opioids do not reduce inflammation.', 'Add an NSAID, paracetamol or a nerve block (Essential Orthopedics ch. 114).']
  ],
  from: 'Apley 10e ch. 10 and p. 666; Essential Orthopedics ch. 114.',
  refs: ['apley10-pain-ladder', 'apley10-trauma-analgesia', 'eo-ch114-pain'],
  verify: [
    'Doses printed by the books: the PCA table (morphine, tramadol), the equivalence line, tapentadol maximum, ketamine analgesic dose. No oral starting dose for codeine, morphine, tramadol or buprenorphine is printed in the pages used.',
    'Buprenorphine patches are not described in any opened book. The only mentions are the equivalence figure and the warning not to use it in the injured patient.',
    'Codeine is only named, as the example of a weak opioid on the ladder.',
    'Constipation, nausea and itching are listed as class effects; the book gives no rates.'
  ],
  which: {
    head: ['Situation', 'Choice the books give', 'Care'],
    rows: [
      ['Acute injury, hospital', 'Intravenous morphine, diluted and titrated, with an antiemetic (cyclizine or ondansetron). Fentanyl is increasingly used. Ketamine when breathing must be preserved or opioid fails (Apley p. 666)', 'Not buprenorphine. Nerve blocks only after discussion with the surgeon: they can mask compartment syndrome'],
      ['After major surgery', 'Systemic opioid for the acute phase, ideally by PCA, plus non-opioids and blocks (Essential Orthopedics ch. 114)', 'Monitor in the first 2 to 24 hours of PCA'],
      ['Late recovery and rehabilitation', 'A controlled-release opioid as step-down, or stop (Essential Orthopedics ch. 114)', 'Plan this at the start'],
      ['Pain when an NSAID cannot be used (OA)', 'Tramadol, or tramadol with paracetamol (Essential Orthopedics ch. 11, p. 380)', 'Seizure risk above the dose range'],
      ['Mild to moderate pain', 'Step 1 or 2 of the ladder: non-opioid, then codeine as the weak opioid (Apley Fig. 10.44)', '']
    ],
    credit: 'Source: as named in each row.',
    fig: { quick: quickFig('drug-who-ladder', 'The World Health Organization pain ladder: step 1 non-opioid, step 2 weak opioid, step 3 strong opioid, each with or without an adjuvant.', APLEY_FIG('10.44', '275')) },
    note: []
  },
  drugs: [
    { name: 'Tramadol',
      what: 'A synthetic, centrally acting analgesic. It binds weakly to the mu opioid receptor and also blocks norepinephrine and serotonin reuptake. The liver (CYP2D6) turns it into an active metabolite.',
      use: 'Moderate pain, mainly when an NSAID cannot be used. With paracetamol, with or without a tricyclic, for pain from central sensitisation. Late after surgery together with paracetamol and a continuous block.',
      avoid: 'Seizures at doses above the recommended range. It is weak: about 10% of morphine.',
      interacts: 'Synergy with NSAIDs and paracetamol (opioid saving 40 to 50%).',
      dose: 'PCA: 4 to 5 mg/ml, bolus 10 to 20 mg, lockout 6 to 10 minutes (Essential Orthopedics ch. 114, Table 4). 100 mg tramadol equals 10 mg morphine. Oral and rectal doses are not printed.',
      tell: 'It is gentler on the bowel and breathing than morphine, but too much can cause a fit.',
      mistake: 'Going above the dose range to get more effect.',
      src: 'Essential Orthopedics ch. 114, pp. 1855\u20131860 and ch. 11, p. 380.' },
    { name: 'Tapentadol',
      what: 'A newer synthetic opioid that works on the mu receptor and also blocks noradrenaline reuptake. It has 18 times the receptor affinity of morphine but is 2 to 3 times less potent.',
      use: 'Moderate to severe pain by mouth. Can be used safely in kidney impairment.',
      avoid: 'Not with noradrenaline-uptake inhibitors or tricyclic antidepressants (severe hypertension). Avoid other serotonin-uptake drugs (serotonin syndrome). Contraindicated in bronchial asthma and paralytic ileus.',
      dose: 'By mouth every 4 to 6 hours in divided doses; the highest daily dose is 600 to 700 mg (Essential Orthopedics ch. 114, p. 1862).',
      mistake: 'Adding it to amitriptyline or an SSRI without thinking.',
      src: 'Essential Orthopedics ch. 114, p. 1862.' },
    { name: 'Codeine',
      what: 'The standard example of a weak opioid on step 2 of the WHO ladder.',
      use: 'Mild to moderate pain not controlled by a step-1 drug.',
      avoid: 'Opioid class cautions apply.',
      mistake: 'Skipping the non-opioid: step 2 is a weak opioid plus a non-opioid.',
      src: 'Apley ch. 10, Fig. 10.44, p. 275; Essential Orthopedics ch. 114 (listed as an opioid agonist).' },
    { name: 'Morphine',
      what: 'A pure mu agonist. The usual drug for intravenous analgesia in the injured patient and the reference for equivalent doses.',
      use: 'Severe pain, intravenous in hospital. After major surgery by PCA, epidural or intrathecal routes. Mixed with bupivacaine in an epidural.',
      avoid: 'Side effects: respiratory depression, sedation, low blood pressure, nausea, itching, urinary retention, ileus and constipation. Wide variation between patients, so titrate.',
      interacts: 'Naloxone reverses it. The stimulant doxapram can reverse breathing depression and keep the pain relief. Give cyclizine or ondansetron with it (Apley p. 666).',
      dose: 'PCA: 1 mg/ml, bolus 0.5 to 2 mg, lockout 5 to 10 minutes, background 0 to 2 mg/h (Essential Orthopedics ch. 114, Table 4). Epidural: morphine 3 to 5 mg with bupivacaine 0.05 to 0.125% gives 8 to 12 hours of relief. Ketamine 250 \u00b5g/kg with IV morphine added relief.',
      tell: 'It will make you sleepy and may make you sick; tell the nurse at once if breathing feels slow.',
      mistake: 'Giving intramuscular morphine routinely when PCA or a block is possible: Essential Orthopedics prefers epidural, intrathecal and regional techniques to intramuscular opioids.',
      src: 'Apley p. 666; Essential Orthopedics ch. 114, pp. 1856\u20131859.' },
    { name: 'Buprenorphine', alias: ['buprenorphine patch'],
      what: 'A partial agonist at the mu receptor.',
      avoid: 'In an acutely injured patient: naloxone does not fully reverse it (Apley p. 666).',
      dose: 'Equivalence only: 0.3 mg is equal to 10 mg morphine (Essential Orthopedics ch. 114, p. 1859). No patch dose or schedule is printed.',
      mistake: 'Using it as the opioid in a fresh trauma patient.',
      src: 'Apley p. 666; Essential Orthopedics ch. 114, p. 1859. The patch is not described in any opened book.' }
  ],
  links: [
    ['/topic/trauma-analgesia-blocks-guide', 'Casualty pain relief and local blocks', 'Ladder, blocks, limits'],
    ['/topic/drug-nsaid-guide', 'Paracetamol and NSAIDs', 'Step 1'],
    ['/topic/drug-neuro-muscle-guide', 'Nerve-pain and muscle drugs', 'Adjuvants'],
    ['/topic/trauma-crps-guide', 'CRPS']
  ]
});

/* ------------------------------------------------------------------ neuropathic and muscle */
export const drugNeuro = drugPage({
  id: 'drug-neuro-muscle-guide', title: 'Nerve-Pain and Muscle Drugs: Gabapentin, Pregabalin, Amitriptyline, Duloxetine, Muscle Relaxants', place: 'drugNeuro',
  summary: 'Gabapentin, pregabalin, amitriptyline, duloxetine and the muscle relaxants (tizanidine, thiocolchicoside, cyclobenzaprine): for which pain, what the books say about each, and what the muscle relaxants have not been shown to do',
  aliases: ['gabapentin', 'pregabalin', 'amitriptyline', 'nortriptyline', 'duloxetine', 'tizanidine', 'thiocolchicoside', 'muscle relaxant', 'cyclobenzaprine', 'tricyclic antidepressant', 'neuropathic pain drug', 'nerve pain tablets', 'sciatica tablets', 'radiculopathy drugs', 'fibromyalgia drugs', 'CRPS drugs', 'carbamazepine', 'diazepam muscle relaxant', 'pregabalin swelling ankle', 'sciatica ki goli', 'nas dabne ka dard'],
  badges: ['Essential Orthopedics ch. 86, 114', 'Apley 10e'],
  basis: 'Essential Orthopedics ch. 86 (low back pain drugs) and ch. 114; Apley 10e ch. 10, 18 and CRPS',
  tagline: 'Nerve-pain drugs help burning and shooting pain, not ordinary back pain. Muscle relaxants have no first-line place and are often prescribed without reason. Taper, do not stop suddenly.',
  stats: [
    ['300 to 1,200 mg', 'Oral gabapentin range quoted for post-operative pain, started low and raised', 'info', 'Essential Orthopedics ch. 114, p. 1862.'],
    ['Not first line', 'Muscle relaxants for back pain: no recommendation as first-line agents', 'warn', 'Essential Orthopedics ch. 86, p. 1344.'],
    ['Taper', 'Anticonvulsants must be withdrawn slowly, or seizures can be set off', 'danger', 'Essential Orthopedics ch. 86, p. 1343.']
  ],
  look: [
    ['What kind of pain is it: burning or shooting (nerve) or dull and mechanical? Is there a root or nerve cause to treat first?', 'Essential Orthopedics ch. 86: membrane stabilisers are for radiating pain and for lancinating or burning pain.'],
    ['Heart failure, ankle swelling, other sedatives, other antidepressants, and liver function.', 'Essential Orthopedics ch. 86 (pregabalin and heart failure) and ch. 114.']
  ],
  act: [
    ['Use a nerve-pain drug for radiculopathy, CRPS and fibromyalgia, and for opioid saving after surgery. Start low and raise to the highest dose the patient tolerates.', 'Essential Orthopedics ch. 114; Apley pp. 278, 519, 745.'],
    ['Use a tricyclic for chronic back pain and for sleep in fibromyalgia.', 'Apley p. 519: tricyclics are more useful for chronic back pain. Apley p. 278: low-dose amitriptyline aids sleep.']
  ],
  flags: [
    ['Pregabalin causes ankle swelling and can worsen heart failure. Use with caution in heart disease.', 'Essential Orthopedics ch. 86, pp. 1343\u20131344.'],
    ['Do not stop an anticonvulsant suddenly.', 'Essential Orthopedics ch. 86: taper slowly lest seizures are precipitated.']
  ],
  numbers: ['Gabapentin: start low; range 300 to 1,200 mg by mouth', 'Fibromyalgia: low-dose amitriptyline for sleep, gabapentin or pregabalin for nerve pain', 'Muscle relaxants: no first-line recommendation'],
  key: [
    ['Gabapentin and pregabalin quiet nerve-pain signalling by blocking calcium entry in nerve endings. They also reduce opioid need after surgery.', 'Essential Orthopedics ch. 114: bind the alpha-2 subunit of voltage-gated calcium channels, antihyperalgesic and opioid-sparing.'],
    ['Pregabalin has no breathing depression and spares the stomach, but causes ankle swelling and can worsen heart failure.', 'Essential Orthopedics ch. 114 and ch. 86.'],
    ['Muscle relaxants are a mixed group, often given in fixed combination with NSAIDs, and possibly the most irrationally prescribed.', 'Essential Orthopedics ch. 86, p. 1344.']
  ],
  glance: [
    cards('Five drugs, one line each', ['Zap', 'Gabapentin and pregabalin', 'Nerve pain, opioid sparing; swelling, sleepiness', 'ok'], ['Moon', 'Amitriptyline', 'Chronic back pain, sleep in fibromyalgia', 'info'], ['Activity', 'Duloxetine', 'Not covered in the opened books', 'warn'], ['Ban', 'Muscle relaxants', 'No first-line place', 'danger']),
    sequence('Before a nerve-pain drug', 'Treat the cause: root, nerve, CRPS', 'Heart, liver, other sedatives', 'Start low', 'Raise to effect', 'Review in weeks', 'Taper to stop'),
    dodont(['Start low and raise slowly', 'Treat radiculopathy with a nerve-pain drug', 'Taper before stopping'], ['Give a muscle relaxant as the first drug', 'Stop an anticonvulsant suddenly', 'Use pregabalin freely in heart failure'])
  ],
  mistakes: [
    ['Starting a muscle relaxant first for back pain', 'No source recommends it first, and it is often given in a fixed combination without reason.', 'Begin with paracetamol, NSAID and exercise (Essential Orthopedics ch. 86; Apley p. 519).'],
    ['Stopping gabapentin or pregabalin suddenly', 'Seizures can be set off.', 'Taper slowly (Essential Orthopedics ch. 86).'],
    ['Pregabalin in a patient with ankle swelling and heart failure', 'It makes the swelling and the failure worse.', 'Use with caution or choose another drug (Essential Orthopedics ch. 86).']
  ],
  from: 'Essential Orthopedics ch. 86 and ch. 114; Apley 10e ch. 10, ch. 18 and CRPS.',
  refs: ['eo-ch86-lbp', 'eo-ch114-pain', 'apley10-pain-ladder', 'apley10-lbp-drugs', 'apley10-crps-drugs'],
  verify: [
    'Only one dose is printed: gabapentin 300 to 1,200 mg by mouth (post-operative use). No dose is printed for pregabalin, amitriptyline or the muscle relaxants for adults.',
    'Duloxetine is not mentioned in any opened book, so its card is empty by design.',
    'Thiocolchicoside is only named in a list of muscle relaxants (Essential Orthopedics ch. 86). Tizanidine is described in the cerebral palsy chapter for spasticity in children, not for back pain.',
    'The books give no numbers on how much these drugs help in sciatica.'
  ],
  which: {
    head: ['Problem', 'What the books name', 'Care'],
    rows: [
      ['Radiculopathy, burning or shooting limb pain', 'Gabapentin or pregabalin (Essential Orthopedics ch. 86; Apley p. 519: gabapentin tends to be used in radiculopathy)', 'Taper to stop. Pregabalin: ankle swelling, heart failure'],
      ['Chronic back pain', 'A tricyclic such as amitriptyline or nortriptyline (Essential Orthopedics ch. 86; Apley p. 519)', 'Sedation'],
      ['Fibromyalgia', 'Low-dose amitriptyline for sleep, gabapentin or pregabalin for nerve pain, analgesics for symptoms, exercise first (Apley p. 278)', ''],
      ['CRPS', 'Amitriptyline, carbamazepine or gabapentin may help, with a pain specialist and physiotherapy (Apley p. 745)', 'Physiotherapy is the mainstay'],
      ['Opioid-sparing after surgery', 'Gabapentin or pregabalin before surgery (Essential Orthopedics ch. 114)', 'Start low'],
      ['Spasm in back pain', 'No muscle relaxant is recommended first-line (Essential Orthopedics ch. 86). Apley p. 519 lists a short course of a non-benzodiazepine relaxant such as cyclobenzaprine for acute back pain', 'Sedation']
    ],
    credit: 'Source: as named in each row.',
    fig: { quick: quickFig('drug-lbp-algorithm', 'Algorithm for the drug treatment of low back pain: where paracetamol, NSAIDs, nerve-pain drugs and muscle relaxants sit.', EO_FIG(86, '5', '1344')) },
    note: []
  },
  drugs: [
    { name: 'Gabapentin',
      what: 'An anti-epileptic drug that binds the alpha-2 subunit of presynaptic calcium channels and so stops release of the transmitters that carry pain.',
      use: 'Radiculopathy and burning or shooting pain. Fibromyalgia. CRPS. Before surgery to save opioid over 24 hours (antihyperalgesic).',
      avoid: 'Slow withdrawal needed. Other sedatives add to drowsiness (class point).',
      dose: 'By mouth 300 to 1,200 mg. Start low and raise to the highest tolerated dose, judged by pain relief and side effects (Essential Orthopedics ch. 114, p. 1862).',
      tell: 'It may make you drowsy at first. Do not stop all at once.',
      mistake: 'Starting at the full dose.',
      src: 'Essential Orthopedics ch. 114, p. 1862 and ch. 86, p. 1343; Apley pp. 278, 519, 745.' },
    { name: 'Pregabalin',
      what: 'A derivative of gabapentin and a structural analogue of GABA with pain-relieving, sedative and anti-anxiety effects.',
      use: 'The same uses as gabapentin; the nerve-pain drug named most often in the back-pain chapter.',
      avoid: 'Pedal oedema and worsening of congestive heart failure. Withdraw slowly.',
      watch: 'Ankle swelling. No breathing depression and no stomach effect (useful after surgery).',
      dose: 'Not printed in the opened books.',
      tell: 'Ankle swelling can appear; report it.',
      mistake: 'Giving it to a patient already in heart failure without a plan.',
      src: 'Essential Orthopedics ch. 114, p. 1862 and ch. 86, pp. 1343\u20131344; Apley p. 278.' },
    { name: 'Amitriptyline', alias: ['nortriptyline', 'tricyclic antidepressant'],
      what: 'A tricyclic antidepressant that blocks reuptake of norepinephrine and serotonin at nerve endings, which modulates pain.',
      use: 'Chronic low back pain. Fibromyalgia, in low dose to help sleep. CRPS. Part of the combination for central sensitisation (tramadol plus paracetamol, with or without a tricyclic).',
      avoid: 'Tapentadol with a tricyclic can cause severe hypertension.',
      mistake: 'Expecting an effect in days; it is a modulator, not a quick painkiller.',
      src: 'Essential Orthopedics ch. 86, p. 1344 and ch. 114, pp. 1855 and 1862; Apley pp. 278, 519, 745.' },
    { name: 'Duloxetine',
      what: 'Not covered in any opened book.',
      mistake: 'Assuming it is interchangeable with a tricyclic.',
      src: 'No opened book mentions it. Use the formulary and the current guideline.' },
    { name: 'Muscle relaxants: tizanidine, thiocolchicoside, cyclobenzaprine', alias: ['tizanidine', 'thiocolchicoside', 'cyclobenzaprine', 'diazepam', 'metaxalone', 'muscle relaxant'],
      what: 'A mixed group said to ease the muscle spasm that goes with nerve irritation. Examples named: cyclobenzaprine, tizanidine, thiocolchicoside, diazepam, metaxalone.',
      use: 'Acute back pain, short course, only as an add-on (cyclobenzaprine: Apley p. 519). Tizanidine, an alpha-2 agonist, lowers muscle tone in spasticity such as cerebral palsy.',
      avoid: 'No recommendation as first-line agents. Commonly combined with NSAIDs in fixed-dose tablets and possibly the most irrationally prescribed. Tizanidine: hepatotoxicity, sedation, dizziness, dry mouth.',
      mistake: 'A fixed NSAID and relaxant tablet as the first prescription for every back pain.',
      src: 'Essential Orthopedics ch. 86, p. 1344 and ch. 28 (cerebral palsy, tizanidine); Apley p. 519.' }
  ],
  links: [
    ['/topic/opd-back-leg-pain-guide', 'Low back pain, sciatica and walking leg pain'],
    ['/topic/trauma-crps-guide', 'Complex regional pain syndrome'],
    ['/topic/drug-opioid-guide', 'Opioids'],
    ['/topic/drug-nsaid-guide', 'Paracetamol and NSAIDs']
  ]
});
