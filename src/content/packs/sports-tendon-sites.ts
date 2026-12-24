import { APLEY_FIG, DELEE_SM_FIG } from '../courtesy';
import { cards, dodont, facts, fig, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const D106 = (f: string, pg: string) => DELEE_SM_FIG(106, 'Extensor Mechanism Injuries of the Knee', f, pg);
const D116 = (f: string, pg: string) => DELEE_SM_FIG(116, 'Ligamentous Injuries of the Foot and Ankle', f, pg);
const D117 = (f: string, pg: string) => DELEE_SM_FIG(117, 'Tendon Injuries of the Foot and Ankle', f, pg);

/* ------------------------------------------------------------------ patellar tendinopathy */
export const sportsPatellar = pack({
  id: 'sports-patellar-tendinopathy-guide', title: 'Patellar Tendinopathy (Jumper’s Knee)', place: 'sportsTendon', updated: '2026-12-24',
  summary: 'Pain at the lower pole of the patella in jumping athletes: Blazina stages, what to examine, which scan, eccentric loading for 12 weeks first, injections, and when surgery is considered',
  aliases: ['jumper knee', 'jumpers knee', 'patellar tendinitis', 'patellar tendinosis', 'patella tendon pain', 'infrapatellar tendinopathy', 'Blazina', 'anterior knee pain athlete', 'volleyball knee', 'basketball knee', 'quadriceps tendinopathy'],
  badges: ['DeLee & Drez ch. 106'],
  basis: 'DeLee & Drez 4e ch. 106, Extensor mechanism injuries of the knee',
  tagline: 'Pain at the lower pole of the patella in a jumper. Rest the load, build the tendon with isometric then eccentric work for at least 12 weeks, image only if that fails.',
  stats: [
    ['3 months', 'Of non-operative treatment before imaging and a surgical decision', 'info', 'DeLee ch. 106, Fig. 106-9 algorithm.'],
    ['12 weeks', 'Eccentric training first: surgery gave no advantage over it in grade 3 tendinopathy', 'info', 'DeLee ch. 106: Bahr randomised trial, 35 patients (40 knees).'],
    ['44% / 32%', 'Elite male volleyball / basketball players with jumper’s knee. Cyclists: none', 'warn', 'DeLee ch. 106: Lian and colleagues.']
  ],
  look: [
    ['Tender at the lower pole of the patella and top of the tendon, felt best with the knee extended.', 'DeLee ch. 106: tenderness may be present in extension and absent in flexion.'],
    ['Pain with resisted knee extension and with full passive flexion. Jumping, kicking or leaping sport.', 'DeLee ch. 106.']
  ],
  act: [
    ['Take an X-ray at the start. Look for osteoarthritis, a spur at the lower pole and tendon calcification.', 'DeLee ch. 106: plain films in all patients.'],
    ['Start isometric quadriceps work now and eccentric work as pain allows. Check again at 6 weeks.', 'DeLee ch. 106: stretching and isometrics immediately; isotonic or isokinetic only when symptoms improve.']
  ],
  flags: [
    ['Sudden pain with a gap or a high-riding patella is not tendinopathy: think rupture (Blazina stage 4).', 'DeLee ch. 106: stage 4 is complete rupture.'],
    ['Steroid injection near the tendon: ruptures are documented after it.', 'DeLee ch. 106: corticosteroid limits the inflammatory phase of healing; ruptures documented after it.']
  ],
  numbers: ['Ultrasound or MRI only when 3 months of treatment has failed or surgery is planned', 'Spur at the lower pole: less likely to recover without surgery'],
  key: [
    ['The tendon, not inflammation, is the problem: biopsies show degeneration with almost no inflammatory cells.', 'DeLee ch. 106: Khan and colleagues, painful tendons showed no inflammation.'],
    ['Load builds the tendon and overload breaks it: the loading regime is the treatment.', 'DeLee ch. 106: cyclic tensile loading is needed for tendon health.'],
    ['Both ultrasound and MRI show abnormal tendons in people without pain, so scan results alone do not decide.', 'DeLee ch. 106: many intratendinous lesions on MRI or ultrasound were asymptomatic.']
  ],
  glance: [
    cards('Blazina stages', ['Timer', 'Stage 1', 'Pain only after activity', 'ok'], ['Activity', 'Stage 2', 'Pain at the start, eases after warm-up, returns with fatigue', 'warn'], ['AlertTriangle', 'Stage 3', 'Constant pain, at rest and in activity', 'danger'], ['Siren', 'Stage 4', 'Complete rupture', 'danger']),
    sequence('Plan', 'X-ray', '3 months: isometric then eccentric loading', 'Better: carry on, return to sport', 'No better: ultrasound or MRI', 'Abnormal: consider surgery'),
    dodont(['Check ankle dorsiflexion', 'Re-assess at 6 weeks', 'Give the full 3 months'], ['Inject steroid', 'Rely on a scan alone', 'Rush to surgery'])
  ],
  mistakes: [
    ['Ordering an MRI at the first visit', 'Imaging is not routinely necessary for patellar or quadriceps tendinosis.', 'Treat for 3 months, then scan if no better (DeLee ch. 106).'],
    ['Stopping the rehab at 6 weeks because there is no change', 'Improvement at 6 weeks predicts success, but no improvement tells you nothing.', 'Complete the full 3 months (DeLee ch. 106).'],
    ['Injecting steroid for a quick fix', 'Steroid limits tendon healing and ruptures have followed.', 'Load the tendon (DeLee ch. 106).']
  ],
  from: 'DeLee & Drez 4e ch. 106 (Fig. 106-9 algorithm, Table 106-1, Blazina stages).',
  refs: ['delee-4e-ch106'],
  verify: [
    'The book names eccentric training and isometric work but gives no weights, sets or repetitions. None are given here.',
    'Cook and Purdam tendon continuum was not found in an opened book, so it is left out.',
    'PRP, sclerosing injections and tenocyte injections are described in DeLee with mixed results; no recommendation is made here.'
  ],
  parts: [
    { id: 'plan', title: 'The plan at a glance', blocks: [
      quickFig('sp-patellar-algorithm', 'Treatment algorithm for patellar tendinopathy: three months of non-operative treatment first. If there is no improvement, scan with ultrasound or MRI. Surgery only when the scan is abnormal.', D106('106-9', '1279')),
      table('Which one, and when', ['Step', 'When', 'What'], [
        ['First 3 months', 'Every patient', 'Activity change, isometric quadriceps work from the start, eccentric work as symptoms settle, re-assess at 6 weeks'],
        ['Scan', 'No improvement after 3 months', 'Ultrasound or MRI. No abnormality: carry on with treatment'],
        ['Surgery', 'Abnormal scan and no improvement', 'Excise the diseased tendon, open or arthroscopic']
      ], 'Source: DeLee & Drez ch. 106, Fig. 106-9.')
    ], more: [
      facts(
        ['If you see a patient with a history and examination of patellar tendinitis, take plain films and look for osteoarthritis, maltracking and spurs. They do not change the first treatment.', 'DeLee ch. 106.'],
        ['The 6-week visit is for reassurance and to check compliance. Improvement at 6 weeks predicts success. No improvement gives no information: complete the 3 months.', 'DeLee ch. 106.'],
        ['Pain and an obvious spur at the lower pole of the patella make recovery without surgery less likely.', 'DeLee ch. 106.']
      )
    ] },
    { id: 'exam', title: 'Examine', blocks: [
      table('Blazina stages', ['Stage', 'Pain'], [
        ['1', 'Only after activity'],
        ['2', 'At the start of activity, gone after warm-up, may return with fatigue'],
        ['3', 'Constant, at rest and during activity'],
        ['4', 'Complete rupture of the patellar tendon']
      ], 'Source: DeLee & Drez ch. 106 (Blazina and colleagues).')
    ], more: [
      facts(
        ['Pain is often centred on the lower pole of the patella and the top of the tendon. There may be a feeling of bogginess, and warmth, swelling or crepitus.', 'DeLee ch. 106.'],
        ['Pain with resisted extension and with full passive flexion. Tender in extension, often not tender in flexion.', 'DeLee ch. 106.'],
        ['Young patients in a growth spurt: the tendon may not lengthen as fast as the bones, leaving a relative length discrepancy.', 'DeLee ch. 106.']
      ),
      table('Risk factors printed in DeLee', ['Risk', 'Finding'], [
        ['Sport', 'Jumping, kicking, leaping: volleyball and basketball. 44% and 32% of elite male players, cyclists none (Lian)'],
        ['Training', 'Linear with training volume in volleyball, and higher on a harder surface (Ferretti)'],
        ['Ankle', 'Low dorsiflexion raises risk in junior elite basketball players: 36.5° was the best screening cut-off (Backman and Danielson)'],
        ['Person', 'Male (twice as likely), taller, heavier, younger (Zwerver)'],
        ['Drugs and illness', 'Steroid injections, fluoroquinolone antibiotics, diabetes, gout, renal failure, hypothyroidism, chondrocalcinosis (DeLee Box 106-1 lists more)']
      ], 'Source: DeLee & Drez ch. 106.')
    ] },
    { id: 'scan', title: 'Which scan, and when', blocks: [
      fig('sp-patellar-tendon-us', 'Ultrasound of the patellar tendon: the arrow points to a hypoechoic region in the tendon.', D106('106-6', '1277')),
      fig('sp-patellar-tendon-mri', 'MRI of the knee: high signal in the tendon.', D106('106-8', '1278')),
      table('Which one, and when', ['Test', 'When', 'What it shows'], [
        ['X-ray', 'All patients at the start', 'Traction spur at the lower pole, calcification, osteoarthritis, patellar position'],
        ['Ultrasound', 'No improvement or surgery planned', 'Hypoechoic areas in the tendon. Grey-scale with Doppler together confirmed the diagnosis best (Warden)'],
        ['MRI', 'No improvement or surgery planned', 'Thickening (back, centre or inner side) and focal high signal at the back of the upper tendon. No change on T2: non-operative care may work better']
      ], 'Source: DeLee & Drez ch. 106.')
    ], more: [
      facts(
        ['In one study of 30 patients and 33 matched controls, ultrasound was more accurate than MRI for confirming a clinical diagnosis.', 'DeLee ch. 106: Warden and colleagues.'],
        ['Many tendons with lesions on MRI or ultrasound had no symptoms, so a scan finding has to match the clinical picture.', 'DeLee ch. 106: Khan and colleagues.']
      )
    ] },
    { id: 'treat', title: 'Treat', blocks: [
      table('Which one, and when', ['Option', 'Evidence in DeLee', 'Use'], [
        ['Isometric then eccentric loading', 'Randomised trial: surgery no better than 12 weeks of eccentric training (35 patients, grade 3)', 'First for everyone, at least 12 weeks'],
        ['Stretching, activity change, cooling', 'Few well-built studies', 'Alongside loading'],
        ['Steroid injection', 'Limits the inflammatory phase of healing; ruptures documented', 'Avoid'],
        ['PRP', 'Small studies improved; mixed reviews because methods are not standard', 'Not recommended as routine from this source'],
        ['Polidocanol sclerosing injection', '101 patients: moderate gain; most still had reduced function at 2 years', 'Research option'],
        ['Surgery', 'Excise the diseased tendon; 14 of 16 elite athletes returned at the same level', 'After 3 months and an abnormal scan']
      ], 'Source: DeLee & Drez ch. 106.'),
      warn('Anti-inflammatory drugs are listed in DeLee as part of initial care, but the same chapter reports that healing patellar tendon had poorer mechanical properties with them than with paracetamol.')
    ], more: [
      facts(
        ['Surgery: split the tendon lengthwise and excise the jelly-like degenerate tissue, close with absorbable suture. In one series of 10 all returned to sport.', 'DeLee ch. 106: Roels and colleagues.'],
        ['Authors’ method: a midline incision over the top third of the tendon and an excision as when taking a bone-patellar tendon-bone graft, then early mobilisation and full weight bearing.', 'DeLee ch. 106.'],
        ['Arthroscopic debridement of the fat pad, the diseased tendon and the lower pole in 73 knees gave significant improvement maintained for at least 3 years. Some could not return at the old level, or played with symptoms.', 'DeLee ch. 106: Pascarella and colleagues.'],
        ['Most athletes who had surgery lose that season. Most others finish the season and decide on surgery in the off-season.', 'DeLee ch. 106.']
      ),
      link('/topic/sports-tendinopathy-guide', 'Tendinopathy: what it is and how it fails', 'The general model for every tendon')
    ] },
    { id: 'terms', title: 'Words used for tendon problems', blocks: [
      table('Terms', ['Term', 'Old name', 'Meaning'], [
        ['Paratenonitis', 'Tenosynovitis, peritendinitis', 'Inflammation of the paratenon only'],
        ['Paratenonitis with tendinosis', 'Tendinitis', 'Paratenon inflammation with degeneration inside the tendon'],
        ['Tendinosis', 'Tendinitis', 'Degeneration inside the tendon without inflammation, often a palpable nodule'],
        ['Tendon strain or tear', '', 'Symptomatic overload: acute under 2 weeks, subacute 4 to 6 weeks, chronic over 6 weeks (as printed)']
      ], 'Source: DeLee & Drez ch. 106, Table 106-1 (Maffulli and colleagues). Use “tendinopathy” until a biopsy says more.')
    ] }
  ]
});

/* ------------------------------------------------------------------ Achilles tendinopathy */
export const sportsAchillesTendinopathy = pack({
  id: 'sports-achilles-tendinopathy-guide', title: 'Achilles Tendinopathy: Insertional and Mid-Portion', place: 'sportsTendon', updated: '2026-12-24',
  summary: 'Heel and calf pain in runners and older athletes: tell insertional from non-insertional, examine and image, eccentric exercise first, what to avoid, and which operation for which patient',
  aliases: ['Achilles tendinitis', 'Achilles tendinosis', 'noninsertional Achilles', 'insertional Achilles', 'mid-portion Achilles', 'Haglund', 'pump bump', 'retrocalcaneal bursitis', 'heel pain runner', 'FHL transfer', 'Silverskold test', 'Achilles debridement', 'eccentric heel drops'],
  badges: ['DeLee & Drez ch. 117'],
  basis: 'DeLee & Drez 4e ch. 117, Tendon injuries of the foot and ankle',
  tagline: 'Decide first: pain 2 to 6 cm above the heel (mid-portion) or at the heel (insertional). Treat with rest from the offending load, footwear change and eccentric exercise. Steroid injection is not recommended.',
  stats: [
    ['2 to 6 cm', 'Above the heel: where mid-portion tendinopathy and most ruptures occur', 'info', 'DeLee ch. 117.'],
    ['First line', 'Rest, activity and footwear change, eccentric physiotherapy', 'ok', 'DeLee ch. 117: conservative care is always first.'],
    ['No steroid', 'Corticosteroid injection is not recommended: catabolic and a risk of rupture', 'danger', 'DeLee ch. 117.']
  ],
  look: [
    ['Mid-portion: tender fusiform swelling 2 to 6 cm above the heel, often in runners.', 'DeLee ch. 117.'],
    ['Insertional: tender at the back of the heel where the tendon inserts, with a bony lump (Haglund) or bursitis, more with age.', 'DeLee ch. 117.']
  ],
  act: [
    ['Look at limb alignment: leg length and cavus or flat foot. Test gastrocnemius tightness with the Silverskold test.', 'DeLee ch. 117.'],
    ['Take an ankle X-ray in every case. Scan only for doubt, response prediction or surgery planning.', 'DeLee ch. 117: neither ultrasound nor MRI is necessary in most cases.']
  ],
  flags: [
    ['Sudden pain with a gap or a flat Thompson test is a rupture, not tendinopathy.', 'DeLee ch. 117.'],
    ['Calcification inside the tendon and age over 55 gave worse results after surgery.', 'DeLee ch. 117.']
  ],
  numbers: ['Surgery only after conservative care has failed', 'Open debridement: over 80% success'],
  key: [
    ['Call it tendinopathy, then say insertional or non-insertional. The old words tendinitis and tendinosis can mislead.', 'DeLee ch. 117, after Maffulli and colleagues.'],
    ['Midline tenderness fits insertional tendinopathy and lateral or medial tenderness fits retrocalcaneal bursitis. This is not specific.', 'DeLee ch. 117.'],
    ['Eccentric exercise gave better results than other non-operative treatments for the mid-portion.', 'DeLee ch. 117.']
  ],
  glance: [
    cards('Which one', ['Activity', 'Mid-portion', '2 to 6 cm above the heel, fusiform swelling', 'info'], ['Anchor', 'Insertional', 'At the heel, spur, Haglund, bursa', 'warn']),
    sequence('Steps', 'Rest from the load, footwear', 'Eccentric physiotherapy', 'Extra treatments if no better', 'Surgery by type of disease'),
    dodont(['Examine alignment and Silverskold', 'X-ray every case', 'Individualise the intermediate options'], ['Inject steroid', 'Assume a scan is needed', 'Operate before conservative care'])
  ],
  mistakes: [
    ['Injecting steroid into the painful tendon', 'It weakens the tendon and ruptures follow.', 'Use loading and footwear change (DeLee ch. 117).'],
    ['Missing a calf that is too tight', 'A tight gastrocnemius loads the tendon.', 'Do the Silverskold test in every case (DeLee ch. 117).'],
    ['Treating mid-portion and insertional disease the same', 'The operations and the recovery are different.', 'Decide the site first (DeLee ch. 117).']
  ],
  from: 'DeLee & Drez 4e ch. 117 (Joos, Tran, Kadakia figures).',
  refs: ['delee-4e-ch117'],
  verify: [
    'DeLee does not give exercise doses (sets, repetitions, load). None are given here.',
    'PRP, shock-wave, laser and glyceryl trinitrate patches are listed as options with limited evidence; the book gives no recommendation.',
    'Return times after surgery are the author’s own plan, not a standard.'
  ],
  parts: [
    { id: 'sites', title: 'Which site is it?', blocks: [
      quickFig('sp-achilles-tendinosis-photo', 'Right Achilles tendinosis: the tendon is thickened on the affected right side compared with the normal left.', D117('117-12', '1422')),
      table('Which one, and when', ['', 'Mid-portion (non-insertional)', 'Insertional'], [
        ['Pain', 'Ache above the heel, runners, worse with prolonged running, later at rest', 'Heel, midline, with stairs, hard-surface running, may start with hard exercise only'],
        ['Tender', 'Fusiform thickened tender tendon about 2 to 6 cm above the calcaneus', 'Back of the calcaneal ridge. Lateral or medial tenderness: think bursitis'],
        ['Seen', 'Swelling of the tendon', 'Lump over the whole back of the heel, or at the upper outer corner (Haglund, “pump bump”)'],
        ['X-ray', 'Soft tissue thickening or calcification', 'Spur on the insertional ridge, Haglund, calcification in the tendon'],
        ['Who', 'Runners', 'Athletes, and more with age as the tendon degenerates']
      ], 'Source: DeLee & Drez ch. 117.')
    ], more: [
      facts(
        ['Check limb alignment, leg-length difference, and cavus against flat feet.', 'DeLee ch. 117.'],
        ['Test for tight gastrocnemius with the Silverskold test in every suspected case.', 'DeLee ch. 117.'],
        ['Retrocalcaneal bursitis and Haglund deformity are additional problems that go with insertional disease.', 'DeLee ch. 117.']
      )
    ] },
    { id: 'imaging', title: 'Imaging', blocks: [
      fig('sp-achilles-mri-insertional', 'T1-weighted MRI of insertional Achilles tendinosis: intermediate signal and thickening of the tendon where it enters the calcaneus (arrow).', D117('117-13', '1423')),
      fig('sp-achilles-mri-noninsertional', 'T1-weighted MRI of non-insertional Achilles tendinosis: intermediate signal and fusiform thickening (arrowhead).', D117('117-14', '1423')),
      table('Which one, and when', ['Test', 'Use'], [
        ['X-ray', 'All cases of tendinopathy: spur, Haglund, calcification, soft-tissue width'],
        ['Ultrasound', 'Shows new vessels in the tendon, which belong to degeneration; also to follow treatment'],
        ['MRI', 'Grades degeneration; separates inside-the-tendon from around-the-tendon disease; predicts response to non-operative care in insertional disease']
      ], 'Source: DeLee & Drez ch. 117. Neither scan is necessary for the diagnosis in most cases.')
    ] },
    { id: 'treat', title: 'Treat', blocks: [
      table('Which one, and when', ['Step', 'What', 'Note from DeLee'], [
        ['1 Always first', 'Rest, activity change, footwear change, eccentric physiotherapy', 'Eccentric exercise gave better results than other non-operative options for mid-portion disease'],
        ['2 If no better, non-invasive', 'Ultrasound, low-level laser, shock-wave, glyceryl trinitrate patches (mid-portion); shock-wave (insertional)', 'Little evidence but relatively safe'],
        ['2 If no better, invasive', 'PRP, prolotherapy, aprotinin; sclerosing injections (insertional)', 'No comparison study proved PRP works for mid-portion disease'],
        ['Not recommended', 'Corticosteroid injection', 'Catabolic effect and risk of rupture'],
        ['3 Surgery', 'See the next part', 'Only after non-operative care has failed']
      ], 'Source: DeLee & Drez ch. 117.')
    ] },
    { id: 'surgery', title: 'Surgery: which operation', blocks: [
      table('Which one, and when', ['Disease', 'Operation', 'Results printed'], [
        ['Mid-portion, mild to moderate, focal', 'Percutaneous longitudinal tenotomy or minimally invasive stripping', 'Good in runners'],
        ['Mid-portion, moderate to severe', 'Open debridement and longitudinal repair; FHL transfer in severe cases', 'Over 80% success with open debridement; FHL transfer improved pain and function in severe chronic cases'],
        ['Insertional, little tendon damage', 'Retrocalcaneal decompression and Haglund excision', '90% complete or significant relief in one series'],
        ['Insertional, extensive', 'Debridement, Haglund excision, reattachment, FHL transfer if older than 50', '88% and 95% satisfied in two series with FHL transfer']
      ], 'Source: DeLee & Drez ch. 117.')
    ], more: [
      facts(
        ['After surgery: a heel lift in the shoe at 8 to 10 weeks, straight running at 3 months and cutting at 4 months for the open repair; full activity around 9 months.', 'DeLee ch. 117: author’s plan.'],
        ['Insertional surgery: weight bearing delayed until 4 weeks after an FHL transfer. If the tendon had to be reattached the boot stays on until 12 weeks and full sport waits for about 12 months.', 'DeLee ch. 117: author’s plan.'],
        ['Complications: 11% after surgery for chronic overuse in one series (skin edge death, infection, sural nerve irritation, DVT, scars). After FHL transfer: cock-up toe deformity and medial plantar nerve injury are reported.', 'DeLee ch. 117.'],
        ['Worse results with intratendinous calcification and age over 55.', 'DeLee ch. 117.']
      ),
      fig('sp-thompson-test', 'Check for a rupture with the Thompson test. A positive test, with no plantar flexion on squeezing the calf, means the tendon is torn.', D117('117-11', '1422')),
      link('/topic/sports-achilles-rupture-guide', 'Achilles tendon rupture', 'Thompson test, ultrasound, operate or not, rehab')
    ] }
  ]
});

/* ------------------------------------------------------------------ Achilles rupture */
export const sportsAchillesRupture = pack({
  id: 'sports-achilles-rupture-guide', title: 'Achilles Tendon Rupture: Diagnose, Operate or Not, Rehab', place: 'sportsTendon', updated: '2026-12-24',
  summary: 'A kick in the back of the heel with weakness: Thompson test, ultrasound gap, the operate-or-not decision with the numbers, the modern non-operative protocol week by week, and return to sport',
  aliases: ['Achilles tear', 'Achilles rupture', 'Thompson test', 'Simmonds test', 'calf squeeze', 'tendo Achilles rupture', 'Achilles tendon repair', 'Achilles cast boot protocol', 'heel wedge', 'equinus cast', 're-rupture'],
  badges: ['DeLee & Drez ch. 117'],
  basis: 'DeLee & Drez 4e ch. 117, Tendon injuries of the foot and ankle (Table 117-1)',
  tagline: 'Squeeze the calf with the knee bent: no plantar flexion means a rupture. With early motion and weight bearing both treatments do alike; athletes who want strength back are usually offered surgery.',
  stats: [
    ['2 to 6 cm', 'Above the heel is the commonest site of rupture (poor blood supply)', 'info', 'DeLee ch. 117.'],
    ['3.6% vs 8.8%', 'Re-rupture after operation vs without, pooled randomised trials', 'warn', 'DeLee ch. 117, systematic review.'],
    ['2 weeks', 'Equinus immobilisation, then boot with weight bearing', 'op', 'DeLee ch. 117, Table 117-1.']
  ],
  look: [
    ['Felt like a kick or a blow above the heel, weakness, change of gait.', 'DeLee ch. 117.'],
    ['Prone, knees bent: the foot of the torn side rests less plantar flexed (normal is about 20°). A gap may be felt.', 'DeLee ch. 117.']
  ],
  act: [
    ['Thompson test: squeeze the calf. No foot movement means the tendon is not in continuity.', 'DeLee ch. 117.'],
    ['Ultrasound shows the gap between the ends in neutral and in 20° of plantar flexion.', 'DeLee ch. 117.']
  ],
  flags: [
    ['Examination was more sensitive than MRI for an acute rupture. Do not rely on a scan to exclude it.', 'DeLee ch. 117.'],
    ['Deep vein thrombosis: reported in up to 34% in one study and 0.43% in a large database review.', 'DeLee ch. 117.']
  ],
  numbers: ['Gap under 5 mm in plantar flexion, or under 10 mm in neutral with more than 75% apposition at 20°: suited to non-operative care'],
  key: [
    ['The tendon is usually degenerate before it ruptures. A midsubstance rupture suggests prior pathology.', 'DeLee ch. 106: Kannus and Jozsa found no normal structure in ruptured tendons.'],
    ['Early motion and early weight bearing improve function after both operation and non-operative care.', 'DeLee ch. 117.'],
    ['Surgery avoids some re-ruptures but adds wound and nerve complications.', 'DeLee ch. 117.']
  ],
  glance: [
    cards('Operate or not', ['Shield', 'Non-operative', 'No wound problems, a little more re-rupture, a little less strength', 'ok'], ['Scissors', 'Operative', 'Fewer re-ruptures, more wound and nerve problems', 'warn'], ['Medal', 'Elite athlete', 'Most surgeons advise repair', 'info']),
    sequence('Non-operative protocol', 'Equinus cast, no weight', '2 weeks: boot with wedges, weight as tolerated', '4 weeks: ultrasound or MRI check', '6 weeks: remove one wedge, start physio', '10 weeks: stop the boot, heel wedge'),
    dodont(['Thompson test', 'Check the gap with ultrasound', 'Talk through both options'], ['Rely on MRI alone', 'Immobilise for 8 weeks without movement', 'Promise the same outcome for every patient'])
  ],
  mistakes: [
    ['Waiting for the patient to look badly injured', 'Patients with mild symptoms may disregard the event and present later with a limp or swelling.', 'Do a Thompson test whenever there was a snap or weakness (DeLee ch. 117).'],
    ['Ordering MRI to exclude an acute rupture', 'Examination was more sensitive than MRI.', 'Use ultrasound for the gap and examination for the diagnosis (DeLee ch. 117).'],
    ['Long cast with no movement', 'Early motion improved function in both groups.', 'Move early with the boot and wedges (DeLee ch. 117).']
  ],
  from: 'DeLee & Drez 4e ch. 117 (Table 117-1, results of Willits, Nilsson-Helander and others).',
  refs: ['delee-4e-ch117', 'delee-4e-ch106'],
  verify: [
    'Rupture numbers come from one book chapter. The original Willits and Nilsson-Helander trials were not opened.',
    'Return-to-sport times are the author’s own plan.',
    'The chapter says “elite” is hard to define, so who counts as an athlete for surgery is left to discussion.'
  ],
  parts: [
    { id: 'diagnose', title: 'Diagnose', blocks: [
      quickFig('sp-thompson-test', 'Positive Thompson test: no plantar flexion when the calf is squeezed.', D117('117-11', '1422')),
      facts(
        ['Prone, both legs: ask for bent knees and compare the resting foot position. Normal is about 20° plantar flexion. Less, or asymmetry, means the tendon-calf unit is lengthened.', 'DeLee ch. 117.'],
        ['A gap and tenderness are usual but subtle if subacute. The usual site is 2 to 6 cm above the heel; palpate the whole calf to the heel.', 'DeLee ch. 117.'],
        ['Thompson test: with the knee bent squeeze the calf. If the foot plantar flexes the tendon is intact. If not, it is torn.', 'DeLee ch. 117.']
      )
    ], more: [
      table('Which test, and when', ['Test', 'Use'], [
        ['Examination', 'Makes the diagnosis in most; more sensitive than MRI for acute rupture'],
        ['X-ray', 'Look for an avulsion from the calcaneus'],
        ['Ultrasound', 'Best test for the gap. Measure it in neutral and at 20° plantar flexion because it changes the treatment'],
        ['MRI', 'Unclear or chronic cases']
      ], 'Source: DeLee & Drez ch. 117.')
    ] },
    { id: 'decide', title: 'Operate or not?', blocks: [
      table('Which one, and when', ['Study (as printed)', 'Non-operative', 'Operative'], [
        ['Willits, randomised, 144 patients, early rehab', 'Complications 8%; same re-rupture and scores', 'Complications 18%; plantar flexion strength at 240°/s higher'],
        ['Nilsson-Helander, 12 months', 'Re-rupture 12%', 'Re-rupture 4% (not significant); other complications were all in the operated group, mostly scar'],
        ['Systematic review of randomised trials', 'Re-rupture 8.8%', 'Re-rupture 3.6%; more surgical complications; no conclusion on strength'],
        ['Complication rates in surgery', '', 'Deep infection 2.36%, scar complaints 13.1%']
      ], 'Source: DeLee & Drez ch. 117. Numbers are from the chapter’s summary of these studies, not from the papers.'),
      pearl('Most surgeons agree the athletic population does best with repair for strength and return to high-level sport. Discuss both options openly.')
    ], more: [
      facts(
        ['Open repair is usually through a medial incision. A limited incision with a jig lowers the wound and nerve risk. Neither is recommended over the other, but most would repair open in an elite athlete.', 'DeLee ch. 117.'],
        ['Author’s repair: Krackow locking stitch, 4 to 5 passes in each stump, with the ends brought together in 20 to 30° of plantar flexion, then epitenon suture and a splint in 20° plantar flexion.', 'DeLee ch. 117.'],
        ['Sural nerve injury was 13% in an early limited-incision study. A jig that places sutures inside the paratenon reduced it.', 'DeLee ch. 117.']
      )
    ] },
    { id: 'protocol', title: 'Non-operative protocol week by week', blocks: [
      table('Table 117-1: protocol for non-operative management', ['When', 'What'], [
        ['Start', 'Ultrasound or MRI: gap under 5 mm in maximum plantar flexion, or under 10 mm in neutral with more than 75% apposition at 20° plantar flexion'],
        ['First 2 weeks', 'Cast in full equinus with a dorsiflexion block. Non-weight bearing'],
        ['2 weeks', 'Removable cast or boot at 20° plantar flexion with two 1 cm wedges. Weight bearing as tolerated. Boot on 24 hours a day'],
        ['4 weeks', 'Feel for continuity; repeat ultrasound or MRI. If ends are not apposed, consider surgery. Take the boot off 5 minutes each hour awake to dorsiflex actively to neutral'],
        ['6 weeks', 'Check continuity. Remove one wedge. Start physiotherapy: proprioception and non-weight-bearing strengthening out of the boot'],
        ['8 weeks', 'Check continuity and repeat imaging. Boot daytime only, no wedge. Formal physiotherapy continues'],
        ['10 weeks', 'Stop the boot. Heel wedge of 1 cm in the shoe for 3 more months. Stationary bike allowed. No sprinting or running until the wedge is stopped']
      ], 'Source: DeLee & Drez ch. 117, Table 117-1.')
    ], more: [
      facts(
        ['After surgery the same accelerated programme is used: weight bearing in a boot, a heel lift at 8 to 10 weeks, straight running at 3 months, cutting at 4 months, full athletic activity at about 9 months.', 'DeLee ch. 117: author’s plan.'],
        ['Early motion after 2 weeks of immobilisation raised function and quality of life in both groups.', 'DeLee ch. 117.']
      ),
      link('/topic/sports-achilles-tendinopathy-guide', 'Achilles tendinopathy', 'Mid-portion and insertional disease')
    ] }
  ]
});

/* ------------------------------------------------------------------ ankle sprain */
export const sportsAnkleSprain = pack({
  id: 'sports-ankle-sprain-guide', title: 'Ankle Sprain: Lateral, High and Medial', place: 'sportsLigament', updated: '2026-12-24',
  summary: 'The commonest sports injury: examine the lateral ligaments and exclude fractures, grade by the ATFL and CFL, treat functionally with a brace, spot the high ankle (syndesmosis) sprain, and know the medial sprain',
  aliases: ['ankle sprain', 'lateral ankle sprain', 'inversion injury', 'ATFL', 'CFL', 'anterior drawer', 'talar tilt', 'high ankle sprain', 'syndesmosis', 'syndesmotic injury', 'deltoid sprain', 'chronic ankle instability', 'Ottawa ankle rules', 'external rotation test', 'squeeze test', 'ankle brace'],
  badges: ['DeLee & Drez ch. 116'],
  basis: 'DeLee & Drez 4e ch. 116, Ligamentous injuries of the foot and ankle (Table 116-2)',
  tagline: 'Check for fractures first, then the ATFL and CFL, then the syndesmosis. Most lateral sprains do best with a lace-up brace and early physiotherapy. A high ankle sprain takes longer and may need surgery.',
  stats: [
    ['85%', 'Of ankle sprains are lateral; the ATFL tears first, then the CFL', 'info', 'DeLee ch. 116.'],
    ['6 weeks', 'Minimum functional treatment with a lace-up brace', 'op', 'DeLee ch. 116.'],
    ['5% to 70%', 'Chronic instability after an acute sprain, in different series', 'warn', 'DeLee ch. 116.']
  ],
  look: [
    ['Inversion with plantar flexion and an internally rotated hindfoot. Swelling, bruising, hard to bear weight.', 'DeLee ch. 116.'],
    ['Press on the ATFL, CFL and AITFL, and on the distal fibula, anterior process of calcaneus, lateral talar process and base of the fifth metatarsal for a fracture.', 'DeLee ch. 116.']
  ],
  act: [
    ['Apply the Ottawa ankle rules to decide on X-ray. See the tool.', 'DeLee ch. 116 lists the bony points; the rule itself is in the tool.'],
    ['Examine again a few days later: the drawer and talar tilt are more accurate than at the first visit.', 'DeLee ch. 116: authors re-examine a few days after the injury.']
  ],
  flags: [
    ['Pain over the front or back of the tibiofibula, or pain with external rotation: suspect a high ankle (syndesmosis) sprain.', 'DeLee ch. 116.'],
    ['Pain without instability after a sprain needs more work-up: repair of the lateral ligaments does not fix it.', 'DeLee ch. 116.']
  ],
  numbers: ['Anterior drawer under 10 mm, or within 3 to 5 mm of the other side', 'Talar tilt over 10°, or over 5° more than the other side, may be diagnostic'],
  key: [
    ['Most of the improvement comes in the first 2 weeks. By 1 year many still have some pain or instability.', 'DeLee ch. 116.'],
    ['Functional treatment (brace plus early motion) is recommended over immobilisation.', 'DeLee ch. 116.'],
    ['Do not assume a stubborn “sprain” is a sprain: the ankle can have a fracture, an osteochondral lesion, a peroneal tendon tear or a syndesmosis injury.', 'DeLee ch. 116.']
  ],
  glance: [
    cards('Which ligament', ['Layers', 'ATFL', 'First and most often torn, tested in plantar flexion', 'warn'], ['Layers', 'CFL', 'Second, tested in neutral', 'warn'], ['Layers', 'Syndesmosis', 'High ankle: external rotation, dorsiflexion', 'danger'], ['Layers', 'Deltoid', 'Medial: 4% to 5% of sprains', 'info']),
    sequence('Lateral sprain', 'Rule out fracture', 'RICE 48 hours, grade', 'Brace, early motion, weight bearing', 'Peroneal and balance training, 6 weeks or more', 'Sport in the brace'),
    dodont(['Compare with the other side', 'Re-examine after a few days', 'Use a lace-up brace with a strap'], ['Cast routinely', 'Operate acutely', 'Rely on the first-day stress test'])
  ],
  mistakes: [
    ['Treating every ankle injury as a simple sprain', 'Fractures, osteochondral lesions and peroneal tears share the story.', 'Palpate the bony points and the peroneals (DeLee ch. 116).'],
    ['Missing the syndesmosis', 'An unstable untreated one leads to pain, arthritis and cartilage lesions.', 'Do the external rotation test and think of it when pain is high (DeLee ch. 116).'],
    ['Long immobilisation', 'Functional treatment gave better results and braces lowered reinjury.', 'Brace and move (DeLee ch. 116).']
  ],
  from: 'DeLee & Drez 4e ch. 116 (Tables 116-1, 116-2; Figs 116-2, 116-3, 116-4, 116-10, 116-13).',
  refs: ['delee-4e-ch116'],
  verify: [
    'Table 116-2 prints the “decrease in range of movement” as <5, 5 to 10 and >10 without a unit. It is shown as printed.',
    'The book says “none of the classifications is superior”. The grades here are one option.',
    'Brace type is the authors’ preference. No sets, repetitions or exercise doses are given in the book.'
  ],
  parts: [
    { id: 'exam', title: 'Examine', blocks: [
      quickFig('sp-ankle-anterior-drawer', 'Anterior drawer test: tibia held, heel pulled forward. A skin dimple over the front of the ankle (B) marks a positive test.', D116('116-2', '1394')),
      facts(
        ['Anterior drawer tests the ATFL: seated patient, one hand on the distal tibia, the other on the heel, pull forward in neutral and then in plantar flexion. Compare with the other side.', 'DeLee ch. 116.'],
        ['Complete ATFL tear: the talus subluxes forward and a dimple (“sulcus sign”) forms on the front-outer ankle.', 'DeLee ch. 116.'],
        ['Talar tilt tests the CFL in neutral and the ATFL in plantar flexion. The subtalar joint can give false positives.', 'DeLee ch. 116.']
      ),
      fig('sp-ankle-talar-tilt', 'Talar tilt (inversion stress) test, compared with the other side.', D116('116-3', '1394'))
    ], more: [
      facts(
        ['In acute pain a local anaesthetic infiltration allows a better drawer test. The authors prefer to re-examine a few days later.', 'DeLee ch. 116.'],
        ['The stress test is not very accurate in an acute injury and cannot easily tell which ligament is torn.', 'DeLee ch. 116.'],
        ['Check proprioception and hypermobility with the Beighton score. 4 or more means hyperlaxity.', 'DeLee ch. 116, Table 116-1.'],
        ['Risk factors: earlier sprain, height and weight, limb dominance, cavus foot, larger foot, footwear, generalised laxity, slow muscle reaction time.', 'DeLee ch. 116.']
      ),
      link('/tools/ottawa-ankle', 'Ottawa ankle and foot rules', 'Does it need an X-ray?'),
      link('/tools/beighton', 'Beighton score', 'Joint hypermobility')
    ] },
    { id: 'grade', title: 'Grade and image', blocks: [
      table('Which one, and when', ['', 'Grade I', 'Grade II', 'Grade III'], [
        ['Torn', 'Partial', 'ATFL', 'ATFL and CFL'],
        ['Loss of movement', '<5', '5 to 10', '>10 (unit not printed)'],
        ['Swelling', '0.5 cm or less', '0.5 to 2 cm', 'Over 2 cm'],
        ['Stress X-ray', 'Normal', 'Normal', 'More than 3 mm of laxity']
      ], 'Source: DeLee & Drez ch. 116, Table 116-2 (Maffulli grades, Malliaropoulos subdivision). Grade after 48 hours of rest, ice, compression, elevation and gentle early movement.'),
      fig('sp-ankle-talar-tilt-xray', 'Talar tilt angle on a stress film: the angle between the tibial plafond and the talar dome.', D116('116-4', '1395'))
    ], more: [
      facts(
        ['Standard films: weight-bearing AP, lateral and mortise. Stress views (drawer and talar tilt) can be manual or mechanical.', 'DeLee ch. 116.'],
        ['Anterior drawer should measure under 10 mm or be within 3 to 5 mm of the other side. Talar tilt ranges 5° to 23°. More than 10°, or more than 5° more than the other side, may be diagnostic.', 'DeLee ch. 116.'],
        ['MRI is the most accurate non-invasive test but not needed in a routine sprain. Use it when you suspect syndesmosis injury, an osteochondral defect or peroneal tendon injury.', 'DeLee ch. 116.'],
        ['Associated injuries: lateral malleolus, lateral talar process, os trigonum, cuboid and fifth metatarsal fractures; peroneal tendon tears or subluxation; osteochondral lesions; medial sprain; syndesmosis injury.', 'DeLee ch. 116.']
      )
    ] },
    { id: 'treat', title: 'Treat a lateral sprain', blocks: [
      table('Which one, and when', ['Option', 'What the book says', 'Use'], [
        ['Functional treatment', 'RICE for 48 hours, then early supervised movement, progressive weight bearing, isometrics in the first week, then isokinetic, peroneal and balance work. Lace-up brace with a strap that blocks inversion. At least 6 weeks', 'Recommended for most'],
        ['Cast', 'CAST trial: relieves early pain, as good as an Aircast splint and better than a plain elastic bandage. 3 weeks then 12 weeks of balance training. DVT reported', 'Not routine'],
        ['Surgery', 'Only after conservative care has failed and instability is the main problem. Not in the acute phase. Ankle pain without instability: look for another cause', 'Chronic instability']
      ], 'Source: DeLee & Drez ch. 116.')
    ], more: [
      facts(
        ['Rehab aims: muscle strength, range of movement, and sensorimotor control, which are lost after a sprain.', 'DeLee ch. 116.'],
        ['Cold packs: no definite proof of benefit.', 'DeLee ch. 116.'],
        ['Natural history: most improve fast by 2 weeks, then slowly for 2 more. Reinjury 3% to 54%; 34% had another sprain at 3 years; 36% to 85% had a full recovery.', 'DeLee ch. 116.'],
        ['Braces lower reinjury. Proprioceptive exercise to prevent a first sprain has limited evidence and no evidence supports braces for first-time prevention.', 'DeLee ch. 116.'],
        ['Before surgery: check that rehab was strong enough (peroneal strength and speed of firing, balance). Residual instability is reported in 5% to 70%.', 'DeLee ch. 116.']
      )
    ] },
    { id: 'high', title: 'High ankle sprain (syndesmosis)', blocks: [
      fig('sp-syndesmosis-criteria', 'Syndesmosis on the AP view. Clear space and overlap are measured from the lateral border of the posterior tibial malleolus (A) to the medial fibula (B), and the anterior tibial tubercle (C). Normal: under 6 mm clear space; overlap over 6 mm or 42% of fibular width.', D116('116-10', '1399')),
      table('Which one, and when', ['', 'Grade I', 'Grade II', 'Grade III'], [
        ['Torn', 'Anterior deltoid and distal interosseous ligament, stable', 'Anterior and deep deltoid and much of the syndesmosis: unstable', 'Medial ligaments and syndesmosis fully: unstable, often with a high fibula (Maisonneuve) fracture'],
        ['Treat', 'Non-operative: boot, early motion at 3 to 6 weeks, serial films', 'Surgery', 'Surgery']
      ], 'Source: DeLee & Drez ch. 116. Surgery: screws, suture button or tendon grafts.')
    ], more: [
      facts(
        ['Mechanism: external rotation and dorsiflexion with an axial load. The AITFL fails first, the PITFL last.', 'DeLee ch. 116.'],
        ['Maximum tenderness over the front and back tibiofibular ligaments, spreading up to the interosseous membrane with severity.', 'DeLee ch. 116.'],
        ['The most reliable test is the external rotation test: seated, hip and knee flexed, foot neutral, gentle external rotation. Pain at the anterior syndesmosis is positive. Others: squeeze, dorsiflexion compression, cross-leg and heel thump.', 'DeLee ch. 116.'],
        ['Absolute X-ray values vary. In normal people the clear space is 4.6 mm (AP) and 4.3 mm (mortise), with 95% having under 2 mm difference between sides on the mortise view, so compare both ankles.', 'DeLee ch. 116.'],
        ['If films are unclear use a stress film in external rotation. MRI or CT for doubt: MRI is favoured.', 'DeLee ch. 116.'],
        ['Return to sport always takes longer than after an ankle sprain. Expect at least 6 months for symptoms to settle after surgery; some lose function permanently.', 'DeLee ch. 116.']
      ),
      fig('sp-syndesmosis-eversion-stress', 'Direct eversion stress: increased translation compared with the other ankle is positive (A). Stress X-ray with widening (B).', D116('116-13', '1402')),
      fig('sp-syndesmosis-mri', 'MRI: complete tear of the anterior inferior tibiofibular ligament and partial tear of the posterior one.', D116('116-14A', '1402'))
    ] },
    { id: 'medial', title: 'Medial (deltoid) sprain', blocks: [
      facts(
        ['Uncommon: 4% to 5% of ankle sprains.', 'DeLee ch. 116.'],
        ['Tenderness at the front of the medial malleolus. Test the tibialis posterior with a double and single heel rise; check that the syndesmosis and spring ligament are intact.', 'DeLee ch. 116.'],
        ['Grade I: semirigid brace that blocks inversion and eversion, early physio, return within about 3 weeks, then a laced brace for 3 weeks.', 'DeLee ch. 116.'],
        ['Grade II and III: MRI for avulsion or complete tear. Surgery if instability is documented.', 'DeLee ch. 116.']
      )
    ] }
  ]
});

/* ------------------------------------------------------------------ epicondylitis */
export const sportsEpicondylitis = pack({
  id: 'sports-epicondylitis-guide', title: 'Tennis and Golfer’s Elbow (Epicondylitis)', place: 'sportsTendon', updated: '2026-12-24',
  summary: 'Pain at the outer or inner elbow: the tests, the other causes of lateral elbow pain, imaging, a loading-based plan, and why steroid injection is a poor choice',
  aliases: ['tennis elbow', 'golfers elbow', 'lateral epicondylitis', 'medial epicondylitis', 'lateral epicondylosis', 'epicondylalgia', 'ECRB', 'common extensor origin', 'Mill test', 'Maudsley test', 'resisted wrist extension', 'elbow tendinopathy'],
  badges: ['Apley & Solomon ch. 14', 'DeLee & Drez ch. 62–64'],
  basis: 'Apley & Solomon 10e ch. 14, Tendinopathies around the elbow · DeLee & Drez 4e ch. 62 (diagnosis), 63 (imaging), 64 (arthroscopy)',
  tagline: 'Pain at the front of the lateral epicondyle on resisted wrist or middle-finger extension. Nine in ten settle within a year. Modify load, strengthen with eccentric work; steroid gives short relief and a worse long course.',
  stats: [
    ['90%', 'Settle by themselves within 12 months', 'ok', 'Apley ch. 14: natural history.'],
    ['40 to 55', 'Typical age. Most are not racquet players', 'info', 'Apley ch. 14.'],
    ['About 85%', 'Relief with tendon debridement when non-operative care fails', 'op', 'Apley ch. 14.']
  ],
  look: [
    ['Gradual lateral elbow pain after unaccustomed use, worse lifting a kettle or laptop, or shaking hands. Full movement.', 'Apley ch. 14.'],
    ['Tender just in front of and below the lateral epicondyle where ECRB starts. Resisted wrist extension, or middle finger extension (Maudsley test), reproduces it.', 'Apley ch. 14; DeLee ch. 62.']
  ],
  act: [
    ['Change the load and start eccentric loading of the wrist extensors. A static wrist splint can ease pain.', 'Apley ch. 14.'],
    ['No imaging in the typical case. Use it when there is trauma, locking, long-standing failure or age extremes.', 'Apley ch. 14.']
  ],
  flags: [
    ['Locking or catching: think of loose body or osteochondritis dissecans. Sudden onset: acute tendon rupture.', 'DeLee ch. 62; Apley ch. 14.'],
    ['Long-standing pain that does not respond: look for radial tunnel syndrome, a radiocapitellar plica or posterolateral rotatory instability.', 'Apley ch. 14.']
  ],
  numbers: ['Steroid: short-term relief, high recurrence, more pain later', 'Medial epicondylitis: about one-fifth as common, harder to treat'],
  key: [
    ['It is a tendinopathy, not an inflammation. The common extensor origin is degenerate.', 'Apley ch. 14.'],
    ['Radiographs are normal in most: only 16% of 294 showed faint calcification near the ECRB origin.', 'DeLee ch. 63: Pomerance.'],
    ['Golfer’s elbow: exclude ulnar nerve entrapment and medial ligament injury first.', 'Apley ch. 14.']
  ],
  glance: [
    cards('Where it hurts', ['Activity', 'Lateral', 'ECRB origin: tennis elbow', 'warn'], ['Activity', 'Medial', 'Pronator teres and FCR origin: golfer’s elbow', 'warn'], ['AlertTriangle', 'Not it', 'Locking, loose body, OCD, radial tunnel, instability', 'danger']),
    sequence('Treat', 'Find and reduce the load', 'Eccentric loading, wrist splint', 'Wait: most settle in a year', 'Debride if still disabled'),
    dodont(['Reassure about the natural history', 'Eccentric loading', 'Check ulnar nerve in medial pain'], ['Repeat steroid injections', 'Scan every case', 'Operate early'])
  ],
  mistakes: [
    ['Repeat steroid injections', 'Short relief, high recurrence, and an elbow more painful long-term.', 'Rehab with eccentric loading (Apley ch. 14).'],
    ['Calling all lateral elbow pain tennis elbow', 'Radial tunnel syndrome, plica, instability and OCD cause pain in the same area.', 'Look at where the pain is, and use the table (DeLee ch. 62).'],
    ['Missing the ulnar nerve in golfer’s elbow', 'Ulnar nerve symptoms occur with a large share of medial epicondylitis.', 'Test the nerve (DeLee ch. 62).']
  ],
  from: 'Apley & Solomon 10e ch. 14 (Fig. 14.16); DeLee & Drez 4e ch. 62, 63, 64.',
  refs: ['apley10-ch14', 'delee-4e-ch62', 'delee-4e-ch63', 'delee-4e-ch64'],
  verify: [
    'Apley and DeLee give no exercise doses, brace types or injection doses. None are given here.',
    'PRP and other injections are not covered in the opened elbow chapters beyond “autologous blood product injection may have a role” (Apley).',
    'DeLee ch. 64 and Apley disagree slightly on arthroscopic debridement outcome (70% to 85% good or excellent against about 85% relief). Both are shown.'
  ],
  parts: [
    { id: 'lateral', title: 'Lateral: tennis elbow', blocks: [
      quickFig('sp-tennis-elbow-tender', 'Tennis elbow: tenderness over the front of the lateral epicondyle.', APLEY_FIG('14.16a', '393')),
      fig('sp-tennis-elbow-resisted-ext', 'Pain provoked by resisted wrist extension.', APLEY_FIG('14.16b', '393')),
      facts(
        ['Burning pain from the lateral epicondyle down the extensors, worse with elbow extension plus resisted wrist extension and a tight grip. A late backhand in tennis or a “fat” golf shot loads the tendon in this way.', 'DeLee ch. 62.'],
        ['Provocation: resisted middle-finger extension (Maudsley) or elbow extension in pronation with a flexed wrist (Mill).', 'Apley ch. 14.']
      )
    ], more: [
      table('Which one, and when', ['Cause of lateral pain', 'Clue'], [
        ['Lateral epicondylitis', 'Burning pain, tender over the ECRB origin, worse with grip and resisted wrist extension'],
        ['Loose body or OCD of the capitellum', 'Sharp pain with locking or catching, loss of extension, adolescents'],
        ['Radiocapitellar arthritis', 'Pain at the extremes of movement; point tenderness at the posterolateral elbow in the middle-aged'],
        ['Radial tunnel syndrome', 'Vague tenderness over the proximal forearm along the posterior interosseous nerve'],
        ['PIN syndrome', 'Pure motor loss: cannot extend thumb and fingers'],
        ['Posterolateral rotatory instability', 'Think of it when symptoms are long-standing and do not respond (Apley)']
      ], 'Source: DeLee & Drez ch. 62; Apley ch. 14.'),
      facts(
        ['Effusion may fill the “soft spot”, the centre of the triangle between the olecranon, lateral epicondyle and radial head.', 'DeLee ch. 62.'],
        ['MRI sensitivity 90% to 100% and specificity 83% to 100%, but kept for doubtful or resistant cases. Findings: thickened common extensor tendon with high T2 signal.', 'DeLee ch. 63.']
      )
    ] },
    { id: 'treat', title: 'Treat', blocks: [
      table('Which one, and when', ['Option', 'Use'], [
        ['Activity change and physiotherapy, eccentric loading of the wrist extensors, wrist splint', 'First for all. Speeds recovery'],
        ['Steroid injection', 'Short-term relief but recurrence is high and the elbow is more likely to be painful long-term'],
        ['Autologous blood product injection', 'May have a role (Apley)'],
        ['Tendon debridement', 'Persistent pain despite good non-operative care: about 85% relief. Open: about 6 weeks recovery. Arthroscopic: about 2 weeks, with a higher risk of nerve injury'],
        ['Arthroscopic debridement', 'DeLee ch. 64: 70% to 85% good or excellent and not worse over time; some still have pain with overuse']
      ], 'Source: Apley & Solomon ch. 14; DeLee & Drez ch. 64.')
    ], more: [
      fig('sp-tennis-elbow-debride', 'Open debridement: the abnormal ECRB origin is excised.', APLEY_FIG('14.16c', '393')),
      facts(
        ['The authors of DeLee ch. 64 think a thickened capsular fold abrades the radial head. They remove it and decompress the radial head, rather than resecting the whole common extensor origin, and guard the lateral ulnar collateral ligament.', 'DeLee ch. 64.'],
        ['After arthroscopy the elbow is in a sling for 1 to 2 days and early use is encouraged.', 'DeLee ch. 64.']
      )
    ] },
    { id: 'medial', title: 'Medial: golfer’s elbow', blocks: [
      facts(
        ['About one-fifth as common as tennis elbow and more resistant to treatment. It involves the pronator teres and flexor carpi radialis origin.', 'Apley ch. 14.'],
        ['Tender over the front of the medial epicondyle. Pain on resisted forearm pronation or wrist flexion.', 'Apley ch. 14; DeLee ch. 62.'],
        ['Rule out ulnar nerve entrapment and medial ligament injury. Ulnar symptoms occur in 40% to 60% of cases in one report.', 'DeLee ch. 62 and 63.'],
        ['Treat as tennis elbow. Surgical outcome is less predictable and complications are more likely.', 'Apley ch. 14.'],
        ['MRI only for refractory cases to exclude ulnar collateral ligament injury or ulnar neuritis. Look for a thickened common flexor tendon.', 'DeLee ch. 63.']
      )
    ] }
  ]
});
