import { CAMPBELL_HIP_FIG as CAMPBELL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, rec, remember, sequence, table, warn } from './kit';

export const thrSpecial = pack({
  id: 'thr-special-hips-guide', title: 'Special Hips: When THR Is Not Routine', place: 'hipSurgery', updated: '2026-12-23',
  summary: 'Dysplasia, protrusio, neck of femur fracture, failed fixation, old acetabular fracture, fused hip, AVN, sickle cell and tuberculosis: what is different and what to have ready',
  aliases: ['22 mm head small cup', 'small acetabulum THR', 'sickle cell hip replacement', 'DDH THR', 'dysplasia', 'Crowe', 'high hip centre', 'subtrochanteric shortening osteotomy', 'protrusio', 'protrusio acetabuli', 'neck of femur fracture THR', 'hemiarthroplasty or THR', 'failed DHS', 'failed PFN', 'conversion THR', 'post-traumatic arthritis', 'acetabular fracture THR', 'hip fusion conversion', 'arthrodesis', 'ankylosis', 'sickle cell THR', 'tuberculosis hip THR', 'Paget', 'difficult primary hip', 'rheumatoid hip'],
  badges: ['Campbell', 'AAOS 2021'],
  basis: 'Campbell ch. 3, pp. 230–252 · AAOS hip fracture guideline 2021',
  tagline: 'Every special hip has one trap. Know the trap, order the kit, and tell the patient before.',
  stats: [
    ['3–4 cm', 'Longest lengthening to plan in a high dislocation', 'danger', 'The sciatic nerve never had its normal length in these patients. More stretch can paralyse the foot.'],
    ['43% vs 6%', 'Failure in displaced neck fracture: screws against arthroplasty', 'warn', 'Rogmark, 450 older patients, quoted in Campbell.'],
    ['1–2 mm', 'Cup larger than the reamer in protrusio', 'info', 'The rim holds the cup, not the floor.'],
    ['42% vs 12%', 'Complications after a failed nail against a failed plate', 'warn', 'Pui, 60 patients. The nail leaves hard bone inside and a hole in the abductors.']
  ],
  look: ['Where is the true socket?', 'How wide is the canal, and is it straight?', 'Is there old metal, an old scar or an old infection?'],
  act: [
    ['Order small cups, small heads, narrow stems and cables before the day.', 'A dysplastic hip may need a cup of 40 mm or less. It is not in the normal set.'],
    ['Old metal in the hip: rule out infection first.', 'ESR and CRP, and aspiration if they are high. Same as before a revision.'],
    ['Dislocate the hip first, then take the metal out.', 'Empty screw holes make the femur weak, and turning the leg can break it.']
  ],
  flags: [
    ['Protrusio: do not twist to dislocate.', 'The head is locked inside. Cut the neck where it is and take the head out in pieces.'],
    ['Lengthening of several centimetres: watch the nerve.', 'Think of a shortening osteotomy.']
  ],
  numbers: ['Cup outside the true socket: loosening 2 to 3 times more often.', 'Old acetabular fracture: cup survival 76% at 10 years in a meta-analysis.'],
  key: [
    ['Go back to the true socket.', 'The best bone is there, and the abductors work better.'],
    ['Dysplasia: the femur is the harder half.', 'Narrow canal, too much anteversion, trochanter at the back.'],
    ['Neck fracture: THR for the active, clear-minded walker.', 'The frail patient does better with a shorter operation.'],
    ['After failed fixation, plan for two problems: holes and hard bone.', 'Go two canal widths past the last hole.']
  ],
  glance: [
    cards('One trap each', ['ArrowUp', 'Dysplasia', 'Small socket, short nerve', 'danger'], ['ArrowLeftRight', 'Protrusio', 'Thin floor, locked head', 'warn'], ['Zap', 'Neck fracture', 'Dislocation', 'warn'], ['Bolt', 'Old metal', 'Holes and infection', 'danger'], ['Lock', 'Fused hip', 'Weak abductors', 'warn'], ['Droplet', 'Sickle cell', 'Blocked canal, bleeding', 'danger']),
    sequence('Before any special hip', 'CT if bone is missing', 'Infection tests', 'Order the kit', 'Plan leg length', 'Talk about risk'),
    dodont(['True socket', 'Cables on the table', 'Fluoroscopy in the room'], ['High and lateral cup', 'Ream the thin floor', 'Remove metal before dislocation'])
  ],
  mistakes: [
    ['Cup left in the false socket', 'Short leg, weak abductors, early loosening.', 'Find the transverse ligament. The true socket is behind it.'],
    ['Reaming the floor in protrusio', 'The cup goes into the pelvis.', 'Ream only the rim. Put graft on the floor.'],
    ['Standard stem past an old plate', 'It ends at the last screw hole and the femur breaks there.', 'Longer stem: two shaft widths past the hole.']
  ],
  from: 'Campbell ch. 3, pp. 230–252.',
  refs: ['campbell-2021-ch3', 'aaos-hip-2021', 'shapira-2021', 'pao-tha-2025'],
  verify: [
    'Percentages are from single studies quoted in Campbell. They show the size of the risk, not your result.',
    'THR or hemiarthroplasty: AAOS 2021 supports THR in selected patients, with more complications. Later trials were not opened for this page.',
    'Tuberculosis: 2 weeks of drugs before surgery comes from a review of 226 patients (Tiwari) quoted in Campbell. The page on old infection and TB compares all sources.',
    'Medicine for sickle cell disease and Paget disease must be planned with the physician. No doses are given here.'
  ],
  parts: [
    { id: 'ddh', title: 'Dysplasia', blocks: [
      p('The head grew up in the wrong place. So the socket is shallow, the femur is thin and twisted, and muscles and nerve are short. The higher the head, the harder the operation.'),
      quickFig('camp-hip-3-84-ddh-types', 'A, shallow socket. B, head in a false socket just above. C, head high on the ilium, true socket empty.', CAMPBELL('3.84', '236')),
      table('Crowe: how high is the head?', ['Type', 'Head has moved up by', 'Socket', 'Femur'], [
        ['I', 'Under 50% of its height', 'Usual cup, on the floor', 'Usual or small stem'],
        ['II', '50–75%', 'Bone missing above', 'Usually no shortening'],
        ['III', '75–100%', 'Bone missing above', 'Often shortening'],
        ['IV', 'Over 100%', 'Small, but rim is whole', 'Shortening']
      ], 'Campbell ch. 3, pp. 235–239.'),
      how(
        ['Find the true socket', 'Follow the capsule down. A ridge of bone separates false from true.', 'The transverse ligament and some fat are always there.'],
        ['Hook a retractor below the ligament', 'Into the obturator foramen.', 'Then you know you are low enough.'],
        ['Find the depth', 'Clear the floor. If you cannot see it, drill a small hole and measure.', 'The socket is filled with bone and looks shallower than it is.'],
        ['Ream more from the posterior wall', 'The anterior wall is thin.', 'In soft bone run the last reamer in reverse. It presses the bone and does not remove it.'],
        ['Small cup, screws, small head', '40 mm or less may be needed. 22 mm head.', 'So that enough plastic is left.'],
        ['Femur: correct the twist', 'Turn a modular stem inside its sleeve.', 'Following the natural neck gives too much anteversion, and the hip dislocates anteriorly.'])
    ], more: [
      link('/classifications/crowe', 'Crowe classification'),
      link('/classifications/hartofilakidis', 'Hartofilakidis classification')
    ] },
    { id: 'ddh-bone', title: 'Dysplasia: missing bone, high hip', blocks: [
      p('Two problems stay after the true socket is found: the roof is missing, or the femur will not come down.'),
      ifthen('Bone missing above the cup', [
        ['A somewhat higher cup, still deep', 'Accept it, if it sits on good host bone', 'More porous surface meets live bone. A small cup placed superior and medial can impinge and dislocate (Campbell).'],
        ['More of the cup is open', 'Graft from the femoral head, fixed with screws', 'Put it in line with the load.'],
        ['Cup would sit in the false socket', 'No', 'Leg stays short and the cup loosens earlier.']
      ], 'Campbell ch. 3, pp. 236–238.'),
      p('High dislocation: when the cup is low and the femur is high, something must give. Cut a piece out of the femur just below the lesser trochanter. This protects the nerve and corrects the twist in one step.'),
      fig('camp-hip-3-91-subtroch', 'Shortening. A, cut below the lesser trochanter. B, cup in the true socket. C, trial, pull, and remove the overlap. D, turn and join over the stem.', CAMPBELL('3.91', '240'))
    ], more: [
      fig('camp-hip-3-87-ddh-graft', 'Graft from the patient’s own head covers about 30% of the cup. United at 5 years.', CAMPBELL('3.87', '238')),
      fig('camp-hip-3-86-ddh-false', 'What not to do: cup in the false socket. The leg stayed 4 cm short.', CAMPBELL('3.86', '238')),
      table('After an old pelvic osteotomy', ['Expect', 'So'], [
        ['Socket may face posteriorly more than it looks', 'Read the true walls and the ligament. Do not copy the old rim'],
        ['Scar, old screws, more bleeding', 'Longer operation, blood ready, screwdriver ready'],
        ['Dislocation and loosening lead the revisions', 'Check the cup angle twice'],
        ['More bone in the soft tissue afterwards', '13 of 29 hips in one series']
      ], 'Shapira 2021: 783 hips, complications 8.8% after osteotomy and 4.5% without; Czwojdziński 2025 for the last row.'),
      fig('camp-hip-3-92-subtroch-xray', 'Both sides done. 6 cm of femur removed, legs still 3 cm longer.', CAMPBELL('3.92', '241')),
      fig('camp-hip-3-93-troch-imp', 'Little offset: the trochanter hits the pelvis. More offset gave the movement back.', CAMPBELL('3.93', '242'))
    ] },
    { id: 'protrusio', title: 'Protrusio', blocks: [
      p('The head has pushed the floor of the socket into the pelvis. The mouth of the socket is now narrower than the inside, like an hourglass.'),
      fig('camp-hip-3-83-protrusio-cup', 'Ream the rim until it holds. The cup sits on the rim, graft fills the floor, and the centre moves back out.', CAMPBELL('3.83', '235')),
      how(
        ['Find the sciatic nerve early', 'It lies closer than usual.'],
        ['Head locked? Cut the neck first', 'Then remove the head in pieces.', 'Force breaks the wall or the femur.'],
        ['Clean the floor by hand', 'Curette only. No reamer.', 'It may be just a membrane.'],
        ['Ream the rim', 'Start with the largest reamer that fits the mouth. Go only flush with the rim.', 'You turn the hourglass into a cone that holds a cup.'],
        ['Pack bone from the head', 'Turn the last reamer in reverse to press it in.'],
        ['Cup 1 to 2 mm larger', 'Add screws if in doubt.']
      ),
      fig('camp-hip-3-82-protrusio-fix', 'Before and after. A large cup on the rim, graft posterior to it, and a low neck cut so that the leg is not too long.', CAMPBELL('3.82', '234')),
      facts(['The leg becomes longer.', 'The centre moves down, and the neck is no longer in varus. A lower neck cut and a high-offset stem balance this.'])
    ] },
    { id: 'fracture', title: 'Neck of femur fracture', blocks: [
      p('Three choices: fix, half hip, or total hip. In an old person with a displaced fracture, fixing fails too often. The real question is half or total. A person who walks alone, thinks clearly and expects years of use does better with a THR.'),
      rec('AAOS 2021', 'In selected patients with an unstable neck fracture, THR may give better function than hemiarthroplasty, but with more complications.', 'aaos-hip-2021', 'Moderate'),
      facts(
        ['Cemented stem in this group.', 'Bone is weak. Registries and AAOS support cement here because fewer femurs break.'],
        ['Dislocation is the price of the THR.', 'These hips moved normally last week. There is no thick capsule to hold them.']
      ),
      link('/topic/adv-neck-femur-guide', 'Neck of femur fracture: the full page', 'Fix, half hip or THR, with the steps'),
      link('/topic/thr-fixation-guide', 'Cemented or cementless')
    ] },
    { id: 'failed', title: 'Failed fixation and old acetabular fracture', blocks: [
      p('The operation starts with somebody else’s metal. Three questions: is it infected, can I get it out, and is there bone behind it?'),
      quickFig('camp-hip-3-95-nonunion', 'A, the screw has cut out and destroyed the head. B, a stem with a built-up calcar gives the length back and passes the screw holes.', CAMPBELL('3.95', '244')),
      ifthen('What is left?', [
        ['Neck fracture did not unite', 'Standard stem, longer neck', 'Low complication rate: 97% free of another operation at 5 years.'],
        ['Trochanteric fracture failed', 'Calcar replacement or long stem', 'The part that carries a standard stem is missing.'],
        ['Plate or screws removed', 'Stem two shaft widths past the last hole', 'A hole is where the crack starts.'],
        ['Nail removed', 'Cementless stem that holds in the shaft', 'The inside is polished hard. Cement does not grip.'],
        ['Very thin outer wall', 'Bone strut or cable', 'It protects the weak side.']
      ], 'Campbell ch. 3, pp. 244–246.'),
      fig('camp-hip-3-97-nail', 'Broken nail. Tapered cementless stem after removal.', CAMPBELL('3.97', '245')),
      p('Old acetabular fracture: the posterior wall is often missing, and you cannot see this on a normal film. The cup then follows the bone and points backwards.'),
      facts(
        ['CT and Judet views before surgery.', 'They show the hole in the posterior wall and a fracture that never united.'],
        ['You need not remove every plate.', 'Take out only what the reamer meets. The nerve lies in scar tissue behind.'],
        ['Expect more infection, dislocation and extra bone.', 'All three are higher than after THR for arthritis.']
      )
    ], more: [
      fig('camp-hip-3-96-strut', 'Bone strut on a thin femur after a plate.', CAMPBELL('3.96', '245')),
      fig('camp-hip-3-98-acet-fx', 'Fresh acetabular fracture in an elderly man: fixed and replaced in one operation.', CAMPBELL('3.98', '246')),
      fig('camp-hip-3-99-osteotomy1', 'Old osteotomy. A modular stem fits the changed shape.', CAMPBELL('3.99', '247')),
      fig('camp-hip-3-100-osteotomy2', 'Bent and twisted femur: cut again to make it straight, then the stem.', CAMPBELL('3.100', '248'))
    ] },
    { id: 'fused', title: 'Fused hip', blocks: [
      p('The patient does not come because of the hip. The back or the knee hurts, after many years of walking with a hip that does not move.'),
      fig('camp-hip-3-101-fusion', 'Fused for four decades, then back pain. After conversion the limp stayed, but the back was better.', CAMPBELL('3.101', '249')),
      facts(
        ['Feel the abductors before you promise anything.', 'Ask the patient to push the leg out. If no muscle tightens, expect a limp and think of dual mobility.'],
        ['Why was it fused? If infection: test for it.', 'It may sleep for decades.'],
        ['Patients rarely bend to 90 degrees again.', 'But enough to sit, walk and tie shoes.']
      ),
      fig('camp-hip-3-102-fusion-cut', 'Do not cut flush with the pelvis. Leave bone on the pelvic side to cover the cup.', CAMPBELL('3.102', '249')),
      table('Complications after conversion', ['Problem', 'How often'], [
        ['Abductor problem', '13%'], ['Loosening', '6%'], ['Infection', '5%'], ['Nerve', '5%'], ['Dislocation', '3%']
      ], 'Meta-analysis of 1104 hips (Jauregui), in Campbell ch. 3, pp. 249–250. Rounded.'),
      otTips('Campbell ch. 3, p. 249.', ['Osteotomise the trochanter', 'It gives safe access. Without it, five of 28 trochanters broke in one series.'], ['Look for the anterior inferior iliac spine (AIIS)', 'It is usually still there and shows where the socket was.'], ['Film early while reaming', 'You have no normal landmark.'], ['Adductors tight at the end?', 'Small cut through the skin, if the leg does not open 15 degrees.'])
    ] },
    { id: 'disease', title: 'Diseases that change the plan', blocks: [
      ifthen('The patient has…', [
        ['AVN', 'Expect bleeding capsule. Check the other hip. Modern hard bearing', 'Both hips in up to 75%. Patients are young.'],
        ['Rheumatoid arthritis', 'Neck film before the anaesthetic. Gentle handling', 'Unstable neck, thin skin, soft bone.'],
        ['Sickle cell disease', 'Blood specialist, warm, wet, oxygen. Burr and guide wire for the canal', 'The canal may be blocked by hard bone. Complications in nearly half in older series.'],
        ['Paget disease', 'Calm the disease first. Expect blood loss and a bent femur', 'Bone is hard, soft and full of vessels at the same time.'],
        ['Kidney dialysis', 'Wait for the transplant if one is planned', 'Infection 13 to 19% on dialysis in small series.'],
        ['Old childhood infection', 'Quiet for 10 years or more: usually safe', 'No relapse in 170 patients with 10 quiet years.'],
        ['Tuberculosis', 'Biopsy and culture, drugs before and after', 'Three relapses in 226 patients with drugs for 6 to 18 months after surgery.'],
        ['Stiff, spastic muscles', 'Anterior approach, release tight adductors, dual mobility', 'The leg pulls in and bends, and that is how the hip comes out.']
      ], 'Campbell ch. 3, pp. 231–253. “Dual mobility” in the last line is our addition. Campbell names a constrained cup.')
    ], more: [
      fig('camp-hip-3-103-paget', 'Paget disease with protrusio. After THR with graft on the floor.', CAMPBELL('3.103', '250')),
      fig('camp-hip-3-94-dwarf', 'Very small patient: the canal was 7 mm. Miniature parts were ordered.', CAMPBELL('3.94', '243')),
      link('/topic/adv-old-infection-guide', 'After old infection or TB', 'In full'),
      warn('Sickle cell: the ESR is of no use to find infection. Use CRP and aspiration.'),
      pearl('Hip and knee both bad? Usually do the hip first. A stiff hip makes the knee operation difficult. But a knee that is very bent can push the new hip out.'),
      remember(['SMALL, SHORT, SHUT', 'Three questions for every special hip. Small bone? Short nerve? Canal shut?']),
      link('/topic/hip-avn', 'AVN'), link('/topic/thr-troubleshooting-guide', 'If it goes wrong on the table')
    ] }
  ]
});
