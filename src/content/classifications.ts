/**
 * Classifications for knee and hip arthroplasty.
 *
 * Each entry gives the grade, what you see, and (only where a named source says it) what it
 * changes. Grades marked "Checked" in `check` were read in the supplied textbooks; the others
 * are from the original paper's well-known definition and are listed on the Review checklist.
 * Do not add a grade whose wording has not been checked against a named source.
 */
export interface Grade {
  /** Short label shown in the coloured badge, e.g. "IIIA". */
  grade: string;
  /** What defines it. */
  features: string;
  /** What it means for surgery, if the source says so. */
  plan?: string;
}

export interface Classification {
  id: string;
  title: string;
  sub: string;
  joint: 'knee' | 'hip' | 'both';
  group: 'Arthritis grading' | 'Bone loss and deformity' | 'Fractures' | 'Radiographic zones' | 'Infection and other' | 'Perioperative';
  /** One line on how to apply it. */
  use: string;
  grades: Grade[];
  refs: string[];
  /** What a consultant should double-check (shown on the Review checklist). */
  check?: string[];
  topic?: string;
}

export const CLASSIFICATION_GROUPS: Classification['group'][] = ['Arthritis grading', 'Bone loss and deformity', 'Fractures', 'Radiographic zones', 'Infection and other', 'Perioperative'];

