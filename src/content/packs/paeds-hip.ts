import { APLEY_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, sequence, table, warn } from './kit';

/** Staying Out of Trouble in Pediatric Orthopaedics 2e: chapter and figure number as printed in the book. */
const S = (ch: number, f: string) => `Courtesy: Skaggs DL, Flynn JM, Kocher MS, Noonan KJ, Vitale MG (eds). Staying Out of Trouble in Pediatric Orthopaedics, 2nd ed. (Wolters Kluwer, 2021), Figure ${ch}-${f}.`;
/** Apley and Solomon 10e: printed page = file page minus 25. */
const A = (f: string, pg: string) => APLEY_FIG(f, pg);

/* ------------------------------------------------------------------ SCFE */
export const paedsScfe = pack({
  id: 'paeds-scfe-guide', title: 'SCFE: Slipped Capital Femoral Epiphysis, Recognise, Classify, Pin', place: 'paedsHipGrowth', updated: '2026-12-31',
  summary: 'The adolescent hip that slips: how to spot it when the child complains of knee pain, stable against unstable, the lines on the film, how to place the screw, the unstable slip, the other hip and what to do when pain stays after fixation. With pictures',
  aliases: ['SCFE', 'SUFE', 'slipped upper femoral epiphysis', 'slipped capital femoral epiphysis', 'slipped epiphysis', 'slip hip', 'adolescent hip pain', 'knee pain in an obese teenager', 'Klein line', 'Trethowan sign', 'Southwick angle', 'Loder classification', 'stable slip', 'unstable slip', 'Drehmann sign', 'in situ pinning', 'pinning in situ', 'prophylactic pinning', 'contralateral slip', 'Dunn procedure', 'modified Dunn', 'Parsch', 'surgical hip dislocation', 'Ganz', 'Leadbetter', 'approach withdrawal', 'screw in joint', 'chondrolysis', 'AVN after SCFE', 'avascular necrosis slip', 'Steel sign', 'Capener sign', 'Kramer osteotomy', 'Southwick osteotomy', 'SCFE kya hai', 'teenager limp', 'hip se ghutne ka dard'],
  badges: ['Staying Out of Trouble 2e ch. 25', 'Apley 10e ch. 19'],
  basis: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 25 (Flynn, Sankar) · Apley and Solomon 10e ch. 19, pp. 541 to 546',
  tagline: 'An adolescent with groin, thigh or knee pain has a slipped epiphysis until the hip films say otherwise. Stable slip: admit and pin. Unstable slip: urgent, gentle, and warn about AVN.',
  stats: [
    ['1 in 10 000', 'How common SCFE is; it is the commonest adolescent hip disorder', 'info', 'Staying Out of Trouble ch. 25 and Apley ch. 19 both give 1 in 10 000.'],
    ['47% against 10%', 'AVN in unstable slips against stable slips (Apley)', 'warn', 'Apley ch. 19, Loder classification: unstable 47%, stable about 10%.'],
    ['7 mm or more', 'Width of the screw, set in the centre of the head on every view', 'op', 'Staying Out of Trouble ch. 25.']
  ],
  look: [
    ['Adolescent with groin, thigh or knee pain, or only a limp: examine the hip. The foot turns out and the hip swings into external rotation as you flex it (Drehmann sign).', 'Staying Out of Trouble ch. 25 and Apley ch. 19. Knee pain alone can be a slip.'],
    ['AP and frog lateral of both hips. Look for a wider physis, a break in Klein line, a lower epiphysis.', 'Staying Out of Trouble ch. 25.'],
    ['Can the child bear weight, even on crutches? Yes: stable. No, or pain on gentle log-rolling: unstable.', 'Loder classification, Apley ch. 19; Staying Out of Trouble ch. 25.']
  ],
  act: [
    ['Stable slip: admit and fix in situ the same stay with one full-threaded screw. Do not send the child home to wait.', 'Staying Out of Trouble ch. 25: mild slips have progressed over a weekend.'],
    ['Unstable slip: urgent. Unforced reduction, decompress the haematoma, stable fixation, a second screw. Tell the family about AVN at once.', 'Staying Out of Trouble ch. 25.'],
    ['Open triradiate cartilage, or an endocrine or renal cause: fix the other hip too.', 'Staying Out of Trouble ch. 25.']
  ],
  flags: [
    ['Age 10 or 11 and under (or under the 50th weight percentile): look for an endocrine or renal cause.', 'Staying Out of Trouble ch. 25 (11 or younger); Apley ch. 19 (under 10).'],
    ['Hip pain that lasts more than 2 weeks after fixation: CT for a screw in the joint.', 'Staying Out of Trouble ch. 25.']
  ],
  numbers: ['Screw 7 mm or wider, 5 mm short of the subchondral bone, 4 to 5 threads across the physis', 'Southwick difference: under 30° mild, 30 to 50° moderate, over 50° severe'],
  key: [
    ['Delay in diagnosis is the greatest source of trouble. A teenager with knee pain needs the hip examined and a hip film.', 'Staying Out of Trouble ch. 25: the obturator nerve refers hip pain to the knee.'],
    ['Stable or unstable is the question that matters, because it decides urgency and the risk of AVN.', 'Apley ch. 19: AVN about 47% in unstable slips against about 10% in stable.'],
    ['Pin in situ; do not force a reduction. A forced closed reduction raises the AVN risk.', 'Apley ch. 19: closed reduction manoeuvres are largely historical.']
  ],
  glance: [
    cards('Stable or unstable', ['Footprints', 'Stable', 'Can bear weight, with or without crutches. Admit and pin in situ.', 'op'], ['Siren', 'Unstable', 'Cannot bear weight. Urgent, unforced reduction, two screws, AVN talk.', 'warn'], ['Search', 'Pre-slip or doubtful', 'Good films normal but pain: MRI shows oedema each side of the physis.', 'info']),
    sequence('Teenager with hip, thigh or knee pain, in order', 'Examine the hip, not only the knee', 'AP and frog lateral of both hips', 'Stable or unstable?', 'Pin or reduce and pin; check the screw with the approach and withdrawal view', 'Decide on the other hip; watch for pain at 2 weeks'),
    dodont(['Ask about the hip when a teenager has knee pain', 'Use a full-threaded screw so it can be removed later', 'Use a radiolucent table for a good lateral in an obese teenager'], ['Send a stable slip home for elective fixation', 'Start low on the thigh as for an adult hip fracture', 'Leave the screw tip in the joint'])
  ],
  mistakes: [
    ['Treating knee pain in a teenager and not examining the hip', 'The obturator nerve carries hip pain to the knee. One book shows a boy taken to knee arthroscopy for a slip.', 'Examine the hip, ask for hip films (Staying Out of Trouble ch. 25, Fig. 25-3).'],
    ['Sending a stable slip home to come back for elective pinning', 'A mild slip can progress over a weekend, and a stable slip can become unstable.', 'Admit and fix at the time of diagnosis (Staying Out of Trouble ch. 25).'],
    ['Using the adult hip fracture technique with a low entry point', 'The screw is not at right angles to the physis, and the low hole becomes a stress-raiser: subtrochanteric fracture.', 'Enter higher and aim for the centre of the head, at right angles to the physis (Staying Out of Trouble ch. 25, Fig. 25-6).']
  ],
  from: 'Flynn JM, Sankar WN, Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 25; Apley and Solomon 10e ch. 19, pp. 541 to 546.',
  parts: [
    { id: 'spot', title: 'Spot it: who gets it and how it looks', refs: ['sootp-ch25', 'apley10-ch19'], blocks: [
      quickFig('paeds-scfe-delay-knee-hip', 'A 9-year-old girl with 4 months of left hip and knee pain. The doctor ordered knee and hip films but trusted the report of “normal”. Two months later both hips were slipped.', S(25, '2')),
      facts(
        ['About 80% of slips come in the growth spurt, around 12 years in girls and 13.5 in boys. The average age at diagnosis is 12.', 'Staying Out of Trouble ch. 25 and Apley ch. 19.'],
        ['Said to be more common in obese African American boys, on the left, and in late summer and early autumn in northern countries (Staying Out of Trouble). Apley adds black, Hispanic and Pacific Island children.', 'Staying Out of Trouble ch. 25; Apley ch. 19.'],
        ['Pain is in the groin, thigh or knee, often for a long time. Some children have only a painless limp.', 'Staying Out of Trouble ch. 25.'],
        ['On the couch the hip turns out and abducts as you flex it (Drehmann sign). The leg looks short and out-turned. The gait is antalgic or a Trendelenburg lurch with the foot out-turned.', 'Apley ch. 19 and Staying Out of Trouble ch. 25.'],
        ['About 25% are on both sides at presentation (Staying Out of Trouble). Some experts think 60% to 80% become bilateral, many silent. In renal failure 95% are bilateral.', 'Staying Out of Trouble ch. 25.']
      ),
      fig('paeds-scfe-knee-pain-obturator', 'Why the slip hides behind knee pain: the obturator nerve carries the hip irritation to the medial thigh and knee.', S(25, '3')),
      fig('paeds-scfe-leg-external-rotation', 'A stable left slip: the left leg lies out-turned and a little short.', A('19.13', '542'))
    ], more: [
      table('Think of another cause when', ['Picture', 'Think of', 'What to do'], [
        ['Age 11 or younger, or 10 or younger (Apley)', 'Renal osteodystrophy, hypothyroidism, panhypopituitarism, hypogonadism', 'Endocrine tests: TSH, urea and creatinine to start (Apley). Fix the other hip, as the risk of a second slip is higher.'],
        ['Slip after age 16, or small body weight below the 50th percentile', 'Endocrine disease or excess growth hormone', 'Same work-up (Apley ch. 19).'],
        ['Slip in Down syndrome', 'Much higher AVN rate; look for hypothyroidism', 'Warn the parents about AVN (Staying Out of Trouble ch. 25).']
      ], 'Source: Staying Out of Trouble ch. 25; Apley ch. 19.')
    ] },
    { id: 'films', title: 'The films and the lines', refs: ['sootp-ch25', 'apley10-ch19'], blocks: [
      facts(
        ['Always an AP and a frog lateral of both hips. Some find a true lateral more sensitive, but it is hard to get in a very obese child with a painful hip.', 'Staying Out of Trouble ch. 25; Apley ch. 19 (lateral more sensitive for early slip).'],
        ['Early signs: the physis looks wider or irregular, the head-neck curve is lost, the epiphysis is lower than on the other side (loss of epiphyseal height).', 'Staying Out of Trouble ch. 25 and Apley ch. 19.'],
        ['Klein line: a line along the top of the neck on the AP film should clip the epiphysis. If it does not (Trethowan sign), or the epiphysis lateral to the line is more than 2 mm narrower than on the other side, suspect a slip. The line is not very sensitive and can miss a pre-slip.', 'Apley ch. 19; Staying Out of Trouble Fig. 25-4.'],
        ['MRI is rarely needed. Use it when suspicion is high and good films are normal: it shows oedema on both sides of the physis, a slightly wider physis and an effusion.', 'Staying Out of Trouble ch. 25 and Apley ch. 19.']
      ),
      fig('paeds-scfe-klein', 'Klein line on the AP film: the line along the top of the neck meets less of the epiphysis on the slipped (left) side.', S(25, '4')),
      fig('paeds-scfe-mri-early', 'A right early slip on MRI: slight widening of the physis and oedema on both sides of it.', S(25, '5')),
      fig('paeds-scfe-southwick-angle', 'Southwick angle on the frog lateral: a line at right angles to the physis against a line along the shaft. Compare with the other hip (12° is the normal value if both hips are slipped).', A('19.15', '543')),
      table('How bad is the slip', ['Measure', 'Mild', 'Moderate', 'Severe'], [
        ['Southwick angle, difference between the two hips', 'Under 30°', '30° to 50°', 'Over 50°'],
        ['Lateral slip grade: epiphysis off the metaphysis', 'Grade I: under 33%', 'Grade II: 33% to 50%', 'Grade III: over 50%']
      ], 'Source: Apley ch. 19, p. 543. Grading can be done on the AP or the frog lateral.'),
      link('/topic/rad-sufe-guide', 'How to draw the lines and use the checker', 'Klein line, Southwick angle, neck-shaft angle'),
      link('/topic/trauma-paeds-hip-guide', 'The same slip in the trauma pages', 'Short version with the McRae figures')
    ] },
    { id: 'stable', title: 'Stable or unstable, and what it means', refs: ['apley10-ch19', 'sootp-ch25'], blocks: [
      table('Two ways to classify a slip', ['System', 'Groups', 'Use it?'], [
        ['Loder (clinical)', 'Stable: the child can bear weight, even with crutches. Unstable: cannot bear weight at all.', 'Yes. The most useful for prognosis: AVN about 47% in unstable, about 10% in stable (Apley).'],
        ['Old timing system', 'Acute (under 3 weeks), chronic (over 3 weeks), acute on chronic', 'Low value for prognosis (Apley). Many call it history, not a class.']
      ], 'Source: Apley ch. 19, p. 543.'),
      facts(
        ['An unstable slip looks like a hip fracture: the child cannot walk and gentle log-rolling hurts.', 'Staying Out of Trouble ch. 25; Apley ch. 19.'],
        ['Only 5% to 10% of slips are unstable, but they cause at least 5% to 10% of the trouble.', 'Staying Out of Trouble ch. 25.'],
        ['The danger window for AVN after an unstable slip is thought to be 1 to 7 days after it occurs. Timing cannot yet be set in stone. Most children arrive more than 24 hours after the slip, so do not keep a child in bed for days to “get through” the window.', 'Staying Out of Trouble ch. 25: not enough evidence either way.'],
        ['Spontaneous reduction on the table, even while positioning, is described in up to 90% of unstable slips and as few as 8% of stable slips.', 'Apley ch. 19, p. 543.']
      )
    ] },
    { id: 'pin', title: 'Pin it in situ: steps and traps', refs: ['sootp-ch25', 'apley10-ch19'], blocks: [
      how(
        ['Table and imaging', 'Get clear AP and lateral views of the whole head before you start. A radiolucent table makes the lateral easier in an obese teenager, but it is easier to bend the pin as you frog the hip.', 'Staying Out of Trouble ch. 25.'],
        ['Hold the pin straight in the frog view', 'Push the skin down with a cannulated depth gauge while the hip is moved, so the guidewire does not bend.', 'Staying Out of Trouble ch. 25 (Sankar).'],
        ['Entry point', 'Enter on the front of the neck high enough for the screw to meet the physis at a right angle, but do not copy the very low start used for an adult hip fracture. Do not start medial to the intertrochanteric region, or the screw head can hit the acetabulum. A start a little more distal and lateral, even if less perpendicular, is better than a screw head that damages the joint.', 'Staying Out of Trouble ch. 25 and Figs. 25-6 and 25-7 (Sankar).'],
        ['Aim', 'Centre of the head on both views, at right angles to the physis. If you must miss, miss inferior to centre. Never put it in the posterosuperior head, where the blood supply enters.', 'Staying Out of Trouble ch. 25.'],
        ['Screw', 'A full-threaded screw, 7 mm or wider, so it can be taken out later. Four to five threads across the physis into the epiphysis, ending about 5 mm from the subchondral bone. In very hard bone, tap across the physis.', 'Staying Out of Trouble ch. 25; Apley ch. 19 (at least 5 threads).'],
        ['Check it', 'Use live fluoroscopy and move the hip through all positions. Find the point where the screw tip comes closest to the joint surface and then moves away. That is its true position. A screw that looks perfect on AP and semilateral can have threads out in the joint.', 'Staying Out of Trouble ch. 25: approach and withdrawal technique.']
      ),
      fig('paeds-scfe-approach-withdrawal', 'The check that matters: A and B look perfect on AP and semilateral views, but C shows the threads out in the joint. Find this in theatre, not months later.', S(25, '9')),
      fig('paeds-scfe-low-start-fracture', 'What a low start does: two screws from a low subtrochanteric entry, not at right angles to the physis. A stress-raiser led to a subtrochanteric fracture.', S(25, '6')),
      fig('paeds-scfe-in-situ-pinning', 'Left slip pinned in situ and the right hip pinned as a precaution, frog lateral films.', A('19.16', '544')),
      warn('Do not pull the hip into a forced reduction to line up the screw. Forced closed reduction is a known cause of AVN (Apley ch. 19).')
    ], more: [
      facts(
        ['Young children with a lot of growth left can have a sliding screw that holds the slip and lets the physis keep growing.', 'Apley ch. 19, Fig. 19.17.'],
        ['After pinning: partial weight bearing, and most teenagers stop crutches by about 2 weeks. The screw never needs to be taken out in most children. Say so in the first discussion.', 'Staying Out of Trouble ch. 25.'],
        ['Renal osteodystrophy: use custom-machined pins that stop the slip yet let the physis keep growing, with medical treatment.', 'Staying Out of Trouble ch. 25.']
      )
    ] },
    { id: 'unstable', title: 'The unstable slip', refs: ['sootp-ch25', 'apley10-ch19'], blocks: [
      facts(
        ['Goals: gentle unforced reduction, empty the haematoma out of the capsule, hold it with stable fixation. A second screw is wise.', 'Staying Out of Trouble ch. 25.'],
        ['Methods that give reported good results: the inadvertent reduction on the table with capsulotomy, the Parsch mini-open reduction, anterolateral open reduction, and the modified Dunn procedure by surgical dislocation. Use the one you do best.', 'Staying Out of Trouble ch. 25 (Sankar); Apley ch. 19.'],
        ['The modified Dunn procedure is done by Ganz surgical hip dislocation. It lets you see the head bleed after reduction, and may lower the risk of AVN and of impingement.', 'Apley ch. 19, p. 544.'],
        ['Check perfusion if you can: a pressure probe down the cannulated screw should show a pulse that keeps time with the heart rate. How to handle an unperfused head is not settled.', 'Staying Out of Trouble ch. 25, Fig. 25-11.'],
        ['Counsel the family on day one about the high risk of AVN, and follow the child closely.', 'Staying Out of Trouble ch. 25.']
      ),
      fig('paeds-scfe-unstable-icp', 'An unstable slip: gentle reduction (Leadbetter), two screws on the slipped side, a precautionary screw on the other, and a probe down the screw to check that the head is perfused.', S(25, '11')),
      fig('paeds-scfe-ganz-dislocation', 'Surgical hip dislocation (Ganz) lets you watch the blood supply of the head after reduction.', A('19.19', '545')),
      fig('paeds-scfe-dunn-osteotomy', 'Severe slip before and after a Dunn osteotomy with fixation.', A('19.20', '545')),
      fig('paeds-scfe-valgus-safe-zone', 'A valgus slip is a trap: the correct screw path may run close to the neurovascular bundle. Keep the entry just lateral to a line from the anterior superior iliac spine to the centre of the patella, and run the track steeply from below upward.', S(25, '12'))
    ], more: [
      table('Operations for a slip that cannot be pinned in place', ['Operation', 'Where', 'Note'], [
        ['Dunn (subcapital) or modified Dunn', 'At the site of the deformity, at the neck-head junction', 'Greatest correction; the most common problem is AVN of the head (Apley ch. 19).'],
        ['Kramer (basicervical)', 'Base of the neck', 'Lower AVN risk than Dunn and good for a child with a Trendelenburg gait. Corrects only 35° to 55°, and carries more risk of leg-length difference than Dunn.'],
        ['Southwick (intertrochanteric)', 'At the level of the lesser trochanter, outside the joint capsule', 'Gives flexion, valgus and internal rotation for deformity left after remodelling. Low AVN risk. The further from the physis, the less correction (Staying Out of Trouble), and the odd proximal femur can trouble a later hip surgeon.']
      ], 'Source: Apley ch. 19, pp. 544 to 546; Staying Out of Trouble ch. 25.')
    ] },
    { id: 'other', title: 'The other hip', refs: ['sootp-ch25', 'apley10-ch19'], blocks: [
      table('Pin the hip that is not yet slipped?', ['Child', 'What to do', 'Why'], [
        ['Open triradiate cartilage, or an endocrine or renal cause (hypothyroid, renal osteodystrophy)', 'Offer to pin the other hip at the first operation', 'Chance of a second slip may pass 30%.'],
        ['Younger than 10, obese with late presentation (Apley)', 'Prophylactic fixation is increasingly accepted', 'High risk of a second slip.'],
        ['Usual teenager, triradiate closed, reliable follow-up', 'Watching is usually preferred', 'Closed triradiate cartilage carries a 4% chance of slipping on the other side (Staying Out of Trouble ch. 3). A screw can itself cause a problem.'],
        ['A grey case', 'Talk through both options with the family and let them choose', 'Shared decision (Staying Out of Trouble ch. 25).']
      ], 'Source: Staying Out of Trouble ch. 25 and ch. 3; Apley ch. 19, p. 544. 15% to 35% of unilateral slips become bilateral within 18 months (Apley).')
    ] },
    { id: 'after', title: 'After the pin: when pain stays or the hip stiffens', refs: ['sootp-ch25'], blocks: [
      facts(
        ['Pain should fade fast. Hip pain more than 2 weeks after the operation is a red flag.', 'Staying Out of Trouble ch. 25.'],
        ['Causes to think of: a physis still moving because fixation is poor, a pin in the joint, infection, AVN.', 'Staying Out of Trouble ch. 25, list with Fig. 25-10.'],
        ['The test: CT of the hip for a screw through the head. A normal-looking AP can hide it.', 'Staying Out of Trouble ch. 25, Fig. 25-13.']
      ),
      fig('paeds-scfe-screw-in-joint', 'Persistent pain after fixation: the AP views show nothing clear, but the oblique view (C) shows the screw in the joint, with damage to the acetabulum.', S(25, '10')),
      fig('paeds-scfe-ct-screw-joint', 'CT of a boy with pain and stiffness: the screw has gone through the head.', S(25, '13')),
      table('Later problems', ['Problem', 'What the source says'], [
        ['AVN', 'Think of it early after an acute slip. Bone scan with a pinhole view, or MRI with metal subtraction. Keep off the leg until you know. If the physis is closed, remove screws that go into the joint; if open, back them off or reposition. Result is often poor.'],
        ['Chondrolysis', 'Much rarer than before. Many old cases came from screws in the joint. Check with CT that no screw is still in the joint. Treat with physiotherapy and anti-inflammatory drugs.'],
        ['Stiffness', 'Common after severe slips. Watch 18 to 24 months because the neck can remodel. Later osteotomy is possible.'],
        ['Impingement (FAI)', 'Residual head-neck deformity can cause FAI after pinning. Tell the family at the time of pinning.']
      ], 'Source: Staying Out of Trouble ch. 25.')
    ] },
    { id: 'which', title: 'Which one, and when', refs: ['sootp-ch25', 'apley10-ch19'], blocks: [
      ifthen('Which one, and when', [
        ['Teenager, knee or thigh pain, good AP and lateral films normal, suspicion high', 'MRI to look for physeal oedema', 'Staying Out of Trouble ch. 25 and Apley ch. 19.'],
        ['Stable slip', 'Admit and pin in situ with one screw; non-weight-bearing or partial until healed', 'Do not send home for elective surgery (Staying Out of Trouble ch. 25).'],
        ['Unstable slip', 'Urgent add-on; gentle reduction, haematoma release, two screws, AVN talk', 'Staying Out of Trouble ch. 25.'],
        ['Slip too severe for pinning, or FAI after healing', 'Dunn, Kramer or Southwick osteotomy, or FAI surgery later', 'Apley ch. 19.'],
        ['Other hip: open triradiate cartilage, endocrine or renal disease', 'Pin it now', 'Staying Out of Trouble ch. 25.'],
        ['Other hip: typical teenager, closed triradiate cartilage', 'Watch, with reliable follow-up', 'Staying Out of Trouble ch. 25.'],
        ['Pain more than 2 weeks after pinning', 'CT: screw in the joint, loss of fixation, AVN, infection', 'Staying Out of Trouble ch. 25.']
      ], 'Staying Out of Trouble ch. 25; Apley ch. 19. These are the authors’ practice, not a guideline.'),
      link('/topic/opd-child-hip-emergencies-guide', 'The child’s hip at a glance', 'By age: DDH, Perthes, SCFE, septic hip')
    ] }
  ],
  refs: ['sootp-ch25', 'apley10-ch19'],
  verify: [
    'Both books agree on 1 in 10 000, the growth-spurt age and the stable and unstable groups. They differ slightly on the age of an “atypical” slip: Staying Out of Trouble says 11 or younger, Apley says under 10 (or over 16). We show both.',
    'Staying Out of Trouble gives 4 to 5 threads into the epiphysis; Apley says at least 5 threads. The book’s authors both mean “enough thread past the physis, short of the joint”. Use your implant chart.',
    'The 47% and 10% AVN figures are Apley’s. Staying Out of Trouble does not give a percentage.',
    'The two other hip points come from different sources: the 30% figure and “open triradiate cartilage” are from Staying Out of Trouble; the “younger than 10” group is Apley’s.'
  ]
});

