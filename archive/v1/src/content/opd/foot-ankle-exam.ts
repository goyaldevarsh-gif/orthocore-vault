import type { Topic } from '../types';
import { DRAFT } from '../review';

export const footAnkleExam: Topic = {
  id: 'foot-ankle-examination',
  dept: 'opd',
  title: 'Foot and Ankle Examination and Special Tests',
  summary: 'Footwear, gait, look, feel, move, then ankle stability, flatfoot flexibility, Achilles, calf tightness, midfoot and calf vein tests, with normal ranges and nerve roots.',
  aliases: ['anterior drawer ankle', 'talar tilt', 'squeeze test', 'syndesmosis', 'Jack test', 'Coleman block', 'Thompson', 'Simmonds', 'Silfverskiold', 'ballottement', 'Homans', 'Moses sign', 'Morton neuroma', 'Mulder click', 'flatfoot', 'equinus', 'subtalar', 'intermalleolar'],
  tags: ['OPD', 'foot', 'ankle', 'examination', 'special tests'],
  order: 7,
  review: {
    ...DRAFT,
    checkpoints: ['Methods and ranges follow Pandey & Shah, Musculoskeletal Examination 2e, Ch. 9 (pp. 310-340); consultant to confirm the preferred set.']
  },
  references: ['pandey2022', 'campbell14'],
  related: ['msk-exam-approach', 'neurovascular-assessment', 'knee-examination', 'slabs-and-casts'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      quick: [
        { t: 'steps', items: [
          { title: 'Footwear and gait', text: 'Look at the shoes first: wear pattern and shape. Watch the walk, then the standing foot from front, back and side.' },
          { title: 'Look', text: 'Forefoot (toes, nails, deformity), midfoot (medial arch: normal, flat or high), hindfoot (heel, tendo-Achilles outline, calf bulk), ankle (swelling, malleoli), skin creases, callosities and the sole (corns, ulcers, pressure marks).' },
          { title: 'Feel', text: 'Warmth, then tenderness in order: front, lateral, medial and back of the ankle, sinus tarsi (the way to the subtalar joint), midfoot, forefoot, sole and arch.' },
          { title: 'Move', text: 'Ankle, subtalar, midtarsal and toes, active then passive; note crepitus or clicks. Check the intermalleolar relationship: the lateral malleolus tip normally lies about 1.25 cm lower and behind the medial one.' },
          { title: 'Measure', text: 'Foot size, calf circumference and heel width, compared with the other side.' },
          { title: 'Neurovascular', text: 'Pulses and capillary refill, sensation by nerve territory and power by root (below).' },
          { title: 'Special tests', text: 'Pick by the question: stability, flatfoot, Achilles, calf tightness, midfoot or calf veins.' },
          { title: 'Joint above and nodes', text: 'Examine the knee, hip and spine (spina bifida can cause foot deformity with hip dislocation). Check inguinal and popliteal nodes in infection or tumour.' }
        ] },
        { t: 'pearl', text: 'Do the subtalar inversion and eversion with the ankle fully dorsiflexed. The talus is then locked in the mortise, so you are not fooled by talar rocking.' }
      ]
    },
    {
      id: 'ranges',
      kind: 'assessment',
      title: 'Ranges, Roots and Palpation Findings',
      quick: [
        { t: 'table', head: ['Item', 'Normal or finding'], rows: [
          ['Ankle dorsiflexion / plantar flexion', '0–25° / 0–50°. Fixed equinus is written as, for example, "20° equinus; range 20–50°".'],
          ['Subtalar inversion / eversion', '0–40° / 0–20°. Painful and reduced in subtalar arthritis; little or none in tarsal coalition.'],
          ['Midtarsal', 'About 10° adduction and 5° abduction: hold the heel, move the forefoot.'],
          ['Great toe', 'MTP flexion 40°, extension 65°; IP flexion 60°.'],
          ['Lesser toes', 'MTP flexion 40°, extension 40°; PIP flexion 40°.'],
          ['Power by root', 'Ankle dorsiflexion L4; plantar flexion S1; inversion L4, L5; eversion L5, S1; toe extension L5; toe flexion S2.'],
          ['Skin supply', 'Lateral border of foot: sural. Dorsum except first web space: superficial peroneal. First web space: deep peroneal.'],
          ['Morton neuroma', 'Tenderness between the 3rd and 4th metatarsals; forefoot squeeze gives tingling, sometimes a click (Mulder click).'],
          ['Plantar fasciitis', 'Tender medial calcaneal tuberosity.'],
          ['Hallux rigidus', 'Painful, limited dorsiflexion at the first MTP joint.'],
          ['Stress fracture', 'Tender metatarsal shaft (second metatarsal: march fracture) or first metatarsal sesamoids.']
        ] }
      ],
      refs: ['pandey2022']
    },
    {
      id: 'tests',
      kind: 'assessment',
      title: 'Special Tests',
      quick: [
        { t: 'table', head: ['Question', 'Test', 'Method and reading'], rows: [
          ['Anterior talofibular ligament', 'Anterior drawer', 'Sitting, knee at 90°. Hold the leg with one hand, cup the heel with the other, ankle in 10° plantar flexion; pull the heel forward. More than 8–10 mm, or 3 mm more than the other side, means ATFL insufficiency.'],
          ['Calcaneofibular ligament', 'Inversion talar tilt', 'Same position, ankle neutral; invert the heel. More than 5° compared with the normal side, a soft mushy end feel or lateral pain suggests CFL insufficiency.'],
          ['Deltoid ligament', 'Eversion talar tilt', 'Same position; evert the heel. Increased laxity, a mushy feel or pain compared with the normal side suggests deltoid insufficiency.'],
          ['Distal syndesmosis', 'Squeeze; external rotation', 'Squeeze tibia and fibula together at mid-leg, or externally rotate the foot with the leg held. Pain at the distal tibiofibular joint suggests syndesmotic injury.'],
          ['Flatfoot: rigid or flexible', 'Jack test; heel raise', 'Passively dorsiflex the great toe: the arch rising means flexible, no change means rigid (think tarsal coalition). Standing on tiptoe with the heel turning into varus and the arch rising also means flexible, with a mobile subtalar joint.'],
          ['Cavovarus: is the hindfoot varus fixed?', 'Coleman block', 'Stand with heel and lateral border on a 2.5–4 cm block, medial border and first three toes hanging off. Heel going to neutral or valgus means a flexible hindfoot: correcting the forefoot may be enough. A rigid heel needs hindfoot correction as well.'],
          ['Achilles tendon', 'Thompson–Simmonds', 'Prone, knees bent to 90°, squeeze the calf gently. Plantar flexion means intact; none means rupture. These patients also cannot rise on the forefoot in single-leg stance.'],
          ['Calf tightness', 'Silfverskiöld', 'Dorsiflex the ankle with the knee straight, then with the knee bent to 90°. Better dorsiflexion with the knee bent means gastrocnemius tightness; no change means soleus (or ankle) tightness.'],
          ['Midfoot instability', 'Ballottement', 'Hold the midfoot between thumb and index finger and apply an up-down force; compare sides. Positive in chronic Lisfranc injury or Charcot midfoot.'],
          ['Calf vein thrombosis', 'Homans; Moses (Bancroft)', 'Homans: gentle passive dorsiflexion causes calf pain. Moses: side-to-side calf squeeze is painful.']
        ] },
        { t: 'warning', text: 'Dorsiflex gently for Homans sign; a jerky or repeated movement could theoretically dislodge a clot. Moses sign is avoided in practice for the same reason. Neither test rules a clot in or out, so use the clinical picture and imaging.' }
      ],
      refs: ['pandey2022', 'campbell14']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'Which test checks the calcaneofibular ligament?',
            options: ['Anterior drawer', 'Inversion talar tilt', 'Eversion talar tilt', 'Squeeze test'],
            answer: 1,
            explain: 'The inversion talar tilt in neutral tests the CFL; the anterior drawer in 10° plantar flexion tests the ATFL.'
          },
          {
            q: 'On the Silfverskiöld test dorsiflexion improves with the knee bent. What is tight?',
            options: ['Soleus', 'Gastrocnemius', 'Tibialis posterior', 'Achilles tendon is ruptured'],
            answer: 1,
            explain: 'Bending the knee relaxes gastrocnemius, so improvement points to gastrocnemius tightness.'
          },
          {
            q: 'During Jack test the arch does not change. What does that suggest?',
            options: ['Flexible flatfoot', 'Rigid flatfoot, such as tarsal coalition', 'Achilles rupture', 'Syndesmosis injury'],
            answer: 1,
            explain: 'No arch change on great toe dorsiflexion means a rigid flatfoot.'
          }
        ] }
      ]
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'Shoes and gait first; look, feel, move, measure, nerves.',
          'Ankle stability in four directions: drawer (ATFL), inversion tilt (CFL), eversion tilt (deltoid), squeeze and rotation (syndesmosis).',
          'Jack and Coleman tell flexible from rigid deformity; Thompson tests the Achilles; Silfverskiöld separates gastrocnemius from soleus.',
          'Be gentle with calf tests for vein thrombosis.'
        ] }
      ]
    }
  ]
};
