import { KIM_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, sequence, table } from './kit';

const K26 = (f: string, pg: string) => KIM_FIG(26, 'Kim SJ, Shetty AA, Kim YS', f, pg);

/* ------------------------------------------------------------------ K44 */
export const scopyAcic = pack({
  id: 'scopy-acic-guide', title: 'One-Stage Collagen Gel Cartilage Repair (ACIC)', place: 'scopyKneeCartilage', updated: '2026-12-24',
  summary: 'Microdrilling plus a collagen and fibrin gel injected under gas through the arthroscope: who it suits, the steps, the gas and gel settings, and the rehab, with arthroscopic and operating-room images',
  aliases: ['ACIC', 'autologous collagen induced chondrogenesis', 'atelocollagen', 'collagen gel cartilage', 'Shetty Kim technique', 'enhanced microdrilling', 'one stage cartilage repair', 'CO2 insufflation arthroscopy', 'AMIC', 'single stage cartilage', 'fibrin glue cartilage'],
  badges: ['Kim, Knee Arthroscopy ch. 26', 'Kim, Knee Arthroscopy ch. 25'],
  basis: 'Kim (ed), Knee Arthroscopy: An Up-to-Date Guide (2021) ch. 26 (Kim, Shetty, Kim) and ch. 25 (Ra)',
  tagline: 'Drill the defect, dry it with gas, and fill it with a collagen and fibrin gel that sets in two to three minutes. One arthroscopic operation, with no second stage and no membrane to stitch.',
  stats: [
    ['< 8 cm²', 'Single defect, ideal limit (under 20 cm² for several)', 'op', 'Kim ch. 26, ideal indications.'],
    ['3.5 mm', 'Drill bit; holes over 6 mm deep, 3 mm apart', 'op', 'Kim ch. 26, surgical technique.'],
    ['2–3 min', 'Time for the injected mixture to set', 'info', 'Kim ch. 26.']
  ],
  look: [
    ['A painful cartilage defect (Outerbridge III–IV) that is focal, in a knee with under 5° of deformity and no instability.', 'Kim ch. 26, ideal indications.'],
    ['Small defects or several defects, where a single membrane or two stages suit badly.', 'Kim ch. 26 introduction.']
  ],
  act: [
    ['Debride to a stable shoulder of normal cartilage, then drill.', 'Kim ch. 26: a stable shoulder is advisable, but a repair layer can still form without one.'],
    ['Stop the saline, insufflate CO₂, suction and dry the defect.', 'Kim ch. 26: the gas pressure keeps the gel in the defect.'],
    ['Inject from the top of the lesion down and let it set before you move the knee.', 'Kim ch. 26: from the upper drill hole first, to stop overflow.']
  ],
  flags: [
    ['This is the inventors’ own technique, and the chapter gives no outcome numbers.', 'Kim ch. 26 gives no results table. See the checks below.'],
    ['Do not use it with inflammatory arthritis, active joint inflammation, or patellofemoral instability.', 'Kim ch. 26, exclusion criteria.'],
    ['The gas is not familiar to most orthopaedic surgeons. Use a tourniquet.', 'Kim ch. 26.']
  ],
  numbers: ['CO₂ most often set at 20 mmHg and 20 litres per minute (Kim ch. 26).', 'Mix 0.8 ml atelocollagen with 0.2 ml thrombin, then join to 1 ml fibrinogen by a Y-connector (Kim ch. 26).', 'Crutches until 3 months; a third of body weight for the first 6 weeks (Kim ch. 26).'],
  key: [
    ['It is a microfracture with a scaffold, done through the arthroscope in one stage.', 'Kim ch. 26.'],
    ['Atelocollagen is collagen with the end pieces (telopeptides) removed, which are the part that provokes an immune reaction.', 'Kim ch. 26.'],
    ['It reaches places a membrane cannot, such as the back of the condyle, and does not need the patella everted.', 'Kim ch. 26 introduction.']
  ],
  glance: [
    cards('Where it sits', ['Layers', 'Microfracture', 'Simple. Best small and young.', 'info'], ['Droplet', 'Collagen gel (ACIC)', 'One stage, through the scope', 'op'], ['Layers', 'Cell implant', 'Two operations, 6 weeks of culture', 'warn']),
    sequence('The operation', 'Scope and debride to a stable shoulder', 'Drill 3.5 mm holes, 3 mm apart', 'Stop the saline, insufflate CO₂, dry', 'Inject gel from the top down', 'Wait 2–3 min and contour', 'Move the knee to check'),
    dodont(['Dry the defect fully', 'Start the injection at the upper hole', 'Check the gel after flexing and extending'], ['Leave fluid in the joint', 'Move the knee before the gel sets', 'Use it in an inflamed joint'])
  ],
  mistakes: [
    ['Injecting into a wet defect', 'Joint fluid mixes with the gel and washes it out. The gas pressure is what holds it.', 'Switch off the saline, insufflate, suction, and dry with swabs before you inject.'],
    ['Starting the injection at the bottom', 'The gel flows downhill under the gas pressure and spills out of the defect.', 'Start at the upper drill hole and fill downward.'],
    ['Taking it as proven', 'The chapter is by the inventors and gives no results.', 'Say so to the patient, and compare with microfracture and cell implants on their own evidence.']
  ],
  from: 'Kim SJ, Shetty AA, Kim YS. Cartilage repair with collagen gel (ACIC). In: Kim JG, ed. Knee Arthroscopy: An Up-to-Date Guide. Springer; 2021: chapter 26. Ra HJ. Cartilage repair with autogenous cells: chapter 25.',
  refs: ['kim-2021-ch26', 'kim-2021-ch25'],
  verify: [
    'Single chapter written by the group that developed the method. It gives no outcome data, no re-operation rate and no trial. Its claim that results are “comparable to AMIC” is the authors’ statement and is not backed here.',
    'The chapter calls CO₂ insufflation safe on the grounds of animal tests and laparoscopy. We do not repeat that as proven for the knee.',
    'No AANA chapter we used describes this method (AANA Knee ch. 16 covers marrow stimulation). The AANA view on microfracture and cell implants is on the cartilage pages linked here.',
    'The follow-up paragraph says light exercise is possible for 6 months, while the rehab paragraph says light exercise after 1 year and hard exercise after 2 years. We quote the rehab paragraph.',
    'Fibrin sealant kits differ by maker. The chapter says to follow the maker’s instructions. We name no product.',
    'The statement that ACI is the standard treatment and that the first ACI report was in 1994 is from the chapter. Details of ACI are on the cartilage restoration page.'
  ],
  parts: [
    { id: 'what', title: 'What it is, and who it is for', blocks: [
      quickFig('scopy-kim26_4', 'The steps on the monitor: (a) the lesion; (b) debridement to a good shoulder; (c) drilling; (d) and (e) injecting the mixture from the upper hole; (f) second look at 2 years.', K26('4', '318')),
      p('ACIC stands for autologous collagen induced chondrogenesis. It adds a gel of atelocollagen and fibrin to a microdrilled defect, under gas, in one arthroscopic stage. The authors say it was made for small or multiple defects, and for places a membrane cannot reach, such as the posterior condyle and the patella (Kim ch. 26).'),
      table('Where it sits among the options in Kim ch. 25 and 26', ['Option', 'What the chapters say'], [
        ['Microfracture', 'Simple and effective in young patients with small lesions. Worse for large lesions and several lesions.'],
        ['Membrane over microfracture (AMIC)', 'Good short and medium results, also for large lesions. Needs a large incision. Cannot reach the back of the condyle. The patella needs full eversion.'],
        ['Cell implant (ACI, MACI)', 'Two operations: a biopsy, then implantation after about 6 weeks of culture. Suits patients under 55, defects 2–12 cm². Not for inflammatory arthritis or infection.'],
        ['ACIC', 'One arthroscopic stage. Suits defects under 8 cm² (single).']
      ], 'Source: Kim ch. 25 (Ra) and ch. 26 (Kim, Shetty, Kim).'),
      facts(
        ['Ideal: a symptomatic Outerbridge III–IV defect, single under 8 cm² or several under 20 cm², deformity under 5°, no clinical instability.', 'Kim ch. 26.'],
        ['A deformity may still be a good reason to operate if you also correct it with a tibial or femoral osteotomy.', 'Kim ch. 26.'],
        ['Not for generalised or inflammatory arthritis, active joint inflammation, patellofemoral instability, drug abuse or a patient who cannot follow rehab.', 'Kim ch. 26, exclusion criteria.']
      ),
      link('/topic/scopy-cartilage-choose-guide', 'Cartilage: choosing the procedure'),
      link('/topic/scopy-cartilage-restore-guide', 'Cell implants, plugs and allograft')
    ] },
    { id: 'steps', title: 'The operation, step by step', blocks: [
      fig('scopy-kim26_5', 'The operating-room set-up: the monitor under gas, the CO₂ inlet, and the atelocollagen and fibrin syringe at the portal.', K26('5', '318')),
      how(
        ['Prepare the gel.', 'Mix about 0.2 ml thrombin with 0.8 ml atelocollagen solution through a three-way tap. Join this syringe and a 1 ml fibrinogen syringe with a Y-connector. Fit an 18-gauge spinal needle to the end. Kits differ by maker.', 'Kim ch. 26.'],
        ['Look and debride.', 'Normal set-up with a tourniquet. Outflow cannula in the superolateral or superomedial portal. Debride with a curette and shaver to a stable shoulder of normal cartilage.', 'Kim ch. 26.'],
        ['Drill.', 'A drill bit of about 3.5 mm, holes deeper than 6 mm and 3 mm apart.', 'Kim ch. 26.'],
        ['Dry the defect.', 'Switch off the saline. Insufflate CO₂ through a superior portal, usually set at 20 mmHg and 20 litres per minute. Suction the fluid out and dry the defect with cotton buds or small gauze.', 'Kim ch. 26.'],
        ['Inject.', 'Start at the upper part of the lesion and the upper drill hole, to avoid overflow. If joint fluid clouds the view, aspirate.', 'Kim ch. 26.'],
        ['Let it set and shape it.', 'The mixture solidifies in 2–3 minutes. Contour it with a nerve freer. Flex and extend the knee to check it stays put. Close.', 'Kim ch. 26.']
      ),
      pearl('Dry the defect, start at the top, and do not move the knee until the gel has set (Kim 2021, ch. 26).')
    ] },
    { id: 'after', title: 'After the operation', blocks: [
      table('Follow-up in Kim ch. 26', ['Time', 'What to do'], [
        ['Day 1', 'Continuous passive motion. Tibiofemoral lesion: from 0–40°, build up the time by 20 minutes to 1–1.5 hours, 3–6 times a day.'],
        ['Walking', 'Crutches with a third of body weight for 6 weeks, then half, two-thirds and full at 1–2 week steps. No crutches by 3 months.'],
        ['Patellofemoral lesion', 'A brace to limit flexion. 0–40° for the first 2 weeks, then 20° more each week.'],
        ['2 weeks', 'Stitches out.'],
        ['6 weeks', 'Review. Decide on more weight. The chapter injects hyaluronic acid at this visit.'],
        ['3 months', 'Crutches stopped if walking is normal.'],
        ['1 year', 'MRI. Light exercise. Hard exercise after 2 years.']
      ], 'Source: Kim ch. 26, rehabilitation and follow-up.')
    ] },
    { id: 'which', title: 'Which one, and when', blocks: [
      ifthen('Which one, and when', [
        ['Small defect, one stage, back of the condyle, patella not everted', 'ACIC', 'Single under 8 cm² or several under 20 cm², deformity under 5°, no instability. Inventors’ chapter; no results given.'],
        ['Small lesion, young patient', 'Microfracture', 'Simple and effective; worse for large or several lesions.'],
        ['Large lesion, you accept a large incision', 'Membrane over microfracture (AMIC)', 'Good short and medium results; cannot reach the back of the condyle.'],
        ['Under 55, defect 2 to 12 cm², two operations acceptable', 'Cell implant (ACI, MACI)', 'Biopsy, about 6 weeks of culture, then implantation.'],
        ['Inflammatory arthritis, active inflammation, patellofemoral instability', 'None of the above yet', 'Exclusion for ACIC and cell implants.'],
        ['ACIC against the others', 'Not settled', 'The chapter gives no outcome numbers, so compare each on its own evidence.']
      ], 'Kim ch. 25 and 26.')
    ] }
  ]
});
