import { MUST } from './trauma-musthave';

// Source for every row: Egol, Koval and Zuckerman, Handbook of Fractures 6e, the chapter named in each entry. Own wording.

MUST['trauma-clavicle-guide'] = {
  ch: 11, chTitle: 'Clavicle Fractures',
  diff: [['Nonunion', '0.1% to 13%; 85% middle third.', 'Completely displaced fractures treated without surgery: nonunion 15% to 24% (the page cross-check also lists 10%).']],
  comp: [
    ['Nonunion', 'Range 0.1% to 13%; 85% in the middle third. Risks: open wound, large displacement, soft tissue in the gap, refracture, too short a period of immobilisation, primary open fixation.'],
    ['Malunion', 'Bump and shortening; shortening goes with poorer DASH scores at 1 year.'],
    ['Nerve and vessel injury', 'Uncommon. Comes from the injury or from callus pressing on the plexus or subclavian vessels. Superior plating puts the subclavian vessels at risk.'],
    ['Post-traumatic arthritis', 'After fractures or injuries reaching the AC or SC joint.'],
    ['Hardware problems', 'Intramedullary pins can migrate and erode the skin laterally, so they need regular X-rays and a second operation to remove them.']
  ],
  extra: [{ title: 'Operate for sure if', items: ['Open fracture.', 'Nerve or vessel compromise.', 'Skin tenting that may turn into an open fracture.', 'Grey zone: over 100% displacement, a Z-shaped comminuted piece, shortening over 1 to 2 cm, or a type II distal fracture. Discuss with the patient; most still unite.'] }],
  rehab: [['rehab-fx-clavicle-guide', 'Rehab: clavicle fracture']]
};

MUST['trauma-ac-joint-guide'] = {
  ch: 12, chTitle: 'Acromioclavicular and Sternoclavicular Joint Injuries',
  comp: [
    ['Coracoclavicular ossification', 'Common on X-ray; not linked to more disability.'],
    ['Distal clavicle osteolysis', 'Chronic dull ache and weakness.'],
    ['AC arthritis', 'Later pain over the joint after injury or surgery.']
  ],
  rehab: [['rehab-fx-clavicle-guide', 'Rehab: shoulder girdle fracture'], ['rehab-ex-shoulder-guide', 'Shoulder exercises']]
};

MUST['trauma-shoulder-dislocation-guide'] = {
  ch: 14, chTitle: 'Glenohumeral Dislocation',
  comp: [
    ['Recurrent anterior dislocation', 'The commonest complication. At 20 years old 80% to 92% (less in non-athletes); at 30 years 60%; at 40 years 10% to 15%. Most recur in the first 2 years, more in men. Age at first dislocation matters most; the type or length of immobilisation does not change the rate.'],
    ['Bone lesions', 'Hill-Sachs lesion (humeral head) and glenoid rim fracture; large defects change the plan to surgery.'],
    ['Nerve injury', 'Axillary nerve is the one to test before and after reduction. Posterior dislocation: axillary or infraspinatus branch, less common than anterior.'],
    ['Fractures with posterior dislocation', 'Posterior glenoid rim, tuberosities, humeral head and shaft; recurrence is higher with large anteromedial head defects or large posterior glenoid fractures.'],
    ['Inferior dislocation', 'Nerve and vessel injury is present in nearly all, but usually recovers after reduction.']
  ],
  rehab: [['rehab-path-bankart-guide', 'Rehab: Bankart repair and instability'], ['rehab-path-posterior-guide', 'Rehab: posterior instability']]
};

MUST['trauma-shoulder-posterior-guide'] = {
  ch: 14, chTitle: 'Glenohumeral Dislocation',
  comp: [
    ['Recurrence', 'Higher with atraumatic posterior dislocation, large anteromedial head impaction defects and large posterior glenoid fractures; these may need surgery.'],
    ['Associated fractures', 'Posterior glenoid rim, tuberosities, humeral head and shaft.'],
    ['Nerve injury', 'Less common than with anterior dislocation: axillary nerve in the quadrangular space, and the nerve to infraspinatus at the spinoglenoid notch.'],
    ['Anterior subluxation', 'Overtightened posterior structures push the head forwards and limit flexion, adduction and internal rotation.']
  ],
  rehab: [['rehab-path-posterior-guide', 'Rehab: posterior instability']]
};

MUST['trauma-prox-humerus-guide'] = {
  ch: 15, chTitle: 'Proximal Humerus Fractures',
  comp: [
    ['Vascular injury', '5% to 6%; axillary artery above the anterior circumflex. Rich collaterals can hide it, and older atherosclerotic patients are at more risk.'],
    ['Nerve injury', 'Brachial plexus 6%. Axillary nerve is most at risk in anterior fracture-dislocation. A complete axillary palsy not improving by 2 to 3 months needs EMG and possibly exploration.'],
    ['Chest injury', 'Intrathoracic dislocation after surgical neck fracture-dislocation; rule out pneumothorax and haemothorax.'],
    ['Heterotopic ossification', 'Uncommon; seen with old unreduced fracture-dislocations, repeated closed reduction attempts and deltoid-split approaches.'],
    ['Stiffness', 'Reduce it with early supervised therapy; recalcitrant cases may need open release.'],
    ['Osteonecrosis', '3% to 14% of three-part, 4% to 34% of four-part fractures, and a high rate after anatomic neck fractures.'],
    ['Nonunion', 'Displaced two-part surgical neck with soft tissue in the gap, excess traction, poor bone, weak fixation, infection. Treat with ORIF with or without graft, or replacement.'],
    ['Malunion', 'Tuberosity impingement under the acromion. Restore the medial cortical support (anatomic reduction, oblique inferomedial locking screws, or a strut graft).']
  ],
  rehab: [['rehab-fx-prox-humerus-guide', 'Rehab: proximal humerus fracture']]
};

MUST['trauma-humeral-shaft-guide'] = {
  ch: 16, chTitle: 'Humeral Shaft Fractures',
  diff: [['Radial nerve palsy', 'Up to 22% of fractures.', 'After ORIF, radial palsy 2% to 5%, usually neurapraxia. In one large series primary palsy was present in 11%.']],
  comp: [
    ['Radial nerve palsy', 'Up to 22%. Commonest with middle-third fractures; best known with the distal-third Holstein-Lewis type. Mostly neurapraxia or axonotmesis and recovers in 3 to 4 months. Explore late (after 3 to 4 months) if there is no sign of recovery on EMG or nerve conduction. A palsy that appears during reduction does not clearly need early surgery.']
  ],
  extra: [
    { title: 'Examine and image', items: ['Check radial nerve function (wrist and finger extension, thumb extension, dorsal first web sensation) before any splinting or manipulation, and write it down. With big swelling, repeat neurovascular checks and consider compartment pressures.', 'Open or closed: small wounds must be separated from open fractures.', 'AP and lateral of the whole humerus including shoulder and elbow. Rotate the patient, not the arm (transthoracic lateral), because turning the arm only rotates the distal fragment. Traction films help in badly displaced or comminuted fractures. CT, bone scan or MRI are rarely needed except for a suspected pathological fracture.'] },
    { title: 'Describe the fracture', items: ['Open or closed; level (proximal, middle, distal third); displaced or not; pattern (transverse, oblique, spiral, segmental, comminuted); bone quality (normal, osteopenic, pathological); joint extension. Then add the AO/OTA type (Fracture and Dislocation Compendium).', 'Pattern follows the force: bending gives transverse, torsion gives spiral, torsion plus bending gives oblique with a butterfly fragment.'] }
  ],
  after: ['Start hand and wrist motion straight after surgery; start shoulder and elbow motion as pain settles.'],
  rehab: [['rehab-fx-arm-shaft-guide', 'Rehab: humeral shaft fracture']]
};

