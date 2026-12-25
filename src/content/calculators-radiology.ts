/**
 * Radiology and imaging measurement checks. Filed under General in the Tools page.
 * Each row compares a number you measured with a limit printed in an opened source.
 * A row has no verdict where the book prints no limit. Never add a limit that is not read in the book.
 */
import { MEASURE_FIG } from './courtesy';
import type { Calculator, CalcResult, Field, Tone, Values } from './calculators';

export interface Row {
  id: string; label: string; unit: string; hint?: string; step?: number;
  /** Verdict for a typed number. `male` is 1, 0 or undefined when the tool has no sex field. */
  judge: (v: number, male?: number) => { tone: Tone; text: string };
}

const has = (v: Values, id: string) => v[id] !== undefined && !Number.isNaN(v[id]);

export function rangeCalc(d: { id: string; title: string; sub: string; topic: string; rows: Row[]; refs: string[]; check: string[]; caveat: string; sex?: boolean; figures?: Calculator['figures'] }): Calculator {
  const fields: Field[] = [
    ...(d.sex ? [{ id: 'male', kind: 'choice', label: 'Sex', options: [{ label: 'Male', value: 1 }, { label: 'Female', value: 0 }] } as Field] : []),
    ...d.rows.map((r) => ({ id: r.id, kind: 'number', label: r.label, unit: r.unit, step: r.step ?? 0.5, ...(r.hint ? { help: r.hint } : {}) }) as Field)
  ];
  const compute = (v: Values): CalcResult | null => {
    const given = d.rows.filter((r) => has(v, r.id));
    if (!given.length) return null;
    if (d.sex && !has(v, 'male') && given.some((r) => r.judge(v[r.id] as number, 1).text !== r.judge(v[r.id] as number, 0).text)) return null;
    const out = given.map((r) => ({ r, j: r.judge(v[r.id] as number, v.male) }));
    const bad = out.filter((o) => o.j.tone !== 'ok');
    const worst: Tone = out.some((o) => o.j.tone === 'op') ? 'op' : bad.length ? 'warn' : 'ok';
    return {
      value: `${bad.length} of ${out.length} outside`,
      headline: bad.length ? `${bad.length} of ${out.length} measures outside the printed limit` : 'All entered measures are inside the printed limit',
      tone: worst,
      lines: [...out.map((o) => `${o.r.label}: ${v[o.r.id]} ${o.r.unit}. ${o.j.text}`), 'Limits are the ones printed in the cited book. Method, film type and landmarks change the numbers, so read the film as a whole.']
    };
  };
  return { id: d.id, title: d.title, sub: d.sub, group: 'imaging', area: 'general', tag: 'Radiology and imaging', fields, compute, refs: d.refs, topic: d.topic, caveat: d.caveat, check: d.check, ...(d.figures ? { figures: d.figures } : {}) };
}

const ok = (text: string) => ({ tone: 'ok' as Tone, text });
const warn = (text: string) => ({ tone: 'warn' as Tone, text });
const op = (text: string) => ({ tone: 'op' as Tone, text });

