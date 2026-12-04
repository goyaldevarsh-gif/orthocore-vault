import type { Topic } from '../types';
import { DRAFT } from '../review';

export const secondarySurvey: Topic = {
  id: 'secondary-survey',
  dept: 'casualty',
  title: 'Secondary & Tertiary Survey',
  summary: 'AMPLE history and head-to-toe examination once the primary survey is complete and the patient is responding; tertiary survey to catch missed injuries.',
  aliases: ['secondary survey', 'tertiary survey', 'AMPLE', 'head to toe', 'missed injuries'],
  tags: ['trauma', 'examination', 'polytrauma'],
  levels: ['JR1', 'JR2', 'JR3', 'SR'],
  order: 2,
  review: { ...DRAFT },
  references: ['atls11', 'atls10'],
  related: ['primary-survey', 'polytrauma', 'neurovascular-assessment', 'closed-fracture-assessment', 'spinal-injury'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      safety: [
        { t: 'warning', text: 'Start the secondary survey only when the primary survey is complete and resuscitation is under way. Any deterioration → back to the primary survey.' }
      ],
      quick: [
        { t: 'table', caption: 'AMPLE history (ATLS)', head: ['Letter', 'Ask about'], rows: [
          ['A', 'Allergies'],
          ['M', 'Medications (especially anticoagulants, antiplatelets, beta-blockers)'],
          ['P', 'Past illnesses / Pregnancy'],
          ['L', 'Last meal'],
          ['E', 'Events / Environment related to the injury']
        ] },
        { t: 'list', items: [
          'Head-to-toe: head, face, neck, chest, abdomen, pelvis/perineum, spine (log-roll), every limb and every joint.',
          'Each limb: look (skin, wounds, deformity), feel (tenderness, crepitus), move (joint by joint), neurovascular status.',
          'Request targeted imaging for every tender or deformed area.'
        ] }
      ],
      refs: ['atls11', 'atls10']
    },
    {
      id: 'concept',
      kind: 'concepts',
      title: 'Why a Tertiary Survey?',
      detailed: [
        { t: 'concept', c: {
          understand: 'Distracting injuries, reduced consciousness, sedation and the speed of resuscitation mean some injuries are missed at the first examination — typically hand, wrist, foot and ankle fractures and ligament injuries.',
          why: 'A missed scaphoid, Lisfranc or perilunate injury can cause long-term disability.',
          principles: ['Repeat a complete head-to-toe examination, usually within 24 hours or once the patient is awake and can report pain.', 'Review all imaging again with fresh eyes.'],
          application: 'Make the tertiary survey a documented ward-round task for every polytrauma admission.'
        } }
      ]
    },
    {
      id: 'checklist',
      kind: 'checklist',
      title: 'Limb Survey Checklist',
      quick: [
        { t: 'checklist', id: 'cl-limb-survey', title: 'Every limb, every joint', items: [
          'Right upper limb: shoulder, arm, elbow, forearm, wrist, hand (each finger)',
          'Left upper limb: shoulder, arm, elbow, forearm, wrist, hand (each finger)',
          'Pelvis (no springing) and perineum',
          'Right lower limb: hip, thigh, knee, leg, ankle, foot',
          'Left lower limb: hip, thigh, knee, leg, ankle, foot',
          'Spine on log-roll',
          'Skin all round each limb — hidden wounds',
          'Neurovascular status of all four limbs documented',
          'Tertiary survey planned within 24 h'
        ] }
      ]
    }
  ]
};

