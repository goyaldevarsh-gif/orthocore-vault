import { MUST } from './trauma-musthave';

// Source for every row: Egol, Koval and Zuckerman, Handbook of Fractures 6e, the chapter named in each entry. Own wording.

MUST['trauma-clavicle-guide'] = {
  ch: 11, chTitle: 'Clavicle Fractures',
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
  comp: [
    ['Radial nerve palsy', 'Up to 22%. Commonest with middle-third fractures; best known with the distal-third Holstein-Lewis type. Mostly neurapraxia or axonotmesis and recovers in 3 to 4 months. Explore late (after 3 to 4 months) if there is no sign of recovery on EMG or nerve conduction. A palsy that appears during reduction does not clearly need early surgery.']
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
  comp: [
    ['Osteonecrosis', 'Rate follows the displacement: Hawkins I 0% to 50%, II 20% to 50%, III 50% to 100%.'],
    ['Infection', 'Hard to avoid because you must operate through a damaged soft tissue envelope.']
  ],
  rehab: [['rehab-ex-ankle-guide', 'Ankle exercises']]
};

MUST['trauma-midfoot-lisfranc-guide'] = {
  ch: 41, chTitle: 'Midfoot injuries',
  comp: [
    ['Navicular and cuboid', 'Osteonecrosis in severely displaced or comminuted fractures; post-traumatic arthritis from incongruity or loose fragments; nonunion with displacement and poor immobilisation (ORIF with graft if severe).'],
    ['Midtarsal arthritis', 'From residual incongruity or cartilage damage; arthrodesis if severe.'],
    ['Lisfranc: post-traumatic arthritis', 'Present in most patients though not always symptomatic. Orthoses first, medial column arthrodesis later, possibly interpositional arthroplasty in the lateral column.'],
    ['Lisfranc: compartment syndrome, infection', 'Check the foot compartments; about 20% of Lisfranc injuries are missed at first, so keep suspicion with swelling and plantar bruising.']
  ],
  rehab: [['rehab-ex-ankle-guide', 'Ankle exercises']]
};

MUST['trauma-forefoot-guide'] = {
  ch: 41, chTitle: 'Forefoot injuries',
  comp: [
    ['MTP joint injuries', 'Hallux rigidus and arthritis with chronic injury; post-traumatic arthritis; recurrent dislocation is uncommon.'],
    ['Interphalangeal injuries', 'Post-traumatic arthritis; recurrent subluxation is uncommon (capsular imbrication, tendon transfer, cheilectomy or osteotomy if symptomatic).'],
    ['Sesamoids', 'Excision can give hallux valgus (medial sesamoid) or transfer pain to the other sesamoid.']
  ],
  rehab: [['rehab-ex-ankle-guide', 'Ankle exercises']]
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
  comp: SCI_COMP,
  rehab: [['rehab-fx-pelvis-spine-guide', 'Rehab: pelvis and spine fractures']]
};