MUST['trauma-distal-humerus-guide'] = {
  ch: 17, chTitle: 'Distal Humerus',
  comp: [
    ['Volkmann ischaemic contracture', 'Rare; comes from an unrecognised compartment syndrome. Keep a high suspicion, elevate, repeat neurovascular checks, measure pressures if unsure.'],
    ['Loss of elbow motion', 'The rule after any elbow fracture. Extension is lost to callus in the olecranon fossa, flexion to capsular contracture or heterotopic bone.'],
    ['Post-traumatic arthritis', 'From the articular injury and from failure to restore congruity.'],
    ['Failure of fixation', 'Related to comminution, stability of fixation and how well the construct is protected after surgery.'],
    ['Nerve injury', 'Up to 15%; the ulnar nerve is hurt most often during the exposure.'],
    ['Olecranon osteotomy nonunion', '5% to 15%.'],
    ['Condylar fractures', 'Lateral: malreduction gives cubitus valgus and a late ulnar palsy needing transposition. Medial: trochlear groove incongruity, arthritis, ulnar symptoms, cubitus varus.']
  ],
  after: ['Start motion as early as the patient tolerates unless fixation is tenuous; long immobilisation increases loss of extension.'],
  rehab: [['rehab-ex-elbow-guide', 'Elbow exercises and stiffness']]
};

MUST['trauma-elbow-dislocation-guide'] = {
  ch: 18, chTitle: 'Elbow Dislocation',
  comp: [
    ['Stiffness', 'Usual after any dislocation. Do not immobilise for more than about 2 weeks.'],
    ['Nerve injury', 'Ulnar nerve most often. Observe a deficit present at injury. Worsening after manipulation or severe pain in the nerve territory means explore and decompress. No recovery by 3 months: EMG and explore. Late ulnar neuropathy goes with loss of extension and scar in the cubital tunnel.'],
    ['Vascular injury', 'Brachial artery. Reduce at once to restore flow; if the hand is still poorly perfused after reduction, angiography and repair.'],
    ['Compartment syndrome', 'From massive swelling. Elevate, avoid hyperflexion, repeat neurovascular checks, measure pressures, fasciotomy if needed.'],
    ['Persistent instability', 'Rare for an isolated posterior dislocation; more likely with coronoid and radial head fractures (terrible triad). May need ligament repair, fixation, radial head replacement or a hinged fixator.']
  ],
  rehab: [['rehab-ex-elbow-guide', 'Elbow exercises and stiffness']]
};

MUST['trauma-olecranon-guide'] = {
  ch: 19, chTitle: 'Olecranon',
  comp: [
    ['Symptomatic hardware', 'Up to 80%; removal needed in 34% to 66%. Fewer with pre-contoured locked plates and intramedullary nails.'],
    ['Pin migration', 'About 15% (tension band wires).'],
    ['Ulnar neuritis', '2% to 12%.'],
    ['Heterotopic ossification', '2% to 13%.'],
    ['Infection / hardware failure / nonunion', 'Infection 0% to 6%; hardware failure 1% to 5%; nonunion about 5%.'],
    ['Loss of elbow motion', 'Up to 50%, mostly extension, though most patients notice little limitation.']
  ],
  rehab: [['rehab-ex-elbow-guide', 'Elbow exercises and stiffness']]
};

MUST['trauma-radial-head-guide'] = {
  ch: 20, chTitle: 'Radial Head',
  extra: [{ title: 'Examine and image', items: ['Check for tenderness and effusion over the radial head. Always examine the wrist and the distal radioulnar joint: tenderness there suggests an Essex-Lopresti injury (radial head fracture with interosseous membrane and DRUJ disruption).', 'Test the medial collateral ligament, especially in Mason IV (valgus instability); this may be hard in the acute setting.', 'Aspirate the haemarthrosis from the lateral side and inject lidocaine; this eases pain and lets you test passive motion for a mechanical block.', 'AP and lateral elbow, plus the Greenspan radial head-capitellum view (forearm neutral, beam 45 degrees cephalad). A positive fat pad sign (posterior more sensitive) hints at an occult fracture. CT for comminution or displacement when planning surgery.', 'Mason: I undisplaced; II marginal fracture with displacement (impaction, depression, angulation); III comminuted, whole head; IV with elbow dislocation. Then the AO/OTA type.'] }],
  comp: [
    ['Elbow contracture', 'Follows all elbow trauma. A hard end-point can mean mature contracture, impinging implants or heterotopic bone. Physiotherapy has not been shown to improve long-term results after simple injuries.'],
    ['Heterotopic ossification', 'Risks: floating elbow, repeated elbow surgery, delayed surgery, long immobilisation. Indomethacin or radiotherapy prevention is controversial.'],
    ['Wrist pain', 'Think of a missed interosseous ligament, DRUJ or TFCC injury, especially in Mason III or IV when excision is planned. Proximal migration of the radius may need a radioulnar synostosis.'],
    ['Post-traumatic arthritis', 'Joint incongruity or loose osteochondral fragments.'],
    ['CRPS', 'Can follow operative or non-operative care.'],
    ['Chronic instability', 'Rare; a missed fracture-dislocation with unaddressed ligament injury.']
  ],
  after: ['With stable fixation, start active or assisted flexion-extension and rotation early; immobilise for no more than 5 to 7 days.'],
  rehab: [['rehab-ex-elbow-guide', 'Elbow exercises and stiffness']]
};

