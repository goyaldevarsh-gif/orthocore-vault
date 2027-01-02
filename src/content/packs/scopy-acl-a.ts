import { AANA_KNEE_FIG, ATLAS_KNEE_FIG, INSALL_FIG, KIM_FIG, RANDELLI_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const IN8 = (f: string, pg: string) => INSALL_FIG(f, pg, 'Gonzalez FM, Zoga AC.');
const A3 = (f: string, pg: string) => ATLAS_KNEE_FIG(3, 'Prejbeanu R, Vermesan D', f, pg);
const K9 = (f: string, pg: string) => KIM_FIG(9, 'Kim JM, Kim JG', f, pg);
const R22 = (f: string, pg: string) => RANDELLI_FIG(22, 'Menetrey J, Cavaignac E, Tscholl P', f, pg);
const A24 = (f: string, pg: string) => AANA_KNEE_FIG(24, 'Abrutyn DA, Kurzweil PR', f, pg);
const A25 = (f: string, pg: string) => AANA_KNEE_FIG(25, 'Richmond JC, Maher JR, Dasti UR', f, pg);
const A26 = (f: string, pg: string) => AANA_KNEE_FIG(26, 'Walker GN, Bullock JM, Fu FH', f, pg);

/* ------------------------------------------------------------------ K21 */
export const scopyAclDecide = pack({
  id: 'scopy-acl-decide-guide', title: 'ACL Tear: Operate or Not, and When', place: 'scopyKneeAcl', updated: '2026-12-23',
  summary: 'Who needs an ACL reconstruction, who can manage without, the best time to operate, partial tears, what else is torn with the ACL, and what the stump looks like on the monitor',
  aliases: ['ACL surgery or not', 'ACL reconstruction timing', 'ACL operate or not', 'ACL rehab vs surgery', 'ACL early or delayed surgery', 'ACL tear treatment', 'ACL surgery timing', 'early or delayed ACL reconstruction', 'ACL nonoperative', 'ACL partial tear', 'ACL remnant', 'ACL stump', 'ACL stump preservation', 'ACL indications', 'unhappy triad', 'ACL arthrofibrosis', 'ACL osteoarthritis', 'ACL in over 40', 'ACL female athletes', 'giving way', 'ACL bone bruise', 'ACL MRI'],
  badges: ['DeLee & Drez ch. 98', 'Atlas ch. 3', 'AANA Knee ch. 25', 'Randelli ch. 18'],
  basis: 'DeLee & Drez ch. 98 (Niska, Petrigliano, McAllister) · Atlas of Knee Arthroscopy ch. 3 · AANA Knee ch. 25 and 26',
  tagline: 'Operate for the knee that gives way in a person who pivots. Wait for a calm knee with full movement, but do not wait for months.',
  stats: [
    ['< 20%', 'of ACL-deficient patients return to their old activity level', 'warn', 'DeLee & Drez ch. 98. Their main complaint is giving way.'],
    ['60–70%', 'of acute ACL tears have a meniscal tear (lateral 57%, medial 36% in one young group)', 'warn', 'DeLee & Drez ch. 98.'],
    ['2–6 weeks', 'Usual wait for movement to come back before surgery', 'op', 'DeLee & Drez ch. 98 (one study).']
  ],
  look: [
    ['Pivot, pop and swelling, then giving way. Check the other ligaments and the corners as well.', 'Atlas ch. 3: unaddressed MCL or posterolateral corner laxity leads to failure of the reconstruction.'],
    ['Look at the stump on the scope. It may be absent, shrunk or stuck to the PCL.', 'Atlas ch. 3: the longer since injury, the more faded the tibial stump.']
  ],
  act: [
    ['Active, cutting or pivoting: reconstruct. Low demand: a rehabilitation programme can be enough.', 'DeLee & Drez ch. 98.'],
    ['Do not decide by age alone.', 'DeLee & Drez ch. 98: 91% of patients over 40 had good or excellent results at 2 years, against 89% under 40.'],
    ['Fix quickly only for a repairable meniscus or a posterolateral corner injury. Otherwise wait for a quiet knee.', 'DeLee & Drez ch. 98: the only strong reasons for immediate surgery.']
  ],
  flags: [
    ['A stiff, swollen knee at surgery raises the risk of stiffness.', 'DeLee & Drez ch. 98: effusion, stiffness and inflammation at the time of surgery matter more than the date.'],
    ['Delay costs menisci and cartilage.', 'DeLee & Drez ch. 98 and Atlas ch. 3: reparability of the meniscus falls with time from injury.'],
    ['A partial tear can look like a stable knee.', 'DeLee & Drez ch. 98: 42% of partial tears become complete.']
  ],
  numbers: ['Partial tears are 10–28% of ACL tears (DeLee & Drez ch. 98).', 'Side-to-side difference of 3–4 mm, or over 10 mm in total, confirms laxity on KT arthrometer (Atlas ch. 3).', 'Bone bruise on MRI in 84%: lateral tibial plateau 73%, lateral femoral condyle 68% (DeLee & Drez ch. 98).'],
  key: [
    ['Reconstruction restores stability and protects the menisci. It does not clearly protect against arthritis.', 'Atlas ch. 3: the evidence for protection against osteoarthritis is inconclusive, but secondary meniscal tears are fewer after reconstruction.'],
    ['Many ACL knees are not just an ACL.', 'DeLee & Drez ch. 98: medial meniscus 51%, lateral 54%, both 33%, MCL 23%.'],
    ['Treat the meniscus at the same time. Repair stable peripheral medial tears.', 'DeLee & Drez ch. 98: repair of stable peripheral tears reduces pain and later partial meniscectomy.']
  ],
  glance: [
    cards('Who gets surgery', ['Zap', 'Young, pivoting, giving way', 'Reconstruct', 'op'], ['Activity', 'Low demand, no giving way', 'Rehabilitation first', 'info'], ['AlertTriangle', 'Repairable meniscus, PLC injury', 'Operate early', 'warn']),
    sequence('Pathway', 'Examine and image the knee', 'Settle the swelling, regain full movement', 'Decide by demand, not age', 'Reconstruct and treat the meniscus', 'Rehab'),
    dodont(['Start with movement back', 'Check the menisci and corners'], ['Wait for months with a giving-way knee', 'Operate on a stiff, hot knee'])
  ],
  mistakes: [
    ['Refusing surgery because of age', 'Results were the same over and under 40 (91% vs 89% good or excellent at 2 years).', 'Decide on demand and instability.'],
    ['Operating on a stiff, swollen knee', 'It is the swelling and stiffness at the time of surgery, more than the date, that go with arthrofibrosis.', 'Wait for movement to return, unless a repairable meniscus or corner injury needs prompt surgery.'],
    ['Waiting too long with a giving-way knee', 'Repairable meniscal tears are lost with time and cartilage is hurt.', 'Plan surgery once the knee is calm and movement is back.']
  ],
  from: 'Niska JA, Petrigliano FA, McAllister DR, DeLee & Drez ch. 98; Prejbeanu R, Vermesan D, Atlas of Knee Arthroscopy ch. 3; AANA Knee ch. 25 and 26.',
  refs: ['delee-4e-ch98', 'atlas-knee-ch3', 'aana-knee-ch25', 'aana-knee-ch26', 'randelli-2016-ch18'],
  verify: [
    'Partial tears by bundle (anteromedial or posterolateral) come only from Randelli ch. 18, which quotes one author. DeLee, Atlas and AANA do not split them. KT cut-offs agree with the Atlas.',
    'Timing: DeLee ch. 98 quotes most studies as favouring delay, and one meta-analysis found no difference between surgery before 3 weeks and after 6 weeks. Atlas ch. 3 reports a higher stiffness rate with surgery in the first 3 weeks in some studies and faster recovery with surgery in the first 2 weeks in another. The authors of Atlas ch. 3 operate at 4–8 weeks. We show all, and do not choose one date.',
    'The Lachman angle differs: Atlas ch. 3 says 20°, AANA ch. 25 says 30°. See the ligament examination page.',
    'The nonoperative figures (14% back to unlimited sport at 4 years, 44% moderate or severe arthritis at 11 years) are from older series quoted in DeLee ch. 98, not traced to the originals.',
    'The randomised trial in DeLee ch. 98 (early reconstruction versus rehabilitation with the option of later surgery) is quoted without its name in the text we read. Most patients in the rehabilitation group chose to stay non-operative.'
  ],
  parts: [
    { id: 'who', title: 'Who should have surgery', blocks: [
      quickFig('scopy-atlas-a3_2a', 'The ACL stump on the scope: from absent, to a small ganglion-like stump stuck to the PCL.', A3('3.2', '50')),
      facts(
        ['The most common complaint is giving way, and fewer than 20% of ACL-deficient patients return to their old level.', 'DeLee & Drez ch. 98.'],
        ['After non-operative care, 14% had unlimited sport at 4 years, and 44% had moderate or severe arthritis at 11 years.', 'DeLee & Drez ch. 98 (older series).'],
        ['Non-operative care gives good or excellent results in 57% of patients over 40 who accept less sport.', 'DeLee & Drez ch. 98.'],
        ['Female athletes have a 2–8 times higher risk of ACL injury.', 'DeLee & Drez ch. 98.'],
        ['The usual injury is a plant-and-cut with an extended knee, valgus and tibial rotation, or a landing with valgus and external rotation.', 'Atlas ch. 3 (video analysis).']
      ),
      link('/topic/scopy-ligament-exam-guide', 'Examining the ligaments'),
      link('/topic/scopy-mri-ligament-guide', 'The ACL on MRI')
    ] },
    { id: 'when', title: 'When to operate', blocks: [
      facts(
        ['Most studies favour delay. Some found more stiffness with surgery in the first month.', 'DeLee & Drez ch. 98.'],
        ['Rehabilitating first and operating at 2–6 weeks, when movement returns, lowered the stiffness risk in one study.', 'DeLee & Drez ch. 98.'],
        ['A meta-analysis found no difference in results between surgery before 3 weeks and after 6 weeks.', 'DeLee & Drez ch. 98.'],
        ['Surgery in the first 3 weeks had more stiffness in some studies. Surgery in the first 2 weeks gave faster return to sport in another. The Atlas authors operate at 4–8 weeks.', 'Atlas ch. 3.'],
        ['Lack of full extension before surgery goes with lack of full extension after it.', 'DeLee & Drez ch. 98.'],
        ['Surgery without delay: a posterolateral corner injury or a repairable meniscal tear.', 'DeLee & Drez ch. 98.']
      ),
      link('/topic/scopy-meniscus-decide-guide', 'The meniscus decision: ESSKA suggests the meniscus is torn again 1% more for each month of delay')
    ], more: [
      table('Timing in the sources', ['Source', 'Message'], [
        ['DeLee & Drez ch. 98', 'Wait for a quiet knee with movement, about 2–6 weeks. Quick surgery for a repairable meniscus or a corner injury.'],
        ['Atlas ch. 3', 'Authors operate at 4–8 weeks. Earlier and later dates both have supporters.'],
        ['Children (DeLee & Drez ch. 135; Atlas ch. 3)', 'Delay raises the risk of medial meniscal and cartilage damage. See the growing-child page.']
      ], 'Source: as shown.')
    ] },
    { id: 'partial', title: 'Partial tears and the other injuries', blocks: [
      facts(
        ['Partial tears are 10–28% of ACL tears. 42% become complete. Arthroscopy is the gold standard for diagnosis.', 'DeLee & Drez ch. 98.'],
        ['KT arthrometer: a difference of 3–4 mm from the other side, especially if the total is over 10 mm, confirms an ACL deficiency.', 'Atlas ch. 3.'],
        ['MCL injury occurs in about 23% of ACL tears. Bracing a grade III MCL gave results equal to repair in trials quoted by DeLee & Drez ch. 98.', 'DeLee & Drez ch. 98.'],
        ['In the acute ACL tear, lateral meniscal tears are more common (56%). In the chronic ACL-deficient knee, medial tears are more common (70%).', 'DeLee & Drez ch. 98.'],
        ['Stable partial-thickness vertical tears behind the popliteus tendon may do well without surgery.', 'DeLee & Drez ch. 98.'],
        ['Which bundle is torn changes the story (ESSKA, shown beside the books above). Anteromedial bundle: the knee feels unstable in daily life, drawer 1+, Lachman 0 to 1+, pivot shift negative or 0 to 1+, KT side-to-side 2 to 4 mm. Posterolateral bundle: pivoting sports fail while straight sports are fine, pivot shift 1+, drawer 0 to 1+, KT 1 to 3 mm.', 'Randelli ch. 18 (Siebold, Karidakis), quoting Siebold. The books above do not give this split.'],
        ['KT arthrometer, ESSKA cut-offs for an ACL deficiency: side-to-side over 3 mm, or manual maximum translation over 10 mm, or over 2 mm difference between the 67 and 89 N pulls.', 'Randelli ch. 18. This agrees with the Atlas 3 to 4 mm line.'],
        ['With a Lachman or pivot shift of 2+ or 3+, or KT over 7 to 10 mm, suspect an extra injury at the medial or lateral corner and test both.', 'Randelli ch. 18.']
      ),
      fig('scopy-atlas-a3_2b', 'Different ACL stumps on the monitor: absent, ganglion-like, stuck to the PCL, covered in synovium, and with scar continuity.', A3('3.2', '50–51')),
      fig('scopy-atlas-a3_3', 'A narrow notch can predispose to ACL tears. It is not clear whether this is from impingement or from a smaller ACL.', A3('3.3', '52'))
    ], more: [
      pearl('Check what else is torn before you plan. A missed MCL or corner injury is a common reason the new ACL fails.'),
      ifthen('If the knee is…', [
        ['Stiff, hot and swollen', 'Calm it and regain movement first', 'DeLee & Drez ch. 98.'],
        ['Locked from a displaced meniscus', 'Repair the meniscus promptly. See the meniscus pages.', 'DeLee & Drez ch. 98 and ESSKA 2019.']
      ])
    ] }
  ]
});

/* ------------------------------------------------------------------ K22 */
export const scopyAclGraft = pack({
  id: 'scopy-acl-graft-guide', title: 'ACL Graft Choice and Harvest', place: 'scopyKneeAcl', updated: '2026-12-29',
  summary: 'Hamstring, patellar tendon, quadriceps and allograft: how to choose, how to harvest each with clinical photos, and when a graft is too small',
  aliases: ['BTB graft', 'bone patellar tendon bone', 'BPTB graft', 'hamstring vs patellar tendon graft', 'ACL graft choice', 'LARS', 'synthetic graft', 'artificial ligament', 'graft strands', 'four strand graft', 'six strand graft', 'types of graft in ACL', 'ACL graft kab kaunsa', 'hamstring graft', 'patellar tendon graft', 'BPTB', 'quadriceps tendon graft', 'ACL allograft', 'graft harvest', 'hamstring harvest', 'pes anserinus', 'graft size', 'graft diameter 8 mm', 'Krackow stitch', 'graft preparation', 'tendon stripper', 'saphenous nerve', 'anterior knee pain', 'kneeling pain'],
  badges: ['AANA Knee ch. 24', 'DeLee & Drez ch. 98', 'Randelli ch. 22'],
  basis: 'AANA Knee ch. 24 (Abrutyn, Kurzweil) · DeLee & Drez ch. 98',
  tagline: 'No graft is best for everyone. Match it to the person, check the size on the back table, and harvest with care for the nerve and the MCL.',
  stats: [
    ['8 mm', 'Hamstring graft under this size had more re-ruptures: 7.0% against 0.0% at 2 years', 'warn', 'AANA Knee ch. 24 (Mariscalco). The Norwegian registry found no link, so the finding is debated.'],
    ['29.2% vs 11.8%', 'Failure of allograft vs patellar tendon autograft in patients aged 25 or under', 'danger', 'DeLee & Drez ch. 98.'],
    ['60%', 'Hamstring graft under 60% of the tibial footprint: think of augmenting', 'info', 'AANA Knee ch. 24.']
  ],
  look: [
    ['Match the graft to the patient: age, sport, work (kneeling), growth plates, previous surgery.', 'AANA Knee ch. 24 lists these as the factors that decide.'],
    ['Size the graft early on the back table.', 'AANA Knee ch. 24 and ch. 25: under 8 mm, the authors add allograft.']
  ],
  act: [
    ['Hamstring is the most used graft worldwide (Denmark 85%, Sweden 96.1%, Norway 76.7%).', 'AANA Knee ch. 24, from registries.'],
    ['Prefer a patellar tendon for contact sport, a hamstring for people who kneel. Use fresh-frozen allograft for multi-ligament knees, revisions and over 40.', 'AANA Knee ch. 24, as the authors’ choice.'],
    ['If you do fewer than 20 ACLs a year, use one autograft only.', 'AANA Knee ch. 24, authors’ advice.']
  ],
  flags: [
    ['Hamstring harvest: find the tendons one thumb below the tubercle and free every calf adhesion first.', 'AANA Knee ch. 24: pull on each tendon. Calf dimpling means a band remains.'],
    ['Do not strike the patella with a mallet when you take the bone plug.', 'AANA Knee ch. 24: it can damage the patellar cartilage.'],
    ['Irradiated or chemically processed allografts do worse.', 'AANA Knee ch. 24 (Krych); DeLee & Drez ch. 98.']
  ],
  numbers: ['Allograft transmission of disease: under 1 patient a year. HIV 1 in 173,000–1,000,000. Hepatitis C about 1 in 421,000 (DeLee & Drez ch. 98).', 'Patellar tendon: take the central third. Femoral bone plug 20 mm, bullet-shaped (AANA Knee ch. 24).', 'Quadriceps tendon: 9–10 mm wide, at least 80 mm long (AANA Knee ch. 24).'],
  key: [
    ['Results of hamstring and patellar tendon grafts are similar when fixation and technique are the same.', 'AANA Knee ch. 24: the 2011 Cochrane review found no long-term functional difference. The patellar tendon graft gave more stable knees and more anterior knee pain.'],
    ['Hamstring grafts may fail more in the first year. Delay return to sport.', 'AANA Knee ch. 24: Danish registry 3.8 times higher revision risk at 1 year, and 75% of hamstring re-ruptures in one study were in the first year. The authors wait at least 9 months.'],
    ['Non-irradiated allograft was equal to autograft in the reviews quoted.', 'AANA Knee ch. 24 (Krych). But young, active patients fail more with allograft (DeLee & Drez ch. 98).']
  ],
  glance: [
    cards('Which graft', ['Hand', 'Patellar tendon', 'Contact sport. More kneeling pain.', 'op'], ['Link', 'Hamstring', 'Kneelers. Check the size.', 'op'], ['Layers', 'Quadriceps', 'Growing trend, less donor pain', 'info'], ['Droplet', 'Allograft', 'Revision, multiligament, older', 'warn']),
    sequence('Hamstring harvest', 'Mark one thumb below the tubercle', '3-cm incision, find the fascia', 'Lift the tendons off the MCL', 'Free the calf adhesions', 'Harvest, knee at 90°', 'Clean and size on the back table'),
    dodont(['Free every adhesion first', 'Size and tension the graft on the back table'], ['Cut the tendon before testing for adhesions', 'Use a mallet on the patella'])
  ],
  mistakes: [
    ['Harvesting the hamstring before the adhesions are free', 'The tendon can be cut short, and calf dimpling shows a band left behind.', 'Pull on each tendon, free the bands, then harvest.'],
    ['Using a graft that is too small', 'A hamstring graft under 8 mm had more re-ruptures in one study.', 'Size early and add non-irradiated allograft if needed. Tell the patient beforehand.'],
    ['Letting a patient with a hamstring graft return to sport early', 'Most hamstring re-ruptures in one study were in the first year, and patients feel well early.', 'Delay return. The authors wait at least 9 months with anatomic reconstruction.']
  ],
  from: 'Abrutyn DA, Kurzweil PR, AANA Knee ch. 24; Niska JA et al, DeLee & Drez ch. 98.',
  refs: ['aana-knee-ch24', 'delee-4e-ch98', 'randelli-2016-ch22', 'atlas-knee-ch3', 'kim-2021-ch1'],
  verify: [
    'Quadriceps tendon: AANA ch. 24 says the authors have little experience with it. Randelli ch. 22 (Geneva group) makes it their first graft for primary ACL. Both are author views, and the book chapter gives no registry data. AANA first, Randelli beside it in the Quadriceps part.',
    'The 8-mm rule is debated: the Mariscalco paper in ch. 24 found 0.0% against 7.0% revision, while the Norwegian registry found no link between size and failure. We show both.',
    'Graft choice here is the authors’ choice in AANA ch. 24, not a guideline.',
    'Graft fixation devices are on their own page: ACL graft fixation. Not repeated here.',
    'Synthetic graft text is from the Atlas ch. 3.7.5 and Kim ch. 1. Both are review chapters, not trials. LARS results quoted are short and mid-term.',
    'The tendon-stripper and harvest details are from AANA ch. 24. We have no source for the donor-site complication rates, so none are given.'
  ],
  parts: [
    { id: 'choose', title: 'Choosing the graft', blocks: [
      quickFig('scopy-k-24_7', 'A prepared hamstring graft with Krackow stitches at both ends, passed through a closed-loop suspensory device.', A24('24-7', '330')),
      table('Four graft choices', ['Graft', 'Strong points', 'Weak points'], [
        ['Hamstring', 'Least donor pain. Most used worldwide.', 'Small grafts do worse. Slower to recover. Hamstring weakness.'],
        ['Patellar tendon', 'Bone-to-bone healing. Stable knees. Good for contact sport.', 'Anterior knee pain, kneeling pain, extension loss.'],
        ['Quadriceps tendon', 'Adjustable length and width. Less donor pain than patellar in one trial.', 'Authors have little experience. Care with the suprapatellar pouch.'],
        ['Allograft', 'No harvest. Shorter surgery.', 'Slower to incorporate. Higher failure in the young. Disease risk is small.']
      ], 'Source: AANA Knee ch. 24; DeLee & Drez ch. 98.'),
      facts(
        ['Graft choice depends on surgeon preference, the patient’s anatomy and age, previous surgery, donor-site problems, incorporation and patient choice.', 'AANA Knee ch. 24.'],
        ['Allografts sterilised by radiation or ethylene oxide are weaker. Cryopreserved grafts keep their strength.', 'DeLee & Drez ch. 98.']
      )
    ] },
    { id: 'hamstring', title: 'Hamstring harvest', blocks: [
      fig('scopy-k-24_1', 'The pes anserinus lies one thumb’s breadth below and medial to the tibial tubercle (A and B).', A24('24-1', '326')),
      fig('scopy-k-24_3', 'Forceps lift the fascia and the tendons off the superficial MCL, which lies directly under them.', A24('24-3', '327')),
      fig('scopy-k-24_5', 'A push-pull technique harvests the tendons one after the other (A, B).', A24('24-5', '328')),
      facts(
        ['3-cm incision, about 1 cm medial to the tibial tubercle, down to the sartorial fascia.', 'AANA Knee ch. 24.'],
        ['Lift the tendons with the fascia off the MCL. Split the fascia along its length.', 'AANA Knee ch. 24.'],
        ['Pull on each tendon. Calf dimpling means a band is left. Free it by finger or scissors.', 'AANA Knee ch. 24.'],
        ['Harvest each tendon with the knee at 90° in a figure-4 position and a push-pull closed stripper.', 'AANA Knee ch. 24.'],
        ['On the table: remove muscle, fold each tendon over a suture, size it, then whip-stitch 30 mm at each end.', 'AANA Knee ch. 24.']
      )
    ] },
    { id: 'quad', title: 'Quadriceps tendon: the ESSKA view', blocks: [
      quickFig('scopy-rand22_5', 'Quadriceps tendon harvest without opening the joint: the graft is flipped over and the deep layer of the tendon is left in place.', R22('22.5', '242')),
      table('Quadriceps tendon: who says what', ['Point', 'AANA Knee ch. 24', 'Randelli ch. 22'], [
        ['Place', 'One of four choices. The authors have little experience with it.', 'First choice for primary ACL in the authors’ own practice. They suggest it especially for kneeling jobs, skiers, rugby and ice-hockey players.'],
        ['Incision', '4 to 5 cm above the patella.', '3 to 4 cm, one third below the upper patella edge and two thirds above. The skin is elastic, so retractors expose the whole tendon.'],
        ['Depth', 'Cut the medial side first. If the pouch opens, close it.', 'Take only the two superficial layers so the joint is not opened.'],
        ['Size', 'Adjustable length and width.', 'Graft 7 to 8 cm long, 6 to 7 mm thick, 9 to 10 mm wide. Optional triangular bone block from the patella, 15 to 20 mm long and 7 to 10 mm wide.']
      ], 'Source: AANA Knee ch. 24 and Randelli ch. 22 (Menetrey, Cavaignac, Tscholl).'),
      fig('scopy-rand22_7', 'The harvested quadriceps tendon graft with bone block, and the donor site.', R22('22.7', '243')),
      facts(
        ['Average tendon width 27 mm and thickness 8 mm. The tendon has three layers. It has about 20% more collagen than patellar tendon for the same thickness. The area 1 to 2 cm above the patella has the weakest blood supply.', 'Randelli ch. 22, quoting anatomical studies.'],
        ['Cadaver: a 10 mm quadriceps strip had a larger cross-section and higher load to failure than a patellar strip. Taking the central third left a stronger extensor mechanism than taking the patellar graft.', 'Randelli ch. 22, quoting Shani and Adams. We did not open those papers.'],
        ['Close the donor tendon tightly with size 2 absorbable suture. Partial weight bearing 15 to 30 kg for 3 weeks, then full. Clinic review at 45 days, 3 months, 6 months and 1 year.', 'Randelli ch. 22, the authors’ own routine.'],
        ['Results: 81 to 94% good or excellent, Lysholm 88.5 to 94 at 1 to 3 years, no clear difference from patellar tendon in KT laxity or IKDC. Anterior knee pain 5 to 19% against 27 to 44% for patellar tendon.', 'Randelli ch. 22, from short-term series, one large comparison of 93 against 101 patients.']
      )
    ] },
    { id: 'patellar', title: 'Patellar tendon and quadriceps harvest', blocks: [
      fig('scopy-k-24_8', 'The incision marked for the patellar tendon graft, from the lower patella to the tibial tubercle.', A24('24-8', '331')),
      fig('scopy-k-24_9', 'The prepared patellar graft, with bevelled edges on the bone plug.', A24('24-9', '332')),
      fig('scopy-k-24_10', 'Three drill holes at different angles in the tibial bone plug, with sutures passed.', A24('24-10', '332')),
      fig('scopy-k-24_11', 'Quadriceps tendon: the first cut is on the medial side, to avoid the suprapatellar pouch.', A24('24-11', '333')),
      facts(
        ['Patellar tendon: take the central third. Cut the tibial plug first, then pull the graft into the wound with a towel clamp.', 'AANA Knee ch. 24.'],
        ['Cut the tendon with the knee flexed over a bump, and do not go deep, to avoid bleeding from the fat pad.', 'AANA Knee ch. 24.'],
        ['Use the bone from the tibial core drill to fill the patellar and tibial defects.', 'AANA Knee ch. 24.'],
        ['Quadriceps tendon: a 4–5 cm incision above the patella, cut the medial side first. If you open the pouch, close it to stop fluid leaking.', 'AANA Knee ch. 24.']
      )
    ], more: [
      warn('With a low-medial-portal femoral tunnel the total graft path is shorter. Be ready to fix a patellar bone plug outside the tibial tunnel with a staple.')
    ] },
    { id: 'prep', title: 'Preparing the graft, and synthetic grafts', blocks: [
      table('Hamstring graft: how many strands', ['Situation', 'Make it', 'Why'], [
        ['Usual single bundle', 'Four strands: both tendons doubled, sized in 0.5 mm steps, best 20 cm kept', 'Gives a graft wider than a 10 mm patellar tendon.'],
        ['Under 7 mm, or a big patient with a large notch', 'Five or six strands', 'Needs a final graft of at least 8 cm, made from tendons about 24 cm long.'],
        ['Gracilis too short', 'Gracilis doubled, semitendinosus in three strands', 'Keeps the length.'],
        ['Double bundle', 'Semitendinosus (19 cm) and gracilis (17 cm) each looped to two strands', 'One looped graft per bundle.']
      ], 'Source: Atlas ch. 3.7.1 (usable length 23.5 cm semitendinosus, 20 cm gracilis). Our layout.'),
      facts(
        ['Put the graft on the preparation board under tension. Stitch each end with braided leading sutures, about 4 rows, continuous or Krackow. Pass it through the button loop, pre-tension it and mark the depth of the femoral tunnel.', 'Atlas ch. 3.7.1; AANA Knee ch. 25.'],
        ['Keep the graft under tension on the board until it goes in. This lowers creep.', 'AANA Knee ch. 25.'],
        ['Allograft can be added when the tendons are under 8 mm. See the choice table above.', 'AANA Knee ch. 25.']
      ),
      link('/topic/scopy-acl-instruments-guide', 'The graft board and passing sutures', 'Picture of a prepared graft on the board'),
      p('Synthetic (artificial) grafts. Early ones looked attractive: no harvest and quick rehab. They failed. A Dacron device had 44% graft failure and 83% radiographic arthritis at 9 years and was withdrawn in 1994. A polypropylene augmentation device failed in up to 30% when used to protect a repair. They wore on the notch walls, caused synovitis, and did not become living tissue.'),
      facts(
        ['The third-generation LARS is now the most used artificial graft. Animal studies show little tissue growth into it and wear against bone, but little synovitis.', 'Atlas ch. 3.7.5.'],
        ['The Atlas calls it a viable short and mid-term option. It is not advised as a routine first choice.', 'Atlas ch. 3.7.5; Kim ch. 1: such devices remain mostly as augmentation.']
      )
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Contact sport', 'Patellar tendon', 'Bone-to-bone healing and stable knees; more kneeling and anterior knee pain.'],
        ['Kneeling work', 'Hamstring', 'Least donor pain. Size it on the back table: under 8 mm, add allograft.'],
        ['Multiligament knee, revision, over 40', 'Fresh-frozen allograft', 'Avoid irradiated grafts. Young active patients fail more with allograft (29.2% against 11.8%).'],
        ['Fewer than 20 ACLs a year', 'One autograft', 'The authors’ advice.'],
        ['Quadriceps tendon', 'Not settled', 'AANA authors have little experience with it; Randelli ch. 22 makes it their first choice. Both are author views, not registry data.'],
        ['Is under 8 mm unsafe?', 'Not settled', 'One study found 7.0% against 0.0% re-rupture, but the Norwegian registry found no link.']
      ], 'AANA Knee ch. 24; DeLee & Drez ch. 98; Randelli ch. 22. Graft choice is the authors’ choice, not a guideline.')
    ] }
  ]
});

