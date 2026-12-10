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
  references: ['rockwood10', 'campbell14', 'mills2004', 'charnley4'],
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
      id: 'colles-charnley',
      kind: 'management',
      title: 'Colles\u2019 Fracture: Closed Reduction (Charnley)',
      quick: [
        { t: 'warning', text: 'This is Charnley\u2019s 1999 (4th ed.) closed method, an older text. Many displaced, unstable or comminuted distal radius fractures are now fixed; use it to understand the mechanics and the plaster, and follow your consultant\u2019s plan for the case in front of you.' },
        { t: 'p', text: 'Deformity is the \u201cdinner-fork\u201d: dorsal shift, dorsal tilt and radial shift of the distal fragment (Ch. 9, p. 128). The volar periosteum is torn but the dorsal periosteum and tendon sheaths stay intact and form a soft-tissue hinge, which is what you tighten to reduce and hold the fracture.' },
        { t: 'steps', title: 'The three movements (pp. 130 to 132)', items: [
          { title: 'Set up', text: 'Full muscle relaxation (the book insists on anaesthesia, not light analgesia). One hand is the fixed \u201canvil\u201d with the thenar eminence under the proximal fragment; the other is the active hand with the thenar eminence on the back of the distal fragment. An assistant holds the elbow for countertraction.' },
          { title: '1. Disimpact', text: 'Pull with the active hand and increase the dorsal angulation (dorsiflex the distal fragment) to unlock the serrated bone surfaces, like separating two gear wheels before re-meshing them.' },
          { title: '2. Reduce', text: 'Keep the traction. Press the distal fragment volarwards and then flex the wrist, while the anvil hand pushes back on the proximal fragment.' },
          { title: '3. Lock by pronation', text: 'Pronate the distal fragment with the active hand and deviate the wrist to the ulnar side. In full pronation the proximal fragment has nowhere further to slip, so the reduction holds without traction.' }
        ] },
        { t: 'steps', title: 'Plaster for it (pp. 132 to 135)', items: [
          { title: 'Slab', text: 'Lay a quick-setting slab along the back and radial side of the forearm and bandage it while the assistant keeps the pronation.' },
          { title: 'Hold', text: 'Grip with the fifth finger left out of the hold so that the transverse palmar arch is not flattened in the cast.' },
          { title: 'Make it a radial slab', text: 'It must reach the midline on the volar side and be thick enough there to take your thenar impression. A thin dorsal strip cannot act as three-point fixation and the radial deviation returns.' },
          { title: 'Shape', text: 'Slight palmar flexion and strong ulnar deviation. On the X-ray the cast edge should be straight on the radial side and slightly concave on the ulnar side.' }
        ] },
        { t: 'pearl', text: 'The one deformity worth worrying about is late radial deviation of the hand. Check the radial and ulnar styloid levels and the cast outline on the X-ray. In older patients, slip is often a natural result of comminution rather than a technical failure, and Charnley advises against repeated manipulation (p. 137).' },
        { t: 'mistakes', items: [
          'Reducing without disimpacting first.',
          'A flat dorsal slab with thin volar edges.',
          'Fixing the forearm in extreme pronation for weeks, which stiffens supination (p. 138).',
          'Pulling the radius out to full length and holding it, which risks an unfilled cavity and later collapse (pp. 138 to 139).'
        ] }
      ],
      refs: ['charnley4']
    },
    {
      id: 'supracondylar-charnley',
      kind: 'management',
      title: 'Child Supracondylar Fracture: Closed Reduction (Charnley)',
      quick: [
        { t: 'warning', text: 'Charnley kept the elbow in hyperflexion in a collar and cuff and avoided plaster. Today, displaced fractures are usually reduced and held with percutaneous pins (see Gartland in the Classifications hub). Use this for the mechanics and the neurovascular reasoning, not as the current standard.' },
        { t: 'p', text: 'There are three parts to the displacement: posterior, lateral or medial, and rotational (Ch. 7, p. 105). The intact tissue hinge is the dorsal periosteum with the triceps tendon over it. The first reduction is the one most likely to succeed, because swelling later blocks it.' },
        { t: 'steps', title: 'Sequence (pp. 108 to 111)', items: [
          { title: '1. Extend and pull', text: 'With the elbow straight, apply firm longitudinal traction at the wrist and forearm. This frees any nerve or artery caught between the fragments and brings the distal fragment into line sideways.' },
          { title: '2. Pause and check', text: 'Confirm the sideways displacement is corrected before flexing; flexion locks whatever sideways malalignment is left.' },
          { title: '3. Flex under traction', text: 'Keep pulling along the forearm while the other hand holds the lower humerus with the thumb on the olecranon, flexing slowly. The critical moment is at about 90 degrees; past that the triceps tendon tightens and merely locks the reduction.' },
          { title: '4. Hold', text: 'Charnley held it in as much flexion as the radial pulse allowed.' }
        ] },
        { t: 'pearl', text: 'Clinical check for reduction: with the elbow flexed, the point of the elbow should lie in the axis of the humerus or slightly in front of it, even if the elbow is swollen (p. 111). Flexion that goes easily also suggests it is reduced.' },
        { t: 'redflag', title: 'Circulation (pp. 112 to 113)', items: [
          'Do not rely on the radial pulse alone: check warmth of the hand, severe pain, finger circulation, sensation, and whether the fingers extend passively.',
          'Flexing a tense swollen elbow can itself obstruct the artery; if the hand is threatened, ease the flexion and escalate.'
        ] }
      ],
      refs: ['charnley4']
    },
    {
      id: 'potts-charnley',
      kind: 'management',
      title: 'Ankle Fracture-Dislocation (Pott\u2019s): Closed Reduction (Charnley)',
      quick: [
        { t: 'warning', text: 'Charnley\u2019s closed method is from a 1999 text. Displaced, unstable ankle fractures are usually fixed today; use this to understand the reduction and plaster, not to avoid surgery.' },
        { t: 'p', text: 'The common Pott\u2019s fracture is really two parts: the shafts of tibia and fibula, and the whole foot together with the talus and all three malleolar fragments (Ch. 16, p. 251). So reduce the foot to the axis of the leg rather than attacking each malleolus.' },
        { t: 'steps', title: 'Using gravity (pp. 252 to 255)', items: [
          { title: 'Explore', text: 'With the leg held horizontally supported under the calf, the foot falls into full posterior displacement. Note how far it moves from that position to the reduced one, and the sideways range too.' },
          { title: 'Let weight do the work', text: 'Hold the heel in the palm, foot and leg horizontal and externally rotated. The ankle falls into the reduced position without force. Reverse the support for the rare anterior displacement of the talus.' },
          { title: 'Plaster', text: 'The surgeon puts on about three 8-inch bandages fast, enough to hold the position when set, then takes the limb from the assistant, recaptures the rehearsed reduction and holds it until set while the limb lies in about 45 degrees of external rotation.' },
          { title: 'Finish', text: 'Pad lightly with wool, bandage the proximal part tightly, and stop at the metatarsophalangeal joints so the toes are free.' }
        ] },
        { t: 'pearl', text: 'To bring the foot to a right angle, draw the heel down and forwards with the hand that holds it. Forcing the forefoot up pivots at the Achilles insertion and pushes the talus back out of the mortice (pp. 256 to 258).' }
      ],
      refs: ['charnley4']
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