export const crushInjury: Topic = {
  id: 'crush-injury',
  dept: 'casualty',
  title: 'Crush Injury & Rhabdomyolysis',
  summary: 'Prolonged compression → muscle breakdown: watch for hyperkalaemia, acute kidney injury and compartment syndrome.',
  aliases: ['crush syndrome', 'rhabdomyolysis', 'rhabdo', 'CK', 'myoglobinuria', 'limb salvage', 'mangled limb'],
  tags: ['emergency', 'renal', 'potassium', 'compartment syndrome'],
  levels: ['JR1', 'JR2', 'JR3', 'SR'],
  order: 10,
  emergency: true,
  review: { ...DRAFT, checkpoints: ['Fluid regimen, urine-output targets and hyperkalaemia treatment must follow local protocol with senior/ICU/renal input — none are given here.'] },
  references: ['bosch2009', 'boast-acs', 'boast-open'],
  related: ['compartment-syndrome', 'primary-survey', 'open-fractures', 'referral-escalation'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      safety: [
        { t: 'redflag', title: 'Life-threatening', items: [
          'Hyperkalaemia can cause cardiac arrest, especially when a compressed limb is released — continuous ECG monitoring.',
          'Dark urine, falling urine output, rising creatinine → acute kidney injury.',
          'Tense compartments → compartment syndrome pathway.'
        ] }
      ],
      quick: [
        { t: 'list', items: [
          'Bloods: CK, urea and electrolytes (potassium), creatinine, calcium, phosphate, gas with lactate, urinalysis (blood with few red cells suggests myoglobin).',
          'ECG and cardiac monitoring.',
          'Early IV fluids and urine-output monitoring per local protocol with senior / ICU / renal input.',
          'Hourly compartment assessment of the affected limbs.'
        ] }
      ],
      refs: ['bosch2009']
    },
    {
      id: 'concept',
      kind: 'concepts',
      title: 'Understand the Concept',
      detailed: [
        { t: 'concept', c: {
          understand: 'Crushed, ischaemic muscle cells break down and release potassium, phosphate, myoglobin, creatine kinase and organic acids. Fluid moves into the damaged muscle.',
          why: 'When perfusion returns, these substances enter the circulation at once: hyperkalaemia, metabolic acidosis, hypovolaemia (fluid trapped in muscle), and myoglobin that injures the renal tubules.',
          principles: [
            'Myoglobin causes tubular obstruction and direct tubular toxicity, worsened by hypovolaemia and acidic urine.',
            'Early volume expansion is the cornerstone of preventing acute kidney injury (Bosch et al., 2009).',
            'Calcium deposits in damaged muscle can cause early hypocalcaemia.'
          ],
          application: 'In a prolonged entrapment, anticipate the release: monitoring, IV access and fluids ready before the limb is freed.'
        } }
      ],
      refs: ['bosch2009']
    }
  ]
};

export const immobilisation: Topic = {
  id: 'emergency-immobilisation',
  dept: 'casualty',
  title: 'Emergency Splintage & Immobilisation',
  summary: 'Realign, splint the joint above and below, pad, elevate, recheck neurovascular status.',
  aliases: ['splint', 'backslab', 'traction splint', 'Thomas splint', 'immobilisation', 'sling', 'temporary splintage'],
  tags: ['splint', 'casting', 'emergency', 'pain'],
  levels: ['JR1', 'JR2'],
  order: 11,
  review: { ...DRAFT, checkpoints: ['Stepwise slab and cast techniques arrive in the Plaster, Casts & Braces department (phase 2).'] },
  references: ['boast-open', 'nice-ng37', 'rockwood10'],
  related: ['closed-fracture-assessment', 'open-fractures', 'neurovascular-assessment', 'compartment-syndrome'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      safety: [
        { t: 'warning', text: 'Never apply a circumferential cast to an acutely swollen limb in the ED; use a slab/backslab and warn about compartment syndrome symptoms.' }
      ],
      quick: [
        { t: 'steps', items: [
          { title: 'Analgesia', text: 'Before manipulation.' },
          { title: 'Neurovascular check', text: 'Document before.' },
          { title: 'Realign', text: 'Gentle longitudinal traction to restore length and gross alignment.' },
          { title: 'Splint', text: 'Immobilise the joint above and below the fracture; pad bony prominences.' },
          { title: 'Recheck', text: 'Neurovascular status after; X-ray in the splint where appropriate.' },
          { title: 'Elevate and advise', text: 'Elevation; written advice about swelling, pain, numbness, colour change.' }
        ] }
      ]
    },
    {
      id: 'concept',
      kind: 'concepts',
      title: 'Understand the Concept',
      detailed: [
        { t: 'concept', c: {
          understand: 'Movement at a fracture site causes pain, bleeding, further soft-tissue damage and can compromise skin and neurovascular structures.',
          why: 'Restoring length and alignment untwists kinked vessels and stretched nerves, reduces dead space for bleeding, and relieves skin tension.',
          principles: [
            'Joint above and joint below controls rotation and angulation of the fracture.',
            'Three-point fixation: a splint controls a fracture by applying pressure at three points with the intact soft-tissue hinge on the concave side.',
            'A slab allows for swelling; a complete cast does not.'
          ],
          application: 'For femoral shaft fractures, a traction splint restores length and reduces bleeding and pain; it is not appropriate with associated hip, knee, ankle or pelvic injury on that side — check the device instructions.'
        } }
      ]
    }
  ]
};

