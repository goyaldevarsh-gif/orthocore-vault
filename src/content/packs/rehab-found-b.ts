import { DELEE_SM_FIG } from '../courtesy';
import { cards, dodont, facts, how, ifthen, link, pack, pearl, quickFig, table, warn } from './kit';

const MC = 'Courtesy: McRae R, Esser M. McRae\u2019s Practical Fracture Treatment 4e, chapter 5 (Operative management of fractures), p. 102.';

export const rehabOrders = pack({
  id: 'rehab-orders-guide', title: 'Rehab Orders: Motion and Weight-Bearing Terms', place: 'rehabPrinciples', updated: '2026-12-24',
  summary: 'What each term means in a rehab order: active, active-assisted, passive and resisted motion, range written as an arc, and non-, partial and toe-touch weight-bearing, with what to state',
  aliases: ['weight bearing status', 'non weight bearing', 'partial weight bearing', 'toe touch weight bearing', 'full weight bearing', 'weight bearing as tolerated', 'range of motion restriction', 'active assisted', 'passive motion', 'rehab order', 'postoperative orders', 'brace range'],
  badges: ['McRae ch. 5'],
  basis: 'McRae\u2019s Practical Fracture Treatment 4e, chapter 5, pp. 101\u2013102, and DeLee & Drez ch. 37 examples',
  tagline: 'A good rehab order names the motion and the load in plain words: an arc of motion, and one weight-bearing term. Restrictions are not free, so give them only when the fixation needs them.',
  stats: [
    ['Arc', 'Write the allowed motion as an arc, such as 0\u201390\u00b0 of knee flexion', 'info', 'McRae ch. 5: restrictions should be documented as an arc of motion.'],
    ['4 terms', 'Non, partial, toe-touch and full weight-bearing', 'info', 'McRae ch. 5, p. 102, lists non, partial and toe-touch; full is described as permitted whenever possible.'],
    ['Not light', 'Restrictions prolong hospital stay and total recovery', 'warn', 'McRae ch. 5: restrictions should not be prescribed lightly.']
  ],
  look: [
    ['Is the restriction needed at all? Nails and circular frames usually allow immediate full weight-bearing.', 'McRae ch. 5: nails and circular frames usually allow immediate full weight-bearing.'],
    ['Can this patient actually do it? Crutch walking on one leg is hard after multiple injuries and in the elderly or cognitively impaired.', 'McRae ch. 5: often impractical in the elderly or cognitively impaired and should be avoided wherever possible.']
  ],
  act: [
    ['Write both parts of the order: the motion (type and arc) and the weight-bearing (one term, for how long, with which aid).', 'Our reading of McRae ch. 5: the two kinds of restriction are range of motion and weight-bearing.'],
    ['Enforce the arc with a hinged brace set to the range.', 'McRae ch. 5: restriction may be enforced by a brace that allows only this range.']
  ],
  flags: [
    ['\u201cPartial weight-bearing\u201d is inexact. Patients often put as much weight as is comfortable. Teach it, or choose a term the patient can follow.', 'McRae ch. 5: inexact and requires patient training and careful compliance.'],
    ['Acetabular fractures: non-weight-bearing is not safe in the usual sense. Toe-touch is used, because muscles around the hip load the joint.', 'McRae ch. 5: limb weight is carried by hip muscle contraction, which generates powerful joint reaction forces.']
  ],
  numbers: ['Arc written as degrees, for example 0\u201390\u00b0', 'Weight-bearing term plus duration plus aid', 'Surgeon\u2019s order overrides general terms'],
  key: [
    ['Active motion is the patient\u2019s own muscle effort. Active-assisted adds help from another limb. Passive is moved by another person. Resisted works against a load.', 'McRae ch. 5, p. 102.'],
    ['Non-weight-bearing means the limb does not touch the floor during walking and no force passes through it. Partial means some weight, toe-touch means toes and ball of the foot on the floor.', 'McRae ch. 5, p. 102.'],
    ['Factors for restricting weight-bearing: comminution (no cortical contact), poor bone, a load-bearing implant such as a plate or monolateral frame, and intra-articular fractures.', 'McRae ch. 5, p. 102.']
  ],
  glance: [
    cards('Four kinds of motion', ['Activity', 'Active', 'Only the patient\u2019s muscle effort. Usually limited to what is painless.', 'info'], ['HandHelping', 'Active-assisted', 'The patient helps with the other limb. May protect a muscle repair.', 'info'], ['Hand', 'Passive', 'Another person moves the joint.', 'op'], ['Dumbbell', 'Resisted', 'Against weights or a band, to build muscle.', 'ok']),
    cards('Weight-bearing words', ['Ban', 'Non', 'Limb does not touch floor, no force through it', 'warn'], ['Footprints', 'Toe-touch', 'Toes and ball of foot rest on the floor. Used around the acetabulum.', 'op'], ['Scale', 'Partial', 'Some weight. Inexact, needs training.', 'info'], ['CheckCircle', 'Full', 'Permitted whenever possible. Immediate after most nails and frames.', 'ok']),
    dodont(['State the arc in degrees and what enforces it', 'Name the weight-bearing term, duration and aid', 'Teach the patient and check they can do it'], ['Write only \u201cmobilise\u201d or \u201cpartial\u201d', 'Restrict weight-bearing without a fixation reason', 'Give crutch walking to patients who cannot manage it without a plan'])
  ],
  mistakes: [
    ['\u201cPartial weight-bearing\u201d with no more detail', 'The patient loads as much as is comfortable. The order is inexact.', 'Teach it, or use toe-touch or non-weight-bearing, and say how long.'],
    ['Non-weight-bearing for an acetabular fracture', 'Holding the leg up needs hip muscle work, which loads the joint.', 'Toe-touch is the usual term in McRae for acetabular fractures.'],
    ['Restricting a patient whose fixation allows full load', 'Restrictions prolong stay and recovery. Nails and frames usually allow full load at once.', 'Ask whether the fixation really needs the restriction before ordering it.']
  ],
  from: 'McRae R, Esser M. McRae\u2019s Practical Fracture Treatment 4e, chapter 5, pp. 101\u2013102.',
  refs: ['mcrae4-c5', 'delee-4e-ch37'],
  verify: [
    'The definitions are McRae chapter 5. No other opened book has a formal table of the terms. \u201cWeight-bearing as tolerated\u201d is not defined in the books opened for this page, so it is not defined here. Write the actual limit instead.',
    'McRae describes full weight-bearing as allowed whenever possible after fracture fixation. The book does not give a week number for each fracture on this page. Use the fracture topic or the surgeon\u2019s plan.',
    'The book has no body-weight percentages for partial weight-bearing. The Weight-bearing helper tool turns a percentage you choose into kilograms and does not suggest one.',
    'Examples of orders in sports surgery (DeLee ch. 37): partial weight-bearing after ACL reconstruction and a locked brace after PCL reconstruction. They are examples, not rules.'
  ],
  parts: [
    { id: 'terms', title: 'The terms, as McRae defines them', blocks: [
      quickFig('rh-orders-mcrae-p102', 'McRae chapter 5, p. 102: range of motion terms (active, active-assisted, passive, resisted) and weight-bearing options with the reasons for restricting.', MC),
      table('Motion terms', ['Term', 'Meaning', 'Use'], [
        ['Active', 'Patient\u2019s own muscle effort', 'Limited by pain; may be withheld when a muscle insertion is repaired (tuberosity fractures at the shoulder)'],
        ['Active-assisted', 'Patient helps with another limb or support', 'Gives more motion if weak; may protect a muscle repair'],
        ['Passive', 'Another person moves the joint', 'Early protection of a repair'],
        ['Resisted', 'Against weights or an elastic band', 'To build muscle']
      ], 'Source: McRae ch. 5, p. 102.')
    ], more: [
      ifthen('Which one, and when: weight-bearing order', [
        ['The fixation is a nail or a circular frame', 'Full weight-bearing is usually allowed at once.', 'McRae ch. 5: nails and circular frames usually allow immediate full weight-bearing.'],
        ['Plate or monolateral frame in the lower limb, comminuted, osteoporotic or intra-articular fracture', 'A restriction is considered: non- or partial weight-bearing.', 'McRae ch. 5: comminution, poor bone, implant type and articular involvement.'],
        ['Fracture around the acetabulum', 'Toe-touch. The leg is not simply held in the air.', 'McRae ch. 5: toe-touch weight-bearing is specially considered for these fractures.'],
        ['Elderly, cognitively impaired or multiply injured patient', 'Avoid restriction if at all possible.', 'McRae ch. 5: often impractical and should be avoided wherever possible.']
      ], 'Our reading of McRae ch. 5, p. 102. The treating surgeon decides.')
    ] },
    { id: 'write', title: 'What to write in the order', blocks: [
      how(['Joint and side'], ['Motion type: active, active-assisted, passive or resisted'], ['Range as an arc, for example 0\u201390\u00b0, and the brace that enforces it'], ['Weight-bearing term, with aid and for how many weeks'], ['Who to call if pain, swelling or fever']),
      pearl('If the patient cannot repeat the order back to you, they will not follow it. Say it, write it, and show it once.'),
      link('/checklists/rehab-order-checklist', 'Checklist: what to state in a rehab order', 'Tick off each item'),
      link('/tools/rehab-weight-bearing', 'Weight-bearing helper', 'Kilograms from a percentage you choose')
    ] }
  ]
});

