import type { Topic } from '../types';
import { DRAFT } from '../review';

export const femurShaftChild: Topic = {
  id: 'femur-shaft-child',
  dept: 'casualty',
  title: 'Child Femoral Shaft Fracture: Treatment by Age',
  summary: 'Pick the treatment from age and fracture pattern: Pavlik, spica, traction, flexible nails, plate, locked nail. With acceptable alignment limits and spica cast rules.',
  aliases: ['paediatric femur', 'pediatric femoral shaft', 'spica cast', 'walking spica', '90 90 spica', 'Pavlik harness femur', 'flexible nails', 'TENs', 'elastic nailing', 'submuscular plate', 'child femur fracture', 'abuse femur'],
  tags: ['casualty', 'paediatric', 'femur', 'spica'],
  order: 15,
  review: {
    ...DRAFT,
    checkpoints: [
      'Paraphrased from Flynn JM, Skaggs DL, Waters PM (eds), Rockwood and Wilkins Fractures in Children, 9th edition (Wolters Kluwer, 2020), Ch. 24 Femoral Shaft Fractures, printed pp. 1462 to 1470 (Table 24-1, Table 24-2, spica technique).',
      'Choice of implant depends on unit experience and equipment; the book states this itself. The on-call orthopaedic consultant decides.'
    ]
  },
  references: ['rockwood9child'],
  related: ['thomas-splint-traction', 'slabs-and-casts', 'compartment-syndrome', 'supracondylar-humerus-child'],
  sections: [
    {
      id: 'choose',
      kind: 'management',
      title: 'Treatment by Age',
      safety: [
        { t: 'redflag', title: 'Think abuse', items: ['Before walking age, up to 80% of femoral fractures may be due to abuse; one trauma-centre series found abuse in 67% of lower-limb fractures under 18 months. Look for other injuries and tell the on-call orthopaedic consultant.'] }
      ],
      quick: [
        { t: 'table', head: ['Age', 'First choice', 'Notes'], rows: [
          ['Birth to 6 months', 'Splint, or Pavlik harness (hip moderately flexed and abducted)', 'Thick periosteum, stable. Rule out metabolic bone disease or abuse. A spica if shortening is 1 to 2 cm or angulation over 30 degrees.'],
          ['6 months to 5 years', 'Early spica cast (walking spica if low energy)', 'If initial shortening is over 2 cm, marked instability or it will not hold: 3 to 10 days of skin or skeletal traction, then spica.'],
          ['5 to 11 years', 'Flexible intramedullary nails for length-stable midshaft fractures', 'Submuscular plate or external fixator for length-unstable or very proximal or distal fractures. Traction then spica is still possible.'],
          ['11 years to maturity', 'Trochanteric-entry locked nail', 'Flexible nails do worse above about 11 years or 49 kg, and in length-unstable fractures.']
        ] },
        { t: 'warning', text: 'Do not use a spica for multiple trauma, head injury, vascular compromise, a floating knee, significant skin problems or multiple fractures.' }
      ],
      refs: ['rockwood9child']
    },
    {
      id: 'limits',
      kind: 'concepts',
      title: 'How Much Deformity Is Acceptable',
      quick: [
        { t: 'table', head: ['Age', 'Varus/valgus', 'Anterior/posterior', 'Shortening'], rows: [
          ['Birth to 2 years', '30 degrees', '30 degrees', '15 mm'],
          ['2 to 5 years', '15 degrees', '20 degrees', '20 mm'],
          ['6 to 10 years', '10 degrees', '15 degrees', '15 mm'],
          ['11 years to maturity', '5 degrees', '10 degrees', '10 mm']
        ] },
        { t: 'pearl', text: 'In a spica, shortening should not exceed 2 cm (measure on a lateral X-ray through the cast). The cast can be wedged for varus over 10 degrees or anterior angulation over 30 degrees. Gentle axial compression on the table that shows more than 3 cm of shortening (the telescope test) is a reason to use traction instead of an immediate spica.' }
      ],
      refs: ['rockwood9child']
    },
    {
      id: 'spica',
      kind: 'surgical',
      title: 'Spica Cast: Safe Technique',
      quick: [
        { t: 'checklist', id: 'cl-spica', title: 'Applying a spica', items: [
          'Generous padding over the foot; pad the popliteal fossa to protect the peroneal nerve and popliteal vessels',
          '90/90 cast: knee flexed 90 degrees, hip flexed 90 degrees and abducted about 30 degrees, long leg cast with a mould over the fracture apex (varus into slight valgus)',
          'Walking spica: knee about 45 degrees, hip flexed 45 degrees and externally rotated 15 degrees, wide pelvic band, extra fibreglass on the front of the hip, valgus mould, foot left out',
          'Do not pull upwards on the calf to reduce the fracture: it presses the posterior leg structures and femoral vessels',
          'Avoid excess traction: compartment syndrome and skin sloughs are reported. Leg in 15 degrees of external rotation',
          'AP and lateral X-ray after the cast; observe for 24 hours for neurovascular compromise and compartment syndrome',
          'Recheck at 7 to 10 days: mild increase in shortening and varus is common and may need wedging'
        ] },
        { t: 'warning', text: 'Wedging a 90/90 cast can cause peroneal nerve palsy, especially when correcting valgus.' }
      ],
      detailed: [
        { t: 'p', text: 'The family impact of a spica is large: transport, cast intolerance and hygiene were the main problems, and one study likened the burden to a child on dialysis, greatest over age 5 and when both parents work. That is why internal fixation is favoured in school-age children. A waterproof liner reduces nappy rash and superficial infection.' }
      ],
      refs: ['rockwood9child']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          { q: 'A 2-year-old has a low-energy spiral femoral shaft fracture with 1 cm shortening and no other injury. Best initial treatment?', options: ['Locked nail', 'Early spica cast, walking spica if low energy', 'Submuscular plate', 'Skeletal traction for 3 weeks'], answer: 1, explain: 'Under 5 years with under 2 cm of shortening, early spica is the treatment of choice.' },
          { q: 'A 9-year-old has a length-stable midshaft femur fracture. Which is the usual choice?', options: ['Pavlik harness', 'Flexible intramedullary nails', 'Walking spica', 'Observation'], answer: 1, explain: 'Elastic nails are ideal for length-stable midshaft fractures at 5 to 11 years.' },
          { q: 'A 13-year-old weighing 70 kg has a femoral shaft fracture. Which implant?', options: ['Flexible nails', 'Trochanteric-entry locked nail', 'Spica', 'Pavlik harness'], answer: 1, explain: 'Complications with flexible nails rise above about 11 years or 49 kg, so locked trochanteric nailing is used.' },
          { q: 'A 10-month-old not yet walking presents with a femoral shaft fracture and the history does not fit. What must you do?', options: ['Just apply the spica', 'Consider abuse and metabolic bone disease; inform the on-call orthopaedic consultant and follow the child protection pathway', 'Discharge', 'Order a bone scan only'], answer: 1, explain: 'Abuse is a common cause before walking age; look for other injuries.' }
        ] }
      ]
    }
  ]
};
