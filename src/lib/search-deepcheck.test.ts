import { describe, expect, it } from 'vitest';
import { search } from './search';

/**
 * Daily deep check (docs/DEEP_CHECK_LOG.md, point 10): named tests, scores, angles, short forms and Hinglish
 * for each checked topic must reach the right topic or part within the first results. Add new rows every day.
 */
const CASES: [string, RegExp][] = [
  // Day 1: Arthroplasty, knee topics 1 to 15
  ['warren and marshall layers', /Knee Anatomy|Medial, Posteromedial/],
  ['humphry wrisberg', /Knee Anatomy|Cruciate Ligaments/],
  ['screw home mechanism', /Knee Biomechanics/],
  ['paradoxical motion', /Knee Biomechanics/],
  ['bulge test', /Knee Examination/],
  ['rosenberg view', /Knee X-ray/],
  ['caton deschamps', /Patellar height|Knee X-ray/],
  ['kellgren lawrence', /Kellgren–Lawrence/],
  ['HbA1c before TKR', /Pre-OT Evaluation|When to Operate/],
  ['smoking before knee replacement', /When to Operate and When to Wait/],
  ['ghutna badalna kab', /When to Operate and When to Wait/],
  ['steroid injection interval', /Knee OA Without Surgery/],
  ['cane which hand', /Knee OA Without Surgery/],
  ['fujisawa point', /Alternatives to TKR/],
  ['quadriceps snip', /Surgical Approaches for TKA/],
  ['v-y turndown', /Surgical Approaches for TKA/],
  ['whiteside line', /Femoral Rotation and Tibial Position/],
  ['posterior condylar angle', /Femoral Rotation and Tibial Position/],
  ['akagi line', /Femoral Rotation and Tibial Position|Akagi/],
  ['lamina spreader', /Gap Balancing/],
  ['half knee replacement', /Unicompartmental/],
  ['UKR', /Unicompartmental|Alternatives/],
  ['partial knee', /Unicompartmental|Alternatives/],
  ['tourniquet release bleeding', /Tourniquet, Cement/],
  ['medial gastrocnemius flap', /Complications/],
  ['wet wound after TKR', /Complications/],
  ['radiolucent lines 2 mm', /X-ray After TKR/],
  ['RACER knee', /Robotic/],
  // Day 2: topics 21 to 35
  ['aseptic loosening knee', /Knee Implant Wear/],
  ['restricted kinematic', /Alignment/],
  ['joint line elevation', /Mid-Flexion/],
  ['medial UKA', /Unicompartmental/],
  ['bearing dislocation', /Unicompartmental/],
  ['Shenton line', /Shenton|Hip X-ray/],
  ['crossover sign', /Hip X-ray/],
  ['when to replace hip', /THR: When to Operate/],
  ['Lewinnek', /Cup position|The Cup/],
  ['Watson-Jones', /THR Approaches/],
  ['canal flare index', /Canal flare|Stem/],
  ['femoral offset', /Offset, Leg Length/],
  // Day 2 evening: topics 36 to 40
  ['jumping distance', /THR Stability/],
  ['cerebral palsy hip replacement', /THR Stability/],
  ['trunnionosis', /Bearings/],
  ['posterior pelvic tilt', /Hip and Spine/],
  ['small acetabulum THR', /Special Hips/],
  // Day 3: topics 41 to 55
  ['metallosis', /Hip Implants Fail|Hip Implant/],
  ['cartilage structure', /How a Joint Dies/],
  ['jumbo cup', /Cup With Little Bone Left/],
  ['abductor repair', /Lost Abductors/],
  ['HEALTH trial', /Neck of Femur Fracture/],
  ['Barrack cement grade', /Barrack|Read the X-ray After THR/],
  ['Hueter-Volkmann', /Hueter|Alignment and Deformity/],
  ['constrained condylar', /Implants: CR, PS|Constrained/],
  ['brooker', /Brooker|THR Complications/],
  // Day 3 evening: topics 56 to 60
  ['trunnionosis', /Tribology|Rub, Rust/],
  ['osteotomy around the knee', /Save the Joint|Alternatives to TKR|High tibial/],
  ['CT for knee replacement rotation', /MRI or a CT|Order an MRI/],
  ['smoking cessation arthroplasty', /Pre-OT Evaluation/],
  ['calibration ball', /Templating/],
  // Day 4 morning: topics 61 to 75
  ['consent for hip replacement risks', /Consent|Counsel/],
  ['spinal vs general anaesthesia arthroplasty', /ERAS|Anaesthesia/],
  ['cefazolin dose by weight', /Antibiotics and Infection Prevention/],
  ['CRISTAL', /Clots After TKR/],
  ['Vancouver classification', /Vancouver/],
  ['betadine wash', /OT Setup|Wash/],
  // Day 4 evening: topics 76 to 80
  ['ETO', /Revision THR|Extended trochanteric/],
  ['liner exchange', /Revision THR/],
  ['joint line restoration', /Revision TKR/],
  ['SAFE pathway', /Follow-up/],
  ['OSCE arthroplasty', /Cases: Think Like the Surgeon/],
  // Day 5 morning: topics 81 to 95
  ['camera white balance', /Arthroscopy Tower/],
  ['scope sterilisation', /Arthroscopy Tower/],
  ['bilateral TKR same day', /Both Joints/],
  ['JAK inhibitor surgery', /Antirheumatic|Rheumatoid/],
  ['TB knee arthroplasty', /Old Infection or TB/],
  ['compartment syndrome arthroscopy', /Fluid, Pumps/],
  // Catch-up: topics 96 to 115
  ['patellar apprehension', /Meniscus and Patella Examination/],
  ['J sign', /Meniscus and Patella Examination/],
  ['meniscus portal access', /Opening the Knee for Meniscus Work/],
  ['ACL surgery or not', /ACL Tear: Operate or Not/],
  ['ACL reconstruction timing', /ACL Tear: Operate or Not/],
  ['ramp lesion', /Ramp Lesions/],
  // Day 5 evening: topics 116 to 120
  ['BTB graft', /ACL Graft Choice and Harvest/],
  ['internal brace', /All-Inside ACL/],
  ['tunnel widening', /Revision ACL/],
  ['double bundle ACL', /Double-Bundle ACL/],
  // Day 6: topics 121 to 135
  ['Segond fracture', /Anterolateral Ligament/],
  ['lateral corner reconstruction', /Corner/],
  ['mosaicplasty', /Cartilage/],
  ['stiff knee after ACL', /Fibrosis|Stiff|Complications/],
  ['TT-TG', /Patell/],
  ['PCL posterior drawer', /PCL/],
  ['kneecap dislocation', /Patell/],
  ['outer corner knee', /Corner|Multiligament/],
  // Day 6 AM part 2: topics 136 to 150
  ['suprascapular nerve', /Shoulder|Cuff/],
  ['empty can test', /Cuff|Impingement/],
  ['GIRD', /Dyskinesis|Overhead|Thrower/],
  ['Stryker notch view', /X-ray/],
  ['when can I run after ACL', /Running|Return|ACL/],
  ['shoulder blade sticking out', /Dyskinesis|Winging|Scapul/],
  ['sleeper stretch', /Dyskinesis|Overhead/],
  ['Gagey', /Instability/],
  // Day 6 AM part 3: topics 151 to 165
  ['calcific tendinitis', /Calcific/],
  ['Hill-Sachs on track', /Bone Loss|Hill/],
  ['HAGL', /HAGL|Bankart|Instability/],
  ['superior capsular reconstruction', /Irreparable|Massive/],
  ['beach chair position', /Set-up|Positioning|Shoulder/],
  ['interval slide', /Mobilis|Stiff/],
  ['subscapularis tear', /Subscapularis/],
  ['remplissage', /Instability|Bankart/],
  // Day 6 AM part 4: topics 166 to 175
  ['remplissage', /Remplissage/],
  ['posterior shoulder instability', /Posterior|MDI/],
  ['SLAP repair or biceps tenodesis', /SLAP|Biceps/],
  ['frozen shoulder release', /Stiff/],
  ['Popeye sign', /Biceps/],
  ['Weaver-Dunn', /AC joint/],
  ['shoulder arthroscopy nerve injury', /Wrong|Complications/],
  ['pitcher return to throwing', /Thrower|Throwing/],
  // Day 6 PM part 1: topics 176 to 185
  ['lethal triad', /Shock/],
  ['pelvic binder', /Pelvic Binder/],
  ['compartment pressure delta P', /Compartment/],
  ['Gustilo', /Open Fracture/],
  ['Bier block', /Pain Relief|Blocks/],
  ['cold foot after knee dislocation', /Limb|Cold/],
  ['log roll', /Secondary/],
  ['haematoma block', /Pain Relief|Blocks|Reduction/],
  ['pie crusting', /Gap Balancing|Deformity/],
  ['recurvatum', /Instability|Alignment|Deformity|Stiff/],
  ['extensor lag', /Stiff Knee|Extensor|Patella/],
  ['front of the knee pain', /Patell|Knee/],
  ['spacer block', /Gap Balancing/],
  ['tensioner', /Gap Balancing/],
  ['trapezoidal flexion gap', /Gap Balancing/],
  ['ultracongruent', /TKR Implants/],
  ['bicruciate retaining', /TKR Implants/],
  ['ranawat valgus classification', /Ranawat valgus|Varus, Valgus and Flexion Contracture/],
  ['rule of one third', /Flexion contracture|Varus, Valgus and Flexion Contracture/],
  // Lay words still find the page that now uses the official term
  ['kneecap dislocation', /Patell/],
  ['knee cap', /Patell/],
  ['collar bone fracture', /Clavic/],
  ['shoulder blade fracture', /scapula/i],
  ['heel bone fracture', /Calcane/]
];

describe('deep-check search cases', () => {
  for (const [q, want] of CASES) {
    it(q, () => {
      const top = search(q).filter((h) => h.group !== 'Related').slice(0, 4).map((h) => `${h.title} ${h.sub ?? ''}`);
      expect(top.some((t) => want.test(t)), `${q} -> ${top.join(' | ')}`).toBe(true);
    });
  }
});