/** Essential Orthopedics (Varshney 2016), chapter 33 (Perthes disease): printed page = file page minus 29. */
const E = (ch: number, f: string, pg: string) => `Courtesy: Varshney MK (ed). Essential Orthopedics (Principles and Practice), 2 vols (Jaypee, 2016), chapter ${ch}, Figure ${f}, p. ${pg}.`;

/* ------------------------------------------------------------------ Perthes */
export const paedsPerthes = pack({
  id: 'paeds-perthes-guide', title: 'Perthes Disease: Stages, Herring Groups, Containment, When to Operate', place: 'paedsHipGrowth', updated: '2026-12-31',
  summary: 'The hip of a child aged 4 to 8 with a limp: how to find it early, the four stages, the lateral pillar (Herring) groups, who needs nothing, who needs containment, which operation at which age, the stiff hip and the hinged hip. With pictures',
  aliases: ['Perthes', 'Legg Calve Perthes', 'Legg-Calvé-Perthes', 'LCPD', 'LCP disease', 'avascular necrosis child hip', 'AVN child hip', 'osteochondrosis of the femoral head', 'Waldenstrom stages', 'Catterall', 'Herring classification', 'lateral pillar', 'Salter Thompson', 'Stulberg', 'Gage sign', 'head at risk signs', 'containment', 'hinge abduction', 'hinged abduction', 'Petrie cast', 'varus osteotomy Perthes', 'VDRO', 'shelf arthroplasty', 'Salter osteotomy', 'triple osteotomy', 'Chiari osteotomy', 'Garceau cheilectomy', 'coxa magna', 'child limp groin knee pain', 'Perthes kya hai', 'bachche ke hip ki hadi marna'],
  badges: ['Staying Out of Trouble 2e ch. 25', 'Apley 10e ch. 19', 'Essential Orthopedics ch. 33'],
  basis: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 25 (Flynn, Sankar) · Apley and Solomon 10e ch. 19, pp. 537 to 541 · Varshney, Essential Orthopedics ch. 33',
  tagline: 'Most children with Perthes do well with little treatment. Find the ones who will not: age 8 or more, lateral pillar B, B/C or C, a head slipping out. Protect motion first, contain only a hip that moves and fits.',
  stats: [
    ['4 to 8 years', 'Usual age; boys four to five times more often than girls; both hips in about 10%', 'info', 'Staying Out of Trouble ch. 25 (4:1) and Apley ch. 19 (5:1, 10% bilateral).'],
    ['Over 60%', 'Of children do well without any treatment', 'ok', 'Staying Out of Trouble ch. 25.'],
    ['8 years or more', 'The age at which results are poor and surgery is considered, with lateral pillar B or B/C (Staying Out of Trouble)', 'warn', 'Staying Out of Trouble ch. 25; Apley ch. 19 gives over 6 years for Herring B. The books differ.']
  ],
  look: [
    ['Child aged 4 to 8, limp (may be painless, worse at day’s end), groin, thigh or knee pain. Control the pelvis and compare: less abduction, less internal rotation, early on especially in flexion.', 'Staying Out of Trouble ch. 25; Essential Orthopedics ch. 33.'],
    ['AP and frog lateral at the first visit. The first film can be normal. Ask for it again if the limp stays.', 'Staying Out of Trouble ch. 25.'],
    ['Stage it (Waldenström). Group it (Herring lateral pillar) once the epiphysis fragments. Repeat films; do not label early.', 'Apley ch. 19; Essential Orthopedics ch. 33 (“wait and classify”).']
  ],
  act: [
    ['Explain the disease, what is known and unknown. It is “a marathon, not a sprint”. Aim: a round head and a moving hip.', 'Staying Out of Trouble ch. 25 (Sankar).'],
    ['Under 6 and Herring A or B: observe, protect, keep motion. From 8 years with B, B/C or C and a head that is slipping out: think of containment.', 'Apley ch. 19; Staying Out of Trouble ch. 25.'],
    ['A stiff hip is not a surgical hip. Petrie casts or traction first, to get motion back.', 'Staying Out of Trouble ch. 25; Essential Orthopedics ch. 33.']
  ],
  flags: [
    ['Both hips, same size and shape on each side: think of multiple epiphyseal dysplasia, not Perthes.', 'Staying Out of Trouble ch. 25 (Guru).'],
    ['Head more than 20% outside the acetabulum, or hinge abduction on arthrogram.', 'Essential Orthopedics ch. 33.']
  ],
  numbers: ['Neck-shaft angle after varus osteotomy: keep at 115° or more (Staying Out of Trouble); Essential Orthopedics says not below 105° to 110°', 'Abduction of at least 30° before any containment operation (Essential Orthopedics)'],
  key: [
    ['Most of the trouble is in making the diagnosis, talking to the parents and being selective about surgery.', 'Staying Out of Trouble ch. 25.'],
    ['Do not operate on a stiff hip. Get motion back first.', 'Staying Out of Trouble ch. 25 and Essential Orthopedics ch. 33.'],
    ['Lateral extrusion of the head is the main thing treatment can change.', 'Essential Orthopedics ch. 33.']
  ],
  glance: [
    cards('Perthes at a glance', ['Baby', 'Age', '4 to 8 years; under 6 does best, over 8 does worst.', 'info'], ['Ruler', 'Lateral pillar', 'Herring A, B, B/C, C: the best guide to the outcome.', 'op'], ['Move', 'Motion', 'Keep abduction and rotation. A round head moves in all planes.', 'ok'], ['ShieldAlert', 'Hinge', 'Head levers on the rim: do not contain, restore motion first.', 'warn']),
    sequence('Child with a hip limp, in order', 'Pelvis controlled, compare abduction and rotation', 'AP and frog lateral, repeat in weeks if still limping', 'Waldenström stage, then Herring group at fragmentation', 'Counsel; observe, or regain motion and contain if 8 or more with B, B/C or C', 'Follow to skeletal maturity and grade (Stulberg)'),
    dodont(['Take your time with the family', 'Get an arthrogram before any containment operation', 'Warn about leg shortening and a Trendelenburg limp after a varus osteotomy'], ['Treat every young or mild case', 'Operate on a very stiff hip', 'Cut so much varus that the neck-shaft angle falls too low'])
  ],
  mistakes: [
    ['Calling an early Perthes “transient synovitis” and discharging', 'Perthes can start quietly, and 1.5% of children first called irritable hip turn out to have Perthes (Apley).', 'Film every child with a hip or thigh limp that lasts, AP and frog lateral, and review (Staying Out of Trouble ch. 25).'],
    ['Overtreating the young and the mild', 'More than 60% do well untreated; operating on them brings in complications for no gain.', 'Treat selectively: age 8 or more, Herring B, B/C or C (Staying Out of Trouble ch. 25).'],
    ['Containing a stiff hip', 'An osteotomy cannot work if the head does not sit in the socket. It can leave a stiff, poor hip.', 'Get motion back with casts or traction, check congruity on arthrogram, then decide (Staying Out of Trouble ch. 25; Essential Orthopedics ch. 33).']
  ],
  from: 'Flynn JM, Sankar WN, Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 25; Apley and Solomon 10e ch. 19, pp. 537 to 541; Varshney, Essential Orthopedics ch. 33.',
  parts: [
    { id: 'spot', title: 'Spot it', refs: ['sootp-ch25', 'apley10-ch19', 'varshney-2016'], blocks: [
      quickFig('paeds-perthes-whole-head-course', 'Perthes of the whole head in an 11-year-old, shown over ten months: at first still contained, later subluxed with little motion. The older child with the whole head involved has a poor outlook.', S(25, '1')),
      facts(
        ['Perthes is avascular necrosis of the capital femoral epiphysis in a young child. The course is fairly predictable. Boys outnumber girls about 4 to 1.', 'Staying Out of Trouble ch. 25.'],
        ['The presentation can be very subtle: “a slight limp at the end of the day, he was not complaining of pain”. Pain, when present, can be in the knee only.', 'Staying Out of Trouble ch. 25; Essential Orthopedics ch. 33.'],
        ['Examine with the pelvis controlled. The first sign is a little less abduction and internal rotation, particularly in flexion. Later: flexion contracture, positive Thomas test, adductor spasm, Trendelenburg gait.', 'Staying Out of Trouble ch. 25; Essential Orthopedics ch. 33.'],
        ['Look for hernia and undescended testis, especially in bilateral cases.', 'Essential Orthopedics ch. 33.'],
        ['About 1.5% of children first called “irritable hip” turn out to have Perthes. If the symptoms are not gone in 2 to 3 weeks, look again.', 'Apley ch. 19, p. 538.']
      ),
      table('Things that look like Perthes', ['Condition', 'How to tell'], [
        ['Transient synovitis (irritable hip)', 'Age about 3 years (6 in Apley), 2:1 boys, lasts about 6 days, no bone change on film (Essential Orthopedics Table 2).'],
        ['Septic arthritis, osteomyelitis of the neck', 'Child is ill, fever, high CRP. Aspirate (see the septic hip page).'],
        ['Sickle cell disease, Gaucher disease, mucopolysaccharidosis, juvenile arthritis', 'History, blood tests, other joints (Staying Out of Trouble ch. 25).'],
        ['Multiple epiphyseal dysplasia, spondyloepiphyseal dysplasia, Meyer dysplasia', 'Same changes on both sides, similar in shape, other epiphyses involved (Staying Out of Trouble ch. 25).'],
        ['Chondrolysis', 'Listed as an imitator (Staying Out of Trouble ch. 25).']
      ], 'Source: Staying Out of Trouble ch. 25 (list); Essential Orthopedics ch. 33 (Table 2).'),
      link('/topic/paeds-transient-synovitis-guide', 'Irritable hip and the Kocher criteria'),
      link('/topic/paeds-septic-hip-guide', 'The septic hip')
    ] },
    { id: 'films', title: 'The stages and the film', refs: ['apley10-ch19', 'varshney-2016', 'sootp-ch25'], blocks: [
      table('Waldenström stages', ['Stage', 'When', 'Film'], [
        ['Initial', 'First 3 to 6 months; may be silent', 'Small, dense nucleus; wider medial joint space; sometimes a crescent (subchondral fracture) line'],
        ['Fragmentation', 'About 6 to 12 months (can last a year)', 'Patchy lucent and dense areas; head may collapse; the stage in which to classify'],
        ['Reossification', 'From about 12 months, for up to 18 months (3 to 5 years in Essential Orthopedics)', 'New bone forms, from the edge to the centre'],
        ['Remodelling', 'Until growth ends', 'Trabecular pattern returns; head may stay flat or oval']
      ], 'Source: Apley ch. 19, Fig. 19.9 (timing); Essential Orthopedics ch. 33, Table 1 (reossification lasts longer).'),
      fig('paeds-perthes-waldenstrom-stages', 'The four stages, left to right: initial, fragmentation, reossification, remodelling.', A('19.9', '538')),
      fig('paeds-perthes-subchondral-fracture', 'Frog lateral: a crescent (subchondral fracture) line in the upper outer part of the head. It shows the extent of involvement about 8 months before full fragmentation.', A('19.11', '539')),
      fig('paeds-perthes-radiology-signs', 'What to look for: (a) wide epiphysis, (b) lateral extrusion, (c) broad short neck, (d) low neck-shaft angle, (e) convex growth plate, (f) Gage sign, (g) wide articular cartilage, (i) flat lateral lip of the acetabulum.', E(33, '1A and B', '842')),
      fig('paeds-perthes-gage-sign', 'Gage sign: a V-shaped lucent notch in the lateral epiphysis and the metaphysis next to it.', A('19.10', '539')),
      facts(
        ['Films: an AP pelvis and a lateral of the hip. MRI can show the dead area early but is not a standard test and does not predict the result.', 'Staying Out of Trouble ch. 25; Essential Orthopedics ch. 33.'],
        ['Bone scan now rarely used. Early scan shows no uptake in the dead part of the head.', 'Essential Orthopedics ch. 33.']
      ),
      fig('paeds-perthes-lateral-lesion-xray', 'A boy with 3 months of left hip pain: a small lucent area in the outer head on the X-ray. Healed with non-operative treatment.', E(33, '2A and B', '844')),
      fig('paeds-perthes-lesion-mri', 'The same hip on MRI: bright on T2 and dark on T1, a small area of dead bone.', E(33, '2C and D', '844'))
    ] },
    { id: 'group', title: 'The groups: Herring, Catterall, Salter-Thompson, Stulberg', refs: ['apley10-ch19', 'varshney-2016'], blocks: [
      table('What each system measures', ['System', 'Groups', 'Use and weakness'], [
        ['Herring (lateral pillar)', 'A: no pillar height loss. B: over 50% of pillar height kept. B/C: about 50% height, or pillar under 2 to 3 mm wide, or depressed against the central pillar. C: over 50% height lost.', 'The most used. Good agreement between observers and a good predictor. Use in early fragmentation.'],
        ['Catterall', '1: under 25% of the head. 2: 25% to 50%. 3: 50% to 75%. 4: whole head.', 'Poor agreement between observers. Groups 3 and 4 predict a poor result.'],
        ['Salter-Thompson', 'A: under 50% of the head under the crescent line. B: over 50%.', 'Can be used earlier, once the crescent line shows. Two thirds of hips have no clear line.'],
        ['Stulberg (at maturity)', 'I: round head. II: round but large or short neck. III: oval or mushroom. IV: flat. V: flat head, joint not congruent.', 'Grades the final result. Arthritis risk rises with the grade: II about 15%, III 60%, IV 75%, V 80% (Apley).']
      ], 'Source: Apley ch. 19, pp. 539 to 540; Essential Orthopedics ch. 33, Tables 3 and 4. Layout is ours.'),
      facts(
        ['A grading is right only when the head is at its worst, in fragmentation. In an early film it may be wrong. Review the child again: “wait and classify”.', 'Essential Orthopedics ch. 33.'],
        ['Head-at-risk signs: lateral subluxation, speckled calcification lateral to the epiphysis, a horizontal growth plate, a metaphyseal cyst, Gage sign. Lateral subluxation is the most important.', 'Apley ch. 19; Essential Orthopedics ch. 33, Table 5.'],
        ['More than 20% of the epiphysis outside the acetabular edge carries a very high risk of deformity.', 'Essential Orthopedics ch. 33.'],
        ['Worse outlook: age over 8, obesity, flexion under 80° or abduction under 30°, a rising abduction contracture, a subluxing hip.', 'Essential Orthopedics ch. 33, Table 5.']
      )
    ] },
    { id: 'treat', title: 'Treat: counsel, protect, keep motion', refs: ['sootp-ch25', 'apley10-ch19', 'varshney-2016'], blocks: [
      facts(
        ['Spend time with the family. Fear of a “dead hip” is large. Explain what is known and what is not, and that the disease runs for months to years.', 'Staying Out of Trouble ch. 25 (Guru).'],
        ['Aim at principles, not a named operation: containment, motion, a round head.', 'Staying Out of Trouble ch. 25 (Guru).'],
        ['Young child, Herring A or B (under 6 in Apley): usually a good outcome whatever you do. Protect weight bearing and limit activity until reossification, and keep up physiotherapy for motion.', 'Apley ch. 19, p. 540.'],
        ['Strict unloading is not needed. Light sport such as swimming and cycling is allowed; avoid jumping.', 'Essential Orthopedics ch. 33.'],
        ['Resting a lively child with crutches fails: children under 7 cannot use them well. Petrie (abduction) casts for 6 weeks, then physiotherapy for hip and knee motion, is the usual choice. Pad the Achilles tendon (a common pressure sore). Warn the family that the child is hard to carry.', 'Staying Out of Trouble ch. 25.'],
        ['A stiff, irritable hip: traction or serial abduction casts (every 2 weeks), or casts under anaesthetic for 6 weeks, to relieve spasm and win motion before containment.', 'Essential Orthopedics ch. 33.'],
        ['Bisphosphonates and bone growth factors are being studied. Not routine.', 'Apley ch. 19.']
      )
    ] },
    { id: 'contain', title: 'Containment surgery: who, which, what to check', refs: ['sootp-ch25', 'apley10-ch19', 'varshney-2016'], blocks: [
      fig('paeds-perthes-algorithm-age', 'Essential Orthopedics treatment algorithm by age: under 6; 6 to 10 (head contained or not); over 10 (contained, uncontained, or hinged).', E(33, '4', '847')),
      table('Before you operate', ['Check', 'Why'], [
        ['Abduction of at least 30°, near-normal motion, hip not irritable', 'An osteotomy cannot centre a head in a stiff or inflamed hip (Essential Orthopedics Table 7; Staying Out of Trouble).'],
        ['An arthrogram under anaesthetic: congruent, containable, no hinge abduction', 'It shows the cartilage head and whether it reduces in abduction (Apley; Essential Orthopedics).'],
        ['Early stage, before the head has collapsed', 'Surgery is best early in fragmentation (Apley; Staying Out of Trouble: not in late remodelling).']
      ], 'Source: Apley ch. 19, p. 540; Essential Orthopedics ch. 33; Staying Out of Trouble ch. 25.'),
      table('Operations', ['Operation', 'Use it when', 'Traps'], [
        ['Proximal femoral varus (derotation) osteotomy, medial closing wedge, fixed-angle device', 'Under 8 (Apley); over 6 with extrusion and fragmentation (Essential Orthopedics). Needs concentric containment on arthrogram.', 'Shortening and limp (real or apparent). Keep the neck-shaft angle 115° or more (Staying Out of Trouble); do not use if it would fall below 105° to 110° (Essential Orthopedics). Do it early, not in remodelling. A valgus osteotomy may be needed later.'],
        ['Salter innominate osteotomy', 'Older child with a round or almost round head and under 20% extrusion (Essential Orthopedics).', 'Lengthens the limb a little, stiffness; poor if over 8 because the symphysis is stiff. Triple osteotomy gives more cover.'],
        ['Shelf (acetabular) procedure; Dega; triple osteotomy', 'Over 8 years or more advanced disease (Apley). Shelf is best early, not in late remodelling.', 'Do not block hip flexion with the shelf (Staying Out of Trouble).'],
        ['Combined femoral and pelvic', 'Staheli: reduces the downside of each alone (Essential Orthopedics).', 'Bigger operation.']
      ], 'Source: Apley ch. 19, p. 540; Staying Out of Trouble ch. 25; Essential Orthopedics ch. 33, pp. 848 to 849.'),
      fig('paeds-perthes-varus-osteotomy', 'Proximal femoral varus osteotomy for Perthes: A, just after the operation; B, after healing, with good coverage of the head.', E(33, '5A and B', '849'))
    ] },
    { id: 'late', title: 'The late or hinged hip', refs: ['apley10-ch19', 'varshney-2016'], blocks: [
      facts(
        ['Hinge abduction: the outer head hits the rim of the acetabulum and levers open the medial joint space as the leg abducts. Suspect it if the head moves out more than 2 mm on an abduction film. An arthrogram shows it and shows whether it reduces.', 'Apley ch. 19, Fig. 19.12; Essential Orthopedics ch. 33.'],
        ['Reducible hinge: adductor and psoas tenotomy, closed reduction and Petrie cast for 3 to 6 weeks, then movement, then a containment operation.', 'Essential Orthopedics ch. 33.'],
        ['Irreducible hinge: a valgus osteotomy (to redirect the head), often with a pelvic procedure, or cheilectomy (Garceau) or Chiari for a large mushroom head. Do not combine a soft-tissue release with a cheilectomy.', 'Apley ch. 19; Essential Orthopedics ch. 33.']
      ),
      fig('paeds-perthes-arthrogram', 'Arthrogram, frog lateral: the dye shows how well the cartilage head fits as the hip moves into abduction.', A('19.12a,b', '541')),
      fig('paeds-perthes-hinge-abduction', 'Hinging on the upper outer rim of the acetabulum as abduction increases (arthrogram and frog lateral).', A('19.12c,d', '541'))
    ] },
    { id: 'which', title: 'Which one, and when', refs: ['sootp-ch25', 'apley10-ch19', 'varshney-2016'], blocks: [
      ifthen('Which one, and when', [
        ['Under 6 to 8 years, Herring A or B, head contained, hip moves well', 'Watch, protect, physiotherapy for motion', 'Apley ch. 19 and Essential Orthopedics Fig. 4: good outcome whatever you do.'],
        ['Stiff, irritable hip at any age', 'Rest, traction or Petrie casts to restore motion; no surgery yet', 'Staying Out of Trouble ch. 25; Essential Orthopedics ch. 33.'],
        ['8 years or more, Herring B or B/C, head moving out, hip moves well and fits on arthrogram', 'Containment surgery: femoral varus osteotomy, or pelvic osteotomy in an older child', 'Staying Out of Trouble ch. 25; Apley ch. 19.'],
        ['Herring C, older child, head already flat', 'Containment rarely helps; treat symptoms, protect motion', 'Staying Out of Trouble and Apley: outlook is poor.'],
        ['Reducible hinge abduction', 'Tenotomy, closed reduction, cast, then contain', 'Essential Orthopedics ch. 33.'],
        ['Irreducible hinge or mushroom head', 'Valgus osteotomy ± pelvic osteotomy; Chiari or cheilectomy', 'Essential Orthopedics ch. 33; Apley ch. 19.']
      ], 'Staying Out of Trouble ch. 25; Apley ch. 19; Essential Orthopedics ch. 33. The age cut-offs differ between the books (see below). These are authors’ practice, not a guideline.'),
      link('/topic/rad-child-hip-guide', 'Measuring the child’s hip', 'Reimers migration, acetabular index'),
      link('/topic/opd-child-hip-emergencies-guide', 'The child’s hip at a glance')
    ] }
  ],
  refs: ['sootp-ch25', 'apley10-ch19', 'varshney-2016'],
  verify: [
    'The books give different age lines for surgery: Staying Out of Trouble says focus on children 8 years and over with Herring B or B/C. Apley says over 6 years with Herring B and all B/C or C, and a femoral osteotomy under 8, a pelvic osteotomy over 8. Essential Orthopedics says all children over 8 at onset need containment and gives a different age grid in Fig. 4. We show each source by name.',
    'Neck-shaft angle after varus osteotomy: Staying Out of Trouble says keep at 115° or more; Essential Orthopedics says do not go below 105° to 110°.',
    'Reossification: Apley says up to 18 months; Essential Orthopedics says around 3 to 5 years.',
    'We have not given the Stulberg arthritis rates from Essential Orthopedics Table 4 (class II 16%, III 58%, IV 75%, V 78%) because only Apley’s values are shown; they are close.',
    'The Herring lateral pillar is described in words. We did not find a printed lateral-pillar picture in the books we have.'
  ]
});