export const cervicalRows: Row[] = [
  { id: 'chamb', label: 'Chamberlain: odontoid tip above the line (negative if below)', unit: 'mm', hint: 'Line from the back of the hard palate to the back of the foramen magnum. Lateral film.',
    judge: (x) => (x >= 6.6 ? op('6.6 mm or more indicates basilar invagination on a radiograph (Measurements ch. 6.2).') : x > 3.3 ? warn('Above the usual 3.3 mm; below the 6.6 mm abnormal mark. Use another method.') : ok('Within the usual range (tip within 3.3 mm of the line).')) },
  { id: 'mcg', label: 'McGregor: odontoid tip above the line (negative if below)', unit: 'mm', hint: 'Line from the back of the hard palate to the lowest point of the occipital curve.',
    judge: (x) => (x > 4.5 ? op('More than 4.5 mm: the limit printed under Fig. 6.21 (Measurements ch. 6.3).') : ok('Not above 4.5 mm.')) },
  { id: 'rana', label: 'Ranawat: C2 pedicle centre to the C1 transverse line', unit: 'mm', hint: 'Lateral film. Useful when the hard palate or odontoid is poorly seen.',
    judge: (x, m) => (m === 1 ? (x < 15 ? op('Under 15 mm in a man suggests basilar invagination: do an MRI.') : ok('15 mm or more.')) : x < 13 ? op('Under 13 mm in a woman suggests basilar invagination: do an MRI.') : ok('13 mm or more.')) },
  { id: 'rj', label: 'Redlund-Johnell: McGregor line to the lower endplate of C2', unit: 'mm', hint: 'Lateral film or sagittal CT or MRI.',
    judge: (x, m) => (m === 1 ? (x < 34 ? op('Under 34 mm in a man is abnormal.') : ok('34 mm or more.')) : x < 29 ? op('Under 29 mm in a woman is abnormal.') : ok('29 mm or more.')) },
  { id: 'bdi', label: 'Basion-dens interval', unit: 'mm', hint: 'Basion to the tip of the odontoid.',
    judge: (x) => (x > 12 ? op('More than 12 mm is very suggestive of atlanto-occipital dissociation (Measurements ch. 6.11). On CT the 95% value is under 8.5 mm.') : ok('Within 12 mm (95% of adults on a radiograph).')) },
  { id: 'bai', label: 'Basion-axial interval (positive = in front of the posterior axial line)', unit: 'mm', hint: 'Basion to the line along the back of the C2 body, extended upward.',
    judge: (x) => (x > 12 ? op('More than 12 mm in front of the line.') : x < -4 ? op('More than 4 mm behind the line.') : ok('Inside the recommended cut-offs: 12 mm in front, 4 mm behind.')) },
  { id: 'adi', label: 'Atlanto-dens interval (adult)', unit: 'mm', hint: 'Back of the anterior arch of C1 to the front of the odontoid.',
    judge: (x) => (x > 2 ? warn('Above the range of 95% of normal adults (0.4 to 2.0 mm in neutral). Look for anterior atlantoaxial subluxation; read the posterior interval too.') : ok('Inside the range of 95% of normal adults.')) },
  { id: 'powers', label: 'Powers ratio (BC divided by OA)', unit: '', step: 0.05, hint: 'B basion, O opisthion, A back of the C1 anterior arch, C front of the C1 posterior arch.',
    judge: (x) => (x >= 1 ? op('1 or more implies anterior atlanto-occipital dislocation. A normal ratio does not exclude it: the ratio is accurate in only about a third of cases.') : ok('Below 1 is normal for the ratio, but it can miss a dislocation.')) },
  { id: 'c1c2', label: 'C1 on C2 total lateral mass offset (open-mouth film)', unit: 'mm', hint: 'Add the right and the left offset.',
    judge: (x) => (x >= 7 ? warn('7 mm or more: Spence’s rule suggests a transverse ligament tear. Below 8.1 mm the ligament is usually intact because of magnification (Heller). Up to 6 mm is normal in a child under 7.') : ok('Under 7 mm.')) },
  { id: 'swis', label: 'Swischuk line: gap between the line and the C2 spinolaminar line', unit: 'mm', hint: 'Child with C2 sitting forward on C3. Line joins the C1 and C3 spinolaminar junctions.',
    judge: (x) => (x > 2 ? op('More than 2 mm points to traumatic disruption, not pseudosubluxation.') : ok('Within 2 mm: fits pseudosubluxation.')) },
  { id: 'trans', label: 'Cervical translation of one vertebra on the next', unit: 'mm', hint: 'Between the posterior vertebral body lines.',
    judge: (x) => (x >= 3.5 ? op('3.5 mm or more is usually mechanical instability. Some use 2 mm as the critical threshold.') : x >= 2 ? warn('2 mm is the threshold some use; most agree on 3.5 mm.') : ok('Under 2 mm.')) },
  { id: 'dens', label: 'Odontoid fracture: sagittal displacement', unit: 'mm', hint: 'Between tangents to the front of the peg and the C2 body.',
    judge: (x) => (x > 5 ? warn('More than 5 to 6 mm is a high risk of non-union.') : ok('Under 5 mm.')) }
];

export const shoulderRows: Row[] = [
  { id: 'csa', label: 'Critical shoulder angle', unit: '°', step: 0.5, hint: 'True AP film: glenoid margin line, and a line from the lower glenoid rim to the outer edge of the acromion.',
    judge: (x) => (x > 38.6 ? warn('Above the normal range (26.8 to 38.6°, mean 33.1°). Cuff tears average 38°.') : x < 26.8 ? warn('Below the normal range. Osteoarthritis averages 28.1° (range 18.6 to 35.8°).') : ok('Inside the normal range of 26.8 to 38.6°.')) },
  { id: 'ai', label: 'Acromial index (GA divided by GH)', unit: '', step: 0.01, hint: 'GA: glenoid line to the lateral acromion. GH: glenoid line to the lateral humerus. True AP film.',
    judge: (x) => (x > 0.7 ? warn('More than one SD above the normal mean of 0.64 ± 0.06. Full-thickness cuff tears average 0.73 ± 0.06.') : ok('Near the normal mean of 0.64 ± 0.06. In osteoarthritis the value is 0.60 ± 0.08, but a flat head can raise it falsely.')) },
  { id: 'nsa', label: 'Humeral neck-shaft angle', unit: '°', step: 1, hint: 'True AP of the glenohumeral joint.',
    judge: (x) => (x < 136 || x > 144 ? warn('Outside the normal range of 136 to 144° (average 140°).') : ok('Inside the normal range of 136 to 144°.')) },
  { id: 'ver', label: 'Glenoid retroversion on CT (positive = retroverted)', unit: '°', step: 1, hint: 'Mid-glenoid axial cut, scapular axis method.',
    judge: (x) => (x > 8 ? warn('More than 8° of retroversion. Normal on CT is 0 to 8° of retroversion.') : x < 0 ? warn('Anteverted. Normal on CT is 0 to 8° of retroversion.') : ok('Inside the normal CT range of 0 to 8° retroversion.')) },
  { id: 'defect', label: 'Glenoid defect, as % of the glenoid length', unit: '%', step: 1, hint: 'En-face oblique sagittal CT, compared with the uninjured side.',
    judge: (x) => (x >= 20 ? op('At or above the critical size: 20% of the length (25% of the width, about 6 mm). It predicts recurrent dislocation and failure of Bankart repair.') : ok('Below the critical 20% of glenoid length. Read it with the clinical picture.')) }
];

