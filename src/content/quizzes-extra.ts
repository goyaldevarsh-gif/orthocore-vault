/** Case-based quiz questions added to older topics that had none. Injected by index.ts. */
export interface QItem { q: string; options: string[]; answer: number; explain: string }

export const EXTRA_QUIZ: Record<string, QItem[]> = {
  'secondary-survey': [
    { q: 'A man is stable after a road traffic crash. The primary survey is complete and he is talking. What do you do next?', options: ['Discharge with analgesia', 'AMPLE history and a head-to-toe examination including log-roll', 'Only X-ray the painful limb', 'Wait for the consultant before examining'], answer: 1, explain: 'Secondary survey follows a completed primary survey: history plus a full head-to-toe examination.' },
    { q: 'Twelve hours later the same patient complains of wrist pain that was not mentioned earlier. Which step catches this?', options: ['Primary survey', 'Tertiary survey', 'Discharge summary', 'Repeat triage'], answer: 1, explain: 'A tertiary survey repeats the examination once the patient is awake and pain-free enough to report missed injuries.' },
    { q: 'An unconscious patient arrives with no history. Which part of AMPLE can you still gather?', options: ['Nothing', 'From relatives, ambulance crew or records: allergies, medicines, past illness, last meal, event', 'Only the event', 'Only allergies from the wristband'], answer: 1, explain: 'Collateral history from bystanders, crew and relatives fills AMPLE when the patient cannot speak.' }
  ],
  'neurovascular-assessment': [
    { q: 'A child with a supracondylar fracture cannot make an OK sign with the thumb and index finger. Which nerve is affected?', options: ['Radial nerve', 'Anterior interosseous nerve (median)', 'Ulnar nerve', 'Axillary nerve'], answer: 1, explain: 'Anterior interosseous nerve palsy abolishes flexion of the thumb interphalangeal and index distal joints.' },
    { q: 'After reduction of a knee dislocation the foot is warm but pulses are absent. What is the next step?', options: ['Reassure, warm feet mean the limb is fine', 'Urgent vascular assessment (ABI or angiography) and call the on-call orthopaedic consultant', 'Discharge', 'Elevate and review tomorrow'], answer: 1, explain: 'Knee dislocation has a high rate of popliteal artery injury; absent pulses need urgent vascular assessment.' },
    { q: 'When should neurovascular status be documented for a limb in a splint?', options: ['Only on admission', 'Before and after every reduction or splint, and at regular intervals', 'Only if the patient complains', 'Only at discharge'], answer: 1, explain: 'Document before and after any manipulation and then on a schedule, so a change is not missed.' }
  ],
  'dislocations': [
    { q: 'A young man has a dislocated shoulder with no fracture on X-ray and good pulses. Which is the best next step?', options: ['Immediate forceful reduction without analgesia', 'Analgesia or sedation, gentle reduction, recheck neurovascular status, repeat X-ray, sling', 'Surgery tonight', 'Leave it for a week'], answer: 1, explain: 'Adequate relaxation, controlled reduction, then re-check and image.' },
    { q: 'After two careful reduction attempts a hip remains dislocated. What now?', options: ['Third forceful attempt', 'Stop and arrange reduction under general anaesthesia', 'Discharge', 'Apply a plaster'], answer: 1, explain: 'Repeated forceful attempts add cartilage and femoral head damage; move to reduction under anaesthesia.' },
    { q: 'A dislocated ankle has a pale, cold foot. What do you do?', options: ['Wait for the X-ray', 'Reduce immediately, restore alignment and reassess perfusion', 'Apply ice only', 'Refer to the clinic'], answer: 1, explain: 'A compromised limb is reduced at once without waiting for imaging.' }
  ],
  'spinal-injury': [
    { q: 'A trauma patient is hypotensive, bradycardic and warm with paralysed legs. What is the first consideration?', options: ['Neurogenic shock only', 'Exclude haemorrhage first, then consider neurogenic shock', 'Anxiety', 'Sepsis'], answer: 1, explain: 'Haemorrhage is the commonest cause of shock in trauma; neurogenic shock is a diagnosis after it is excluded.' },
    { q: 'Which examination finding indicates an incomplete injury with a better prognosis?', options: ['Complete absence of all function below the level', 'Sacral sparing (perianal sensation or voluntary anal contraction)', 'Priapism', 'Loss of reflexes alone'], answer: 1, explain: 'Sacral sparing means the injury is incomplete.' },
    { q: 'A patient with neck pain after a fall has a normal examination and no distracting injury. Which approach is right?', options: ['Always discharge', 'Apply a validated decision rule (such as NEXUS or Canadian C-spine) to decide on imaging', 'CT every patient without rules', 'Ignore neck pain'], answer: 1, explain: 'Validated rules guide who needs imaging.' }
  ],
  'crush-injury': [
    { q: 'A man is pulled from a collapsed building after 6 hours with a swollen, pulseless leg. What do you anticipate?', options: ['Only a fracture', 'Compartment syndrome, rhabdomyolysis, hyperkalaemia and acute kidney injury', 'Nothing special', 'Tetanus only'], answer: 1, explain: 'Prolonged compression releases potassium and myoglobin on reperfusion.' },
    { q: 'Which early measure helps protect the kidneys in crush syndrome?', options: ['Fluid restriction', 'Aggressive intravenous fluids started early', 'Diuretics before fluid', 'Elevation only'], answer: 1, explain: 'Early generous fluids reduce myoglobin-related kidney injury.' },
    { q: 'Which ECG finding after release should prompt immediate treatment?', options: ['Sinus rhythm', 'Peaked T waves or widened QRS from hyperkalaemia', 'Left axis alone', 'Short PR only'], answer: 1, explain: 'Hyperkalaemia changes need urgent protection of the heart and potassium-lowering treatment.' }
  ],
  'emergency-immobilisation': [
    { q: 'Which principle applies when splinting a long bone fracture?', options: ['Immobilise only the broken bone', 'Immobilise the joint above and below', 'Tight circumferential bandaging', 'No splint if painless'], answer: 1, explain: 'The joints above and below are immobilised to control the fracture.' },
    { q: 'An open fracture dressed in the field has a visibly dirty wound. How is it dressed before splinting?', options: ['Left open', 'Cover with a saline-moistened sterile dressing and splint', 'Pack tightly with cotton', 'Scrub vigorously with a brush'], answer: 1, explain: 'Cover and splint; formal wound care happens in theatre.' },
    { q: 'After applying a splint, what must you check and document?', options: ['Nothing', 'Distal pulses, capillary refill, sensation and movement', 'Only skin colour', 'Only pain score'], answer: 1, explain: 'A splint that is too tight causes ischaemia; check the neurovascular status afterwards.' }
  ],
  'referral-escalation': [
    { q: 'You find a pulseless limb after a reduction and cannot restore the pulse. Whom do you call?', options: ['Wait until morning', 'The on-call orthopaedic consultant (and vascular team) immediately', 'The pharmacy', 'The ward sister'], answer: 1, explain: 'Limb-threatening findings are escalated at once.' },
    { q: 'What makes a good referral call?', options: ['A long narrative', 'A short structured handover: patient, injury, neurovascular status, what you have done, the question', 'Only the X-ray', 'Only the name'], answer: 1, explain: 'A structured, concise handover helps the consultant decide.' },
    { q: 'You are unsure whether a patient can be discharged. What do you do?', options: ['Discharge to avoid bed shortage', 'Discuss with the on-call orthopaedic consultant before discharge', 'Ask the patient to decide', 'Leave a note'], answer: 1, explain: 'When in doubt, escalate rather than guess.' }
  ],
  'closed-fracture-assessment': [
    { q: 'A patient has a closed tibial fracture with severe pain not controlled by opioids, pain on passive toe stretch and a tense calf. What is suspected?', options: ['Normal fracture pain', 'Compartment syndrome', 'Deep vein thrombosis', 'Cellulitis'], answer: 1, explain: 'Pain out of proportion and pain on passive stretch are early compartment syndrome signs.' },
    { q: 'Which information must you record for any closed fracture?', options: ['Only the X-ray report', 'Skin condition, neurovascular status, compartments and associated injuries', 'Only the patient name', 'Only the time of arrival'], answer: 1, explain: 'The baseline allows detection of change.' },
    { q: 'Two views are obtained for a long bone fracture. What else should the X-ray include?', options: ['Only the fracture site', 'The joint above and below', 'Only a CT', 'Nothing more'], answer: 1, explain: 'Joint above and below catch associated injuries.' }
  ],
  'supracondylar-humerus-child': [
    { q: 'A child with a displaced supracondylar fracture has a pink but pulseless hand and a warm limb. What is the plan?', options: ['Discharge', 'Urgent reduction in theatre with reassessment of perfusion and vascular input if it does not return', 'Observe for a week', 'Cast and review'], answer: 1, explain: 'A pink pulseless hand needs urgent reduction and review.' },
    { q: 'Which finding should make you worry about compartment syndrome after fixation?', options: ['Mild pain', 'Increasing analgesia need and pain on passive finger extension', 'Sleeping child', 'Warm fingers'], answer: 1, explain: 'Rising analgesic requirement in a child is an early sign.' },
    { q: 'A child cannot flex the thumb IP and index DIP joints. Which nerve is injured?', options: ['Radial', 'Anterior interosseous (median)', 'Ulnar', 'Axillary'], answer: 1, explain: 'Anterior interosseous palsy is the commonest nerve injury here.' }
  ],
  'radiograph-measurements': [
    { q: 'You measure a Cobb angle on a standing film for a child with scoliosis. Which vertebrae do you use?', options: ['The apex and the adjacent levels', 'The most tilted vertebrae above and below the curve (end vertebrae)', 'L1 and L5 always', 'The ribs'], answer: 1, explain: 'Cobb is measured between the superior endplate of the upper end vertebra and the inferior endplate of the lower one.' },
    { q: 'A low centre-edge angle on a hip film suggests what?', options: ['A deep socket', 'Poor lateral coverage of the head (dysplasia)', 'Normal hip', 'Arthritis only'], answer: 1, explain: 'A low centre-edge angle means the acetabulum does not cover the head well.' },
    { q: 'A flattened Boehler angle after a fall from height suggests which injury?', options: ['Calcaneus fracture', 'Talar neck fracture', 'Ankle sprain', 'Metatarsal fracture'], answer: 0, explain: 'Boehler angle reduces when the calcaneus collapses.' }
  ],
  'interlocking-nailing': [
    { q: 'During nailing you find the nail is too short after insertion. What is the most useful preventive step?', options: ['Estimate from a patient height', 'Measure on the contralateral limb or with the rod guide before insertion', 'Guess', 'Use whichever nail is in stock'], answer: 1, explain: 'Check nail length and diameter before opening the implant.' },
    { q: 'You cannot find the distal locking hole on the C-arm. What is the usual remedy?', options: ['Keep drilling', 'Align the C-arm until the hole appears as a perfect circle (perfect circles technique)', 'Skip locking in all cases', 'Remove the nail'], answer: 1, explain: 'Perfect circles ensures the beam is in line with the hole.' },
    { q: 'A tibial fracture is nailed with a rotational malalignment. How is it avoided?', options: ['Ignore', 'Compare rotation with the opposite limb before locking', 'Lock first and check later', 'Use a bigger nail'], answer: 1, explain: 'Rotation is checked clinically and on imaging before the distal lock.' }
  ],
  'footwear-orthoses': [
    { q: 'A patient with a flexible flat foot and pain on standing needs help. What is first line?', options: ['Surgery', 'A supportive shoe with a medial arch support', 'Complete rest', 'Stiff boot'], answer: 1, explain: 'Supportive footwear and an arch support are first line.' },
    { q: 'What does a rocker-bottom sole do for a painful forefoot?', options: ['Increases forefoot load', 'Reduces forefoot pressure by rolling the foot forward', 'Raises the heel only', 'Nothing'], answer: 1, explain: 'A rocker sole offloads the metatarsal heads.' },
    { q: 'How do you check a shoe fits an adult?', options: ['Check only the length', 'Check length, width, toe box depth and heel hold while standing', 'Ask the brand', 'Look at the colour'], answer: 1, explain: 'Fit is checked standing, in all dimensions.' }
  ]
};