MUST['trauma-both-bones-guide'] = {
  ch: 21, chTitle: 'Radius and Ulna Shaft Fractures',
  extra: [{ title: 'Examine and image (forearm shaft)', items: ['Feel radial and ulnar pulses and test median, radial and ulnar nerves. The ulna border is subcutaneous, so even a small wound can mean an open fracture.', 'Unrelenting pain, tense forearm or pain on passive finger stretch means compartment syndrome until proved otherwise: measure pressures, urgent fasciotomy if confirmed.', 'AP and lateral of the forearm, plus the wrist and the elbow on the same films to catch Monteggia or Galeazzi. The radial head must line up with the capitellum on every view.', 'Describe it: open or closed, level, comminuted or segmental, displacement, angulation, rotation; then the AO/OTA type.'] }],
  comp: [
    ['Malunion', 'Rotation or radial bow not restored, so pronation and supination are lost and painful. Treat with osteotomy, or distal ulna shortening for ulnocarpal impaction.'],
    ['Nonunion', 'Uncommon with stable fixation, mostly from infection or technique errors; may need graft or revision fixation.'],
    ['Infection', '3% after plating. Drain, debride, irrigate, culture, give antibiotics; stable fixation can stay because most fractures still unite.'],
    ['Compartment syndrome', 'Measure pressure if suspected, fasciotomy if confirmed; assess all three forearm compartments and the carpal tunnel.'],
    ['Nerve and artery injury', 'Usually iatrogenic or from gunshot. Observe a palsy for 3 months, then explore if no return. Superficial radial nerve is at risk under the brachioradialis in the anterior approach.']
  ],
  rehab: [['rehab-hand-wrist-guide', 'Rehab: hand and wrist']]
};

MUST['trauma-monteggia-guide'] = {
  ch: 21, chTitle: 'Radius and Ulna Shaft Fractures',
  comp: [
    ['Nonunion', 'Seen most often with Bado type II.'],
    ['Nerve injury', 'Most often Bado II and III: radial and median nerves and the posterior and anterior interosseous branches; also from rough traction during reduction. Explore if no recovery after 3 months.'],
    ['Radial head instability', 'Uncommon after anatomic ulna reduction. Redislocation under 6 weeks with a poor ulna reduction: re-fix the ulna and open the radial head. After 6 weeks: radial head replacement and ligament reconstruction.']
  ],
  after: ['Galeazzi, DRUJ stable after fixation: early motion. DRUJ unstable: long arm splint or cast in supination 4 to 6 weeks; bury and remove large DRUJ pins at 6 to 8 weeks.'],
  rehab: [['rehab-ex-elbow-guide', 'Elbow exercises and stiffness']]
};

MUST['trauma-dr-fracture-guide'] = {
  ch: 22, chTitle: 'Distal Radius Fractures',
  comp: [
    ['Median nerve dysfunction', 'Complete palsy with no improvement after reduction: explore (rare). Worse after reduction: loosen the splint, wrist to neutral; if no better, consider carpal tunnel release. Incomplete palsy in a fracture needing surgery is a relative reason to release the tunnel.'],
    ['Malunion or nonunion', 'From poor reduction or fixation; may need osteotomy with graft. In the elderly, a malunion without functional problem is the rule.'],
    ['Post-traumatic arthritis', 'From joint surface injury and from screws that enter the radiocarpal joint. A tilted lateral view shows the joint surface and screw tips better.'],
    ['Stiffness of fingers, wrist, elbow', 'Worse with long immobilisation or an external fixator; start therapy for digits and elbow on day 1.'],
    ['Tendon rupture', 'Extensor pollicis longus is the usual one, early or late, even after cast treatment, from poor blood supply and rubbing on callus. Dorsal plates can also irritate tendons.'],
    ['External fixator problems', 'CRPS, pin tract infection, stiffness, fracture through a pin site, radial sensory neuritis; use open pin placement to see the superficial radial nerve.']
  ],
  rehab: [['rehab-fx-distal-radius-guide', 'Rehab: distal radius fracture']]
};

MUST['trauma-scaphoid-guide'] = {
  ch: 23, chTitle: 'Wrist Fractures',
  comp: [
    ['Delayed union, nonunion, malunion', 'More frequent with delayed treatment and proximal-pole fractures; may need fixation with bone graft.'],
    ['Osteonecrosis', 'Especially proximal pole, because the blood supply is fragile.'],
    ['Nerve branch injury', 'Dorsal sensory branch of the radial nerve (dorsal approach) and palmar cutaneous branch of the median nerve (palmar approach).']
  ],
  rehab: [['rehab-hand-wrist-guide', 'Rehab: hand and wrist']]
};

MUST['trauma-perilunate-guide'] = {
  ch: 23, chTitle: 'Wrist Fractures',
  comp: [
    ['Median neuropathy', 'Carpal tunnel compression; release if needed.'],
    ['Post-traumatic arthritis', 'From the injury or retained fragments and cartilage damage.'],
    ['Chronic perilunate injury', 'Untreated or inadequately treated injury gives chronic pain, instability, deformity, tendon rupture and nerve symptoms. Repair may still work, but after a delay of 1 to 2 months salvage (proximal row carpectomy or fusion) may be needed.'],
    ['Recurrent scapholunate instability', 'May progress to DISI and SLAC wrist; options are ligament augmentation, intercarpal fusion, proximal row carpectomy or wrist fusion.']
  ],
  rehab: [['rehab-hand-wrist-guide', 'Rehab: hand and wrist']]
};

MUST['trauma-metacarpal-guide'] = {
  ch: 24, chTitle: 'Fractures and Dislocations of the Hand',
  extra: [{ title: 'Hand fracture basics (all metacarpal and phalanx fractures)', items: ['History: age, dominant hand, job, illnesses, mechanism (crush, twist, bite), time of injury, contamination (farm, dirty water, bite), treatment so far.', 'Examine: capillary refill under 2 seconds, two-point discrimination (normal 5 mm) and muscle testing, rotation, motion with a goniometer. Judge rotation by the next distal segment with the joint flexed to 90 degrees, by comparing nail alignment, and by watching active finger flexion beside the normal hand. In an unconscious patient use the tenodesis effect. Normally all four fingers point to the scaphoid tubercle.', 'X-rays: PA, lateral and oblique, with the injured digit seen on its own so others do not overlap it.', 'Open fractures (Swanson, Szabo, Anderson): type I clean, under 24 hours, healthy patient; infection 1.4%. Type II gross contamination, bite, farm or water injury, delay over 24 hours or serious illness; infection 14%. Primary fixation does not raise infection risk in either type; close type I primarily, delay closure for some type II.'] }],
  comp: [
    ['Malunion', 'Angulation upsets the balance of the small hand muscles and leaves prominent metacarpal heads in the palm that hurt on grip. Rotation and angulation of the 2nd and 3rd metacarpals cause the most functional and cosmetic trouble, so keep near-anatomic alignment.'],
    ['Nonunion', 'Uncommon; with extensive soft tissue injury, bone loss or contaminated open fractures. May need debridement, graft or flap cover.'],
    ['Infection', 'Grossly contaminated wounds (farm, water, bite) need meticulous debridement and antibiotics chosen for the setting, with possible delayed closure.']
  ],
  rehab: [['rehab-hand-wrist-guide', 'Rehab: hand and wrist']]
};

