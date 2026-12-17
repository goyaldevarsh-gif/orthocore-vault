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
  }
};
