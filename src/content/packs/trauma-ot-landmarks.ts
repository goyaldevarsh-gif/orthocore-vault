import { AOP3_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, remember, sequence, table, warn } from './kit';

const AO_NAIL = (f: string, page: string) => AOP3_FIG('chapter 3.3.1 (Intramedullary nailing, Hessmann MH)', f, page);

export const traumaOtLandmarks = pack({
  id: 'trauma-ot-landmarks-guide', title: 'Mark the Landmarks: Why, What and How', place: 'traumaOtLandmarks', updated: '2026-12-25',
  summary: 'Why a surgeon marks the skin before painting and draping: to prevent wrong-side and wrong-level surgery, to place the incision over the bone path, to check alignment with the C-arm, and to find landmarks again when the field is covered',
  aliases: ['landmark marking', 'surface landmarks', 'marking the landmarks', 'skin marking', 'skin marker', 'mark the incision', 'site marking', 'side marking', 'mark the limb', 'mark the level', 'wrong level surgery', 'wrong site surgery', 'marking before draping', 'marker pen', 'cable technique', 'cautery cable alignment', 'axial alignment check', 'C-arm landmarks', 'incision marking femoral nail', 'bony landmarks', 'iliac crest line', 'AO Principles', 'McRae', 'Hessmann', 'Hoppenfeld', 'incision kahan lagana hai', 'landmark kyun mark kare'],
  badges: ['AO Principles', 'McRae', 'Hoppenfeld'],
  basis: 'AO Principles 3e ch. 3.3.1 (marking with the C-arm, cable technique) and the nail entry-point section · McRae 4e ch. 25 and 26 · Hoppenfeld, Surgical Exposures 4e ch. 6 · WHO checklist and Universal Protocol for side marking',
  tagline: 'Mark before you paint. Feel the bone, draw it, then confirm it with the C-arm. A line you can see after draping keeps the incision, the level and the alignment honest.',
  stats: [
    ['Before draping', 'Mark while you can still see and feel the limb', 'info', 'Once the drapes are on you see a covered limb. McRae also advises taking rehearsal C-arm images before painting and draping.'],
    ['About 10 cm', 'Antegrade femoral nail: stab incision is about this far proximal to the greater trochanter tip', 'info', 'AO Principles ch. 3.3.1: allow for the natural forward curve (antecurvation) of the femur when you plan the incision.'],
    ['3 cm', 'Paediatric flexible nail, retrograde: mark the skin this far proximal to the distal femoral physis', 'info', 'McRae ch. 25: identify the physis on imaging, then mark. Do not use a diaphyseal entry point.'],
    ['Needle and lateral film', 'Spine: confirm the level before you go deep', 'warn', 'Hoppenfeld ch. 6: the cervical facets and interspaces are tiny and a large part of the neck can be dissected for nothing.']
  ],
  look: [
    'Which side, which bone, which level: is it written, marked and on the films?',
    'Can you feel the bony points you need (trochanter, patella, iliac crest, spinous process)?',
    'Will the mark still be visible after painting and draping?'
  ],
  act: [
    'Mark the site on the ward with the patient awake, in permanent ink, with your initials',
    'Draw landmarks and the incision after palpating them, then confirm with the C-arm and a ruler',
    'Use skin marks for the alignment check: femoral head, knee, ankle'
  ],
  flags: [
    'Mark on a cast, dressing or sticker: it is removed before the cut',
    'Level doubt in the spine: needle and lateral film before going deep',
    'Mark washed off by the paint, or covered by the drape'
  ],
  numbers: ['Femoral nail incision: about 10 cm proximal to the trochanter tip (antegrade)', 'Tibial nail: incision in line with the nail path; knee about 100° bent'],
  key: [
    ['Mark what you will see, where you will cut, with a marker that survives the paint.', 'Stahel 2009 (Universal Protocol): ordinary pen washes off. The mark should be at or near the incision, made by someone who will be at the operation.'],
    ['Palpate first, then confirm by image. Never trust one alone.', 'AO ch. 3.3.1: identify the incision with the C-arm and a metal ruler, then mark the key landmarks with a skin marker.'],
    ['Skin marks are also measuring points.', 'AO cable technique: mark the centre of the femoral head and of the ankle on the skin, span a cautery cable between them and look at the knee on the C-arm. The cable should run slightly medial to the knee centre.'],
    ['Landmarks differ with body build, so check them.', 'AO: the trochanteric nail incision is 2–4 cm proximal to the greater trochanter depending on body habitus. In the spine, the iliac crest line crosses L4-5 only roughly (Hoppenfeld).'],
    ['Surface landmarks are what you need on the first day of every approach.', 'Hoppenfeld, Surgical Exposures: each approach starts with landmarks and the line of the incision, then the plane and dangers. See the approach pages.']
  ],
  glance: [
    sequence('From palpation to ink to image', 'Palpate', 'Draw', 'Confirm with C-arm', 'Check side and level', 'Paint', 'Drape', 'Time-out'),
    cards('Four jobs of a skin mark', ['ShieldCheck', 'Side and site', 'Right limb, right level, seen by the whole team', 'info'], ['Ruler', 'Incision', 'Over the bone path, not just over the fracture', 'info'], ['AlignVerticalSpaceAround', 'Alignment', 'Skin marks plus cable show the mechanical axis on the C-arm', 'ok'], ['Anchor', 'Level', 'Needle in bone and film before going deep', 'warn']),
    dodont(['Mark on the ward, awake patient, initials', 'Mark with the knee bent for TKR (see OT setup)', 'Confirm with a metal ruler or K-wire under the C-arm', 'Mark the C-arm position on the floor with tape'], ['Mark on a dressing or cast', 'Trust an ordinary pen under paint', 'Mark only the fracture and forget the entry point', 'Go deep in the spine before the level is confirmed'])
  ],
  mistakes: [
    ['Marking the fracture, not the entry point', 'A nail is placed through a distant entry point in line with the canal. An incision over the fracture is in the wrong place for the nail.', 'Mark the bony landmarks and the planned entry, then confirm with the C-arm and a ruler (AO ch. 3.3.1).'],
    ['Marking after the patient is anaesthetised or draped', 'The patient can no longer confirm the side and the mark may end up covered or washed off.', 'Mark on the ward, awake. Repeat at the time-out. Keep the mark visible after the drape.'],
    ['Trusting a spine level by feel alone', 'The cervical facets and interspaces are tiny, and surface landmarks (iliac crest line, hyoid, cricoid) are only rough guides.', 'Needle in the spinous process or body and a lateral film before you go deep (Hoppenfeld ch. 6).']
  ],
  from: 'AO Principles 3e, ch. 3.3.1 pp. 225 and 234 and the nail entry points section p. 799; McRae 4e ch. 25 p. 605 and ch. 26 p. 622; Hoppenfeld, Surgical Exposures 4e ch. 6; WHO checklist and Stahel 2009 for side marking.',
  refs: ['aop3-3-3-1', 'aop3-nail-entry', 'mcrae4-c26', 'mcrae4-ch25', 'hop4-ch6', 'who-checklist-2009', 'stahel-2009-marking'],
  verify: [
    'Side-marking rules come from the WHO manual and Stahel 2009 as used on our OT setup page, read through a web reader. Your hospital policy decides who marks, with what, and where.',
    'The numbers (about 10 cm, 2–4 cm, 3 cm) are the examples the books give for those operations. They are not a rule for every patient. Confirm with the C-arm.',
    'Hoppenfeld’s landmarks (hyoid C3, thyroid cartilage C4-5, cricoid and carotid tubercle C6, iliac crest line L4-5) are rough guides. The book itself asks you to confirm the level by a needle and a film.',
    'This page covers marking in general and a few operations in our sources. It does not cover marking for tumour surgery, hand surgery or sports operations, which we did not find in our books.',
    'The wrong-side rule when both sides are involved or the operation is bilateral is not covered here. Follow your hospital’s protocol.',
    'The cable technique is shown in AO Principles for femoral and tibial nailing. Its accuracy is the book’s own statement. We did not check it against other studies.'
  ],
  parts: [
    { id: 'why', title: 'Why we mark', refs: ['who-checklist-2009', 'stahel-2009-marking', 'mcrae4-c26', 'aop3-3-3-1'], blocks: [
      p('A marker pen is a safety tool. It speaks to the team when you are not speaking.'),
      table('The four jobs', ['Job', 'What the mark does'], [
        ['Side and site', 'Everyone can see which limb. Made awake, on the ward.'],
        ['Incision', 'The line goes over the bone path you planned.'],
        ['Alignment', 'Skin marks are points you can measure between.'],
        ['Level', 'A needle and a film fix the spine level.']
      ], 'Our summary of the sources on this page.'),
      quickFig('aop3-3-3-1-2-landmarks-femoral-nail', 'Antegrade femoral nailing: the stab incision lies about 10 cm proximal to the tip of the greater trochanter and allows for the natural forward curve of the femur. Identify it with the C-arm and a metal ruler and mark the landmarks with a skin marker pen.', AO_NAIL('3.3.1-2a', '225')),
      remember(['SMILE', 'Our own memory aid, not from a book. Side first, Mark with permanent ink, Image to confirm, Level in the spine, Expose the mark (keep it visible after draping).'])
    ], more: [
      facts(
        ['Rehearse the C-arm before painting and draping.', 'McRae ch. 26: table bars can hide the key area. Fix the table first, while the field is not sterile.'],
        ['Mark the C-arm position on the floor with tape.', 'AO ch. 4.9: after the patient is positioned, confirm C-arm settings and position using floor marks, to avoid moving it later.']
      ),
      link('/topic/trauma-ot-discipline-guide', 'OT ethics and discipline', 'Time-out, wrong-site prevention, sterile field')
    ] },
    { id: 'how', title: 'How to mark, step by step', refs: ['stahel-2009-marking', 'aop3-3-3-1', 'aop3-nail-entry', 'mcrae4-ch25', 'hop4-ch6'], blocks: [
      how(
        ['Palpate the bony points', 'Greater trochanter, patella, tibial tubercle, iliac crest, spinous process, as the operation needs.', 'The books give landmarks, not measurements for every build.'],
        ['Mark the side on the ward, awake', 'Permanent ink at or near the incision, with your initials.', 'Stahel: the mark must survive the paint, and be made by someone at the operation.'],
        ['Draw the planned incision', 'Along the nail path for nails, over the approach landmarks for plates.', 'AO: the tibial skin incision lies in line with the nail path; with the knee about 100° bent it lies over the lower end of the patella.'],
        ['Confirm with the C-arm and a ruler or wire', 'Move the mark if the image does not agree.', 'AO ch. 3.3.1; McRae paediatric retrograde nail: identify the physis, then mark the skin 3 cm proximal to it.'],
        ['Keep the mark visible after the paint and drape', 'Use a marker that does not wash off. Do not mark on a dressing.', 'Stahel; our OT setup page.'],
        ['Repeat at the time-out', 'Mark, consent and films should all say the same side.', 'WHO checklist.']
      ),
      table('Where landmarks guide you', ['Operation or region', 'Landmark or mark', 'What it gives you'], [
        ['Antegrade femoral nail', 'Greater trochanter tip; C-arm + metal ruler', 'Stab incision about 10 cm proximal to the tip, allowing for antecurvation (AO)'],
        ['Trochanteric-entry femoral nail', 'Greater trochanter; skin marker', 'Skin incision 2–4 cm proximal to the trochanter depending on habitus; entry medial to the tip to avoid malreduction (AO)'],
        ['Tibial nail', 'Patella and nail path, knee about 100° bent', 'Incision in line with the nail path; opening medial to the tibial crest (AO)'],
        ['Paediatric retrograde femoral flexible nail', 'Distal femoral physis on imaging', 'Skin mark 3 cm proximal to it, medial and lateral (McRae)'],
        ['Lateral clavicle fracture', 'Acromioclavicular joint marked on skin', 'Incision over the joint; a needle finds it after dissection (AO)'],
        ['Cervical spine, front', 'Hyoid C3, thyroid cartilage C4-5, cricoid and carotid tubercle C6', 'A rough level; confirm with a needle and a lateral film (Hoppenfeld)'],
        ['Lumbar spine, back', 'Iliac crest line crosses L4-5', 'Only a rough guide; confirm with a needle and a film (Hoppenfeld)']
      ], 'AO Principles 3e ch. 3.3.1 pp. 225, nail entry points section p. 799 and ch. 6.1.2; McRae 4e ch. 25 p. 605; Hoppenfeld, Surgical Exposures 4e ch. 6.'),
      warn('If side, level or the mark does not match consent or films, stop and resolve it before you cut.')
    ], more: [
      fig('aop3-3-3-1-11-cable-alignment-marks', 'Cable technique: with the C-arm beam vertical, mark the centre of the femoral head (step 1) and of the ankle (step 2) on the skin. An assistant spans a cautery cable between the marks. On the knee view the cable should run slightly medial to the centre of the knee. Any deviation shows the axial deviation in the frontal plane.', AO_NAIL('3.3.1-11', '234')),
      ifthen('Landmark and image do not agree', [
        ['Your marked line is off the bone path on the C-arm', 'Move the mark. Trust the image after you have palpated.'],
        ['The level is not clear in the spine', 'Needle in the spinous process or body, lateral film, then proceed (Hoppenfeld).'],
        ['Body habitus makes palpation hard', 'Use the C-arm and the book’s ranges (e.g. 2–4 cm for the trochanteric nail incision), then confirm.']
      ], 'AO Principles 3e; Hoppenfeld ch. 6.'),
      link('/topic/trauma-fixation-nails-guide', 'Nails: working length, reaming, entry', 'The operation these marks serve'),
      link('/topic/trauma-approach-cervical-guide', 'Approaches: cervical spine', 'Landmarks and levels in front and behind'),
      link('/topic/trauma-approach-lumbar-guide', 'Approaches: lumbar spine', 'Iliac crest line, level checks')
    ] },
    { id: 'link', title: 'Marking and the time-out', refs: ['who-checklist-2009', 'stahel-2009-marking'], blocks: [
      p('The mark is checked at three moments: on the ward (awake patient), at sign-in, and at the time-out before the cut.'),
      table('Do and do not', ['Do', 'Do not'], [
        ['Have the mark seen by the whole team', 'Start on a covered, unmarked limb'],
        ['Compare the mark, the consent and the film aloud', 'Rely on memory of which side'],
        ['Re-mark if the drape hides it (re-check first)', 'Let one person do all the checking alone']
      ], 'Our summary of the WHO checklist logic.'),
      link('/topic/ot-setup-guide', 'OT setup (knee and hip)', 'TKR incision with the knee at 90°, stockinette over the mark'),
      link('/topic/trauma-ot-discipline-guide', 'OT ethics and discipline', 'Three WHO stops, what to do when things do not match'),
      link('/topic/c-arm-fluoroscopy', 'C-arm basics', 'Views and technique')
    ], more: [
      facts(
        ['Cut down through the stockinette over the drawn line and your initials.', 'Scott: the covered leg then looks the same on both sides, so the initials confirm the limb at the time-out. See OT setup.'],
        ['TKR: draw the incision with the knee at 90°.', 'The skin moves by about 1 cm between straight and bent (Scott). See OT setup.']
      )
    ] }
  ]
});
