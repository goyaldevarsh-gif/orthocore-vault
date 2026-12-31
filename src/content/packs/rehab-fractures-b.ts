import { MCRAE_FIG } from '../courtesy';
import type { Pack } from './kit';
import { mk } from './rehab-pathology';

const FROM = (ch: string) => `White TO, Mackenzie SP. McRae\u2019s Orthopaedic Trauma and Emergency Fracture Management 4e, ${ch}.`;
const BASE = { place: 'rehabPathFracture' as const, badge: 'McRae', basis: 'McRae 4e (as cited per row)' };
const L = (to: string, label: string, sub: string): [string, string, string] => [to, label, sub];
const GEN: [string, string, string][] = [L('/topic/rehab-orders-guide', 'Rehab orders', 'How to write motion and weight-bearing'), L('/topic/rehab-phases-guide', 'Phases of rehabilitation', 'Four-phase framework')];

export const REHAB_FRACTURE_B_PACKS: Pack[] = [
  mk({
    ...BASE, id: 'rehab-fx-arm-shaft-guide', title: 'Humeral Shaft and Forearm Shaft Fractures: What to Advise', from: FROM('ch. 9 (Humerus) and ch. 11 (Forearm)'), refs: ['mcrae4-c9', 'mcrae4-c11'],
    summary: 'Humeral shaft: slab, then functional brace, about 9 weeks, check the radial nerve; forearm: backslab above the elbow, free rotation after plating, nothing heavier than a glass of water until union',
    aliases: ['humeral shaft fracture rehab', 'Sarmiento brace advice', 'functional brace humerus', 'U slab humerus', 'hanging cast', 'radial nerve palsy after humerus fracture', 'both bone forearm fracture rehab', 'radius shaft fracture advice', 'Galeazzi aftercare', 'Monteggia aftercare', 'ulna night stick fracture', 'forearm plate aftercare', 'bazu ki haddi tootne ke baad kya karein', 'forearm fracture exercises', 'collar and cuff humerus'],
    tagline: 'Most humeral shaft fractures heal in a functional brace in about 9 weeks. A fixed forearm moves at once but lifts nothing heavy until union.',
    stats: [
      ['About 9 wk', 'Healing time in a functional brace', 'info', 'McRae ch. 9, non-operative management.'],
      ['10%', 'Of humeral shaft fractures need surgery', 'info', 'McRae ch. 9: around 10% should be considered for surgery.'],
      ['10% and 25%', 'Radial nerve injury: all shaft fractures and Holstein\u2013Lewis (distal third)', 'warn', 'McRae ch. 9: abnormal in 10% overall, 25% in Holstein\u2013Lewis fractures.'],
      ['Glass of water', 'Heaviest lift allowed after forearm plating until union', 'op', 'McRae ch. 11, postoperative restrictions.']
    ],
    look: [
      ['Check the radial nerve (wrist and finger extension, back of the hand) at the first visit and after any splint or reduction.', 'McRae ch. 9: radial nerve function must be assessed carefully; repeat the neurovascular check after any immobilisation.'],
      ['Forearm: is the wrist (distal radio-ulnar joint) tender or unstable, or is the radial head dislocated? Then it is a Galeazzi, Essex\u2013Lopresti or Monteggia injury and needs the surgeon.', 'McRae ch. 11.']
    ],
    act: [
      ['Humerus: fit a functional (Sarmiento) brace. It can come off for washing and be tightened as the swelling falls. Encourage hand and wrist movement.', 'McRae ch. 9, immobilisation and patient instructions.'],
      ['Forearm after plating: free active elbow, wrist and forearm rotation at once. After closed treatment or a Galeazzi: above-elbow backslab with a collar and cuff.', 'McRae ch. 11.']
    ],
    flags: [
      ['Radial nerve not working after manipulation or a splint, an open wound, a cold hand or an expanding swelling: call the surgeon now.', 'McRae ch. 9: open fractures, neurovascular compromise and a dysvascular limb are inpatient referrals and surgical indications.'],
      ['A distal radio-ulnar joint that stays unstable after radius fixation is a surgical problem. Do not let the patient rotate the forearm in a Galeazzi cast.', 'McRae ch. 11: the cast stops rotation.']
    ],
    numbers: ['Humerus: clinic within a week; brace at week 2 if a slab was used; physiotherapy at week 8; unrestricted at week 12 if united', 'Acceptable: up to 30\u00b0 angulation and 3 cm shortening', 'After posterior plating: nothing heavier than feeding the hand; after anterolateral plating: 500 g limit until union'],
    key: [
      ['Weight-bearing means lifting here. After humeral plating through a posterior approach the patient may feed with the hand but lifts nothing heavier until union. After the anterolateral approach the limit is 500 g.', 'McRae ch. 9, postoperative restrictions for both approaches.'],
      ['Movement is free early after fixation: shoulder and elbow for the humerus; elbow, wrist and forearm for the forearm.', 'McRae ch. 9 and ch. 11, postoperative restrictions.'],
      ['The hanging cast is rarely used now. It is awkward and needs a patient who cooperates.', 'McRae ch. 9.']
    ],
    allow: ['Hand and wrist movement', 'Shoulder pendular movement once allowed', 'Brace removed only for washing, as told'], avoid: ['Lifting anything heavy until union', 'Forearm rotation in a Galeazzi cast', 'Ignoring a weak wrist extension'],
    mistakes: [
      ['Not testing the radial nerve before the slab or brace', 'Nerve loss found later cannot be told apart from loss caused by the splint.', 'Test and write the result before and after, and at each visit.'],
      ['Letting a Galeazzi patient rotate the forearm early', 'The distal radio-ulnar joint needs to stay still, so the cast runs from the knuckles to the upper arm.', 'Keep the above-elbow cast until the surgeon says stop.'],
      ['Telling the patient with a plate that it is strong enough for lifting', 'The restriction is until union, not until the wound has healed.', 'Say: nothing heavier than a glass of water (forearm) or feeding the hand only (humerus) until the X-ray shows union.']
    ],
    phases: [
      ['Day 1 to 7', 'Humerus: U-slab (a plaster slab shaped like a U around the arm) or brace, hand and wrist movement. Clinic within a week. Forearm: above-elbow backslab and collar and cuff after realignment, repeat the nerve and pulse check, repeat X-ray.', 'McRae ch. 9 and ch. 11.'],
      ['Week 2', 'Humerus: fit the functional brace if a slab was used. Check the nerves and take an X-ray. Remove the U-slab.', 'McRae ch. 9, outpatient summary.'],
      ['Week 8', 'Humerus: X-ray, begin physiotherapy. Allow pendular shoulder movement and full elbow movement. Reduce use of the collar and cuff.', 'McRae ch. 9, outpatient summary.'],
      ['Week 12', 'Humerus: if clinically and radiologically united, unrestricted movement and discharge to physiotherapy.', 'McRae ch. 9, outpatient summary.'],
      ['After fixation (either bone)', 'Free active movement at once. Lifting limit until union. The books opened give no week for return to heavy work or sport.', 'McRae ch. 9 and ch. 11. Gap: see verify list.']
    ],
    fig: ['rh-fx-humshaft-immob', 'Three ways to hold a humeral shaft fracture: U-slab (A), hanging cast (B, rarely used) and functional brace (C, preferred for most).', MCRAE_FIG(9, 'Humerus', '9.19', '175')],
    verify: ['McRae gives the weeks for the humeral shaft only in a short outpatient table (2, 8 and 12 weeks). The Handbook of Fractures was not read for this page.', 'No forearm exercise programme, no grip-strength work and no week for returning to heavy work or sport is in the opened chapters. Both-bone forearm fractures are not separately covered in the aftercare text read; the advice follows the radial shaft, Galeazzi and ulnar shaft sections.', 'Hand therapy and stiffness are not covered.'],
    links: [L('/topic/rehab-fx-clavicle-guide', 'Clavicle fracture', 'Another sling and early-movement fracture'), L('/topic/rehab-fx-distal-radius-guide', 'Distal radius fracture', 'Cast care and free fingers'), L('/topic/rehab-hand-wrist-guide', 'Hand and wrist rehabilitation', 'What to advise and splint steps'), ...GEN]
  }),
  mk({
    ...BASE, id: 'rehab-fx-pelvis-spine-guide', title: 'Pelvis, Acetabulum and Spine Fractures: What to Advise', from: FROM('ch. 14 (Spine), ch. 15 (Pelvis) and ch. 16 (Acetabulum)'), refs: ['mcrae4-c14', 'mcrae4-c15', 'mcrae4-c16'],
    summary: 'Pelvic ring: stable fractures mobilise, fixed ones are protected 6 to 12 weeks; acetabulum: toe-touch up to 12 weeks with a 90-degree flexion limit for 3 weeks; stable spine fractures: analgesia, mobilise when trunk control returns, X-ray at 6 weeks and 3 months',
    aliases: ['pelvic fracture rehab', 'pubic rami fracture elderly mobilise', 'acetabular fracture weight bearing', 'toe touch weight bearing acetabulum', 'heterotopic ossification prophylaxis indomethacin', 'compression fracture spine mobilisation', 'stable spine fracture brace', 'trunk control', 'lumbar corset after fracture', 'pelvis fracture ke baad kab chalein', 'kamar ki haddi tootne par bed rest', 'spine fracture follow up 6 weeks 3 months', 'DVT prophylaxis pelvic fracture', 'bilateral pelvic injury wheelchair'],
    tagline: 'Stable pelvic and spine fractures get up early. Fixed pelvic ring and acetabular fractures are protected for weeks. Always plan blood-clot prevention.',
    stats: [
      ['6\u201312 wk', 'Protected weight-bearing after pelvic ring fixation', 'op', 'McRae ch. 15, postoperative management.'],
      ['Up to 12 wk', 'Toe-touch weight-bearing after acetabular fixation', 'op', 'McRae ch. 16, postoperative management.'],
      ['6 wk and 3 mo', 'X-ray follow-up for stable spine fractures', 'info', 'McRae ch. 14: follow-up is usually at 6 weeks and 3 months.'],
      ['20%', 'Still have spine fracture pain at 1 year', 'warn', 'McRae ch. 14: 50% healed at 3 months, 20% still have pain after 1 year.']
    ],
    look: [
      ['Is the fracture stable? Pelvis: LC1, APC1 and Tile A avulsions are stable. Spine: A0 and A1 (single level wedge under 50% height loss and under 30\u00b0 kyphosis) are stable. Everything else is treated as unstable until a senior says otherwise.', 'McRae ch. 15 and ch. 14.'],
      ['Has the patient got trunk control (can roll in bed, tense the abdomen, feels able to sit up)? It is an indicator of stability but is not reliable early.', 'McRae ch. 14: not reliable in the first days, not used in the emergency department to clear the spine, and not in intoxicated, delirious or head-injured patients.']
    ],
    act: [
      ['Stable pelvic fracture: analgesia and gradual mobilisation as comfort allows. A fixed pelvic ring is protected 6 to 12 weeks, with clot prophylaxis until fully weight-bearing.', 'McRae ch. 15, non-operative and postoperative management.'],
      ['Fixed acetabulum: hip flexion limit 90\u00b0 in neutral rotation for 3 weeks, toe-touch with crutches up to 12 weeks, review at 2, 6, 12 weeks and 6 months.', 'McRae ch. 16, postoperative and outpatient management.'],
      ['Stable spine fracture: analgesia, brief bed rest, then mobilise once trunk control returns. A brace is optional.', 'McRae ch. 14, non-operative management.']
    ],
    flags: [
      ['Pelvic and acetabular fractures nearly always cause blood clots. Plan prophylaxis.', 'McRae ch. 15 and ch. 16: DVT is common after pelvic fractures and virtually ubiquitous after acetabular injury.'],
      ['Any spine fracture other than A0 or A1, or with a deficit, goes to a senior.', 'McRae ch. 14, inpatient referral.']
    ],
    numbers: ['Pelvic ring fixed: protected weight-bearing 6 to 12 weeks', 'Acetabulum: 90\u00b0 flexion limit 3 weeks; toe-touch up to 12 weeks; reviews at 2, 6, 12 weeks and 6 months', 'Spine: X-ray at 6 weeks and 3 months'],
    key: [
      ['Stable fractures get up early. Fixed pelvic ring and acetabular fractures are protected for weeks. The surgeon\u2019s plan overrides every number here.', 'McRae ch. 14, 15, 16.'],
      ['Consider an extended course of indometacin (or radiotherapy) after acetabular fixation to prevent heterotopic ossification (bone forming in the muscles).', 'McRae ch. 16, outpatient management.'],
      ['Long-term, most pelvic fracture patients have some sequelae: urogenital problems, mechanical back and pelvic pain and psychological disturbance.', 'McRae ch. 15, late complications.']
    ],
    allow: ['Gradual mobilisation for stable fractures', 'Bed-to-wheelchair transfers when told', 'Hip flexion to 90\u00b0 only after acetabular fixation (first 3 weeks)'], avoid: ['Full weight-bearing after fixation before the surgeon allows', 'Skipping clot prophylaxis', 'Treating a spine fracture as stable without trunk control or imaging'],
    mistakes: [
      ['Letting a fixed acetabulum take full weight at week 2', 'The reduction can be lost. Toe-touch is advised for up to 12 weeks.', 'Write the weight-bearing term and the date in the orders (see Rehab orders).'],
      ['Forgetting clot prophylaxis in a patient who cannot walk', 'DVT is common after pelvic and acetabular fractures.', 'Order prophylaxis and write how long it continues, until the patient is fully weight-bearing for the pelvis.'],
      ['Using trunk control alone to clear an early spine injury', 'It is unreliable early, in intoxicated, delirious or head-injured patients.', 'Use imaging and senior review. Use trunk control only as a guide to when to mobilise a known stable fracture.']
    ],
    phases: [
      ['Pelvis, stable (LC1, APC1)', 'Analgesia, gradual mobilisation. Pubic rami fractures in the elderly rarely need follow-up. Avulsion (Tile A): gradual return to activity.', 'McRae ch. 15.'],
      ['Pelvis, fixed', 'Protected weight-bearing 6 to 12 weeks. Bilateral: wheelchair transfers up to 12 weeks. Clot prophylaxis until fully weight-bearing. Regular X-rays.', 'McRae ch. 15.'],
      ['Acetabulum, fixed', '90\u00b0 flexion in neutral rotation for 3 weeks; toe-touch with crutches up to 12 weeks; X-rays at 2, 6, 12 weeks and 6 months; heterotopic ossification prophylaxis considered.', 'McRae ch. 16.'],
      ['Acetabulum, undisplaced', 'Non-operative. The chapter gives no weight-bearing times for this group.', 'McRae ch. 16. Gap: see verify list.'],
      ['Spine, stable', 'Analgesia, bed rest briefly, then progressive mobilisation when trunk control returns; brace if it helps; X-ray at 6 weeks and 3 months; further follow-up guided by pain.', 'McRae ch. 14.']
    ],
    fig: ['tr-pv-binders', 'Pelvic binders: a commercial binder and a Ganz or C-clamp (used for unstable pelvic injuries; the page here is about what follows).', MCRAE_FIG(15, 'Pelvis', '15.19', '337')],
    facts: [['Spinal braces named in the chapter: hard collar, halo, traction, lumbar corset, extension brace.', 'McRae ch. 14, Fig. 14.16.']],
    verify: ['No exercise programme, weight-bearing week for undisplaced acetabular fractures, or return-to-work time is in the opened chapters. Rockwood and Green was not read for this page.', 'Cervical spine fractures are only mentioned (collar, halo). Their rehabilitation is not covered. Spinal cord injury rehabilitation is not covered at all.', 'Numbers come from one textbook. Units follow the book. The operating surgeon\u2019s plan overrides.'],
    links: [L('/topic/rehab-spine-fusion-guide', 'Spinal fusion and disc replacement', 'If the spine was fixed'), L('/topic/rehab-fx-hip-guide', 'Hip fracture', 'Another weight-bearing page'), L('/topic/rehab-aids-choose-guide', 'Choosing a walking aid', 'Crutches and wheelchair'), L('/topic/rehab-bedridden-guide', 'Caring for a bedridden patient', 'Skin and clots in bed'), ...GEN]
  })
];
