import { AANA_KNEE_FIG, RANDELLI_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const R30 = (f: string, pg: string) => RANDELLI_FIG(30, 'Berruto M, Ferrua P, Pasqualotto S, et al', f, pg);
const D107 = (f: string, pg: string) => `Courtesy: DeLee JC, Drez D Jr, Miller MD (eds). DeLee & Drez’s Orthopaedic Sports Medicine, 4th ed (Elsevier, 2015), chapter 107 (Shelbourne KD, Freeman H), Fig. ${f}, p. ${pg}.`;
const A1 = (f: string, pg: string) => AANA_KNEE_FIG(1, 'Goradia VK', f, pg);

/* ------------------------------------------------------------------ K36 */
export const scopyCompLigament = pack({
  id: 'scopy-complications-ligament-guide', title: 'ACL and Ligament Surgery: Complications', place: 'scopyKneeAfter', updated: '2026-12-23',
  summary: 'The stiff knee after ACL surgery (arthrofibrosis, cyclops lesion, types 1–4 and what to do), graft failure, infection, nerve and other problems, and how to prevent them',
  aliases: ['arthrofibrosis', 'stiff knee', 'loss of knee motion', 'loss of extension', 'cyclops lesion', 'infrapatellar contraction syndrome', 'patella infera', 'manipulation under anaesthesia', 'MUA', 'lysis of adhesions', 'ACL complications', 'graft failure', 'tunnel widening', 'anterior knee pain after ACL', 'Shelbourne classification', 'extension deficit', 'heel prop', 'shelf sign'],
  badges: ['DeLee & Drez ch. 98, 107', 'AANA Knee ch. 5, 25–28', 'Randelli ch. 30'],
  basis: 'DeLee & Drez ch. 107 (Shelbourne, Freeman) and ch. 98 (Niska, Petrigliano, McAllister) · AANA Knee ch. 5 (Menon, Paulos) and ch. 25–28',
  tagline: 'The commonest problem after ACL surgery is a stiff knee. Prevent it: full motion before surgery, full extension at once after it. Stiffness is fixed in order: extension first, then bending, then strength.',
  stats: [
    ['Stiffness', 'The most common problem after ACL reconstruction', 'warn', 'DeLee ch. 98. Loss of motion is the commonest complication.'],
    ['About 5%', 'Graft failure', 'info', 'DeLee ch. 98: tunnel position, a new injury, or a missed injury.'],
    ['Under 0.9%', 'Infection', 'ok', 'DeLee ch. 98.']
  ],
  look: [
    ['Both knees, every visit: heel prop for extension, heel to buttock for flexion, and sit on the heels. Include hyperextension.', 'DeLee ch. 107: the other knee is the baseline. Only 37% of patients seeking a second opinion had the other knee examined.'],
    ['Patella glide and the shelf sign, and an extensor lag.', 'AANA Knee ch. 5: a stiff patella up and down is the most telling sign of hard arthrofibrosis.']
  ],
  act: [
    ['Get full extension first, then flexion, then strength. Do not mix the phases.', 'DeLee ch. 107.'],
    ['Type 1 stiffness: rehabilitation. Types 2, 3 and 4: rehabilitation plus a scope release.', 'DeLee ch. 107.'],
    ['Wait for a calm knee before a manipulation: less swelling and heat, a good quadriceps, no lag.', 'AANA Knee ch. 5.']
  ],
  flags: [
    ['A knee that will not straighten: look for a cyclops lesion or scar in the notch.', 'DeLee ch. 107.'],
    ['Early manipulation or repeat surgery in a hot knee makes the stiffness worse.', 'AANA Knee ch. 5.'],
    ['Never force extension by manipulation. Remove the block and stretch slowly.', 'DeLee ch. 107.']
  ],
  numbers: ['Hyperextension is normal: 95% of men and 96% of women have some, on average 5° and 6° (DeLee ch. 107).', 'Type 1 = extension short by up to 10°, bending normal. Type 4 = bending short by 30° or more and a low patella (DeLee ch. 107).', '33 stiff knees after release: before, 8° short of straight and bent to 117°. After (about 8.6 months): 3° hyperextension and bent to 134° (DeLee ch. 107).'],
  key: [
    ['Prevention is the treatment: full, equal motion before surgery, and full extension straight after. Pre-operative stiffness predicts post-operative stiffness.', 'DeLee ch. 98 and ch. 107.'],
    ['A cyclops lesion is a scar nodule on the front of the graft that stops the last degrees of extension. It is the usual block in type 1.', 'DeLee ch. 107.'],
    ['Stiffness is mechanical (a block you can remove) or capsular (tight tissue you stretch). Remove the block, then stretch.', 'DeLee ch. 107.']
  ],
  glance: [
    cards('Main problems', ['Lock', 'Stiff knee', 'Cannot straighten or bend', 'warn'], ['AlertTriangle', 'Graft failure', 'About 5%', 'danger'], ['Zap', 'Nerve', 'Saphenous branch with hamstring harvest', 'info'], ['Activity', 'Front knee pain', 'More with a patellar tendon graft', 'op']),
    sequence('Stiff knee after ACL', 'Measure both knees', 'Calm the knee: swelling, heat, quadriceps', 'Extension first, then flexion, then strength', 'Stuck at 10° or more? Release the block by scope', 'Keep the extension afterwards'),
    dodont(['Examine the other knee first', 'Keep the knee elevated and cold after release'], ['Force a hot, swollen knee into motion', 'Add flexion work while extension is still short'])
  ],
  mistakes: [
    ['Operating on an ACL in a stiff, swollen knee', 'Loss of motion before surgery predicts loss of motion after it.', 'Get full extension and a calm knee first. Early surgery is fine if motion is kept.'],
    ['Forcing extension under anaesthesia', 'Most of the lost extension is a block you can remove, or a capsule you can stretch slowly. Force risks fracture and nerve injury.', 'Remove the block by scope, then stretch with a passive extension device or towel stretch.'],
    ['Skipping the other knee', 'Without the other knee you cannot tell what normal is, and you miss hyperextension.', 'Examine the normal knee first, both knees bare to mid thigh.']
  ],
  from: 'Shelbourne KD, Freeman H, DeLee & Drez ch. 107; Niska JA, Petrigliano FA, McAllister DR, ch. 98; Menon S, Paulos L, AANA Knee ch. 5; AANA Knee ch. 25, 27, 28.',
  refs: ['delee-4e-ch98', 'delee-4e-ch107', 'aana-knee-ch5', 'aana-knee-ch25', 'aana-knee-ch27', 'aana-knee-ch28', 'randelli-2016-ch30'],
  verify: [
    'Randelli ch. 30 (ESSKA) gives the surgical cut-off as 10° loss of extension (Cosgarea) or 15° (Shelbourne) and says surgery should wait 8 to 12 weeks after the injury or operation while rehab is tried. AANA ch. 5 gives 4 months for manipulation alone and 16 weeks for a scope release. These are not the same clocks. AANA first, Randelli in the ESSKA part.',
    'Manipulation: Randelli says it has lost favour because of fractures and extensor damage, and keeps it for minor early stiffness done gently. AANA ch. 5 allows manipulation before 4 months. Close, but the ESSKA chapter is more cautious.',
    'The 20 to 25% failure to regain the original motion after release is the chapter authors’ figure, with no source named for it in the text we read.',
    'The 5% graft failure and the 20–42% front knee pain (patellar tendon graft) are quoted by DeLee ch. 98 from other studies that we did not open.',
    'Timing: AANA ch. 5 says manipulate alone before 4 months and add a scope release after 16 weeks. DeLee ch. 107 does not give a time cut-off but says forceful extension manipulation is not recommended. We show both.',
    'The Shelbourne types (Table 107-1) and the Del Pizzo groups (AANA ch. 5) are two different ways to grade stiffness. We show the DeLee table and mention the other.',
    'Early (2–17 days) ACL surgery was acceptable in the source with early motion, but timing is covered in the ACL decision page.',
    'Revision and all-inside lists of complications are the chapter authors’ own lists, not registry data.'
  ],
  parts: [
    { id: 'stiff', title: 'The stiff knee', blocks: [
      quickFig('scopy-dl-fibrosis-cyclops', 'A cyclops lesion, a scar nodule on the front of the ACL graft, seen on the scope.', D107('107-6', '1292')),
      facts(
        ['Loss of motion is the commonest ACL complication. It comes from arthrofibrosis (an abnormal build-up of scar), a block in the notch, or a tight capsule.', 'DeLee ch. 98 and ch. 107.'],
        ['Most stiff knees are treated without surgery if the rehab is right. Surgery is for a mechanical block: arthrofibrosis types 2, 3, 4, or a displaced bucket-handle tear.', 'DeLee ch. 107.'],
        ['Fat pad injury: passing instruments again and again through the fat pad can scar it. In its worst form this is infrapatellar contracture syndrome, which limits patella motion and bending.', 'DeLee ch. 107.'],
        ['The cause is most often knee ligament surgery. A graft with too much tension, or in the wrong place, may need to be lengthened or taken out.', 'AANA Knee ch. 5.'],
        ['The normal patella is less mobile between weeks 4 and 12, then glides again by about week 16. Do not mistake that for a problem.', 'AANA Knee ch. 5.']
      ),
      table('Arthrofibrosis types', ['Type', 'Bending', 'Straightening', 'Other'], [
        ['1', 'Normal', 'Short by up to 10°', 'Can fully straighten with overpressure'],
        ['2', 'Normal', 'Short by more than 10°', 'Cannot fully straighten with overpressure'],
        ['3', 'Short by 25° or more', 'Short by more than 10°', 'Patella glides less sideways'],
        ['4', 'Short by 30° or more', 'Short by more than 10°', 'Low patella (patella infera) on X-ray']
      ], 'Source: DeLee & Drez Table 107-1 (Shelbourne and colleagues 1996). Deficits are against the normal knee.'),
      pearl('Type 1: rehabilitation. Types 2, 3, 4: rehabilitation and scope release. A type 4 knee rarely gets full bending back because the patellar tendon is short.')
    ], more: [
      table('What to look at', ['Test', 'What it tells you'], [
        ['Heel-prop extension on both knees', 'A bolster under both heels lets the knees fall into hyperextension, so you can measure equal extension.'],
        ['Heel to buttock, or sit on the heels', 'If bending is short the pelvis tilts away from the stiff side.'],
        ['Pain at the back or the front when stretched', 'Back pain suggests a tight capsule. Front pain suggests a block inside the joint.'],
        ['Patella glide up and down', 'A stuck patella is the most telling sign of hard, recurring arthrofibrosis.'],
        ['Shelf sign', 'A steeper slope from the lower patella to the tibia in extension. Late and slow to change.'],
        ['Lateral X-ray at 30° and patella height', 'Patella infera on the modified Insall-Salvati method is a ratio below 0.8. Compare with the other knee.'],
        ['MRI', 'Shows a cyclops lesion, fat pad scar or a thick “pseudotendon” posterior to the patellar tendon.']
      ], 'Source: DeLee & Drez ch. 107; AANA Knee ch. 5.'),
      facts(
        ['Mucoid degeneration of the ACL is a rare cause: middle age, slowly less bending, pain at the back and outside, and a “celery stalk” look on MRI. It responds to rehab and sometimes an injection. Removing the ACL can leave it unstable.', 'DeLee ch. 107.'],
        ['A displaced bucket-handle tear blocks the notch and stops extension. It needs to be reduced and repaired or removed.', 'DeLee ch. 107.']
      ),
      link('/topic/scopy-meniscus-tears-guide', 'Meniscus tears on the scope')
    ] },
    { id: 'release', title: 'Releasing the stiff knee', blocks: [
      fig('scopy-dl-fibrosis-scar-front', 'Scar tissue anterior to the knee spreading into the medial compartment.', D107('107-7', '1293')),
      fig('scopy-dl-fibrosis-scar-notch', 'The notch at about 30°: scar in front of the ACL graft gets caught when the knee goes straight.', D107('107-8', '1294')),
      fig('scopy-dl-fibrosis-after-release', 'After removal of the scar: the graft now fits the notch.', D107('107-9', '1294')),
      how(
        ['Set-up', 'Inject the knee with local anaesthetic and test motion and patella glide under anaesthesia. Test again during the case.'],
        ['Portals', 'The usual two portals, moved a little higher and further out so you can see the front.'],
        ['1. In front of the tibia', 'Loosen scar between the back of the patellar tendon and the anterior tibia with a blunt trocar. Clear it with basket forceps and a shaver, from the meniscus horns down to the upper tibia.'],
        ['2. The notch', 'Look for a cyclops lesion at the base of the graft. Take the knee into full extension and make sure the graft fits without catching. Remove the scar. A notchplasty is allowed if the notch is too tight.'],
        ['3. Fat pad and capsule (types 3 and 4)', 'Open a plane with a blunt probe, take away the scar to the upper tibia, and if the capsule is scarred remove it up to the vastus muscle edges. This frees the patella.'],
        ['4. Manipulate for flexion', 'Types 3 and 4 get a manipulation to get bending. Extension is not forced: the blocks are removed and the posterior capsule is stretched later.']
      ),
      facts(
        ['AANA Knee ch. 5 adds: with scar present for over 16 weeks, release first and then manipulate. That is gentler on cartilage than manipulation alone.', 'AANA Knee ch. 5.'],
        ['If the patella tilt is lost, release the lower tip of the patella and the retropatellar tendon bursa. Do not resect the fat pad. If the patella is low and stuck, a patella-lengthening procedure may be needed.', 'AANA Knee ch. 5.'],
        ['Risks of the release: infection, wound problems, DVT, nerve and vessel injury, cartilage damage, bleeding into the joint. Manipulation can fracture the lower femur or injure nerves and vessels.', 'DeLee ch. 107.'],
        ['AANA Knee ch. 5 also lists skin tear, condyle fracture, peroneal palsy, partial patellar tendon rupture, bleeding needing re-operation, and renewed looseness if a graft is released.', 'AANA Knee ch. 5.']
      ),
      warn('Keep the infrapatellar fat pad. Release the adhesions between it and the patella, but do not remove it (AANA Knee ch. 5).')
    ] },
    { id: 'esske', title: 'Stiff knee: the ESSKA view', blocks: [
      quickFig('scopy-rand30_12', 'Arthroscopic release of scar in the medial gutter with a motorised shaver.', R30('30.12', '393')),
      table('How the two books set the clock', ['Question', 'AANA Knee ch. 5 first', 'Randelli ch. 30'], [
        ['First treatment', 'Rehab led by pain, enough painkillers, no forced motion.', 'Conservative always first: isometric quadriceps, straight-leg raise, motion machine for flexion loss, extension brace for flexion deformity. NSAIDs or oral steroid help. No agreement on steroid injections.'],
        ['Manipulation', 'Before 4 months, alone.', 'Only for minor early stiffness, done gently with the patella held. Also useful to tell real stiffness from muscle guarding.'],
        ['Scope release', 'After 16 weeks of scar, release first and then manipulate.', 'If 8 to 12 weeks of proper rehab fail, or the loss is over 10° to 15° of extension, or gait is affected.'],
        ['Chance of success', 'Not given in the text we used.', 'Tell the patient: 20 to 25% do not get their original motion back.']
      ], 'Source: AANA Knee ch. 5 (Menon, Paulos); Randelli ch. 30 (Berruto et al).'),
      facts(
        ['Write the range as a/b/c: a is hyperextension, b is the extension deficit (0 is normal), c is the maximum flexion. No hyperextension, full extension and 90° bending is 0/0/90.', 'Randelli ch. 30.'],
        ['Three kinds: loss of extension (a graft too far forward, a cyclops, posterior capsule or hamstring and calf tightness, anterior impingement after fixing a tibial eminence fracture), loss of flexion (posterior impingement, a graft too far back, patella infera, quadriceps contracture), and mixed.', 'Randelli ch. 30.'],
        ['Scope grouping (Sprague): 1, scar only in the suprapatellar pouch. 2, pouch and gutters all closed. 3, group 2 plus scar outside the joint.', 'Randelli ch. 30. This is separate from the Shelbourne types in the table above.'],
        ['Order for arthrolysis: pump on, three portals plus a superolateral portal, start in the suprapatellar pouch and keep the anterior femur and deep quadriceps safe, free the retinacula if the patella is stuck, clear the gutters from front to back, finish in the notch with the plica and Hoffa fat pad. Use radiofrequency or electrocautery, because the fat pad bleeds.', 'Randelli ch. 30. AANA says keep the fat pad and not resect it, so cut the adhesions but leave the pad.'],
        ['If a flexion deformity comes from a graft too far forward, do a notchplasty. If extension is still not full at the end, the chapter says the graft should come out.', 'Randelli ch. 30.'],
        ['For a back release: scope between the PCL and medial condyle, make a posteromedial portal and protect the saphenous nerve, use posterolateral or transseptal portals only if needed.', 'Randelli ch. 30.'],
        ['Mixed or extra-articular stiffness: step up one at a time. Record motion under anaesthesia, then full arthroscopic release, then open release, then tibial tubercle osteotomy for patella infera (Caton-Deschamps 0.8 to 1 is the target), and last a quadriceps release (arthromyolysis), a salvage with high blood loss.', 'Randelli ch. 30.'],
        ['After release: motion machine about 4 hours a day, early passive and self-assisted bending, isometric quadriceps, extension brace at night. The range reached under anaesthesia is the range the patient will keep, so aim to hold it.', 'Randelli ch. 30.']
      ),
      fig('scopy-rand30_13', 'Notchplasty for a graft that hits the roof of the notch. (a) Impingement. (b) The notch widened so the graft no longer catches.', R30('30.13', '393'))
    ] },
    { id: 'after', title: 'After a release', blocks: [
      facts(
        ['Aim 1: no blood in the joint. Aim 2: keep the full extension you won.', 'DeLee ch. 107.'],
        ['Overnight stay. Cold and compression all the time. The knee rests on a motion machine at 0–30° mainly to keep it above the heart.', 'DeLee ch. 107.'],
        ['Extension work 3–4 times a day: a passive extension device, a towel stretch, the active heel lift and straight-leg raises. Also “extension habits”: sit with the heel propped and stand with the knee locked straight.', 'DeLee ch. 107.'],
        ['When extension is equal and the heel lift is easy, start bending (wall slides, heel slides). Stop bending work if extension is lost.', 'DeLee ch. 107.'],
        ['Then strength: single-leg press, knee extension and step-downs, many repetitions and low load. Strength is equal when within 10% of the other leg.', 'DeLee ch. 107.'],
        ['Running and jumping only when motion and strength are equal. Add speed and cutting step by step, every other day.', 'DeLee ch. 107.'],
        ['AANA ch. 5: let pain guide the rehab, use enough painkillers and anti-inflammatories, avoid forced motion, and a release with manipulation may still be needed at 4–6 months to regain bending.', 'AANA Knee ch. 5.']
      ),
      link('/topic/scopy-rehab-acl-guide', 'ACL rehabilitation')
    ] },
    { id: 'other', title: 'Graft and other problems', blocks: [
      facts(
        ['Infection is under 0.9%. It is a serious problem, so give antibiotics before the incision.', 'DeLee ch. 98; AANA Knee ch. 27.'],
        ['Graft failure is about 5%. The causes are tunnel placement, a new injury, and a missed injury.', 'DeLee ch. 98.'],
        ['Patellar fracture or patellar tendon rupture is rare with patellar tendon grafts. Front knee pain is common with them (quoted as 20–42%).', 'DeLee ch. 98.'],
        ['The saphenous nerve can be injured with hamstring harvest. Take care with the anteromedial portals.', 'DeLee ch. 98; AANA Knee ch. 1.'],
        ['Tunnel widening is more common with hamstring grafts, but clinical results are similar. The man-made grafts were dropped because of their complications.', 'DeLee ch. 98.'],
        ['Cartilage damage, DVT or lung clot, graft too long, full tunnel by accident, and tunnels that cross are the practical lists in the AANA chapters.', 'AANA Knee ch. 25, 27, 28.'],
        ['Acute reconstruction done with an early-motion protocol is fine. Wait for swelling to settle and motion to return.', 'DeLee ch. 98.'],
        ['Arthritis develops in time. No proof that reconstruction prevents it.', 'DeLee ch. 98.']
      ),
      link('/topic/scopy-acl-revision-guide', 'Revision ACL surgery'),
      link('/topic/scopy-multiligament-guide', 'Multiligament injuries: complications'),
      link('/topic/scopy-complications-nerve-vessel-guide', 'Nerve and vessel complications')
    ] }
  ]
});

/* ------------------------------------------------------------------ K37 */
export const scopyCompNerveVessel = pack({
  id: 'scopy-complications-nerve-vessel-guide', title: 'Meniscus, Nerve and Vessel Complications', place: 'scopyKneeAfter', updated: '2026-12-23',
  summary: 'The nerves and vessels at risk in knee arthroscopy and meniscus surgery, which portals and positions protect them, cartilage damage, fluid leaks, clots, and what to do after a knee dislocation',
  aliases: ['saphenous nerve', 'infrapatellar branch', 'peroneal nerve', 'popliteal artery', 'pseudoaneurysm', 'nerve injury knee arthroscopy', 'neuroma', 'compartment syndrome', 'fluid extravasation', 'DVT after arthroscopy', 'iatrogenic cartilage damage', 'tourniquet paresis', 'leg holder', 'ankle brachial index', 'ABI', 'knee dislocation vascular injury', 'meniscus repair complications', 'safe portals', 'complex regional pain syndrome'],
  badges: ['AANA Knee ch. 1, 6–9, 14', 'DeLee & Drez ch. 94, 108'],
  basis: 'AANA Knee ch. 1 (set-up and portals), ch. 6–9 (meniscus), ch. 14 · DeLee & Drez ch. 94 (Griffin, Hart, Thompson, Miller) and ch. 108 (Nassiri, Lawrence)',
  tagline: 'Most harm in knee arthroscopy is to the cartilage. Nerve and vessel injury is rare, but it is the serious kind. Know where each structure runs, place portals under vision, and keep the knee at a safe angle.',
  stats: [
    ['0.8–1.8%', 'Overall complication rate of knee arthroscopy', 'ok', 'AANA Knee ch. 14.'],
    ['Under 1%', 'Infection', 'ok', 'DeLee ch. 94: usually a break in sterile technique.'],
    ['About 30%', 'Popliteal artery injury in a complete knee dislocation', 'danger', 'DeLee ch. 108.']
  ],
  look: [
    ['Before: list the risks of this operation. Pad the other leg, and place the leg holder away from the nerve.', 'AANA Knee ch. 1: a leg holder on the other leg can squeeze the peroneal nerve.'],
    ['During a long case: feel the calf and thigh for tight fluid.', 'DeLee ch. 94; AANA Knee ch. 4.']
  ],
  act: [
    ['Make portals by seeing the needle first. Horizontal skin cuts and transillumination protect the saphenous branches.', 'AANA Knee ch. 1.'],
    ['Posterolateral portal: 90° is safe, 120° risks the peroneal nerve.', 'AANA Knee ch. 1.'],
    ['After a knee dislocation, check pulses and the ankle-brachial index, then a duplex scan.', 'DeLee ch. 108.']
  ],
  flags: [
    ['Pulse deficit or signs of ischaemia after a dislocation: surgery for blood flow, not more tests.', 'DeLee ch. 108.'],
    ['A tight calf during a plateau or eminence fracture scope: stop and check the pressure.', 'AANA Knee ch. 4.'],
    ['Numb patch after portals, or a painful scar: think of a neuroma.', 'AANA Knee ch. 6.']
  ],
  numbers: ['Knee dislocation: absence of a pulse proves a vessel lesion (specificity 91%), but a pulse does not exclude one (sensitivity 79%). An ankle-brachial index below 0.9 needs treatment (DeLee ch. 108).', 'Anterior dislocation: popliteal artery injured in about 40%. Posterior: about 44% (DeLee ch. 108).', 'Dry arthroscopy where possible lowers fluid leak and the risk of high compartment pressure (AANA Knee ch. 4).'],
  key: [
    ['The commonest serious harm is to cartilage, and it does not heal. Gentle hands and good portals prevent it.', 'DeLee ch. 94; AANA Knee ch. 6.'],
    ['The nerve at risk follows the portal: saphenous (medial side, anterior and posteromedial portals), peroneal (lateral side, posterolateral portal and leg holder).', 'AANA Knee ch. 1.'],
    ['A dislocated knee is a vessel injury until proved otherwise, even if it has gone back in.', 'DeLee ch. 108.']
  ],
  glance: [
    cards('Where the danger is', ['Zap', 'Saphenous', 'Medial side: portals and hamstring harvest', 'warn'], ['Zap', 'Peroneal', 'Lateral side: back portals, leg holder', 'warn'], ['Droplet', 'Popliteal artery', 'Behind the knee: pin or shaver, dislocation', 'danger'], ['Layers', 'Cartilage', 'The commonest harm', 'op']),
    sequence('After a knee dislocation', 'Pulses and ankle-brachial index', 'Hard signs: go to theatre for blood flow', 'Soft signs or doubt: duplex scan', 'ABI below 0.9 or abnormal scan: angiogram or CT/MR angiogram', 'Watch for a late problem'),
    dodont(['Pad the other leg and avoid a hip held straight', 'Look before you place a back portal'], ['Pass a pin or shaver posterior to the knee without seeing it', 'Wait for the pulse to “come back” in a dislocated knee'])
  ],
  mistakes: [
    ['A blind back portal', 'The popliteal vessels and the peroneal nerve are close posterior to the capsule.', 'Use a spinal needle, transilluminate, and keep the knee at 90°.'],
    ['Trusting a pulse after a dislocation', 'A pulse is present in many knees with an intimal tear, and clots can form later.', 'Measure the ankle-brachial index and get a duplex scan.'],
    ['Letting fluid run in a long, leaky case', 'Fluid escapes through a fracture or capsule and fills the calf.', 'Use low pressure and dry scope when you can, and feel the calf.']
  ],
  from: 'AANA Knee ch. 1, 2, 3, 4, 6, 7, 8, 9, 14; Griffin JW, Hart JA, Thompson SR, Miller MD, DeLee & Drez ch. 94; Nassiri N, Lawrence P, DeLee & Drez ch. 108.',
  refs: ['aana-knee-ch1', 'aana-knee-ch6', 'aana-knee-ch7', 'aana-knee-ch8', 'aana-knee-ch9', 'aana-knee-ch14', 'delee-4e-ch94', 'delee-4e-ch108', 'aana-knee-ch3', 'aana-knee-ch4', 'aana-knee-ch5'],
  verify: [
    'The complication numbers for meniscus resection and repair (overall rate, nerve irritation 9% against 2%, saphenous 22.2%, transplant 21.3%) are shown on the meniscus pages, not here. Different books give different rates and we link rather than repeat.',
    'The 30% (complete dislocations), 40% (anterior) and 44% (posterior) figures for popliteal artery injury come from different studies quoted in DeLee ch. 108. We show all three.',
    'The 0.8–1.8% overall rate comes from AANA ch. 14 and applies to arthroscopy for osteoarthritis. Other chapters give other ranges.',
    'Safe posterior portal distances (posteromedial 16–35 mm from the saphenous vein, posterolateral 40–52 mm from the peroneal nerve) are on the synovium page and come from AANA ch. 2.',
    'Practical advice on pulse checks is for the first look. Vascular management is the vascular surgeon’s job, not a scope technique.'
  ],
  parts: [
    { id: 'nerves', title: 'Nerves and portals', blocks: [
      quickFig('scopy-comp-k1_6', 'Saphenous nerve and its infrapatellar branch on the medial side of the right knee.', A1('1-6', '7')),
      facts(
        ['The infrapatellar branch of the saphenous nerve is the nerve most often injured. It runs behind the sartorius and passes to the anterior knee, and it can end medial or lateral to the patellar tendon.', 'AANA Knee ch. 1 and ch. 6.'],
        ['After standard portals 22.2% had sensory change in its area in one study. A painful neuroma can follow, even a regional pain syndrome. Desensitisation massage helps.', 'AANA Knee ch. 6.'],
        ['Protect it with horizontal portals, careful dissection in meniscus repair and hamstring harvest, and by transilluminating the skin with the scope.', 'AANA Knee ch. 1.'],
        ['Posteromedial portal: the saphenous nerve and vein are at risk. Place it under direct vision.', 'AANA Knee ch. 1 and ch. 2.'],
        ['The common peroneal nerve runs behind the biceps femoris tendon. Posterolateral portal: 2 cm above the lateral epicondyle and in front of the biceps tendon, knee at 90° (120° risks the nerve).', 'AANA Knee ch. 1.'],
        ['A leg holder on the non-operated leg can squeeze the peroneal nerve at the fibular neck. If the hip is held straight the femoral nerve can stretch. Pad the area, and put a pad under the thigh to keep the hip flexed.', 'AANA Knee ch. 1.'],
        ['A wide tourniquet cuff and short tourniquet time reduce tourniquet paresis. A leg holder can act as a tourniquet even without inflation.', 'DeLee ch. 94.']
      ),
      fig('scopy-comp-k1_5', 'Lateral side of the right knee: (A) the common peroneal nerve behind the biceps femoris tendon, and (B) around the fibular neck.', A1('1-5', '6')),
      link('/topic/scopy-portals-guide', 'Portals and safe zones'),
      link('/topic/scopy-positioning-guide', 'Positioning and leg holders')
    ] },
    { id: 'meniscus', title: 'Meniscus surgery', blocks: [
      facts(
        ['Meniscectomy: cartilage damage is the most likely complication. Low infection risk, but it can be a disaster. Vigilance is needed for the popliteal artery, tibial and peroneal nerves.', 'AANA Knee ch. 6.'],
        ['A tight medial compartment: release the MCL by needling rather than force the scope and scuff the cartilage. An MCL partial tear is treated with a brace.', 'AANA Knee ch. 6 and ch. 14.'],
        ['Repair: implant problems are the most common pitfall. Devices can abrade the cartilage, misfire, break and leave a loose fragment, or irritate the skin over the MCL and form a cyst.', 'AANA Knee ch. 7.'],
        ['If a repaired knee gets infected: keep the implant and sutures in place and wash the joint out urgently. The repair then fails more often.', 'AANA Knee ch. 7.'],
        ['Vessel lesions of repair: popliteal artery injury, pseudoaneurysm, arteriovenous fistula. Nerve lesions: direct or indirect injury and CRPS.', 'AANA Knee ch. 7.'],
        ['Root repair: hurt the meniscus with repeated shuttle passes, hurt the ACL or PCL through the notch, a non-anatomic medial root repair can speed up arthritis, and a careless guide pin can damage nerves and vessels posterior to the knee.', 'AANA Knee ch. 8.'],
        ['Transplant: capsule can be caught if the back sutures are too tight. Arthrofibrosis is a bigger worry than in a standard repair.', 'AANA Knee ch. 9.']
      ),
      link('/topic/scopy-meniscus-repair-guide', 'Meniscus repair: rates and rehab'),
      link('/topic/scopy-meniscus-decide-guide', 'Trim, repair or leave'),
      link('/topic/scopy-meniscus-transplant-guide', 'Transplant and failed repair'),
      link('/topic/scopy-meniscus-root-guide', 'Root tears')
    ] },
    { id: 'general', title: 'Cartilage, fluid, clots and infection', blocks: [
      facts(
        ['Cartilage scuffing is the commonest complication and does not fill in with time. Second-look scopes and animal studies show it is real. Risk falls with experience, good portals and gentle hands.', 'DeLee ch. 94.'],
        ['Fluid leak: place inflow cannulas with care, use pumps properly, and use a dry scope when possible. Fractures and torn capsule let fluid into the calf. Feel the calf. It is life-threatening if missed.', 'DeLee ch. 94; AANA Knee ch. 4.'],
        ['A synovial fistula is rare and usually closes with 7–10 days in a splint, and sometimes a delayed closure.', 'DeLee ch. 94.'],
        ['Capsular herniation: if the capsule is cut near a portal, fluid and tissue can bulge under the skin. It can be sore and ugly.', 'AANA Knee ch. 14.'],
        ['DVT or lung clot is uncommon but can be fatal. Risk factors: immobilisation, high BMI, a clotting history in the family or patient, and age. Use stockings and consider medicine in those at risk.', 'DeLee ch. 94; AANA Knee ch. 6.'],
        ['Other early problems: bleeding into the joint, effusion, synovitis, a painful regional syndrome, and a contracted infrapatellar fat pad.', 'AANA Knee ch. 14.'],
        ['Popliteal cyst surgery: a pseudoaneurysm of the popliteal artery has been reported. Study the MRI for how close the cyst is to the artery.', 'AANA Knee ch. 3.']
      ),
      link('/topic/scopy-fluid-guide', 'Fluid and pumps'),
      link('/topic/scopy-synovium-guide', 'Posterior portals and synovectomy')
    ] },
    { id: 'vessel', title: 'The dislocated knee and the artery', blocks: [
      facts(
        ['The popliteal artery is fixed above at the adductor hiatus and below at the soleus arch. A dislocation stretches it. The knee’s small collateral vessels are also injured.', 'DeLee ch. 108.'],
        ['Injured in about 30% of complete dislocations: about 40% of anterior and 44% of posterior ones.', 'DeLee ch. 108.'],
        ['The knee may already be back in place when you see it. The vessel risk is the same. A knee without bleeding into the joint can still have an artery injury.', 'DeLee ch. 108.'],
        ['Hard signs (pulse deficit with ABI under 0.5, signs of ischaemia, active bleeding, expanding haematoma, compartment syndrome): repair at once.', 'DeLee ch. 108.'],
        ['Soft signs (small stable haematoma, bleeding that has stopped, ankle pressure between 0.5 and 0.9, tibial nerve deficit): measure ABI and get a duplex scan. An ABI under 0.9 means injury needing surgery.', 'DeLee ch. 108.'],
        ['If imaging is needed for an ischaemic leg, do it in the theatre to save time. Angiography has false-negative (1–6%) and false-positive (2.4–7%) rates. Duplex has a sensitivity of 95% and specificity of 99%.', 'DeLee ch. 108.'],
        ['Intimal tears may not change blood flow at first, but they can clot later. Check again.', 'DeLee ch. 108.']
      ),
      table('Hard and soft signs', ['Hard (act now)', 'Soft (investigate)'], [
        ['No pulse with ABI under 0.5', 'Small haematoma that is not growing'],
        ['Signs of ischaemia', 'Bleeding that has stopped'],
        ['Active bleeding or expanding haematoma', 'Ankle pressure ABI 0.5–0.9'],
        ['Compartment syndrome', 'Tibial nerve deficit']
      ], 'Source: DeLee & Drez Table 108-1.'),
      link('/topic/scopy-multiligament-guide', 'Multiligament injuries'),
      link('/topic/scopy-complications-ligament-guide', 'ACL and ligament complications')
    ] }
  ]
});