export const rehabModalities = pack({
  id: 'rehab-modalities-guide', title: 'Modalities: Ice, Electrical Stimulation, Iontophoresis, Ultrasound', place: 'rehabPrinciples', updated: '2026-12-24',
  summary: 'What each common rehab modality does, when it helps, and when not to use it: cryotherapy, TENS and muscle stimulation, iontophoresis, ultrasound and laser',
  aliases: ['modalities', 'physiotherapy modalities', 'ice therapy', 'cryotherapy', 'TENS', 'electrical stimulation', 'NMES', 'iontophoresis', 'therapeutic ultrasound', 'low level laser', 'cold pack contraindications'],
  badges: ['DeLee & Drez ch. 38'],
  basis: 'DeLee & Drez 4e ch. 38 (Mangine, Eifert-Mangine), modalities in sports',
  tagline: 'Modalities help the patient move. They do not replace exercise. Know what each does, the time limits for ice, and who must not have it.',
  stats: [
    ['\u226430 min', 'Longest ice application, because of frostbite and nerve palsy risk', 'warn', 'DeLee ch. 38: ice should not exceed 30 minutes.'],
    ['20 min', 'Adequate to sustain the tissue temperature', 'info', 'DeLee ch. 38, cryotherapy.'],
    ['40\u201345\u00b0C', 'Tissue temperature for thermal ultrasound, held at least 5 minutes', 'info', 'DeLee ch. 38, ultrasound.']
  ],
  look: [
    ['Why this modality: pain, swelling or poor muscle activation? Name the problem first.', 'DeLee ch. 38: each modality has a defined purpose, such as pain control, edema or muscle activation.'],
    ['Check skin and sensation before cold or electrical pads. Decreased sensation and open wounds are precautions.', 'DeLee ch. 38, cryotherapy precautions.']
  ],
  act: [
    ['Ice for acute injury, swelling and pain after surgery, up to 30 minutes, with the limb elevated and compression if used.', 'DeLee ch. 38: ice, compression and elevation are the gold standard in acute care.'],
    ['Use electrical stimulation with the patient\u2019s own contraction to wake an inhibited muscle.', 'DeLee ch. 36 and 38: stimulation with voluntary effort.']
  ],
  flags: [
    ['No cold for cold hypersensitivity, Raynaud disease or vascular compromise.', 'DeLee ch. 38, contraindications for cryotherapy.'],
    ['Evidence for several modalities is weak. The chapter is mostly the authors\u2019 clinical experience.', 'DeLee ch. 38; see the verify list.']
  ],
  numbers: ['Ice 20 min, never more than 30 min', 'Muscle stimulation 10 s on, 10 s off in the cuff protocol', 'Ultrasound: 1 MHz for deeper tissue, 3 MHz for superficial tissue'],
  key: [
    ['Cryotherapy lowers swelling and pain and the inflammatory response. It is the first modality in acute sports injury.', 'DeLee ch. 38.'],
    ['TENS and interferential current are for pain. Neuromuscular stimulation is for muscle activation, such as the quadriceps after surgery and the cuff after repair.', 'DeLee ch. 38.'],
    ['Iontophoresis moves a drug through the skin with current. Only about 10% of the drug is delivered, to a depth of 1 to 17 mm.', 'DeLee ch. 38.']
  ],
  glance: [
    cards('Which modality for which problem', ['Snowflake', 'Ice', 'Swelling, pain, acute injury, after surgery', 'info'], ['Zap', 'TENS, interferential', 'Pain control', 'info'], ['Activity', 'Muscle stimulation', 'Wake the quadriceps or cuff, with a voluntary contraction', 'op'], ['Waves', 'Ultrasound', 'Warm tissue before stretching, or pulsed for healing', 'ok']),
    dodont(['Name the aim before choosing a modality', 'Check sensation and skin first', 'Use stimulation with voluntary effort'], ['Use ice over 30 minutes', 'Use cold in Raynaud or vascular compromise', 'Replace exercise with a modality'])
  ],
  mistakes: [
    ['Ice for too long', 'More than 30 minutes risks frostbite and nerve palsy.', 'Stop at 20 minutes, up to 30 at most (DeLee ch. 38).'],
    ['Stimulation without a voluntary contraction', 'Passive stimulation alone has not been shown to restore strength.', 'Ask the patient to contract with the current (DeLee ch. 36).'],
    ['Relying on a modality because the patient likes it', 'Evidence is thin for several. Motion and strength work is what changes the outcome.', 'Use modalities to allow exercise, and say so in the plan.']
  ],
  from: 'DeLee JC, Drez D Jr, Miller MD. Orthopaedic Sports Medicine 4e, chapter 38 (Mangine RE, Eifert-Mangine M), pp. 401\u2013409.',
  refs: ['delee-4e-ch38', 'delee-4e-ch36'],
  verify: [
    'The chapter is the authors\u2019 clinical experience and some studies. It is not a guideline. Many modalities have weak controlled evidence.',
    'No device settings or drug choices are copied here. Iontophoresis drug and current settings belong to the therapist and the product label.',
    'Laser and ultrasound claims in the chapter are described as controversial or from bench studies. No claim of benefit is made here.',
    'The book gives the times above for adults in a sports setting. Frail, elderly or insensate patients need caution that the chapter does not quantify.'
  ],
  parts: [
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Fresh injury or surgery with swelling or pain', 'Cold for 20 minutes, never beyond 30. Check for cold hypersensitivity, Raynaud disease or vascular compromise first.', 'DeLee ch. 38, cryotherapy.'],
        ['Pain after surgery', 'Electrical stimulation with electrodes beside the wound.', 'DeLee ch. 38, Fig. 38-2.'],
        ['Swelling control', 'Stimulation 5 to 10 s on and off, 20 to 30 minutes, at least six cycles a day.', 'DeLee ch. 38, edema control.'],
        ['Cuff after labral repair, wasted muscle', '10 s on, 10 s off with the patient also contracting the cuff, in a 10-minute cycle.', 'DeLee ch. 38.'],
        ['Local anti-inflammatory drug delivery or deep heating', 'Iontophoresis (about 10% of drug, 1 to 17 mm deep) or ultrasound (1 MHz deeper than 2 cm; 3 MHz 1 to 2 cm). Clinical benefit of non-thermal ultrasound is not established here.', 'DeLee ch. 38.']
      ], 'DeLee & Drez ch. 38.')
    ] },
    { id: 'ice', title: 'Ice and cold', blocks: [
      quickFig('rh-mod-cryo', 'Cryotherapy with a vasopneumatic device on the ankle (A), and an ice pack with electrical stimulation for pain modulation at the knee (B).', DELEE_SM_FIG(38, 'Mangine RE, Eifert-Mangine M', '38-10', '407')),
      table('Cryotherapy at a glance', ['Item', 'DeLee ch. 38'], [
        ['Effects', 'Less swelling (vasoconstriction), less inflammation, pain relief (gate control), temporary lowering of spasticity, nerve conduction and muscle strength'],
        ['Time', '20 minutes adequate; never beyond 30 minutes. Two cycles of 10 on, 10 off after the first 20 minutes reduce blood flow more'],
        ['Contraindications', 'Cold hypersensitivity, cold intolerance, Raynaud disease, area of vascular compromise'],
        ['Precautions', 'Open wound, hypertension, mental impairment, decreased sensation']
      ], 'Source: DeLee & Drez ch. 38, cryotherapy, pp. 406\u2013407.')
    ] },
    { id: 'estim', title: 'Electrical stimulation', blocks: [
      quickFig('rh-mod-tens', 'Common electrode set-up after surgery: electrodes parallel to the shoulder wound (A) and either side of the knee wound (B) for pain, B also usable for swelling.', DELEE_SM_FIG(38, 'Mangine RE, Eifert-Mangine M', '38-2', '402')),
      facts(
        ['For the cuff after labral repair, the book uses 10 seconds on and 10 seconds off, with the patient also contracting the cuff, in a 10-minute cycle.', 'DeLee ch. 38, restoration of muscle function.'],
        ['For swelling control, a 1:1 contraction and relaxation time of 5 to 10 seconds each, 20 to 30 minutes, at least six cycles a day after surgery, is recommended in the book.', 'DeLee ch. 38, edema control.']
      )
    ] },
    { id: 'ionto', title: 'Iontophoresis, ultrasound and laser', blocks: [
      quickFig('rh-mod-ionto', 'Clinical iontophoresis (A) and a patch for use during sport (B).', DELEE_SM_FIG(38, 'Mangine RE, Eifert-Mangine M', '38-9', '406')),
      facts(
        ['Iontophoresis delivers about 10% of the drug in the system, to a depth of 1 to 17 mm.', 'DeLee ch. 38, iontophoresis.'],
        ['Ultrasound at 1 MHz reaches deeper than 2 cm, and 3 MHz is for 1 to 2 cm. To heat tissue, 40 to 45\u00b0C must be held for at least 5 minutes with continuous output.', 'DeLee ch. 38, ultrasound.'],
        ['Non-thermal ultrasound aims to speed healing in bench studies. Clinical benefit is not established in this chapter.', 'DeLee ch. 38, ultrasound: effects shown mainly in bench research.']
      ),
      warn('Skin irritation and burns are the risk with pads and patches. Read the product label and follow the therapist\u2019s settings.')
    ], more: [link('/topic/rehab-principles-guide', 'Principles: muscle inhibition', 'Why stimulation works only with effort')] }
  ]
});
