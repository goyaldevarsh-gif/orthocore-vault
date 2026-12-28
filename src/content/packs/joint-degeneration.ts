import { APLEY_FIG as APLEY, GRAINGER_FIG as GRAINGER, INSALL_FIG as INSALL } from '../courtesy';
import { cards, facts, fig, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table } from './kit';

export const jointDegeneration = pack({
  id: 'joint-degeneration-guide', title: 'How a Joint Dies: Cartilage, OA and AVN', place: 'implantScience', updated: '2026-12-23',
  summary: 'What healthy cartilage does, why it cannot repair itself, and the two roads to a destroyed joint: from the surface or from the bone',
  aliases: ['cartilage structure', 'cartilage zones', 'chondrocytes', 'collagen cartilage', 'cartilage', 'articular cartilage zones', 'chondrocyte', 'type II collagen', 'proteoglycan', 'aggrecan', 'tidemark', 'osteoarthritis pathology', 'fibrillation', 'eburnation', 'osteophyte', 'subchondral cyst', 'osteonecrosis', 'crescent sign', 'rheumatoid pathology', 'secondary osteoarthritis', 'FAI', 'dysplasia', 'basic science cartilage'],
  badges: ['Insall & Scott', 'Apley'],
  basis: 'Insall & Scott 6th ed. ch. 27 · Apley 10th ed. ch. 5, 6 and 19',
  tagline: 'In arthritis the cartilage goes first and the bone follows. In necrosis the bone goes first and the cartilage follows.',
  stats: [
    ['1–5 mm', 'Thickness of joint cartilage', 'info', 'So thin, and it carries several times body weight for a lifetime.'],
    ['80%', 'of its weight is water', 'op', 'Water is held by sugar chains and squeezed out under load. This is the cushion and the lubricant.'],
    ['0', 'Blood vessels and nerves', 'danger', 'No blood means no real healing. No nerve means no pain until bone, lining or capsule suffer.'],
    ['About 40%', 'of the risk of arthritis is in the genes', 'warn', 'Apley, from twin studies. No single gene. Mostly genes that shape the bones.']
  ],
  look: ['Space narrow, bone still round: arthritis.', 'Space wide, bone flat or cracked: necrosis.', 'Space narrow all around, bone thin: inflammation.'],
  act: [
    ['Look for a mechanical reason in every young patient.', 'Shallow socket, bump on the neck, old injury, bow leg. Some of these can still be corrected.'],
    ['Young adult with groin pain and a normal film: MRI.', 'Necrosis is visible there months before the film changes.']
  ],
  flags: [
    ['A film can look terrible and the patient has no pain. The reverse is also true.', 'Treat the patient. Look for another cause when film and story do not fit.']
  ],
  numbers: ['Collagen in cartilage: 90% is type II.', 'First film signs of necrosis: about 6 months after the bone died.'],
  key: [
    ['Collagen is the net, sugar chains are the water balloons in it.', 'The net resists tearing, the balloons resist pressure. When the net tears, the balloons swell and the surface gets soft.'],
    ['Arthritis is not simple wear and tear.', 'Loads start it, enzymes and signals keep it going. Bone, lining, ligaments and muscles take part.'],
    ['Cysts, hard bone and spurs are attempts to repair.', 'The bone answers to overload where cartilage is gone, and builds at the edges to make the joint wider.'],
    ['Strong bone, more arthritis. Weak bone, less.', 'This is why neck fractures and arthritis seldom meet in the same hip.']
  ],
  glance: [
    cards('Three ways to lose a joint', ['Layers', 'Arthritis', 'Surface first', 'warn'], ['Zap', 'Necrosis', 'Bone first', 'danger'], ['Flame', 'Inflammation', 'Lining first', 'op']),
    sequence('Arthritis', 'Surface frays', 'Deep cracks', 'Bone bare', 'Bone hard, cysts', 'Spurs, stiff joint'),
    sequence('Necrosis', 'Blood stops', 'Bone dies', 'Crack below the surface', 'Head flattens', 'Arthritis')
  ],
  mistakes: [
    ['Calling every painful old joint arthritis', 'A tumour, a stress fracture or necrosis is found months later.', 'Rest pain, sudden pain or a wide joint space do not fit. Look again.'],
    ['Waiting for the film to show necrosis', 'The film becomes positive when the head is already cracking.', 'MRI of both hips when the patient takes steroids or drinks heavily and has groin pain.'],
    ['Reading a collapsed arthritic hip as necrosis', 'Wrong plan and wrong talk about the other hip.', 'Which came first? Lost space means arthritis, lost roundness means necrosis.']
  ],
  from: 'Insall & Scott ch. 27 (pp. 393–400); Apley pp. 92–97, 109–115 and 554–561.',
  refs: ['insall-6e-ch27', 'apley10-ch5', 'apley10-ch6', 'apley10-ch19'],
  verify: [
    'Cartilage thickness, water and collagen numbers are from Insall & Scott ch. 27. Other textbooks give slightly different ranges.',
    'The figure of 40% for genes is an estimate from twins and differs by joint.',
    'Zones of cartilage are drawn as sharp layers, in real life they blend into one another.'
  ],
  parts: [
    { id: 'cartilage', title: 'Healthy cartilage', blocks: [
      p('Think of a wet sponge in a strong net, glued to bone. Press it: water comes out and makes the surface slippery. Let go: it drinks the water back.'),
      table('Four layers', ['Layer', 'Fibres', 'Job'], [
        ['Superficial', 'Flat, parallel to the surface', 'Resists shear, keeps water in'],
        ['Transitional', 'Oblique', 'Passes load on'],
        ['Deep', 'Upright, most sugar chains', 'Resists pressure'],
        ['Calcified, below the tidemark', 'Anchored in bone', 'Glue']
      ], 'Insall & Scott ch. 27, pp. 393–395.'),
      quickFig('insall-27-2', 'The layers of cartilage, and what each one does under load.', INSALL('27.2', '395')),
      fig('insall-27-1', 'Healthy cartilage of a 20-year-old: white, smooth, shiny.', INSALL('27.1', '394')),
      facts(
        ['Few cells, much work.', 'Chondrocytes sit alone in the net and must renew it for a lifetime. After injury they can hardly divide.'],
        ['Movement feeds it.', 'No vessel brings food. Each step pumps fluid in and out. Long rest starves cartilage.'],
        ['A deep hole that reaches bone fills with scar cartilage.', 'Blood brings cells from the marrow. The scar is fibrocartilage: weaker than the original. Microfracture uses this trick.']
      )
    ] },
    { id: 'oa', title: 'Arthritis: surface first', blocks: [
      p('It needs two things: a person at risk and a joint at risk. Then load does the rest.'),
      table('Who and which joint?', ['The person', 'The joint'], [
        ['Age', 'Wrong shape: dysplasia, impingement'],
        ['Genes', 'Old injury: ACL, meniscus, fracture'],
        ['Women after menopause (knee, hand)', 'Crooked leg'],
        ['Overweight', 'Heavy, repeated load'],
        ['Strong, dense bone', 'Weak muscles']
      ], 'Apley ch. 5, pp. 93–95.'),
      quickFig('apley-5-7', 'Hip arthritis. (a) Space gone on top. (b) The head is bald. (c, d) Cysts and hard bone where the load is.', APLEY('5.7', '97')),
      fig('insall-27-3', 'Arthritis as a slot machine: each risk makes the bad result more likely with every pull.', INSALL('27.3', '399')),
      fig('apley-5-5', 'Under the microscope: cysts, deep clefts, hard bone and scar cartilage.', APLEY('5.5', '95')),
      fig('rad-44-7', 'Same thing on film: narrow on top, cysts (black arrows), spurs (white arrows).', GRAINGER('44.7', '1120')),
      facts(
        ['In the hip most arthritis has a shape problem behind it.', 'Too little cover (dysplasia), too much cover (pincer), a bump (cam), old Perthes or slipped epiphysis.'],
        ['In the knee it is mostly load and old injury.', 'Bow leg, lost meniscus, torn ACL, body weight.']
      ),
      link('/topic/knee-osteoarthritis', 'Knee OA'), link('/topic/hip-osteoarthritis-tha', 'Hip OA')
    ] },
    { id: 'avn', title: 'Necrosis: bone first', blocks: [
      p('Blood stops. The bone dies, but it stays strong for some time. The trouble starts with repair: new vessels remove dead bone before new bone is ready. The weak zone cracks just below the surface.'),
      quickFig('apley-6-3', 'Cartilage is still thick and lifts off like the shell of an egg. The crack runs through dead bone.', APLEY('6.3', '109')),
      fig('apley-6-4', 'Step by step: dead wedge, crescent, collapse, arthritis.', APLEY('6.4', '110')),
      fig('rad-39-43', 'MRI: the double line around the dead zone.', GRAINGER('39.43', '996')),
      facts(
        ['Steroids and alcohol: most cases without injury.', 'Others: sickle cell disease, lupus, Gaucher disease, diving, radiation.'],
        ['The other hip is often sick too.', 'Always image both.'],
        ['Before collapse the head can sometimes be saved. After collapse it can only be replaced or watched.', 'The crescent is the border between the two.']
      ),
      link('/topic/hip-avn', 'Necrosis of the femoral head: stages and treatment')
    ] },
    { id: 'tell', title: 'Tell them apart on one film', blocks: [
      fig('apley-5-15', '(a) Arthritis: space gone, then collapse. (b) Necrosis: collapse, space still there.', APLEY('5.15', '104')),
      table('Four patterns', ['', 'Arthritis', 'Necrosis', 'Inflammation', 'Infection'], [
        ['First to go', 'Cartilage', 'Bone', 'Lining, then cartilage', 'Cartilage, fast'],
        ['Space', 'Narrow in one place', 'Wide until late', 'Narrow everywhere', 'Gone in weeks'],
        ['Bone', 'Hard, spurs', 'Flat, crescent', 'Thin, eaten edges', 'Eaten on both sides'],
        ['Joints', 'One or few', 'Often both hips', 'Many, both sides', 'One'],
        ['Blood', 'Normal', 'Normal', 'CRP up', 'CRP very high']
      ], 'Our own summary from Apley ch. 2, 3, 5 and 6.'),
      ifthen('Surprise on the film', [
        ['Young, both hips, history of steroids', 'MRI of both hips', 'Necrosis until proven otherwise.'],
        ['Space lost in weeks, fever', 'Aspirate', 'Infection.'],
        ['No pain, joint in pieces', 'Think of a nerve problem (Charcot)', 'Replacement usually fails there.']
      ]),
      pearl('Ask of every hip film: what went first, the space or the shape?'),
      remember(['SPACE OR SHAPE', 'Space lost first: arthritis. Shape lost first: necrosis.'])
    ] }
  ]
});
