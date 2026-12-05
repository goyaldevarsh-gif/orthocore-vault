import { fractureTopic } from './factory';

export const hipDislocation = fractureTopic({
  id: 'hip-dislocation',
  title: 'Hip Dislocation & Femoral Head Fractures',
  summary: 'An emergency: reduce urgently (ideally within 6 to 12 hours), check stability, then CT. Posterior is the usual type; Pipkin means a femoral head fracture.',
  aliases: ['dislocated hip', 'posterior hip dislocation', 'anterior hip dislocation', 'Allis', 'Stimson', 'Bigelow', 'Pipkin', 'femoral head fracture', 'dashboard injury', 'sciatic nerve', 'osteonecrosis', 'Thompson Epstein'],
  region: 'Pelvis & hip', order: 3, chapter: 'Ch. 27 Hip Dislocations, Ch. 28 Femoral Head Fractures',
  related: ['reduction-manoeuvres', 'dislocations', 'acetabulum-patterns'],
  glance: [
    'Mostly posterior (a dashboard injury: knee against the dash drives the femur backwards). The leg is shortened, flexed, adducted and internally rotated; anterior dislocations are held abducted and externally rotated.',
    'Associated injuries are the rule: acetabular fracture, femoral head fracture, femoral neck or shaft fracture, knee injury, sciatic nerve injury (10 to 20%).',
    'Outcome worsens with delay beyond about 12 hours; osteonecrosis rises with time to reduction and repeated attempts.'
  ],
  assess: [
    'ATLS. Check sciatic nerve (foot dorsiflexion and sensation) and femoral vessels BEFORE reduction and document.',
    'X-ray AP pelvis, cross-table lateral and Judet views; look for femoral neck fracture BEFORE any manipulation (if present, do not reduce closed).',
    'After reduction: AP pelvis for concentricity, then CT to find loose fragments, acetabular and head fractures.'
  ],
  classify: { name: 'Thompson-Epstein (posterior), Epstein (anterior), Pipkin (head)', key: 'Thompson-Epstein I simple, II single large posterior wall fragment, III comminuted wall, IV acetabular floor, V femoral head fracture (Pipkin). Anterior: superior (pubic, subspinous) or inferior (obturator, perineal).' },
  manage: {
    head: ['Situation', 'Usual treatment'],
    rows: [
      ['Pure dislocation, no femoral neck fracture', 'Urgent closed reduction under general anaesthesia or deep sedation with muscle relaxation. Allis: in-line traction with counter-traction on the pelvis, flex to about 70 degrees, gentle rotation and slight adduction, listen for the clunk. Stimson: prone with the leg hanging, 90 degrees hip and knee flexion, downward force on the calf. Avoid forceful Bigelow manoeuvres (iatrogenic neck fracture).'],
      ['After reduction', 'AP pelvis, stability check at 90 degrees flexion with a posterior force under fluoroscopy, then CT. Concentric and stable: short bed rest then protected weight bearing 4 to 6 weeks.'],
      ['Irreducible, nonconcentric, fracture needing fixation or excision, or ipsilateral femoral neck fracture', 'Open reduction (Kocher-Langenbeck for posterior; Smith-Petersen for isolated head fractures; Watson-Jones for anterior). With a neck fracture, stabilise the neck first and do not attempt closed reduction.'],
      ['Femoral head fracture (Pipkin)', 'Reduce the dislocation, then CT. Small fragments below the fovea can be excised; large weight-bearing fragments need ORIF; the neck fracture variant needs urgent fixation (young) or arthroplasty.']
    ]
  },
  aftercare: [
    'Protected weight bearing for 4 to 6 weeks; no correlation between early weight bearing and osteonecrosis.',
    'EMG at 3 to 4 weeks if sciatic palsy persists; reassess at 1 year before considering surgery.',
    'Review X-rays and symptoms for years: osteonecrosis can show up late.'
  ],
  complications: [
    'Osteonecrosis 5 to 40% (higher with delay and repeated attempts), post-traumatic arthritis (most common long-term, higher with associated fractures).',
    'Sciatic nerve injury 10 to 20% (40 to 50% recover fully); a new deficit after reduction suggests entrapment and needs exploration.',
    'Recurrent dislocation under 2%; femoral nerve or vascular injury (rare).'
  ],
  pitfalls: [
    'Reducing a hip that has a femoral neck fracture.',
    'Multiple forceful attempts under inadequate relaxation.',
    'Not documenting the sciatic nerve before reduction.',
    'Delaying CT after reduction (missed loose body or non-concentric reduction).'
  ],
  quiz: [
    { q: 'A young driver has a posterior hip dislocation after a crash. What matters most?', options: ['CT before any reduction attempt', 'Urgent reduction (ideally within about 6 to 12 hours) after documenting the sciatic nerve, then CT', 'Elective reduction next day', 'Traction for 2 weeks'], answer: 1, explain: 'Delay raises osteonecrosis risk; document nerves first, reduce, then CT.' },
    { q: 'X-ray shows a dislocated hip with an ipsilateral femoral neck fracture. What do you avoid?', options: ['Closed reduction (it can displace the neck fracture)', 'Fixing the neck', 'Open reduction', 'CT'], answer: 0, explain: 'Stabilise the neck through a lateral approach, then gently reduce.' },
    { q: 'Which dislocation direction typically gives sciatic nerve injury?', options: ['Posterior', 'Anterior', 'Both equal', 'Neither'], answer: 0, explain: 'The posteriorly displaced head or fragment stretches the sciatic nerve.' }
  ]
});

