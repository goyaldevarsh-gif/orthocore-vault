import { MCRAE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

export const traumaLimbThreat = pack({
  id: 'trauma-limb-threat-guide', title: 'Cold Limb, Mangled Limb, Signpost Injuries', place: 'traumaLimb', updated: '2026-12-24',
  summary: 'The six Ps, how to check the circulation, when to image, and when to think of amputation. Which injury should make you look for another',
  aliases: ['vascular injury', 'critical limb ischaemia', 'six Ps', 'pulseless limb', 'ankle brachial index', 'ABPI', 'doppler', 'knee dislocation popliteal artery', 'mangled limb', 'amputation', 'MESS', 'signpost injuries', 'extra-anatomical shunt', 'reperfusion', 'capillary refill'],
  badges: ['McRae ch. 3', 'Rockwood & Green ch. 14, 18'],
  basis: 'McRae 4e ch. 3 (vascular injury, mangled limb, signpost injuries) · Rockwood and Green 10e ch. 14',
  tagline: 'A cold limb is an emergency. Reduce and splint first, then call vascular. Life before limb.',
  stats: [
    ['6 hours', 'Ischaemic time after which salvage gives no satisfactory result', 'warn', 'McRae ch. 3: more than 6 hours precludes a satisfactory result.'],
    ['Under 3 s', 'Capillary refill should return within 3 seconds', 'info', 'McRae ch. 3.'],
    ['Over 0.9', 'Normal ankle-brachial index', 'ok', 'McRae ch. 3: ratio of ankle to arm pressure above 0.9. (McRae words it as arm divided by ankle; the usual use is ankle over arm.)']
  ],
  look: [
    ['Pain, paraesthesia, paralysis, pale, pulseless, perishingly cold.', 'McRae ch. 3, Box 3.1: the six Ps of critical limb ischaemia.'],
    ['Colour, warmth, capillary refill, pulses against the other side.', 'McRae ch. 3.'],
    'Mark the pulse site with an X for later comparison'
  ],
  act: [
    ['Resuscitate, realign and splint (or reduce the dislocation).', 'McRae ch. 3: kinking after a dislocation or shortening may be corrected by reduction and splint or traction.'],
    ['Urgent senior and vascular (or plastic) referral. Doppler and ABI if pulses are weak.', 'McRae ch. 3.']
  ],
  flags: [
    ['Knee dislocation or femoral fracture with a cold foot: go straight to exploration.', 'McRae ch. 3: the injury is at the same level, imaging is not needed.'],
    ['Pulse present at first, lost later: intimal tear.', 'McRae ch. 3: intimal dissection may show only after admission. Reassess regularly.']
  ],
  numbers: ['Cap refill under 3 s', 'ABI above 0.9', 'Ischaemia over 6 h: poor result', 'One spinal fracture: 10% chance of another'],
  key: [
    ['A vascular injury marks a high-energy injury: do the primary survey first.', 'McRae ch. 3.'],
    ['In the leg, one of three arteries may be treated conservatively if the others are open. Two out is often repaired.', 'McRae ch. 3.'],
    ['Life before limb. A critically ill patient comes before a long reconstruction.', 'McRae ch. 3.']
  ],
  glance: [
    sequence('Cold limb in order', 'Primary survey and resuscitation', 'Realign, reduce, splint', 'Colour, cap refill, pulses, Doppler, ABI', 'Urgent vascular call', 'Shunt, fix bone, repair, fasciotomy'),
    cards('Causes of a cold limb', ['Kink', 'Dislocation or shortening', 'Reduce, splint, traction', 'op'], ['Spasm', 'Arterial spasm', 'Reassess', 'info'], ['Hole', 'Arterial puncture', 'Sharp bone or penetrating', 'warn'], ['Tear', 'Intimal dissection', 'May show late', 'warn'], ['Pressure', 'Compartment syndrome', 'Late sign', 'warn']),
    dodont(['Compare with the other limb', 'Reassess after any reduction', 'Think of the patient first'], ['Wait for angiography when the level is obvious', 'Trust a single early pulse', 'Amputate on a score alone'])
  ],
  mistakes: [
    ['Trusting one normal pulse after a knee dislocation', 'An intimal tear can occlude later.', 'Re-examine regularly and image if the circulation was ever abnormal (McRae ch. 3).'],
    ['Sending a cold limb for CT angiography first', 'Time ticks while the injury level is obvious.', 'Knee dislocation or femoral fracture with an ischaemic limb: immediate exploration (McRae ch. 3).'],
    ['Deciding amputation from a score', 'Scores such as MESS do not predict outcome.', 'Use two experienced surgeons and consider the whole picture (McRae ch. 3).']
  ],
  from: 'McRae 4e ch. 3; Rockwood and Green 10e ch. 14.',
  refs: ['rg10-ch18', 'rg10-ch14', 'mcrae4-c3'],
  verify: [
    'ATLS is not among our sources.',
    'McRae ch. 3 writes the ABI as arm pressure over ankle pressure, with normal above 0.9. The usual convention is ankle over arm with normal 0.9 or above. Check the convention in your hospital. Rockwood ch. 14 uses ABI under 0.9 to prompt vascular consultation.',
    'The 6-hour ischaemia limit is from McRae and is stated for salvage decisions in the mangled limb.',
    'The live MESS calculator is available; McRae says no score predicts outcome.'
  ],
  parts: [
    { id: 'cold', title: 'The cold limb', refs: ['mcrae4-c3'], blocks: [
      p('A critically ischaemic limb is a surgical emergency.'),
      quickFig('tr-vasc-causes', 'Causes of vascular injury: arterial spasm, arterial puncture by a bone end, and intimal dissection.', MCRAE_FIG(3, 'Limb-threatening injuries', '3.23', '58')),
      table('Six Ps', ['Symptoms', 'Signs'], [
        ['Pain', 'Pale'],
        ['Paraesthesia', 'Pulseless'],
        ['Paralysis', 'Perishingly cold']
      ], 'Courtesy: McRae 4e ch. 3, Box 3.1.'),
      how(
        ['Colour and warmth', 'Should be warm and the same colour as the other limb.', 'McRae ch. 3.'],
        ['Capillary refill', 'Press the nail until it blanches. Colour should return within 3 seconds.', 'McRae ch. 3.'],
        ['Pulses', 'Radial in the arm; dorsalis pedis and posterior tibial in the leg. Mark the site with an X. Compare volume with the other side.', 'McRae ch. 3.'],
        ['Doppler', 'If pulses are weak or absent.', 'McRae ch. 3.'],
        ['ABI', 'Measure the systolic pressure at which pulsation first appears in the arm and in the leg. Normal is above 0.9.', 'McRae ch. 3. Rockwood ch. 14: below 0.9 means ask for a vascular opinion.']
      ),
      ifthen('Angiography or CT angiography?', [
        ['Limb not critically ischaemic but circulation was abnormal at some point (common after knee dislocation)', 'Image: possible intimal tear', 'McRae ch. 3.'],
        ['Planning vascular surgery', 'Image: look at the run-off', 'McRae ch. 3.'],
        ['Number of vessels unknown', 'Image: in the leg, one vessel out can be treated conservatively, two often repaired', 'McRae ch. 3.'],
        ['Obvious ischaemia with a knee dislocation or femoral fracture', 'No imaging: the injury is at the same level. Explore at once', 'McRae ch. 3.']
      ]),
      warn('Most limb ischaemia after fracture is kinking or shortening. Reduce and splint first, then re-check the circulation (McRae ch. 3).')
    ], more: [
      p('Surgery is a team job. An extra-anatomical shunt restores flow and limits warm ischaemic time. Then the bone is stabilised (definitive fixation is usually preferred, or a temporary external fixator if the repair will be long). Then the vessel is repaired or grafted. Prophylactic fasciotomies are usual because of the risk of reperfusion syndrome (McRae ch. 3).'),
      fig('tr-vasc-shunt', 'Arterial injury, extra-anatomical shunt, and vascular graft.', MCRAE_FIG(3, 'Limb-threatening injuries', '3.24', '60'))
    ] },
    { id: 'mangled', title: 'The mangled limb', refs: ['mcrae4-c3'], blocks: [
      p('Sometimes a limb cannot be saved. The clear reasons for early amputation are two.'),
      facts(
        ['An incomplete amputation: no intact neurovascular structures cross the injury.', 'McRae ch. 3.'],
        ['A critically ill patient who needs life-saving surgery now: life before limb.', 'McRae ch. 3.'],
        ['Otherwise weigh: bone and soft tissue damage, ischaemic time (over 6 hours rules out a good result), age and health, likely function of a salvaged limb and of a prosthesis, local orthoplastic and rehabilitation services, the patient’s wishes.', 'McRae ch. 3.'],
        ['MESS and similar scores do not predict outcome. An insensate foot can recover later and is not itself a reason to amputate.', 'McRae ch. 3.'],
        ['Best result: two experienced surgeons assess together; inevitable amputation done at once; doubtful cases deferred, with debridement and spanning fixation and a talk with patient and family.', 'McRae ch. 3.']
      ),
      link('/tools/mess', 'MESS calculator (a guide only)')
    ] },
    { id: 'signpost', title: 'Signpost injuries', refs: ['mcrae4-c3'], blocks: [
      p('Some injuries tell you to look for another.'),
      table('If you find this, look for that', ['Injury', 'Look for'], [
        ['Any injury above the clavicles', 'Head or cervical spine injury'],
        ['One spinal fracture', 'Another spinal fracture (about 10% chance)'],
        ['Scapular fracture', 'Chest injury: lung contusion, pneumothorax. High energy'],
        ['Knee dislocation', 'Popliteal artery and common peroneal or tibial nerve injury'],
        ['Dashboard knee injury', 'Femoral, hip or acetabular fracture, hip dislocation, sciatic nerve injury'],
        ['Calcaneal fracture after a fall', 'Pilon, tibial plateau, hip, acetabulum or spine fracture']
      ], 'McRae 4e ch. 3, signpost injuries.'),
      pearl('Re-examine after the first assessment and again at the tertiary survey (McRae ch. 3 and Rockwood ch. 14).'),
      link('/topic/trauma-secondary-survey-guide', 'Secondary and tertiary survey')
    ] }
  ]
});
