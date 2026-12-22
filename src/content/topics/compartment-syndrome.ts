import type { Topic } from '../types';

const APLEY = (fig: string, page: string) => `Courtesy: Apley & Solomon’s System of Orthopaedics and Trauma, 10th ed. (CRC Press, 2018), Figure ${fig}, p. ${page}.`;

export const compartmentSyndrome: Topic = {
  id: 'compartment-syndrome',
  title: 'Acute Compartment Syndrome',
  area: 'trauma',
  category: 'polytrauma',
  region: 'Emergency',
  crumb: 'Trauma / Polytrauma & Emergency',
  summary: 'Recognise early, monitor hourly, measure when unsure, decompress immediately',
  aliases: ['ACS', 'compartment syndrome', 'fasciotomy', 'delta P', 'ΔP', 'compartment pressure', 'Volkmann', 'pain on passive stretch', 'two-incision fasciotomy', 'four compartment fasciotomy'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Limb position: BOAST 2025 says elevate the limb after releasing dressings and reassess within 30 minutes; Apley 10e says nurse the limb flat because elevation lowers perfusion. The app follows BOAST, the newer source. Please confirm local practice.',
    'Apley suggests fasciotomy if soft signs do not improve within 2 hours of splitting dressings; BOAST gives no time limit but asks for hourly review and senior assessment.',
    'The AAOS 2025 compartment syndrome guideline was read through a web summary tool (the last 20,000 characters, including the wound-care rationale, were not read). Its summary wrote the ΔP rule as “greater than 30 mmHg” while its rationale and BOAST use “under 30 mmHg”. The app follows BOAST and the study cut-off. Check the PDF.',
    'AAOS names no single absolute pressure cut-off and gives no formal fasciotomy timing. BOAST 2025 and Apley give the 40 mmHg and 2-hour rules; these have no AAOS grade. BOAST gives no evidence grades at all.'
  ],
  updated: '2026-12-11',
  badges: ['AAOS 2025', 'BOAST 2025'],
  quickCard: {
    basis: "BOAST Compartment Syndrome standard (2025) · AAOS Acute Compartment Syndrome CPG (2025)",
    figure: "figures/apley-23-22-fasciotomy-lines.webp",
    act: [
      { text: "Suspect it: release every circumferential dressing, split padding to skin, elevate, reassess within 30 minutes.", ev: "BOAST 2025" },
      { text: "Unclear: repeat the exam hourly, measure pressure with a simultaneous blood pressure, get senior review.", ev: "BOAST 2025" },
      { text: "Diagnosed: immediate decompression. Open every involved compartment (two incisions for the leg), debride dead muscle, leave wounds open.", ev: "BOAST 2025" },
      { text: "After fasciotomy: plastic surgeon within 24 h, re-explore within 72 h.", ev: "BOAST 2025" }
    ],
    flags: [
      "At risk: elbow and forearm fractures, proximal tibia, crush injuries, tight casts; patients who cannot report pain (sedated, regional block).",
      "Late presentation: two-consultant decision; renal failure from myoglobin."
    ],
    numbers: [
      "ΔP (diastolic minus compartment pressure) under 30 mmHg: increased risk (AAOS: moderate, for ruling out).",
      "Pressure over 40 mmHg: consider urgent decompression. Muscle dies after 4–6 hours of total ischaemia."
    ],
    look: [
      "Pain out of proportion or a bursting feeling is earliest. Pain on passive stretch, later altered sensation and weakness. Pallor and absent pulses are late or absent.",
      "A clinical diagnosis; at-risk patients are assessed hourly and findings documented."
    ]
  },
  keyPoints: [
    'Pain out of proportion to the injury and pain on passive stretch are the key findings. Pulses can be present.',
    'At risk: assess hourly and document every time, positive or negative (BOAST).',
    'Suspicion: release all circumferential dressings down to skin and reassess within 30 minutes (BOAST).',
    'ΔP (diastolic minus compartment pressure) under 30 mmHg raises the risk; absolute pressure over 40 mmHg: consider urgent decompression (BOAST).',
    'Once diagnosed, decompress immediately. Leg: two incisions, all four compartments (BOAST).'
  ],
  refs: ['boast-acs-2025', 'aaos-acs-2025', 'apley10-ch23-acs'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'why', text: 'Bleeding, oedema or infection raise pressure inside a closed osseofascial compartment. Capillary flow falls, muscle becomes ischaemic, swells more, and the cycle tightens. After about 6 hours, muscle and nerve die; nerve can regenerate but dead muscle becomes fibrous (Volkmann’s contracture).', always: true },
        { t: 'list', items: [
          'High-risk injuries: elbow and forearm fractures, proximal third tibia, multiple hand or foot fractures, crush injuries, circumferential burns (Apley).',
          'Also after fixation surgery, prolonged procedures, tight casts and infection.',
          'Patients who cannot report pain: unconscious, sedated, or under regional block.'
        ], always: true }
      ],
      refs: ['apley10-ch23-acs', 'boast-acs-2025']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'table', head: ['Finding', 'Value'], rows: [
          ['Pain out of proportion, bursting feeling', 'Earliest and often the only sign'],
          ['Pain on passive stretch of the compartment muscles', 'Key sign (toes or fingers passively extended)'],
          ['Altered sensation, weakness', 'Later'],
          ['Pallor, absent pulses', 'Late or absent: ischaemia is at capillary level']
        ], credit: 'Apley & Solomon 10e, ch. 23; BOAST 2025.', always: true },
        { t: 'rec', org: 'BOAST 2025', strength: 'Standard', text: 'Make compartment syndrome assessment a routine, documented part of every limb injury, after limb surgery, and after long procedures. Record time and mechanism of injury, consciousness, neurology, circulation, pain level and response to analgesia, including opioid dose and rate.', ref: 'boast-acs-2025', always: true },
        { t: 'rec', org: 'BOAST 2025', strength: 'Standard', text: 'For at-risk patients, assess every hour and document findings, positive or negative, with your interpretation and plan.', ref: 'boast-acs-2025' },
        { t: 'rec', org: 'BOAST 2025', strength: 'Standard', text: 'Use regional anaesthesia in limb trauma only after a joint decision by patient, anaesthetist and surgeon, with an agreed policy on who monitors the compartments afterwards.', ref: 'boast-acs-2025' }
      ],
      refs: ['boast-acs-2025', 'apley10-ch23-acs']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'p', text: 'Compartment syndrome is a clinical diagnosis. Imaging does not rule it in or out. Measure pressure when the examination is inconclusive or impossible.', always: true },
        { t: 'rec', org: 'BOAST 2025', strength: 'Standard', text: 'If the assessment is inconclusive or incomplete, repeat and document it hourly, consider measuring pressure in every suspect compartment with a simultaneous blood pressure, and get a senior decision-maker to review.', ref: 'boast-acs-2025', always: true },
        { t: 'table', head: ['AAOS 2025 diagnosis statement', 'Strength'], rows: [
          ['Intracompartmental pressure monitoring assists in diagnosing acute compartment syndrome', 'Moderate'],
          ['Repeated or continuous monitoring using ΔP (diastolic blood pressure minus compartment pressure) helps to rule it out. The study cut-off was ΔP under 30 mmHg for more than 2 hours', 'Moderate'],
          ['Serial clinical examination in an awake patient helps to rule it in', 'Limited'],
          ['Patient cannot be examined reliably: repeat or continuously measure pressure until it is diagnosed or ruled out', 'Consensus'],
          ['Myoglobinuria and serum troponin may help in lower limb trauma', 'Limited'],
          ['Femoral vein lactate during embolectomy in acute vascular ischaemia may help', 'Moderate'],
          ['Myoglobinuria does not help in electrical injury', 'Limited']
        ], credit: 'AAOS. Management of Acute Compartment Syndrome: Clinical Practice Guideline (published 18 November 2025). Limited means low-quality or conflicting evidence; Moderate means two or more consistent moderate studies or one high-quality study; Consensus means no supporting evidence.', always: true },
        { t: 'pearl', text: 'Work out ΔP with the compartment calculator in Clinical Tools.', always: true }
      ],
      refs: ['boast-acs-2025', 'aaos-acs-2025']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Pressure', 'Meaning (BOAST 2025)'], rows: [
          ['ΔP = diastolic BP − compartment pressure, under 30 mmHg', 'Increased risk: consultant decides between decompression and continued monitoring'],
          ['Absolute compartment pressure over 40 mmHg', 'Consider urgent decompression']
        ], credit: 'BOAST 2025 footnotes.', always: true },
        { t: 'p', text: 'Apley treats ΔP under 30 mmHg as an indication for immediate decompression, and adds that clinical diagnosis justifies fasciotomy even without a pressure reading.' }
      ],
      refs: ['boast-acs-2025', 'apley10-ch23-acs']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'table', head: ['AAOS 2025 treatment statement', 'Strength'], rows: [
          ['No formal recommendation on the timing of fasciotomy', 'No grade (two studies found no difference between early and late)'],
          ['Technique (one or two incisions) matters less than complete decompression of every compartment', 'Consensus'],
          ['Late or missed syndrome with irreversible damage in an adult: fasciotomy is not indicated', 'Consensus'],
          ['Long-bone fracture with syndrome needing fasciotomy: stabilise with operative fixation (external or internal)', 'Limited (raised from Consensus in 2025)'],
          ['Late or missed syndrome: if the fracture needs stabilising, use external fixation or casting that does not open the compartment', 'Consensus'],
          ['Negative pressure wound therapy after fasciotomy may shorten time to closure and reduce skin grafting', 'Limited']
        ], credit: 'AAOS. Management of Acute Compartment Syndrome: Clinical Practice Guideline (18 November 2025). Summarised. BOAST 2025 below gives no evidence grades.', always: true },
        { t: 'steps', items: [
          { title: 'Suspect', text: 'Release every circumferential dressing and split cast padding down to skin. Splitting plaster alone is useless (Apley).' },
          { title: 'Reassess within 30 minutes', text: 'BOAST: elevate the limb and reassess within 30 minutes.' },
          { title: 'Unclear?', text: 'Hourly review, pressure measurement, senior review.' },
          { title: 'Diagnosed', text: 'Immediate surgical decompression (NCEPOD category 1).' }
        ], always: true },
        { t: 'rec', org: 'BOAST 2025', strength: 'Standard', text: 'Late presentation or late diagnosis carries a high risk of surgical complications: involve two consultants. Non-operative care with renal assessment and protection is an option.', ref: 'boast-acs-2025' },
        { t: 'rec', org: 'BOAST 2025', strength: 'Standard', text: 'Foot compartment syndrome: there is no consensus. Document the reasoning for the plan chosen.', ref: 'boast-acs-2025' }
      ],
      refs: ['boast-acs-2025', 'apley10-ch23-acs']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'figure', src: 'figures/apley-23-22-fasciotomy-lines.webp', caption: 'Two-incision leg fasciotomy lines: 1 cm behind the posteromedial border of the tibia (PM) and 2–3 cm lateral to the tibial crest (C). These lines spare the perforators that supply future flaps.', credit: APLEY('23.22', '730'), always: true },
        { t: 'rec', org: 'BOAST 2025', strength: 'Standard', text: 'Open every involved compartment and debride dead muscle. In the leg, use two incisions to decompress all four compartments. Record the appearance and viability of each compartment in the operation note.', ref: 'boast-acs-2025', always: true },
        { t: 'list', items: ['Leave the wounds open (Apley).'] }
      ],
      refs: ['boast-acs-2025', 'apley10-ch23-acs']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'rec', org: 'BOAST 2025', strength: 'Standard', text: 'Discuss every patient with a plastic surgeon within 24 hours of fasciotomy. Re-explore within 72 hours, or sooner if needed, with a documented plan for definitive soft tissue cover.', ref: 'boast-acs-2025', always: true },
        { t: 'list', items: ['At the second look: debride any necrotic muscle; close without tension or skin graft if healthy (Apley).'] }
      ],
      refs: ['boast-acs-2025', 'apley10-ch23-acs']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'Rehabilitation follows the underlying fracture and the definitive soft tissue cover agreed with the plastic surgeons (BOAST).', always: true }
      ],
      refs: ['boast-acs-2025']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Complication', 'Notes'], rows: [
          ['Muscle necrosis', 'Dead after 4–6 hours of total ischaemia (Apley)'],
          ['Volkmann’s ischaemic contracture', 'Fibrosis of infarcted muscle'],
          ['Renal failure', 'From myoglobin, especially with late presentation or crush'],
          ['Complications of late fasciotomy', 'High surgical risk: two-consultant decision (BOAST)']
        ], always: true }
      ],
      refs: ['apley10-ch23-acs', 'boast-acs-2025']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: ['BOAST: Diagnosis and Management of Compartment Syndrome of the Extremities (BOA, 2014, updated July 2025).'] }
      ],
      refs: ['boast-acs-2025']
    },
    { kind: 'references', quick: [] }
  ]
};
