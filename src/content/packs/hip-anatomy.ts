import { CAMPBELL_HIP_FIG as CAMPBELL, HOPPENFELD_FIG as HOPP, MEASURE_FIG as MEASURE } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const hipAnatomy = pack({
  id: 'hip-anatomy-guide', title: 'Hip Anatomy', place: 'hipBasics', updated: '2026-12-23',
  summary: 'The bones, muscles, nerves and vessels that you meet in a hip replacement, layer by layer',
  aliases: ['surgical anatomy of the hip', 'gluteus medius', 'gluteus minimus', 'short external rotators', 'piriformis', 'obturator internus', 'sciatic nerve', 'superior gluteal nerve', 'femoral nerve', 'lateral femoral cutaneous nerve', 'LFCN', 'greater trochanter', 'teardrop', 'transverse acetabular ligament', 'fascia lata', 'tensor fasciae latae', 'pelvic deltoid', 'femoral anteversion', 'neck shaft angle'],
  badges: ['Hoppenfeld', 'Campbell', 'Measurements'],
  basis: 'Hoppenfeld, Surgical Exposures 4th ed. ch. 8 · Campbell ch. 3 · Measurements in MSK Radiology ch. 12',
  tagline: 'Think in two layers. The outer one is a sheet, the inner one is the rotators and abductors. The sciatic nerve runs between them.',
  stats: [
    ['Piriformis', 'The key to the buttock', 'op', 'Every nerve and vessel that enters the buttock comes out either above or below it. Find it, and you know where the rest must be.'],
    ['5 cm', 'Safe zone above the trochanter', 'danger', 'The superior gluteal nerve crosses the gluteus medius above this level. A longer split can weaken the abductors.'],
    ['125–135°', 'Normal neck-shaft angle', 'info', 'Under 125 degrees is coxa vara and over 140 is coxa valga. The angle changes the offset, so it changes the stem that you need.'],
    ['15–20°', 'The socket and the neck both face forward', 'info', 'Mean CT anteversion of the socket is about 18 degrees in men and 21 in women. The neck of the femur is turned forward by 15 to 20 degrees.']
  ],
  look: ['Greater trochanter: the easiest bone to feel, and the centre of most incisions.', 'Abductors on top of it, short rotators behind it.'],
  act: [
    ['Protect the gluteus medius in every approach.', 'It is the strongest abductor. If it is lost, the pelvis drops at each step and the hip is less stable.'],
    ['Rotate the hip inward before you cut the short rotators.', 'This stretches them and carries the working field away from the sciatic nerve.'],
    ['Keep the front retractor on bone, on the lip of the socket.', 'The femoral nerve, artery and vein lie on the psoas, just in front of the joint.']
  ],
  flags: [
    ['Sciatic nerve: feel for it behind the short rotators, but do not dissect it.', 'Dissection makes the vessels in the fat around it bleed, and gains nothing in a normal first operation.'],
    ['Skin nerve on the outer thigh: warn before an anterior approach.', 'The lateral femoral cutaneous nerve lies just below the front hip spine and its path varies.']
  ],
  numbers: ['Five muscles attach to the greater trochanter: gluteus medius and minimus, piriformis, obturator externus and obturator internus.', 'Medial wall of the socket: about 1 mm thick, up to 8 mm in dysplasia.'],
  key: [
    ['The outer layer is one sheet: gluteus maximus, fascia lata and tensor fasciae latae.', 'It covers the hip as the deltoid covers the shoulder. Surgeons call it the pelvic deltoid. Each approach opens it at a different place.'],
    ['The inner layer at the back is five short muscles.', 'From top to bottom: piriformis, superior gemellus, obturator internus, inferior gemellus, quadratus femoris.'],
    ['Only the superior gluteal nerve and artery come out above the piriformis.', 'All the others, including the sciatic nerve, come out below it.'],
    ['The superior gluteal nerve supplies the gluteus medius, gluteus minimus and tensor fasciae latae.', 'It runs between medius and minimus. This is why a long split in the medius is dangerous.'],
    ['The gluteus maximus can be split without losing its power.', 'Its nerve enters close to the sacrum, far from the split.'],
    ['In front of the joint, from lateral to medial: nerve, artery, vein.', 'So the femoral nerve is the first to suffer from a badly placed or heavy anterior retractor.']
  ],
  glance: [
    cards('Which nerve, which danger', ['Zap', 'Sciatic', 'Behind the rotators. Lengthening, posterior retractor.', 'danger'], ['Activity', 'Superior gluteal', 'In the medius, 5 cm above the trochanter.', 'warn'], ['Hand', 'Femoral', 'On the psoas. Anterior retractor.', 'warn'], ['Info', 'Lateral cutaneous', 'Skin only. Anterior approach.', 'info']),
    sequence('Back of the hip, outside to inside', 'Skin and fat', 'Fascia lata and gluteus maximus', 'Fat with the sciatic nerve', 'Short external rotators', 'Capsule', 'Femoral head'),
    dodont(['Centre the cut on the trochanter', 'Tag the rotators before you cut them', 'Stay on bone with retractors'], ['Split the medius for more than 5 cm', 'Go looking for the sciatic nerve', 'Push a retractor into the psoas'])
  ],
  mistakes: [
    ['Splitting the gluteus medius too high', 'The superior gluteal nerve is cut and the patient limps.', 'Stay within 5 cm of the tip of the trochanter. Put a stay stitch at the top of the split.'],
    ['Placing the anterior retractor in muscle, not on bone', 'It bites into the psoas and can injure the femoral nerve or vessels.', 'Slide it along the bone of the rim, under the rectus and the psoas.'],
    ['Cutting deep into the quadratus femoris without care', 'Troublesome bleeding from the circumflex vessels in it.', 'Leave it alone if you can. If you must cut, coagulate first.']
  ],
  from: 'Hoppenfeld ch. 8, pp. 403–455; Campbell ch. 3, pp. 208 and 255; Measurements ch. 12.',
  refs: ['hoppenfeld-exposures-hip', 'campbell-2021-ch3', 'measure-msk-ch12', 'hoppenfeld-exam-hip'],
  verify: [
    'The blood supply of the femoral head is given only in outline here (retinacular vessels, Apley chapter 6). The exact share of each circumflex artery was not found in the chapters that we read.',
    'Hoppenfeld names the lateral circumflex artery as the source of the vessels in the quadratus femoris, and Campbell names the medial one. We write “circumflex vessels”.',
    'Stay stitch at the top of the medius split is common operative teaching. We did not find that wording in the pages that we read.',
    'Mean socket anteversion (18.5 degrees in men, 21.5 in women) is for one CT method. The value changes with the level of the slice and with pelvic tilt.'
  ],
  parts: [
    { id: 'bones', title: 'Bones: what to feel and find', blocks: [
      p('The hip is a deep ball and socket. You cannot feel the joint itself. You feel the bones around it and work inward.'),
      fig('hopp-8-43', 'The bones from the side. The greater trochanter points up and back. The ridge below it is where the vastus lateralis starts.', HOPP('8-43', '440')),
      table('Landmarks and why you need them', ['Landmark', 'Use'], [
        ['Front hip spine (ASIS)', 'Pelvic level, leg length, start of the anterior cut'],
        ['Greater trochanter', 'Centre of the skin cut. Its tip is level with the centre of the head'],
        ['Lesser trochanter', 'Neck cut and leg length are measured from it'],
        ['Ischial tuberosity', 'Reference line on X-ray'],
        ['Vastus ridge', 'Lower end of a lateral approach']
      ], 'Hoppenfeld ch. 8; Campbell ch. 3; Measurements ch. 12.'),
      facts(
        ['The back edge of the trochanter is easier to feel than the front.', 'The front and side are covered by the medius, the minimus and the tensor. The back is almost bare.'],
        ['The tip of the trochanter is normally level with the centre of the head.', 'If the tip is higher than the centre, think of coxa vara or a dislocated hip. On the trial X-ray it helps you to judge the leg length.'],
        ['The socket faces down, outward and forward.', 'It covers the head from above and behind. This leaves room to flex, but the front is less covered.'],
        ['The medial wall is thin: about 1 mm.', 'It cannot be judged from an X-ray. Ream towards it, not through it.']
      ),
      fig('hopp-8-18', 'The same bones from the front. Note the front spines, where the sartorius and the rectus femoris start.', HOPP('8-18', '420')),
      fig('measure-12-35-neck-shaft', 'The neck-shaft angle. Normal is 125 to 135 degrees. Measure it with the leg turned inward by about 20 degrees.', MEASURE('12.35', '503'))
    ] },
    { id: 'outer', title: 'Outer layer: the pelvic deltoid', blocks: [
      p('Open the skin and you meet a sheet. The fascia lata joins the tensor in front to the gluteus maximus behind. Every approach goes through this sheet first.'),
      fig('hopp-8-40', 'The outer layer from the side. Tensor in front, gluteus maximus behind, the iliotibial band between them.', HOPP('8-40', '437')),
      table('Three muscles that you must know', ['Muscle', 'Job', 'Nerve'], [
        ['Gluteus maximus', 'Extends. Works on stairs and when rising', 'Inferior gluteal'],
        ['Gluteus medius', 'Abducts. Holds the pelvis level', 'Superior gluteal'],
        ['Tensor fasciae latae', 'Steadies the hip and knee in one-leg stance', 'Superior gluteal']
      ], 'Hoppenfeld ch. 8, pp. 437–453.'),
      quickFig('hopp-8-41', 'Remove the outer sheet and the gluteus medius appears. It is a fan from the ilium to the side of the trochanter.', HOPP('8-41', '438')),
      facts(
        ['The fascia lata wraps around the tensor but only covers the medius.', 'So when you pull the tensor forward it moves with the fascia. This opens the anterolateral interval.'],
        ['Some fibres of the medius start from the deep side of the fascia.', 'You often have to peel them off when you lift the flap. This is normal anatomy, not scar.'],
        ['A bursa lies between the medius and the trochanter.', 'It can hurt after surgery or in overuse. The pain is on the side, not in the groin.']
      )
    ] },
    { id: 'back', title: 'Back of the hip: rotators and sciatic nerve', blocks: [
      p('This is the view in a posterior approach. Learn it from the piriformis outward.'),
      fig('hopp-8-54', 'Gluteus maximus and medius removed. The piriformis crosses the middle. The sciatic nerve comes out below it.', HOPP('8-54', '451')),
      table('What comes out of the pelvis', ['Above the piriformis', 'Below the piriformis'], [
        ['Superior gluteal nerve', 'Sciatic nerve'],
        ['Superior gluteal artery', 'Inferior gluteal nerve and artery'],
        ['', 'Pudendal nerve and artery'],
        ['', 'Posterior cutaneous nerve of the thigh'],
        ['', 'Nerves to obturator internus and quadratus femoris']
      ], 'Hoppenfeld ch. 8, p. 454.'),
      fig('hopp-8-50', 'Turn the hip inward. The rotators stretch and the sciatic nerve moves away from the line of the cut.', HOPP('8-50', '448')),
      facts(
        ['The sciatic nerve crosses behind obturator internus, the gemelli and quadratus femoris.', 'After you cut the rotators close to the femur, turn them back over the nerve. They become its cushion.'],
        ['The piriformis enters the upper edge of the trochanter.', 'Just medial to it is the straight way into the canal of the femur.'],
        ['The nerve is fixed near the pelvis and stretched by flexion and lengthening.', 'So the risk is highest in dysplasia, revision and a long leg.']
      ),
      warn('Do not trust a “normal” place for the sciatic nerve in dysplasia, after a fracture or in a revision. There, find it before you cut.'),
      fig('hopp-8-55', 'Rotators removed: the posterior capsule and the head. A strong repair of this layer prevents dislocation.', HOPP('8-55', '452'))
    ] },
    { id: 'front', title: 'Front of the hip: vessels and nerves', blocks: [
      fig('hopp-8-14', 'The front of the hip. The sartorius and the tensor part below the front spine. The femoral triangle lies medial.', HOPP('8-14', '416')),
      table('From lateral to medial in the groin', ['Structure', 'Lies on'], [
        ['Femoral nerve', 'Iliacus and psoas'],
        ['Femoral artery', 'Psoas, right in front of the joint'],
        ['Femoral vein', 'Medial to the artery']
      ], 'Hoppenfeld ch. 8, p. 442.'),
      facts(
        ['Between sartorius and tensor there are two things to look for.', 'The lateral femoral cutaneous nerve, and the ascending branch of the lateral circumflex artery. Save the first. Tie or coagulate the second.'],
        ['Rectus femoris has two heads.', 'The straight head comes from the lower front spine, and the reflected head from just above the socket and the capsule.'],
        ['The psoas tendon crosses the front of the capsule.', 'It protects the vessels. A cup that sticks out in front can rub it and cause groin pain later.']
      ),
      fig('hopp-8-17', 'Deep front view with the joint open. The psoas is pulled medially.', HOPP('8-17', '419')),
      pearl('Scar removes the safe fat plane between the capsule and the vessels. In a revision, the front of the hip is more dangerous than in a first operation (Hoppenfeld).')
    ] },
    { id: 'gaps', title: 'Four doors to the joint', blocks: [
      p('Each approach is only a gap between two muscles. Learn the gaps and the names become easy.'),
      quickFig('hopp-8-1', 'The three common gaps, shown as arrows: anterior, anterolateral and posterior.', HOPP('8-1', '404')),
      table('Which gap?', ['Approach', 'Between', 'Main risk'], [
        ['Anterior', 'Sartorius and tensor', 'Skin nerve, femoral nerve, femur fracture'],
        ['Anterolateral', 'Tensor and gluteus medius', 'Nerve to the tensor, abductors'],
        ['Direct lateral', 'Through the medius and vastus', 'Abductor weakness'],
        ['Posterior', 'Through gluteus maximus', 'Sciatic nerve, dislocation']
      ], 'Hoppenfeld ch. 8; Campbell ch. 3.'),
      ifthen('What did you injure?', [
        ['Pelvis drops when standing on that leg', 'Superior gluteal nerve or medius', 'The abductors no longer hold the pelvis.'],
        ['Foot drop', 'Sciatic nerve, peroneal part', 'This part is the more easily injured one.'],
        ['Cannot straighten the knee', 'Femoral nerve', 'It drives the quadriceps.'],
        ['Numb outer thigh', 'Lateral femoral cutaneous nerve', 'It is a skin nerve only. Strength is normal.']
      ], 'Hoppenfeld ch. 8; Campbell ch. 3, pp. 255–257.'),
      remember(['SUPERIOR = above', 'The superior gluteal nerve and artery are named for coming out above the piriformis.'], ['NAV', 'From lateral to medial in the groin: Nerve, Artery, Vein.'], ['Front cover of a book', 'The gluteus maximus lies over the rest like the cover of a book. Open it and read the inner layer.']),
      link('/classifications/dorr', 'Dorr types of the femur', 'Shape of the canal'),
      fig('camp-hip-3-3-dorr', 'The canal differs too. Type A is a narrow funnel, type B is wider, type C is a stovepipe with thin walls.', CAMPBELL('3.3', '181'))
    ] }
  ]
});
