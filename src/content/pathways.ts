import type { Pathway } from './types';

/**
 * Interactive pathways. Every end node that recommends a treatment carries a ref.
 * These are decision aids for learning; they do not replace senior judgement.
 */
export const PATHWAYS: Pathway[] = [
  {
    id: 'drf-decision', title: 'Distal radius fracture: treatment decision', topic: 'distal-radius-fracture',
    summary: 'From the ED X-ray to cast, wires or plate.', start: 'open',
    nodes: [
      { id: 'open', q: 'Is the fracture open, or is there acute median nerve compromise or vascular injury?', options: [{ label: 'Yes', to: 'emergency' }, { label: 'No', to: 'direction' }] },
      { id: 'emergency', result: 'Urgent orthopaedic management: debridement and stabilisation for open fractures (BOAST Open Fractures); urgent senior review for progressive median nerve symptoms.', tone: 'warn', ref: 'boast-drf-2017' },
      { id: 'direction', q: 'Which way is the distal fragment displaced?', options: [{ label: 'Undisplaced / minimal', to: 'stable' }, { label: 'Dorsal', to: 'reduce' }, { label: 'Volar (Smith type)', to: 'volar' }] },
      { id: 'stable', result: 'Stable fracture: removable support or cast and early mobilisation once pain allows. Fracture clinic within 72 hours.', tone: 'ok', ref: 'boast-drf-2017' },
      { id: 'volar', result: 'Treat as unstable: consider open reduction and volar plate fixation.', tone: 'op', ref: 'boast-drf-2017' },
      { id: 'reduce', q: 'Closed reduction under regional anaesthesia and moulded cast. What is the patient\'s age?', options: [{ label: 'Under 65', to: 'young' }, { label: '65 and over', to: 'older' }] },
      { id: 'young', q: 'After reduction (or on the 1–2 week film): shortening >3 mm, dorsal tilt >10° or step-off >2 mm?', options: [{ label: 'Yes', to: 'fix' }, { label: 'No', to: 'cast' }] },
      { id: 'cast', result: 'Continue cast with repeat X-ray at 1–2 weeks if the pattern is unstable. Consider cast removal and mobilisation at about 4 weeks.', tone: 'ok', ref: 'boast-drf-2017' },
      { id: 'fix', q: 'Does closed manipulation restore the radiocarpal joint?', options: [{ label: 'Yes', to: 'kwire' }, { label: 'No / complex articular', to: 'orif' }] },
      { id: 'kwire', result: 'Operative fixation. K-wires are reasonable (DRAFFT: similar 12-month function to plate); a volar plate gives faster early recovery. Extra-articular: within 1 week.', tone: 'op', ref: 'aaos-drf-2020' },
      { id: 'orif', result: 'Open reduction and internal fixation (usually volar locking plate). Intra-articular: within 72 hours of injury.', tone: 'op', ref: 'boast-drf-2017' },
      { id: 'older', q: 'Significant deformity, neurological compromise, or a high-demand patient?', options: [{ label: 'Yes', to: 'older-op' }, { label: 'No', to: 'older-cast' }] },
      { id: 'older-cast', result: 'Non-operative treatment: surgery does not improve long-term patient-reported outcome at 65 and over (strong evidence).', tone: 'ok', ref: 'aaos-drf-2020' },
      { id: 'older-op', result: 'Discuss fixation individually with a senior: weigh demand and bone quality. Expect faster early recovery with a plate but similar 12-month function (CROSSFIRE).', tone: 'op', ref: 'crossfire-2021' }
    ]
  },
  {
    id: 'acl-decision', title: 'ACL injury: rehab first or reconstruct?', topic: 'acl-injury',
    summary: 'Shared decision after a confirmed ACL tear.', start: 'locked',
    nodes: [
      { id: 'locked', q: 'Is the knee locked (cannot fully extend) or is there a multiligament injury?', options: [{ label: 'Yes', to: 'urgent' }, { label: 'No', to: 'meniscus' }] },
      { id: 'urgent', result: 'Early surgical review: displaced bucket-handle meniscal tear or multiligament injury favours early anatomic reconstruction with repair of the other structures.', tone: 'warn', ref: 'panther-acl-2020' },
      { id: 'meniscus', q: 'Repairable meniscal tear on MRI?', options: [{ label: 'Yes', to: 'early' }, { label: 'No', to: 'sport' }] },
      { id: 'early', result: 'Favour early anatomic ACL reconstruction with meniscal repair.', tone: 'op', ref: 'panther-acl-2020' },
      { id: 'sport', q: 'Does the patient want to return to jumping, cutting or pivoting sport?', options: [{ label: 'Yes', to: 'pivot' }, { label: 'No, straight-line / daily activity', to: 'rehab' }] },
      { id: 'pivot', result: 'Reconstruction preferred for medium- to long-term pivoting sport. If surgery is chosen, early reconstruction; autograft; reconstruct rather than repair.', tone: 'op', ref: 'aaos-acl-2022' },
      { id: 'rehab', q: 'Structured progressive rehabilitation. Persistent giving way despite good rehab?', options: [{ label: 'Yes', to: 'late' }, { label: 'No', to: 'continue' }] },
      { id: 'late', result: 'Refer for anatomic ACL reconstruction (persistent instability despite optimal rehabilitation).', tone: 'op', ref: 'panther-acl-2020' },
      { id: 'continue', result: 'Continue non-operative care with activity advice; KANON showed similar 2-year outcomes with rehab plus optional delayed reconstruction.', tone: 'ok', ref: 'kanon-2010' }
    ]
  },
  {
    id: 'hip-fracture-diagnosis', title: 'Painful hip after a fall: is it a hip fracture?', topic: 'neck-of-femur-fracture',
    summary: 'From the first X-ray to the fracture type, including the occult fracture.', start: 'who',
    nodes: [
      { id: 'who', q: 'Hip or groin pain after a fall (or high-energy injury in a younger patient) and unable to bear weight normally?', options: [{ label: 'Yes', to: 'xray' }, { label: 'No, walks and pain is mild', to: 'mild' }] },
      { id: 'mild', result: 'An impacted intracapsular fracture can still walk, and frail or demented patients may not complain. If pain persists after a fall in an older patient, image the hip anyway: AP pelvis and lateral.', tone: 'warn', ref: 'apley10-ch30' },
      { id: 'xray', q: 'AP pelvis and lateral hip. Is a fracture visible?', options: [{ label: 'Yes', to: 'site' }, { label: 'No', to: 'occult' }] },
      { id: 'site', q: 'Where is the fracture line?', options: [{ label: 'Femoral neck, inside the capsule', to: 'nof' }, { label: 'Between the greater and lesser trochanters (or at the base of the neck)', to: 'it' }, { label: 'Through or up to 5 cm below the lesser trochanter', to: 'st' }] },
      { id: 'nof', result: 'Neck of femur (intracapsular) fracture: grade it (Garden) and follow the NOF decision pathway. Displaced fractures cut the retinacular blood supply.', tone: 'op', ref: 'apley10-ch30' },
      { id: 'it', result: 'Intertrochanteric fracture (basicervical fractures are managed the same way): decide stable or unstable, then choose the implant with the extracapsular decision pathway.', tone: 'op', ref: 'apley10-ch30' },
      { id: 'st', result: 'Subtrochanteric fracture: look for lytic lesions and cortical beaking (pathological or atypical), then plan a long intramedullary nail. See the Subtrochanteric topic.', tone: 'op', ref: 'apley10-ch30' },
      { id: 'occult', q: 'X-rays normal but pain persists and the patient cannot weight-bear normally?', options: [{ label: 'Yes', to: 'mri' }, { label: 'No', to: 'noWb' }] },
      { id: 'mri', result: 'Suspect an occult hip fracture: MRI (most sensitive and specific). If MRI is not available within 24 hours or is contraindicated, use CT. A bone scan only if neither is available.', tone: 'warn', ref: 'nice-cg124' },
      { id: 'noWb', result: 'No fracture seen and weight-bearing is possible: manage symptomatically and review. Re-image if pain or inability to walk persists.', tone: 'ok', ref: 'apley10-ch30' }
    ]
  },
  {
    id: 'nof-decision', title: 'Neck of femur fracture: which operation?', topic: 'neck-of-femur-fracture',
    summary: 'Fix or replace, hemiarthroplasty or total hip.', start: 'displaced',
    nodes: [
      { id: 'displaced', q: 'Is the fracture displaced (Garden III or IV) on the AP and lateral views?', options: [{ label: 'Yes, displaced', to: 'young' }, { label: 'No, truly undisplaced (Garden I or II)', to: 'undisplaced' }] },
      { id: 'undisplaced', result: 'Three parallel cannulated screws (or a sliding hip screw), with the lateral entry point above the lesser trochanter. Arthroplasty is often preferred in the frail elderly because failure rates of fixation are high in this group. Operate on the day of admission or the next day.', tone: 'op', ref: 'apley10-ch30' },
      { id: 'young', q: 'Young or physiologically young patient, where saving the head matters most?', options: [{ label: 'Yes', to: 'fix' }, { label: 'No, older patient', to: 'thr' }] },
      { id: 'fix', result: 'Urgent anatomical reduction and fixation to reduce the risk of osteonecrosis. If it cannot be reduced closed and the patient is under 60, open reduction through an anterior or anterolateral approach is advisable. Look at the femoral shaft too: 1 to 9% of femoral shaft fractures have an ipsilateral neck fracture, often missed.', tone: 'op', ref: 'apley10-ch30' },
      { id: 'thr', q: 'Walked independently outdoors with no more than a stick, no condition that makes total hip replacement unsuitable, and likely to live beyond 2 years?', options: [{ label: 'Yes', to: 'tha' }, { label: 'No', to: 'hemi' }] },
      { id: 'tha', result: 'Total hip replacement (NICE CG124). AAOS (moderate): may give a functional benefit in well-selected patients, with more complications. Use a cemented stem.', tone: 'op', ref: 'nice-cg124' },
      { id: 'hemi', result: 'Cemented hemiarthroplasty (strong AAOS recommendation for a cemented stem; unipolar and bipolar do equally well). Full weight bearing straight away.', tone: 'op', ref: 'aaos-hip-2021' }
    ]
  },
  {
    id: 'extracapsular-decision', title: 'Trochanteric and subtrochanteric fracture: which implant?', topic: 'intertrochanteric-fracture',
    summary: 'Sliding hip screw or cephalomedullary nail, by fracture pattern.', start: 'level',
    nodes: [
      { id: 'level', q: 'Where does the fracture lie?', options: [{ label: 'Between the trochanters (intertrochanteric), or basicervical', to: 'rev' }, { label: 'At or below the lesser trochanter, up to 5 cm below (subtrochanteric)', to: 'st' }] },
      { id: 'rev', q: 'Reverse oblique pattern (line runs down from medial to lateral), or extension below the lesser trochanter?', options: [{ label: 'Yes', to: 'nail' }, { label: 'No', to: 'shs' }] },
      { id: 'nail', result: 'Intramedullary (cephalomedullary) nail. A sliding hip screw lies parallel to a reverse oblique fracture line, so it cannot compress it and the shaft slides medially.', tone: 'op', ref: 'nice-cg124' },
      { id: 'shs', result: 'Sliding hip screw is the NICE choice for fractures above and including the lesser trochanter. AAOS (strong) accepts a sliding hip screw or a cephalomedullary device for stable fractures. Keep the tip–apex distance under 25 mm.', tone: 'op', ref: 'nice-cg124' },
      { id: 'st', q: 'Lytic lesion on the X-ray, or cortical thickening with beaking (bisphosphonate-related)?', options: [{ label: 'Yes', to: 'atypical' }, { label: 'No', to: 'stnail' }] },
      { id: 'atypical', result: 'Image the whole femur and the other side. Treat with a long intramedullary nail, correcting the deformity accurately (an osteotomy may be needed in atypical fractures). Consider prophylactic fixation of the other side if it is painful with beaking.', tone: 'warn', ref: 'apley10-ch30' },
      { id: 'stnail', result: 'Long cephalomedullary nail (strong AAOS recommendation; NICE: nail). Achieve anatomical reduction before reaming. Not a sliding hip screw.', tone: 'op', ref: 'aaos-hip-2021' }
    ]
  },
  {
    id: 'preop-tests-pathway', title: 'Which pre-operative tests does this patient need?', topic: 'preoperative-assessment',
    summary: 'Surgery grade and ASA grade decide the routine tests (NICE NG45).', start: 'grade',
    nodes: [
      { id: 'grade', q: 'Is this an elective operation in an adult over 16?', options: [{ label: 'Yes', to: 'size' }, { label: 'No: emergency, trauma, child or pregnant', to: 'out' }] },
      { id: 'out', result: 'Outside NICE NG45. Decide tests with the anaesthetist from the clinical picture and the urgency of surgery.', tone: 'warn', ref: 'nice-ng45' },
      { id: 'size', q: 'Is it major or complex surgery (for example joint replacement or spinal surgery)?', options: [{ label: 'Yes', to: 'major' }, { label: 'No, intermediate (for example arthroscopy)', to: 'inter' }] },
      { id: 'major', result: 'Full blood count for everyone. Kidney function and ECG for ASA 2 to 4 (ASA 1: consider if at risk of kidney injury, or over 65 with no ECG in 12 months). Clotting only for ASA 3–4 with liver disease or anticoagulants. Lung function only for ASA 3–4 with lung disease, after senior anaesthetic advice.', tone: 'op', ref: 'nice-ng45' },
      { id: 'inter', result: 'ASA 1–2: usually no routine tests (consider kidney function in ASA 2 at risk of kidney injury and ECG in ASA 2 with heart, kidney or diabetes illness). ASA 3–4: kidney function and ECG; consider full blood count and clotting only with specific disease.', tone: 'ok', ref: 'nice-ng45' }
    ]
  },
  {
    id: 'antibiotic-prophylaxis-pathway', title: 'Does this operation need antibiotic prophylaxis?', topic: 'antibiotic-prophylaxis-txa',
    summary: 'Who gets a pre-operative dose, and when to give it.', start: 'wound',
    nodes: [
      { id: 'wound', q: 'Is the wound dirty or already infected?', options: [{ label: 'Yes', to: 'treat' }, { label: 'No', to: 'imp' }] },
      { id: 'treat', result: 'Give treatment antibiotics in addition to prophylaxis (NICE NG125).', tone: 'warn', ref: 'nice-ng125' },
      { id: 'imp', q: 'Is a prosthesis or implant being placed, or is the surgery clean-contaminated or contaminated?', options: [{ label: 'Yes', to: 'give' }, { label: 'No, clean non-prosthetic surgery', to: 'none' }] },
      { id: 'none', result: 'Prophylaxis is not routine for clean, uncomplicated surgery without an implant.', tone: 'ok', ref: 'nice-ng125' },
      { id: 'give', q: 'Will a tourniquet be used?', options: [{ label: 'Yes', to: 'early' }, { label: 'No', to: 'induction' }] },
      { id: 'early', result: 'Single IV dose given earlier, so the drug is in the tissues before the tourniquet inflates. Choose from the local formulary. Repeat if surgery outlasts the drug’s half-life.', tone: 'op', ref: 'nice-ng125' },
      { id: 'induction', result: 'Single IV dose when anaesthesia starts. Choose from the local formulary. Repeat if surgery outlasts the drug’s half-life.', tone: 'op', ref: 'nice-ng125' }
    ]
  },
  {
    id: 'tourniquet-pathway', title: 'Can I use a tourniquet?', topic: 'theatre-safety-tourniquet',
    summary: 'Checks before inflating, then pressure and time.', start: 'need',
    nodes: [
      { id: 'need', q: 'Is a tourniquet really needed to do this operation safely?', options: [{ label: 'Yes', to: 'circ' }, { label: 'No', to: 'none' }] },
      { id: 'none', result: 'Do not use one. A tourniquet that is not needed adds swelling and risk. For hand surgery consider WALANT.', tone: 'ok', ref: 'apley10-ch12' },
      { id: 'circ', q: 'Poor limb circulation, an arterial stent, graft or prosthesis in the limb, or a limb that is already badly swollen?', options: [{ label: 'Yes', to: 'avoid' }, { label: 'No', to: 'limb' }] },
      { id: 'avoid', result: 'Avoid the tourniquet. Stents and grafts may not reopen fully after deflation. Plan surgery without a bloodless field or ask the vascular team.', tone: 'warn', ref: 'apley10-ch12' },
      { id: 'limb', q: 'Which limb?', options: [{ label: 'Leg', to: 'leg' }, { label: 'Arm', to: 'arm' }] },
      { id: 'leg', result: 'Wide pneumatic cuff over padding, edges sealed with a drape. Pressure 150 mmHg above systolic (a little more if hypertensive, obese or very muscular). Record the time. Aim for under 2 hours. Never more than 2.5 hours.', tone: 'op', ref: 'apley10-ch12' },
      { id: 'arm', result: 'Wide pneumatic cuff over padding, edges sealed with a drape. Pressure 80 to 100 mmHg above systolic (a little more if hypertensive, obese or very muscular). Record the time. Aim for under 2 hours. Never more than 2.5 hours.', tone: 'op', ref: 'apley10-ch12' }
    ]
  },
  {
    id: 'fluoro-image-pathway', title: 'C-arm image too dark or too bright?', topic: 'c-arm-fluoroscopy',
    summary: 'What to change, in order.', start: 'look',
    nodes: [
      { id: 'look', q: 'What is wrong with the picture?', options: [{ label: 'Too dark, bone hard to see', to: 'dark' }, { label: 'Too bright or washed out near metal', to: 'metal' }, { label: 'Fine, but I need to judge alignment of a long bone', to: 'long' }] },
      { id: 'dark', q: 'Is much of the round field air, outside the limb?', options: [{ label: 'Yes', to: 'centre' }, { label: 'No, tissue fills the field', to: 'thick' }] },
      { id: 'centre', result: 'Move the machine so tissue fills most of the field. The machine reads air as thin tissue and lowers the dose, so the bone is under-exposed. Centring fixed it in the book example.', tone: 'op', ref: 'tips-imaging-2018' },
      { id: 'thick', result: 'Thick tissue needs more exposure. The machine raises kVp by itself. Collimate to the area you need, then retake the shot.', tone: 'ok', ref: 'tips-imaging-2018' },
      { id: 'metal', result: 'Dense metal such as a plate or nail can make the machine over-expose the image. Move or collimate so less metal is in the field, then retake.', tone: 'op', ref: 'tips-imaging-2018' },
      { id: 'long', result: 'The fluoroscopy field is small and round. For the alignment of a long bone, use a plain X-ray or a long-view check, not a single C-arm image.', tone: 'warn', ref: 'tips-imaging-2018' }
    ]
  },
  {
    id: 'fixation-choice-pathway', title: 'Which fixation for this fracture?', topic: 'fracture-fixation-principles',
    summary: 'From soft tissues to implant, using Apley’s guide.', start: 'soft',
    nodes: [
      { id: 'soft', q: 'Severe soft-tissue damage, open or contaminated wound, or very swollen limb? Or a patient too sick for a long operation?', options: [{ label: 'Yes', to: 'ex' }, { label: 'No', to: 'child' }] },
      { id: 'ex', result: 'External fixator first. It holds the fracture safely, keeps the wound open to inspect, and can be converted to definitive fixation when the soft tissues recover.', tone: 'op', ref: 'apley10-ch23' },
      { id: 'child', q: 'Is the patient a child with a long-bone shaft fracture?', options: [{ label: 'Yes', to: 'flex' }, { label: 'No, adult', to: 'where' }] },
      { id: 'flex', result: 'Flexible intramedullary nails, inserted so as not to damage the growth plates, especially for femur and forearm. They work as internal splints until callus takes over.', tone: 'op', ref: 'apley10-ch12' },
      { id: 'where', q: 'Where is the fracture?', options: [{ label: 'Femur or tibia shaft', to: 'nail' }, { label: 'End of the femur (proximal or distal)', to: 'dcs' }, { label: 'Around the elbow or wrist', to: 'kw' }, { label: 'Olecranon or patella', to: 'tbw' }, { label: 'Forearm shaft, joint or metaphysis', to: 'plate' }] },
      { id: 'nail', result: 'Interlocking nail. Ideal for adult long-bone shaft fractures. Ream wider than the nail. Locking screws control rotation and length.', tone: 'op', ref: 'apley10-ch23' },
      { id: 'dcs', result: 'Dynamic compression screw and plate. Ideal for the proximal and distal ends of the femur.', tone: 'op', ref: 'apley10-ch23' },
      { id: 'kw', result: 'Simple K-wires.', tone: 'op', ref: 'apley10-ch23' },
      { id: 'tbw', result: 'Tension-band wiring. Wires on the tension side turn the pull of muscle into compression.', tone: 'op', ref: 'apley10-ch23' },
      { id: 'plate', result: 'Plate and screws. For a simple fracture use a lag screw and a compression or neutralisation plate. For a comminuted fracture use a bridge plate that leaves the haematoma and periosteum alone.', tone: 'op', ref: 'apley10-ch12' }
    ]
  },
  {
    id: 'ssi-pathway', title: 'Red or draining wound after surgery', topic: 'surgical-site-infection',
    summary: 'Superficial wound problem or deep infection?', start: 'imp',
    nodes: [
      { id: 'imp', q: 'Is there an implant or fixation under the wound, and is the wound draining pus, opened, or showing a sinus?', options: [{ label: 'Yes', to: 'deep' }, { label: 'No', to: 'cell' }] },
      { id: 'deep', result: 'Possible deep infection. Use the fracture-related infection pathway: confirm the diagnosis, take deep samples before antibiotics, involve the team.', tone: 'warn', ref: 'govaert-fri-diagnosis-2020' },
      { id: 'cell', q: 'Spreading redness, heat and pain around the wound (cellulitis)?', options: [{ label: 'Yes', to: 'abx' }, { label: 'No, wound has opened or separated', to: 'open' }, { label: 'No, wound looks normal', to: 'routine' }] },
      { id: 'abx', result: 'Treat as surgical site infection with cellulitis. Give an antibiotic that covers the likely organisms, chosen by local resistance patterns and culture results. Do not apply topical antimicrobials to a closed wound.', tone: 'op', ref: 'nice-ng125' },
      { id: 'open', result: 'Clean with tap water after 48 hours. Use an interactive dressing. Ask the tissue viability nurse. Do not use Eusol and gauze, moist cotton gauze or mercuric solutions.', tone: 'op', ref: 'nice-ng125' },
      { id: 'routine', result: 'Aseptic non-touch technique for dressing changes. Sterile saline up to 48 hours. Shower after 48 hours. Tell the patient what infection looks like and whom to call.', tone: 'ok', ref: 'nice-ng125' }
    ]
  },
  {
    id: 'fri-diagnosis-pathway', title: 'Fracture-related infection: confirmed or suspected?', topic: 'fracture-related-infection',
    summary: 'Using the consensus criteria.', start: 'conf',
    nodes: [
      { id: 'conf', q: 'Any confirmatory sign: sinus, fistula or wound breakdown to bone or implant; pus from the wound or at surgery; the same bacteria in 2 or more deep samples; bacteria on a tissue stain; more than 5 polymorphs per high-power field?', options: [{ label: 'Yes', to: 'yes' }, { label: 'No', to: 'sug' }] },
      { id: 'yes', result: 'FRI is confirmed. Plan treatment with the team: debridement, implant decision, soft-tissue cover, antibiotics after sampling.', tone: 'warn', ref: 'govaert-fri-diagnosis-2020' },
      { id: 'sug', q: 'Any suggestive sign: redness, swelling, warmth, fever of 38.3°C or more, new or persistent drainage after the first days, raised markers, loose implant, bone lysis, non-union?', options: [{ label: 'Yes', to: 'inv' }, { label: 'No', to: 'no' }] },
      { id: 'inv', result: 'Infection is suspected, not proven. Investigate: take blood tests and imaging, and take deep samples if surgery is planned. Avoid antibiotics before sampling unless septic.', tone: 'op', ref: 'govaert-fri-diagnosis-2020' },
      { id: 'no', result: 'No sign of FRI. Continue routine follow-up. Re-check if symptoms change.', tone: 'ok', ref: 'govaert-fri-diagnosis-2020' }
    ]
  },
  {
    id: 'fri-treatment-pathway', title: 'Keep or change the implant?', topic: 'fracture-related-infection',
    summary: 'The implant decision in confirmed FRI.', start: 'stab',
    nodes: [
      { id: 'stab', q: 'Is the fracture healed?', options: [{ label: 'Yes, healed', to: 'rem' }, { label: 'No, not healed', to: 'impl' }] },
      { id: 'rem', result: 'Debride, take samples, remove the implant, and give antibiotics.', tone: 'op', ref: 'metsemakers-fri-treatment-2020' },
      { id: 'impl', q: 'Are the implant and fracture stable, the reduction acceptable, and the patient reasonably well?', options: [{ label: 'Yes', to: 'dair' }, { label: 'No', to: 'exch' }] },
      { id: 'dair', result: 'DAIR: debridement, antibiotics and implant retention. Keep the implant, debride well, cover the soft tissue, give antibiotics (6 to 12 weeks is common).', tone: 'op', ref: 'metsemakers-fri-treatment-2020' },
      { id: 'exch', result: 'Remove or exchange the implant: new internal fixation or conversion to an external fixator, in one or more stages. In rare cases of severe infection or a very weak patient, amputation or long-term suppression may be chosen.', tone: 'warn', ref: 'metsemakers-fri-treatment-2020' }
    ]
  },
  {
    id: 'nonunion-pathway', title: 'Fracture not healing: what next?', topic: 'nonunion-malunion',
    summary: 'From the X-ray picture to treatment.', start: 'inf',
    nodes: [
      { id: 'inf', q: 'Any sign of infection (pus, sinus, loose implant, raised markers)?', options: [{ label: 'Yes, or possible', to: 'fri' }, { label: 'No', to: 'when' }] },
      { id: 'fri', result: 'Septic non-union. Use the fracture-related infection pathway before treating the non-union.', tone: 'warn', ref: 'apley10-ch23' },
      { id: 'when', q: 'Is it delayed union (slow, ends not sclerosed) or non-union (9 months since surgery, no progress for 3 months)?', options: [{ label: 'Delayed union', to: 'delay' }, { label: 'Non-union', to: 'type' }] },
      { id: 'delay', result: 'Remove the cause. Immobilise enough to stop shear, but encourage muscle exercise and at least partial weight-bearing in the cast or brace. If no callus after 6 months, fix and graft.', tone: 'op', ref: 'apley10-ch23' },
      { id: 'type', q: 'What does the X-ray show at the bone ends?', options: [{ label: 'Exuberant callus, ends enlarged (hypertrophic)', to: 'hyper' }, { label: 'Ends tapered or rounded, no new bone (atrophic)', to: 'atro' }] },
      { id: 'hyper', result: 'More rigid fixation alone (internal or external) may unite it, if there is no deformity. Functional bracing, prolonged splinting, pulsed electromagnetic fields or low-frequency ultrasound can also be used. Not all need surgery.', tone: 'op', ref: 'apley10-ch23' },
      { id: 'atro', q: 'Is there a large bone gap (die-back)?', options: [{ label: 'No', to: 'graft' }, { label: 'Yes', to: 'iliz' }] },
      { id: 'graft', result: 'Fixation plus bone graft. Excise the fibrous tissue and the hard sclerotic bone ends, then pack bone graft around the fracture.', tone: 'op', ref: 'apley10-ch23' },
      { id: 'iliz', result: 'Excise the dead bone and fill the gap by bone advancement (transport), for example with the Ilizarov method.', tone: 'op', ref: 'apley10-ch23' }
    ]
  },
  {
    id: 'weight-bearing-pathway', title: 'Weight-bearing after fracture surgery', topic: 'fracture-rehab-weight-bearing',
    summary: 'General rules, to be read with the surgeon’s plan.', start: 'pain',
    nodes: [
      { id: 'pain', q: 'Is there increasing pain at the fracture site, or new deformity?', options: [{ label: 'Yes', to: 'inv' }, { label: 'No', to: 'load' }] },
      { id: 'inv', result: 'Danger signal. Stop loading, take an X-ray and investigate: loss of fixation, implant failure, non-union or infection.', tone: 'warn', ref: 'apley10-ch23' },
      { id: 'load', q: 'Can the implant carry the full load of normal activity?', options: [{ label: 'Yes, surgeon says so', to: 'early' }, { label: 'No, or not sure', to: 'prot' }] },
      { id: 'early', result: 'Early movement and weight-bearing as planned by the surgeon. Muscle work and loading stimulate healing. Keep checking X-rays.', tone: 'ok', ref: 'apley10-ch23' },
      { id: 'prot', q: 'Is there callus or another X-ray sign of healing, and no pain on palpation or loading?', options: [{ label: 'Yes', to: 'prog' }, { label: 'Not yet', to: 'wait' }] },
      { id: 'prog', result: 'Progress loading. Full stress without a splint is allowed when there is clinical and X-ray evidence of consolidation.', tone: 'ok', ref: 'apley10-ch23' },
      { id: 'wait', result: 'Protected or partial weight-bearing. Keep the muscles and free joints moving. Repeat X-rays. If healing is slow, look for the cause.', tone: 'op', ref: 'apley10-ch23' }
    ]
  },
  {
    id: 'tennis-elbow-pathway', title: 'Outer elbow pain: is it tennis elbow?', topic: 'tennis-elbow',
    summary: 'From the history to the plan.', start: 'sud',
    nodes: [
      { id: 'sud', q: 'Sudden painful onset after a trauma or heavy pull?', options: [{ label: 'Yes', to: 'rup' }, { label: 'No, gradual', to: 'exam' }] },
      { id: 'rup', result: 'Suspect an acute tendon rupture. It often needs surgical repair. Refer.', tone: 'warn', ref: 'apley10-ch14' },
      { id: 'exam', q: 'Tender in front of the lateral epicondyle, pain on resisted middle-finger extension (Maudsley) or Mill sign, with full movement?', options: [{ label: 'Yes', to: 'te' }, { label: 'No', to: 'other' }] },
      { id: 'other', result: 'Look for another cause: radial tunnel syndrome, plica, posterolateral rotatory instability, or neck or nerve problems. Image if there is trauma, locking or extremes of age.', tone: 'warn', ref: 'apley10-ch14' },
      { id: 'te', q: 'Has pain lasted a long time despite proper non-operative care?', options: [{ label: 'No', to: 'conservative' }, { label: 'Yes', to: 'persist' }] },
      { id: 'conservative', result: 'Tennis elbow. 90% settle within 12 months. Explain, avoid triggers, wrist splint if it helps. Apley adds eccentric loading. The 2022 Canadian position statement found exercise and injections no better than placebo up to a year. A steroid injection helps short term but recurrence is high.', tone: 'ok', ref: 'cses-lateral-epicondylitis-2022' },
      { id: 'persist', q: 'Is the diagnosis certain?', options: [{ label: 'Yes', to: 'surg' }, { label: 'No', to: 'scan' }] },
      { id: 'scan', result: 'Ultrasound or MRI to confirm the diagnosis and look for radial tunnel syndrome, plica or PLRI.', tone: 'op', ref: 'apley10-ch14' },
      { id: 'surg', result: 'Tendon debridement relieves pain in about 85%. Open: about 6 weeks recovery. Arthroscopic: about 2 weeks, with a higher risk of nerve injury.', tone: 'op', ref: 'apley10-ch14' }
    ]
  },
  {
    id: 'meniscal-tear-pathway', title: 'Knee pain, catching or locking: meniscal tear?', topic: 'meniscal-tear',
    summary: 'Locked knee, acute tear or degenerative tear.', start: 'lock',
    nodes: [
      { id: 'lock', q: 'Is the knee locked (cannot straighten fully)?', options: [{ label: 'Yes', to: 'unlock' }, { label: 'No', to: 'type' }] },
      { id: 'unlock', result: 'Gentle passive flexion and rotation. Do not force it. Wait a few days: it often unlocks itself. If it stays locked, or unlocking is very painful, arthroscopy (remove or repair the torn piece).', tone: 'op', ref: 'apley10-ch20' },
      { id: 'type', q: 'Is it an acute injury in a younger patient (twist, swelling), or a degenerative tear (over 35 to 45, no significant injury)?', options: [{ label: 'Acute', to: 'acute' }, { label: 'Degenerative', to: 'degen' }] },
      { id: 'acute', result: 'Examine (joint-line tenderness, McMurray, Thessaly). MRI is the preferred scan. A tear near the edge with blood supply can be repaired, and early surgery is an option for displaced or repairable tears. If surgery is needed, keep as much meniscus as possible. Otherwise non-operative care with physiotherapy.', tone: 'op', ref: 'aaos-meniscal-2024' },
      { id: 'degen', q: 'Advanced arthritis on weight-bearing X-ray?', options: [{ label: 'Yes', to: 'oa' }, { label: 'No', to: 'dnon' }] },
      { id: 'oa', result: 'No arthroscopy for the tear. Treat as knee osteoarthritis (see NICE NG226).', tone: 'warn', ref: 'esska-degenerative-meniscus-2017' },
      { id: 'dnon', result: 'Non-operative first: simple pain relief, injection or exercise for 3 to 6 months. Consider partial meniscectomy only after 3 months of persistent pain or mechanical symptoms with an abnormal MRI, or earlier for a clear mechanical block.', tone: 'ok', ref: 'esska-degenerative-meniscus-2017' }
    ]
  },
  {
    id: 'hallux-valgus-pathway', title: 'Bunion: what next?', topic: 'hallux-valgus',
    summary: 'Who needs surgery and which operation.', start: 'sym',
    nodes: [
      { id: 'sym', q: 'Painful bunion, trouble with shoes, or recurrent infection or ulcer, despite self-care?', options: [{ label: 'No', to: 'conservative' }, { label: 'Yes', to: 'age' }] },
      { id: 'conservative', result: 'Shoes with a wide deep toe box, soft upper and low heel; lace-up or Velcro. Bunion pads. Podiatry for callosities. Strapping and night splints are not supported. In adolescents, reassure if the joint is congruent (type 1).', tone: 'ok', ref: 'apley10-ch21' },
      { id: 'age', q: 'How old is the patient?', options: [{ label: 'Elderly, low demand', to: 'keller' }, { label: 'Adult or adolescent', to: 'angles' }] },
      { id: 'keller', result: 'Shoe changes first. If they fail, excision arthroplasty (Keller) usually works. Warn about weak toe control and metatarsalgia.', tone: 'op', ref: 'apley10-ch21' },
      { id: 'angles', q: 'Standing X-ray: hallux valgus angle under 25° and a congruent joint?', options: [{ label: 'Yes', to: 'distal' }, { label: 'No, incongruent', to: 'soft' }, { label: 'No, over 30° with intermetatarsal angle over 15°', to: 'big' }] },
      { id: 'distal', result: 'Distal metatarsal osteotomy (for example chevron). The deformity is mostly bony.', tone: 'op', ref: 'apley10-ch21' },
      { id: 'soft', result: 'Soft-tissue realignment: release the adductor hallucis, transverse metatarsal ligament and lateral capsule, shave the medial bump, tighten the medial capsule.', tone: 'op', ref: 'apley10-ch21' },
      { id: 'big', result: 'Congruent joint: distal osteotomy plus Akin osteotomy. Subluxed joint: soft-tissue release plus a proximal metatarsal osteotomy (protect an open growth plate). Plan the first ray length against the lesser toes.', tone: 'op', ref: 'apley10-ch21' }
    ]
  },
  {
    id: 'heel-pain-pathway', title: 'Heel pain: plantar fasciitis or something else?', topic: 'plantar-fasciitis',
    summary: 'Diagnose, then treat in order.', start: 'fit',
    nodes: [
      { id: 'fit', q: 'Pain on the first steps in the morning, medial heel tenderness, limited dorsiflexion, positive windlass test?', options: [{ label: 'Yes', to: 'sys' }, { label: 'No, or not typical', to: 'diff' }] },
      { id: 'diff', result: 'Look for another cause: calcaneal stress fracture, inflammatory arthritis, neuropathy, nerve entrapment, fat pad pain, plantar fibroma. Lateral X-ray, blood tests, MRI as needed.', tone: 'warn', ref: 'jospt-heel-pain-2023' },
      { id: 'sys', q: 'Features of inflammatory disease or diabetes with neuropathy?', options: [{ label: 'Yes', to: 'diff' }, { label: 'No', to: 'treat' }] },
      { id: 'treat', result: 'Stretching of the plantar fascia and calf (A), taping (A), manual therapy (A), resistance exercise (B). Night splint for 1 to 3 months if first-step pain is constant (A). Orthoses combined with other care (C). Do not add therapeutic ultrasound to stretching. Self-limiting: 18 to 36 months or more. If care fails: weight-bearing X-ray, then ultrasound or MRI. Avoid steroid injection if possible (rupture risk). There is no reliable operation.', tone: 'ok', ref: 'jospt-heel-pain-2023' }
    ]
  },
  {
    id: 'elbow-injury-pathway', title: 'Injured elbow: what is it and what next?', topic: 'elbow-fractures-dislocation',
    summary: 'From the X-ray to the plan.', start: 'dis',
    nodes: [
      { id: 'dis', q: 'Is the elbow dislocated (triangle of epicondyles and olecranon disrupted, joint out on X-ray)?', options: [{ label: 'Yes', to: 'nv' }, { label: 'No', to: 'fx' }] },
      { id: 'nv', q: 'Is the hand pale or numb, or is the injury open?', options: [{ label: 'Yes', to: 'urgent' }, { label: 'No', to: 'red' }] },
      { id: 'urgent', result: 'Inpatient referral. Reduce and splint, recheck the pulse and nerves, and repeat the X-ray. Surgery is likely.', tone: 'warn', ref: 'mcrae4-ch10' },
      { id: 'red', q: 'Reduce under sedation: counter-traction, in-line traction, clunk, flex to 90°, backslab at 90°. Then repeat the X-ray. Is the joint congruent, with no radial head or coronoid fracture?', options: [{ label: 'Yes, simple dislocation', to: 'simple' }, { label: 'No, fracture or redisplaced', to: 'complex' }] },
      { id: 'simple', result: 'Backslab at 90° for 1 to 2 weeks, then early movement. Outpatient follow-up.', tone: 'ok', ref: 'mcrae4-ch10' },
      { id: 'complex', result: 'Complex injury. Radial head and coronoid with dislocation is the terrible triad. Refer for surgery: fix or replace the radial head, repair the lateral ligament, fix the coronoid if needed.', tone: 'warn', ref: 'mcrae4-ch10' },
      { id: 'fx', q: 'Where is the fracture?', options: [{ label: 'Radial head or neck', to: 'rh' }, { label: 'Olecranon', to: 'ol' }] },
      { id: 'rh', q: 'Is there wrist pain at the distal radio-ulnar joint, an ulna fracture, or a locked or unstable elbow?', options: [{ label: 'Yes', to: 'unst' }, { label: 'No', to: 'mason' }] },
      { id: 'unst', result: 'Essex-Lopresti or Monteggia. Inpatient referral. Do not excise the radial head.', tone: 'warn', ref: 'mcrae4-ch10' },
      { id: 'mason', result: 'Mason I and II: move early within comfort, expect to lose the last 5 to 10° of extension. Mason III, or loss of rotation, crepitus or pain: trauma clinic and consider surgery.', tone: 'ok', ref: 'mcrae4-ch10' },
      { id: 'ol', q: 'Is the fracture displaced?', options: [{ label: 'No (Mayo 1)', to: 'ol1' }, { label: 'Yes', to: 'age' }] },
      { id: 'ol1', result: 'Collar and cuff. Free active movement.', tone: 'ok', ref: 'mcrae4-ch10' },
      { id: 'age', q: 'Is it a fracture-dislocation (Mayo 3), or is the patient 70 or younger?', options: [{ label: 'Yes', to: 'ops' }, { label: 'No, over 70 and stable', to: 'nonop' }] },
      { id: 'nonop', result: 'Non-operative care often gives good function even with full displacement.', tone: 'ok', ref: 'mcrae4-ch10' },
      { id: 'ops', result: 'Surgery. Simple fracture (2A): tension band wire. Comminuted joint surface (2B) or Mayo 3: low-profile plate.', tone: 'op', ref: 'mcrae4-ch10' }
    ]
  },
  {
    id: 'tibial-plateau-decision', title: 'Plateau fracture: brace, fix or stage?', topic: 'tibial-plateau-fracture',
    summary: 'From X-ray and CT to the treatment path.', start: 'nv',
    nodes: [
      { id: 'nv', q: 'Pulseless or cold foot, new nerve deficit, or signs of compartment syndrome?', options: [{ label: 'Yes', to: 'urg' }, { label: 'No', to: 'ct' }] },
      { id: 'urg', result: 'Emergency. Vascular and orthopaedic review; treat compartment syndrome by fasciotomy; stabilise the fracture with a spanning fixator if needed.', tone: 'warn', ref: 'apley10-ch31' },
      { id: 'ct', q: 'Displaced split or depressed joint surface on X-ray and CT?', options: [{ label: 'No, undisplaced (type 1)', to: 'brace' }, { label: 'Yes', to: 'hi' }] },
      { id: 'brace', result: 'Non-operative: when pain and swelling settle fit a hinged brace for early movement; restrict weight-bearing at first; repeat X-rays to check for displacement.', tone: 'ok', ref: 'apley10-ch31' },
      { id: 'hi', q: 'Both condyles or shaft separated (type 5 or 6), or the soft tissues badly swollen?', options: [{ label: 'Yes', to: 'stage' }, { label: 'No', to: 'frail' }] },
      { id: 'stage', result: 'Provisional splint or external fixator. Wait 2 to 3 weeks for the soft tissues, then fix through two incisions or with a circular fixator. Plan by columns on CT.', tone: 'op', ref: 'apley10-ch31' },
      { id: 'frail', q: 'Depression under 5 mm, stable knee, or old frail osteoporotic patient?', options: [{ label: 'Yes', to: 'nonop' }, { label: 'No, depression over 5 mm or young patient', to: 'orif' }] },
      { id: 'nonop', result: 'Non-operative treatment aiming for movement and function rather than perfect anatomy. Review with X-rays.', tone: 'ok', ref: 'apley10-ch31' },
      { id: 'orif', result: 'Open reduction: elevate the depressed surface, bone graft, raft screws and buttress plate (or lag screws for a simple split). Check the surface by arthroscopy or arthrotomy. Early knee movement.', tone: 'op', ref: 'apley10-ch31' }
    ]
  },
  {
    id: 'hot-joint-pathway', title: 'Hot, painful joint or limb: what to do first', topic: 'septic-arthritis-osteomyelitis',
    summary: 'From suspicion to aspiration and treatment.', start: 'sus',
    nodes: [
      { id: 'sus', q: 'Fever, hot tender joint or bone, refuses to bear weight or use the limb?', options: [{ label: 'Yes', to: 'bloods' }, { label: 'No, well child with a stiff joint', to: 'syn' }] },
      { id: 'syn', result: 'Think of transient synovitis, trauma or another cause. Use the Kocher criteria. Safety-net and review the child in 24 hours.', tone: 'ok', ref: 'apley10-ch2' },
      { id: 'bloods', q: 'Take blood count, CRP, ESR and blood culture, and give analgesia. Is there a joint effusion on examination or ultrasound?', options: [{ label: 'Yes, effusion', to: 'asp' }, { label: 'No effusion, bone tender (metaphysis)', to: 'osteo' }] },
      { id: 'asp', result: 'Aspirate the joint (ultrasound-guided at the hip) and send cell count, Gram stain and culture. If pus or turbid fluid, or white count over 100,000 per mL with over 90% neutrophils, treat as septic arthritis: IV antibiotics and drainage (arthrotomy and washout, especially at the hip or in infants).', tone: 'op', ref: 'icmr-stw-2022' },
      { id: 'osteo', result: 'Suspect osteomyelitis. X-ray (often normal early), MRI or ultrasound for a subperiosteal collection, aspirate any collection. Start IV antibiotics once samples are taken. Drain if no improvement within 36 hours, deep pus signs or pus on aspiration.', tone: 'op', ref: 'apley10-ch2' }
    ]
  },
  {
    id: 'septic-joint-treatment', title: 'Septic joint: antibiotics, drainage and review', topic: 'septic-arthritis-osteomyelitis',
    summary: 'Treatment steps once septic arthritis is likely.', start: 'cult',
    nodes: [
      { id: 'cult', q: 'Joint fluid and blood cultures taken?', options: [{ label: 'Not yet', to: 'take' }, { label: 'Yes', to: 'abx' }] },
      { id: 'take', result: 'Aspirate and take blood cultures first, but do not delay antibiotics for results. If a higher centre is more than 2 to 3 hours away, give the first IV dose and refer (ICMR).', tone: 'warn', ref: 'icmr-stw-2022' },
      { id: 'abx', q: 'Hip involved, very young infant, thick pus, or no improvement in 48 hours?', options: [{ label: 'Yes', to: 'drain' }, { label: 'No, early case at another joint', to: 'aspir' }] },
      { id: 'drain', result: 'Open drainage and washout under anaesthesia. Continue IV antibiotics (ICMR: 2 weeks, then oral for 4 weeks), changing by culture. Splint the hip abducted and flexed on traction.', tone: 'op', ref: 'apley10-ch2' },
      { id: 'aspir', result: 'Start IV antibiotics. Repeated closed aspiration may be enough in an older child with early disease (under 3 days). If there is no improvement within 48 hours, drain it open. Monitor CRP and ESR; step down to oral when improving.', tone: 'ok', ref: 'apley10-ch2' }
    ]
  },
  {
    id: 'cervical-spine-pathway', title: 'Neck injury: clear, image or refer?', topic: 'cervical-spine-injury',
    summary: 'Decide whether the neck can be cleared or needs imaging.', start: 'neuro',
    nodes: [
      { id: 'neuro', q: 'New weakness, numbness, loss of sensation, or other sign of cord injury?', options: [{ label: 'Yes', to: 'cord' }, { label: 'No', to: 'clear' }] },
      { id: 'cord', result: 'Keep fully immobilised. Urgent scan and spinal team. Document the neurology (ASIA chart) before and after any move.', tone: 'warn', ref: 'mcrae4-ch14' },
      { id: 'clear', q: 'Is the patient fully alert, with no head injury, no drugs or alcohol, no distracting injury, and no midline neck pain or tenderness?', options: [{ label: 'Yes', to: 'rom' }, { label: 'No, or cannot tell', to: 'image' }] },
      { id: 'rom', q: 'Can the patient turn the chin to each shoulder and flex the neck without pain?', options: [{ label: 'Yes', to: 'cleared' }, { label: 'No', to: 'image' }] },
      { id: 'cleared', result: 'The spine can be cleared clinically. Sit up gradually and examine again. In alert, stable adults the Canadian C-spine rule gives the same decision.', tone: 'ok', ref: 'mcrae4-ch14' },
      { id: 'image', result: 'Image the neck. CT is the first choice. If CT is not available, take lateral, open-mouth and AP views (add a swimmer’s view if C7/T1 is not visible). Keep the collar on until the result and examination agree. Children under 16: CT alone does not clear the spine.', tone: 'op', ref: 'mcrae4-ch14' }
    ]
  },
  {
    id: 'hip-pain-pathway', title: 'Adult hip or groin pain: step-by-step', topic: 'hip-osteoarthritis-tha',
    summary: 'From the first examination to the likely cause.', start: 'red',
    nodes: [
      { id: 'red', q: 'Fever, night sweats, recent injury, a hot hip, or very severe pain at rest?', options: [{ label: 'Yes', to: 'urgent' }, { label: 'No', to: 'rom' }] },
      { id: 'urgent', result: 'Not simple OA. Think of infection, fracture, avascular necrosis or tumour. Examine, X-ray and arrange urgent review.', tone: 'warn', ref: 'apley10-ch19' },
      { id: 'rom', q: 'Is internal rotation lost, and does the end of range reproduce the groin pain?', options: [{ label: 'Yes', to: 'xr' }, { label: 'No, hip moves freely and the pain is elsewhere', to: 'other' }] },
      { id: 'other', result: 'Look outside the hip: spine, sacroiliac joint, trochanteric bursa or gluteal tendon, hernia, referred pain.', tone: 'ok', ref: 'apley10-ch19' },
      { id: 'xr', q: 'X-ray: narrowed joint space, osteophytes, sclerosis or cysts?', options: [{ label: 'Yes', to: 'oa' }, { label: 'No, X-ray normal but the hip is clearly the source', to: 'early' }] },
      { id: 'oa', result: 'Hip OA. Look at the shape for a cause: dysplasia, impingement bump or deep socket, old Perthes or slip, old fracture, avascular necrosis. Then follow the treatment pathway.', tone: 'ok', ref: 'apley10-ch19' },
      { id: 'early', result: 'Early or mechanical hip pain, for example femoroacetabular impingement, a labral tear or early avascular necrosis. Refer for MRI and specialist opinion.', tone: 'op', ref: 'apley10-ch19' }
    ]
  },
  {
    id: 'hip-oa-treatment', title: 'Hip OA: non-surgical care or replacement?', topic: 'hip-osteoarthritis-tha',
    summary: 'When to refer for a hip replacement.', start: 'core',
    nodes: [
      { id: 'core', q: 'Has the patient had education, exercise, weight advice, a walking stick and physiotherapy?', options: [{ label: 'No', to: 'start' }, { label: 'Yes', to: 'impact' }] },
      { id: 'start', result: 'Start the basic treatments first: education, exercise (strength, range, pelvic stability), weight loss if needed, stick in the opposite hand, check leg length and footwear. Add pain relief step by step.', tone: 'ok', ref: 'nice-ng226' },
      { id: 'impact', q: 'Is there severe pain on movement, pain at rest or at night, loss of sleep, reduced walking distance or limited daily activity?', options: [{ label: 'Yes, unacceptable despite treatment', to: 'tha' }, { label: 'No, manageable', to: 'review' }] },
      { id: 'review', result: 'Continue non-surgical care and review. Hip OA can worsen quickly over weeks to months, so ask the patient to return if symptoms change.', tone: 'ok', ref: 'apley10-ch5' },
      { id: 'tha', result: 'Refer for hip replacement. Do not exclude anyone because of age, sex, smoking, comorbidity or weight; explain that these change the risk. Discuss realistic expectations and that younger patients face a higher chance of revision (1 in 3 under 50, 1 in 20 at 70 and over).', tone: 'op', ref: 'apley10-ch19' }
    ]
  },
  {
    id: 'nail-choice', title: 'Which nail? Choose by site', topic: 'intramedullary-nails',
    summary: 'From fracture site to type of nail.', start: 'site',
    nodes: [
      { id: 'site', q: 'Where is the fracture?', options: [{ label: 'Tibial shaft', to: 'tib' }, { label: 'Femoral shaft', to: 'fem' }, { label: 'Below or around the lesser trochanter', to: 'prox' }, { label: 'Humeral shaft', to: 'hum' }] },
      { id: 'tib', result: 'Interlocking tibial nail with at least 2 locking holes at each end. Fractures at the ends of the bone need extra locking options. Open fractures up to grade IIIB can be nailed after debridement (Tanna).', tone: 'op', ref: 'tanna3-interlocking' },
      { id: 'fem', q: 'Obese, floating knee, ipsilateral neck and shaft fracture, or multiple trauma?', options: [{ label: 'Yes', to: 'retro' }, { label: 'No', to: 'ante' }] },
      { id: 'retro', result: 'Retrograde femoral nail is considered the treatment of choice (Tanna).', tone: 'op', ref: 'tanna3-interlocking' },
      { id: 'ante', result: 'Antegrade femoral nail. Newer nails with a 6° proximal bend allow entry at the greater trochanter tip instead of the piriformis fossa. Closed nailing needs a fracture table and an image intensifier.', tone: 'op', ref: 'tanna3-interlocking' },
      { id: 'prox', result: 'Cephalomedullary nail (Gamma, proximal femoral nail or Recon). Tanna favours a nail over a plate when the medial cortex is deficient. See the Intertrochanteric and Subtrochanteric topics for the sourced comparison with a sliding hip screw.', tone: 'op', ref: 'tanna3-interlocking' },
      { id: 'hum', result: 'Be cautious: the humerus is not weight-bearing and nailing risks the rotator cuff and radial nerve. Lock at least one end. See the Humeral Shaft topic for indications.', tone: 'warn', ref: 'tanna3-interlocking' }
    ]
  },
  {
    id: 'nail-locking-mode', title: 'Static or dynamic locking?', topic: 'intramedullary-nails',
    summary: 'Pick the locking mode and know when dynamization helps.', start: 'pattern',
    nodes: [
      { id: 'pattern', q: 'Is the fracture comminuted or unstable?', options: [{ label: 'Yes', to: 'static' }, { label: 'No, a transverse or short oblique fracture', to: 'dyn' }] },
      { id: 'static', result: 'Static locking: screws in round holes at both ends. It holds length and rotation. There is no role for dynamization in a comminuted fracture; it leads to shortening.', tone: 'ok', ref: 'tanna3-interlocking' },
      { id: 'dyn', result: 'Dynamic locking is possible if the nail offers oval holes or locking at one end only. Many fractures unite with static locking.', tone: 'ok', ref: 'tanna3-interlocking' }
    ]
  },
  {
    id: 'shoulder-pain-pathway', title: 'Shoulder pain: from history to plan', topic: 'rotator-cuff-tear',
    summary: 'Is it the cuff, a stiff shoulder, or not the shoulder at all?', start: 'red',
    nodes: [
      { id: 'red', q: 'Fever, hot swollen joint, severe injury, or pain with neck symptoms, arm numbness or chest pain?', options: [{ label: 'Yes', to: 'refer' }, { label: 'No', to: 'rom' }] },
      { id: 'refer', result: 'Not a simple cuff problem. Examine for infection, fracture or dislocation, and the neck and chest. Refer urgently if septic arthritis or a locked dislocation is possible.', tone: 'warn', ref: 'apley10-ch13' },
      { id: 'rom', q: 'Is passive movement as limited as active movement, in all directions?', options: [{ label: 'Yes, stiff in every direction', to: 'fs' }, { label: 'No, passive movement is better than active', to: 'weak' }] },
      { id: 'fs', result: 'Likely frozen shoulder. See the Frozen Shoulder pathway.', tone: 'ok', ref: 'apley10-ch13' },
      { id: 'weak', q: 'Is there weakness (empty can, external rotation lag, lift-off or belly press), or does the arm drop?', options: [{ label: 'Yes', to: 'tear' }, { label: 'No, painful arc only', to: 'impinge' }] },
      { id: 'tear', result: 'Suspect a cuff tear. Get X-rays, then an ultrasound or MRI if it will change treatment. See the cuff tear pathway for treatment.', tone: 'op', ref: 'aaos-rotator-cuff-2025' },
      { id: 'impinge', result: 'Subacromial pain. Start with physiotherapy and simple pain relief. One steroid injection can give short-term relief. Review at about 3 months and scan if pain or weakness persists.', tone: 'ok', ref: 'aaos-rotator-cuff-2025' }
    ]
  },
  {
    id: 'cuff-tear-decision', title: 'Cuff tear: physiotherapy or surgery?', topic: 'rotator-cuff-tear',
    summary: 'Who needs repair and who can start with exercises.', start: 'acute',
    nodes: [
      { id: 'acute', q: 'Sudden loss of active abduction after a fall or dislocation?', options: [{ label: 'Yes', to: 'early' }, { label: 'No, gradual', to: 'size' }] },
      { id: 'early', result: 'Acute tear. Scan early and refer. In a young patient with a full-thickness tear, early repair is considered (Apley). In an older patient the rupture is often painless and may be managed without repair.', tone: 'op', ref: 'apley10-ch13' },
      { id: 'size', q: 'Is it a small or medium full-thickness tear (or a partial tear)?', options: [{ label: 'Yes', to: 'physio' }, { label: 'No, massive, several tendons, head riding up', to: 'massive' }] },
      { id: 'physio', result: 'Physiotherapy and surgery both improve pain and function (AAOS, strong). Start with physiotherapy and consider one steroid injection. If pain or weakness has not settled after about 3 months, or the patient is young and active, discuss repair.', tone: 'ok', ref: 'aaos-rotator-cuff-2025' },
      { id: 'massive', result: 'Massive tear. Refer to a shoulder surgeon. If the tear cannot be repaired and treatment has failed, reverse shoulder replacement may be considered (AAOS consensus).', tone: 'op', ref: 'aaos-rotator-cuff-2025' }
    ]
  },
  {
    id: 'frozen-shoulder-pathway', title: 'Stiff shoulder: is it frozen shoulder?', topic: 'frozen-shoulder',
    summary: 'Confirm the diagnosis and rule out mimics.', start: 'unwell',
    nodes: [
      { id: 'unwell', q: 'Fever, hot joint, or diabetes with an unwell patient?', options: [{ label: 'Yes', to: 'inf' }, { label: 'No', to: 'prior' }] },
      { id: 'inf', result: 'Exclude infection before anything else. Blood tests and urgent senior review.', tone: 'warn', ref: 'apley10-ch13' },
      { id: 'prior', q: 'Earlier fracture, dislocation or surgery, or a fit or electric shock?', options: [{ label: 'Yes', to: 'mimic' }, { label: 'No', to: 'xr' }] },
      { id: 'mimic', result: 'Look for post-traumatic stiffness or a locked posterior dislocation. Take an axillary view or CT.', tone: 'warn', ref: 'apley10-ch13' },
      { id: 'xr', q: 'X-ray normal, with painful restriction of active and passive movement in all directions?', options: [{ label: 'Yes', to: 'fs' }, { label: 'No', to: 'other' }] },
      { id: 'fs', result: 'Frozen shoulder. Explain the three phases and the 18-month course. Start with physiotherapy and consider a steroid injection.', tone: 'ok', ref: 'ukfrost-hta-2020' },
      { id: 'other', result: 'Not typical. Consider arthritis, a cuff tear, calcific deposits or referred pain from the neck.', tone: 'warn', ref: 'apley10-ch13' }
    ]
  },
  {
    id: 'frozen-shoulder-treatment', title: 'Frozen shoulder: treatment ladder', topic: 'frozen-shoulder',
    summary: 'What to offer and when to move up.', start: 'first',
    nodes: [
      { id: 'first', q: 'Has the patient already had early physiotherapy with a steroid injection?', options: [{ label: 'No', to: 'step1' }, { label: 'Yes, and still stiff and limited after several months', to: 'step2' }] },
      { id: 'step1', result: 'Step 1: explain the course (about 18 months), give simple pain relief, and start structured physiotherapy with a steroid injection. This was low in cost and as effective as surgery on the shoulder score in UK FROST.', tone: 'ok', ref: 'ukfrost-hta-2020' },
      { id: 'step2', result: 'Step 2: refer for manipulation under anaesthesia or arthroscopic capsular release. Differences at 12 months were small and below the clinically important level. Manipulation was the most cost-effective; capsular release cost most and carried the most risk.', tone: 'op', ref: 'ukfrost-hta-2020' }
    ]
  },
  {
    id: 'shoulder-dislocation-pathway', title: 'Shoulder dislocation: assess, classify, reduce', topic: 'shoulder-dislocation',
    summary: 'From the first check of pulses to the right reduction method.', start: 'nv',
    nodes: [
      { id: 'nv', q: 'Before anything else: is the hand pulseless or cold, or is there a major nerve deficit?', options: [{ label: 'Yes', to: 'vasc' }, { label: 'No, pulses and sensation intact (or only a patch of numbness over the deltoid)', to: 'xray' }] },
      { id: 'vasc', result: 'Possible axillary artery or brachial plexus injury. Urgent senior orthopaedic (and vascular) review. Examine for ischaemia before and after any reduction, and document the deficit before touching the arm.', tone: 'warn', ref: 'apley10-ch24' },
      { id: 'xray', q: 'AP plus a modified axial (or scapular-Y) view. Where is the humeral head?', options: [{ label: 'In front of the glenoid, below the coracoid', to: 'fx' }, { label: 'Behind the glenoid: “light-bulb” head on the AP, arm locked in internal rotation, cannot externally rotate', to: 'post' }, { label: 'Arm stuck up in abduction (“salute”), head below the glenoid', to: 'inf' }] },
      { id: 'fx', q: 'Is there a fracture of the humeral neck?', options: [{ label: 'Yes (fracture-dislocation)', to: 'fxd' }, { label: 'No, or only a greater tuberosity fracture', to: 'ant' }] },
      { id: 'fxd', result: 'Do not attempt closed reduction in the emergency department. Refer to orthopaedics: three-part fracture-dislocations usually need open reduction and fixation, and the brachial plexus is at risk.', tone: 'warn', ref: 'mcrae4-ch8' },
      { id: 'ant', result: 'Closed reduction under analgesia or sedation, as early as possible. Slow, controlled movements, no great force (fractures and plexus injuries follow force). Scapular manipulation, Milch or FARES-type techniques and traction–countertraction (Hippocratic, Stimson) each succeeded in about 80% of first attempts. After reduction: repeat X-ray, recheck pulses and nerves, test deltoid contraction, sling.', tone: 'op', ref: 'baden-reduction-2023' },
      { id: 'post', result: 'Posterior dislocation (missed at first in up to two-thirds). Reduce under sedation or anaesthesia: traction with some internal rotation, flex and adduct, press the head forward from behind, then rotate externally gently. Do not force external rotation if locked. Use CT if the X-ray is doubtful.', tone: 'op', ref: 'mcrae4-ch8' },
      { id: 'inf', result: 'Inferior dislocation (luxatio erecta) nearly always has a neurovascular problem. Traction in the line of the abducted arm with a sheet round the chest for counter-traction, then slowly adduct the arm. Check pulses and nerves before and after.', tone: 'warn', ref: 'mcrae4-ch8' }
    ]
  },
  {
    id: 'proximal-humerus-decision', title: 'Proximal humerus fracture: operate or not?', topic: 'proximal-humerus-fracture',
    summary: 'Most are managed in a sling; who needs the theatre.', start: 'urgent',
    nodes: [
      { id: 'urgent', q: 'Open fracture, fracture-dislocation, or vascular injury?', options: [{ label: 'Yes', to: 'urg' }, { label: 'No', to: 'minimal' }] },
      { id: 'urg', result: 'Urgent orthopaedic management (fewer than 1% of proximal humerus fractures need urgent surgery). Do not manipulate a fracture-dislocation of the head in the emergency department.', tone: 'warn', ref: 'mcrae4-ch9' },
      { id: 'minimal', q: 'Minimally displaced (no part moved over 1 cm or angled over 45°), or an impacted surgical neck fracture without severe angulation?', options: [{ label: 'Yes', to: 'sling' }, { label: 'No, displaced', to: 'features' }] },
      { id: 'sling', result: 'Non-operative (about 90% of fractures): collar and cuff or sling for comfort, pendular exercises and elbow, wrist and hand movement from the start, fracture-clinic review. Active shoulder exercises once united, at about 6 weeks.', tone: 'ok', ref: 'mcrae4-ch9' },
      { id: 'features', q: 'Greater tuberosity displaced over 1 cm, articular surface tilted over 30°, an “off-ended” surgical neck fracture, or a head-split?', options: [{ label: 'Yes, one of these', to: 'who' }, { label: 'No', to: 'nonop' }] },
      { id: 'nonop', result: 'Non-operative treatment is reasonable: two-, three- and four-part fractures with less than 30° angulation of the articular surface and good cortical contact with the shaft. Many displaced fractures treated without surgery do very well.', tone: 'ok', ref: 'mcrae4-ch9' },
      { id: 'who', q: 'Patient: young or active with good bone, and a head that can be reconstructed?', options: [{ label: 'Yes', to: 'fix' }, { label: 'No: older, osteoporotic, comminuted head', to: 'old' }] },
      { id: 'fix', result: 'Discuss fixation with a senior: locking plate (deltopectoral or deltoid-splitting approach) or locked nail. Check the calcar spike and medial hinge: a short calcar spike (under 8 mm) with a disrupted hinge predicts avascular necrosis.', tone: 'op', ref: 'apley10-ch24' },
      { id: 'old', result: 'Surgery has not been shown to beat non-operative care for most displaced surgical neck fractures (ProFHER: no difference in Oxford Shoulder Score at 2 years, higher cost). Discuss with a senior; arthroplasty (hemiarthroplasty or reverse) is considered when the head is not fixable.', tone: 'op', ref: 'profher-hta-2015' }
    ]
  },
  {
    id: 'ankle-decision', title: 'Ankle fracture: cast, boot or operation?', topic: 'ankle-fracture',
    summary: 'From the skin and the mortise to the treatment (BOAST 2016, AIM trial).', start: 'skin',
    nodes: [
      { id: 'skin', q: 'Open wound, tented or threatened skin, or a dislocated or visibly deformed ankle?', options: [{ label: 'Yes', to: 'emerg' }, { label: 'No', to: 'mortise' }] },
      { id: 'emerg', result: 'Reduce and splint at once, before X-ray if the skin is threatened. Check and record pulses and sensation before and after, and take X-rays after reduction. Open unstable injuries follow open fracture principles.', tone: 'warn', ref: 'boast-ankle-2016' },
      { id: 'mortise', q: 'On the true lateral and mortise views, is the talus square in the mortise (no talar shift, no wide tibiofibular gap, medial clear space no wider than the space above the talus)?', options: [{ label: 'Yes, stable', to: 'stable' }, { label: 'No, unstable', to: 'unstable' }, { label: 'Not sure', to: 'unsure' }] },
      { id: 'stable', result: 'Stable fracture (isolated Weber A, or Weber B with a congruent mortise): analgesia, a support, boot or below-knee cast, and weight bearing as tolerated. Isolated Weber A needs only a firm bandage or stirrup brace. Many do not need fracture clinic follow-up.', tone: 'ok', ref: 'boast-ankle-2016' },
      { id: 'unsure', result: 'Stability uncertain: boot or cast, and review within 2 weeks with a weight-bearing X-ray (or a gravity stress view) to see whether the talus shifts.', tone: 'op', ref: 'apley10-ch32' },
      { id: 'unstable', q: 'Is the patient over 60, frail, or have poor skin?', options: [{ label: 'No, under 60', to: 'young' }, { label: 'Yes', to: 'old' }] },
      { id: 'young', result: 'Reduce and splint, then fix on the day of injury or the next day. If swelling prevents it, elevate and wait. Fix the fibula first, then the medial side, then test the syndesmosis with a hook.', tone: 'op', ref: 'boast-ankle-2016' },
      { id: 'old', result: 'Close contact casting by trained staff is an alternative to surgery if the reduction holds (BOAST). In the AIM trial (620 patients over 60) casting gave the same function at 6 months as surgery, with fewer wound problems (1% vs 10%) but more malunion (15% vs 3%). Diabetic or neuropathic patients: weigh wound and cast skin problems carefully.', tone: 'op', ref: 'aim-2016' }
    ]
  },
  {
    id: 'open-fracture-pathway', title: 'Open fracture: antibiotics, debridement and cover', topic: 'open-fracture-management',
    summary: 'Timing of debridement by wound and energy (BOAST 2017).', start: 'limb',
    nodes: [
      { id: 'limb', q: 'Is the limb ischaemic: cold, pale, pulses absent or unequal, even after realigning it?', options: [{ label: 'Yes', to: 'isch' }, { label: 'No', to: 'dirty' }] },
      { id: 'isch', result: 'Realign and splint, then get urgent vascular assessment (angiography if unclear) with the orthopaedic and plastic team. This is Gustilo IIIC. Give IV antibiotics and tetanus cover now. If a delayed primary amputation is needed, do it within 72 hours.', tone: 'warn', ref: 'boast-open-2017' },
      { id: 'dirty', q: 'Is the wound heavily contaminated (farm, water, sewage) or is the tissue devascularised?', options: [{ label: 'Yes', to: 'now' }, { label: 'No', to: 'energy' }] },
      { id: 'now', result: 'Debride immediately. IV antibiotics as soon as possible, ideally within 1 hour of injury, plus tetanus cover. Until theatre: remove gross contamination only, photograph the wound once, cover with saline gauze under an occlusive film, realign and splint. Long bone, hindfoot and midfoot injuries go to a combined orthopaedic and plastic surgery centre.', tone: 'warn', ref: 'boast-open-2017' },
      { id: 'energy', q: 'High-energy injury (including segmental, gunshot or farmyard injuries)?', options: [{ label: 'Yes', to: 'h12' }, { label: 'No, low energy', to: 'l24' }] },
      { id: 'h12', result: 'Debride within 12 hours. IV antibiotics ideally within 1 hour of injury, plus tetanus cover. Cover the wound as above and splint. Definitive soft tissue cover within 72 hours. Use internal fixation only if cover can follow at once. Grade the injury (Gustilo) after debridement: high-energy, segmental, farmyard and gunshot injuries are type III whatever the wound size.', tone: 'op', ref: 'boast-open-2017' },
      { id: 'l24', result: 'Debride within 24 hours. IV antibiotics ideally within 1 hour of injury, plus tetanus cover. Cover the wound as above and splint. Definitive soft tissue cover within 72 hours, and internal fixation only if cover can follow at once. Grade (Gustilo) after debridement.', tone: 'op', ref: 'boast-open-2017' }
    ]
  },
  {
    id: 'compartment-pathway', title: 'Suspected compartment syndrome', topic: 'compartment-syndrome',
    summary: 'First steps, when to decompress, and the late presenter (BOAST 2025).', start: 'sus',
    nodes: [
      { id: 'sus', q: 'Pain out of proportion or a bursting feeling, pain on passive stretch of the muscles, or new altered sensation or weakness in a limb?', options: [{ label: 'Yes', to: 'release' }, { label: 'No', to: 'watch' }] },
      { id: 'watch', result: 'Compartment syndrome is not suggested now. Keep examining at-risk patients (elbow and forearm fractures, proximal tibia, crush injuries, tight casts), especially those who cannot report pain (sedated, regional block).', tone: 'ok', ref: 'boast-acs-2025' },
      { id: 'release', q: 'Release every circumferential dressing and split padding down to skin, and elevate the limb. After 30 minutes, are the signs gone?', options: [{ label: 'Yes, clearly gone', to: 'resolved' }, { label: 'No, or unsure', to: 'diag' }] },
      { id: 'resolved', result: 'It was probably the dressing or cast. Keep reviewing the limb regularly.', tone: 'ok', ref: 'boast-acs-2025' },
      { id: 'diag', q: 'Is the diagnosis clear from the clinical picture?', options: [{ label: 'Yes', to: 'late' }, { label: 'No, inconclusive', to: 'unclear' }] },
      { id: 'unclear', result: 'Review hourly, measure compartment pressure with a simultaneous blood pressure (a difference of diastolic pressure minus compartment pressure under 30 mmHg raises the risk), and get senior review.', tone: 'warn', ref: 'boast-acs-2025' },
      { id: 'late', q: 'Late presentation or late diagnosis (many hours, muscle may be dead)?', options: [{ label: 'No', to: 'fasc' }, { label: 'Yes', to: 'lateplan' }] },
      { id: 'fasc', result: 'Immediate surgical decompression (emergency). Open every involved compartment, using two incisions for the four leg compartments, debride dead muscle, leave the wounds open and record each compartment’s appearance. Discuss with plastic surgery within 24 hours and re-explore within 72 hours.', tone: 'op', ref: 'boast-acs-2025' },
      { id: 'lateplan', result: 'Late fasciotomy has a high risk of complications: involve two consultants. Non-operative care with renal assessment and protection is an option. Watch for kidney failure from myoglobin.', tone: 'warn', ref: 'boast-acs-2025' }
    ]
  },
  {
    id: 'supracondylar-pathway', title: 'Child with a supracondylar humerus fracture', topic: 'supracondylar-humerus-child',
    summary: 'Circulation first, then Gartland type to treatment.', start: 'circ',
    nodes: [
      { id: 'circ', q: 'Open injury, absent radial pulse, poorly perfused hand, or threatened skin?', options: [{ label: 'Yes', to: 'urgent' }, { label: 'No', to: 'type' }] },
      { id: 'urgent', result: 'Operate urgently (BOAST). Most circulation problems settle after reduction, and a pink, warm hand needs no brachial artery exploration, with or without a pulse. If the wrist pulse is absent and the hand is not perfused after reduction, explore the antecubital fossa (AAOS consensus). Pain on passive stretch, pallor or paraesthesia: think compartment syndrome.', tone: 'warn', ref: 'boast-supracondylar-2020' },
      { id: 'type', q: 'Gartland type on the lateral view (the anterior humeral line should pass through the middle of the capitellum)?', options: [{ label: 'I, undisplaced', to: 'g1' }, { label: 'II, angulated', to: 'g2' }, { label: 'III, completely displaced', to: 'g3' }] },
      { id: 'g1', result: 'Non-surgical: above-elbow cast with the elbow at 90° for 3 weeks. X-ray at about 1 week to check it has not displaced.', tone: 'ok', ref: 'aaos-pshf-2011' },
      { id: 'g2', result: 'Displaced fractures: closed reduction and pin fixation, on the day of injury (BOAST, AAOS). Apley: type IIA closed reduction under general anaesthesia, K-wires if flexion threatens circulation or the reduction is unstable; type IIB closed reduction and percutaneous K-wires as soon as possible.', tone: 'op', ref: 'boast-supracondylar-2020' },
      { id: 'g3', result: 'Closed reduction and percutaneous pinning on the day of injury, with at least two K-wires that engage the cortex above the fracture. Record nerve function before and after. Open reduction if irreducible, open, or vascular injury. If a medial wire is used, protect the ulnar nerve; a new nerve deficit after manipulation needs exploration.', tone: 'op', ref: 'boast-supracondylar-2020' }
    ]
  },
  {
    id: 'scaphoid-pathway', title: 'Suspected scaphoid fracture', topic: 'scaphoid-fracture',
    summary: 'From the scaphoid series to cast or screw.', start: 'xray',
    nodes: [
      { id: 'xray', q: 'Snuffbox or scaphoid tubercle tenderness after a fall on the hand. Does the scaphoid series (including two oblique views) show a fracture?', options: [{ label: 'Yes', to: 'where' }, { label: 'No', to: 'occult' }] },
      { id: 'occult', result: 'Do not rule it out. Immobilise the wrist. NICE: MRI is first-line for a suspected scaphoid fracture. Otherwise repeat the X-ray at 2 weeks (Apley). CT is the most reliable test to confirm union later.', tone: 'warn', ref: 'nice-ng38' },
      { id: 'where', q: 'Which type is it?', options: [{ label: 'Tubercle', to: 'tub' }, { label: 'Waist, undisplaced', to: 'waist' }, { label: 'Displaced', to: 'disp' }, { label: 'Proximal pole', to: 'prox' }] },
      { id: 'tub', result: 'Cast for 4 to 6 weeks. Usually no complications; occasionally a non-union needs a small fragment excised or a larger one grafted.', tone: 'ok', ref: 'apley10-ch26-scaphoid' },
      { id: 'waist', result: 'Cast from the upper forearm to just short of the knuckle (MCP) joints, thumb not included, for 6 to 8 weeks (about 90% heal). Or a percutaneous screw for an earlier return to work or sport. At 6 to 8 weeks: non-tender and healed on X-ray, free the wrist; still tender, 4 more weeks; delayed union, bone graft and fixation.', tone: 'op', ref: 'apley10-ch26-scaphoid' },
      { id: 'disp', result: 'Reduce (closed if possible) and fix with a compression screw.', tone: 'op', ref: 'apley10-ch26-scaphoid' },
      { id: 'prox', result: 'High risk of non-union and avascular necrosis. Consider early fixation through a small dorsal incision. A dense proximal fragment at 2 to 3 months suggests avascular necrosis.', tone: 'op', ref: 'apley10-ch26-scaphoid' }
    ]
  }
];

export const PATHWAY_MAP: Record<string, Pathway> = Object.fromEntries(PATHWAYS.map((p) => [p.id, p]));