export const elbowRows: Row[] = [
  { id: 'baum', label: 'Baumann angle (child, AP film)', unit: '°', step: 1, hint: 'Capitellar physis line against the long axis of the humerus.',
    judge: (x) => (x < 64 || x > 81 ? warn('Outside the normal range of 64 to 81° (mean 72°, SD 4°).') : x > 75 ? warn('Inside the normal range, but after reduction an angle above 75° denotes varus malposition.') : ok('Inside the normal range (usually 70 to 75° after a good reduction).')) },
  { id: 'baumdiff', label: 'Baumann angle: difference from the other elbow', unit: '°', step: 1, hint: 'Compare with the uninjured side.',
    judge: (x) => (Math.abs(x) > 5 ? op('A deviation of more than 5° is regarded as unacceptable after a fracture.') : ok('Within 5° of the other side.')) },
  { id: 'mee', label: 'Medial epicondylar epiphyseal angle', unit: '°', step: 1, hint: 'Long axis of the humerus against the medial epicondylar physis line. AP film.',
    judge: (x) => (x < 34 || x > 42 ? warn('Outside 34 to 42°, the range with good results after supracondylar fracture reduction (mean 38.2°).') : ok('Inside 34 to 42°.')) },
  { id: 'eff', label: 'Joint fluid on ultrasound, front of the extended elbow', unit: 'mm', step: 0.5, hint: 'Space between capsule and bone at trochlea and capitellum.',
    judge: (x) => (x > 2 ? warn('More than 2 mm in front of the extended elbow is a high probability of effusion or synovitis.') : ok('2 mm or less.')) }
];

export const wristRows: Row[] = [
  { id: 'sld', label: 'Scapholunate gap at the joint midpoint (PA, neutral)', unit: 'mm', step: 0.5, hint: 'Measure at the middle of the joint, wrist truly neutral, not at the proximal corners.',
    judge: (x) => (x > 4 ? op('More than 4 mm is abnormal (Gilula and Weeks). Adult gaps above 3 mm are suggestive of scapholunate dissociation: add a clenched-fist view.') : x > 2 ? warn('Between 2 and 4 mm is of uncertain significance. Above 3 mm in an adult is suggestive of dissociation.') : ok('Up to 2 mm is normal at the midpoint.')) },
  { id: 'sla', label: 'Scapholunate angle (lateral)', unit: '°', step: 1, hint: 'Scaphoid axis against lunate axis. Neutral lateral.',
    judge: (x) => (x > 60 ? op('Above 60°: suggests DISI (dorsal intercalated segment instability) with scapholunate dissociation.') : x < 30 ? op('Below 30°: suggests VISI (volar instability), for example lunotriquetral tear.') : ok('Inside the normal 30 to 60° (mean about 46 to 50°).')) },
  { id: 'cla', label: 'Capitolunate angle (lateral)', unit: '°', step: 1, hint: 'Lunate axis against capitate axis. Negative = volar tilt of the lunate.',
    judge: (x) => (x > 15 ? op('Above +15°: suggests DISI.') : x < -15 ? op('Below -15°: suggests VISI.') : ok('Inside the normal range of -15 to +15°.')) },
  { id: 'rla', label: 'Radiolunate angle (lateral)', unit: '°', step: 1, hint: 'Radius axis against lunate axis. Negative = volar tilt of the lunate.',
    judge: (x) => (x > 15 || x < -15 ? op('Outside the normal range of -15 to +15°.') : ok('Inside the normal range of -15 to +15°.')) },
  { id: 'chr', label: 'Carpal height ratio (carpal height divided by third metacarpal length)', unit: '', step: 0.01, hint: 'Both measured on the third metacarpal axis, PA neutral.',
    judge: (x) => (x < 0.46 ? warn('Below the normal limit of 0.46: carpal collapse (Kienböck, SLAC, SNAC, rheumatoid).') : x > 0.6 ? warn('Above the normal limit of 0.60.') : ok('Inside the normal limits of 0.46 to 0.60 (mean 0.53).')) },
  { id: 'ri', label: 'Radial inclination (PA)', unit: '°', step: 1, hint: 'Compare with the other wrist after a fracture.',
    judge: (x) => (x < 13 || x > 30 ? warn('Outside the range of 13 to 30° (mean about 22 to 25°). Compare with the other side.') : x < 18.8 || x > 29.3 ? ok('Inside the range 13 to 30°, but outside the 18.8 to 29.3° limits of one study.') : ok('Inside the normal limits.')) },
  { id: 'rl', label: 'Radial length (PA)', unit: 'mm', step: 0.5, hint: 'Radial styloid tip to the line through the sigmoid notch.',
    judge: (x) => (x < 9 ? op('Below 9 mm in an adult suggests an impacted distal radius fracture. Compare with the other side.') : x < 8 || x > 17 ? warn('Outside the range of 8 to 17 mm (mean 12 mm).') : ok('Inside the normal range (8 to 17 mm, mean 12 mm).')) },
  { id: 'pt', label: 'Palmar (volar) tilt (lateral)', unit: '°', step: 1, hint: 'Negative = dorsal tilt. Strict lateral view.',
    judge: (x) => (x < 4 || x > 23 ? warn('Outside the range of 4 to 23° (mean 12°). Compare with the other side.') : ok('Inside the range of 4 to 23° (mean 12°).')) },
  { id: 'uv', label: 'Ulnar variance (PA, neutral rotation)', unit: 'mm', step: 0.5, hint: 'Positive = ulna longer than the radius. Use neutral rotation, elbow 90°.',
    judge: (x) => (x > 2 ? warn('Positive by more than 2 mm: ulnar impaction syndrome and TFCC tears are associated.') : x < -2 ? warn('Negative by more than 2 mm: Kienböck disease and scapholunate injury are associated.') : ok('Within 2 mm of neutral (mean about +0.3 to +0.7 mm).')) }
];

