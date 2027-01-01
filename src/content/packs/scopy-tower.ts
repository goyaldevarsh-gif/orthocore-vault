import { AANA_KNEE_FIG, ATLAS_KNEE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const KNEE = (fg: string, page: string) => AANA_KNEE_FIG(1, 'Goradia VK', fg, page);
const ATLAS = (fg: string, page: string) => ATLAS_KNEE_FIG(1, 'Vermesan D, Prejbeanu R', fg, page);

export const scopyTower = pack({
  id: 'scopy-tower-guide', title: 'The Arthroscopy Tower: Scope, Camera, Light and Video', place: 'scopyBasics', updated: '2026-12-23',
  summary: 'What each part of the arthroscopy set does, which scope to choose, how to keep the picture upright, and what to check before the first cut',
  aliases: ['white balance', 'camera white balance', 'scope sterilisation', 'scope sterilization', 'autoclave scope', 'scope fogging', 'arthroscope', 'arthroscopy tower', 'scope 30 degree', '70 degree scope', 'camera', 'light source', 'light cord', 'xenon', 'Hopkins rod lens', 'monitor', 'video system', 'autoclave scope', 'obturator', 'trocar', 'arthroscopy equipment', 'arthroscopy boom'],
  badges: ['AANA Knee ch. 1', 'Atlas of Knee Arthroscopy', 'AANA Shoulder'],
  basis: 'AANA The Knee ch. 1 (Goradia) · Atlas of Knee Arthroscopy ch. 1 (Vermesan, Prejbeanu) · AANA The Shoulder ch. 12',
  tagline: 'A good picture is the first instrument. Know the scope, keep the camera upright, and have a spare for everything that can break.',
  stats: [
    ['30°', 'Standard knee scope: 4 mm wide, 18 cm long', 'op', 'Atlas ch. 1: the standard instrument for knee arthroscopy is the 30° wide-angle scope. The 4 mm scope is the standard width and 18 cm the length it recommends.'],
    ['70°', 'Extra scope: for corners, kept in the room', 'info', 'AANA Knee ch. 1 and 7: have it available for the posterior knee. AANA Shoulder ch. 12: useful for subscapularis repair, biceps tenodesis and lateral row anchors.'],
    ['134 °C', 'Steam autoclave: the way to sterilise a scope', 'ok', 'Atlas ch. 1: gas is no longer used because of the environment, and a scope cannot be sterilised properly in a disinfectant solution.'],
    ['0°', 'Rarely used: the smallest field of view', 'warn', 'AANA Knee ch. 1.']
  ],
  look: [
    ['Before the first incision: scope, camera, light cord, pump and shaver all work, and a spare camera and a spare light cord are in the room.', 'Cameras and light cords wear and need repair or replacement (AANA Knee ch. 1).'],
    'Monitor at your eye level, controls where you can see them'
  ],
  act: [
    ['Use a 30° scope for most of the work.', 'A 0° scope has the smallest field. The 30° scope shows more when you rotate it (AANA Knee ch. 1).'],
    ['To see more, rotate the light cord. Keep the camera upright.', 'The view widens when the light source turns, not when the camera turns. If the camera keeps turning you cannot line up your instruments (AANA Knee ch. 1).'],
    ['Enter with the sheath and a blunt obturator, never a sharp trocar.', 'A sharp trocar can plunge into the joint and gouge the cartilage for good (Atlas ch. 1).']
  ],
  flags: [
    ['No spare camera or light cord in the room.', 'AANA Knee ch. 1 lists this as a basic precaution.'],
    ['Scope soaked in a disinfectant solution instead of autoclaved.', 'Atlas ch. 1: a scope cannot be sterilised that way.']
  ],
  numbers: ['Scope: 30°, 4 mm, 18 cm for the knee.', 'Autoclave 134 °C.'],
  key: [
    ['The 30° scope is the everyday scope. Add a 70° scope only after you own enough 30° scopes.', 'Atlas ch. 1: indications for 70° are limited, and mirrors or a change of portal often do the same job.'],
    ['You get a wider view by turning the light cord, and you keep the camera upright.', 'AANA Knee ch. 1: turning the camera makes triangulation hard.'],
    ['A short check of every part before you cut saves the operation.', 'AANA Knee ch. 1: failure to have the right equipment leads to poor results. Our own summary of the rule.']
  ],
  glance: [
    cards('The four parts of the picture', ['Microscope', 'Scope', 'Lenses in a tube: 30°, 4 mm', 'op'], ['Zap', 'Light', 'Source and cable to the scope', 'warn'], ['Video', 'Camera', 'Fits on the eyepiece, turns with the light cord', 'info'], ['Monitor', 'Monitor', 'At the surgeon’s eye level', 'ok']),
    sequence('Before the first incision', 'Scope, camera and light cord connected', 'Camera focused, picture sharp', 'Pump and shaver tested', 'Spare camera and light cord in the room', 'Monitor and controls seen from your place', 'Time-out'),
    dodont(['Rotate the light cord to look around', 'Keep the camera upright, as the leg hangs', 'Autoclave the scope'], ['Use a sharp trocar to enter the joint', 'Turn the camera to see more', 'Start with no spare cord or camera'])
  ],
  mistakes: [
    ['Turning the camera to look around', 'The picture tilts, and you lose the up and down of the joint, so instruments are hard to line up.', 'Turn the light cord. Keep the camera upright.'],
    ['Entering with a sharp trocar', 'It can plunge into the joint and damage the cartilage.', 'Use the sheath with a blunt obturator.'],
    ['No spare camera or light cord', 'A worn camera or cord stops the operation.', 'Have a spare of each opened or ready in the room.']
  ],
  from: 'AANA The Knee ch. 1; Atlas of Knee Arthroscopy ch. 1; AANA The Shoulder ch. 12.',
  refs: ['aana-knee-ch1', 'atlas-knee-ch1', 'aana-shoulder-book'],
  verify: [
    'The figures about steam sterilisation and the choice of scopes come from one atlas and one book chapter. Hospital policy decides how scopes are cleaned in practice.',
    'Our sources do not describe white balance, fogging or camera repair. They are left out on purpose, not forgotten.'
  ],
  parts: [
    { id: 'scope', title: 'The scope', refs: ['atlas-knee-ch1', 'aana-knee-ch1', 'aana-shoulder-book'], blocks: [
      p('The scope is a thin telescope. Its lenses, its fibres for light and its metal barrel make one tube. Modern scopes use the Hopkins rod lens system, which gives a smaller tube, a larger field and a brighter picture than the old lens systems.'),
      quickFig('scopy-scope-and-punches', 'A 30°, 4 mm scope (Hopkins), with punches, forceps and pointed probes.', ATLAS('1.3', '5')),
      table('Which angle, and when', ['Scope', 'Use', 'Source'], [
        ['0° (straight ahead)', 'Rarely used today. It gives the smallest field of view.', 'AANA Knee ch. 1'],
        ['30° wide angle', 'The standard for knee and for most shoulder work. Turn it to see more.', 'Atlas ch. 1; AANA Knee ch. 1'],
        ['70° wide angle', 'Looking round a corner: the posterior knee. In the shoulder: subscapularis repair, biceps tenodesis and lateral row anchors.', 'AANA Knee ch. 1; AANA Shoulder ch. 12']
      ], 'The books agree that a 30° scope is the standard. Atlas ch. 1 adds that a 70° scope can be left out by using arthroscopic mirrors or by moving the 30° scope to another portal.'),
      facts(
        ['Width: 4 mm is standard for the knee, even in children and teenagers.', 'Atlas ch. 1: scopes come from 1.7 to 4 mm. Only knees of children under 5 years need a 2.4 mm scope.'],
        ['Length: 18 cm is recommended for the knee.', 'Atlas ch. 1: a short scope cannot see the back of the medial meniscus in a large knee or in a thick leg, and cannot see all of the PCL.'],
        ['Barrel length matters more than width in a small joint.', 'Atlas ch. 1: with a long scope you cannot steady your finger on the knee, so you work with a free hand.'],
        ['Do not choose a scope only by angle and width.', 'Atlas ch. 1: makers differ in picture quality, so ask for sharp edges, enough brightness and fine detail.']
      ),
      warn('Enter with the sheath and a blunt obturator. A sharp trocar can plunge into the joint and cause permanent cartilage damage (Atlas ch. 1).')
    ], more: [
      p('The sheath has a coupler to hold the obturator or the scope, a spigot to connect inflow and outflow tubing, a barrel with suction openings, and a channel for the fluid. Once the sheath is in the joint, swap the obturator for the scope.'),
      table('Sterilising', ['Method', 'Status'], [
        ['Steam autoclave, 134 °C', 'The method used today'],
        ['Gas', 'Used in the past, now avoided because of the environment'],
        ['Disinfectant solution', 'Not enough for a scope']
      ], 'Atlas of Knee Arthroscopy, chapter 1. Your hospital policy applies.')
    ] },
    { id: 'light-video', title: 'Light, camera and monitor', refs: ['atlas-knee-ch1', 'aana-knee-ch1'], blocks: [
      p('Light travels from a source, along a cable, into the scope. A cold light source or a xenon source can be used, with a fibre-optic or a fluid-filled cable. The camera sits on the eyepiece and sends the picture to a monitor.'),
      how(
        ['Connect and focus', 'Camera on the eyepiece, light cable on the scope. Focus before you enter.', 'Atlas ch. 1: a properly focused camera gives sharp edges.'],
        ['Hold the camera upright', 'With the leg hanging, keep the camera and light cord vertical, and keep it so wherever the scope goes.', 'AANA Knee ch. 1: this keeps the picture matching the anatomy.'],
        ['Rotate the light cord to look around', 'The end of the scope turns with the cord, and the field of view widens.', 'AANA Knee ch. 1: the field of view improves by turning the light source, not the camera.'],
        ['Put the monitor at your eye level', 'It depends on whether you sit or stand.', 'Atlas ch. 1.']
      ),
      pearl('A second monitor is of less use in the knee than in the shoulder or hip, but it lets the assistant see (AANA Knee ch. 1).'),
      fig('scopy-two-monitors', 'Two flat-screen monitors let the surgeon and the assistant both see the picture.', KNEE('1-8', '10'))
    ], more: [
      p('Digital video can show two pictures side by side. The system can also record still images and video. The AANA chapter calls this a reference for the surgeon and a teaching tool for the patient. Some malpractice insurers advise against giving the patient a copy of the video, so ask yours first (AANA Knee ch. 1).')
    ] },
    { id: 'tower', title: 'The tower, the boom and the room', refs: ['aana-knee-ch1', 'atlas-knee-ch1'], blocks: [
      p('The boxes for the camera, shaver, pump and recording sit on a mobile tower, or hang from a boom in the ceiling. A boom has fewer cords on the floor, and the monitors can stand apart from the tower.'),
      fig('scopy-tower-and-boom', 'A mobile tower with two monitors (A), and a ceiling boom (B).', KNEE('1-9', '11')),
      fig('scopy-or-layout', 'An operating room for arthroscopy: tower, anaesthetic machine, and a table with a leg holder.', ATLAS('1.1', '4')),
      facts(
        ['Arrange the devices so you can see every control and spot a wrong setting quickly.', 'Atlas ch. 1.'],
        ['A trolley with all devices together is more efficient than devices spread around the table.', 'Atlas ch. 1.'],
        ['Use the shaver drive for saws and drills too.', 'Atlas ch. 1: the drive is costly, so using it for other powered tools widens its use.']
      )
    ], more: [
      fig('scopy-tower-modules', 'Camera, light source, shaver and electro-frequency units in the tower.', ATLAS('1.2', '4'))
    ] },
    { id: 'check', title: 'Check before you cut', refs: ['aana-knee-ch1'], blocks: [
      p('Most arthroscopy problems start before the first incision. This list comes from the pearls of AANA The Knee, chapter 1.'),
      facts(
        ['Make a list of the instruments and implants you need, and a second list of what you may need. Give both to the theatre early.', 'AANA Knee ch. 1.'],
        ['Tell the theatre which assistants you need, and meet the staff before the case.', 'AANA Knee ch. 1.'],
        ['Have extra cameras and light cords.', 'AANA Knee ch. 1: with repeat use they wear and must be repaired or replaced.'],
        ['Do a time-out before you start.', 'AANA Knee ch. 1: failing to do one may lead to wrong-site surgery.']
      ),
      link('/checklists/scopy-setup', 'Before the first incision: tick-off list', 'Room, equipment, patient and side'),
      link('/topic/scopy-positioning-guide', 'Positioning and the leg holder'),
      link('/topic/scopy-fluid-guide', 'Fluid and pump'),
      link('/topic/scopy-instrument-set-guide', 'Instruments: shavers, burrs, punches and probes')
    ] }
  ]
});
