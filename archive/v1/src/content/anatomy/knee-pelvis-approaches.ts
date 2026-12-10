import type { Topic } from '../types';
import { DRAFT } from '../review';

export const kneePelvisApproaches: Topic = {
  id: 'knee-leg-approaches',
  dept: 'anatomy',
  title: 'Approaches to the Knee, Tibia and Pelvis',
  summary: 'Medial parapatellar, lateral and posterior knee, anterolateral tibia, Ilioinguinal and Kocher-Langenbeck for the acetabulum: plane, position and the structure to protect.',
  aliases: ['medial parapatellar', 'midvastus', 'subvastus', 'lateral parapatellar', 'posteromedial knee', 'posterolateral tibial plateau', 'anterolateral tibia', 'Ilioinguinal', 'Kocher-Langenbeck', 'Stoppa', 'pelvic approach', 'acetabulum approach', 'common peroneal nerve', 'corona mortis', 'compartment fasciotomy'],
  tags: ['approaches', 'knee', 'tibia', 'pelvis', 'acetabulum', 'anatomy', 'OT'],
  order: 5,
  review: {
    ...DRAFT,
    checkpoints: ['Planes follow Hoppenfeld, deBoer and Buckley, Surgical Exposures in Orthopaedics 4e (knee, tibia, pelvis chapters), paraphrased without page-level check. Pelvic approach selection is a summary: consultant to confirm against the unit\'s protocol before use.']
  },
  references: ['hoppenfeld4'],
  related: ['tibial-plateau-fracture', 'tibial-shaft-fracture', 'patella-fracture', 'pelvic-ring-fracture', 'acetabulum-patterns', 'hip-approaches'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Which approach',
      quick: [
        { t: 'table', head: ['Region', 'Approach', 'Use', 'Protect'], rows: [
          ['Knee, anterior', 'Medial parapatellar (also midvastus, subvastus)', 'Arthroplasty, patella, femoral condyle fixation', 'Infrapatellar branch of saphenous nerve, patellar blood supply'],
          ['Knee, lateral', 'Lateral parapatellar or lateral utility', 'Lateral plateau (Schatzker II and III), lateral condyle', 'Common peroneal nerve around the fibular head; lateral inferior geniculate vessels'],
          ['Knee, posteromedial', 'Between the medial head of gastrocnemius and semimembranosus', 'Posteromedial plateau fragments, PCL', 'Popliteal vessels and tibial nerve'],
          ['Tibia, anterolateral', 'Lateral to the tibial crest, in the anterior compartment', 'Tibial shaft and pilon plating', 'Superficial peroneal nerve, anterior tibial neurovascular bundle'],
          ['Pelvis, anterior', 'Ilioinguinal (three windows) or Stoppa', 'Anterior column and wall, pubic rami', 'External iliac vessels, femoral nerve, corona mortis, spermatic cord'],
          ['Pelvis, posterior', 'Kocher-Langenbeck', 'Posterior wall, posterior column', 'Sciatic nerve (keep the knee flexed and hip extended), superior gluteal vessels, medial circumflex artery']
        ] },
        { t: 'pearl', text: 'Pick the approach from the fracture, not from habit: the plateau fragment decides lateral versus posteromedial, the column decides the pelvic window.' }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'knee',
      kind: 'surgical',
      title: 'Knee and tibia',
      quick: [
        { t: 'steps', items: [
          { title: 'Position', text: 'Supine, tourniquet on the thigh, knee flexed 90 degrees over a bolster or free hanging. Image intensifier set up before draping.' },
          { title: 'Medial parapatellar', text: 'Midline skin incision, medial parapatellar arthrotomy through the quadriceps tendon, leaving a cuff on the patella for repair. Evert the patella. Do not cut the lateral blood supply.' },
          { title: 'Lateral plateau', text: 'Straight or hockey-stick incision from the Gerdy tubercle. Split the anterior compartment fascia; submeniscal arthrotomy to see the articular surface. Keep the peroneal nerve behind the fibular head.' },
          { title: 'Posteromedial', text: 'Prone or lateral decubitus. Incision behind the medial border of the tibia, between medial head of gastrocnemius and semimembranosus. Stay subperiosteal on the tibia.' },
          { title: 'Anterolateral tibia', text: 'Incision a finger breadth lateral to the crest. Elevate tibialis anterior from the lateral surface; protect the superficial peroneal nerve distally.' }
        ] },
        { t: 'warning', text: 'In high-energy plateau and tibial fractures plan the skin first. Operate through a window the swelling and blisters allow, and consider a staged fixator.' }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'pelvis',
      kind: 'surgical',
      title: 'Pelvis and acetabulum',
      quick: [
        { t: 'table', head: ['Approach', 'Position', 'Exposes', 'Key danger'], rows: [
          ['Kocher-Langenbeck', 'Prone or lateral, hip extended, knee flexed', 'Posterior wall, posterior column, retro-acetabular surface', 'Sciatic nerve, superior gluteal vessels in the sciatic notch'],
          ['Ilioinguinal', 'Supine on a radiolucent table', 'Inner table, anterior column, quadrilateral surface (three windows)', 'Femoral vessels and nerve in the middle window, corona mortis'],
          ['Stoppa (anterior intrapelvic)', 'Supine', 'Quadrilateral plate, pelvic brim, pubic rami', 'Corona mortis (anastomosis between obturator and external iliac vessels)']
        ] },
        { t: 'redflag', title: 'Always', items: [
          'Look for the corona mortis before dividing tissue on the superior pubic ramus',
          'Check hip and knee position (extension and flexion) to relax the sciatic nerve',
          'Have blood available; acetabular surgery can bleed from the quadrilateral surface'
        ] }
      ],
      refs: ['hoppenfeld4']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'You plan to fix a posterior wall acetabular fracture. Which approach and what position of the knee protects the sciatic nerve?',
            options: ['Ilioinguinal with the knee extended', 'Kocher-Langenbeck with the hip extended and knee flexed', 'Stoppa with the knee flexed', 'Lateral approach with the hip flexed'],
            answer: 1,
            explain: 'Hip extension with knee flexion relaxes the sciatic nerve while you retract in the Kocher-Langenbeck exposure.'
          },
          {
            q: 'During a lateral plateau approach, which nerve lies behind the fibular head?',
            options: ['Tibial nerve', 'Common peroneal nerve', 'Saphenous nerve', 'Sural nerve'],
            answer: 1,
            explain: 'The common peroneal nerve winds around the fibular neck; keep retractors away from it.'
          },
          {
            q: 'At the superior pubic ramus you find a vessel linking obturator and external iliac systems. What is it called?',
            options: ['Corona mortis', 'Medial circumflex artery', 'Inferior epigastric artery', 'Lateral sacral artery'],
            answer: 0,
            explain: 'Corona mortis, present in a large fraction of patients, can bleed heavily if torn.'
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
          'Knee: medial parapatellar for arthroplasty, lateral for lateral plateau, posteromedial for the posteromedial fragment.',
          'Common peroneal nerve at the fibular head; superficial peroneal nerve on the anterolateral tibia.',
          'Pelvis: Kocher-Langenbeck is posterior, Ilioinguinal or Stoppa is anterior; watch the sciatic nerve and the corona mortis.'
        ] }
      ]
    }
  ]
};