MUST['trauma-pelvic-ring-guide'] = {
  ch: 25, chTitle: 'Pelvis Fractures',
  comp: [
    ['Infection', '0% to 25%; a wound infection does not rule out a good result. Morel-Lavallee (closed degloving) lesions raise the risk if a posterior approach is used; percutaneous posterior fixation lowers it.'],
    ['Thromboembolism', 'Torn pelvic veins plus immobility make DVT a major risk.'],
    ['Malunion', 'Rare but disabling: chronic pain, leg length difference, gait trouble, difficulty sitting, back pain, pelvic outlet obstruction.'],
    ['Nonunion', 'Rare, more in the young (average age 35); pain, gait change, nerve root irritation. Needs stable fixation and graft.'],
    ['Death', 'Stable patients 3%; unstable patients 38%. Lateral compression: head injury is the main cause of death; AP compression: pelvic and visceral injury; vertical shear: 25% die.']
  ],
  rehab: [['rehab-fx-pelvis-spine-guide', 'Rehab: pelvis and spine fractures']]
};

MUST['trauma-acetabulum-guide'] = {
  ch: 26, chTitle: 'Acetabulum Fractures',
  diff: [['Sciatic palsy after surgery', 'Kocher-Langenbeck 16% to 33% (mostly peroneal division).', 'A large series (1,045 patients): new or worse sciatic palsy after surgery in 5%; 9.5% operated prone versus 1.5% lateral; persistent motor palsy 3.1% prone and 0.3% lateral.']],
  comp: [
    ['Wound infection', 'Higher with abdominal or pelvic visceral injury and with closed degloving; haematoma is frequent.'],
    ['Sciatic nerve palsy', 'Kocher-Langenbeck with long or forceful traction: usually the peroneal division, 16% to 33%.'],
    ['Femoral nerve palsy', 'Traction in the ilioinguinal approach, rarely lacerated by an anterior column fracture.'],
    ['Superior gluteal nerve', 'Most exposed at the greater sciatic notch; injury paralyses the abductors and is severely disabling.'],
    ['Heterotopic ossification', '3% to 69%; highest after the extended iliofemoral approach, then Kocher-Langenbeck; lowest after ilioinguinal. Highest risk is a young man with muscle stripped. Use indomethacin or radiation for posterior and extended approaches.'],
    ['Ilioinguinal approach specific', 'Lateral femoral cutaneous nerve numbness 23%, haematoma 5%, infection 2%, direct hernia 1%, external iliac artery thrombosis 1%.']
  ],
  after: ['Thromboprophylaxis: drugs plus compression devices and stockings; IVC filter if drugs cannot be used.', 'Get out of bed as soon as the other injuries allow, with chest physiotherapy and incentive spirometry.', 'No full weight-bearing until X-rays show union, usually 8 to 12 weeks.'],
  rehab: [['rehab-fx-pelvis-spine-guide', 'Rehab: pelvis and spine fractures']]
};

MUST['trauma-hip-fracture-guide'] = {
  ch: 29, chTitle: 'Femoral Neck Fractures (and ch. 30 Intertrochanteric)',
  extra: [{ title: 'Examine and image', items: ['Displaced neck fracture: cannot walk, leg short and externally rotated. Impacted or stress fractures may show no deformity and the patient may bear weight; clues are groin pain and pain on axial compression. Check hip movement, groin tenderness and the whole secondary survey.', 'History in the elderly: why did they fall (blackout, syncope, chest pain), medical illness, earlier hip pain (pathological fracture), and walking ability before the injury. These decide treatment and disposition.', 'Views: AP pelvis plus AP and cross-table lateral of the hip. Never a frog-leg lateral. A doctor-assisted internal rotation view clarifies the pattern.'] }],
  diff: [
    ['Neck: nonunion and osteonecrosis', 'Nonunion up to 5% undisplaced, 25% displaced; osteonecrosis up to 10% and 30%.', 'One series: undisplaced nonunion or redisplacement 2.7%, osteonecrosis 4.5%; displaced 15.4% and 11.1%. Osteonecrosis is quoted widely as 10% to 40%; another series 16% undisplaced and 27.6% displaced.'],
    ['Intertrochanteric: lag screw cut-out', 'Fixation failure up to 20% in unstable patterns.', 'Cut-out 3% to 5% in current studies, linked to poor reduction and screw position.']
  ],
  comp: [
    ['Nonunion (neck)', 'Usually obvious by 12 months: groin or buttock pain, pain on extension or weight-bearing. Up to 5% of undisplaced and 25% of displaced fractures. Elderly: replacement; young: proximal femoral osteotomy.'],
    ['Osteonecrosis (neck)', 'Up to 10% of undisplaced and 30% of displaced fractures; groin, buttock or thigh pain. Not every case collapses; treat by symptoms.'],
    ['Loss of fixation (intertrochanteric)', 'Varus collapse and lag screw cutout, up to 20% in unstable patterns, usually within 3 months. Causes: off-centre screw in the head (commonest), a second reamed channel, an unstable reduction, collapse beyond the sliding range of the device.']
  ],
  after: ['Early mobilisation with weight-bearing as tolerated after intertrochanteric fixation.'],
  rehab: [['rehab-fx-hip-guide', 'Rehab: hip fracture']]
};

MUST['trauma-hip-dislocation-guide'] = {
  ch: 27, chTitle: 'Hip Dislocations (and ch. 28 Femoral Head Fractures)',
  diff: [['Osteonecrosis and timing', '5% to 40%, risk rising after about 6 to 24 hours.', 'Reduced within 6 hours: 0% to 10%. Reduction after 12 hours raises the risk 5.6 times (systematic review).']],
  comp: [
    ['Osteonecrosis', '5% to 40%; risk rises with time to reduction (over 6 to 24 hours) and with repeated reduction attempts. May show only years later.'],
    ['Post-traumatic arthritis', 'The commonest long-term problem; much higher with acetabular fracture or a chondral fracture of the head. Risk factors with head fracture: indentation over 4 mm and osteonecrosis.'],
    ['Recurrent dislocation', 'Under 2%. Low femoral anteversion favours posterior recurrence, high anteversion anterior recurrence.'],
    ['Sciatic nerve injury', '10% to 20%; 40% to 50% recover fully. Do EMG at 3 to 4 weeks as a baseline; consider surgery if no recovery by 1 year. Nerve palsy appearing after closed reduction means the nerve is probably trapped: explore.'],
    ['Femoral nerve or vessel injury', 'Reported with anterior dislocations.'],
    ['Pipkin fractures', 'Types I and II have the prognosis of a simple dislocation (osteonecrosis 1% to 10% if reduced within 6 hours). Type III is poor, about 50% osteonecrosis. Type IV is like an acetabular fracture without head fracture.']
  ],
  rehab: [['rehab-fx-hip-guide', 'Rehab: hip fracture and dislocation']]
};

