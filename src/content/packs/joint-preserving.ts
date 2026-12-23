import { APLEY_FIG as APLEY, CAMPBELL_HIP_FIG as HIP, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const jointPreserving = pack({
  id: 'joint-preserving-guide', title: 'Save the Joint: Surgery Before Replacement', place: 'planning', updated: '2026-12-23',
  summary: 'Osteotomy, hip arthroscopy, core decompression, cartilage repair and fusion: for whom, how long it lasts, and when it is already too late',
  aliases: ['joint preservation', 'joint preserving surgery', 'hip preservation', 'periacetabular osteotomy', 'PAO', 'Ganz osteotomy', 'Bernese osteotomy', 'hip arthroscopy', 'FAI', 'femoroacetabular impingement', 'cam', 'pincer', 'core decompression', 'vascularised fibula', 'distal femoral osteotomy', 'DFO', 'HTO', 'microfracture', 'ACI', 'osteochondral graft', 'OATS', 'mosaicplasty', 'arthrodesis', 'hip fusion', 'knee fusion', 'alternatives to arthroplasty'],
  badges: ['ARCO/AAOS 2026', 'FASHIoN 2018', 'Campbell'],
  basis: 'ARCO/AAOS osteonecrosis guideline 2026 · Lancet 2018 (FASHIoN) · Acta Orthop 2020 (1385 PAO) · Insall & Scott 6th ed. ch. 121 and 125 · Campbell (2021) ch. 5 · Apley ch. 19',
  tagline: 'Young patient, crooked mechanics, living cartilage: correct the mechanics. No cartilage left: do not try.',
  stats: [
    ['80%', 'of hips still their own 14 years after PAO', 'ok', '1385 hips from one Danish centre, 90% at 10 years. Almost all of them had no arthritis before surgery.'],
    ['+6.8 points', 'Hip arthroscopy over good physiotherapy', 'info', 'FASHIoN trial, 348 patients, scale of 100, after one year. Real, but small. The smallest gain that a patient feels is about 6.'],
    ['Before the crescent', 'Last moment to save a necrotic head', 'danger', 'When the bone below the cartilage has cracked, saving operations are less predictable than a THR.'],
    ['70–90%', 'High tibial osteotomies still working at 10 years', 'warn', 'Insall & Scott. Most series are near 70%. One study of 412 patients found 90% with the opening wedge and 75% with the closing wedge.']
  ],
  look: ['Age and wishes.', 'Is there cartilage left? Measure the space on a standing film.', 'Is there a mechanical fault that can be corrected?'],
  act: [
    ['Ask three questions: young, cartilage, correctable?', 'Three times yes: think of saving. One no: think again.'],
    ['Send early.', 'These operations fail when they come late. A hip clinic can only save what is still there.']
  ],
  flags: [
    ['Inflammatory arthritis: no osteotomy, no half joint.', 'The disease attacks the whole lining. The healthy side will not stay healthy.'],
    ['Less than 2 mm of space in the hip: no arthroscopy.', 'The trials did not even include such hips. Results are poor and a THR follows soon.']
  ],
  numbers: ['After a knee osteotomy: 4 to 6 months until the leg feels normal again.', 'PAO over 40: about 2.5 times the risk of ending in a THR, compared with under 20.'],
  key: [
    ['Preservation buys time, not eternity.', 'Ten to twenty good years are a success when a patient is 25.'],
    ['Cartilage repair in a crooked leg fails.', 'The new surface gets the same overload that destroyed the old one. Straighten first.'],
    ['Saving is less predictable, replacing is more reliable but has rules.', 'After an osteotomy the patient may run and lift. After a replacement better not.'],
    ['Do not close the door.', 'Think of the later replacement when you place scar, plate and correction.']
  ],
  glance: [
    cards('Three questions', ['User', 'Young?', 'Mostly under 40 to 50', 'info'], ['Layers', 'Cartilage left?', 'Space on a good film', 'ok'], ['RotateCw', 'Correctable?', 'Shape, line, blood supply', 'op']),
    sequence('From small to large', 'Exercise and weight', 'Arthroscopy or repair', 'Osteotomy', 'Half joint', 'Whole joint', 'Fusion'),
    dodont(['Correct the mechanics', 'Tell the patient how long it lasts', 'Plan for the later replacement'], ['Wash out an arthritic knee', 'Save a hip that is bone on bone'])
  ],
  mistakes: [
    ['Arthroscopic washout for knee arthritis', 'No lasting benefit, with the risks of a real operation.', 'Say no, and explain why. NICE (2022) advises against it.'],
    ['Core decompression after collapse', 'Hole in the bone, same pain, THR within a year or two.', 'MRI or CT first: is there a crack below the surface?'],
    ['Seeing the bump, missing the shallow socket', 'The rim is trimmed in a hip that already has too little cover. It becomes unstable.', 'Measure the centre–edge angle before every hip arthroscopy.']
  ],
  from: 'ARCO/AAOS 2026; Griffin 2018; Larsen 2020; Insall & Scott ch. 121 (pp. 1323–1341) and 125 (pp. 1405–1406); Campbell ch. 5, p. 348; Apley pp. 536 and 554–561.',
  refs: ['arco-aaos-onfh-2026', 'griffin-2018-fashion', 'larsen-2020-pao', 'insall-6e-ch121', 'insall-6e-ch125', 'campbell-2021-ch5', 'apley10-ch19', 'aaos-knee-surgical-2022', 'apley10-ch5', 'nice-ng226'],
  verify: [
    'PAO: 80% at 14 years has a wide range (68 to 88%), because few hips were followed that long. Age over 40: hazard ratio 2.5 (1.03 to 6.0) against under 20.',
    'FASHIoN: more complications after arthroscopy, mostly small, but one hip got infected and ended as a THR. The trial measured one year only.',
    'Age limits for preservation are habits of authors, not laws. Condition and wishes count more.',
    'ARCO/AAOS advice on saving operations is graded weak, with low or very low evidence.'
  ],
  parts: [
    { id: 'who', title: 'Who is it for?', blocks: [
      p('A replacement removes the problem and the joint. A saving operation keeps the joint and removes the cause. That only makes sense if something worth saving is left.'),
      table('Save or replace?', ['', 'Save', 'Replace'], [
        ['Age', 'Mostly under 50', 'Mostly over 60'],
        ['Cartilage', 'Most of it alive', 'Gone'],
        ['Cause', 'One fault you can correct', 'Whole joint worn'],
        ['Work and sport', 'Heavy work, running', 'Walking, cycling, swimming'],
        ['Pain relief', 'Good, less sure', 'Very good, quick'],
        ['Later', 'Replacement still possible', 'Revision']
      ], 'Our own summary of Insall & Scott ch. 125 and Apley ch. 19.'),
      ifthen('Match fault and operation', [
        ['Bow leg, inner side worn, under 60', 'High tibial osteotomy'],
        ['Knock knee, outer side worn, young', 'Osteotomy of the lower femur'],
        ['Shallow hip socket, round joint, good space', 'Periacetabular osteotomy (PAO)'],
        ['Bump on the neck, torn labrum, good space', 'Physiotherapy first, then arthroscopy'],
        ['Necrosis with pain, head still round', 'Core decompression'],
        ['One hole in the cartilage, straight stable leg', 'Cartilage repair']
      ]),
      warn('Smoking, high body weight, and a patient who cannot stay off the leg for weeks: bone may not heal. Solve this first.')
    ] },
    { id: 'hip', title: 'Hip: turn the socket, trim the bump', refs: ['larsen-2020-pao', 'griffin-2018-fashion', 'apley10-ch19'], blocks: [
      p('Shallow socket (dysplasia): the head has too little roof, and the edge is overloaded. In a PAO the socket is cut free from the pelvis, turned over the head and fixed with screws. The posterior column stays whole, so the pelvis stays stable.'),
      quickFig('apley-19-8', 'PAO. Left: the head is uncovered. Right: two years later it has a roof.', APLEY('19.8', '536')),
      table('How long does a hip last after PAO?', ['Years', 'Own hip'], [['2', '99%'], ['5', '96%'], ['10', '90%'], ['14', '80%']], 'Larsen et al., Acta Orthop 2020, 1385 hips. End point: THR.'),
      p('Impingement (FAI): a bump on the neck (cam) or too much rim (pincer) hits in deep flexion and tears the labrum. The bump is trimmed and the labrum sutured, today mostly through the arthroscope.'),
      fig('apley-19-36', 'Cam bump before and after trimming.', APLEY('19.36', '556')),
      fig('apley-19-38', 'Open way: the hip is dislocated safely, the bump is shaved, and the neck gets its waist back.', APLEY('19.38', '557')),
      facts(
        ['Physiotherapy also helps impingement.', 'In FASHIoN both groups got better. After one year the score was 50 with therapy and 59 with surgery.'],
        ['Arthritis kills the result.', 'Hips with less than 2 mm of space were not let into the trial.']
      ),
      link('/topic/hip-xray-guide', 'Centre–edge angle and other hip lines')
    ] },
    { id: 'avn', title: 'Necrosis: before the crack', refs: ['arco-aaos-onfh-2026', 'apley10-ch19'], blocks: [
      p('The idea: drill a channel into the dead zone. The pressure falls, blood can come in, and new bone gets a chance. It works only while the roof still stands.'),
      rec('ARCO/AAOS 2026', 'Head not collapsed (stage I to II): core decompression can be considered. Added bone marrow concentrate may lower the risk of collapse.', 'arco-aaos-onfh-2026', 'Limited'),
      rec('ARCO/AAOS 2026', 'Vascularised fibula may be considered, against more trouble at the donor leg. A fibula without its vessels is not recommended.', 'arco-aaos-onfh-2026', 'Limited'),
      rec('ARCO/AAOS 2026', 'Osteotomy may occasionally be considered to turn dead bone out of the load. Think of the later THR.', 'arco-aaos-onfh-2026', 'Limited'),
      facts(
        ['Large dead area in the load zone: it usually collapses.', 'Apley puts the border at about a quarter of the head.'],
        ['After collapse: THR is more reliable.', 'ARCO asks for a shared decision, mainly in the young.']
      ),
      link('/topic/hip-avn', 'Stages and full guideline'), link('/topic/hip-nonoperative-guide', 'When may you wait?')
    ] },
    { id: 'knee', title: 'Knee: shift the load, fill the hole', refs: ['insall-6e-ch121', 'insall-6e-ch125', 'aaos-knee-surgical-2022'], blocks: [
      p('Bow leg with a worn inner side: osteotomy of the tibia. You find it step by step on another page. Knock knee is different: the fault is mostly in the femur, so the cut is made there.'),
      fig('insall-121-10', 'Knock knee: the line of load is brought back to the middle of the knee, not beyond.', INSALL('121.10', '1332')),
      fig('insall-122-29', 'Very bent leg: one cut in the femur and one in the tibia keep the joint line level.', INSALL('122.29', '1359')),
      table('A hole in the cartilage', ['Method', 'Idea', 'Good for'], [
        ['Microfracture', 'Small holes in bone, blood forms a scar', 'Small defect. Poor on the patella'],
        ['Plugs from the patient', 'Bone with real cartilage moved over', 'Small defect'],
        ['Donor graft', 'Same, from a donor', 'Large defect'],
        ['Own cells, grown (ACI)', 'Two operations, cells under a patch', 'Large, bone intact']
      ], 'Insall & Scott ch. 121, pp. 1340–1341, and ch. 125.'),
      quickFig('insall-121-29', 'Donor graft: the hole on the outer condyle is filled with bone and real cartilage.', INSALL('121.29', '1340')),
      facts(['First straight, then stable, then smooth.', 'Correct the axis, repair the ligament, and only then fill the cartilage.']),
      link('/topic/tkr-alternatives-guide', 'HTO and half knee step by step')
    ] },
    { id: 'fusion', title: 'Fusion: the forgotten option', refs: ['campbell-2021-ch5', 'insall-6e-ch125', 'apley10-ch20'], blocks: [
      p('A stiff, painless leg can work in a field for 30 years. Fusion is rare today. But you must know when it is right, because sometimes it is the only thing left.'),
      table('Hip fusion', ['', ''], [
        ['For', 'Under 40, mostly after injury, healthy back, knee and other hip'],
        ['Never', 'Active infection. Wait 3 to 6 quiet months'],
        ['Good', 'About 70% still satisfied after 30 years'],
        ['Price', 'Back pain in 75% and knee pain in 54% of those followed, after about 24 years']
      ], 'Campbell ch. 5, pp. 348 and following.'),
      fig('camp-hip-5-1', 'Hip fusion with a plate in front and one long screw through the head. The abductors stay untouched, so a THR is still possible later.', 'Courtesy: Campbell’s Operative Orthopaedics (Elsevier, 2021), chapter 5, Arthrodesis of the Hip, Figure 5.1, p. 349.'),
      fig('camp-hip-3-101-fusion', 'An old fusion that must become a THR: it can be done, but it is a hard operation.', HIP('3.101', '249')),
      facts(
        ['Knee fusion: after a hopeless infection, or without an extensor mechanism.', 'A stiff straight leg is better than a loose, infected one.'],
        ['Position decides everything.', 'A badly placed fusion hurts the back and the next joint within a few years.']
      ),
      pearl('Say to the young patient: we choose the operation that gives you the best next 15 years, and leaves the next step possible.'),
      remember(['YOUNG, ALIVE, CORRECTABLE', 'Three times yes means: try to save it.'])
    ] }
  ]
});
