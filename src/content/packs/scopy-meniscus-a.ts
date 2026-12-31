import { AANA_KNEE_FIG, ATLAS_KNEE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const ATL = (f: string, pg: string) => ATLAS_KNEE_FIG(2, 'Prejbeanu R, Vermesan D', f, pg);
const A6 = (f: string, pg: string) => AANA_KNEE_FIG(6, 'Richmond JC, McGonigle OP', f, pg);
const A7 = (f: string, pg: string) => AANA_KNEE_FIG(7, 'Goodwillie AD, Myers KR, Sgaglione NA', f, pg);
const ESSKA_FIG = 'Courtesy: Kopf S, Beaufils P, Becker R, et al. Management of traumatic meniscus tears: the 2019 ESSKA meniscus consensus. Knee Surg Sports Traumatol Arthrosc 2020;28:1177–1194, Fig. 2 (CC BY 4.0).';

/* ------------------------------------------------------------------ K13 */
export const scopyMeniscusAccess = pack({
  id: 'scopy-meniscus-access-guide', title: 'Opening the Knee for Meniscus Work', place: 'scopyKneeMeniscus', updated: '2026-12-23',
  summary: 'What is different from a diagnostic scope: valgus and figure-4 positions, releasing a tight medial compartment with a needle, and the extra incisions for inside-out repair',
  aliases: ['meniscus portal access', 'portals for meniscectomy', 'opening the knee for meniscus', 'pie crusting', 'MCL release', 'tight medial compartment', 'figure of 4', 'figure-4 position', 'valgus stress', 'knee holder', 'lateral post', 'posteromedial incision', 'posterolateral incision', 'inside-out incision', 'meniscus set-up', 'popliteal retractor'],
  badges: ['AANA Knee ch. 6, 7', 'DeLee & Drez ch. 96', 'Mameri 2023'],
  basis: 'AANA Knee, ch. 6 (meniscal resection) and ch. 7 (meniscal repair) · Mameri et al, Arthrosc Tech 2023 (text only)',
  tagline: 'Set-up, portals and the leg holder are on the earlier pages. This page adds only what a meniscus operation needs on top: room, a stable valgus or figure-4 position, and safe incisions for sutures.',
  stats: [
    ['18 g or 14 g', 'Needle for MCL needling. Ch. 6 says 18-gauge, ch. 7 says 14-gauge', 'info', 'Our two textbook chapters give different needles. Both are shown, and the difference is listed in the verify box.'],
    ['20–30°', 'Knee flexion for the posteromedial inside-out incision', 'op', 'AANA Knee ch. 7: 4–6 cm incision behind the MCL.'],
    ['90°', 'Knee flexion for the posterolateral inside-out incision', 'op', 'AANA Knee ch. 7: incision behind the LCL, in front of the biceps, with a popliteal retractor.']
  ],
  look: [
    ['Can you see the posterior horn without forcing the scope? If not, make room before you cut.', 'AANA Knee ch. 6: a tight compartment is the usual cause of cartilage injury, which is listed as a complication of resection.'],
    'Knee in the holder: foot of the table dropped, hip flexed about 30°'
  ],
  act: [
    ['Medial: apply valgus. Lateral: figure-4 position. Both are listed as pearls for the compartment concerned.', 'AANA Knee ch. 6.'],
    ['If the medial space stays tight, needle the MCL (pie-crusting) above the meniscus under valgus.', 'AANA Knee ch. 6 (18-gauge, multiple perforations) and ch. 7 (14-gauge).'],
    ['For inside-out sutures, plan the posteromedial or posterolateral incision first.', 'AANA Knee ch. 7.']
  ],
  flags: [
    ['Forcing the scope into a tight space can scar the cartilage.', 'AANA Knee ch. 6 lists cartilage injury as a complication.'],
    ['A posterolateral incision without a retractor puts the nerve at risk.', 'AANA Knee ch. 7 uses a popliteal retractor to protect the structures posterior to the joint and reports nerve irritation in 9% of inside-out repairs.'],
    ['Pie-crusting too low can cut into the meniscus.', 'AANA Knee ch. 6: the perforations go above the meniscus.']
  ],
  numbers: ['Posteromedial: 4–6 cm behind the MCL, knee 20–30°.', 'Posterolateral: behind the LCL, in front of the biceps, knee 90°.', 'Nerve irritation 9% with inside-out vs 2% with all-inside (ch. 7).'],
  key: [
    ['A tight medial space is a reason to release, not to push harder.', 'AANA Knee ch. 6 and ch. 7 both describe needling the MCL under valgus, and Mameri 2023 does it in every root repair.'],
    ['The leg holder or lateral post and the tourniquet are the same as for any knee. See the positioning page.', 'AANA Knee ch. 7 shows the standard set-up with a knee holder, and the positioning page already covers it.'],
    ['For inside-out sutures, the incision is part of the operation and is made on purpose.', 'AANA Knee ch. 7 gives the incision site, the knee angle and the retractor for each side.']
  ],
  glance: [
    cards('What the compartment needs', ['Hand', 'Medial, tight', 'Valgus, then needle the MCL', 'op'], ['Repeat', 'Lateral', 'Figure-4 position', 'op'], ['Scissors', 'Inside-out repair', 'Posteromedial or posterolateral incision', 'info']),
    sequence('Before you cut', 'Standard set-up', 'Diagnostic scope', 'Position for the compartment', 'Release if tight', 'Mark the incision if a repair is planned'),
    dodont(['Make room before you work', 'Protect the structures posterior to the joint'], ['Force the scope past a tight space', 'Perforate the MCL below the meniscus'])
  ],
  mistakes: [
    ['Pushing instruments into a tight medial compartment', 'Cartilage injury is a listed complication of resection, and forcing causes it.', 'Apply valgus, and release the MCL with a needle if the space stays tight.'],
    ['Making the posterolateral incision without protecting the back of the joint', 'Nerve irritation is more frequent with inside-out repair (9%) than all-inside (2%).', 'Use the described incision site and a popliteal retractor.'],
    ['Repeating the whole set-up in every case note', 'The set-up is already on its own page, and a second copy goes out of date.', 'Link to the positioning and portals pages and write only what changes for the meniscus.']
  ],
  from: 'AANA Knee ch. 6 (Richmond, McGonigle) and ch. 7 (Goodwillie, Myers, Sgaglione); Mameri et al, Arthrosc Tech 2023 (text only).',
  refs: ['aana-knee-ch6', 'aana-knee-ch7', 'delee-4e-ch96', 'mameri-root-2023'],
  verify: [
    'Ch. 6 gives an 18-gauge needle with multiple perforations and ch. 7 a 14-gauge needle for the same release. We show both and do not choose.',
    'We did not copy portal heights or the spinal-needle check from any source we opened for this page. The portals page covers the portals.',
    'This page does not repeat the leg holder, tourniquet or anaesthesia. See the positioning page.'
  ],
  parts: [
    { id: 'position', title: 'Position and room', blocks: [
      quickFig('scopy-k-6_4', 'Leg in a holder, foot of the table extended, hip flexed about 30°. The same standard set-up is used for resection.', A6('6-4', '80')),
      facts(
        ['Too much valgus can injure the MCL, so use only what you need. A thigh-level holder or lateral post lets you apply it.', 'DeLee & Drez ch. 96.'],
        ['A curved 4.5-mm shaver helps in the posterior compartment, and a curved 3.5-mm shaver in a very tight knee to protect cartilage.', 'DeLee & Drez ch. 96.'],
        ['Medial meniscus work uses a valgus stress to open the compartment. Lateral work uses the figure-4 position.', 'AANA Knee ch. 6 lists both as pearls.'],
        ['Switching portals is another pearl for lateral tears.', 'AANA Knee ch. 6.'],
        ['The standard set-up and positioning with a knee holder.', 'AANA Knee ch. 7.']
      ),
      fig('scopy-k-7_3', 'Standard set-up and positioning with a knee holder.', A7('7-3', '94')),
      fig('scopy-k-6_5', 'Portal sites marked on a left knee before a meniscus operation.', A6('6-5', '81')),
      link('/videos', 'Video: beginner’s guide to knee arthroscopy', 'Dr Vinay Kumar Singh, YouTube. Chosen by the app owner, not checked by playing it'),
      link('/topic/scopy-positioning-guide', 'Leg holder, lateral post, tourniquet and anaesthesia'),
      link('/topic/scopy-portals-guide', 'Portals and the survey order')
    ] },
    { id: 'release', title: 'Releasing a tight medial space', blocks: [
      fig('scopy-k-7_4', 'The MCL before and after pie-crusting, giving a wider medial space.', A7('7-4', '95')),
      facts(
        ['Needle the MCL (pie-crusting) when the medial compartment is too tight to work in.', 'AANA Knee ch. 6 and 7.'],
        ['Ch. 6: use an 18-gauge needle and make multiple perforations above the meniscus under valgus.', 'AANA Knee ch. 6.'],
        ['Ch. 7: use a 14-gauge needle.', 'AANA Knee ch. 7.'],
        ['In medial root repair the MCL is always needled.', 'Mameri 2023, pearl 4 (text only).']
      ),
      warn('Perforate above the meniscus. Do not push the needle through the meniscus itself.')
    ], more: [
      ifthen('If the medial space is…', [
        ['Open enough to see the posterior horn', 'Go ahead, no release needed', 'AANA Knee ch. 6.'],
        ['Tight with valgus', 'Needle the MCL under valgus', 'AANA Knee ch. 6 and 7.']
      ])
    ] },
    { id: 'incisions', title: 'Incisions for inside-out sutures', blocks: [
      fig('scopy-k-7_5', 'Inside-out incisions. (A) Posteromedial. (B) Posterolateral.', A7('7-5', '96')),
      facts(
        ['Posteromedial: knee at 20–30°, a 4–6 cm incision behind the MCL.', 'AANA Knee ch. 7.'],
        ['Posterolateral: knee at 90°, an incision behind the LCL and in front of the biceps, with a popliteal retractor.', 'AANA Knee ch. 7.'],
        ['DeLee: a 3–4 cm incision just behind the mid-axis of the joint, 2–3 cm below and 1 cm above the joint line. Medially, retract the sartorius, gracilis and semitendinosus back and protect the saphenous nerve. Laterally, work between the iliotibial band and biceps, and keep the biceps back to protect the peroneal nerve. Put a Henning or popliteal retractor between the gastrocnemius and the capsule.', 'DeLee & Drez ch. 96 (Maak, Rodeo).'],
        ['Nerve irritation was 9% after inside-out and 2% after all-inside repair.', 'AANA Knee ch. 7.']
      ),
      link('/topic/scopy-meniscus-repair-guide', 'Repair techniques')
    ], more: [
      pearl('The incision is the cost of an inside-out repair. All-inside devices avoid it, but they have their own limits on the repair page.')
    ] }
  ]
});

/* ------------------------------------------------------------------ K14 */
export const scopyMeniscusTears = pack({
  id: 'scopy-meniscus-tears-guide', title: 'Meniscus Tears on the Monitor', place: 'scopyKneeMeniscus', updated: '2026-12-23',
  summary: 'The shapes you meet at arthroscopy, with real monitor images: longitudinal, parrot-beak, bucket-handle, horizontal, radial, complex and posterior horn avulsion, plus zones, stable or unstable, and traumatic or degenerative',
  aliases: ['meniscus tear types', 'bucket handle tear', 'parrot beak tear', 'longitudinal tear', 'horizontal tear', 'radial tear', 'complex tear', 'flap tear', 'posterior horn tear', 'meniscus zones', 'Cooper zones', 'red red zone', 'red white zone', 'white white zone', 'stable tear', 'unstable meniscus tear', 'probing meniscus', 'degenerative meniscus', 'traumatic meniscus tear', 'missed meniscus tear'],
  badges: ['Atlas ch. 2', 'ESSKA 2019', 'DeLee & Drez ch. 96'],
  basis: 'Atlas of Knee Arthroscopy ch. 2 (The menisci) · ESSKA 2019 consensus on traumatic meniscus tears · AANA Knee ch. 6',
  tagline: 'Name the tear by shape, place and stability. The probe, not the scan, tells you whether the tear moves.',
  stats: [
    ['≥ 5 mm', 'A tear that displaces this far is called unstable', 'warn', 'ESSKA 2019: an unstable fragment engages, or can be displaced by about 5 mm or more.'],
    ['87–91%', 'Healing of repaired tears in zone 1 (zone 2: 59–79%)', 'op', 'ESSKA 2019, Cooper zones.'],
    ['about 30%', 'of tears are repairable. Fewer than 10% are repaired', 'warn', 'ESSKA 2019.']
  ],
  look: [
    ['Describe every tear: shape, place (horn and zone), length and whether the probe moves it.', 'Atlas ch. 2 classifies by shape, location and extent.'],
    ['Check the other compartment, the cruciates and the cartilage before you decide.', 'Atlas ch. 2 figures show a meniscus tear with cartilage damage in the same view.']
  ],
  act: [
    ['Probe both surfaces, and lift the fragment to see if it moves.', 'ESSKA 2019 defines an unstable tear by displacement, so you have to test the displacement.'],
    ['Use the zone number, not colour names, in your note.', 'ESSKA 2019: vascularity changes with age and cannot be assessed directly.'],
    ['Look for the posterior horn root and the ramp in an ACL knee.', 'Atlas ch. 2 figure 2.15: a posterior horn avulsion is frequently missed on MRI.']
  ],
  flags: [
    ['A horizontal tear is usually degenerative, not traumatic.', 'ESSKA 2019.'],
    ['A small stable tear looks worse on MRI than it is.', 'Atlas ch. 2: 89% of MRI grade 1–2 signal was normal at arthroscopy.'],
    ['Lateral tears are missed more on MRI.', 'Atlas ch. 2: a 1.5 T MRI missed 47% of lateral tears in one series.']
  ],
  numbers: ['Acute: under 2–3 weeks. Old: after that (Atlas ch. 2).', 'Meniscal tears: 6 per 1000 (Atlas ch. 2).', 'ESSKA score: 5 of 5 signs = 92% predictive, 4 = 82%, 3 = 77%.'],
  key: [
    ['The zone of the tear predicts healing.', 'ESSKA 2019: zone 1 heals in 87–91%, zone 2 in 59–79%, and zone 3 in selected patients 75–87%.'],
    ['Tear length, age, BMI up to 35 and anterior or posterior location are not reasons to refuse a repair.', 'ESSKA 2019.'],
    ['The shape tells you what to do next: see the repair, trim or leave page.', 'Atlas ch. 2 and ESSKA 2019 link the shape to the choice of treatment.']
  ],
  glance: [
    cards('Shapes you will see', ['Scissors', 'Longitudinal', 'Often repairable if over 10 mm', 'ok'], ['Layers', 'Horizontal', 'Usually degenerative', 'warn'], ['Hand', 'Bucket handle', 'Repair if it reduces', 'op'], ['Zap', 'Radial', 'Zones 1 and 2 are repaired', 'op']),
    sequence('At the monitor', 'Survey both compartments', 'Probe the tear', 'Name shape, place, zone', 'Test the displacement', 'Decide: repair, trim or leave'),
    dodont(['Probe every tear', 'Record the zone number'], ['Trust a scan over the probe', 'Use colour names for zones'])
  ],
  mistakes: [
    ['Calling a tear by its colour zone', 'Vascularity changes with age and is not assessable directly, so colour names mislead.', 'Record the zone number and the tear shape, as the ESSKA consensus advises.'],
    ['Treating a horizontal tear as an injury', 'It is usually degenerative, and the decision follows the symptoms, not the tear.', 'Check the history, the cartilage and the alignment, then follow the decision page.'],
    ['Trusting the scan over the probe', 'Atlas ch. 2: 89% of grade 1–2 MRI signal was normal at arthroscopy, and some tears are missed.', 'Probe every meniscus in every scope and record what moves.']
  ],
  from: 'Atlas of Knee Arthroscopy ch. 2 (Prejbeanu, Vermesan); Kopf S, Beaufils P, Becker R, et al, ESSKA 2019 meniscus consensus (open access); AANA Knee ch. 6.',
  refs: ['atlas-knee-ch2', 'esska-meniscus-2019', 'delee-4e-ch96', 'aana-knee-ch6'],
  verify: [
    'Colour names (red-red, red-white, white-white, in Atlas ch. 2) and zone numbers (ESSKA 2019) are two different systems. We show both and use numbers in our own wording, as ESSKA advises.',
    'The unstable-tear limit differs: ESSKA 2019 says about 5 mm, DeLee & Drez ch. 96 says more than 3 mm. Both are shown.',
    'ESSKA 2019 is a consensus. Of 27 answers, one was grade A and one grade B. Most were C or D.',
    'The MRI figures are from older series in Atlas ch. 2. Newer scanners may do better. See the MRI pages.'
  ],
  parts: [
    { id: 'describe', title: 'Describe the tear', blocks: [
      quickFig('scopy-esska-zones', 'Zones of the meniscus (0–3) and circumferential and radial zones for the lateral and medial meniscus, with the ramp and the roots.', ESSKA_FIG),
      p('Atlas ch. 2 classifies tears as degenerative or traumatic, acute (under 2–3 weeks) or old, and by shape, location and extent. The zones follow Arnoczky and Warren, as red-red, red-white and white-white. ESSKA 2019 prefers the zone numbers 0–3 because vascularity changes with age.'),
      table('Two systems for the same idea', ['', 'Atlas ch. 2', 'ESSKA 2019'], [
        ['Naming', 'Red-red, red-white, white-white', 'Zones 0–3'],
        ['Reason', 'Blood supply from the rim', 'Vascularity changes with age and cannot be assessed directly'],
        ['Healing, repaired', 'Not given as numbers in the pages we used', 'Zone 1: 87–91%. Zone 2: 59–79%. Zone 3, selected patients: 75–87%']
      ]),
      link('/topic/scopy-meniscus-anatomy-guide', 'Meniscus anatomy: blood supply and the roots')
    ] },
    { id: 'shapes', title: 'The shapes, as seen at arthroscopy', blocks: [
      fig('scopy-atlas-m2_3', 'Parrot-beak tear of the medial meniscus.', ATL('2.3', '21')),
      fig('scopy-atlas-m2_4', 'Posterior horn tear of the medial meniscus, with Outerbridge grade II cartilage change.', ATL('2.4', '21')),
      fig('scopy-atlas-m2_5', 'Bucket-handle tear of the medial meniscus, displaced into the intercondylar notch.', ATL('2.5', '21')),
      fig('scopy-atlas-m2_1', 'Occult medial lesion: (a) the femoral surface looks normal. (b) A longitudinal tear on the tibial surface.', ATL('2.1', '20')),
      fig('scopy-atlas-m2_2', 'Apparently incomplete longitudinal tear of the medial meniscus (a), and its further extent (b).', ATL('2.2', '20')),
      fig('scopy-atlas-m2_8', 'Stable longitudinal tear of the lateral meniscus.', ATL('2.8', '22')),
      fig('scopy-atlas-m2_9', 'Complete horizontal tear of the lateral meniscus.', ATL('2.9', '23')),
      fig('scopy-atlas-m2_10', 'Complex degenerative tear of the lateral meniscus, with Outerbridge grade II cartilage change and the popliteal tendon.', ATL('2.10', '23')),
      fig('scopy-atlas-m2_15', 'Posterior horn avulsion of the medial meniscus with cartilage damage. This is frequently missed on MRI.', ATL('2.15', '29'))
    ] },
    { id: 'stable', title: 'Stable or unstable, and traumatic or degenerative', blocks: [
      facts(
        ['A tear is unstable if the fragment engages, or can be displaced by about 5 mm or more.', 'ESSKA 2019. DeLee & Drez ch. 96 uses a lower figure: more than 3 mm of displacement with a probe.'],
        ['Only the outer 25–30% of the meniscus has blood supply, and the outer 4 mm is the red-red plus red-white part.', 'DeLee & Drez ch. 96.'],
        ['Many tears do not hurt: 5.6% of young adults (mean age 35) and 76% of older adults (mean age 65) had a meniscal tear without symptoms.', 'DeLee & Drez ch. 96.'],
        ['With an acute ACL tear, 60–70% have a meniscal tear. In one young group 57% were lateral and 36% medial.', 'DeLee & Drez ch. 96.'],
        ['Radial tears: a partial one under 60% of the width changes little. One over 90% raises the pressure a lot.', 'DeLee & Drez ch. 96.'],
        ['Horizontal tears are degenerative, not traumatic.', 'ESSKA 2019.'],
        ['About 30% of tears are repairable, and fewer than 10% are repaired.', 'ESSKA 2019.'],
        ['Tear length, age, BMI up to 35 and anterior or posterior location are not contraindications to repair.', 'ESSKA 2019.']
      ),
      fig('scopy-atlas-m2_19', 'An incomplete tear in the red-red zone with needling performed.', ATL('2.19', '32')),
      fig('scopy-atlas-m2_20', 'External longitudinal tear (a to d) shown with the probe.', ATL('2.20', '34')),
      link('/topic/scopy-meniscus-decide-guide', 'Repair, trim or leave'),
      link('/topic/scopy-mri-meniscus-guide', 'The same tears on MRI')
    ], more: [
      ifthen('If the probe shows…', [
        ['The fragment moves 5 mm or more', 'Unstable. Go to the decision page.', 'ESSKA 2019.'],
        ['A small tear that stays put', 'Stable. See the leave-alone rules on the decision page.', 'ESSKA 2019.']
      ]),
      pearl('Check the clinical signs against what you see. The five-sign score in ESSKA 2019 (locking or catching, pain on hyperextension, pain on hyperflexion, joint-line tenderness, McMurray) predicts a tear in 92% when all five are present.')
    ] }
  ]
});

/* ------------------------------------------------------------------ K15 */
export const scopyMeniscusDecide = pack({
  id: 'scopy-meniscus-decide-guide', title: 'Meniscus: Repair, Trim or Leave', place: 'scopyKneeMeniscus', updated: '2026-12-23',
  summary: 'The decision after the probe, from the ESSKA consensus, and partial meniscectomy done properly with real before and after monitor images',
  aliases: ['partial meniscectomy', 'meniscectomy', 'meniscus repair or removal', 'preserve the meniscus', 'leave in situ', 'cut and avulse', 'punch', 'basket forceps', 'Metcalf principles', 'meniscal resection', 'bucket handle excision', 'flap tear', 'degenerative meniscus OA', 'METEOR', 'locked knee meniscus'],
  badges: ['ESSKA 2019', 'AANA Knee ch. 6', 'Atlas ch. 2', 'DeLee & Drez ch. 96'],
  basis: 'ESSKA 2019 consensus on traumatic meniscus tears · AANA Knee ch. 6 (meniscal resection) · Atlas of Knee Arthroscopy ch. 2 · Lavender et al, Arthrosc Tech 2020 (video)',
  tagline: 'Preserving the meniscus is the first choice. When you must trim, take only what moves and leave a smooth, balanced rim.',
  stats: [
    ['16.5% vs 1.4%', 'Early revision after repair vs after meniscectomy (short term)', 'warn', 'ESSKA 2019. Long term 20.7% vs 3.9%. Repairs fail more often, but their clinical success is about 85%.'],
    ['2–4 weeks', 'Return to daily activity after meniscectomy', 'ok', 'ESSKA 2019: repair needs significantly more time.'],
    ['88%', 'Good or excellent at 15 years after meniscectomy in one series', 'info', 'Atlas ch. 2, Burks.']
  ],
  look: [
    ['Is the tear stable, repairable, or degenerate and complex?', 'ESSKA 2019: repair is first line, and partial meniscectomy is for tears where other options do not apply.'],
    'Cartilage grade and alignment, because they change the choice'
  ],
  act: [
    ['Repair longitudinal tears over 10 mm, bucket handles, radial tears in zones 1–2 and roots.', 'ESSKA 2019.'],
    ['Leave a stable lateral tear of 10 mm or less at ACL surgery. Repair a medial tear.', 'ESSKA 2019.'],
    ['Trim only when the tear is complex, highly degenerate, a flap, or a bucket handle that will not reduce.', 'ESSKA 2019.']
  ],
  flags: [
    ['Degenerative tears with osteoarthritis: surgery is not better than placebo or physiotherapy in the trials Atlas ch. 2 quotes.', 'Atlas ch. 2 (Moseley, Kirkley, METEOR). AANA Knee ch. 6 reports 30% nonoperative failure.'],
    ['Resection is not risk-free.', 'AANA Knee ch. 6: saphenous branch sensory change 22.2%, and osteonecrosis is higher with laser or thermal devices.'],
    ['A locked knee with an ACL tear: repair promptly.', 'ESSKA 2019.']
  ],
  numbers: ['Repair vs meniscectomy, long-term revision: 20.7% vs 3.9% (ESSKA 2019).', 'Complications after partial meniscectomy: 1.78% medial, 1.48% lateral (Atlas ch. 2).', 'Infection about 0.1% (Atlas ch. 2).'],
  key: [
    ['Preserve the meniscus. Resect only when repair cannot work.', 'ESSKA 2019.'],
    ['When you resect, remove mobile fragments and leave a smooth rim with no abrupt steps.', 'Atlas ch. 2: Metcalf principles.'],
    ['Protect the meniscocapsular junction. If in doubt, leave more.', 'Atlas ch. 2: Metcalf principles.']
  ],
  glance: [
    cards('First choice by shape', ['Link', 'Longitudinal over 10 mm', 'Repair', 'ok'], ['Hand', 'Bucket handle', 'Reduce and repair; trim if it will not reduce', 'op'], ['Layers', 'Complex, flap, highly degenerate', 'Partial meniscectomy', 'warn'], ['Lock', 'Stable and small', 'Leave alone (lateral at ACL surgery)', 'info']),
    sequence('Decision', 'Probe and map the tear', 'Can it be repaired?', 'If yes: repair', 'If no: trim to a balanced rim', 'Rehab'),
    dodont(['Keep every healthy millimetre', 'Leave a smooth transition to the rim'], ['Remove a meniscus because it is torn', 'Cut into the meniscocapsular junction'])
  ],
  mistakes: [
    ['Reaching for the punch first', 'ESSKA 2019 makes repair first line, and repair has better long-term protection in the evidence it quotes.', 'Work out whether the tear can be repaired before you cut anything.'],
    ['Taking too much', 'Atlas ch. 2 (Metcalf): remove only mobile fragments, and leave more if you are unsure.', 'Trim to a stable, balanced rim, and stop at the junction with the capsule.'],
    ['Operating on a degenerate tear in an osteoarthritic knee for pain alone', 'Trials quoted in Atlas ch. 2 found no benefit over placebo surgery or physiotherapy.', 'Try non-operative care first, and follow the symptoms.']
  ],
  from: 'Kopf S, Beaufils P, Becker R, et al, ESSKA 2019 (open access); AANA Knee ch. 6 (Richmond, McGonigle); Atlas of Knee Arthroscopy ch. 2; Lavender et al, Arthrosc Tech 2020 (video).',
  refs: ['esska-meniscus-2019', 'aana-knee-ch6', 'atlas-knee-ch2', 'delee-4e-ch96', 'lavender-2020'],
  verify: [
    'ESSKA 2019 is expert consensus. Most answers were grade C or D. Only one was grade A and one grade B.',
    'The detail for each tear pattern in AANA ch. 6 is not reproduced here. We used the images in Atlas ch. 2 and the ESSKA rules instead.',
    'Revision of a failed repair is not covered in the sources we opened, apart from two ESSKA lines: partial meniscectomy if a radial repair fails, and partial meniscus substitution (grade A) after failed meniscus surgery. This is a gap.',
    'DeLee & Drez ch. 96 advises repair in the red-red zone and partial meniscectomy in the white-white zone. ESSKA 2019 asks us to avoid colour names. We show both.',
    'The 5 pearls and the postoperative plan from AANA ch. 6 are shortened. Read the chapter before you cut.'
  ],
  parts: [
    { id: 'decide', title: 'The decision', blocks: [
      quickFig('scopy-k-6_6', 'A displaced bucket-handle tear of a left medial meniscus, too far from the blood supply to repair (A). After resection, a balanced rim (B, C).', A6('6-6', '84')),
      facts(
        ['Preserving the meniscus is first line.', 'ESSKA 2019.'],
        ['Repairs fail more often (16.5% vs 1.4% early revision, 20.7% vs 3.9% late), yet their clinical success is about 85%.', 'ESSKA 2019.'],
        ['Repair: longitudinal tears over 10 mm, bucket handle, radial zones 1–2, roots.', 'ESSKA 2019.'],
        ['Leave a stable lateral tear of 10 mm or less at ACL surgery. Repair a medial tear.', 'ESSKA 2019.'],
        ['Partial meniscectomy only if other options are not applicable: complex, highly degenerate, flap, non-reducible bucket handle.', 'ESSKA 2019.'],
        ['Locked bucket handle with an ACL tear: repair promptly, and reconstruct the ACL at the same time in chronic and acute knees. In a subacute inflamed knee, repair promptly. No recommendation for the ACL timing.', 'ESSKA 2019.']
      ),
      link('/topic/scopy-meniscus-repair-guide', 'Repair techniques')
    ], more: [
      table('Rules from the consensus', ['Situation', 'Advice'], [
        ['Longitudinal tear over 10 mm', 'Repair'],
        ['Bucket handle that reduces', 'Repair'],
        ['Bucket handle that will not reduce', 'Partial meniscectomy'],
        ['Radial tear, zones 1–2', 'Repair (zone 3 is not an absolute contraindication)'],
        ['Complex, flap or highly degenerate', 'Partial meniscectomy'],
        ['Stable lateral tear of 10 mm or less, at ACL surgery', 'Can be left']
      ], 'Source: ESSKA 2019 meniscus consensus.')
    ] },
    { id: 'trim', title: 'Partial meniscectomy: the technique', blocks: [
      fig('scopy-k-6_3', 'An array of punches and baskets for resection.', A6('6-3', '80')),
      facts(
        ['Remove mobile fragments, leave no abrupt steps in the rim, protect the meniscocapsular junction, and leave more if in doubt.', 'Atlas ch. 2: Metcalf principles.'],
        ['Use the cut-and-avulse method for a bucket handle.', 'AANA Knee ch. 6.'],
        ['Needle the MCL under valgus if the medial space is tight.', 'AANA Knee ch. 6.'],
        ['After surgery use crutches until the limp is minimal, and start motion early.', 'AANA Knee ch. 6.'],
        ['Medial posterior horn: scope from the anterolateral portal and use an up-going punch through the anteromedial portal. For the lateral posterior horn, swap them, and a straight biter may suit the convex lateral plateau.', 'DeLee & Drez ch. 96.'],
        ['Taking out 75% of the posterior horn raises contact stress almost as much as a total meniscectomy.', 'DeLee & Drez ch. 96.'],
        ['Meniscal cyst: treat the tear as well, because the flap acts as a one-way valve. Removing the flap opens the cyst, and fluid may be seen leaving it. Aspiration alone rarely cures it.', 'DeLee & Drez ch. 96.'],
        ['Horizontal tears: the DeLee authors usually treat them, including their flaps, with partial meniscectomy.', 'DeLee & Drez ch. 96.']
      ),
      fig('scopy-k-6_7', 'Complex tear before (A) and after (B) resection.', A6('6-7', '85')),
      fig('scopy-atlas-m2_6', 'Medial meniscus tear before (a) and after (b) partial meniscectomy.', ATL('2.6', '22')),
      fig('scopy-atlas-m2_7', 'Degenerative posterior medial lesion before and after partial meniscectomy.', ATL('2.7', '22')),
      fig('scopy-atlas-m2_11', 'Posterior horn tear of the medial meniscus before and after punch meniscectomy.', ATL('2.11', '27')),
      fig('scopy-atlas-m2_12', 'Radial tear of the medial meniscus before and after punch resection.', ATL('2.12', '28')),
      fig('scopy-atlas-m2_13', 'Complex medial tear before and after punch resection. The lesion extends near the capsule.', ATL('2.13', '28')),
      fig('scopy-atlas-m2_14', 'Small lateral body tear shown with a probe, before and after smoothing.', ATL('2.14', '28')),
      fig('scopy-atlas-m2_16', 'Longitudinal tear of the lateral posterior horn and body with early cartilage damage, before and after.', ATL('2.16', '29')),
      fig('scopy-atlas-m2_17', 'Old tear of the lateral posterior horn. The torn piece has been removed.', ATL('2.17', '29')),
      fig('scopy-atlas-m2_18', 'Bucket-handle tear of the lateral meniscus. Before and after reduction (a, b), during meniscectomy (c), after removal (d).', ATL('2.18', '30')),
      fig('scopy-atlas-m2_22', 'A locked knee with a bucket-handle tear of the lateral meniscus, before and after relocation.', ATL('2.22', '35')),
      fig('scopy-atlas-m2_27', 'Medial meniscus posterior horn meniscectomy in advanced osteoarthritis.', ATL('2.27', '42')),
      link('/videos', 'Video: partial medial meniscectomy through two stab incisions', 'Lavender 2020, free to watch')
    ], more: [
      table('Complications of resection (AANA Knee ch. 6)', ['Complication', 'What the chapter says'], [
        ['Cartilage injury', 'A listed complication of resection'],
        ['Saphenous branch', 'Sensory change in 22.2%'],
        ['Osteonecrosis', 'Higher with laser or thermal devices'],
        ['Infection', 'About 0.1% (Atlas ch. 2)']
      ], 'Source: AANA Knee ch. 6 and Atlas ch. 2.')
    ] },
    { id: 'avoid', title: 'When not to operate on the meniscus', blocks: [
      facts(
        ['Asymptomatic or stable tears under 1.5 cm are controversial indications for resection.', 'AANA Knee ch. 6.'],
        ['Degenerative tears with osteoarthritis: 30% failed non-operative care.', 'AANA Knee ch. 6.'],
        ['In degenerative knees, arthroscopy was no better than placebo or physiotherapy in the trials Atlas ch. 2 reviews (Moseley, Kirkley, METEOR).', 'Atlas ch. 2.']
      ),
      pearl('Match the operation to the symptoms. A tear on the monitor is not by itself a reason to cut.')
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-knee-book'], blocks: [
      p('Arthroscopic Meniscal Resection. Steps from AANA Knee ch. 6 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      how([ 'The arthroscope is placed into the knee through the standard anterolateral portal with the use of a blunt obturator.', 'With the use of a pump, a distension pressure of 30 to 40 mm Hg is typically all that is necessary. A complete diagnostic examination should be performed at the beginning of any arthroscopic knee procedure.' ],[ 'The anteromedial portal is next established as previously described, and the arthroscopic probe is introduced to inspect the menisci (Video).', 'The medial meniscus should first be probed superiorly and inferiorly to identify any area of tearing and to define the length and width of any tear. Tear stability and proximity to the peripheral blood supply should be assessed as they are important aspects of the treatment decision.' ],[ 'The cruciates should be inspected after the medial compartment and, again, palpation is necessary not only to define anatomy but also the tension.', 'Finally, the lateral compartment is inspected in the figure-4 position. Rotation of the 30-degree scope allows visualization of the posterior, mid, and anterior horns of the lateral meniscus in sequence. The offset should be aimed posteriorly to visualize the posterior horn and then carefully rotated as the inspection proceeds to lateral and anterior. Again, defining the extent and anatomy of the tear is the first step.' ],[ 'The classic arthroscopic surgical technique for resection of unstable longitudinal, flap, and parrot beak tears is termed the cut and avulse technique.', 'In this technique, cutting or biting instruments are used to nearly completely detach the large unstable fragment from the remaining meniscus. Maintaining a few fibers intact prevents the formation of a free fragment that may float away. A grasping device is then used to grasp this large fragment and it is then avulsed, typically by repetitive rolling motions that wind up the stress to the small residual area of attachment.' ]),
      p('Medial Meniscus Tears'),
      how([ 'Multiple tear patterns have been described in the medial meniscus.', 'The more common ones are vertical longitudinal, horizontal cleavage, flap or parrot beak tear, radial tear, and complex tear. Complex tears incorporate at least 2 of the other tear patterns. Tears can also be broken down by their etiology (traumatic or degenerative). The goal of any meniscal resection is to remove the unstable and damaged meniscus substance while preserving as much normal or nearly normal meniscus as can be reasonably retained. The margins of the tear resection need to be carefully tapered such that there are no sharp transitions at the resection margin.' ],[ 'The first step in any meniscal resection is to define the anatomy of the tear.', 'If the tear cannot be adequately visualized through the use of a post or leg holder and valgus stress, a relaxation technique of needling the medial collateral ligament (MCL) can be of benefit (Video). This can be done through the joint with an 18-gauge spinal needle or percutaneously with a 1.5-in needle with the bevel maintained perpendicular to the MCL fibers. Multiple perforations of the MCL are made just above the meniscus, then gentle to increasingly firm valgus stress is applied until the MCL releases adequately for visualization. This step is key in preventing damage to the articular cartilage during the performance of a meniscectomy. It is only necessary if there is inadequate space to visualize and instrument the meniscus without the release. Postoperatively, it leads to some increased pain in the medial compartment; the authors are careful to restrict any cutting or contact sports for at least 6 weeks following one of these releases.' ],[ 'Medial Tear Patterns' ],[ 'Vertical longitudinal tears typically occur in the posterior horn and may propagate along the circumferential fibers of the meniscus to the mid and anterior portion.', 'Adequate valgus stress must be applied to facilitate visualization. External rotation of the leg may also assist in visualization by bringing the posterior tibia and attached medial meniscus forward in relationship to the femoral condyle. Attention is typically focused on the posterior lateral extent of the tear for the initial cut. Using scissors or a punch, the far lateral attachment of the unstable segment is cut such that there are only a few remaining fibers. Attention is then focused on the most medial or anterior locus of the tear, which should be completely released using a biter tapered into the axilla of the tear. The released portion of the meniscus can then be grasped and avulsed, typically by repetitive rolling motions. A small motorized shaver (3 to 4 mm) is then used to suction any debris from the release and then to smooth and balance the residual meniscus. If the vertical longitudinal tear extends too far anteriorly to be able to adequately begin the taper from the anteromedial portal, the anterior release is more easily fashioned with the arthroscope in the anteromedial portal and the cutting instrumented in the anterolateral portal (Video).' ],[ 'If a vertical longitudinal tear extends from the posterior horn anterior to the mid or anterior portion of the meniscus, it can be termed a bucket handle tear and may displace to lock the knee (Figure 6-6).', 'The easiest way to resect a locked bucket handle tear is to reduce it by using valgus stress and a blunt obturator to manipulate it back into a reduced position. The authors recommend inspecting the peripheral rim to ascertain whether meniscal repair is an option prior to reducing the locked bucket handle tear. In a tight joint with a long-standing displaced segment, reduction of the displaced segment may not be possible. Using the needling technique described to relax the MCL can facilitate the reduction.' ],[ 'Flap tears of the posterior and mid portion of the medial meniscus are relatively common.', 'They can result from a small vertical longitudinal tear that has propagated out through the free border of the meniscus. The resection technique for flap tears is identical to that of a vertical longitudinal tear, except if one is preferentially using the cut and avulse technique, there is only one attachment site and that should not be cut through completely. Tapering of the resection margins is crucial. Flap tears tend to occur more centrally located than the vertical longitudinal tears and are, therefore, in relatively softer, less dense meniscus tissue, which means they may often be readily resected by just the use of a shaver.' ],[ 'Horizontal cleavage tears typically occur in the older population and are more of a degenerative tear pattern.', 'They can typically be thought of with central degeneration within the meniscus that propagates through to the undersurface through a rotation shear. They often cause pain but rarely mechanical symptoms. Typically, these tears are resected using a punch. Since the smaller leaf let is usually the inferior leaf let, that is the preferential one to remove. It is also technically more easily reached because the superior surface of the meniscus tends to ride up behind the condyle when there is a horizontal split. The leaf let that is selected to be removed should be resected back to the level such that there is no longer any pathologic motion between it and the remaining leaf let.' ],[ 'Complex tears are a result of a tear pattern that includes multiple planes (Figure 6-7).', 'They are more common in older patients in whom the meniscus tissue is somewhat abnormal already. The meniscus should be probed and evaluated to identify the tear pattern as closely as possible prior to resection. Flap tears and vertical longitudinal tears are resected using the techniques previously identified. It is important to be certain that a f lap is not left folded under the meniscus. This is typically the case if there is an undersurface f lap that is located at the mid portion of the meniscus.' ]),
      p('Lateral Meniscal Tears'),
      how([ 'The figure-4 position facilitates visualization and instrumentation of the lateral compartment.', 'It is of benefit when anticipating a lateral meniscal tear that the anteromedial portal be slightly higher to facilitate crossing above the tibial spine to instrument the lateral meniscus. If one has a portal that is too low to readily accomplish this, the skin can be retracted somewhat proximally and a new capsular portal cut, allowing ready instrumentation of the lateral compartment.' ]),
      how([ 'Lateral Tear Patterns' ],[ 'Different than the posterior horn medial meniscal tear, the vertical longitudinal tear in the posterior horn of the lateral meniscus may be asymptomatic.', 'These should be probed and assessed. If they can be subluxed out from under the condyle anteriorly, they present an issue for recurrent symptoms. Shelbourne and Heinrich13 demonstrated that if the tears are stable and behind the popliteus hiatus, they rarely cause symptoms and can be left in situ.' ],[ 'The cut and avulse technique remains appropriate for lateral meniscal resections.', 'Because the arthroscope is typically located in the anterolateral portion for visualization of a lateral meniscal tear, attention to the more anterior axilla of the tear is readily accomplished with this position of the arthroscope, and the resection instrumentation is brought in from the anteromedial portal. It is technically difficult to release the posterior axilla of a vertical longitudinal tear in the lateral meniscus if the ACL is intact because the ACL will block access to this area when instruments are used through the anteromedial portal. In this case, it is optimal to switch portals with the arthroscope medial and instrumentation brought in laterally to facilitate an appropriate tapered release.' ],[ 'Flap tears of the lateral meniscus commonly have a flap at the posterior bony attachment of the meniscus.', 'This is frequently associated with an ACL tear, and care must be taken that the bony attachment of the remaining meniscus stays intact. If these tears are small, resection is not necessary. If they are large and could potentially cause mechanical symptoms, resection should be accomplished.' ],[ 'Horizontal tears are less common in the lateral meniscus than on the medial side.', 'This is a degenerative tear pattern, and resection should be based on removing the smaller leaflet as is done on the medial side.' ],[ 'Radial tears are common in the lateral meniscus.', 'They are typically in the mid portion or slightly anterior to mid. If they extend out to the meniscosynovial junction in the vascular area of the meniscus, the deeper portions of these can be repaired with a complex repair. If they are entirely within the thin central portion of the meniscus, resection should be accomplished. The anterior leaflet can be done with the instruments brought in from the anteromedial portal using a side biter. The posterior leaflet can be accomplished through the same portal using a regular biter. Shaving to remove any site that may propagate is appropriate.' ]),
      p('Lateral Meniscal Tear With a Meniscal Cyst'),
      how([ 'Meniscal cysts are more commonly associated with lateral meniscal tears than they are with medial tears.', 'They are typically identified with a degenerative meniscal tear and usually arise from a tear that is just anterior to the mid meniscus. They present with a relatively firm rubbery nodule that may be painful and can be transilluminated. They are readily identifiable by MRI scan. The degenerative torn portion of the meniscus should be resected, and then penetration into the cyst with a small (3.0- to 3.5-mm) shaver is appropriate. One should open the entrance to this cyst adequately so that it will not reform.' ]),
      p('Torn Discoid Lateral Meniscus'),
      how([ 'A discoid meniscus should not be resected unless it is causing mechanical symptoms.', 'If the tear breaks through to the superior surface, it can be readily visualized. If the tear is entirely horizontal within the body of the meniscus or penetrates inferiorly, it can be difficult to visualize. Resection of a discoid meniscus should be carefully contoured to try to create as near a normal meniscus as can be accomplished.' ])
    ] }
  ]
});

/* ------------------------------------------------------------------ K16 */
export const scopyMeniscusRepair = pack({
  id: 'scopy-meniscus-repair-guide', title: 'Meniscal Repair Techniques', place: 'scopyKneeMeniscus', updated: '2026-12-23',
  summary: 'Inside-out, outside-in and all-inside repair, mattress sutures, preparing the tear, fibrin clot and microfracture, rehabilitation and complications, with monitor images',
  aliases: ['meniscus repair', 'inside-out repair', 'outside-in repair', 'all-inside repair', 'vertical mattress suture', 'horizontal mattress', 'meniscus suture', 'fibrin clot', 'notch microfracture', 'rasping meniscus', 'trephination', 'meniscus needling', 'repair rehab', 'radial repair', 'bucket handle repair', 'horizontal cleavage repair'],
  badges: ['AANA Knee ch. 7', 'DeLee & Drez ch. 96', 'Atlas ch. 2', 'Thaunat 2018', 'Abdelkafy 2024'],
  basis: 'AANA Knee ch. 7 (meniscal repair) · Atlas of Knee Arthroscopy ch. 2 · Thaunat 2018 and Abdelkafy 2024 (videos, text only) · ESSKA 2019',
  tagline: 'Prepare the tear, reduce it, put in vertical mattress sutures about 4–5 mm apart, and do not overtighten. Choose the method by where the tear is.',
  stats: [
    ['4–5 mm', 'Spacing of all-inside sutures', 'op', 'AANA Knee ch. 7.'],
    ['3–5 mm', 'Spacing of outside-in needles', 'op', 'AANA Knee ch. 7: 18-gauge needles, a 1-cm skin incision.'],
    ['4–6 months', 'Return to pivoting', 'ok', 'AANA Knee ch. 7.'],
    ['9% vs 2%', 'Nerve irritation: inside-out vs all-inside', 'warn', 'AANA Knee ch. 7.']
  ],
  look: [
    ['Is the tear reducible, and where is it? Posterior and middle: inside-out or all-inside. Anterior: outside-in.', 'AANA Knee ch. 7 and the outside-in indication in Abdelkafy 2024: anterior horn tears are difficult by inside-out or all-inside.'],
    'Have you prepared the bed: rasp, trephinate and clear the edges?'
  ],
  act: [
    ['Prepare the tear with a rasp or trephination (18 or 20 gauge), and reduce it.', 'AANA Knee ch. 7.'],
    ['Place vertical mattress sutures, which are the strongest, and avoid overtightening.', 'AANA Knee ch. 7.'],
    ['Splint in extension, and limit motion for 3 weeks (non-displaced) or 4–6 weeks (bucket handle).', 'AANA Knee ch. 7: hinged brace locked in extension, motion up to 90° in that time.']
  ],
  flags: [
    ['Overtightening puckers the meniscus.', 'AANA Knee ch. 7 (puckering is shown in Figure 7-7).'],
    ['Radial repairs: non-weight-bearing for 6–8 weeks.', 'AANA Knee ch. 7.'],
    ['DVT in 1.8–41.2% (average 6.8%) after repair.', 'AANA Knee ch. 7.']
  ],
  numbers: ['Overall complications 0.56–8.2%, repair up to 18% (AANA Knee ch. 7).', 'Infection 0.23–0.42% (AANA Knee ch. 7).', 'Repairs in over 40-year-olds: over 85% healed medium term (AANA Knee ch. 7).'],
  key: [
    ['Repair works in older patients too.', 'AANA Knee ch. 7: over 85% in people over 40 at medium term. ESSKA 2019: age is not a contraindication.'],
    ['An augmentation is optional: notch microfracture, fibrin clot or PRFM.', 'AANA Knee ch. 7. ESSKA 2019: PRP is not recommended, needling is not supported, and the fibrin clot has only weak evidence for radial tears.'],
    ['An all-inside device avoids an incision, but a bucket handle or anterior horn may need another method.', 'AANA Knee ch. 7 and Abdelkafy 2024.']
  ],
  glance: [
    cards('Method by place', ['Anchor', 'All-inside', 'Posterior horn, no incision', 'op'], ['ArrowUp', 'Inside-out', 'Posterior and middle, with an incision', 'op'], ['ArrowDown', 'Outside-in', 'Anterior horn, 18-gauge needles', 'op']),
    sequence('Repair', 'Prepare: rasp and trephinate', 'Reduce the tear', 'Place vertical mattress sutures 4–5 mm apart', 'Tension, do not pucker', 'Brace in extension, then rehab'),
    dodont(['Prepare the bed', 'Space the sutures evenly'], ['Overtighten', 'Weight-bear early after a radial repair'])
  ],
  mistakes: [
    ['Tying too tight', 'The meniscus puckers, as the images in AANA Knee ch. 7 show.', 'Reduce the tear, then tension just enough to close it.'],
    ['Skipping the preparation', 'AANA Knee ch. 7 lists rasping, trephination and notch microfracture as steps that help healing.', 'Clear the edges and make a bleeding bed first.'],
    ['Using one method for every tear', 'Anterior horn tears are difficult with inside-out or all-inside, and outside-in was developed for them.', 'Choose by tear place, and have the other methods ready.']
  ],
  from: 'AANA Knee ch. 7 (Goodwillie, Myers, Sgaglione); Atlas ch. 2 (Prejbeanu, Vermesan); Thaunat 2018; Abdelkafy 2024; ESSKA 2019.',
  refs: ['aana-knee-ch7', 'delee-4e-ch96', 'atlas-knee-ch2', 'thaunat-allinside-2018', 'abdelkafy-2024', 'esska-meniscus-2019', 'kim-2021-ch16'],
  verify: [
    'PRP: Kim ch. 16 calls it promising but unproven, ESSKA 2019 does not recommend it. AANA ch. 7 does not list it, only PRFM as an option. All three are shown.',
    'The two videos (Thaunat 2018 and Abdelkafy 2024) are NC-ND, so we use their text and link to the video only. We reproduce no figure from them.',
    'AANA ch. 7 says vertical mattress sutures are strongest. We did not find a head-to-head trial in the sources we opened.',
    'Fibrin clot: AANA ch. 7 lists it as an option, and ESSKA 2019 finds only weak evidence for radial tears. We show both.',
    'We did not find a source for repair of a repair that has failed. See the decision page.'
  ],
  parts: [
    { id: 'choose', title: 'Choose a method', blocks: [
      quickFig('scopy-k-7_6', 'Vertical tear of the lateral posterior horn: (A) the tear, (B) bed preparation with a shaver, (C) a vertical mattress suture reduces it.', A7('7-6', '97')),
      table('Three methods', ['Method', 'Best for', 'What to know'], [
        ['Inside-out', 'Posterior and middle third', 'Posteromedial or posterolateral incision. Nerve irritation 9%.'],
        ['Outside-in', 'Anterior horn, transplants, small knees', 'Two 18-gauge needles 3–5 mm apart, 1-cm incision. The knot may be on the meniscus side (Abdelkafy 2024).'],
        ['All-inside', 'Posterior horn, no incision', 'Vertical mattress strongest, sutures 4–5 mm apart. Nerve irritation 2%.']
      ], 'Source: AANA Knee ch. 7; Abdelkafy 2024 (outside-in indications).'),
      link('/topic/scopy-meniscus-access-guide', 'Incisions and releasing a tight space'),
      link('/topic/scopy-sutures-anchors-guide', 'Sutures, anchors and knots')
    ] },
    { id: 'steps', title: 'Steps and images', blocks: [
      facts(
        ['Prepare the tear: rasp both surfaces, and trephinate with an 18 or 20 gauge needle.', 'AANA Knee ch. 7.'],
        ['A Mulberry knot can be used to help reduce the tear.', 'AANA Knee ch. 7.'],
        ['Vertical mattress sutures hold better than other patterns. Do not overtighten.', 'AANA Knee ch. 7. DeLee & Drez ch. 96 agrees: they catch the long collagen fibres.'],
        ['Inside-out: pass double-limbed 2-0 sutures on long needles through the meniscus and capsule, 3–5 mm apart, on top and underneath. Tie over the capsule with the knee at 15–20°.', 'DeLee & Drez ch. 96.'],
        ['Inside-out: scope from the same-side portal and put the needle guide in the opposite portal, so the needle does not point straight back. The first suture pair goes in the middle of the tear on the top flap, to help reduce it.', 'DeLee & Drez ch. 96.'],
        ['If you cannot see the needle meet the retractor, the incision is usually too high. Move the retractor lower.', 'DeLee & Drez ch. 96.'],
        ['Protect the saphenous and peroneal nerves and the popliteal artery.', 'DeLee & Drez ch. 96.'],
        ['Lateral fascicle tears (the attachments to the popliteus) can be repaired inside-out or all-inside. Do not trap the popliteus tendon.', 'DeLee & Drez ch. 96.']
      ),
      fig('scopy-k-7_2', 'Horizontal cleavage tear of the lateral meniscus: (A) the tear, (B) after clearing the white-white zone, (C) repaired with three all-inside vertical mattress sutures.', A7('7-2', '90')),
      fig('scopy-k-7_7', 'Medial posterior horn: (A) vertical mattress suture, (B) puckering, (C) undersurface horizontal mattress, (D) reduction.', A7('7-7', '98')),
      fig('scopy-atlas-m2_21', 'Suture of the same tear by inside-out (a to c) and the final tied knot (d).', ATL('2.21', '34')),
      fig('scopy-atlas-m2_23', 'A lateral tear sutured with outside-in and all-inside methods (a to f).', ATL('2.23', '36')),
      link('/videos', 'Videos: all-inside repair of a horizontal tear; outside-in with a meniscus-side knot', 'Thaunat 2018; Abdelkafy 2024')
    ], more: [
      ifthen('If the tear is…', [
        ['Posterior horn, medial', 'All-inside with an extra posteromedial portal (Thaunat 2018) or inside-out', 'AANA Knee ch. 7; Thaunat 2018.'],
        ['Anterior horn', 'Outside-in', 'Abdelkafy 2024.'],
        ['Radial, zones 1–2', 'Repair. ESSKA advises repair.', 'ESSKA 2019.']
      ])
    ] },
    { id: 'help', title: 'Helping it heal', blocks: [
      fig('scopy-k-7_8', 'Microfracture of the femoral notch to help healing.', A7('7-8', '99')),
      fig('scopy-k-7_9', 'A prepared fibrin clot (A), and the clot during insertion and in its final position (B, C).', A7('7-9', '99')),
      facts(
        ['Notch microfracture, fibrin clot and PRFM are described as augmentations.', 'AANA Knee ch. 7.'],
        ['Rasping: unclear. Needling: not supported. Fibrin clot: weak evidence for radial tears. PRP and cells: not recommended.', 'ESSKA 2019.'],
        ['Kim ch. 16 (Bae), shown beside the two sources above: abrasion at the junction with the synovium, notch microfracture or drilling makes bleeding so the clot sticks. An outside clot can also be made and placed in the repair. With a same-sitting ACL reconstruction, healing is expected without any additive.', 'Kim ch. 16. AANA and ESSKA come first.'],
        ['Kim ch. 16 calls PRP and stem cells promising from case reports and small series, but limited by cost, time and equipment. It says more studies are needed to show they beat a clot, abrasion or microfracture. ESSKA 2019 goes further and does not recommend PRP.', 'Kim ch. 16; ESSKA 2019.'],
        ['Radial tear: only 2 to 4 sutures fit, so holding strength is a worry. Kim advises no weight on the leg for 4 to 6 weeks. A fibrin clot may help a lateral radial tear in the white-white or red-white zone.', 'Kim ch. 16, the author’s view.'],
        ['Horizontal tear in a young patient with good tissue: repair is stronger than partial meniscectomy in the lab, and vertical sutures with a clot or PRP have healed in small series. But the complication rate is higher than for meniscectomy, and knots can scuff cartilage when passed through front portals.', 'Kim ch. 16 (quoting Shanmugaraj for the complication rate). We did not open that paper.']
      )
    ], more: [pearl('Augmentation is optional. A good reduction and a stable repair matter more than any additive.')] },
    { id: 'repair-steps', title: 'The three repairs, step by step', refs: [], blocks: [
      p('Whatever the method, the aim is the same: pull the torn piece back and hold it with sutures that cross the tear at right angles, so that the meniscus is pressed onto the capsule. Steps are from AANA Knee ch. 7 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee).'),
      p('Inside-out (middle and back third)'),
      how(
        [ 'Open the posterior knee first', 'Medial tear: knee at 20 to 30 degrees, to keep the capsule slack and spare the saphenous nerve. Cut 4 to 6 cm along the posterior edge of the MCL, one third above and two thirds below the joint line. Go in front of sartorius and semimembranosus, pull them back, and lift the medial head of gastrocnemius to see the capsule. Lateral tear: knee at 90 degrees, so the peroneal nerve, popliteus and inferior geniculate artery drop backwards. Cut 4 to 6 cm behind the LCL and in front of biceps femoris, split the plane between the IT band and biceps, and keep a retractor on the capsule.', 'This incision is where the needles come out. The retractor lets you see and catch them without hitting the nerve.' ],
        [ 'Pass a cannula through a working portal, at right angles to the tear' ],
        [ 'Pierce the meniscus above and below the tear', 'Use long flexible needles carrying 0 or 2-0 non-absorbable suture, in a vertical mattress pattern.' ],
        [ 'Catch both needles at the back incision', 'Do not pull either suture right through until both needles are out.' ],
        [ 'Tie the sutures down on the capsule while you watch the tear close from inside', 'Check that the meniscus is reduced and held.' ]
      ),
      p('Outside-in (front and middle third, radial tears)'),
      how(
        [ 'Feel the joint line, then push an 18-gauge spinal needle through the capsule, the meniscus rim and the torn piece' ],
        [ 'Push a second needle through the tear and pass a 0 Prolene thread out of the working portal' ],
        [ 'Tie a 0 or 2-0 non-absorbable suture to the Prolene and pull it through the meniscus' ],
        [ 'Repeat so the suture makes a vertical or horizontal mattress', 'Keep the needles 3 to 5 mm apart.' ],
        [ 'Make a 1 cm skin cut between the strands, go down to the capsule, fish the sutures out with a probe and tie them on the capsule', 'Tie under direct vision so no soft tissue is trapped in the knot.' ]
      ),
      p('All-inside (back horn, no extra incision)'),
      how(
        [ 'Check the portal gives a right-angle approach to the tear', 'A bigger capsular opening at the portal helps the device pass.' ],
        [ 'Use a skid, sheath or cannula', 'It protects the cartilage and works as a retractor.' ],
        [ 'Centre the device on the tear and reduce it', 'An outside-in stay suture (Mulberry knot) can hold a displaced bucket handle in place until the mattress sutures are in.' ],
        [ 'Prefer vertical mattress sutures across the tear', 'These are the strongest construct.' ],
        [ 'Tighten with a knot pusher but do not over-tighten', 'If it puckers, add a horizontal mattress on the underside of the pucker.' ],
        [ 'Place the next sutures 4 to 5 mm apart, anterior and posterior', 'Wider spacing leaves gaps and puckers.' ]
      ),
      warn('The commonest problem is the implant itself: all-inside devices can misfire or scratch the cartilage (AANA ch. 7). Nerve irritation was 9% with inside-out and 2% with all-inside in a review it quotes.')
    ] },
    { id: 'after', title: 'After the repair', blocks: [
      facts(
        ['A hinged brace locked in extension. Motion up to 90° for 3 weeks (non-displaced) or 4–6 weeks (bucket handle).', 'AANA Knee ch. 7.'],
        ['Radial repair: non-weight-bearing for 6–8 weeks.', 'AANA Knee ch. 7.'],
        ['Return to pivoting at 4–6 months.', 'AANA Knee ch. 7.'],
        ['After an infected repair, leave the implants in place during urgent washout, but the failure rate is higher.', 'AANA Knee ch. 7.']
      )
    ], more: [
      table('Complications (AANA Knee ch. 7)', ['Complication', 'Figure'], [
        ['Overall', '0.56–8.2%; repair up to 18%'],
        ['Infection', '0.23–0.42%'],
        ['DVT', '1.8–41.2%, average 6.8%'],
        ['Nerve irritation', '9% inside-out vs 2% all-inside']
      ], 'Source: AANA Knee ch. 7.')
    ] }
  ]
});