/* ------------------------------------------------------------------ DDH */
export const paedsDdh = pack({
  id: 'paeds-ddh-guide', title: 'DDH: Screen, Pavlik, Ilfeld, Closed and Open Reduction, Late Presentation', place: 'paedsHipGrowth', updated: '2026-12-31',
  summary: 'The infant and toddler hip, step by step: who to scan, the examination, Pavlik harness fitting and when to stop it, Ilfeld brace, closed reduction and the spica, open reduction, pelvic and femoral osteotomy, the walking child, follow-up and growth problems. With pictures',
  aliases: ['DDH', 'developmental dysplasia of the hip', 'CDH', 'congenital dislocation of the hip', 'hip dysplasia infant', 'Barlow', 'Ortolani', 'Galeazzi', 'hip click', 'Pavlik', 'Pavlik harness', 'Ilfeld brace', 'von Rosen splint', 'abduction brace', 'hip spica', 'spica cast', 'human position', 'safe zone', 'medial dye pool', 'arthrogram DDH', 'closed reduction hip', 'open reduction hip', 'transverse acetabular ligament', 'femoral shortening', 'Salter osteotomy', 'Pemberton osteotomy', 'Dega osteotomy', 'Chiari osteotomy', 'periacetabular osteotomy', 'Graf', 'alpha angle', 'Hilgenreiner', 'Perkin line', 'Shenton line', 'acetabular index', 'late DDH', 'walking DDH', 'toddler limp', 'teratologic dislocation', 'breech baby hip', 'newborn hip screening', 'DDH ka treatment', 'bachche ke hip ki dislocation'],
  badges: ['Staying Out of Trouble 2e ch. 24', 'Apley 10e ch. 19', 'Essential Orthopedics ch. 32', 'AAOS CPG'],
  basis: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 24 (Flynn, Sankar) · Apley and Solomon 10e ch. 19, pp. 531 to 535 · Varshney, Essential Orthopedics ch. 32 · AAOS guideline on infants up to 6 months (2014, updated 2022)',
  tagline: 'Find it early. Under 6 months: ultrasound, Pavlik, then Ilfeld if the Pavlik fails. After that, a good arthrogram and a well-moulded spica. Late or walking: open reduction, shorten the femur when in doubt.',
  stats: [
    ['1% to 3%', 'Of newborns, from a loose hip to a fixed dislocation', 'info', 'Staying Out of Trouble ch. 24.'],
    ['About 95%', 'Success of the Pavlik harness when started early and used properly', 'ok', 'Staying Out of Trouble ch. 24; Essential Orthopedics ch. 32.'],
    ['Under 55°', 'Abduction in a spica: more than that raises the AVN risk', 'warn', 'Staying Out of Trouble ch. 24.']
  ],
  look: [
    ['Newborn or infant: risk factors (breech, family history, torticollis) but most have none. Ortolani and Barlow gently and again. A fixed dislocation has a negative Ortolani and Barlow: look for unequal abduction and a short leg (Galeazzi).', 'Staying Out of Trouble ch. 24; Apley ch. 19.'],
    ['Image before 6 months with ultrasound, after 6 months with an AP pelvis. A plain film of a young infant can look normal.', 'Staying Out of Trouble ch. 24; AAOS.'],
    ['Late: a toddler with a waddling gait, lordosis, short leg. Bilateral can look “normal”.', 'Staying Out of Trouble ch. 24; Essential Orthopedics ch. 32.']
  ],
  act: [
    ['Under 6 months: Pavlik harness. Check reduction on ultrasound at 1 to 3 weeks. Not reduced: stop and use an Ilfeld brace.', 'Staying Out of Trouble ch. 24.'],
    ['Pavlik or Ilfeld failed, or 6 to 18 months: arthrogram, closed reduction, well-moulded spica.', 'Staying Out of Trouble ch. 24; Apley ch. 19.'],
    ['Cannot reduce, or reduction needs force: open reduction; shorten the femur if in doubt.', 'Staying Out of Trouble ch. 24.']
  ],
  flags: [
    ['Femoral nerve palsy in a Pavlik harness: stop, and use less flexion or an Ilfeld brace.', 'Staying Out of Trouble ch. 24; Essential Orthopedics ch. 32.'],
    ['Spica with the hips in more than 55° of abduction, or an unequal pelvis tilt.', 'Staying Out of Trouble ch. 24.']
  ],
  numbers: ['Pavlik: hips flexed 90° to 100°, two fingers under the chest strap', 'Acceptable closed reduction: medial dye pool under 5 to 7 mm and a concentric hip', 'Spica: 90° to 100° flexion, 40° to 55° abduction (Salter “human position”)'],
  key: [
    ['Early diagnosis is the best treatment. Treating a dislocated hip after 7 weeks of age gives a worse result.', 'Staying Out of Trouble ch. 24.'],
    ['Use the ladder: Pavlik harness, then Ilfeld brace, then spica cast, then open reduction.', 'Staying Out of Trouble ch. 24.'],
    ['Reduce into the real socket, with every block cleared, and be sure it stays reduced before you leave the operating room.', 'Staying Out of Trouble ch. 24 (Sankar).']
  ],
  glance: [
    cards('The ladder', ['Baby', 'Under 6 months', 'Pavlik harness, ultrasound at 1 to 3 weeks.', 'ok'], ['Link', 'Pavlik fails', 'Ilfeld abduction brace. Many hips reduce.', 'op'], ['Bone', '6 to 18 months, or brace failed', 'Arthrogram, closed reduction, spica.', 'info'], ['Scissors', 'Cannot reduce or toddler', 'Open reduction; shorten femur; pelvic osteotomy over 18 months.', 'warn']),
    sequence('Infant with a risk factor or a doubtful hip, in order', 'Examine gently, repeat, check abduction and Galeazzi', 'Ultrasound under 6 months; AP pelvis after', 'Start a Pavlik early; check reduction at 1 to 3 weeks', 'Failed: Ilfeld brace, then arthrogram and spica', 'Follow to skeletal maturity for acetabular growth'),
    dodont(['Use ultrasound, not plain film, for a young infant', 'Set the harness with 90° to 100° of flexion and tape the straps', 'Mould the spica under the greater trochanter and keep the pelvis level'], ['Rely on a “normal” examination in a baby with both hips out', 'Keep a failing Pavlik for months', 'Hold 80° or 90° of abduction to keep the hip in'])
  ],
  mistakes: [
    ['Trusting a normal clinical exam or a plain film to rule out DDH in a baby', 'A hip that is fixed out does not click, and a young infant’s head is not yet ossified.', 'Image with ultrasound whenever there is doubt or a risk factor (Staying Out of Trouble ch. 24; AAOS: breech, family history, instability).'],
    ['Keeping a failing Pavlik harness for months', 'If the hip is not reduced at 3 weeks, time passes and a delayed closed reduction and spica are then needed.', 'Check reduction at 1 to 3 weeks. If not reduced, stop and use an Ilfeld brace or a spica (Staying Out of Trouble ch. 24).'],
    ['Spreading the legs wider to hold the hip in a spica', 'Abduction over 55° is linked to avascular necrosis. The pelvis can tilt, so one side ends at 90° and the other at 20°.', 'Keep flexion and use the safe zone; level pelvis; redo the cast if the position is off (Staying Out of Trouble ch. 24).']
  ],
  from: 'Flynn JM, Sankar WN, Staying Out of Trouble ch. 24; Apley and Solomon 10e ch. 19, pp. 531 to 535; Varshney, Essential Orthopedics ch. 32; AAOS CPG infants to 6 months (2014, updated 2022).',
  parts: [
    { id: 'find', title: 'Find it: risk, examination, signs', refs: ['sootp-ch24', 'apley10-ch19', 'varshney-2016'], blocks: [
      quickFig('paeds-ddh-missed-bilateral', 'A newborn from a rural area: A, hip click, an AP film read as normal. B, at age 2 both hips are dislocated. Lessons: the exam can look normal in a baby with both hips dislocated; use ultrasound, not X-ray, in infants; repeat the film in a toddler who is still a concern.', S(24, '1')),
      facts(
        ['DDH is the commonest hip disorder in children, from a lax or shallow hip to a fixed dislocation.', 'Staying Out of Trouble ch. 24.'],
        ['Risk factors: breech, family history, torticollis. Most children with DDH have none; most children with a risk factor do not have DDH. Apley adds female, first-born and oligohydramnios, and says 23% of breech babies have some DDH. The AAOS review kept breech, family history and clinical instability as the factors that justify imaging.', 'Staying Out of Trouble ch. 24; Apley ch. 19; AAOS.'],
        ['Barlow: adduct the flexed hip and press back; the head slips out. Ortolani: bring the flexed hip from adduction to abduction; a dislocated head clunks back in. Do both gently and repeat them. If the blood leaves your fingertips you are squeezing too hard.', 'Apley ch. 19; Staying Out of Trouble ch. 24.'],
        ['They will not find a fixed dislocation, or a teratologic one. Always add Galeazzi (knee heights, supine, hips flexed) and abduction in flexion. Examine the baby on a couch for accuracy.', 'Staying Out of Trouble ch. 24; Essential Orthopedics ch. 32.'],
        ['Both hips out: the Galeazzi is equal and the abduction may look normal. The loss of the usual flexion contracture may be the only sign. A toddler with lordosis and a waddling gait: think bilateral.', 'Staying Out of Trouble ch. 24; Essential Orthopedics ch. 32.']
      ),
      fig('apley-19-1-2-barlow-ortolani', 'Barlow (provocation) and Ortolani (relocation) manoeuvres.', A('19.1 and 19.2', '531')),
      fig('paeds-ddh-galeazzi', 'The Galeazzi sign: the knee of the affected side sits lower when the hips and knees are flexed.', E(32, '6', '825'))
    ], more: [
      table('Four groups (Apley)', ['Group', 'Exam', 'Ultrasound'], [
        ['1. Reduced and stable but dysplastic', 'Normal or slightly lax', 'Shallow cup'],
        ['2. Reduced but dislocatable (Barlow positive)', 'Head in socket, can be pushed out', 'Unstable on stress'],
        ['3. Dislocated but reducible (Ortolani positive)', 'Head out at rest, reduces with the manoeuvre', 'Head outside the socket'],
        ['4. Dislocated and irreducible', 'Stiff, asymmetric abduction, tight adductors', 'Head outside the socket']
      ], 'Source: Apley ch. 19, pp. 531 to 532.'),
      p('Talking to parents: the 1 to 10 scale. 1 to 2 is a normal or immature hip, many 2 and 3 are only watched, 3 to 6 are treated with a Pavlik or Ilfeld brace, 7 to 9 need surgery, 10 is a school-age child with a missed dislocation. The higher the number, the longer the journey (Staying Out of Trouble ch. 24).')
    ] },
    { id: 'image', title: 'Imaging: ultrasound, then X-ray', refs: ['sootp-ch24', 'apley10-ch19', 'aaos-ddh-2022', 'varshney-2016'], blocks: [
      facts(
        ['The head ossifies between 4 and 7 months. Before 6 months, ultrasound shows head position, socket depth and laxity with no radiation. After 6 months use an AP pelvis.', 'Staying Out of Trouble ch. 24.'],
        ['AAOS: do not scan every newborn. Do image before 6 months a baby with breech, a family history or clinical instability (strong). From 4 months an AP pelvis can replace ultrasound.', 'AAOS CPG (2014, updated 2022).'],
        ['Graf: the alpha angle (ilium line to acetabular roof) is normal at 60° or more. Type I is normal; IIa and IIb are 43° to 60°; IIIa and IIIb under 43° with the head up and out; IV is dislocated.', 'Apley ch. 19, Table 19.1.'],
        ['On a plain film: Hilgenreiner line, acetabular index, Perkin line (the head sits in the lower inner quadrant) and Shenton line (broken when dislocated). If the ossific nucleus is late, judge the position of the femoral metaphysis. External rotation breaks Shenton line and mimics valgus.', 'Essential Orthopedics ch. 32, Figs. 10 and 11; Staying Out of Trouble ch. 24.']
      ),
      fig('apley-19-4-ddh-ultrasound', 'Coronal ultrasound of a moderately dysplastic right hip: alpha angle 53°.', A('19.4', '533')),
      fig('paeds-ddh-lines-hilgenreiner', 'Plain-film lines: Hilgenreiner line, acetabular index, Perkin line and Shenton line in a normal hip (left) and a dislocated hip (right).', E(32, '10', '827')),
      link('/topic/rad-child-hip-guide', 'How to measure the child’s hip', 'Acetabular index, Graf alpha angle, Reimers percentage')
    ] },
    { id: 'pavlik', title: 'Pavlik harness, then Ilfeld brace', refs: ['sootp-ch24', 'varshney-2016', 'apley10-ch19', 'aaos-ddh-2022'], blocks: [
      how(
        ['Chest strap first', 'Put on the chest strap at the nipple line with room under it. The caregivers must always be able to get two fingers under the chest strap.', 'Staying Out of Trouble ch. 24, Fig. 24-2; Essential Orthopedics ch. 32.'],
        ['Stirrups and anterior straps', 'Place the feet in the stirrups one at a time. Tighten the anterior (flexion) straps to give 90° to 100° of hip flexion. Too much flexion gives femoral nerve palsy or inferior subluxation.', 'Staying Out of Trouble ch. 24.'],
        ['Posterior straps', 'Tighten the posterior (abduction) straps only enough to stop adduction past neutral. At full adduction the knees stay 3 to 5 cm apart. Do not force abduction.', 'Staying Out of Trouble ch. 24; Essential Orthopedics ch. 32.'],
        ['Tape the straps', 'So that nobody “adjusts” them at home.', 'Staying Out of Trouble ch. 24.'],
        ['Check', 'Each visit the knees must actively extend (kicking), to show the femoral nerve works. Ultrasound in the harness about 2 weeks after fitting. Not reduced: stop. Improving but not perfect: adjust and repeat the scan about 2 weeks later. Reduced: continue for about 6 weeks.', 'Staying Out of Trouble ch. 24.']
      ),
      fig('paeds-ddh-pavlik-harness-fit', 'Pavlik harness: chest strap, shoulder straps, and stirrups with an anteromedial flexion strap and a posterolateral abduction strap on each side.', E(32, '14', '829')),
      fig('paeds-ddh-pavlik-two-fingers', 'Always leave two finger-widths under the chest strap. The straps are taped so no one changes them.', S(24, '2')),
      fig('paeds-ddh-ilfeld-brace', 'The Ilfeld abduction brace: abduction and an anterior push without the flexion. Many hips that fail a Pavlik reduce in it.', S(24, '3')),
      fig('paeds-ddh-ilfeld-success', 'A 6-month-old girl with a high left dislocation and a false socket: instead of the OR and 18 weeks in a spica she was tried in an Ilfeld brace. A, start. B, in the brace at 3 weeks. C, at 12 months the hip is reduced and the socket is improving.', S(24, '4')),
      table('Pavlik: what the books say', ['Point', 'Staying Out of Trouble', 'Apley', 'Essential Orthopedics'], [
        ['Use', 'First line up to 6 months; best if started early', 'Excellent if started before 8 weeks', 'Up to 6 months; about 95% when reducible'],
        ['When to stop', 'Not reduced at 1 to 3 weeks: change to Ilfeld', 'Not reduced in 3 to 4 weeks: stop', 'Not reduced by 6 weeks at the latest; persistent for 3 to 6 weeks: stop'],
        ['How long', 'About 6 weeks once well reduced', 'Full time, around 12 weeks, not over 20; few under 6 weeks', 'Full time to stability, about 6 weeks, then night brace'],
        ['Complications', 'Femoral nerve palsy; AVN with extreme abduction; brachial plexus palsy', 'AVN, femoral nerve palsy, brachial plexus palsy', 'AVN under 1%; femoral nerve palsy']
      ], 'Source: Staying Out of Trouble ch. 24; Apley ch. 19, p. 534; Essential Orthopedics ch. 32, pp. 829 to 830.'),
      warn('AAOS (2014, updated 2022) preferred a von Rosen splint over Pavlik, Craig and Frejka splints for brace choice (a moderate recommendation). The three textbooks name the Pavlik harness first. Use the device you can fit well and follow up.')
    ], more: [
      facts(
        ['A Pavlik fails more often with: no Ortolani at the start (an irreducible hip), both hips dislocated, femoral nerve palsy, acetabular index of 36° or more, under 20% coverage on ultrasound, or starting after 7 months.', 'Essential Orthopedics ch. 32.'],
        ['It does not suit: an older child who walks, a hip that cannot be centred at 90° to 110° of flexion, a dislocation that arose weeks after birth, or muscle imbalance (meningomyelocele, Down, Marfan, osteogenesis imperfecta).', 'Essential Orthopedics ch. 32.'],
        ['Teach parents about clothes, car seats and tummy time. Put a trained nurse on that job.', 'Staying Out of Trouble ch. 24 (Guru).'],
        ['“Pavlik harness disease” (posterior rim erosion) may be overstated: if serial ultrasound shows improvement you can go on past a month.', 'Staying Out of Trouble ch. 24 (Sankar).'],
        ['Frejka pillow and triple diapers should not be used.', 'Essential Orthopedics ch. 32.']
      )
    ] },
    { id: 'closed', title: 'Closed reduction and the spica', refs: ['sootp-ch24', 'apley10-ch19', 'varshney-2016'], blocks: [
      how(
        ['Who', 'Failure of Pavlik and Ilfeld in an infant, or first treatment in a child of 6 to about 18 months. Closed reduction alone gets harder after 9 to 12 months.', 'Staying Out of Trouble ch. 24.'],
        ['Arthrogram under general anaesthetic', 'Judge stability clinically before you inject. Gentle reduction: longitudinal traction, flexion and abduction, lift the greater trochanter forward. Accept if the medial dye pool is under 5 to 7 mm and the head is concentric. Do not accept an infolded labrum with poor head cover. Over 7 mm of pooling: closed reduction is likely to fail.', 'Staying Out of Trouble ch. 24; Apley ch. 19; Essential Orthopedics ch. 32.'],
        ['Find the safe zone', 'The range of adduction and abduction in which the head stays reduced. A wide zone (20° to 45°) is good. Less than about 25° suggests open reduction.', 'Essential Orthopedics ch. 32.'],
        ['Position the spica', 'About 100° of flexion and 40° to 55° of abduction (Salter’s human position). Flexion is as important as abduction. Keep the pelvis level. Plaster under fibreglass gives the best mould, with a strong mould under the greater trochanter.', 'Staying Out of Trouble ch. 24; Essential Orthopedics ch. 32.'],
        ['Redo if it is wrong', 'If you lose flexion, abduction is unequal or too large, take the cast off and start again. It is better to redo it under the first anaesthetic than to need a second.', 'Staying Out of Trouble ch. 24.'],
        ['Confirm reduction', 'MRI after closed reduction (perfusion can be underestimated as the child wakes) or CT. Use the anterior Shenton line: the line along the front cortex of the pubis should cut the proximal femoral metaphysis.', 'Staying Out of Trouble ch. 24, Figs. 24-6 and 24-7.'],
        ['Cast time', 'About 3 to 4 months, changed at 6 to 8 weeks (Essential Orthopedics); about 12 weeks (Apley). Examine the skin if the child is irritable; a soiled spica can hide ulcers.', 'Essential Orthopedics ch. 32; Apley ch. 19; Staying Out of Trouble ch. 24.']
      ),
      fig('paeds-ddh-spica-cast-types', 'Spica casts: a bilateral long-leg spica (left) and a one-and-a-half spica for one side (right).', E(32, '15', '831')),
      fig('paeds-ddh-reduction-ct', 'CT after reduction: the right hip is located (the line along the front of the pubis crosses the neck). The hip looks a little back, which is expected. 3 months and 12 months later the head is smaller on the treated side, which can persist.', S(24, '6')),
      fig('paeds-ddh-dislocated-ct', 'CT of a hip that is still out: the line misses the metaphysis, the mould under the trochanter is poor, and the other hip is held in extreme abduction.', S(24, '7')),
      fig('paeds-ddh-spica-abduction-ct', 'Too much abduction in the spica: A, both hips excessively abducted after closed reduction of the right hip. B, 3 years later there is AVN in the left, the hip that was not dislocated.', S(24, '5'))
    ] },
    { id: 'open', title: 'Open reduction and osteotomy', refs: ['sootp-ch24', 'apley10-ch19', 'varshney-2016'], blocks: [
      facts(
        ['Indications: a head that will not reduce gently, lies above the triradiate cartilage, a narrow safe zone, a failed closed reduction, or a head still out at 6 weeks.', 'Essential Orthopedics ch. 32.'],
        ['Timing is debated. Some wait for the head to “loosen”. Prepare the family for years of follow-up.', 'Apley ch. 19; Staying Out of Trouble ch. 24.'],
        ['The best chance for a well-reduced hip is the first chance. Release every block: tight psoas, tight transverse acetabular ligament, inverted labrum (rare), hourglass capsule, ligamentum teres. If the hip will not go in, check the inferior capsule.', 'Staying Out of Trouble ch. 24 (Sankar).'],
        ['Reduce into the true socket, not the false one. Divide the transverse ligament fully; many failed open reductions did not.', 'Staying Out of Trouble ch. 24.'],
        ['Approaches: anterior (most versatile, allows a pelvic osteotomy through the same incision); medial (not for a high dislocation, no capsulorrhaphy, avoid the medial circumflex artery).', 'Staying Out of Trouble ch. 24; Essential Orthopedics ch. 32.'],
        ['After surgery: spica for up to 12 weeks, confirm reduction with CT, then a night brace.', 'Apley ch. 19; Essential Orthopedics ch. 32.']
      ),
      fig('paeds-ddh-block-anatomy', 'What blocks reduction: inverted limbus, interposed iliopsoas tendon, ligamentum teres, pulvinar, transverse acetabular ligament and the capsular constriction.', E(32, '3', '824')),
      fig('paeds-ddh-transverse-ligament', 'Find the transverse acetabular ligament by following the ligamentum teres to its origin; it is often thick in a dislocated hip and must be cut to allow full reduction.', S(24, '8')),
      table('Add a bone procedure when', ['Procedure', 'Use it when', 'Notes'], [
        ['Femoral shortening', 'The head sits above the socket, or the reduction needs force or traction. If in doubt, shorten.', 'Take out as many mm as the head sits above its place, often 1 to 1.5 cm. Lowers AVN risk. Derotate only if anteversion is over about 50°. Remove the plate later (Staying Out of Trouble).'],
        ['Salter innominate osteotomy', 'Hip stable only in flexion and abduction; rotation of an abnormally oriented socket', 'Uses the pubic symphysis as the hinge; does not change socket volume (Apley; Essential Orthopedics).'],
        ['Pemberton or Dega osteotomy', 'Shallow socket with front-outside deficiency', 'Volume-changing; needs the triradiate cartilage open. Do pelvic osteotomy in children over about 18 months. Start a Dega high above the rim (Staying Out of Trouble; Apley).'],
        ['Femoral varus derotation', 'Hip stable in internal rotation and abduction', 'Corrects excess anteversion (Essential Orthopedics).'],
        ['Chiari, periacetabular (Ganz)', 'Later or salvage', 'Essential Orthopedics ch. 32.']
      ], 'Source: Staying Out of Trouble ch. 24; Apley ch. 19, pp. 534 to 535; Essential Orthopedics ch. 32, pp. 833 to 838.'),
      fig('paeds-ddh-salter', 'Salter osteotomy: the cut runs from the anterior inferior iliac spine to the sciatic notch and the socket is swung down and out.', E(32, '17A and B', '833')),
      fig('paeds-ddh-pemberton', 'Pemberton osteotomy: a curved cut above the acetabulum to the triradiate cartilage, the roof hinged down and held with graft.', E(32, '18A to C', '833')),
      fig('paeds-ddh-dega', 'Dega osteotomy: starts lower than Pemberton, ends in the middle of the horizontal limb of the triradiate cartilage, and gives better remodelling.', E(32, '19A to C', '833'))
    ] },
    { id: 'late', title: 'The late, walking and teratologic hip', refs: ['sootp-ch24', 'varshney-2016'], blocks: [
      facts(
        ['Toddler (18 to 36 months): wide perineum, short leg, hyperlordosis. Treat with open reduction, capsulorrhaphy, usually femoral shortening, with or without pelvic osteotomy. Results are less good than for infants.', 'Essential Orthopedics ch. 32.'],
        ['Child 3 to 8 years: a neglected hip. Do not use pre-operative traction (AVN 54% in one report); do a primary femoral shortening.', 'Essential Orthopedics ch. 32.'],
        ['Teratologic dislocation (arthrogryposis, Larsen, myelomeningocele): small oblique flat socket, stiff and irreducible. Aggressive for one side; bilateral cases may be left, because of up to 40% redislocation and up to 70% osteonecrosis.', 'Essential Orthopedics ch. 32.'],
        ['The “one and done” result in a well-done reconstruction at age 2, with an ossific nucleus and a false socket, can be excellent.', 'Staying Out of Trouble ch. 24.']
      )
    ] },
    { id: 'after', title: 'Follow-up and growth problems', refs: ['sootp-ch24'], blocks: [
      facts(
        ['Follow every treated hip to skeletal maturity for residual dysplasia. Subluxation or subchondral cysts are poor signs and almost always need surgery.', 'Staying Out of Trouble ch. 24 (Sankar).'],
        ['An acetabular index of 35° or more two years after reduction carried an 80% chance of a Severin grade III or IV hip in one series. The index varies; also look for deepening of the socket.', 'Staying Out of Trouble ch. 24.'],
        ['Most “AVN” is a minor growth disturbance: observe. A lateral growth arrest appears at about age 9. A trochanteric epiphysiodesis helps only under 8; from 8 years a trochanteric transfer is better.', 'Staying Out of Trouble ch. 24.']
      )
    ] },
    { id: 'which', title: 'Which one, and when', refs: ['sootp-ch24', 'apley10-ch19', 'varshney-2016', 'aaos-ddh-2022'], blocks: [
      ifthen('Which one, and when', [
        ['Newborn, risk factor, normal exam', 'Ultrasound before 6 months (AAOS: breech, family history or instability)', 'AAOS CPG. Do not scan every newborn.'],
        ['Barlow-positive hip', 'May wait up to 2 weeks (many stabilise); treat if not better clinically or on scan at 2 weeks', 'Apley ch. 19.'],
        ['Ortolani-positive, dislocated but reducible', 'Pavlik harness as soon as practical', 'Apley ch. 19; Staying Out of Trouble ch. 24.'],
        ['Not reduced at 1 to 3 weeks in a Pavlik', 'Ilfeld brace; if that fails, arthrogram and closed reduction in a spica', 'Staying Out of Trouble ch. 24.'],
        ['6 to 18 months, or brace failure', 'Arthrogram, closed reduction, spica; or open reduction if blocked', 'Staying Out of Trouble ch. 24; Apley ch. 19.'],
        ['Open reduction, walking-age child, head high or reduction needs force', 'Shorten the femur; add a pelvic osteotomy if over 18 months and the socket is poor', 'Staying Out of Trouble ch. 24.'],
        ['Bilateral teratologic dislocation', 'Often leave alone', 'Essential Orthopedics ch. 32.']
      ], 'Staying Out of Trouble ch. 24; Apley ch. 19; Essential Orthopedics ch. 32; AAOS. The steps are the authors’ practice, not a rule.'),
      link('/topic/opd-child-hip-emergencies-guide', 'The child’s hip at a glance')
    ] }
  ],
  refs: ['sootp-ch24', 'apley10-ch19', 'varshney-2016', 'aaos-ddh-2022'],
  verify: [
    'The three textbooks name the Pavlik harness first. The AAOS guideline (2014, updated 2022) chose the von Rosen splint over Pavlik, Craig and Frejka splints. We show both and do not decide between them.',
    'The books give three limits for when to stop a Pavlik that is not reducing the hip: 1 to 3 weeks (Staying Out of Trouble), 3 to 4 weeks (Apley), 6 weeks at most (Essential Orthopedics).',
    'The accepted dye pool is 5 to 7 mm in Staying Out of Trouble, 5 mm or less in Essential Orthopedics, and over 7 mm means likely failure in Apley.',
    'Spica positions: Staying Out of Trouble gives under 55° abduction and about 100° of flexion; Essential Orthopedics gives 90° to 100° of flexion and 40° to 45° (closed) or 40° to 55° (open).',
    'The AAOS statements were taken from the guideline summary used in the older DDH topic of this app, not re-read from the full document here.'
  ]
});

