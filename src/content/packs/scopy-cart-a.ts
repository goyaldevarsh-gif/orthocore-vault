import { AANA_KNEE_FIG, ATLAS_KNEE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, link, pack, pearl, quickFig, sequence, table, warn } from './kit';

const A16 = (f: string, pg: string) => AANA_KNEE_FIG(16, 'Kellum E, Lin D, Mithoefer K', f, pg);
const A17 = (f: string, pg: string) => AANA_KNEE_FIG(17, 'Michels R, Sgaglione NA', f, pg);
const A18 = (f: string, pg: string) => AANA_KNEE_FIG(18, 'Sechriest VF II, Merkow DB, Cole BJ, Bugbee W', f, pg);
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
    ] }
  ]
});
