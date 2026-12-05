import type { Topic } from '../types';
import { DRAFT } from '../review';

export const polytrauma: Topic = {
  id: 'polytrauma',
  dept: 'casualty',
  title: 'Polytrauma & Damage Control Orthopaedics',
  summary: 'Physiology first: resuscitate, stabilise fractures temporarily when the patient is unstable, fix definitively when physiology allows.',
  aliases: ['DCO', 'damage control', 'ETC', 'early total care', 'EAC', 'early appropriate care', 'multiple injuries', 'lethal triad', 'second hit'],
  tags: ['trauma', 'resuscitation', 'external fixation', 'femur', 'shock'],
  order: 3,
  emergency: true,
  review: {
    ...DRAFT,
    checkpoints: ['Fixation timing is an area of evolving evidence; consultant to confirm local practice.']
  },
  references: ['atls11', 'nice-ng39', 'boast-open', 'giannoudis2003', 'weinberg2017', 'rockwood10'],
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
        ] },
        { t: 'pearl', text: 'Think like a pilot, not a plumber: first keep the aircraft flying (airway, bleeding, brain), then fix the cabin. A perfect femoral nail in a patient who dies on the table is a failed operation.' },
        { t: 'tool', tool: 'shock-index', label: 'Shock Index calculator' }
      ],
      detailed: [
        { t: 'p', text: 'Orthopaedics is rarely the first priority in polytrauma, yet the orthopaedic resident has real jobs in the first hour: control pelvic and limb bleeding mechanically, protect the spine, spot limb-threatening injuries (open fractures, dislocations, compartment syndrome, vascular injury), and then advise the team on how much surgery the patient can take and when.' }
      ]
    },
    {
      id: 'role',
      kind: 'assessment',
      title: 'Your Job in the Trauma Bay',
      quick: [
        { t: 'steps', title: 'What the orthopaedic resident does, in order', items: [
          { title: 'Stay out of the way, stay useful', text: 'The trauma team leader runs the resuscitation. Report to them, state who you are, and take a defined job.' },
          { title: 'Pelvis: suspect and bind', text: 'Mechanism, hip/groin pain, leg length or rotation difference, bruising. Apply a pelvic binder at the greater trochanters if suspected; do not "spring" the pelvis repeatedly.' },
          { title: 'Long bones: align and splint', text: 'Gross realignment and splint any long-bone fracture; it reduces bleeding and pain and makes transfers safe.' },
          { title: 'Open wounds', text: 'Photograph, cover with a saline-moist dressing, give antibiotics per local protocol/BOAST. Do not probe or irrigate repeatedly in the ED.' },
          { title: 'Neurovascular check', text: 'Pulses, capillary refill, sensation and movement in every limb, recorded with a time. Repeat after every splint or manipulation.' },
          { title: 'Spine', text: 'Treat as unstable until cleared: log roll, collar/blocks per ATLS.' },
          { title: 'Tell the team leader the orthopaedic list', text: 'Use the handover template below: injuries, what you have done, what is time-critical.' }
        ] },
        { t: 'redflag', title: 'Tell the team leader at once if', items: [
          'Pulseless or cold limb (vascular injury or dislocation)',
          'Open fracture with gross contamination or bleeding that does not stop with direct pressure',
          'Tense forearm or leg compartments',
          'Unstable pelvis with ongoing shock',
          'New neurological deficit'
        ] }
      ],
      refs: ['atls11', 'boast-open', 'rockwood10']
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
        { t: 'table', caption: 'Three strategies compared (concept summary)', head: ['Strategy', 'Idea', 'Best remembered as'], rows: [
          ['Early total care (ETC)', 'Fix all major fractures definitively within about the first day if the patient is resuscitated.', 'Fix early; stable patient only.'],
          ['Damage control orthopaedics (DCO)', 'Short temporary stabilisation (e.g. external fixator), ICU resuscitation, then definitive fixation later.', 'Quick and minimal; protect physiology.'],
          ['Early appropriate care (EAC)', 'Use resuscitation end-points (lactate, pH, base excess) to decide who can have definitive fixation early.', 'Decide by numbers, not by reflex.']
        ] },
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
      id: 'handover',
      kind: 'checklist',
      title: 'Handover and Pre-theatre Checklist',
      quick: [
        { t: 'template', title: 'Orthopaedic handover to the team leader / anaesthetist', text: `Patient: [age, sex, mechanism, time of injury]
Life threats handled: [airway / bleeding / chest / head]
Pelvis: [stable / binder on at (time)]
Limbs (per limb): [injury · open/closed · neurovascular status at (time)]
Open fractures: [antibiotics given at (time) · wound covered · tetanus]
Spine: [precautions · cleared or not]
Time-critical orthopaedic problems: [compartment syndrome / dislocation / vascular]
Latest physiology I have been told: [lactate · pH · BE · temp · blood products so far]
My suggestion: [damage control now / definitive fixation when ... ]` },
        { t: 'checklist', id: 'cl-polytrauma-theatre', title: 'Before taking a polytrauma patient to theatre', items: [
          'Team leader and anaesthetist agree priorities (life, brain, limb)',
          'Latest lactate, pH, base excess, temperature and clotting known',
          'Blood products available and the transfusion trend understood',
          'Pelvic binder, splints and wound dressings are time-stamped',
          'Every open wound is covered, photographed and on the antibiotic plan (see Open Fractures)',
          'Operation planned as short as safely possible; DCO option agreed if the patient deteriorates',
          'Imaging reviewed for all injuries (CT per protocol); tertiary survey planned'
        ] }
      ],
      refs: ['atls11', 'boast-open', 'giannoudis2003', 'weinberg2017']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          { q: 'A road-traffic patient has BP 118/76, pulse 96 and normal urine output, but lactate 4.1 mmol/L and base deficit minus 5. What does this mean?', options: ['Normal: vitals are normal', 'Compensated shock: still under-resuscitated, keep resuscitating and look for the bleeding', 'Anxiety response; discharge from resus', 'Neurogenic shock'], answer: 1, explain: 'Classic signs can be absent in compensated shock. A raised lactate (above 2.5) and a base deficit worse than minus 2 detect it and track with mortality. Source: AAOS 2015 trauma high-yield review (Osgood).' },
          { q: 'Day 3 after trauma, a patient who was resuscitated is planned for major definitive reconstruction. What is the concern?', options: ['None, day 3 is ideal', 'Days 2 to 4 are the hyperinflammatory window of the two-hit model; major surgery then adds a second hit, so do the minor procedures and defer the big one', 'Antibiotics will be inactive', 'Tourniquet time is longer'], answer: 1, explain: 'Second-look debridement and dressing changes are fine at 2 to 4 days. Wound closure, conversion to definitive fixation, pelvic fixation and major reconstruction need good resuscitation and are best avoided in that window. Source: AAOS 2015 review.' },
          {
            q: 'A polytrauma patient has an unstable femoral shaft fracture, lactate 5.2 mmol/L, base excess −8 and is still receiving blood products. Which approach fits best?',
            options: ['Immediate reamed intramedullary nailing for definitive fixation', 'Damage control: temporary stabilisation (e.g. external fixator) and ICU resuscitation', 'Leave the femur unsplinted until CT is complete', 'Delay all treatment for 10 days'],
            answer: 1,
            explain: 'Poor resuscitation end-points favour damage control: quick, low-blood-loss temporary stability, then definitive fixation when physiology recovers (concept from the DCO literature; final decision is consultant-led).'
          },
          {
            q: 'What is the "lethal triad" in trauma?',
            options: ['Hypotension, hypoxia, hypoglycaemia', 'Hypothermia, acidosis, coagulopathy', 'Fever, tachycardia, tachypnoea', 'Pain, swelling, deformity'],
            answer: 1,
            explain: 'Hypothermia, acidosis and coagulopathy worsen one another and make long operations dangerous.'
          },
          {
            q: 'Which is the best first orthopaedic action for a suspected unstable pelvis in a hypotensive patient?',
            options: ['Repeated springing of the pelvis to test stability', 'Apply a pelvic binder centred at the greater trochanters', 'Send for an elective MRI', 'Apply skin traction to both legs only'],
            answer: 1,
            explain: 'A binder at the greater trochanters reduces pelvic volume and bleeding; repeated springing can dislodge clot (ATLS).'
          }
        ] }
      ]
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
          'Leaving a femoral shaft fracture unsplinted while waiting for CT.',
          'Not recording neurovascular status with a time before and after splinting.',
          'Describing the fracture to the anaesthetist but not the physiology you were told.'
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