MUST['trauma-femoral-shaft-guide'] = {
  ch: 32, chTitle: 'Femoral Shaft Fractures',
  extra: [{ title: 'Assess and image', items: ['More than 1 litre of blood can be lost into the thigh: check haemodynamic stability whatever else is injured. A low-energy cause should make you think of a pathological fracture.', 'Associated injuries in 5% to 15% (spine, pelvis, same-leg injuries). In closed fractures, ligament and meniscal injury of the same knee is present in about 50%.', 'AP and lateral of the whole femur, hip and knee, plus an AP pelvis. Look for pattern, bone quality, bone loss, comminution, air in soft tissue and shortening. Look hard at the neck and trochanteric region for an associated neck fracture, and review any abdominal or pelvic CT for acetabulum or neck injury.', 'Describe: open or closed, level (proximal, middle, distal), isthmic or not, pattern, comminution, angulation or rotation, shortening. Winquist and Hansen grades the comminution (0 to IV).'] }],
  comp: [
    ['Nerve injury', 'Uncommon (nerves are surrounded by muscle); mostly traction or compression during surgery.'],
    ['Vascular injury', 'Femoral artery can be tethered at the adductor hiatus.'],
    ['Compartment syndrome', 'Only with major bleeding: pain out of proportion, tense thigh, medial thigh numbness (saphenous), painful passive quadriceps stretch.'],
    ['Infection', 'Under 1% in closed fractures; higher with open nailing. Gustilo I, II, IIIA have low infection risk with nailing; IIIB and IIIC have a higher risk whatever the method.'],
    ['Refracture', 'Vulnerable during early callus and after hardware removal.']
  ],
  after: ['Out of bed early and start knee motion early.', 'Weight-bearing depends on associated injuries, soft tissue state, implant type and fracture level.'],
  rehab: [['rehab-fx-femoral-shaft-guide', 'Rehab: femoral shaft fracture']]
};

MUST['trauma-distal-femur-guide'] = {
  ch: 33, chTitle: 'Distal Femur Fractures',
  comp: [
    ['Fixation failure', 'Nonunion, poor bone, a patient who does not follow aftercare, or poor planning and execution.'],
    ['Malunion', 'Mostly from malalignment at surgery; varus is the commonest. In extension it can hyperextend the knee; in flexion it blocks full extension. Osteotomy if disabling.'],
    ['Nonunion', 'Infrequent (rich blood supply, cancellous bone); more in the elderly.'],
    ['Post-traumatic arthritis', 'Joint surface not restored, especially in the young, or cartilage injury at impact.'],
    ['Infection', 'Open fractures need meticulous, sometimes serial, debridement and wash-out.']
  ],
  rehab: [['rehab-ex-knee-guide', 'Knee exercises and stiffness']]
};

MUST['trauma-knee-dislocation-guide'] = {
  ch: 34, chTitle: 'Knee Dislocation (Femorotibial)',
  comp: [
    ['Stiffness', 'The commonest complication, from scar and tight capsule. Balance enough immobilisation for stability against motion; lyse adhesions if severe.'],
    ['Instability', 'Redislocation is uncommon after ligament reconstruction and adequate immobilisation.'],
    ['Popliteal artery injury', 'Recognition is critical. Late thrombosis from intimal injury can appear 24 to 72 hours later, so keep repeating the pulse and perfusion checks and image early when in doubt.']
  ],
  rehab: [['rehab-path-pcl-guide', 'Rehab: PCL and multiligament injury'], ['rehab-ex-knee-guide', 'Knee exercises and stiffness']]
};

MUST['trauma-patella-guide'] = {
  ch: 35, chTitle: 'Patella and Extensor Mechanism Injuries',
  comp: [
    ['Infection', 'Uncommon; linked to open injuries needing serial debridement.'],
    ['Fixation failure', 'More in osteoporotic bone or when compression at the fracture is not achieved.'],
    ['Refracture', '1% to 5%.'],
    ['Nonunion', 'About 2%; most keep good function. Partial patellectomy for painful nonunion; revision fixation in the young and active.'],
    ['Osteonecrosis (proximal fragment)', 'With larger initial displacement; observe, as it revascularises.'],
    ['Patellar dislocation', 'Redislocation is higher if under 20 at first episode; recurrence is an indication for surgery. Stiffness from long immobilisation or surgical scar (arthrofibrosis); patellofemoral pain from retinacular or cartilage injury.']
  ],
  extra: [
    { title: 'Examine and image (patella fracture)', items: ['Rule out an open fracture: CT showing air in the joint proves it, and it is a surgical urgency.', 'Test active knee extension (after aspirating the haemarthrosis or injecting local anaesthetic) to see whether the retinaculum is intact.', 'In high-energy injury examine and X-ray the ipsilateral hip, femur, tibia and ankle.', 'AP and lateral first. A bipartite patella (8% of people, superolateral, smooth edges, bilateral in 50%) can be mistaken for a fracture. Sunrise (axial) view shows marginal and osteochondral fractures but is hard to get acutely. CT shows the pattern, marginal and loose fragments.'] },
    { title: 'Describe the fracture', items: ['Open or closed, undisplaced or displaced, and pattern: stellate, comminuted, transverse, vertical (marginal), polar or osteochondral; then the AO/OTA type.'] }
  ],
  rehab: [['rehab-path-patellofemoral-guide', 'Rehab: patellofemoral problems'], ['rehab-ex-knee-guide', 'Knee exercises and stiffness']]
};

MUST['trauma-extensor-mechanism-guide'] = {
  ch: 35, chTitle: 'Patella and Extensor Mechanism Injuries',
  comp: [
    ['Quadriceps tendon repair', 'Rerupture, persistent quadriceps weakness and atrophy, loss of knee flexion, infection.']
  ],
  rehab: [['rehab-ex-knee-guide', 'Knee exercises and stiffness']]
};

MUST['trauma-tibial-plateau-guide'] = {
  ch: 36, chTitle: 'Tibial Plateau Fractures',
  comp: [
    ['Arthrofibrosis (stiffness)', 'Common. From injury, surgical dissection, retinacular injury, scar and immobility; more in high-energy injury.'],
    ['Infection', 'Often from badly timed incisions through bad skin and wide dissection; more in high-energy and open injuries.'],
    ['Compartment syndrome', 'Keep a high suspicion, repeat neurovascular exams (especially if the patient is unconscious), measure pressures if needed, and do a four-compartment fasciotomy of the leg without delay.']
  ],
  rehab: [['rehab-fx-tibial-plateau-guide', 'Rehab: tibial plateau fracture']]
};

MUST['trauma-tibial-shaft-guide'] = {
  ch: 37, chTitle: 'Tibia and Fibula Shaft Fractures',
  comp: [
    ['Malunion', 'Any deformity outside the accepted range; seen with cast treatment and metaphyseal fractures.'],
    ['Nonunion', 'High-velocity injury, open Gustilo III, infection, intact fibula, weak fixation, large initial displacement.'],
    ['Infection', 'Most often after open fractures.'],
    ['Soft tissue loss', 'Cover delayed beyond 7 to 10 days in open fractures goes with more infection; local rotational or free flap may be needed.'],
    ['Knee and ankle stiffness', 'Can follow cast treatment.'],
    ['Anterior knee pain', 'The commonest complication of tibial nailing.'],
    ['Hardware breakage', 'Nail and locking screw breakage depends on nail size (and union).']
  ],
  rehab: [['rehab-fx-tibial-shaft-guide', 'Rehab: tibial shaft fracture']]
};

