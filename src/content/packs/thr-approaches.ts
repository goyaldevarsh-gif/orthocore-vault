import { CAMPBELL_HIP_FIG as CAMPBELL, HKB_FIG as HKB, HOPPENFELD_FIG as HOPPENFELD } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const thrApproaches = pack({
  id: 'thr-approaches-guide', title: 'THR Approaches', place: 'hipSurgery', updated: '2026-12-23',
  summary: 'Four doors into the hip: posterior, direct lateral, anterolateral and direct anterior. What each one cuts, which nerve it risks, and how to close it',
  aliases: ['hip approaches', 'posterior approach hip', 'Southern approach', 'Moore approach', 'Kocher Langenbeck', 'Hardinge', 'direct lateral approach', 'transgluteal', 'Watson Jones', 'anterolateral approach', 'direct anterior approach', 'DAA', 'Smith Petersen', 'Hueter', 'posterior soft tissue repair', 'capsular repair', 'sciatic nerve hip', 'superior gluteal nerve', 'lateral femoral cutaneous nerve'],
  badges: ['Hoppenfeld', 'Campbell', 'AAOS 2023', 'Apley'],
  basis: 'Hoppenfeld, Surgical Exposures 4th ed. ch. 8 · Campbell ch. 3 · AAOS hip OA (2023) · Apley 10th ed. Table 19.3',
  tagline: 'No door is best. Each one pays with a different muscle and a different nerve. Know the price of yours.',
  stats: [
    ['None', 'Approach is better for every patient (AAOS)', 'info', 'Moderate evidence. The approach you do every week is safer than the one you saw in a video.'],
    ['4.5% → 0.4%', 'Dislocation before and after posterior repair', 'ok', 'A meta-analysis quoted in Campbell: about ten times fewer dislocations. The capsule and the rotators act as a sling behind the hip.'],
    ['5 cm', 'Never split the gluteus medius higher than this', 'danger', 'The superior gluteal nerve crosses there. If you cut it, the abductors anterior to the cut are paralysed.'],
    ['Up to 81%', 'Some numb skin after direct anterior', 'warn', 'The lateral cutaneous nerve of the thigh has variable branches in the way. It usually bothers little, but warn the patient.']
  ],
  look: ['Which muscle do I cut, which do I only move?', 'Which nerve lies nearest to my retractor?'],
  act: [
    ['Posterior: turn the hip inward before you cut the rotators.', 'The rotators stretch, and the cut moves away from the sciatic nerve.'],
    ['Lateral: put a stay suture at 5 cm above the trochanter.', 'It stops the split from running up into the nerve.'],
    ['Repair what you opened, onto bone.', 'A repaired posterior capsule prevents dislocation. A repaired medius prevents a limp.']
  ],
  flags: [
    ['Hip will not dislocate: do not twist harder.', 'You will break the femur. Release more capsule, remove the rim osteophytes, or cut the neck in place.'],
    ['Retractor over the anterior rim: tip on bone, never in the psoas.', 'The femoral nerve and vessels lie just in front.']
  ],
  numbers: ['Femoral nerve palsy: 0.2% overall, much more often with anterior approaches. About 75% recover.'],
  key: [
    ['Posterior: best view, abductors untouched.', 'Price: the posterior hip is opened, so the repair matters.'],
    ['Direct lateral (Hardinge): very stable.', 'Price: part of the gluteus medius is lifted off. Poor healing gives a limp.'],
    ['Direct anterior: goes between muscles and between nerves.', 'Price: hard access to the femur, a learning curve, and skin numbness.'],
    ['Anterolateral (Watson-Jones): between tensor and medius.', 'Both have the same nerve, the superior gluteal. So do not go too high.'],
    ['Anterior approach patients are a little faster in the first weeks.', 'After six weeks few studies find a difference (Campbell).'],
    ['The leg that hangs in a bag anteriorly, or posteriorly, must be planned when you drape.', 'You cannot change it after the incision.']
  ],
  glance: [
    cards('Four doors', ['CornerUpLeft', 'Posterior', 'Splits gluteus maximus. Cuts short rotators.', 'op'], ['ArrowLeftRight', 'Direct lateral', 'Lifts the anterior part of medius and vastus.', 'warn'], ['CornerUpRight', 'Anterolateral', 'Between tensor and medius.', 'info'], ['ArrowUp', 'Direct anterior', 'Between sartorius and tensor.', 'ok']),
    sequence('Posterior in one line', 'Skin', 'Fascia and maximus', 'Turn in', 'Rotators off', 'Capsule open', 'Dislocate', 'Cut neck', 'Repair at the end'),
    dodont(['Do the one you know', 'Feel for the sciatic nerve', 'Repair capsule and tendon to bone'], ['Dissect the nerve out by routine', 'Pull with the retractor on muscle', 'Force the dislocation'])
  ],
  mistakes: [
    ['Cutting the rotators with the hip straight and not turned', 'The cut comes close to the sciatic nerve, and the stumps are short.', 'Knee bent, hip turned inward, cut close to the femur.'],
    ['Split of the medius runs up while you pull', 'Superior gluteal nerve damage, a lasting limp.', 'Stay suture at 5 cm. Look at it again after each strong pull.'],
    ['Leaving the capsule open because the hip is stable on the table', 'It dislocates at home, on a low chair.', 'Repair the capsule and the rotators through holes in the trochanter.']
  ],
  from: 'Hoppenfeld ch. 8, pp. 404–457; Campbell ch. 3, pp. 206–213, 221–226, 255–260; Apley p. 562 and Table 19.3.',
  refs: ['hoppenfeld-exposures-hip', 'campbell-2021-ch3', 'aaos-hip-oa-2023', 'apley10-ch19'],
  verify: [
    'The approaches are described from Hoppenfeld and Campbell in short form. Read the full chapter and watch the operation before you do it.',
    'The figure 4.46% to 0.4% after posterior repair is from a meta-analysis quoted in Campbell.',
    'Numb skin after the direct anterior approach: “up to 81%” is the highest figure in Campbell. Other series are much lower.',
    'The four-row comparison table is our summary.'
  ],
  parts: [
    { id: 'compare', title: 'Compare the four doors', blocks: [
      fig('hkb-tha-approaches-axial', 'Three of the doors on one slice of the hip, seen from below. Anterior goes between the sartorius side and the tensor, anterolateral between tensor and medius, posterior through the maximus to the short rotators. Note the femoral vessels and nerve anteriorly, close to the anterior door.', HKB('https://hipandkneebook.com/tha-chapters/2017/3/13/basic-hip-surgical-approaches', 'THA chapters, Surgical approaches')),
      table('What does each one cost?', ['Approach', 'Goes through', 'Main risk'], [
        ['Posterior', 'Gluteus maximus split, short rotators cut', 'Sciatic nerve. Posterior dislocation'],
        ['Direct lateral', 'Anterior third of medius and vastus lifted', 'Superior gluteal nerve. Limp'],
        ['Anterolateral', 'Gap between tensor and medius', 'Femoral nerve under the retractor'],
        ['Direct anterior', 'Gap between sartorius and tensor', 'Skin nerve. Fracture of the trochanter']
      ], 'Hoppenfeld ch. 8; Campbell ch. 3; Apley Table 19.3.'),
      ifthen('Which one fits?', [
        ['You need the best view, difficult hip, old metal', 'Posterior', 'It can be extended up and down.'],
        ['High risk of dislocation: neck fracture, dementia', 'Direct lateral, or posterior with a strong repair', 'The posterior capsule stays closed in the lateral approach.'],
        ['Weak abductors already', 'Not the direct lateral', 'Do not cut the muscle that is already failing.'],
        ['Very obese or very muscular, stiff hip', 'Not the first direct anterior of your life', 'Getting to the femur is the hard part.']
      ], 'Our summary of Campbell ch. 3 and Hoppenfeld ch. 8.'),
      rec('AAOS 2023', 'There is no preferred surgical approach for hip replacement in symptomatic osteoarthritis.', 'aaos-hip-oa-2023', 'Moderate')
    ] },
    { id: 'posterior', title: 'Posterior, step by step', blocks: [
      p('The patient lies on the good side. The pelvis is locked. You stand behind.'),
      how(
        ['Skin: 10 to 15 cm, curved, centred on the posterior trochanter', 'The lower part follows the femur. The upper part curves posteriorly with the fibres of the maximus.', 'If the cut is too far forward, you cannot get the reamer in.'],
        ['Open the fascia lata, split the maximus', 'Split with fingers. Stop small vessels one by one.', 'The nerve of the muscle comes from its medial side, so a short split is safe.'],
        ['Find the sciatic nerve with a finger', 'Feel it on the rotators. Do not dissect it.', 'You need to know where it is, not to see it.'],
        ['Bend the knee, turn the hip inward', 'Clear the fat from the rotators.', 'This stretches the tendons and moves the cut away from the nerve.'],
        ['Tag and cut piriformis and obturator internus close to the bone', 'Stay sutures first. Lay the stumps back over the nerve.', 'The muscle now protects the nerve, and you have long ends to repair.'],
        ['Leave the quadratus if you can', 'Cut its upper part only if you need to.', 'An artery runs in it and bleeds.'],
        ['Open the capsule as a flap', 'Keep it for the repair.', 'It is the best part of the sling.'],
        ['Bend, adduct and gently turn in', 'Bone hook under the neck.', 'If it does not come, remove the rim and release more. Never twist.']
      ),
      fig('hopp-8-45', 'Skin incision, centred on the posterior part of the greater trochanter.', HOPPENFELD('8-45', '443')),
      fig('hopp-8-48', 'After the maximus is split, fat covers the short rotators. The sciatic nerve lies in this fat.', HOPPENFELD('8-48', '446')),
      quickFig('hopp-8-50', 'The key trick. Turn the hip inward: the rotators stretch, and the line of the cut moves away from the sciatic nerve.', HOPPENFELD('8-50', '448'))
    ], more: [
      fig('camp-hip-3-43-posterior-exposure', 'From skin to socket in five pictures.', CAMPBELL('3.43', '207')),
      fig('camp-hip-3-111', 'The repair. Capsule and rotators go back through holes in the trochanter. P piriformis, OI obturator internus, Q quadratus.', CAMPBELL('3.111', '259')),
      otTips('Campbell ch. 3, pp. 206–221; Hoppenfeld ch. 8.',
        ['Take your length mark now', 'Pin in the ilium and a mark on the trochanter, before you dislocate.'],
        ['Protrusio or a very stiff hip', 'Cut the neck in place and take the head out in pieces.'],
        ['Two sponges in, two sponges out', 'Count what goes behind the acetabulum.'],
        ['Close with the hip abducted 10 degrees', 'The fascia comes together without tension.'])
    ] },
    { id: 'lateral', title: 'Direct lateral and anterolateral', blocks: [
      p('Direct lateral: the anterior part of the gluteus medius and of the vastus lateralis are lifted together, like opening a page. The posterior part stays on the bone.'),
      how(
        ['Skin over the trochanter, straight', 'Open the fascia in the same line.', 'The trochanter is the middle of everything.'],
        ['Split the medius at its anterior third', 'Begin at the tip of the trochanter. Never go higher than 5 cm. Put a stay suture there.', 'The superior gluteal nerve crosses above.'],
        ['Go down into the vastus lateralis', 'Lift both as one anterior flap, off the bone.', 'A strong sleeve can be sewn back.'],
        ['Cut the tendon of the minimus, open the anterior capsule', 'Turn the leg out.', 'The hip dislocates to the front.'],
        ['Close with strong sutures to tendon or bone', 'Protect against active abduction as your unit does.', 'If the flap pulls off, the patient limps.']
      ),
      fig('camp-hip-3-106', 'The safe area. The branches of the superior gluteal nerve lie above it.', CAMPBELL('3.106', '256')),
      fig('hopp-8-36', 'Direct lateral. The split goes through the medius and continues into the vastus lateralis.', HOPPENFELD('8-36', '434')),
      fig('hopp-8-38', 'The anterior flap is lifted. The minimus and the capsule come into view.', HOPPENFELD('8-38', '435')),
      p('Anterolateral (Watson-Jones): you go anterior to the medius and posterior to the tensor. Nothing is split, but the medius is pulled hard, and part of it often has to be released.'),
      fig('hopp-8-22', 'Anterolateral. The gap between the tensor anteriorly and the medius posteriorly.', HOPPENFELD('8-22', '423')),
      warn('In front of the hip, count from the outside: nerve, artery, vein. The nerve is nearest to your retractor. So it is the one that suffers.')
    ] },
    { id: 'anterior', title: 'Direct anterior', blocks: [
      p('The patient lies supine. You pass between the sartorius (femoral nerve) and the tensor (superior gluteal nerve). No muscle is cut on the way in.'),
      how(
        ['Skin: start 3 cm below and 3 cm outside the anterior superior iliac spine', '8 to 12 cm, slightly outward.', 'Too medial, and you meet the skin nerve.'],
        ['Open the fascia over the belly of the tensor', 'Stay inside its sheath. Go medially with the finger.', 'The sheath protects the skin nerve.'],
        ['Find and seal the ascending vessels', 'They cross the lower part of the gap, in the fat.', 'If they tear and pull back, the bleeding is brisk.'],
        ['Retractors around the neck, open the capsule', 'One above, one below, one on the anterior rim under the rectus.', 'Bend the hip a little to relax the rectus.'],
        ['Cut the neck in place, take the head out', 'Often in two cuts.', 'It is easier and safer than dislocating.'],
        ['Femur: extend, adduct, turn out, lift with a hook', 'Release the capsule at the inside of the trochanter until the femur comes up.', 'Pulling without release breaks the trochanter.']
      ),
      fig('hopp-8-4', 'The gap between the sartorius and the tensor.', HOPPENFELD('8-4', '408')),
      pearl('With the patient supine, the pelvis does not roll and you can use the C-arm. This makes the cup angle easier to judge.')
    ] },
    { id: 'danger', title: 'Nerves and how to protect them', blocks: [
      table('Who is at risk where', ['Nerve', 'When', 'Protect it'], [
        ['Sciatic', 'Posterior approach, lengthening, haematoma', 'Turn in before you cut. Check tension after reduction'],
        ['Femoral', 'Retractor on the anterior rim', 'Tip on bone. Relax it when you do not need it'],
        ['Superior gluteal', 'Split of the medius', 'Below 5 cm, stay suture'],
        ['Lateral cutaneous', 'Direct anterior', 'Stay in the sheath of the tensor'],
        ['Obturator', 'Screws or retractor low anteriorly', 'No screw in the anteroinferior quadrant']
      ], 'Campbell ch. 3, pp. 208–212 and 254–257; Hoppenfeld ch. 8.'),
      facts(
        ['Nerve injury after a first hip replacement for arthritis: about 0.5%. In dysplasia 2.3%, in revision 3.5%.', 'Dysplastic legs are lengthened, and revisions have scar.'],
        ['After the operation, test the foot before the spinal is forgotten.', 'If it is weak, bend the knee, loosen the dressings and look for a haematoma.']
      ),
      remember(['TURN IN, then cut', 'Posterior approach: internal rotation protects the sciatic nerve.'], ['FIVE and stop', 'Never split the medius higher than 5 cm.'], ['OPEN it, CLOSE it', 'Each approach has one layer that must be repaired: posterior capsule, medius at the side.']),
      link('/topic/hip-anatomy-guide', 'Hip anatomy', 'The layers in pictures'),
      link('/topic/ot-setup-guide', 'OT setup', 'Position, drape and retractors'),
      link('/topic/thr-commandments', 'Commandments of THR'),
      link('/topic/trauma-approach-hip-femur-guide', 'Approaches: hip and femur (Hoppenfeld figures)'),
      link('/topic/trauma-approach-hip-femur-more-guide', 'Approaches: direct lateral and medial hip')
    ] }
  ]
});