export const referral: Topic = {
  id: 'referral-escalation',
  dept: 'casualty',
  title: 'Referral, Escalation & Handover',
  summary: 'When to call your senior now, and how to hand over clearly with SBAR and ATMIST.',
  aliases: ['SBAR', 'ATMIST', 'handover', 'escalation', 'referral', 'calling the consultant'],
  tags: ['communication', 'documentation', 'safety'],
  levels: ['JR1', 'JR2', 'JR3', 'SR'],
  order: 12,
  review: { ...DRAFT, checkpoints: ['Add institution-specific escalation numbers and pathways.'] },
  references: ['boast-open', 'boast-acs', 'nice-ng39'],
  related: ['primary-survey', 'open-fractures', 'compartment-syndrome', 'pelvic-trauma'],
  sections: [
    {
      id: 'when',
      kind: 'overview',
      title: 'Call Your Senior Now',
      safety: [
        { t: 'redflag', title: 'Immediate senior escalation', items: [
          'Haemodynamic instability with pelvic or long-bone injury.',
          'Absent pulses / ischaemic limb.',
          'Suspected or confirmed compartment syndrome.',
          'Open fracture (orthoplastic plan needed).',
          'Irreducible dislocation or failed reduction.',
          'New or progressing neurological deficit; cauda equina symptoms.',
          'Any patient you are worried about.'
        ] }
      ]
    },
    {
      id: 'templates',
      kind: 'checklist',
      title: 'Handover Templates',
      quick: [
        { t: 'template', title: 'SBAR referral', text: 'S — Situation: I am [name, grade] calling about [patient, age] in [location]. I am concerned about [problem].\nB — Background: [mechanism, time of injury, relevant history, anticoagulants].\nA — Assessment: [obs, key findings, neurovascular status, imaging].\nR — Recommendation: I would like you to [come and review / accept transfer / advise] within [time].' },
        { t: 'template', title: 'ATMIST pre-hospital / trauma handover', text: 'A — Age (and sex)\nT — Time of injury\nM — Mechanism\nI — Injuries found / suspected\nS — Signs (vital signs, GCS)\nT — Treatment given so far' }
      ],
      detailed: [
        { t: 'p', text: 'Structured handover reduces omissions. Say your concern explicitly and state what you need and by when. Close the loop: repeat back the plan and document who you spoke to and when.' }
      ]
    }
  ]
};

export const closedFracture: Topic = {
  id: 'closed-fracture-assessment',
  dept: 'casualty',
  title: 'Closed Fracture — ER Assessment',
  summary: 'History, look–feel–move, neurovascular check, the "rule of twos" for X-rays, and a precise fracture description.',
  aliases: ['fracture assessment', 'describe a fracture', 'rule of twos', 'X-ray description', 'closed fracture'],
  tags: ['fracture', 'imaging', 'examination'],
  levels: ['JR1', 'JR2'],
  order: 13,
  review: { ...DRAFT },
  references: ['rockwood10', 'nice-ng37'],
  related: ['neurovascular-assessment', 'emergency-immobilisation', 'open-fractures', 'compartment-syndrome', 'secondary-survey'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Quick Overview',
      quick: [
        { t: 'list', items: [
          'History: mechanism and energy, time, hand dominance, occupation, comorbidities, anticoagulants, smoking, last meal.',
          'Look all round the limb: wounds (open?), swelling, deformity, blisters, skin tenting.',
          'Feel: tenderness, crepitus (do not elicit deliberately), compartments.',
          'Move: active then passive, joint above and below.',
          'Neurovascular status — documented.',
          'X-rays: two views, two joints (above and below).'
        ] }
      ]
    },
    {
      id: 'describe',
      kind: 'investigations',
      title: 'Describing a Fracture on X-ray',
      quick: [
        { t: 'steps', items: [
          { title: 'Patient and image', text: 'Name, date, side, view(s), adequacy.' },
          { title: 'Bone and location', text: 'Which bone; proximal / shaft / distal; intra- or extra-articular.' },
          { title: 'Pattern', text: 'Transverse, oblique, spiral, comminuted, segmental, avulsion, impacted, greenstick/buckle (children).' },
          { title: 'Displacement', text: 'Translation (%), angulation (direction of the apex or distal fragment, degrees), rotation, shortening.' },
          { title: 'Joint', text: 'Articular step or gap; dislocation / subluxation.' },
          { title: 'Bone quality and other findings', text: 'Osteopenia, pathological lesion, foreign bodies, soft-tissue gas.' }
        ] }
      ],
      detailed: [
        { t: 'concept', c: {
          understand: 'Displacement is described as the position of the distal fragment relative to the proximal one.',
          why: 'A precise description lets a senior picture the injury over the phone and decide urgency.',
          principles: ['Angulation can be described by the direction of the apex or of the distal fragment — state which convention you are using.', 'Rotation is often invisible on X-ray: assess it clinically (e.g. finger scissoring) and by comparing the diameters of fragments.'],
          application: 'Example: "Closed, displaced, transverse fracture of the right distal radius metaphysis, extra-articular, with 20° dorsal angulation of the distal fragment and 3 mm shortening; median nerve intact."'
        } }
      ]
    }
  ]
};