MUST['trauma-ankle-fracture-guide'] = {
  ch: 38, chTitle: 'Rotational Ankle Fractures',
  comp: [
    ['Nonunion', 'Rare; usually the medial malleolus. Symptomatic: fix, stimulate, or excise the fragment.'],
    ['Malunion', 'Lateral malleolus short and malrotated. A widened medial clear space and a large posterior malleolar fragment predict a poor result. Medial malleolus can heal long and leave instability.'],
    ['Wound problems', 'Skin edge necrosis about 3%. Lower risk with little swelling, no tourniquet and gentle technique. Operating through fracture blisters or abrasions more than doubles the complication rate.'],
    ['Infection', 'Over 2% of closed fractures. A stable implant stays until union, even with deep infection; serial debridement, arthrodesis as salvage.'],
    ['Post-traumatic arthritis', 'From injury, altered mechanics or inadequate reduction; rare after anatomic reduction.'],
    ['CRPS', 'Rare; anatomic reduction and early return to function reduce it.'],
    ['Loss of reduction', 'Reported in 25% of unstable ankle injuries treated without surgery.']
  ],
  rehab: [['rehab-fx-ankle-guide', 'Rehab: ankle fracture'], ['rehab-ex-ankle-guide', 'Ankle exercises']]
};

MUST['trauma-pilon-fracture-guide'] = {
  ch: 38, chTitle: 'Rotational Ankle Fractures (pilon section)',
  comp: [
    ['Soft tissue slough, necrosis, haematoma', 'From the injury plus rough handling. Avoid stripping and skin closure under tension; spanning external fixation and minimally invasive surgery reduce it. May need secondary closure, graft or flap.'],
    ['Nonunion', 'About 5% whatever the treatment; from comminution, bone loss, poor blood supply, infection.'],
    ['Malunion', 'From poor reduction, early fixator removal then collapse, or early weight-bearing; up to 25% with external fixation.'],
    ['Infection', 'With open injuries and devitalised soft tissue, and high with early surgery in poor skin; later seen as osteomyelitis, malunion or nonunion.'],
    ['Post-traumatic arthritis', 'More with severe articular comminution, which is why anatomic joint restoration matters.']
  ],
  rehab: [['rehab-fx-ankle-guide', 'Rehab: ankle and pilon fracture']]
};

MUST['trauma-calcaneus-guide'] = {
  ch: 39, chTitle: 'Calcaneus Fractures',
  comp: [
    ['Wound breakdown or necrosis', 'Commonest at the corner of the incision. Needs careful soft tissue technique; treat with dressings, graft or flap.'],
    ['Osteomyelitis', 'With complex injuries and diabetes.'],
    ['Subtalar or calcaneocuboid arthritis', 'Can occur even after anatomic reduction. Injections or orthoses first; subtalar or triple arthrodesis later.'],
    ['Heel widening', 'Lateral impingement on peroneal tendons or fibula; wall resection or hardware removal.'],
    ['Stiff subtalar joint', 'Common after both operative and non-operative care.'],
    ['Sural nerve injury', 'Up to 15% of operations through a lateral approach.'],
    ['Chronic heel pain, CRPS', 'Many patients have disabling pain and cannot return to work.']
  ],
  after: ['After fixation: early supervised subtalar motion, non-weight-bearing 8 to 12 weeks, full weight-bearing by 3 months.'],
  rehab: [['rehab-ex-ankle-guide', 'Ankle exercises']]
};

MUST['trauma-talus-guide'] = {
  ch: 40, chTitle: 'Talus Fractures',
  extra: [{ title: 'Examine and image', items: ['Painful foot and ankle motion, crepitus, hindfoot swelling, tenderness over the talus and subtalar joint. Talar neck and body fractures often come with other foot and ankle fractures: look for them.', 'AP, mortise and lateral ankle plus AP, lateral and oblique foot. Canale view (ankle in full equinus, foot pronated 15 degrees, beam 15 degrees cephalad) shows the neck best but is hard to get acutely. CT defines pattern and joint involvement; bone scan or MRI for an occult fracture.'] }],
  comp: [
    ['Osteonecrosis', 'Rate follows the displacement: Hawkins I 0% to 50%, II 20% to 50%, III 50% to 100%.'],
    ['Infection', 'Hard to avoid because you must operate through a damaged soft tissue envelope.']
  ],
  rehab: [['rehab-ex-ankle-guide', 'Ankle exercises'], ['rehab-ex-foot-guide', 'Foot and heel exercises']]
};

MUST['trauma-midfoot-lisfranc-guide'] = {
  ch: 41, chTitle: 'Midfoot injuries',
  comp: [
    ['Navicular and cuboid', 'Osteonecrosis in severely displaced or comminuted fractures; post-traumatic arthritis from incongruity or loose fragments; nonunion with displacement and poor immobilisation (ORIF with graft if severe).'],
    ['Midtarsal arthritis', 'From residual incongruity or cartilage damage; arthrodesis if severe.'],
    ['Lisfranc: post-traumatic arthritis', 'Present in most patients though not always symptomatic. Orthoses first, medial column arthrodesis later, possibly interpositional arthroplasty in the lateral column.'],
    ['Lisfranc: compartment syndrome, infection', 'Check the foot compartments; about 20% of Lisfranc injuries are missed at first, so keep suspicion with swelling and plantar bruising.']
  ],
  rehab: [['rehab-ex-ankle-guide', 'Ankle exercises'], ['rehab-ex-foot-guide', 'Foot and heel exercises']]
};

MUST['trauma-forefoot-guide'] = {
  ch: 41, chTitle: 'Forefoot injuries',
  comp: [
    ['MTP joint injuries', 'Hallux rigidus and arthritis with chronic injury; post-traumatic arthritis; recurrent dislocation is uncommon.'],
    ['Interphalangeal injuries', 'Post-traumatic arthritis; recurrent subluxation is uncommon (capsular imbrication, tendon transfer, cheilectomy or osteotomy if symptomatic).'],
    ['Sesamoids', 'Excision can give hallux valgus (medial sesamoid) or transfer pain to the other sesamoid.']
  ],
  rehab: [['rehab-ex-ankle-guide', 'Ankle exercises'], ['rehab-ex-foot-guide', 'Foot and heel exercises']]
};

const SCI_COMP: [string, string][] = [
  ['Gut', 'Ileus, regurgitation, aspiration and stress gastritis from day 2: nasogastric tube and an H2 blocker as prophylaxis.'],
  ['Urinary tract', 'Keep the catheter only for the acute phase to watch output (low in neurogenic shock); then sterile intermittent catheterisation to cut infection.'],
  ['Lungs', 'A high cervical cord injury leaves only the diaphragm working: vital capacity 20% to 25% of normal and no effective cough. Avoid fluid overload (pulmonary oedema) and do aggressive chest toilet; ventilation may be needed.'],
  ['Skin', 'Anaesthetic skin breaks down: turn every 2 hours, pad and inspect (see the ward round and nursing pages).']
];

