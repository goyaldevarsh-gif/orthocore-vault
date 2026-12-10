import type { Topic } from '../types';
import { DRAFT } from '../review';

export const dislocations: Topic = {
  id: 'dislocations',
  dept: 'casualty',
  title: 'Dislocations & Emergency Reduction',
  summary: 'Assess neurovascular status, image (unless limb-threatening), reduce promptly with adequate analgesia/sedation, re-check, image, immobilise.',
  aliases: ['shoulder dislocation', 'hip dislocation', 'knee dislocation', 'elbow dislocation', 'ankle fracture dislocation', 'reduction', 'relocation', 'procedural sedation'],
  tags: ['emergency', 'reduction', 'shoulder', 'hip', 'knee', 'elbow', 'ankle'],
  order: 8,
  emergency: true,
  review: {
    ...DRAFT,
    checkpoints: [
      'Specific reduction techniques are in Reduction Manoeuvres; they need consultant sign-off.',
      'Procedural sedation must follow local policy — this topic deliberately gives no drug doses.'
    ]
  },
  references: ['mills2004', 'rockwood10', 'campbell14'],
  related: ['reduction-manoeuvres', 'neurovascular-assessment', 'emergency-immobilisation', 'closed-fracture-assessment', 'referral-escalation'],
  sections: [
    {
      id: 'overview',
      kind: 'overview',
      title: 'Overview',
      safety: [
        { t: 'warning', text: 'Procedural sedation needs appropriately trained staff, monitoring and resuscitation equipment per your hospital policy.' },
        { t: 'redflag', title: 'Reduce immediately (do not wait for X-ray) when', items: [
          'The limb is pulseless or ischaemic and the deformity is the likely cause.',
          'The skin is tented and blanching over a displaced fracture-dislocation (e.g. ankle) — skin necrosis threatens.'
        ] }
      ],
      quick: [
        { t: 'steps', items: [
          { title: 'Assess', text: 'Mechanism, skin, neurovascular status (document).' },
          { title: 'Image', text: 'Two orthogonal views to confirm direction and look for associated fractures — unless limb-threatening.' },
          { title: 'Analgesia / sedation', text: 'Adequate muscle relaxation makes reduction gentler and safer.' },
          { title: 'Reduce', text: 'Gentle, controlled technique; avoid repeated forceful attempts; after two good attempts, stop and arrange reduction under anaesthesia.' },
          { title: 'Re-check', text: 'Neurovascular status after reduction (document).' },
          { title: 'Image again', text: 'Confirm concentric reduction and look for fractures previously hidden.' },
          { title: 'Immobilise and plan', text: 'Splint/sling; follow-up; patient advice.' }
        ] }
      ]
    },
    {
      id: 'concept',
      kind: 'concepts',
      title: 'Understand the Concept',
      detailed: [
        { t: 'concept', c: {
          understand: 'A dislocated joint stretches its capsule, ligaments, and the nerves and vessels that cross it. The longer it stays out, the more muscle spasm develops and the harder the reduction becomes.',
          why: 'Time matters for the joint (articular cartilage, femoral head blood supply after hip dislocation), for the skin, and for neurovascular structures under tension.',
          principles: [
            'Reverse the deforming mechanism with traction and controlled movement — not force.',
            'Muscle spasm is the main obstacle; analgesia and relaxation overcome it.',
            'Post-reduction imaging confirms congruity and reveals fractures (e.g. femoral head, glenoid rim, coronoid).'
          ],
          application: 'If a reduction fails twice with good relaxation, stop and escalate — there may be soft tissue or a fragment blocking it, needing a reduction under general anaesthesia.'
        } }
      ]
    },
    {
      id: 'joints',
      kind: 'management',
      title: 'Joint-Specific Points',
      quick: [
        { t: 'table', head: ['Joint', 'Key points'], rows: [
          ['Shoulder (anterior)', 'Check axillary nerve (deltoid + regimental badge) before and after. Look for greater tuberosity / glenoid fractures. Older patients: think rotator cuff tear.'],
          ['Shoulder (posterior)', 'Seizure or electric shock; arm held internally rotated. Easily missed on AP view — get an axillary or scapular-Y view.'],
          ['Elbow', 'Check brachial artery, median and ulnar nerves. Look for radial head and coronoid fractures ("terrible triad").'],
          ['Hip (posterior)', 'High-energy (dashboard). Leg flexed, adducted, internally rotated. Check sciatic nerve. Exclude femoral neck fracture before reduction. Reduce urgently — delay is associated with avascular necrosis.'],
          ['Knee', 'Limb-threatening: popliteal artery injury. May have reduced spontaneously. ABI and vascular opinion; repeated neurovascular checks; common peroneal nerve.'],
          ['Patella', 'Usually lateral; reduces with knee extension. Post-reduction X-ray for osteochondral fragments.'],
          ['Ankle fracture-dislocation', 'Reduce immediately if skin tented or NV compromised; then splint and image.']
        ] }
      ],
      refs: ['mills2004', 'rockwood10', 'campbell14']
    },
    {
      id: 'checklist',
      kind: 'checklist',
      title: 'Reduction Checklist',
      quick: [
        { t: 'checklist', id: 'cl-reduction', title: 'Before, during and after reduction', items: [
          'Pre-reduction neurovascular status documented',
          'Pre-reduction X-ray (unless limb-threatening) reviewed for associated fractures',
          'Consent / explanation documented',
          'Sedation / analgesia per local policy with monitoring',
          'Reduction performed — technique and attempts documented',
          'Post-reduction neurovascular status documented',
          'Post-reduction X-ray confirms concentric reduction',
          'Immobilisation applied; follow-up arranged; patient advice given'
        ] }
      ]
    },
    {
      id: 'mistakes',
      kind: 'mistakes',
      title: 'Common Mistakes',
      quick: [
        { t: 'mistakes', items: [
          'Not documenting the axillary / sciatic nerve before reduction.',
          'Missing a posterior shoulder dislocation on a single AP view.',
          'Reducing a hip dislocation without excluding a femoral neck fracture.',
          'Discharging a "reduced" knee dislocation without vascular assessment.',
          'Repeated forceful attempts instead of escalating.'
        ] }
      ]
    }
  ]
};