/* ------------------------------------------------------------------ COXA VARA */
export const paedsCoxaVara = pack({
  id: 'paeds-coxa-vara-guide', title: 'Coxa Vara in a Child: Infantile, Acquired, When to Osteotomise', place: 'paedsHipGrowth', updated: '2026-12-31',
  summary: 'The child’s hip with a low neck-shaft angle: infantile (developmental) coxa vara, congenital short femur, and acquired causes (after a fracture, slip, Perthes, rickets, dysplasia). The Hilgenreiner physeal angle, the Fairbank triangle, who to watch and who needs a valgus osteotomy. With pictures',
  aliases: ['coxa vara', 'infantile coxa vara', 'developmental coxa vara', 'congenital coxa vara', 'Fairbank triangle', 'Fairbank fragment', 'Hilgenreiner physeal angle', 'HPA', 'neck shaft angle low', 'valgus osteotomy', 'Pauwels Y osteotomy', 'Langenskiold osteotomy', 'subtrochanteric valgus osteotomy', 'trochanteric overgrowth', 'Trendelenburg gait child', 'hip abductor lurch', 'short femur', 'PFFD', 'post-traumatic coxa vara', 'bakri hip', 'toddler limp trendelenburg', 'coxa vara kya hai'],
  badges: ['Essential Orthopedics ch. 29', 'Staying Out of Trouble 2e ch. 9', 'Apley 10e ch. 8'],
  basis: 'Varshney, Essential Orthopedics ch. 29, pp. 698 to 700 · Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 9 (femoral neck fracture, Herman) · Apley and Solomon 10e ch. 8 (skeletal dysplasias)',
  tagline: 'A low neck-shaft angle with a limp. Measure the Hilgenreiner physeal angle: under 45° watch, over 60° or a neck-shaft angle under 90° with a limp, operate with a valgus (and derotation) osteotomy.',
  stats: [
    ['1 in 25 000', 'Live births with infantile coxa vara; 30% to 50% are bilateral', 'info', 'Essential Orthopedics ch. 29.'],
    ['Over 60°', 'Hilgenreiner physeal angle at which surgery is advised (normal is 25° or less)', 'warn', 'Essential Orthopedics ch. 29, p. 699.'],
    ['150° to 160°', 'Neck-shaft angle to aim for with the osteotomy (overcorrect)', 'op', 'Essential Orthopedics ch. 29, p. 700.']
  ],
  look: [
    ['Toddler with a painless, progressive Trendelenburg gait, a short leg, a prominent greater trochanter and less abduction and internal rotation. Ask: fracture, slip, Perthes, infection, rickets?', 'Essential Orthopedics ch. 29.'],
    ['AP pelvis: neck-shaft angle, Hilgenreiner physeal angle (HPA), and the inverted-Y Fairbank triangle in the lower neck.', 'Essential Orthopedics ch. 29.'],
    ['Bilateral? Look for a dysplasia (short stature, bowing, cleidocranial, metaphyseal) before you call it infantile.', 'Apley ch. 8.']
  ],
  act: [
    ['HPA under 45°: observe and re-image; many correct on their own.', 'Essential Orthopedics ch. 29.'],
    ['HPA 45° to 60° and progressing, or a limp: counsel and consider surgery.', 'Essential Orthopedics ch. 29.'],
    ['HPA over 60°, or neck-shaft angle under 90° with a limp: valgus osteotomy with derotation, protect the physis.', 'Essential Orthopedics ch. 29.']
  ],
  flags: [
    ['A limp in an older child after a neck fracture with a neck-shaft angle under 110° and more than 2 years of lurch.', 'Staying Out of Trouble ch. 9 (Herman).'],
    ['Metabolic cause (rickets) or a dysplasia: treat the disease and plan around it.', 'Essential Orthopedics ch. 29; Apley ch. 8.']
  ],
  numbers: ['Normal HPA 25° or less; developmental coxa vara usually 40° to 70°', 'Neck-shaft angle: under 90° operate; 90° to 110° watch; over 110° may improve', 'Capital physis gives only 2 to 3 cm of femoral length, so do not delay surgery for “growth”'],
  key: [
    ['Coxa vara is a low neck-shaft angle; the cause decides the plan: congenital (femoral deficiency), developmental (infantile), or acquired.', 'Essential Orthopedics ch. 29.'],
    ['The HPA tells you the mechanics: the more vertical the physis, the more shear on the neck.', 'Essential Orthopedics ch. 29.'],
    ['Osteotomy converts shear forces into compression, and the Fairbank fragment then heals in 3 to 6 months.', 'Essential Orthopedics ch. 29.']
  ],
  glance: [
    cards('Three kinds of coxa vara', ['Baby', 'Developmental (infantile)', 'Progressive, neck defect, no other anomaly.', 'warn'], ['Bone', 'Congenital', 'With a short or deficient femur, bowing, fibular hemimelia.', 'info'], ['Siren', 'Acquired', 'Fracture, slip, Perthes, infection, rickets, fibrous dysplasia, skeletal dysplasia.', 'op']),
    sequence('Child with a low neck-shaft angle, in order', 'Find the cause: congenital, developmental, acquired', 'Measure neck-shaft angle and HPA; look for the Fairbank triangle', 'Under 45°: observe. Over 60° or limp: operate', 'Valgus osteotomy, overcorrect, derotate, keep the physis clear', 'Follow: physeal closure and recurrence'),
    dodont(['Measure the HPA on a true AP, not only the neck-shaft angle', 'Derotate: anteversion is usually reduced or retroverted', 'Keep implants clear of the physis'], ['Cast or traction for a progressive deformity', 'Wait years for more growth before operating', 'Leave a recurrent varus after the head physis closes, without trochanteric surgery'])
  ],
  mistakes: [
    ['Calling it coxa vara and waiting for it to “grow out”', 'Infantile coxa vara is progressive when the HPA is high; the neck behaves like a stress fracture that does not heal and the hip wears early.', 'Measure the HPA and follow it; operate when over 60° or when there is a limp (Essential Orthopedics ch. 29).'],
    ['Correcting only the angle and not the rotation', 'The neck is often retroverted, so a pure valgus cut leaves a rotated, unsafe hip.', 'Add internal rotation of the distal fragment when fixing (Essential Orthopedics ch. 29).'],
    ['Forgetting the trochanter after the head physis shuts', 'Over 90% of the head physes close within 12 to 24 months, while the trochanter keeps growing and the varus returns.', 'Watch for recurrence; treat with trochanteric apophysiodesis or advancement (Essential Orthopedics ch. 29).']
  ],
  from: 'Varshney, Essential Orthopedics ch. 29, pp. 698 to 700; Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 9; Apley and Solomon 10e ch. 8.',
  parts: [
    { id: 'what', title: 'What it is and the three kinds', refs: ['varshney-2016', 'apley10-ch8'], blocks: [
      facts(
        ['Coxa vara means any fall of the neck-shaft angle below normal. It is congenital, developmental (infantile) or acquired.', 'Essential Orthopedics ch. 29.'],
        ['Congenital: present at birth with a limb bud problem; comes with proximal focal femoral deficiency, a short or bowed femur, or fibular hemimelia. Femoral hypoplasia is often linked with retroversion and a laterally small condyle.', 'Essential Orthopedics ch. 29.'],
        ['Developmental (infantile) coxa vara: autosomal dominant in some, 1 in 25 000 live births, bilateral in 30% to 50%, no other limb problem. Fairbank separated it from the congenital form.', 'Essential Orthopedics ch. 29.'],
        ['Acquired: rickets, fibrous dysplasia, trauma, slipped epiphysis, infection, Perthes, and skeletal dysplasias (metaphyseal chondrodysplasia, spondyloepiphyseal dysplasia, cleidocranial dysplasia, osteogenesis imperfecta).', 'Essential Orthopedics ch. 29; Apley ch. 8.']
      ),
      quickFig('paeds-coxavara-infantile', 'Infantile coxa vara: the neck-shaft angle is low (100° on the right here) and the neck has a Fairbank triangle (arrow). The left hip had been operated elsewhere.', E(29, '3', '698')),
      fig('paeds-coxavara-acquired', 'Acquired (traumatic) coxa vara of the left hip.', E(29, '4', '698'))
    ] },
    { id: 'infantile', title: 'Infantile coxa vara: signs, X-ray, natural history', refs: ['varshney-2016'], blocks: [
      facts(
        ['Why it progresses: poor endochondral ossification in the neck, so the dystrophic bone fatigues under load; a vertical physis then takes shear, which makes the angle worse (Pylkkanen).', 'Essential Orthopedics ch. 29.'],
        ['Signs: progressive Trendelenburg gait (the abductors work from a short lever), less abduction and internal rotation, a flexion contracture, lordosis, a short leg if one side, and a prominent trochanter.', 'Essential Orthopedics ch. 29.'],
        ['X-ray: low neck-shaft angle, a vertical physis, and an inverted radiolucent Y in the lower neck: the Fairbank triangle (fragment). Reduced anteversion or retroversion, coxa breva and mild acetabular dysplasia.', 'Essential Orthopedics ch. 29.'],
        ['Hilgenreiner physeal angle: the angle between the capital physis line and the Hilgenreiner line. Normal 25° or less; in developmental coxa vara usually 40° to 70°.', 'Essential Orthopedics ch. 29.'],
        ['Natural history: if untreated, early arthritis, especially when the HPA is over 60°. Under 45° it often heals; in between it varies.', 'Essential Orthopedics ch. 29.']
      )
    ] },
    { id: 'acquired', title: 'Acquired coxa vara: after a fracture, and others', refs: ['varshney-2016', 'apley10-ch8'], blocks: [
      facts(
        ['After a neck fracture: coxa vara is reported in up to 30% of old series. The commonest cause is malunion; AVN or a damaged physis can also cause it. Children often do well down to about 120°.', 'Staying Out of Trouble ch. 9 (Herman).'],
        ['If a child over 8 has an abductor lurch more than 2 years after the injury and a neck-shaft angle under 110°, a valgus osteotomy may be considered. Young children can improve with growth.', 'Staying Out of Trouble ch. 9 (Herman).'],
        ['Leg length difference is rarely important, except with a physeal arrest in a very young child; then a contralateral epiphysiodesis can be used.', 'Staying Out of Trouble ch. 9.'],
        ['Skeletal dysplasias: in Schmid metaphyseal chondrodysplasia coxa vara may be progressive and need an intertrochanteric valgus osteotomy; in cleidocranial dysplasia severe coxa vara may need a realignment osteotomy; in osteogenesis imperfecta, multilevel osteotomies with rods.', 'Apley ch. 8, pp. 163 to 171.'],
        ['After SCFE, Perthes, infection or rickets, treat the cause first, then decide on the osteotomy from the angles and the limp.', 'Essential Orthopedics ch. 29.']
      ),
      link('/topic/paeds-scfe-guide', 'SCFE page', 'Slip and the osteotomies'),
      link('/topic/paeds-perthes-guide', 'Perthes page', 'Late deformity and varus osteotomy')
    ] },
    { id: 'treat', title: 'Treatment: observe, or valgus osteotomy', refs: ['varshney-2016'], blocks: [
      table('Who needs what', ['Finding', 'Plan'], [
        ['Neck-shaft angle under 90° with a limp', 'Operate'],
        ['HPA over 60°, especially with a limp', 'Operate'],
        ['HPA 45° to 60°, or angle 90° to 110°', 'Observe for progression; counsel; operate if it gets worse'],
        ['HPA under 45°', 'Exercises (movement, abductor strengthening) and follow-up']
      ], 'Source: Essential Orthopedics ch. 29, pp. 699 to 700.'),
      how(
        ['Aim', 'Restore the neck-shaft angle to 150° to 160° (HPA under 30°) so that the head faces up, abductors work well, and the acetabulum can remodel.', 'Essential Orthopedics ch. 29.'],
        ['Cut', 'Intertrochanteric or subtrochanteric valgus osteotomy (Pauwels Y or Langenskiold). Add internal rotation of the distal fragment if the neck is retroverted. Adductor tenotomy or a little femoral shortening eases the correction.', 'Essential Orthopedics ch. 29.'],
        ['Fix', 'Fix so that no implant crosses the physis. Age over 2 is the usual surgical age; the capital physis gives only 2 to 3 cm of length, so do not wait for growth.', 'Essential Orthopedics ch. 29.'],
        ['Result', 'When the correction is enough, the Fairbank triangle heals in 3 to 6 months.', 'Essential Orthopedics ch. 29.'],
        ['Complications', 'Physis violation or premature closure (over 90% within 12 to 24 months), recurrent varus from trochanteric overgrowth (treat with apophysiodesis or advancement), leg-length difference.', 'Essential Orthopedics ch. 29.']
      ),
      fig('paeds-coxavara-valgus-osteotomy', 'Correction of the coxa vara shown above with a subtrochanteric valgus osteotomy and plate on the right.', E(29, '5', '701')),
      warn('Spica casts and skeletal traction are not used any more for infantile coxa vara; there is no evidence they help. The Brackett operation (resect the neck and place the shaft into the head) has high morbidity and is no longer done.')
    ] },
    { id: 'which', title: 'Which one, and when', refs: ['varshney-2016'], blocks: [
      ifthen('Which one, and when', [
        ['Toddler, HPA under 45°, no limp', 'Watch with X-rays and teach hip exercises', 'Essential Orthopedics ch. 29.'],
        ['HPA 45° to 60° and getting worse', 'Counsel; consider valgus osteotomy', 'Essential Orthopedics ch. 29.'],
        ['HPA over 60°, or neck-shaft angle under 90° with a limp', 'Valgus osteotomy with derotation', 'Essential Orthopedics ch. 29.'],
        ['After a neck fracture, child over 8, lurch for 2 years, angle under 110°', 'Consider valgus osteotomy', 'Staying Out of Trouble ch. 9.'],
        ['Recurrent varus after the head physis shut', 'Trochanteric apophysiodesis or advancement', 'Essential Orthopedics ch. 29.'],
        ['Bilateral with short stature, bowing or abnormal features', 'Look for a dysplasia and plan with a specialist unit', 'Apley ch. 8.']
      ], 'Essential Orthopedics ch. 29; Staying Out of Trouble ch. 9; Apley ch. 8. The steps are the authors’ practice, not a rule.'),
      link('/topic/opd-child-hip-emergencies-guide', 'The child’s hip at a glance')
    ] }
  ],
  refs: ['varshney-2016', 'apley10-ch8'],
  verify: [
    'The cut-offs (HPA 45° and 60°; neck-shaft 90° and 110°) come from one book, Essential Orthopedics ch. 29. Staying Out of Trouble gives different figures for the post-fracture hip (watch to 120°; consider osteotomy under 110° after age 8 with a lurch for 2 years). We show both, by source.',
    'Staying Out of Trouble ch. 9 (fractures) was read only for coxa vara after a neck fracture. Apley ch. 8 was read only for the dysplasias that cause coxa vara.',
    'The Hilgenreiner physeal angle is the one used in the book; other papers use the Hilgenreiner epiphyseal angle. No other measurement was opened.'
  ]
});