MUST['trauma-spine-cervical-guide'] = {
  ch: 9, chTitle: 'Cervical Spine (complications of cord injury in ch. 8, General Spine)',
  comp: SCI_COMP,
  rehab: [['rehab-fx-pelvis-spine-guide', 'Rehab: pelvis and spine fractures']]
};

MUST['trauma-spine-thoracolumbar-guide'] = {
  ch: 10, chTitle: 'Thoracolumbar Spine (complications of cord injury in ch. 8, General Spine)',
  extra: [{ title: 'Assess and image', items: ['Run ABCDE first, keep the spine immobilised, and watch for neurogenic shock (low blood pressure with a slow pulse). Check consciousness (GCS), then head, neck, chest, abdomen, pelvis and limbs. Seat-belt bruising on the abdomen or chest points to liver, spleen or bowel injury.', 'Examine the back for pain, tenderness, wounds and bruises. Full motor and sensory exam with the lower-limb screen: hip adduction L1-L2, knee extension L3-L4, knee flexion L5-S1, great toe extension L5, great toe flexion S1.', 'AP and lateral of the thoracic and lumbar spine. A wide interpedicular distance means a burst fracture. Measure height loss against the neighbouring vertebrae and the sagittal angle by the Cobb method. Chest and abdominal films from the trauma survey are not good enough for the spine.', 'CT shows the bone and canal compromise; MRI shows the cord, discs and the posterior ligament complex.', 'An injury is unstable if normal loads cause more nerve damage, chronic pain or unacceptable deformity. The strongest signs of instability are an incomplete cord injury and injury to all three columns. TLICS scores morphology, posterior ligament complex and neurology.'] }],
  comp: SCI_COMP,
  rehab: [['rehab-fx-pelvis-spine-guide', 'Rehab: pelvis and spine fractures']]
};

MUST['trauma-paeds-supracondylar-guide'] = {
  ch: 44, chTitle: 'Pediatric Elbow',
  extra: [{ title: 'Views and what counts as unstable', items: ['The lateral neck film finds about 85% of cervical injuries. It must show the skull base to C1, all seven vertebrae and the C7-T1 junction; pull the shoulders down or take a swimmer view if C7 is hidden. Neck pain also needs AP and open-mouth (odontoid) views.', 'On the lateral check: loss of lordosis or sharp kyphosis, the four lines (front of bodies, back of bodies, facet joints, spinous processes), disc space and spinous process gaps.', 'Signs of instability: compression over 25% of height, angulation between neighbouring vertebrae over 11 degrees, translation over 3.5 mm, disc space gap over 1.7 mm.'] }],
  comp: [
    ['Nerve injury (7% to 10%)', 'Most are neurapraxia and need no treatment. Anterior interosseous or median nerve is commonest; radial next; ulnar nerve most in flexion-type fractures or from a medial entry pin.'],
    ['Vascular injury (0.5%)', 'Brachial artery injury or swelling. Examine and record pulse and perfusion at first contact and again after manipulation or splinting, especially after flexing the elbow. A pulseless but warm, well-perfused hand can be observed.'],
    ['Compartment syndrome (under 1%)', 'Hyperflexion with a swollen cubital fossa makes it worse.'],
    ['Angular deformity (cubitus varus)', 'Significant in 10% to 20%; 3% after percutaneous pinning versus 14% with reduction and casting alone.'],
    ['Stiffness, myositis ossificans', 'Over 5 degrees lost in 5% from poor reduction or contracture. Myositis ossificans is rare and follows vigorous manipulation.']
  ],
  after: ['After pinning: long arm cast, forearm neutral, elbow 90 degrees, 3 to 4 weeks; then remove pins and cast and start active motion.'],
  rehab: [['rehab-ex-elbow-guide', 'Elbow exercises and stiffness']]
};

MUST['trauma-paeds-elbow-guide'] = {
  ch: 44, chTitle: 'Pediatric Elbow',
  comp: [
    ['Medial condyle: missed diagnosis', 'Commonly confused with a medial epicondyle fracture because the medial condylar centre is not yet ossified. Late medial condylar physeal fractures are treated without surgery.'],
    ['Lateral condyle: nonunion and varus', 'Nonunion and varus follow untreated, displaced fractures (pull of the flexors).'],
    ['Medial epicondyle: incarceration', 'A trapped fragment sticks to the coronoid and costs motion; explore and excise. Ulnar nerve dysfunction 10% to 16%, up to 50% with an incarcerated fragment; tardy neuritis can follow.'],
    ['Radial neck', 'Loss of motion (pronation, then supination, extension, flexion); radial head overgrowth in 20% to 40%; premature physeal closure rarely shortens more than 5 mm.'],
    ['Nursemaid elbow', 'Recurrence 5% to 39%, usually stops by 4 to 5 years. Rare irreducible subluxation from the annular ligament needs open reduction.'],
    ['Elbow dislocation', 'Loss of the last 10 to 15 degrees of extension is usual. Nerve deficit in 10%, mostly median entrapment; ulnar with medial epicondyle injury.'],
    ['Olecranon', 'Delayed union under 1%; elongation of the tip; loss of reduction if treated without surgery and not noticed early.']
  ],
  rehab: [['rehab-ex-elbow-guide', 'Elbow exercises and stiffness']]
};

MUST['trauma-paeds-forearm-guide'] = {
  ch: 45, chTitle: 'Pediatric Forearm',
  comp: [
    ['Refracture', 'About 5%; more after greenstick fractures and after plate removal. Full activity before 6 weeks is a risk for distal radius shaft fractures.'],
    ['Malunion and loss of reduction', 'Up to 30% of metaphyseal fractures with bayonet opposition lose reduction. Residual angulation over 20 degrees can limit rotation.'],
    ['Compartment syndrome', 'Always bivalve the cast after a reduction.'],
    ['Synostosis', 'Rare; risks are high energy, surgery, repeated manipulations, proximal fractures and head injury.'],
    ['Nerve injury', 'Median, ulnar and posterior interosseous nerve. PIN palsy in 10% to 20% of Monteggia (types I and III); myositis ossificans 7%.'],
    ['Galeazzi equivalent', 'Malunion from persistent ulnar subluxation; ulnar physeal arrest in 55%.'],
    ['Distal radius physis', 'Arrest from the injury, late reduction (over 7 days) or repeated attempts. An ulnar styloid nonunion often means a TFCC tear. Carpal tunnel decompression may be needed.'],
    ['Growth', 'Average disturbance 3 mm, most overgrowth at ages 9 to 12.']
  ],
  rehab: [['rehab-hand-wrist-guide', 'Rehab: hand and wrist']]
};

