import { AANA_KNEE_FIG, ATLAS_KNEE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const A16 = (f: string, pg: string) => AANA_KNEE_FIG(16, 'Kellum E, Lin D, Mithoefer K', f, pg);
const A17 = (f: string, pg: string) => AANA_KNEE_FIG(17, 'Michels R, Sgaglione NA', f, pg);
const A18 = (f: string, pg: string) => AANA_KNEE_FIG(18, 'Sechriest VF II, Merkow DB, Cole BJ, Bugbee W', f, pg);
const A19 = (f: string, pg: string) => AANA_KNEE_FIG(19, 'Mascarenhas R, Nho SJ, Farr J', f, pg);
const A20 = (f: string, pg: string) => AANA_KNEE_FIG(20, 'Zaslav KR', f, pg);
const AT7 = (f: string, pg: string) => ATLAS_KNEE_FIG(7, 'Prejbeanu R, Vermesan D', f, pg);

/* ------------------------------------------------------------------ K31 */
export const scopyCartilageChoose = pack({
  id: 'scopy-cartilage-choose-guide', title: 'Cartilage: Choosing the Procedure', place: 'scopyKneeCartilage', updated: '2026-12-23',
  summary: 'Which cartilage lesions need surgery, what to fix first, chondroplasty, microfracture and other marrow stimulation, with steps, limits and rehabilitation',
  aliases: ['chondral defect', 'cartilage lesion knee', 'chondroplasty', 'debridement', 'microfracture', 'nanofracture', 'microdrilling', 'bone marrow stimulation', 'marrow stimulation', 'awl', 'subchondral bone', 'calcified cartilage layer', 'scaffold augmented marrow stimulation', 'Outerbridge', 'ICRS grade', 'focal chondral defect', 'arthroscopy in osteoarthritis', 'loose body knee OA', 'schuss view'],
  badges: ['AANA Knee ch. 14, 16', 'Atlas ch. 7', 'DeLee & Drez ch. 97'],
  basis: 'AANA Knee ch. 14 (Bert) and ch. 16 (Kellum, Lin, Mithoefer) · Atlas ch. 7 (Prejbeanu, Vermesan) · DeLee & Drez ch. 97',
  tagline: 'Fix the cause first: alignment, ligaments, meniscus and patellar tracking. Then match the size and age to the procedure. Microfracture is for a small, contained defect in a young, active knee.',
  stats: [
    ['Up to 4 cm²', 'Defect size where marrow stimulation is suitable', 'info', 'AANA Knee ch. 16: single lesion, grade III–IV, age under 45, symptoms ideally under 12 months.'],
    ['Over 5°', 'Malalignment that rules out marrow stimulation on a condyle', 'warn', 'AANA Knee ch. 16 lists severe axial malalignment over 5° as a contraindication.'],
    ['4 months', 'Before impact exercise after microfracture of a femoral defect', 'op', 'AANA Knee ch. 16, Table 16-1.']
  ],
  look: [
    ['Pain at one spot on the condyle, catching, swelling after activity. Check alignment, ligaments, meniscus and the patella.', 'AANA Knee ch. 16: a focal tender point over the lesion is the best test. DeLee ch. 97: these problems must be treated with the cartilage.'],
    ['MRI and full-length standing film. Standing views show joint space.', 'AANA Knee ch. 16: the final defect is usually larger than the size measured on MRI.']
  ],
  act: [
    ['Try non-operative care for 3–6 months first.', 'DeLee ch. 97: surgery is for full-thickness (grade 3–4) lesions that fail non-operative treatment.'],
    ['Small, contained, young knee: marrow stimulation. Larger or failed: see the restoration page.', 'AANA Knee ch. 16 and DeLee ch. 97.'],
    ['After microfracture: protect the clot, move early, no impact for 4 months.', 'AANA Knee ch. 16, Table 16-1.']
  ],
  flags: [
    ['Uncontained lesion, ligament laxity or malalignment: marrow stimulation is contraindicated.', 'AANA Knee ch. 16.'],
    ['Do not microfracture exposed, hard (eburnated) bone in an arthritic knee.', 'AANA Knee ch. 14 pearl.'],
    ['Smoking, BMI over 35, inflammatory disease: poor candidates.', 'DeLee ch. 97.']
  ],
  numbers: ['Holes about 4 mm deep and 3–4 mm apart, so the bone bridges stay (AANA Knee ch. 16).', 'Fat droplets from a hole show the depth is right (AANA Knee ch. 16).', 'Small lesions: 60–80% good or excellent with microfracture or plug transfer (DeLee ch. 97).'],
  key: [
    ['Memory aid "ALM": Alignment, Ligaments, Meniscus. Correct all three, and the patella, before or with the cartilage procedure.', 'DeLee ch. 97: an overloaded joint destroys any repair. A missing meniscus can raise contact stress by up to 300%.'],
    ['Size, age and place decide the choice. Over 4 cm² does worse with marrow stimulation.', 'DeLee ch. 97, from the Knutsen trial (microfracture against ACI) and Basad trial (ACI better over 4 cm²).'],
    ['Marrow stimulation makes a fibrocartilage patch, not true hyaline cartilage.', 'AANA Knee ch. 16 and DeLee ch. 97.']
  ],
  glance: [
    cards('Fix first (ALM + P)', ['Ruler', 'Alignment', 'Osteotomy to neutral if the limb is malaligned', 'op'], ['Link', 'Ligaments', 'A lax knee overloads the repair', 'op'], ['Disc', 'Meniscus', 'Missing meniscus: higher contact stress', 'warn'], ['Search', 'Patella', 'Treat maltracking, or the PF repair fails', 'info']),
    sequence('Choosing a procedure', 'Grade III–IV, symptoms, after 3–6 months of non-operative care', 'Fix ALM and tracking', 'Measure size and check containment', 'Small and young: marrow stimulation', 'Large, failed or bone loss: restoration page'),
    dodont(['Debride to stable, vertical shoulders', 'Remove the calcified layer, keep the bone plate'], ['Drill through the bone plate', 'Load the knee early'])
  ],
  mistakes: [
    ['Treating only the cartilage', 'An overloaded knee (varus, lax ligaments, no meniscus) wears out the repair.', 'Check ALM and the patella first, and treat them with the cartilage.'],
    ['Microfracture on a large or uncontained defect', 'Over 4 cm² did worse in the cited trials, and the clot cannot stay in an uncontained lesion.', 'Measure the defect and choose a restoration procedure when it is large.'],
    ['Weight bearing too early', 'The marrow clot needs protection, and early loading can displace it.', 'Touch-down weight bearing for 2 weeks (femoral), motion from day 1, no impact for 4 months.']
  ],
  from: 'Bert TM, Bert JM, AANA Knee ch. 14; Kellum E, Lin D, Mithoefer K, ch. 16; Prejbeanu R, Vermesan D, Atlas ch. 7; DeLee & Drez ch. 97.',
  refs: ['aana-knee-ch14', 'aana-knee-ch16', 'atlas-knee-ch7', 'delee-4e-ch97'],
  verify: [
    'Size cut-offs differ: marrow stimulation up to 4 cm² (ch. 16); OATS plugs 10–25 mm across (ch. 17); the cell and allograft chapters accept larger lesions. DeLee ch. 97 uses an algorithm by site and size. We show each book’s number, not one rule.',
    'Outerbridge II / III size limit is 1.5 cm in one book and about 1.3 cm in the Outerbridge tool in this app. Both are shown on the MRI page.',
    'AANA Knee ch. 14 says there is no conclusive evidence that arthroscopy delays arthritis; the trials cited have mixed results. We give indications only, not a promise of benefit.',
    'No chapter we opened proves one marrow stimulation tool (awl, nanofracture needle, microdrill) is better than another. Table 16-1 is a guide: the chapter says to individualise.',
    'Bone overgrowth after microfracture is reported at 25–49% (ch. 16). We did not find a source for how it changes results.'
  ],
  parts: [
    { id: 'when', title: 'When to operate, what to fix first', blocks: [
      quickFig('scopy-cart-a7_4', 'Outerbridge grade III lesion of the medial femoral condyle, with the meniscus partly removed (a, b).', AT7('7.4', '151')),
      facts(
        ['Most cartilage lesions found at arthroscopy cause no symptoms. High-grade lesions are seen in about 5–11% of knees under 40 years and in up to 60% of older knees. The medial femoral condyle (up to 32%) and the patella are the commonest sites.', 'DeLee ch. 97.'],
        ['Start with 3–6 months of non-operative care. Operate on full-thickness (grade 3–4) lesions that stay symptomatic.', 'DeLee ch. 97.'],
        ['Correct what overloads the lesion: malalignment (osteotomy toward neutral, not more than 2° over), ligament laxity, missing meniscus and patellar maltracking.', 'DeLee ch. 97.'],
        ['Poor candidates: smokers, BMI over 35, inflammatory arthritis, more than 50% joint-space narrowing, uncorrected medical problems.', 'DeLee ch. 97.'],
        ['The lesion is graded on the scope. Use the Outerbridge tool and the MRI page for the grades. Here are the same grades on the monitor.', 'Atlas ch. 7.']
      ),
      link('/classifications/outerbridge', 'Outerbridge grade', 'In Tools, with the arthroscopic pictures'),
      link('/topic/scopy-mri-cartilage-guide', 'Cartilage on MRI')
    ], more: [
      warn('Patellofemoral lesions do worse with every technique. Check tracking and the tibial tubercle–trochlear groove distance first (over 20 mm in instability, normal under 15 mm, DeLee ch. 97).')
    ] },
    { id: 'grades', title: 'The grades on the monitor', blocks: [
      fig('scopy-cart-a7_1', 'Outerbridge I: softening of the cartilage. Medial femoral condyle (a), medial tibial plateau (b), trochlear groove (c), patella (d).', AT7('7.1', '150')),
      fig('scopy-cart-a7_2', 'Outerbridge II lesions seen on the scope (a, b).', AT7('7.2', '150')),
      fig('scopy-cart-a7_3', 'A normal medial compartment (a) and an Outerbridge II lesion of the medial femoral condyle (b), typical of a chronic ACL-deficient knee.', AT7('7.3', '150')),
      fig('scopy-cart-a7_5', 'Outerbridge IV: mirrored lesions on both surfaces (a). An articular loose body lies in the lateral recess (b).', AT7('7.5', '151')),
      fig('scopy-cart-a7_11', 'A chronic cartilage lesion with a clear border against the normal cartilage (a, b).', AT7('7.11', '156')),
      pearl('Probe every defect. The probe tells you the depth, the edge and whether the cartilage is soft or stable.')
    ] },
    { id: 'chondro', title: 'Chondroplasty and the arthritic knee', blocks: [
      facts(
        ['Aim: reduce mechanical irritation. Remove loose flaps and loose bodies, trim unstable edges, and contour grade III lesions to a stable rim.', 'AANA Knee ch. 14.'],
        ['Good candidates: mild to moderate arthritis with a symptomatic meniscus tear, impinging osteophytes, loose bodies, or clear joint-line pain with catching or locking, and near-normal alignment.', 'AANA Knee ch. 14.'],
        ['Severe arthritis does not seem to benefit.', 'AANA Knee ch. 14.'],
        ['The authors found no conclusive evidence that arthroscopy delays arthritis. Complication rate quoted: 0.8–1.8%.', 'AANA Knee ch. 14.'],
        ['In the patellofemoral joint the chapter’s pearl is to use a small-radius shaver, not radiofrequency.', 'AANA Knee ch. 19.']
      ),
      table('Debridement: do and do not', ['Do', 'Do not'], [
        ['Remove loose flaps and bodies', 'Microfracture exposed, hard bone in an arthritic knee'],
        ['Trim a partial meniscus tear to a stable rim', 'Promise that it will delay arthritis'],
        ['Contour grade III edges', 'Operate on severe arthritis for pain alone']
      ], 'Source: AANA Knee ch. 14.')
    ] },
    { id: 'micro', title: 'Microfracture and marrow stimulation', blocks: [
      fig('scopy-cart-a7_13', 'Microfracture in an OCD lesion of the medial femoral condyle: the cartilage is detached with a clear border (a, b), microfractures are seen in c, e and f, a ruler sizes the lesion (d), and blood comes out of the holes (g, h).', AT7('7.13', '157')),
      how(
        ['Look at the whole joint first', 'Find other problems before the cartilage.'],
        ['Debride and measure', 'Remove loose cartilage back to stable, healthy walls, then measure the defect.'],
        ['Remove the calcified layer', 'Use a curette. Avoid bleeding from the bone at this stage, and keep the bone plate.'],
        ['Make the holes', 'Awl (30–90°), nanofracture needle (1 mm) or microdrill (1.5 mm), at right angles, from the edge inward in a spiral.'],
        ['Check depth', 'Fat droplets and bleeding from each hole. Then lower the pump pressure and watch the marrow come up.'],
        ['Close', 'Tight portals, no drain.']
      ),
      facts(
        ['Hole depth about 4 mm and 3–4 mm apart. Keep bone bridges so the plate stays strong.', 'AANA Knee ch. 16.'],
        ['Indications: grade III–IV defect, active patient too young for a replacement, one lesion up to 4 cm², age under 45, symptoms under 12 months.', 'AANA Knee ch. 16.'],
        ['Contraindications: widespread wear, uncontained lesion, malalignment over 5° (condyle), patellar maltracking, ligament laxity over 10 mm, tumour, infection, inflammatory arthritis.', 'AANA Knee ch. 16.'],
        ['Arguable: symptoms over 12 months, BMI over 30, meniscal loss, defect over 4 cm², age over 60.', 'AANA Knee ch. 16.'],
        ['Bone overgrowth in the lesion occurs in 25–49%. Too aggressive removal of the calcified layer raises it.', 'AANA Knee ch. 16.'],
        ['Fibrocartilage fills the defect. Microfracture is good in under-35s and in small lesions. Larger defects (over 4 cm²) did worse than ACI in the cited trial.', 'DeLee ch. 97.']
      ),
      link('/topic/scopy-cartilage-restore-guide', 'Larger defects: plug transfer, allograft, cell implant')
    ], more: [
      fig('scopy-cart-k16_7', 'Marrow stimulation with a scaffold: the defect before treatment (A), after microdrilling (B), filled with marrow content (C), after the scaffold is placed (D) and sealed with fibrin glue (E).', A16('16-7', '225')),
      quickFig('scopy-cart-k19_4', 'Preparing the bed: the margins of the defect are cut sharply to stable edges and the calcified cartilage layer under the defect is removed. This patellar defect is seen through an open lateral parapatellar approach; the same step is done with a curette on the arthroscopic screen. A calcified layer left behind blocks the marrow clot from bonding to bone (our reasoning).', A19('19-4', '264')),
      facts(
        ['Scaffold augmented marrow stimulation uses the same indications and lesion preparation as marrow stimulation. A membrane or paste is added over the marrow clot. Techniques named in the chapter differ in how the scaffold is secured.', 'AANA Knee ch. 16.'],
        ['The chapter says no technique (awl, nanofracture, microdrill) has proven clinical superiority.', 'AANA Knee ch. 16.']
      )
    ] },
    { id: 'after', title: 'After marrow stimulation', blocks: [
      table('Rehabilitation guide', ['Step', 'Femoral defect', 'Patella or trochlea'], [
        ['Weight', 'Touch-down for 2 weeks, then add 25% a week', 'As tolerated for 8 weeks in a brace locked at 0–20°'],
        ['Motion machine', '6–8 hours a day for 6 weeks', '6–8 hours a day for 6 weeks, 0–45°'],
        ['Closed-chain exercise', 'Cycling without resistance at 2 weeks', 'From 2–4 weeks'],
        ['Impact (jogging)', 'From 4 months', 'From 6–7 months'],
        ['Cutting and jumping', 'At 5–6 months', 'Not listed separately'],
        ['High-impact sport', 'Gradual, at 6–8 months', 'At 8–12 months']
      ], 'Source: AANA Knee ch. 16, Table 16-1. The chapter says to individualise.'),
      facts(
        ['Complications to avoid: an unstable edge that is not removed, breaking the bone plate (too many holes close together, or skiving with the awl), holes too shallow, early weight bearing, and removing too much calcified layer.', 'AANA Knee ch. 16.']
      )
    ] }
  ]
});

/* ------------------------------------------------------------------ K32 */
export const scopyCartilageRestore = pack({
  id: 'scopy-cartilage-restore-guide', title: 'Cartilage Restoration: Plugs, Allograft, Cell Implant', place: 'scopyKneeCartilage', updated: '2026-12-23',
  summary: 'Plug transfer (OATS), fresh osteochondral allograft, autologous chondrocyte implantation (ACI and matrix-induced ACI): who, how, size limits and rehab',
  aliases: ['OATS', 'osteochondral autograft', 'mosaicplasty', 'AOT', 'osteochondral allograft', 'OCA', 'fresh allograft', 'shell graft', 'dowel technique', 'ACI', 'MACI', 'autologous chondrocyte implantation', 'matrix induced', 'cartilage transplant', 'cell implant', 'periosteal patch', 'press fit plug', 'sulcus terminalis', 'trochlear flare', 'patellofemoral chondral defect', 'kissing lesion'],
  badges: ['AANA Knee ch. 17, 18, 19, 20', 'Atlas ch. 7', 'DeLee & Drez ch. 97'],
  basis: 'AANA Knee ch. 17 (Michels, Sgaglione), ch. 18 (Sechriest, Merkow, Cole, Bugbee), ch. 19 (Mascarenhas, Nho, Farr), ch. 20 (Zaslav) · Atlas ch. 7 · DeLee & Drez ch. 97',
  tagline: 'Bigger, deeper or failed lesions need a restoration: plugs for small, a fresh allograft for large or bony defects, and a cell implant as the second step. All need a stable, aligned knee.',
  stats: [
    ['10–25 mm', 'Defect width for plug transfer (OATS)', 'info', 'AANA Knee ch. 17: 15–250 mm², age under 50, stable knee.'],
    ['6–10 mm deep', 'Large, deep lesions for fresh allograft', 'info', 'AANA Knee ch. 18: lesions over 2 up to 10 cm² and 6–10 mm deep.'],
    ['Age 15–55', 'Cell implant (ACI) approved use, after a failed first procedure', 'warn', 'AANA Knee ch. 20: FDA-approved second-line use on the femoral condyle and trochlea.']
  ],
  look: [
    ['Size, depth and place of the lesion, from MRI and the scope. Check alignment, ligaments, meniscus.', 'AANA Knee ch. 17, 18, 20: all need stability, alignment and meniscal function.'],
    ['Look at the whole knee, not only the lesion: kissing lesions are a relative contraindication.', 'AANA Knee ch. 20 and 18: bipolar lesions are controversial.']
  ],
  act: [
    ['Plug transfer: small (10–25 mm), young, femoral lesion with a stable knee.', 'AANA Knee ch. 17.'],
    ['Allograft: large or bony defect, OCD with an unsalvageable fragment, avascular necrosis, failed earlier repair.', 'AANA Knee ch. 18.'],
    ['Cell implant: second step after failed marrow stimulation or plug transfer.', 'AANA Knee ch. 20.']
  ],
  flags: [
    ['Uncorrected malalignment, instability or meniscal loss.', 'AANA Knee ch. 18 and 20: these cause failure of the graft.'],
    ['Diffuse arthritis, inflammatory arthritis, BMI over 30 (allograft).', 'AANA Knee ch. 18.'],
    ['Stiffness and patch problems in the first 4–6 months after cell implant.', 'AANA Knee ch. 20.']
  ],
  numbers: ['Harvest depth 13–15 mm (AANA Knee ch. 17).', 'About 5% donor site problems after plug transfer (DeLee ch. 97).', 'Cell implant: 15–20 lb weight bearing for 6–8 weeks (AANA Knee ch. 20).'],
  key: [
    ['One size does not fit all. Each of the three has its own strength: plug = small, allograft = bone and large, cell = a large cartilage-only defect.', 'AANA Knee ch. 17, 18, 20.'],
    ['Fix alignment, ligaments and meniscus first or at the same time.', 'AANA Knee ch. 18 and 20: they are conditions for success.'],
    ['Patellofemoral lesions: correct maltracking first. They are the commonest site, and they do worse.', 'AANA Knee ch. 19; DeLee ch. 97.']
  ],
  glance: [
    cards('Three restoration options', ['Anchor', 'Plug transfer (OATS)', 'Own bone and cartilage plugs, small lesions', 'op'], ['Layers', 'Fresh allograft', 'Donor bone and cartilage, large or bony defects', 'info'], ['Droplet', 'Cell implant (ACI)', 'Own cells grown, then placed under a patch or matrix', 'warn']),
    sequence('Choosing', 'Measure the lesion and check ALM', 'Small, young: plugs. Large or bone loss: allograft', 'Failed marrow stimulation, large cartilage-only: cell implant', 'Protect the repair: staged weight bearing')
  ],
  mistakes: [
    ['Choosing by habit and not by size and bone', 'Each technique fits its own size and depth. A deep bony defect will not be filled with cells alone.', 'Measure width, depth and bone loss, then choose.'],
    ['Placing a plug at an angle', 'Chapter 17 stresses harvesting and placing at right angles to the surface so the plug sits flush.', 'Use perpendicular instruments and a satellite portal, and set the plug level with the surface.'],
    ['Skipping the knee around the lesion', 'Lax ligaments, malalignment or a missing meniscus overload the graft.', 'Treat them with the restoration procedure, as the chapters advise.']
  ],
  from: 'Michels R, Sgaglione NA, AANA Knee ch. 17; Sechriest VF II et al, ch. 18; Mascarenhas R, Nho SJ, Farr J, ch. 19; Zaslav KR, ch. 20; Prejbeanu R, Vermesan D, Atlas ch. 7; DeLee & Drez ch. 97.',
  refs: ['aana-knee-ch17', 'aana-knee-ch18', 'aana-knee-ch19', 'aana-knee-ch20', 'atlas-knee-ch7', 'delee-4e-ch97'],
  verify: [
    'Size limits differ: plug transfer 10–25 mm (ch. 17; plug size 3–5 mm in mosaicplasty), Atlas ch. 7 uses one plug per 2 cm², and says cell implant is for defects up to 10 cm² and 8 mm deep. The patellofemoral chapter says plugs under 3 cm² and allograft or cell therapy over 3 cm². We show each.',
    'Results differ by study. DeLee ch. 97 quotes figures from the literature: allograft about 70% success, 93% for plug transfer against 52% for microfracture in athletes, ACI over 80% in young patients, and in another trial microfracture 83% against plug transfer 63% at 4 years. These are different studies and groups, so they should not be compared with each other.',
    'In the one randomised trial in AANA ch. 17 (Gudas, 60 young athletes), plug transfer was better than microfracture at 3–10 years.',
    'Rehabilitation timing (weight bearing, return to sport) is from each chapter and differs by procedure and by author. It should not be applied without the surgeon’s plan.',
    'Cell implant: the chapter says about 11,000 implants a year worldwide, and the FDA-approved use is second-line. Use in the patella and kissing lesions is off-label or controversial (ch. 20 and DeLee ch. 97).'
  ],
  parts: [
    { id: 'oats', title: 'Plug transfer (OATS)', blocks: [
      quickFig('scopy-cart-k17_3', 'The recipient site on the monitor: the defect is sized with a calibrated ruler before choosing the plug.', A17('17-3', '235')),
      facts(
        ['Aim: replace the defect with cylindrical plugs of bone and cartilage from a low-load area, filling it with real hyaline cartilage.', 'AANA Knee ch. 17.'],
        ['Indications: grade III–IV focal defect 10–25 mm across (15–250 mm²), age under 50, stable knee, no major arthritis or malalignment. Under 10 mm or over 400 mm² is arguable.', 'AANA Knee ch. 17.'],
        ['Harvest sites: far medial and lateral edge of the trochlear flare (superior to the sulcus terminalis), and the intercondylar notch edge. Plug diameter 4–10 mm, depth 13–15 mm.', 'AANA Knee ch. 17.'],
        ['Technique: measure the defect on the scope, harvest at right angles, make a socket 1 mm smaller than the plug for a press fit, then tap in level with the surface. Large plugs go in at the centre first. Keep 2 mm between harvest tunnels.', 'AANA Knee ch. 17.'],
        ['Gudas trial (60 young athletes): plug transfer beat microfracture at 3–10 years. Harvest site pain is about 5%.', 'AANA Knee ch. 17; DeLee ch. 97.'],
        ['Problems: death of cells at plug edges, a cleft between plugs, cysts, a harvest site fracture.', 'AANA Knee ch. 17.']
      ),
      fig('scopy-cart-k17_4', 'The three harvest sites. The preferred site is the upper edge of the trochlear flare.', A17('17-4', '236'))
    ], more: [
      table('After plug transfer', ['Step', 'Plan'], [
        ['Weight', 'None for 1–3 weeks, full by 6 weeks'],
        ['Motion', 'Early, as set by the surgeon'],
        ['Sport', '3–6 months']
      ], 'Source: AANA Knee ch. 17.')
    ] },
    { id: 'oca', title: 'Fresh osteochondral allograft', blocks: [
      fig('scopy-cart-k18_2', 'Typical instruments for preparing and placing a plug-type allograft.', A18('18-2', '247')),
      facts(
        ['Indications: OCD with an unsalvageable fragment, avascular necrosis, failed earlier cartilage repair, and malunion. Larger or deeper defects (over 2 up to 10 cm², 6–10 mm deep) are suitable.', 'AANA Knee ch. 18.'],
        ['Bipolar lesions are relatively contraindicated. Treat uncorrected malalignment, meniscal insufficiency and instability with the graft.', 'AANA Knee ch. 18.'],
        ['Check donor, side and size. Limit the socket depth to 5–8 mm. Pulse-lavage the graft. Add a bioabsorbable screw if the graft is unstable.', 'AANA Knee ch. 18.'],
        ['Two ways: a press-fit plug (dowel) or a shell graft. Use the press-fit if possible.', 'AANA Knee ch. 18.'],
        ['Rehab: toe-touch for 6 weeks for femoral and tibial grafts. Patellofemoral grafts: weight bearing as tolerated in extension with flexion limited to 30–45°.', 'AANA Knee ch. 18.']
      )
    ], more: [
      warn('A fresh allograft needs donor availability and tissue-bank logistics. The chapter says to confirm side and size before the operation. We did not find a rate of infection or disease transmission in the chapters opened.')
    ] },
    { id: 'aci', title: 'Cell implant (ACI, MACI)', blocks: [
      fig('scopy-cart-k20_1', 'A large medial femoral condyle grade III lesion with well-contained borders and no significant bony defect.', A20('20-1', '273')),
      facts(
        ['Two operations: first a biopsy of healthy cartilage (300–400 mg), then the cells are grown (3–4 weeks), then the implant.', 'AANA Knee ch. 20.'],
        ['FDA-approved use is second-line after failed marrow stimulation, debridement or plug transfer, in the femoral condyles. Age 15–55. Stable, aligned knee with working menisci.', 'AANA Knee ch. 20.'],
        ['Defects up to 10 cm² and 8 mm deep (Atlas ch. 7). Larger lesions were better treated with ACI than microfracture in one trial (DeLee ch. 97).', 'Atlas ch. 7; DeLee ch. 97.'],
        ['Steps: debride to stable shoulders without bleeding into the bed, sew a patch to the edge, test it is watertight with saline, then inject the cells and seal with fibrin glue.', 'AANA Knee ch. 20.'],
        ['Complications in the first 4–6 months: patch overgrowth, partial detachment, adhesions.', 'AANA Knee ch. 20.']
      ),
      fig('scopy-cart-k20_2', 'Cells are placed under the patch with a syringe, after the patch is sewn and sealed with fibrin glue.', A20('20-2', '274'))
    ], more: [
      table('After cell implant', ['Step', 'Plan'], [
        ['Brace and motion', 'Brace, and a motion machine early'],
        ['Weight', '15–20 lb for 6–8 weeks (accelerated from 10–12 weeks)'],
        ['Return', 'Patella and trochlea: impact up to 12 months, full recovery up to 18 months']
      ], 'Source: AANA Knee ch. 20 and 19.')
    ] },
    { id: 'pf', title: 'Patellofemoral lesions', blocks: [
      facts(
        ['The patellofemoral joint is the commonest place for cartilage defects. Many are found by chance. Diagnosis is by exclusion.', 'AANA Knee ch. 19.'],
        ['Indications: failed non-operative care, pain attributed to the lesion, grade III–IV, and tracking corrected first.', 'AANA Knee ch. 19.'],
        ['Under 3 cm²: plug transfer. Over 3 cm²: allograft or cell therapy.', 'AANA Knee ch. 19.'],
        ['Rehab: weight bearing in extension for 4–6 weeks; motion machine 0–30° and then more. After microfracture about 6 months to return. Cell implant up to 12 months for impact and 18 for maximum recovery.', 'AANA Knee ch. 19.'],
        ['A tibial tubercle–trochlear groove distance over 20 mm in instability needs a tracking fix first. Normal is under 15 mm.', 'DeLee ch. 97.']
      ),
      link('/topic/scopy-cartilage-choose-guide', 'Marrow stimulation and what to fix first')
    ] },
{ id: 'aana-steps', title: 'The operation, step by step (AANA)', refs: ['aana-knee-book'], blocks: [
      p('Chapter 16. Steps from AANA Knee ch. 16 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      p('Step 1'),
      how([ 'The cartilage defect is identified, and existing cartilage flaps are debrided back to a stable and healthy peripheral margin using an arthroscopic shaver or ring curette (Figure 16-1).', 'The size of the articular lesion is measured with a calibrated probe and recorded. If debridement reveals that the lesion is not contained by an intact cartilage margin, microfracture or MASS techniques' ]),
      p('Step 2'),
      how([ 'A curette is used to carefully remove the calcified cartilage layer from the base of the lesion (Figure 16-2).', 'The calcified cartilage layer is a thin layer between the deep zone of the cartilage and subchondral bone and can increase in thickness with age. Removal of the calcified cartilage has been shown to improve bonding of the repair tissue to the subchondral bone after microfracture. 20 The calcified cartilage can be difficult to differentiate visually but can be distinguished more easily from the hard underlying subchondral bone plate by tactile feedback. Use of a curette provides better manual feedback than use of an arthroscopic shaver and avoids excessive debridement with thinning of the subchondral bone. Excessive removal of the subchondral bone may stimulate subchondral bone overgrowth and should be avoided. This phenomenon is observed in 25% to 49% of patients after microfracture and leads to relative thinning of the overlying repair cartilage layer with resultant biologic and biomechanical implications for the repair tissue quality.' ]),
      p('Step 3'),
      how([ 'Following appropriate removal of the calcified cartilage layer, subchondral bone penetrations are created using commercially available microfracture awls, nanofracture needles (1-mm diameter), or microdrills (1.5-mm diameter).', 'The shape of the instruments is designed for controlleddepth penetration of the instrument tip. Penetration of the subchondral bone is performed with the instrument tip perpendicular to the subchondral bone plate. Perpendicular alignment ensures appropriate depth of penetration into the subchondral bone marrow and avoids skiving of the microfracture awl tip during impact with the mallet. Skiving of the microfracture awls can create large longitudinal disruptions of the subchondral bone plate and may affect its biomechanical integrity. Skiving can also be avoided by gently toeing in the tip of the instrument. The risk for skiving is reduced significantly with the nanofracture and microdrilling techniques.' ],[ 'Microfracture awls are available with tip angulations of 30, 45, 60, and 90 degrees and facilitate access to cartilage lesions in all areas of the knee joint.', 'For femoral condyle or trochlear lesions, the 30- or 45-degree awls readily provide perpendicular alignment of the instrumentation (Figure 16-3). Knee motion can also help to optimize instrument positioning. The 90-degree awl is frequently used for patellar defects. Perpendicular penetration of the 90-degree awl through the patellar subchondral bone plate is facilitated by impacting the grip of the instrument rather than its end. This technique in combination with manual stabilization and counterpressure on the patella will help to prevent skiving of the instrument (Figure 16-4). Nanofracture guides (Arthrosurface) are available at a 15-degree angle, and microdrills (Powerpick) are available with 30- and 45-degree tip angles allowing for depth of penetration from 4 to 6 mm. Nanofracture and microdrilling allow for technically easier penetration of the subchondral bone plate.' ],[ 'Subchondral bone penetrations are created on the periphery of the defect first and are then continued toward the center of the lesion using a systematic spiral pattern (Figure 16-5).', 'This systematic approach provides homogeneous distribution of the holes throughout the entire cartilage defect and maximizes adherence of the mesenchymal clot at the base (Figure 16-6). Threeto 4-mm-wide bone bridges are carefully maintained between the individual holes to preserve subchondral bone plate integrity and function. Release of fatty droplets from the subchondral bone holes indicates adequate depth of the penetration. Once the entire defect has been treated, any bony debris on the rim of the holes is removed by curettage or arthroscopic shaver. Adequate release of blood and marrow fat droplets from the holes can also be confirmed by eliminating arthroscopic pump pressure. Once adequate access to the subchondral bone marrow has been ensured, the arthroscope is removed from the joint. No drains are used to avoid removal of the pluripotent mesenchymal clot from the cartilage defect by suction or direct abrasion by the drain' ]),
      how([ 'MASS techniques have the same indications and contraindications as microfracture-alone techniques.', 'Lesion preparation is identical as for microfracture techniques; care should be taken to remove the calcified cartilage without disrupting the subchondral bone and create stable vertical walls of the lesion. Each technique has nuances to the procedure, but each mainly includes lesion preparation, microfracture/nanofracture, product mixture, and product delivery.' ],[ 'Following lesion preparation and microfracture, the AMIC technique (Geistlich) uses a slightly undersized porcine collagen membrane (type I or III) that is formed by a template (aluminum).', 'The membrane is placed into the lesion and secured with a fibrin clot created from the patient’s own blood after undergoing centrifuging or with commercially available fibrin glue.21' ],[ 'The BioCartilage technique provides a 1-step, off-the-shelf, MASS technology that can be used with microfracture, nanofracture, or microdrilling (Powerpick).', 'Following preparation of the defect, the patient’s blood is drawn and prepared into autologous conditioned plasma by defined centrifugation. The autologous conditioned plasma is then mixed with a micronized extracellular allograft cartilage matrix containing type II collagen and proteoglycans to form a thick but fluid paste that is then injected into the cartilage defect, filling the defect up to 1 mm below the level of the surrounding native articular cartilage. Fibrin glue is then applied over the implanted BioCartilage paste to seal the lesion flush with the surrounding cartilage and is allowed to cure for 5 to 10 minutes.22 The technique is traditionally done with mini-arthrotomy but can also be performed arthroscopically (Figure 16-7).' ],[ 'The BST-CarGel technique is also designed to promote hyaline cartilage regeneration in conjunction with bone marrow stimulation technique for the repair of articular cartilage.', 'BST-CarGel uses an off-the-shelf, minimally invasive, 1-step procedure. BST-CarGel uses a scaffold augmentation with chitosan, a natural glucosamine polysaccharide derived from the exoskeleton of crustaceans with proven biocompatibility, biodegradability, and natural adhesiveness. Following the marrow stimulation of the cartilage defect, BST-CarGel is mixed with whole blood drawn from the patient, and the liquid gel is then applied into the defect, filling it flush with the surrounding cartilage. Depending on the lesion location, patient positioning should be designed to allow for gravity to optimize lesion fill with the gel. The mixture is allowed to set in the lesion for approximately 15 minutes.23 Specific Steps 1. Perform a complete arthroscopic joint survey to identify associated pathology and assess joint cartilage status. 2. Debride the chondral defect to stable and healthy surrounding cartilage margins and determine the final defect size. 3. Gently but thoroughly remove the calcified cartilage layer, avoiding bleeding from the subchondral bone. 4. Start subchondral bone penetrations in the periphery of the defect with perpendicular access of the instrument tip to the defect base. 5. Systematically penetrate the subchondral bone plate using a spiral pattern, leaving 3 to 4 mm between individual subchondral bone holes. 6. Ensure appropriate depth of the penetration to the subchondral bone marrow by visualization of fat droplets or bleeding from the individual subchondral bone holes. 7. Close the portal incisions tightly and avoid drain placement.' ],[ 'A B' ],[ 'C D' ]),
      p('Autogenous Osteochondral Transplantation. Steps from AANA Knee ch. 17 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      p('Assessment of the Recipient Lesion Site'),
      how([ 'Arthroscopic assessment of the defect site is performed along with arthroscopic diagnostic evaluation for concomitant pathology.', 'The recipient site width, length, and depth are measured and templated (Figure 17-3). Sizing cylinder tubes facilitate calculation of how many grafts are needed and what size required to resurface the defect. Templating of the defect is best performed and planned by centering the apex sentinel graft plug and then layering out the perimeter. Arthroscopic visualization of the site from multiple portals along with insertion vector analysis using 18-gauge spinal needles is required to best assess the optimal angle of perpendicular graft insertion.' ]),
      p('Harvest Site Choices'),
      how([ 'There are 3 accepted harvest sites for osteochondral graft selection.', 'These are the far medial and lateral superior surfaces of the trochlear flare superior to the sulcus terminalis (of lateral femoral condyle) and the intercondylar notch, particularly in the area where a notchplasty would be performed during anterior cruciate ligament reconstruction surgery (Figure 17-4). These areas of the knee joint are subject to lower contact pressures during knee joint loading, thereby representing the potentially safest harvest sites. Most authors recommend harvesting grafts from the medial and lateral condyles to maintain a perpendicular articular surface for implantation to avoid incongruency at the implantation site. The donor sites typically heal with fibrocartilage.14-16 Harvest Technique' ],[ 'Debridement of the fat pad is helpful and necessary for appropriate visualization.', 'Standard medial and lateral peripatellar tendon portals are made. It is important to position the portals close to and adjacent to the patellar tendon.' ],[ 'Once the area of harvest has been selected, it is useful to create a satellite portal such that the donor harvester device can be applied perpendicular to the chondral surface (Figure 17-5).', 'These portals should be vertically oriented and extensile. Extending the portal sites for harvesting can facilitate harvesting an osteochondral graft with a perpendicular cartilage surface (Figure 17-6). An extended portal incision may require closure to maintain fluid pressure in the knee for the remaining steps of the procedure. If necessary, a transpatellar tendon portal can be used for harvesting trochlear cartilage. The standard graft plug diameter used is typically 4 to 10 mm.17 The donor site harvester is placed against the surface of the cartilage and is gently impacted with a mallet to a depth of 13 to 15 mm.13 Once the donor harvester is inserted to the appropriate depth, rotation is performed to cut and disengage the graft from the subchondral bone. Special care must be taken to avoid levering and/or toggling of the harvester devices as this will decrease the stability of the press-fit.18' ],[ 'The same portal can be used for adjacent harvesting if acceptable perpendicularity is achieved.', 'Separation of each harvest site by 2 mm of bone is important, as is care taken to address the underlying curvature of the harvest site to avoid convergence of the graft harvest site base, which' ]),
      p('Lesion/Recipient Site Preparation'),
      how([ 'The lesion recipient site must be prepared such that it will accept a graft/plug and create a congruous surface with the surrounding cartilage.', 'The lesion should be curetted of fibrous tissue to define the true pathologic extent of the defect. The surrounding perimeter of the defect should be prepared, creating perpendicular walls. Commercially available systems have a recipient site harvester used to cut the recipient site to the bone in order to seat the osteochondral autografts. Of note, the harvesting device is 1 mm larger in diameter compared to the recipient cite trephine. For example, the 8-mm donor harvester trephine outer diameter is 9 mm, whereas the recipient site harvester trephine is exactly 8 mm in diameter to perfectly accept the graft and create a pressfit flush perpendicular surface. The underlying bone socket cut should be several millimeters less than the graft plug length. When a 15-mm plug is obtained, the lesion recipient site should be cut to a depth of 13 mm.' ]),
      p('Graft Insertion'),
      how([ 'Graft position is critical to the success of plug implantation.', 'The cartilaginous surface of the graft must be flush with the surrounding native cartilage. A height mismatch can cause early failure of the graft. Countersunk grafts lead to cartilage thickening, fibrous overgrowth, or even cartilage necrosis. Proud grafts also lead to failure via surface shear and toggling, which can result in graft fissuring and underlying clefting. Combination of small and large graft plugs can lead' ]),
      p('Osteochondral Allograft Transplantation. Steps from AANA Knee ch. 18 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      p('Management of Concomitant Pathology'),
      how([ 'For cartilage defects of the knee, if malalignment is present, realignment osteotomy is required to decrease the load on the graft.', 'In general, opening wedge high tibial osteotomy is used to correct varus malalignment, and opening wedge lateral distal femoral osteotomy is used to correct valgus deformity.13 For the patellofemoral joint, optimization of patellofemoral biomechanics may result in better outcomes, although this has not been proven in the context of osteochondral allografting. Therefore, in the setting of a patellofemoral lesion, tibial tubercle anteriorization or anteromedialization may be performed to transfer load and/or correct maltracking.14 Management of ligament and meniscal deficiency is critical to normalization of compartment contact stresses and shear forces. Ligament reconstruction and/or meniscal allograft transplantation may be performed concomitantly with osteochondral transplantation to optimize graft survival and improve clinical outcome.15 Surgical Exposure' ],[ 'A standard midline incision is made.', 'Depending on lesion location, a medial or lateral arthrotomy may be used. Once the joint capsule has been incised and the retractors have been placed, the knee is brought into the degree of flexion that presents the lesion into the arthrotomy site. In some cases, when the lesion is posterior, detachment and reflection of the meniscus may aid exposure. Angled retractors are placed medially and laterally to expose the condyle. A carefully placed retractor into the notch is useful to aid in patellar retraction (Figure 18-4). Extension of the deep incision proximally and distally aids in patellar mobilization.' ]),
      p('Lesion Inspection and Preparation'),
      how([ 'The articular lesion is inspected to define the margins.', 'Surrounding damaged cartilage and bone is debrided to facilitate accurate sizing of the lesion. The lesion is assessed to determine the allograft shape that will best match the defect. The 2 techniques for OCA preparation include the press-fit circular plug technique and the shell graft technique. Whenever possible, the press-fit technique is preferred based on the relative ease in achieving a precise graft fit and the low likelihood for need of supplemental internal fixation. If the lesion is not amenable to a press-fit OCA, a shell graft may be used.' ]),
      p('Dowel or Plug Technique (Video)'),
      how([ 'The size of the OCA is estimated using the commercially available cannulated, cylindrical sizing guides.', 'Each guide is positioned to encompass the defect and thereby determine the optimal plug diameter. The guide must sit flush with the surrounding normal cartilage to properly restore the geometry of the articular surface. If the lesion is between 2 sizes, begin with the smaller size. Once a size has been determined, ensure that the available graft can accommodate the harvesting of this size graft as anatomic differences can occur that may change the surgical plan (ie, the surgeon may choose to place two 20-mm grafts rather than one 30-mm graft if the allograft condyle' ],[ 'The corresponding anatomic location of the recipient site is identified on the donor allograft.', 'The allograft is then secured to the allograft workstation platform or held with clamps and positioned such that the appropriate diameter bushing may be positioned perpendicular to the articular surface, matching the orientation used to create the recipient site. The cylindrical sizing tube is used to confirm that the selected angle will match the contour of the defect, and the 12 o’clock position is marked with a surgical marker. The appropriate size-coring reamer is passed through the bushing and advanced through the entire depth. Once harvested from the donor condyle, the graft is removed as a long cylindrical plug. An oscillating saw can be used to release the graft from the donor condyle. The depths for the 4 quadrants of the recipient site are transferred to the graft, and the allograft plug thickness is customized using a microsagittal saw to trim excess bone to the thickness matching the recipient site. Just before insertion, it is beneficial to bevel the edges of the osseous portion with a small rongeur or rasp to facilitate the initial press-fit into the recipient socket. The donor graft should be irrigated copiously with a pulsatile lavage to remove blood and marrow cells to decrease the risk of a host immune response.16 The donor graft is positioned by' ]),
      p('Shell Technique'),
      how([ 'For uncontained or asymmetric lesions or for lesions in locations that are difficult to access on the femur, a free-hand technique is required to match donor tissue to the recipient defect.', 'A skin marker is used to outline the shape of the defect, and a 15-blade scalpel is used to incise the remaining cartilage, which is then removed using sharp curettes. A high-speed burr is then used to remove the underlying pathologic bone to expose healthy bleeding bone. Creation of a simple recipient site geometry (ie, rectangle or trapezoid) simplifies subsequent freehand sizing of the OCA. After the recipient site is prepared, the donor graft is roughly fashioned with a microsagittal saw. It is best to make the initial cuts slightly wider than measured to oversize the donor graft. A series of trial fittings and repeated measurement guide sculpting of the donor tissue to achieve a precise fit.' ],[ 'For the patella, although smaller lesions may be successfully managed with press-fit circular grafts, larger lesions are managed with a technique similar to that used in total knee arthroplasty.', 'Patellar thickness is measured with calipers and resection of the articular surface is performed, maintaining at least 12 mm of residual bone. The donor graft is then resected in a similar fashion. The allograft is then lavaged and seated in the appropriate position. The graft is then secured with interfragmentary screw fixation from the anterior surface of the patella into the subchondral bone beneath the median ridge of the graft. Afterward, an assessment of patellar tracking will determine the need for any additional soft tissue or bony realignment procedures.' ],[ 'Large post-traumatic tibial plateau lesions are managed with a technique similar to that used in unicompartmental knee arthroplasty.', 'Under f luoroscopic guidance, en bloc resection of the meniscotibial unit with an “L-cut” is performed. Two freehand cuts are made to resect a minimal amount of subchondral bone. K-wires or arthroplasty jigs may be used to assist the surgeon with these cuts. Measurements of the length and width of the resected surface and the joint space gap allow estimation of the required allograft dimensions. Next, the donor graft is secured in the graft holder, and the desired dimensions are marked. Ideally, tibial plateau grafts are 8 to 12 mm thick, which is typical for restoring plateau height after fracture malunion. A reciprocating saw is used to make the vertical cut, and an oscillating saw is used to make the horizontal cut referencing off the marks placed on the graft margins. Once sculpted to the optimal size and shape, the graft is lavaged and carefully inserted in the anatomic position adjacent to the femoral condyle. The knee is taken through a ROM, and the graft is inspected visually and under f luoroscopy to assess graft position and restoration of the joint line and tibial slope. Revisions are made as necessary to optimize graft fit and position as well as overall joint alignment and mechanics. The graft is then fixed with 2 interfragmentary screws placed from the submeniscal articular margin at the midcoronal and anterior positions. After fixation of the bone, the meniscus is repaired in the standard fashion.' ]),
      p('Novel Techniques in Articular Cartilage Restoration. Steps from AANA Knee ch. 21 (Courtesy: AANA Advanced Arthroscopic Surgical Techniques, The Knee, Ryu and Angelo eds, SLACK 2015).'),
      p('Diagnostic Arthroscopy'),
      how([ 'The procedure should begin with standard diagnostic arthroscopy (inferolateral viewing portal and inferomedial working portal with optional outflow).' ],[ 'Evaluate the entire knee and the lesion to determine the lack of unexpected contraindications or concomitant pathology, even in the setting of a relatively recent index arthroscopy indicating a patient for DeNovo NT.' ]),
      p('Arthrotomy'),
      how([ 'The authors prefer performing an arthrotomy to access the cartilage defect. The location of the incision depends on the location of the defect, with a lateral arthrotomy preferred for a patellofemoral or lateral femoral condyle defect and a medial vastus-sparing approach for other defects.' ]),
      p('Defect Preparation'),
      how([ 'Similar to any cartilage procedure, the defect should be debrided to stable healthy walls that are vertical in nature.' ],[ 'The bed of the defect should be free of any diseased tissue, and care should be taken to attempt removal of the calcified cartilage layer without gaining access to the subchondral bone elements.' ],[ 'Measure the defect to ensure the size is as expected (Figure 21-1).' ]),
      p('DeNovo NT Application Directly Into the Defect'),
      how([ 'Although there are several methods to apply DeNovo NT, the authors’ preferred method is preparing the implant directly into the defect.' ],[ 'To begin, the remaining media from the DeNovo NT package should be aspirated (Figure 21-2).' ],[ 'The minced cartilage can then be placed directly into the defect site, which is immediately covered with fibrin glue.' ],[ 'Care should be taken to avoid the fibrin being proud to the bordering healthy chondral surface to avoid displacement.' ],[ 'After the fibrin has set, gently range the knee to ensure construct stability.' ]),
      p('Extra-Articular DeNovo NT Preparation and Placement'),
      how([ 'Alternatively, the DeNovo NT implant can be prepared on the back table.' ],[ 'A piece of sterile foil can be pressed into the defect to form a negative mold (Figure 21-3).' ],[ 'This is then filled with the DeNovo NT and fibrin glue (Figure 21-4).' ],[ 'As this sets, place fibrin glue in the base of the defect and press in digitally to decrease bleeding from the defect bed (Figure 21-5).' ],[ 'Finally, set the pre-prepared DeNovo implant into the defect bed and ensure stability with knee range of motion (ROM) (Figure 21-6).' ])
    ] }
  ]
});
