import { KOVAL_CH, MCRAE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, pearl, quickFig, sequence, table, warn } from './kit';

export const traumaCompartment = pack({
  id: 'trauma-compartment-guide', title: 'Acute Compartment Syndrome', place: 'traumaLimb', updated: '2026-12-24',
  summary: 'Pain out of proportion that does not settle: split the dressings, level the limb, call the senior, fasciotomy without delay',
  aliases: ['compartment syndrome', 'fasciotomy', 'compartment pressure', 'delta P', 'perfusion pressure', 'pain on passive stretch', 'crush syndrome', 'rhabdomyolysis', 'reperfusion', 'long lie', 'tibia fasciotomy', 'forearm compartment'],
  badges: ['McRae ch. 3', 'Rockwood & Green ch. 17'],
  basis: 'McRae 4e ch. 3 (compartment syndrome, pressure monitoring, fasciotomy) · Rockwood and Green 10e ch. 17',
  tagline: 'A pulse does not exclude it. Pain out of proportion is the first sign. It is a surgical emergency.',
  stats: [
    ['Pain', 'Out of proportion, sustained, and on passive stretch', 'warn', 'McRae ch. 3: the cardinal features are pain out of proportion, pain on passive stretch, reduced power, paraesthesia and a tense compartment.'],
    ['ΔP over 30', 'Diastolic pressure minus compartment pressure should be over 30 mmHg', 'op', 'McRae ch. 3: a persistently low ΔP gives the diagnosis.'],
    ['Pulse', 'A present pulse does not exclude it', 'warn', 'McRae ch. 3 key point: loss of pulse means irreversible damage may already have occurred.']
  ],
  look: [
    ['Pain out of proportion that keeps going. Pain when you stretch the muscle passively.', 'McRae ch. 3.'],
    'Tight, tense compartment; weak muscles; numbness in the nerve distribution',
    ['High-risk: tibial or forearm fracture, crush, tight cast, reperfusion.', 'McRae ch. 3: tibial fracture is typical, forearm also at risk.']
  ],
  act: [
    ['Split every tight dressing and cast to skin, along its whole length.', 'McRae ch. 3.'],
    ['Limb at heart level, not raised high.', 'McRae ch. 3.'],
    ['Realign and splint, call the senior now. Clinical diagnosis: fasciotomy without further delay.', 'McRae ch. 3.']
  ],
  flags: [
    ['Unconscious or sedated patient: use pressure monitoring.', 'McRae ch. 3: pressure monitoring is most useful in the obtunded patient.'],
    ['Seen after 24 to 48 hours: dead muscle, high infection after exploration.', 'McRae ch. 3: fasciotomy may offer little; discuss senior opinion, amputation may be preferable.']
  ],
  numbers: ['ΔP = diastolic BP minus compartment pressure; keep above 30 mmHg (McRae)', 'Reperfusion after ischaemia: prophylactic fasciotomy (McRae)', 'Return to theatre at 48 hours after fasciotomy (McRae)'],
  key: [
    ['Open fractures are at as much risk as closed ones. The wound rarely decompresses the compartment.', 'McRae ch. 3.'],
    ['Swelling needs time. Re-examine at intervals, and again if the pain changes.', 'McRae ch. 3: it may not be obvious and must be considered to be diagnosed.'],
    ['Symptoms are not the same as the six Ps of critical ischaemia.', 'McRae ch. 3 key point.']
  ],
  glance: [
    sequence('Compartment syndrome in order', 'Suspect (fracture, crush, tight cast)', 'Split dressings to skin, limb at heart level', 'Realign and splint', 'Senior now', 'Clinical diagnosis: fasciotomy. Doubt: admit, serial exams, pressure monitor', 'Recheck wound at 48 hours'),
    cards('Causes to remember', ['Bone', 'Fracture, usually tibia or forearm', 'Open or closed', 'warn'], ['Bleed', 'Haemorrhage into a compartment', 'Higher risk on anticoagulants', 'op'], ['Flow', 'Reperfusion after ischaemia', 'Prophylactic fasciotomy', 'op'], ['Pressure', 'Long lie, tight cast', 'Release the cause', 'op']),
    dodont(['Examine again at intervals', 'Split dressings fully to skin', 'Measure ΔP if the patient cannot report pain'], ['Wait for the pulse to disappear', 'Elevate the limb high', 'Rely on one pressure reading'])
  ],
  mistakes: [
    ['Waiting for the pulse to go', 'A lost pulse is late. Muscle and nerve damage may be irreversible.', 'Act on pain out of proportion, passive stretch pain and tenseness (McRae ch. 3).'],
    ['Raising the limb high', 'Lower arterial pressure reduces perfusion pressure.', 'Keep it level with the heart (McRae ch. 3).'],
    ['Splitting only the cast and leaving padding', 'Compression stays.', 'Split every circumferential layer down to skin (McRae ch. 3).']
  ],
  from: 'McRae 4e ch. 3; Rockwood and Green 10e ch. 17.',
  refs: ['rg10-ch17', 'koval-hof6', 'mcrae4-c3'],
  verify: [
    'ATLS is not among our sources.',
    'The ΔP threshold (over 30 mmHg) and the technique of monitoring follow McRae ch. 3. Other pressure thresholds are in Rockwood ch. 17 and not shown here; use unit protocol.'
  ],
  parts: [
    { id: 'recognise', title: 'Recognise it', refs: ['mcrae4-c3'], blocks: [
      p('Muscle swelling inside a closed fascial compartment raises pressure and cuts off blood supply. Left alone, the muscle dies.'),
      quickFig('tr-cs-circle', 'The vicious circle of compartment syndrome.', MCRAE_FIG(3, 'Limb-threatening injuries', '3.6', '45')),
      facts(
        ['Causes: fracture (typically tibia, also forearm), blunt contusion, bleeding into a compartment, extravasation of fluid, reperfusion after ischaemia, release from entrapment, long compression.', 'McRae ch. 3.'],
        ['Cardinal features: pain out of proportion and sustained; pain on passive stretch; reduced power; paraesthesia or numbness in the distribution of the nerves through the compartment; a feeling of tightness.', 'McRae ch. 3.'],
        ['A distal pulse does not exclude it. Loss of the pulse is a late sign.', 'McRae ch. 3.'],
        ['Reperfusion after a limb has been critically ischaemic: prophylactic fasciotomies are usually performed.', 'McRae ch. 3.']
      ),
      link('/topic/trauma-limb-threat-guide', 'Limb-threatening injuries: vascular and mangled limb')
    ] },
    { id: 'act', title: 'What to do', refs: ['mcrae4-c3'], blocks: [
      how(
        ['Open every dressing', 'Split any constricting dressing or cast down to skin along its whole length.', 'McRae ch. 3.'],
        ['Position', 'Limb at the level of the heart, not high.', 'McRae ch. 3.'],
        ['Fracture', 'Realign, immobilise and splint.', 'McRae ch. 3.'],
        ['Escalate', 'Urgent senior surgical review for fasciotomy.', 'McRae ch. 3.'],
        ['Decide', 'Clinical diagnosis: fasciotomy without further delay. Suspicion only: discuss with the senior, admit, repeat examinations, consider pressure monitoring.', 'McRae ch. 3.']
      ),
      ifthen('Pressure monitoring: who and how?', [
        ['Unconscious or obtunded patient', 'Monitor. Pressures tend to rise before symptoms appear', 'McRae ch. 3.'],
        ['Entry point, tibial fracture', 'Over the anterior compartment, 2 cm lateral to the tibial border, 10 cm from the fracture', 'McRae ch. 3.'],
        ['Reading', 'Transducer at the level of the fracture. ΔP = diastolic pressure minus compartment pressure. A persistently low ΔP is compartment syndrome', 'McRae ch. 3.']
      ]),
      fig('tr-cs-monitor', 'Compartment pressure monitoring, steps A to D.', MCRAE_FIG(3, 'Limb-threatening injuries', '3.7', '48')),
      warn('Do not run a continuous flush through the monitor: it raises the compartment pressure (McRae ch. 3).')
    ] },
    { id: 'fasciotomy', title: 'Fasciotomy of the leg', refs: ['mcrae4-c3'], blocks: [
      p('Under general anaesthetic all four compartments are opened widely. Look at the muscle and remove what is dead.'),
      fig('tr-fasciotomy', 'Leg fasciotomies: anterolateral and posteromedial incisions.', MCRAE_FIG(3, 'Limb-threatening injuries', '3.8', '49')),
      facts(
        ['Tourniquet allows inspection. Posterior and deep compartments through a medial incision 3 cm behind the posterior tibial border.', 'McRae ch. 3.'],
        ['Anterior and lateral compartments through one lateral incision halfway between the tibial crest and the fibula. Blunt dissection avoids the superficial peroneal nerve.', 'McRae ch. 3.'],
        ['Judge muscle by colour, contractility, consistency and capacity to bleed. Dead muscle is excised.', 'McRae ch. 3.'],
        ['Leave the wounds open. Return to theatre at 48 hours. Close by delayed primary closure, gradual closure, or skin graft.', 'McRae ch. 3.']
      ),
      pearl('Late diagnosis at 24 to 48 hours or more: little to gain from release because the muscle is dead and infection is common. Discuss with a senior. Amputation may be preferable (McRae ch. 3).')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c3'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Signs', 'Pain out of proportion, tense swelling, numbness or paraesthesia, painful passive stretch of the fingers or toes', 'Pain out of proportion, passive stretch pain, tenseness'],
        ['Pulse', 'Distal pulses may stay present long after irreversible muscle and nerve ischaemia', 'A pulse does not exclude it; a lost pulse is late'],
        ['Pressure rule', 'Over 30 mm Hg raises concern; within 30 mm Hg of the diastolic pressure (delta P) means compartment syndrome: fasciotomy at once', 'Delta P is diastolic minus compartment pressure; keep above 30 mm Hg'],
        ['Who to monitor', 'Strong suspicion or an unconscious patient: monitor pressures; open fractures can still develop it, particularly after severe blunt or crush injury', 'Measure delta P if the patient cannot report pain']
      ], KOVAL_CH(3, 'Open Fractures')),
      p('No disagreement. The Handbook states the pressure rule briefly inside its open fracture chapter; the fasciotomy incisions are on the tibia approaches page.')
    ] }
  ]
});
