import { MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, sequence, table, warn } from './kit';

const S = (fig: string, page: string) => MCRAE_FIG(3, 'Limb-threatening injuries', fig, page);
const T = (what: string, page: string) => `Courtesy: White TO, Mackenzie SP. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier, 2024), chapter 3 (Limb-threatening injuries), ${what}, p. ${page}.`;

export const traumaSoftTissue = pack({
  id: 'trauma-soft-tissue-guide', title: 'Soft Tissue Injury: Blisters, Degloving, Crush, Cover', place: 'traumaSoftTissue', updated: '2026-12-24',
  summary: 'Closed soft tissue injury around a fracture: contusion, swelling, tenting, fracture blisters, degloving and Morel-Lavallee lesion; crush injury, rhabdomyolysis and crush syndrome; wound debridement and the reconstructive ladder',
  aliases: ['fracture blister', 'haemorrhagic blister', 'skin tenting', 'degloving', 'Morel-Lavallee', 'crush syndrome', 'rhabdomyolysis', 'reperfusion syndrome', 'myoglobin', 'soft tissue cover', 'reconstructive ladder', 'skin graft', 'flap', 'wrinkle sign', 'RICE', 'when to operate swollen limb'],
  badges: ['Rockwood ch. 19', 'McRae ch. 3'],
  basis: 'McRae 4e ch. 3 (Limb-threatening injuries): closed soft tissue injuries, crush injuries, open fracture wound care and reconstruction. Cross-checked against Rockwood and Green 10e ch. 19 (see the Rockwood section)',
  tagline: 'A fracture is a soft tissue injury with a broken bone inside. Respect the skin: reduce tenting at once, leave blisters alone, operate when the wrinkles return.',
  stats: [
    ['10 to 14 days', 'A fracture blister settles on its own if left undisturbed', 'info', 'McRae ch. 3, blisters.'],
    ['48 hours', 'Return to theatre after a wound debridement to look again', 'warn', 'McRae ch. 3, repeated inspection and debridement.'],
    ['6 days', 'Latest practical time for flap or graft cover of an open wound (aim sooner)', 'op', 'McRae ch. 3, soft tissue reconstruction.'],
    ['4 Cs', 'Muscle viability: colour, contractility, consistency, capacity to bleed', 'info', 'McRae ch. 3, fasciotomy.']
  ],
  look: [
    ['Skin pulled tight over a bone end, white or dusky: tenting. It becomes an open fracture if left.', 'McRae ch. 3, tenting.'],
    ['Clear or blood-filled blisters, tight shiny swollen skin with no wrinkles, a cool numb skin patch over the hip.', 'McRae ch. 3, blisters, swelling, degloving.'],
    'Crush or long lie: tense swollen muscles, dark cola-coloured urine'
  ],
  act: [
    ['Reduce and splint to take tension off the skin. Rest, ice, compression and elevation. Leave blisters intact.', 'McRae ch. 3, tenting and swelling.'],
    ['Do not cut through degloved or haemorrhagic-blister skin; wait, or plan the incision elsewhere.', 'McRae ch. 3, blisters and degloving.'],
    ['Crush or long lie: two wide cannulae, high-volume crystalloid, catheter, check creatine kinase, potassium and urine; critical care.', 'McRae ch. 3, crush injuries.']
  ],
  flags: [
    ['Cola urine, raised creatine kinase, dipstick positive for blood but no red cells on microscopy means myoglobin: crush syndrome.', 'McRae ch. 3, crush injuries.'],
    ['A cool, numb area of skin over the hip with an acetabular fracture suggests a Morel-Lavallee degloving.', 'McRae ch. 3, degloving.']
  ],
  numbers: ['Blister: 10 to 14 days', 'Debride again at 48 hours', 'Cover within 6 days'],
  key: [
    ['Surgery is safest when the swelling has gone down and the skin wrinkles again.', 'McRae ch. 3, swelling.'],
    ['Skin tenting is an indication for urgent reduction or surgery.', 'McRae ch. 3, tenting.'],
    ['Skin graft needs healthy muscle or fat under it: never bare bone, bare tendon or metalwork.', 'McRae ch. 3, soft tissue reconstruction.']
  ],
  glance: [
    cards('Closed soft tissue injury', ['Blister', 'Clear or blood-filled; the dermis is intact', 'Leave alone, 10 to 14 days', 'info'], ['Tenting', 'Skin stretched over bone end', 'Reduce now; may need urgent surgery', 'warn'], ['Degloving', 'Skin sheared off the deep fascia', 'Do not incise; excise dead skin and fat', 'warn']),
    sequence('Soft tissue plan', 'Reduce and splint', 'RICE and watch the skin', 'Wrinkle sign returns', 'Operate', 'Cover'),
    dodont(['Reduce tented skin at once', 'Wait for wrinkles before an open operation', 'Look again at 48 hours after debridement'], ['Deroof blisters', 'Cut through haemorrhagic blisters or degloved skin', 'Put a graft on bare bone or metalwork'])
  ],
  mistakes: [
    ['Leaving tented skin overnight', 'The pressure spot dies and a closed fracture becomes open.', 'Reduce the fracture or dislocation when you see it (McRae ch. 3, tenting).'],
    ['Cutting through blood-filled blisters or swollen skin', 'Skin heals slowly and the wound infects.', 'Wait for the swelling to settle or use another incision (McRae ch. 3, blisters).'],
    ['Missing crush syndrome in a closed limb', 'Myoglobin and potassium from dead muscle stop the kidneys.', 'Fluids early, catheter, creatine kinase and critical care (McRae ch. 3, crush injuries).']
  ],
  from: 'McRae 4e ch. 3.',
  refs: ['rg10-ch19', 'mcrae4-c3'],
  verify: ['ATLS is not among our sources.', 'McRae gives no time limit for starting fluids in crush injury and no target urine volume; none is stated here.', 'Rockwood and Green 10e ch. 19 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'closed', title: 'Closed injury: what the skin tells you', refs: ['mcrae4-c3'], blocks: [
      facts(
        ['A fracture bleeds. Blood tracks to the skin as a bruise, which can take hours to show and can become extensive over a few days. A bruise on the sole points to a calcaneal fracture.', 'McRae ch. 3, contusion.'],
        ['A deep haematoma gives swelling and tenderness. A superficial one, especially over the shin, can threaten the skin.', 'McRae ch. 3, haematoma.'],
        ['Swollen, bruised skin has poor blood flow and heals badly. An incision through it is more likely to break down.', 'McRae ch. 3, swelling.'],
        ['Direct blows and high-energy injuries damage soft tissue more than twisting injuries. Pilon fractures have a very vulnerable skin envelope.', 'McRae ch. 3, closed soft tissue injuries.']
      ),
      table('Skin findings and what to do', ['Finding', 'What it means', 'Action'], [
        ['Clear blister', 'Shear between epidermis and dermis, filled with serum; dermis intact', 'Leave intact; settles in 10 to 14 days'],
        ['Haemorrhagic blister', 'Capillaries of the dermis breached; dermis still intact', 'Leave intact; an incision through it epithelialises slowly and infects more'],
        ['Deroofed blister', 'Fluid was sterile, but the raw base is quickly colonised', 'Avoid deroofing'],
        ['Tenting', 'Skin taut over a bone end, local circulation impaired', 'Reduce at once; urgent surgery if it persists'],
        ['Degloving', 'Skin sheared from the deep fascia; its blood supply comes from the fascia', 'Do not incise through it; excise non-bleeding skin and fat']
      ], T('text on closed soft tissue injuries', '41')),
      link('/topic/trauma-open-fracture-guide', 'Open fracture'),
      link('/topic/trauma-compartment-guide', 'Compartment syndrome')
    ] },
    { id: 'degloving', title: 'Degloving and Morel-Lavallee', refs: ['mcrae4-c3'], blocks: [
      facts(
        ['Typical cause: a wheel or roller crushes and twists the limb, leaving a plane of cleavage between fat and deep fascia.', 'McRae ch. 3, degloving.'],
        ['Skin loses its blood supply because it normally gets it from the deep fascia. Dehiscence and infection rates after incision through it are very high.', 'McRae ch. 3, degloving.'],
        ['Morel-Lavallee lesion: a large degloved area over the hip with an acetabular fracture. The skin is cool and insensate. Needs a high index of suspicion.', 'McRae ch. 3, degloving.'],
        ['If the skin is devascularised: explore, excise all non-bleeding skin and fat. A large excised sheet can sometimes be defatted, stored and used as a full-thickness skin graft.', 'McRae ch. 3, degloving.']
      ),
      link('/topic/trauma-acetabulum-guide', 'Acetabular fracture')
    ] },
    { id: 'crush', title: 'Crush injury and crush syndrome', refs: ['mcrae4-c3'], blocks: [
      facts(
        ['Causes: building collapse, being run over, or a long lie after a drug overdose. A closed crush can still destroy skin, muscle and kidneys.', 'McRae ch. 3, crush injuries.'],
        ['Rhabdomyolysis: damaged ischaemic muscle releases myoglobin and potassium.', 'McRae ch. 3, crush injuries.'],
        ['Crush syndrome: kidney failure from myoglobin blocking the tubules and from fluid lost into the injured muscle.', 'McRae ch. 3, crush injuries.'],
        ['Reperfusion syndrome: when the circulation returns after a long ischaemic period, a rush of muscle breakdown products can cause heart rhythm problems and kidney failure.', 'McRae ch. 3, crush injuries.'],
        ['Compartment syndrome can follow from muscle swelling.', 'McRae ch. 3, crush injuries.']
      ),
      table('Crush: tests and treatment', ['Step', 'What McRae says'], [
        ['History', 'How long was the patient trapped or lying? Look for shock, tense swollen muscles, cola-coloured urine'],
        ['Blood', 'Creatine kinase grossly raised; acidosis, low bicarbonate, low pH'],
        ['Urine', 'Dipstick positive for blood, but no red cells on microscopy: myoglobin'],
        ['Fluid', 'Two wide-bore cannulae and a high-volume crystalloid diuresis; catheter and monitor urine output'],
        ['Where', 'Critical care for monitoring and possible kidney replacement therapy (dialysis)'],
        ['Surgery', 'Urgent fasciotomy and exploration to reverse ischaemia and remove non-viable muscle; consider early amputation for a severely damaged non-viable limb, especially if a tourniquet has been on for several hours']
      ], T('text on crush injuries and orthopaedic management', '49 to 50')),
      link('/topic/trauma-limb-threat-guide', 'Limb threat and mangled limb'),
      link('/topic/trauma-shock-resuscitation-guide', 'Shock and resuscitation')
    ] },
    { id: 'wound', title: 'Wound care and the 48 hour look', refs: ['mcrae4-c3'], blocks: [
      quickFig('tr-st-debride', 'Wound debridement: excise all dead tissue within the zone of debridement.', S('3.2', '44')),
      quickFig('tr-st-vac', 'Vacuum dressing sealed over the wound.', S('3.3', '44')),
      facts(
        ['If there is any doubt about the tissue, leave the wound open and dress it with a bead pouch (gentamicin cement beads under an impermeable dressing) or a vacuum dressing.', 'McRae ch. 3, repeated inspection and debridement.'],
        ['Go back to theatre after 48 hours to look again and debride. Several rounds may be needed before doubtful tissue declares itself.', 'McRae ch. 3, repeated inspection and debridement.'],
        ['Muscle is viable when it is pink (colour), twitches (contractility), is firm (consistency) and bleeds (capacity). Dead muscle can be scooped out with a curette. Test the centre of the belly with a large artery clip.', 'McRae ch. 3, fasciotomy and muscle viability.'],
        ['Skin edges must come together without tension. Interrupted sutures are preferred and drains give no benefit.', 'McRae ch. 3, wound closure.']
      ),
      link('/topic/trauma-open-fracture-guide', 'Open fracture')
    ] },
    { id: 'choose', title: 'Which one, and when: cover the wound', refs: ['mcrae4-c3'], blocks: [
      quickFig('tr-st-ladder', 'Soft tissue reconstructive ladder: simplest option at the bottom.', S('3.4', '44')),
      ifthen('Which cover?', [
        ['Bone, tendon and metalwork lie under a healthy fascial envelope and the skin defect is small', 'Secondary intention: leave to granulate; a vacuum dressing may help', 'McRae ch. 3, Fig. 3.4.'],
        ['Two healthy, viable skin edges meet without tension', 'Primary or delayed primary closure', 'McRae ch. 3, Fig. 3.4.'],
        ['The wound bed is healthy muscle or fat', 'Skin graft (split thickness, often from the thigh); never onto bare bone, tendon or metalwork', 'McRae ch. 3, Fig. 3.4.'],
        ['Bone, tendon or metalwork must be covered', 'Local flap (skin, fat, fascia or muscle; random or axial pattern); a graft may cover the flap or donor site', 'McRae ch. 3, Fig. 3.5.'],
        ['The defect is too big for a local flap', 'Regional flap, e.g. latissimus dorsi or rectus abdominis, or a free flap (the top of the ladder)', 'McRae ch. 3, Fig. 3.4.']
      ]),
      facts(
        ['Do the soft tissue reconstruction as soon as practicable and within 6 days.', 'McRae ch. 3, soft tissue reconstruction.'],
        ['Gaps: McRae does not say which muscle flap to use at each level of the leg, or how to choose between a free flap and a local flap. That belongs to the plastic surgeon; Rockwood ch. 19 was read for the numbers in the Rockwood section only.', 'Stated in verify.']
      ),
      link('/topic/trauma-tibial-shaft-guide', 'Tibial shaft'),
      link('/topic/trauma-pilon-fracture-guide', 'Pilon fracture')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch19'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Timing of cover', 'Godina suggested a much lower flap failure rate within 72 hours; failure rises steeply after 7 days (delay beyond 7 days raises deep infection in a trauma-centre series). Orthoplastic care with no delay between bone and soft tissue reconstruction gave better flap survival', 'Cover within 6 days (McRae). Both aim for early cover; Rockwood gives 72 hours as the best window and 7 days as the limit'],
        ['Second look', 'Second look at 24 to 48 hours if skin damage is hard to judge; within 72 hours when muscle is stripped over several planes (ch. 16)', 'Debride again at 48 hours (McRae). Similar'],
        ['Degloving', 'Extend wounds until healthy tissue is reached proximally and distally', 'Degloving covered. Same'],
        ['Graft care', 'Splint the graft in the first 3 to 7 days after surgery to reduce shear', 'Not stated'],
        ['Free flap monitoring', 'Most flap salvage occurs in the first 24 to 48 hours; correctable vascular problems are very rare after 7 days', 'Not covered']
      ], RG10_CH(19, 'Soft Tissue Coverage for Injuries and Fractures', 'Umraz Khan, Michael B. Kelly, Eva O’Grady, and Khalid Al-Hourani')),
      warn('Not compared: Blister management (10 to 14 days) and the crush-injury fluid steps are in McRae only; Rockwood ch. 19 text read gave no blister timing.')
    ] }
  ]
});