export const childHipRows: Row[] = [
  { id: 'ai', label: 'Acetabular index (AP pelvis, child)', unit: '°', step: 1, hint: 'Angle between Hilgenreiner’s line and the line from the triradiate cartilage to the lateral edge of the bony roof.',
    judge: (x) => (x > 35 ? op('Above 35° suggests acetabular dysplasia.') : ok('Not above 35°. Normal falls with age: 27.5° newborn, 20.8° at 1 year, 14.5° at 3 to 7 years, 10° at 7 to 15 years, so judge it against the child’s age.')) },
  { id: 'alpha', label: 'Alpha angle (Graf ultrasound)', unit: '°', step: 1, hint: 'Iliac line against the line tangent to the bony acetabular roof.',
    judge: (x) => (x < 50 ? op('Below 50° implies deficient acetabular development at any age.') : x < 60 ? warn('Between 50 and 60°: a shallow acetabulum. In a baby under 3 months it may be immaturity: repeat the scan.') : ok('60° or more is normal.')) },
  { id: 'mp', label: 'Migration percentage (Reimers)', unit: '%', step: 1, hint: 'Femoral head lateral to Perkin’s line as a percentage of head width. AP pelvis.',
    judge: (x) => (x >= 33 ? op('33% or more is subluxation (33 to 100%).') : x > 20 ? op('Above 20% is considered abnormal.') : ok('Up to 20% is within the normal range (12% average at 3 to 14 years; 0% under 3 years).')) },
  { id: 'fhc', label: 'Femoral head coverage (AP pelvis)', unit: '%', step: 1, hint: 'Width of the femoral head medial to Perkin’s line divided by the head width.',
    judge: (x) => (x < 70 ? op('Below 70% is abnormal.') : x < 80 ? warn('70 to 80%: normal in older series, below the 80% lower limit of Wiig 2002.') : ok('80% or more.')) }
];

export const sufeRows: Row[] = [
  { id: 'klein', label: 'Klein’s line: epiphysis lateral to the line, difference from the other hip', unit: 'mm', step: 0.5, hint: 'Width of epiphysis lateral to Klein’s line, normal hip minus affected hip. AP pelvis, patellae forward.',
    judge: (x) => (x >= 2 ? op('A difference of 2 mm or more between the hips indicates a slip (modified Klein’s line, sensitivity 79%; the classical line found only 40.3%).') : ok('Under 2 mm difference. A normal Klein’s line does not exclude an early slip: measure the epiphyseal-shaft angle on the frog lateral.')) },
  { id: 'south', label: 'Epiphyseal-shaft (Southwick) angle: affected hip minus normal hip', unit: '°', step: 1, hint: 'Frog lateral. If both hips are slipped, subtract a control angle of 12° from the affected side instead.',
    judge: (x) => (x > 50 ? op('Severe slip (more than 50°).') : x >= 30 ? op('Moderate slip (30 to 50°).') : x > 0 ? warn('Mild slip (under 30°).') : ok('No slip angle: the difference is not above 0°.')) },
  { id: 'nsa', label: 'Femoral neck-shaft angle (AP pelvis, hips neutral)', unit: '°', step: 1, hint: 'Normal 145° at 3 years, 125 to 135° in the adult (mean 128°).',
    judge: (x) => (x < 125 ? warn('Below 125°: coxa vara in an adult (a child of 3 years normally has about 145°).') : x > 135 ? warn('Above 135°: coxa valga in an adult. Compare with the age: a young child normally has a higher angle.') : ok('Inside the adult range of 125 to 135°.')) },
  { id: 'sym', label: 'Symphysis pubis width (child)', unit: 'mm', step: 0.5, hint: 'Narrowest transverse width on an AP pelvis.',
    judge: (x) => (x > 10 ? warn('More than 10 mm is abnormal in a child: look for a cause of widening.') : ok('10 mm or less is normal.')) }
];