export const shoulderDislocation = fractureTopic({
  id: 'shoulder-dislocation',
  title: 'Shoulder Dislocation (Glenohumeral)',
  summary: 'Check the axillary nerve, X-ray, reduce gently with adequate analgesia, then immobilise briefly. Over 40: think rotator cuff tear; young athletes: recurrence.',
  aliases: ['dislocated shoulder', 'anterior shoulder dislocation', 'posterior shoulder dislocation', 'Bankart', 'Hill-Sachs', 'Hippocratic', 'traction countertraction', 'luxatio erecta', 'axillary nerve', 'recurrent dislocation', 'Velpeau'],
  region: 'Dislocations', order: 1, chapter: 'Ch. 14 Shoulder Dislocation',
  related: ['reduction-manoeuvres', 'dislocations', 'shoulder-examination'],
  glance: [
    'Anterior dislocation is by far the commonest. The arm is held abducted and externally rotated, with a squared shoulder and a hollow under the acromion.',
    'Recurrence is about 50% overall and nearly 89% at ages 14 to 20; Bankart lesions and Hill-Sachs defects (27% acute, 74% recurrent) are the pathology.',
    'Over 40, a rotator cuff tear is found in 35 to 40% (up to 80% over 60): if an older patient cannot lift the arm after reduction, suspect a cuff tear.'
  ],
  assess: [
    'Neurovascular exam BEFORE and AFTER reduction. Axillary nerve: sensation over the lateral upper arm (deltoid motor often cannot be tested); musculocutaneous nerve: anterolateral forearm. Deltoid atony is not nerve injury.',
    'X-ray: true AP, scapular Y and axillary (or Velpeau). Look for fracture (greater tuberosity, glenoid rim, proximal humerus) before manipulation. Stryker notch and Hill-Sachs views show the head defect later.',
    'Posterior dislocation (seizure, electric shock): arm internally rotated and locked; easily missed on an AP view: always get an axillary or scapular Y.'
  ],
  classify: { name: 'Direction, chronology, force', key: 'Direction (anterior subcoracoid/subglenoid, posterior, inferior (luxatio erecta)); acute, locked or recurrent; traumatic (Bankart) or atraumatic laxity; voluntary or involuntary.' },
  manage: {
    head: ['Step', 'Usual approach'],
    rows: [
      ['Analgesia', 'Adequate analgesia, intra-articular block or sedation; relaxation matters more than force.'],
      ['Reduction (anterior)', 'Pick one gentle technique: traction-countertraction (sheet around the chest), Hippocratic (foot in the axilla with steady traction; use with caution), or other consultant-taught methods (scapular manipulation, external rotation). Stop if there is resistance and a fracture.'],
      ['After reduction', 'Repeat neurovascular exam and X-ray. Sling for comfort: 2 to 5 weeks (shorter if over 40, since stiffness is the problem). A Velpeau dressing does not reduce recurrence.'],
      ['Over 40 with weakness, or ultrasound/MRI suggests cuff tear', 'Refer for cuff assessment early.'],
      ['Young, high-risk, recurrent', 'Refer for consideration of stabilisation (Bankart repair), earlier if bony Bankart or large Hill-Sachs.']
    ]
  },
  aftercare: [
    'Sling for comfort, move the elbow, wrist and hand at once; start pendulum and gradual range of motion; avoid abduction-external rotation for several weeks.',
    'Return to sport after physiotherapy and strength recovery; high recurrence warning for under-20s.'
  ],
  complications: [
    'Recurrent instability (age-dependent), stiffness (older), rotator cuff tear, axillary nerve palsy, associated fractures, vascular injury (rare, esp. old patients).'
  ],
  pitfalls: [
    'Reducing before X-ray when a fracture could be displaced further.',
    'Missing a posterior dislocation.',
    'Not documenting the axillary nerve before manipulation.',
    'Too long immobilisation in the over-40s.'
  ],
  quiz: [
    { q: 'A 65-year-old reduced anterior dislocation cannot actively abduct the arm 2 weeks later; sensation over the deltoid is normal. What is the likely cause?', options: ['Rotator cuff tear', 'Nothing, normal', 'Brachial plexus avulsion', 'Clavicle fracture'], answer: 0, explain: 'Over 40, cuff tears are common; early ultrasound or MRI is reasonable.' },
    { q: 'Which view helps avoid missing a posterior shoulder dislocation?', options: ['AP only', 'Axillary or scapular Y view', 'Lateral clavicle view only', 'CT neck'], answer: 1, explain: 'Posterior dislocations can look near-normal on an AP view.' },
    { q: 'An 18-year-old rugby player has a first traumatic anterior dislocation. What should you tell him?', options: ['Recurrence is rare', 'Recurrence risk is very high at his age, consider orthopaedic review for stabilisation', 'Wear a sling for 6 months', 'It never needs surgery'], answer: 1, explain: 'Recurrence approaches about 89% in the 14 to 20 age group.' }
  ]
});
