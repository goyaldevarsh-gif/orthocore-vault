import type { Topic } from '../types';
import { DRAFT } from '../review';

export const polytrauma: Topic = {
  id: 'polytrauma',
  dept: 'casualty',
  title: 'Polytrauma & Damage Control Orthopaedics',
  summary: 'Physiology first: resuscitate, stabilise fractures temporarily when the patient is unstable, fix definitively when physiology allows.',
  aliases: ['DCO', 'damage control', 'ETC', 'early total care', 'EAC', 'early appropriate care', 'multiple injuries', 'lethal triad', 'second hit'],
  tags: ['trauma', 'resuscitation', 'external fixation', 'femur', 'shock'],
  levels: ['JR2', 'JR3', 'SR'],
  order: 3,
  emergency: true,
  review: {
    ...DRAFT,
    checkpoints: ['Fixation timing is an area of evolving evidence; consultant to confirm local practice.']
  },
  references: ['atls11', 'nice-ng39', 'giannoudis2003', 'weinberg2017', 'rockwood10'],
  related: ['primary-survey', 'secondary-survey', 'pelvic-trauma', 'emergency-immobilisation', 'open-fractures'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      quick: [
        { t: 'p', text: 'In a patient with multiple injuries, the question is not only "how do I fix this fracture?" but "can this patient tolerate the operation now?". The physiological state decides the timing and extent of orthopaedic surgery.' },
        { t: 'list', items: [
          'Resuscitate and control haemorrhage first (ATLS, NICE NG39).',
          'Assess physiology: haemodynamics, lactate, base deficit, pH, temperature, coagulation, oxygenation.',
          'Stable and resuscitated → definitive fixation may be appropriate early.',
          'Unstable / borderline / in extremis → damage control: quick temporary stabilisation (e.g. external fixator), then definitive fixation once physiology has recovered.'
        ] }
      ]
    },
    {
      id: 'concept',
      kind: 'concepts',
      title: 'Understand the Concept',
      detailed: [
        { t: 'concept', c: {
          understand: 'Major injury triggers a systemic inflammatory response (the "first hit"). A long operation with blood loss adds a "second hit" that can tip a vulnerable patient into ARDS and multiple organ failure.',
          why: 'Early total care (definitive fixation of all fractures within the first day) reduces pulmonary complications in well-resuscitated patients, but in under-resuscitated patients a long femoral nailing can worsen outcome. Damage control orthopaedics (DCO) limits the second hit.',
          principles: [
            'Lethal triad: hypothermia, acidosis, coagulopathy — each worsens the others.',
            'Fracture stability reduces pain, bleeding, fat embolism and makes nursing possible.',
            'External fixation is quick, has little blood loss, and can be converted later.',
            'Definitive fixation is planned when resuscitation end-points are met.'
          ],
          application: 'Before taking a polytrauma patient to theatre for fixation, ask anaesthesia and the trauma team leader for the latest gas (lactate, pH, base excess), temperature, and transfusion requirement. Plan the shortest effective operation if these are abnormal.',
          correlation: 'Early Appropriate Care (Vallier and colleagues) proposed definitive fixation of major axial and femoral fractures within 36 hours when at least one of: lactate < 4.0 mmol/L, pH ≥ 7.25, or base excess ≥ −5.5 mmol/L (as described in Weinberg et al., 2017).'
        } },
        { t: 'evidence', text: 'Optimal timing of definitive fixation in polytrauma remains an area of evolving evidence. ETC, DCO and EAC are frameworks, not fixed rules; decisions are made by the consultant team on the individual patient.' }
      ],
      refs: ['giannoudis2003', 'weinberg2017']
    },
    {
      id: 'pathway',
      kind: 'pathway',
      title: 'Decision Pathway',
      quick: [
        { t: 'flow', flow: {
          id: 'flow-dco',
          title: 'Polytrauma: timing of fracture surgery',
          start: 's',
          refs: ['giannoudis2003', 'weinberg2017'],
          nodes: [
            { id: 's', kind: 'start', text: 'Polytrauma patient with major long-bone / pelvic fractures.', next: 'res' },
            { id: 'res', kind: 'action', text: 'ATLS resuscitation; haemorrhage control; pelvic binder / splints; trauma CT per protocol.', next: 'phys' },
            { id: 'phys', kind: 'decision', text: 'Responds to resuscitation: haemodynamically stable, lactate/pH/base excess improving, normothermic, no coagulopathy?', yes: 'etc', no: 'dco' },
            { id: 'etc', kind: 'end', text: 'Consider early definitive fixation (ETC / EAC approach) — consultant decision.' },
            { id: 'dco', kind: 'action', warn: true, text: 'Damage control: short operation — debride open wounds, temporary stabilisation (e.g. external fixation), haemorrhage control. Then ICU resuscitation.', next: 'conv' },
            { id: 'conv', kind: 'end', text: 'Convert to definitive fixation when physiology has recovered and soft tissues allow.' }
          ]
        } }
      ]
    },
    {
      id: 'management',
      kind: 'management',
      title: 'Practical Management',
      quick: [
        { t: 'steps', items: [
          { title: 'Primary survey and resuscitation', text: 'x→E; massive haemorrhage protocol per local policy.' },
          { title: 'Mechanical haemostasis', text: 'Pelvic binder; realign and splint long bones; traction splint for femoral shaft fractures where appropriate.' },
          { title: 'Imaging', text: 'Trauma CT per protocol once the team leader agrees.' },
          { title: 'Plan with the team', text: 'Agree priorities: life-threatening bleeding → brain → limb.' },
          { title: 'Theatre', text: 'Choose DCO vs definitive fixation using physiology, not only the X-ray.' },
          { title: 'Tertiary survey', text: 'Within 24 hours, to catch missed injuries.' }
        ] }
      ],
      detailed: [
        { t: 'p', text: 'Femoral shaft fractures are the classic example: an unstable femur bleeds, hurts and makes the patient difficult to nurse; early stabilisation helps pulmonary function. In an under-resuscitated patient, reamed nailing adds blood loss and marrow embolisation — hence a temporary external fixator in damage control.' },
        { t: 'p', text: 'Communicate in physiological terms with anaesthesia: "Lactate 5.2, BE −8, still on blood products" is an argument for damage control; "lactate 1.8, warm, off pressors" may support definitive fixation.' }
      ],
      refs: ['giannoudis2003', 'rockwood10']
    },
    {
      id: 'mistakes',
      kind: 'mistakes',
      title: 'Common Mistakes',
      quick: [
        { t: 'mistakes', items: [
          'Planning theatre from the X-rays without checking the gas and temperature.',
          'Long definitive procedures in a cold, acidotic, coagulopathic patient.',
          'Forgetting the tertiary survey — hand and foot injuries are commonly missed.',
          'Leaving a femoral shaft fracture unsplinted while waiting for CT.'
        ] }
      ]
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'Physiology decides timing.',
          'DCO = quick temporary stability to avoid a second hit.',
          'Definitive fixation when resuscitation end-points are met.',
          'Timing evidence is evolving — consultant-led decision.'
        ] }
      ]
    }
  ]
};
