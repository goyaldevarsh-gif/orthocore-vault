import { CAMPBELL_HIP_FIG as CAMPBELL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, remember, sequence, table, warn } from './kit';

export const hipImplantFailure = pack({
  id: 'hip-implant-failure-guide', title: 'Why Hip Implants Fail', place: 'hipAfter', updated: '2026-12-23',
  summary: 'Wear, holes in the bone, loosening, metal reaction and broken parts: how it starts, how to find it early, and when to change what',
  aliases: ['hip implant failure', 'aseptic loosening', 'osteolysis', 'polyethylene wear', 'liner exchange', 'ALTR', 'ALVAL', 'pseudotumour', 'metallosis', 'metal ions', 'cobalt', 'chromium', 'trunnionosis', 'taper corrosion', 'MARS MRI', 'metal on metal', 'start-up pain', 'thigh pain', 'groin pain after THR', 'effective joint space', 'stem fracture', 'reasons for revision THR'],
  badges: ['Campbell'],
  basis: 'Campbell ch. 3, pp. 177–203 and 277–288',
  tagline: 'Tiny particles do more harm than big blows. The bone melts quietly, long before it hurts.',
  stats: [
    ['Under 1 µm', 'Size of the most dangerous plastic particle', 'danger', 'Small enough for a cell to eat. The cell cannot digest it, and calls for bone to be removed.'],
    ['Over 1 billion', 'Particles in one gram of tissue', 'warn', 'You see nothing on the film for years, but the body is full of it.'],
    ['6–12 months', 'Next film, once you have seen a hole', 'info', 'Holes grow without pain. The film is the only warning.'],
    ['About 10%', 'Need another operation after a liner change', 'warn', 'Campbell. Most of them because of dislocation.']
  ],
  look: ['Is the head still in the middle of the cup?', 'Any dark hole near a screw, the calcar or the trochanter?', 'Which bearing is inside?'],
  act: [
    ['Every painful hip: first ask if it is infected.', 'Loosening and infection look the same on a film. The treatment is opposite.'],
    ['Pain, metal parts and a good film: test cobalt and chromium.', 'The damage is in the soft tissue, and a plain film does not show it.'],
    ['Hole that grows: operate before the bone is gone.', 'Liner change today or a big reconstruction in five years.']
  ],
  flags: [
    ['Cobalt high, chromium nearly normal: think of the taper.', 'In a hip with a plastic liner, this ratio points to corrosion between head and neck.'],
    ['Sudden limp or noise after good years: broken part, worn-through liner or fracture.', 'Do not wait for the next visit.']
  ],
  numbers: ['First reason for a hip revision: dislocation in US hospital data, loosening in the UK registry.', 'Alpha-defensin was falsely positive in 31% of metal reactions.'],
  key: [
    ['Fluid carries the particles everywhere it can go.', 'Along screws, under the liner, down the stem. That is why holes appear far away from the joint.'],
    ['A cup with a hole behind it can still be firm.', 'So you may keep the cup, change the liner and fill the hole.'],
    ['Groin pain: cup. Thigh pain: stem.', 'Not a law, but a good first guess.'],
    ['Pain with the first steps, then better: loose.', 'The part moves, settles, and holds for some time.']
  ],
  glance: [
    sequence('Plastic wears', 'Cells eat particles', 'Cells call bone eaters', 'Bone melts', 'Part gets loose', 'Pain'),
    cards('Five ways to fail', ['Layers', 'Wear', 'Head is off centre', 'warn'], ['Droplet', 'Bone holes', 'No pain, but grows', 'danger'], ['ArrowDown', 'Loosening', 'Moves on films', 'danger'], ['Siren', 'Metal reaction', 'Fluid, dead muscle', 'danger'], ['Zap', 'Broken part', 'Sudden', 'warn']),
    dodont(['Compare films', 'Know the bearing and stem', 'Rule out infection first'], ['Wait for pain', 'Trust a normal film in metal hips', 'Change a firm cup without reason'])
  ],
  mistakes: [
    ['“No pain, so no visit”', 'The patient returns with half of the pelvis gone.', 'Film every few years, for life.'],
    ['Automatic cell count in a metal reaction', 'Dead cells and debris are counted as pus. Infection is diagnosed where there is none.', 'Ask the lab for a manual count.'],
    ['Metal head on a corroded taper at revision', 'It corrodes again.', 'Ceramic head with a titanium sleeve.']
  ],
  from: 'Campbell ch. 3, pp. 277–288.',
  refs: ['campbell-2021-ch3', 'njr-2026'],
  verify: [
    'Metal ion limits differ between countries and laboratories. The table is the one in Campbell (Table 3.6). Do not decide with one number alone.',
    'Plastic of today (cross-linked) wears much less. Many facts about bone holes come from older plastic.',
    'The score for metal reactions (Narkbunnam) is mentioned as in Campbell. The original paper was not opened.'
  ],
  parts: [
    { id: 'particles', title: 'How plastic melts bone', blocks: [
      p('With each step a little plastic comes off. The body sends cells to clean up. They swallow the particles, cannot digest them, and get angry. Their signals wake up the cells that remove bone.'),
      fig('camp-hip-3-141-biology', 'The chain in one picture: particles, angry cells, signals, and bone-removing cells.', CAMPBELL('3.141', '283')),
      facts(
        ['Joint fluid is the bus.', 'Every place that the fluid can reach belongs to the joint. This is called the effective joint space.'],
        ['Closed doors help.', 'A stem coated all around, a cup without holes and good cement keep the fluid out.'],
        ['Not only plastic.', 'Cement, metal and ceramic particles do the same. Plastic is just the most.']
      ),
      fig('camp-hip-3-142-femur-lysis', 'The coating did not go all around this stem. Fluid ran down and made large holes at the tip (arrows).', CAMPBELL('3.142', '284')),
      table('What makes wear faster', ['Patient', 'Surgeon', 'Implant'], [
        ['Young, active, heavy', 'Cup too steep', 'Old plastic, not cross-linked'],
        ['Many steps a year', 'Neck hits the rim', 'Thin liner, large metal head'],
        ['Third body: cement, wire', 'Liner not locked', 'Rough or scratched head']
      ], 'Campbell ch. 3, pp. 191–199 and 282–285.')
    ] },
    { id: 'holes', title: 'You see a hole. Now what?', blocks: [
      quickFig('camp-hip-3-143-cup-lysis', 'Worn plastic and a hole above the cup, but the parts were firm. New liner and head, and bone graft into the hole.', CAMPBELL('3.143', '284')),
      ifthen('Decide', [
        ['Small, no pain, does not grow', 'Film every 6 to 12 months', 'Some stay quiet for years.'],
        ['Grows, parts firm, plastic can be changed', 'New liner and head, graft', 'You remove the source of the particles.'],
        ['Cup loose, badly placed, lock broken, or worn through to metal', 'New cup', 'A new liner in a bad cup dislocates or comes out.'],
        ['Stem loose', 'New stem'],
        ['CT shows much more than the film', 'Trust the CT', 'A plain film shows only a part of the hole.']
      ], 'Campbell ch. 3, pp. 283–285.'),
      warn('After a liner change the hip is less stable, because you cut the capsule and nothing else has changed. Use a larger head, and protect it in the first weeks.')
    ] },
    { id: 'loose', title: 'Is it loose?', blocks: [
      p('Listen first. “The first steps hurt, then it gets better.” “My leg gets shorter and turns out.” This is a loose stem until you prove something else.'),
      table('Where is the pain?', ['Pain', 'First guess'], [['Groin or buttock', 'Cup'], ['Thigh', 'Stem'], ['Only at the first steps', 'Loose part'], ['At rest and at night', 'Infection'], ['Never good since surgery', 'Infection, never fixed, or not from the hip']], 'Campbell ch. 3, pp. 281 and 286.'),
      how(
        ['ESR and CRP', 'High? Aspirate the joint.', 'Because infection changes everything.'],
        ['Old films, all of them', 'Side by side.', 'Only movement proves it.'],
        ['CT', 'For holes and version.'],
        ['Bone scan', 'Only if still not clear.', 'It is hot for a year after surgery anyway.'])
      ,
      facts(
        ['Why do parts get loose?', 'They never joined with bone, or the bond was lost. Poor cement work is a common cause for the first group of years. Particles for the later years.'],
        ['Films can show loosening before the patient feels it.', 'That is the reason for follow-up.']
      ),
      link('/topic/thr-postop-xray-guide', 'Signs on the film'), link('/topic/painful-arthroplasty-guide', 'Painful joint step by step')
    ] },
    { id: 'metal', title: 'Metal reaction', blocks: [
      p('Metal against metal, or metal that corrodes at a joint between two parts, sets free cobalt and chromium. In some patients the soft tissue dies. The film looks normal.'),
      table('Three places where metal comes off', ['Place', 'Parts'], [['Metal on metal', 'Head against cup'], ['Taper', 'Head on neck'], ['Modular neck', 'Neck in stem']], 'Campbell ch. 3, pp. 285–287.'),
      fig('camp-hip-3-10-modular-neck', 'Modular neck. More choice for the surgeon, but one more place that corrodes.', CAMPBELL('3.10', '185')),
      table('Metal levels in blood', ['Hip', 'Cobalt', 'Cobalt / chromium'], [
        ['Metal on plastic, taper', 'Over 1', 'Over 1.4 to 2'],
        ['Metal on metal (one brand)', 'Over 2.4 to 3.2', 'Over 1.4'],
        ['Modular neck', 'Over 2.8', 'Over 3.8']
      ], 'Campbell ch. 3, Table 3.6, p. 286. Levels in micrograms per litre (parts per billion). They show risk, they do not prove it.'),
      how(
        ['Think of it', 'Groin pain, weak abductors, swelling, late dislocation.', 'The abductors may be dead.'],
        ['Cobalt and chromium in blood'],
        ['Special MRI (MARS) or ultrasound', 'Shows fluid, a mass and the muscles.'],
        ['Rule out infection', 'Manual cell count. Be careful with alpha-defensin.', 'It was falsely positive in 31%.'],
        ['Decide on all together', 'Symptoms, ions, scan, implant type.'])
    ], more: [
      fig('camp-hip-3-144', 'A, painful metal-on-metal hip. B, new cup with a plastic liner.', CAMPBELL('3.144', '287')),
      facts(
        ['At revision: remove dead tissue, keep the sciatic nerve safe.', 'The mass may lie around it.'],
        ['Stem firm and taper clean enough: keep the stem.', 'New ceramic head with a titanium sleeve.'],
        ['Expect dislocation.', 'Muscle and capsule are damaged. Think of dual mobility.'],
        ['Results are worse than in other revisions.', 'More infection, dislocation and new surgery. Send early.']
      )
    ] },
    { id: 'reasons', title: 'Why hips come back to theatre', blocks: [
      table('Reasons for revision in US hospitals, most common first', ['', 'Reason', 'How to prevent it'], [
        ['1', 'Dislocation', 'Cup, stem and spine together'],
        ['2', 'Loosening', 'Good fixation on day one'],
        ['3', 'Other mechanical problems', 'Right parts, clean taper'],
        ['4', 'Infection', 'Patient ready before surgery'],
        ['5', 'Holes in the bone', 'Modern plastic, follow-up'],
        ['6', 'Fracture', 'Cement in weak bone'],
        ['7', 'Wear', 'Cup not steep'],
        ['8', 'Broken implant', 'Rare today']
      ], 'US National Inpatient Sample, in Campbell ch. 3, p. 286. The last column is our short summary.'),
      facts(
        ['The UK registry has another order: loosening first (39.8% over all years, 31% in the last five).', 'The US list counts hospital stays. The UK registry counts all revisions over all its years. So read the source before you quote a “first reason”.'],
        ['Early years: surgeon. Late years: material.', 'Dislocation and infection come early. Wear and holes come late.'],
        ['Not every bad film needs surgery.', 'Pain is the main reason. Without pain: only if the bone is melting.']
      ),
      pearl('Write the exact implant names and sizes in the discharge letter. In 15 years somebody will need them at once.'),
      remember(['MIDDLE, MELT, MOVE, METAL', 'Head in the middle? Bone melting? Part moved? Which metal inside?']),
      link('/topic/thr-bearings-guide', 'Bearings compared')
    ] }
  ]
});
