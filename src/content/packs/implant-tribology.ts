import { INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, otTips, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const implantTribology = pack({
  id: 'implant-tribology-guide', title: 'Rub, Rust and Dust: Tribology', place: 'implantScience', updated: '2026-12-23',
  summary: 'How surfaces wear, how metal corrodes at the taper, and what you can do in ten seconds on the table to prevent it',
  aliases: ['trunnionosis', 'taper corrosion', 'mixed metal corrosion', 'head size and taper', 'tribology', 'wear', 'adhesive wear', 'abrasive wear', 'fatigue wear', 'delamination', 'third body wear', 'backside wear', 'corrosion', 'fretting', 'crevice corrosion', 'galvanic corrosion', 'trunnionosis', 'taper corrosion', 'mechanically assisted crevice corrosion', 'MACC', 'stripe wear', 'edge loading', 'lubrication', 'creep', 'bedding in', 'cobalt level', 'post wear'],
  badges: ['Insall & Scott', 'Berstock 2018', 'Campbell'],
  basis: 'Insall & Scott 6th ed. ch. 24 · Berstock et al., Bone Joint J 2018 · Mistry et al. 2016 · Campbell (2021) ch. 3',
  tagline: 'Every step makes dust. Our job is to make it little, and to keep the metal joints dry and tight.',
  stats: [
    ['0.1 mm a year', 'Hip wear above this melts bone', 'danger', 'In old plastic. Crosslinked plastic of today stays around 0.05 or less.'],
    ['0.04–0.07 mm', 'Yearly wear of a knee insert in large series', 'info', 'Insall & Scott ch. 24. Partly on the hidden backside (undersurface).'],
    ['About 2%', 'of hip revisions are for a corroded taper', 'warn', 'Berstock 2018. Mistry gives up to 3%. Rare, but easily missed, because the film is normal.'],
    ['4–8 kN', 'Force of the blow that seats a head', 'op', 'One firm, straight blow on a dry taper. This is an expert recommendation. A direct proof that it prevents corrosion does not exist.']
  ],
  look: ['Head still in the centre of the cup?', 'Which metals touch each other at the taper?'],
  act: [
    ['Wipe the taper dry, look at it, turn the head on, one firm blow.', 'Fluid or a bit of fat lets the head move. Movement opens the skin of the metal again and again.'],
    ['Wash away every crumb of cement and bone.', 'Hard grains between the surfaces work like sandpaper for years.']
  ],
  flags: [
    ['Painful hip with metal head on plastic and a normal film: test cobalt.', 'Cobalt above 1 part per billion is linked with a soft tissue reaction.'],
    ['Never put a new cobalt-chrome head on a corroded titanium taper.', 'The damaged taper keeps corroding under a new metal head. Clean it and use a ceramic head with a titanium sleeve.']
  ],
  numbers: ['Polished tray 0.006, rough titanium tray 0.02 mm back wear a year.', 'Mixed metals corroded in 42%, same metals in 28%.'],
  key: [
    ['Wear and damage are not the same.', 'Scratches look ugly but may lose little plastic. A smooth, shiny backside can have lost much more.'],
    ['A bigger head: less dislocation, more dust and more twist on the taper.', 'So bigger is better only up to 36 mm.'],
    ['Metal protects itself with a thin skin of oxide.', 'Rubbing scratches the skin off, fluid in the gap stops it from healing. So rubbing and rust feed each other.'],
    ['Small grains are worse than large flakes.', 'Cells can swallow the small ones. This is why hips lose more bone than knees.']
  ],
  glance: [
    cards('Four ways to lose material', ['Layers', 'Sticking', 'Adhesive: plastic smears onto metal', 'warn'], ['Zap', 'Scratching', 'Abrasive: hard cuts soft', 'warn'], ['Repeat', 'Cracking', 'Fatigue: bent too often', 'danger'], ['Droplet', 'Rusting', 'Corrosion at metal joints', 'danger']),
    sequence('Taper trouble', 'Small movement', 'Oxide skin scratched', 'Fluid in the gap', 'Metal dissolves', 'Tissue reacts'),
    dodont(['Dry taper, one firm blow', 'Polished tray, locked insert', 'Remove loose cement'], ['Blood on the taper', 'Mix makers', 'Scratch the head with a clamp'])
  ],
  mistakes: [
    ['Head put on a wet taper with three soft taps', 'It moves by micrometres for years and corrodes.', 'Dry, look, turn, one firm blow in line with the neck.'],
    ['“The insert looks fine from the top”', 'The backside (undersurface) is worn thin, and the bone below is full of holes.', 'Look at both sides at every revision, and at the lock of the tray.'],
    ['Cement left in the posterior knee', 'It comes loose and scratches femur and plastic.', 'Bend the knee, open it, look and feel behind the condyles before the last insert.']
  ],
  from: 'Insall & Scott ch. 24, pp. 358–372; Berstock 2018; Campbell ch. 3, pp. 184–200 and 285–287.',
  refs: ['insall-6e-ch24', 'berstock-2018-trunnion', 'mistry-2016-trunnionosis', 'campbell-2021-ch3', 'campbell-2021-ch7'],
  verify: [
    'Removed "73% more movement in the laboratory": could not be found in the cited review. Replaced by the review\'s advice (clean the trunnion, ceramic head with titanium sleeve). The 42% against 28% corrosion figure matches Berstock (mixed against similar metal couples).',
    'Head size as a cause of taper corrosion: studies disagree. Mistry found rising stress in a computer model, other studies found no link. We say “up to 36 mm” because Berstock advises it.',
    'Cobalt limits (1, 1.6 or 5 parts per billion) differ by study and by implant. Berstock states that no exact level demands a revision.',
    'Impaction force of 4 to 8 kN is a recommendation. Nobody can measure it by hand in theatre.',
    'Backside wear numbers come from removed implants of certain designs and cannot be moved to every knee.'
  ],
  parts: [
    { id: 'wear', title: 'How plastic is lost', blocks: [
      table('Three kinds of wear', ['Kind', 'Picture it as', 'Seen in'], [
        ['Adhesive', 'Two surfaces kiss, a little plastic sticks to the metal', 'Every joint, all the time'],
        ['Abrasive', 'Sandpaper', 'Rough head, loose cement, metal bits'],
        ['Fatigue', 'Bending a wire until it breaks', 'Knee inserts, thin or oxidised plastic']
      ], 'Insall & Scott ch. 24, pp. 358–360.'),
      p('In the hip, plastic is lost evenly, in grains smaller than a cell. In the knee, the round femur presses on a small spot. The worst stress is about 1 mm below the surface. There the crack begins, and one day a whole flake comes off. This is delamination.'),
      quickFig('insall-24-2', 'Fatigue: whole pieces have broken out of these old inserts. All were sterilised with gamma rays.', INSALL('24.2', '359')),
      fig('insall-24-1', 'Scratches and small pits. Ugly, but little plastic is lost. Crosslinked plastic (right) scratches too.', INSALL('24.1', '359')),
      facts(
        ['Creep is not wear.', 'In the first year the plastic is pressed into shape. The head moves in, but no dust is made.'],
        ['Three bodies are worse than two.', 'A grain of cement or metal between the surfaces cuts both. One scratch on the head acts at every step.'],
        ['The body also ages plastic.', 'Oxygen makes it brittle from inside. So thickness and quality of the plastic matter more than its shine.']
      )
    ] },
    { id: 'back', title: 'The hidden side of the insert', blocks: [
      p('A modular insert sits in a metal tray and should not move. In truth it always turns a little. Plastic rubs on metal where nobody looks.'),
      quickFig('insall-24-6', 'Which one lost more? A looks terrible and lost 267 mm³ at the back. B looks smooth and lost 1742 mm³.', INSALL('24.6', '362')),
      fig('insall-24-5', 'Backs of six different inserts. All show marks of turning in the tray.', INSALL('24.5', '361')),
      table('What makes back wear faster or slower', ['Slower', 'Faster'], [
        ['Polished cobalt-chrome tray: 0.006 mm a year', 'Rough titanium tray: 0.02 mm a year'],
        ['Good lock', 'Loose lock'],
        ['One piece tray and plastic: none', 'Very dished insert: more twist on the lock'],
        ['Clean tray', 'Cement between tray and insert']
      ], 'Insall & Scott ch. 24, pp. 361–369.'),
      fig('insall-24-9', 'Post of PS knees, worn at the front corners like a bow tie. The femur hits it when the knee goes too straight.', INSALL('24.9', '365')),
      fig('insall-24-19', 'Mobile inserts can be scratched within months when debris gets between the surfaces.', INSALL('24.19', '370'))
    ] },
    { id: 'taper', title: 'The taper: rub plus rust', blocks: [
      p('Head and neck are two metals pressed together. Tiny movement rubs off the protective skin. Fluid in the narrow gap has no oxygen, so the skin does not grow back. The metal dissolves. It has a long name: mechanically assisted crevice corrosion. Most people say trunnionosis.'),
      table('Words', ['Word', 'Means'], [
        ['Fretting', 'Rubbing by movements too small to see'],
        ['Crevice corrosion', 'Rust in a narrow, closed gap'],
        ['Galvanic corrosion', 'Two different metals in one fluid make a small battery'],
        ['Trunnionosis', 'All of this at the taper between head and neck']
      ]),
      table('Who is at risk?', ['Factor', 'What is known'], [
        ['Thin, short, flexible taper', 'More movement'],
        ['High offset, long neck', 'Longer lever'],
        ['Cobalt-chrome head on titanium stem', 'More corrosion than the same metal (42 against 28%)'],
        ['Large metal head', 'Studies disagree. Stay at 36 mm or less'],
        ['Ceramic head', 'Less corrosion, not zero']
      ], 'Berstock 2018, most of it weak evidence as the authors say.'),
      ifthen('Suspicion', [
        ['Pain, limp or swelling, normal film', 'Cobalt and chromium in blood', 'Cobalt much higher than chromium points to the taper.'],
        ['Cobalt over 1, or symptoms', 'MRI with metal reduction', 'Look for fluid, thick capsule, dead muscle.'],
        ['Reaction proven, stem firm, taper usable', 'Clean it, ceramic head on a titanium sleeve'],
        ['Taper badly eaten', 'Change the stem']
      ], 'Berstock 2018; Campbell ch. 3, pp. 285–287.'),
      link('/topic/hip-implant-failure-guide', 'Metal reaction: levels and treatment'),
      link('/topic/thr-offset-length-guide', 'Head and neck lengths in a picture'),
    ] },
    { id: 'prevent', title: 'Ten seconds that count', blocks: [
      otTips('Berstock 2018; Insall & Scott ch. 24; Campbell ch. 3.',
        ['Keep the cap on the taper', 'Take it off only when the head is in your hand.'],
        ['Dry it, then look', 'Clean dry swab. No blood, no fat, no scratch.'],
        ['Turn the head on by hand', 'It should sit straight and grip.'],
        ['One firm blow, in line with the neck', 'Then pull. It must not come off.'],
        ['Head and stem of the same maker', 'Read both boxes aloud.'],
        ['Knee: wipe the tray', 'Nothing between tray and insert. Listen for the click, check the edge all around.'],
        ['Look posterior to the femur', 'Last wash with the knee bent and opened.']),
      facts(
        ['Position is also tribology.', 'A steep cup or a varus tray puts all load on one edge. The best plastic cannot save it.'],
        ['Lubrication helps when surfaces are smooth, hard and wet.', 'So ceramic runs best, and so a scratch is so expensive.']
      ),
      warn('Diathermy near the taper or the head leaves marks and melts metal. Keep it away.'),
      pearl('Ask at every revision: what rubbed, why did it rub, and will it rub again after my operation?'),
      remember(['DRY, STRAIGHT, ONE BLOW', 'Three words for every head you put on.']),
      link('/topic/knee-implant-failure-guide', 'Knee wear and loosening'), link('/topic/thr-bearings-guide', 'Hip bearings')
    ] }
  ]
});
