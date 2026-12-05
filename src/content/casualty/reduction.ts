import type { Topic } from '../types';
import { DRAFT } from '../review';

/**
 * Reduction manoeuvres, step by step. Techniques are the standard textbook methods;
 * no sedation or analgesic doses are given on purpose (local policy).
 */
export const reduction: Topic = {
  id: 'reduction-manoeuvres',
  dept: 'casualty',
  title: 'Reduction Manoeuvres: Step by Step',
  summary: 'The principle behind every reduction, then the common manoeuvres for shoulder, elbow, hip, patella and ankle, with what to do when they fail.',
  aliases: ['shoulder reduction', 'hip reduction', 'Allis', 'Captain Morgan', 'Bigelow', 'Stimson', 'Milch', 'Kocher', 'FARES', 'external rotation', 'traction countertraction', 'closed reduction', 'elbow reduction', 'patella reduction', 'ankle reduction'],
  tags: ['reduction', 'dislocation', 'shoulder', 'hip', 'elbow', 'patella', 'ankle', 'procedure'],
  order: 8.5,
  emergency: true,
  review: {
    ...DRAFT,
    checkpoints: [
      'Consultant to confirm the preferred manoeuvres and their order for this department.',
      'Sedation and analgesia are intentionally not specified: follow local policy.',
      'Add step-by-step figures once licensed or consultant-reviewed images are available.'
    ]
  },
  references: ['rockwood10', 'campbell14', 'mills2004'],
  related: ['dislocations', 'neurovascular-assessment', 'emergency-immobilisation', 'referral-escalation'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      safety: [
        { t: 'warning', text: 'Never reduce without documenting neurovascular status first, and again afterwards. Sedation needs trained staff and monitoring per your hospital policy.' }
      ],
      quick: [
        { t: 'p', text: 'Every closed reduction has the same logic: relax the muscles, unlock the joint, then reverse the way it went out. Force is the last thing to use, not the first.' },
        { t: 'steps', title: 'The same six steps every time', items: [
          { title: 'Look first', text: 'Skin, neurovascular status, X-ray in two planes (unless limb-threatening). Know the direction of the dislocation and any fracture.' },
          { title: 'Relax', text: 'Analgesia or sedation per local policy. A relaxed muscle lets the joint slide back; a spasming one fights you.' },
          { title: 'Unlock', text: 'Disimpact the head or fragment from where it is caught, usually with gentle traction or by flexing and rotating the limb.' },
          { title: 'Reverse', text: 'Retrace the path of the injury slowly, with steady, sustained pressure rather than jerks.' },
          { title: 'Confirm', text: 'A clunk or sudden ease of movement, restored contour, and then re-check pulses and nerves.' },
          { title: 'Immobilise and image', text: 'Splint or sling, post-reduction X-ray, and written documentation of every attempt.' }
        ] },
        { t: 'redflag', title: 'Stop and escalate if', items: [
          'Two good attempts have failed with adequate relaxation',
          'A new neurological deficit or loss of pulse appears',
          'There is an associated fracture that could displace (e.g. surgical neck of humerus, femoral neck)',
          'The patient is unstable or the sedation is not safe'
        ] }
      ]
    },
    {
      id: 'concept',
      kind: 'concepts',
      title: 'Understand the Concept',
      detailed: [
        { t: 'concept', c: {
          understand: 'A dislocation is a joint caught in an abnormal position by muscle spasm and by the edge of the socket, labrum or a fracture fragment. Reduction is unlocking, not pushing.',
          why: 'Strong traction against a spasming muscle only increases the spasm and the risk to cartilage, nerves and bone. Slow, sustained traction and leverage fatigue the muscle and let the head find its way back.',
          principles: [
            'Relaxation beats force.',
            'Disimpact first: pull the head away from the rim it is hooked on.',
            'Reverse the injury: the way it went out is the way it goes in.',
            'Use leverage and gravity (slow, steady, patient).',
            'Fewer, better attempts: every extra attempt makes the next one harder.'
          ],
          application: 'Before starting, say the direction out loud ("anterior-inferior shoulder", "posterior hip"). If you cannot name it, you are not ready to reduce it.',
          correlation: 'Specific techniques differ between textbooks and units; the principle above does not.'
        } }
      ],
      refs: ['rockwood10', 'campbell14']
    },
    {
      id: 'shoulder',
      kind: 'surgical',
      title: 'Anterior Shoulder',
      quick: [
        { t: 'table', caption: 'Common anterior shoulder manoeuvres', head: ['Manoeuvre', 'Idea', 'Key points'], rows: [
          ['Traction–countertraction', 'Steady traction on the arm, countertraction with a sheet around the chest.', 'Needs an assistant; sustained, not jerky; add gentle external rotation if it will not go.'],
          ['External rotation (slow)', 'Arm at the side, elbow flexed, rotate externally slowly.', 'Little force needed; stop if there is resistance or pain; works best in a relaxed patient.'],
          ['Stimson (hanging weight)', 'Patient prone, arm hanging over the edge of the bed; gravity does the work over time.', 'Patient comfortable and observed; reassess neurovascular status periodically.'],
          ['Milch', 'Arm abducted overhead, then external rotation with gentle thumb pressure on the head.', 'Gentle, in the plane of the scapula; avoid levering.']
        ] },
        { t: 'warning', text: 'Do not use the heel-in-the-axilla (Hippocratic) method: it risks axillary nerve and vessel injury. Avoid heavy levering such as Kocher in the elderly (humeral neck fracture risk).' },
        { t: 'checklist', id: 'cl-shoulder-reduction', title: 'Anterior shoulder reduction', items: [
          'Axillary nerve tested (deltoid contraction and regimental-badge sensation) and documented',
          'X-ray reviewed: no greater tuberosity or humeral neck fracture displaced',
          'Analgesia or sedation per local policy',
          'First manoeuvre chosen and explained to the patient',
          'Reduction confirmed (contour, range of passive movement)',
          'Neurovascular status re-checked and documented',
          'Sling applied; post-reduction X-ray done'
        ] }
      ],
      detailed: [
        { t: 'p', text: 'Start with the gentlest option. Many resident teams begin with slow external rotation or Stimson in a relaxed patient before moving to traction–countertraction. The best manoeuvre is the one that is used correctly, with enough relaxation and patience.' },
        { t: 'evidence', text: 'Studies compare success and complication rates of shoulder reduction techniques; findings vary and the evidence does not make one technique the clear winner. Choose from your unit protocol and consultant preference.' }
      ],
      refs: ['rockwood10', 'campbell14']
    },
    {
      id: 'hip',
      kind: 'surgical',
      title: 'Posterior Hip',
      quick: [
        { t: 'redflag', title: 'Before you reduce a hip', items: [
          'Exclude a femoral neck or acetabular fracture on the X-ray and CT if available',
          'Document sciatic nerve function (dorsiflexion, plantarflexion, sensation)',
          'Reduce as early as possible: delay is associated with avascular necrosis of the femoral head',
          'Reduction normally needs muscle relaxation under sedation or general anaesthesia'
        ] },
        { t: 'table', caption: 'Posterior hip dislocation manoeuvres', head: ['Manoeuvre', 'Position', 'Idea'], rows: [
          ['Allis', 'Patient supine on the floor or a firm surface; assistant stabilises the pelvis.', 'In-line traction while slowly flexing the hip to about 90 degrees, with gentle rotation and adduction/abduction to guide the head over the rim.'],
          ['Captain Morgan', 'Patient supine, hip and knee each flexed to 90 degrees, the knee of the operator on the calf.', 'Downward pressure on the calf uses the operator’s leg as a fulcrum while you lift the thigh.'],
          ['Bigelow', 'Supine; hip is flexed, adducted and internally rotated.', 'Traction while the hip is abducted, externally rotated and extended. Needs relaxation; avoid forceful use (risk of neck fracture).']
        ] },
        { t: 'steps', title: 'Allis in practice', items: [
          { title: 'Position', text: 'Supine, firm surface, pelvis held by an assistant.' },
          { title: 'Flex', text: 'Flex the hip and knee to about 90 degrees; stand on the trolley or kneel as required for balance.' },
          { title: 'Traction', text: 'Sustained in-line traction along the femur.' },
          { title: 'Guide', text: 'Slightly adduct and internally rotate, then gently rotate externally while keeping traction.' },
          { title: 'Confirm', text: 'A clunk and restored leg length; leg lies neutral. Check sciatic nerve.' },
          { title: 'Image', text: 'X-ray; consider CT to look for fragments and congruity.' }
        ] }
      ],
      detailed: [
        { t: 'p', text: 'Irreducible hips are blocked by soft tissue (capsule, piriformis, labrum) or by a bone fragment. If the head does not reduce with good relaxation after a small number of careful attempts, stop and arrange reduction under general anaesthesia with theatre support.' }
      ],
      refs: ['rockwood10', 'campbell14']
    },
    {
      id: 'elbow',
      kind: 'surgical',
      title: 'Posterior Elbow',
      quick: [
        { t: 'steps', items: [
          { title: 'Assess', text: 'Brachial pulse, median, ulnar and radial nerve status; check for medial epicondyle, coronoid or radial head fractures.' },
          { title: 'Relax', text: 'Analgesia or sedation per local policy.' },
          { title: 'Correct the side-to-side shift', text: 'Align medial or lateral displacement first so the coronoid is not blocked.' },
          { title: 'Traction', text: 'Countertraction on the humerus; steady traction on the forearm in slight flexion to disengage the coronoid.' },
          { title: 'Flex', text: 'Slowly flex the elbow while pushing the olecranon forward with the thumbs.' },
          { title: 'Check', text: 'Range of movement and stability; re-test pulses and nerves.' },
          { title: 'Splint and image', text: 'Back slab in flexion; post-reduction X-ray; early referral if any fracture (terrible triad).' }
        ] }
      ],
      refs: ['rockwood10', 'campbell14']
    },
    {
      id: 'patella',
      kind: 'surgical',
      title: 'Lateral Patella',
      quick: [
        { t: 'steps', items: [
          { title: 'Prepare', text: 'Usually quick and painful; analgesia, calm explanation, patient supine.' },
          { title: 'Extend the knee', text: 'Slowly straighten the knee while holding the hip flexed to relax the quadriceps.' },
          { title: 'Guide', text: 'Gentle medial pressure on the patella as the knee extends.' },
          { title: 'Check', text: 'Patella central, patient can extend; look for a haemarthrosis and tenderness suggesting an osteochondral fragment.' },
          { title: 'Image and splint', text: 'Post-reduction X-ray for osteochondral fragments; knee brace or splint per plan.' }
        ] }
      ],
      refs: ['rockwood10', 'campbell14']
    },
    {
      id: 'ankle',
      kind: 'surgical',
      title: 'Ankle Fracture-Dislocation',
      quick: [
        { t: 'redflag', title: 'Reduce now if', items: [
          'Foot is pale, cold or pulseless',
          'Skin is tented and blanching over the malleolus'
        ] },
        { t: 'steps', items: [
          { title: 'Relax', text: 'Analgesia or sedation per local policy; knee flexed to relax the calf.' },
          { title: 'Hold', text: 'One hand under the heel, the other holding the forefoot.' },
          { title: 'Traction', text: 'Gentle longitudinal traction on the heel.' },
          { title: 'Reverse the deformity', text: 'Correct the displacement (usually lateral) and bring the foot to neutral.' },
          { title: 'Splint', text: 'Well-padded back slab with the ankle at neutral; avoid pressure on the skin.' },
          { title: 'Re-check and image', text: 'Pulses, capillary refill and sensation; X-ray in the splint.' }
        ] }
      ],
      refs: ['rockwood10', 'campbell14']
    },
    {
      id: 'practice',
      kind: 'detail',
      title: 'Test Yourself',
      detailed: [
        { t: 'quiz', items: [
          {
            q: 'What should you document before reducing an anterior shoulder dislocation?',
            options: ['Only the patient’s weight', 'Axillary nerve function and distal pulses', 'Whether they have eaten', 'Nothing until after the reduction'],
            answer: 1,
            explain: 'Axillary nerve function and distal pulses must be recorded before reduction, so a deficit afterwards can be attributed correctly.'
          },
          {
            q: 'A posterior hip dislocation has failed two careful attempts under adequate relaxation. What is the best next step?',
            options: ['Apply more force with the Bigelow manoeuvre', 'Stop and arrange reduction under general anaesthesia in theatre', 'Discharge in a splint', 'Wait for 48 hours'],
            answer: 1,
            explain: 'Repeated forceful attempts risk fracture and nerve injury; an irreducible hip needs theatre and often CT to look for a blocking fragment.'
          },
          {
            q: 'Which is the main reason a reduction fails?',
            options: ['The patient is too young', 'Muscle spasm and inadequate relaxation', 'The X-ray was in black and white', 'The joint is too small'],
            answer: 1,
            explain: 'Muscle spasm is the most common obstacle; relaxation and patient, sustained technique solve most failures.'
          }
        ] }
      ]
    },
    {
      id: 'mistakes',
      kind: 'mistakes',
      title: 'Common Mistakes',
      quick: [
        { t: 'pearl', text: 'The reduction is not finished at the clunk. Check pulses, sensation and movement before and after, immobilise, and get a post-reduction X-ray; a limb that looks well reduced can still have a nerve or vessel problem.' },
        { t: 'mistakes', items: [
          'Reducing before looking at the X-ray for an associated fracture.',
          'Not recording nerve status before the manoeuvre.',
          'Jerky, forceful attempts instead of slow, sustained pressure.',
          'Using the heel-in-axilla method.',
          'Too many attempts before escalating.',
          'Discharging without a post-reduction X-ray and neurovascular re-check.'
        ] }
      ]
    },
    {
      id: 'takeaways',
      kind: 'takeaways',
      title: 'Key Takeaways',
      quick: [
        { t: 'list', items: [
          'Relax, unlock, reverse, confirm.',
          'Document nerves and pulses before and after.',
          'Start gentle; two good attempts, then escalate.',
          'Reduction is followed by an X-ray and immobilisation, always.'
        ] }
      ]
    }
  ]
};
