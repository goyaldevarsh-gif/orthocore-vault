import { APLEY_FIG as APLEY, CAMPBELL_HIP_FIG as HIP, GRAINGER_FIG as GRAINGER, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const mriCt = pack({
  id: 'mri-ct-guide', title: 'When to Order an MRI or a CT', place: 'planning', updated: '2026-12-23',
  summary: 'Most arthritic joints need neither. Here are the questions a scan can answer, before and after a replacement, with the ACR ratings',
  aliases: ['CT for knee replacement rotation', 'CT component rotation', 'painful TKR which imaging', 'imaging painful arthroplasty', 'MRI indications', 'CT indications', 'MARS MRI', 'metal artefact reduction', 'CT rotation', 'CT templating', '3D CT', 'ACR appropriateness criteria', 'bone scan arthroplasty', 'imaging after TKR', 'imaging after THR', 'which scan', 'bone marrow oedema', 'subchondral insufficiency fracture', 'ultrasound hip'],
  badges: ['ACR 2023', 'ACR 2026', 'Apley'],
  basis: 'ACR Appropriateness Criteria: knee and hip arthroplasty (2023), chronic knee pain (2026) · Apley 10th ed. ch. 19 · Campbell (2021) ch. 3 · Insall & Scott 6th ed. ch. 145',
  tagline: 'Film first. Then ask one clear question. No question, no scan.',
  stats: [
    ['First', 'Always a plain film', 'ok', 'ACR: usually appropriate as the first image in every scenario, before and after replacement.'],
    ['MRI', 'Marrow, cartilage, muscle, fluid', 'info', 'Shows necrosis, stress fracture, torn abductors and metal reaction. Needs metal reduction when an implant is inside.'],
    ['CT', 'Bone, rotation, fracture', 'op', 'Shows how much bone is lost, how the parts are turned, and thin fracture lines.'],
    ['Needle', 'Best test when you think of infection', 'danger', 'No picture proves infection. Fluid does.']
  ],
  look: ['What will I do differently if the scan is positive? And if it is negative?'],
  act: [
    ['Arthritis clear on a standing film: plan surgery without MRI.', 'The MRI will show torn menisci in almost every worn knee. It changes nothing and frightens the patient.'],
    ['Write the question on the form.', '“Rotation of the parts?” or “Bone loss posterior to the cup?” The radiologist then chooses the right method.']
  ],
  flags: [
    ['Sudden pain, normal film, older patient: MRI.', 'Hidden fracture of neck, sacrum or bone below the cartilage.'],
    ['Groin pain with steroids or alcohol: MRI of both hips.', 'Necrosis shows here months before the film.']
  ],
  numbers: ['Beam not parallel to the tray can hide a thin line.'],
  key: [
    ['A lying knee film lies.', 'Without weight the space opens and arthritis looks mild. Order a standing film before you order an MRI.'],
    ['Metal reduction must be requested.', 'An ordinary MRI around a hip replacement is a black star. The special programme (MARS) shows the tissue next to it.'],
    ['CT shows more bone loss than the film.', 'The metal hides holes on a plain film. Plan a cup revision with CT.'],
    ['A bone scan is sensitive, but not specific.', 'It stays warm for a year or longer after surgery.']
  ],
  glance: [
    cards('One question, one test', ['Droplet', 'Infection?', 'Needle', 'danger'], ['RotateCw', 'Rotation?', 'CT', 'op'], ['Bone', 'Bone loss?', 'CT', 'op'], ['Waves', 'Metal reaction?', 'MRI with metal reduction', 'info'], ['Heart', 'Necrosis?', 'MRI of both hips', 'info']),
    sequence('Always this order', 'History', 'Examination', 'Good plain film', 'One question', 'One scan'),
    dodont(['Send old films with the request', 'Name the implant and its metal'], ['MRI for obvious arthritis', 'Scan first, examine later'])
  ],
  mistakes: [
    ['MRI before a standing film', 'The report lists a torn meniscus. The patient gets an arthroscopy for arthritis.', 'Standing film first. ACR gives MRI no “usually appropriate” rating once arthritis is seen.'],
    ['Repeat plain films for a painful hip with a metal bearing', 'They stay normal while the muscle dies.', 'Cobalt and chromium, then MRI with metal reduction.'],
    ['Revision for malrotation without a CT', 'You feel it was turned, but you cannot prove or measure it.', 'CT of femur and tibia before you plan.']
  ],
  from: 'ACR Appropriateness Criteria 2023 and 2026; Apley pp. 550–551; Campbell ch. 3, pp. 279–287; Insall & Scott ch. 143 and 145.',
  refs: ['acr-tka-2023', 'acr-tha-2023', 'acr-knee-pain-2026', 'acr-hip-pain-2022', 'acr-osteonecrosis-2022', 'arco-aaos-onfh-2026', 'apley10-ch19', 'campbell-2021-ch3', 'insall-6e-ch143', 'insall-6e-ch145'],
  verify: [
    'ACR ratings for knee and hip arthroplasty and for chronic knee pain were read on the ACR page through a web reader. Check the original table before you quote it in an exam.',
    'ACR documents for chronic hip pain (2022) and osteonecrosis (2022): only the abstract was open. No rating from them is quoted here.',
    'ARCO/AAOS: “strong” belongs to MRI for the diagnosis. The advice on CT or MRI for the crack is graded weak.',
    'ACR is written for the USA. Availability, price and radiation play a larger role elsewhere.',
    'CT for a robot is asked for by some makers, not by all.'
  ],
  parts: [
    { id: 'before', title: 'Before a replacement', blocks: [
      p('For ordinary arthritis a good film is enough. A scan is for the case that does not fit.'),
      table('Before surgery', ['Question', 'Order', 'Why'], [
        ['Ordinary arthritis', 'Nothing more', 'Film decides'],
        ['Pain much worse than the film', 'MRI', 'Necrosis, stress fracture, tumour'],
        ['Young adult, groin pain', 'MRI, sometimes with contrast in the joint', 'Labrum, impingement, necrosis'],
        ['Dysplasia, old fracture, much bone lost', 'CT with 3D', 'Room for the cup, size of the canal'],
        ['Twisted femur', 'CT', 'Measures version'],
        ['Robot or patient-specific guide', 'CT or MRI, as the system asks', 'It builds the plan from it'],
        ['UKA planned', 'Stress film first', 'MRI only if the ACL is in doubt']
      ], 'Our own summary of ACR 2026, Apley ch. 19 and Campbell ch. 3.'),
      quickFig('apley-6-6-avn-mri', 'The film was still normal. MRI shows the dark band of necrosis.', APLEY('6.6', '111')),
      rec('ACR 2026', 'Chronic knee pain, first image: X-ray of the knee is usually appropriate. When it shows osteoarthritis, no further scan is rated usually appropriate (MRI and CT: may be appropriate).', 'acr-knee-pain-2026'),
      rec('ARCO/AAOS 2026', 'MRI is the recommended test to diagnose necrosis of the femoral head. To find a crack below the cartilage, CT or MRI is preferred over a plain film.', 'arco-aaos-onfh-2026', 'Strong'),
      rec('ACR 2026', 'Suspected osteochondral lesion or insufficiency fracture below the cartilage: MRI of the knee without contrast is usually appropriate.', 'acr-knee-pain-2026')
    ] },
    { id: 'tkr', title: 'After a TKR', blocks: [
      table('ACR 2023: knee replacement', ['Question', 'Usually appropriate', 'May be appropriate'], [
        ['Follow-up, with or without pain', 'Film', '–'],
        ['Infection?', 'Aspiration', 'Ultrasound, MRI, CT, bone scan, white cell scan'],
        ['Loose, bone holes, unstable (no infection)', 'CT or MRI, no contrast', 'Three-phase bone scan'],
        ['Fracture?', 'CT', 'MRI, bone scan'],
        ['Rotation of the parts?', 'CT', 'MRI'],
        ['Tendon, scar, soft tissue?', 'Ultrasound or MRI', '–']
      ], 'ACR Appropriateness Criteria: Imaging After Total Knee Arthroplasty, 2023.'),
      quickFig('insall-145-26-ct-rotation', 'CT for rotation. The femoral part is compared with the line between the epicondyles.', INSALL('145.26', '1605')),
      facts(
        ['Line below the tray, but not sure? Film under fluoroscopy.', 'The beam must run exactly along the tray. Even a small tilt can hide a thin line (Insall: fluoroscopy aligns the beam to the tray).'],
        ['CT answers the painful, well-looking knee more often than MRI.', 'It shows turned parts and holes posterior to the femur. After infection has been ruled out.']
      )
    ] },
    { id: 'thr', title: 'After a THR', blocks: [
      table('ACR 2023: hip replacement', ['Question', 'Usually appropriate', 'May be appropriate'], [
        ['Follow-up or first image for pain', 'Film', '–'],
        ['Fall or injury', 'CT', 'MRI'],
        ['Infection not ruled out', 'Aspiration, MRI, white cell with marrow scan', 'Ultrasound, CT'],
        ['Infection ruled out (loose, holes)', 'MRI or CT', 'Test injection, bone scan with SPECT'],
        ['Metal on metal, or taper trouble', 'MRI', 'Ultrasound, CT'],
        ['Pain over the trochanter', 'Ultrasound or MRI', 'Injection with anaesthetic']
      ], 'ACR Appropriateness Criteria: Imaging After Total Hip Arthroplasty, 2023.'),
      quickFig('apley-19-27-mars', 'MRI with metal reduction in a metal-on-metal hip, one year apart. The arrows show a fluid collection next to the joint.', APLEY('19.27', '551')),
      fig('rad-38-6', 'Same hip implant, two CT settings. Higher energy (B) removes most of the false shadows of metal.', GRAINGER('38.6', '972')),
      facts(
        ['Bone hole behind a cup: CT shows its real size.', 'The film shows only what is not hidden by metal.'],
        ['MRI can show dead abductors.', 'This changes the operation: a hip without abductors needs more constraint.'])
    ] },
    { id: 'order', title: 'How to order it well', blocks: [
      ifthen('Safety first', [
        ['Pacemaker, brain clip, metal in the eye', 'Ask radiology before MRI'],
        ['Hip or knee implant', 'MRI is possible', 'Modern joint implants are not pulled out. Ask for metal reduction.'],
        ['Contrast needed and bad kidneys', 'Check kidney function first'],
        ['Pregnancy', 'Avoid CT', 'Radiation.']
      ], 'Common radiology practice. Follow the rules of your department.'),
      table('What to write on the form', ['Say', 'Example'], [
        ['The question', 'Loose tibial tray?'],
        ['The implant', 'Cemented PS knee, cobalt-chrome femur, 2019'],
        ['The method', 'With metal artefact reduction'],
        ['The level', 'Include hip and ankle slices for rotation'],
        ['What will follow', 'Planning revision']
      ]),
      fig('camp-hip-3-36', 'When half of the pelvis is missing, CT data become a model, and the model becomes an implant.', HIP('3.36', '197')),
      warn('A scan report is not a diagnosis. Meniscal tears, fluid and marrow changes are found in many people without pain.'),
      pearl('Test yourself before you sign: if this scan is normal, will I do something else? If not, do not order it.'),
      remember(['MRI FOR WET, CT FOR HARD', 'Marrow, muscle, cartilage and fluid: MRI. Bone, angle and crack: CT.']),
      link('/topic/painful-arthroplasty-guide', 'Painful joint step by step'), link('/tools/cockcroft-gault', 'Kidney function')
    ] }
  ]
});
