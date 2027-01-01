import { APLEY_FIG as APLEY } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const hipAVN = pack({
  id: 'hip-avn', title: 'Osteonecrosis of the Femoral Head (AVN)', place: 'hipBasics', updated: '2026-12-23',
  summary: 'The young patient with groin pain and a normal X-ray: who to suspect, how to stage, when to save the head and when to replace it',
  aliases: ['crescent sign', 'femoral head necrosis staging', 'AVN', 'avascular necrosis', 'osteonecrosis', 'ONFH', 'femoral head necrosis', 'AVN hip', 'ARCO staging', 'Ficat', 'crescent sign', 'core decompression', 'vascularised fibular graft', 'steroid induced AVN', 'alcohol induced AVN', 'sickle cell hip', 'subchondral fracture', 'double line sign'],
  badges: ['ARCO/AAOS 2026', 'Apley', 'Campbell'],
  basis: 'ARCO guideline (2026, endorsed by AAOS) · ARCO staging 2019 · Apley 10th ed. ch. 6 and 19 · Campbell ch. 3',
  tagline: 'The race is against collapse. Before the crack you may save the head. After it you usually replace the hip.',
  stats: [
    ['Over 80%', 'Of non-traumatic cases: steroids or alcohol', 'danger', 'Both raise the blood fats and swell the fat cells in the marrow. The pressure rises in a closed bony box and the small vessels shut.'],
    ['MRI', 'The test. A normal X-ray proves nothing', 'op', 'X-ray changes seldom show before 3 months. MRI shows the dead zone long before that.'],
    ['Up to 75%', 'Have it in both hips', 'warn', 'So always scan both, even if only one hurts (Campbell).'],
    ['3 years', 'Large loaded lesions usually collapse within this time', 'warn', 'The dead bone is not repaired, and small cracks add up under load.']
  ],
  look: ['Groin pain in a young adult with a risk factor.', 'Crescent sign: a thin dark line just under the surface of the head.'],
  act: [
    ['Before collapse, with pain: joint-saving surgery may be considered.', 'Core decompression, with or without marrow concentrate, or a vascularised fibula. The evidence is weak.'],
    ['After collapse: replacement is favoured.', 'Once the round shape is lost, the socket wears too. Saving the head rarely lasts.'],
    ['Scan both hips and treat the cause.', 'Lower the steroid dose if the physician agrees. Stop alcohol.']
  ],
  flags: [
    ['Sudden worse pain in a known case: think that the head has cracked.', 'This moves the patient from “save” to “replace”. Repeat the film, or do a CT or MRI.'],
    ['Do not promise that core decompression will save the hip.', 'All joint-saving options rest on low or very low quality evidence.']
  ],
  numbers: ['Lesions over 25% of the head, in the loaded part, tend to progress.', 'Bone cells die after 12 to 48 hours without blood.'],
  key: [
    ['The femoral head is an end house on a one-way street.', 'Its vessels run up the neck and have few side roads. When they fail, there is no other way in.'],
    ['Dead bone does not collapse at once.', 'It is as strong as before. It fails later, because it cannot repair its small cracks.'],
    ['The cartilage lives on, fed by joint fluid.', 'So the joint space is normal until late. This separates necrosis from arthritis.'],
    ['Size and place decide the future.', 'A small lesion away from the load may never collapse. A big one under the roof usually does.'],
    ['The size is set on day one. It rarely grows.', 'So one good MRI tells you most of what you need.'],
    ['Pre-collapse or post-collapse is the only question that every system agrees on.', 'Learn that first. Then learn the stages.']
  ],
  glance: [
    cards('Four ways to block the blood', ['Scissors', 'Cut', 'Neck fracture, dislocation', 'danger'], ['Droplet', 'Clot', 'Thrombophilia, sickle cells', 'warn'], ['Waves', 'Squeeze', 'Fat cells swell: steroid, alcohol', 'warn'], ['Hourglass', 'Slow drain', 'Blocked veins, high marrow pressure', 'info']),
    sequence('What happens', 'Blood stops', 'Bone cells die', 'Marrow swells', 'New bone at the edge', 'Crack under the surface', 'Collapse', 'Arthritis'),
    dodont(['Order an MRI early', 'Scan both hips', 'Measure the size and place'], ['Wait for X-ray signs', 'Offer a non-vascularised fibula with core decompression', 'Core a head that has collapsed'])
  ],
  mistakes: [
    ['“Your X-ray is normal, take painkillers”', 'The head collapses before anyone looks.', 'Groin pain and a risk factor: order an MRI.'],
    ['Treating only the painful side', 'The other head collapses silently.', 'Scan both at the start.'],
    ['Calling it arthritis in a man of 35', 'The cause is missed, and the other hip and other joints too.', 'Ask about steroids, alcohol, sickle cell disease, lupus and old injury.']
  ],
  from: 'ARCO guideline 2026; Apley ch. 6, pp. 107–113, and ch. 19, pp. 559–561; Campbell ch. 3, p. 233.',
  refs: ['arco-aaos-onfh-2026', 'arco-staging-2019', 'apley10-ch6', 'apley10-ch19', 'campbell-2021-ch3'],
  verify: [
    'The ARCO guideline (adopted 20 January 2026, endorsed by AAOS 4 June 2026) was read through a web summary tool. Check the PDF before you quote exact words. The last part was not fully read.',
    'ARCO staging 2019 is taken from the abstract.',
    'First X-ray signs: Apley chapter 6 says seldom before 3 months, and chapter 19 says usually after 6 months.',
    'No dose is given for any drug, and no weight-bearing schedule after core decompression, because we found no source for them.',
    'The street and house picture is ours.'
  ],
  parts: [
    { id: 'why', title: 'Why the head dies', blocks: [
      p('Imagine a village at the end of one narrow road. Block the road and the village starves. The femoral head is that village.'),
      table('Who gets it?', ['Group', 'Examples'], [
        ['Injury', 'Displaced neck fracture, dislocation'],
        ['Drugs and habits', 'Steroids, alcohol'],
        ['Blood', 'Sickle cell disease, thrombophilia'],
        ['Whole-body disease', 'Lupus, Gaucher, kidney disease, HIV'],
        ['Pressure', 'Divers, compressed-air workers'],
        ['Treatment', 'Radiotherapy, chemotherapy'],
        ['Unknown', 'Many: called idiopathic']
      ], 'Apley Box 6.1 and Box 19.9; Campbell ch. 3, p. 233.'),
      facts(
        ['No steroid dose is known to be safe.', 'The total dose, the speed and other risks all count. Steroid and alcohol together are worse than either alone.'],
        ['The patient may not know that he or she took steroids.', 'They can be hidden in “tonics”, skin creams and joint injections. Ask in detail.'],
        ['Bone is a closed box.', 'When the fat cells swell, nothing can give way. The thin veins are pressed shut first.']
      ),
      fig('apley-19-45-avn', 'Necrosis after a neck fracture that was fixed with screws. The head has collapsed.', APLEY('19.45', '560')),
      fig('apley-19-46-sickle', 'Sickle cell disease. The right hip is already arthritic. On the left you can see the track of an earlier core decompression.', APLEY('19.46', '560'))
    ] },
    { id: 'find', title: 'Find it early', blocks: [
      quickFig('apley-6-6-avn-mri', 'MRI, T1. A dark band draws the border of the dead part. (a) A small one. (b) A large one, which is much more likely to collapse.', APLEY('6.6', '111')),
      rec('ARCO/AAOS 2026', 'Use MRI to diagnose osteonecrosis of the femoral head. Panel agreement 100%.', 'arco-aaos-onfh-2026', 'Strong'),
      ifthen('Which test?', [
        ['Pain and risk, normal film', 'MRI of both hips', 'It finds the dead zone before the X-ray changes.'],
        ['Known necrosis, is there a crack?', 'CT or MRI', 'Both see the crack better than an X-ray does.'],
        ['Head clearly flat on the film', 'X-ray is enough', 'The decision no longer needs an MRI.'],
        ['Is the pain from the necrosis?', 'Look for marrow oedema on MRI', 'ARCO calls it a better guide than joint fluid.']
      ], 'ARCO/AAOS 2026.'),
      fig('apley-6-5-avn-xrays', 'X-ray in three acts. (a) The crescent: a crack under the surface. (b) A dense band, but the head is still round. (c) Collapse.', APLEY('6.5', '110')),
      pearl('Ask for a lateral film too. The crescent often shows first in the anterior part of the head, and the AP can miss it.')
    ] },
    { id: 'stage', title: 'Stage it', blocks: [
      table('ARCO, revised in 2019', ['Stage', 'X-ray', 'In one word'], [
        ['I', 'Normal. MRI positive', 'Hidden'],
        ['II', 'Dense areas or cysts. Head round, no crack', 'Visible'],
        ['IIIA', 'Crack or collapse, 2 mm or less', 'Cracked'],
        ['IIIB', 'Crack or collapse, more than 2 mm', 'Flat'],
        ['IV', 'Joint space lost, socket worn', 'Arthritis']
      ], 'ARCO, J Arthroplasty 2020;35:933–940 (from the abstract).'),
      facts(
        ['Stage I and II: before collapse. Stage III and IV: after.', 'This one line decides the treatment.'],
        ['Use the 2019 version.', 'Older ARCO and Ficat systems use other numbers. Always say which system you use.'],
        ['Add the size and the place.', 'Stage tells you where the hip is today. Size tells you where it is going.']
      ),
      link('/classifications/arco-2019', 'ARCO 2019', 'Stages in full'),
      link('/classifications/ficat-arlet', 'Ficat and Arlet', 'The older system, still often quoted')
    ] },
    { id: 'size', title: 'Size and place', blocks: [
      table('Place: JIC type (on AP X-ray or T1 MRI)', ['Type', 'Where the dead bone lies'], [
        ['A', 'Medial third or less of the weight-bearing part'],
        ['B', 'Medial two-thirds or less'],
        ['C1', 'More than two-thirds, not reaching the edge of the socket'],
        ['C2', 'More than two-thirds and reaching the edge of the socket']
      ], 'Varshney, Essential Orthopedics, ch. 6, pp. 271 to 272. C1 and C2 are the big, load-bearing lesions.'),
      table('Size: Kerboul combined necrotic angle', ['Add AP arc + lateral arc', 'Risk of collapse'], [
        ['Under 190°', 'Low'],
        ['190° to 240°', 'Moderate'],
        ['Over 240°', 'High, and a poor sign for joint-saving surgery']
      ], 'Varshney, ch. 6, pp. 273 and 276. Measure the arc of dead bone on the AP film and on the lateral film, then add the two.'),
      facts(
        ['Use the same method each time.', 'The first X-ray method used 160° and 200° as cut-offs. MRI shows more dead bone, so its numbers run higher.'],
        ['Other poor signs for saving the head.', 'Crescent over 30% of the surface, collapse over 2 mm, a large cartilage defect on MRI, or a patient who will not keep to non-weight-bearing.'],
        ['Ficat and ARCO are not the same.', 'Ficat puts the crescent in stage II or III depending on the book. ARCO 2019 puts a crack in stage III.']
      ),
      link('/tools/avn-decision', 'Which option? Tool', 'Stage, place and size in, option out'),
      link('/classifications/ficat-arlet', 'Ficat and Arlet', 'The older system')
    ] },
    { id: 'treat', title: 'Save or replace?', blocks: [
      ifthen('Decide by collapse', [
        ['No symptoms, small, not under load', 'Watch, treat the cause', 'Many of these never collapse.'],
        ['No symptoms, large, under load', 'Discuss a small operation', 'Treatment may be considered by risk.'],
        ['Pain, stage I or II', 'Core decompression, or vascularised fibula', 'Weak recommendation, low or very low evidence.'],
        ['Stage III', 'Replacement is favoured', 'If the patient is likely to live more than 25 years, decide together.'],
        ['Stage IV', 'Total hip replacement', 'Both sides of the joint are worn.']
      ], 'ARCO/AAOS 2026; Apley ch. 6 and 19.'),
      warn('ARCO advises against core decompression with a non-vascularised fibular graft.'),
      facts(
        ['Core decompression lets the pressure out.', 'A channel is drilled up the neck into the dead zone. It relieves pain and may let new vessels in.'],
        ['Tablets have weak evidence.', 'Bisphosphonates, statins and blood thinners have been tried. ARCO makes no recommendation for other joint-saving treatments.'],
        ['Resurfacing needs good bone in the head.', 'Campbell keeps it for small dead areas, usually under half of the head.'],
        ['Fusion is a poor choice here.', 'The other hip is often affected too.']
      ),
      table('THR for necrosis: be ready for', ['Problem', 'What to do'], [
        ['Young patient', 'Hard-wearing bearing, such as ceramic on crosslinked polyethylene'],
        ['Bleeding, thick capsule, large effusion', 'Expect it. It is usually not infection'],
        ['Old fibula graft in the neck', 'Remove it all with a burr, or the stem goes in small and varus'],
        ['Higher risk of transfusion, infection, readmission', 'Optimise the disease behind it']
      ], 'Campbell ch. 3, p. 233.'),
      remember(['CRACK = CHANGE', 'The crescent is the turning point. Before it, save. After it, replace.'], ['Two hips, always', 'Scan the other side at the first visit.'], ['SPACE stays', 'Normal joint space with a bad head is necrosis, not arthritis.']),
      link('/pathways/avn-pathway', 'Is it AVN? Step by step', 'Tests and treatment in order'),
      link('/topic/thr-indications-guide', 'THR: when to operate', 'Indications and timing')
    ] }
  ]
});
