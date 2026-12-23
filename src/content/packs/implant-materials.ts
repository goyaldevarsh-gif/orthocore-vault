import { APLEY_FIG as APLEY, CAMPBELL_FIG as KNEE, CAMPBELL_HIP_FIG as HIP } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const implantMaterials = pack({
  id: 'implant-materials-guide', title: 'What Is the Implant Made Of?', place: 'implantScience', updated: '2026-12-23',
  summary: 'Six materials, one job each: cobalt-chrome, titanium, tantalum, polyethylene, ceramic and cement. Which touches bone, which rubs, and what goes wrong',
  aliases: ['biomaterials', 'cobalt chrome', 'CoCr', 'titanium alloy', 'Ti6Al4V', 'tantalum', 'trabecular metal', 'polyethylene', 'UHMWPE', 'HXLPE', 'highly crosslinked', 'vitamin E poly', 'ceramic', 'alumina', 'zirconia', 'Oxinium', 'oxidized zirconium', 'PMMA', 'hydroxyapatite', 'modulus of elasticity', 'stiffness', 'nickel allergy', 'metal allergy', 'bearing surface', 'osteoconductive', 'osteoinductive', 'biologic fixation'],
  badges: ['Campbell', 'Insall & Scott'],
  basis: 'Campbell (2021) ch. 3, pp. 184–200 and ch. 7, p. 423 · Insall & Scott 6th ed. ch. 24 and 144',
  tagline: 'Soft like bone where it touches bone. Hard and smooth where it rubs.',
  stats: [
    ['Half', 'Stiffness of titanium compared with cobalt-chrome', 'ok', 'So titanium shares more load with the bone. But even titanium is much stiffer than bone.'],
    ['4th power', 'Stiffness of a stem grows with its thickness', 'danger', 'A stem twice as thick is sixteen times as stiff. So thickness matters more than the metal.'],
    ['100–400 µm', 'Best size of a pore for bone', 'info', 'Big enough for a bone cell with its own blood vessel, small enough to bridge.'],
    ['5–10 Mrad', 'Radiation that ties polyethylene chains together', 'op', 'Crosslinked plastic wears far less. Four times the dose used only to sterilise (2.5 Mrad).']
  ],
  look: ['Which part touches bone? Which part rubs?', 'Which two metals touch each other?'],
  act: [
    ['Bone side: titanium or tantalum. Rubbing side: cobalt-chrome or ceramic on crosslinked plastic.', 'Titanium scratches easily. As a head it would grind the plastic and blacken the tissue.'],
    ['Never mix heads and stems of different makers.', '“12/14” is only a name. Angle and surface differ, and the cone will move and corrode.']
  ],
  flags: [
    ['Titanium hates a scratch.', 'It is notch-sensitive: a small nick by a saw or a cable is where a crack begins.'],
    ['Broken ceramic: never put in a metal head.', 'Splinters stay in the tissue. They are harder than metal and grind it to powder.']
  ],
  numbers: ['Plastic in a metal cup: not thinner than about 5 mm.', 'Oxidised zirconium skin: about 5 µm.'],
  key: [
    ['Stiff implant, lazy bone.', 'If metal carries the load, bone above it has no work and gets thin. This is stress shielding.'],
    ['Cement is a filler, not a glue.', 'It holds by flowing into the holes of the bone and setting hard. Wet or smooth bone gives no hold.'],
    ['Radiation is good and bad.', 'It ties the plastic chains, but leaves free radicals that later catch oxygen and make it brittle. So makers melt, heat or add vitamin E.'],
    ['Porous metals are popular where bone is poor.', 'They are rough, so they grip at once, and they are full of holes, so bone comes in fast.']
  ],
  glance: [
    cards('Who does what', ['Anchor', 'Titanium', 'Bone likes it', 'ok'], ['Disc', 'Cobalt-chrome', 'Hard, polished, rubs well', 'info'], ['Layers', 'Polyethylene', 'Soft partner', 'warn'], ['Sparkles', 'Ceramic', 'Smoothest, can break', 'op'], ['Droplet', 'Cement', 'Filler that sets', 'info']),
    sequence('From stiff to soft', 'Ceramic', 'Cobalt-chrome', 'Titanium', 'Porous tantalum', 'Bone', 'Cement', 'Polyethylene'),
    dodont(['Write down every material in the notes', 'Ask about metal allergy', 'Check the expiry date of plastic'], ['Mix makers', 'Scratch a head or a taper', 'Put a thin liner in for a bigger head'])
  ],
  mistakes: [
    ['A thin liner to fit a bigger head', 'High stress at the rim. It cracks or comes out.', 'Head size follows cup size. Read the smallest allowed thickness in the technique guide.'],
    ['Hooks and clamps on the polished head or the taper', 'A scratch acts like a file for the next twenty years.', 'Plastic-covered tools only. Keep the taper cap on until the end.'],
    ['Picking the metal and forgetting the thickness', 'A fat, stiff titanium stem still takes the load from the bone.', 'Smallest stem that is really firm.']
  ],
  from: 'Campbell ch. 3, pp. 184–200; ch. 7, p. 423; Insall & Scott ch. 24, 143 and 144.',
  refs: ['campbell-2021-ch3', 'campbell-2021-ch7', 'insall-6e-ch24', 'insall-6e-ch144'],
  verify: [
    'The order from stiff to soft is a teaching picture. Exact stiffness numbers are left out, because they depend on the alloy and no table was opened for them.',
    'Allergy to metal in joint replacement is debated. Testing everybody is not supported by the sources opened here.',
    'Crosslinked plastic in the knee: retrieval work (Insall ch. 24) found it can oxidise in the body too. Hip results cannot simply be copied to the knee.'
  ],
  parts: [
    { id: 'metals', title: 'Metals', blocks: [
      table('Three metals', ['', 'Cobalt-chrome', 'Titanium alloy', 'Tantalum foam'], [
        ['Stiffness', 'High', 'About half', 'Low'],
        ['Rubbing', 'Very good when polished', 'Bad, it scratches', 'Never'],
        ['Bone', 'Tolerates it', 'Likes it', 'Grows deep into it'],
        ['Used for', 'Knee femur, heads, cemented stems', 'Cementless stems, cups, trays', 'Cones, augments, revision cups'],
        ['Weak point', 'Ions at a corroding taper', 'Breaks from a notch', 'Price, hard to remove']
      ], 'Campbell ch. 3, pp. 184–189.'),
      quickFig('camp-hip-3-4-stress-shielding', 'Stress shielding. The stem carries the load, and after two years the upper bone is thin.', HIP('3.4', '182')),
      facts(
        ['Cobalt-chrome stems lost almost twice as much upper bone as titanium stems.', 'Same shape, different metal. Stiffness is the reason.'],
        ['Why are cemented stems cobalt-chrome then?', 'Here stiffness helps: a stiff stem bends less and protects the cement around it.'],
        ['Thigh pain is about size, not about metal.', 'In 241 patients with the same tapered stem the metal made no difference. Bigger stems hurt more.']
      ),
      warn('Titanium stem: do not touch it with a saw, a drill or a cable passer. If it has been notched, a crack can start there.')
    ] },
    { id: 'skin', title: 'The skin that bone sees', blocks: [
      p('The core gives strength. A thin skin makes friends with the bone. There are two ideas: holes for bone to grow into, and a rough surface for bone to grow onto.'),
      fig('camp-hip-3-19-ingrowth', 'Grow into: beads, wire mesh, foam metal.', HIP('3.19', '189')),
      fig('camp-hip-3-20-ongrowth', 'Grow onto: grit blast, titanium spray, hydroxyapatite.', HIP('3.20', '189')),
      facts(
        ['Making beads stick needs great heat, and heat weakens titanium.', 'So the beads are kept away from the outer side of the stem, where it is pulled.'],
        ['Hydroxyapatite is a layer of bone mineral, 50 to 155 µm thick.', 'It invites bone. Results are mixed, but it does no harm.'],
        ['The coat must go all the way round.', 'A gap is a road for joint fluid with wear dust.'],
        ['3D printing makes the pores and the core in one piece.', 'Nothing can peel off. Long-term data are still short.']
      ),
      table('Four words you will hear', ['Word', 'Means'], [
        ['Osteoconductive', 'A ladder on which bone can climb'],
        ['Osteoinductive', 'A signal that turns cells into bone cells'],
        ['Ingrowth', 'Bone inside the pores'],
        ['Ongrowth', 'Bone on a rough surface']
      ]),
      link('/topic/fixation-principles-guide', 'How an implant gets firm')
    ] },
    { id: 'poly', title: 'Polyethylene', blocks: [
      p('Long chains, like cooked noodles. Slippery, tough, cheap. It is the weakest and the most important part of the joint, because its dust melts bone.'),
      table('What was done to it?', ['Step', 'Good', 'Price'], [
        ['Radiation, high dose', 'Chains are tied, less wear', 'Less tough'],
        ['Melting afterwards', 'Free radicals gone', 'Weaker'],
        ['Heating below melting', 'Keeps strength', 'Some radicals stay'],
        ['Vitamin E', 'Catches the radicals', 'Short follow-up'],
        ['Radiation in air (old)', 'None', 'Brittle on the shelf']
      ], 'Campbell ch. 3, pp. 197–198.'),
      fig('campbell-7-29', 'White band below the surface: oxidised plastic. Here it will crack.', KNEE('7.29', '423')),
      facts(
        ['Look at the date and the pack.', 'Modern plastic is packed without oxygen. An old insert that lay in air for years is damaged before it is used.'],
        ['In a hip, crosslinked plastic is the standard. In a knee it is used with more care.', 'A knee bends the plastic, a hip rubs it. A less tough plastic can crack in the post or the lock.']
      ),
      link('/topic/thr-bearings-guide', 'Hip bearings: which pair for whom')
    ] },
    { id: 'ceramic', title: 'Ceramic, oxidised metal and cement', blocks: [
      table('Hard but different', ['', 'Ceramic', 'Oxidised zirconium'], [
        ['What is it', 'Ceramic all through', 'Metal with a ceramic skin of 5 µm'],
        ['Scratch', 'Hardly ever', 'Skin is hurt when a hip dislocates'],
        ['Break', 'Very rare today', 'Cannot shatter'],
        ['Nickel', 'None', 'None that can be measured']
      ], 'Campbell ch. 3, pp. 199–200.'),
      facts(
        ['A ceramic head wants a clean, dry, undamaged cone.', 'A drop of blood or a scratch loads it on one point, and there it cracks.'],
        ['One firm blow, along the neck.', 'Soft tapping does not seat it.'],
        ['Metal allergy in the history?', 'Ask which metal and what happened. Oxidised or coated implants without measurable nickel exist. Rule out infection and loosening before you blame allergy for pain.']
      ),
      fig('apley-19-49-uncemented-tha', 'All in one hip: titanium cup and stem, crosslinked liner, ceramic head.', APLEY('19.49', '565')),
      link('/topic/cementing-guide', 'Bone cement: complete guide'),
      ifthen('What would you choose?', [
        ['Stem in soft, wide bone', 'Polished cobalt-chrome or steel with cement'],
        ['Stem in strong bone', 'Titanium with a porous top'],
        ['Hole in the acetabulum or tibia', 'Porous metal augment or cone'],
        ['Head for most patients', 'Ceramic or cobalt-chrome on crosslinked plastic']
      ]),
      pearl('Ask the company person one question before every new system: what is the thinnest insert, and which heads fit this taper?'),
      remember(['SOFT TO BONE, SMOOTH TO MOVE', 'Titanium and tantalum face the bone. Cobalt-chrome, ceramic and plastic face each other.'])
    ] }
  ]
});