export const ankleRows: Row[] = [
  { id: 'tfcs', label: 'Tibiofibular clear space (AP or mortise, 1 cm above the plafond)', unit: 'mm', step: 0.5, hint: 'Lateral border of posterior tibia to medial border of the fibula.',
    judge: (x) => (x > 6 ? op('Above 6 mm is abnormal (syndesmotic and deltoid ligament rupture). A rise of 1 mm cuts tibiotalar contact area by 42%.') : x >= 5 ? warn('Between 5 and 6 mm: above the normal limit of under 5 mm. Look for syndesmotic injury.') : ok('Under 5 mm is normal.')) },
  { id: 'tfo', label: 'Tibiofibular overlap on the AP film', unit: 'mm', step: 0.5, hint: 'Lateral tibia border to medial fibula border, 1 cm above the plafond.',
    judge: (x) => (x < 6 ? warn('Normally more than 6 mm (or 42% of the fibular width). Less suggests syndesmotic injury.') : ok('More than 6 mm.')) },
  { id: 'tfom', label: 'Tibiofibular overlap on the mortise view', unit: 'mm', step: 0.5, hint: 'Normally more than 1 mm.',
    judge: (x) => (x < 1 ? warn('Under 1 mm on the mortise view suggests syndesmotic disruption.') : ok('More than 1 mm.')) },
  { id: 'mcs', label: 'Medial clear space (mortise view, 0.5 cm below the plafond)', unit: 'mm', step: 0.5, hint: 'Medial talar dome to the lateral border of the medial malleolus.',
    judge: (x) => (x > 4 ? op('Above 4 mm indicates lateral talar shift.') : ok('Under 4 mm is normal. On the AP view it should be under 3 mm and equal to the superior clear space.')) },
  { id: 'tca', label: 'Talocrural angle (mortise: intermalleolar line against the plafond)', unit: '°', step: 1, hint: 'Normal 8 to 15°. The alternative definition uses the perpendicular to the plafond: normal 75 to 87°.',
    judge: (x) => (x >= 75 ? (x > 87 ? op('Above 87° (perpendicular definition) suggests syndesmotic injury.') : ok('Inside 75 to 87° (perpendicular definition).')) : x < 8 || x > 15 ? warn('Outside the usual 8 to 15°. Compare with the other ankle.') : ok('Inside 8 to 15°.')) },
  { id: 'tilt', label: 'Talar tilt on a standing mortise film', unit: '°', step: 0.5, hint: 'Talar dome line against the tibial plafond line. Normally parallel.',
    judge: (x) => (Math.abs(x) > 1.5 ? warn('Normal is 0° (range -1.5 to +1.5°). More than 2° compared with the other side may mean medial or lateral disruption.') : ok('Inside -1.5 to +1.5°.')) },
  { id: 'stress', label: 'Stress talar tilt: difference from the normal ankle', unit: '°', step: 0.5, hint: 'Stress radiograph, injured minus uninjured.',
    judge: (x) => (x >= 10 ? op('10° or more than the other side is abnormal.') : x > 5 ? warn('More than 5° difference is read as unstable (under 5° stable).') : ok('5° or less: stable.')) },
  { id: 'stressmm', label: 'Stress lateral joint space opening: difference from the normal ankle', unit: 'mm', step: 0.5, hint: 'Most lateral aspect of the talar dome to the tibial surface.',
    judge: (x) => (x >= 3 ? op('3 mm or more difference is abnormal.') : ok('Under 3 mm.')) },
  { id: 'valgus', label: 'Medial clear space on valgus stress (dorsiflexed, externally rotated)', unit: 'mm', step: 0.5, hint: 'Tests the deltoid ligament.',
    judge: (x) => (x >= 5 ? op('5 mm or more: a deltoid ligament tear widens the medial clear space.') : ok('Under 5 mm.')) }
];

export const childFootRows: Row[] = [
  { id: 'atca', label: 'AP talocalcaneal angle (Kite), weight-bearing', unit: '°', step: 1, hint: 'Midtalar line against midcalcaneal line on the AP view. Normal values change with age (30 to 50° in infancy, 20 to 40° after age 5).',
    judge: (x) => (x < 15 ? op('Under 15°: in the range printed for clubfoot (CTEV).') : x > 40 ? warn('Over 40°: above the printed normal; hindfoot valgus increases this angle.') : ok('Inside the printed normal 15 to 40°.')) },
  { id: 'atm1', label: 'AP talus to first metatarsal angle', unit: '°', step: 1, hint: 'Midtalar line against first metatarsal axis. The book gives this as an age-dependent angle.',
    judge: (x) => (x < 0 ? op('Below 0°: in the range printed for clubfoot (the midtalar line passes lateral to the first metatarsal base).') : x > 20 ? warn('Over 20°: above the printed normal 0 to 20°.') : ok('Inside the printed normal 0 to 20°.')) },
  { id: 'ltca-c', label: 'Lateral talocalcaneal angle, weight-bearing', unit: '°', step: 1, hint: 'Talar axis against the inferior calcaneal line.',
    judge: (x) => (x < 25 ? op('Under 25°: in the range printed for clubfoot (the bones lie parallel in hindfoot varus).') : x > 45 ? warn('Over 45°: above the printed normal; seen in the valgus hindfoot of pes planus.') : ok('Inside the printed normal 25 to 45°.')) },
  { id: 'tibcal', label: 'Lateral tibiocalcaneal angle', unit: '°', step: 1, hint: 'Tibial axis against the calcaneal axis; reads hindfoot equinus.',
    judge: (x) => (x > 90 ? op('Over 90°: hindfoot equinus, the printed clubfoot range.') : x < 60 ? warn('Under 60°: below the printed normal 60 to 90° (calcaneus position).') : ok('Inside the printed normal 60 to 90°.')) },
  { id: 'hva-c', label: 'Hallux valgus angle, child or adolescent (weight-bearing AP)', unit: '°', step: 1, hint: 'First metatarsal axis against the proximal phalanx axis.',
    judge: (x) => (x > 15 ? op('Over 15°: pathological; consistent with hallux valgus in the adolescent.') : ok('15° or under (printed mean in typical children about 8°, SD 3°).')) },
  { id: 'maa', label: 'Metatarsus adductus angle (weight-bearing AP)', unit: '°', step: 1, hint: 'Second metatarsal axis against the perpendicular to the midfoot line (the book’s method; Engel’s method runs 13 to 23°).',
    judge: (x) => (x > 20 ? warn('Over 20°: above the printed normal 10 to 20°, suggestive of metatarsus adductus. The book notes the natural history is benign.') : ok('Not above the printed upper limit of 20°.')) }
];

