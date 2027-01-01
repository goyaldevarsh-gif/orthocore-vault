import { AANA_KNEE_FIG, AANA_SHOULDER_FIG, DELEE_SM_FIG, RANDELLI_FIG } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, quickFig, sequence } from './kit';
import { tool } from './instr-kit';

const R = (ch: number, a: string, f: string, pg: string) => RANDELLI_FIG(ch, a, f, pg);
const D = (f: string, pg: string) => DELEE_SM_FIG(11, 'Johnson D, Weiss WM', f, pg);
const AK = (ch: number, a: string, f: string, pg: string) => AANA_KNEE_FIG(ch, a, f, pg);
const AS = (ch: number, a: string, f: string, pg: string) => AANA_SHOULDER_FIG(ch, a, f, pg);

export const scopyInstrumentSet = pack({
  id: 'scopy-instrument-set-guide', title: 'Arthroscopy Instruments One by One: Scope, Probes, Punches, Passers and Aimers', place: 'scopyBasics', updated: '2026-12-27',
  summary: 'Each arthroscopy instrument explained with a picture: scope angles, probe, punch, grasper, scissors, shaver, radiofrequency, cannula, needle, suture passer, knot pusher, aimer and more',
  aliases: ['arthroscopy instruments', 'arthroscopic instruments', 'scope instruments', 'arthroscope', '30 degree scope', '70 degree scope', 'camera head', 'light cable', 'probe', 'hook probe', 'palpator', 'basket forceps', 'punch forceps', 'biter', 'grasper', 'grasping forceps', 'scissors', 'knife', 'hook knife', 'shaver', 'burr', 'radiofrequency', 'RF probe', 'ablator', 'cannula', 'trocar', 'obturator', 'blunt trocar', 'switching stick', 'Wissinger rod', 'spinal needle', 'suture passer', 'suture punch', 'shuttle relay', 'suture hook', 'nylon loop', 'needle with loop', 'knot pusher', 'suture cutter', 'rear entry aimer', 'ACL aimer', 'tibial guide', 'femoral aimer', 'all inside ACL device', 'FlipCutter', 'anchor inserter', 'meniscectomy set', 'basic arthroscopy set'],
  badges: ['Randelli ch. 2, 6, 8, 9, 11', 'DeLee & Drez ch. 11', 'AANA Knee and Shoulder'],
  basis: 'Arthroscopy: Basic to Advanced (ESSKA) ch. 2, 6, 8, 9, 11 · DeLee & Drez 4e ch. 11 · AANA The Knee ch. 1, 6, 23, 27 · AANA The Shoulder ch. 8, 11, 12, 16, 18',
  tagline: 'See it, feel it, cut it, pass it, tie it. Every arthroscopy instrument does one of these five jobs.',
  stats: [
    ['4 mm', 'Most common scope diameter', 'info', 'DeLee ch. 11: a 4 mm scope at 25 to 30° is the most common.'],
    ['30°', 'Most common viewing angle', 'info', 'Randelli ch. 2: arthroscopes are mostly 30°, but 0° and 70° exist.'],
    ['3 to 5.5 mm', 'Shaver sizes', 'op', 'DeLee ch. 11: shavers range from 3 to 5.5 mm, with a 2 mm option.'],
    ['4 mm', 'Probe tip length', 'info', 'DeLee ch. 11: the right-angled probe has a tip of 4 mm, so it can be used to measure.']
  ],
  look: [
    ['The basic knee set: probe, grasper, scissors, punches and a basket forceps, plus a shaver.', 'Randelli ch. 6 and ch. 8: probe, powerful grasping forceps, straight and angled 3.5 mm scissors, 3.5 and 5 mm punch forceps and a 90° basket forceps.'],
    'Light cable end is not resting on skin or drapes'
  ],
  act: [
    ['Use the probe to measure and palpate.', 'DeLee ch. 11: a 4 mm probe tip lets you measure.'],
    ['Keep the working side of a shaver or burr in view.', 'AANA Knee ch. 1.'],
    ['Place a cannula or obturator to protect structures at the portal.', 'AANA Shoulder ch. 16 and ch. 18.']
  ],
  flags: [
    ['The cable end of the light source rests on drapes or skin.', 'Randelli ch. 2: the end heats and may burn or start a fire.'],
    ['Radiofrequency on tissue near nerves.', 'AANA Shoulder ch. 8: keep the active surface on bone.']
  ],
  numbers: ['Scope 4 mm, 25 to 30° (knee). 70° or 90° for back corners, with a blind spot at the centre.', 'Shaver 3 to 5.5 mm. Probe tip 4 mm.'],
  key: [
    ['A larger offset of the scope widens the field of view but increases distortion.', 'Randelli ch. 2, Fig. 2.3.'],
    ['Palpate with the elbow, not the tip, so you can feel tissue.', 'DeLee ch. 11.'],
    ['A shaver has a cutting window that spins inside an outer tube with suction.', 'DeLee ch. 11.'],
    ['Radiofrequency can shrink collagen at low heat and destroy it at high heat.', 'DeLee ch. 11.']
  ],
  glance: [
    cards('Five jobs', ['Eye', 'See', 'Arthroscope, camera, light', 'info'], ['Search', 'Feel', 'Probe, hook probe, spinal needle', 'ok'], ['Scissors', 'Cut', 'Punch, basket, scissors, shaver, burr, RF', 'op'], ['Hand', 'Pass and tie', 'Passers, loops, knot pusher, aimers', 'info']),
    sequence('A typical meniscectomy', 'Scope and probe', 'Grasper holds the flap', 'Punch or basket cuts', 'Shaver smooths the rim', 'Probe checks stability'),
    dodont(['Use the smallest tool that works', 'Check the light cable', 'Keep the cannula in place when passing sutures'], ['Burr or shave out of view', 'Use RF away from bone near nerves', 'Rest the light cable on the drapes'])
  ],
  mistakes: [
    ['Resting the light-cable end on the drapes or on the skin', 'The end heats up and can burn the patient or ignite the drape.', 'Keep it away from skin and drapes, and switch the light off when the cable is disconnected (Randelli ch. 2).'],
    ['Using a straight punch where the angle of the meniscus does not allow it', 'The tip does not reach, and the cartilage is at risk.', 'Use an angled or curved punch, or a basket forceps with an angled jaw (DeLee ch. 11).'],
    ['Using radiofrequency without watching depth and temperature', 'Collagen can be destroyed and cartilage can be damaged (chondrolysis).', 'Use short bursts, watch the tip, and follow the maker’s guide (DeLee ch. 11).']
  ],
  from: 'Randelli ch. 2, 6, 8, 9, 11; DeLee & Drez ch. 11; AANA The Knee ch. 1, 6, 23, 27; AANA The Shoulder ch. 8, 11, 12, 16, 18.',
  refs: ['randelli-2016-ch2', 'randelli-2016-ch6', 'randelli-2016-ch8', 'randelli-2016-ch9', 'randelli-2016-ch11', 'delee-4e-ch11', 'aana-knee-ch23', 'aana-knee-ch27', 'aana-shoulder-ch8', 'aana-shoulder-ch11', 'aana-shoulder-ch12', 'aana-shoulder-ch16', 'aana-shoulder-ch18'],
  verify: [
    'The switching-stick photograph is from an open paper on a rotator cuff technique, and the cannula photograph (zone-specific cannulas) is from Kim’s knee arthroscopy book. No photograph of the plain smooth cannula was found.',
    'Several source captions name makers (suture punch, rear-entry aimer, pin-and-reamer device). The text here uses generic names only.',
    'The parts added from the former safe-use page (shavers, burrs, punches, graspers, probes) go deeper on safe use. The parts above name every tool, so figures are not repeated.',
    'Radiofrequency settings are not in our sources and are left out.',
    'Randelli names 4.5 mm for the arthroscope in the knee set, DeLee 4 mm as the most common. Both are in the books.'
  ],
  parts: [
    { id: 'which', title: 'Which one, and when', refs: ['randelli-2016-ch6', 'delee-4e-ch11'], blocks: [
      quickFig('instr-rand-6-1-basic-set', 'The basic set: a probe, scissors, punch forceps and grasping forceps.', R(6, 'Pujol N, Beaufils P', '6.1', '70')),
      ifthen('Which one, and when', [
        ['Normal view of the knee', 'A 30° scope, 4 mm.', 'DeLee ch. 11 and Randelli ch. 2.'],
        ['Back corners of a joint', 'A 70° or 90° scope. Expect a blind spot in the centre.', 'DeLee ch. 11.'],
        ['Small joints', 'A smaller scope, 1.9 or 2.5 mm.', 'DeLee ch. 11.'],
        ['Is the tear unstable or how long is it?', 'A hook probe with graduations to measure.', 'Randelli ch. 2.'],
        ['Cut meniscus', 'Punch or basket forceps, 3 to 5 mm. Small bites.', 'DeLee ch. 11.'],
        ['Soft tissue or small fragments', 'A shaver of 3 to 5.5 mm. Keep the cutting window in view.', 'DeLee ch. 11.'],
        ['Bleeding soft tissue, shrink collagen', 'Radiofrequency, bipolar or monopolar, with care about depth and temperature.', 'DeLee ch. 11 and Randelli ch. 2.'],
        ['Keep a portal open for instruments', 'Cannula, switching stick or Wissinger rod.', 'DeLee ch. 11 and Randelli ch. 2.'],
        ['Pass a suture through a meniscus or labrum', 'Direct or indirect suture passer, suture punch, or needle with nylon loop.', 'Randelli ch. 2 and ch. 11, AANA Knee ch. 23.']
      ]),
      link('/topic/scopy-instrument-set-guide', 'Shavers, burrs, punches, graspers and probes', 'Safe use in depth')
    ] },
    tool('scope', 'Arthroscope, camera and light cable', { file: 'instr-rand-2-3-scope-angles', cap: 'Image distortion and the change in apparent and real field of view with arthroscopes of different offset.', credit: R(2, 'Randelli PS, Cucchi D', '2.3', '15'), quick: true }, [
      ['What it is', 'A thin telescope with a lens at an angle, attached to a camera and a light cable.', 'Randelli ch. 2.'],
      ['How it works', 'Light goes down the scope, and the picture comes back to the camera. A larger angle (offset) looks further to the side. It widens the field but distorts more.', 'Randelli ch. 2, Fig. 2.3.'],
      ['Use', '4 mm at 25 to 30° for the knee. Smaller scopes for small joints. 70 or 90° scopes for back corners, which have a blind spot in the centre.', 'DeLee ch. 11.'],
      ['Choose', 'Most scopes are 30°. 0° and 70° scopes exist.', 'Randelli ch. 2.'],
      ['Watch', 'The light cable end heats up and must not rest on skin or drapes.', 'Randelli ch. 2.']
    ], ['randelli-2016-ch2', 'delee-4e-ch11'], [
      link('/topic/scopy-tower-guide', 'The arthroscopy tower', 'Scope, camera and light in more detail')
    ]),
    tool('probe', 'Probe and hook probe', { file: 'instr-rand-9-2-hook-probe', cap: 'A horizontal cleavage tear (a). The hook probe is used to separate the superior and inferior parts (b).', credit: R(9, 'Pereira H et al.', '9.2', '109') }, [
      ['What it is', 'A rod with a hook or a right-angled tip. Graduated probes measure size.', 'Randelli ch. 2 and DeLee ch. 11.'],
      ['How it works', 'It lets you feel what you see. The tip is 4 mm, so it also measures.', 'DeLee ch. 11.'],
      ['Use', 'Feel tears and tension, lift a flap, and separate layers of a horizontal tear.', 'Randelli ch. 9 and ch. 2.'],
      ['Watch', 'Palpate with the elbow, not the tip.', 'DeLee ch. 11.']
    ], ['randelli-2016-ch9', 'randelli-2016-ch2', 'delee-4e-ch11']),
    tool('punch', 'Punches and basket forceps', { file: 'instr-delee-11-2-basket-forceps', cap: 'A basket forceps for meniscal resection.', credit: D('11-2', '139') }, [
      ['What it is', 'Cutting forceps with a jaw. Baskets are 3 to 5 mm wide. They come straight, curved left or right, and angled up or down.', 'DeLee ch. 11.'],
      ['How it works', 'A hand grip closes the jaws and bites a piece. The cut piece sits in the hollow of the jaw.', 'DeLee ch. 11.'],
      ['Use', 'Take small bites. Low-profile and hooked jaw types reach tight places.', 'DeLee ch. 11.'],
      ['Choose', 'A 90° basket forceps and 3.5 mm and 5 mm punches are in the basic knee set.', 'Randelli ch. 6 and ch. 8.']
    ], ['delee-4e-ch11', 'randelli-2016-ch6'], [
      fig('instr-rand-8-5-meniscectomy-set', 'Instruments useful for meniscectomy.', R(8, 'Beaufils P, Pujol N', '8.5', '96')),
      link('/topic/scopy-instrument-set-guide', 'Punch shapes and where they reach')
    ]),
    { id: 'grasp', title: 'Graspers and scissors', refs: ['delee-4e-ch11', 'randelli-2016-ch6'], blocks: [
      p('A grasper holds tissue. Scissors cut it. Both are shown in the basic set above.')
    ], more: [
      facts(
        ['Grasping forceps have serrated teeth, or one or two sharp hooks, and one or both jaws move.', 'DeLee ch. 11.'],
        ['Use a grasper to hold a flap or to take out a loose body.', 'Randelli ch. 6: the basic set has a powerful grasping forceps with serrated jaws.'],
        ['Scissors are straight or hooked. Hooked ones are easier to use. Curved and angled ones also exist.', 'DeLee ch. 11.'],
        ['The basic set has straight and angled 3.5 mm scissors.', 'Randelli ch. 6.'],
        ['A knife goes through a cannula and may be straight, curved, end-cutting or hooked, some with magnetic blades.', 'DeLee ch. 11.']
      )
    ] },
    tool('shaver', 'Shaver and burr', { file: 'instr-delee-11-3-shaver-blade', cap: 'A typical shaver blade for meniscal resection.', credit: D('11-3', '140') }, [
      ['What it is', 'A hollow tube with a window, with another tube that spins inside it. Suction pulls tissue in.', 'DeLee ch. 11.'],
      ['How it works', 'The inner tube spins, and its edges cut tissue as the two windows match. The pieces are sucked away.', 'DeLee ch. 11.'],
      ['Use', '3 to 5.5 mm. Burrs shave bone in the same way.', 'DeLee ch. 11 and Randelli ch. 2.'],
      ['Watch', 'Keep the blade in view and close the outflow when it is in use. No blind burring, and use the least aggressive blade.', 'DeLee ch. 11 and AANA Knee ch. 1.']
    ], ['delee-4e-ch11', 'aana-knee-ch1'], [
      link('/topic/scopy-instrument-set-guide', 'Shaver and burr safety', 'Blade sizes by job')
    ]),
    tool('rf', 'Radiofrequency probe', { file: 'instr-aana-sh-18-7-radiofrequency', cap: 'Soft tissue is ablated with a radiofrequency device, or removed with a mechanical shaver, while keeping the tip on bone.', credit: AS(18, 'Plancher KD, Petterson SC', '18-7', '225') }, [
      ['What it is', 'A probe that heats tissue with electrical current. Monopolar uses a return pad. Bipolar has two poles at the tip.', 'DeLee ch. 11 and Randelli ch. 2.'],
      ['How it works', 'Heat cuts, seals vessels, or shrinks collagen. Low heat shrinks collagen. High heat destroys it.', 'DeLee ch. 11.'],
      ['Use', 'Clearing soft tissue and controlling bleeding.', 'AANA Shoulder ch. 18 and AANA Knee ch. 2.'],
      ['Watch', 'Depth of penetration, temperature and chondrolysis. Keep the active surface on bone near nerves and vessels.', 'DeLee ch. 11 and AANA Shoulder ch. 8.']
    ], ['delee-4e-ch11', 'aana-shoulder-ch18', 'aana-shoulder-ch8']),
    tool('cannula', 'Cannula, obturator and switching stick', { file: 'instr-aana-sh-16-3-cannula-obturator', cap: 'A cannula and a cannulated obturator for screw insertion. The tip of the obturator protrudes about 5 mm beyond the cannula.', credit: AS(16, 'Sugaya H', '16-3', '192') }, [
      ['What it is', 'A cannula is a tube that holds a portal open. An obturator or blunt trocar fills the tube while it goes in. A switching stick (Wissinger rod) keeps the track when you change instruments or the scope.', 'DeLee ch. 11 and Randelli ch. 2.'],
      ['How it works', 'The blunt tip pushes tissue aside without cutting. The tube then stays and lets instruments pass without damage.', 'DeLee ch. 11 and AANA Shoulder ch. 16.'],
      ['Use', 'Keep a portal open. Pass sutures. Cannulas can be smooth or threaded, rigid or flexible.', 'Randelli ch. 2.']
    ], ['delee-4e-ch11', 'randelli-2016-ch2', 'aana-shoulder-ch16', 'wanitchanont-2025', 'kim-2021-meniscus-bae'], [
      fig('instr-pmc-switching-stick', 'A switching stick passed through the anterolateral portal to the tear site, with the arthroscope in the posterior portal (right shoulder, beach-chair position).', 'Courtesy: Wanitchanont T, Lertwiram P, Vijittrakarnrung C. Switching stick–guided spinal needle repair technique for small size rotator cuff tear. Arthrosc Tech 2025;14(4):103309, Figure 3. Licence CC BY (open access, PMC12126012).'),
      fig('instr-kim-cannulas', 'Zone-specific cannulas for inside-out meniscus repair.', 'Courtesy: Bae JH. Meniscal injury and surgical treatment: meniscectomy and meniscus repair. In: Kim JG (ed). Knee Arthroscopy: An Up-to-Date Guide (Springer, 2021), Fig. 6, p. 186.'),
      fig('instr-aana-sh-18-11-blunt-obturator', 'A blunt obturator or trocar retracting the artery out of harm’s way, so that the suprascapular nerve can be seen.', AS(18, 'Plancher KD, Petterson SC', '18-11', '226'))
    ]),
    tool('leg-holder', 'Leg holder and lateral post (knee)', { file: 'instr-aana-1-10-leg-holders', cap: 'Different types of leg holder and a lateral post. A, a holder for both legs. B, a unilateral holder with the tourniquet inside it. C, a unilateral holder with the tourniquet outside. D, a lateral post.', credit: AK(1, 'Goradia VK', '1-10', '12') }, [
      ['What it is', 'A padded support that holds the thigh, or a post at the side of the thigh, so the knee can be bent and opened with valgus stress.', 'AANA Knee ch. 1.'],
      ['How it works', 'A leg holder fixes the thigh. A lateral post is a firm stop for the thigh, and the leg stays free to move.', 'AANA Knee ch. 1.'],
      ['Use', 'Choose a unilateral holder or a lateral post, and protect the other leg.', 'AANA Knee ch. 1.'],
      ['Choose', 'Lateral post: quicker set-up, free movement, and a figure-of-4 position. Its drawback is that the leg slides off it with valgus stress, so an assistant presses down on the thigh. Leg holder: the risk is a medial collateral ligament injury from too much valgus stress, and knee flexion is limited.', 'AANA Knee ch. 1.'],
      ['Watch', 'A holder for the non-operative leg can press on the peroneal nerve at the fibular neck, so pad it.', 'AANA Knee ch. 1.']
    ], ['aana-knee-ch1'], [link('/topic/scopy-positioning-guide', 'Positioning', 'Knee and shoulder set-up')]),
    tool('needle', 'Spinal needle', { file: 'instr-aana-sh-8-4-spinal-needle', cap: 'Anterior portal set-up. The spinal needle is seen below the coracoid (A) and above the coracoid (B).', credit: AS(8, 'Rush LN, O’Brien MJ, Savoie FH III', '8-4', '87') }, [
      ['What it is', 'A long thin needle used to find the portal from outside.', 'AANA Shoulder ch. 8.'],
      ['How it works', 'You see it inside the joint on the screen, and you choose where the portal is by its line.', 'AANA Shoulder ch. 8.'],
      ['Use', 'Place first, then cut the skin where the needle enters.', 'AANA Shoulder ch. 8 and AANA Knee ch. 1.']
    ], ['aana-shoulder-ch8'], [link('/topic/scopy-portals-guide', 'Portals', 'Where they go')]),
    tool('passer', 'Suture passers and nylon loop needle', { file: 'instr-aana-sh-12-4-suture-passer', cap: 'An antegrade suture passer is used to pass a suture through the rotator cuff, about 3 mm lateral to the musculotendinous junction.', credit: AS(12, 'Burkhart SS, Denard PJ', '12-4', '139') }, [
      ['What it is', 'A device with a hollow needle or a hook that carries suture through tissue. They are direct or indirect.', 'Randelli ch. 2.'],
      ['How it works', 'The needle pierces tissue and delivers the suture, which is pulled out of the portal.', 'AANA Shoulder ch. 12.'],
      ['Use', 'Rotator cuff, labrum, meniscus.', 'AANA Shoulder ch. 12 and Randelli ch. 11.']
    ], ['aana-shoulder-ch12', 'randelli-2016-ch2', 'randelli-2016-ch11'], [
      fig('instr-rand-11-8-nylon-loop-needle', 'A needle with a nylon loop used to retrieve sutures in an outside-in repair (a), shown by transillumination (b).', R(11, 'Pereira H et al.', '11.8', '133'))
    ]),
    tool('knot-pusher', 'Knot pusher', { file: 'instr-aana-sh-11-5-knot-pusher', cap: 'The knot pusher helps cinch the knot down, creating the labral bumper.', credit: AS(11, 'Ferkel E, Curtis A, Miller S', '11-5', '128') }, [
      ['What it is', 'A rod with a notch at the tip.', 'AANA Shoulder ch. 11.'],
      ['How it works', 'It slides the knot down the limb to the tissue and holds it while you tighten.', 'AANA Shoulder ch. 11.'],
      ['Use', 'After tying an arthroscopic knot.', 'AANA Shoulder ch. 11.']
    ], ['aana-shoulder-ch11'], [link('/topic/scopy-sutures-anchors-guide', 'Sutures, anchors and knots')]),
    tool('aimer', 'Suture punch, rear-entry aimer and introducer (ACL repair and meniscus)', { file: 'instr-aana-23-3-rear-entry-aimer', cap: 'A rear-entry aimer allows anatomic tunnel placement and protects the intact ligament fibres from the drill. The aiming arm can also be used to pull suture over the top.', credit: AK(23, 'Shelton W, Mathis T', '23-3', '317') }, [
      ['What it is', 'A suture punch passes and retrieves sutures. The aimer is a guide for a tunnel. The introducer carries a passing suture through the portal and over the top.', 'AANA Knee ch. 23.'],
      ['How it works', 'The aimer sets the drill path from the back. The arm protects intact fibres.', 'AANA Knee ch. 23.'],
      ['Use', 'ACL repair techniques.', 'AANA Knee ch. 23.']
    ], ['aana-knee-ch23'], [
      fig('instr-aana-23-2-suture-punch', 'A suture punch for passing and retrieving sutures.', AK(23, 'Shelton W, Mathis T', '23-2', '317')),
      fig('instr-aana-23-4-rear-entry-introducer', 'A rear-entry introducer used to deliver a passing suture through the anterolateral portal and over the top.', AK(23, 'Shelton W, Mathis T', '23-4', '317'))
    ]),
    tool('pin-reamer', 'Pin-and-reamer in one unit', { file: 'instr-aana-27-2-flipcutter', cap: 'A pin and reamer in one unit. The 3.5 mm pin is drilled into the centre of the socket, then flipped to become a reamer.', credit: AK(27, 'Smith PA', '27-2', '374') }, [
      ['What it is', 'A device used in all-inside ACL surgery.', 'AANA Knee ch. 27.'],
      ['How it works', 'A pin is drilled at the right point. A simple mechanism flips it into a reamer. After reaming, it is re-flipped to remove it. A suture is passed through the pin tract.', 'AANA Knee ch. 27.'],
      ['Use', 'To make a socket from inside out without drilling all the way through.', 'AANA Knee ch. 27.']
    ], ['aana-knee-ch27'], [link('/topic/scopy-acl-allinside-guide', 'All-inside ACL')])
  ]
});
