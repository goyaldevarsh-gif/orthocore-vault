import { HOPPENFELD_FIG as HOP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, table, warn } from './kit';

const H89 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapters 8 (The Hip) and 9 (The Femur).';

export const traumaApproachP = pack({
  id: 'trauma-approach-hip-femur-more-guide', title: 'Approaches: Direct Lateral Hip, Medial Hip and Further Femur Exposures', place: 'traumaApproachP', updated: '2026-12-25',
  summary: 'The hip and femur exposures not on the main page: the direct lateral (transgluteal) hip approach used for joint replacement, the medial (Ludloff) approach, the anteromedial approach to the distal two thirds of the femur, the posterior approach to the femur, the minimal-access distal femur approach, and the minimal-access retrograde nail entry. Position, incision, plane, dangers, with the book figures.',
  aliases: ['direct lateral approach hip', 'transgluteal approach', 'hardinge approach', 'hip replacement approach lateral', 'ludloff approach', 'medial approach hip', 'ddh open reduction medial approach', 'psoas tenotomy approach', 'obturator neurectomy approach', 'anteromedial approach femur', 'posterior approach femur', 'distal femur plating approach', 'minimal access distal femur', 'retrograde femoral nail entry', 'superior gluteal nerve injury', 'sciatic nerve exposure'],
  badges: ['Approach', 'Operative'],
  basis: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed., chapters 8 and 9 (single anatomical source)',
  tagline: 'Direct lateral for arthroplasty without an osteotomy, medial for the psoas and the inferior neck, and on the femur choose the face that avoids the damaged skin and the neurovascular bundles.',
  stats: [
    ['Direct lateral', 'Used for joint replacement without trochanteric osteotomy; preserves the bulk of the gluteus medius and allows early mobilisation; poor exposure for revision', 'info', 'Hoppenfeld ch. 8, lateral approach to the hip.'],
    ['Superior gluteal nerve', 'Runs between medius and minimus 3 to 5 cm above the trochanter: do not split medius more than 3 cm above it', 'warn', 'Hoppenfeld ch. 8.'],
    ['Medial', 'Open reduction of DDH, psoas, obturator neurectomy, biopsy of the inferior neck', 'info', 'Hoppenfeld ch. 8, medial approach.'],
    ['Posterior femur', 'Rare; for skin problems anteriorly and for the sciatic nerve; reaches the middle three fifths of the shaft', 'info', 'Hoppenfeld ch. 9.']
  ],
  look: [
    'Which problem: arthroplasty without osteotomy (lateral), flexed abducted DDH or inferior neck lesion (medial), distal femur fracture (anteromedial or minimal access), nail entry?',
    'Skin: is the lateral or anterior thigh damaged? The posterior approach to the femur is for that',
    'Neurovascular map: femoral vessels high on the anteromedial approach, sciatic nerve on the posterior one'
  ],
  act: [
    'Direct lateral: supine with trochanter at table edge, incision 5 cm above the tip down the shaft about 8 cm, split medius and vastus in line, anterior flap, T-shaped capsulotomy',
    'Medial hip: hip flexed abducted externally rotated, incision 3 cm below the pubic tubercle over adductor longus, gracilis-longus plane then brevis-magnus plane to the lesser trochanter',
    'Anteromedial femur: rectus femoris and vastus medialis interval, split vastus intermedius in line, take a cuff of quadriceps tendon with the vastus medialis'
  ],
  flags: [
    'Medial hip: protect the posterior division of the obturator nerve (adductor magnus hip extensor function) and the medial femoral circumflex artery near the psoas insertion',
    'Anteromedial femur: ligate the medial superior genicular artery',
    'Posterior femur: stay lateral to biceps proximally and medial distally, and identify the sciatic nerve'
  ],
  numbers: ['Direct lateral incision starts 5 cm above the trochanter, about 8 cm down the shaft', 'Posterior femur incision about 20 cm midline'],
  key: [
    ['Direct lateral: no true internervous plane; medius is split distal to the superior gluteal nerve supply, and vastus lateralis lateral to the femoral nerve supply.', 'Hoppenfeld ch. 8.'],
    ['Medial hip: superficial plane gracilis and adductor longus (both anterior division of obturator nerve, but safe because they are supplied above), deep plane adductor brevis and adductor magnus.', 'Hoppenfeld ch. 8.'],
    ['Distal femur minimal access: distal window is the lateral parapatellar approach to the knee, proximal window is part of the lateral femoral shaft approach.', 'Hoppenfeld ch. 9.']
  ],
  glance: [
    cards('Hip and femur, more exposures', ['Direct lateral hip', 'THR and hemiarthroplasty without osteotomy', 'Superior gluteal nerve, abductor repair', 'warn'], ['Medial hip', 'DDH reduction, psoas, inferior neck tumour, obturator neurectomy', 'Obturator nerve divisions, medial circumflex artery', 'warn'], ['Anteromedial femur', 'Distal two thirds femur and knee joint', 'Medial superior genicular artery, vastus medialis insertion', 'info']),
    cards('Femur', ['Posterior femur', 'Middle three fifths, sciatic nerve', 'Sciatic nerve, posterior cutaneous nerve of thigh', 'warn'], ['Distal femur minimal access', 'Intra-articular distal femur fracture with two windows', 'Lateral parapatellar window', 'info'], ['Retrograde nail', 'Entry at the intercondylar notch', 'PCL insertion, infrapatellar nerve branch', 'warn']),
    dodont(['Keep the abductor sleeve and repair it carefully', 'Take a cuff of quadriceps tendon with vastus medialis', 'Confirm the nail entry on C-arm'], ['Dissect proximal to 3 cm above the trochanter in the lateral approach', 'Retract the sciatic nerve forcefully', 'Strip vastus medialis off the quadriceps tendon'])
  ],
  mistakes: [
    ['Splitting gluteus medius too high', 'The superior gluteal nerve lies 3 to 5 cm above the trochanter; injury weakens abduction.', 'Stay within 3 cm above the trochanter and use a stay suture (Hoppenfeld ch. 8).'],
    ['Stripping vastus medialis off the quadriceps tendon', 'It is very difficult to reinsert, and extensor function and patellar stability suffer.', 'Take a small cuff of quadriceps tendon with the muscle and repair meticulously (Hoppenfeld ch. 9).'],
    ['Wrong entry point for the retrograde nail', 'The PCL insertion on the lateral aspect of the medial femoral condyle can be damaged by the nail or reamers.', 'Confirm the guide wire entry and direction on X-ray control (Hoppenfeld ch. 9).']
  ],
  from: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed. (2009), chapters 8 and 9, text and figures.',
  refs: ['hop4-ch8', 'hop4-ch9'],
  verify: [
    'ATLS is not among our sources.',
    'Single source: one anatomical atlas of approaches; no outcome or dislocation-rate comparison between approaches (see the arthroplasty pages for that).',
    'Not described here: the superior (Watson-Jones) combined approaches, minimally invasive anterior THR with its special table, and the pelvic and acetabular exposures (on their own page).',
    'Not cross-checked against Rockwood, AO or Campbell.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', refs: ['hop4-ch8', 'hop4-ch9'], blocks: [
      ifthen('Hip and femur', [
        ['Total hip or hemiarthroplasty, no osteotomy wanted, early mobilisation', 'Direct lateral (transgluteal) approach', 'Keeps most of medius intact; harder for revision.'],
        ['DDH reduction blocked by the psoas, inferior femoral neck tumour, obturator neurectomy with adductor release', 'Medial approach (Ludloff)', 'Good view of psoas tendon and lesser trochanter.'],
        ['Distal femur fracture with medial plating, femoral osteomyelitis, bone tumour biopsy, knee joint exposure', 'Anteromedial approach to the femur', 'Excellent view of the lower two thirds and the knee joint; femoral vessels intrude higher up.'],
        ['Skin damage in front of the thigh, infected nonunion, chronic osteomyelitis, sciatic nerve exploration', 'Posterior approach to the femur', 'Middle three fifths only.'],
        ['Intra-articular distal femur fracture with metaphyseal comminution', 'Minimal-access distal femur approach (two windows)', 'Distal lateral parapatellar window plus proximal shaft window.'],
        ['Femoral shaft fracture fixed retrograde', 'Minimal-access retrograde nail approach', '3 cm medial parapatellar incision to the intercondylar notch.']
      ], H89),
      table('Limits', ['Approach', 'Limit'], [
        ['Direct lateral hip', 'Cannot be extended proximally; difficult for revision; abductors must be repaired'],
        ['Medial hip', 'Not usually extended; narrow window around vessels'],
        ['Anteromedial femur', 'Upper third explored better by a lateral approach because of the femoral vessels and nerve'],
        ['Posterior femur', 'Cannot be extended usefully in either direction']
      ], H89),
      p('Single source: no disagreement to show. Choice of hip replacement approach and its dislocation, nerve and abductor trade-offs are on the THR approaches page.'),
      link('/topic/thr-approaches-guide', 'THR approaches'),
      link('/topic/trauma-approach-hip-femur-guide', 'Approaches: hip and femur (main page)'),
      link('/topic/trauma-hip-fracture-guide', 'Hip fractures'),
      link('/topic/trauma-femoral-shaft-guide', 'Femoral shaft fracture')
    ] },
    { id: 'lateral', title: 'Hip: direct lateral approach', refs: ['hop4-ch8'], blocks: [
      quickFig('tr-ap-hx-lat-neck', 'Anterior flap of gluteus medius, minimus and vastus lateralis lifted; capsule cut and the femoral neck osteotomised.', HOP('8-38', '435')),
      facts(
        ['Excellent exposure for joint replacement without trochanteric osteotomy; early mobilisation; not as wide as the anterolateral approach with osteotomy, so revision is hard.', 'Hoppenfeld ch. 8.'],
        ['Supine with the greater trochanter at the table edge so the buttock falls back.', 'Hoppenfeld ch. 8.'],
        ['Incision from 5 cm above the tip of the trochanter, longitudinal over the trochanter tip, along the femur for about 8 cm.', 'Hoppenfeld ch. 8.']
      ),
      fig('tr-ap-hx-lat-inc', 'Longitudinal incision over the greater trochanter.', HOP('8-33', '431')),
      fig('tr-ap-hx-lat-fascia', 'Fascia lata opened; gluteus medius and vastus lateralis exposed.', HOP('8-34', '432')),
      fig('tr-ap-hx-lat-split', 'Gluteus medius split in its fibres from the middle, no more than 3 cm above the trochanter, and vastus lateralis split.', HOP('8-35', '433')),
      fig('tr-ap-hx-lat-flap', 'Anterior flap: front part of medius with minimus and the anterior vastus lateralis.', HOP('8-36', '434')),
      fig('tr-ap-hx-lat-cap', 'Longitudinal T-shaped capsulotomy.', HOP('8-37', '434')),
      fig('tr-ap-hx-lat-acet', 'Head removed with a corkscrew; Hohmann retractors around the acetabular rim.', HOP('8-39', '436')),
      how(['Deep', 'Split medius in the direction of its fibres, develop the anterior flap along bone onto the neck, detach the gluteus minimus insertion, push a swab between capsule and muscle, open the capsule T-shaped, osteotomise the neck and extract the head.']),
      warn('Superior gluteal nerve: 3 to 5 cm above the upper border of the trochanter between medius and minimus. Place a stay suture to limit the split and avoid traction.')
    ] },
    { id: 'medial', title: 'Hip: medial approach (Ludloff)', refs: ['hop4-ch8'], blocks: [
      quickFig('tr-ap-hx-med-nerve', 'Anterior and posterior divisions of the obturator nerve between the adductors; the lesser trochanter at the bottom of the wound.', HOP('8-60', '458')),
      facts(
        ['Designed for flexed, abducted, externally rotated hips such as DDH: gives an excellent view of the psoas tendon; also biopsy and treatment of tumours of the inferior neck, and obturator neurectomy with adductor release.', 'Hoppenfeld ch. 8.'],
        ['Supine with the hip flexed, abducted and externally rotated, the sole of the foot along the opposite knee.', 'Hoppenfeld ch. 8.'],
        ['Longitudinal incision on the medial thigh starting 3 cm below the pubic tubercle over adductor longus; the length depends on the femur to expose.', 'Hoppenfeld ch. 8.']
      ),
      fig('tr-ap-hx-med-pos', 'Position of the patient.', HOP('8-57', '456')),
      fig('tr-ap-hx-med-inc', 'Incision over the adductor longus below the pubic tubercle; lesser trochanter.', HOP('8-58', '457')),
      fig('tr-ap-hx-med-plane', 'Plane between gracilis and adductor longus.', HOP('8-59', '457')),
      fig('tr-ap-hx-med-deep', 'Opening the plane with a finger.', HOP('8-60', '458')),
      fig('tr-ap-hx-med-lt', 'Muscles of the area: femoral vessels, psoas to the lesser trochanter, adductors.', HOP('8-62', '460')),
      how(['Deep', 'Continue between adductor brevis and magnus to the lesser trochanter; narrow retractors above and below it isolate the psoas tendon; protect the posterior division of the obturator nerve to keep adductor magnus hip extension.']),
      warn('The medial femoral circumflex artery lies close to the psoas insertion. The anterior division of the obturator nerve lies between adductor longus and brevis.')
    ] },
    { id: 'anteromedial', title: 'Femur: anteromedial approach', refs: ['hop4-ch9'], blocks: [
      quickFig('tr-ap-hx-am-bone', 'Vastus medialis and rectus femoris retracted; vastus intermedius split and the periosteum over the femur.', HOP('9-20', '476')),
      facts(
        ['Excellent view of the lower two thirds of the femur and the knee joint: ORIF of distal femur fractures needing medial plating, femoral osteomyelitis, tumour biopsy.', 'Hoppenfeld ch. 9.'],
        ['Supine; the leg draped free; incision 10 to 15 cm over the interval between rectus femoris and vastus medialis; carry along the medial edge of the patella if the knee must be opened.', 'Hoppenfeld ch. 9.'],
        ['No internervous plane (both supplied by the femoral nerve) but safe because both receive their nerves high.', 'Hoppenfeld ch. 9.']
      ),
      fig('tr-ap-hx-am-pos', 'Supine, limb draped free.', HOP('9-15', '473')),
      fig('tr-ap-hx-am-inc', 'Incision over the vastus medialis and rectus interval.', HOP('9-16', '474')),
      fig('tr-ap-hx-am-fascia', 'Fascia lata opened; the interval between vastus medialis and rectus femoris.', HOP('9-17', '474')),
      fig('tr-ap-hx-am-plane', 'Rectus femoris retracted laterally.', HOP('9-18', '475')),
      fig('tr-ap-hx-am-cap', 'Parapatellar capsule and quadriceps tendon cut with a cuff on vastus medialis; vastus intermedius split.', HOP('9-19', '475')),
      warn('The medial superior genicular artery crosses just above the knee: ligate or coagulate. Do not strip vastus medialis off the tendon: its lowest fibres stabilise the patella; repair meticulously to prevent lateral subluxation. Higher up the femoral vessels and nerve intrude: use a lateral approach for the upper third.')
    ] },
    { id: 'posterior-femur', title: 'Femur: posterior approach', refs: ['hop4-ch9'], blocks: [
      quickFig('tr-ap-hx-pf-bone', 'Sciatic nerve retracted medially and the femur exposed beside biceps and adductor magnus.', HOP('9-27', '480')),
      facts(
        ['For patients who cannot have an anterior approach because of local skin problems: infected nonunion, chronic osteomyelitis, tumour, sciatic nerve exploration; middle three fifths of the bone.', 'Hoppenfeld ch. 9.'],
        ['Prone on longitudinal pillows so the abdomen and chest move freely.', 'Hoppenfeld ch. 9.'],
        ['About 20 cm straight midline incision ending proximally at the lower border of the gluteal fold; the plane lies between the lateral intermuscular septum (vastus lateralis) and biceps femoris, lateral to biceps proximally and medial to it distally.', 'Hoppenfeld ch. 9.']
      ),
      fig('tr-ap-hx-pf-pos', 'Prone position.', HOP('9-21', '477')),
      fig('tr-ap-hx-pf-inc', 'Plane between biceps femoris and the iliotibial band over vastus lateralis.', HOP('9-22', '477')),
      fig('tr-ap-hx-pf-fascia', 'Incision with the posterior femoral cutaneous nerve beneath the fascia.', HOP('9-23', '478')),
      fig('tr-ap-hx-pf-biceps', 'Fascia incised in the groove between biceps and semitendinosus.', HOP('9-24', '478')),
      fig('tr-ap-hx-pf-septum', 'Biceps heads retracted; the periosteum over the linea aspera incised.', HOP('9-25', '479')),
      fig('tr-ap-hx-pf-linea', 'Distal part: medial to the biceps, adductor magnus and semitendinosus; the sciatic nerve identified.', HOP('9-29', '481')),
      warn('Sciatic nerve: protected in the proximal part by staying lateral to biceps; distally it must be identified and not retracted overzealously. Posterior femoral cutaneous nerve runs under the deep fascia: do not cut it. The approach cannot be extended usefully.')
    ] },
    { id: 'distal-femur', title: 'Distal femur minimal access and retrograde nail entry', refs: ['hop4-ch9'], blocks: [
      quickFig('tr-ap-hx-dm-shaft', 'Two windows: lateral parapatellar window to the articular surface and a proximal shaft window.', HOP('9-33', '484')),
      facts(
        ['For intra-articular distal femur fractures with complex metaphyseal injury; supine, bolster under the thigh, knee in about 30 degrees of flexion, high thigh tourniquet, radiolucent table.', 'Hoppenfeld ch. 9.'],
        ['6 to 8 cm lateral longitudinal incision over the anterior half of the lateral condyle from the joint line; a second incision over the shaft whose position depends on the implant, found with the image intensifier.', 'Hoppenfeld ch. 9.'],
        ['Distal window explores the plane between vastus lateralis (femoral) and biceps femoris (sciatic); the proximal window splits vastus lateralis without significant denervation.', 'Hoppenfeld ch. 9.']
      ),
      fig('tr-ap-hx-dm-pos', 'Knee over a bolster at about 30 degrees.', HOP('9-30', '482')),
      fig('tr-ap-hx-dm-inc', 'Two skin incisions: condylar and shaft.', HOP('9-31', '482')),
      fig('tr-ap-hx-dm-joint', 'Both windows opened on fascia over vastus lateralis; the patellar retinaculum.', HOP('9-32', '483')),
      how(['Retrograde nail', 'Supine on a radiolucent table, a triangular ridge under the knee to 90 degrees flexion, sandbag under the buttock so the patella faces forward. 3 cm incision 1 cm from the medial patellar border, starting 2 cm above its distal pole; open capsule and synovium; two retractors to see the intercondylar notch.']),
      fig('tr-ap-hx-rn-pos', 'Medial parapatellar skin incision for retrograde nailing.', HOP('9-50', '503')),
      fig('tr-ap-hx-rn-inc', 'Capsule opened and divided longitudinally.', HOP('9-51', '504')),
      fig('tr-ap-hx-rn-open', 'Intercondylar notch with the anterior and posterior cruciates and the medial epicondyle.', HOP('9-52', '505')),
      fig('tr-ap-hx-rn-wire', 'Guide wire entry, checked on X-ray.', HOP('9-53', '506')),
      warn('The infrapatellar branch of the saphenous nerve is at risk only if the incision is extended distally. The posterior cruciate inserts on the lateral side of the medial femoral condyle: a wrong entry point lets the nail or reamers damage it.')
    ] }
  ]
});
