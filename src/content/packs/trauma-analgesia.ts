import { MCRAE_FIG } from '../courtesy';
import { cards, dodont, facts, ifthen, link, pack, quickFig, sequence, table } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(2, 'Management of the injured patient', fig, page);
const T = (what: string) => `Courtesy: McRae R, Esser M. McRae’s Orthopaedic Trauma and Emergency Fracture Management, 4th ed. (Elsevier), chapter 2, ${what}.`;

export const traumaAnalgesia = pack({
  id: 'trauma-analgesia-blocks-guide', title: 'Casualty Pain Relief and Local Blocks', place: 'traumaAnalgesia', updated: '2026-12-24',
  summary: 'Pain relief in casualty: WHO ladder, local anaesthetic doses and safety, haematoma block, finger ring block, metacarpal, ulnar and median nerve blocks, fascia iliaca block for hip fracture, Bier block and procedural sedation',
  aliases: ['haematoma block', 'hematoma block', 'ring block', 'digital block', 'metacarpal block', 'ulnar nerve block', 'median nerve block', 'fascia iliaca block', 'FIB hip fracture', 'Bier block', 'intravenous regional anaesthesia', 'lidocaine dose', 'bupivacaine dose', 'local anaesthetic toxicity', 'WHO pain ladder', 'procedural sedation', 'analgesia in casualty', 'pain relief fracture', 'Colles reduction block'],
  badges: ['McRae ch. 2'],
  basis: 'McRae 4e ch. 2 (Management of the injured patient): anaesthesia and analgesia, local and regional techniques, local anaesthetic doses, WHO pain ladder',
  tagline: 'Choose the block for the site, aspirate before every injection, keep within the weight-based dose, and never use adrenaline in a finger.',
  stats: [
    ['3 mg/kg', 'Lidocaine maximum dose (7 mg/kg with adrenaline)', 'warn', 'McRae ch. 2, Table 2.3.'],
    ['2 mg/kg', 'Bupivacaine maximum dose, long-acting', 'warn', 'McRae ch. 2, Table 2.3.'],
    ['15 min', 'Wait for a haematoma block to reach full effect', 'info', 'McRae ch. 2, haematoma block.'],
    ['10 min', 'Ring block takes effect in about this time', 'info', 'McRae ch. 2, ring block.']
  ],
  look: [
    ['Patient lying on a couch (they may faint); drugs on a clean trolley, sharps box to hand, senior help if needed.', 'McRae ch. 2, preparation for local anaesthesia.'],
    ['Check for allergy, heart block and the weight for dose.', 'McRae ch. 2, local anaesthetic agents.'],
    'Landmarks for the block marked before the needle'
  ],
  act: [
    ['Aseptic technique, aspirate before every injection and each time the needle moves.', 'McRae ch. 2, key point.'],
    ['Withdraw at once if there is a shooting pain or blood in the syringe; never inject into a nerve.', 'McRae ch. 2, local anaesthetic agents.'],
    ['Wait the full time before manipulating or suturing.', 'McRae ch. 2, haematoma and ring block.']
  ],
  flags: [
    ['Toxicity: drowsiness, perioral tingling, tinnitus, convulsions, arrest.', 'McRae ch. 2, local anaesthetic agents.'],
    ['No adrenaline in fingers, ears, lips or genitalia.', 'McRae ch. 2, local anaesthetic agents.']
  ],
  numbers: ['Lidocaine 3 mg/kg', 'Bupivacaine 2 mg/kg', 'Ring block 5 mL of 2% lidocaine'],
  key: [
    ['Local anaesthetic toxicity starts with drowsiness and perioral tingling and can end in convulsions and cardiopulmonary arrest.', 'McRae ch. 2, local anaesthetic agents.'],
    ['Effectiveness falls in infected, acidic tissue.', 'McRae ch. 2, local anaesthetic agents.'],
    ['Bier block and procedural sedation need specific training and facilities.', 'McRae ch. 2, types of anaesthesia.']
  ],
  glance: [
    cards('Block by site', ['Finger', 'Ring block', '5 mL of 2% lidocaine, no adrenaline', 'info'], ['Knuckles', 'Metacarpal block', '10 mL of 1% lidocaine', 'info'], ['Dorsally tilted wrist', 'Haematoma block', '10 mL of 1% lidocaine, wait 15 min', 'info'], ['Hip or proximal femur', 'Fascia iliaca block', '30 mL of 0.5% bupivacaine', 'warn']),
    sequence('Any local block', 'Couch and clean trolley', 'Landmarks and skin prep', 'Aspirate', 'Inject slowly', 'Re-aspirate when the needle moves', 'Wait for effect'),
    dodont(['Aspirate every time', 'Stay within the mg/kg limit', 'Arrange senior help if needed'], ['Use adrenaline in a finger', 'Inject into a nerve', 'Inject if blood returns'])
  ],
  mistakes: [
    ['Adrenaline with lidocaine in a finger', 'Fingers, ears, lips and genitalia have a terminal blood supply.', 'Plain lidocaine only (McRae ch. 2).'],
    ['Injecting without aspirating', 'A needle tip in a vessel raises the chance of systemic toxicity.', 'Aspirate before each injection and each needle movement (McRae ch. 2).'],
    ['Manipulating too early', 'The haematoma block needs up to 15 minutes for maximal effect.', 'Wait, then reduce (McRae ch. 2).']
  ],
  from: 'McRae 4e ch. 2.',
  refs: ['mcrae4-c2'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 2 only. Doses are as printed in McRae; confirm against your hospital formulary and the patient’s weight.', 'In McRae Table 2.3 the bupivacaine maximum volumes (80 mL of 0.25%, 40 mL of 0.5%) do not match 2 mg/kg in a 70 kg adult (140 mg is about 56 mL of 0.25%), so bupivacaine volumes are not reproduced here.', 'The fascia iliaca dose of 30 mL of 0.5% bupivacaine is 150 mg, about 2 mg/kg in a 70 kg adult by our arithmetic; McRae gives no lower dose for small or frail patients.', 'Procedural sedation drugs and doses are not given in the sources opened; follow local protocol. Handbook of Fractures 6e was not checked for blocks.'],
  parts: [
    { id: 'safety', title: 'Dose, safety and the pain ladder', refs: ['mcrae4-c2'], blocks: [
      quickFig('tr-ca-who', 'WHO pain ladder: paracetamol or NSAID, then a weak opioid such as codeine, then a strong opioid such as morphine.', C('2.13', '35')),
      table('Local anaesthetics', ['Agent', 'Action', 'Maximum dose', 'Preparations', 'Max. volume, 70 kg adult'], [
        ['Lidocaine', 'Short-acting', '3 mg/kg (7 mg/kg with adrenaline)', '1% = 10 mg/mL; 2% = 20 mg/mL', '1%: 20 mL; 2%: 10 mL'],
        ['Bupivacaine', 'Long-acting', '2 mg/kg', '0.25% = 2.5 mg/mL; 0.5% = 5 mg/mL', 'See verify note']
      ], T('Table 2.3')),
      facts(
        ['Four types of anaesthesia in the injured patient: local, regional (nerve or Bier block), procedural sedation and analgesia, general.', 'McRae ch. 2, types of anaesthesia.'],
        ['Strong opioids such as morphine are titrated to pain in small aliquots, each allowed to take effect. Severe injuries need strong intravenous opioids from the start; age and general health set the dose.', 'McRae ch. 2, analgesia.'],
        ['Procedural sedation lets you reduce major fractures or dislocations; it needs specialist training and facilities.', 'McRae ch. 2, types of anaesthesia.']
      )
    ] },
    { id: 'blocks', title: 'The blocks, step by step', refs: ['mcrae4-c2'], blocks: [
      quickFig('tr-ca-haemb', 'Haematoma block for a dorsally tilted distal radius fracture: needle just proximal to the dorsal bump at 30 degrees, directed distally.', C('2.7', '32')),
      quickFig('tr-ca-ring', 'Ring block: needle passes down both sides of the proximal phalanx.', C('2.8', '32')),
      quickFig('tr-ca-meta', 'Metacarpal block: between the metacarpal necks, staying distal to Kaplan’s cardinal line and the superficial palmar arch.', C('2.9', '33')),
      quickFig('tr-ca-ulnar', 'Ulnar nerve block: behind flexor carpi ulnaris, plus a separate injection for the dorsal cutaneous branch.', C('2.10', '33')),
      quickFig('tr-ca-median', 'Median nerve block: 2.5 cm proximal to the wrist crease between flexor carpi radialis and palmaris longus.', C('2.11', '34')),
      quickFig('tr-ca-fascia', 'Fascia iliaca block: 1 cm below the junction of lateral and middle thirds of the inguinal ligament.', C('2.12', '34')),
      table('Technique summary', ['Block', 'Landmark and angle', 'Drug and volume', 'Effect time'], [
        ['Haematoma', 'Just proximal to the dorsal bump, 30 degrees distally; dark haematoma flashback confirms position', '10 mL of 1% lidocaine, fanned', 'Up to 15 minutes'],
        ['Ring (digital)', 'Dorsal base of finger, past the proximal phalanx until the volar skin tents; repeat on the other side', '5 mL of 2% lidocaine, no adrenaline', '10 minutes'],
        ['Metacarpal', 'Between metacarpal necks from the dorsum until the palmar skin tents; stay distal to Kaplan’s line', '10 mL of 1% lidocaine', 'Not stated'],
        ['Ulnar nerve', 'Wrist flexed; behind flexor carpi ulnaris, about 10 mm deep; dorsal branch 2 cm distal to the ulnar styloid', '3 to 4 mL, plus 4 mL for the dorsal branch', 'Not stated'],
        ['Median nerve', 'Fist and flexed wrist; 2.5 cm proximal to the wrist crease between the two tendons, 10 mm deep', '3 to 5 mL', 'Not stated'],
        ['Fascia iliaca', 'Supine; 1 cm below the junction of the lateral and middle thirds of the inguinal ligament; femoral pulse medial; two pops', '30 mL of 0.5% bupivacaine; aspirate every 5 mL', 'Not stated']
      ], T('Figures 2.7 to 2.12, text'))
    ] },
    { id: 'choose', title: 'Which one, and when', refs: ['mcrae4-c2'], blocks: [
      ifthen('Which block?', [
        ['Dorsally tilted distal radius (Colles) to reduce', 'Haematoma block, then wait up to 15 minutes', 'McRae ch. 2, haematoma block.'],
        ['One finger', 'Ring block; plain lidocaine', 'McRae ch. 2, ring block.'],
        ['Knuckle area, two adjacent digits', 'Metacarpal block, 10 mL of 1% lidocaine', 'McRae ch. 2, metacarpal block.'],
        ['Ring and little finger, ulnar side of the hand', 'Ulnar nerve block with a separate dorsal-branch injection', 'McRae ch. 2, ulnar nerve block.'],
        ['Radial palm and lateral three digits', 'Median nerve block proximal to the carpal tunnel', 'McRae ch. 2, median nerve block.'],
        ['Hip or proximal femur fracture', 'Fascia iliaca block; it may reduce opioid needs, useful in the elderly', 'McRae ch. 2, fascia iliaca block.'],
        ['Wrist or hand procedure, trained operator with two tourniquets', 'Bier block with prilocaine; release the cuff after 30 to 40 minutes; fast for 6 hours and have resuscitation ready', 'McRae ch. 2, regional intravenous anaesthesia.'],
        ['Major fracture or dislocation reduction', 'Procedural sedation and analgesia with trained staff and facilities', 'McRae ch. 2, types of anaesthesia.']
      ]),
      facts(
        ['Fascia iliaca: femoral and lateral cutaneous nerves are reliably blocked; the effect on the obturator nerve varies; the genitofemoral branch to the groin crease is not blocked.', 'McRae ch. 2, fascia iliaca block.']
      ),
      link('/topic/trauma-reduction-guide', 'Closed reduction: reduce, hold, move'),
      link('/topic/trauma-dr-treatment-guide', 'Distal radius treatment'),
      link('/topic/trauma-hip-fracture-guide', 'Hip fracture'),
      link('/topic/trauma-hand-assess-guide', 'Hand injuries')
    ] }
  ]
});