export const footRows: Row[] = [
  { id: 'boe', label: 'Boehler’s angle (lateral calcaneum)', unit: '°', step: 1, hint: 'Anterior process peak to posterior facet peak, and posterior facet peak to the tuberosity peak.',
    judge: (x) => (x < 20 ? op('Under 20° usually indicates a compression fracture of the posterior facet.') : x < 22 || x > 48 ? warn('Outside the range of 22 to 48° printed for normal feet.') : ok('Inside 22 to 48° (mean about 32 to 33° in men and women).')) },
  { id: 'cpa', label: 'Calcaneal pitch angle (weight-bearing lateral)', unit: '°', step: 1, hint: 'Plantar calcaneal line against the horizontal.',
    judge: (x) => (x < 10 ? warn('Under 10°: pes planus (flat foot).') : x > 20 ? warn('Over 20°: pes cavus.') : ok('Inside the normal 10 to 20°.')) },
  { id: 'ltca', label: 'Lateral talocalcaneal angle (adult)', unit: '°', step: 1, hint: 'Weight-bearing lateral.',
    judge: (x) => (x < 30 ? warn('Under 30°: varus hindfoot.') : x > 50 ? warn('Over 50°: valgus hindfoot.') : ok('Inside the normal 30 to 50° (mean 35°).')) },
  { id: 'pf', label: 'Philip-Fowler angle', unit: '°', step: 1, hint: 'Lateral view of the foot.',
    judge: (x) => (x > 75 ? warn('Over 75° produces a prominent superior calcaneal tuberosity (Haglund deformity).') : x < 44 || x > 69 ? warn('Outside the normal 44 to 69°.') : ok('Inside the normal 44 to 69°.')) },
  { id: 'mt5', label: '5th metatarsal base height', unit: 'cm', step: 0.1, hint: 'Lateral column height.',
    judge: (x) => (x < 2.3 || x > 3.8 ? warn('Outside the normal range of 2.3 to 3.8 cm.') : ok('Inside 2.3 to 3.8 cm.')) },
  { id: 'hva', label: 'Hallux valgus angle (weight-bearing AP)', unit: '°', step: 1, hint: 'First metatarsal axis against the proximal phalanx axis.',
    judge: (x) => (x > 15 ? op('Above 15° is hallux valgus (normal is under 15°; some texts allow up to 15 to 18°).') : ok('Under 15°.')) },
  { id: 'ima', label: 'Intermetatarsal angle 1-2 (weight-bearing AP)', unit: '°', step: 1, hint: 'First against second metatarsal axis.',
    judge: (x) => (x > 10 ? op('Above 10° is abnormal (normal under 8 to 11°, average about 9°).') : ok('10° or under.')) },
  { id: 'dmaa', label: 'Distal metatarsal articular angle (weight-bearing AP)', unit: '°', step: 1, hint: 'Articular surface line against the perpendicular to the first metatarsal axis.',
    judge: (x) => (x >= 10 ? warn('10° or more is abnormal (normal under 10°, average 7°): consider a distal osteotomy for excessive valgus tilt.') : ok('Under 10°.')) }
];

