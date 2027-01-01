import { APLEY_FIG, EO_FIG } from '../courtesy';
import type { Pack } from './kit';
import { cards, dodont, facts, how, ifthen, link, pack, pearl, quickFig, fig, sequence, table, warn } from './kit';

const EO = 'Pavan S. Amputations and Rehabilitation. In: Varshney MK (ed). Essential Orthopedics (Principles and Practice). New Delhi: Jaypee; 2016: chapter 112, pp. 1791\u20131808.';
const AP = 'Solomon L, Warwick D, Nayagam S (eds). Apley & Solomon\u2019s System of Orthopaedics and Trauma, 10th ed. Boca Raton: CRC Press; 2018: chapter 12, Amputations, pp. 340\u2013343.';
const FROM = `${EO} ${AP}`;
const A = 'Apley 10e ch. 12, Amputations, pp. 340\u2013343.';
const E = 'Essential Orthopedics ch. 112 (Pavan).';
const DIFF = 'Where the two books differ, both numbers are shown with the book named. Dose-style numbers are not involved.';

export const rehabAmputationLevel: Pack = pack({
  id: 'rehab-amputation-level-guide', title: 'Amputation: Level, Flaps and Stump Closure', place: 'rehabAmputation', updated: '2026-12-31',
  summary: 'Why to amputate (dead, dangerous, damned nuisance), how to choose the level, how to check blood flow, and the steps of a clean stump: flaps, muscle, nerve, bone, closure',
  aliases: ['amputation', 'amputation level', 'below knee amputation', 'transtibial amputation', 'above knee amputation', 'transfemoral amputation', 'BKA', 'AKA', 'Syme amputation', 'knee disarticulation', 'stump closure', 'myodesis', 'myoplasty', 'Ertl', 'Burgess flap', 'guillotine amputation', 'open amputation', 'three Ds amputation', 'ankle brachial index amputation', 'kaata hua pair ka level', 'amputation kahan karein', 'which level to amputate', 'toe amputation', 'ray amputation', 'Lisfranc Chopart amputation'],
  badges: ['Apley ch. 12', 'Essential Orthopedics ch. 112'],
  basis: 'Apley & Solomon 10e ch. 12 (Amputations) and Essential Orthopedics ch. 112 (Amputations and Rehabilitation, Pavan)',
  tagline: 'Amputation is a reconstructive operation, not a failure. Keep every centimetre that is healthy and can be fitted, and close it without tension.',
  stats: [
    ['3 Ds', 'Dead, Dangerous, Damned nuisance: the reasons to amputate', 'info', `${A} Alan Apley\u2019s three indications.`],
    ['About 90%', 'Of amputations are for peripheral vascular disease', 'info', `${A} Peripheral vascular disease accounts for almost 90% of all amputations.`],
    ['Knee first', 'Save the knee if you can', 'ok', `${A} Energy cost is 10\u201330% more for a transtibial amputee and 40\u201367% more for a transfemoral one.`],
    ['0.5', 'Ischaemic index or ABI cut-off for good healing', 'op', `${A} ${E} Apley gives an ankle/brachial index above 0.5 for a below-knee stump; Essential Orthopedics gives 0.5 or more for the ischaemic index and 0.45 or more for the ankle-brachial index beyond the ankle.`]
  ],
  look: [
    ['Why is the limb being removed: dead, dangerous (tumour, severe infection, crush) or a damned nuisance (pain, deformity, repeated infection, no function)?', `${A} The three Ds.`],
    ['Is there a pulse above the chosen level, and does the skin look alive (warm, hair, capillary refill, no dependent redness)?', `${E} Clinical criteria for healing.`]
  ],
  act: [
    ['Choose the most distal level that is healthy and can be fitted, and keep the knee joint if the examination and tests allow.', `${A} ${E} As much limb as is consistent with good function.`],
    ['Talk to the prosthetist before the operation. The level is set by the socket and the knee or elbow mechanism as well as by the disease.', `${A} Discussion with the prosthetist before amputation.`]
  ],
  flags: [
    ['A dirty or infected wound is left open (guillotine or open flap amputation) and closed later. Do not close it at the first operation.', `${E} Open amputations are done when infection is established or likely.`],
    ['A high above-knee stump in ischaemic tissue can grow Clostridia from the perineum (gas gangrene).', `${A} Early complications.`]
  ],
  numbers: ['Three Ds: dead, dangerous, damned nuisance', 'Ischaemic index 0.5 or more', 'Transtibial: 12\u201317 cm below the knee joint line (Essential Orthopedics)'],
  key: [
    ['The books agree on the idea but not on every number. Both are shown here with their names.', DIFF],
    ['A good stump has: enough length to fit, healthy tension-free skin, muscle fixed over bone, nerves cut clean and retracted, smooth bone ends.', `${A} ${E}`],
    ['Do not make an ischaemic stump long. A longer stump has poor blood supply and can ulcerate.', `${A} Too long a stump may have inadequate circulation. ${E}`]
  ],
  glance: [
    cards('Three reasons to amputate', ['Skull', 'Dead', 'Dead or dying limb: vascular disease, severe injury, burns, frostbite.', 'warn'], ['TriangleAlert', 'Dangerous', 'Tumour, severe infection or crush injury that threatens life.', 'warn'], ['Frown', 'Damned nuisance', 'Pain, gross deformity, repeated infection or no function: the limb is worse than none.', 'info']),
    sequence('Steps of a clean stump', 'Plan the level with the prosthetist', 'Tourniquet (not in an ischaemic limb) and cut the flaps', 'Cut muscle beyond the bone, then fix it over the bone end (myodesis or myoplasty)', 'Divide each nerve under tension and let it retract', 'Tie vessels one by one, bevel the bone', 'Close without tension, drain, bandage'),
    dodont(['Keep the knee if you can', 'Close tension-free', 'Discuss the level with the prosthetist'], ['Close a dirty wound at the first operation', 'Leave a long, poorly perfused stump', 'Leave bulky unstable muscle at the end'])
  ],
  mistakes: [
    ['Cutting too low in an ischaemic limb', 'The skin and muscle do not heal. The wound breaks down and the patient is re-amputated higher.', 'Check the pulse, the index and the oxygen reading at the planned level before you cut.'],
    ['Closing an infected stump tightly at the first operation', 'Established or likely infection is the reason for an open amputation.', 'Leave it open, or close with flaps designed for later closure, and close when the wound allows.'],
    ['Leaving the tibia or soft tissue too long on a below-knee stump', 'A long tibia presses on the flap and breaks the skin down.', 'Bevel the tibial crest, cut the fibula shorter than the tibia, keep the flap long and soft.']
  ],
  from: FROM, refs: ['apley10-ch12-amputation', 'eo-ch112-amputation'],
  verify: [DIFF, 'Numbers such as stump length differ between Apley and Essential Orthopedics (for example transtibial: Apley accepts even 5\u20136 cm; Essential Orthopedics gives 12\u201317 cm as ideal and warns against under 6 cm). Both are listed on this page.', 'Rotationplasty, hemipelvectomy and finger-tip surgery are only summarised. The books give operative detail that is not copied here.'],
  parts: [
    { id: 'why', title: 'Why amputate, and how to choose', blocks: [
      quickFig('am-sites', 'The traditional sites of election in the arm and leg, with the lengths the book gives. The scar is made terminal because these are non-end-bearing stumps.', APLEY_FIG('12.20', '341')),
      ifthen('Which one, and when: level and flap', [
        ['Dead (peripheral vascular disease, burns, frostbite, severe trauma)', 'Amputate through healthy, perfused tissue. In the leg use the site of election below the most distal palpable pulse and check the level with blood-flow tests.', `${A} ${E}`],
        ['Dangerous (tumour, lethal infection, crush)', 'Remove the disease first. For tumour, amputation or limb salvage depends on the margins you can reach. Crush injury can cause kidney failure when pressure is released.', `${A} Dangerous disorders.`],
        ['Damned nuisance (pain, gross deformity, recurrent sepsis, severe loss of function)', 'The limb is worse than no limb. Discuss with the patient and prosthetist before you decide. Deformity with loss of sensation in the leg usually ends in pressure ulcers.', `${A} Damned nuisance.`],
        ['Infection is established or likely', 'Do an open amputation (guillotine, or flaps designed for closure but left open). Close when the wound is clean.', `${E} Open amputations.`],
        ['Limb is ischaemic', 'No tourniquet. Use a long posterior flap and avoid tension. Do not use skin traction.', `${E} Tourniquet, skin flap and open amputation text.`],
        ['Child', 'Prefer a disarticulation or Syme amputation: the growth plate at the end is kept.', `${A} ${E}`]
      ], `${A} ${E}`),
      how(['Decide why', 'Dead, dangerous or damned nuisance. Write it in the notes.', `${A} The three Ds.`], ['Check blood flow at the planned level', 'Examine the skin and pulses. Add the tests in the table below.', `${E} Assessment of ischaemic limb.`], ['Agree the level with the prosthetist', 'Short stumps slip out of the socket. Long ones may not heal or leave no room for a joint.', `${A} Sites of election.`], ['Plan the flaps and the muscle', 'Flaps and the order of muscle, nerve and bone work are in the technique part.', `${E}`]),
      warn('A level is not safe just because it is easy. If the blood supply at that level is not enough, the stump breaks down and the next operation is higher.')
    ], more: [
      table('Blood-flow checks and what they mean (numbers from the books)', ['Check', 'Good sign', 'Poor sign or note', 'Source'], [
        ['Skin and pulses', 'Warm skin, hair, capillary refill, no dependent redness, venous filling under 25 seconds. A palpable pulse above the level almost always heals.', 'No palpable pulse does not always mean failure, but re-amputation is more likely.', E],
        ['Doppler pressure', '70 mmHg is thought to be needed for healing. Apley: occlusion pressures at calf above 65 mmHg and at thigh above 50 mmHg make a below-knee stump more likely to heal.', 'Calcified arteries (diabetes) can give falsely high readings.', `${A} ${E}`],
        ['Ischaemic index (pressure at the level divided by arm systolic pressure)', '0.5 or more for good healing.', 'Below 0.5: healing is doubtful.', E],
        ['Ankle-brachial index (ABI)', 'Apley: above 0.5 favours a below-knee stump. Essential Orthopedics: 0.45 or more for healing beyond the ankle.', 'Over 1.3 means calcified vessels. Use the toe-brachial index instead: below 0.65 shows poor flow in the great toe.', `${A} ${E}`],
        ['Transcutaneous oxygen (TcPO2)', 'At least 26 mmHg: good healing rate. Over 40 mmHg: acceptable.', 'Under 20 mmHg: poor healing. Oedema and cellulitis give falsely low readings.', E],
        ['Arteriography', 'Gold standard: good distal flow shows all tissues are perfused.', 'Invasive.', E],
        ['Fluorescein, indocyanine green, xenon, bone scan, near-infrared', 'Other perfusion tests listed in the chapter.', 'Use according to your institution.', E]
      ], 'Numbers are copied from the two books as written. Apley says the oxygen-tension level that avoids needless above-knee amputation has not been confidently set.'),
      table('Where to cut and how long to leave it', ['Level', 'What the books say', 'Source'], [
        ['Transtibial (below knee)', 'Ideal site 12\u201317 cm from the upper end of the tibia. Apley: even 5\u20136 cm can be fitted in a thin patient. Under 6 cm is more trouble than help. Fibula cut 3 cm shorter (Apley) or 1\u20132 cm higher (Essential Orthopedics) than the tibia. Ischaemic limb: Burgess technique, 10\u201312.5 cm below the joint line with a long posterior flap.', `${A} ${E}`],
        ['Knee disarticulation', 'Choice when no functional tibial stump is possible. Good weight-bearing stump; the femoral flare holds the prosthesis. Apley: outcomes are often poorer than above-knee in adults; main indication is children (growth plate kept).', `${A} ${E}`],
        ['Transfemoral (above knee)', 'Keep as much femur as possible. Apley: leave at least 12 cm for the knee mechanism, or the stump at least 57% of the other femur. Essential Orthopedics: 18\u201320 cm below the greater trochanter; a stump under 5 cm from the lesser trochanter is fitted as a hip disarticulation. A stump longer than 9\u201310 cm from the knee joint puts the prosthetic knee at a different level when sitting.', `${A} ${E}`],
        ['Syme (ankle disarticulation)', 'Good function if circulation is good. Needs a palpable posterior tibial pulse. Long posterior heel-pad flap. Best in children. Bulky prosthesis needed.', `${A} ${E}`],
        ['Boyd, Pirogoff', 'Part of the heel bone fused to the tibia, so the patient can walk without a prosthesis. Boyd is the more common. Technically hard.', E],
        ['Partial foot', 'Toe, ray, transmetatarsal, Lisfranc, Chopart. Keep a foot that is plantigrade (flat on the ground) with good plantar skin. The Achilles tendon pulls the foot into equinus, so split it or transfer tendons. A slipper or shoe filler is the only prosthesis.', `${A} ${E}`],
        ['Forearm and arm', 'Shortest forearm stump that stays in a prosthesis is 2.5 cm from the front of the flexed elbow (Apley). Below elbow works well at 15\u201318 cm below the olecranon; above elbow at about 20 cm of arm (Essential Orthopedics). Shoulder disarticulation: keep the humeral head if possible.', `${A} ${E}`],
        ['Hip disarticulation, hemipelvectomy', 'Rarely done, mainly for tumour. Hemipelvectomy: operative mortality 1\u20132%, complications 50\u201355%.', E]
      ], 'Numbers as written in the two books.')
    ] },
    { id: 'technique', title: 'The steps of a clean stump', blocks: [
      quickFig('am-transtibial', 'Transtibial amputation: skin and fascia lifted as one layer, muscles divided distal to the bone cut, posterior muscles sutured to the anterior periosteum, tibia bevelled, fibula shorter.', EO_FIG(112, '8', '1800')),
      how(['Tourniquet', 'Use one unless the limb has arterial insufficiency. Do not exsanguinate the limb in tumour or infection.', `${A} ${E}`], ['Skin flaps', 'Combined flap length is 1.5 times the width of the limb (Apley). Equal anterior and posterior flaps for the arm, wrist, mid-thigh and below the knee in a non-ischaemic limb. Long posterior flap for ischaemic limbs, Syme and toes.', `${A} ${E}`], ['Muscle', 'Divide about 5 cm beyond the bone cut. Fix it over the bone: myodesis (sutured through drill-holes in bone) or myoplasty (opposing muscle groups and fascia sutured together). Do it under proper tension and avoid bulky muscle.', E], ['Nerve', 'Divide each nerve under tension with a sharp blade and let it retract above the bone end, away from scar and pressure. Tie large nerves that carry a vessel.', `${A} ${E}`], ['Vessels', 'Tie the main artery and vein separately to avoid an arteriovenous fistula or aneurysm. In the leg the five nerves to manage are saphenous, superficial peroneal, deep peroneal, tibial and sural.', E], ['Bone', 'Bevel and file the tibial crest. Round off the bone ends. Smooth osteophytes after a disarticulation.', `${A} ${E}`], ['Close and dress', 'Release the tourniquet and stop all bleeding. Close the skin without tension. Use a suction drain and a figure-of-eight bandage that does not make a venous tourniquet above the stump.', A]),
      pearl('Closing tension-free with well-padded bone is worth more than 2 cm of extra length that cannot heal.')
    ], more: [
      table('Special techniques named in the books', ['Name', 'What it is', 'When'], [
        ['Guillotine (open circular)', 'Skin, then muscle, then bone each cut slightly shorter, left open. Skin traction. Final closure after 6\u20138 weeks, or design flaps at the first operation so that they can be closed sooner.', 'Emergency or infection. Not for ischaemic limbs (no skin traction).'],
        ['Ertl osteoplasty (tibia)', 'Seal the marrow cavity with a periosteal sleeve with bone chips, or a bridge of fibula bone between tibia and fibula, to give an end-bearing stump.', 'Non-ischaemic, young and active patients.'],
        ['Burgess and Bruckner', 'Ischaemic limb: higher level (10\u201312 cm below joint line) with a long posterior flap of gastrocnemius.', 'Below-knee amputation in ischaemic limbs.'],
        ['Sagittal and skewed flaps', 'Medial and lateral (or oblique) flaps with a muscle flap over the tibia.', 'Alternative to the long posterior flap.'],
        ['Gritti\u2013Stokes', 'Cut the femur at the condyles and fuse the patella to the femur. Nonunion of the patella, painful stump and fitting trouble.', 'Rarely done now.'],
        ['Rotationplasty', 'Turn the lower leg 180\u00b0 so the ankle acts as a knee, then fit a below-knee prosthesis.', 'Limb salvage for tumour of the distal femur or proximal tibia, especially in children.']
      ], `${E} ${A}`),
      fig('am-foot', 'Metatarsophalangeal disarticulation (A) and transmetatarsal amputation (B).', EO_FIG(112, '4A and B', '1798')),
      fig('am-lower-levels', 'Lower limb amputation levels named in the chapter.', EO_FIG(112, '1', '1791')),
      fig('am-upper-levels', 'Upper limb amputation levels named in the chapter, with the percentages of residual limb length.', EO_FIG(112, '2', '1792')),
      fig('am-knee-fig14', 'Knee disarticulation: long anterior flap, patellar tendon sutured to hamstring tendons.', EO_FIG(112, '14', '1802')),
      fig('am-knee-fig13', 'Robb-Persson modification of knee disarticulation.', EO_FIG(112, '13', '1802')),
      fig('am-gritti', 'Gritti-Stokes amputation.', EO_FIG(112, '15', '1803')),
      link('/topic/rehab-amputation-care-guide', 'Stump care, prosthesis and rehabilitation', 'Dressing, pain, fitting, complications'),
      link('/topic/rehab-phases-guide', 'Phases of rehabilitation', 'Where amputation rehab sits in the framework')
    ] },
    { id: 'tell', title: 'What to tell the patient before the operation', blocks: [
      facts(
        ['Amputation removes the part that cannot be saved so that the rest of you can work better. It is a reconstructive operation.', `${E} Amputation is not a destructive procedure.`],
        ['We will meet the prosthetist and plan the level together. The stump has to fit a socket.', `${A} Discussion with the prosthetist.`],
        ['You may feel the limb is still there (phantom sensation) after the operation. This is common. It usually fades.', `${A} Phantom limb.`],
        ['After a leg amputation the aim is to be standing and walking early with physiotherapy. Meeting others with amputations helps.', `${A} ${E} Counselling and early rehabilitation.`]
      )
    ] }
  ]
});

