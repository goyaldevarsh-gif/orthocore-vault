import { facts, fig, link, p, pack, quickFig, table, warn, dodont, sequence } from './kit';
import { EO_FIG } from '../courtesy';

const E = (f: string, pg: string) => EO_FIG(112, f, pg);

export const traumaOrthoses = pack({
  id: 'ortho-orthoses-guide', title: 'Orthoses (Calipers): Foot, Ankle (AFO), Knee-Ankle-Foot (KAFO), Knee and Hip', place: 'traumaCasts', updated: '2026-12-31',
  summary: 'What an orthosis does, its parts and when to prescribe a shoe or foot orthosis, AFO, KAFO, knee orthosis, hip orthosis and HKAFO',
  aliases: ['orthosis', 'orthotics', 'caliper', 'callipers', 'AFO', 'ankle foot orthosis', 'KAFO', 'knee ankle foot orthosis', 'HKAFO', 'foot drop splint', 'drop foot brace', 'knee brace', 'knee orthosis', 'hip orthosis', 'floor reaction orthosis', 'Scott-Craig', 'torsion shaft', 'PTB brace', 'shoe parts', 'heel types', 'polio caliper', 'brace', 'which orthosis'],
  badges: ['Essential Orthopedics ch. 112'],
  basis: 'Essential Orthopedics (Varshney, 2016), chapter 112 (Amputations and Rehabilitation), Orthotics, pp. 1835 to 1840. One textbook only: no guideline was opened for this page',
  tagline: 'An orthosis stabilises a joint, prevents or corrects deformity, guides movement and gives rest. Name it by the joints it crosses: FO, AO, KO, HO, AFO, KAFO, HKAFO.',
  stats: [
    ['4 jobs', 'Stabilise joints, prevent or correct deformity, prevent unwanted and help useful movement, give rest', 'info', 'Essential Orthopedics ch. 112.'],
    ['AFO', 'Ankle support for paralysed legs, night splint, plantarflexion contracture, Achilles tendonitis', 'op', 'Essential Orthopedics ch. 112.'],
    ['KAFO', 'AFO extended over the knee with knee joints and thigh straps', 'info', 'Essential Orthopedics ch. 112.'],
    ['HKAFO', 'Very high energy cost to walk in', 'warn', 'Essential Orthopedics ch. 112.']
  ],
  look: [['Orthoses are mainly for neurological problems (stroke, cerebral palsy, head and spinal cord injury, multiple sclerosis, nerve injury) and arthritis.', 'Essential Orthopedics ch. 112.']],
  act: [
    ['Name the joints that need control, then pick the orthosis that spans them.', 'Essential Orthopedics ch. 112.'],
    ['Metal is heavy but durable, plastic is light, cosmetic and easy to mould. Many are a hybrid.', 'Essential Orthopedics ch. 112.'],
    ['It can be made on a plaster of Paris mould of the limb or be off the shelf in sizes.', 'Essential Orthopedics ch. 112.']
  ],
  flags: [['The right shoe matters: the shoe is the basic foot orthosis and the base of every caliper.', 'Essential Orthopedics ch. 112.']],
  numbers: ['Heels: spring 3 to 5 mm, Oxford 19 to 25 mm, military 31 mm, Cuban 38 mm', 'Scott-Craig: ankle at 10° dorsiflexion'],
  key: [
    ['An orthosis for the lower limb is also called a caliper.', 'Essential Orthopedics ch. 112.'],
    ['An orthosis spanning five or more segments is called a compound orthosis.', 'Essential Orthopedics ch. 112.'],
    ['A floor reaction orthosis cannot be used on both legs because bilateral equinus feet interfere with gait.', 'Essential Orthopedics ch. 112.']
  ],
  glance: [
    sequence('Choosing an orthosis', 'Which joint is weak or painful?', 'Which joints must the brace cross to control it?', 'Name it: FO, AO, KO, HO, AFO, KAFO, HKAFO', 'Metal, plastic or hybrid', 'Check fit, skin, gait'),
    dodont(['Start with the shoe', 'Choose the shortest orthosis that controls the problem', 'Check the skin under the straps'], ['Use a floor reaction orthosis on both legs', 'Prescribe an HKAFO without thinking of the energy cost', 'Forget the contralateral shoe lift with a patten bottom'])
  ],
  mistakes: [
    ['Choosing a long brace when a short one is enough', 'More joints held, more energy used to walk.', 'Use the shortest orthosis that controls the joint (Essential Orthopedics ch. 112 on the high cost of the HKAFO).'],
    ['Forgetting the shoe', 'The shoe is the base of every caliper.', 'Check the shoe, heel and insole first (Essential Orthopedics ch. 112).'],
    ['Floor reaction orthosis on both legs', 'Bilateral equinus feet block the gait.', 'Use it on one leg only (Essential Orthopedics ch. 112).']
  ],
  from: 'Essential Orthopedics ch. 112, Orthotics.',
  refs: ['varshney-2016'],
  verify: ['One textbook. Sizes, measuring and fitting steps are not given in the book, so none are written here. Indications are the book lists.', 'Spinal braces and upper-limb orthoses are in the same book chapter and will be added when read in full.'],
  parts: [
    { id: 'which', title: 'Which orthosis, and when', refs: ['varshney-2016'], blocks: [
      table('Pick by the joints crossed', ['Orthosis', 'Joints it crosses', 'Typical indications (book list)'], [
        ['Foot orthosis (FO), shoe', 'Foot', 'Tendonitis, posterior tibial dysfunction, iliotibial band syndrome, limb length difference, plantar fasciitis, pes planus, hallux valgus, metatarsalgia, Morton neuroma'],
        ['Ankle orthosis (AO)', 'Ankle', 'Stabilise the ankle, rest in arthritis or fracture, muscle weakness'],
        ['AFO', 'Ankle and foot', 'Paralysed legs, night splint, plantarflexion contracture, Achilles tendonitis, improve gait efficiency'],
        ['KAFO', 'Knee, ankle, foot', 'Weak knee extensors and paralysis, knee instability'],
        ['Knee orthosis (KO)', 'Knee', 'Sprains, OA, chondromalacia, Osgood Schlatter, subluxing patella, bursitis, flexion contracture, after ligament repair or TKR'],
        ['Hip orthosis (HO)', 'Hip', 'DDH, post-operative hip positioning, scissor gait, sitting balance, Perthes disease'],
        ['HKAFO', 'Hip, knee, ankle, foot', 'Trunk and leg paralysis after spinal trauma or neurological disease']
      ], EO_FIG(112, 'Indications lists', '1836 to 1840')),
      p('The table repeats only the choice. Reasons and parts are in the sections below. Cast, slab and sling pages are linked for the non-orthosis options.'),
      link('/topic/trauma-slab-lower-guide', 'Backslabs for the leg'),
      link('/topic/rehab-aids-choose-guide', 'Choosing a walking aid or wheelchair')
    ] },
    { id: 'shoe', title: 'Shoe and foot orthosis', refs: ['varshney-2016'], blocks: [
      quickFig('eo-orth-shoe', 'Parts of a shoe: counter, top line, tongue, vamp, toe box, toe cap, top lift, heel, shank, sole.', E('59', '1836')),
      facts(
        ['Outsole touches the floor (rubber). Insole touches the foot and can be built up under the metatarsal heads, arch or heel.', 'Essential Orthopedics ch. 112.'],
        ['Heel heights: spring 3 to 5 mm, Oxford 19 to 25 mm, military 31 mm, Cuban 38 mm.', 'Essential Orthopedics ch. 112.'],
        ['The upper has a front part (vamp) and a back part (quarters). Shoe attachments such as a stirrup or tube caliper connect the shoe to an ankle joint.', 'Essential Orthopedics ch. 112.']
      )
    ] },
    { id: 'afo', title: 'Ankle orthosis and AFO', refs: ['varshney-2016'], blocks: [
      quickFig('eo-orth-afo-parts', 'AFO with its parts: leg link, sliding joint, upright link, fixed pivots, grounded link.', E('60', '1836')),
      facts(
        ['The ankle joint is a single axis joint: dorsiflexion and plantarflexion only. It can be no motion, free, adjustable (lock at different angles) or assisted by springs or elastic straps (one-way or both ways).', 'Essential Orthopedics ch. 112.'],
        ['Extra control: medial or lateral straps, pads, ankle stops or a solid ankle.', 'Essential Orthopedics ch. 112.'],
        ['Polyethylene AFO: calf strap, calf shell, shoe insert. Open at the front, it prevents dorsi and plantarflexion with minimal varus or valgus control.', 'Essential Orthopedics ch. 112.']
      ),
      fig('eo-orth-afo-torsion', 'AFO with a torsion shaft from the shoe to a pelvic band. The torsion shaft applies a rotary force and is used for scissor gait and toe-in or toe-out gait.', E('61', '1837')),
      fig('eo-orth-ptb', 'Patellar tendon bearing (PTB) AFO: a rim that takes load through the patellar tendon.', E('62', '1837')),
      facts(
        ['Calf attachments: bar (single or double), calf band (metal with strap or soft), torsional shaft, patellar tendon bearing rim.', 'Essential Orthopedics ch. 112.'],
        ['AFO indications: ankle support for paralysed legs, night splint, preventing and treating plantarflexion contracture, Achilles tendonitis, weakness (neuropathy, dystrophy, stroke, spinal cord injury), rest in arthritis or fracture, better gait.', 'Essential Orthopedics ch. 112.']
      )
    ] },
    { id: 'kafo', title: 'KAFO and floor reaction orthosis', refs: ['varshney-2016'], blocks: [
      fig('eo-orth-kafo', 'KAFO: uprights cross the knee and are held to the thigh with straps.', E('63', '1838')),
      fig('eo-orth-scottcraig', 'Scott-Craig orthosis: a KAFO for spinal cord injury.', E('64', '1838')),
      fig('eo-orth-floorreaction', 'Floor reaction orthosis.', E('65', '1838')),
      facts(
        ['KAFO: uprights cross the knee, and the knee is stabilised by pads or hinges. The knee joint can be fixed, free or adjustable, with spring loaded or gravity locks that lock in the upright position.', 'Essential Orthopedics ch. 112.'],
        ['Scott-Craig: ankle held at 10° dorsiflexion so the patient leans forward and balances by hyperextending the hip. The centre of gravity falls behind the hip and in front of the fixed knee and ankle.', 'Essential Orthopedics ch. 112.'],
        ['Floor reaction orthosis: ankle in slight equinus so the knee extends when the forefoot meets the ground. For weak knee extensors, it removes the need for a locked knee. One leg only.', 'Essential Orthopedics ch. 112.'],
        ['Used for knee instability from arthritic joints, bowleg, knock-knee, knee hyperextension, muscular weakness and paralysis.', 'Essential Orthopedics ch. 112.']
      )
    ] },
    { id: 'knee-hip', title: 'Knee, hip and HKAFO', refs: ['varshney-2016'], blocks: [
      fig('eo-orth-knee', 'Knee orthosis: two lateral bars with thigh and calf cuffs.', E('66', '1839')),
      fig('eo-orth-hip', 'Hip orthosis: a hip joint and a pelvic band.', E('67', '1839')),
      fig('eo-orth-hkafo', 'HKAFO: hip joint and pelvic band joined to the upright of a KAFO.', E('68', '1839')),
      facts(
        ['Knee orthosis: two lateral bars with thigh and calf cuffs. Single or double knee pads control the knee. A strap can replace one bar.', 'Essential Orthopedics ch. 112.'],
        ['Hip orthosis: hip joint plus pelvic band. A unilateral band lies below the iliac crest and above the greater trochanter. A bilateral band controls better.', 'Essential Orthopedics ch. 112.'],
        ['Hip joints: single axis (flexion and extension, can lock), double axis (adds side movement), double position lock (full extension and 90° flexion, for spastic patients who cannot hold sitting).', 'Essential Orthopedics ch. 112.'],
        ['HKAFO: very high energy requirement.', 'Essential Orthopedics ch. 112.'],
        ['Ischial ring: simple, counterforce keeps the ischial tuberosity on the ring. Quadrilateral brim with a patten bottom: complete weight relief, the ankle joint is removed, and the other shoe needs a lift.', 'Essential Orthopedics ch. 112.']
      ),
      warn('Fitting, sizing and measuring are not given in this book chapter, so they are not written here.')
    ] }
  ]
});
