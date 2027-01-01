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
  /** Which panel of an evenly spaced figure shows this grade (0 = first). -1 = none. Default: its position. */
  panel?: number;
}

export interface ClsFigure {
  src: string;
  caption: string;
  credit: string;
  /** Number of evenly spaced panels, so a tapped grade can light up its panel. */
  panels?: number;
}

export interface Classification {
  id: string;
  title: string;
  sub: string;
  joint: 'knee' | 'hip' | 'both' | 'trauma' | 'scopy' | 'metabolic';
  group: 'Arthritis grading' | 'Bone loss and deformity' | 'Fractures' | 'Radiographic zones and fixation' | 'Infection and other' | 'Perioperative'
    | 'Open fractures' | 'Shoulder and arm' | 'Elbow and forearm' | 'Wrist and hand' | 'Pelvis and hip' | 'Knee and leg' | 'Ankle and foot' | 'Spine' | 'Children'
    | 'Shoulder arthroscopy' | 'Knee arthroscopy' | 'Bone density and fracture' | 'Rheumatology' | 'Bone and joint infection' | 'Bone and soft-tissue tumours';
  /** One line on how to apply it. */
  use: string;
  grades: Grade[];
  /** One line that makes the grades easy to remember. */
  hook?: string;
  figures?: ClsFigure[];
  /** For ARCO-style tables where two grades share a panel: panel index per grade. */
  panelMap?: number[];
  refs: string[];
  /** Where each number was read (shown with the tool). */
  check?: string[];
  topic?: string;
}

export const CLASSIFICATION_GROUPS: Classification['group'][] = ['Arthritis grading', 'Bone loss and deformity', 'Fractures', 'Radiographic zones and fixation', 'Infection and other', 'Perioperative'];

import { TRAUMA_CLASSIFICATIONS } from './classifications-trauma';
import { SPINE_CLASSIFICATIONS } from './classifications-spine';
import { SCOPY_CLASSIFICATIONS } from './classifications-scopy';
import { METABOLIC_CLASSIFICATIONS } from './classifications-metabolic';
import { INFECTION_CLASSIFICATIONS } from './classifications-infection';
import { ONCOLOGY_CLASSIFICATIONS } from './classifications-oncology';