export const CLASSIFICATIONS: Classification[] = [
  // ------------------------------------------------------------ Arthritis grading
  {
    id: 'kellgren-lawrence', title: 'Kellgren–Lawrence grade', sub: 'Radiographic osteoarthritis, knee and hip', joint: 'both', group: 'Arthritis grading',
    use: 'Grade on a weight-bearing film. The grade describes the X-ray only. The decision to operate rests on symptoms and function, not on the grade.',
    grades: [
      { grade: '0', features: 'No radiographic features of osteoarthritis.' },
      { grade: '1', features: 'Doubtful joint space narrowing and possible osteophytic lipping.' },
      { grade: '2', features: 'Definite osteophytes and possible joint space narrowing.' },
      { grade: '3', features: 'Multiple osteophytes, definite joint space narrowing, some sclerosis and possible bone-end deformity.' },
      { grade: '4', features: 'Large osteophytes, marked joint space narrowing, severe sclerosis and definite bone-end deformity.' }
    ],
    refs: ['kellgren-lawrence-1957', 'nice-ng226'], topic: 'knee-osteoarthritis',
    check: ['Wording of grades 1 to 3 is the commonly used summary of the 1957 atlas, not the original text. Confirm against the paper.']
  },
  {
    id: 'ahlback', title: 'Ahlbäck grade', sub: 'Knee osteoarthritis by joint space and bone loss', joint: 'knee', group: 'Arthritis grading',
    use: 'Grades the tibiofemoral compartment on a standing AP film. Useful when you want the size of the bone defect, not only the joint space.',
    grades: [
      { grade: 'I', features: 'Joint space narrowing: under 3 mm, or under half the width of the other compartment.' },
      { grade: 'II', features: 'Joint space obliterated.' },
      { grade: 'III', features: 'Bone defect (attrition) under 5 mm.' },
      { grade: 'IV', features: 'Bone defect of 5 to 10 mm.' },
      { grade: 'V', features: 'Bone defect over 10 mm, often with subluxation and arthritis of the other compartment.' }
    ],
    refs: ['ahlback-1968'], topic: 'knee-osteoarthritis',
    check: ['Grade wording is from the commonly quoted summary of the 1968 monograph, which was not read directly. Confirm the 3 mm, 5 mm and 10 mm limits.']
  },
  {
    id: 'tonnis', title: 'Tönnis grade', sub: 'Hip osteoarthritis on an AP pelvis', joint: 'hip', group: 'Arthritis grading',
    use: 'Grade on a standing AP pelvis. Like Kellgren–Lawrence it describes the X-ray, not the need for surgery.',
    grades: [
      { grade: '0', features: 'No signs of osteoarthritis.' },
      { grade: '1', features: 'Slight sclerosis of the head and acetabulum, slight joint space narrowing, marginal lipping.' },
      { grade: '2', features: 'Small cysts in the head or acetabulum, moderate joint space narrowing, moderate loss of head sphericity.' },
      { grade: '3', features: 'Large cysts, severe narrowing or obliteration of the joint space, severe head deformity or necrosis.' }
    ],
    refs: ['apley10-ch19'], topic: 'hip-osteoarthritis-tha',
    check: ['Grade wording is from the standard description of Tönnis (1987 monograph, not read). Confirm before use as a research grade.']
  },
  {
    id: 'arco-2019', title: 'ARCO stage (2019 revision)', sub: 'Osteonecrosis of the femoral head', joint: 'hip', group: 'Arthritis grading',
    use: 'Stage with X-ray plus MRI. A normal X-ray with a positive MRI is stage I. Collapse (stage III) moves the plan from joint saving towards replacement.',
    grades: [
      { grade: 'I', features: 'X-ray normal. MRI or bone scan positive.' },
      { grade: 'II', features: 'X-ray abnormal (subtle sclerosis, focal osteoporosis or cysts). No subchondral fracture and no flattening.', plan: 'Pre-collapse: joint saving may be considered (ARCO/AAOS 2026).' },
      { grade: 'IIIA', features: 'Subchondral fracture or collapse, depression of 2 mm or less.', plan: 'Replacement is favoured over joint saving (weak recommendation, very low evidence).' },
      { grade: 'IIIB', features: 'Subchondral fracture or collapse, depression over 2 mm.', plan: 'Replacement is favoured over joint saving (weak recommendation, very low evidence).' },
      { grade: 'IV', features: 'Osteoarthritis: joint space narrowing, acetabular changes, joint destruction.', plan: 'Arthroplasty.' }
    ],
    refs: ['arco-staging-2019', 'arco-aaos-onfh-2026'], topic: 'hip-avn',
    check: ['Only the abstract of the 2019 staging paper was read (same as the AVN topic). Confirm the 2 mm limit and the stage definitions in the full paper.']
  },
  // ------------------------------------------------------------ Bone loss and deformity
  {
    id: 'crowe', title: 'Crowe type', sub: 'Dysplastic hip: how far the femur has migrated', joint: 'hip', group: 'Bone loss and deformity',
    use: 'On an AP pelvis, measure the vertical distance from the interteardrop line to the medial head–neck junction of the involved hip. Divide it by the vertical height of the opposite femoral head. If the opposite head is also deformed, take 20% of the pelvic height (iliac crest to ischial tuberosities) as head height.',
    grades: [
      { grade: 'I', features: 'Subluxation under 50%.', plan: 'Little bony deformity. The cup goes in the true acetabulum without difficulty (Campbell).' },
      { grade: 'II', features: 'Subluxation 50% to 75%.', plan: 'With the cup in the true acetabulum a large superior deficit remains. Grafting is usually not needed if the cup sits slightly high but not lateralised (Campbell).' },
      { grade: 'III', features: 'Subluxation 75% to 100%.', plan: 'Same cup problem as type II. Femoral length is harder: the femur must come down several centimetres, and hamstrings and rectus femoris often limit it (Campbell).' },
      { grade: 'IV', features: 'Subluxation over 100% (high dislocation).', plan: 'Cup in the true acetabulum, femoral shortening osteotomy usually needed. Plan no more than 3 to 4 cm of lengthening, and watch the sciatic nerve (Campbell).' }
    ],
    refs: ['campbell-2021-ch3', 'crowe-1979'], topic: 'hip-osteoarthritis-tha',
    check: ['Grades and measurement read in Campbell ch. 3. The surgical comments are Campbell’s summary, not a guideline.']
  },
  {
    id: 'hartofilakidis', title: 'Hartofilakidis type', sub: 'Dysplastic hip: dysplasia, low or high dislocation', joint: 'hip', group: 'Bone loss and deformity',
    use: 'An alternative to Crowe, based on where the head sits relative to the true acetabulum.',
    grades: [
      { grade: 'A', features: 'Dysplasia: the head stays within the true acetabulum, which is deficient.' },
      { grade: 'B', features: 'Low dislocation: the head articulates with a false acetabulum that overlaps part of the true one.' },
      { grade: 'C', features: 'High dislocation: the head has migrated superoposteriorly and has no contact with the true acetabulum.' }
    ],
    refs: ['hartofilakidis-1996'],
    check: ['Wording is from the standard description of the 1996 paper (not read). Check the paper before quoting.']
  },
  {
    id: 'dorr', title: 'Dorr type', sub: 'Shape and bone quality of the proximal femur', joint: 'hip', group: 'Bone loss and deformity',
    use: 'Read it on the AP and lateral films before choosing a stem and fixation.',
    grades: [
      { grade: 'A', features: 'Thick cortices on AP and a large posterior cortex on the lateral. Narrow distal canal: funnel or “champagne flute” shape. More common in men and younger patients.', plan: 'Good fixation of cemented or cementless stems. Distal engagement alone risks fracture (Campbell).' },
      { grade: 'B', features: 'Bone loss from the medial and posterior cortices, so the canal is wider. The shape of the femur is not compromised.', plan: 'Implant fixation is not a problem (Campbell).' },
      { grade: 'C', features: 'Much of the medial and posterior cortex is lost. Very wide canal, “stovepipe” shape, typically older postmenopausal women.', plan: 'Less favourable for cementless fixation (Campbell).' }
    ],
    refs: ['campbell-2021-ch3'], topic: 'hip-osteoarthritis-tha',
    check: ['All three types read in Campbell ch. 3.']
  },
  {
    id: 'paprosky-acetabular', title: 'Paprosky acetabular defect', sub: 'Bone loss before revision hip cup', joint: 'hip', group: 'Bone loss and deformity',
    use: 'Judge from the AP pelvis: cup migration, Köhler’s line, ischial lysis and teardrop. Confirm after cup removal, since the real defect is seen at surgery.',
    grades: [
      { grade: 'I', features: 'Supportive rim, no bone lysis, no migration.' },
      { grade: 'IIA', features: 'Distorted hemisphere, supportive columns intact. Superomedial migration under 2 cm.' },
      { grade: 'IIB', features: 'Distorted hemisphere, columns intact. Superolateral migration under 2 cm, no dome.' },
      { grade: 'IIC', features: 'Distorted hemisphere, columns intact. Medial migration only.' },
      { grade: 'IIIA', features: 'Superior migration over 2 cm with severe ischial and medial osteolysis. Köhler’s line intact. 30% to 60% of the cup is supported by graft. Bone loss from 10 to 2 o’clock.', plan: '“Up and out”.' },
      { grade: 'IIIB', features: 'Same, but Köhler’s line not intact. Over 60% of the cup is supported by graft. Bone loss from 9 to 5 o’clock.', plan: '“Up and in”. Check for pelvic discontinuity.' }
    ],
    refs: ['campbell-2021-ch3', 'rodriguez-merchan-revision-2015'],
    check: ['Table read in Campbell ch. 3 (Table 3.8). The “up and out / up and in” labels for IIIA and IIIB are standard shorthand and are not in that table; confirm them in Rodríguez-Merchán ch. 5.']
  },
  {
    id: 'paprosky-femoral', title: 'Paprosky femoral defect', sub: 'Bone loss before revision hip stem', joint: 'hip', group: 'Bone loss and deformity',
    use: 'Judge how much intact diaphysis is left for distal fixation. That decides the stem.',
    grades: [
      { grade: 'I', features: 'Minimal metaphyseal cancellous bone loss, diaphysis intact.', plan: 'Most can use a cemented or uncemented primary-length stem (Campbell).' },
      { grade: 'II', features: 'Extensive cancellous metaphyseal loss down to the lesser trochanter, diaphysis intact.', plan: 'Calcar-replacing stems are often needed to restore length. Diaphyseal fixation with porous-coated, tapered fluted or proximally porous modular stems works (Campbell).' },
      { grade: 'IIIA', features: 'Extensive metaphyseal loss with some diaphyseal loss, but over 4 cm of diaphysis available for distal fixation.', plan: 'Extensively porous-coated stems of 8 inches or longer, or tapered fluted stems (Campbell).' },
      { grade: 'IIIB', features: 'Less than 4 cm of intact diaphysis, with extensive metaphyseal and diaphyseal loss.', plan: 'Extensively porous-coated cylindrical stems perform poorly. Consider tapered fluted stems, or impaction grafting (Campbell).' },
      { grade: 'IV', features: 'Widened canal with no diaphyseal bone good enough for cementless fixation.', plan: 'Impaction grafting, or proximal femoral replacement (allograft-prosthetic composite or modular tumour prosthesis) (Campbell).' }
    ],
    refs: ['campbell-2021-ch3', 'rodriguez-merchan-revision-2015'],
    check: ['Types and stem advice read in Campbell ch. 3 (Della Valle and Paprosky).']
  },
  {
    id: 'aori', title: 'AORI bone defect', sub: 'Femoral (F) and tibial (T) bone loss in the knee', joint: 'knee', group: 'Bone loss and deformity',
    use: 'Bone loss is always greater than the X-ray suggests. Classify after component removal, and use CT before surgery for the best estimate. Letter A means one condyle (or one side of the plateau), B means both.',
    grades: [
      { grade: 'Type 1 (F1, T1)', features: 'Intact cortical bone with minor metaphyseal defects, small and contained (under 5 mm). Does not compromise the stability of a revision component.', plan: 'Cement, cement with screws, or morselised graft.' },
      { grade: 'Type 2 (F2A, F2B, T2A, T2B)', features: 'Loss of cortical bone with damaged metaphyseal bone that must be filled to restore the joint line. A: one condyle or one side of the plateau. B: both.', plan: 'The defect must be filled to restore the joint line. Use thicker femoral augments rather than thicker polyethylene: polyethylene over 15 mm correlates with joint line elevation and a worse clinical outcome (Rodríguez-Merchán).' },
      { grade: 'Type 3 (F3, T3)', features: 'Deficient metaphyseal bone: a major part of a condyle or tuberosity is lost, with stability problems from ligament injury.' }
    ],
    refs: ['rodriguez-merchan-revision-2015', 'campbell-2021-ch7'],
    check: ['Definitions and the 5 mm and 15 mm points were read in Rodríguez-Merchán ch. 2. Treatment for type 3 is not given here; see the revision chapters.']
  },
  // ------------------------------------------------------------ Fractures
  {
    id: 'vancouver', title: 'Vancouver classification', sub: 'Periprosthetic femoral fracture after hip replacement', joint: 'hip', group: 'Fractures',
    use: 'Three questions: where is the fracture, is the stem stable, and is the bone stock adequate. Decide stem stability intra-operatively if X-rays are unclear.',
    grades: [
      { grade: 'AG', features: 'Greater trochanter.', plan: 'Most are stable: protected weight bearing. Fix if significantly displaced (Campbell).' },
      { grade: 'AL', features: 'Lesser trochanter.', plan: 'Operate only if it involves the medial cortex and makes the stem unstable (Campbell).' },
      { grade: 'B1', features: 'Around or just below the stem. Stem stable.', plan: 'Rigid fixation with the prosthesis left in place. Simple cerclage, bands or isolated screws fail often (Campbell).' },
      { grade: 'B2', features: 'Around or just below the stem. Stem loose.', plan: 'Revision with a long stem is preferred (Campbell).' },
      { grade: 'B3', features: 'Around or just below the stem. Stem loose and bone stock inadequate (osteolysis, osteoporosis or comminution).', plan: 'Needs reconstruction of the proximal femur.' },
      { grade: 'C', features: 'Well below the stem.', plan: 'Treat as a femoral shaft fracture, fixing around the stem.' }
    ],
    refs: ['campbell-2021-ch3'],
    check: ['Table 3.2 and the A, B1 and B2 text were read in Campbell. The plans for B3 and C are the usual teaching and were not checked in a supplied source.']
  },
  {
    id: 'rorabeck', title: 'Rorabeck: supracondylar fracture above a knee replacement', sub: 'Periprosthetic distal femoral fracture', joint: 'knee', group: 'Fractures',
    use: 'Based on displacement and whether the femoral component is stable.',
    grades: [
      { grade: 'I', features: 'Undisplaced fracture, prosthesis stable.' },
      { grade: 'II', features: 'Displaced fracture, prosthesis stable.' },
      { grade: 'III', features: 'Prosthesis unstable, with or without displacement.', plan: 'Revision with a long intramedullary stem into the diaphysis, with or without strut allograft. If bone is very poor, a distal femoral allograft-prosthetic composite has been used (Campbell).' }
    ],
    refs: ['campbell-2021-ch7'],
    check: ['Types read in Campbell ch. 7. Campbell links the types to a treatment algorithm (its Fig. 7.83); that figure was not transcribed here.']
  },
  {
    id: 'felix', title: 'Felix: tibial fracture below a knee replacement', sub: 'Periprosthetic tibial fracture', joint: 'knee', group: 'Fractures',
    use: 'Based on location, implant stability and timing (during or after surgery).',
    grades: [
      { grade: 'Location I–IV', features: 'I: tibial plateau. II: adjacent to the stem. III: distal to the stem tip. IV: tibial tubercle.' },
      { grade: 'Stability A, B, C', features: 'A: implant well fixed. B: implant loose. C: fracture found during surgery.', plan: 'Loose implant: revision with grafting and a stemmed component as needed. Undisplaced, well-fixed: non-operative. Displaced, well-fixed: internal fixation (Campbell).' }
    ],
    refs: ['felix-1997', 'campbell-2021-ch7'],
    check: ['Campbell ch. 7 says the types depend on location, implant stability and timing, and gives the treatment. The exact I–IV and A–C labels above are from the 1997 paper and were not checked in a supplied source.']
  },
  {
    id: 'garden', title: 'Garden classification', sub: 'Displacement of an intracapsular femoral neck fracture', joint: 'hip', group: 'Fractures',
    use: 'On the AP view. In practice most surgeons use two groups: undisplaced (I and II) and displaced (III and IV). Displaced fractures in older patients are commonly treated with arthroplasty.',
    grades: [
      { grade: 'I', features: 'Incomplete or valgus-impacted fracture.' },
      { grade: 'II', features: 'Complete fracture, undisplaced.' },
      { grade: 'III', features: 'Complete fracture with partial displacement.' },
      { grade: 'IV', features: 'Complete fracture with full displacement.' }
    ],
    refs: ['garden-1961', 'aaos-hip-2021'],
    check: ['Grades are from the standard description of Garden 1961 (not read). The AAOS 2021 guideline is cited for the treatment context only.']
  },
  // ------------------------------------------------------------ Infection and other
  {
    id: 'brooker', title: 'Brooker grade', sub: 'Heterotopic ossification after hip replacement', joint: 'hip', group: 'Infection and other',
    use: 'Grade on the AP pelvis. Calcification shows from about 3 to 4 weeks, but the bone takes 1 to 2 years to mature.',
    grades: [
      { grade: 'I', features: 'Islands of bone within the soft tissues.' },
      { grade: 'II', features: 'Bone spurs from the proximal femur or pelvis with at least 1 cm between opposing bone surfaces.' },
      { grade: 'III', features: 'Bone spurs from the proximal femur or pelvis with less than 1 cm between opposing surfaces.', plan: 'Restricted movement and pain may occur (Campbell).' },
      { grade: 'IV', features: 'Ankylosis.', plan: 'Restricted movement and pain may occur. Excision is difficult and bloody, and is done only when the bone is mature (Campbell).' }
    ],
    refs: ['brooker-1973', 'campbell-2021-ch3'],
    check: ['Grades read in Campbell ch. 3. Prophylaxis (NSAIDs or low-dose radiation, for high-risk patients only) is described there but is not repeated here.']
  },
  {
    id: 'outerbridge', title: 'Outerbridge grade', sub: 'Cartilage damage seen at arthroscopy or open surgery', joint: 'knee', group: 'Arthritis grading',
    use: 'Grades the worst area of articular cartilage. Useful for the patella and trochlea when you decide about resurfacing.',
    grades: [
      { grade: 'I', features: 'Softening and swelling of the cartilage.' },
      { grade: 'II', features: 'Fragmentation and fissuring in an area 1.5 cm across or less.' },
      { grade: 'III', features: 'Fragmentation and fissuring in an area more than 1.5 cm across.' },
      { grade: 'IV', features: 'Erosion of cartilage down to subchondral bone.' }
    ],
    refs: ['outerbridge-1961'],
    check: ['Grades and the 1.5 cm limit are from memory of the 1961 paper, which was not read.']
  },
  {
    id: 'ficat-arlet', title: 'Ficat–Arlet stage', sub: 'Osteonecrosis of the femoral head, older system', joint: 'hip', group: 'Arthritis grading',
    use: 'Still quoted in many papers. For new decisions use ARCO 2019, which adds MRI and splits stage III.',
    grades: [
      { grade: '0', features: 'No symptoms and a normal X-ray. The lesion is found only on MRI or biopsy.' },
      { grade: 'I', features: 'Pain, normal X-ray. MRI or bone scan is abnormal.' },
      { grade: 'II', features: 'Sclerosis, cysts or osteopenia on X-ray. The head keeps its round contour.' },
      { grade: 'III', features: 'Subchondral collapse: crescent sign and flattening of the head.' },
      { grade: 'IV', features: 'Secondary osteoarthritis: joint space narrowing and acetabular changes.' }
    ],
    refs: ['ficat-1985', 'arco-staging-2019'], topic: 'hip-avn',
    check: ['Stage wording is from memory of Ficat 1985, which was not read. The AVN topic notes that Apley describes an older Ficat/ARCO table with stages 0 to 6.']
  },
  {
    id: 'pauwels', title: 'Pauwels angle', sub: 'Orientation of a femoral neck fracture', joint: 'hip', group: 'Fractures',
    use: 'Angle between the fracture line and the horizontal on an AP film. The steeper the line, the more shear on the fracture.',
    grades: [
      { grade: 'I', features: 'Fracture line under 30° from the horizontal.' },
      { grade: 'II', features: 'Fracture line 30° to 50°.' },
      { grade: 'III', features: 'Fracture line over 50°: vertical, high shear, least stable.' }
    ],
    refs: ['pauwels-1935'],
    check: ['The 30° and 50° limits are from memory of the 1935 monograph, which was not read.']
  },
  {
    id: 'gruen', title: 'Gruen zones', sub: 'Seven zones around a femoral stem', joint: 'hip', group: 'Radiographic zones',
    use: 'On the AP film, name where a radiolucent line, osteolysis or subsidence lies. Compare every follow-up film with the first one.',
    grades: [
      { grade: '1', features: 'Lateral, proximal (greater trochanter side).' },
      { grade: '2', features: 'Lateral, middle of the stem.' },
      { grade: '3', features: 'Lateral, distal part of the stem.' },
      { grade: '4', features: 'Around and below the stem tip.' },
      { grade: '5', features: 'Medial, distal part of the stem.' },
      { grade: '6', features: 'Medial, middle of the stem.' },
      { grade: '7', features: 'Medial, proximal (calcar).' }
    ],
    refs: ['gruen-1979'],
    check: ['Zone layout is from memory of the 1979 paper, which was not read. The zones describe where a finding lies. They do not grade bone loss.']
  },
  {
    id: 'delee-charnley', title: 'DeLee–Charnley zones', sub: 'Three zones around the acetabular cup', joint: 'hip', group: 'Radiographic zones',
    use: 'On the AP film, record in which zone a radiolucent line lies and whether it is complete (all three zones) or growing.',
    grades: [
      { grade: 'I', features: 'Lateral (superior, under the dome).' },
      { grade: 'II', features: 'Middle (central).' },
      { grade: 'III', features: 'Medial (near the teardrop).' }
    ],
    refs: ['delee-charnley-1976'],
    check: ['Zone layout is from memory of the 1976 paper, which was not read. Zones describe where a line lies, not bone loss.']
  },
  {
    id: 'asa-ps', title: 'ASA physical status', sub: 'Anaesthetic risk grade, I to VI', joint: 'both', group: 'Perioperative',
    use: 'Assigned by the anaesthetist. The examples are guides, not a complete list.',
    grades: [
      { grade: 'I', features: 'Normal healthy patient.' },
      { grade: 'II', features: 'Mild systemic disease with no functional limit. Examples: current smoker, social drinker, obesity (BMI 30 to 40), well-controlled diabetes or hypertension, mild lung disease.' },
      { grade: 'III', features: 'Severe systemic disease with functional limit. Examples: poorly controlled diabetes or hypertension, COPD, BMI 40 or more, active hepatitis, alcohol dependence, pacemaker, dialysis, old heart attack or stroke (over 3 months).' },
      { grade: 'IV', features: 'Severe systemic disease that is a constant threat to life. Examples: heart attack or stroke within 3 months, ongoing ischaemia, severe valve disease, sepsis, severe heart failure.' },
      { grade: 'V', features: 'Moribund patient not expected to survive without the operation.' },
      { grade: 'VI', features: 'Brain-dead patient whose organs are being removed for donation.' }
    ],
    refs: ['asa-ps-2020'],
    check: ['Grades and examples are from memory of the ASA 2020 statement. Not read in a supplied source. Elective joint replacement is usually grade I to III.']
  },
  {
    id: 'tsukayama', title: 'Tsukayama infection type', sub: 'Timing of periprosthetic joint infection', joint: 'both', group: 'Infection and other',
    use: 'Timing and route decide whether the implant can be kept. The treatment choice (debridement with implant retention or two-stage exchange) depends on type, organism, soft tissue and fixation (Springer & Parvizi).',
    grades: [
      { grade: 'I', features: 'Positive culture at the time of surgery in a patient not suspected to be infected.' },
      { grade: 'II', features: 'Early postoperative infection, within the first month.' },
      { grade: 'III', features: 'Acute haematogenous infection of a previously well-functioning joint, with under 4 weeks of symptoms.' },
      { grade: 'IV', features: 'Late chronic infection, with symptoms for more than 4 weeks.' }
    ],
    refs: ['parvizi-pji-2014'],
    check: ['Types as described in the retention chapter of Springer & Parvizi. Note: the hip chapter of the same book numbers the types differently (I early, II chronic, III haematogenous, IV positive intra-operative cultures). Say which scheme you use.']
  }
];

export const CLASSIFICATION_MAP: Record<string, Classification> = Object.fromEntries(CLASSIFICATIONS.map((c) => [c.id, c]));
