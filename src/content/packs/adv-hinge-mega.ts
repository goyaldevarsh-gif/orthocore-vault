import { INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

const PASQUIER = 'Courtesy: Pasquier G, Ehlinger M, Mainard D. EFORT Open Rev 2019;4:269–278';

export const advHingeMega = pack({
  id: 'adv-hinge-mega-guide', title: 'Hinge Knee and Mega-Prosthesis', place: 'commonAdvanced', updated: '2026-12-23',
  summary: 'The last implants on the shelf: when a rotating hinge, a distal femoral or a proximal femoral replacement is right, how it is put in, and what to tell the patient',
  aliases: ['rotating hinge knee', 'hinge TKR', 'megaprosthesis', 'mega prosthesis', 'distal femoral replacement', 'DFR', 'proximal femoral replacement', 'PFR', 'proximal tibial replacement', 'tumour prosthesis', 'endoprosthesis', 'salvage arthroplasty', 'limb salvage', 'fixed hinge'],
  badges: ['EFORT reviews', 'Insall & Scott', '828 PFRs reviewed'],
  basis: 'EFORT Open Rev 2019 (two reviews) · Insall & Scott ch. 204 · Bone Jt Open 2022 (two series) · J Orthop Traumatol 2022',
  tagline: 'A hinge replaces ligaments. A mega-prosthesis replaces bone. Both work, and both leave little behind if they fail. So first be sure that nothing smaller will do.',
  stats: [
    ['51–92.5%', 'Hinge knees still in place at 10 years', 'warn', 'A very wide range. Older designs and infected or salvage knees pull it down.'],
    ['49%', 'Distal femoral replacements with a complication', 'danger', '75 non-tumour patients. 36% went back to theatre and 21% were infected.'],
    ['20%', 'Proximal femoral replacements operated again', 'danger', '828 hips reviewed, none for tumour. Dislocation 10%, infection 7%.'],
    ['0 vs 23%', 'In a wheelchair at 1 year: replacement vs plate', 'ok', 'Older people with a fracture just above the knee. The replacement can be loaded at once.']
  ],
  look: [
    ['Which ligament and how much bone is gone?', 'Ligament gone: hinge. Bone with its ligament attachments gone: mega-prosthesis.'],
    'Old infection? Skin good enough to cover the metal?'
  ],
  act: [
    ['Try the smaller answer first.', 'Stems, cones and more constraint keep bone for the next operation.'],
    ['Mark rotation on the bone before you cut it off.', 'After the cut there are no epicondyles and no lesser trochanter to guide you.'],
    ['Cover all metal with muscle.', 'Infection is the main reason these fail.']
  ],
  flags: [
    ['Hip: large head, dual mobility or constrained cup must be ready.', 'The abductors have lost their bone. Dislocation is the commonest complication.'],
    ['Do not stretch a rotating hinge.', 'If the leg is pulled apart further than the post is long (26 to 44 mm by design), the hinge comes out.']
  ],
  numbers: ['Hinge complications 9 to 63%.', 'More than 40% of the femur removed: results fall.'],
  key: [
    ['A rotating hinge is preferred to a fixed one.', 'Rotation takes the twist away from the bone and cement, so the stem loosens less.'],
    ['A hinge is not for ordinary arthritis.', 'It takes extra bone and passes more force to the stems. Use it only when the ligaments cannot do their work.'],
    ['In an old, frail patient a mega-prosthesis can be the kinder operation.', 'One operation, full weight at once, no waiting for bone to unite.']
  ],
  glance: [
    cards('Which one?', ['Unlink', 'Ligaments gone', 'Rotating hinge', 'warn'], ['Bone', 'Lower femur gone', 'Distal femoral replacement', 'danger'], ['ArrowUp', 'Upper femur gone', 'Proximal femoral replacement', 'danger'], ['ArrowDown', 'Upper tibia gone', 'Needs a new tendon anchor', 'danger']),
    sequence('Every mega-prosthesis', 'Exclude infection', 'Mark rotation', 'Protect vessels', 'Remove bone', 'Trial: length, tension', 'Fix stem', 'Cover with muscle'),
    dodont(['Keep every piece of bone with muscle on it', 'Trial with the patella tracking', 'Talk about infection before surgery'], ['Use a hinge for a normal arthritic knee', 'Restore length by force', 'Hurry movement over a poor wound'])
  ],
  mistakes: [
    ['Hinge to cover up a gap problem', 'You lose bone and gain a stiffer load on the stems.', 'Balance the gaps. Move up in constraint one step at a time.'],
    ['Rotation judged after the bone is out', 'Patella dislocates, or the foot points in or out.', 'Mark the front of femur and tibia with the knee straight, before the cut.'],
    ['Standard cup and small head with a proximal femoral replacement', 'The hip dislocates.', 'Plan a more stable cup and sew the muscles around the implant.']
  ],
  from: 'EFORT Open Rev 2019 (Rodríguez-Merchán; Pasquier); Insall & Scott ch. 204; Di Martino 2022.',
  refs: ['merchan-2019-hinge', 'hinge-revision-2019', 'srom-2022', 'dfa-2022', 'pfr-2022', 'pfr-2021', 'insall-6e-ch204', 'insall-6e-ch111', 'campbell-2021-ch3'],
  verify: [
    'Nearly all numbers come from small, retrospective series with mixed patients. They tell you the size of the risk, not the result in one patient.',
    'The surgical steps in Insall & Scott ch. 204 are written for tumour surgery. The steps on rotation, cover and wound are the same without a tumour.',
    'Dislocation after proximal femoral replacement: 10.2% in one review (Di Martino, 828 hips) and 12.8% in the other (Mancino, 578 hips).'
  ],
  parts: [
    { id: 'hinge', title: 'The hinge knee', refs: ['merchan-2019-hinge', 'hinge-revision-2019', 'srom-2022'], blocks: [
      p('A normal TKR needs collateral ligaments. A hinge joins femur and tibia with an axle, so it stands without them. The first hinges only bent and stretched, and they loosened. The newer ones also turn, and this protects the stems.'),
      quickFig('hinge-bouche-3-types', 'Two hinges. Left: the tibial part can turn. Right: it cannot. Turning is what the modern ones added.', `${PASQUIER}, Figure 3. CC BY-NC 4.0.`),
      table('When is it right?', ['First operation', 'Revision'], [
        ['Collateral ligament not working', 'Instability that a constrained insert cannot hold'],
        ['Varus or valgus over 20° that needs a big release', 'Bone loss that includes the ligament attachments'],
        ['Fused or very stiff knee', 'Infection, second stage'],
        ['General ligament laxity, neuromuscular knee', 'Loosening with a large flexion gap'],
        ['Mostly older patients', 'Fracture around a loose knee']
      ], 'Rodríguez-Merchán 2019; Pasquier 2019.'),
      facts(
        ['Bone loss alone is not a reason for a hinge.', 'A cone, a sleeve or a metal block fills bone. The hinge is for the missing ligament.'],
        ['Always with stems.', 'The axle passes all side forces to the implant. Stems spread them along the shaft.'],
        ['Good modern result: 93% in place at 10 years.', '89 revision knees with a rotating hinge and metaphyseal sleeves. 1 in 10 needed another operation.']
      ),
      otTips('Matar 2022 (89 rotating hinges).',
        ['Restore the joint line and keep the front thin', 'The axle sits at the back. An overfilled front pulls the patella out.'],
        ['Look at the patella with the knee resting straight', 'It must lie in the middle. If not, correct the rotation of the components.'],
        ['Let gravity bend the knee', 'If it is still tight after the joint line and rotation are right, take a smaller femur.']
      ),
      link('/topic/constraint-principles-guide', 'How much constraint?', 'The whole ladder')
    ], more: [
      fig('hinge-bouche-1-axle', 'The hinge mechanism of a knee implant.', `${PASQUIER}, Figure 1. CC BY-NC 4.0.`),
      fig('hinge-srom-1-model', 'A rotating hinge with sleeves that fill the wide end of the bone.', 'Courtesy: Matar HE, Bloch BV, James PJ. Bone Jt Open 2022;3(3):205–210, Figure 1. CC BY-NC-ND 4.0.'),
      fig('hinge-bouche-5-case', 'Loose knee with a big hole in the tibia: metal block under the tray and a hinge.', `${PASQUIER}, Figure 5. CC BY-NC 4.0.`)
    ] },
    { id: 'dfr', title: 'Distal femoral replacement', refs: ['dfa-2022', 'insall-6e-ch204', 'insall-6e-ch111'], blocks: [
      p('The whole lower end of the femur is replaced, together with a rotating hinge. Outside tumour surgery there are two main reasons: a fracture above a loose TKR, and a comminuted fracture or non-union in an old patient whose bone will not hold a plate.'),
      fig('insall-204-4-dfr', 'Distal femoral replacement after tumour removal, front and side.', INSALL('204.4', '2112')),
      ifthen('Fracture above the knee in an older patient', [
        ['Component fixed, enough bone', 'Fix it', 'Own bone and ligaments are always better if they can heal.'],
        ['Component loose', 'Revision, or distal femoral replacement if the bone is too poor', 'A plate cannot hold a loose implant.'],
        ['Refractory non-union', 'Distal femoral replacement', 'Non-union after plating reaches 24% in this group.']
      ], 'Insall & Scott ch. 111, p. 1214; Sobol 2022.'),
      table('What to expect (75 patients, not tumour)', ['Outcome', 'Number'], [
        ['In place at 1 year', '87%'], ['In place at 5 years', '76%'], ['Any complication', '49%'], ['Operated again', '36%'], ['Deep infection', '21%'], ['Loosening', '12%']
      ], 'Sobol 2022, Bone Jt Open.'),
      how(
        ['Mark rotation', 'Knee straight. A line on the front of the femur above the cut, and one on the tibia.', 'It is the only guide once the condyles are out.'],
        ['Protect the popliteal vessels', 'Peel the back of the femur under direct vision.', 'They lie directly behind the bone that you remove.'],
        ['Remove the bone, measure it', 'Build the same length on the table.', 'Too long stretches nerve and vessels, too short leaves the knee loose.'],
        ['Trial', 'Check length, soft-tissue tension and the patella through the full bend.', 'Rotation errors show first at the patella.'],
        ['Fix the stem', 'Cement in soft bone.', 'In the series above 70 of 75 were cemented.'],
        ['Close muscle over all metal', 'If not possible: medial gastrocnemius flap.', 'Uncovered metal gets infected.']
      ),
      pearl('Wound first, movement second. Wait with bending until the wound is safe.')
    ], more: [
      fig('insall-204-2-dfr-ot', 'In theatre: the modular femur, its porous collar and the hinge.', INSALL('204.2', '2111')),
      facts(
        ['A porous, coated collar against the bone helps.', 'Own bone grows over it and closes the way into the canal. Loosening at 10 years: 35% with a fixed hinge, 24% rotating without the collar, none with it (Insall & Scott).'],
        ['Longer resection, poorer result.', 'With more than 40% of the femur removed about half survived at 10 years, against 94% with less.']
      )
    ] },
    { id: 'pfr', title: 'Proximal femoral replacement', refs: ['pfr-2022', 'pfr-2021', 'campbell-2021-ch3'], blocks: [
      p('The upper femur is replaced with the hip stem. It is a salvage operation: for a fracture around a stem, infection or loosening, when the upper bone cannot hold any normal revision stem.'),
      fig('pfr-1-case', 'Before and after proximal femoral replacement.', 'Courtesy: Di Martino A, Pederiva D, Bordini B, et al. J Orthop Traumatol 2022;23:18, Figure 1. CC BY 4.0.'),
      table('828 hips, mean 4 years', ['Event', 'How often'], [
        ['Operated again for any reason', '20%'], ['Implant revised', '15%'], ['Dislocation', '10%'], ['Infection', '7%'], ['Death within 30 days', '0 to 9%']
      ], 'Di Martino 2022, J Orthop Traumatol. Rounded.'),
      facts(
        ['Newer series dislocate less: 8% against 16% before 2010.', 'Modular implants let you set length and rotation in the operation (Mancino). In the review 1 in 10 also had a constrained liner.'],
        ['Keep the trochanter and any piece with muscle on it.', 'Wrap it around the implant and sew it on (Campbell). It is the only abductor the patient has.'],
        ['If a long revision stem can still hold, it does better.', 'After long revision stems in 1885 hips, 11% had another operation. Here it is 20%, but the bone was also worse.']
      ),
      warn('Fewer than 12 to 13 cm of femur left below? Then neither end can hold a stem. Total femoral replacement and removal of the joint are what remains, with failure in 21 to 30%.'),
      link('/topic/revision-thr-guide', 'Revision THR', 'With a picture of a proximal femoral replacement'), link('/topic/adv-dual-mobility-guide', 'Dual mobility')
    ] },
    { id: 'tibia', title: 'Proximal tibia, and what to tell the family', refs: ['insall-6e-ch204', 'dfa-2022', 'pfr-2022'], blocks: [
      p('The proximal tibia is the hardest of the three. When it goes, the patellar tendon loses its anchor and the front of the leg has almost no muscle to cover metal.'),
      facts(
        ['The gastrocnemius does two jobs.', 'Turned to the front it covers the implant, and the patellar tendon is sewn into it.'],
        ['Knee straight in a splint first.', 'The tendon must heal to the muscle. Bending is allowed step by step (Insall & Scott).']
      ),
      table('Say it before surgery', ['Question', 'Plain answer'], [
        ['Can I walk?', 'Usually yes, soon, often with a stick'],
        ['Can it go wrong?', 'Yes. One in five to one in two has a complication, by site'],
        ['What if it is infected?', 'Several operations. Rarely loss of the leg or of the joint'],
        ['Is there a next step?', 'Very little bone is left. This is why we use it last']
      ], 'Summary of the series on this page. The wording is ours.'),
      link('/topic/pji-treatment-guide', 'If it gets infected'), link('/topic/arthroplasty-periprosthetic-fractures-guide', 'Fractures around implants')
    ] }
  ]
});
