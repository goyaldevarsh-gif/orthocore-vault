import { MCRAE_FIG, RWC9_CH } from '../courtesy';
import { cards, dodont, fig, how, ifthen, link, pack, quickFig, sequence, table, warn } from './kit';

const FEM = (f: string, page: string) => `${RWC9_CH(24, 'Femoral Shaft Fractures', 'Flynn JM, Skaggs DL')} Figure ${f}, p. ${page}.`;
const FORE = (f: string, page: string) => `${RWC9_CH(9, 'Diaphyseal Radius and Ulna Fractures', 'Mehlman CT, Wall EJ')} Figure ${f}, p. ${page}.`;

export const traumaEsin = pack({
  id: 'trauma-esin-steps-guide', title: 'Elastic Nailing (ESIN) in Children: Steps for Femur and Forearm', place: 'traumaImplants', updated: '2027-01-01',
  summary: 'Elastic stable intramedullary nailing step by step: nail size (40% of canal), entry points, prebend, two nails of equal size, passing across the fracture, cutting the ends, aftercare and removal, for the femur and for both-bone forearm',
  aliases: ['ESIN', 'elastic stable intramedullary nailing', 'TEN', 'titanium elastic nail', 'flexible nailing', 'flexible intramedullary nails', 'Nancy nail', 'Metaizeau', 'elastic nail femur child', 'elastic nail forearm', 'end cap elastic nail', 'shoehorn technique', 'rod rut', 'nail too long bursitis knee', 'bachon ka femur nail', 'child femur nailing steps', 'forearm nailing in children'],
  badges: ['Rockwood and Wilkins 9e ch. 9 and 24, AO Principles 4.4'],
  basis: 'Rockwood and Wilkins Fractures in Children 9e, ch. 24 (femoral shaft: flexible nail technique) and ch. 9 (forearm: ESIN key steps, shoehorn, rod rut); AO Principles 3e ch. 4.4',
  tagline: 'Two equal nails, each about 40% of the narrowest canal, prebent in one smooth curve with the summit at the fracture. Enter in the metaphysis away from the physis, cross the fracture, and leave the ends short but removable.',
  stats: [
    ['40%', 'Each nail is about 40% of the narrowest canal diameter', 'op', 'Rockwood and Wilkins 9e ch. 24: narrowest canal 1 cm gives 4 mm nails.'],
    ['4 mm', 'Usual femoral nail (3.5 mm in small children)', 'info', 'Rockwood and Wilkins 9e ch. 24, key surgical steps.'],
    ['2.5 to 3 cm', 'Femoral entry site above the distal physis', 'warn', 'Rockwood and Wilkins 9e ch. 24: open the metaphysis 2.5 to 3 cm proximal to the distal femoral physis.'],
    ['1.5 to 2.5 mm', 'Forearm nail diameter; 1 cm above the radial physis', 'op', 'Rockwood and Wilkins 9e ch. 9.']
  ],
  look: [
    ['Age 5 to 11, under 50 kg, length-stable femur fracture in the middle 80% of the shaft: the ideal case. Unstable patterns can be nailed but shortening and angular malunion are commoner; add a spica or an end cap.', 'Rockwood and Wilkins 9e ch. 24.'],
    ['Measure the narrowest canal diameter and multiply by 0.4. Two nails must fit side by side.', 'Rockwood and Wilkins 9e ch. 24.'],
  ],
  act: [
    ['Femur: fracture table with the injured leg in traction, no tourniquet; fluoroscope opposite the surgeon. Reduce as far as possible before you make incisions.', 'Rockwood and Wilkins 9e ch. 24.'],
    ['Make medial and lateral 2 to 3 cm incisions at the level of the entry hole. Open the cortex with a drill slightly larger than the nail, first perpendicular, then angled steeply oblique.', 'Rockwood and Wilkins 9e ch. 24, Fig. 24-17.'],
    ['Measure from the insertion hole to the fracture and bend each nail gently, with the summit of the curve at the fracture and the two curves in opposite directions.', 'Rockwood and Wilkins 9e ch. 24, Figs 24-17 and 24-18.']
  ],
  flags: [
    ['Nails of unequal size or a different curve pull the fracture into angulation.', 'Rockwood and Wilkins 9e ch. 24.'],
    ['Persisting too many closed attempts at a forearm nailing: compartment syndrome. Convert to a small open reduction early.', 'Rockwood and Wilkins 9e ch. 9.']
  ],
  numbers: ['Nail = 40% of narrowest canal', 'Femur entry 2.5 to 3 cm above physis', 'Forearm entry 1 cm above physis', 'Pull back 2 cm, cut, tap in'],
  key: [
    ['Stability comes from the spring of two prebent nails spread in the metaphysis and diaphysis (three-point fixation). The nails are an internal splint, not a rigid lock.', 'Rockwood and Wilkins 9e ch. 24, Fig. 24-18; ch. 9.'],
    ['Pass the harder nail across the fracture first. If the easy one goes first it can hold the fragments so that the second cannot be passed.', 'Rockwood and Wilkins 9e ch. 24.'],
    ['Cut the nail ends so they lie next to the metaphysis, exposed just enough for removal. Do not bend the tip away from the bone: it irritates the soft tissues and the knee.', 'Rockwood and Wilkins 9e ch. 24.'],
    ['Forearm: fix both bones; fix the radius first, because it is harder to nail and harder to open. Leave the radial nail perched 1 cm across, then do the ulna.', 'Rockwood and Wilkins 9e ch. 9.'],
    ['Remove after full healing and recorticalisation: femoral nails at 6 to 12 months; forearm nails at about 6 months as AO gives, though originators waited a year after refractures.', 'Rockwood and Wilkins 9e ch. 24 and ch. 9; AO Principles ch. 4.4.']
  ],
  glance: [
    cards('Femur or forearm', ['Bone', 'Femur', '2 nails of 40% canal each, medial and lateral entry 2.5 to 3 cm above the physis', 'info'], ['Hand', 'Forearm', '1.5 to 2.5 mm nails, radius first (Lister or first compartment), ulna below the olecranon', 'op'], ['Timer', 'Remove', '6 to 12 months (femur); about 6 months (forearm, AO)', 'ok']),
    sequence('ESIN, in order', 'Reduce and position', 'Choose nail size (40%)', 'Incisions and entry holes', 'Prebend the nails', 'Pass the harder nail first', 'Cross the fracture, check on image', 'Pull back, cut, tap in'),
    dodont(['Two nails of the same size and curve', 'Summit of the curve at the fracture', 'Entry away from the physis'], ['Bend the exposed tip away from the bone', 'Use nails over 50 kg or in a very unstable pattern without end caps or spica', 'Keep forcing a closed forearm reduction'])
  ],
  mistakes: [
    ['Nails too thin or of different sizes', 'Malunion and shortening; the nails wind round each other.', 'Use the largest size that lets two nails fit: 40% of the narrowest canal, same size each (Rockwood and Wilkins ch. 24).'],
    ['Leaving the nail ends long or bending them out', 'Painful bursa, limited knee flexion, skin breakdown.', 'Cut the ends and tap them in so they lie at the metaphysis.'],
    ['Tip jammed in a rut', 'The rod will not advance; forcing it fractures bone.', 'Back it out 5 mm, rotate 90 degrees, advance again (rod rut, ch. 9).']
  ],
  from: 'Rockwood and Wilkins Fractures in Children 9e (Wolters Kluwer), ch. 24 (femoral shaft) and ch. 9 (forearm and wrist); AO Principles of Fracture Management 3e ch. 4.4.',
  refs: ['rwc9-ch24', 'rwc9-ch9', 'aop3-4-4'],
  verify: [
    'Numbers for the femur (40% rule, 4 mm and 3.5 mm nails, 2.5 to 3 cm entry, 30 degree bend, pull back 2 cm) are from the chapter key steps. Different brands give their own diameters and entry distances; check the system chart.',
    'Rockwood and Wilkins says nails come out 6 to 12 months after a femur fracture; AO says elastic nails in the forearm come out at 6 months; the original forearm authors waited one year after refractures. All three are shown.',
    'The end cap, weight limit and adolescent lateral nail are on the paediatric femoral shaft page and are not repeated here.'
  ],
  parts: [
    { id: 'femur', title: 'Femur: the steps', refs: ['rwc9-ch24'], blocks: [
      quickFig('tr-esin-femur-entry', 'A drill slightly larger than the nail opens the cortex, first perpendicular then sharply oblique (A, B). The contoured nails follow the drill track (C) and the second nail is passed the same way (D).', FEM('24-17', '1481')),
      how(
        ['Table and reduction', 'Fracture table, injured leg in traction, well leg abducted (avoid lithotomy: well-leg compartment syndrome). Reduce as far as possible before the incisions. No tourniquet.'],
        ['Nail size', 'Narrowest canal diameter times 0.4. Most children get two 4 mm nails; 3.5 mm in smaller children. As large as possible, both the same.'],
        ['Incisions and entry', 'Medial and lateral 2 to 3 cm incisions, the proximal end at or just distal to the entry hole, which is 2.5 to 3 cm above the distal femoral physis. Drill or awl, then angle steeply in the frontal plane.'],
        ['Prebend', 'Measure from the entry to the fracture and put a gentle 30 degree bend in each nail. A second bend near the tip helps it clear the opposite cortex. The curve must be even, with the summit at the fracture.'],
        ['Pass the nails', 'The nail glances off the opposite cortex and rises in the canal. Put both rods up to the fracture, optimise the reduction, then cross with the harder one first. Drive one toward the femoral neck and the other toward the greater trochanter, and do not wind one round the other.'],
        ['Check and finish', 'Look at the reduction before seating the nails. Pull back about 2 cm, cut the ends, drive them back so they lie at the metaphysis and stay removable.']
      )
    ], more: [
      table('Troubleshooting', ['Problem', 'Fix'], [
        ['Nail will not advance: tip is in a rut', 'Back up 5 mm and rotate the tip away from the rut; then pass again (Fig. 9-31 in the forearm chapter)'],
        ['Fracture translated, nail misses the far fragment', 'Pull back to the fracture, rotate 90 to 180 degrees and retry'],
        ['Still 100% translated', 'Shoehorn: a 2 mm K-wire into the fracture, lever the ends into line, pass the nail'],
        ['Butterfly or long spiral: shortening risk', 'End caps (AO) or a one-leg spica for 4 to 6 weeks']
      ], 'Rockwood and Wilkins 9e ch. 9 and ch. 24; AO Principles ch. 4.4.'),
      warn('Aftercare: knee immobiliser early; length-unstable fractures in a spica for about 4 to 6 weeks until callus shows; stable ones touch-down weight-bearing as comfort allows, full weight-bearing by about 6 weeks. No forceful knee bending, which increases fracture motion and quadriceps spasm. Remove at 6 to 12 months.')
    ] },
    { id: 'forearm', title: 'Forearm: the steps', refs: ['rwc9-ch9'], blocks: [
      quickFig('tr-esin-forearm-metaizeau', 'Metaizeau technique: the prebent rod is passed across the fracture, and the radial rod is twisted 180 degrees to restore the radial bow.', FORE('9-25', '519')),
      how(
        ['Set-up', 'Supine, arm on a hand table, a wide strap in the axilla for traction, tourniquet high on the arm. One screen opposite the anaesthetist, one caudal to the arm.'],
        ['Radius first', 'Both bones are nailed. The radius is harder to nail and harder to open, so it goes first. Use a 1 to 2 cm incision about 1 cm proximal to the physis, either between the second and third dorsal compartments (Lister) or through the first compartment. Protect the superficial radial nerve and tendons. Open the cortex with an awl.'],
        ['Nail the radius', 'Use 2 to 2.5 mm nails. Insert with an oscillating twist. Advance to the fracture, pull traction, align the ends, cross the fracture and stop about 1 cm beyond: the radial nail stays perched so the ulna can still move.'],
        ['Ulna', 'Enter about 3 cm distal to the olecranon tip, about 4 mm lateral to the posterior crest, with a 3 to 4 mm percutaneous incision; avoid the radial head. Pass the nail as for the radius; stop 1 cm short of the distal physis.'],
        ['Bend, rotate, cut', 'Put about a 45 degree bend in each rod where it enters the bone, do not lever against the bone. Rotate the radial rod so its bow follows the natural radial bow. Cut the ends close to the bone, leaving about 3 mm outside for removal.']
      )
    ], more: [
      fig('tr-pd-tens', 'TENS nailing of a both-bones fracture. The orange circles are the nail entry points.', MCRAE_FIG(24, 'Upper limb paediatric trauma', '24.17', '590')),
      table('Troubleshooting', ['Problem', 'Fix'], [
        ['Rod stuck', 'Tap back 5 mm, rotate the tip, advance again'],
        ['Will not cross after several tries', 'Pull back, rotate 90 degrees, retry; then shoehorn K-wire; then a 2 to 4 cm open reduction with bone clamps (Henry approach, protect the posterior interosseous nerve)'],
        ['EPL at risk', 'If you used the Lister approach, make sure the EPL tendon does not rub on the protruding nail end'],
        ['Rate of refracture with nails in place', 'Warn the family; immobilise as the surgeon advises']
      ], 'Rockwood and Wilkins 9e ch. 9.'),
      warn('Do not spend a long time on closed attempts. Persistent attempts have been linked to compartment syndrome; go early to a small open reduction.')
    ] },
    { id: 'choose', title: 'Which one, and when: ESIN, spica, plate, fixator', refs: ['rwc9-ch24', 'rwc9-ch9', 'aop3-4-4'], blocks: [
      ifthen('Which one, and when', [
        ['Femur, 5 to 11 years, under 50 kg, length-stable', 'Two elastic nails (ESIN)', 'Rockwood and Wilkins 9e ch. 24.'],
        ['Femur, length-unstable (long spiral, comminuted)', 'ESIN plus end caps, or ESIN with a spica for 4 to 6 weeks', 'Rockwood and Wilkins 9e ch. 24; AO Principles ch. 4.4.'],
        ['Femur, over about 50 kg or age 11 to 12', 'Adolescent lateral nail, submuscular plate or fixator; not elastic nails alone', 'AO Principles ch. 4.4.'],
        ['Forearm, both bones, displaced, over 7 years, oblique or unstable', 'ESIN of both bones', 'Rockwood and Wilkins 9e ch. 9 (Bellemans).'],
        ['Forearm, cannot pass the nail after several attempts', 'Small open reduction', 'Rockwood and Wilkins 9e ch. 9.']
      ], 'Rockwood and Wilkins 9e ch. 9 and 24; AO Principles ch. 4.4.'),
      link('/topic/trauma-paeds-femur-guide', 'Child femoral shaft fractures', 'Age bands, spica, end caps, adolescents'),
      link('/topic/trauma-paeds-forearm-guide', 'Child forearm fractures', 'Where ESIN fits the forearm decision'),
      link('/topic/trauma-nail-technique-guide', 'Nailing technique (adult)', 'Reamers and entry points')
    ] }
  ]
});
