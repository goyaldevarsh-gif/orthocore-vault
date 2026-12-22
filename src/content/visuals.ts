import { PACKS } from './packs';

/**
 * "At a glance" visual summaries for flagship topics.
 * Every number, time and instruction here restates something already written (and referenced) in the
 * same topic. Nothing is added. `from` tells a reviewer where to look.
 */
export type Tone = 'ok' | 'warn' | 'danger' | 'info' | 'op';

export type VBlock =
  | { k: 'stats'; title?: string; items: { v: string; l: string; tone?: Tone }[] }
  | { k: 'timeline'; title: string; items: { when: string; what: string; tone?: Tone }[] }
  | { k: 'dodont'; title?: string; do: string[]; dont: string[] }
  | { k: 'flow'; title: string; steps: { q: string; note?: string; branches: { label: string; text: string; tone?: Tone }[] }[] }
  | { k: 'cards'; title: string; items: { icon: string; title: string; text: string; badge?: string; tone?: Tone; more?: string }[] }
  | { k: 'sequence'; title: string; items: string[] }
  | { k: 'chips'; title: string; items: string[]; tone?: Tone };

export interface Glance { tagline: string; blocks: VBlock[]; from: string }

export const GLANCE: Record<string, Glance> = {
  ...Object.fromEntries(PACKS.map((x) => [x.topic.id, x.glance])),
  'tka-approaches': {
    tagline: 'Through, split or under the quadriceps. See everything, protect the patellar tendon.',
    from: 'Quick card, Classification, Treatment Decision (Campbell ch. 7, Insall & Scott ch. 149, Scott ch. 2).',
    blocks: [
      { k: 'stats', items: [
        { v: '13–15 cm', l: 'Standard skin incision', tone: 'op' },
        { v: '3–4 mm', l: 'Tendon cuff left for closure (Campbell)', tone: 'info' },
        { v: '4.5 cm', l: 'Safe sharp split in the midvastus approach', tone: 'info' },
        { v: '45°', l: 'Angle of the quadriceps snip', tone: 'warn' }
      ] },
      { k: 'cards', title: 'Three ways past the quadriceps', items: [
        { icon: 'ArrowRight', title: 'Through: medial parapatellar', text: 'Cuts the edge of the tendon. Works in almost every knee.', tone: 'ok' },
        { icon: 'Scissors', title: 'Split: midvastus', text: 'Splits the muscle. Avoid if the knee bends less than 80°.', tone: 'info' },
        { icon: 'Layers', title: 'Under: subvastus', text: 'Lifts the muscle. Hard in obese or previously operated knees.', tone: 'info' }
      ] },
      { k: 'dodont', do: ['Use the most lateral usable scar', 'Keep the flaps thick', 'Rotate the tibia outward as you bend', 'Snip early if the knee is stiff'], dont: ['Force the knee to bend', 'Trade exposure for a shorter scar', 'Strip the medial side in a valgus knee'] }
    ]
  },
  'tka-component-rotation': {
    tagline: 'Rotation shapes the flexion gap and steers the patella.',
    from: 'Quick card, Classification, Complications (Insall & Scott ch. 145, 150, 151; Campbell ch. 7; Scott ch. 2).',
    blocks: [
      { k: 'stats', items: [
        { v: '3°', l: 'External to the posterior condyles, on average', tone: 'op' },
        { v: '90°', l: 'To the Whiteside line', tone: 'op' },
        { v: 'Medial ⅓', l: 'Of the tubercle: aim the tray here', tone: 'info' },
        { v: '7–17°', l: 'Combined internal rotation in knees whose patella dislocated', tone: 'danger' }
      ] },
      { k: 'cards', title: 'Three traps', items: [
        { icon: 'TriangleAlert', title: 'Valgus knee', text: 'The small lateral condyle turns the femur inward if you use the posterior condyles.', tone: 'danger' },
        { icon: 'Ruler', title: 'Crooked tibial cut', text: 'With gap balancing, the femur copies it. Varus tibia: femur turns inward.', tone: 'warn' },
        { icon: 'Compass', title: 'Hidden lateral plateau', text: 'If you cannot see it, the tray slides into internal rotation.', tone: 'danger' }
      ] },
      { k: 'sequence', title: 'Set it in this order', items: ['Mark the AP line and epicondyles', 'Start at 3° external', 'Tension the gap at 90°', 'Adjust to a rectangle', 'Point the tray at the medial third', 'Bring to full extension and mark'] }
    ]
  },
  'tka-gap-balancing': {
    tagline: 'Rectangle first, then equal. Ligaments make the rectangle, bone makes it equal.',
    from: 'Quick card, Clinical Evaluation, Treatment Decision (Campbell ch. 7, Insall & Scott ch. 150, Scott ch. 2–4).',
    blocks: [
      { k: 'stats', items: [
        { v: '1–2 mm', l: 'Opening on each side', tone: 'ok' },
        { v: '2 + 2 mm', l: 'Most extra distal femur for a contracture', tone: 'warn' },
        { v: '75%', l: 'PCL released beyond this: more constraint', tone: 'warn' },
        { v: '1.5 cm', l: 'Peroneal nerve from the posterolateral corner', tone: 'danger' }
      ] },
      { k: 'flow', title: 'Two questions solve every knee', steps: [
        { q: 'Is one side tighter than the other?', note: 'Osteophytes out first', branches: [
          { label: 'Yes', text: 'Release the tight side, one structure at a time.', tone: 'warn' },
          { label: 'No', text: 'Go to the next question.', tone: 'ok' }
        ] },
        { q: 'Is bent different from straight?', branches: [
          { label: 'Yes', text: 'Change the femur. The gap grid shows how.', tone: 'op' },
          { label: 'No, both tight', text: 'Remove more tibia.', tone: 'info' },
          { label: 'No, both loose', text: 'Thicker insert.', tone: 'info' }
        ] }
      ] },
      { k: 'dodont', do: ['Test again after every step', 'Keep the knee bent near the peroneal nerve', 'Have a constrained implant in the room'], dont: ['Release before removing osteophytes', 'Divide the iliotibial band completely', 'Rely on PCL release to treat a flexion contracture'] }
    ]
  },
  'tka-deformity-correction': {
    tagline: 'Varus is a tibial problem, valgus is a femoral problem, and a contracture is at the back.',
    from: 'Quick card, Fundamentals, Treatment Decision (Scott ch. 3, 4, 7; Campbell ch. 7; Insall & Scott ch. 150).',
    blocks: [
      { k: 'stats', items: [
        { v: '10 mm', l: 'Medial tibial defect: no augment', tone: 'ok' },
        { v: '≥ 15 mm', l: 'Medial tibial defect: plan an augment', tone: 'warn' },
        { v: '5°', l: 'Valgus knee: distal femoral cut, or less', tone: 'op' },
        { v: '≥ 15°', l: 'Flexion contracture left at the end: not accepted', tone: 'danger' }
      ] },
      { k: 'cards', title: 'First move in each knee', items: [
        { icon: 'Bone', title: 'Varus', text: 'Osteophytes, deep MCL, then shift and resect.', tone: 'info' },
        { icon: 'Scale', title: 'Valgus', text: 'Cut from the medial side. Release the lateral side until the knee is straight.', tone: 'op' },
        { icon: 'Route', title: 'Flexion contracture', text: 'Clear the back, strip the capsule. More femur comes last.', tone: 'warn' }
      ] },
      { k: 'dodont', do: ['Cut from the good side, and fill the bad side', 'Free the notch and the back before you cut more femur'], dont: ['Divide the biceps, or the LCL by routine', 'Chase a small condyle with a deep cut'] }
    ]
  },
  'tka-patella-final-checks': {
    tagline: 'Put back what you took out, then prove it tracks with no thumb.',
    from: 'Quick card, Surgical Management, Rehabilitation (AAOS 2022; Insall & Scott ch. 145; Scott ch. 2 and 5).',
    blocks: [
      { k: 'stats', items: [
        { v: '22–26 mm', l: 'Normal thickness (men thicker than women)', tone: 'info' },
        { v: '12 mm', l: 'Least bone to leave', tone: 'danger' },
        { v: '−3°', l: 'Bending lost for every 2 mm too thick', tone: 'warn' },
        { v: '6–8 wk', l: 'Poor bending by now: consider manipulation', tone: 'warn' }
      ] },
      { k: 'cards', title: 'If the patella tilts, look here first', items: [
        { icon: 'Compass', title: 'Rotation', text: 'Tray or femur turned inward.', tone: 'danger' },
        { icon: 'Layers', title: 'Thickness', text: 'Patella too thick or cut unevenly.', tone: 'warn' },
        { icon: 'Hand', title: 'Button position', text: 'Too lateral. Move it medially.', tone: 'warn' }
      ] },
      { k: 'timeline', title: 'Recovery at a glance', items: [
        { when: 'Day 0', what: 'Walk with a frame, full weight as comfortable', tone: 'ok' },
        { when: '12–14 days', what: 'Stitches out', tone: 'info' },
        { when: 'Week 4', what: 'Off walking aids. Clinic and X-rays', tone: 'ok' },
        { when: '6–8 weeks', what: 'Still stiff? Discuss manipulation', tone: 'warn' },
        { when: '1 year', what: 'Clinic and X-ray', tone: 'info' }
      ] }
    ]
  },
  'tka-bone-cuts-alignment': {
    tagline: 'Make the limb straight, then make the gaps equal.',
    from: 'Key points, Treatment Decision, Surgical Management (Campbell ch. 7, Scott ch. 2).',
    blocks: [
      { k: 'stats', items: [
        { v: '5–7°', l: 'Valgus of the distal femoral cut', tone: 'op' },
        { v: '90°', l: 'Tibial cut to its mechanical axis', tone: 'op' },
        { v: '3°', l: 'Femoral external rotation from the posterior condyles', tone: 'info' },
        { v: '8–10 mm', l: 'Tibial depth, measured from the good side', tone: 'info' }
      ] },
      { k: 'flow', title: 'Trial in. Does something feel wrong?', steps: [
        { q: 'Compare the two sides, then the two positions', note: 'Remove all osteophytes first', branches: [
          { label: 'One side tight', text: 'Release that side, one step at a time.', tone: 'warn' },
          { label: 'One position tight or loose', text: 'Change the femur.', tone: 'op' },
          { label: 'Both positions tight', text: 'Remove more tibia.', tone: 'ok' },
          { label: 'Both positions loose', text: 'Thicker insert.', tone: 'ok' }
        ] }
      ] },
      { k: 'cards', title: 'Three classic errors', items: [
        { icon: 'TriangleAlert', title: 'Rod in the exact centre of the notch', text: 'A 7° guide then cuts 9–10° of valgus. Enter slightly medial.', tone: 'danger' },
        { icon: 'Bone', title: 'Trusting the posterior condyles in a valgus knee', text: 'The small lateral condyle leaves the component internally rotated.', tone: 'danger' },
        { icon: 'Ruler', title: 'Adding slope twice', text: 'Many inserts already contain 3°. Check the implant guide.', tone: 'warn' }
      ] }
    ]
  },

  'neck-of-femur-fracture': {
    tagline: 'Old and displaced: replace. Young: save the head. Operate today or tomorrow.',
    from: 'Key points, Quick card, Treatment Decision (AAOS 2021, NICE CG124).',
    blocks: [
      { k: 'stats', items: [
        { v: 'Day 0–1', l: 'Surgery on the day of admission or the day after', tone: 'op' },
        { v: '2 yrs', l: 'Expected survival needed for total hip replacement', tone: 'info' },
        { v: '24 h', l: 'If MRI is not available within 24 h, do CT', tone: 'warn' },
        { v: '24%', l: 'Mortality at 1 year (7.5% at 1 month)', tone: 'danger' }
      ] },
      { k: 'flow', title: 'From the X-ray to the operation', steps: [
        { q: 'Painful hip after a fall: X-ray', note: 'AP pelvis and lateral hip', branches: [
          { label: 'Fracture seen', text: 'Go to the next question.', tone: 'info' },
          { label: 'Normal, but cannot weight-bear', text: 'MRI. CT if MRI is not available within 24 hours (NICE).', tone: 'warn' }
        ] },
        { q: 'What kind of fracture and patient?', branches: [
          { label: 'Undisplaced (Garden I–II)', text: 'Three parallel cannulated screws or a sliding hip screw. Arthroplasty is often preferred in the frail elderly.', tone: 'ok' },
          { label: 'Displaced, older', text: 'Arthroplasty, not fixation (AAOS strong). Cemented stem (AAOS strong).', tone: 'op' },
          { label: 'Displaced, young', text: 'Urgent anatomical reduction and fixation to save the head.', tone: 'op' },
          { label: 'Basicervical', text: 'Treat like an intertrochanteric fracture.', tone: 'info' }
        ] },
        { q: 'Which replacement?', note: 'Total hip replacement only if all three are true', branches: [
          { label: 'Walked outdoors, stick at most', text: 'Independent before the fall.', tone: 'ok' },
          { label: 'No unsuitable comorbidity', text: 'Fit for the larger operation.', tone: 'ok' },
          { label: 'Likely to live over 2 years', text: 'Expected to live independently. Otherwise: cemented hemiarthroplasty.', tone: 'ok' }
        ] }
      ] },
      { k: 'cards', title: 'Do not forget', items: [
        { icon: 'Zap', title: 'Early nerve block', text: 'Give early analgesia with a nerve block. No NSAIDs.', tone: 'ok' },
        { icon: 'Brain', title: 'Screen for delirium', text: 'Ask why they fell.', tone: 'info' },
        { icon: 'TriangleAlert', title: 'No traction', text: 'Do not use preoperative traction (AAOS, strong).', tone: 'danger' },
        { icon: 'Clock', title: 'Do not delay', text: 'Not even for routine echocardiography. Delay beyond 24–36 h raises mortality.', tone: 'warn' },
        { icon: 'Footprints', title: 'Walk at once', text: 'Aim for full weight bearing straight away.', tone: 'ok' },
        { icon: 'Bone', title: 'Young, high energy?', text: 'Look for an ipsilateral femoral shaft fracture (1–9%).', tone: 'warn' }
      ] }
    ]
  },

  'ankle-fracture': {
    tagline: 'One question: is the talus square in the mortise, and does it stay there?',
    from: 'Key points, Quick card, Treatment Decision (BOAST 2016, AIM trial).',
    blocks: [
      { k: 'stats', items: [
        { v: 'Day 0–1', l: 'Fix an unstable ankle under 60 (elevate first if swollen)', tone: 'op' },
        { v: '≈4 mm', l: 'Medial clear space wider than the space above the talus = deltoid injury', tone: 'warn' },
        { v: '1% vs 10%', l: 'Wound problems, casting vs surgery (AIM, over 60)', tone: 'info' },
        { v: '15% vs 3%', l: 'Malunion, casting vs surgery (AIM, over 60)', tone: 'info' }
      ] },
      { k: 'flow', title: 'Which treatment?', steps: [
        { q: 'Deformed or dislocated ankle?', branches: [
          { label: 'Yes', text: 'Reduce and splint urgently, before X-ray if skin is threatened. Repeat the neurovascular check and X-ray afterwards.', tone: 'danger' },
          { label: 'No', text: 'Check skin, pulses and sensation, then X-ray (true lateral and mortise).', tone: 'info' }
        ] },
        { q: 'Is the mortise stable?', branches: [
          { label: 'Stable', text: 'Isolated Weber A, or Weber B with a congruent mortise: support or boot, weight bear as tolerated.', tone: 'ok' },
          { label: 'Not sure', text: 'Review within 2 weeks with a weight-bearing X-ray.', tone: 'warn' },
          { label: 'Unstable, under 60', text: 'Bimalleolar, talar shift or Weber C: reduce, splint, fix on the day or the next day.', tone: 'op' },
          { label: 'Unstable, over 60, frail or poor skin', text: 'Close contact casting is an alternative if the reduction holds.', tone: 'op' }
        ] }
      ] },
      { k: 'sequence', title: 'Order of fixation', items: ['Fibula', 'Medial malleolus', 'Posterior malleolus', 'Test syndesmosis', 'Check mortise'] },
      { k: 'cards', title: 'Watch for', items: [
        { icon: 'TriangleAlert', title: 'Tented skin or open wound', text: 'An emergency. Open unstable injuries follow open fracture principles.', tone: 'danger' },
        { icon: 'Footprints', title: 'Diabetes or neuropathy', text: 'More wound and cast skin problems. Check casts closely and often.', tone: 'warn' },
        { icon: 'Search', title: 'Maisonneuve', text: 'Palpate the whole fibula and the 5th metatarsal base. Image the whole leg if it is possible.', tone: 'warn' },
        { icon: 'ScanLine', title: 'Posterior fragment', text: 'CT for a posterior malleolar fragment.', tone: 'info' }
      ] }
    ]
  },

  'open-fracture-management': {
    tagline: 'Antibiotics first, wound covered, debrided on time, covered within 72 hours.',
    from: 'Key points, Quick card, Treatment Decision and Surgical sections (BOAST 2017, AAOS 2022).',
    blocks: [
      { k: 'timeline', title: 'The clock', items: [
        { when: '≤ 1 h', what: 'IV antibiotics as soon as possible. Tetanus cover.', tone: 'danger' },
        { when: 'ED', what: 'Remove gross contamination only, photograph once, saline gauze under occlusive film, realign and splint.', tone: 'info' },
        { when: 'Now', what: 'Debride immediately if heavily contaminated (farm, water, sewage) or the limb is devascularised.', tone: 'danger' },
        { when: '≤ 12 h', what: 'Debride other high-energy open fractures.', tone: 'warn' },
        { when: '≤ 24 h', what: 'Debride low-energy open fractures.', tone: 'ok' },
        { when: '≤ 72 h', what: 'Definitive soft tissue cover. Delayed primary amputation, if needed, also within 72 h.', tone: 'op' }
      ] },
      { k: 'dodont', do: [
        'Give antibiotics before anything else',
        'Remove gross contamination only',
        'Saline gauze under an occlusive film',
        'Realign and splint; check pulses after',
        'Re-prep, re-drape and use fresh instruments when moving to clean surgery'
      ], dont: [
        'No mini-washouts in the emergency department',
        'No additives in the irrigation (no benefit)',
        'No squirting through a small hole with a syringe',
        'Do not inflate the tourniquet unless needed (ischaemia hides dead tissue)',
        'No internal fixation unless cover can follow at once'
      ] },
      { k: 'cards', title: 'Gustilo grade: decide after debridement', items: [
        { icon: 'Shield', title: 'Type I', badge: 'I', text: 'Under 1 cm, clean. Infection under 2%.', tone: 'ok' },
        { icon: 'Shield', title: 'Type II', badge: 'II', text: 'Over 1 cm, no flap needed.', tone: 'ok' },
        { icon: 'Shield', title: 'Type IIIA', badge: 'IIIA', text: 'High energy, but bone can still be covered by local tissue.', tone: 'warn' },
        { icon: 'Shield', title: 'Type IIIB', badge: 'IIIB', text: 'Cover needs a local or free flap.', tone: 'danger' },
        { icon: 'Shield', title: 'Type IIIC', badge: 'IIIC', text: 'Arterial injury that needs repair.', tone: 'danger' },
        { icon: 'TriangleAlert', title: 'Always type III', text: 'High-energy, segmental, farmyard or gunshot injuries, whatever the wound size. Infection over 20%.', tone: 'danger' }
      ] },
      { k: 'chips', title: 'Antibiotics stop', items: ['Type I: by 24 h', 'Type II–III: at 72 h or closure, whichever is first', 'Follow your network guideline'], tone: 'info' }
    ]
  },

  'distal-radius-fracture': {
    tagline: 'Four measurements, one age cut-off. Under 65 operate past the thresholds; 65 and over, surgery does not improve long-term outcome.',
    from: 'Key points, Quick card, decision pathway (AAOS/ASSH 2020, BOAST 2017).',
    blocks: [
      { k: 'stats', title: 'Under 65: operate if after reduction', items: [
        { v: '> 3 mm', l: 'Radial shortening', tone: 'danger' },
        { v: '> 10°', l: 'Dorsal tilt', tone: 'danger' },
        { v: '> 2 mm', l: 'Articular step-off', tone: 'danger' },
        { v: '65+', l: 'Fixation does not improve long-term outcome (strong)', tone: 'ok' }
      ] },
      { k: 'stats', title: 'Normal wrist', items: [
        { v: '~23°', l: 'Radial inclination' },
        { v: '~12 mm', l: 'Radial height' },
        { v: '~11°', l: 'Volar tilt' },
        { v: '≈ 0', l: 'Ulnar variance (neutral)' }
      ] },
      { k: 'flow', title: 'Which treatment?', steps: [
        { q: 'Open, or acute median nerve or vascular problem?', branches: [
          { label: 'Yes', text: 'Urgent orthopaedic management. Rising median nerve symptoms: urgent senior review and decompression.', tone: 'danger' },
          { label: 'No', text: 'Look at the direction of displacement.', tone: 'info' }
        ] },
        { q: 'Direction of displacement', branches: [
          { label: 'Undisplaced, stable', text: 'Removable support or cast, early movement. Fracture clinic within 72 hours.', tone: 'ok' },
          { label: 'Volar (Smith)', text: 'Unstable: consider open reduction and a volar plate.', tone: 'op' },
          { label: 'Dorsal', text: 'Closed reduction under regional anaesthesia and a moulded cast, then decide from the check film.', tone: 'info' }
        ] }
      ] },
      { k: 'cards', title: 'Surgical options', items: [
        { icon: 'Layers', title: 'K-wires + cast', text: 'Extra-articular dorsal fracture that reduces closed.', more: 'Watch for pin-site infection, superficial radial nerve injury and loss of position in osteoporotic bone.', tone: 'info' },
        { icon: 'Layers', title: 'Volar locking plate', text: 'Volar-displaced, intra-articular, or cannot be held closed.', more: 'Watch for flexor (FPL) irritation if the plate sits distal to the watershed, and dorsal screw prominence (EPL).', tone: 'op' },
        { icon: 'Layers', title: 'External fixator or bridge plate', text: 'Severe comminution, open fractures, polytrauma.', more: 'Watch for stiffness and overdistraction.', tone: 'warn' }
      ] },
      { k: 'timeline', title: 'Timing of surgery', items: [
        { when: '72 h', what: 'Intra-articular fractures.', tone: 'danger' },
        { when: '1 week', what: 'Extra-articular fractures.', tone: 'warn' },
        { when: '1–2 wks', what: 'Repeat X-ray if the pattern is unstable.', tone: 'info' }
      ] },
      { k: 'cards', title: 'Red flags', items: [
        { icon: 'Hand', title: 'Median nerve', text: 'Increasing symptoms after injury or reduction: acute carpal tunnel.', tone: 'danger' },
        { icon: 'Hand', title: 'Cannot lift the thumb', text: 'Later: think EPL rupture.', tone: 'warn' },
        { icon: 'Flame', title: 'Pain out of proportion', text: 'Later: think CRPS.', tone: 'warn' },
        { icon: 'Bone', title: 'Fragility fracture', text: 'Every one is a bone-health and falls referral.', tone: 'info' }
      ] }
    ]
  },

  'intertrochanteric-fracture': {
    tagline: 'These unite readily. Fix them well, up on the first day. The only real choice: screw or nail.',
    from: 'Key points and Quick card (AAOS Hip Fractures CPG 2021, NICE CG124).',
    blocks: [
      { k: 'stats', items: [
        { v: 'Day 0–1', l: 'Operate on the day of admission or the next day', tone: 'op' },
        { v: '< 25 mm', l: 'Tip–apex distance (AP + lateral) reduces cut-out', tone: 'danger' },
        { v: '< 20.5 mm', l: 'Lateral wall on AP = AO 31A2 (thin wall)', tone: 'warn' },
        { v: 'Day 1', l: 'Full weight bearing at once; physiotherapy the next day', tone: 'ok' }
      ] },
      { k: 'flow', title: 'Screw or nail?', steps: [
        { q: 'AP pelvis and lateral hip: stable or unstable?', note: 'Unstable = reverse oblique, posteromedial comminution, subtrochanteric extension, four-part', branches: [
          { label: 'Stable, at or above the lesser trochanter', text: 'Sliding hip screw (NICE). Screw central in the head.', tone: 'ok' },
          { label: 'Reverse oblique or unstable pattern', text: 'Cephalomedullary nail (NICE; AAOS strong). A sliding hip screw lies parallel to a reverse oblique fracture line and fails.', tone: 'danger' }
        ] }
      ] },
      { k: 'dodont', do: [
        'Nerve block for pain',
        'Tranexamic acid (AAOS, strong)',
        'Operate on the day of admission or the next',
        'Screw central in the head, tip–apex distance under 25 mm',
        'Full weight bearing at once'
      ], dont: [
        'No NSAIDs',
        'No preoperative traction',
        'Do not rely on traction to reduce a superolateral shaft displacement (iliopsoas pulls the lesser trochanter)',
        'No sliding hip screw for a reverse oblique fracture'
      ] },
      { k: 'cards', title: 'Look for', items: [
        { icon: 'Search', title: 'Leg position', text: 'Shortened and externally rotated. Cannot weight-bear.', tone: 'info' },
        { icon: 'Flame', title: 'Blood loss', text: 'Heavy bruising and blood loss into the thigh.', tone: 'warn' },
        { icon: 'AlertTriangle', title: 'Irreducible fracture', text: 'Superolateral shaft displacement: the lesser trochanter is pulled by iliopsoas.', tone: 'danger' }
      ] }
    ]
  },

  'clavicle-fracture': {
    tagline: 'Most are mid-shaft and settle in a sling. Know the three that do not: displaced midshaft, displaced lateral, and medial with mediastinal risk.',
    from: 'Key points and Quick card (AAOS 2023, Apley 10e).',
    blocks: [
      { k: 'stats', title: 'Where it breaks', items: [
        { v: '69–82%', l: 'Midshaft', tone: 'ok' },
        { v: '21–28%', l: 'Lateral third', tone: 'warn' },
        { v: '2–3%', l: 'Medial third', tone: 'info' },
        { v: '> 2 cm', l: 'Shortening: consider fixation', tone: 'danger' }
      ] },
      { k: 'flow', title: 'Which treatment?', steps: [
        { q: 'Which part is broken?', note: 'X-ray: AP plus 30° cephalic tilt. Extra views for the lateral third.', branches: [
          { label: 'Midshaft, undisplaced', text: 'Sling 1–3 weeks, then mobilise as pain allows. No figure-of-eight bandage.', tone: 'ok' },
          { label: 'Midshaft, displaced (adult)', text: 'Fixation gives higher union and better early outcomes (AAOS 2023, strong). Nail and single plate give equivalent results.', tone: 'op' },
          { label: 'Lateral, displaced (CC ligaments torn)', text: 'Unstable, higher non-union. Fixation often advised; a lateral locking plate may do better than a hook plate.', tone: 'op' },
          { label: 'Medial', text: 'Usually non-operative. Avoid K-wires. CT of the SC joint.', tone: 'info' }
        ] }
      ] },
      { k: 'stats', title: 'Non-union risk', items: [
        { v: '< 5%', l: 'Midshaft, undisplaced', tone: 'ok' },
        { v: '1–15%', l: 'Midshaft, displaced', tone: 'warn' },
        { v: '11.5–40%', l: 'Lateral third', tone: 'danger' }
      ] },
      { k: 'dodont', do: [
        'Check the skin over any sharp fragment and the pulse',
        'Take extra views of the lateral third',
        'CT the SC joint for medial fractures'
      ], dont: [
        'No figure-of-eight bandage',
        'No K-wires for medial fractures',
        'No ultrasound (LIPUS) for acute fractures',
        'Do not trust one view for a lateral fracture: displacement is underestimated'
      ] },
      { k: 'cards', title: 'Red flags', items: [
        { icon: 'TriangleAlert', title: 'Medial, displaced', text: 'Displacement threatening mediastinal structures.', tone: 'danger' },
        { icon: 'Search', title: 'Lateral third', text: 'Can be confused with an ACJ injury.', tone: 'warn' },
        { icon: 'Flame', title: 'Smoking', text: 'Raises the risk of non-union.', tone: 'warn' }
      ] }
    ]
  },

  'supracondylar-humerus-child': {
    tagline: 'Check the hand, splint, and pin displaced fractures the same day. Pink and warm hand: leave the artery alone.',
    from: 'Key points and Quick card (BOAST 2020, AAOS, ICMR India).',
    blocks: [
      { k: 'stats', items: [
        { v: '95%', l: 'Displace backwards (anterior under 5%)', tone: 'info' },
        { v: '≥ 2', l: 'K-wires, 2 mm, engaging the proximal cortex', tone: 'op' },
        { v: '3 weeks', l: 'Above-elbow cast at 90° for type I', tone: 'ok' },
        { v: '3–4 mths', l: 'Nerve injury usually recovers; explore if not', tone: 'warn' }
      ] },
      { k: 'flow', title: 'From the elbow X-ray to treatment', steps: [
        { q: 'Before anything: document the hand', note: 'Radial pulse, capillary refill, radial, median (including AIN) and ulnar nerves. Again just before surgery. Splint at about 30° flexion before X-ray.', branches: [
          { label: 'Gartland I, undisplaced', text: 'Above-elbow cast at 90° for 3 weeks.', tone: 'ok' },
          { label: 'Gartland II, III, IV', text: 'Closed reduction and pinning with at least two K-wires, on the day of injury.', tone: 'op' },
          { label: 'Pulse absent, hand poorly perfused, open injury or skin threatened', text: 'Operate urgently.', tone: 'danger' }
        ] },
        { q: 'After reduction: how is the hand?', branches: [
          { label: 'Pink and warm', text: 'No brachial artery exploration, with or without a pulse.', tone: 'ok' },
          { label: 'Still ischaemic', text: 'Explore the brachial artery.', tone: 'danger' }
        ] }
      ] },
      { k: 'dodont', do: [
        'Record nerves and pulses at presentation and before surgery',
        'Lateral divergent wires protect the ulnar nerve',
        'Crossed wires hold the reduction better',
        'Operate on the day of injury'
      ], dont: [
        'No night surgery without a documented reason (BOAST)',
        'No exploration of a pink, warm hand',
        'Do not ignore a new nerve deficit after manipulation: explore'
      ] },
      { k: 'cards', title: 'Red flags', items: [
        { icon: 'TriangleAlert', title: 'Compartment syndrome', text: 'Pain on passive stretch, pallor, paraesthesia, pulselessness (ICMR).', tone: 'danger' },
        { icon: 'Hand', title: 'Passive finger extension', text: 'Pain on passive finger extension suggests ischaemia.', tone: 'danger' },
        { icon: 'Zap', title: 'Ulnar nerve', text: 'Injury from a medial pin.', tone: 'warn' },
        { icon: 'Search', title: 'Anterior humeral line', text: 'On the lateral view it should pass through the middle of the capitellum.', tone: 'info' }
      ] }
    ]
  },

  'shoulder-dislocation': {
    tagline: 'Check the nerve and pulse, reduce early and slowly, re-check. Never miss a posterior dislocation.',
    from: 'Key points and Quick card (McRae 4e ch. 8, Apley 10e ch. 24, Baden 2023 meta-analysis; no formal guideline opened).',
    blocks: [
      { k: 'stats', items: [
        { v: '~90%', l: 'Are anterior', tone: 'info' },
        { v: '~80%', l: 'Of unsedated first reduction attempts succeed', tone: 'ok' },
        { v: '17–96%', l: 'Recurrence after a traumatic dislocation, highest in the young', tone: 'danger' },
        { v: '3 wk / 1 wk', l: 'Sling under 30 / over 30', tone: 'op' }
      ] },
      { k: 'flow', title: 'From injury to reduction', steps: [
        { q: 'Check the axillary nerve and the pulse first', note: 'Regimental-badge sensation, deltoid. X-ray: AP plus axillary or scapular-Y.', branches: [
          { label: 'No humeral neck fracture', text: 'Closed reduction early with analgesia or sedation. Slow, controlled movement; no great force.', tone: 'ok' },
          { label: 'Neck fracture, irreducible, or neurovascular compromise', text: 'Orthopaedic referral.', tone: 'danger' }
        ] }
      ] },
      { k: 'sequence', title: 'After reduction', items: ['Repeat X-ray', 'Pulses and nerves', 'Deltoid contraction', 'Sling', 'Orthopaedic follow-up'] },
      { k: 'cards', title: 'Do not miss', items: [
        { icon: 'AlertTriangle', title: 'Posterior dislocation', text: 'Arm locked in internal rotation, cannot externally rotate, light-bulb head on the AP. Missed in up to two-thirds at first.', more: 'Do not rely on a single AP view. Get an axillary view, or CT if unsure.', tone: 'danger' },
        { icon: 'Siren', title: 'Luxatio erecta', text: 'Arm up in abduction. Usually has a neurovascular problem.', tone: 'danger' },
        { icon: 'Activity', title: 'Rotator cuff tear', text: 'In 40% of patients over 40 and 60% over 60 (McRae).', tone: 'warn' },
        { icon: 'Dumbbell', title: 'Young, contact sports', text: 'High recurrence. Discuss stabilisation after the first or second dislocation.', tone: 'warn' }
      ] }
    ]
  },

  'tibial-shaft-fracture': {
    tagline: 'The soft tissues decide the outcome. Cast if low-energy and aligned, nail if not, and watch for compartment syndrome.',
    from: 'Key points and Quick card (Apley 10e ch. 31).',
    blocks: [
      { k: 'stats', items: [
        { v: '> 95%', l: 'Union of diaphyseal fractures with a reamed locked nail', tone: 'ok' },
        { v: '2 weeks', l: 'X-ray in the cast', tone: 'info' },
        { v: '4–6 wks', l: 'Below-knee or Sarmiento cast', tone: 'info' },
        { v: '> 12 wks', l: 'Union rarely sooner in adults', tone: 'warn' }
      ] },
      { k: 'flow', title: 'Which treatment?', steps: [
        { q: 'Grade the soft tissues', note: 'Tscherne for closed, Gustilo for open. X-ray the whole tibia and fibula with knee and ankle.', branches: [
          { label: 'Low-energy, minimally displaced', text: 'Long-leg cast, knee slightly flexed, ankle at 90°. Accept incomplete apposition, but not rotation or angulation.', tone: 'ok' },
          { label: 'Unstable, comminuted, segmental or high energy', text: 'Early reamed locked nail. Plate or external fixator for metaphyseal fractures.', tone: 'op' },
          { label: 'Open', text: 'Antibiotics, debridement, stabilisation and early cover with plastic surgeons. Nail acceptable for Gustilo I, II and IIIA if cover is achieved at debridement. Temporary fixation if not.', tone: 'danger' }
        ] }
      ] },
      { k: 'cards', title: 'Red flags', items: [
        { icon: 'TriangleAlert', title: 'Compartment syndrome', text: 'Open or closed. Swelling continues for days. Two-incision, four-compartment fasciotomy.', tone: 'danger' },
        { icon: 'Activity', title: 'Proximal half', text: 'Popliteal artery injury needs emergency exploration.', tone: 'danger' },
        { icon: 'Search', title: 'Skin', text: 'Look for bruising, severe swelling, tented or crushed skin and wounds. Note deformity before splinting.', tone: 'warn' }
      ] },
      { k: 'chips', title: 'Remember', items: ['Most often fractured and most often open long bone', 'Open: antibiotics until closure or 72 hours at most', 'Check pulses, sensation, toe movement'], tone: 'info' }
    ]
  }
};