/* ------------------------------------------------------------------ K23 */
export const scopyAclSingle = pack({
  id: 'scopy-acl-single-bundle-guide', title: 'ACL Reconstruction: Tunnels, Passage and Fixation', place: 'scopyKneeAcl', updated: '2026-12-23',
  summary: 'The standard anatomic single-bundle operation: scope first, find the footprint, tibial and femoral tunnels, pass the graft, tension and fix it, with monitor images and the rehabilitation in the sources',
  aliases: ['ACL reconstruction', 'single bundle ACL', 'anatomic ACL', 'femoral tunnel', 'tibial tunnel', 'medial portal technique', 'anteromedial portal drilling', 'transtibial technique', 'graft passage', 'graft tensioning', 'interference screw', 'suspensory fixation', 'notchplasty', 'ACL footprint', 'lateral intercondylar ridge', 'resident ridge', 'bifurcate ridge', 'graft tunnel mismatch', 'ACL rehab'],
  badges: ['AANA Knee ch. 25', 'Atlas ch. 3', 'DeLee & Drez ch. 98', 'Kim ch. 9'],
  basis: 'AANA Knee ch. 25 (Richmond, Maher, Dasti) · Atlas of Knee Arthroscopy ch. 3 · DeLee & Drez ch. 98',
  tagline: 'Put the tunnels where the native ACL was. Find the footprint first, drill the femur only when you are sure, and fix the graft with the knee in the position your plan says.',
  stats: [
    ['110–120°', 'Knee flexion for the femoral tunnel by the medial portal', 'op', 'AANA Knee ch. 25 (110° in Atlas ch. 3).'],
    ['7.5–8 mm', 'Offset of the over-the-back femoral aimer. Less gives a short, posterior tunnel', 'warn', 'AANA Knee ch. 25.'],
    ['27–30 mm', 'Minimum femoral socket length for an intratunnel device', 'info', 'AANA Knee ch. 25.']
  ],
  look: [
    ['See the footprint first. Shave the soft tissue and find the ridge and the stump.', 'Atlas ch. 3: the femoral tunnel is drilled only after the landmarks are seen.'],
    ['Probe the menisci before you put the graft in.', 'AANA Knee ch. 25: meniscal surgery is harder once the knee is tight.']
  ],
  act: [
    ['Tibial guide tip: midway across the footprint, at the posterior edge of the anterior horn of the lateral meniscus.', 'AANA Knee ch. 25.'],
    ['Femoral pin through the low medial portal, flexion 110–120°. Check with a flexible wire.', 'AANA Knee ch. 25.'],
    ['Tension and fix. The sources differ on the position (see the table).', 'AANA Knee ch. 25 and Atlas ch. 3.']
  ],
  flags: [
    ['A guide pin more than a few millimetres off centre should be replaced.', 'AANA Knee ch. 25: within 2 mm it can be corrected by overdrilling with a smaller drill.'],
    ['Overdrilling with the hemostat unsupported can move the tibial pin forwards.', 'AANA Knee ch. 25.'],
    ['Too much tension may cause stiffness, too little leaves it lax.', 'Atlas ch. 3.']
  ],
  numbers: ['Femoral footprint: centred 1.7 mm above the bifurcate ridge and 6.1 mm behind the lateral intercondylar ridge (Atlas ch. 3).', 'Tibial guide 50–55° (Atlas ch. 3). Tunnel in bone at least 15 mm (Atlas ch. 3).', 'Tibial fixation: knee about 30°, 8 kg pull (Atlas ch. 3).'],
  key: [
    ['Do not use the old clock-face rule for the femoral tunnel.', 'Atlas ch. 3: the clock theory should be disregarded.'],
    ['Notchplasty is rarely needed.', 'AANA Knee ch. 25: only for a narrow notch. Atlas ch. 3: only for large osteophytes.'],
    ['Keep the tibial stump if you can.', 'AANA Knee ch. 25 (preserved stump about 8 mm) and Atlas ch. 3. Atlas ch. 3 also says there is no hard proof yet that this improves results.']
  ],
  glance: [
    sequence('Operation', 'Scope: menisci, cartilage, footprint', 'Tibial pin, then the femoral pin', 'Ream the sockets, clear the debris', 'Pass the graft', 'Fix the femur, then tension and fix the tibia', 'Check range of motion and stability'),
    cards('Two ways to the femoral tunnel', ['Anchor', 'Medial portal', 'Low portal, 110–120°, flexible wire', 'op'], ['ArrowDown', 'Transtibial', 'Through the tibial tunnel. Often too vertical.', 'warn']),
    dodont(['See the footprint before you drill', 'Evacuate bone debris through the tibial tunnel'], ['Use clock numbers', 'Drill the femur before the pin is checked'])
  ],
  mistakes: [
    ['Drilling the femur before the footprint is seen', 'Wrong placement of the femoral tunnel is the leading cause of failure in revised knees (Atlas ch. 3).', 'Shave to the landmarks, mark the spot, and check from both portals.'],
    ['Using the transtibial route without checking the result', 'Atlas ch. 3: the tibial tunnel alone cannot place the femoral tunnel on the native footprint, and the graft ends up too vertical.', 'Use the medial portal or an outside-in route, and check the pin first.'],
    ['Fixing the graft without thinking about tension', 'Atlas ch. 3: too little tension leaves it slack, and too much brings stiffness and poor healing.', 'Pretension on the table, cycle the knee, and fix in the planned position.']
  ],
  from: 'Richmond JC, Maher JR, Dasti UR, AANA Knee ch. 25; Prejbeanu R, Vermesan D, Atlas ch. 3; Niska JA et al, DeLee & Drez ch. 98.',
  refs: ['aana-knee-ch25', 'atlas-knee-ch3', 'atlas-knee-ch4', 'delee-4e-ch98', 'kim-2021-ch9', 'kim-2021-ch1', 'insall-6e-ch8', 'insall-6e-ch53'],
  verify: [
    'Remnant preservation: Kim ch. 9 says clinical results are not shown to be better than removing the remnant (meta-analyses: similar stability) and that it can block the view of the femoral footprint, so it should be done by experienced surgeons. Single-centre studies it quotes are mixed on proprioception and tunnel widening. AANA ch. 25 does not describe it. We show it as an option, not a recommendation.',
    'The position for graft fixation differs: AANA ch. 25 (pearl 5) says fix in full extension with high tension. Atlas ch. 3 says about 30° with an 8 kg pull. AANA ch. 26 fixes the two bundles at 0° and 20–30°. AANA ch. 27 fixes the tibial side in full extension. We show all.',
    'AANA ch. 25 and ch. 27 describe the authors’ preferred devices. We use neutral wording. Look at the device manual for the exact steps.',
    'The brace and rehabilitation advice differs between the sources. See the table. DeLee ch. 98 covers rehabilitation in more detail. That will be used on the rehabilitation page.',
    'Atlas ch. 3: the Lachman angle there is 20°, against 30° elsewhere. Not repeated here.'
  ],
  parts: [
    { id: 'plan', title: 'Plan and set up the theatre', blocks: [
      facts(
        ['Read the MRI for the bone bruises: the back of the lateral tibial plateau and the front of the lateral femoral condyle point to a complete tear. Also read the menisci and the other ligaments.', 'Why: the two bones hit each other at the moment of the pivot, and they leave the bruise. AANA Knee ch. 25.'],
        ['Use a spinal or general anaesthetic, with a femoral nerve block for pain afterwards.', 'Why: the graft harvest and the tunnel make the front and inside of the knee very painful. AANA Knee ch. 25.'],
        ['It can be done as a day case at a surgery centre. Use a full hospital when there is a medical problem.', 'Why: the risks of anaesthesia come from the body, not from the knee. AANA Knee ch. 25.'],
        ['Use what your theatre has. The trays differ between companies, so know the set and be sure you can do your plan with it.', 'Why: a missing size or guide in the middle of the case forces a change of plan. AANA Knee ch. 25; Atlas ch. 3 (backup for cameras, sizes and sets).'],
        ['Lay the patient supine, with a leg holder or a lateral post. The knee must bend past 110° for a medial portal technique, and 110–120° to place the pins.', 'Why: the guide pin has to point along the notch from the medial portal, and at less bending the pin would hit the PCL or run short. AANA Knee ch. 25 (Figure 25-2).'],
        ['Put the tourniquet high on the thigh.', 'Why: a tourniquet too low can be pierced by the femoral guide wire when the tunnel is too vertical. Atlas ch. 3 (pitfalls).'],
        ['Examine both knees under anaesthesia before you scrub.', 'Why: a missed posterolateral corner, PCL or MCL injury is a common reason for a failed graft. Atlas ch. 3 (pitfalls).']
      ),
      link('/topic/scopy-positioning-guide', 'Positioning, tourniquet and anaesthesia'),
      link('/topic/scopy-portals-guide', 'Portals and normal views'),
      link('/topic/scopy-acl-instruments-guide', 'The ACL instruments one by one')
    ] },
    { id: 'prepare', title: 'Scope, footprint and stump', blocks: [
      quickFig('scopy-k-25_4', 'Medial portal view of the femoral footprint of the ACL in a right knee flexed to 90°.', A25('25-4', '345')),
      facts(
        ['Harvest the graft before the scope if MRI and the pivot shift under anaesthesia confirm a complete tear. If not, scope first.', 'AANA Knee ch. 25.'],
        ['Start the scope at the popliteus in the lateral gutter. Check the gutters and the collaterals. Probe the menisci.', 'AANA Knee ch. 25.'],
        ['Preserve the ACL stump. The femoral stump is a guide for the pin. The tibial stump may act as a sleeve.', 'AANA Knee ch. 25.'],
        ['Clear the fat pad enough to see the intermeniscal ligament.', 'AANA Knee ch. 25.'],
        ['Clean the footprint gently. Stable meniscal tears may be left, large recent bucket handles are sutured, complex degenerative tears are trimmed.', 'Atlas ch. 3.']
      ),
      fig('scopy-atlas-a3_16', 'The femoral footprint gently debrided, seen from the anterolateral portal with a left knee in high flexion. The only reason for notchplasty is a large osteophyte.', A3('3.16', '67')),
      fig('scopy-atlas-a3_10', 'The exit point of the tibial tunnel with the stump preserved (probe), and the new graft passing through the remaining tibial insertion, surrounded by the stump.', A3('3.10', '60')),
      link('/topic/scopy-acl-decide-guide', 'The stump and what else is torn')
    ] },
    { id: 'tunnels', title: 'The tunnels', blocks: [
      facts(
        ['Tibia: choose a commercial guide. Entry on the anterior tibia at the top of the sartorius fascia, near the tibial tubercle for the medial portal technique.', 'AANA Knee ch. 25.'],
        ['The centre of the footprint is midway between its medial and lateral edges, at the posterior edge of the anterior horn of the lateral meniscus.', 'AANA Knee ch. 25.'],
        ['If the stump is gone: 7.5 mm medial to the anterior horn of the lateral meniscus, 13 mm in front of the retro-eminence, 10.5 mm behind the ACL ridge.', 'Atlas ch. 3.'],
        ['Drill the tibial tunnel first and use it to clear the bone debris from the femoral socket.', 'AANA Knee ch. 25.'],
        ['Femur: view from the medial portal. The footprint is oval, long axis along the femur.', 'AANA Knee ch. 25.'],
        ['Use a low, oblique primary medial portal. Place it with a spinal needle that reaches the femoral attachment at 90° and stays just off the femoral condyle cartilage.', 'AANA Knee ch. 25.'],
        ['Pass the pin at 110–120° with a 7.5–8 mm offset aimer, then swap it for a flexible wire. To drill the socket, bend the wire away at 60–70° to protect the cartilage.', 'AANA Knee ch. 25.'],
        ['Entry: between the two bundle footprints, not above the intercondylar ridge. Ream in 0.5-mm steps if you use a cortical button.', 'Atlas ch. 3.']
      ),
      fig('scopy-k-25_5', 'Medial portal view along a flexible wire, central in the femoral footprint of a right knee flexed to 90°.', A25('25-5', '347')),
      fig('scopy-atlas-a3_17', 'The posterior cortex is referenced against the centre of the femoral tunnel (left knee, anterolateral portal).', A3('3.17', '67')),
      fig('scopy-atlas-a3_18', 'A graded 4-mm pin measures the distance to the lateral cortex (34 mm), which sets the tunnel length (25 mm) and the loop size (20 mm). Reaming up to the graft size, usually 8 mm.', A3('3.18', '67')),
      fig('scopy-atlas-a3_19', 'Extra-articular view: the left knee flexed to 110°, the scope in the anterolateral portal and the femoral guide pin entering through the medial portal.', A3('3.19', '68')),
      fig('scopy-atlas-a3_20', 'Anterolateral and anteromedial portal views of the femoral aperture in the correct place, with the leading sutures in the trough.', A3('3.20', '68')),
      fig('scopy-atlas-a3_21', 'The tibial guide pin in the middle of the stump (anterolateral portal, left knee).', A3('3.21', '68'))
    ], more: [
      table('Two routes to the femur', ['Route', 'What the sources say'], [
        ['Medial portal', 'Better footprint and graft angle (Atlas ch. 3). Needs 110–120° and a low portal (AANA Knee ch. 25). Cartilage and nerve are at risk in a cadaver study with high and low flexion (Atlas ch. 3).'],
        ['Transtibial', 'Cannot reach the native footprint without a more posterior tibial tunnel. Grafts end up more vertical and rotational control is poorer (Atlas ch. 3).']
      ], 'Source: Atlas ch. 3; AANA Knee ch. 25.')
    ] },
    { id: 'tunnelcheck', title: 'Is the tunnel in the right place? How to check', blocks: [
      table('Tunnel error, what it does, and why', ['Error', 'What happens', 'Why'], [
        ['Femoral tunnel too far forward', 'Graft tight in flexion, slack in extension; the knee will not bend fully.', 'The front of the notch is further from the tibia when the knee bends, so a graft fixed there is stretched in flexion. This is the most common error: 48% of revisions in the MARS group.'],
        ['Femoral tunnel too far back', 'Graft tight in extension, slack in flexion. Risk of blowing out the back wall of the tunnel.', 'The graft is short and the back wall is thin, so fixation is lost.'],
        ['Femoral tunnel too vertical (12 o\'clock)', 'Controls front-to-back slide but not rotation.', 'A vertical graft sits in the middle of the notch and does not resist the twisting of the pivot shift.'],
        ['Tibial tunnel too far forward', 'Graft hits the roof of the notch in extension. Loss of extension, then graft failure.', 'The front wall of the tunnel is in front of the roof line (Blumensaat line), so the graft is pinched at the notch roof.'],
        ['Tibial tunnel too far back', 'Graft too vertical, poor rotational control. Tunnel at or behind 50% of the tibial depth (Amis and Jakob line) did worse.', 'A graft that runs steeply has the same weakness as a vertical femoral tunnel.'],
        ['Tibial tunnel too medial or lateral', 'Impingement on the side of the notch, laxity or chronic synovitis.', 'The graft rubs on the condyle on the side it leans to.']
      ], 'Source: Insall & Scott 6e ch. 53 (Walczak, Steiner, Archibald, Baer), pp. 671–672; Kim 2021 ch. 1 (Ha) on biomechanics; Atlas ch. 4 (Haragus, revision). The "Why" column is the reasoning from the same pages.'),
      table('How to measure it', ['Where', 'Landmark', 'Source'], [
        ['Tibia, lateral X-ray or sagittal MRI', 'The front edge of the tibial tunnel lies just behind the roof line (Blumensaat line). The graft runs parallel to it and never touches it.', 'Insall & Scott ch. 8, ch. 53'],
        ['Tibia, lateral X-ray', 'Tunnel centre must be in front of 50% of the tibial depth (Amis and Jakob line).', 'Insall & Scott ch. 53'],
        ['Tibia, coronal plane', 'Graft angle of 60–65° to the joint line, lateral edge of the tunnel in line with the lateral tibial spine.', 'Insall & Scott ch. 8'],
        ['Femur, sagittal MRI', 'Opening between the notch roof and the back cortex of the femur.', 'Insall & Scott ch. 8'],
        ['Femur, coronal MRI', 'Opening at 10–11 o\'clock in a right knee and 1–2 o\'clock in a left knee.', 'Insall & Scott ch. 8'],
        ['If the tunnel is needed for revision', '3D CT is the best way to measure position and size. Plain X-ray shows only the rough place, and MRI is poor for the tunnel.', 'Atlas ch. 4 (Haragus); Kim ch. 11 (revision)']
      ], 'Source: Insall & Scott 6e ch. 8 (Gonzalez, Zoga), ch. 53. The clock-face is used here only to read a finished MRI. At the time of surgery use the footprint, not clock numbers (Atlas ch. 3, see the tunnel section above).'),
      fig('insall-8-18-acl-tibial-tunnel-mri', 'Sagittal MRI: the anteromedial bundle graft enters at the junction of the anterior and middle third of the tibia. The posterolateral bundle is just behind the midpoint.', IN8('8.18', '169')),
      facts(
        ['The femoral tunnel matters more than the tibial tunnel. The tibial tunnel is more forgiving.', 'Kim ch. 1 (Ha); Insall & Scott ch. 53. An error of a few mm at the femur changes the tension through the whole arc of motion, while the tibial side only moves the graft a little.'],
        ['Check the tunnel position on the scope and on a lateral X-ray or fluoroscopy before the graft goes in. A pin is easier to move than a tunnel.', 'Atlas ch. 3; Kim ch. 1. A drilled tunnel cannot be undone, but a pin can be replaced.'],
        ['Isometric placement is not the aim. The native ACL is not isometric and sits lower, so an isometric (more vertical) graft gives worse rotation control.', 'Kim ch. 1 (Ha).']
      ),
      link('/topic/scopy-acl-revision-guide', 'Revision ACL: plan the new tunnels around the old ones'),
      link('/topic/scopy-acl-length-guide', 'Tunnel and graft lengths')
    ] },
    { id: 'impinge', title: 'Graft impingement: cause, signs, fix', blocks: [
      fig('insall-8-19-acl-graft-roof-impingement-mri', 'Sagittal MRI (A: T2 fat-saturated, B: proton density): abnormal signal in the graft (arrows) from impingement on bone at the front of the notch, 11 months after reconstruction.', IN8('8.19', '169')),
      facts(
        ['Roof impingement means the graft rubs on the roof of the notch when the knee straightens, so extension is lost and the graft frays.', 'Insall & Scott ch. 8. The graft is a straight band and the notch roof is a fixed bone edge in its path.'],
        ['Main causes: a tibial tunnel too far forward or too far back, a graft that is too vertical, an oversized graft, and too little notchplasty. Bone that grows back after notchplasty can also cause it.', 'Insall & Scott ch. 8, ch. 53. The tunnel decides the path, and the notch size decides the space.'],
        ['MRI: raised signal in the lower two thirds of the graft, a kink at the notch roof on a sagittal view taken in full extension, bone at the roof touching the graft. A normal graft runs parallel to the roof and never touches it.', 'Insall & Scott ch. 8. Look in extension because that is when the graft meets the roof.'],
        ['At the scope: check the graft against the roof through the full arc of motion before you fix it, and look again after fixation.', 'Insall & Scott ch. 53; Atlas ch. 3. An error found while the graft is still loose can be fixed.'],
        ['Prevent it with anatomic tunnels. The shift to anatomic reconstruction has largely removed the need for notchplasty, except for clearing osteophytes at the side of the lateral condyle.', 'Atlas ch. 3. A graft in the native footprint is low and deep on the lateral condyle, so it does not reach the roof.'],
        ['If a thick stump is kept, trim it so it does not form a cyclops nodule.', 'Atlas ch. 3 (remnant). A bulky stump in front of the graft can block extension.'],
        ['Graft impingement can also lie to the side: a tunnel too medial or lateral rubs the condyle of the same side.', 'Insall & Scott ch. 53.']
      ),
      table('Which one, and when', ['Finding at the scope', 'Do', 'Why'], [
        ['Graft touches the roof in extension, tunnel correct', 'Notchplasty: remove bone at the roof until the graft clears', 'The bone is the only obstacle, so remove it.'],
        ['Graft touches the roof, tibial tunnel too far forward', 'Redo the tibial tunnel more posterior (may be a revision)', 'Notchplasty on a wrong tunnel only hides the error.'],
        ['Narrow notch', 'Clear osteophytes and match the graft size to the notch', 'A narrow notch may lead to impingement and tear (AANA ch. 25: unclear whether from impingement or a smaller ACL).'],
        ['Cyclops nodule or stump in front of the graft', 'Trim or remove it', 'It blocks extension.']
      ], 'Source: Insall & Scott ch. 8 and 53; Atlas ch. 3; AANA Knee ch. 25. Last column is reasoning from the same text.')
    ] },
    { id: 'kim-remnant', title: 'Outside-in and remnant saving (Kim)', blocks: [
      quickFig('scopy-kim9_11', 'Final view after reconstruction with the remnant saved. (a) The probe marks the remnant (arrowhead) and (b) the new graft (arrow) lying beside it.', K9('11', '99')),
      table('Outside-in with remnant saving: Kim ch. 9 beside AANA ch. 25', ['Point', 'AANA ch. 25 first', 'Kim ch. 9 (Kim JM, Kim JG)'], [
        ['Remnant', 'Described without leaving a stump in place.', 'If a thick stump is left on the femur, trim it only a little and open the tibial stump for the guide. Either leave it in place around the graft or stitch it to the graft or a second tunnel.'],
        ['Femoral tunnel', 'Medial portal or outside-in.', 'Outside-in with a retrograde cutter. Guide pin 60° to a line at right angles to the femur axis and 20° to the epicondylar axis, then ream a pilot first. Tunnel often longer than with the medial portal and less risk of back-wall blowout.'],
        ['Tibial tunnel', 'Guide at the footprint.', 'Guide at the centre of the footprint: where the midline of the tibial spines meets the line between the front of the two menisci. Pin angle 45° to 55°, about 1 cm above the pes anserinus. Protect the reamer tip with a curette.'],
        ['Fixation', 'Several devices.', 'Femur: suspensory button or screw. Tibia: screw, plus the graft tails tied round a washer at 10° to 15° of flexion.'],
        ['Downside', 'Not stated.', 'Sharp bend of the graft at the femoral tunnel mouth (MRI signal worry, clinical meaning unclear), and an extra lateral incision.']
      ], 'Source: AANA Knee ch. 25; Kim ch. 9. We leave the brand name of the cutter out.'),
      facts(
        ['Why bother with a remnant: it holds nerve endings for position sense around the attachments, and it contains stem-type cells in animal work.', 'Kim ch. 9. Theory, not proof.'],
        ['Results: stability (KT, Lachman, pivot shift) is the same with or without remnant saving in the meta-analyses quoted. Some trials show better hop or position sense, others no difference. One quoted study found less tibial tunnel widening at 24 months, another found none.', 'Kim ch. 9, quoting Lee, Hong, Naraoka and others. We did not open them.'],
        ['If the stump blocks the view of the femoral footprint, use an extra far medial portal to pull it aside, or a 70° scope from the back, or a trans-septal portal.', 'Kim ch. 9.']
      )
    ] },
    { id: 'fixchoose', title: 'Which fixation', blocks: [
      table('Choosing the fixation', ['Graft', 'Fixation described', 'Source'], [
        ['Bone-patellar tendon-bone', 'Interference screw in the bone-block socket on both sides (a 7 mm screw, 20 to 25 mm long, on the femur; 8 or 9 mm titanium on the tibia, with the threads on the cancellous side of the block). No creep, so no pre-cycling needed', 'AANA Knee ch. 25'],
        ['Soft tissue (hamstring or allograft), femur', 'Two families: suspensory (fixation on the cortex, such as a continuous-loop button) or aperture (fixation within the tunnel, such as an interference device). No consensus in the literature on which is better; the authors use a suspensory button in some chapters and a permanent aperture device in another', 'AANA Knee ch. 24, 25'],
        ['Revision, or all-inside with sockets', 'Suspensory fixation at both ends keeps clear of old tunnels', 'AANA Knee ch. 27'],
        ['Absorbable or metal screw', 'A permanent material avoids resorption cavities; an absorbable screw avoids cutting the sutures in some constructs', 'AANA Knee ch. 25 and 27 (authors differ)']
      ], 'Source: AANA Advanced Arthroscopic Surgical Techniques, Knee, chapters 24, 25, 27. Brand names left out.'),
      p('Where the sources stop: they do not rank one device over another. Choose by graft, the tunnel or socket, revision or not, and what you can do well.')
      , link('/topic/scopy-acl-fixation-guide', 'Every fixation device in detail', 'Screw, button, cross-pin, staple: how each holds, when to pick, what goes wrong')
    ] },
    { id: 'pass', title: 'Graft passage, tension and fixation', blocks: [
      fig('scopy-atlas-a3_22', 'The tibial tunnel being drilled in steps. Hooking the passing suture with a probe.', A3('3.22', '69')),
      fig('scopy-atlas-a3_23', 'The graft is pulled through the tunnels and held by pulling on the leading sutures (left knee, patient supine with the leg segments removed).', A3('3.23', '69')),
      facts(
        ['Keep the prepared graft under tension on the board until it goes in. This lowers creep.', 'AANA Knee ch. 25.'],
        ['After fixing the femoral side, cycle the knee and look at the tension again.', 'AANA Knee ch. 25 and ch. 27.'],
        ['Fix tibial side with the knee at about 30° and an 8 kg pull, and push the tibia back during tensioning.', 'Atlas ch. 3.'],
        ['Fix grafts in full extension with high tension, to keep movement.', 'AANA Knee ch. 25 (pearl 5).'],
        ['The minimum graft length in a bone tunnel is 15 mm.', 'Atlas ch. 3.'],
        ['After fixation, check for laxity and the range of motion.', 'AANA Knee ch. 25.']
      ),
      fig('scopy-k-25_3', 'A prepared soft tissue allograft under tension on the back table, with the central weave stitch.', A25('25-3', '344'))
    ], more: [
      table('Fixation position in the sources', ['Source', 'Position'], [
        ['AANA Knee ch. 25', 'Full extension, high tension'],
        ['Atlas ch. 3', 'About 30° flexion, 8 kg pull'],
        ['AANA Knee ch. 26 (two bundles)', 'Posterolateral at 0°, anteromedial at 20–30°'],
        ['AANA Knee ch. 27 (tibial side)', 'Full extension']
      ], 'Source: as shown. They differ, so follow your plan.')
    ] },
    { id: 'checks', title: 'Checks before you leave the theatre', blocks: [
      fig('scopy-k-25_6', 'Medial portal views of the femoral socket in a right knee at 90° (A) and 120° (B) of flexion: anatomic place, with enough back wall for an interference screw.', A25('25-6', '348')),
      fig('scopy-k-25_7', 'Lateral portal view, 90° of flexion, after femoral fixation: a wide triangle of space between the graft and the PCL shows the socket is in the right place from side to side.', A25('25-7', '349')),
      facts(
        ['Look at the femoral socket from the medial portal at 90° and at 120°. It should sit at the footprint and keep a back wall that is thick enough for the screw.', 'Why: a thin or broken back wall cannot hold an interference screw. AANA Knee ch. 25 (Figure 25-6).'],
        ['At 90° of flexion from the lateral portal, look for a wide triangle of space between the graft and the PCL.', 'Why: a graft that hugs the PCL means the socket is too central in the notch, so the knee behaves like a vertical graft. Howell’s triangle, in AANA Knee ch. 25 (Figure 25-7).'],
        ['Cycle the knee after femoral fixation, then fix the tibial side and look again.', 'Why: every fixation device creeps a little under repeated load, and cycling takes out some of that before the tibial side locks it in. AANA Knee ch. 25.'],
        ['After tibial fixation, examine laxity and the full range of movement, then inspect and probe the graft for tension and impingement.', 'Why: a graft fixed too tight or caught in the notch stops full extension. AANA Knee ch. 25.'],
        ['Too slack or too tight: take off the tibial fixation and tension it again.', 'Why: you cannot correct the tension once the screw is locked. AANA Knee ch. 25; Atlas ch. 3.'],
        ['Impingement on the notch roof: do a notchplasty, and take a picture of the clear notch at the end.', 'Why: roof impingement is a cause of an extension deficit, so a picture of a clear notch is your proof it was not the cause. AANA Knee ch. 25; Atlas ch. 3.'],
        ['Make sure the tip of a tibial screw does not press on the soft part of the graft.', 'Why: the threads can cut or fray the tendon. AANA Knee ch. 25.'],
        ['Check that the graft is not short in the tibial tunnel. If the sutures get cut or the graft is short, remove the femoral fixation and check the tunnel lengths.', 'Why: a short graft cannot fill the tunnel, so there is nothing for the screw to grip. Atlas ch. 3 (pitfalls).']
      ),
      link('/tools/acl-tunnel-length', 'Tunnel length and loop: the calculator'),
      link('/topic/scopy-acl-length-guide', 'Tunnel length, graft length and button loop')
    ], more: [
      table('Pitfalls the Atlas lists, and the fix', ['Problem', 'Fix'], [
        ['Tibial aperture misplaced', 'Move the wire a little between the first and last reamer'],
        ['Femoral aperture too far back and too oblique', 'Risk of a back wall blow-out. Use an offset guide for the pin entry'],
        ['Femoral pin too horizontal', 'Short tunnel: flex the knee more or use a screw instead of a button'],
        ['Blind femoral drilling from the fat pad', 'Shave the fat, flex less, or use a central or accessory medial portal'],
        ['Medial condyle reamed by accident', 'Flex more, or the medial portal is too deep (too medial)']
      ], 'Source: Atlas of Knee Arthroscopy ch. 3, section 3.5.6.')
    ] },
    { id: 'after', title: 'After surgery', blocks: [
      facts(
        ['AANA ch. 25: brace locked in extension for 18 hours a day for the first weeks, motion in the other 6 hours, brace off at 4 weeks.', 'AANA Knee ch. 25.'],
        ['AANA ch. 25: high-risk activity not before 4.5 months after a patellar tendon graft, and preferably 6–9 months after a soft tissue graft or allograft.', 'AANA Knee ch. 25.'],
        ['Atlas ch. 3: no drains, 2 crutches with partial weight bearing for 3 weeks, no routine immobilisation, a hinged brace only if the meniscus is sutured.', 'Atlas ch. 3.'],
        ['Heparin for up to 1 week and a compression stocking.', 'Atlas ch. 3.']
      )
    ], more: [
      table('Rehabilitation in the sources', ['Source', 'Plan'], [
        ['AANA Knee ch. 25', 'Locked brace, CPM, brace off at 4 weeks, sport at 4.5 months (patellar) or 6–9 months (soft tissue)'],
        ['AANA Knee ch. 26 (double bundle)', 'Locked 7 days, off crutches and brace at about 6 weeks, return at about 9 ± 2 months'],
        ['AANA Knee ch. 27 (all-inside)', 'CPM from recovery, off crutches at about 2 weeks, running at 3 months, sport not before 6 months'],
        ['Atlas ch. 3', 'No routine brace, partial weight bearing 3 weeks']
      ], 'Source: as shown. A fuller rehabilitation page follows in a later batch.')
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-knee-book'], blocks: [
      p('Single-Bundle Anterior Cruciate Ligament Reconstruction. Steps from AANA Knee ch. 25 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      how([ 'Using the medial portal technique for soft tissue ACL reconstruction requires the knee to be flexed 110 to 120 degrees to be able to accurately place the guide pins through the medial portal and ensure adequate length of the femoral socket (see Figure 25-2).', 'This technique is best used for soft tissue grafts (autologous quadruple hamstring or quadriceps tendon grafts and soft tissue allografts). The joint should always be examined for laxity (cruciate and collaterals) prior to' ],[ 'Simultaneous graft preparation on the back table is accomplished with a preparation board that maintains the graft under tension while the various sutures are applied.', 'With the authors’ technique using femoral Intrafix, they use a “Roman sandal” suture that is passed around the middle of the graft while baseball sutures are placed in the ends of the graft. The resulting construct is shown in Figure 25-3. Sizing of the graft is done very early after the autologous tendons have been skeletonized or the allograft has been thawed. If the autologous hamstring tendons are sized smaller than 8 mm for females or 8 mm or less in males, the authors add an allograft hamstring tendon to them. The authors always keep the graft under tension on the back table with the hope of reducing creep in the construct during fixation and tensioning. This tension is maintained for the entire time once the graft is prepped, prior to insertion.' ],[ 'Complete diagnostic evaluation of the joint is the first arthroscopic portion of the procedure.', 'Visualizing the popliteus tendon through the lateral gutter is the authors’ start point. The gutters and the suprapatellar pouch should be carefully inspected for loose bodies. Laxity of the collaterals should be evaluated while arthroscoping the medial and lateral compartments. Prior to graft insertion, it is important to carefully probe the menisci to identify any potentially unstable meniscal tear that might need treatment. Once the graft has been inserted and secured, repair or removal of damaged menisci is more difficult to perform because the laxity prior to reconstruction facilitates meniscal surgery.' ]),
      p('ACL in a right knee flexed to'),
      how([ 'Minimal preparation of the notch is required in most acute ACL tear situations.', 'Nevertheless, one should carefully inspect for a narrow notch, which necessitates performance of a notchplasty (Video). The authors prefer to preserve remnants of the ACL on the tibia and femur. The femoral remnant can serve as a landmark for placement of the guide pins on the femur (Figure 25-4), while the tibial remnant, which the authors often preserve at 8 mm in length, can act as a neurologic active envelope for the ACL graft, theoretically improving proprioception following ACL reconstructive surgery.11' ],[ 'Prior to drilling the tibial tunnel, it is essential to resect adequate fat pad such that the fat will not impinge into the notch and obscure the surgeon’s view (Video).', 'The authors resect the distal fat pad such that the intrameniscal ligament can be readily visualized. Once the fat pad is removed and the medial tibial flare has been exposed, the authors select an entry site for the drill guide on the anteromedial tibial surface that is just at the superior border of the sartorius fascia. When one is using the medial portal technique, it is not necessary to use the anterior edge of the MCL as an additional guide for locating the start point, and the authors prefer to use a start point closer to the tibial tubercle. Use of a commercial tibial ACL guide is encouraged for placing the tibial guide pin. The guide facilitates accurate placement of the guide pin and can reduce the risk of injury to the articular surface. The tip of this guide should be placed at the anatomical center of the ACL on the tibia, which should be midway between the medial and lateral extents of the ACL attachment and located in the anteroposterior plane at the most posterior attachment of the anterior horn of the lateral meniscus. The accurate position of the guide pin should be ascertained before overdrilling it. If the guide pin is more than a few millimeters distant from anatomic center of the ACL, it should be replaced prior to reaming. If the guide pin is within 2 mm of the optimal position, it can be slightly moved by initially overdrilling with a smaller cannulated drill. The guide pin should always be stabilized with a hemostat when it is being overdrilled so that the premature breakthrough of the drill that occurs anterior to the pin does not result in anterior migration of the tunnel. If one overdrills the 2.4-mm guide pin with a 4.5-mm cannulated drill, the guide can be displaced 1 mm in any direction by using the hemostat to push it or pull it to the appropriate position intra-articularly. If one overdrills initially with a 6-mm cannulated drill, then one can displace the guide pin 2 mm in the appropriate direction to center the guide pin in the anatomic tibial footprint of the ACL. When one is planning to use the tibial Intrafix device for a tibial fixation, the tibial tunnel should be drilled to the same diameter as the graft. The authors routinely drill the tibial tunnel prior to the femoral socket so that the tibial tunnel can be used to evacuate the bone debris from drilling the femoral socket and therefore improve visualization through that step.' ],[ 'Leaving a millimeter of femoral footprint for the ACL in place prior to determining the femoral start point for the guide pin can be beneficial.', 'The authors find that it is most helpful to think of the knee in the 90-degree flexed position. The footprint is ovoid with the long axis being on the proximal to distal line of the femur and the shorter axis being in the anterior to posterior line (see' ],[ 'Once the anatomic start point for the femoral guide pin has been determined at 90 degrees of flexion and the aimer has been positioned, it is maintained in that position while the knee is brought into hyperflexion.', 'The guide pin is then drilled out through the lateral condyle and through the skin and immediately switched out for a flexible 2.4-mm nitinol wire (Video). With the wire in place, the knee can be moved to any position, and the location of the pin can be carefully assessed in relation to the ACL femoral footprint (Figure 25-5). This flexible pin also allows one to bend the pin away from the medial femoral condyle while the acorn drill is threaded over it. This should be done in approximately 60 to 70 degrees of flexion to minimize the risk of injury to the medial femoral condyle articular cartilage. Protection of the medial femoral condyle can also be facilitated by using a half-fluted cannulated drill or by using an accessory anterolateral portal and femoral drill guide such that the guide pin is placed into the ACL femoral footprint from outside in.' ],[ 'Once the cannulated acorn drill has been brought safely into the notch, the knee is brought back to the hyperflexed position.', 'Any device that had been used to plug the tibial tunnel is then removed to facilitate drainage of fluid and bone debris from the joint. The authors typically bring a 4-mm shaver up through the tibial tunnel while drilling the femoral socket so that suction on the shaver can be used to evacuate the bone debris while drilling and watching the depth. With the femoral Intrafix system, the femoral socket needs to be a minimum of 27 mm in length, preferably 30 mm in length. In using this system, the socket should be drilled 1 mm greater in diameter than the graft was measured. Using the 7.5- to 8-mm offset over the back guide routinely generates adequate tunnel length. After the socket is drilled, all bone debris should be evacuated from the socket and the back of the joint using the shaver as a suction device. The positioning of the socket should be critically evaluated to be certain that placement was appropriate (Figure 25-6).' ],[ 'The next step is to reinsert the Beath-type femoral guide pin through the medial portal and out through the femoral socket and skin.', 'A retrieval suture is then brought into the joint and out though the femoral socket. It can then be brought down through the tibial tunnel to retrieve the graft into the femur transtibially. This is easily accomplished using the grasper up through the tibial tunnel. A #5 polyester suture is satisfactory for this step.' ],[ 'The graft is then retrieved transtibially up into the femur.', 'Because the Roman sandal weave typically results in a 2-bundle construct for the femur, these should be positioned as the graft is pulled into the femur such that they reproduce the anteromedial and posterolateral bundles of the native ACL. With use of the femoral Intrafix device, there is a trial inserter, which is brought up through the medial portal in the hyperflexed position to separate the 2 arms of the graft and dilate the tunnel to accept the sheath. A small-diameter nitinol wire is inserted through this trial device before it is removed and acts as a guide wire for the femoral sheath insertion and ultimately for the femoral screw insertion. The sheath and screw come as a packaged set and should be sized according to the manufacturer’s recommendations based on the measured diameter of the graft and the drill recommended for that diameter graft. The screw is then placed into the sheath over the nitinol wire. It is beneficial to remove the nitinol wire once the screw has been seated approximately three-quarters of the way so the tip of the wire will not be bent over by the screw.' ],[ 'Once the graft has been fixed on the femur (Figure 25-7), it should be cycled under tension prior to inserting and securing the tibial fixation device.', 'Kleweno et al12 demonstrated that every femoral fixation device has the potential for creep with cyclic loading. Trying to remove some of this creep through cycling the graft under tension prior to tibial fixation makes sense. Perhaps the least well-understood factor in ACL reconstruction is tensioning the graft and the position of the knee during tensioning and fixation. The authors identified that applying a maximal pull to the graft while the knee is in full extension reliably results in a high percentage of stable knees, with the added assurance that the patient will be able to regain full extension because the graft was secured in the fully extended position.13' ],[ 'After the graft has been fixed on the tibial side, the joint should be examined for laxity and range of motion to be sure the tension on the graft is appropriate and full extension and flexion' ]),
      how([ 'The authors routinely use the transtibial technique when they select bone-tendon-bone autograft (or allograft) for high-demand patients.', 'The transtibial approach results in a longer femoral socket and allows the bone block, which is harvested from the tibia, to be recessed into the femoral socket an additional 8 to 10 mm if needed. This graft positioning is beneficial when the tendinous portion of the bone-tendon-bone construct measures more than 40 mm. The authors use the preoperative MRI scan to measure the patellar tendon length prior to making a decision for graft choice. If the measured length is more than 50 mm at its shortest length, this excess length may compromise fixation because the bone block in the tibial socket may project too distally, necessitating a less-than-optimal fixation technique.' ],[ 'If the preoperative MRI measurement of the patellar tendon is longer than 40 mm but less than 50 mm, the authors harvest an additional 8 to 10 mm of bone from the tibia proximal to the most proximal patellar tendon fibers (Figure 25-9).', 'This larger harvest will allow the bone block to be inserted up into the femur an additional 8 to 10 mm; therefore, the block harvested from the patella will advance that same distance into the tibia tunnel, facilitating a fixation.' ],[ 'As with soft tissue graft, the authors harvest the bone-tendon-bone autograft prior to preparing the joint.', 'The assistant can prepare the graft on the back table simultaneously while the joint is prepared. The harvest of the bone-tendon-bone graft should be performed carefully. The width of the proximal patella tendon should be accurately measured prior to the harvest. For small females, the authors accept a minimum of 8 mm for the width of the graft. On preoperative evaluation of the MRI scan, if the width of the proximal patellar tendon is less than 24 mm, the patellar tendon is not an adequate source of graft. In this case, a quadriceps tendon autograft or a hamstring autograft/allograft composite may be a better choice for the graft source. The authors use an identical procedure for notch preparation with either technique. A commercial ACL tibial guide is appropriate for passage of the tibial guide wire. The MCL pes anserinus start point will' ]),
      p('The additional bone harvested from the tibia'),
      how([ 'Drilling a transtibial tunnel as outlined previously, one can accurately place a femoral Beath guide pin using a standard commercially available over-the-top–type guide.', 'This guide is selected so that it is 2 mm more than the radius of the femoral socket that will be created. The diameter of that socket should be the diameter of the bone block harvested from the tibia measured with a snug fit. A snug fit in the femoral socket will allow use of a 7-mm cannulated titanium interference fit screw to get strong fixation.14 Once the Beath pin has been passed through the femur and out percutaneously through the lateral thigh, it is immediately removed and replaced with a 2.4-mm nitinol wire. The nitinol wire facilitates passage of the cannulated acorn drill, specifically allowing the pin to be deformed such that the tibial tunnel is not expanded posteriorly as the drill is advanced into the joint. With this technique, the femoral socket is routinely drilled to a depth of 40 mm. This length of tunnel allows the position of the proximal bone block to be adjusted as needed within the tunnel to bring the distal bone block into the tibial tunnel and avoid a potential graft–tunnel mismatch.' ],[ 'Once the femoral socket is drilled and all bone debris is removed, the Beath pin is replaced for retrieval of the graft.', 'The graft is retrieved and rotated such that the tendinous portion lies in the most distal aspect of the socket. This position is typically in the anatomic center of the ACL footprint on the femur. The bone block is then proximal within the femoral socket and the interference screw is inserted in the most proximal aspect of the socket. A commercially available notcher should be used to develop a starting position for the screw. The nitinol guide pin, over which the screw will be placed, should be inserted up into the femoral socket along with the bone block to ensure that it is parallel to the tunnel. With a snug fit of the bone block in the socket, a 7-mm diameter by 20- to 25-mm-long screw can be readily inserted, providing excellent fixation.' ],[ 'Because there is no creep between a titanium interference screw and the bone-tendon-bone graft, cycling the bone-tendon-bone graft prior to tibial fixation is not needed.', 'Again, fixation of the tibial bone block in full extension is crucial to ensure that full extension will be obtainable postoperatively. External rotation of the tibial bone block by 90 degrees will reproduce the normal ACL rotation.15' ],[ 'The authors tension with the knee in full extension (including hyperextension), applying maximal tension to the graft prior to tibial fixation.', 'Fixation in the tibial tunnel should be done with an 8- or 9-mm-diameter titanium interference screw. The length of the screw should be selected so that the tip of the screw on insertion should not impinge on the soft tissue portion of the graft. The authors routinely place the screw so that the threads abut the cancellous portion of the block and the wall of the tunnel to reduce the risk of damage to the tendinous portion of the graft.' ])
    ] }
  ]
});

/* ------------------------------------------------------------------ K24 */
export const scopyAclDouble = pack({
  id: 'scopy-acl-double-bundle-guide', title: 'Double-Bundle ACL Reconstruction', place: 'scopyKneeAcl', updated: '2026-12-23',
  summary: 'Two bundles, two tunnels: who is a candidate by footprint size, the numbers, portals, graft preparation and fixation angles, with monitor images of rupture patterns',
  aliases: ['double bundle ACL', 'anteromedial bundle', 'posterolateral bundle', 'AM bundle', 'PL bundle', 'ACL footprint size', 'anatomic double bundle', 'bifurcate ridge', 'lateral intercondylar ridge', 'two tunnels ACL', 'bundle fixation angle', 'partial ACL tear bundle'],
  badges: ['AANA Knee ch. 26', 'Atlas ch. 3', 'DeLee & Drez ch. 98'],
  basis: 'AANA Knee ch. 26 (Walker, Bullock, Fu) · Atlas ch. 3 · DeLee & Drez ch. 98',
  tagline: 'Double bundle is for a big footprint and a roomy notch. Measure first. Pass the back bundle first and fix the two at different angles.',
  stats: [
    ['> 18 mm', 'Tibial insertion: double bundle indicated. 14–18 mm: judgment. Under 14 mm: single bundle', 'op', 'AANA Knee ch. 26.'],
    ['17.7 × 9.9 mm', 'Femoral footprint size (length × width)', 'info', 'AANA Knee ch. 26.'],
    ['9 ± 2 months', 'Return to sport in the authors’ programme', 'ok', 'AANA Knee ch. 26. Sometimes up to 1 year.']
  ],
  look: [
    ['Measure the tibial insertion and the notch before you decide.', 'AANA Knee ch. 26: the decision depends on footprint size and notch shape.'],
    ['Look at the stump for single-bundle tears.', 'Atlas ch. 3 and AANA Knee ch. 26: about one quarter of tears affect one bundle.']
  ],
  act: [
    ['Use three portals: high lateral to view, accessory medial under vision above the meniscus.', 'AANA Knee ch. 26.'],
    ['Keep a bone bridge between the tunnels.', 'AANA Knee ch. 26.'],
    ['Pass the ink-marked posterolateral bundle first, then the anteromedial bundle.', 'AANA Knee ch. 26.']
  ],
  flags: [
    ['Do not use it with open growth plates, a narrow or shallow notch under 14 mm, grade 3 arthritis or a multiligament knee.', 'AANA Knee ch. 26 (relative contraindications).'],
    ['A severe bone bruise of the lateral femoral condyle raises the risk of a fracture.', 'AANA Knee ch. 26.'],
    ['Evidence is still limited.', 'AANA Knee ch. 26: the technique is not widely adopted. Atlas ch. 3: results of single and double bundle are similar.']
  ],
  numbers: ['AM–PL angle at the femur 27.6 ± 8.8°. Tibial insertion size 9–25 mm, mostly 14–18 mm (AANA Knee ch. 26).', 'Fix the PL bundle at 0° and the AM bundle at 20–30° (AANA Knee ch. 26).', 'Quadriceps strength at least 85% of the other side before return (AANA Knee ch. 26).'],
  key: [
    ['The AM bundle is tight in flexion and the PL bundle in extension.', 'DeLee & Drez ch. 98 and AANA Knee ch. 26.'],
    ['AM bundle controls forward translation, the PL bundle controls the last degrees and rotation.', 'Atlas ch. 3: sectioning the AM bundle raised forward translation at 60° and 90°, and sectioning the PL bundle at 30°.'],
    ['The rehabilitation is the same as for an anatomic single bundle.', 'AANA Knee ch. 26.']
  ],
  glance: [
    cards('By footprint', ['Ruler', 'Over 18 mm', 'Double bundle', 'ok'], ['Ruler', '14–18 mm', 'Decide by notch and tear', 'info'], ['Ruler', 'Under 14 mm', 'Single bundle', 'warn']),
    sequence('Sequence', 'Measure footprint and notch', 'Three portals', 'Two femoral and two tibial tunnels with a bone bridge', 'Pass the PL bundle, then the AM bundle', 'Fix PL at 0° and AM at 20–30°'),
    dodont(['Measure before you decide', 'Mark the PL bundle with ink'], ['Use it in a multiligament knee', 'Cross the tunnels'])
  ],
  mistakes: [
    ['Offering double bundle to every patient', 'A small footprint or narrow notch cannot hold two tunnels.', 'Measure the footprint (over 18 mm) and the notch (over 14 mm).'],
    ['Fixing both bundles in the same position', 'The two bundles are tight in different positions, so one will be too tight or too loose.', 'Fix the PL at 0° and the AM at 20–30°.'],
    ['Letting tunnels touch', 'Overlap raises the risk of fracture and weak fixation.', 'Plan the bone bridge and the tunnel size beforehand.']
  ],
  from: 'Walker GN, Bullock JM, Fu FH, AANA Knee ch. 26; Prejbeanu R, Vermesan D, Atlas ch. 3; Niska JA et al, DeLee & Drez ch. 98.',
  refs: ['aana-knee-ch26', 'atlas-knee-ch3', 'delee-4e-ch98'],
  verify: [
    'AANA ch. 26 says that no absolute indications exist and that the technique has not been widely adopted. Atlas ch. 3 says that single and double bundle results are similar. We do not recommend either.',
    'Fixation angles are from AANA ch. 26 only. The other chapters we read fix a single graft in a different position. See the tunnels and fixation page.',
    'The graft-preparation steps use the authors’ devices. We give no brand names.'
  ],
  parts: [
    { id: 'who', title: 'Who and why', blocks: [
      quickFig('scopy-k-26_3', 'Rupture patterns at arthroscopy. (A) A stretched posterolateral bundle. (B) The anteromedial bundle torn from the femur.', A26('26-3', '360')),
      facts(
        ['Double bundle fits: a two-bundle complete tear, partial tears of both bundles with poor tissue, or one bundle torn and the other partly torn and weak.', 'AANA Knee ch. 26.'],
        ['A tibial insertion over 18 mm points to double bundle. 14–18 mm is a judgement based on the notch.', 'AANA Knee ch. 26.'],
        ['Relative contraindications: tibial insertion under 14 mm, open growth plates, a severe bone bruise of the lateral femoral condyle, a narrow or shallow notch (under 14 mm), grade 3 arthritis, a multiligament injury.', 'AANA Knee ch. 26.']
      ),
      fig('scopy-k-26_2', 'Cadaver knees showing the two ACL bundles. AM: anteromedial. PL: posterolateral. (A) Knee in extension. (B) Knee in flexion.', A26('26-2', '358')),
      fig('scopy-k-26_1', 'The anteromedial (AM) and posterolateral (PL) bundles at 90° of flexion. The lateral intercondylar ridge and the bifurcate ridge are marked.', A26('26-1', '356'))
    ] },
    { id: 'technique', title: 'Technique in brief', blocks: [
      facts(
        ['Use three portals. A high lateral portal for viewing, a lower central medial portal, and an accessory medial portal under vision above the meniscus.', 'AANA Knee ch. 26.'],
        ['Use bony and soft-tissue landmarks, and the notch width, to plan the tunnels.', 'AANA Knee ch. 26.'],
        ['Keep a bone bridge between the tunnels.', 'AANA Knee ch. 26.'],
        ['If soft tissue autograft is too small, add allograft, and tell the patient before surgery.', 'AANA Knee ch. 26.'],
        ['Mark the PL bundle with ink. Pass it first.', 'AANA Knee ch. 26.']
      ),
      fig('scopy-k-26_5', 'The graft: (A) anteromedial and posterolateral bundles of a hamstring graft. (B) Prepared quadriceps tendon graft with a bone block.', A26('26-5', '363'))
    ], more: [
      pearl('Double bundle is a way to put grafts where the native bundles were. Single-bundle anatomic reconstruction is also anatomic. The central message is the footprint, not the number of tunnels.')
    ] },
    { id: 'after', title: 'After surgery', blocks: [
      facts(
        ['Brace locked in extension for 7 days with crutches. Weight bearing as soon as the nerve block wears off if no meniscal repair.', 'AANA Knee ch. 26.'],
        ['Heel slides and quadriceps work from day 1. CPM from 0–45°, adding 5–10° a day.', 'AANA Knee ch. 26.'],
        ['Off crutches and brace at about 6 weeks. Jogging and cycling after 3 months. Cutting later, after functional tests.', 'AANA Knee ch. 26.'],
        ['Return to sport after painless activity, no effusion, a stable knee, at least 85% quadriceps strength and passing the functional tests.', 'AANA Knee ch. 26.']
      ),
      link('/topic/scopy-acl-single-bundle-guide', 'Tunnels, passage and fixation for single bundle')
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-knee-book'], blocks: [
      p('Anatomic Double-Bundle Anterior Cruciate Ligament Reconstruction. Steps from AANA Knee ch. 26 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      p('Positioning and Examination Under Anesthesia'),
      how([ 'Various anesthesia options can be used, depending on anesthesiologist, patient, and surgeon preferences.', 'These include general anesthesia with or without a regional nerve block or spinal anesthesia. In addition, when a regional nerve block is used with general anesthesia, it may be performed preor postoperatively. Once anesthesia has been induced, the first step is a thorough examination under anesthesia. The injured knee and contralateral normal knee are examined for ROM and laxity. A thorough knee examination is done to evaluate collateral, posterolateral corner ligament integrity, and posterior cruciate ligament status. Specific to the ACL, the authors perform the anterior drawer, Lachman, and pivot shift tests. The examination under anesthesia findings are compared to the measurements from the in-office examination. The pivot shift test' ]),
      how([ 'Once examination under anesthesia is performed, the supine patient is brought distally on the bed to the point where the knees are beyond the articulation in the bed where the foot portion will be flexed.', 'This facilitates adequate maximal flexion to at least 120 degrees when the foot piece of the bed is maximally flexed. The nonoperative lower extremity is secured in a padded well-leg holder in the lithotomy position to safely facilitate access to the operative knee from the medial side. A well-padded tourniquet is applied in the proximal portion of the thigh of the operative extremity, and the extremity is secured in an arthroscopic leg holder with the post at the level of the tourniquet.' ]),
      p('Graft Choice and Preparation'),
      how([ 'The graft options for double-bundle reconstruction fall into 2 main categories, including soft tissue and soft tissue with bone block.', 'The authors use hamstring autograft or allograft for all soft tissue grafts (Figure 26-5). With the autograft, the authors typically use the semitendinosus graft doubled for the anteromedial bundle and the gracilis doubled (or tripled) for the posterolateral bundle. If the autograft size is inadequate, the surgeon should have allograft options readily available for supplementation and should discuss this possibility with the patient preoperatively. For the quadriceps with patellar bone block, the authors split the soft tissue portion for the 2 bundles and maintain the bone block for the femoral origin side.26 The authors take preoperative measurements to ensure that the thickness of the quadriceps tendon and quality are appropriate for proper incorporation. They also measure patellar thickness and length to ensure it is large enough to accommodate bone block harvest with low risk of fracture (see Figure 26-5).' ],[ 'Various factors influence graft choice.', 'The authors recommend autograft tissue in younger patients, especially those involved in high-risk sport/activity. The main limitation on autograft' ],[ 'The authors typically use the EndoButton continuous loop for suspensory femoral fixation (method detailed in the femoral fixation discussion), but several options are available.', 'For the soft tissue grafts, the authors prepare both ends of each graft with #2 Ticron whip stitched sutures with appropriate tensioning throughout suturing. The portion of the graft to go within the femoral tunnel is sutured and marked at the appropriate depth for full seating and an additional 7 mm to allow for the EndoButton to totally exit the tunnel and flip. The tunnel must also be drilled to a depth at least 7 mm beyond the desired length of the graft in the tunnel to allow the EndoButton to flip. If the authors use a fibrin clot, it is sutured into the graft using resorbable nonbraided clear suture on the femoral side of the intra-articular portion of the graft.' ]),
      p('Portal Placement and Diagnostic Arthroscopy'),
      how([ 'The order of graft harvest/preparation and diagnostic arthroscopy will depend on the surgeon’s examination findings and graft choice.' ],[ 'Appropriate portal placement is critical in performing thorough diagnostic arthroscopy and for accurate tunnel placement/drilling.', 'The authors use and recommend 3 portals for that reason (Figure 26-6).27 The first portal is the lateral portal, which is more accurately a high lateral portal created above Hoffa’s fat pad, and is created with an 11-blade scalpel. This high lateral portal will give a good overview of ACL anatomy within the notch. Subsequently, the central portal and accessory medial portal are created with 18-gauge needle localization under direct visualization. The central portal is adjacent to the patellar tendon on the medial edge or transpatellar at times in the distal one-third of the notch just above the joint line and intermeniscal ligament. The central portal facilitates looking straight at the ACL and both insertion sites and is also used for A B' ],[ 'The ACL injury pattern is thoroughly evaluated because there is variability in ACL rupture patterns,18 and this must be respected in determining reconstruction needs.', 'All 3 portals are used to evaluate the origin and insertion sites of the ACL. The native femoral origin is best seen via the central and medial portals. Prior to preparing the medial wall of the lateral femoral condyle, any remaining soft tissue at the origin is carefully probed, and the outline of the soft tissue is preserved when using the arthroscopic shaver and radiofrequency thermal device (Arthrocare). The osseous landmarks are also examined and include the lateral intercondylar ridge and bifurcate ridge. Osseous and soft tissue landmarks are useful for determining the native origin site.6,28 The tibial insertion site is best seen from the lateral portal, and appreciating the entire footprint for both bundles is critical to placement of the tunnels. Placing the leg in a figure-4 position can better demonstrate the posterior extent of the posterolateral bundle insertion, and a probe can be used when remnant tissue exists to facilitate visualization. When remnant tissue is present, the surgeon may sharply dissect the tissue to get a good overview of the entire footprint. The native ACL dimensions are measured with a malleable arthroscopic ruler (Smith & Nephew) and compared to the MRI measurements (Figure 26-7). The authors measure the entire ACL origin, insertion footprint, and individual bundles. Notch dimensions are also critical and are measured because a narrow notch (< 14 mm) will not facilitate drilling of 2 tunnels. The preand intraoperative data are used to determine final reconstruction technique respecting the double-bundle concept.' ]),
      p('Tunnel Placement and Drilling'),
      how([ 'Once the femoral origin and tibial insertion site positions and dimensions are appreciated, the next step is to mark the center of the planned tunnels and then perform drilling.', 'The tunnel size will vary between patients because they are based on the size of their footprint and graft size, but typically, the anteromedial tunnel is 7 to 8 mm and the posterolateral tunnel is 5 to 7 mm. The tunnel sizes are planned to be 1 to 2 mm smaller in diameter than the native bundle sizes to allow for an appropriate bone bridge of 2 mm between the 2 tunnels on the tibial and femoral sides.' ],[ 'The femoral posterolateral tunnel is created first.', 'With the arthroscope in the central portal, a Steadman awl is introduced via the accessory medial portal and is advanced 3 mm into the center of the posterolateral bundle. A flexible guide wire is then introduced, seated in the pilot hole from the awl, and advanced through the lateral femoral cortex with the knee flexed. Knee hyperflexion in femoral tunnel drilling is more critical when using a straight pin to avoid posterior trajectory. A small incision is made at the wire exit over lateral thigh, and the depth gauge is used to measure the length from the lateral cortex to medial wall of lateral femoral condyle. The cannulated flexible reamer is then advanced over the guide wire approximately 7 mm more shallow than the full length of the guide wire in the bone to avoid lateral blow out, but the aim is to achieve at least 20 mm of graft depth in the tunnel. The EndoButton drill is used to perforate the lateral cortex for passage of the fixation device later on the femoral side.' ],[ 'The tibial tunnels are then created, with the posterolateral bundle being created first.', 'A sharp vertical 3- to 4-cm incision is made over the proximal portion of the anteromedial tibia 2 cm below the joint line and 1 to 2 cm medial to the tibial tubercle. Full-thickness soft tissue flaps are created. The arthroscope is placed in the lateral portal, and an ACL tip guide set at 45 degrees is inserted into the joint through the medial portal and placed at the marked center of the posterolateral bundle. The tip guide drill sleeve is advanced until it is secured against the anteromedial cortex of the tibia, anterior to the superficial medial collateral ligament. The straight 3.2-mm guide wire is advanced to the center of the tip of the guide in the center of the bundle. Next, the guide is set at 55 degrees, and the tip is centered in the anteromedial bundle. Externally, the starting points are planned 2 cm apart so that both tibial tunnels maintain an adequate bony bridge on the tibial cortex. The drill sleeve is secured, and the guide wire is advanced to the center of the anteromedial bundle. Both guide pins are advanced further into the joint, and the knee is taken to full extension to ensure there is no impingement with the roof of the notch and planned graft–tunnel position. The tibial tunnels are then drilled over guide wires approximately 1 to 2 mm smaller than planned final size and sequentially dilated in 0.5-mm increments up to the final desired size.' ],[ 'The femoral anteromedial tunnel center is identified with the arthroscope viewing from the central portal, and the Steadman awl is used to make the pilot hole.', 'Femoral anteromedial tunnel guide wire placement and reaming may take place through 3 sites (via the accessory medial portal, transtibially through the posterolateral tibial tunnel, or transtibially through the anteromedial portal). However, the authors have found that for true anatomic placement, the accessory medial portal will nearly always (> 95%) produce the desired starting point. Drilling the femoral anteromedial tunnel through the posterolateral tibial tunnel will work in some (~ 50%) cases, whereas it is rare (~ 10%) for the transtibial through the anteromedial tibial tunnel to work, and it runs the risk of creating a high femoral anteromedial tunnel. Whichever option is chosen, the most important factors are anatomic, divergent tunnels that maximize tunnel length. Dilation of the femoral tunnel to the desired diameter can then be performed, and an EndoButton drill bit is used to perforate lateral cortex for fixation device passage.' ]),
      p('Graft Passage, Tensioning, and Fixation'),
      how([ 'Looped suture at the ends of the flexible drill guide wires or on the ends of a Beath pin are passed through the medial portal and up through the femoral posterolateral tunnel, and then the distal end is retrieved with a suture retriever through the tibial posterolateral tunnel.', 'The same is done for the anteromedial tunnel with another looped suture. As an extra precaution, the authors typically use different colored sutures to facilitate keeping track of tunnels and grafts as a supplement to direct visualization. The posterolateral graft is the first reconstructed bundle that is passed and is secured on the femoral side. Once that is examined, the anteromedial bundle is passed. Appropriate position of the EndoButton fixation devices on the lateral cortex is confirmed visually by observing intra-articular graft position when tugging on each graft and also fluoroscopically to see the button seated on the lateral cortex. The grafts are cycled with tension if no fibrin clot was used. If a fibrin clot was used, the authors do not cycle the knee to avoid extrusion of the clot from within the grafts.' ],[ 'The tibial fixation of the posterolateral bundle is performed at 0 degrees, and the anteromedial bundle fixation is done at 20 to 30 degrees in keeping with their position of maximal tightness from biomechanical studies.', 'The leg is placed on an adjustable-height Mayo stand for stability during tibial fixation. Various fixation devices may be used, such as interference screws, suture post cortical fixation, staples, etc. The authors prefer interference screw fixation for the tibial side and routinely use nonabsorbable biocompatible interference screws. The screw size should be the same as the tunnel diameter or 1 mm wider in diameter for good fit. Final arthroscopic inspection is performed to evaluate graft position, ensure there is no impingement at full extension, and probe the graft to confirm good tension. This final inspection of the graft uses the same principles emphasized throughout the case of carefully analyzing the femoral origin and tibial insertion sites and is done from all 3 portals for the best overview. Sterile dressings are applied after incision closure. A foot-to-thigh dressing for gentle compression and a cool pack are applied. Finally, a hinged knee brace locked in extension is applied.' ]),
      p('With Quadriceps Tendon With Bone Block'),
      how([ 'The main differences between the authors’ quadriceps tendon bone block technique and the all soft tissue graft technique are detailed later in this chapter.', 'The femoral tunnel is created to respect the double-bundle concept; therefore, the center of the femoral tunnel is placed in the center of the entire ACL femoral footprint at the border between the anteromedial and posterolateral bundles at the bifurcate ridge (Figure 26-8).' ],[ 'The tibial tunnels are created next in the same fashion as described previously.', 'The Beath pin with looped suture is passed through the femoral tunnel via the medial portal and is viewed from the lateral portal. The looped suture is used to shuttle passage sutures for the EndoButton that was prepared on bone block side of graft. The bone block prepared with the EndoButton is then passed through the medial portal, pulled into the femoral tunnel, and appropriately seated. The fixation device position on the lateral femoral cortex is confirmed per the previous fashion. The authors prepare their quadriceps tendon bone block grafts with the posterolateral bundle marked with blue ink for easy visualization. They ensure that the split soft tissue portions of the graft are appropriately oriented, with the posterolateral inked bundle more distal in the posterolateral region of the femoral origin for direct trajectory into posterolateral tunnel (see Figure 26-8).' ],[ 'The same goes for ensuring proper anatomic orientation of the anteromedial bundle, which is not marked with ink.', 'The sutures for the posterolateral and anteromedial soft tissue portions of the graft are retrieved and pulled through the respective tibial tunnels. The posterolateral portion is passed first into the knee joint from the medial portal and then pulled down into the posterolateral tibial tunnel. Then, the anteromedial portion is pulled down into the anteromedial tibial tunnel. Tibial fixation is performed as previously described (Figure 26-9).' ])
    ] }
  ]
});
