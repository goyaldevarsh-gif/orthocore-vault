import { CAMPBELL_FIG as CAMPBELL, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const tkrImplantDesigns = pack({
  id: 'tkr-implant-designs-guide', title: 'TKR Implants: CR, PS, UC and Constrained', place: 'kneeSurgery', updated: '2026-12-23',
  summary: 'Which knee for which patient: cruciate-retaining, posterior-stabilised, ultracongruent, mobile, constrained and hinged. With the main systems at a glance',
  aliases: ['CR knee', 'cruciate retaining', 'PS knee', 'posterior stabilised', 'posterior stabilized', 'ultracongruent', 'UC insert', 'deep dish', 'medial pivot', 'medial congruent', 'CCK', 'constrained condylar knee', 'TC3', 'LCCK', 'hinge knee', 'rotating hinge', 'mobile bearing', 'rotating platform', 'fixed bearing', 'implant constraint', 'cam post', 'Depuy', 'Zimmer', 'Stryker', 'Attune', 'Persona', 'NexGen', 'Triathlon', 'PFC Sigma', 'implant systems knee', 'femoral rollback', 'PCL'],
  badges: ['AAOS 2022', 'Campbell', 'Insall & Scott'],
  basis: 'AAOS 2022 · Campbell (2021) ch. 7, pp. 406–414 · Insall & Scott 6th ed. ch. 124, 136, 141, 142',
  tagline: 'Use the least constraint that makes the knee stable.',
  stats: [
    ['CR = PS', 'Same results in trials', 'ok', 'AAOS 2022, strong evidence. So choose by the ligament in front of you, and by what you do well.'],
    ['75%', 'More of the PCL released than this? Change to PS or deep dish', 'warn', 'Campbell, p. 449. What is left of the ligament cannot hold the tibia any more.'],
    ['70°', 'Bend at which the cam of the first PS knee met the post', 'info', 'From here on the implant pushes the femur back, as the PCL would do. Newer designs meet at other angles.'],
    ['Weakest MCL', 'decides the constraint', 'danger', 'No insert can replace a missing MCL except a constrained knee or a hinge.']
  ],
  look: ['PCL: whole, tight, or gone?', ['MCL and LCL: is there an end point?', 'The post of a PS knee gives no side support. If the ligament is gone, you need a wider post or a hinge.']],
  act: [
    ['Start with CR or PS. Go up only one step at a time.', 'Every step of constraint sends more force to the cement and the bone.'],
    ['Have the next level of constraint in the room.', 'Ligaments can be weaker than they looked in the clinic, and accidents happen.']
  ],
  flags: [
    ['Knee that bends backwards (recurvatum): a CCK will not hold it.', 'The post blocks side movement, not hyperextension. This needs a hinge.'],
    ['PS knee, loose in flexion: the femur can jump over the post.', 'The post is low. With an open flexion gap it slips over and locks in front.']
  ],
  numbers: ['PCL footprint: 5 to 10 mm below the plateau.', 'Joint line: more than 8 mm higher makes results worse.'],
  key: [
    ['CR keeps the ligament. PS replaces it with a cam and post. UC replaces it with a deep dish.', 'All three try to do the same job: stop the tibia from falling back.'],
    ['More constraint means more load on the fixation.', 'So constrained knees need stems.'],
    ['Patellar clunk belongs to PS knees.', 'Scar above the patella catches in the box when the knee straightens.'],
    ['A tight PCL is worse than no PCL.', 'It pulls the femur too far back, and the back of the insert wears out.'],
    ['Systems differ in shape and tools, not in proven results.', 'Trials that compare one modern design with another mostly find no difference that a patient can feel.']
  ],
  glance: [
    sequence('The ladder of constraint', 'CR', 'UC', 'PS', 'CCK', 'Rotating hinge'),
    cards('One line each', ['Link', 'CR', 'Your own PCL works', 'ok'], ['Disc', 'UC', 'A deep dish works', 'info'], ['Anchor', 'PS', 'Cam and post work', 'info'], ['ShieldAlert', 'CCK', 'A tall, wide post holds the sides', 'warn'], ['Lock', 'Hinge', 'Metal axis does it all', 'danger']),
    dodont(['Test the PCL after every CR trial', 'Use stems with a constrained insert', 'Know the slope of your system'], ['Use constraint to hide a poor balance', 'Use a CCK for recurvatum', 'Mix parts of two systems'])
  ],
  mistakes: [
    ['Leaving a tight PCL in a CR knee', 'The tray lifts in front, bending is stiff, the back of the insert wears.', 'Free it step by step, add slope if the system allows, or change to PS or UC.'],
    ['A thick, constrained insert for unequal gaps', 'It is stable on the table and loose within a few years.', 'Balance first. Constraint is for missing ligaments, not for missing balance.'],
    ['Cutting the PCL island by accident and going on as CR', 'Late instability in flexion.', 'Look at it, pull on it. If it is gone, open PS or UC.']
  ],
  from: 'Campbell ch. 7, pp. 406–414 and 449; Insall & Scott ch. 124, 136, 141 and 142; AAOS 2022.',
  refs: ['aaos-knee-surgical-2022', 'campbell-2021-ch7', 'insall-6e-ch124', 'insall-6e-ch136', 'insall-6e-ch141', 'insall-6e-ch142', 'kim-2020-radius', 'maker-triathlon', 'maker-attune', 'maker-persona', 'bcr-2021', 'bcr-2026', 'hkb-knee-atlas'],
  verify: [
    'The systems table uses the makers’ own public pages and brochures. These are claims of design, not proof of better results. Ask the company for the current technique guide before you use a system.',
    'Zimmer Biomet’s page did not name every insert (UC, PS). NexGen, Sigma and LCS facts come from the books and are older.',
    'Sizes, slopes and insert steps change. Check the technique guide in your theatre.',
    'Mobile bearing: Campbell quotes excellent long series and also newer studies with more revisions. Both are shown.',
    'The angle at which cam and post meet differs by design. 70 degrees is for the first Insall–Burstein knee.',
    'This page is brand-neutral. It is not advice to buy.'
  ],
  parts: [
    { id: 'pcl', title: 'CR, PS or UC', refs: ['campbell-2021-ch7', 'insall-6e-ch136', 'insall-6e-ch141', 'aaos-knee-surgical-2022'], blocks: [
      p('When the knee bends, the femur should roll back. If it does not, the bones hit each other behind and the bend stops. The PCL does this work in a normal knee. In a TKR somebody else may have to do it.'),
      quickFig('insall-141-1', 'Left, CR: with a weak PCL the tibia drops back and the femur hits early. Right, PS: cam and post push the femur back.', INSALL('141.1', '1546')),
      table('CR and PS side by side', ['', 'CR', 'PS'], [
        ['Who holds the tibia', 'Your own PCL', 'Cam and post'],
        ['Bone removed', 'Less', 'A box between the condyles'],
        ['Needs', 'Healthy, balanced PCL', 'Equal gaps, or it can jump'],
        ['Balance', 'PCL must be tuned', 'Easier, the PCL is out'],
        ['Special trouble', 'Tight PCL: wear behind. Late PCL failure', 'Clunk, post wear or fracture, jump'],
        ['Bend', 'Good', '2.4 degrees more on average']
      ], 'Insall & Scott ch. 136, pp. 1504–1506; Campbell ch. 7, pp. 407–410.'),
      facts(
        ['UC, also called deep dish: a high front lip holds the femur.', 'No box is cut, so bone is saved. Range, stairs and pain were the same as with PS (Campbell, p. 409).'],
        ['UC is the easy rescue when the PCL fails during a CR knee.', 'The same femoral component stays. Only the insert changes.']
      ),
      fig('campbell-7-5', 'Same femur, two inserts. A, deep dish with a high front. B, standard.', CAMPBELL('7.5', '409')),
      rec('AAOS 2022', 'Cruciate-retaining and posterior-stabilised designs give the same outcomes.', 'aaos-knee-surgical-2022', 'Strong'),
      ifthen('Which one today?', [
        ['PCL healthy, small deformity', 'CR or PS', 'Your habit decides.'],
        ['Old patella removal, rheumatoid knee, PCL gone', 'PS or UC', 'The PCL cannot be trusted. Rheumatoid knees still did well with CR in one series (95% good at 10.5 years).'],
        ['Large fixed deformity', 'PS is easier', 'The PCL is part of the tight tissue.'],
        ['PCL released by more than 75%', 'PS or UC', 'Campbell, p. 449.']
      ], 'Campbell ch. 7; Insall & Scott ch. 136.'),
      link('/topic/knee-biomechanics-guide', 'Rollback in a picture'),
    ], more: [
      fig('insall-136-5', 'An island of bone is left for the PCL.', INSALL('136.5', '1506')),
      fig('campbell-7-4', 'The first posterior-stabilised knee: post on the tibia, cam between the condyles.', CAMPBELL('7.4', '408')),
      fig('campbell-7-15', 'The argument against PS: the post passes force to the bone and cement.', CAMPBELL('7.15', '415')),
      fig('campbell-7-17', 'Flat insert: small contact, high pressure. Dished insert: large contact, low pressure.', CAMPBELL('7.17', '416')),
      facts(['Medial pivot: the inner side is a ball in a socket, the outer side is free to roll.', 'It copies the normal knee. Results are good, but not clearly better.'])
    ] },
    { id: 'mobile', title: 'Fixed or mobile insert', refs: ['campbell-2021-ch7', 'insall-6e-ch142'], blocks: [
      p('In a mobile knee the plastic can turn on a polished tray. Two smooth surfaces share the movement, so the pressure is lower. That is the idea.'),
      table('Idea and reality', ['', 'Fixed', 'Mobile'], [
        ['Contact area', 'Smaller', 'Larger'],
        ['Small error in tray rotation', 'Stays an error', 'The insert can turn and hide it'],
        ['Special trouble', 'Wear on the back side', 'The insert can spin out'],
        ['Long series', 'Excellent', '98 to 100% at 9 to 20 years (LCS)'],
        ['Trials', 'Same', 'Same, and some newer studies show more revisions']
      ], 'Campbell ch. 7, p. 411; Insall & Scott ch. 142.'),
      quickFig('insall-142-5', 'Spin-out: the insert has turned sideways, because the flexion gap was loose.', INSALL('142.5', '1569')),
      facts(['A mobile insert does not forgive loose gaps.', 'The insert is held only by pressure from both ligaments.'])
    ], more: [fig('insall-142-1', 'Contact areas of six mobile designs. Blue is low pressure, red is high.', INSALL('142.1', '1567'))] },
    { id: 'bcr', title: 'Both cruciates kept', refs: ['bcr-2021', 'bcr-2026'], blocks: [
      p('Every common knee replacement removes the ACL. A bicruciate-retaining knee (BCR) keeps both cruciates, so that the knee moves more like your own.'),
      table('BCR in five lines', ['Question', 'Answer'], [
        ['Who?', 'Healthy ACL, small deformity, good movement before surgery'],
        ['How is the tray different?', 'Open in the middle, for the bone island that holds the ACL'],
        ['What is hard?', 'Exact cuts and balance. The first generation failed often'],
        ['Results today', '62 of 1,087 knees revised (5.7%) after a mean of only 2.6 years'],
        ['Place today', 'An option for a few, in trained hands. Not a routine knee']
      ], 'Sabatini 2021 (review); Kompala 2026 (13 studies). The last line is our reading.'),
      link('/topic/adv-uka-guide', 'Half knee', 'The more common way to keep both cruciates')
    ] },
    { id: 'constrained', title: 'Constrained and hinged', refs: ['campbell-2021-ch7', 'insall-6e-ch124'], blocks: [
      quickFig('campbell-7-9', 'CCK: the tall, wide post fills the box and stops the knee from opening sideways.', CAMPBELL('7.9', '410')),
      table('Two strong knees', ['', 'CCK (wide post)', 'Rotating hinge'], [
        ['Holds', 'Side to side, some rotation', 'Everything, also hyperextension'],
        ['Linked?', 'No', 'Yes, by an axis'],
        ['Use for', 'Weak MCL, severe valgus in old age, revision', 'No MCL, very unequal gaps, recurvatum, muscle disease, tumour'],
        ['Stems', 'Advised', 'Always'],
        ['Results', 'First knees: 97.6% at 10 years (127 knees)', 'More loosening, infection and breakage'],
        ['Cannot do', 'Stop a knee that bends backwards', 'Protect the bone from force']
      ], 'Campbell ch. 7, pp. 410–414; Insall & Scott ch. 124, pp. 1395–1396.'),
      fig('campbell-7-11', 'A rotating hinge with long stems.', CAMPBELL('7.11', '413')),
      warn('Constraint buys stability today and pays with load on the bone. In a young patient, repair the ligament and use less constraint if you can.')
    ], more: [
      fig('insall-124-44', 'A constrained condylar knee with stems.', INSALL('124.44', '1395')),
      fig('insall-124-47', 'A rotating hinge from the front and from the side.', INSALL('124.47', '1396')),
      fig('campbell-7-94', 'A modular system: inserts, wedges and stems that fit one another.', CAMPBELL('7.94', '475')),
      link('/topic/constraint-principles-guide', 'Which ligament is missing, and what it needs'),
    ] },
    { id: 'systems', title: 'DePuy, Zimmer, Stryker at a glance', refs: ['maker-triathlon', 'maker-attune', 'maker-persona', 'kim-2020-radius', 'campbell-2021-ch7', 'insall-6e-ch124'], blocks: [
      p('In theatre you will hear names, not letters. This table tells you what each maker says is special. The steps of a knee replacement stay the same in all of them.'),
      table('What each maker says is special', ['Maker and system', 'The idea', 'Inserts and options'], [
        ['DePuy Synthes (J&J): PFC Sigma, then Attune', 'Attune: the femoral curve gets smaller little by little, to keep mid-flexion steady', 'CR and PS. Fixed and rotating platform. Cementless with a porous cone and four pegs'],
        ['Zimmer Biomet: NexGen, then Persona', 'Persona: a tray shaped like the tibia, left and right. Femur in 2 mm steps, standard and narrow', 'Insert in 1 mm steps. Medial congruent, up to constrained PS. Cemented or trabecular metal'],
        ['Stryker: Triathlon', 'One radius for the femur in active bending, for an even ligament pull', 'CR, CS (higher front lip), PS, TS (constrained). Cemented or 3D-printed porous tray']
      ], 'Makers’ public pages and brochures (see references), read in December 2026; Campbell ch. 7, p. 424 for the porous tray.'),
      facts(
        ['Single radius or many? No difference in trials.', 'Nine randomised trials with 938 patients: same scores, same bend, same complications (Kim 2020).'],
        ['Learn the four numbers of your own system.', 'Built-in rotation of the cutting block, slope built into the insert, thickness of the distal femur, thinnest insert. These change your cuts.'],
        ['Anterior or posterior referencing?', 'Anterior (from the front): no notch, but the flexion gap changes with the size. Posterior (from the back): the flexion gap stays, but a smaller size can notch in front (Campbell p. 441). Find out which one your set uses.']
      ),
      table('Same thing, other name', ['You want', 'Names in the sources'], [
        ['Dished insert without a box', 'Stryker: CS. Zimmer Biomet: Medial Congruent'],
        ['Constrained insert', 'DePuy: TC3. Zimmer: LCCK, and CPS in Persona. Stryker: TS'],
        ['Rotating hinge', 'DePuy: S-ROM Noiles. Stryker: Kinematic Rotating Hinge (older)']
      ], 'Insall & Scott ch. 124; Campbell ch. 7; makers’ pages. Names change, so check with the company.')
    ], more: [pearl('A good surgeon with an average system beats an average surgeon with the newest system.')] },
    { id: 'seat', title: 'Seat the femur and the tray', refs: ['campbell-2021-ch7', 'scott-tka-3e-ch2', 'insall-6e-ch150'], blocks: [
      table('Two parts, five questions', ['', 'Femoral component', 'Tibial tray'], [
        ['Rotation', 'About 3 degrees out from the back of the condyles. Check the AP line and the epicondyles', 'Centre on the inner third of the tubercle'],
        ['Side to side', 'Towards the outer side, no overhang', 'Best cover, no overhang. The front inner edge is the painful one'],
        ['Angle', '5 to 7 degrees of valgus to the shaft', 'Square to the shaft. Slope as the system asks'],
        ['Size', 'Between sizes: the nearer one, smaller if it overhangs. Do not notch', 'Between sizes: smaller'],
        ['Seated?', 'No gap at the chamfers. Look from the side', 'Flat all round. No rocking']
      ], 'Campbell ch. 7, pp. 417–418 and 439–442; Scott ch. 2; Insall & Scott ch. 150.'),
      how(
        ['Tray: put the trial on', 'Cover the hard bone of the rim.', 'Soft bone in the middle does not carry the load.'],
        ['Turn it', 'Front centre to the inner third of the tubercle.', 'A tray turned in pushes the tubercle outwards, and the patella with it.'],
        ['Check in full extension', 'Tray under femur, foot in line.'],
        ['Mark it, then make the keel', 'Two pin marks or a diathermy line.', 'The final tray must go into the same place.'],
        ['Femur: push it to the outer side', 'Flush with the lateral edge.', 'This helps the patella to run in the groove.'],
        ['Hit straight', 'In line with the femur, not from the front.', 'From the front the component tips into flexion.']
      ),
      otTips('Scott ch. 2; Campbell ch. 7.',
        ['Cover or rotation?', 'If you cannot have both, choose rotation. Then take a smaller tray.'],
        ['Look at the back outer corner', 'Overhang here rubs the popliteus.'],
        ['Final differs from trial?', 'Bone left at a chamfer, or the femur was hit into flexion.']
      ),
      link('/topic/tka-component-rotation', 'Rotation, in detail', 'Landmarks with pictures'),
      link('/topic/tka-bone-cuts-alignment', 'Why each cut')
    ], more: [remember(['OUT, IN, OUT', 'Femur a little OUT in rotation. Tray never IN. Both placed to the OUTer side.'])] }
  ]
});
