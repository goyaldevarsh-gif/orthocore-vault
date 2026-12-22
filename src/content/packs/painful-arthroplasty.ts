import { CAMPBELL_FIG as CAMPBELL, CAMPBELL_HIP_FIG as HIP, INSALL_FIG as INSALL } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, otTips, p, pack, quickFig, remember, sequence, table, warn } from './kit';

export const painfulArthroplasty = pack({
  id: 'painful-arthroplasty-guide', title: 'The Painful Knee or Hip Replacement', place: 'complications', updated: '2026-12-23',
  summary: 'One path for every painful replacement: story, examination, infection tests, X-ray, then special tests. Never operate without a cause',
  aliases: ['painful TKR', 'painful THR', 'pain after knee replacement', 'pain after hip replacement', 'start-up pain', 'unexplained pain', 'ALTR', 'adverse local tissue reaction', 'metal ions', 'cobalt', 'chromium', 'MARS MRI', 'trunnionosis', 'pseudotumour', 'iliopsoas tendinitis', 'bone scan', 'anterior knee pain'],
  badges: ['Insall & Scott', 'Campbell', 'Rodríguez-Merchán'],
  basis: 'Insall & Scott 6th ed. ch. 169 and 171 · Campbell (2021) ch. 3 · Revision Total Joint Arthroplasty (2020) ch. 5',
  tagline: 'No diagnosis, no operation.',
  stats: [
    ['Infection', 'is the first question', 'danger', 'It can look like everything else, and it changes the whole plan.'],
    ['2 of 12', 'did well after “exploring” a knee for pain only', 'danger', 'Operating without a cause helps few and harms many (Mont).'],
    ['4 stories', 'tell you most of it', 'info', 'Never pain free. Pain after a good time. Pain with first steps. Pain at rest.'],
    ['1 needle', 'before any revision that is not clear', 'warn', 'Cells and culture from the joint answer more than any scan.']
  ],
  look: [['When did it start? Was there ever a good time?', 'This one question divides the causes into two groups.'], 'First steps, all steps, or at night?', 'Point with one finger: where?'],
  act: [['CRP and ESR for everybody. High, or a bad story: aspirate.', 'No antibiotic for two weeks before the needle, if it is safe.'], ['Examine back, hip and knee.', 'Hip pain is felt in the knee. Spine pain is felt in both.']],
  flags: [['Pain at rest or at night.', 'Infection, tumour or nerve.'], ['Sinus.', 'Infection. No more tests are needed to say so.']],
  numbers: ['Bone scan stays hot for up to 2 years after a good knee.', 'Metal on plastic hip: cobalt over 1 and higher than chromium is suspicious.'],
  key: [
    ['Never pain free: wrong cause, infection, or unstable.', 'The operation did not treat the source, or added a new one.'],
    ['Good for years, then pain: loose, worn, or late infection.', 'Something changed. Compare the films.'],
    ['Groin is cup. Thigh is stem.', 'Pain is felt near the part that moves.'],
    ['Normal tests and a sad patient: do not revise.', 'Say it honestly. See them again. Treat the pain.']
  ],
  glance: [
    sequence('Always this order', 'Story', 'Examine', 'CRP, ESR', 'X-ray', 'Needle', 'CT / MRI', 'Cause', 'Plan'),
    cards('What the pain says', ['Timer', 'First steps', 'Loose implant', 'warn'], ['Moon', 'At rest, at night', 'Infection, tumour, nerve', 'danger'], ['Activity', 'Stairs and getting up', 'Patella, or loose in flexion', 'info'], ['Clock', 'Since the operation', 'Infection, position, or not the joint', 'danger']),
    dodont(['Inject the joint with local anaesthetic to test the source', 'Get the operation note', 'Say “I do not know yet”'], ['Revise for pain alone', 'Trust one normal CRP when the story is bad', 'Forget the spine'])
  ],
  mistakes: [
    ['Knee opened for pain without a cause', 'Pain stays, now with more scar.', 'Go through all steps again. Ask a second surgeon.'],
    ['Antibiotics “to see if it helps”', 'Culture is negative for weeks.', 'Needle first.'],
    ['Knee treated, hip was the problem', 'Groin arthritis is missed.', 'Turn the hip in every painful knee.']
  ],
  from: 'Insall & Scott ch. 169, pp. 1881–1883, ch. 171, pp. 1898–1899; Campbell ch. 3, pp. 281–287; Rodríguez-Merchán (ed.) ch. 5, pp. 59–63.',
  refs: ['insall-6e-ch169', 'insall-6e-ch171', 'campbell-2021-ch3', 'rodriguez-merchan-revision-2015'],
  verify: [
    'Metal ion limits differ between countries and implants. Campbell Table 3.6 is shown. Check your national advice.',
    'Two weeks without antibiotics before aspiration is the usual advice in PJI guidance. It is not from the chapters opened here.',
    'Allergy to metal as a cause of pain: suspected, never proven in the book.',
    'Local anaesthetic test: common practice. Send fluid for culture first.'
  ],
  parts: [
    { id: 'story', title: 'Story: when, where, how', refs: ['insall-6e-ch171', 'rodriguez-merchan-revision-2015', 'campbell-2021-ch3'], blocks: [
      p('Five minutes of listening are better than five scans. Ask three things.'),
      ifthen('When?', [
        ['Never pain free', 'Infection, position, unstable, or pain from elsewhere', 'The joint was perhaps not the source.'],
        ['Good, then slowly worse', 'Loose, worn, osteolysis', 'It takes years to happen.'],
        ['Good, then suddenly bad', 'Infection from the blood, fracture, broken part', 'Ask about teeth, urine, skin and a fall.']
      ], 'Insall & Scott ch. 171, p. 1898; Rodríguez-Merchán ch. 5, p. 60.'),
      table('Where does it hurt? Hip', ['Hip replacement', 'Think of'], [
        ['Groin', 'Cup, or iliopsoas tendon over the cup edge'],
        ['Front of thigh', 'Stem'],
        ['Outer side', 'Trochanter, abductor tendon, bursa'],
        ['Buttock', 'Cup, spine, sacroiliac joint'],
        ['Only the knee', 'Stem or cup. Hip pain can be felt in the knee']
      ], 'Rodríguez-Merchán ch. 5, p. 60; Campbell ch. 3, pp. 281 and 287.'),
      table('Where does it hurt? Knee', ['Knee replacement', 'Think of'], [
        ['Front', 'Patella: tilt, bone rubbing, fracture, clunk'],
        ['Inner side', 'Tray overhang, pes tendons, loose tray'],
        ['Outer back', 'Popliteus over the femur edge'],
        ['Everywhere, with swelling', 'Infection, unstable, wear'],
        ['Skin burns to touch', 'Small nerve in the scar, or CRPS']
      ], 'Insall & Scott ch. 169, p. 1883, and ch. 171, p. 1898.')
    ] },
    { id: 'infection', title: 'Infection: rule it out first', refs: ['rodriguez-merchan-revision-2015', 'campbell-2021-ch3'], blocks: [
      p('Every painful replacement gets CRP and ESR. The cost is small. A missed infection costs the implant.'),
      quickFig('insall-172-1', 'Sinus over a knee replacement. This is infection.', INSALL('172.1', '1918')),
      ifthen('Next step', [
        ['Both normal, good story', 'Go on to X-ray and mechanics', 'Infection is unlikely.'],
        ['One is high, or the story is bad', 'Aspirate: cells, neutrophils, culture', 'Culture for 14 days when bacteria may be slow.'],
        ['Dry needle', 'Repeat with ultrasound or X-ray', 'No fluid does not mean no infection.'],
        ['Metal hip with a pseudotumour', 'Count the cells by hand', 'Machines count metal bits as cells. Alpha-defensin can be falsely positive too (31%).']
      ], 'Rodríguez-Merchán ch. 5, p. 61; Campbell ch. 3, p. 285.'),
      link('/checklists/pji-workup', 'PJI work-up with score'),
      link('/tools', 'ICM and MSIS infection calculators')
    ] },
    { id: 'mechanical', title: 'Mechanical causes', refs: ['insall-6e-ch171', 'campbell-2021-ch3', 'insall-6e-ch13'], blocks: [
      table('Knee: test for each', ['Cause', 'How to find it'], [
        ['Loose', 'Films over time. Beam along the tray'],
        ['Unstable', 'Test straight, 30 and 90 degrees'],
        ['Turned in', 'CT for rotation'],
        ['Stiff', 'Measure both directions'],
        ['Patella', 'Tangent view, standing if you can'],
        ['Too big', 'Edge beyond the bone, on the film']
      ], 'Insall & Scott ch. 171, pp. 1898–1899, and ch. 13.'),
      quickFig('camp-hip-3-137', 'Hip: line around the whole stem, and it has sunk. Loose.', HIP('3.137', '279')),
      table('Hip: test for each', ['Cause', 'How to find it'], [
        ['Loose cup or stem', 'Gruen and DeLee zones, films over time'],
        ['Head not central', 'Plastic is worn'],
        ['Iliopsoas tendon', 'Pain when lifting the straight leg. Cup edge in front on CT'],
        ['Abductor tear', 'Limp, Trendelenburg, MRI'],
        ['Metal reaction', 'Cobalt, chromium, MRI with metal reduction']
      ], 'Campbell ch. 3, pp. 278–287; Rodríguez-Merchán ch. 5.'),
      fig('camp-hip-3-134', 'Zones: Gruen 1 to 7 for the stem, DeLee and Charnley 1 to 3 for the cup.', HIP('3.134', '278')),
      fig('campbell-7-85', 'Knee: line under the whole tray, tilted and sunk.', CAMPBELL('7.85', '471'))
    ], more: [
      table('Which scan?', ['Scan', 'Good for', 'Weak point'], [
        ['CT', 'Rotation, holes, cup position', 'Radiation'],
        ['MRI with metal reduction', 'Tendons, pseudotumour, synovitis', 'Not everywhere'],
        ['Ultrasound', 'Fluid, tendons, guides the needle', 'Needs a good hand'],
        ['Bone scan', 'Normal scan: implant problem unlikely (95%)', 'Hot for up to 2 years without disease'],
        ['White cell plus marrow scan', 'Infection, 95% correct in one study', 'Cost, not everywhere']
      ], 'Insall & Scott ch. 171, p. 1899; Rodríguez-Merchán ch. 5, pp. 62–63.')
    ] },
    { id: 'metal', title: 'Hip: reaction to metal', refs: ['campbell-2021-ch3'], blocks: [
      p('Metal rubs on metal: in the joint, or at the cone where head and stem meet. Fine dust and ions kill soft tissue. The film can look normal.'),
      ifthen('Who?', [
        ['Metal-on-metal bearing', 'Yearly check, ions, MRI', 'Highest risk.'],
        ['Stem with a changeable neck', 'Ions if there is pain', 'One more joint that can corrode.'],
        ['Metal head on plastic', 'Think of the cone (trunnion)', 'Big cobalt heads load the cone more.']
      ], 'Campbell ch. 3, pp. 285–286.'),
      table('Blood levels that raise suspicion', ['Hip', 'Cobalt', 'Cobalt : chromium'], [
        ['Metal on plastic, cone problem', '1', 'Over 1.4'],
        ['Metal on metal (ASR)', '3.2', '1.4'],
        ['Changeable neck', '2.8', '3.8']
      ], 'Campbell Table 3.6, p. 286. Micrograms per litre.'),
      quickFig('camp-hip-3-144', 'A, painful metal-on-metal hip. B, new cup with a plastic liner.', HIP('3.144', '287')),
      how(
        ['Rule out infection', 'CRP and ESR can be high from metal alone.'],
        ['MRI or ultrasound', 'Size of the mass, state of the abductors.'],
        ['Revise early if tissue is dying', 'Muscle that is lost does not come back.'],
        ['Ceramic head with a titanium sleeve', 'No new cobalt in the body.']
      )
    ] },
    { id: 'nothing', title: 'All tests are normal', refs: ['insall-6e-ch169'], blocks: [
      p('About 1 in 300 knees hurts with no cause that anyone can find. This is where most harm is done, by operations.'),
      facts(
        ['Exploring a knee with good bend, for pain only: 2 of 12 did well.', 'With a stiff knee 9 of 15 improved. There was something to correct.'],
        ['Twenty painful knees with normal films: fluoroscopy showed a loose part in 14.', 'So “normal” may mean “not seen”. All were better after revision.'],
        ['Think outside the joint.', 'Hip, spine, vessels, CRPS, stress fracture, and rarely a tumour.']
      ),
      otTips('Insall & Scott ch. 169, pp. 1882–1883.', ['Repeat in three months', 'New signs appear with time.'], ['Second opinion', 'Before surgery, not after.']),
      remember(['TIME, PLACE, TYPE, TAP', 'When, where, what kind of pain, and a needle.']),
      warn('Early CRPS needs early treatment: pain clinic and movement, no surgery.'),
      link('/checklists/painful-arthroplasty', 'Checklist to tick off in the clinic')
    ] }
  ]
});
