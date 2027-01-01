import { INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, quickFig, rec, remember, sequence, table, warn } from './kit';

export const bloodManagement = pack({
  id: 'blood-management-guide', title: 'Blood: Lose Less, Give Less', place: 'perioperative', updated: '2026-12-23',
  summary: 'Treat anaemia before, use tranexamic acid during, and transfuse by the patient and not by habit after',
  aliases: ['tranexamic acid', 'TXA', 'blood loss', 'blood transfusion', 'transfusion trigger', 'haemoglobin after TKR', 'anaemia before surgery', 'iron', 'IV iron', 'cell saver', 'drain', 'tourniquet', 'blood conservation', 'patient blood management', 'PBM', 'bleeding after TKR', 'hidden blood loss'],
  badges: ['AAHKS/AAOS TXA guideline', 'AABB 2023', 'ERAS Society 2020'],
  basis: 'Tranexamic acid guideline of AAHKS, ASRA, AAOS, Hip and Knee Society (2018) · AABB transfusion guideline (JAMA 2023) · ERAS Society 2020 · Insall & Scott 6th ed. ch. 87 · Campbell ch. 3 and 7',
  tagline: 'The best unit of blood is the one that never left the patient.',
  stats: [
    ['1 g', 'Usual IV dose of tranexamic acid', 'ok', 'Or 10 to 20 mg per kg. The guideline found that more does not save more blood.'],
    ['Before the cut', 'Best time to give it', 'op', 'It protects a clot. So it must be there when the clot forms.'],
    ['3 to 4', 'patients treated to save one transfusion', 'info', 'Very few drugs are that good. To cause one clot, 983 high-risk patients would have to be treated.'],
    ['Hb 8 g/dL', 'Think of transfusion after joint surgery', 'warn', 'AABB 2023. In other stable patients 7. The number starts the thinking. The patient decides.']
  ],
  look: [['Hb at the first visit, not the evening before.', 'Correcting anaemia takes weeks: iron needs 4 to 6 weeks to lift Hb. The night before, the only choice left is transfusion.'], ['Drugs that thin the blood.', 'Aspirin, clopidogrel, warfarin and the newer thinners each have their own stopping time. Miss one and the surgery bleeds more. Our reasoning.'], ['Pale, dizzy, fast pulse? Or only a low number?', 'The pulse and the symptoms show how well the body copes. The number alone does not. This is why the guideline treats the patient and not the figure.']],
  act: [
    ['Tranexamic acid to every patient without a clear reason against it.', 'By vein, by mouth or into the joint: all three work about equally well.'],
    ['One unit, then look again.', 'Two units by habit double the risk and rarely the benefit.']
  ],
  flags: [
    ['Falling pressure with a dry dressing: the blood is inside.', 'Thigh and pelvis can hide litres. Feel the thigh and think of a vessel.'],
    ['Fresh clot in leg or lung, history of fits, bad kidneys: talk before you give tranexamic acid.', 'It leaves through the kidney. High levels can cause fits.']
  ],
  numbers: [['By mouth: 2 g about 2 hours before.', 'The tablet takes time to be absorbed, so the level peaks when the incision is made. Our reasoning from how oral drugs work.'], ['Into the joint: 1.5 to 3 g in the trials.', 'Put into the wound, it acts where the bleeding is and little enters the blood. That is why it is tried in patients with clot risk.']],
  key: [
    ['Tranexamic acid does not make clots. It keeps clots from being dissolved.', 'So it stops the ooze, and does not start a thrombosis by itself.'],
    ['Transfusion raises infection risk.', 'Donor blood calms the immune system of the patient. The PJI book lists it as a risk you can avoid.'],
    ['Low Hb before surgery is the best predictor of a transfusion.', 'Nobody falls from 14 to 7. From 10 it is a short way.'],
    ['Real loss is bigger than what you see.', 'Blood in the tissue and in the joint does not reach the bottle.']
  ],
  glance: [
    cards('Three pillars', ['Pill', 'Before', 'Build up blood', 'info'], ['Droplet', 'During', 'Lose less', 'op'], ['Heart', 'After', 'Tolerate a lower Hb', 'ok']),
    sequence('The path', 'Hb 4 to 6 weeks before', 'Find the reason', 'Iron', 'TXA before the cut', 'Gentle surgery, warm patient', 'Hb next day', 'Treat the patient'),
    dodont(['Warm the patient', 'Close in layers, press for 5 minutes'], ['Drain by habit', 'Transfuse a number'])
  ],
  mistakes: [
    ['Hb of 9.5 accepted for a planned THR', 'Transfusion, slower recovery, higher infection risk. All avoidable.', 'Postpone, find the reason, treat. It is not an emergency.'],
    ['Tranexamic acid refused because of an old stent', 'The patient loses blood, needs a transfusion and strains the same heart.', 'The guideline does not find more clots, but the proof is thin. Decide together with the cardiologist and anaesthetist.'],
    ['Giving it at the end of the operation only', 'The clots are gone already.', 'First dose before incision.']
  ],
  from: 'Fillingham 2018; Carson 2023 (AABB); Wainwright 2020; Insall & Scott ch. 87 (pp. 1072–1077); Parvizi PJI book ch. 3, pp. 42 and 46.',
  refs: ['aahks-txa-2018', 'aabb-2023', 'wainwright-2020-eras', 'insall-6e-ch87', 'parvizi-pji-2014', 'insall-6e-ch85', 'nice-ng157'],
  verify: [
    'The tranexamic acid guideline is from 2018. “High risk” was judged there through the ASA class, because the trials had left out patients with earlier clots, stroke or stent.',
    'Doses: 1 g IV, or 10 to 20 mg/kg (Insall & Scott). Oral 2 g comes from the guideline authors. Check kidney function, product label and local protocol. NICE limits the total to 3 g.',
    'Four doses, as Insall & Scott suggest, are not supported by the guideline: more doses did not save more blood.',
    'AABB 2023: strong advice for 7 g/dL in stable adults. For orthopaedic surgery and heart disease 8 g/dL is a “may choose”, as in the trials.',
    'Times for iron (“4 to 6 weeks”) are a practical window, not a guideline limit.'
  ],
  parts: [
    { id: 'before', title: 'Before: fill the tank', refs: ['wainwright-2020-eras', 'parvizi-pji-2014'], blocks: [
      p('A car with a half empty tank stops on the same road that a full car finishes. Hb is the tank.'),
      ifthen('Hb is low in the clinic', [
        ['Small pale red cells, low ferritin', 'Iron. By vein if time is short or tablets fail', 'Small pale cells with empty stores mean the body lacks iron to make haemoglobin. Tablets are slow and upset the stomach, so by vein works within the weeks you have.'],
        ['Man, or woman after menopause, low iron', 'Ask where the blood goes. Stomach and bowel', 'These patients have no monthly loss, so iron lack means a hidden bleed. A bowel cancer can present this way, so treating with iron alone hides it.'],
        ['Normal iron, long illness', 'Kidney, inflammation. Physician', 'Chronic disease lowers Hb by blocking iron use and erythropoietin, so iron does not fix it. The cause needs a physician.'],
        ['Low B12 or folate', 'Replace it', 'Red cells cannot divide without them. Replacing them treats the cause, and it is cheap and quick.']
      ], 'General teaching. ERAS 2020 asks to find, examine and correct anaemia.'),
      rec('ERAS Society 2020', 'Anaemia should be actively identified, investigated and corrected before surgery.', 'wainwright-2020-eras', 'Strong'),
      link('/tools/allowable-blood-loss', 'Allowable blood loss'), link('/topic/preop-evaluation-guide', 'Which blood thinner to stop')
    ] },
    { id: 'txa', title: 'Tranexamic acid', refs: ['aahks-txa-2018', 'insall-6e-ch87'], blocks: [
      p('A clot is a net of fibrin. Plasmin is the scissors that cuts the net. Tranexamic acid sits on the handle of the scissors. The net stays closed until the vessel has healed.'),
      quickFig('insall-87-2', 'Left: plasminogen sits on fibrin and is turned into scissors. Right: tranexamic acid blocks the seat, and the clot stays.', INSALL('87.2', '1073')),
      table('Three ways to give it', ['Way', 'Dose in the sources', 'Good for'], [
        ['Vein', '1 g, or 10 to 20 mg/kg, before the cut', 'Most patients'],
        ['Mouth', '2 g, about 2 h before', 'Cheap, easy'],
        ['Joint', '1.5 to 3 g at the end', 'When you do not want it in the blood']
      ], 'AAHKS/ASRA/AAOS guideline 2018; Insall & Scott ch. 87.'),
      rec('AAHKS/ASRA/AAOS 2018', 'By vein, mouth or joint, tranexamic acid lowers blood loss and transfusion in first hip and knee replacement. No way is clearly better.', 'aahks-txa-2018', 'Strong'),
      rec('AAHKS/ASRA/AAOS 2018', 'Give the IV dose before the incision.', 'aahks-txa-2018', 'Moderate'),
      rec('AAHKS/ASRA/AAOS 2018', 'No higher risk of clots in patients without an earlier clot.', 'aahks-txa-2018', 'Strong'),
      facts(['One large series: transfusion after joint replacement 11% with, and 41% without tranexamic acid.', 'Mayo Clinic, patients in general. In high-risk patients 17% against 48%, without a significant rise in clots.'])
    ] },
    { id: 'during', title: 'In theatre', refs: ['insall-6e-ch85', 'campbell-2021-ch7', 'aahks-txa-2018'], blocks: [
      otTips('Our own collection from Campbell ch. 3 and 7, Insall & Scott ch. 85 and 87, and Scott ch. 2.',
        ['Know your bleeders and look for them.', 'Knee: lateral geniculate vessels, back of the knee. Hip: obturator branch at the transverse ligament, perforator below the gluteus maximus.'],
        ['Warm patient, warm fluids.', 'Cold blood does not clot well.'],
        ['Plug the hole of the femoral rod with bone.', 'The marrow is an open tap.'],
        ['Hold pressure for 5 minutes when the wound oozes.', 'Scott does this before every dressing. It costs 5 minutes and saves a wet dressing.'],
        ['Bend the knee for the first hours.', 'The guideline for physiotherapists: 30 to 90 degrees at rest in the first week may lower blood loss and swelling.']),
      fig('insall-87-5', '14 studies in knee replacement. Each square is one study. Left of the middle line means: tranexamic acid was better. Almost all are on the left.', INSALL('87.5', '1076', 'From Gandhi et al., BMC Res Notes 2013.')),
      fig('insall-85-2', 'A tourniquet squeezes everything below it: skin, muscle, nerve. Shortest time, lowest pressure that works.', INSALL('85.2', '1064')),
      facts(
        ['Tourniquet: a dry field now, the same loss later.', 'Blood that did not flow during surgery flows into the knee after the cuff is open.'],
        ['Drain: no routine.', 'It takes away the pressure that would close small vessels.']
      ),
      link('/topic/tkr-cementing-closure-guide', 'Tourniquet, drain and closure'), link('/topic/hypotensive-anaesthesia-guide', 'Low pressure anaesthesia')
    ] },
    { id: 'after', title: 'After: treat the patient', refs: ['aabb-2023'], blocks: [
      p('Same Hb of 7.8, two patients. One walks and jokes. One has chest pain. Only one needs blood.'),
      rec('AABB 2023', 'Stable adults in hospital: transfuse only below 7 g/dL. For orthopaedic surgery or heart disease you may use 8.', 'aabb-2023', 'Strong'),
      ifthen('Hb the next morning', [
        ['Above 8, feels well', 'Eat, walk, iron', 'AABB 2023: in stable patients a restrictive trigger gives the same outcome as a liberal one, and avoids the risks of donor blood.'],
        ['Around 8, dizzy or fast pulse', 'Fluid first. Then think of one unit', 'Dizziness after surgery is often low volume and not low red cells. Fluid may cure it, and a unit of blood would not.'],
        ['Below 8 with heart disease or chest pain', 'One unit, then examine and measure again', 'A diseased heart cannot make up for low oxygen carriage by pumping harder. One unit, then re-checking, gives only as much as is needed.'],
        ['Falls again after a transfusion', 'It is still bleeding. Look for it', 'Thigh, pelvis, stomach.']
      ], 'Our own reading of AABB 2023.'),
      how(
        ['Check', 'Pulse, pressure, urine, dressing, thigh size', 'Fast pulse, low pressure and low urine are the early signs of shock. A big thigh means blood is hiding inside it.'],
        ['Ask', 'Which thinner, which dose, when', 'The drug decides the reversal and the timing. Warfarin, aspirin and the newer thinners are handled differently.'],
        ['Decide', 'Observe, one unit, or theatre', 'Bleeding that a unit cannot keep up with needs the source stopped, not more blood.'],
        ['Write', 'Why you gave it, not only how much', 'The reason lets the next doctor judge whether to continue, and lets the unit audit its own use of blood.']
      ),
      warn('Growing tight thigh, falling Hb and a weak foot after a THR: haematoma on the nerve. This is a case for theatre, not for the third unit.'),
      remember(['BUILD UP, KEEP IN, TOLERATE', 'Before, during, after.'])
    ] }
  ]
});