export const traumaNerveInjury = pack({
  id: 'trauma-nerve-injury-guide', title: 'Nerve Injury: Seddon Grades, Exam, When to Operate', place: 'traumaNerve', updated: '2026-12-24',
  summary: 'Nerve injury in trauma: anatomy, Seddon classification (neurapraxia, axonotmesis, neurotmesis), history and examination, nerve root and peripheral nerve tests, MRC power grades, brachial plexus, and the timing of surgery',
  aliases: ['nerve injury', 'nerve palsy', 'neurapraxia', 'axonotmesis', 'neurotmesis', 'Seddon', 'Tinel sign', 'Wallerian degeneration', 'radial nerve palsy', 'brachial plexus', 'dermatome', 'myotome', 'MRC grade', 'nerve root level', 'peroneal nerve', 'Saturday night palsy', 'nerve exploration'],
  badges: ['Rockwood ch. 20', 'McRae ch. 3'],
  basis: 'McRae 4e ch. 3 (Limb-threatening injuries): nerve injury, tables 3.2 to 3.4, figures 3.9 to 3.22. Cross-checked against Rockwood and Green 10e ch. 20 (see the Rockwood section)',
  tagline: 'Document the nerves before and after every reduction. Most nerves in continuity recover; a nerve cut by a sharp blade needs early repair.',
  stats: [
    ['1 mm a day', 'Speed of axon regrowth after axonotmesis', 'info', 'McRae ch. 3, axonotmesis.'],
    ['3 to 6 months', 'Observe a radial palsy after a humeral shaft fracture before exploring', 'op', 'McRae ch. 3, orthopaedic management.'],
    ['5 grades', 'MRC power scale, 0 to 5', 'info', 'McRae ch. 3, Table 3.4.'],
    ['3 types', 'Seddon: neurapraxia, axonotmesis, neurotmesis', 'info', 'McRae ch. 3, Fig. 3.12.']
  ],
  look: [
    ['Ask which nerve distribution is numb, weak or tingling, and whether it is improving or getting worse.', 'McRae ch. 3, history.'],
    ['Test sensation at the one area unique to each nerve, and power in one muscle unique to each nerve.', 'McRae ch. 3, peripheral nerve assessment.'],
    'Unconscious patient: was every limb seen to move after the injury?'
  ],
  act: [
    ['Reduce a displaced fracture or dislocation closed and splint. Record the nerve exam before and after.', 'McRae ch. 3, Emergency Department management and key point.'],
    ['If symptoms start or worsen after reduction, ask for urgent senior review: the nerve may be trapped or injured by the manipulation.', 'McRae ch. 3, key point.'],
    ['Admit after successful reduction and check colour, sensation and movement hourly.', 'McRae ch. 3, fracture displacement or joint dislocation.']
  ],
  flags: [
    ['Nerve palsy with a failed closed reduction, with a compartment syndrome, with carpal tunnel syndrome after a wrist fracture, or after a penetrating wound all need senior review and often surgery.', 'McRae ch. 3, indications for urgent senior review.'],
    ['Worsening symptoms mean worsening injury; improving ones will probably keep improving.', 'McRae ch. 3, history.']
  ],
  numbers: ['Axon growth 1 mm a day', 'Radial palsy: wait 3 to 6 months', 'Sharp cut: early repair'],
  key: [
    ['Neurapraxia: the axon is intact and the ion pump is off, so the nerve recovers once the cause is removed.', 'McRae ch. 3, neurapraxia.'],
    ['Axonotmesis: the axon dies beyond the injury but the sheath stays. Regrowth at 1 mm a day; Tinel sign shows progress.', 'McRae ch. 3, axonotmesis.'],
    ['Neurotmesis: the nerve is divided. Only surgery restores function and recovery is usually incomplete.', 'McRae ch. 3, neurotmesis.']
  ],
  glance: [
    cards('Seddon classification', ['Neurapraxia', 'Axon intact, conduction block', 'Full recovery once pressure is removed', 'info'], ['Axonotmesis', 'Axon dead, sheath intact', 'Regrowth 1 mm a day; often incomplete', 'warn'], ['Neurotmesis', 'Nerve divided', 'Needs surgical repair', 'warn']),
    sequence('Nerve injury plan', 'Examine and record', 'Reduce and splint', 'Re-examine', 'Urgent, early or delayed surgery', 'Follow Tinel sign'),
    dodont(['Record the exam before and after reduction', 'Use the unique test areas', 'Watch a radial palsy for 3 to 6 months'], ['Say neuropraxia (the word is neurapraxia)', 'Explore a radial palsy with a closed humeral fracture in the first days', 'Ignore new symptoms after reduction'])
  ],
  mistakes: [
    ['Not recording the nerve exam before manipulation', 'A new deficit afterwards cannot be told from the original one.', 'Document before and after any attempted reduction (McRae ch. 3, key point).'],
    ['Exploring every radial nerve palsy early', 'Most with a humeral shaft fracture are in continuity and recover.', 'Observe for 3 to 6 months (McRae ch. 3, orthopaedic management).'],
    ['Testing the whole nerve territory', 'Overlap between nerves makes it misleading.', 'Use the single unique sensory area and one unique muscle (McRae ch. 3, Tables 3.2 and 3.3).']
  ],
  from: 'McRae 4e ch. 3.',
  refs: ['rg10-ch20', 'mcrae4-c3'],
  verify: ['ATLS is not among our sources.', 'McRae gives no numbers for when to repair a nerve beyond urgent, early planned and delayed; no month limit is stated for delayed repair.', 'Rockwood and Green 10e ch. 20 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'seddon', title: 'Anatomy and Seddon grades', refs: ['mcrae4-c3'], blocks: [
      quickFig('tr-nv-seddon', 'Seddon classification: neurapraxia, axonotmesis, neurotmesis.', S('3.12', '52')),
      quickFig('tr-nv-nerve', 'Peripheral nerve: epineurium, fascicle, perineurium, endoneurium, myelinated axon.', S('3.10', '51')),
      quickFig('tr-nv-fibre', 'Nerve fibre: cell body, axon with Schwann cell, nodes of Ranvier and target muscle.', S('3.9', '50')),
      quickFig('tr-nv-tenting', 'Nerve tenting over a fracture end or dislocation: reduce to release it.', S('3.11', '51')),
      facts(
        ['Nerves are tented, stretched or trapped by displaced bone. Contusion and pressure inhibit nerve function.', 'McRae ch. 3, anatomy.'],
        ['Neurapraxia (spelled neur-a-praxia, "nerve not working"): ischaemia or pressure stops the ion pump. Structure is intact. Example: Saturday night palsy of the plexus or radial nerve.', 'McRae ch. 3, neurapraxia.'],
        ['Axonotmesis: the axon beyond the injury dies (Wallerian degeneration) but the myelin sheath stays as a pipe. Recovery is often incomplete because scar blocks some axons.', 'McRae ch. 3, axonotmesis.'],
        ['Neurotmesis: complete division, usually from a penetrating wound. Axons may take the wrong pipe or be blocked by scar. An epineural repair gives the same result as fascicular repair.', 'McRae ch. 3, neurotmesis.']
      )
    ] },
    { id: 'exam', title: 'History and examination', refs: ['mcrae4-c3'], blocks: [
      quickFig('tr-nv-plexus', 'Brachial plexus: roots, trunks, divisions, cords and terminal nerves.', S('3.13', '53')),
      facts(
        ['Needs the patient’s cooperation. If sedated, find out whether all four limbs were seen to move after the injury.', 'McRae ch. 3, Emergency Department management.'],
        ['Ask about a penetrating injury, the type of symptom (pins and needles, numbness, altered sensation), its distribution, weakness, and how it is progressing.', 'McRae ch. 3, history.'],
        ['Root injury: look for a dermatomal and myotomal pattern. Peripheral nerve injury: look in the distribution of the nerves. Suspected plexus injury needs a specialist exam.', 'McRae ch. 3, examination.'],
        ['Perineum: S3 and S4 supply the perianal skin; S2, 3 and 4 keep the anus closed. In back or leg symptoms do a rectal exam with a chaperone and note anal tone.', 'McRae ch. 3, nerve root levels: perineum.']
      ),
      table('Upper limb roots (myotomes)', ['Movement', 'Root'], [
        ['Elbow flexion', 'C5'], ['Wrist extension', 'C6'], ['Elbow extension', 'C7'], ['Finger flexion', 'C8'], ['Finger abduction', 'T1']
      ], T('figure 3.14 (myotome table)', '53')),
      quickFig('tr-nv-uroot', 'Upper limb nerve root dermatomes and reflexes.', S('3.14', '53')),
      table('Lower limb roots (myotomes)', ['Movement', 'Root'], [
        ['Hip flexion', 'L2'], ['Knee extension', 'L3'], ['Ankle dorsiflexion', 'L4'], ['Hallux extension', 'L5'], ['Hallux flexion', 'S1'], ['Ankle plantar flexion', 'S1'], ['Knee flexion', 'L5']
      ], T('figure 3.15 (myotome table)', '54')),
      quickFig('tr-nv-lroot', 'Lower limb dermatomes and reflexes: quadriceps L3, 4; gastrocnemius S1, 2.', S('3.15', '54')),
      quickFig('tr-nv-perineum', 'Perianal dermatomes and anal tone (S2, 3, 4).', S('3.16', '55'))
    ] },
    { id: 'peripheral', title: 'Peripheral nerves: unique tests', refs: ['mcrae4-c3'], blocks: [
      table('Upper limb peripheral nerves', ['Nerve', 'Unique sensory area', 'Motor test'], [
        ['Musculocutaneous', 'Lateral aspect of forearm', 'Elbow flexion'],
        ['Axillary', 'Regimental badge area', 'Shoulder abduction'],
        ['Median', 'Pad of index finger', 'Thumb abduction'],
        ['Ulnar', 'Pad of little finger', 'Finger abduction'],
        ['Radial', 'Dorsal aspect of first web space', 'Wrist extension']
      ], T('Table 3.2', '55')),
      table('Lower limb peripheral nerves', ['Nerve', 'Unique sensory area', 'Motor test'], [
        ['Femoral', 'Anterior thigh', 'Knee extension'],
        ['Tibial', 'Plantar aspect of foot', 'Ankle plantar flexion'],
        ['Superficial peroneal', 'Dorsum of foot', 'Ankle eversion'],
        ['Deep peroneal', 'First web space of foot', 'Ankle dorsiflexion']
      ], T('Table 3.3', '55')),
      quickFig('tr-nv-median', 'Median nerve: sensory pad of index finger; motor abductor pollicis brevis.', S('3.17', '56')),
      quickFig('tr-nv-ulnar', 'Ulnar nerve: sensory pad of little finger; motor first dorsal interosseous.', S('3.18', '56')),
      quickFig('tr-nv-radial', 'Radial nerve: sensory first dorsal web space; motor wrist extension.', S('3.19', '56')),
      quickFig('tr-nv-tibial', 'Tibial nerve: sensory sole of foot; motor ankle plantar flexion.', S('3.20', '57')),
      quickFig('tr-nv-sperone', 'Superficial peroneal nerve: sensory dorsum of foot; motor foot eversion.', S('3.21', '57')),
      quickFig('tr-nv-dperone', 'Deep peroneal nerve: sensory first web space; motor ankle dorsiflexion.', S('3.22', '58')),
      table('MRC power grades', ['Grade', 'Muscle activity'], [
        ['0', 'No contraction'], ['1', 'Flicker or trace of contraction'], ['2', 'Active movement with gravity eliminated'], ['3', 'Active movement against gravity'], ['4', 'Active movement against gravity and resistance'], ['5', 'Normal power']
      ], T('Table 3.4', '57'))
    ] },
    { id: 'choose', title: 'Which one, and when: act on the nerve', refs: ['mcrae4-c3'], blocks: [
      ifthen('When to operate?', [
        ['A remediable cause: persistent fracture displacement, joint dislocation, compartment syndrome, or a nerve possibly trapped after reduction', 'Urgent surgery to relieve the pressure', 'McRae ch. 3, urgent surgery.'],
        ['Neurotmesis (discontinuity) of a major nerve or plexus is likely, especially a sharp division (knife, glass)', 'Early planned surgery with specialist expertise and an operating microscope; results are poorer after traumatic avulsion', 'McRae ch. 3, early planned surgery.'],
        ['The nerve is probably in continuity, e.g. radial palsy with a humeral shaft fracture', 'No early surgery; observe for 3 to 6 months (high rate of spontaneous recovery)', 'McRae ch. 3, early planned surgery.'],
        ['Persisting deficit in continuity after observation', 'Delayed surgery: debridement, release, cable graft, nerve transfer or tendon transfer', 'McRae ch. 3, delayed surgery.'],
        ['Penetrating wound with a nerve deficit', 'Suggests transection: explore', 'McRae ch. 3, indications for urgent senior review.']
      ]),
      facts(
        ['Closed reduction first, under procedural sedation, splint and elevate. If it fails, urgent open reduction in theatre, where the nerve should also be explored.', 'McRae ch. 3, fracture displacement or joint dislocation.'],
        ['Specific entrapment syndromes: acute carpal tunnel syndrome after a wrist fracture or carpal dislocation, which needs urgent decompression.', 'McRae ch. 3, indications for urgent senior review.'],
        ['Gaps: McRae gives no month limit for delayed repair, no repair-timing rule for the plexus, and no nerve-conduction timing. Rockwood ch. 20 was read for the numbers in the Rockwood section only.', 'Stated in verify.']
      ),
      link('/topic/trauma-humeral-shaft-guide', 'Humeral shaft fracture'),
      link('/topic/trauma-carpal-tunnel-guide', 'Acute carpal tunnel'),
      link('/topic/trauma-compartment-guide', 'Compartment syndrome')
    ] },
    { id: 'vessel', title: 'Vessel injury beside the nerve', refs: ['mcrae4-c3'], blocks: [
      quickFig('tr-nv-vasc', 'Causes of vascular injury: kinking, spasm, puncture, intimal dissection.', S('3.23', '58')),
      facts(
        ['A critically ischaemic limb is a surgical emergency. Causes: kinking of the vessel (reduce and splint at once), spasm, puncture by bone or a penetrating injury, intimal dissection with late occlusion, and compartment syndrome.', 'McRae ch. 3, vascular injury.'],
        ['Reassess after reduction. A missed vascular injury is a late sign of compartment syndrome and suggests irreparable muscle damage.', 'McRae ch. 3, vascular injury.']
      ),
      link('/topic/trauma-limb-threat-guide', 'Cold limb and mangled limb')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch20'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Axon regrowth rate', '1 to 2 mm per day', '1 mm a day (McRae). Rockwood gives a range'],
        ['Neurapraxia', 'Conduction block without axonal degeneration; recovers if the cause (compression, stretch) is removed. Sunderland grade 1', 'Seddon grades with neurapraxia first. Same'],
        ['Axonotmesis', 'Axon degenerates but the connective tissue layers stay intact; the regrowth follows the old path and recovery is good', 'Same'],
        ['When to explore', 'High-energy injuries more often disrupt the nerve, consider early exploration within 2 weeks; if operating for another reason, explore the nerve at the same time. After lower-energy injury watch first; if no clinical improvement by 2 to 3 months, consider exploration', 'Observe a radial palsy for 3 to 6 months. Rockwood gives 2 to 3 months as the point to think again, for low-energy nerve injuries in general'],
        ['Grading', 'MRC scale for motor and a separate sensory scale; Sunderland grades 1 to 3 may recover, 4 and 5 need repair', 'MRC 0 to 5. Same'],
        ['Humeral shaft radial nerve', 'Radial nerve injury with a humeral shaft fracture is the standard example of a good recovery after neurapraxia', 'Radial palsy wait. Rockwood chapter on the humeral shaft (ch. 37) is the place for the detailed rule']
      ], RG10_CH(20, 'Principles of Nerve Injuries and Their Management', 'Tim E. J. Hems')),
      warn('Not compared: Nerve-conduction study timing and the plexus repair timing were not compared in detail.')
    ] }
  ]
});
