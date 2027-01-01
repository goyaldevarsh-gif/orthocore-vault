import { AANA_KNEE_FIG, ATLAS_KNEE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const KNEE = (fg: string, page: string) => AANA_KNEE_FIG(1, 'Goradia VK', fg, page);
const MENISCUS = (fg: string, page: string) => AANA_KNEE_FIG(6, 'Richmond JC, McGonigle OP', fg, page);
const ATLAS = (fg: string, page: string) => ATLAS_KNEE_FIG(1, 'Vermesan D, Prejbeanu R', fg, page);

export const scopyInstruments = pack({
  id: 'scopy-instruments-guide', title: 'Instruments: Shavers, Burrs, Punches, Graspers and Probes', place: 'scopyBasics', updated: '2026-12-23',
  summary: 'What each hand and powered instrument is for, how to use a shaver or burr safely, and which punch reaches which corner',
  aliases: ['shaver', 'burr', 'basket punch', 'biter', 'grasper', 'probe', 'hook probe', 'radiofrequency', 'cautery', 'electrocautery', 'ablation', 'retrograde punch', 'suction punch', 'curette', 'arthroscopic scissors', 'arthroscopic knife', 'spinal needle', 'cannula', 'full radius blade', 'arthroscopy instruments'],
  badges: ['AANA Knee ch. 1, 2, 5, 6', 'Atlas of Knee Arthroscopy ch. 1', 'AANA Shoulder ch. 8'],
  basis: 'AANA The Knee ch. 1 (Goradia), ch. 2, ch. 5 and ch. 6 (Richmond, McGonigle) · Atlas of Knee Arthroscopy ch. 1 (Vermesan, Prejbeanu) · AANA The Shoulder ch. 8',
  tagline: 'Know which side of the blade cuts. Never shave or burr blindly. Choose the smallest, least aggressive tool that does the job.',
  stats: [
    ['4.0 mm', 'Shaver, routine meniscectomy', 'op', 'AANA Knee ch. 6 equipment list: a 4.0 mm motorised shaver, or 3.5 or 3.0 mm for a smaller or tighter knee.'],
    ['5.5 mm', 'Full-radius blade, front of knee', 'info', 'AANA Knee ch. 2 (synovectomy): a 5.5 mm full-radius blade works in the anterior compartment. A 3.5 mm full-radius blade or a 4.5 mm curved resector reaches small or hard places.'],
    ['10°', 'Up-curved punch: back of medial meniscus', 'ok', 'Atlas ch. 1: a punch with about 10° curve of the shaft and 10° angle of the jaws is useful for the posterior horn of the medial meniscus.'],
    ['2', 'Sides of a shaver: one cuts', 'warn', 'AANA Knee ch. 1: know the working side and the non-working side and keep the working side on the screen.']
  ],
  look: [
    ['Before you start: probe, spinal needle, punches in several shapes, graspers, shaver blades and a burr, and cautery are all in the room.', 'AANA Knee ch. 1 lists these as the basic working instruments.'],
    'The cutting window of the shaver is on the screen, not behind the tissue'
  ],
  act: [
    ['Keep a clear video of the working side of any shaver or burr, always.', 'AANA Knee ch. 1: this lowers the risk of injury you cause yourself, and the figure in this page shows the two views.'],
    ['Place the instrument without force. Move it with the joint. Take it out gently.', 'AANA Knee ch. 1: apply minimal or no torque to the shaft.'],
    ['Pick the smallest, least aggressive blade or burr that will do the job.', 'AANA Knee ch. 1: faster is not a reason to choose the most aggressive burr.']
  ],
  flags: [
    ['Shaving or burring when you cannot see the working end.', 'AANA Knee ch. 1: never shave or burr blindly.'],
    ['Forcing a straight punch into a tight medial compartment.', 'Atlas ch. 1: the posterior horn is hard to reach with a straight instrument because the tibial plateau is convex and the meniscus sits high on its back. Use an up-curved punch.'],
    ['Cautery used away from the bone near the coracoid.', 'AANA Shoulder ch. 8: keep the active surface in contact with bone, because nerves and vessels lie close.']
  ],
  numbers: ['Shaver 4.0 mm (3.5 or 3.0 mm in a tight knee) for meniscus.', 'Synovectomy (ch. 2): 5.5 mm full radius in front, 3.5 mm or a 4.5 mm curved resector behind.'],
  key: [
    ['A shaver or burr has a working side and a non-working side. Keep the working side in view.', 'AANA Knee ch. 1: a clear video of the working side lowers the risk of iatrogenic injury.'],
    ['The punch is the most used hand instrument. Shape matters less than having several shapes.', 'AANA Knee ch. 1: the choice of shape is mostly the surgeon’s preference, but different angles and curves must be available so that all areas can be reached.'],
    ['Cut at an easy edge, leave fragments to be cleared at the end, and use a grasper to take them out.', 'Atlas ch. 1: cutting begins at an accessible tissue margin, and the pieces are removed at the end with a shaver or a large irrigation cannula.']
  ],
  glance: [
    cards('Which tool for which job', ['Scissors', 'Punch (biter)', 'Cuts meniscus and soft tissue', 'op'], ['Hand', 'Grasper', 'Takes out pieces and loose bodies, holds sutures', 'info'], ['Search', 'Probe', 'Feels tears, tension and surfaces', 'ok'], ['Zap', 'Shaver, burr, cautery', 'Clears, shapes bone and seals bleeders', 'warn']),
    sequence('Safe use of a shaver or burr', 'See the working end', 'Insert without force', 'Run only when the working side faces the tissue', 'Move slowly, no torque on the shaft', 'Stop if you lose the view'),
    dodont(['Choose the smallest tool that works', 'Keep the cutting side on screen', 'Clear suction intermittently'], ['Shave or burr blindly', 'Pick the most aggressive burr for speed', 'Twist the shaft'])
  ],
  mistakes: [
    ['Running a shaver or burr with the working end out of view', 'You can cut cartilage, ligament or other tissue you cannot see.', 'Bring the working side onto the screen first, then start the blade.'],
    ['Choosing the most aggressive burr because it is faster', 'It removes bone you meant to keep, and control is poor.', 'Use the smallest, least aggressive tool that does the job, with slow steady movements.'],
    ['Pushing a straight punch into a tight medial compartment', 'The back of the medial meniscus is not reached and the cartilage is at risk.', 'Switch to an up-curved punch. Use the leg holder or post with valgus stress to open the space (AANA Knee ch. 6).']
  ],
  from: 'AANA The Knee ch. 1, 2, 5 and 6; Atlas of Knee Arthroscopy ch. 1; AANA The Shoulder ch. 8.',
  refs: ['aana-knee-ch1', 'atlas-knee-ch1', 'aana-knee-book', 'aana-shoulder-book'],
  verify: [
    'Our sources do not give blade speeds, vacuum settings, radiofrequency temperature or power settings. They are left out on purpose, not forgotten. Follow the maker’s instructions for the device you use.',
    'The punch shapes in the table come from two sources. They give shapes, not a ranking. Shape choice is a matter of surgeon preference, as AANA Knee ch. 1 says.',
    'Atlas ch. 1 says old arthroscopic scissors and knives are used less today. AANA Knee ch. 6 still lists knives as useful. We show both.'
  ],
  parts: [
    { id: 'shaver', title: 'Shavers and burrs', refs: ['aana-knee-ch1', 'atlas-knee-ch1'], blocks: [
      p('A shaver is a hollow rotating blade. It cuts soft tissue and sucks the pieces away. A burr does the same for bone. The two work in the same way and carry the same rule: you must know which side is the cutting side.'),
      quickFig('scopy-shaver-working-end', 'Keep the working end of the shaver in view (A). If it is out of view (B), do not use it.', KNEE('1-7', '9')),
      facts(
        ['Pick the smallest, least aggressive instrument that can do the job.', 'AANA Knee ch. 1: do not select the most aggressive burr just because it is faster.'],
        ['Know the working side and the non-working side of every blade and burr.', 'AANA Knee ch. 1: the surgeon must know which part is which, and keep a clear video of the working side.'],
        ['Put it in without force, move it with the joint, and take it out without force. Do not put torque on the shaft.', 'AANA Knee ch. 1.'],
        ['Use slow, steady and controlled movements, above all with a burr.', 'AANA Knee ch. 1.'],
        ['Small shavers clog more easily. Expect to clean them often.', 'AANA Knee ch. 1: smaller shavers and burrs clog more easily with debris and need frequent cleaning.']
      ),
      warn('Never shave or burr blindly (AANA Knee ch. 1).')
    ], more: [
      p('A powered set has a control unit, a cable from the control unit to the handpiece, the handpiece, the blades and suction. The drive is expensive. The Atlas advises that it can also drive saws and drills, which gives more use for the same device (Atlas ch. 1).'),
      fig('scopy-shaver-and-blade', 'Shaver pieces for soft tissue, and other instruments, with a no. 11 scalpel blade.', ATLAS('1.4', '5')),
      table('Blade sizes named in our sources', ['Job', 'Blade', 'Source'], [
        ['Routine meniscectomy', '4.0 mm shaver. 3.5 or 3.0 mm in a smaller or tighter knee.', 'AANA Knee ch. 6'],
        ['Synovectomy, front of the knee', '5.5 mm full-radius blade', 'AANA Knee ch. 2'],
        ['Synovectomy, small knee, back of the knee, under the menisci', '3.5 mm full-radius blade or 4.5 mm curved resector', 'AANA Knee ch. 2'],
        ['Posteromedial synovectomy', '4.5 mm shaver, worked from the edge to the centre. Watch the suction so the posterior capsule is not pulled into the blade.', 'AANA Knee ch. 2'],
        ['Scarring in the anterior knee (arthrofibrosis)', '4.0 to 4.5 mm aggressive shaver. A curved shaver reaches dense scar. Radiofrequency is preferred to keep bleeding under control.', 'AANA Knee ch. 5']
      ], 'Sizes are those used by the authors of each chapter for the operation named. They are examples, not rules.'),
      p('Suction. Intermittent suction clears debris. Continuous suction makes it hard to keep the joint distended (AANA Knee ch. 1). For the pump itself, see the fluid page.'),
      link('/topic/scopy-fluid-guide', 'Fluid and pump')
    ] },
    { id: 'punches', title: 'Punches, graspers, scissors and knives', refs: ['atlas-knee-ch1', 'aana-knee-ch1', 'aana-knee-book'], blocks: [
      p('Every hand instrument has jaws, a shaft and a handle. The shaft can be straight or curved. The jaws can be straight or angled to the shaft. The basket punch, also called a biter or cutting forceps, is the most commonly used.'),
      fig('scopy-punch-array', 'An array of punches facilitates resection of meniscal tears.', MENISCUS('6-3', '80')),
      table('Basket punches and what they solve', ['Type', 'Use', 'Source'], [
        ['Straight or up-angled', 'The most used shapes', 'Atlas ch. 1'],
        ['Up-curved shaft and up-angled jaws (about 10° each)', 'The back of the medial meniscus', 'Atlas ch. 1'],
        ['Suction punch', 'Sucks away the pieces as they are cut. It needs a wider shaft.', 'Atlas ch. 1'],
        ['Retrograde (back-biting) punch', 'Tissue just below or beside the portal. Example: the front attachment of a bucket-handle tear, which a forward punch through the medial portal may not reach.', 'Atlas ch. 1'],
        ['Narrow, wide, left, right, back, up-biting', 'The range your tray should hold', 'AANA Knee ch. 1']
      ], 'Atlas ch. 1 and AANA Knee ch. 1. Our sources do not rank one shape above another.'),
      facts(
        ['Start cutting at an easy tissue edge, such as the free margin.', 'Atlas ch. 1.'],
        ['Fragments stay in the joint at first. Remove them at the end with a shaver or a large-bore irrigation cannula.', 'Atlas ch. 1.'],
        ['A narrow, angled grasper is the basic instrument. Put it in closed, advance it to the target, turn it slightly and open it to take the piece.', 'Atlas ch. 1: it combines a small size with an angled tip.'],
        ['Use a grasper for meniscal fragments, loose bodies, cartilage flaps, osteophytes, synovial biopsy and sutures.', 'Atlas ch. 1 lists these uses.']
      )
    ], more: [
      table('Old and rare tools', ['Tool', 'What the books say'], [
        ['Arthroscopic scissors', 'Used early on. Hard or scarred tissue needs a lot of force, so they are rarely used today and have been replaced by cautery hooks or slender baskets (Atlas ch. 1).'],
        ['Mechanical knives', 'Used widely in the early days. Atlas ch. 1: they must never be used in tight back areas, as the tip can break off or go further back than planned. AANA Knee ch. 6 still lists straight, banana and back-cutting knives as useful for meniscal resection.'],
        ['Chisels', 'Ordinary chisels can gouge the cartilage. A chisel with rounded edges protects the cartilage and passes more easily through the portal. A curved chisel helps in notchplasty (Atlas ch. 1).'],
        ['Curettes', 'Sharp spoons for cleaning bone tunnels. Curettes with a special bone bevel smooth and round tunnels more easily. They also clear soft tissue or scar from bone (Atlas ch. 1).']
      ], 'The two books differ on knives. Both views are shown.')
    ] },
    { id: 'probe', title: 'The probe, the spinal needle and cannulas', refs: ['aana-knee-ch1', 'aana-knee-book'], blocks: [
      p('The probe is your finger inside the joint. Use it in every diagnostic look: it tells you what the eye cannot, such as tension, softness and where a tear starts and ends.'),
      facts(
        ['Probe the medial meniscus from above and from below to find every tear and to define its length and width.', 'AANA Knee ch. 6: the aim is to find tears, and to assess how stable the tear is and how close it is to the blood supply.'],
        ['Probe the cruciates too. Palpation tells you their tension as well as their anatomy.', 'AANA Knee ch. 6.'],
        ['A spinal needle finds the right place for a portal before you cut the skin.', 'AANA Knee ch. 1 and ch. 6: it is often helpful to place the anteromedial portal and the posterior portals this way.'],
        ['Cannulas are used less in the knee than in other joints. They are useful for posterior portals.', 'AANA Knee ch. 1: have several sizes, and know the smallest cannula that each of your instruments needs. A metal cannula lets a shaver screw in directly, and with an adapter the camera can be swapped between cannulas.']
      ),
      link('/topic/scopy-portals-guide', 'Portals and the systematic survey')
    ] },
    { id: 'energy', title: 'Cautery and radiofrequency', refs: ['atlas-knee-ch1', 'aana-knee-ch1', 'aana-shoulder-book'], blocks: [
      p('Electrosurgical instruments heat tissue with electric current. They can cut or coagulate. Arthroscopic use began in 1981 (Atlas ch. 1).'),
      ifthen('What the books use it for', [
        ['Controlling bleeding while cutting tissue (synovectomy, vascular tumours)', 'Cautery or radiofrequency ablation reduces bleeding.', 'AANA Knee ch. 2 says coagulation or ablation during resection of a vascular lesion helps reduce bleeding. AANA Knee ch. 5 prefers radiofrequency for arthrofibrosis dissection.'],
        ['Soft tissue near the coracoid or clavicle in the shoulder', 'Keep the active surface in contact with bone at all times.', 'AANA Shoulder ch. 8: this avoids injury to nerves and vessels close to the bone.'],
        ['Dissection near the base of the coracoid', 'Use it carefully. The brachial plexus lies several centimetres from the base of the coracoid.', 'AANA Shoulder ch. 8.']
      ]),
      pearl('Radiofrequency power, temperature and fluid settings are not in our sources, so they are not given here. Follow the maker’s guide.')
    ] },
    { id: 'which', title: 'Which one, and when', refs: ['aana-knee-ch1', 'atlas-knee-ch1', 'aana-knee-book'], blocks: [
      ifthen('Which instrument?', [
        ['Routine meniscectomy', '4.0 mm shaver (3.5 or 3.0 mm in a small or tight knee) and a basket punch', 'AANA Knee ch. 6; Atlas ch. 1.'],
        ['Back of the medial meniscus', 'Up-curved shaft and up-angled jaws punch', 'Atlas ch. 1.'],
        ['Tissue just below or beside the portal, or the front attachment of a bucket-handle tear', 'Retrograde (back-biting) punch', 'Atlas ch. 1.'],
        ['You want cut pieces removed as you go', 'Suction punch (needs a wider shaft)', 'Atlas ch. 1.'],
        ['Meniscal fragment, loose body, cartilage flap, osteophyte, synovial biopsy or a suture', 'Narrow, angled grasper', 'Atlas ch. 1.'],
        ['Front-of-knee synovectomy', '5.5 mm full-radius blade', 'AANA Knee ch. 2.'],
        ['Small knee, back of the knee, under the menisci', '3.5 mm full-radius blade or 4.5 mm curved resector', 'AANA Knee ch. 2.'],
        ['Dense anterior scar (arthrofibrosis)', '4.0 to 4.5 mm aggressive or curved shaver; radiofrequency to control bleeding', 'AANA Knee ch. 5.'],
        ['Bone tunnel to clean or round', 'Curette with a bone bevel', 'Atlas ch. 1.'],
        ['Tears, tension, where a tear starts and ends', 'Probe, from above and from below', 'AANA Knee ch. 6.'],
        ['Need the exact spot for a portal', 'Spinal needle before the skin cut', 'AANA Knee ch. 1 and ch. 6.'],
        ['Bleeding vascular tissue while you resect', 'Cautery or radiofrequency ablation', 'AANA Knee ch. 2.']
      ]),
      warn('Our sources do not rank one punch shape above another. The examples above are those used by the authors for the operation named, not rules.'),
      link('/topic/scopy-instrument-set-guide', 'The general arthroscopy set with pictures')
    ] }
  ]
});
