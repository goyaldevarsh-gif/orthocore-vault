import { CAMPBELL_HIP_FIG as HIP } from '../courtesy';
import { cards, dodont, facts, how, ifthen, link, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const followupSurveillance = pack({
  id: 'followup-surveillance-guide', title: 'Follow-up: Catch It Before It Hurts', place: 'complications', updated: '2026-12-23',
  summary: 'When to call the patient, what to ask, how to read the new film against the old one, and who needs a watch for life',
  aliases: ['SAFE pathway', 'how often X-ray after TKR', 'how often X-ray after THR', 'follow-up interval arthroplasty', 'ODEP rating', 'follow up', 'surveillance', 'follow up TKR', 'follow up THR', 'serial radiographs', 'osteolysis', 'SAFE study', 'ODEP', 'dental antibiotics', 'dentist', 'metal ions', 'cobalt chromium', '7 ppb', 'metal on metal follow up', 'return to clinic', 'red flags after joint replacement'],
  badges: ['UK SAFE 2023', 'NICE NG157', 'MHRA 2017', 'AAOS 2024', 'Campbell', 'Scott'],
  basis: 'UK SAFE recommendations (2023) · NICE NG157 (2020) · MHRA MDA/2017/018 · AAOS dental CPG (2024) · Campbell (2021) ch. 3 · Scott TKA (3rd ed.)',
  tagline: 'A hole in the bone does not hurt. The film sees it first, but only if you compare.',
  stats: [
    ['6 weeks', 'first real check', 'ok', 'Wound healed, walking, bending. Problems found now are still easy to treat.'],
    ['Year 1', 'the film to keep', 'info', 'The implant has settled. Every later film is compared with this one.'],
    ['Year 10', 'exam and film for everybody', 'op', 'UK SAFE 2023. Wear and bone holes become common in the second decade.'],
    ['Every year', 'large metal-on-metal hips', 'danger', 'MHRA 2017. Metal debris destroys muscle silently.']
  ],
  look: ['New pain, new limp, new noise', 'Any line that is new or wider', 'Implant moved since the last film?'],
  act: [
    ['Put the first film beside the new one.', 'One film shows a line. Two films show whether it grows. Only growth means loose.'],
    ['Give the patient an open door.', 'Most failures show themselves between visits. Quick access finds more than a fixed date.']
  ],
  flags: [
    ['Hot, painful joint: no antibiotic before the needle.', 'A few tablets hide the germ and spoil the culture.'],
    ['Good knee for years, now start-up pain.', 'Something has changed: loosening, wear or late infection.']
  ],
  numbers: ['Cobalt or chromium at or above 7 ppb: look closer and scan (MHRA).', 'Dentist: no routine antibiotic (AAOS 2024, limited evidence).'],
  key: [
    ['No pain does not mean no problem.', 'Osteolysis is silent. When it hurts, the bone is often gone and the revision is bigger.'],
    ['Not everybody needs every visit.', 'A proven implant in a simple case can skip years 1 to 10, if the patient can come back fast.'],
    ['Same view, same leg position every time.', 'A turned leg can create or hide a line.'],
    ['Ask about the other joints and the spine.', 'The new pain may come from there.']
  ],
  glance: [
    sequence('Visits', '2 weeks: wound', '6 weeks: function', '3 months: progress', '1 year: base film', 'Later: by risk', '10 years: all'),
    cards('How close a watch?', ['CheckCircle2', 'Simple case, proven implant', 'Open door, 10 years', 'ok'], ['Clock', 'Complex, revision, other implant', 'Planned visits', 'warn'], ['Siren', 'Metal on metal', 'Yearly', 'danger']),
    dodont(['Compare with the first film', 'Write the zone and the width of a line'], ['Tell a patient “no pain, no need to come” for life', 'Give antibiotics for a red knee on the phone'])
  ],
  mistakes: [
    ['Only the last film is checked', 'A slow change is missed.', 'First film, last film, new film, side by side.'],
    ['New pain after 8 good years is called “age”', 'Loosening or infection grows.', 'CRP, film, examination.'],
    ['Thin line in one zone called loose', 'Fear and a needless scan.', 'Thin, short and unchanged: watch.']
  ],
  from: 'UK SAFE 2023 (Bone Jt Open); NICE NG157 rec. 1.11.1; MHRA MDA/2017/018; AAOS dental CPG 2024; Campbell ch. 3, p. 323; Scott, chapter on postoperative care.',
  refs: ['safe-2023', 'nice-ng157', 'mhra-mom-2017', 'aaos-dental-2024', 'campbell-2021-ch3', 'campbell-2021-ch7', 'insall-6e-ch169'],
  verify: [
    'Sources disagree on the interval. Campbell: 6 weeks, 3 months, 1 year, then films every 2 years. Scott: year 1, 3, 5, 7, 10, 12 and 15. UK SAFE: no routine visit from 1 to 10 years for simple cases with an ODEP 10A* implant. NICE found no evidence to choose.',
    'SAFE needs fast access to a clinic. Where that is not certain, the older plan with visits is safer. This is our opinion, and the unit should decide.',
    'ODEP is a UK rating. Check how your implant is rated.',
    'MHRA table was read through a web tool with a broken layout. Check the original before you use the exact intervals.',
    'The AAOS chart also gives waiting times for dental work before and after surgery. We quote the press summary, not the full chart.'
  ],
  parts: [
    { id: 'when', title: 'When to see whom', refs: ['safe-2023', 'campbell-2021-ch3', 'nice-ng157'], blocks: [
      p('The first year is about recovery. After that it is about the implant. The risk decides how often you look.'),
      table('Three plans, side by side', ['Year', 'Campbell (hip)', 'Scott (knee)', 'UK SAFE'], [
        ['First year', '6 weeks, 3 months, 1 year', 'Written report at 3 months, visit at 1 year', '6 weeks'],
        ['1 to 10', 'Film every 2 years', '3, 5, 7 years', 'None, if simple case and 10A* implant'],
        ['10', 'Film', '10 years', 'Examination and film'],
        ['After', 'Every 2 years', '12, 15 years', 'By what you find']
      ], 'Campbell ch. 3, p. 323; Scott TKA manual; Kingsbury et al. 2023.'),
      rec('UK SAFE', 'Routine visits between 1 and 10 years can safely stop for simple cases with ODEP 10A* implants, if quick orthopaedic review is available.', 'safe-2023', 'Consensus'),
      rec('NICE', 'Refer from primary care if there is new or worse pain, limp or loss of function linked to the joint.', 'nice-ng157', 'Standard'),
      ifthen('Who is not “simple”?', [
        ['Revision or complex primary', 'Planned visits'],
        ['Implant without long proof', 'Planned visits'],
        ['Metal on metal', 'Own programme'],
        ['Known hole or line', 'Yearly, or as you decide'],
        ['Dementia, neuropathy, far from hospital', 'Call them. They may not call you']
      ], 'First three: UK SAFE 2023. The last two are our practical advice.')
    ] },
    { id: 'visit', title: 'A five-minute visit', refs: ['campbell-2021-ch7', 'campbell-2021-ch3'], blocks: [
      how(
        ['Ask', 'Pain: where, when, first steps, night? Stairs? Any fall?', 'Pain with first steps points to a loose part. Night pain points to infection.'],
        ['Watch', 'Walk, stand on one leg, get up from a chair.', 'Weak abductors and quadriceps show here.'],
        ['Look', 'Scar, swelling, warmth, sinus.', 'A small wet spot on an old scar is a sinus until proven otherwise.'],
        ['Move', 'Knee: bend, lag, looseness in straight and in bend. Hip: rotation, length.', 'A knee can be firm when straight and loose when bent.'],
        ['Score', 'The same score each time.', 'A falling score is an early alarm.'],
        ['Film', 'Same views as before.', 'Then the next page.']
      ),
      link('/checklists/knee-followup', 'TKR follow-up checklist'), link('/checklists/hip-followup', 'THR follow-up checklist'), link('/tools/oxford-score', 'Oxford score'), link('/tools/harris-hip', 'Harris hip score')
    ] },
    { id: 'film', title: 'Old film, new film', refs: ['campbell-2021-ch3', 'insall-6e-ch169'], blocks: [
      p('Go around each part and say three words: line, move, hole. Then look at the plastic.'),
      table('Calm or alarm?', ['See', 'Calm', 'Alarm'], [
        ['Line', 'Thin, one zone, same as before', 'New, wider, all around'],
        ['Stem', 'Small early sinking, then still', 'Still sinking after the first year'],
        ['Head in cup', 'In the middle', 'Off centre: plastic is worn'],
        ['Bone', 'Dense spots at the coating', 'Holes'],
        ['Knee space', 'Same height', 'One side lower']
      ], 'Summary of our implant failure pages: Campbell ch. 3; Insall & Scott ch. 169.'),
      quickFig('camp-hip-3-142-femur-lysis', 'Holes around a stem. The patient may feel nothing.', HIP('3.142', '284')),
      link('/classifications/gruen', 'Gruen zones'), link('/classifications/delee-charnley', 'Cup zones'), link('/topic/hip-implant-failure-guide', 'Hip failure'), link('/topic/knee-implant-failure-guide', 'Knee failure'),
      link('/topic/thr-postop-xray-guide', 'Loose cup and stem on the film', 'Zones and signs'),
    ] },
    { id: 'metal', title: 'Metal-on-metal hips', refs: ['mhra-mom-2017'], blocks: [
      p('Rarely used now, but many patients still have them. A large metal head on a stem is the most worrying type.'),
      table('MHRA 2017, short form', ['Who', 'How often', 'Test'], [
        ['Stem with head 36 mm or more', 'Every year', 'Score, metal level, film. Scan if worse'],
        ['Resurfacing: women, small heads (48 mm or less), or the recalled type', 'Every year', 'Score, metal level, scan'],
        ['Resurfacing: men, head over 48 mm, no pain', 'Every year for 5, every 2 to 10, then every 3', 'Score, metal level, film'],
        ['Stem with small head, no pain', 'Year 1, 7, then every 3', 'Score, metal level, film']
      ], 'MHRA MDA/2017/018, Table 1, shortened.'),
      facts(['7 ppb is a warning, not a verdict.', 'It means: come more often and do MRI with metal reduction, or ultrasound.'], ['A rise matters more than one number.', 'It shows that wear is going on now.']),
      warn('Do not wait for pain. A scan can show muscle damage in a patient who walks well.'),
      link('/topic/thr-bearings-guide', 'Bearings')
    ] },
    { id: 'life', title: 'Questions for life', refs: ['aaos-dental-2024', 'campbell-2021-ch3'], blocks: [
      table('What patients ask', ['Question', 'Answer'], [
        ['Boil, infected nail, burning urine?', 'Treat now. Germs travel by blood'],
        ['Fever and a painful joint?', 'Come today. No tablets first'],
        ['Airport?', 'Say it before the gate. The metal may ring'],
        ['How long will it last?', 'See outcomes page. Most outlive 15 years']
      ], 'Infection advice: Campbell ch. 3. Airport: general advice.'),
      link('/topic/arthroplasty-antibiotics-guide', 'Dentist and antibiotics'),
      link('/topic/outcomes-registries-guide', 'How long do they last?'), link('/topic/arthroplasty-rehab-guide', 'Activity and sport'), link('/topic/pji-diagnosis-guide', 'Is it infected?'),
      pearl('Give every patient one card: implant names, date, side, and your number. In ten years it saves somebody a whole evening.'),
      remember(['LINE, MOVE, HOLE', 'And always the first film next to the new one.'])
    ] }
  ]
});