MUST['trauma-paeds-hip-guide'] = {
  ch: 47, chTitle: 'Pediatric Hip Fractures and Traumatic Dislocation',
  comp: [
    ['Osteonecrosis after hip fracture', 'About 40% overall, tied to displacement and fracture level. Some surgeons drain the intracapsular haematoma. Ratliff types: I whole head, collapse, poor (60%); II head partly, little collapse (22%); III neck only, head spared (18%).'],
    ['Osteonecrosis after dislocation', '8% to 10%; lower under age 5, higher with severe displacement and late reduction.'],
    ['Physeal separation', 'At dislocation, with risk of osteonecrosis or growth arrest.'],
    ['Recurrent dislocation', 'Can follow capsular tears.']
  ],
  rehab: [['rehab-fx-hip-guide', 'Rehab: hip fracture']]
};

MUST['trauma-paeds-femur-guide'] = {
  ch: 48, chTitle: 'Pediatric Femoral Shaft Fractures',
  comp: [
    ['Malunion', 'Rotation does not remodel; older children remodel less. Front-back angulation remodels much faster than varus or valgus, so more sagittal angulation is acceptable.'],
    ['Nonunion', 'Rare; children have enough bone-forming ability to fill moderate defects.']
  ],
  rehab: [['rehab-fx-femoral-shaft-guide', 'Rehab: femoral shaft fracture']]
};

MUST['trauma-paeds-knee-guide'] = {
  ch: 49, chTitle: 'Pediatric Knee',
  comp: [
    ['Popliteal artery injury', 'Distal femoral physeal fracture under 2%; proximal tibial fracture 10% (hyperextension, artery tethered at the knee capsule). A cool pulseless foot after reduction needs angiography; if flow returns, still observe.'],
    ['Recurrent displacement', 'If an unstable fracture is only casted; from unrecognised soft tissue injury.'],
    ['Tibial spine', 'Loss of extension in up to 60% (often minor, may be a bony block from a type III malunion); knee laxity with collateral or physeal injury. Fix types IB, II and III to avoid loss of extension.'],
    ['Tibial tubercle', 'Genu recurvatum (rare near maturity), patella alta, osteonecrosis rare.'],
    ['Patella', 'Quadriceps weakness and patella alta after missed or poorly treated injury; arthritis from cartilage damage.'],
    ['Patella dislocation', 'Younger age raises redislocation risk; recurrence is an indication for surgery. Stiffness from long immobilisation; patellofemoral pain.'],
    ['Knee dislocation', 'The worst complication is missed intimal injury with late thrombosis: serial neurovascular checks for 48 to 72 hours and early arteriography. Peroneal nerve is usually a neurapraxia; EMG if no recovery by 3 to 6 months.']
  ],
  rehab: [['rehab-ex-knee-guide', 'Knee exercises and stiffness']]
};

MUST['trauma-paeds-tibia-ankle-guide'] = {
  ch: 50, chTitle: 'Pediatric Tibia and Fibula; ch. 51 Pediatric Ankle',
  comp: [
    ['Progressive valgus (proximal tibial metaphysis)', 'From lateral physis injury, overgrowth, interposed periosteum or pes anserinus injury. Worst within the first year; younger children may correct on their own.'],
    ['Compartment syndrome (shaft)', 'Most often after severe injury with a torn interosseous membrane. Pressure over 30 mm Hg, or within 30 mm Hg of diastolic pressure: fasciotomy of all four compartments.'],
    ['Angular deformity', 'Girls under 8 and boys under 10 remodel well.'],
    ['Distal tibia: recurvatum, physeal closure', 'Older children may need a supramalleolar osteotomy. Unrecognised crush injury (Salter-Harris V) may close the physis.'],
    ['Toddler fracture', 'Complications are rare; minor rotational deformity.'],
    ['Ankle physeal injuries', 'Premature arrest and angular deformity, especially Salter-Harris III and IV; Harris lines at 6 to 12 weeks show arrest. Varus with medial tibial arrest, valgus with distal fibula arrest or interposed tissue.'],
    ['Stress fractures', 'Recur with overtraining (gymnastics, skating); nonunion is rare, mostly mid-third tibia.']
  ],
  rehab: [['rehab-fx-ankle-guide', 'Rehab: ankle fracture'], ['rehab-fx-tibial-shaft-guide', 'Rehab: tibial shaft fracture']]
};

MUST['trauma-forearm-ring-guide'] = {
  ch: 21, chTitle: 'Radius and Ulna Shaft Fractures',
  comp: [
    ['Malunion', 'Rotation or radial bow not restored: pronation and supination lost and painful.'],
    ['Compartment syndrome', 'Check all three forearm compartments and the carpal tunnel; fasciotomy if confirmed.'],
    ['Radial head or DRUJ instability', 'Check the radial head against the capitellum and the DRUJ on every film (Monteggia, Galeazzi).']
  ],
  rehab: [['rehab-hand-wrist-guide', 'Rehab: hand and wrist']]
};

MUST['trauma-phalanx-dislocation-guide'] = {
  ch: 24, chTitle: 'Fractures and Dislocations of the Hand',
  comp: [
    ['Infection', 'Open hand fractures: type I (clean, within 24 hours, healthy patient) 1.4%; type II (contaminated, bite, delayed or sick patient) 14%.'],
    ['Malrotation and stiffness', 'Check rotation with active flexion beside the normal hand; malrotation at one segment shows in the alignment of the next segment.']
  ],
  extra: [{ title: 'See the hand fracture basics', items: ['The history, exam, X-ray and open-fracture (Swanson) points are on the metacarpal page: the same rules apply to phalanges.'] }],
  rehab: [['rehab-hand-wrist-guide', 'Rehab: hand and wrist']]
};

MUST['trauma-paeds-principles-guide'] = {
  ch: 42, chTitle: 'Pediatric Orthopaedic Surgery',
  comp: [
    ['Growth arrest', 'Complete arrest after Salter-Harris fractures gives limb length difference (orthotic, epiphysiodesis or lengthening).'],
    ['Overgrowth', 'Seen after some fractures, for example the femoral shaft.'],
    ['Progressive angular or rotational deformity', 'From partial physeal arrest or malunion; classically proximal tibial metaphysis. Osteotomy if function or looks suffer.'],
    ['Osteonecrosis', 'A fragile blood supply in growing bone (for example femoral head in SCFE).']
  ],
  extra: [
    { title: 'Think child abuse when', items: ['Transverse femur fracture under 1 year or transverse humerus fracture under 3 years.', 'Metaphyseal corner fracture; history that does not fit the fracture; an unwitnessed injury; fractures at different healing stages; bruises of different ages or burns.', 'Admit, tell social services, and consider a skeletal survey. The doctor must make sure the child is safe.'] },
    { title: 'Views', items: ['Two views of the bone and the joint above and below; image the whole limb if the site is unclear. Compare with the other side only if in doubt. Soft signs such as the posterior fat pad matter. Salter-Harris III and IV need anatomic reduction (under 1 to 2 mm). Rotation does not remodel.'] }
  ],
  rehab: [['rehab-principles-guide', 'Rehab principles']]
};