/* ------------------------------------------------------------------ SEPTIC HIP */
export const paedsSepticHip = pack({
  id: 'paeds-septic-hip-guide', title: 'Septic Hip in a Child: Recognise, Aspirate, Wash Out', place: 'paedsHipPain', updated: '2026-12-31',
  summary: 'The hip-only view of paediatric septic arthritis: the hot hip that will not bear weight, aspirating under ultrasound, the anterior washout and drain, what to do when the CRP does not fall, the hips that look septic but are not, and the neonate with two hips. With pictures. General septic arthritis, antibiotics and organisms are on the infection page',
  aliases: ['septic hip', 'septic arthritis hip child', 'pyogenic arthritis hip', 'hip washout', 'hip I&D', 'hip aspiration child', 'anterior capsulotomy hip', 'hip drain', 'CRP not falling after washout', 'femoral neck osteomyelitis', 'psoas abscess', 'pelvic osteomyelitis', 'SI joint infection', 'neonatal septic hip', 'AVN after septic hip', 'child will not walk fever', 'hip mein infection bachcha', 'Kocher criteria', 'Caird'],
  badges: ['Staying Out of Trouble 2e ch. 13, 18, 25', 'Apley 10e ch. 19'],
  basis: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 13, 18 and 25 · Apley and Solomon 10e ch. 19, p. 536 (modified Kocher criteria)',
  tagline: 'A sick child with a hot hip who will not bear weight and cries on log-rolling has a septic hip until proved otherwise. Aspirate, wash out anteriorly, drain, rest in bed, and follow the CRP.',
  stats: [
    ['Within hours', 'Washout is as urgent as compartment syndrome; more urgent than an open fracture wash-out (Staying Out of Trouble)', 'warn', 'Staying Out of Trouble ch. 18.'],
    ['4 criteria: 99.6%', 'Modified Kocher: fever, no weight-bearing, ESR, white count. Two criteria give 40%.', 'info', 'Apley ch. 19, p. 536.'],
    ['About 4 weeks', 'Antibiotic course advised by infectious disease colleagues, guided by the CRP', 'op', 'Staying Out of Trouble ch. 18.']
  ],
  look: [
    ['Sick, febrile, worse by the hour, will not bear weight, pain on simple log-rolling of the hip.', 'Staying Out of Trouble ch. 18 and 25.'],
    ['CRP early (the ESR may still be normal in the first 24 hours). A high CRP points to infection; neonates may not raise any marker.', 'Staying Out of Trouble ch. 18 (Arkader).'],
    ['Ultrasound for effusion; aspirate any suspicious hip, guided by ultrasound if you can. Do not delay the child who looks septic.', 'Staying Out of Trouble ch. 13.']
  ],
  act: [
    ['Aspirate. Pus, bacteria on Gram stain or a raised white count: wash out. A negative Gram stain does not exclude a septic hip.', 'Staying Out of Trouble ch. 18.'],
    ['Open anterior wash-out, a definite capsulotomy, irrigate until clear, drain around the neck, bed rest until the drain is out.', 'Staying Out of Trouble ch. 18.'],
    ['If the CRP does not fall in the first week: look for another collection, reaccumulation, femoral neck osteomyelitis or a wrong diagnosis.', 'Staying Out of Trouble ch. 18.']
  ],
  flags: [
    ['Early hours: little effusion, low but rising CRP, unimpressive ultrasound. Admit, re-examine and repeat the tests; wash out if worse.', 'Staying Out of Trouble ch. 25.'],
    ['A neonate with sepsis: prove there are not two septic hips or joints elsewhere. Aspirate both hips.', 'Staying Out of Trouble ch. 25.']
  ],
  numbers: ['Modified Kocher: fever over 38.5 °C, white count over 12.0, ESR over 40 mm/h, CRP over 2.0 mg/L, cannot bear weight', 'ESR over 50 in a limping child: likely infection; over 100: osteomyelitis likely', 'CRP over 150 mg/L with platelets under 200: do not hold antibiotics for cultures (one expert)'],
  key: [
    ['History and examination come first; the scores do not replace experience.', 'Staying Out of Trouble ch. 25.'],
    ['The head’s blood supply enters at the back, so wash out through the front (the interval between tensor fasciae latae and sartorius).', 'Staying Out of Trouble ch. 25.'],
    ['CRP is the test to follow after surgery; when it falls in an afebrile child, remove the drain, change to oral and discharge.', 'Staying Out of Trouble ch. 25.']
  ],
  glance: [
    cards('Hot hip, in order', ['Siren', 'Sick, febrile, will not bear weight', 'Septic hip until shown otherwise.', 'warn'], ['Search', 'Ultrasound and CRP', 'Aspirate any suspicious hip.', 'op'], ['Scissors', 'Pus or bacteria', 'Wash out through an anterior capsulotomy, drain.', 'ok']),
    sequence('Septic hip, from door to discharge', 'Examine: fever, weight-bearing, log-roll pain; CRP', 'Ultrasound; aspirate (cultures, Gram stain, cell count)', 'Positive or strongly suspicious: anterior washout, capsulotomy, drain', 'Bed rest until the drain is out; IV then oral antibiotics', 'CRP falls: stop the drain, change to oral, discharge; follow for 2 years'),
    dodont(['Use CRP, not ESR, in the first hours', 'Aspirate every suspicious hip', 'MRI when the CRP will not fall'], ['Hold antibiotics in a child who is very septic just to get cultures', 'Let the child walk with a drain in the hip', 'Repeat surgery on the strength of an MRI done soon after washout'])
  ],
  mistakes: [
    ['Calling a febrile, non-weight-bearing child “transient synovitis”', 'The ESR can be normal in the first 24 hours. A hip that is missed can end destroyed.', 'Use CRP, aspirate every suspicious hip, and admit with repeat examination if unsure (Staying Out of Trouble ch. 18 and 25).'],
    ['Washing out the hip from behind', 'The blood supply to the head enters posteriorly and can be hurt.', 'Drain through the front, with a definite capsulotomy (Staying Out of Trouble ch. 18).'],
    ['Letting the child walk with the drain in', 'The drain can come out, be trapped in the joint or sheared off.', 'Bed rest (“free cage activity”) until the drain is out (Staying Out of Trouble ch. 18).']
  ],
  from: 'Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 13, 18 and 25; Apley and Solomon 10e ch. 19, p. 536.',
  parts: [
    { id: 'spot', title: 'Spot it and test it', refs: ['sootp-ch18', 'sootp-ch25', 'sootp-ch13', 'apley10-ch19'], blocks: [
      facts(
        ['Transient synovitis is the commonest cause of hip pain in school-age children. Septic arthritis of the hip is rare but a disaster if late. Prediction rules exist but do not replace experience and a careful history and exam.', 'Staying Out of Trouble ch. 25.'],
        ['Septic: the child is usually sick, worse by the hour, will not bear weight, and has pain on simple log-rolling. The CRP is usually up early.', 'Staying Out of Trouble ch. 25.'],
        ['Modified Kocher criteria (Apley Table 19.2): fever over 38.5 °C, white cells over 12.0, ESR over 40 mm/h, CRP over 2.0 mg/L, and complete inability to bear weight. With two of the original four the risk of septic arthritis was 40%, with all four 99.6%.', 'Apley ch. 19, p. 536.'],
        ['Use CRP, not ESR, early. Lyme arthritis can look like a septic hip but the child looks well, walks, and has only a slightly raised CRP.', 'Staying Out of Trouble ch. 25 (Sankar).'],
        ['Ultrasound is the study of choice for a hip effusion. Guided aspiration has been shown to cut the time to the operating room for septic hips by half. If ultrasound is not available do not delay a child with a typical story and exam.', 'Staying Out of Trouble ch. 13.'],
        ['In the early hours there may be little effusion, a low but rising CRP and a calm ultrasound. Admit, examine again, repeat labs and ultrasound, and wash out if worse. Like appendicitis, there will be some negative washouts.', 'Staying Out of Trouble ch. 25.']
      ),
      quickFig('paeds-septic-us-effusion', 'A 14-month-old with fever who suddenly refused to bear weight (ESR 64, CRP 28). A, the standing child. B, ultrasound of both hips shows an effusion on one side. The washout gave 2.5 mL of turbid fluid with negative cultures, and the child was later found to have neuroblastoma (C, raccoon eyes). Lesson: an effusion is not always infection.', S(13, '5')),
      fig('paeds-septic-crp-esr-curve', 'How the markers behave after infection starts: IL-6 and procalcitonin rise first, CRP is the most useful, and it falls faster than ESR once healing begins.', S(18, '4')),
      link('/tools/kocher', 'Kocher criteria calculator', 'Fever, non-weight-bearing, ESR and white cells'),
      link('/topic/inf-paeds-sa-guide', 'Septic arthritis in children', 'Organisms, antibiotics, other joints, Swiss second source')
    ] },
    { id: 'mimics', title: 'What else looks like a septic hip', refs: ['sootp-ch18', 'sootp-ch13'], blocks: [
      facts(
        ['Pelvic osteomyelitis and septic arthritis of the sacroiliac joint: older children and teens. The FABER test and pressure over the SI joint or iliac wings are provocative. SI infection can usually be treated with antibiotics alone.', 'Staying Out of Trouble ch. 18.'],
        ['Muscle abscess (psoas, iliacus, adductors): the hip is not so painful with rotation at 90° but is worse on extension; there may be tenderness over the pelvic brim. Ultrasound or MRI settles it.', 'Staying Out of Trouble ch. 18.'],
        ['Juvenile arthritis: an effusion out of proportion to the symptoms, the child can range the knee to 90° and walk.', 'Staying Out of Trouble ch. 18.'],
        ['Not orthopaedic: appendicitis, gynaecological problems and hernias can mimic hip signs.', 'Staying Out of Trouble ch. 18.']
      ),
      quickFig('paeds-septic-mimics-map', 'The conditions that can mimic a septic hip: SI joint infection, pelvic osteomyelitis, femoral neck osteomyelitis, psoas and adductor infection, appendicitis, ovarian cyst, tumour of the pubis.', S(18, '7')),
      fig('paeds-synovitis-iliacus-abscess', 'CT of a child with a limp thought to come from the hip: an abscess of the iliacus muscle (arrow).', S(13, '6'))
    ] },
    { id: 'washout', title: 'Wash out: step by step', refs: ['sootp-ch18', 'sootp-ch25'], blocks: [
      how(
        ['Decide', 'Pus, bacteria or a high white count on the aspirate, or a clinically septic hip: wash out. Do not wait for the culture.', 'Staying Out of Trouble ch. 18 and 25.'],
        ['Approach', 'Anterior, through the interval between tensor fasciae latae and sartorius, to protect the posterior blood supply to the head.', 'Staying Out of Trouble ch. 25.'],
        ['Capsulotomy and washout', 'A definite capsulotomy, aggressive irrigation, no pus left behind. If there is femoral neck osteomyelitis that has not drained into the joint, decompress it (one expert no longer drills all proximal femoral osteomyelitis).', 'Staying Out of Trouble ch. 18 and 25.'],
        ['Drain', 'Place a drain around the femoral neck and secure it. Take a small piece of capsule to keep it draining. Without a drain the fluid can build up again.', 'Staying Out of Trouble ch. 25 (Sankar).'],
        ['Rest', 'Bed rest until the drain is out, so the drain is not lost and the hip quietens.', 'Staying Out of Trouble ch. 25.'],
        ['Afterwards', 'Follow the CRP. When it drops in an afebrile child, remove the drain, change to oral, discharge. Antibiotic duration: usually 3 to 6 weeks, about 4 for the hip.', 'Staying Out of Trouble ch. 18 and 25.']
      ),
      warn('Do not take the child back for a second washout because of an MRI done soon after the first: postoperative changes look like persistent infection. Rely on fever, pain and the CRP.')
    ] },
    { id: 'after', title: 'When it does not settle, and follow-up', refs: ['sootp-ch18', 'sootp-ch25'], blocks: [
      facts(
        ['If the CRP does not normalise in the first week: another collection (psoas abscess, osteomyelitis), the fluid has reaccumulated, the diagnosis is wrong, or the antibiotic is wrong. MRI is the test to use.', 'Staying Out of Trouble ch. 18 and 25.'],
        ['Concomitant osteomyelitis and periarticular abscess are common on MRI in some series. If local organisms and resistance make it reasonable, get an MRI before surgery, but not if it delays treatment.', 'Staying Out of Trouble ch. 25 (Sankar).'],
        ['Follow for a few years for AVN and growth problems.', 'Staying Out of Trouble ch. 18 and 25.'],
        ['Neonates: multifocal septic arthritis is common and may be a major source of trouble. Aspirate both hips and perhaps other joints.', 'Staying Out of Trouble ch. 25.']
      ),
      fig('paeds-septic-neck-osteo', 'An associated femoral neck osteomyelitis (arrow) on an AP hip film, which delays recovery after the washout.', S(18, '8')),
      fig('paeds-septic-missed-hip', 'The disastrous result of a missed septic hip.', S(18, '9'))
    ] },
    { id: 'which', title: 'Which one, and when', refs: ['sootp-ch18', 'sootp-ch25', 'apley10-ch19'], blocks: [
      ifthen('Which one, and when', [
        ['Febrile, will not bear weight, log-roll pain, high CRP', 'Ultrasound and aspirate, then wash out if pus or bacteria', 'Staying Out of Trouble ch. 18 and 25.'],
        ['Could be either; early hours', 'Admit, repeat exam, CRP and ultrasound; wash out if worse', 'Staying Out of Trouble ch. 25.'],
        ['Well child, bears weight, low CRP', 'See the transient synovitis page', 'Staying Out of Trouble ch. 25.'],
        ['After washout, CRP not falling in a week', 'MRI, look for a second collection or neck osteomyelitis', 'Staying Out of Trouble ch. 18.'],
        ['Neonate with sepsis', 'Aspirate both hips and other swollen joints', 'Staying Out of Trouble ch. 25.']
      ], 'Staying Out of Trouble ch. 18 and 25. The steps are the authors’ practice, not a rule.'),
      link('/topic/paeds-transient-synovitis-guide', 'Transient synovitis (irritable hip)', 'Diagnosis of exclusion')
    ] }
  ],
  refs: ['sootp-ch13', 'sootp-ch18', 'sootp-ch25', 'apley10-ch19'],
  verify: [
    'This page only holds what is specific to the hip. Organisms, antibiotic classes, other joints and the Swiss second source are on the infection page. We do not repeat them.',
    'The antibiotic course is the book’s: about 4 weeks for the hip (ch. 18), 3 to 6 weeks (ch. 25). No doses are given here.',
    'Apley Table 19.2 uses a CRP over 2.0 mg/L and adds complete inability to bear weight to the original Kocher list. The calculator in this app uses the original four criteria.',
    'The “CRP over 150 mg/L with platelets under 200: do not hold antibiotics” advice is one expert’s opinion (Schoenecker); the usual teaching is to hold antibiotics until the aspirate is taken.'
  ]
});

