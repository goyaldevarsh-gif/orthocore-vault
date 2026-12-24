import { KOVAL_CH, MCRAE_FIG } from '../courtesy';
import { cards, dodont, facts, fig, ifthen, link, p, pack, quickFig, sequence, table, warn } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(8, 'Shoulder girdle', fig, page);

export const traumaClavicle = pack({
  id: 'trauma-clavicle-guide', title: 'Clavicle Fracture: Sling, Plate or Nothing', place: 'traumaHumerus', updated: '2026-12-24',
  summary: 'Robinson (Edinburgh) types, tenting, who needs a plate, safe drilling, follow-up',
  aliases: ['clavicle fracture', 'collarbone fracture', 'Robinson classification', 'Edinburgh classification', 'midshaft clavicle', 'clavicle plating', 'shoulder ptosis', 'clavicle nonunion', 'tenting skin clavicle'],
  badges: ['McRae ch. 8'],
  basis: 'McRae 4e ch. 8 (Shoulder girdle: clavicle)',
  tagline: 'Most midshaft fractures heal in a sling. Operate for tenting, open, or severe shortening.',
  stats: [
    ['80%', 'Are central three-fifths (type 2)', 'info', 'McRae ch. 8: medial fifth 5%, lateral fifth 15%.'],
    ['6 to 8 weeks', 'Average union', 'info', 'McRae ch. 8.'],
    ['10%', 'Non-union with sling treatment', 'warn', 'McRae ch. 8.'],
    ['8 to 1', 'ORIFs needed to avoid one symptomatic non-union', 'op', 'McRae ch. 8: little current consensus.']
  ],
  look: [
    ['Fall on the shoulder; patient supports the elbow. Shortening and a drooped lateral fragment.', 'McRae ch. 8.'],
    ['Skin over a bone spike: tented or puckered skin is at risk. Move the skin; if mobile it is less likely to break down.', 'McRae ch. 8.'],
    'Neurovascular status; SCJ, ACJ, scapula, humerus, neck'
  ],
  act: [
    ['AP clavicle and 20° cephalad view.', 'McRae ch. 8, Fig. 8.11.'],
    ['Sling for elbow support. No reduction, no figure-of-eight bandage.', 'McRae ch. 8.'],
    ['Fracture clinic for all. Encourage elbow, wrist and hand movement.', 'McRae ch. 8.']
  ],
  flags: [
    ['Significant tenting or skin compromise, or neurovascular compromise: inpatient referral.', 'McRae ch. 8.'],
    ['Drilling through the clavicle: subclavian vessels, plexus and lung apex lie just deep.', 'McRae ch. 8.']
  ],
  numbers: ['Robinson: medial 1 (5%), central 2 (80%), lateral 3 (15%)', 'A undisplaced, B displaced', 'Review week 1 (operated), week 8; union 6 to 8 weeks'],
  key: [
    ['Closed reduction does not hold and risks the neurovascular structures nearby.', 'McRae ch. 8.'],
    ['Shortening is best measured clinically (SCJ to ACJ distance, compare sides). Plain films are imprecise.', 'McRae ch. 8.'],
    ['Cosmetic appearance alone should not be an indication for surgery.', 'McRae ch. 8.']
  ],
  glance: [
    cards('Robinson location', ['1', 'Medial fifth, 5%', 'See SCJ injuries', 'info'], ['2', 'Central three-fifths, 80%', 'Mostly sling', 'ok'], ['3', 'Lateral fifth, 15%', '3B displaced: more non-union, treat with ACJ injuries', 'warn']),
    dodont(['Sling for comfort only', 'Check the skin over the spike', 'Measure shortening clinically'], ['Attempt closed reduction', 'Strap a figure-of-eight', 'Plunge the drill through the far cortex']),
    sequence('Decide', 'Open or skin at risk?', 'Severe shortening or comminution?', 'Yes: plate or discuss', 'No: sling, early movement, clinic')
  ],
  mistakes: [
    ['Reducing and strapping the shoulders back', 'The position is not held and nearby vessels and nerves can be damaged.', 'Sling for the elbow only (McRae ch. 8).'],
    ['Missing impending skin breakdown', 'A spike can button through the skin.', 'Examine the skin and test mobility over the spike (McRae ch. 8).'],
    ['Plunging the drill', 'Subclavian artery and vein, plexus and lung apex lie directly beneath.', 'Use a drill stop or underside retractors (McRae ch. 8, Fig. 8.13).']
  ],
  from: 'McRae 4e ch. 8.',
  refs: ['mcrae4-c8'],
  verify: ['ATLS is not among our sources.', 'McRae 4e ch. 8 and Handbook of Fractures 6e ch. 11 were used. Surgical indications are contentious; differences are in the last section.'],
  parts: [
    { id: 'classify', title: 'Classification and X-rays', refs: ['mcrae4-c8'], blocks: [
      quickFig('tr-cl-robinson', 'Robinson (Edinburgh) classification of clavicle fractures: location (1, 2, 3), A undisplaced and B displaced, with joint involvement or comminution.', C('8.9', '134')),
      fig('tr-cl-xr', 'A 2B1 clavicle fracture: A, standard AP view. B, 20° cephalad tilt view.', C('8.11', '136')),
      facts(
        ['Location is a number, displacement a letter, then a last number for joint involvement and comminution: 1 simple, undisplaced or extra-articular; 2 comminuted, segmental, angulated or intra-articular.', 'McRae ch. 8.'],
        ['Look at the location, comminution and any large butterfly fragment.', 'McRae ch. 8.']
      )
    ] },
    { id: 'first', title: 'First care', refs: ['mcrae4-c8'], blocks: [
      fig('tr-cl-sling', 'A, shortening gives an asymmetrical appearance and tenting. B, a poly sling supporting the elbow.', C('8.10', '135')),
      facts(
        ['Sling only for comfort. Move elbow, wrist and hand. Sleeping on the back with pillows or a T-shirt over the sling helps.', 'McRae ch. 8.'],
        ['Repeat the neurovascular check after the sling.', 'McRae ch. 8.']
      )
    ] },
    { id: 'surgery', title: 'When to operate', refs: ['mcrae4-c8'], blocks: [
      ifthen('Sling or surgery?', [
        ['Open fracture, tenting or impending skin breakdown', 'Surgery', 'McRae ch. 8.'],
        ['Severe shortening or severe comminution', 'Consider plating', 'McRae ch. 8: indications remain contentious.'],
        ['Symptomatic non-union (late)', 'Surgery', 'McRae ch. 8.'],
        ['Simple midshaft fracture (type 2)', 'Sling', 'McRae ch. 8: most heal rapidly without surgery.']
      ]),
      warn('Only under 15% of patients have problems that justify intervention. Surgical risks: infection, wound breakdown, prominent metalwork, numbness from supraclavicular nerve division, and injury to subclavian vessels, plexus or lung apex (McRae ch. 8).'),
      fig('tr-cl-drill', 'Safe drilling: in the medial third the vessels lie directly behind the bone; in the middle third posteroinferior; in the lateral third they are remote.', C('8.13', '138')),
      facts(
        ['Plate: superior is technically easiest; anterior puts metalwork in a less vulnerable place. Lag screws where possible.', 'McRae ch. 8.'],
        ['Supine with a bolster between the scapulae; 12 cm incision, ideally 2 cm in front of the clavicle or along Langer lines.', 'McRae ch. 8.'],
        ['After plating: pendular exercises 4 to 6 weeks; no lifting beyond a glass of water until union.', 'McRae ch. 8.']
      ),
      table('Late problems', ['Problem', 'Note'], [
        ['Non-union', '10% with non-operative care, mostly comminuted shaft, smokers, elderly'],
        ['Symptomatic malunion', 'Bone spike (rucksack users): excise the spike. Ptosis ache: unclear indication'],
        ['Wound problems', 'Poor soft-tissue cover over plates']
      ], 'Courtesy: McRae 4e ch. 8, Complications.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c8'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Classification', 'Allman: group I middle 80%, II distal 15% (types I, IIA, IIB, III), III proximal 5%', 'Robinson (Edinburgh) with the same location shares'],
        ['Cephalad tilt view', '30°', '20°'],
        ['Sling versus figure-of-eight', 'Sling gives the same results with more comfort and fewer skin problems; immobilise 4 to 6 weeks', 'Sling for comfort only; no strapping; move early'],
        ['Surgery indications', 'Accepted: open, neurovascular compromise, tenting. Debated: over 100% displacement, comminution (Z), shortening over 1 to 2 cm', 'Open, tenting or skin breakdown, severe shortening, severe comminution, symptomatic non-union'],
        ['Non-union', '0.1% to 13%; 85% in the middle third; risks include open wound, displacement, interposition, primary ORIF', '10% with non-operative care'],
        ['Distal type II', 'Higher non-union; some authors fix all, others accept healing if ends touch', 'Lateral third 3B has higher non-union']
      ], KOVAL_CH(11, 'Clavicle Fractures'))
    ] }
  ]
});

