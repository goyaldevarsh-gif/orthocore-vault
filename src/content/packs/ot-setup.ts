import { CAMPBELL_HIP_FIG as HIP, SCOTT_FIG as SCOTT } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

const KURMIS = 'Courtesy: Kurmis AP, Lourens EC. J Orthop Surg Res. 2023;18:863, Figure 1. CC BY 4.0.';

export const otSetup = pack({
  id: 'ot-setup-guide', title: 'OT Setup: Mark, Position, Paint, Drape', place: 'perioperative', updated: '2026-12-23',
  summary: 'Everything between the ward and the first cut, for TKR and THR: marking, time-out, positioning, painting, draping, Ioban, retractors and washes',
  aliases: ['OT positioning', 'patient positioning', 'positioning for THR', 'positioning for TKR', 'lateral decubitus', 'side marking', 'site marking', 'skin marking', 'time out', 'surgical safety checklist', 'painting and draping', 'how to drape', 'how to paint', 'skin preparation', 'betadine', 'chlorhexidine', 'ioban', 'iodine drape', 'incise drape', 'stockinette', 'U drape', 'retractors', 'Hohmann', 'cobra retractor', 'instruments', 'instrument tray', 'limb position', 'knee flexion at each step', 'wash', 'when to wash', 'betadine wash', 'irrigation', 'normal saline wash'],
  badges: ['TKR and THR', 'WHO checklist', 'NICE NG125', 'Campbell', 'Scott'],
  basis: 'WHO Surgical Safety Checklist manual · NICE NG125 · WHO SSI guideline (2018) · Campbell (2021) ch. 3 and 7 · Scott, 3rd ed. ch. 2, 12, 13',
  tagline: 'Right patient, right side, still pelvis, dry skin, sealed field.',
  stats: [
    ['3 stops', 'Before anaesthesia, before the cut, before leaving', 'info', 'These are the three pauses of the WHO checklist. Each one catches a different kind of error.'],
    ['60 min', 'Antibiotic must be in before the cut', 'warn', 'The WHO checklist asks: given within the last 60 minutes? The drug must already be in the tissue when the skin is opened.'],
    ['3 min', 'Alcohol paint usually needs this long to dry', 'danger', 'Wet alcohol can catch fire, and a drape does not stick to wet skin. Hairy skin takes longer (New Zealand SSI programme).'],
    ['90°', 'Bend the knee to this angle to draw the TKR incision', 'ok', 'The skin moves about 1 cm outwards when the knee bends, because the tibia turns in. A line drawn on a straight knee can end on the tubercle (Scott).']
  ],
  look: ['Name, side, consent and X-ray must all say the same thing.', ['THR on the side: both anterior superior iliac spines (ASIS) in one vertical line.', 'If the pelvis is rolled, the cup guide lies to you. The cup then ends up with the wrong anteversion.']],
  act: [
    ['Mark the side on the ward, with the patient awake.', 'The patient is the last safety check. After sedation nobody can correct you.'],
    ['Move the hip or the knee through its full range before you paint.', 'If a support blocks the movement, you cannot test stability later.']
  ],
  flags: [
    ['Wet alcohol on the skin or in a pool: no diathermy.', 'The vapour burns with an almost invisible flame under the drapes.'],
    ['Hip support on the femoral triangle: move it.', 'It can press on the vessels and the nerve. It belongs on the pubis or the anterior superior iliac spine (ASIS) (Campbell).']
  ],
  numbers: ['TKR tourniquet: usually 250 mmHg (Scott).', 'Betadine wash: 0.35%, 3 minutes, before closure.'],
  key: [
    ['Positioning is the first step of the operation, not a job for someone else.', 'In a study of 104 hips on their side, the pelvis rolled by 9.5 degrees on average during surgery. A bad start adds to this.'],
    ['Paint does not work until it is dry.', 'Alcohol kills while it evaporates. Dry skin also holds the drape.'],
    ['Do not shave. Clip only if hair is in the way, just before surgery.', 'A razor leaves small cuts in which bacteria grow. NICE and WHO both advise against it.'],
    ['Ioban lowers the number of bacteria. It is not proven to lower infection.', 'Trials that counted germs were positive. Trials that counted infections were not.'],
    ['Know what every retractor is lying on.', 'Most nerve and vessel injuries in hip replacement come from a retractor or a stretch, not from the knife.']
  ],
  glance: [
    sequence('From the ward to the knife', 'Consent', 'Mark', 'Sign in', 'Antibiotic', 'Position', 'Clip', 'Paint', 'Dry', 'Drape', 'Time-out'),
    cards('Two positions', ['BedDouble', 'TKR: on the back', 'Foot support under the fattest part of the calf. Tourniquet high on the thigh.', 'info'], ['ArrowLeftRight', 'THR: on the side', 'Pelvis locked anterior and posterior. Bony points padded.', 'warn'], ['User', 'THR from the front: on the back', 'Front hip bone at the break of the table.', 'info']),
    dodont(['Use a permanent marker, near the incision', 'Check the pelvis again after moving the leg', 'Change outer gloves after draping'], ['Shave on the evening before', 'Let paint pool under the buttock or the cuff', 'Touch the skin while you stick the drape'])
  ],
  mistakes: [
    ['Fixing the pelvis loosely in a THR', 'The pelvis rolls forward when you pull the femur. The cup gets too little anteversion, and the hip may dislocate backwards.', 'Firm supports on the sacrum and the pubis or anterior superior iliac spine (ASIS). Check the cup against the transverse ligament as well.'],
    ['Draping while the skin is still wet', 'The drape lifts, and the open edge lets bacteria in. Fire risk with diathermy.', 'Wait until it is dry. Look at the skin fold and the hairy areas.'],
    ['Drawing the TKR incision with the knee straight', 'The scar can end on the tubercle, where the patient kneels.', 'Bend the knee to 90 degrees, then draw. Include old scars.']
  ],
  from: 'Campbell ch. 3, pp. 205, 207–214 and 221–224; Scott ch. 2, 12 and 13; WHO checklist manual; NICE NG125.',
  refs: ['who-checklist-2009', 'stahel-2009-marking', 'nice-ng125', 'who-ssi-2018', 'hqsc-skin-2014', 'icm-2013-operative', 'cochrane-drapes-2015', 'hesselvig-2020', 'incise-meta-2024', 'morrison-2016-prep', 'shohat-2022-iodine', 'calkins-2020-iodine', 'kurmis-2023-roll', 'campbell-2021-ch3', 'campbell-2021-ch7', 'scott-tka-3e-ch2', 'scott-tka-3e-ch12', 'scott-tka-3e-ch13', 'parvizi-pji-2014'],
  verify: [
    'Removed "1.5 cm" retractor width (no source). A 2023 cohort of 21,482 knees and hips (matched) found no difference between iodine and saline wash (SSI 0.25% against 0.23%): the wash evidence is mixed.',
    'WHO, NICE and HQSC texts were read through a web reader or a reprint, not from the printed guideline. Please check the exact wording in the current edition.',
    'Order of painting: the New Zealand programme says incision first, then the rest of the limb. That the groin and the toes are painted last is common theatre practice. We did not find it in the opened sources.',
    'The exact upper and lower limits of painting are not given in the books. Scott includes the foot. Campbell prepares the hip and the whole limb.',
    'Ioban: NICE prefers an iodophor drape if a drape is needed, WHO suggests no plastic incise drape at all, and the 2013 consensus gives no recommendation. All three are shown.',
    'Cochrane numbers are from its public summary. Its lower confidence limit for iodine drapes looks like a typing error there, so it is not quoted.',
    'Washes: NICE NG125 advises against wound irrigation to prevent infection. WHO suggests considering aqueous povidone-iodine. Both are shown.',
    'Wash volumes for a primary knee or hip are not fixed in any source that we opened.',
    'Retractor names differ between sets and hospitals. The tray list is our summary of the steps in Campbell and Scott, not a manufacturer’s list.',
    'Knee angles by step come from Scott, Campbell and Insall & Scott. The angle for the patellar cut and the closure differs between authors.'
  ],
  parts: [
    { id: 'mark', title: 'Mark and check', refs: ['who-checklist-2009', 'stahel-2009-marking', 'nice-ng125'], blocks: [
      p('Wrong-side surgery does not happen to careless people. It happens to busy people. Four short habits prevent it.'),
      how(
        ['Read the consent with the patient', 'Name, operation, side. Ask the patient to say the side.', 'An open question works better than “right knee, correct?”. Most people simply say yes.'],
        ['Look at the X-ray yourself', 'The marker, the date and the worn joint must match.', 'In both knees or both hips being bad, the wrong film is easy to pick up.'],
        ['Mark on the ward, before the patient moves', 'Permanent marker, at or near the incision, with your initials.', 'The mark must survive the paint. An ordinary pen washes off (Stahel 2009). It should be made by someone who will be at the operation.'],
        ['Mark what you will see', 'Not on a cast, a dressing or a sticker.', 'These are removed before the cut, and the mark goes with them.'],
        ['Draw the incision too', 'TKR: with the knee at 90 degrees. Join old scars into it.', 'The skin moves by about 1 cm between straight and bent (Scott).']
      ),
      table('The three stops (WHO)', ['When', 'Ask aloud'], [
        ['Sign in: before anaesthesia', 'Identity, side, consent. Site marked? Allergy? Airway risk? More than 500 mL blood loss expected?'],
        ['Time-out: before the cut', 'Names and roles. Patient, operation, side. Antibiotic in the last 60 minutes? X-rays on display? Sterility and implants confirmed? Critical steps?'],
        ['Sign out: before leaving', 'Operation recorded. Counts complete. Samples labelled. Equipment problems. Plan for recovery']
      ], 'WHO Surgical Safety Checklist, implementation manual.'),
      remember(['SIDE', 'Say it (patient), Image matches, Drawn with permanent ink, Everyone stops (time-out).'])
    ], more: [
      facts(
        ['Cut down through the stockinette over the drawn line and your initials.', 'Scott does exactly this. The covered leg looks the same on both sides, so the initials confirm the limb at time-out.'],
        ['TKR with a cuff: antibiotic in at least 10 minutes before inflation (Scott).', 'After inflation no blood, and no drug, reaches the knee.'],
        ['Open the implants only after you have read the label aloud.', 'NICE NG157 asks for one stop before implantation and one before closure, to avoid mixed sizes or sides.']
      ),
      link('/topic/preop-evaluation-guide', 'Pre-OT evaluation', 'Is the patient ready at all?')
    ] },
    { id: 'tkr-position', title: 'Position for TKR', refs: ['scott-tka-3e-ch2', 'campbell-2021-ch7', 'insall-6e-ch149', 'insall-6e-ch150'], blocks: [
      p('The patient lies on the back. The aim is simple: the knee must stay bent by itself, so that your assistant has two free hands.'),
      quickFig('scott-2-1-footrest', 'The support goes at the thickest part of the calf. With this, the knee holds itself in deep flexion.', SCOTT('2.1')),
      how(
        ['Level table, patient on the back', 'Body straight, both heels on the table.'],
        ['Cuff high on the thigh', 'Smooth padding below it. No paint may run under it.', 'Wrinkles and wet padding cause skin burns. In a short, thick thigh a cuff often does not work: keep a sterile one ready (Scott).'],
        ['Foot support at the fattest part of the calf', 'A round bar, or a rolled towel taped to the table.', 'This height fits the bend you will have after exposure, not the stiff knee you have now.'],
        ['Test it', 'Straight, then fully bent. The foot must rest without a hand.'],
        ['Pad the other leg', 'Heel and the lateral side of the knee.', 'The peroneal nerve lies just under the skin at the neck of the fibula.']
      ),
      table('How much bend, at which step?', ['Step', 'Knee', 'Why'], [
        ['Draw and cut the skin', '90° bent', 'Skin falls apart, bleeding points show, and the scar avoids the tubercle'],
        ['Release and remove osteophytes', 'Bent, tibia turned out', 'The medial side opens'],
        ['Bring the tibia forward', 'Fully bent, pulled forward, turned out', 'The plateau comes anterior to the femur'],
        ['Femoral cuts', '90° bent', 'The posterior tissues fall away from the saw'],
        ['Tibial cut', 'Fully bent, tibia in front', 'You see the whole plateau and can guard the back'],
        ['Flexion gap', '90° bent', 'This is where the posterior cuts are tested'],
        ['Extension gap', 'Fully straight', 'This is where the distal cut is tested'],
        ['Patellar cut', 'Straight or slightly bent', 'The extensor is loose, so the patella turns easily'],
        ['Patella tracking', 'Slowly from straight to full bend', 'A tilt shows only while it moves'],
        ['Tray rotation', 'Fully straight', 'Femur and tray must face each other when the patient walks'],
        ['Cement setting', 'Fully straight. Bend 30–45° once to clear cement', 'Straightening presses the cement in'],
        ['Closing the capsule', 'Straight (Scott)', 'Then bend: past 90° (Campbell), or let gravity bend it (Scott)'],
        ['Skin', 'About 40° bent (Campbell)', 'The skin edges line up']
      ], 'Scott ch. 2; Campbell ch. 7, pp. 438–454; Insall & Scott ch. 149 and 150.'),
      warn('Do not overstretch an empty knee into extension. With the trials out, nothing holds it, and the popliteal vessels are right behind.')
    ], more: [
      fig('scott-2-6-tibia-delivered', 'Full bend, forward pull and outward turn bring the tibia anterior to the femur. A bent Hohmann holds the lateral side open.', SCOTT('2.6')),
      facts(
        ['Bending for exposure protects nothing if you force it. Watch the tubercle.', 'A tight tendon can peel off its bone. Extend the exposure instead.'],
        ['Stiff or fused hip on the same side: drop the foot of the table and tilt the head down (Scott).', 'If the hip does not bend, the knee cannot bend either while the thigh lies flat.']
      ),
      link('/topic/tka-approaches', 'TKR approaches', 'What to do after the skin')
    ] },
    { id: 'thr-position', title: 'Position for THR', refs: ['campbell-2021-ch3', 'kurmis-2023-roll'], blocks: [
      p('Your cup guide measures from the floor and the table. It believes that the pelvis is perfectly on its side. So the pelvis is your real instrument: set it, lock it, and check it again.'),
      quickFig('kurmis-2023-lateral-supports', 'Lateral position. Red arrows: flat pad on the sacrum. Green arrows: round pad on the pubis.', KURMIS),
      how(
        ['Turn the patient onto the good side', 'One person at the head, one at the pelvis, one at the legs. Turn together.'],
        ['Stack the pelvis', 'Both anterior superior iliac spines (ASIS) in one vertical line. The cleft between the buttocks level with the floor.', 'This is a true side position. If the upper anterior superior iliac spine (ASIS) leans forward, you will place the cup with too little anteversion.'],
        ['Lock it anterior and posterior', 'Back: sacrum. Front: pubis or anterior superior iliac spine (ASIS).', 'Never on the femoral triangle: it can block the artery or press the nerve (Campbell, p. 205).'],
        ['Pad', 'Roll under the lower chest wall near the armpit. Lower knee and ankle, upper arm on a support.', 'The lower arm and the lower peroneal nerve carry the body weight.'],
        ['Move the hip', 'Bend it past 90 degrees, and turn it in. The supports must not touch the thigh.', 'If the support blocks you now, it will hide a dislocation later.'],
        ['Remember zero', 'Put knees and heels together and look at the leg lengths.', 'This is the picture you will compare with after the trial.']
      ),
      ifthen('Which position?', [
        ['Posterior or lateral approach', 'On the side', 'Fat falls away from the wound, and the femur is easy to reach.'],
        ['Direct anterior approach', 'On the back, anterior superior iliac spine (ASIS) at the break of the table', 'The foot end can be lowered to bring the femur up. The pelvis is also more reliable on the back (Campbell).'],
        ['Hardinge lateral approach', 'Side or back', 'Campbell accepts both. On the back, a small pad under the buttock lets the fat drop away.']
      ], 'Campbell ch. 3, pp. 205–206 and 221.'),
      fig('camp-hip-3-61-daa-position', 'Position for the direct anterior approach: the anterior superior iliac spine (ASIS) lies at the break of the table.', HIP('3.61', '222'))
    ], more: [
      table('What moves the pelvis during surgery', ['When', 'It moves', 'Result'], [
        ['Pulling the femur forward for the cup', 'Rolls forward', 'Cup guide gives too little anteversion'],
        ['Pulling or abducting the leg', 'Tilts along the body', 'Wrong inclination']
      ], 'Campbell ch. 3, p. 212.'),
      facts(
        ['In 104 hips, the pelvis rolled by 9.5 degrees on average, forward in 96% (Kurmis 2023).', 'About one hip in five moved more than 13 degrees. The authors quote that this can change the working anteversion by about 10 degrees.'],
        ['Never trust the guide alone. Look at the transverse ligament.', 'It moves with the pelvis, so it stays correct when the pelvis has rolled.']
      ),
      fig('camp-hip-3-50-femur-position', 'Preparing the femur from behind: bend, turn in and adduct until the shin is vertical.', HIP('3.50', '214')),
      fig('camp-hip-3-68-daa-table', 'Special table for the anterior approach. A hook lifts the femur.', HIP('3.68', '225'))
    ] },
    { id: 'paint', title: 'Paint', refs: ['nice-ng125', 'who-ssi-2018', 'hqsc-skin-2014', 'morrison-2016-prep', 'parvizi-pji-2014', 'scott-tka-3e-ch12'], blocks: [
      p('You cannot sterilise skin. You can only bring the number of bacteria down for the next two hours. Three things decide how well this works: the right solution, enough contact, and drying.'),
      how(
        ['Hair: leave it, or clip it', 'Electric clipper, in the theatre complex, just before painting.', 'Razors cut the skin. NICE and WHO advise against shaving.'],
        ['Hold the limb up', 'An assistant in sterile gloves holds the foot, or a leg holder does.', 'You must reach the posterior knee, or the buttock, without touching the bed.'],
        ['Start at the incision', 'Rub this area for about 30 seconds, then go to the rest of the limb.', 'The cleanest point is where the knife goes. Never return to it with a used swab.'],
        ['Go all the way round', 'TKR: from the cuff to the foot, foot included (Scott). THR: hip and the whole limb, from above the pelvic brim to the covered foot.', 'You will bend, turn and lift this leg. If a drape slips, the skin under it must be clean.'],
        ['Groin and toes last', 'Then throw the swab away.', 'These areas carry the most bacteria.'],
        ['Wait', 'Until it is dry: about 3 minutes, longer in hair and skin folds.', 'Alcohol kills while it dries. Wet alcohol is a fire risk with diathermy.'],
        ['Look for pools', 'Under the cuff, the buttock and in the groin. Dry them, and remove wet cloths.', 'Pools burn the skin, and they can burn for real.']
      ),
      table('Which solution?', ['Solution', 'Good', 'Weak point'], [
        ['Chlorhexidine in alcohol', 'First choice of WHO. Fast, and keeps working after it dries', 'Flammable. Not on mucosa'],
        ['Iodine in alcohol', 'As good for bacteria, and the drape sticks best', 'Flammable. Iodine allergy'],
        ['Povidone-iodine in water', 'Safe near mucosa, no fire risk', 'Slower. Drapes stick badly'],
        ['Alcohol alone', 'Fastest', 'No lasting effect: growth returns']
      ], 'WHO SSI guideline 2018; Springer & Parvizi ch. 3, p. 44.')
    ], more: [
      rec('WHO 2018, strong', 'Use an alcohol-based solution with chlorhexidine for skin preparation.', 'who-ssi-2018'),
      rec('NICE NG125', 'If diathermy will be used, let the antiseptic dry by evaporation and avoid pools of alcohol.', 'nice-ng125'),
      facts(
        ['Paint once more after draping, before the sticky drape goes on.', 'In a randomised trial of 600 joint replacements, a second paint lowered superficial infection from 6.5% to 1.8% (Morrison 2016).'],
        ['Showering with soap or chlorhexidine before surgery is part of the ward plan.', 'NICE also suggests nasal mupirocin with chlorhexidine wash where Staphylococcus aureus is the likely germ.']
      )
    ] },
    { id: 'drape', title: 'Drape, and what Ioban does', refs: ['scott-tka-3e-ch2', 'scott-tka-3e-ch12', 'campbell-2021-ch3', 'icm-2013-operative', 'cochrane-drapes-2015', 'hesselvig-2020', 'incise-meta-2024', 'nice-ng125', 'who-ssi-2018'], blocks: [
      p('A drape is a wall. Fluid that soaks through it brings bacteria with it. So the layers next to the wound must be waterproof.'),
      table('Drape a knee and a hip', ['Step', 'TKR', 'THR (on the side)'], [
        ['1', 'Large sheet under the lifted leg', 'Plastic U-drape: seal the groin and the buttock'],
        ['2', 'Waterproof stockinette, foot to cuff', 'Large sheets below, above, in front, behind'],
        ['3', 'Extremity sheet over the leg', 'Stockinette on the foot and leg, up the thigh'],
        ['4', 'Cut the stockinette over the drawn line. See the initials', 'Waterproof hip sheet with an opening'],
        ['5', 'Dry skin, then iodine drape over the field', 'Sterile side pocket if the leg will go over the edge']
      ], 'Scott ch. 2 and 12; Campbell ch. 3, p. 205. The order of the large sheets is our summary.'),
      otTips('Scott ch. 2 and 12; Campbell ch. 3, p. 205; 2013 consensus.',
        ['Roll, do not pull', 'The assistant holds the foot in a sterile towel. The stockinette is rolled from the foot up over the hand.'],
        ['Two layers', 'Cut the outer stockinette and mark the line. Then open the inner one and fold it to the sides.'],
        ['Bend, then stick', 'Put the sticky drape on with the knee bent, so that it does not peel when you bend later (our advice).'],
        ['Hands off the skin', 'Do not touch the skin while you stick the drape. Put on new outer gloves afterwards.'],
        ['Edges matter', 'If a drape lifts by more than a finger’s breadth, seal it again or remove the loose part.']
      ),
      table('Ioban: does it help?', ['Question', 'Answer', 'Source'], [
        ['What is it?', 'A sticky plastic film with iodine in the glue', 'n/a'],
        ['Fewer bacteria in the wound?', 'Yes. 10% against 15% of knees', 'Trial, 1187 knees (Hesselvig 2020)'],
        ['Same in pooled studies?', 'Yes. Odds almost halved (0.54)', '5 studies, 1655 joints (2024)'],
        ['Fewer infections?', 'Not shown', 'Cochrane 2015: iodine drape no effect'],
        ['Plain plastic drape?', 'Avoid. Slightly more infections (risk ratio 1.23)', 'Cochrane 2015; NICE'],
        ['May I skip it?', 'Yes. It is a choice, not a duty', 'WHO suggests no drape; 2013 consensus undecided']
      ]),
      warn('No iodine drape in iodine allergy. And never use it in place of good painting.')
    ], more: [
      rec('NICE NG125', 'Do not use plain plastic incise drapes routinely. If you need an incise drape, use one with iodophor, unless the patient has an iodine allergy.', 'nice-ng125'),
      rec('WHO 2018, conditional', 'The panel suggests not using plastic adhesive incise drapes, with or without antimicrobial properties.', 'who-ssi-2018'),
      facts(
        ['Why do they disagree?', 'Infection after joint replacement is rare. A trial needs many thousands of patients to show a difference, and none was that large. So one group trusts the bacteria count, and the other waits for infections.'],
        ['When is it useful?', 'It seals the skin edge, keeps the stockinette in place and stops the wound from touching skin. In obese or sweaty skin it lifts, and then it does harm.']
      )
    ] },
    { id: 'retractors', title: 'Retractors and the tray', refs: ['campbell-2021-ch3', 'scott-tka-3e-ch2', 'scott-tka-3e-ch13', 'insall-6e-ch149'], blocks: [
      p('A retractor has two jobs: to show, and to protect. Before you pull, ask what lies under the tip.'),
      table('TKR', ['Retractor', 'Where', 'Job and danger'], [
        ['Z-retractor', 'Lateral side first, then medial', 'Shows the patellofemoral ligament and the medial meniscus'],
        ['Bent Hohmann', 'Just outside the lateral meniscus, on the tibia', 'Holds the patella and the lateral side. It stays there for the whole operation'],
        ['Fork (PCL) retractor', 'Behind the tibia, one prong on each side of the PCL', 'Brings the tibia forward. Keep the tip on bone: the popliteal artery is behind'],
        ['Flat metal retractor, wide enough to cover the MCL', 'Between the MCL and the bone, exactly at the level of the cut', 'Protects the MCL from the saw'],
        ['Laminar spreader', 'In the gap, one on each side', 'Opens the gap and shows the back']
      ], 'Scott ch. 2 and 13; Insall & Scott ch. 149.'),
      fig('scott-2-36-tibial-exposure', 'The best view of the tibia: medial retractor, lateral bent Hohmann, and a fork behind.', SCOTT('2.36')),
      fig('scott-13-5-mcl-retractor', 'The retractor stands between the MCL and the saw during the posterior femoral cut.', SCOTT('13.5')),
      table('THR, posterior approach', ['Retractor', 'Where', 'Danger'], [
        ['Charnley self-retaining', 'Under the fascia lata, at the trochanter', 'Do not catch the sciatic nerve behind'],
        ['Blunt cobra or Hohmann, two', 'Above and below the neck, around the capsule', 'Stay on the capsule'],
        ['Curved cobra or Hohmann, front', 'Between the anterior rim and the psoas tendon, near the level of the anterior superior iliac spine (ASIS)', 'Over the psoas it can injure the femoral nerve and vessels. Lower is more dangerous'],
        ['Inferior retractor', 'Under the transverse ligament', 'Bleeding from the obturator branch'],
        ['Broad flat femoral elevator', 'Under the proximal femur', 'Guard the gluteus medius']
      ], 'Campbell ch. 3, pp. 208–213. The obturator remark is our addition.'),
      link('/topic/thr-approaches-guide', 'Posterior approach step by step, with the retractors in place'),
    ], more: [
      fig('camp-hip-3-63-daa-retractors', 'Direct anterior approach. B, one retractor below the transverse ligament, and one at the back to push the femur away.', HIP('3.63', '224')),
      table('Direct anterior approach', ['Retractor', 'Where', 'Danger'], [
        ['Two blunt curved', 'Above and below the neck: outside the capsule first, then inside', 'n/a'],
        ['Pointed, anterior rim', 'Under the rectus, just below the front inferior spine', 'Femoral nerve and vessels. Bend the hip a little to relax the rectus'],
        ['Pronged, trochanter', 'Over the tip of the greater trochanter', 'Too much force can break it']
      ], 'Campbell ch. 3, p. 222.'),
      table('The tray', ['Open now', 'Keep ready, not opened'], [
        ['Saw with wide and narrow blades, drills, pulse lavage, suction', 'Final implants, until sizes are read aloud'],
        ['TKR: rod and ankle guides, cutting blocks, spacer blocks, trials, spreaders, patellar clamp, caliper', 'Longer stem, wedges, a more constrained insert, screws with washers, suture anchors'],
        ['THR: reamers, cup trials, box chisel, canal finder, broaches, trial necks and heads', 'Cerclage wires or cables, longer stem, screws, lipped or dual mobility liner'],
        ['Cemented: gun, nozzle, restrictor, mixer, brush, spare cement', 'Second cement mix']
      ], 'Our summary of the steps in Campbell ch. 3 and 7 and Scott ch. 2 and 13.'),
      fig('camp-hip-3-69-retractors', 'Long curved acetabular retractors, an angled cup holder (A) and a lighted retractor (B).', HIP('3.69', '226')),
      link('/checklists/tkr-theatre', 'TKR: checks before closing'),
      link('/checklists/thr-theatre', 'THR: checks before closing')
    ] },
    { id: 'wash', title: 'Wash: when, and with what', refs: ['campbell-2021-ch3', 'campbell-2021-ch7', 'parvizi-pji-2014', 'who-ssi-2018', 'nice-ng125', 'shohat-2022-iodine', 'calkins-2020-iodine', 'icm-2013-operative', 'insall-6e-ch150'], blocks: [
      p('There are three washes, and each one has its own reason. Do not mix them up.'),
      table('The three washes', ['When', 'What', 'Why'], [
        ['1. After the cuts, before cement', 'Pulse lavage with saline on the bone, then dry', 'Clears fat, blood and dust, so that cement can enter the bone'],
        ['2. After cement has set', 'Saline. Look and feel for loose bone and cement', 'Loose grains scratch the plastic'],
        ['3. Before closing', 'Dilute povidone-iodine 0.35% for 3 minutes, then rinse with saline', 'Fewer bacteria on the implant']
      ], 'Campbell ch. 3, p. 219 and ch. 7, p. 454; Calkins 2020; Shohat 2022.'),
      how(
        ['Make 0.35%', '17.5 mL of 10% povidone-iodine in 500 mL saline.', 'Simple dilution: 1.75 g in about 500 mL is 0.35%. Check the strength on your own bottle: some are 5% or 7.5%, and scrub with soap must not be used.'],
        ['Pour, and wait 3 minutes by the clock', 'Cover all metal and all tissue.', 'The iodine needs contact time.'],
        ['Rinse', 'Saline until it is clear.', 'Iodine that stays can harm cartilage and healing cells.']
      ),
      table('Does the betadine wash work?', ['Study', 'Result'], [
        ['Trial, 478 non-infected revision hips and knees', 'Infection at 90 days: 0.4% with iodine, 3.4% with saline'],
        ['31 331 primary hips and knees, looking back', '0.6% with iodine, 1.3% with saline (Shohat 2022)'],
        ['WHO 2018', 'Suggests considering it (conditional)'],
        ['NICE NG125', 'Advises against wound irrigation to prevent infection']
      ], 'Calkins 2020; Shohat 2022; WHO; NICE.'),
      warn('No antibiotic in the wash fluid. WHO suggests not to. It gives no proven gain, and it can disturb healing.')
    ], more: [
      table('Pulse lavage: gain and price', ['Gain', 'Price'], [
        ['Cement goes deeper into the bone', 'High pressure can push bacteria into bone and hurt muscle'],
        ['Removes more bacteria and dust than a bulb syringe', 'Splash: cover the field and wear eye protection'],
        ['Less marrow pressed into the blood when you cement a stem', 'Needs a machine and more fluid']
      ], 'Springer & Parvizi ch. 3, p. 47; Campbell ch. 3, p. 219; Di Maria 2024. The splash remark is ours.'),
      facts(
        ['Use pulse lavage on cut bone, and low pressure on soft tissue.', 'Bone needs it for the cement. Muscle is easily damaged by high pressure.'],
        ['Cementless parts: do not wash away good cancellous bone just before you implant.', 'Campbell tells you to remove loose debris but not to disturb the prepared bed. Scott leaves out pulse lavage in cementless fixation.'],
        ['Infected joint: about 9 litres of saline, then new gowns, gloves, instruments and drapes.', 'The first set-up is contaminated. This is the routine described in the infection books for debridement.']
      ),
      link('/topic/cementing-guide', 'Cementing, complete', 'What happens after the wash'),
      pearl('One sentence to remember: wash the bone for the cement, wash the joint for the plastic, wash the wound for the bacteria.')
    ] }
  ]
});