export const RADIOLOGY_CALCULATORS: Calculator[] = [
  rangeCalc({
    id: 'rad-ankle-check', title: 'Ankle films: syndesmosis, mortise and stress views', sub: 'Clear spaces, overlap, talocrural angle, talar tilt', topic: 'rad-ankle-lines-guide', rows: ankleRows,
    refs: ['rad-meas-16'], caveat: 'Needs true AP and mortise views (and weight-bearing where stated). Compare with the other ankle: radiographic criteria for syndesmotic injury have a low sensitivity.',
    check: ['Read in Measurements ch. 16 (printed 632 to 635; pdf = printed + 4 here): tibiofibular clear space under 5 mm, above 6 mm abnormal; overlap over 6 mm or 42% on AP and over 1 mm on mortise; medial clear space under 4 mm on mortise (under 3 mm on AP); talocrural angle 8 to 15° (alternative 75 to 87°, over 87° suggests syndesmotic injury); talar tilt 0° (-1.5 to 1.5°); stress views: 10° more than the other side or 3 mm discrepancy abnormal, difference under 5° stable, medial clear space 5 mm on valgus stress.'],
    figures: [{ src: 'figures/rad-ank-mortise.webp', caption: 'Mortise view: medial clear space and tibiofibular overlap.', credit: MEASURE_FIG('16.3', '635') }]
  }),
  rangeCalc({
    id: 'rad-foot-check', title: 'Foot angles: calcaneus, hindfoot, hallux valgus', sub: 'Boehler, pitch, talocalcaneal, hallux valgus, intermetatarsal and DMAA', topic: 'rad-foot-angles-guide', rows: footRows,
    refs: ['rad-meas-16'], caveat: 'Use weight-bearing films (except for a fresh fracture). The book prints no adult Meary angle; it is not included.',
    check: ['Read in Measurements ch. 16 (printed 642 and 655 to 662; pdf = printed + 4): Boehler 16.5 (under 20° compression; range 22 to 48° on p. 642), calcaneal pitch 16.6 (10 to 20°, under 10° planus, over 20° cavus), lateral talocalcaneal angle (30 to 50°, mean 35°), Philip-Fowler (44 to 69°, over 75° prominent tuberosity), 5th metatarsal base height 2.3 to 3.8 cm, hallux valgus angle 16.8 (under 15°), intermetatarsal angle 16.10 (under 10°, average 9°), DMAA 16.7 (under 10°, average 7°).'],
    figures: [{ src: 'figures/rad-ft-hva.webp', caption: 'Hallux valgus angle (a) and hallux interphalangeal angle (b).', credit: MEASURE_FIG('16.33', '661') }]
  }),
  rangeCalc({
    id: 'rad-child-foot-check', title: 'Child’s foot: clubfoot angles, hallux valgus, metatarsus adductus', sub: 'AP and lateral talocalcaneal, tibiocalcaneal, hallux valgus and metatarsus adductus angles', topic: 'rad-child-foot-guide', rows: childFootRows,
    refs: ['rad-meas-15'], caveat: 'Weight-bearing or simulated weight-bearing films. The AP talocalcaneal angle is unreliable in treated clubfoot because the talar neck is angled; the book says it is not a valid outcome measure. Judge flexibility of flatfoot clinically.',
    check: ['Read in Measurements ch. 15 (printed 595 to 611; pdf = printed + 5 here): Table 15.1 normal and clubfoot values (AP talocalcaneal 15 to 40 / under 15, AP talus first metatarsal 0 to 20 / under 0, lateral talocalcaneal 25 to 45 / under 25, lateral tibiocalcaneal 60 to 90 / over 90), hallux valgus over 15 (mean 8° ± 3°), metatarsus adductus 10 to 20°. The text elsewhere gives other age values and a different sign convention for the talus-first metatarsal angle; Table 15.1 was used.'],
    figures: [{ src: 'figures/rad-ch-ctev.webp', caption: 'Lateral and AP relationships in clubfoot.', credit: MEASURE_FIG('15.10', '611') }]
  }),
  rangeCalc({
    id: 'rad-sufe-check', title: 'Slipped epiphysis: Klein’s line, Southwick angle, neck-shaft angle', sub: 'For a limping adolescent with a suspected slip, and for coxa vara or valga', topic: 'rad-sufe-guide', rows: sufeRows,
    refs: ['rad-meas-11'], caveat: 'Needs a true AP pelvis (patellae forward) and a frog lateral. The classical Klein’s line misses many early slips; the epiphyseal-shaft angle on both hips is more reliable.',
    check: ['Read in Measurements ch. 11 (pdf = printed + 8): Klein’s line 11.17 (2 mm difference with the other side indicates a slip; classical definition found 40.3%, modified 79% sensitivity), epiphyseal-shaft angle of Southwick 11.19 (mild under 30°, moderate 30 to 50°, severe over 50°; control angle 12° in bilateral slips), neck-shaft angle 11.18 (145° at 3 years; adult 125 to 135°, mean 128°), symphysis width 11.16 (under 10 mm normal).'],
    figures: [{ src: 'figures/rad-hip-southwick.webp', caption: 'Epiphyseal-shaft angle of Southwick on the frog lateral.', credit: MEASURE_FIG('11.25', '461') }]
  }),
  rangeCalc({
    id: 'rad-child-hip-check', title: 'Child hip: acetabular index, alpha angle, migration and coverage', sub: 'For developmental dysplasia and the spastic or Perthes hip', topic: 'rad-child-hip-guide', rows: childHipRows,
    refs: ['rad-meas-11'], caveat: 'Needs an AP pelvis with no rotation or tilt, or a correct Graf scan. Normal values change with age, and the acetabular index and centre-edge angle need an age table.',
    check: ['Read in Measurements ch. 11 (pdf = printed + 8): acetabular index 11.4 (27.5° newborn to 10° at 7 to 15 years; over 35° suggests dysplasia), alpha angle 11.7 (60° or more normal, under 50° abnormal), migration percentage 11.11 (normal 0% under 3 years, 12% [0 to 20%] at 3 to 14 years; over 20% abnormal; 33 to 100% subluxation), femoral head coverage 11.12 (70 to 80% normal, under 70% abnormal; lower limit 80% in Wiig).'],
    figures: [{ src: 'figures/rad-hip-ai.webp', caption: 'Acetabular index: Hilgenreiner’s line (H) and the line along the acetabular roof.', credit: MEASURE_FIG('11.8', '436') }]
  }),
  rangeCalc({
    id: 'rad-wrist-check', title: 'Wrist films: carpal angles, gap, radius and ulnar variance', sub: 'Scapholunate gap and angle, carpal height ratio, radial inclination, radial length, palmar tilt, ulnar variance', topic: 'rad-wrist-measures-guide', rows: wristRows,
    refs: ['rad-meas-10'], caveat: 'Needs a true neutral PA and a true lateral. Rotation and flexion change every number. Compare with the other wrist when you can.',
    check: ['Read in Measurements ch. 10 (pdf = printed + 8): scapholunate gap 10.2 (Gilula and Weeks: normal to 2 mm, abnormal over 4 mm; over 3 mm suggestive), scapholunate angle 30 to 60° and DISI above 60°, VISI below 30°, capitolunate and radiolunate -15 to +15°, carpal height ratio normal limits 0.46 to 0.60, radial inclination 22° (13 to 30), radial length 12 mm (8 to 17; under 9 mm impacted), palmar tilt 12° (4 to 23), ulnar variance (more than 2 mm positive or negative).'],
    figures: [{ src: 'figures/rad-wr-sl-angle.webp', caption: 'Scapholunate angle: scaphoid axis (SA) against lunate axis (L).', credit: MEASURE_FIG('10.16', '350') }]
  }),
  rangeCalc({
    id: 'rad-shoulder-check', title: 'Shoulder films and CT: measures against the printed limits', sub: 'Critical shoulder angle, acromial index, neck-shaft angle, glenoid version and bone loss', topic: 'rad-shoulder-measures-guide', rows: shoulderRows,
    refs: ['rad-meas-8'], caveat: 'Rotation of the arm or the scapula changes these numbers. Use a true AP film. Leave a row empty if you did not measure it.',
    check: ['Read in Measurements ch. 8 (pdf = printed + 8): critical shoulder angle 8.13 (mean 33.1°, 26.8 to 38.6°; cuff tear 38°; osteoarthritis 28.1°), acromial index 8.17 (0.64, cuff tear 0.73, OA 0.60), humeral neck-shaft angle 8.14 (140°, 136 to 144°), CT glenoid version 8.24 (0 to 8° retroversion), glenoid defect 8.27 (critical size 20% of length, 25% of width, about 6 mm).'],
    figures: [{ src: 'figures/rad-sh-csa.webp', caption: 'Critical shoulder angle.', credit: MEASURE_FIG('8.24', '269') }]
  }),
  rangeCalc({
    id: 'rad-elbow-check', title: 'Elbow films: Baumann, medial epicondylar angle and fluid', sub: 'For a child with a supracondylar fracture and for an effusion', topic: 'rad-elbow-lines-guide', rows: elbowRows,
    refs: ['rad-meas-9'], caveat: 'Needs a true AP or true lateral film. Compare with the other elbow when you can.',
    check: ['Read in Measurements ch. 9 (pdf = printed + 8): Baumann angle 9.11 (mean 72°, SD 4°, range 64 to 81°; difference over 5° from the other side unacceptable; over 75° after reduction denotes varus), medial epicondylar epiphyseal angle 9.12 (mean 38.2°, good results between 34 and 42°), effusion 9.17 (over 2 mm in front on ultrasound).'],
    figures: [{ src: 'figures/rad-el-baumann.webp', caption: 'Baumann angle: capitellar physis against the humeral shaft.', credit: MEASURE_FIG('9.13', '319') }]
  }),
  rangeCalc({
    id: 'rad-cervical-check', title: 'Cervical spine: craniocervical and trauma measures', sub: 'Type in what you measured; each is checked against the printed limit', topic: 'rad-craniocervical-guide', sex: true, rows: cervicalRows,
    refs: ['rad-meas-6'], caveat: 'A measure you leave blank is not checked. Cut-offs depend on landmark and film type; CT and radiograph values differ.',
    check: ['Every limit is read in Measurements in Musculoskeletal Radiology ch. 6 (pdf = printed + 8): Chamberlain 6.2 (abnormal 6.6 mm or more; usual within 3.3 mm), McGregor 6.3 (Fig. 6.21 caption: not above 4.5 mm), Ranawat 6.5 (under 15 mm men, 13 mm women), Redlund-Johnell 6.7 (under 34 men, 29 women), basion-dens interval 6.11 (over 12 mm), basion-axial interval 6.12 (12 mm anterior, 4 mm posterior), atlanto-dens interval 6.14 (95% adults 0.4 to 2.0 mm), Powers ratio 6.10 (1 or more), C1/C2 offset and Swischuk line in 6.1 (7 mm Spence; 8.1 mm Heller; 2 mm), translation 3.5 mm and odontoid displacement 5 to 6 mm in 6.1.'],
    figures: [{ src: 'figures/rad-cc-chamberlain.webp', caption: 'Chamberlain’s line (back of hard palate to back of foramen magnum) and the odontoid tip.', credit: MEASURE_FIG('6.20', '117') }]
  })
];