/* ------------------------------------------------------------------ TRANSIENT SYNOVITIS */
export const paedsSynovitis = pack({
  id: 'paeds-transient-synovitis-guide', title: 'Transient Synovitis (Irritable Hip): Diagnose by Exclusion', place: 'paedsHipPain', updated: '2026-12-31',
  summary: 'The commonest cause of hip pain in a school-age child: how the child looks, which tests to send, what to rule out first (septic hip, osteomyelitis, Perthes, SCFE), treatment with rest and anti-inflammatory medicine, and the follow-up for coxa magna and Perthes. With pictures',
  aliases: ['transient synovitis', 'irritable hip', 'toxic synovitis', 'observation hip', 'hip pain child', 'limping child hip', 'acute hip pain child', 'coxa magna', 'bachche ke hip mein dard', 'viral hip'],
  badges: ['Apley 10e ch. 19', 'Staying Out of Trouble 2e ch. 13 and 25'],
  basis: 'Apley and Solomon 10e ch. 19, pp. 536 to 537 · Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 13 and 25',
  tagline: 'A well child with a painful hip and a low CRP is probably a transient synovitis, but only after a septic hip, osteomyelitis, Perthes and a slip have been ruled out. Treat with rest and anti-inflammatories, and re-examine if it is not gone in 2 to 3 weeks.',
  stats: [
    ['Up to 1 in 1000', 'Children get an irritable hip', 'info', 'Apley ch. 19, p. 536.'],
    ['Under 38 °C', 'Low-grade fever at most; the child looks well', 'ok', 'Apley ch. 19, p. 536.'],
    ['About 1.5%', 'Of children with “transient synovitis” turn out to have Perthes', 'warn', 'Apley ch. 19, p. 537.']
  ],
  look: [
    ['Refuses or limps on weight-bearing, holds the hip flexed and externally rotated, loses internal rotation, looks systemically well, fever under 38 °C.', 'Apley ch. 19, p. 536.'],
    ['FBC, ESR, CRP; AP and frog-lateral of both hips. Then ultrasound for effusion; MRI if the picture is unclear.', 'Apley ch. 19, p. 536.'],
    ['Kocher criteria to screen for septic arthritis.', 'Apley ch. 19, p. 536.']
  ],
  act: [
    ['Only after the important diagnoses are excluded: rest and an anti-inflammatory drug; crutches until the movement returns.', 'Apley ch. 19, p. 537.'],
    ['Not fully better in 2 to 3 weeks: investigate again.', 'Apley ch. 19, p. 537.'],
    ['Warn the family that Perthes can follow; repeat films if the pain goes on.', 'Apley ch. 19; Staying Out of Trouble ch. 25.']
  ],
  flags: [
    ['A child with fever, no weight-bearing and a rising CRP: treat as a septic hip.', 'Apley ch. 19; Staying Out of Trouble ch. 25.'],
    ['Night pain, systemic symptoms or a limp that never settles: look for a bone or marrow cause.', 'Staying Out of Trouble ch. 13.']
  ],
  numbers: ['Modified Kocher: fever over 38.5 °C, white count over 12.0, ESR over 40, CRP over 2.0, cannot bear weight', 'Second film: from the first visit take an AP and a frog lateral of both hips', 'Review at 2 to 3 weeks if not fully recovered'],
  key: [
    ['Transient synovitis is a diagnosis of exclusion.', 'Apley ch. 19, p. 536.'],
    ['The septic hip is the most important diagnosis to rule out first.', 'Apley ch. 19, p. 536.'],
    ['A child who looks well, walks and has a low CRP is far less likely to be septic.', 'Staying Out of Trouble ch. 25.']
  ],
  glance: [
    cards('Well child with a hip', ['Baby', 'Looks well, low-grade fever at most', 'Irritable hip is likely.', 'ok'], ['Siren', 'Sick, fever, cannot bear weight', 'Septic hip until proved otherwise.', 'warn'], ['Bone', 'Pain does not settle', 'Perthes, tumour, osteomyelitis.', 'op']),
    sequence('Irritable hip, in order', 'Examine: weight-bearing, log-roll pain, range', 'CRP, ESR, FBC; AP and frog lateral of both hips', 'Kocher score; ultrasound; aspirate if doubt', 'Exclude septic hip, osteomyelitis, Perthes, SCFE', 'Rest, anti-inflammatory, crutches; review in 2 to 3 weeks'),
    dodont(['Always examine the whole child and both hips', 'Order AP and frog lateral at the first visit', 'Review a limp that is not better in 2 to 3 weeks'], ['Label a febrile, non-weight-bearing child as synovitis', 'Forget Perthes', 'Use the WBC alone: it is neither sensitive nor specific'])
  ],
  mistakes: [
    ['Diagnosing transient synovitis before a septic hip is excluded', 'It is a diagnosis of exclusion; the septic hip is the one that cannot be missed.', 'Use the Kocher criteria, ultrasound and an aspirate if doubtful (Apley ch. 19).'],
    ['Skipping X-rays because the child is “just irritable”', 'About 1.5% turn out to have Perthes; a slip or a tumour can look the same.', 'AP and frog lateral of both hips at the first visit; repeat if the pain continues (Staying Out of Trouble ch. 25).'],
    ['Relying on the white count', 'It is neither sensitive nor specific; ESR is too slow early; CRP is the quickest of the markers.', 'Use CRP together with the examination (Staying Out of Trouble ch. 13).']
  ],
  from: 'Apley and Solomon 10e ch. 19, pp. 536 to 537; Staying Out of Trouble in Pediatric Orthopaedics 2e ch. 13 and 25.',
  parts: [
    { id: 'spot', title: 'Spot it', refs: ['apley10-ch19', 'sootp-ch13', 'sootp-ch25'], blocks: [
      facts(
        ['Up to 1 in 1000 children have an irritable hip. Many cases follow a viral or bacterial infection.', 'Apley ch. 19, p. 536.'],
        ['The child refuses or limps on weight-bearing. At rest the hip is held flexed and externally rotated to make the joint roomy and lower the pressure; muscle spasm limits movement, especially internal rotation. The child is systemically well, fever under 38 °C.', 'Apley ch. 19, p. 536.'],
        ['Order tests: FBC, ESR, CRP and AP plus frog-lateral of both hips. Ultrasound shows an effusion; MRI if the picture is unclear.', 'Apley ch. 19, p. 536.'],
        ['The white count is neither sensitive nor specific. ESR is too slow to help in the first hours; over 50 in a limping child means infection is likely and over 100 osteomyelitis. CRP rises within about 6 hours.', 'Staying Out of Trouble ch. 13.']
      ),
      link('/topic/paeds-septic-hip-guide', 'Septic hip in a child', 'If the child is sick, febrile, not weight-bearing')
    ] },
    { id: 'rule-out', title: 'What to rule out', refs: ['apley10-ch19', 'sootp-ch13'], blocks: [
      facts(
        ['Septic arthritis of the hip: the first to exclude. Kocher criteria; ultrasound; aspirate (the gold standard) unless it would delay treatment in a very suspicious case.', 'Apley ch. 19, p. 536.'],
        ['Osteomyelitis of the proximal femur: raised markers and symptoms that do not settle by themselves; MRI helps.', 'Apley ch. 19, p. 536.'],
        ['Perthes disease and slipped epiphysis: on the plain films. Early Perthes can look like synovitis.', 'Staying Out of Trouble ch. 25.'],
        ['Pelvic and spinal causes: abscess, osteomyelitis of the pubic rami, discitis, stress fracture, tumours and leukaemia. MRI finds marrow disease once you have localised the area.', 'Staying Out of Trouble ch. 13.']
      ),
      quickFig('paeds-synovitis-pubic-osteo-mri', 'MRI of an 8-year-old girl with proximal thigh pain and a limp: osteomyelitis of the superior pubic ramus, in a child who was afebrile with only slightly raised markers. She started IV antibiotics while awaiting MRI.', S(13, '7')),
      link('/topic/paeds-perthes-guide', 'Perthes disease'),
      link('/topic/paeds-scfe-guide', 'SCFE')
    ] },
    { id: 'treat', title: 'Treatment and follow-up', refs: ['apley10-ch19'], blocks: [
      facts(
        ['Only after the important differentials are excluded is it transient synovitis. Treatment is symptomatic for a self-limiting illness.', 'Apley ch. 19, p. 537.'],
        ['Bed rest shortens recovery but is badly tolerated. NSAIDs relieve pain but do not change the course. Use crutches until the movement returns.', 'Apley ch. 19, p. 537.'],
        ['If not fully better in 2 to 3 weeks, investigate further.', 'Apley ch. 19, p. 537.'],
        ['A short period of overgrowth can follow, giving coxa magna and a slightly longer limb; the long-term effect seems benign. About 1.5% are later found to have Perthes.', 'Apley ch. 19, p. 537.']
      )
    ] },
    { id: 'which', title: 'Which one, and when', refs: ['apley10-ch19', 'sootp-ch25'], blocks: [
      ifthen('Which one, and when', [
        ['Well child, bears weight, low CRP, normal films', 'Rest, NSAID, review in 2 to 3 weeks', 'Apley ch. 19.'],
        ['Fever, will not bear weight, high CRP or ESR', 'Treat as a septic hip: ultrasound, aspirate, wash out', 'Apley ch. 19; Staying Out of Trouble ch. 25.'],
        ['Markers high but no joint effusion', 'MRI for osteomyelitis or a pelvic cause', 'Apley ch. 19; Staying Out of Trouble ch. 13.'],
        ['Films show flattening or sclerosis of the head', 'See the Perthes page', 'Staying Out of Trouble ch. 25.'],
        ['Pain still there at 3 weeks', 'Repeat the films and start the work-up again', 'Apley ch. 19.']
      ], 'Apley ch. 19; Staying Out of Trouble ch. 13 and 25. The steps are the authors’ practice, not a rule.'),
      link('/topic/opd-child-hip-emergencies-guide', 'The child’s hip at a glance')
    ] }
  ],
  refs: ['apley10-ch19', 'sootp-ch13', 'sootp-ch25'],
  verify: [
    'The Kocher criteria numbers are from Apley Table 19.2 (modified). The in-app calculator uses the original four, so scores may differ slightly.',
    'No drug doses are given. Apley says NSAIDs help for pain; we did not read a dose.',
    'Caird’s predictors (CRP over 2.0 mg/dL, etc.) were not read in the original papers.'
  ]
});
