import { CAMPBELL_HIP_FIG as CAMPBELL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const thrStem = pack({
  id: 'thr-stem-guide', title: 'The Stem: Canal Preparation and Types', place: 'hipSurgery', updated: '2026-12-23',
  summary: 'Open the canal in the right place, broach without a crack, know when it is stable, and choose between six shapes of cementless stem',
  aliases: ['femoral stem', 'femoral preparation', 'canal preparation cementless', 'broaching', 'rasping', 'stem types', 'cementless stem types', 'Khanuja Mont classification', 'single wedge stem', 'tapered wedge', 'dual wedge', 'fit and fill', 'proximally coated stem', 'extensively coated stem', 'fully coated stem', 'modular stem', 'S-ROM', 'anatomic stem', 'short stem', 'Corail', 'Taperloc', 'Accolade', 'Exeter', 'CPT stem', 'Alloclassic', 'Wagner', 'varus stem', 'calcar crack', 'cerclage wire', 'intraoperative fracture femur', 'stem anteversion', 'Dorr'],
  badges: ['Campbell', 'Khanuja 2022', 'Apley'],
  basis: 'Campbell ch. 3, pp. 184–192, 212–217 and 263–265 · Khanuja et al. 2022 · Apley 10th ed. ch. 19',
  tagline: 'Start far enough back and out. Follow the neck. Hit evenly. When it stops, you stop.',
  stats: [
    ['Back and out', 'Where the canal begins', 'op', 'Enter at the piriformis fossa, a little behind and outside the middle of the cut neck. A door in the middle leads to varus.'],
    ['5–15°', 'Anteversion of the stem', 'info', 'Judge it against the shin with the knee at 90 degrees. The shin is your plumb line.'],
    ['3%', 'Femur cracks during a first cementless stem', 'danger', 'With all first stems together it is 1.7%. Women, old age and cementless stems have more risk (Campbell).'],
    ['Six', 'Shapes of cementless stem', 'info', 'The shape decides where the stem holds, and so how you prepare the canal.']
  ],
  look: ['Funnel, normal or stovepipe canal (Dorr A, B, C).', 'Trochanter tip against the centre of the head on the trial.'],
  act: [
    ['Take the lateral bone away first: box chisel, then work into the trochanter.', 'This remnant pushes each instrument into varus.'],
    ['Point the instruments at the medial femoral condyle.', 'Then they run in line with the shaft.'],
    ['Test the last broach: does it sink, does it turn?', 'Bone grows into a stem only when it does not move.']
  ],
  flags: [
    ['Pitch changes suddenly or the broach drops: think of a crack.', 'Leave the broach in and look at the whole neck and down. When the broach is out, the crack closes and looks shorter than it is.'],
    ['Broach stops, but the plan says a bigger size: do not hit harder.', 'It is in varus, or the canal is too narrow below. Hitting harder splits the bone.']
  ],
  numbers: ['Stiffness grows with the fourth power of the diameter: a thick stem takes the load away from the upper bone.'],
  key: [
    ['Cementless needs two things: no movement on day one, and contact with living bone.', 'If one is missing, scar grows in place of bone.'],
    ['Follow the natural turn of the neck. Do not add your own.', 'If you turn the broach more than the neck, you get a stem that is too small and turns back under load.'],
    ['Funnel canal: a stem that jams at the tip is not fixed.', 'It must hold at the top. Choose a slim tip or ream below.'],
    ['Stovepipe canal, thin bone, over 75: think of cement.', 'Registries show more fractures around cementless stems in this group.'],
    ['A crack that stops above the lesser trochanter: wire, then stem.', 'The wire must get tighter as the stem goes down.'],
    ['Head: clean, dry taper, one blow.', 'Blood or a scratch on the taper starts corrosion. Never mix heads and stems from different makers.']
  ],
  glance: [
    sequence('Canal in one line', 'Shin vertical', 'Box chisel', 'Canal finder', 'Lateralise', 'Broach small to big', 'Turn test', 'Calcar', 'Trial'),
    cards('Where does it hold?', ['ArrowUp', 'Top', 'Single and double wedge', 'ok'], ['ArrowLeftRight', 'Middle', 'Tapered cone or square', 'info'], ['ArrowDown', 'Whole length', 'Fully coated cylinder', 'warn'], ['Layers', 'Two pieces', 'Modular sleeve and stem', 'info']),
    dodont(['Even blows', 'Stop when it stops', 'Wire early if the bone is thin'], ['Ream with the shin not vertical', 'Turn the broach to correct the cup', 'Leave a crack because it looks small'])
  ],
  mistakes: [
    ['Entry in the middle of the cut neck', 'Stem in varus and too small. It sinks.', 'Go back and out. Remove the lateral neck completely.'],
    ['Hitting harder when the broach stops', 'Split calcar.', 'Check direction and rotation. Go back one size, ream if the canal is narrow.'],
    ['Seeing a small crack and leaving it', 'The stem sinks and the hip gets short or dislocates.', 'Expose it to its end, wire, test again.']
  ],
  from: 'Campbell ch. 3, pp. 184–192, 212–217, 263–265; Khanuja 2022; Apley pp. 563–565.',
  refs: ['campbell-2021-ch3', 'khanuja-2022-stems', 'apley10-ch19', 'noble-1988', 'pennington-2013'],
  verify: [
    'The six types are those of Khanuja, Vakil, Goddard and Mont, as printed in Campbell. The original paper was not opened.',
    'Systems table: from Campbell’s figures and a national comparison of brands in England (Pennington 2013). Examples only. No brand is recommended. Check the technique guide of your own system.',
    'Extensively coated stem: Campbell’s advice to under-ream by 0.5 mm is for one type of stem. Your system may say something else.',
    'Short stems: Campbell writes that the data are limited.'
  ],
  parts: [
    { id: 'canal', title: 'Prepare the canal', blocks: [
      p('The femur is a pipe with a bend at the top. You want to come in along the pipe, not along the bend.'),
      how(
        ['Bring the femur up', 'From behind: hip bent, turned in, adducted, shin vertical. Broad flat elevator under the femur.', 'You need a straight road. Skin and muscle must not push the handle.'],
        ['Box chisel at the back and outer part of the neck', 'Take out the rest of the lateral neck.', 'This is the door.'],
        ['Canal finder by hand', 'Tip toward the medial femoral condyle.', 'It should slide. If it stops, you are touching cortex.'],
        ['Work into the trochanter', 'Reamer or side-cutting rasp.', 'So that the broach stands straight.'],
        ['Ream only if your stem needs it', 'Single wedge: broach only. Cylinder: ream.', 'The shape of the stem decides.'],
        ['Broach: begin two sizes small', 'Push the handle outward. Turn the medial side toward the floor for 5 to 15 degrees of anteversion.', 'Follow the axis of the neck.'],
        ['Go up one size at a time, even blows', 'It should move a little with each blow.', 'No movement means stop, not harder.'],
        ['Turn test', 'Try to twist the broach backward. Watch the gap to the bone.', 'If it turns, take the next size.']
      ),
      quickFig('camp-hip-3-53-broaching', 'Push the broach handle to the outer side while you hit. This keeps the stem out of varus.', CAMPBELL('3.53', '215')),
      fig('camp-hip-3-54-stem-version', 'A: in line with the neck, the largest stem fits. B: turned too much, the stem is small and will turn back.', CAMPBELL('3.54', '216')),
      link('/topic/cementing-guide', 'Canal for a cemented stem', 'Keep cancellous bone, wash, dry, plug')
    ], more: [
      fig('camp-hip-3-55-calcar', 'Plane the calcar only if the stem has a collar.', CAMPBELL('3.55', '216')),
      fig('camp-hip-3-114-version-114', 'How to read stem version. Knee at 90 degrees: compare the neck with the shin.', CAMPBELL('3.114', '261')),
      otTips('Campbell ch. 3, pp. 212–217.',
        ['Thin or weak bone', 'Put a wire above the lesser trochanter before you broach.'],
        ['Mark the shoulder', 'Mark on the trochanter how deep the last broach was. The stem must reach the same place.'],
        ['Collar a little proud', 'If the stem does not go down fully, leave it. Do not break the femur for two millimetres.'],
        ['Stem went deeper than the broach', 'Do the trial again with a longer neck.'])
    ] },
    { id: 'types', title: 'Six shapes of cementless stem', blocks: [
      table('Khanuja and Mont types', ['Type', 'Holds where', 'Prepare and use'], [
        ['1 Single wedge', 'Top, side to side only', 'Broach only. Dorr B and C. Slim tip for Dorr A'],
        ['2 Double wedge', 'Top, in both planes', 'Ream, then broach. Good in Dorr A'],
        ['3 Tapered: cone, fluted cone or square', 'Where the funnel meets the shaft', 'Ream or broach. Fluted: revision. Square: primary'],
        ['4 Extensively coated cylinder', 'Whole length', 'Ream. Not good in Dorr C: it needs a very thick stem'],
        ['5 Modular: sleeve and stem', 'Top and bottom, separately', 'Ream both. Twisted femur, dysplasia'],
        ['6 Anatomic: curved, left and right', 'Fills the natural bend', 'Over-ream a little. Less used today']
      ], 'Campbell ch. 3, pp. 189–192.'),
      fig('camp-hip-3-21-taperloc', 'Type 1, single wedge. Wide from the side, flat from the front. C is a shorter version.', CAMPBELL('3.21', '190')),
      fig('camp-hip-3-22-synergy', 'Type 2, double wedge. It narrows in both planes, with grooves against turning.', CAMPBELL('3.22', '191')),
      fig('camp-hip-3-24-alloclassic', 'Type 3, square. Four corners bite into the shaft.', CAMPBELL('3.24', '191')),
      fig('camp-hip-3-25-aml', 'Type 4, extensively coated. A for first operations, B and C long versions for revision.', CAMPBELL('3.25', '191')),
      fig('camp-hip-3-26-srom', 'Type 5, modular. The stem can be turned inside the sleeve to correct a twisted femur.', CAMPBELL('3.26', '192')),
      fig('camp-hip-3-27-anato', 'Type 6, anatomic. The neck is already turned forward, so there is a left and a right.', CAMPBELL('3.27', '192'))
    ], more: [
      fig('camp-hip-3-23-restoration', 'A fluted cone with a separate top piece. Mostly for revision.', CAMPBELL('3.23', '191')),
      fig('camp-hip-3-28-metha', 'A short stem that sits in the neck.', CAMPBELL('3.28', '193')),
      facts(
        ['Short stems save bone and are easy to put in from the front.', 'But they are easier to place in varus or too small, and some designs sink. Long-term data are few.'],
        ['Surface: bone grows into pores or onto a rough skin.', 'Pores are made with beads, mesh or foam metal. Rough skin comes from grit or plasma spray. The coat must go all around the top, or joint fluid carries wear dust down.'],
        ['Hydroxyapatite helps bone to come near.', 'Results are mixed, but it does no harm (Campbell).']
      ),
      fig('camp-hip-3-19-ingrowth', 'Surfaces that bone grows into: beads, wire mesh, foam-like tantalum.', CAMPBELL('3.19', '189')),
      fig('camp-hip-3-20-ongrowth', 'Surfaces that bone grows onto: grit blast, titanium spray, hydroxyapatite.', CAMPBELL('3.20', '189'))
    ] },
    { id: 'choose', title: 'Which stem for this femur?', blocks: [
      fig('camp-hip-3-3-dorr', 'Read the canal first. A funnel, B in between, C stovepipe.', CAMPBELL('3.3', '181')),
      ifthen('Match stem and bone', [
        ['Funnel (A), young', 'Double wedge, or single wedge with a slim tip', 'A thick tip jams below and the top stays loose.'],
        ['Normal (B)', 'Almost any design', 'Take the one you know.'],
        ['Stovepipe (C), thin cortex, old', 'Cemented stem', 'Fewer fractures around the stem.'],
        ['Twisted or very narrow, dysplasia', 'Modular or small conical stem', 'You can set the anteversion as you want.'],
        ['Old metal, hole or crack below', 'Longer stem that passes the hole', 'The tip must not end at a weak point.']
      ], 'Campbell ch. 3, pp. 188–192 and 217; Khanuja 2022.'),
      table('Names you will hear', ['Maker', 'Cemented', 'Cementless'], [
        ['DePuy Synthes', 'Summit (cemented version)', 'Corail, AML, S-ROM (modular)'],
        ['Zimmer Biomet', 'CPT (taper slip)', 'Taperloc (type 1), Alloclassic (square)'],
        ['Stryker', 'Exeter (taper slip), Omnifit', 'Accolade, Anato (type 6), Restoration Modular']
      ], 'Campbell ch. 3, Figures 3.15–3.27; Pennington M, et al. PLoS ONE 2013;8:e73228. Examples only.'),
      fig('camp-hip-3-18-cpt', 'Collarless, polished, tapered: made to sink a little inside the cement.', CAMPBELL('3.18', '187')),
      link('/topic/cementing-guide', 'Taper slip and composite beam', 'The two families of cemented stem'),
      link('/tools/canal-flare-index', 'Canal flare index', 'Measure the funnel'),
      link('/topic/thr-fixation-guide', 'Cement or no cement?')
    ] },
    { id: 'crack', title: 'If the femur cracks', blocks: [
      p('It happens to good surgeons. The mistake is not the crack. The mistake is not looking.'),
      how(
        ['Stop at once', 'Leave the broach or stem in.', 'It holds the crack open, so you can see all of it.'],
        ['Expose to the end', 'Follow the line down until you see healthy bone.', 'The crack is nearly always longer than you think.'],
        ['Take the stem out and wire', 'One wire above the lesser trochanter. One below the end of the crack.', 'The lower wire stops it from running on.'],
        ['Put in again', 'A size smaller broach inside while you tighten, then the final stem.', 'The wires should get tighter as the stem goes down.'],
        ['Test', 'Does it sink? Does it turn?', 'If yes, take a longer stem that holds below.']
      ),
      ifthen('Where does the crack end?', [
        ['Above the lesser trochanter', 'Wire and the same stem', 'The stem can still hold.'],
        ['Below the lesser trochanter', 'Longer stem with hold in the shaft, plus wires', 'The top can no longer hold a stem alone.'],
        ['Greater trochanter broken and loose', 'Fix it like a trochanteric osteotomy', 'The abductors pull on it.']
      ], 'Campbell ch. 3, pp. 217 and 264.'),
      fig('camp-hip-3-118', 'Cracks and holes during surgery, sorted by level.', CAMPBELL('3.118', '265')),
      warn('Write it in the notes and tell the patient. It changes how he or she may walk in the first weeks.'),
      remember(['BACK and OUT', 'The canal begins behind and outside the middle of the neck.'], ['STOPS means STOP', 'A broach that does not move is not asking for a harder blow.'], ['LOOK for the crack', 'Before the head goes on, look once around the neck.']),
      pearl('Listen with the whole team. The pitch rises as the stem gets tight. If it falls suddenly, everybody should say stop.'),
      link('/topic/arthroplasty-periprosthetic-fractures-guide', 'Fractures around implants', 'Later fractures')
    ] }
  ]
});