export const rehabAmputationCare: Pack = pack({
  id: 'rehab-amputation-care-guide', title: 'After Amputation: Stump Care, Prosthesis and Rehabilitation', place: 'rehabAmputation', updated: '2026-12-31',
  summary: 'Dressing and compression, early prosthesis and the 20-pound rule, phantom and stump pain, contractures, skin, early and late complications, and who the rehab team is',
  aliases: ['stump care', 'prosthesis after amputation', 'phantom limb pain', 'phantom pain treatment', 'mirror box', 'stump dressing', 'compression bandage stump', 'immediate postoperative prosthesis', 'pylon prosthesis', 'amputee rehabilitation', 'residual limb pain', 'stump complications', 'hip flexion contracture after amputation', 'socket fit', 'above knee prosthesis', 'below knee prosthesis', 'neuroma stump', 'stump socks', 'kata hua pair ki dekhbhal', 'nakli pair prosthesis'],
  badges: ['Apley ch. 12', 'Essential Orthopedics ch. 112'],
  basis: 'Apley & Solomon 10e ch. 12 (Amputations) and Essential Orthopedics ch. 112 (Amputations and Rehabilitation, Pavan)',
  tagline: 'The stump must shrink to a cone, the joints above it must stay moving, and the patient must be standing early. Warn about phantom sensation before it starts.',
  stats: [
    ['20 lb', 'Touch-down load on an early pylon prosthesis (about 9 kg)', 'op', `${E} About 20 pounds of pressure is encouraged.`],
    ['40 lb', 'Over this load wound healing can suffer (about 18 kg)', 'warn', `${E} Pressure in excess of 40 pounds can compromise wound healing.`],
    ['30\u201340%', 'Of amputees have phantom limb pain; almost all have phantom sensation', 'info', `${E} Desmond and Maclachlan, as quoted.`],
    ['About 50%', 'Of upper limb amputees still use a prosthesis long term', 'info', `${E} Most unilateral upper limb amputees do not use one.`]
  ],
  look: [
    ['Is the wound healing and the stump shrinking to a cone? A haematoma, a skin edge that is dusky, or red tender lumps need action.', `${A} Aftercare and complications.`],
    ['Is the joint above stiffening? Check hip flexion and abduction after an above-knee stump and knee flexion after a below-knee stump.', `${A} Late complications: joint.`]
  ],
  act: [
    ['Dress the stump so it shrinks without constriction. Bandage in figure-of-eight, not circular, passes. After healing use compression stump socks.', `${A} ${E} Compression bandage.`],
    ['Start exercises early: muscles, joints, standing. Fit a prosthesis soon after the operation when the team and the wound allow.', `${A} ${E} Immediate postoperative prosthesis.`]
  ],
  flags: [
    ['Evacuate a haematoma as soon as possible. Skin-flap breakdown or gas gangrene need the surgeon at once.', `${A} Early complications.`],
    ['If the circulation is poor and the stump ulcerates, re-amputate at a higher level. Do not keep excising bone from a stump with poor blood flow.', `${A} Ulceration.`]
  ],
  numbers: ['Early touch-down load about 20 lb (9 kg); over 40 lb (18 kg) can harm healing', 'Phantom pain in 30\u201340%; sensation in almost all', 'Stump spur, osteoporosis and fracture are late problems'],
  key: [
    ['The stump bandage is figure-of-eight, because circular bandaging makes a venous tourniquet above the stump.', `${A} Figure-of-eight passes prevent the creation of a venous tourniquet.`],
    ['Weight can go through the ischial tuberosity, the patellar tendon, the upper tibia or the soft tissues. A socket can combine them.', `${A} Prostheses.`],
    ['Phantom sensation is normal and is treated only if it disturbs function. Phantom pain is the problem and is hard to treat.', `${E} Treatment of phantom limb.`],
    ['Psychological effects are real. Counselling and meeting other amputees help.', `${A} Note on psychological effects.`]
  ],
  glance: [
    cards('First weeks', ['Shield', 'Healing', 'Wound, drain, compression. Evacuate any haematoma.', 'ok'], ['Activity', 'Moving', 'Muscles exercised, joints kept mobile, standing early.', 'ok'], ['Brain', 'Pain', 'Separate stump pain from phantom pain from back and joint pain.', 'warn']),
    dodont(['Bandage in figure-of-eight', 'Prevent contractures', 'Warn about phantom sensation'], ['Use a tight circular bandage', 'Leave the hip in flexion and abduction', 'Load an early prosthesis over about 40 lb'])
  ],
  mistakes: [
    ['A circular tight bandage', 'It makes a venous tourniquet above the stump and swelling.', 'Use figure-of-eight passes without constriction.'],
    ['Not exercising the joint above', 'Fixed flexion and abduction at the hip follow above-knee amputation, and fixed flexion at the knee makes walking difficult.', 'Teach exercises from day one.'],
    ['Leaving bulky unstable muscle at the stump end', 'It gives a feeling of insecurity and stops proper use of the prosthesis.', 'Excise the excess soft tissue (Apley) or fix muscle properly at the first operation.']
  ],
  from: FROM, refs: ['apley10-ch12-amputation', 'eo-ch112-amputation'],
  verify: ['No drug doses are given. The books name classes of treatment for phantom pain only in general terms.', 'The two books differ on whether an early rigid dressing or prosthesis is best. Essential Orthopedics lists its advantages and its risks.', 'Upper limb figures (about 50% use a prosthesis) are from Essential Orthopedics only.'],
  parts: [
    { id: 'now', title: 'What do I prescribe now?', blocks: [
      quickFig('am-compression', 'Compression bandage on the stump: figure-of-eight passes.', EO_FIG(112, '3', '1795')),
      ifthen('Phase by phase', [
        ['Day of operation to wound healing', 'Elevate the limb to prevent oedema. Rigid, semi-rigid, soft or compression dressing. Drain. Check the stump for haematoma and skin.', `${A} ${E} Dressing technique.`],
        ['As soon as pain allows', 'Active and passive joint movement to prevent contracture. Standing and gait training with support. Self-care teaching and education of the family.', `${E} Immediate postoperative phase.`],
        ['Wound healed', 'Compression stump socks to shrink the stump to a cone. Exercise the muscles, keep joints mobile. Teach prosthesis use.', A],
        ['Prosthesis phase', 'Socket should fit, work and look presentable. Early fitting is accepted better. Review the fit as the stump matures.', A],
        ['Later', 'Skin care, socket checks, pain review, vocational and social rehabilitation.', E]
      ], `${A} ${E}`),
      how(['Check the stump', 'Wound, skin, drain, swelling, colour and temperature.', E], ['Name the problem', 'Wound, swelling, stump pain, phantom pain, joint stiffness or fit.', E], ['Write the order', 'Dressing type, whether a prosthesis is allowed and the touch-down load (see Rehab orders).', E], ['Involve the team', 'Surgeon, prosthetist, physiotherapist, occupational therapist, counsellor.', `${E} Rehabilitation is multidisciplinary.`], ['Review', 'Fit, skin, pain, joints and mood at each visit.', E]),
      warn('Phantom pain and residual limb pain are different. Residual limb pain is felt in the stump and has a cause you can often treat: neuroma, spur, ill-fitting socket, ischaemia.')
    ], more: [
      table('Dressing choices', ['Type', 'Good', 'Bad'], [
        ['Soft', 'Easy to inspect the wound.', 'Does not control swelling as well.'],
        ['Compression bandage (figure-of-eight)', 'More forgiving in inexperienced hands. Easy to inspect.', 'Needs correct technique.'],
        ['Rigid (plaster slab or cast, can carry an early prosthesis)', 'Rapid healing, less pain, allows immediate prosthesis and quick rehabilitation.', 'Harder to apply, can cause stump ischaemia if wrong, stops inspection, takes theatre time.']
      ], E),
      table('Pain after amputation', ['Type', 'What it is', 'What to do'], [
        ['Early post-operative pain', 'Wound pain.', 'Usual analgesia and nerve blocks. Look for haematoma and ischaemia.'],
        ['Residual limb pain', 'Pain in the stump: neuroma, bone spur, bruising or chafing from the socket, ischaemia, heterotopic ossification.', 'Treat the cause. Excise a painful neuroma 3 cm above, or bury the nerve in muscle away from pressure (Apley). Excise a large spur (Apley).'],
        ['Phantom sensation', 'Feeling the limb is still there. Almost all amputees. Fades with time.', 'Reassure. Treat only if it stops function.'],
        ['Phantom pain', 'Chronic pain felt in the missing part. 30\u201340%.', 'Local therapy, massage, biofeedback, mirror box, nerve or regional blocks and other measures have limited effect. No single treatment works most of the time. Refer to a pain team.'],
        ['Back, hip or knee pain from altered mechanics', 'Overuse on the other side.', 'Check the fit, the gait and the stump length.']
      ], `${A} ${E}`),
      table('Complications of the stump', ['When', 'Problem', 'Note'], [
        ['Early', 'Secondary haemorrhage, haematoma', 'Evacuate a haematoma early.'],
        ['Early', 'Skin-flap breakdown (ischaemia, tension, or a long tibia pressing on the flap)', 'Check blood flow, release tension.'],
        ['Early', 'Gas gangrene from perineal Clostridia in high above-knee amputation', 'Emergency.'],
        ['Early', 'Infection, myonecrosis, neuralgia', 'Common in diabetics and vascular disease.'],
        ['Late', 'Eczema, skin infection, ulcer', 'Rest from the prosthesis; ulcer from poor circulation needs higher amputation.'],
        ['Late', 'Too much muscle at the end (unstable cushion)', 'Excise the excess soft tissue.'],
        ['Late', 'Cold blue stump (poor blood supply), especially below knee', 'Often needs re-amputation.'],
        ['Late', 'Joint contracture: hip flexion and abduction above knee, knee flexion below knee', 'Prevent with exercises. Subtrochanteric osteotomy if fixed.'],
        ['Late', 'Bone spur, osteoporosis and fracture of the stump', 'Fix a fracture internally. Excise a painful spur.'],
        ['Late', 'Neuroma, phantom pain, depression', 'See pain table. Counsel.']
      ], `${A} ${E}`),
      fig('am-compression', 'The compression bandage (figure-of-eight) is applied from the distal end upwards.', EO_FIG(112, '3', '1795')),
      link('/topic/rehab-amputation-level-guide', 'Amputation: level, flaps and stump closure', 'The operation and how to choose the level'),
      link('/topic/rehab-orders-guide', 'Rehab orders', 'How to write weight-bearing'),
      link('/topic/rehab-aids-choose-guide', 'Choosing a walking aid or wheelchair', 'Aids for the amputee'),
      link('/topic/rehab-bedridden-guide', 'Caring for a bedridden patient', 'Skin and pressure care')
    ] },
    { id: 'tell', title: 'What to tell the patient', blocks: [
      facts(
        ['Wear a stump sock or bandage all the time unless told to remove it. It shapes the stump for the socket.', `${A} Compression stump socks.`],
        ['Look at the skin every day. Report redness, a sore, a lump or swelling.', `${A} Late complications of skin.`],
        ['Feeling the lost limb is normal. If it hurts a lot, tell us. We have ways to help.', `${A} ${E} Phantom.`],
        ['Do your exercises every day. Keep the hip and knee straight when resting.', `${A} Joint contracture should be prevented by exercises.`],
        ['Come back if the socket becomes loose or tight. The stump size changes in the first months.', `${E} Socket needs refurbishment as oedema falls.`]
      )
    ] }
  ]
});

export const REHAB_AMPUTATION_PACKS: Pack[] = [rehabAmputationLevel, rehabAmputationCare];
