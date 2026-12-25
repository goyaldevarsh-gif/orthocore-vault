import { DELEE_SM_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const D87 = (f: string, pg: string) => DELEE_SM_FIG(87, 'McMillan S, Buconi B, Montano M', f, pg);
const D88 = (f: string, pg: string) => DELEE_SM_FIG(88, 'Guanche CA', f, pg);

export const sportsContusion = pack({
  id: 'sports-contusion-guide', title: 'Muscle Contusion and Myositis Ossificans', place: 'sportsMuscle', updated: '2026-12-24',
  summary: 'Thigh and hip contusions: grade by knee flexion at 48 hours, flex the knee to 120° early, thigh pad return, hip pointer, myositis ossificans and thigh compartment syndrome',
  aliases: ['quadriceps contusion', 'thigh contusion', 'charley horse', 'dead leg', 'cork thigh', 'hip pointer', 'iliac crest contusion', 'myositis ossificans', 'heterotopic ossification muscle', 'Jackson and Feagin', 'thigh pad', 'groin contusion', 'thigh compartment syndrome', 'knee flexion 120'],
  badges: ['DeLee & Drez ch. 87'],
  basis: 'DeLee & Drez 4e ch. 87 (McMillan, Buconi, Montano), contusions section',
  tagline: 'Grade a thigh contusion by how far the knee bends 48 hours later. Hold the knee bent to 120° early, ice and compress, then move. Watch for a hard lump: myositis ossificans.',
  stats: [
    ['Over 90° / 45 to 90° / under 45°', 'Knee flexion at 48 hours: mild, moderate, severe', 'info', 'DeLee ch. 87, Jackson and Feagin grading.'],
    ['120°', 'Hold the knee flexed for 24 hours (up to 48 hours if severe)', 'op', 'DeLee ch. 87: military studies gave the quickest return.'],
    ['9% to 14%', 'Severe contusions that go on to myositis ossificans', 'warn', 'DeLee ch. 87, complications.']
  ],
  look: [
    ['Knee flexion at 48 hours is the grade. Compare the other thigh for firmness and swelling.', 'DeLee ch. 87: range of motion best matches severity and return time.'],
    ['A tense, very painful thigh with a growing swelling: think compartment syndrome.', 'DeLee ch. 87.']
  ],
  act: [
    ['Moderate or severe: knee flexed to 120° in a locked hinged brace, wrap or splint, ice and compression for the first 24 to 48 hours.', 'DeLee ch. 87, decision-making principles.'],
    ['Then active, pain-free movement. NSAIDs for a short time only.', 'DeLee ch. 87.'],
    ['Contact sport only when the thigh is soft and not tender, and in a thigh pad with a ring.', 'DeLee ch. 87, return to play.']
  ],
  flags: [
    ['Firm mass not shrinking by day 7 to 10, or worse at 14 to 21 days: repeat the X-ray.', 'DeLee ch. 87.'],
    ['No massage or forced stretching of a deep contusion. They feed myositis ossificans.', 'DeLee ch. 87.']
  ],
  numbers: ['Recovery fell from 56 to 19 days (moderate) and 72 to 21 days (severe) with early 120° flexion in military studies', 'Non-contact training at about 10 to 14 days, full contact at 3 to 4 weeks'],
  key: [
    ['Knee flexion at 48 hours grades the injury and predicts return. Imaging has not been shown to do better.', 'DeLee ch. 87.'],
    ['Early flexion to 120° then early active motion gave the fastest recovery and lowered myositis ossificans risk.', 'DeLee ch. 87, Ryan and colleagues.'],
    ['Operate only for compartment syndrome or a mature symptomatic bone lump, and not before about 12 months.', 'DeLee ch. 87, operative treatment.']
  ],
  glance: [
    cards('Grade by flexion at 48 hours', ['CheckCircle2', 'Mild', 'Bends over 90°', 'ok'], ['AlertTriangle', 'Moderate', '45° to 90°', 'warn'], ['ShieldAlert', 'Severe', 'Under 45°', 'danger']),
    sequence('Thigh contusion', 'Rule out compartment syndrome', 'Flex the knee to 120° and ice', 'Re-check at 24 to 48 hours', 'Active pain-free motion', 'Non-contact, then contact with a thigh pad'),
    dodont(['Bend the knee to 120° early', 'Re-examine at 24 to 48 hours', 'Pad with a ring before contact'], ['Massage a deep bruise', 'Stretch it forcefully', 'Send back to contact with a firm tender thigh'])
  ],
  mistakes: [
    ['Massaging or stretching a deep thigh bruise', 'It adds bleeding and feeds bone forming inside the muscle (myositis ossificans).', 'Ice, compression and early gentle active motion (DeLee ch. 87).'],
    ['Straightening the knee to rest it', 'The quickest recoveries came when the knee was held at 120° for the first day.', 'Splint at 120° for 24 to 48 hours, then move (DeLee ch. 87).'],
    ['Missing a compartment syndrome', 'A tense thigh with rising pain is an emergency, even in sport.', 'Examine repeatedly in the first 48 hours; see the trauma compartment page.']
  ],
  from: 'DeLee JC, Drez D Jr, Miller MD. Orthopaedic Sports Medicine 4e, ch. 87 (McMillan S, Buconi B, Montano M).',
  refs: ['delee-4e-ch87'],
  verify: [
    'Most outcome data are from military studies and case series. DeLee says no level I or II studies exist.',
    'The NSAID advice for myositis ossificans rests on animal studies and hip replacement data, not trials in contusions (DeLee ch. 87).',
    'Compartment pressure cut-offs differ between studies (30 mm Hg, 45 mm Hg, or within 30 of diastolic). Some authors treat sports thigh compartment syndrome without surgery. DeLee shows both views.'
  ],
  parts: [
    { id: 'assess', title: 'Assess and grade', blocks: [
      quickFig('sp-thigh-pad-ring', 'A thigh pad with a ring over the bruised area, worn when contact sport restarts.', D87('87-2', '1008')),
      table('Jackson and Feagin grade (quadriceps contusion)', ['Grade', 'Knee flexion at 48 hours', 'Meaning'], [
        ['Mild', 'More than 90°', 'Can often keep training with motion and NSAIDs'],
        ['Moderate', '45° to 90°', 'Antalgic gait, swollen, ecchymosis'],
        ['Severe', 'Less than 45°', 'Possible palpable defect; highest risk of myositis ossificans']
      ], 'Source: DeLee & Drez Table 87-1.')
    ], more: [
      facts(
        ['Gait first. Then a tender, swollen, often bruised thigh, compared with the other side. A firm thigh goes with a longer recovery.', 'DeLee ch. 87, physical examination.'],
        ['X-ray at the start only to exclude a fracture. Repeat at 2 to 4 weeks if a firm mass is felt.', 'DeLee ch. 87, imaging.'],
        ['MRI and ultrasound show oedema and bleeding but have not been shown to predict return better than the flexion grade.', 'DeLee ch. 87.']
      )
    ] },
    { id: 'treat', title: 'Treat and return to play', blocks: [
      table('Which one, and when', ['Grade', 'First 24 to 48 hours', 'Then'], [
        ['Mild', 'Ice, gentle motion, NSAID', 'Can continue sport as pain allows'],
        ['Moderate', 'Knee flexed to 120° in a locked hinged brace or wrap, ice, compression', 'Active pain-free motion; non-contact at about 10 to 14 days'],
        ['Severe', 'As moderate, flexion up to 48 hours; crutches until quadriceps control', 'Physio, electrical stimulation; contact at 3 to 4 weeks with a ring pad']
      ], 'Source: DeLee & Drez ch. 87, authors’ preferred technique and decision-making principles.'),
      pearl('Full contact only when the thigh is soft, not tender, and a pad with a ring is worn.')
    ], more: [
      facts(
        ['After the first period of flexion, start active pain-free motion. Aim for more than 120° as soon as possible.', 'DeLee ch. 87.'],
        ['NSAIDs help pain and swelling at first. Long use is discouraged. For severe contusions with a firm mass not shrinking by 7 to 10 days, NSAIDs may be used to prevent bone forming in muscle.', 'DeLee ch. 87.'],
        ['Aspiration or decompression of a thigh haematoma has been reported, with no literature to support it.', 'DeLee ch. 87.']
      )
    ] },
    { id: 'hipp', title: 'Hip pointer and groin contusion', blocks: [
      facts(
        ['Hip pointer (iliac crest contusion): a fall or blow to the crest. Antalgic gait, pain on the pelvic brim and with side-to-side movement.', 'DeLee ch. 87, iliac crest contusion.'],
        ['X-ray only to rule out a fracture or, in adolescents, an avulsion.', 'DeLee ch. 87.'],
        ['PRICE and crutches for a few days. Painless motion from day 3. NSAIDs for 5 to 7 days. Return to play in about 2 to 4 weeks after sport drills and strength testing.', 'DeLee ch. 87.'],
        ['A cortisone injection is sometimes used but its risks must be weighed.', 'DeLee ch. 87.'],
        ['Groin contusion (adductors, soccer and cycling): same care, but look for phlebitis or thrombosis. Ultrasound finds them.', 'DeLee ch. 87.']
      )
    ] },
    { id: 'mo', title: 'Myositis ossificans', blocks: [
      facts(
        ['Bone forms inside a muscle haematoma. It can start from 1 week and shows on X-ray from about 3 weeks.', 'DeLee ch. 87.'],
        ['It presents 1 to 2 weeks after the injury with a swelling that grows, warmth, pain and less motion. ESR and alkaline phosphatase can be raised.', 'DeLee ch. 87.'],
        ['Risks: knee flexion under 120° early, football, a previous quadriceps injury, treatment delayed more than 3 days, and a knee effusion.', 'DeLee ch. 87, Ryan and colleagues.']
      ),
      warn('Avoid massage and manipulation. Passive range of motion waits at least 3 to 6 months. Surgery is for lost motion once the bone has matured on a three-phase bone scan, usually after 12 to 24 months, and it can recur.')
    ] },
    { id: 'comp', title: 'Thigh compartment syndrome', blocks: [
      facts(
        ['Rare. Most authors advise emergency fasciotomy. A few reports managed sports cases without surgery.', 'DeLee ch. 87.'],
        ['Pressure thresholds quoted: 30 mm Hg, 45 mm Hg, or within 30 mm Hg of the diastolic pressure.', 'DeLee ch. 87.']
      ),
      link('/topic/trauma-compartment-guide', 'Acute compartment syndrome', 'Trauma track: signs, pressures, fasciotomy')
    ] }
  ]
});

export const sportsStrain = pack({
  id: 'sports-strain-guide', title: 'Muscle Strain: Grades, Quadriceps, Adductor, Hamstring', place: 'sportsMuscle', updated: '2026-12-24',
  summary: 'Muscle strain grades I to III, MRI patterns, quadriceps strain and its rehab phases, adductor strain, and the hamstring from belly strain to proximal avulsion, with when to scan and when to refer',
  aliases: ['hamstring strain', 'hamstring tear', 'proximal hamstring avulsion', 'sickle sign', 'quadriceps strain', 'rectus femoris strain', 'adductor strain', 'groin strain', 'pulled muscle', 'muscle tear', 'grade 1 grade 2 grade 3 strain', 'myotendinous junction', 'ischial avulsion', 'hurdler fracture', 'rehab phases quadriceps'],
  badges: ['DeLee & Drez ch. 87, 88', 'MRI for Orthopaedic Surgeons ch. 7'],
  basis: 'DeLee & Drez 4e ch. 87 (strains) and ch. 88 (Guanche, hamstring) · MRI for Orthopaedic Surgeons ch. 7',
  tagline: 'Most strains are tears at the muscle-tendon junction of a two-joint muscle during an eccentric load. Grade it, scan only when it changes the plan, and never miss a proximal hamstring avulsion.',
  stats: [
    ['30% to 50%', 'Share of all athletic injuries that are muscle strains', 'info', 'DeLee ch. 87, strains.'],
    ['Over 90%', 'Hamstring injuries that happen without contact', 'info', 'DeLee ch. 88.'],
    ['2 cm', 'Retraction at which a two-tendon proximal hamstring tear is treated like a complete one', 'warn', 'DeLee ch. 88, decision-making principles.']
  ],
  look: [
    ['Grade I: few fibres, little strength loss, no defect. Grade II: more tearing, some weakness, maybe a defect. Grade III: complete tear or avulsion, defect often felt.', 'DeLee ch. 87, Table 87-2.'],
    ['Hamstring: prone with the knee slightly bent. Feel the whole posterior thigh and the ischium. A fresh bruise or defect points to a tear.', 'DeLee ch. 88, physical examination.']
  ],
  act: [
    ['PRICE and stretch pain-free in the first 24 to 48 hours. Start isometrics at day 3 to 5.', 'DeLee ch. 87, treatment options.'],
    ['Teenager with sudden ischial pain after a sprint: X-ray the pelvis for an avulsion.', 'DeLee ch. 88, imaging.'],
    ['Palpable defect, popping, bruising over the posterior hip: MRI and refer.', 'DeLee ch. 88.']
  ],
  flags: [
    ['Complete three-tendon avulsion, or two tendons retracted 2 cm or more: acute repair in an active patient.', 'DeLee ch. 88.'],
    ['Central tendon of the rectus on MRI means a longer rehab.', 'DeLee ch. 87.']
  ],
  numbers: ['Soccer: 32% quadriceps, 28% hamstring, 19% adductor, 12% gastrocnemius', 'NFL hamstring reinjury 16.5%', 'Ultrasound found 58% of complete hamstring tears, MRI 100% (21 patients)'],
  key: [
    ['Strain is a tear at the muscle-tendon junction of a fast-twitch, two-joint muscle during an eccentric contraction.', 'DeLee ch. 87.'],
    ['Imaging adds little for an ordinary strain. Use it for adolescents (avulsion), a suspected complete tear, or when recovery stalls.', 'DeLee ch. 87, 88.'],
    ['Return is by phase and criteria, not by date. Strains reinjure when return is rushed.', 'DeLee ch. 87.']
  ],
  glance: [
    cards('By muscle', ['Activity', 'Quadriceps', 'Rectus femoris, kicking and sprinting', 'info'], ['Ruler', 'Hamstring', 'Sprinting; check the ischium', 'warn'], ['MoveHorizontal', 'Adductor', 'Push-off and side cuts', 'info']),
    sequence('Strain recovery phases', 'RICE, NSAID', 'Isometric', 'Isotonic', 'Isokinetic', 'Running, plyometrics, jumping', 'Sport-specific training'),
    dodont(['Grade and map the tear', 'Image adolescents with ischial pain', 'Pass phase by phase'], ['Scan every pulled muscle', 'Return by date alone', 'Miss a large retracted hamstring tear'])
  ],
  mistakes: [
    ['Calling a proximal hamstring avulsion a strain', 'Complete or large partial tears do worse without repair and cannot be seen without a scan.', 'Look for a defect and bruising; MRI in all three planes (DeLee ch. 88).'],
    ['Missing an ischial apophyseal avulsion in a teenager', 'Radiographs find it; it changes the plan.', 'AP pelvis and lateral hip when pain follows a sprint in a young athlete (DeLee ch. 88).'],
    ['Returning by calendar date', 'Reinjury is common and one literature review found a previous injury the greatest risk factor.', 'Pass each rehab phase on criteria (DeLee ch. 87, 88).']
  ],
  from: 'DeLee & Drez 4e ch. 87 (McMillan S, Buconi B, Montano M) and ch. 88 (Guanche CA); MRI for Orthopaedic Surgeons ch. 7.',
  refs: ['delee-4e-ch87', 'delee-4e-ch88', 'mri-ortho-hip'],
  verify: [
    'DeLee ch. 88 gives no muscle-belly hamstring rehab protocol. The phases shown are the quadriceps phases of Table 87-3. Hamstring belly rehab and return tests will be added when an opened source gives them.',
    'Only the first part of the adductor section of ch. 87 was used.',
    'Return-to-play times in DeLee are the authors’ own plans; DeLee says criteria still need standardising.'
  ],
  parts: [
    { id: 'grade', title: 'Grade the strain', blocks: [
      quickFig('sp-quad-strain-mri', 'Axial T2 MRI of the thighs: increased fluid in the right rectus femoris, a quadriceps strain.', D87('87-5', '1011')),
      table('Clinical grading of strains', ['Grade', 'Tearing', 'Strength loss', 'Pain', 'Defect'], [
        ['I', 'Minor', 'Minimal or none', 'Mild', 'Absent'],
        ['II', 'Moderate', 'Moderate to severe', 'Moderate to severe', 'Possible'],
        ['IIIA', 'Severe', 'Severe', 'Severe', 'Often (complete rupture of the muscle-tendon unit)'],
        ['IIIB', 'Severe', 'Severe', 'Severe', 'Often (avulsion fracture at origin or insertion)']
      ], 'Source: DeLee & Drez Table 87-2.')
    ], more: [
      facts(
        ['MRI grade I: a feathery pattern of high signal from oedema and bleeding between fibres.', 'MRI for Orthopaedic Surgeons ch. 7.'],
        ['MRI grade II: a partial tear without retraction, often with a haematoma at the muscle-tendon junction.', 'MRI for Orthopaedic Surgeons ch. 7.'],
        ['MRI grade III: complete rupture of the muscle-tendon unit.', 'MRI for Orthopaedic Surgeons ch. 7.'],
        ['In adolescents the origin can avulse (grade IIIB): hamstring at the ischium, rectus femoris at the AIIS, sartorius at the ASIS, iliopsoas at the lesser trochanter.', 'MRI for Orthopaedic Surgeons ch. 7.']
      )
    ] },
    { id: 'quad', title: 'Quadriceps strain', blocks: [
      facts(
        ['The rectus femoris is the only two-joint quadriceps muscle and is the one usually strained, often at the distal junction.', 'DeLee ch. 87.'],
        ['Weak hip flexion points to rectus. Weak knee extension with the hip extended points to vastus. Rectus recovers more slowly.', 'DeLee ch. 87, physical examination.'],
        ['Ultrasound and MRI help predict recovery. MRI for a recreational athlete only if no better after 2 to 3 weeks or if the strain is older than 8 weeks.', 'DeLee ch. 87, imaging.'],
        ['Surgery only for a total or near-total tear, a bone avulsion, a large haematoma that does not settle, or pain that persists. One report gave return at 9 months after rectus reattachment.', 'DeLee ch. 87.']
      ),
      table('Treatment phases', ['Phase', 'Activity'], [
        ['I', 'RICE, NSAIDs'], ['II', 'Isometric exercises'], ['III', 'Isotonic exercises'], ['IV', 'Isokinetic exercises'], ['V', 'Running, plyometrics, jumping'], ['VI', 'Sport-specific training']
      ], 'Source: DeLee & Drez Table 87-3.')
    ] },
    { id: 'ham', title: 'Hamstring: belly strain to avulsion', blocks: [
      fig('sp-hamstring-avulsion-mri', 'Coronal T2 MRI: complete three-tendon avulsion of the proximal hamstring from the ischial tuberosity (T), with a large haematoma.', D88('88-3', '1017')),
      fig('sp-hamstring-sickle-sign', 'Coronal T2 MRI: the sickle sign, fluid in the ischial bursa from a partial insertional tear (IT = ischial tuberosity).', D88('88-4', '1017')),
      table('Which one, and when', ['Finding', 'Likely', 'Plan'], [
        ['Pain in the muscle belly, no defect', 'Strain (most hamstring injuries, 90% of 170 cases)', 'Rehab by phases'],
        ['Teenager, sudden ischial pain after sprint', 'Apophyseal avulsion', 'X-ray pelvis; refer if displaced'],
        ['Pop, bruising, weakness, defect at the ischium', 'Proximal tendon tear', 'MRI in three planes; refer'],
        ['All three tendons, or two with 2 cm or more retraction', 'Complete-equivalent tear', 'Acute repair if active'],
        ['One or two tendons with under 2 cm retraction', 'Partial tear', 'Rehab; repair if it fails']
      ], 'Source: DeLee & Drez ch. 88.')
    ], more: [
      facts(
        ['Previous hamstring injury was the greatest risk factor for reinjury in one review. Age was an independent risk factor.', 'DeLee ch. 88.'],
        ['Sciatic-type tingling can come from haematoma pressure or scar around the nerve.', 'DeLee ch. 88.'],
        ['Ultrasound-guided steroid injection for tendinosis gave relief in up to 50% at 1 month.', 'DeLee ch. 88.'],
        ['Complete rupture treated without repair: 83% of water skiers had cramping or pulling. Hamstring and quadriceps strength deficits were 61% and 23%.', 'DeLee ch. 88.'],
        ['Surgery is also considered for ischial pain that persists after 6 weeks of physio and two ultrasound-guided injections.', 'DeLee ch. 88.']
      )
    ] },
    { id: 'adductor', title: 'Adductor strain', blocks: [
      facts(
        ['The commonest groin injury in athletes. Forced push-off or side-to-side movement in soccer, hockey, rugby, martial arts and football. Reported incidence 13% to 43%.', 'DeLee ch. 87, adductor strains.'],
        ['MRI grades adductor strains in the same three degrees.', 'MRI for Orthopaedic Surgeons ch. 7.']
      ),
      table('Groin pain that is not an adductor strain (DeLee & Drez ch. 88)', ['Cause', 'Where it hurts', 'What sets it off'], [
        ['Adductor strain', 'Medial groin, at the adductor longus junction', 'Resisted hip adduction; side-to-side movement'],
        ['Osteitis pubis', 'Over the pubic tubercle or inguinal ring', 'Sit-ups'],
        ['Athletic pubalgia', 'Over the pubic tubercle', 'Resisted sit-up, Valsalva (cough or strain)'],
        ['Hernia', 'Inguinal region', 'Do an inguinal hernia examination'],
        ['Stress fracture', 'Groin; named in the differential', 'The standing X-ray is the first test']
      ], 'DeLee & Drez ch. 88. Groin pain in 27% to 90% of athletes has more than one cause, so examine for all of these.'),
      how(
        ['Examine', 'Feel the whole medial groin for tenderness, swelling, bruising and a defect. Test range of motion and strength. Pain on resisted adduction points to the adductors. Look at the pubic rami and the lower abdominal wall for another cause.'],
        ['Image only when it changes the plan', 'A standing single-leg X-ray of the pelvis rules out avulsion fracture and osteitis pubis. MRI is not routine: use it to estimate how long recovery will take (more than half the cross-section involved, a fluid collection or a deep muscle tear mean slower return).'],
        ['Phase I, first days', 'PRICE and a 5 to 7 day course of NSAIDs. From day 3 start passive range of motion and gentle isometrics. No eccentric loading and no stretching yet.', 'Early stretching can aggravate a severe strain.'],
        ['Phase II', 'Start when the athlete can adduct against gravity without pain. Supervised isotonic exercises, stationary bike, swimming, core and upper body work. Gentle stretching to the point of discomfort, not pain.'],
        ['Phase III', 'Start when pain-free against submaximal adduction and abduction resistance. Add isokinetic work, then sport-specific drills.'],
        ['Return to play', 'Pain-free sport-specific movement, single-leg strength equal to the other side in all planes, and adduction strength at least 80% of abduction strength. Most return in 2 to 3 weeks; severe cases take 8 to 12 weeks.', 'A low adduction-to-abduction ratio is a risk factor for the next strain, so train the ratio.'],
        ['When to think of surgery', 'Rarely. Only a complete avulsion that keeps the athlete out for 6 months or more (repair), or a symptomatic partial tear that has not settled (tenotomy). The evidence is case reports and results are mixed.']
      ),
      link('/topic/hip-xray-guide', 'Hip X-ray', 'Arthroplasty track: views and measurements')
    ] }
  ]
});
