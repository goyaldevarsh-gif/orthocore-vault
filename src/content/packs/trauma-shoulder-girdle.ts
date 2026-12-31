import { KOVAL_CH, MCRAE_FIG, RG10_CH } from '../courtesy';
import { cards, dodont, facts, fig, how, ifthen, link, p, pack, quickFig, sequence, table, warn } from './kit';

const C = (fig: string, page: string) => MCRAE_FIG(8, 'Shoulder girdle', fig, page);

export const traumaClavicle = pack({
  id: 'trauma-clavicle-guide', title: 'Clavicle Fracture: Sling, Plate or Nothing', place: 'traumaHumerus', updated: '2026-12-24',
  summary: 'Robinson (Edinburgh) types, tenting, who needs a plate, safe drilling, follow-up',
  aliases: ['clavicle fracture', 'collarbone fracture', 'Robinson classification', 'Edinburgh classification', 'midshaft clavicle', 'clavicle plating', 'shoulder ptosis', 'clavicle nonunion', 'tenting skin clavicle'],
  badges: ['Rockwood ch. 34', 'McRae ch. 8'],
  basis: 'McRae 4e ch. 8 (Shoulder girdle: clavicle). Cross-checked against Rockwood and Green 10e ch. 34 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Most midshaft fractures heal in a sling. Operate for tenting, open, or severe shortening.',
  stats: [
    ['80%', 'Are central three-fifths (type 2)', 'info', 'McRae ch. 8: medial fifth 5%, lateral fifth 15%.'],
    ['6 to 8 weeks', 'Average union', 'info', 'McRae ch. 8.'],
    ['10%', 'Non-union with sling treatment', 'warn', 'McRae ch. 8.'],
    ['8', 'Fixations done to prevent one symptomatic non-union (number needed to treat)', 'op', 'McRae ch. 8: little current consensus.']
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
  refs: ['rg10-ch34', 'koval-hof6', 'mcrae4-c8'],
  verify: ['ATLS is not among our sources.', 'McRae 4e ch. 8 and Handbook of Fractures 6e ch. 11 were used. Surgical indications are contentious; differences are in the last section.', 'Rockwood and Green 10e ch. 34 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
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
      table('Plate or nail, and where', ['Situation', 'Choice', 'Source'], [
        ['Midshaft, usual indications met (open, tenting skin, neurovascular injury)', 'Fixation is accepted. Plate is the main option; superior placement is easiest, anteroinferior is less prominent', 'McRae; Handbook'],
        ['Plate or intramedullary device', 'Plate: more exposure but more secure against tension, can be prominent. Intramedullary: less exposure but needs frequent X-rays, a second operation to remove it, and old pins eroded skin (complications up to 50%)', 'Handbook'],
        ['Displaced over 100%, Z-shaped comminution, shortening over 1 to 2 cm', 'Controversial; some benefit from fixation. Discuss with the patient', 'Handbook; McRae'],
        ['Distal third, type II', 'Controversial. Fix by coracoclavicular fixation (tape, suture, wire, screw) or a lateral clavicle plate; or sling if the ends are in contact', 'Handbook; McRae']
      ], 'Courtesy: McRae 4e ch. 8; Egol et al., Handbook of Fractures 6e, ch. 11 (Clavicle fractures).'),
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
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch34'], blocks: [
      p('Intramedullary Fixation of Clavicle Fractures. Key surgical steps from Rockwood and Green 10e, ch. 34.'),
      how([ 'Ensure complete radiographic visualization of the clavicle prior to preparing and draping' ],[ 'Preoperative planning should include selection of an intramedullary (IM) device consistent with the canal size' ],[ 'A small incision is made posterolaterally (for retrograde insertion) or anteromedially (for antegrade insertion) to access the entry site' ],[ 'An entry portal is made with a drill or awl' ],[ 'The IM device is then passed through the near-fragment' ],[ 'Depending on the size of IM device selected, reaming of the IM canal may then be required' ],[ 'The fracture is reduced either percutaneously or through a small open incision' ],[ 'Under radiographic control, the IM device is passed across the fracture site and seated in the far fragment' ],[ 'The fracture is checked clinically and radiographically to ensure correct alignment, length, and rotation' ],[ 'If an unlocked device is chosen, then the IM device is cut flush with the insertion site surface and the incisions closed' ],[ 'If a locking IM device has been chosen, locking is then performed and the incisions closed' ]),
      p('Open Reduction and Plate Fixation of Clavicle Fractures. Key surgical steps from Rockwood and Green 10e, ch. 34.'),
      how([ 'Preoperative planning should include selection of a few most likely to-be-used plates consistent with fracture morphology' ],[ 'Create a skin/subcutaneous layer and a separate fascial/muscle layer' ],[ 'Preserve branches of supraclavicular nerves if possible' ],[ 'Identify and mobilize fracture fragments, maintaining soft tissue attachments' ],[ 'Lag screw fixation of larger fragments with small/mini-fragment screws' ],[ 'Reduce main proximal and distal fragments and provisionally fix with K-wires or reduction clamp' ],[ 'Apply precontoured plate to superior or anterior surface' ],[ 'If fracture pattern permits, apply plate in compression mode' ],[ 'Intraoperative radiographs to confirm reduction and plate position if deemed necessary' ],[ 'If radiographs are favorable, finalize fixation' ],[ 'Nonlocking screws are typically sufficient, locking screws can be used in lower-quality bone' ],[ 'Two-layer closure with absorbable suture for deep muscle/fascia layer, and sutures for skin' ]),
      p('Plate Fixation of Displaced Fractures of the Lateral Clavicle. Key surgical steps from Rockwood and Green 10e, ch. 34.'),
      how([ 'Exposure of the fracture site' ],[ 'Reduction of the fracture with forceps and manipulation of distal fragment' ],[ 'Provisional K-wire stabilization of the fracture' ],[ 'Application of precontoured lateral plate to superior surface' ],[ 'Use of locking screws in distal fragment' ],[ 'Assessment of stability' ],[ 'If inadequate due to bone quality or comminution, conversion to hook plate fixation or CC augmentation according to surgeons preference' ],[ 'Final radiograph prior to closure to ensure reduction and plate position' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch34', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Where they occur', 'Midshaft 80% to 85%, distal third 15% to 20%, medial about 5%; 2.6% to 4% of all fractures', 'Central 80%, lateral 15%, medial 5%. Same'],
        ['Classification', 'Describes Allman (three groups) and Robinson (Edinburgh: location number, displacement letter); notes that "Type II" means different things in the two systems', 'Robinson. Same, but name the system you use'],
        ['Operate: fracture factors', 'Displacement over 2 cm, shortening over 2 cm, more than 3 fragments, segmental, open, impending open with soft tissue compromise, scapular winging', 'Over 100% displacement, Z comminution, shortening over 1 to 2 cm. Rockwood uses 2 cm as the cut-off'],
        ['Operate: absolute', 'Open fracture, impending open fracture, vascular injury needing repair, progressive neurological deficit, floating shoulder', 'Open, neurovascular compromise, tenting. Same, floating shoulder added by Rockwood'],
        ['Non-union without surgery', '14% to 24% for displaced midshaft fractures; one meta-analysis of 24 trials 13.8%. Risk rises with age, comminution, displacement and female sex', 'About 10%, mostly comminuted shaft, smokers, elderly. Rockwood figure is higher for displaced fractures'],
        ['Sling or figure-of-eight', 'Sling only. Figure-of-eight gives no better result, hurts more on day 1 and can cause a transient lower trunk plexus palsy if too tight. Sling 1 to 2 weeks, then pendulum and active exercise; X-ray at 6 weeks', 'Sling for comfort. Same'],
        ['Plate or nail', 'Plate (superior or anteroinferior) or intramedullary nail; nail needs closed reduction in the first week or so, and unlocked pins often need removal; locked devices need removal less often', 'Plate or intramedullary; pins eroded skin in old series. Same'],
        ['Patient satisfaction', 'After surgery 52 of 62 satisfied with appearance against 26 of 49 non-operative; strength deficit up to 30% after malunion', 'Not given; counsel that a bump persists after non-operative healing']
      ], RG10_CH(34, 'Clavicle Fractures', 'Sarah Woltz and Michael D. McKee')),
      warn('Not compared: Rockwood does not give one single "operate" threshold; its list is a set of relative indications with shared decision making.')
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
  badges: ['Rockwood ch. 32', 'McRae ch. 8'],
  basis: 'McRae 4e ch. 8 (Acromioclavicular and sternoclavicular joints). Cross-checked against Rockwood and Green 10e ch. 32 and the Handbook of Fractures 6e (see the cross-check sections)',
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
  refs: ['rg10-ch32', 'koval-hof6', 'mcrae4-c8'],
  verify: ['ATLS is not among our sources.', 'McRae 4e ch. 8 and Handbook of Fractures 6e ch. 12 were used. Grade III is controversial; the two books differ on grades I and II (last section).', 'Rockwood and Green 10e ch. 32 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'grades', title: 'Grades', refs: ['mcrae4-c8'], blocks: [
      quickFig('tr-ac-fix', 'Acromioclavicular joint stabilisation: A, Rockwood grade V injury. B, fixation with a hook plate. C, suspensory device.', C('8.15', '142')),
      fig('tr-acj-class', 'Rockwood grades I to VI of AC joint injury: I sprain, II AC ligaments torn, III AC and coracoclavicular (CC) ligaments torn, IV clavicle pushed back into or through trapezius, V large clavicle displacement with muscle detached, VI clavicle below the coracoid behind the conjoined tendon (Handbook Fig. 12.3).', KOVAL_CH(12, 'Acromioclavicular and Sternoclavicular Joint Injuries')),
      fig('tr-acj-anat', 'Normal anatomy of the AC joint: acromioclavicular, coracoclavicular (trapezoid and conoid) and coracoacromial ligaments (Handbook Fig. 12.1).', KOVAL_CH(12, 'Acromioclavicular and Sternoclavicular Joint Injuries')),
      fig('tr-acj-mech', 'Indirect mechanism: force up through the arm pushes the acromion away from the clavicle; AC ligaments tear, CC ligaments are only shortened (Handbook Fig. 12.2).', KOVAL_CH(12, 'Acromioclavicular and Sternoclavicular Joint Injuries')),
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
      table('Which grade, which treatment', ['Grade', 'Treatment', 'Source'], [
        ['I', 'Rest 7 to 10 days, ice, sling; full activity when painless (about 2 weeks)', 'Handbook'],
        ['II', 'Sling 1 to 2 weeks, early movement, no heavy activity for 6 weeks', 'Handbook; McRae'],
        ['III, low demand or non-dominant arm', 'Non-operative: sling, early movement, accept the bump', 'Handbook; McRae'],
        ['III, young, heavy overhead worker, severe displacement', 'May benefit from stabilisation. Avoid repair in contact athletes (re-injury)', 'Handbook'],
        ['IV, V, VI', 'Open reduction and repair or reconstruction of the coracoclavicular ligaments for vertical stability; no level 1 evidence', 'Handbook; McRae']
      ], 'Courtesy: Egol et al., Handbook of Fractures 6e, ch. 12; McRae 4e ch. 8.'),
      p('Which implant: McRae says a hook plate is very robust but often irritates the cuff and needs removal, and that tapes, sutures or suture-button devices have largely replaced the single screw. Neither book ranks one technique over another; we do not pick one.'),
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
    { id: 'rg-steps', title: 'The operation, step by step (Rockwood)', refs: ['rg10-ch32'], blocks: [
      p('Anatomic Coracoclavicular Ligament Reconstruction With Hook Plate Fixation. Key surgical steps from Rockwood and Green 10e, ch. 32.'),
      how([ 'Wide exposure, expose from midclavicle to AC joint' ],[ 'Expose coracoid through a deltoid split, pass graft around coracoid with large Lauer and Hewson suture passer' ],[ 'Clear the medial and lateral margins of the coracoid to assist passage of suture and graft under it' ],[ 'Use a Lauer clamp with or without a Hewson suture passes to pass the shuttle suture under the coracoid from medial to lateral' ],[ 'Drill tunnels in clavicle' ],[ 'Reduce AC joint and trial appropriate depth of hook plate' ],[ 'Pass graft around coracoid and through clavicle tunnels' ],[ 'Place interference screws with graft tensioned and AC joint reduced' ],[ 'Contour and place hook plate' ],[ 'Layered closure—trap/pec fascia separate and complete coverage over clavicle' ]),
      p('Acute Repair of Posterior Dislocation of the Sternoclavicular Joint. Key surgical steps from Rockwood and Green 10e, ch. 32.'),
      how([ 'Prep and drape of entire chest and arm' ],[ 'Wide exposure of SC joint' ],[ 'Reduction of clavicle' ],[ 'Assess for SC joint stability and absence of any vascular injury' ],[ 'Fixation with construct of choice' ]),
      p('Reconstruction With Figure-of-Eight Tendon Graft Reconstruction With Figure-of-Eight Tendon Graft. Key surgical steps from Rockwood and Green 10e, ch. 32.'),
      how([ 'Expose SC joint' ],[ 'Drill holes through clavicle and manubrium' ],[ 'Weave graft through the tunnels and tension' ],[ 'Tie tendon ends and secure with suture' ])
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch32', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Grading', 'Rockwood types I to VI by the ligaments torn and the displacement of the clavicle', 'Rockwood grades. Same'],
        ['Types I and II', 'Consensus for non-operative care. Rest, ice, sling; return to contact sport in 10 to 15 days may be considered. But 52% were still symptomatic at 6 years in one series', 'Rest 7 to 10 days, sling. More than 50% symptomatic long term (Handbook). Same'],
        ['Type III', 'Initial non-operative care is favoured for most; a small, persistent share stay symptomatic. Hook plate against sling in one trial: sling group had better scores at 6 weeks, 3 and 6 months and went back to work earlier; hook plate removed at about 8 months', 'Sling for 1 to 2 weeks, surgery only for selected cases. Same direction'],
        ['Types IV, V, VI', 'Operate in most; for select acute type III and most IV and V the authors use hook plate or coracoclavicular reconstruction', 'Open reduction with coracoclavicular repair or reconstruction; no level 1 evidence'],
        ['Associated injury', 'At arthroscopy of grade III to V injuries, SLAP lesions in 18.2% (77 patients) and intra-articular pathology in 15% (40 patients); unclear whether treating it improves results. A high-grade AC separation can be part of scapulothoracic dissociation in a high-energy patient', 'Not given on this page; check for it in a polytrauma patient'],
        ['Stress view', 'Weighted stress radiographs are painful and do not change the grade or the treatment', 'Not used on this page. Same']
      ], RG10_CH(32, 'Acromioclavicular and Sternoclavicular Joint Injuries', 'Jonah Hebert-Davies, Jhase Sniderman, and Aaron Nauth')),
      warn('Not compared: Rockwood chapter 32 also covers the sternoclavicular joint; this page follows McRae for the SC joint.')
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

export const traumaShoulderDislocation = pack({
  id: 'trauma-shoulder-dislocation-guide', title: 'Anterior Shoulder Dislocation: Reduce Gently, Then Check', place: 'traumaHumerus', updated: '2026-12-24',
  summary: 'Squared-off shoulder, X-ray, nerve check, Kocher, Hippocratic, Milch and Stimson reductions, after-care, who needs surgery',
  aliases: ['shoulder dislocation', 'anterior dislocation', 'glenohumeral dislocation', 'Bankart', 'Hill-Sachs', 'Kocher', 'Stimson', 'Milch', 'Hippocratic', 'Latarjet', 'axillary nerve', 'regimental badge', 'recurrent dislocation', 'reduction shoulder'],
  badges: ['Rockwood ch. 35', 'McRae ch. 8'],
  basis: 'McRae 4e ch. 8 (Anterior shoulder dislocation). Cross-checked against Rockwood and Green 10e ch. 35 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'Slow, gentle movement reduces it. Force breaks the humerus or the plexus.',
  stats: [
    ['90%', 'Of shoulder dislocations are anterior', 'info', 'McRae ch. 8.'],
    ['25%', 'Hill-Sachs lesion at first dislocation (75% in recurrent)', 'info', 'McRae ch. 8.'],
    ['40% / 60%', 'Cuff tears over 40 and over 60 years', 'warn', 'McRae ch. 8.'],
    ['20%', 'Glenoid bone loss: above this, bony surgery', 'op', 'McRae ch. 8.']
  ],
  look: [
    ['Squared-off shoulder, acromion prominent, no round head beneath it. Arm held supported.', 'McRae ch. 8, Fig. 8.20.'],
    ['Numbness over the regimental badge area: axillary nerve.', 'McRae ch. 8.'],
    'Pulses, other nerves, humeral neck fracture on the X-ray'
  ],
  act: [
    ['AP view is enough to reduce. Look for a neck fracture or greater tuberosity fracture first.', 'McRae ch. 8.'],
    ['Reduce early under sedation: slow, controlled movements. A humeral neck fracture is not reduced in ED.', 'McRae ch. 8.'],
    ['After: repeat X-ray, neurovascular check, abduction to 45° and external rotation power (do not test range).', 'McRae ch. 8.']
  ],
  flags: [
    ['New deficit after reduction: possible iatrogenic injury. Urgent senior review.', 'McRae ch. 8.'],
    ['Head still out with neurovascular compromise: urgent surgery.', 'McRae ch. 8.']
  ],
  numbers: ['Sling 2 weeks with pendular exercises', 'Late (about 3 weeks): closed reduction may fail', 'Stimson: 4 kg, 10 to 15 minutes'],
  key: [
    ['Excessive force causes humerus fractures (especially in the elderly) and plexus injuries.', 'McRae ch. 8, key point.'],
    ['Some axillary nerve injury is almost universal on EMG; sensory loss in half.', 'McRae ch. 8.'],
    ['No reduction method has been shown to be better than another.', 'McRae ch. 8.']
  ],
  glance: [
    sequence('Dislocation in ED', 'Look and neurovascular check', 'AP X-ray: neck fracture?', 'Sedation and analgesia', 'Gentle reduction', 'Repeat X-ray and nerve check', 'Sling, clinic'),
    cards('Methods', ['Kocher', 'External rotation, lift, internal rotation', 'Slow, no traction', 'info'], ['Hippocratic', 'Foot in axilla, traction', 'Foot is a fulcrum only', 'info'], ['Milch', 'Abduct to overhead, then rotate and push head', 'Gentle', 'info'], ['Stimson', 'Prone, 4 kg weight', '10 to 15 min', 'info']),
    dodont(['Document axillary nerve first', 'Allow muscles to relax', 'Examine cuff after reduction'], ['Use force or a lever', 'Reduce with a neck fracture', 'Test the range of external rotation after'])
  ],
  mistakes: [
    ['Reducing before looking at the X-ray', 'A humeral neck fracture can break further.', 'Check the AP for a neck fracture first (McRae ch. 8).'],
    ['Using strong force', 'Fractures and plexus injuries.', 'Slow controlled movement; wait for relaxation (McRae ch. 8).'],
    ['No post-reduction cuff and nerve check', 'Cuff tears over 40 years and nerve deficits are missed.', 'Repeat the full assessment (McRae ch. 8).']
  ],
  from: 'McRae 4e ch. 8; Handbook of Fractures 6e ch. 14.',
  refs: ['rg10-ch35', 'koval-hof6', 'mcrae4-c8'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 8 and Handbook of Fractures 6e ch. 14 were used. Sedation drugs and doses are not included: follow local protocol.', 'Rockwood and Green 10e ch. 35 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'diagnose', title: 'Recognise it', refs: ['mcrae4-c8'], blocks: [
      quickFig('tr-sd-clin', 'Clinical appearance of anterior shoulder dislocation: squared-off shoulder and the regimental badge area (axillary nerve).', C('8.20', '148')),
      fig('tr-sd-xr', 'Anterior dislocation of the shoulder: A, AP radiograph. B, the humeral head lies in front of the glenoid and below the coracoid.', C('8.18', '147')),
      fig('tr-sd-gt', 'Anterior dislocation with a greater tuberosity fracture: closed reduction is still allowed.', C('8.21', '149')),
      facts(
        ['Typical mechanism: external rotation with the shoulder abducted. First dislocations are usually high-energy sport or falls.', 'McRae ch. 8.'],
        ['When the look is unclear (obese), palpate both shoulders together: loss of convexity under the acromion and anterior fullness.', 'McRae ch. 8.'],
        ['A dislocated head with a humeral neck fracture is a fracture-dislocation and needs surgery.', 'McRae ch. 8.']
      ),
      fig('tr-sd-patho', 'Pathoanatomy of dislocation: capsule, labrum (Bankart), glenoid, humeral head (Hill-Sachs), cuff.', C('8.19', '147'))
    ] },
    { id: 'reduce', title: 'Reduction methods', refs: ['mcrae4-c8'], blocks: [
      warn('Closed reduction does not need huge force. Slow, controlled movements that let the muscles relax work; excessive force fractures the humerus or injures the plexus (McRae ch. 8).'),
      fig('tr-sd-kocher', 'Kocher technique, steps 1 to 4: take the elbow and wrist; external rotation slowly to 70 to 90°; lift forward to the chest; internal rotate to bring the hand to the opposite shoulder.', C('8.22', '149')),
      fig('tr-sd-hippo', 'Hippocratic method: stockinged foot in the axilla as a fulcrum, traction and external rotation, then adduction.', C('8.23', '150')),
      fig('tr-sd-milch', 'Milch technique: hand on the head of the humerus, slow full abduction, then gentle external rotation and traction with lateral pressure on the head.', C('8.24', '150')),
      fig('tr-sd-stimpson', 'Stimson technique: prone, arm hanging, 4 kg at the wrist; reduces by itself in 10 to 15 minutes.', C('8.25', '151')),
      table('Which method first', ['Point', 'Guidance', 'Source'], [
        ['No clear ranking', 'Neither book ranks one method as best. Choose the one you can do gently, with good analgesia or sedation', 'McRae; Handbook'],
        ['Kocher', 'Handbook does not recommend it because of the risk of fracture; McRae describes it step by step with slow, gentle rotation only', 'Handbook; McRae (they differ)'],
        ['One person, no assistant', 'Hippocratic (foot in the axilla, with caution), or Stimson (prone, weight on the wrist, 15 to 20 minutes)', 'Handbook'],
        ['Prone and relaxed', 'Stimson (weight on the wrist) or scapular manipulation (push the scapular tip medially and down) are the prone options', 'Handbook'],
        ['Irreducible, or soft tissue in the joint', 'Open reduction', 'Handbook'],
        ['After 3 weeks or so', 'Closed reduction may fail; open reduction', 'McRae']
      ], 'Courtesy: McRae 4e ch. 8; Egol et al., Handbook of Fractures 6e, ch. 14 (Glenohumeral dislocation).'),
      table('Methods', ['Method', 'Key steps'], [
        ['Kocher', 'No traction. External rotation to resistance (70 to 90°), lift forward, internal rotation to the opposite shoulder'],
        ['Hippocratic', 'Supine; foot as a fulcrum, never as forceful counter-pressure on the ribs'],
        ['Milch', 'Supine; abduct fully overhead, then external rotation, traction and lateral pressure on the head'],
        ['Stimson', 'Prone, arm over the couch edge, 4 kg at the wrist, wait with relaxation']
      ], 'Courtesy: McRae 4e ch. 8, Closed reduction.')
    ] },
    { id: 'after', title: 'After reduction and surgery', refs: ['mcrae4-c8'], blocks: [
      facts(
        ['Repeat X-rays. Ask for abduction to 45° and external rotation power in neutral to exclude a massive cuff tear. Do not test the range of external rotation.', 'McRae ch. 8.'],
        ['Sling or collar and cuff. Rest with pendular exercises for 2 weeks, then physiotherapy.', 'McRae ch. 8.'],
        ['A significant brachial plexus palsy goes to the regional plexus service.', 'McRae ch. 8.'],
        ['All dislocations need orthopaedic follow-up for the cuff and a discussion about surgery.', 'McRae ch. 8.']
      ),
      ifthen('When is surgery needed?', [
        ['Still dislocated with neurovascular compromise', 'Urgent surgery', 'McRae ch. 8.'],
        ['Irreducible dislocation or fracture-dislocation', 'Surgery within days', 'McRae ch. 8.'],
        ['Displaced greater tuberosity fracture after reduction', 'Consider fixation: the supraspinatus is defunctioned', 'McRae ch. 8.'],
        ['Failed cuff function, young patient with acute tear', 'Ultrasound or MRI; acute repair', 'McRae ch. 8.'],
        ['Age under 35 and contact sport', 'Acute stabilisation may be offered after a first dislocation', 'McRae ch. 8.'],
        ['Recurrent after two or three dislocations', 'Elective: under 20% glenoid loss soft-tissue repair (Bankart, anchors); over 20% bony augmentation (Bristow-Latarjet)', 'McRae ch. 8.']
      ]),
      p('After about 3 weeks, closed reduction may be impossible and open reduction is needed. In the very elderly and frail a late dislocation without pain and with acceptable function may be left alone (McRae ch. 8).')
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch35', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Immobilisation', 'No difference in recurrence between sling and swathe for 3 weeks or not at all; 90% recurrence in one trial whatever the length. External rotation bracing (Itoi) gave 0% against 45% recurrence in a small study but a meta-analysis of 632 patients found no difference', 'Sling 2 weeks then pendular exercises. Handbook says 2 to 5 weeks. Length does not change the recurrence rate'],
        ['Recurrence', 'Under 20 years: about 66% (one series), athletes 82% against non-athletes 30%; in 252 patients under 35 treated with sling and physiotherapy, 55.7% redislocated by 2 years and 66.8% by 5 years, young men most at risk', 'Age under 35 and contact sport are the risk group. Same'],
        ['Glenoid bone loss', 'Old figure of 20% to 25% as "critical"; newer studies place the value for failure of arthroscopic Bankart at 13.5% to 17.3%; 25% bone loss gave 67% recurrence after Bankart. Over 17.3% and under 30%: open Latarjet considered', 'Under 20%: soft-tissue repair; over 20%: bony augmentation. Rockwood sets a lower threshold'],
        ['Immediate reduction method', 'Chapter 35 describes the injury, imaging and outcome more than the reduction manoeuvres. We could not find a step list to compare', 'Kocher, Stimson, Hippocratic as in McRae']
      ], RG10_CH(35, 'Glenohumeral Instability', 'Xinning Li, Stephen A. Parada, Josef K. Eichinger, and Richard Ma')),
      warn('Not compared: Rockwood chapter 35 does not give a reduction step list in the text we searched, so the Kocher and Stimson steps stay as McRae and Handbook.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c8'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Kocher', 'Not recommended: levering on the glenoid raises fracture risk', 'Described as a slow, gentle method with no traction'],
        ['Stimson', 'Gentle traction or 5 lb at the wrist; 15 to 20 minutes', '4 kg; 10 to 15 minutes'],
        ['Other methods', 'Scapular manipulation (prone, push the scapular tip medially and down); Milch; Hippocratic; traction and countertraction with analgesia, intra-articular block or sedation', 'Four methods; no one is better'],
        ['Immobilisation', '2 to 5 weeks; shorter over 40 years because stiffness is common; Velpeau no better than a sling for recurrence', 'Sling; pendular exercises over 2 weeks'],
        ['Surgery indications', 'First dislocation in a young active man; soft-tissue interposition; greater tuberosity over 5 mm up after reduction; glenoid rim fracture over 5 mm', 'Under 35 and contact sport; glenoid bone loss over 20% means bony surgery'],
        ['Special views', 'West Point axillary, Hill-Sachs view, Stryker notch (shows 90% of defects), CT, MRI', 'AP; CT/MRI if needed'],
        ['Nerve injury', 'Neurapraxia almost always recovers; if it persists beyond 3 months, evaluate and consider exploration', 'Plexus injury referred to the plexus service']
      ], KOVAL_CH(14, 'Glenohumeral Dislocation'))
    ] }
  ]
});