const RAW: Classification[] = [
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
    refs: ['varshney-2016', 'kellgren-lawrence-1957', 'nice-ng226'], topic: 'knee-osteoarthritis',
    check: ['Grades read in Varshney, Essential Orthopedics, ch. 11, Table 4. The 1957 paper was not opened. Apley words grade 2 more strictly: definite osteophyte with no loss of joint space.']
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
    refs: ['varshney-2016', 'ahlback-1968'], topic: 'knee-osteoarthritis',
    check: ['The 3 mm, 5 mm and 10 mm limits were read in Varshney, Essential Orthopedics, ch. 11, Table 4. The 1968 monograph was not opened.']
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
    refs: ['clohisy-2008'], topic: 'hip-osteoarthritis-tha',
    check: ['Grades read in Clohisy 2008 (free full text), which quotes the 1987 Tönnis book. The book itself was not opened.']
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
    refs: ['arco-staging-2019', 'arco-review-2021', 'arco-aaos-onfh-2026'], topic: 'hip-avn',
    check: ['Stages and the 2 mm limit read in Hines 2021 (PMC8216992), the ARCO review of the 2019 staging.']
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
      { grade: 'A', features: 'Dysplasia: the head stays inside the true acetabulum, which lacks part of its upper wall.' },
      { grade: 'B', features: 'Low dislocation: the head sits in a false acetabulum that partly covers the true one. The upper wall is missing.' },
      { grade: 'C', features: 'High dislocation: the head has migrated superoposteriorly and has no contact with the true acetabulum.' }
    ],
    refs: ['hartofilakidis-2010', 'hartofilakidis-1996'],
    check: ['The three types were read in the free reliability paper on this system (PMC2899050). The 1996 paper was not opened.']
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
      { grade: 'IIIA', features: 'Superior migration over 2 cm with severe ischial and medial osteolysis. Köhler’s line intact. 30% to 60% of the cup is supported by graft. Bone loss from 10 to 2 o’clock.' },
      { grade: 'IIIB', features: 'Same, but Köhler’s line not intact. Over 60% of the cup is supported by graft. Bone loss from 9 to 5 o’clock.', plan: 'Check for pelvic discontinuity.' }
    ],
    refs: ['campbell-2021-ch3', 'rodriguez-merchan-revision-2015'],
    check: ['Table read in Campbell ch. 3 (Table 3.8 and Figure 3.167).']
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
      { grade: 'B3', features: 'Around or just below the stem. Stem loose and bone stock inadequate (osteolysis, osteoporosis or comminution).', plan: 'Fluted tapered stem, allograft with a long stem, or proximal femoral replacement (Campbell).' },
      { grade: 'C', features: 'Well below the stem.', plan: 'Treat as a femoral shaft fracture, fixing around the stem.' }
    ],
    refs: ['campbell-2021-ch3'],
    check: ['Table 3.2 and the plans for all types read in Campbell ch. 3.']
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
    check: ['Labels I to IV and A to C read in Insall & Scott 6th ed. (chapter on fractures about the knee). Treatment read in Campbell ch. 7.']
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
    check: ['Garden’s four grades are given in our own words. The AAOS 2021 guideline is cited for treatment only.']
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
      { grade: 'II', features: 'Cracks and fraying over a small area, under half an inch (about 1.3 cm).' },
      { grade: 'III', features: 'The same change over a larger area, more than half an inch (about 1.3 cm).' },
      { grade: 'IV', features: 'Erosion of cartilage down to subchondral bone.' }
    ],
    refs: ['insall-6e-ch1', 'outerbridge-1961'],
    check: ['Read in Insall & Scott 6th ed., ch. 1, pp. 9–10. The 1961 paper was not opened. Many notes round half an inch up to 1.5 cm.']
  },
  {
    id: 'ficat-arlet', title: 'Ficat–Arlet stage', sub: 'Osteonecrosis of the femoral head, older system', joint: 'hip', group: 'Arthritis grading',
    use: 'Still quoted in many papers. For new decisions use ARCO 2019, which adds MRI and splits stage III.',
    grades: [
      { grade: '0', features: 'No symptoms and a normal X-ray. The lesion is found only on MRI or biopsy.' },
      { grade: 'I', features: 'Pain, normal X-ray. MRI or bone scan is abnormal.' },
      { grade: 'II', features: 'X-ray changes. IIA: sclerosis or cysts, head still round. IIB: crescent sign, early flattening.' },
      { grade: 'III', features: 'Collapse: the head is no longer round.' },
      { grade: 'IV', features: 'Secondary osteoarthritis: joint space narrowing and acetabular changes.' }
    ],
    refs: ['varshney-2016', 'ficat-1985', 'arco-staging-2019'], topic: 'hip-avn',
    check: ['Read in Varshney, Essential Orthopedics, ch. 6, Table 2 (modified Ficat and Arlet). Books differ on the crescent sign: this table puts it in stage IIB, others put it in stage III. Say which version you use.']
  },
  {
    id: 'pauwels', title: 'Pauwels angle', sub: 'Orientation of a femoral neck fracture', joint: 'hip', group: 'Fractures',
    use: 'Angle between the fracture line and the horizontal on an AP film. The steeper the line, the more shear on the fracture.',
    grades: [
      { grade: 'I', features: 'Fracture line under 30° from the horizontal.' },
      { grade: 'II', features: 'Fracture line 30° to 50°.' },
      { grade: 'III', features: 'Fracture line over 50°: vertical, high shear, least stable.' }
    ],
    refs: ['nandi-2021', 'pauwels-1935'],
    check: ['Limits read in Nandi 2021 (free full text), which explains that the 1935 German book was often misquoted.']
  },
  {
    id: 'gruen', title: 'Gruen zones', sub: 'Seven zones around a femoral stem', joint: 'hip', group: 'Radiographic zones and fixation',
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
    check: ['Zone layout read from Campbell (2021) ch. 3, Figure 3.134, p. 278. The zones say where a finding lies. They do not grade bone loss.']
  },
  {
    id: 'delee-charnley', title: 'DeLee–Charnley zones', sub: 'Three zones around the acetabular cup', joint: 'hip', group: 'Radiographic zones and fixation',
    use: 'On the AP film, record in which zone a radiolucent line lies and whether it is complete (all three zones) or growing.',
    grades: [
      { grade: 'I', features: 'Lateral (superior, under the dome).' },
      { grade: 'II', features: 'Middle (central).' },
      { grade: 'III', features: 'Medial (near the teardrop).' }
    ],
    refs: ['delee-charnley-1976'],
    check: ['Zone layout read from Campbell (2021) ch. 3, Figure 3.134, p. 278. Zones say where a line lies, not how much bone is lost.']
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
    check: ['Grades and examples read on the ASA page (2014 text). Elective joint replacement is usually grade I to III.']
  },
  {
    id: 'su', title: 'Su classification', sub: 'Distal femur fracture above a knee replacement, by level', joint: 'knee', group: 'Fractures',
    use: 'Where the fracture lies in relation to the femoral component. It complements Rorabeck, which asks whether the component is stable.',
    grades: [
      { grade: 'I', features: 'Fracture proximal to the femoral component.' },
      { grade: 'II', features: 'Fracture starts at the proximal end of the femoral component and extends proximally.' },
      { grade: 'III', features: 'Some part of the fracture line is below the upper edge of the anterior flange.' }
    ],
    hook: 'Count from the top: I is above the implant, II starts at its upper edge, III goes below that edge.',
    refs: ['su-2004', 'campbell-2021-ch7'],
    check: ['Types read in two free reviews (PMC12367591 and PMC13674607). The 2004 paper was not opened.']
  },
  {
    id: 'ortiguera-berry', title: 'Ortiguera–Berry', sub: 'Patellar fracture after knee replacement', joint: 'knee', group: 'Fractures',
    use: 'Two questions decide it: is the extensor mechanism working and is the patellar implant fixed.',
    grades: [
      { grade: 'I', features: 'Extensor mechanism intact, implant stable.', plan: 'No operation. 37 of 38 did well without surgery.' },
      { grade: 'II', features: 'Extensor mechanism disrupted.', plan: 'Repair it, with partial or complete patellectomy, or fix the fracture. Results are the poorest of all types.' },
      { grade: 'IIIA', features: 'Extensor mechanism intact, implant loose, reasonable bone stock.', plan: 'If symptoms are enough: revise the button, or take it out and shape the patella.' },
      { grade: 'IIIB', features: 'Extensor mechanism intact, implant loose, poor bone stock.', plan: 'If symptoms are enough: take the button out and shape the patella, or complete patellectomy.' }
    ],
    hook: 'Does the quadriceps still pull (I, III) or not (II)? If it pulls, is the button loose (III) and is there bone left (A or B)?',
    refs: ['insall-6e-ch176', 'ortiguera-2002'],
    check: ['Read in Insall & Scott 6th ed., ch. 176, Table 176.1 and Figure 176.1, pp. 1954–1956.']
  },
  {
    id: 'ucs', title: 'Unified Classification System (UCS)', sub: 'Periprosthetic fractures of any joint', joint: 'both', group: 'Fractures',
    use: 'A letter for where the fracture is. Type B (around the implant) is subdivided like Vancouver B.',
    grades: [
      { grade: 'A', features: 'Apophyseal: a bony prominence such as the greater trochanter.' },
      { grade: 'B', features: 'Bed of the implant. B1 implant well fixed, B2 loose with good bone stock, B3 loose with poor bone stock.' },
      { grade: 'C', features: 'Clear of the implant, away from it.' },
      { grade: 'D', features: 'Dividing the bone between two implants (for example hip and knee in one femur).' },
      { grade: 'E', features: 'Each of two bones supporting one arthroplasty (for example the elbow).' },
      { grade: 'F', features: 'Facing or articulating with a hemiarthroplasty (for example acetabulum, glenoid or patella).' }
    ],
    hook: 'A for apophysis, B for bed, C for clear, D for dividing, E for each, F for facing.',
    refs: ['ucs-2014', 'campbell-2021-ch3'],
    check: ['Letters read in a free review (PMC13674607). The 2014 paper was not opened.']
  },
  {
    id: 'ranawat-valgus', title: 'Ranawat valgus knee types', sub: 'Valgus deformity before knee replacement', joint: 'knee', group: 'Bone loss and deformity',
    use: 'Decide how much medial soft tissue is stretched and how much bone is deformed, so you can plan releases and constraint.',
    grades: [
      { grade: 'I', features: 'Valgus under 10°, correctable, MCL works. About 80% of valgus knees.' },
      { grade: 'II', features: 'Valgus 10° to 20°, MCL stretched. About 15%.' },
      { grade: 'III', features: 'Valgus over 20°, medial side badly damaged. About 5%.', plan: 'Needs a constrained implant.' }
    ],
    hook: 'I small and correctable, II big with a stretched medial side, III big and the MCL has given up.',
    refs: ['alesi-2021', 'ranawat-2005'],
    check: ['Read in Alesi 2021 (free full text), which quotes Ranawat 2005. The 2005 paper was not opened.']
  },
  {
    id: 'aaos-acetabular', title: 'AAOS acetabular defect', sub: 'Bone loss before revision cup', joint: 'hip', group: 'Bone loss and deformity',
    use: 'Describes what is missing. Paprosky predicts what you will find from the X-ray; AAOS names the defect found at surgery.',
    grades: [
      { grade: 'I', features: 'Segmental: a loss of the supporting rim or wall. Peripheral (superior, anterior, posterior) or central (medial wall absent).' },
      { grade: 'II', features: 'Cavitary: a volumetric hollow with the rim intact. Peripheral (superior, anterior, posterior) or central (medial wall intact).' },
      { grade: 'III', features: 'Combined: segmental and cavitary together.' },
      { grade: 'IV', features: 'Pelvic discontinuity.' },
      { grade: 'V', features: 'Arthrodesis.' }
    ],
    hook: 'Missing wall (I), hole in the wall (II), both (III), broken pelvis (IV), fused (V).',
    refs: ['campbell-2021-ch3'],
    check: ['Table 3.7 read in Campbell ch. 3 (D’Antonio 1989).']
  },
  {
    id: 'aaos-femoral', title: 'AAOS femoral defect', sub: 'Bone loss before revision stem', joint: 'hip', group: 'Bone loss and deformity',
    use: 'A descriptive system, mostly used in revision work. Paprosky is more often used to choose the stem.',
    grades: [
      { grade: 'I', features: 'Segmental: proximal (partial or complete), intercalary, or greater trochanter.' },
      { grade: 'II', features: 'Cavitary: cancellous, cortical, or ectasia.' },
      { grade: 'III', features: 'Combined: segmental and cavitary.' },
      { grade: 'IV', features: 'Malalignment: rotational or angular.' },
      { grade: 'V', features: 'Femoral stenosis.' },
      { grade: 'VI', features: 'Femoral discontinuity.' }
    ],
    hook: 'Missing piece (I), hollow (II), both (III), crooked (IV), narrow (V), broken across (VI).',
    refs: ['campbell-2021-ch3'],
    check: ['Table 3.9 read in Campbell ch. 3 (D’Antonio 1993).']
  },
  {
    id: 'barrack', title: 'Barrack cement grade', sub: 'Quality of the cement mantle around a femoral stem', joint: 'hip', group: 'Radiographic zones and fixation',
    use: 'Grade the cement on the first post-operative films. Grades C and D carry a higher risk of loosening.',
    grades: [
      { grade: 'A', features: 'Complete filling of the canal around the stem (“white-out”).' },
      { grade: 'B', features: 'Slight radiolucency at the bone–cement interface, under 50%.' },
      { grade: 'C', features: 'Radiolucency around 50% to 99% of the interface, or any defect in the cement mantle.' },
      { grade: 'D', features: 'Complete lucency in any projection, or a defect in the mantle at the tip of the stem.' }
    ],
    hook: 'A is white, B a thin line, C a half-line or a hole, D a full line or a hole at the tip.',
    refs: ['campbell-2021-ch3'],
    check: ['Grades A to D read in Campbell ch. 3. Campbell reports that grades C and D were linked with higher loosening risk.']
  },
  {
    id: 'engh', title: 'Engh fixation of a cementless stem', sub: 'Is the uncemented femoral stem fixed?', joint: 'hip', group: 'Radiographic zones and fixation',
    use: 'Judge on serial films, not one film. Look for subsidence, a pedestal at the tip, and spot welds.',
    grades: [
      { grade: 'Bone ingrowth', features: 'No sinking, little or no line around the stem, spot welds between stem and bone.' },
      { grade: 'Stable fibrous', features: 'No progressive sinking. A thin line runs parallel to the stem, under 1 mm, and does not grow.' },
      { grade: 'Unstable', features: 'Keeps sinking or moving. Line over 1 mm, bone pedestal at the tip.' }
    ],
    hook: 'Welded, glued by scar, or moving.',
    refs: ['campbell-2021-ch3', 'rodriguez-merchan-revision-2015'],
    check: ['Signs read in Campbell ch. 3, p. 279 and Rodríguez-Merchán ch. 5, Table 5.2, p. 62.']
  },
  {
    id: 'endo-klinik', title: 'Endo-Klinik grades', sub: 'Loosening of a cemented femoral stem', joint: 'hip', group: 'Radiographic zones and fixation',
    use: 'Grades loose cemented stems by how much the upper femur has been eroded.',
    grades: [
      { grade: '1', features: 'Radiolucent lines confined to the upper half of the cement mantle, with clinical signs of loosening.' },
      { grade: '2', features: 'Generalised radiolucent zones and endosteal erosion of the upper femur, so the medullary cavity gets wider.' },
      { grade: '3', features: 'Widening of the medullary cavity by expansion of the upper femur.' },
      { grade: '4', features: 'Gross destruction of the upper third of the femur, reaching the middle third, so even a long stem cannot be inserted.' }
    ],
    hook: 'Lines in the top half, lines everywhere, the canal balloons, the upper femur is gone.',
    refs: ['rodriguez-merchan-revision-2015'],
    check: ['Read in Rodríguez-Merchán ch. 5, pp. 64–65.']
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
  },
  // ------------------------------------------------------------ Added December 2026
  {
    id: 'ebjis-levels', title: 'EBJIS 2021 levels of infection', sub: 'Unlikely, likely, confirmed', joint: 'both', group: 'Infection and other',
    use: 'Put every test in one of three columns. One proof test confirms. A sign or raised CRP together with one more positive test makes it likely.',
    grades: [
      { grade: 'Unlikely', features: 'No test suggests or proves infection.', plan: 'Look for another cause of the pain.' },
      { grade: 'Likely', features: 'Clinical sign or CRP over 10 mg/L, plus another positive test: cells over 1500, neutrophils over 65%, one positive culture, or neutrophils in one field.', plan: 'More tests: needle again, tissue, sonication.' },
      { grade: 'Confirmed', features: 'Any one: sinus or visible implant, cells over 3000, neutrophils over 80%, alpha-defensin, same germ twice, sonication over 50 CFU/ml, neutrophils in five fields.', plan: 'Treat as infection.' }
    ],
    refs: ['ebjis-2021'], topic: 'pji-diagnosis-guide',
    check: ['Read in the text of the paper.']
  },
  {
    id: 'morgan-jones-zones', title: 'Fixation zones in revision TKR (Morgan-Jones)', sub: 'Where can the new implant hold?', joint: 'knee', group: 'Radiographic zones and fixation',
    use: 'Look at the three zones in the femur and in the tibia. The new implant should hold in at least two of them.',
    grades: [
      { grade: 'Zone 1', features: 'Joint surface (epiphysis). Often lost or soft in revision.', plan: 'Cement, with blocks or graft for holes.' },
      { grade: 'Zone 2', features: 'Metaphysis. Often damaged or sclerotic, poor for cement.', plan: 'Cone or sleeve.' },
      { grade: 'Zone 3', features: 'Shaft (diaphysis).', plan: 'Stem, cemented or press-fit.' }
    ],
    refs: ['rodriguez-merchan-revision-2015'], topic: 'revision-tkr-guide',
    check: ['Read in Rodríguez-Merchán ch. 2, pp. 23–24, which cites Morgan-Jones R et al., Bone Joint J 97-B:147, 2015. An expert rule, not proven by a trial.']
  },
  {
    id: 'rand-tibia', title: 'Rand tibial defect', sub: 'Bone loss of the tibia in a first TKR', joint: 'knee', group: 'Bone loss and deformity',
    use: 'Decide after the tibial cut. The question is whether the rim is intact.',
    grades: [
      { grade: 'I', features: 'Focal hole in the metaphysis, rim intact.', plan: 'Small holes under 5 mm are usually filled with cement.' },
      { grade: 'II', features: 'Large hole in the metaphysis, rim intact.', plan: 'Impacted bone chips.' },
      { grade: 'III', features: 'Metaphysis and rim both lost.', plan: 'Structural graft, metal wedge, or screws in cement.' }
    ],
    refs: ['campbell-2021-ch7'], topic: 'complex-primary-guide',
    check: ['Types read in Campbell (2021) ch. 7, p. 449. Campbell gives the treatment by size and rim, not by Rand type; we matched the two.']
  },
  {
    id: 'tibial-loss-patterns', title: 'Tibial bone loss patterns', sub: 'Six shapes after taking the tray out', joint: 'knee', group: 'Bone loss and deformity',
    use: 'Name the shape after removal and cleaning. The shape tells you what fills it.',
    grades: [
      { grade: 'A', features: 'Proximal loss: the whole top is lower, but flat.' },
      { grade: 'B', features: 'Asymmetrical loss: a step on one side.' },
      { grade: 'C', features: 'Full slope: the top slopes to one side.' },
      { grade: 'D', features: 'Ice cream cone: hollow funnel in the middle.' },
      { grade: 'E', features: 'Asymmetrical ice cream cone: funnel, with one side lower.' },
      { grade: 'F', features: 'Contained defect: a hole with walls.' }
    ],
    refs: ['insall-6e-ch171'], topic: 'revision-tkr-guide',
    check: ['Names are from Insall & Scott 6th ed., Figure 171.20, p. 1908. The short descriptions are ours, from the drawing.']
  },
  {
    id: 'berry-discontinuity', title: 'Berry types of pelvic discontinuity', sub: 'AAOS type IV, split by the bone that is left', joint: 'hip', group: 'Bone loss and deformity',
    use: 'First prove discontinuity: transverse fracture line, broken Köhler line, uneven obturator rings. Then ask how much bone is left and whether it was irradiated.',
    grades: [
      { grade: 'IVa', features: 'Discontinuity with cavitary or moderate segmental loss.' },
      { grade: 'IVb', features: 'Severe segmental loss, or segmental plus massive cavitary loss.' },
      { grade: 'IVc', features: 'Irradiated bone, with or without bone loss.', plan: 'Healing is poor, so plan a build that holds without bone growth.' }
    ],
    refs: ['rodriguez-merchan-revision-2015', 'campbell-2021-ch3'], topic: 'revision-thr-guide',
    check: ['Types read in Rodríguez-Merchán ch. 5, p. 63. The plan for IVc follows Campbell (2021) ch. 3 on discontinuity without healing potential.']
  },
  {
    id: 'cemented-stem-loosening', title: 'Cemented stem: how loose?', sub: 'Definite, probable, possible', joint: 'hip', group: 'Radiographic zones and fixation',
    use: 'Compare films over time. Look at the line between cement and bone, and look for movement.',
    grades: [
      { grade: 'Definite', features: 'The stem or the cement has moved.' },
      { grade: 'Probable', features: 'A complete dark line around the cement mantle.' },
      { grade: 'Possible', features: 'An incomplete dark line around more than half of the cement.' }
    ],
    refs: ['campbell-2021-ch3'], topic: 'hip-implant-failure-guide',
    check: ['Read in Campbell (2021) ch. 3, p. 278.']
  },
  {
    id: 'vancouver-intraop', title: 'Vancouver, during surgery', sub: 'Femur cracked while you work', joint: 'hip', group: 'Fractures',
    use: 'Letter for the place, number for how bad. See the whole crack before you remove the broach, because the gap closes when it is out.',
    grades: [
      { grade: 'A', features: 'Proximal metaphysis only.' },
      { grade: 'B', features: 'Proximal shaft, can be passed by a long stem.' },
      { grade: 'C', features: 'Beyond the longest revision stem, may reach the distal metaphysis.' },
      { grade: '1', features: 'Simple perforation.' },
      { grade: '2', features: 'Crack, not displaced.' },
      { grade: '3', features: 'Displaced fracture.' }
    ],
    refs: ['campbell-2021-ch3'], topic: 'thr-troubleshooting-guide',
    check: ['Read in Campbell (2021) ch. 3, p. 264. Treatment there depends on level and displacement: graft, cables, long stem, or plate.']
  },
  {
    id: 'wera-instability', title: 'Why does the hip dislocate? (Wera)', sub: 'Six causes, each with its own answer', joint: 'hip', group: 'Infection and other',
    use: 'Before you revise an unstable hip, name the cause. Treat that cause.',
    grades: [
      { grade: 'I', features: 'Cup in wrong position.', plan: 'Revise the cup.' },
      { grade: 'II', features: 'Stem in wrong position.', plan: 'Revise the stem.' },
      { grade: 'III', features: 'Weak or absent abductors.', plan: 'Constrained liner or dual mobility. Highest risk of a new dislocation.' },
      { grade: 'IV', features: 'Impingement.', plan: 'Remove the cause, restore offset, bigger head.' },
      { grade: 'V', features: 'Late wear.', plan: 'New liner and a bigger head.' },
      { grade: 'VI', features: 'No cause found.', plan: 'Constrained liner or dual mobility.' }
    ],
    refs: ['campbell-2021-ch3'], topic: 'instability-dislocation-guide',
    check: ['Read in Campbell (2021) ch. 3, p. 263 (Wera et al., 75 revisions, 14.6% dislocated again). The paper itself was not opened.']
  },
  {
    id: 'khanuja-stems', title: 'Cementless stem types (Khanuja)', sub: 'Six shapes: where does each one hold?', joint: 'hip', group: 'Radiographic zones and fixation',
    use: 'Look at the shape. From type 1 to 5 the stem holds over a longer part of the bone. Type 6 follows the curve of the femur.',
    grades: [
      { grade: '1', features: 'Single wedge, flat. Holds side to side only. Broach only.', plan: 'Works well in Dorr B and C.' },
      { grade: '2', features: 'Double wedge. Fills the metaphysis in both planes. Ream, then broach.', plan: 'Safe in Dorr A.' },
      { grade: '3', features: 'Tapered, holds where metaphysis meets shaft. 3A round cone, 3B with flutes, 3C square.', plan: '3B is popular in difficult revisions.' },
      { grade: '4', features: 'Coated all the way, holds along the whole stem.', plan: 'Problem in Dorr C: a very thick stem is needed.' },
      { grade: '5', features: 'Modular: sleeve and stem chosen separately.', plan: 'Twisted femur, dysplasia, osteotomy.' },
      { grade: '6', features: 'Anatomic: curved, left and right.', plan: 'Tip can press on the front cortex: thigh pain.' }
    ],
    refs: ['campbell-2021-ch3'], topic: 'thr-stem-guide',
    check: ['Read in Campbell (2021) ch. 3, pp. 189–192. The figures there show commercial stems as examples. This is not a recommendation of a brand.']
  }
];

import { VISUALS } from './classification-visuals';
export const CLASSIFICATIONS: Classification[] = [...RAW.map((c) => ({ ...c, ...(VISUALS[c.id] ?? {}) })), ...TRAUMA_CLASSIFICATIONS, ...SPINE_CLASSIFICATIONS, ...SCOPY_CLASSIFICATIONS, ...METABOLIC_CLASSIFICATIONS, ...INFECTION_CLASSIFICATIONS, ...ONCOLOGY_CLASSIFICATIONS];
export const CLASSIFICATION_MAP: Record<string, Classification> = Object.fromEntries(CLASSIFICATIONS.map((c) => [c.id, c]));
