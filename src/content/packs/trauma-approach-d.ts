import { HOPPENFELD_FIG as HOP } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, table, warn } from './kit';

const H7 = 'Courtesy: Hoppenfeld S, deBoer P, Buckley R. Surgical Exposures in Orthopaedics: The Anatomic Approach, 4th ed. (Lippincott Williams & Wilkins, 2009), chapter 7 (Pelvis and Acetabulum).';

export const traumaApproachD = pack({
  id: 'trauma-approach-pelvis-acetabulum-guide', title: 'Approaches: Pelvis and Acetabulum', place: 'traumaApproachD', updated: '2026-12-24',
  summary: 'Surgical exposures for pelvic ring and acetabular fractures: the anterior approach to the pubic symphysis, anterior and posterior approaches to the sacroiliac joint, the ilioinguinal approach, and the posterior (Kocher-Langenbeck type) approach to the acetabulum',
  aliases: ['ilioinguinal approach', 'kocher langenbeck', 'posterior approach acetabulum', 'symphysis approach', 'pfannenstiel', 'sacroiliac approach', 'anterior sacroiliac', 'posterior sacroiliac', 'acetabulum approach', 'three windows', 'trochanteric osteotomy acetabulum', 'cave of retzius', 'sciatic nerve acetabular surgery', 'lateral femoral cutaneous nerve'],
  badges: ['Approach', 'Operative'],
  basis: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed., chapter 7 (single anatomical source)',
  tagline: 'Front for the symphysis, SI joint and anterior column; back for the posterior wall and column. Know the sciatic and femoral nerves, and the bladder, before you retract.',
  stats: [
    ['Catheter', 'A full bladder spoils the view: urethral catheter before symphysis and ilioinguinal approaches', 'warn', 'Hoppenfeld ch. 7, symphysis and ilioinguinal approaches.'],
    ['Knee flexed', 'With the hip approached from behind, flex the knee to protect the sciatic nerve', 'warn', 'Hoppenfeld ch. 7, posterior approach to the acetabulum.'],
    ['3 windows', 'Ilioinguinal: lateral to iliopsoas, between iliopsoas and femoral vessels, medial to the vessels', 'info', 'Hoppenfeld ch. 7, ilioinguinal approach.'],
    ['1 screw', 'In most cases only one screw can be put safely into the sacrum from an anterior SI plate', 'warn', 'Hoppenfeld ch. 7, anterior approach to the SI joint, dangers.']
  ],
  look: [
    'Which structure is hurt: symphysis, SI joint, anterior column or posterior wall/column?',
    'Where do the nerves run: femoral, sciatic, sacral roots, lateral femoral cutaneous?',
    'Bladder or urethral injury before an anterior approach?'
  ],
  act: [
    'Posterior wall, posterior column, transverse with posterior wall: posterior approach',
    'Anterior column, quadrilateral plate, superior ramus: ilioinguinal',
    'Symphysis or SI joint: anterior approach; plan sacral screws on a model'
  ],
  flags: [
    'Posterior approach: sciatic nerve is often already bruised; never forcibly retract; knee flexed',
    'Anterior SI: stay lateral to the sacral foramina'
  ],
  numbers: ['Symphysis incision 15 cm, 1 cm above the symphysis', 'KL incision from iliac crest to 10 cm below the trochanter tip', 'Ilioinguinal incision from 5 cm above the ASIS to the midline'],
  key: [
    ['The anterior approach to the SI joint paradoxically gives more exposure and control than the posterior approach, because the joint is flat in front and overhung by the posterior iliac crest behind.', 'Hoppenfeld ch. 7, anterior approach to the SI joint.'],
    ['The posterior approach to the acetabulum is by far the easiest and loses the least blood, but it gives no access to the anterior column.', 'Hoppenfeld ch. 7, posterior approach to the acetabulum.'],
    ['Percutaneous screws have made the SI approaches less popular, but the open approaches remain useful if imaging is not adequate or if plates are used.', 'Hoppenfeld ch. 7, posterior approach to the SI joint.']
  ],
  glance: [
    cards('Which approach for which injury', ['Symphysis, superior ramus', 'Anterior, rectus divided', 'Bladder', 'warn'], ['SI joint, ilium near it', 'Anterior or posterior', 'Sacral roots', 'warn'], ['Anterior column, inner wall', 'Ilioinguinal', 'Femoral n., LFCN', 'warn'], ['Posterior wall / column', 'Posterior, short rotators cut', 'Sciatic n.', 'warn']),
    dodont(['Catheterise before the anterior approaches', 'Flex the knee for the posterior acetabular approach', 'Work with a general or vascular surgeon for the ilioinguinal approach if unfamiliar'], ['Use sharp Homans retractors medially at the SI joint', 'Retract hard in the greater sciatic notch', 'Cut through scarred space of Retzius without a urologist if the bladder is injured'])
  ],
  mistakes: [
    ['Forcing a retractor into the greater sciatic notch', 'The sciatic nerve is often already bruised and indirect retractor force can paralyse it; the divided rotators only partly cushion it.', 'Use the short rotators as a cushion, light pressure, knee flexed, no continuous traction on a straight knee (Hoppenfeld ch. 7).'],
    ['Pointing sharp retractors or screws medially at the anterior SI joint', 'A Homans point can enter a sacral foramen, and the medial end of a plate can trap a sacral root.', 'Do not dissect medial to the foramina and plan exactly how many screw holes the sacrum allows (Hoppenfeld ch. 7).'],
    ['Opening the space of Retzius after bladder injury', 'Adhesions to the back of the pubis can tear the bladder.', 'Get urological assessment first and operate with an experienced urologist if there is damage (Hoppenfeld ch. 7).']
  ],
  from: 'Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics, 4th ed. (2009), chapter 7, text and figures.',
  refs: ['hop4-ch7'],
  verify: [
    'ATLS is not among our sources.',
    'Single source: an anatomical atlas of approaches. It lists the fracture types each approach serves but does not argue the choice between them; choice by Letournel pattern is on the acetabulum page.',
    'The iliac crest bone graft approaches and the extended iliofemoral and Stoppa-type approaches were not opened.',
    'Corona mortis (retropubic vascular anastomosis) is cited as a reference by the source; its text on this hazard was not read, so no statement is made here.',
    'Approaches were not cross-checked against Rockwood or AO surgical reference chapters.'
  ],
  parts: [
    { id: 'choose', title: 'Which one, and when', refs: ['hop4-ch7'], blocks: [
      ifthen('Pick the approach', [
        ['Ruptured symphysis or displaced superior pubic ramus fracture', 'Anterior approach to the symphysis', 'Direct approach; urological assessment and catheter first.'],
        ['SI joint disruption or iliac fracture next to it', 'Anterior approach to the SI joint (or posterior, or percutaneous screws)', 'Anterior gives the best exposure and control; posterior is a prone approach; percutaneous screws have reduced use of both.'],
        ['Anterior column, quadrilateral plate, inner wall of the ilium, superior ramus', 'Ilioinguinal approach', 'Exposes the inner pelvis from SI joint to symphysis through three windows.'],
        ['Posterior wall, posterior column, posterior wall plus column, simple transverse, transverse with posterior wall', 'Posterior approach to the acetabulum', 'Easiest; cannot reach the anterior column.']
      ], H7),
      table('Position and limit', ['Approach', 'Position', 'Limit'], [
        ['Symphysis', 'Supine, catheter', 'Can extend laterally to the whole anterior column and inner wall of the ilium'],
        ['Anterior SI', 'Supine, sandbag under buttock, table tilted 20 degrees away', 'Not medial to the sacral foramina; can be enlarged into the extended ilioinguinal'],
        ['Posterior SI', 'Prone, bolsters under chest and pelvis', 'Reduction hard, vertical displacement needs traction beforehand'],
        ['Ilioinguinal', 'Supine, trochanter at the table edge, catheter', 'Extends proximally to the SI joint; cannot be extended distally'],
        ['Posterior acetabulum', 'Lateral (lip, column) or prone (transverse)', 'Extends distally to the knee; cannot be extended proximally']
      ], H7),
      p('Single source: no disagreement to show. Fracture-pattern choice follows the Letournel classification on the acetabulum page.'),
      link('/topic/trauma-acetabulum-guide', 'Acetabular fracture', 'Letournel patterns and treatment'),
      link('/topic/trauma-pelvic-ring-guide', 'Pelvic ring injury'),
      link('/topic/trauma-pelvic-binder-guide', 'Pelvic binder and bleeding')
    ] },
    { id: 'symphysis', title: 'Anterior approach to the symphysis', refs: ['hop4-ch7'], blocks: [
      quickFig('tr-ap-pv-sym-exp', 'Rectus abdominis retracted upwards to show the symphysis and pubic crest.', HOP('7-10', '369')),
      facts(
        ['Used almost only for fixation of a ruptured symphysis or a displaced superior pubic ramus fracture.', 'Hoppenfeld ch. 7, uses.'],
        ['Widely displaced symphysis injuries are often associated with urological damage: assess first (retrograde urethrogram) and insert a urethral catheter.', 'Hoppenfeld ch. 7.'],
        ['Curved incision 15 cm in the skin crease, centred about 1 cm above the symphysis; no internervous plane, but the segmental rectus supply means no denervation.', 'Hoppenfeld ch. 7.']
      ),
      fig('tr-ap-pv-sym-inc', 'Curved incision in the skin crease above the symphysis, catheter in place.', HOP('7-7', '367')),
      fig('tr-ap-pv-sym-rect', 'Rectus sheath divided transversely and the muscles exposed.', HOP('7-8', '368')),
      fig('tr-ap-pv-sym-ret', 'Bladder pushed gently off the back of the pubis in the space of Retzius.', HOP('7-11', '369')),
      how(['Deepen', 'Ligate and divide the superficial epigastric vessels; divide the rectus sheath transversely; in a rupture one rectus is usually already detached.']),
      how(['Rectus', 'Divide the remaining muscle a few millimetres above its insertion and retract the cut ends upwards.']),
      how(['Behind the pubis', 'Push the bladder off with fingers or a swab; palpate the posterior surface of the pubic body to aim screws.']),
      warn('A damaged bladder sticks to the back of the pubis: opening the space of Retzius can tear it. Operate with a urologist if there is urological damage.')
    ] },
    { id: 'si', title: 'Sacroiliac joint: anterior and posterior', refs: ['hop4-ch7'], blocks: [
      quickFig('tr-ap-pv-si-deep', 'Iliacus stripped subperiosteally off the inner wall of the ilium to expose the SI joint; the distance is surprisingly short.', HOP('7-15', '373')),
      facts(
        ['Anterior: long curved incision from 7 cm behind the ASIS along the crest to the ASIS, then 4 to 5 cm along the inguinal ligament; crest and ASIS block can be mobilised.', 'Hoppenfeld ch. 7.'],
        ['Anterior dangers: the lateral cutaneous nerve of the thigh near the ASIS; the sacral nerve roots medially. Reattach the crest securely or the result is poor function, pain and haematoma.', 'Hoppenfeld ch. 7.'],
        ['Posterior: prone; curved incision over the posterior iliac crest from 3 cm below and lateral to the PSIS; detach gluteus maximus and elevate gluteus medius; superior and inferior gluteal pedicles limit retraction.', 'Hoppenfeld ch. 7.']
      ),
      fig('tr-ap-pv-si-inc', 'Anterior SI incision over the iliac crest curving to the ASIS and along the inguinal ligament.', HOP('7-12', '370')),
      fig('tr-ap-pv-si-osteo', 'Iliac crest block predrilled and detached with the ASIS to mobilise the muscles.', HOP('7-14', '372')),
      fig('tr-ap-pv-psi-inc', 'Posterior SI: curved incision along the posterior iliac crest from the PSIS.', HOP('7-16', '374')),
      fig('tr-ap-pv-psi-glut', 'Gluteus maximus detached from the crest and reflected downwards and laterally.', HOP('7-17', '375')),
      fig('tr-ap-pv-psi-pir', 'A finger through the greater sciatic notch feels the front of the joint to judge reduction.', HOP('7-19', '377')),
      table('Anterior or posterior SI approach', ['', 'Anterior', 'Posterior'], [
        ['Joint seen', 'Flat, perpendicular to the plane of dissection', 'Overhung by the posterior iliac crest, oblique'],
        ['Exposure and control', 'Greater', 'Less, reduction hard, vertical displacement needs traction beforehand'],
        ['Screw danger', 'Sacral roots at the foramina, one screw in most cases', 'Sacral roots; two-plane C-arm control mandatory'],
        ['Other', 'Can be enlarged into the extended ilioinguinal', 'Can be extended along the iliac wing']
      ], H7)
    ] },
    { id: 'ilioinguinal', title: 'Ilioinguinal approach', refs: ['hop4-ch7'], blocks: [
      quickFig('tr-ap-pv-ili-win', 'The three windows: lateral to iliopsoas (inner ilium), between iliopsoas and the femoral vessels (quadrilateral plate), medial to the vessels (superior ramus and symphysis).', HOP('7-30', '387')),
      facts(
        ['Exposes the inner pelvis from the SI joint to the symphysis; suits anterior column fractures and allows screws into the posterior column.', 'Hoppenfeld ch. 7.'],
        ['Isolate the femoral vessels in their sheath with one sling, and iliopsoas with the femoral nerve on top with a second; do not dissect artery and vein separately.', 'Hoppenfeld ch. 7, deep dissection and dangers.'],
        ['The inferior epigastric vessels cross the deep inguinal ring; dividing them causes profuse bleeding.', 'Hoppenfeld ch. 7.']
      ),
      fig('tr-ap-pv-ili-inc', 'Curved incision from 5 cm above the ASIS, 1 cm above the pubic tubercle, to the midline.', HOP('7-22', '380')),
      fig('tr-ap-pv-ili-cord', 'Spermatic cord (or round ligament) isolated in a sling after the external oblique aponeurosis is divided.', HOP('7-25', '383')),
      fig('tr-ap-pv-ili-sling', 'Peritoneum pushed up to show the femoral vessels, femoral nerve and iliopsoas, each in a sling.', HOP('7-28', '385')),
      how(['Position', 'Supine, greater trochanter at the table edge so the buttock falls backwards; urinary catheter.']),
      how(['Superficial', 'Divide the external oblique aponeurosis; the lateral cutaneous nerve of the thigh almost always has to be divided.']),
      how(['Deep', 'Divide rectus 1 cm above the symphysis, develop the space of Retzius, divide internal oblique and transversus from the posterior inguinal wall, push the peritoneum up.']),
      how(['Medial window', 'Stand on the opposite side and tilt the table for the best view.']),
      pearl('Because orthopaedic surgeons rarely work in this region, the source suggests operating with a general surgeon or practising on a cadaver first.'),
      warn('Stretching the femoral nerve paralyses the quadriceps. Retraction of the femoral vessels carries a risk of deep vein thrombosis.')
    ] },
    { id: 'posterior', title: 'Posterior approach to the acetabulum', refs: ['hop4-ch7'], blocks: [
      quickFig('tr-ap-pv-kl-det', 'Piriformis and short external rotators detached from the femur and retracted to protect the sciatic nerve.', HOP('7-42', '400')),
      facts(
        ['Gives access to the posterior wall and posterior column; a T-shaped capsulotomy shows the joint if the capsule is intact (avoid the labrum).', 'Hoppenfeld ch. 7.'],
        ['The sciatic nerve is often contused by the injury itself; it is in most danger with a fracture table and continuous traction unless the knee is flexed.', 'Hoppenfeld ch. 7, dangers.'],
        ['A trochanteric osteotomy gives more posterior column exposure but is associated with heterotopic bone formation.', 'Hoppenfeld ch. 7.']
      ),
      fig('tr-ap-pv-kl-pos', 'Prone position with the knee flexed and traction pin in the distal femur.', HOP('7-38', '397')),
      fig('tr-ap-pv-kl-inc', 'Longitudinal incision centred on the greater trochanter.', HOP('7-39', '397')),
      fig('tr-ap-pv-kl-rot', 'Fascia lata incised and gluteus maximus split in line with its fibres to expose piriformis and the short external rotators.', HOP('7-41', '399')),
      fig('tr-ap-pv-kl-troch', 'Greater trochanter osteotomy with its gluteal and vastus attachments reflected for the anterior capsule.', HOP('7-43', '401')),
      how(['Position', 'Lateral for posterior lip and column; prone for transverse fractures (in lateral, the head tends to fall medially and reduction is harder).']),
      how(['Incision', 'From just below the iliac crest, over the greater trochanter, to 10 cm below its tip.']),
      how(['Deep', 'Internally rotate to put piriformis and the short rotators on stretch, detach them from the femur, place a cushioned retractor in the greater sciatic notch and another in the lesser notch.']),
      how(['Seeing the joint', 'Distract the head with skeletal traction or a Schanz screw; specialised head retractors help view the dome.']),
      warn('The inferior gluteal artery leaves beneath piriformis; if torn it retracts into the pelvis and bleeds briskly: pressure, then turn supine; vascular control may need the external iliac artery.')
    ] }
  ]
});