/** Slip percentage and Meyerding grade (Measurements ch. 4, Fig. 4.6). */
export function meyerding(v: Values): CalcResult | null {
  if (!has(v, 'slip') || !has(v, 'width') || (v.width as number) <= 0 || (v.slip as number) < 0) return null;
  const pct = Math.round(((v.slip as number) / (v.width as number)) * 1000) / 10;
  if (pct > 100) return null;
  const grade = pct <= 25 ? 1 : pct <= 50 ? 2 : pct <= 75 ? 3 : 4;
  const lines = [`Slip ${pct}% of the vertebral body width: Meyerding grade ${grade}. (Grade 1: 0 to 25%, grade 2: 25 to 50%, grade 3: 50 to 75%, grade 4: 75 to 100%.)`];
  if ((v.slip as number) < 3) lines.push('Measurements ch. 7 uses a displacement of 3 mm or more as the numerical mark of spondylolisthesis.');
  if (pct > 30) lines.push('In children and adolescents a slip above 30 to 50% has a high rate of progression and needs surgical fusion (Measurements ch. 7.13). A slip angle above 55° also goes with progressive deformity.');
  return { value: `Grade ${grade}`, headline: `Meyerding grade ${grade} (${pct}%)`, tone: grade >= 3 ? 'op' : grade === 2 ? 'warn' : 'ok', lines };
}
RADIOLOGY_CALCULATORS.push({
  id: 'rad-meyerding', title: 'Spondylolisthesis: slip percentage and Meyerding grade', sub: 'Slip divided by the width of the vertebral body', group: 'spine', area: 'general', tag: 'Radiology and imaging',
  fields: [
    { id: 'slip', kind: 'number', label: 'Amount of forward slip', unit: 'mm', step: 0.5, help: 'Lateral film: distance the upper vertebra has moved forward on the one below.' },
    { id: 'width', kind: 'number', label: 'Width of the vertebral body (front to back)', unit: 'mm', step: 0.5, help: 'Of the lower vertebra, along the endplate.' }
  ],
  compute: meyerding, refs: ['rad-meas-4', 'rad-meas-7'], topic: 'rad-lumbar-spine-guide',
  caveat: 'Measure on a standing lateral where possible: a supine MRI hides the effect of loading.',
  check: ['Grade bands are printed in the caption of Fig. 4.6 in Measurements ch. 4 (p. 60): grade 1 is 0 to 25%, grade 2 is 25 to 50%, grade 3 is 50 to 75%, grade 4 is 75 to 100%. The 3 mm mark and the 30 to 50% progression and 55° slip-angle statements are from ch. 7, section 7.13.']
});
