import { HOPPENFELD_FIG as HOP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, table, warn } from './kit';

const H8 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapter 8 (The Hip).';
const H9 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapter 9 (The Femur).';

export const traumaApproachE = pack({
  id: 'trauma-approach-hip-femur-guide', title: 'Approaches: Hip and Femur', place: 'traumaApproachE', updated: '2026-12-24',
  summary: 'Surgical exposures for hip and femoral fractures: anterior, anterolateral and posterior approaches to the hip, the lateral and posterolateral approaches to the femoral shaft, and the minimal-access entry for femoral nailing, with the nerves and vessels to protect',
  aliases: ['smith-petersen', 'watson-jones', 'moore southern approach', 'posterior approach hip', 'anterolateral approach hip', 'lateral approach femur', 'posterolateral approach femur', 'femoral nail entry point', 'hemiarthroplasty approach', 'dynamic hip screw approach', 'intertrochanteric approach', 'sciatic nerve posterior hip', 'lateral femoral cutaneous nerve', 'greater trochanter incision', 'distal femur approach'],
  badges: ['Approach', 'Operative'],
  basis: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed., chapters 8 and 9 (single anatomical source)',
  tagline: 'Hip: posterior is the common and quick one but dislocates more in the frail; anterolateral keeps the back of the hip intact. Femur: lateral for the proximal third, posterolateral for the distal third, small incision for the nail.',
  stats: [
    ['Sciatic n.', 'Lies on the short external rotators: detach the rotators and lay them over the nerve; do not dissect the nerve out', 'warn', 'Hoppenfeld ch. 8, posterior approach.'],
    ['LFCN', 'Lateral femoral cutaneous nerve pierces the fascia next to the sartorius / TFL interval: stay inside the TFL sheath', 'warn', 'Hoppenfeld ch. 8, anterior approach.'],
    ['Profunda branches', 'Perforating branches cross vastus lateralis: coagulate before blunt splitting avulses them', 'warn', 'Hoppenfeld ch. 9, lateral approach.'],
    ['15 degrees', 'Internally rotate the leg 15 degrees for the lateral approach to the proximal femur', 'info', 'Hoppenfeld ch. 9, position.']
  ],
  look: [
    'Which bone and which level: neck, trochanter, shaft, distal third?',
    'Frail elderly with a hemiarthroplasty, or a young adult needing the joint kept?',
    'Is a closed nail possible, or is open reduction needed?'
  ],
  act: [
    'Hemiarthroplasty or posterior acetabular wall: posterior approach, lateral position',
    'Intertrochanteric or proximal third: lateral approach on the orthopaedic table',
    'Distal third or supracondylar plate: posterolateral approach'
  ],
  flags: [
    'Posterior approach in the elderly: higher dislocation risk after hemiarthroplasty',
    'Femoral nail entry must line up with the canal on AP and lateral images'
  ],
  numbers: ['Anterior hip: 8 to 10 cm vertical limb', 'Anterolateral hip: 8 to 15 cm', 'Posterior hip: 10 to 15 cm'],
  key: [
    ['The posterior approach is the most common and practical hip approach, safe and quick with one assistant, and it spares the abductors; its price is a higher dislocation rate after hemiarthroplasty in bedridden elderly patients.', 'Hoppenfeld ch. 8, posterior approach.'],
    ['The lateral approach to the femur is the most frequently used approach in orthopaedic surgery, mainly for intertrochanteric fractures.', 'Hoppenfeld ch. 9, introduction.'],
    ['Femoral shaft fractures are now most often nailed by a closed technique through a minimal-access entry incision.', 'Hoppenfeld ch. 9, introduction.']
  ],
  glance: [
    cards('Hip approaches', ['Anterior (Smith-Petersen)', 'Joint and ilium', 'LFCN, femoral nerve', 'warn'], ['Anterolateral (Watson-Jones)', 'Hemi, THR, neck ORIF', 'Abductors partly released', 'info'], ['Posterior (Moore)', 'Hemi, posterior wall, dislocation', 'Sciatic nerve', 'warn']),
    cards('Femur approaches', ['Lateral', 'Proximal third to whole shaft', 'Vastus split, perforators', 'info'], ['Posterolateral', 'Distal third, supracondylar', 'Lateral septum, no quad split', 'info'], ['Nail entry', 'Small incision, image-guided', 'Line with the canal', 'warn']),
    dodont(['Internally rotate the hip to move the field away from the sciatic nerve', 'Coagulate crossing vessels before blunt vastus splitting', 'Check the nail entry on AP and lateral views'], ['Dissect out the sciatic nerve to see it', 'Divide quadratus femoris routinely (troublesome vessels from the lateral circumflex artery)', 'Use skin landmarks alone for the nail entry'])
  ],
  mistakes: [
    ['Dissecting out the sciatic nerve in the posterior hip approach', 'The vessels in the fat around the nerve bleed; the nerve is protected better by the reflected rotators laid over it.', 'Palpate it, stay off it, detach piriformis and obturator internus near the femur and cover the nerve (Hoppenfeld ch. 8).'],
    ['Cutting the lateral femoral cutaneous nerve in the anterior hip approach', 'It runs over the fascia of sartorius beside the interval and a cut can leave a painful neuroma and numb thigh.', 'Open the deep fascia on the medial side of TFL and stay within its sheath (Hoppenfeld ch. 8).'],
    ['Taking the nail entry from landmarks only', 'The piriform fossa cannot be palpated and does not always line up with the canal in both planes.', 'Template the radiographs and confirm the entry point on AP and lateral C-arm views (Hoppenfeld ch. 9).']
  ],
  from: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed. (2009), chapters 8 and 9, text and figures.',
  refs: ['hop4-ch8', 'hop4-ch9'],
  verify: [
    'ATLS is not among our sources.',
    'Single source: one anatomical atlas of approaches; the outcome of one approach compared with another (dislocation rates, abductor function) is only stated qualitatively there.',
    'The direct lateral and medial hip approaches, the anteromedial femoral approach and the distal femur minimal-access approach are on the further hip and femur page. The anterolateral femoral shaft approach was not opened in detail.',
    'Nail entry details beyond the incision and landmark steps (piriform versus trochanteric entry, locking) belong on the femoral shaft page.',
    'Approaches were not cross-checked against Rockwood or AO surgical reference chapters.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', refs: ['hop4-ch8', 'hop4-ch9'], blocks: [
      ifthen('Hip', [
        ['Hemiarthroplasty or THR; ORIF posterior acetabular wall; open reduction of a posterior dislocation; hip sepsis drainage', 'Posterior approach', 'Safe, quick, one assistant; spares the abductors; sciatic nerve in the field.'],
        ['ORIF of a femoral neck fracture, hemiarthroplasty, THR with good acetabular view', 'Anterolateral approach', 'Excellent acetabular exposure and safe femoral reaming; abductors partly released; extends distally to the whole femur.'],
        ['Hip joint and ilium, pelvic tumour, congenital dislocation reduction', 'Anterior approach', 'Joint plus ilium; two internervous planes; LFCN at risk.'],
        ['Joint replacement without trochanteric osteotomy, early mobilisation', 'Direct lateral (transgluteal) approach', 'Preserves the bulk of gluteus medius; less exposure; hard for revision.']
      ], H8),
      ifthen('Femur', [
        ['Intertrochanteric fracture, subtrochanteric fracture, upper third of the shaft', 'Lateral approach', 'The most used approach in orthopaedics; extends to the knee.'],
        ['Distal third, supracondylar fracture, open nailing when closed nailing is not available', 'Posterolateral approach', 'Along the lateral intermuscular septum; no true quadriceps splitting; whole length possible.'],
        ['Femoral shaft fracture, pathological fracture, delayed or nonunion for a nail', 'Minimal-access proximal entry', 'Closed nailing is now the usual treatment; entry set by imaging.'],
        ['Sciatic nerve exploration, or skin problems stopping an anterior route', 'Posterior approach to the femur', 'Reserved for these.']
      ], H9),
      table('Limits', ['Approach', 'Limit'], [
        ['Anterior hip', 'Does not expose the acetabulum fully unless muscles are stripped off the pelvis'],
        ['Anterolateral hip', 'Cannot usefully be extended proximally; distal extension opens the whole femur'],
        ['Posterior hip', 'Posterior capsule divided: dislocation by flexion and internal rotation'],
        ['Lateral femur', 'Splits vastus lateralis; blood loss rarely life-threatening']
      ], H8),
      p('Single source: no disagreement to show. Fixation choice for each fracture is on its own page.'),
      link('/topic/trauma-hip-fracture-guide', 'Hip fractures'),
      link('/topic/trauma-hip-dislocation-guide', 'Hip dislocation'),
      link('/topic/trauma-femoral-shaft-guide', 'Femoral shaft fracture'),
      link('/topic/trauma-acetabulum-guide', 'Acetabular fracture'),
      link('/topic/trauma-approach-pelvis-acetabulum-guide', 'Approaches: pelvis and acetabulum'),
      link('/topic/trauma-approach-hip-femur-more-guide', 'Approaches: direct lateral and medial hip, further femur')
    ] },
    { id: 'posterior', title: 'Hip: posterior approach', refs: ['hop4-ch8'], blocks: [
      quickFig('tr-ap-hp-po-rot', 'Short external rotators on stretch with the hip internally rotated; piriformis and obturator internus tendons detached near the femur and laid over the sciatic nerve.', HOP('8-48', '446')),
      facts(
        ['Uses: hemiarthroplasty, THR including revision, ORIF of posterior acetabular fractures, open reduction of a posterior dislocation, hip sepsis drainage, loose bodies.', 'Hoppenfeld ch. 8, uses.'],
        ['No true internervous plane; the gluteus maximus is split in line with its fibres and is not denervated because its nerve enters well medial to the split.', 'Hoppenfeld ch. 8.'],
        ['Posterior capsule is divided, so a dislocation after a prosthesis goes by flexion and internal rotation; the rate may be higher after hemiarthroplasty for fractured neck in elderly bedridden patients who lie flexed and adducted.', 'Hoppenfeld ch. 8, introduction to the approach.']
      ),
      fig('tr-ap-hp-po-pos', 'True lateral position with the affected limb uppermost, bony prominences padded.', HOP('8-45', '443')),
      fig('tr-ap-hp-po-glut', 'Gluteus maximus, split in line with its fibres; its vessels enter from the deep surface.', HOP('8-46', '444')),
      fig('tr-ap-hp-po-inc', 'Curved incision 10 to 15 cm centred on the posterior aspect of the trochanter.', HOP('8-47', '445')),
      fig('tr-ap-hp-po-cap', 'Posterior capsule incised to expose the femoral head and neck.', HOP('8-51', '449')),
      how(['Incision', 'Curved 10 to 15 cm, from 6 to 8 cm above and behind the trochanter in line with the gluteus maximus fibres, over the posterior trochanter, down the femur.']),
      how(['Superficial', 'Open the fascia lata and split gluteus maximus bluntly; coagulate crossing vessels first.']),
      how(['Deep', 'Internally rotate; stay sutures in piriformis and obturator internus; detach near the femur; leave quadratus femoris alone unless needed.']),
      how(['Joint', 'Longitudinal or T-shaped capsulotomy; dislocate by internal rotation.']),
      warn('The sciatic nerve lies on the short rotators in fat: palpate, do not dissect it out.')
    ] },
    { id: 'anterolateral', title: 'Hip: anterolateral approach', refs: ['hop4-ch8'], blocks: [
      quickFig('tr-ap-hp-al-exp', 'Greater trochanter osteotomised and reflected upwards with gluteus medius to reveal the joint capsule.', HOP('8-27', '426')),
      facts(
        ['The most common approach for total joint replacement; combines excellent acetabular exposure with safety during femoral reaming; also used for hemiarthroplasty and ORIF of femoral neck fractures.', 'Hoppenfeld ch. 8, anterolateral approach.'],
        ['No true internervous plane: gluteus medius and TFL share the superior gluteal nerve, which enters TFL near its origin; do not develop the plane up to both origins.', 'Hoppenfeld ch. 8.'],
        ['Abductors can be released by trochanteric osteotomy or by detaching the anterior gluteus medius and all of gluteus minimus from the trochanter.', 'Hoppenfeld ch. 8.']
      ),
      fig('tr-ap-hp-al-pos', 'Supine near the table edge, the buttock overhanging; table tilted away.', HOP('8-20', '421')),
      fig('tr-ap-hp-al-inc', 'Straight 8 to 15 cm incision centred on the trochanter tip, crossing its posterior third.', HOP('8-21', '422')),
      fig('tr-ap-hp-al-deep', 'Gluteus medius retracted posteriorly and TFL anteriorly to uncover fat over the anterior capsule.', HOP('8-23', '424')),
      how(['Position', 'Supine, buttock overhanging; tilt the table away so the fat falls back; remember reference planes for acetabular guides.']),
      how(['Enlarge', 'Extend down the lateral thigh and split vastus lateralis to expose the entire femur; often needed for ORIF of femoral neck fractures. Cannot be extended proximally.']),
      pearl('Place three or four Homan-type retractors directly on the acetabular lip for the best acetabular view. (Hoppenfeld ch. 8)')
    ] },
    { id: 'anterior', title: 'Hip: anterior approach', refs: ['hop4-ch8'], blocks: [
      quickFig('tr-ap-hp-ant-plane', 'Two internervous planes: sartorius (femoral nerve) with tensor fasciae latae (superior gluteal nerve), then rectus femoris (femoral nerve) with gluteus medius (superior gluteal nerve).', HOP('8-4', '408')),
      facts(
        ['Safe access to the hip joint and ilium; uses include hemiarthroplasty, THR, intra-articular fusion, pelvic tumour and pelvic osteotomy.', 'Hoppenfeld ch. 8.'],
        ['Incision: along the anterior half of the iliac crest to the ASIS, then 8 to 10 cm vertically toward the lateral side of the patella.', 'Hoppenfeld ch. 8, incision.'],
        ['Ligate the ascending branch of the lateral femoral circumflex artery crossing the interval below the ASIS.', 'Hoppenfeld ch. 8.']
      ),
      fig('tr-ap-hp-ant-pos', 'Supine; a sandbag under the buttock for pelvic osteotomy.', HOP('8-2', '406')),
      fig('tr-ap-hp-ant-inc', 'Incision along the iliac crest to the ASIS then down toward the patella.', HOP('8-3', '407')),
      fig('tr-ap-hp-ant-rf', 'Rectus femoris detached from both origins and retracted medially.', HOP('8-9', '413')),
      how(['Interval', 'Find the gap 5 to 7 cm below the ASIS (2 to 3 inches); open the fascia on the medial side of TFL so the lateral femoral cutaneous nerve stays on sartorius.']),
      how(['Deep', 'Detach rectus femoris from both heads, retract medially; retract gluteus medius laterally; release iliopsoas from the capsule.']),
      warn('The femoral nerve lies almost directly in front of the hip joint in the femoral triangle; the femoral pulse is well medial to the interval, so if you are near it you are out of plane.')
    ] },
    { id: 'lateral', title: 'Femur: lateral approach', refs: ['hop4-ch9'], blocks: [
      quickFig('tr-ap-fe-lat-full', 'Vastus lateralis split; the whole lateral shaft of the femur exposed when the incision is extended to the knee.', HOP('9-6', '467')),
      facts(
        ['By far the commonest use is ORIF of intertrochanteric fractures; also subcapital fixation, osteotomy, shaft, subtrochanteric and supracondylar fractures.', 'Hoppenfeld ch. 9, uses.'],
        ['Trochanteric fractures: supine on an orthopaedic table, leg internally rotated 15 degrees; for shaft surgery use the lateral position.', 'Hoppenfeld ch. 9, position.'],
        ['No internervous plane: vastus lateralis is split, but its nerve supply enters high so it is not denervated; perforating branches of the profunda femoris cross it.', 'Hoppenfeld ch. 9.']
      ),
      fig('tr-ap-fe-lat-pos', 'Orthopaedic table, leg abducted and internally rotated.', HOP('9-1', '465')),
      fig('tr-ap-fe-lat-inc', 'Longitudinal incision from the greater trochanter down the lateral thigh over the femur.', HOP('9-2', '465')),
      fig('tr-ap-fe-lat-vast', 'Vastus lateralis fascia incised and the muscle split bluntly.', HOP('9-4', '466')),
      how(['Superficial', 'Incise the fascia lata in line; split TFL distally in about one third of patients whose TFL fibres reach below the trochanter.']),
      how(['Deep', 'Incise the fascia over vastus lateralis; insert Homan or Bennett retractors through the muscle and split bluntly, coagulating vessels before they avulse.']),
      how(['Enlarge', 'Extend distally to expose the entire shaft.']),
      pearl('If blood loss makes the case awkward it is rarely life-threatening. (Hoppenfeld ch. 9)')
    ] },
    { id: 'posterolateral', title: 'Femur: posterolateral approach', refs: ['hop4-ch9'], blocks: [
      quickFig('tr-ap-fe-pl-plane', 'The approach follows the lateral intermuscular septum between vastus lateralis (femoral nerve) and the hamstrings (sciatic nerve).', HOP('9-8', '469')),
      facts(
        ['Can expose the entire femur; it follows the lateral intermuscular septum so the quadriceps is not split, though part of vastus lateralis origin is detached.', 'Hoppenfeld ch. 9.'],
        ['The septum overlies the middle of the shaft distally, so the approach is ideal for the distal third; more proximally the vastus bulk is harder to lift forwards.', 'Hoppenfeld ch. 9.'],
        ['Uses: plating of femoral fractures, especially supracondylar; open nailing of shaft fractures if closed nailing is not available.', 'Hoppenfeld ch. 9, uses.']
      ),
      fig('tr-ap-fe-pl-pos', 'Position of the patient for the posterolateral approach.', HOP('9-7', '468')),
      fig('tr-ap-fe-pl-inc', 'Incision along the lateral thigh over the femur.', HOP('9-9', '469')),
      fig('tr-ap-fe-pl-deep', 'Vastus lateralis retracted anteriorly off the lateral intermuscular septum.', HOP('9-12', '471')),
      fig('tr-ap-fe-pl-full', 'Shaft of the femur exposed.', HOP('9-14', '472'))
    ] },
    { id: 'nail', title: 'Femur: minimal-access entry for nailing', refs: ['hop4-ch9'], blocks: [
      quickFig('tr-ap-fe-nail-pin', 'Landmark technique: a perpendicular from the ASIS crosses the line drawn along the femoral shaft; mark the skin there.', HOP('9-47', '501')),
      facts(
        ['Used for acute and pathological femoral shaft fractures and for delayed or nonunion; the entry point is decided on radiographs and must line up with the canal on AP and lateral views.', 'Hoppenfeld ch. 9.'],
        ['The piriform fossa cannot be palpated and does not reliably line up with the canal in both planes; angled nails need an incision over the tip of the greater trochanter.', 'Hoppenfeld ch. 9.'],
        ['Supine on a traction table gives easier fracture control and distal locking; the lateral position gives easier proximal access, more adduction, and helps in the obese.', 'Hoppenfeld ch. 9, position.']
      ),
      fig('tr-ap-fe-nail-lm', 'Palpate the femoral shaft through vastus lateralis and draw its curved line on the skin.', HOP('9-44', '498')),
      fig('tr-ap-fe-nail-inc', 'Gluteus maximus and medius fibres split in line with the skin incision down to bone.', HOP('9-48', '501')),
      fig('tr-ap-fe-nail-wire', 'Guidewire inserted into the proximal femur and its position checked on AP and lateral C-arm views.', HOP('9-49', '502')),
      how(['Before you start', 'Get good AP and lateral views of the entry and the fracture, and make sure the fracture is reduced or reducible.']),
      how(['Reduction aid', 'In displaced subtrochanteric fractures the proximal fragment flexes and abducts; a percutaneous Steinmann pin lets you control it.']),
      how(['Very obese', 'A retrograde nail with entry at the intercondylar notch may be better than an antegrade nail.'])
    ] }
  ]
});