export const traumaAcJoint = pack({
  id: 'trauma-ac-joint-guide', title: 'AC Joint Injury: Rockwood Grades and What to Do', place: 'traumaHumerus', updated: '2026-12-24',
  summary: 'Rockwood I to VI, which grades heal without surgery, hook plate and suspensory devices, sternoclavicular joint',
  aliases: ['AC joint', 'acromioclavicular dislocation', 'shoulder separation', 'Rockwood classification', 'hook plate', 'suspensory device', 'Weaver-Dunn', 'sternoclavicular dislocation', 'SCJ', 'lateral clavicle fracture'],
  badges: ['McRae ch. 8'],
  basis: 'McRae 4e ch. 8 (Acromioclavicular and sternoclavicular joints)',
  tagline: 'Grades I and II: no surgery. Grade III: controversial. IV to VI: usually surgery.',
  stats: [
    ['I, II', 'Heal without surgery', 'ok', 'McRae ch. 8.'],
    ['III', 'Controversial; no clear benefit of surgery', 'info', 'McRae ch. 8.'],
    ['IV, V, VI', 'More likely to need stabilisation', 'warn', 'McRae ch. 8.'],
    ['8 weeks', 'Restrictions after surgery', 'info', 'McRae ch. 8.']
  ],
  look: [
    ['Prominent outer end of the clavicle and a sag of the shoulder girdle; tender over the ACJ.', 'McRae ch. 8.'],
    ['Prominence partly reduces with firm pressure.', 'McRae ch. 8.'],
    'Active abduction to 45° (to exclude a massive cuff tear), neck and elbow'
  ],
  act: [
    ['AP clavicle 20° cephalad view. The inferior cortex of the clavicle should line up with the acromion.', 'McRae ch. 8.'],
    ['Axillary view for posterior displacement (type IV).', 'McRae ch. 8.'],
    ['Sling for comfort. Grade I: no follow-up; II and III: fracture clinic.', 'McRae ch. 8.']
  ],
  flags: [
    ['Neurovascular or skin compromise, or grade V and VI: consider inpatient referral.', 'McRae ch. 8.'],
    ['Never cross the joint with K-wires: broken wires have migrated into the great vessels.', 'McRae ch. 8.']
  ],
  numbers: ['Grade III: displacement more than the width of the clavicle', 'Grade II: less than the width of the clavicle', 'No routine stress films'],
  key: [
    ['Closed reduction is not effective and is not indicated.', 'McRae ch. 8.'],
    ['Weight-bearing stress films increase deformity but do not usually change management.', 'McRae ch. 8.'],
    ['A small proportion of type I and II injuries later need lateral clavicle resection or stabilisation.', 'McRae ch. 8.']
  ],
  glance: [
    cards('Rockwood grades', ['I', 'Sprain, normal X-ray', 'Sling, early movement', 'ok'], ['II', 'ACJ torn, CC intact; under one clavicle width', 'Non-operative', 'ok'], ['III', 'ACJ and CC torn; over one clavicle width', 'Controversial', 'info'], ['IV to VI', 'Posterior, gross, subcoracoid', 'Usually surgery', 'warn']),
    dodont(['Check the axillary view for grade IV', 'Offer early active movement', 'Warn of later ACJ arthritis'], ['Pin across the ACJ', 'Order stress films routinely', 'Attempt closed reduction'])
  ],
  mistakes: [
    ['Pinning across the ACJ', 'K-wire migration into the great vessels has been life-threatening.', 'Fix the clavicle to the acromion or coracoid instead (McRae ch. 8).'],
    ['Missing posterior displacement', 'Grade IV looks like grade III on an AP.', 'Axillary view (McRae ch. 8).'],
    ['Missing a massive cuff tear', 'Pain is blamed on the ACJ.', 'Check active abduction to 45° (McRae ch. 8).']
  ],
  from: 'McRae 4e ch. 8.',
  refs: ['mcrae4-c8'],
  verify: ['ATLS is not among our sources.', 'McRae 4e ch. 8 and Handbook of Fractures 6e ch. 12 were used. Grade III is controversial; the two books differ on grades I and II (last section).'],
  parts: [
    { id: 'grades', title: 'Grades', refs: ['mcrae4-c8'], blocks: [
      quickFig('tr-ac-fix', 'Acromioclavicular joint stabilisation: A, Rockwood grade V injury. B, fixation with a hook plate. C, suspensory device.', C('8.15', '142')),
      table('Rockwood', ['Grade', 'Injury'], [
        ['I', 'ACJ sprain, no displacement, normal X-ray'],
        ['II', 'ACJ ligaments torn, CC ligaments intact; displacement under the width of the clavicle'],
        ['III', 'ACJ and CC ligaments torn; displacement over the width of the clavicle'],
        ['IV', 'As III with the clavicle displaced backwards through trapezius'],
        ['V', 'As III with gross displacement and deltoid and trapezius detached'],
        ['VI', 'Clavicle displaced under the coracoid']
      ], 'Courtesy: McRae 4e ch. 8, Rockwood classification.'),
      link('/classifications/rockwood-ac', 'Rockwood AC: live classification with figure')
    ] },
    { id: 'treat', title: 'Treatment', refs: ['mcrae4-c8'], blocks: [
      facts(
        ['Types I and II invariably heal without surgery and usually give excellent function.', 'McRae ch. 8.'],
        ['Type III: late pain and instability are more common than I and II, but there is little evidence that surgery improves function.', 'McRae ch. 8.'],
        ['Types IV, V, VI are uncommon and more likely to need reduction and stabilisation.', 'McRae ch. 8.'],
        ['Hook plate: very robust, but often irritates the cuff and usually needs removal. Coracoid fixation with tapes, sutures or suture-button devices has largely replaced the single screw.', 'McRae ch. 8.']
      ),
      p('After surgery, expect activity restrictions for up to 8 weeks. Lateral clavicle fractures use the same stabilisation techniques (McRae ch. 8).')
    ] },
    { id: 'scj', title: 'Sternoclavicular joint', refs: ['mcrae4-c8'], blocks: [
      warn('Posterior SCJ dislocation can press on the great vessels: ask about breathlessness and difficulty swallowing, look for neck vein engorgement, and involve a senior with cardiothoracic support (McRae ch. 8).'),
      facts(
        ['Rare. Under 25 it may be a transphyseal fracture (usually Salter-Harris 2).', 'McRae ch. 8.'],
        ['Anterior: reassurance, collar and cuff, early active movement.', 'McRae ch. 8.'],
        ['Posterior: closed reduction under anaesthesia with a bolster between the scapulae; reduction forceps through stab incisions; open stabilisation with sutures or tendon allograft if it fails. Avoid wires.', 'McRae ch. 8.']
      )
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c8'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Grades I and II', 'I: rest 7 to 10 days; II: sling 1 to 2 weeks, no heavy activity for 6 weeks. More than 50% remain symptomatic long term', 'Invariably heal, usually excellent function; a small number need late surgery'],
        ['Grade III', 'Non-operative for inactive or recreational patients; consider surgery for young active patients and overhead labourers; avoid repair in contact athletes', 'Controversial; little evidence that surgery improves function'],
        ['Grades IV to VI', 'Open reduction and coracoclavicular repair or reconstruction; no level 1 evidence', 'More likely to need stabilisation'],
        ['Stress views', 'CC interspace 25% to 100% wider in III and 100% to 300% in V', 'Not routine; do not change management'],
        ['Sternoclavicular', 'Only 3% of shoulder girdle dislocations; medial clavicle physis fuses at 25 to 30 years so many are physeal injuries', 'Under 25 may be transphyseal fracture (Salter-Harris 2)']
      ], KOVAL_CH(12, 'Acromioclavicular and Sternoclavicular Joint Injuries'))
    ] }
  ]
});
