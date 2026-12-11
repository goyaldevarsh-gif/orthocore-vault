import type { Topic } from '../types';

export const primarySurvey: Topic = {
  id: 'primary-survey',
  title: 'Major Trauma: Primary Survey and Damage Control',
  area: 'trauma',
  category: 'polytrauma',
  region: 'Emergency',
  crumb: 'Trauma / Polytrauma & Emergency',
  summary: 'The first hour: bleeding control, tranexamic acid, imaging, when to do damage control, fat embolism and crush syndrome',
  aliases: ['ATLS', 'polytrauma', 'major trauma', 'primary survey', 'cABCDE', 'damage control', 'DCO', 'damage control orthopaedics', 'early appropriate care', 'EAC', 'tranexamic acid', 'TXA', 'massive transfusion', 'trauma CT', 'fat embolism', 'crush syndrome'],
  status: 'full',
  review: { status: 'draft' },
  verify: [
    'Priority-body re-check (AAOS, AO, OTA, BOA, ESSKA, IOA, ISAKOS, AOFAS): NICE NG39 only (no per-recommendation grade). ATLS and EAST were not opened.',
    'Early Appropriate Care thresholds (lactate, pH, base excess, 36 hours) are quoted from Weinberg 2015, which describes the Vallier 2013 protocol; the original 2013 paper was not opened.',
    'Fat embolism PaO2 threshold (below 8 kPa in the first 72 hours) is from Apley ch. 22.'
  ],
  updated: '2026-12-10',
  badges: ['Clinical pathway', 'NICE NG39'],
  quickCard: {
    look: [
      "<C>ABCDE: catastrophic haemorrhage, airway with in-line spinal immobilisation, breathing, circulation, disability, exposure. Record whether the patient is improving or deteriorating.",
      "Blunt trauma with suspected multiple injuries: whole-body CT (vertex to mid-thigh after a scanogram); children only the areas needed."
    ],
    act: [
      "Control bleeding with direct pressure; tourniquet only if pressure fails; pelvic binder for suspected pelvic bleeding; IV tranexamic acid as soon as possible.",
      "Restrict fluids; no crystalloid for active bleeding in hospital; start blood products 1:1 plasma to red cells.",
      "Unstable and not responding: damage control surgery. Normal haemodynamics: definitive surgery."
    ],
    flags: [
      "Fat embolism within 72 hours of long-bone fractures: breathlessness, confusion, petechiae.",
      "Crush injury: myoglobinuric renal failure and hyperkalaemia."
    ],
    numbers: [
      "Tranexamic acid not after 3 hours unless hyperfibrinolysis.",
      "Ready for definitive fixation (Early Appropriate Care): lactate under 4.0 mmol/L, pH 7.25 or more, base excess −5.5 or better."
    ]
  },
  keyPoints: [
    'Catastrophic bleeding first: direct pressure, then a tourniquet for a limb if pressure fails; a purpose-made pelvic binder for suspected pelvic bleeding (NICE).',
    'IV tranexamic acid as soon as possible; not after 3 hours unless there is hyperfibrinolysis (NICE).',
    'No crystalloid for active bleeding in hospital; blood products 1:1 plasma to red cells (NICE).',
    'Unstable and not responding to resuscitation: damage control surgery. Responding: consider definitive surgery. Stable: definitive surgery (NICE).',
    'Whole-body CT for adults with blunt major trauma and suspected multiple injuries (NICE).'
  ],
  refs: ['nice-ng39', 'apley10-ch22', 'weinberg-eac-2015'],
  sections: [
    {
      kind: 'fundamentals',
      quick: [
        { t: 'why', text: 'Most early trauma deaths are from bleeding, airway and head injury. The primary survey finds and treats what will kill first, in order, and only then turns to the limbs. Fractures matter early mainly as sources of bleeding (pelvis, femur) and as threats to a limb (vascular injury, compartment syndrome, open wounds).', always: true },
        { t: 'list', items: [
          '<C> Catastrophic haemorrhage',
          'A Airway with in-line spinal immobilisation',
          'B Breathing',
          'C Circulation',
          'D Disability (neurology)',
          'E Exposure'
        ], ordered: true, always: true }
      ],
      detailed: [
        { t: 'p', text: 'NICE asks for the <C>ABCDE assessment to be recorded before hospital, with a note of whether the patient is improving or deteriorating, and for one team member in hospital to keep contemporaneous notes.' }
      ],
      refs: ['nice-ng39']
    },
    {
      kind: 'evaluation',
      quick: [
        { t: 'rec', org: 'NICE NG39', strength: 'Standard', text: 'Control external bleeding with simple dressings and direct pressure. Use a tourniquet for major limb trauma only if direct pressure fails to control life-threatening bleeding.', ref: 'nice-ng39', always: true },
        { t: 'rec', org: 'NICE NG39', strength: 'Standard', text: 'For suspected pelvic bleeding after blunt high-energy trauma, apply a purpose-made pelvic binder; improvise only if a purpose-made one does not fit.', ref: 'nice-ng39', always: true },
        { t: 'rec', org: 'NICE NG39', strength: 'Standard', text: 'Give IV tranexamic acid as soon as possible to patients with active or suspected active bleeding. Do not start it more than 3 hours after injury unless there is evidence of hyperfibrinolysis.', ref: 'nice-ng39', always: true },
        { t: 'rec', org: 'NICE NG39', strength: 'Standard', text: 'Restrict volume: before hospital, titrate fluid to a palpable central pulse; in hospital, move fast to haemorrhage control. Be less restrictive when brain injury dominates.', ref: 'nice-ng39' },
        { t: 'rec', org: 'NICE NG39', strength: 'Standard', text: 'Do not use crystalloid for active bleeding in hospital. Start with a fixed 1:1 ratio of plasma to red cells, then switch to a protocol guided by laboratory coagulation tests as early as possible.', ref: 'nice-ng39' }
      ],
      refs: ['nice-ng39']
    },
    {
      kind: 'imaging',
      quick: [
        { t: 'rec', org: 'NICE NG39', strength: 'Standard', text: 'Adults with blunt major trauma and suspected multiple injuries: whole-body CT, a vertex-to-toes scanogram then CT from vertex to mid-thigh, without repositioning. Use the scanogram and clinical findings to decide on limb CT.', ref: 'nice-ng39', always: true },
        { t: 'rec', org: 'NICE NG39', strength: 'Standard', text: 'Children: do not routinely use whole-body CT; scan only the areas needed.', ref: 'nice-ng39' }
      ],
      refs: ['nice-ng39']
    },
    {
      kind: 'classification',
      quick: [
        { t: 'table', head: ['Haemodynamic state', 'Surgery (NICE NG39)'], rows: [
          ['Unstable, not responding to resuscitation', 'Damage control surgery'],
          ['Unstable, responding to resuscitation', 'Consider definitive surgery'],
          ['Normal haemodynamics', 'Definitive surgery']
        ], credit: 'NICE NG39, recommendations 1.5.37–1.5.39.', always: true },
        { t: 'table', head: ['Early Appropriate Care', 'Ready for definitive fixation if any one is met'], rows: [
          ['Lactate', 'Below 4.0 mmol/L'],
          ['pH', '7.25 or more'],
          ['Base excess', '−5.5 mmol/L or more']
        ], credit: 'Vallier et al. protocol, as described in Weinberg et al. 2015. Applies to femur, pelvic ring, acetabulum and spine fractures, with fixation aimed within 36 hours.' }
      ],
      refs: ['nice-ng39', 'weinberg-eac-2015']
    },
    {
      kind: 'decision',
      quick: [
        { t: 'steps', items: [
          { title: 'Stop the bleeding', text: 'Pressure, tourniquet, pelvic binder, tranexamic acid, blood products.' },
          { title: 'Scan', text: 'Whole-body CT once the patient can go to the scanner.' },
          { title: 'Decide: damage control or definitive', text: 'By the response to resuscitation (NICE) and, for major fractures, markers of resuscitation such as lactate, pH and base excess.' },
          { title: 'Damage control', text: 'Control bleeding and contamination and remove dead tissue; stabilise the pelvis temporarily if definitive surgery cannot be done early; continue resuscitation in intensive care.' },
          { title: 'Definitive care', text: 'Once physiology allows.' }
        ], always: true }
      ],
      detailed: [
        { t: 'p', text: 'Damage control laparotomy (Apley): control haemorrhage by ligation and packing, remove dead tissue, control contamination, wash out and close without tension; second look at 24–48 hours for packs, definitive repair and closure.' }
      ],
      refs: ['nice-ng39', 'apley10-ch22', 'boast-pelvic-2018']
    },
    {
      kind: 'surgical',
      quick: [
        { t: 'list', items: [
          'Pelvis: external fixation for temporary stabilisation when early definitive surgery is not possible (BOAST pelvic fractures).',
          'Open fractures: debridement, temporary stabilisation and cover by the BOAST open fracture timings (see Open Fracture Management).',
          'Prompt stabilisation of long-bone fractures appears to reduce fat embolism, and intramedullary nailing is not thought to raise the risk (Apley).',
          'Fixation lets the patient sit up, which improves ventilation–perfusion matching.'
        ], always: true },
        { t: 'pearl', text: 'Mangled limb? Use the MESS calculator in Clinical Tools as one input to the salvage discussion.' }
      ],
      refs: ['apley10-ch22', 'boast-pelvic-2018']
    },
    {
      kind: 'postop',
      quick: [
        { t: 'rec', org: 'NICE NG39', strength: 'Standard', text: 'Hand over in a structured way and send a written summary to the GP within 24 hours of admission, with a plain-English version.', ref: 'nice-ng39', always: true },
      ],
      refs: ['nice-ng39']
    },
    {
      kind: 'rehab',
      quick: [
        { t: 'p', text: 'Fracture fixation lets the patient be nursed sitting up, which helps ventilation (Apley). Prolonged bed rest brings venous thromboembolism, chest infection and pressure sores (Apley, ch. 29).', always: true }
      ],
      refs: ['apley10-ch22', 'apley10-ch29']
    },
    {
      kind: 'complications',
      quick: [
        { t: 'table', head: ['Fat embolism syndrome (Apley)', ''], rows: [
          ['When', 'Usually within 72 hours of long-bone or multiple fractures'],
          ['Early signs', 'Slight rise in temperature and pulse, then breathlessness, confusion or restlessness'],
          ['Pathognomonic', 'Petechiae on the trunk, axillae, conjunctival folds and retinae'],
          ['Tests', 'Monitor PaO2: below 8 kPa (60 mmHg) in the first 72 hours is suspicious; fat globules in urine; chest X-ray changes'],
          ['Treatment', 'Supportive: oxygen, ventilation if needed; prompt fracture stabilisation']
        ], credit: 'Apley & Solomon 10e, ch. 22, p. 707.', always: true },
        { t: 'table', head: ['Crush syndrome (Apley)', ''], rows: [
          ['Cause', 'Prolonged compression of a limb, then reperfusion when freed'],
          ['Systemic', 'Myoglobinuric renal failure, metabolic acidosis, hyperkalaemia, hypocalcaemia'],
          ['Treatment', 'High urine flow with urinary alkalinisation; haemofiltration if renal failure; fasciotomy only for proven compartment syndrome']
        ], credit: 'Apley & Solomon 10e, ch. 22, p. 707.' }
      ],
      refs: ['apley10-ch22']
    },
    {
      kind: 'guidelines',
      quick: [
        { t: 'list', items: [
          'NICE NG39 Major trauma: assessment and initial management (2016, updated 2020).',
          'Early Appropriate Care protocol (Vallier et al., 2013), as described by Weinberg et al. (2015).'
        ] }
      ],
      refs: ['nice-ng39', 'weinberg-eac-2015']
    },
    { kind: 'references', quick: [] }
  ]
};