export const traumaShoulderPosterior = pack({
  id: 'trauma-shoulder-posterior-guide', title: 'Posterior and Inferior Shoulder Dislocation: Do Not Miss', place: 'traumaHumerus', updated: '2026-12-24',
  summary: 'Light-bulb sign, loss of external rotation, axillary view, reduction, reverse Hill-Sachs, luxatio erecta, scapula fractures',
  aliases: ['posterior shoulder dislocation', 'light bulb sign', 'reverse Hill-Sachs', 'luxatio erecta', 'inferior dislocation', 'seizure shoulder', 'missed dislocation', 'modified axial view', 'scapula fracture', 'glenoid fracture', 'Ideberg', 'scapulothoracic dissociation', 'floating shoulder'],
  badges: ['Rockwood ch. 35', 'McRae ch. 8'],
  basis: 'McRae 4e ch. 8 (Posterior and inferior shoulder dislocation; scapula). Cross-checked against Rockwood and Green 10e ch. 35 and the Handbook of Fractures 6e (see the cross-check sections)',
  tagline: 'No external rotation means posterior until proved otherwise. The AP film can look normal.',
  stats: [
    ['Under 10%', 'Of dislocations are posterior', 'info', 'McRae ch. 8. Handbook of Fractures gives 2% to 4%.'],
    ['60% to 80%', 'Missed at first examination', 'warn', 'Handbook of Fractures ch. 14.'],
    ['Under 1%', 'Inferior (luxatio erecta)', 'info', 'McRae ch. 8.'],
    ['3 weeks', 'Late: closed reduction may fail', 'op', 'McRae ch. 8 (anterior) and ch. 14 of the Handbook.']
  ],
  look: [
    ['Fit, electric shock or a blow to the front of the shoulder. Arm comfortable in the sling position.', 'McRae ch. 8.'],
    ['Cannot externally rotate at all.', 'McRae ch. 8.'],
    'Luxatio erecta: arm locked in the salute position, often with nerve or vessel injury'
  ],
  act: [
    ['AP: light-bulb sign. Always a modified axial (or axillary) view. CT if any doubt.', 'McRae ch. 8.'],
    ['Reduce under sedation or general anaesthetic: traction with internal rotation, flex and adduct, push head from behind, then gentle external rotation.', 'McRae ch. 8, Fig. 8.29.'],
    ['Same reassessment as anterior: X-ray, nerves, cuff.', 'McRae ch. 8.']
  ],
  flags: [
    ['A locked head: never force external rotation.', 'McRae ch. 8.'],
    ['Electrocution: cardiac arrhythmia, burns, muscle injury, compartment syndrome.', 'McRae ch. 8.']
  ],
  numbers: ['50% follow a fit or electrocution', 'Surgery if irreducible or fracture-dislocation', 'Neurovascular compromise: inpatient referral'],
  key: [
    ['A posterior dislocation cannot be excluded on the AP film alone.', 'McRae ch. 8, key point.'],
    ['Large engaging reverse Hill-Sachs lesion: splint in neutral may be tried, but recurrent instability needs surgery.', 'McRae ch. 8.'],
    ['Inferior dislocation nearly always has neurovascular compromise.', 'McRae ch. 8.']
  ],
  glance: [
    cards('Posterior signs', ['AP', 'Light-bulb sign, joint loses congruence', 'Not always obvious', 'info'], ['Axial', 'Head behind the glenoid, reverse Hill-Sachs', 'Obligatory', 'warn'], ['Exam', 'No external rotation', 'Key sign', 'warn']),
    dodont(['Order a modified axial view', 'Ask about a fit or electric shock', 'Reduce under full relaxation'], ['Rely on the AP film', 'Force external rotation', 'Forget the cuff and nerves'])
  ],
  mistakes: [
    ['Reading a normal-looking AP as no dislocation', 'Posterior dislocation is one of the most commonly missed ED diagnoses.', 'Check external rotation and get an axial view (McRae ch. 8).'],
    ['Forcing external rotation', 'Fracture of the humeral head if locked on the glenoid.', 'Traction with internal rotation first (McRae ch. 8).'],
    ['Missing an associated scapula injury', 'A floating shoulder needs a plan for the clavicle and neck.', 'CT; discuss with the shoulder team (McRae ch. 8).']
  ],
  from: 'McRae 4e ch. 8; Handbook of Fractures 6e ch. 14.',
  refs: ['rg10-ch35', 'rg10-ch33', 'koval-hof6', 'mcrae4-c8'],
  verify: ['ATLS is not among our sources.', 'McRae ch. 8 and Handbook of Fractures 6e ch. 14 were used. The scapula section is short and only from McRae ch. 8.', 'Rockwood and Green 10e ch. 35 was read for the key facts in the Rockwood section; where it differs from McRae both numbers are shown. Not every sentence of the chapter was compared.'],
  parts: [
    { id: 'post', title: 'Posterior dislocation', refs: ['mcrae4-c8'], blocks: [
      quickFig('tr-sd-post-xr', 'Posterior dislocation: A, AP radiograph with the light-bulb sign. B, the head lies behind the glenoid.', C('8.27', '153')),
      fig('tr-sd-post-axial', 'Modified axial view: the dislocated head behind the glenoid and the reverse Hill-Sachs impaction on the front of the head.', C('8.28', '153')),
      fig('tr-sd-post-red', 'Reduction of a posterior dislocation: 1 traction and internal rotation, 2 flexion and adduction, 3 direct posterior pressure, 4 external rotation.', C('8.29', '154')),
      facts(
        ['Half follow a fit or electrocution; half a direct blow from the front.', 'McRae ch. 8.'],
        ['The deformity is less dramatic than anterior. The patient cannot demonstrate any external rotation.', 'McRae ch. 8.'],
        ['Procedural sedation, sometimes general anaesthesia with muscle relaxation.', 'McRae ch. 8.']
      )
    ] },
    { id: 'inf', title: 'Inferior dislocation and scapula injuries', refs: ['mcrae4-c8'], blocks: [
      facts(
        ['Luxatio erecta follows hyperabduction. The patient holds the arm in the salute position and cannot adduct. Neurovascular compromise is invariable.', 'McRae ch. 8.'],
        ['Scapular fractures follow high-energy injury; assess with a full primary and secondary survey, as intrathoracic injuries are common. The muscles act as a splint.', 'McRae ch. 8.'],
        ['AP chest and shoulder trauma series; CT with 3D reconstruction is often needed. Closed reduction is not indicated.', 'McRae ch. 8.'],
        ['Surgery is debated. Proposed indications: severely displaced scapular neck, glenoid rim over 25% with instability, humeral head subluxation (type II), incongruent articular fractures, floating shoulder, acromial impingement.', 'McRae ch. 8.'],
        ['Scapulothoracic dissociation: a closed forequarter amputation with plexus and axillary artery injury; the scapula is displaced laterally on the chest X-ray. Check the six Ps.', 'McRae ch. 8.']
      )
    ] },
    { id: 'rockwood', title: 'Cross-check: Rockwood and Green 10e', refs: ['rg10-ch35', 'rg10-ch33', 'koval-hof6'], blocks: [
      table('Rockwood and Green against this page', ['Point', 'Rockwood and Green 10e', 'This page (McRae)'], [
        ['Missed diagnosis', 'A series found the first diagnosis missed in 73% of 150 patients because no axillary, Y view or CT was taken', 'Missed in 60% to 80% (Handbook). Same range; always get an axillary view or CT'],
        ['Look for', 'Arm in a "sling position" with little visible deformity; reverse Bankart of the glenoid and reverse Hill-Sachs of the head', 'Loss of external rotation; trough sign. Same'],
        ['Floating shoulder and scapular neck', 'Scapular neck angulation judged on the glenopolar angle; normal 41° (range 35° to 51°); 20° or less is the value usually quoted for surgery, but it is not universally accepted (chapter 33)', 'Page: glenoid rim over 25% with instability, displaced neck. Rockwood adds the angle as a measurement but warns the cut-off is not standardised']
      ], RG10_CH(35, 'Glenohumeral Instability (posterior)', 'Xinning Li, Stephen A. Parada, Josef K. Eichinger, and Richard Ma')),
      warn('Not compared: Rockwood chapter 35 posterior instability section describes treatment of recurrent instability; acute reduction steps were not compared.')
    ] },
    { id: 'koval', title: 'Cross-check: Handbook of Fractures 6e', refs: ['koval-hof6', 'mcrae4-c8'], blocks: [
      table('Handbook of Fractures against McRae', ['Point', 'Handbook of Fractures', 'McRae'], [
        ['Frequency', '2% to 4% of shoulder dislocations; 60% to 80% missed at first', 'Under 10%'],
        ['AP clues', 'Loss of elliptical overlap; vacant glenoid (anterior gap over 6 mm); trough sign (reverse Hill-Sachs, about 75%); humerus in full internal rotation', 'Light-bulb sign; loss of congruence'],
        ['Examination', 'External rotation often under 0° and forward elevation under 90°', 'No external rotation'],
        ['Surgery for reverse Hill-Sachs', '20% to 40% of head: lesser tuberosity transfer with subscapularis; over 40%: hemiarthroplasty', 'Splint in neutral if engaging; surgery for recurrent instability'],
        ['Luxatio erecta', 'Traction and countertraction in line with the arm, slowly reducing abduction; fractures and axillary artery injuries are common', 'Associated neurovascular injury and cuff injury'],
        ['After reduction', 'Sling and swathe; external rotation and deltoid isometrics; a large defect may be stabler in external rotation', 'Sling; neutral splint if engaging']
      ], KOVAL_CH(14, 'Glenohumeral Dislocation'))
    ] }
  ]
});
