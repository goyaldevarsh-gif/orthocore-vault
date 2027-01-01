import { describe, expect, it } from 'vitest';
import { search } from './search';

/** Duty-style questions a resident types on call, in the ward or in OPD. The right page must be in the top 3. */
const CASES: [string, RegExp][] = [
  ['what to do in casualty for open fracture', /Open Fracture: The First Hours/],
  ['pre op orders for hip fracture', /Before Fracture Surgery: Pre-op Orders/],
  ['post op orders after TKR', /Post-op Orders After TKR and THR/],
  ['post op orders after THR', /Post-op Orders After TKR and THR/],
  ['discharge advice after TKR', /Post-op Orders After TKR and THR|Ready to go home/],
  ['post op orders after hip fracture surgery', /After Fracture Surgery: Orders/],
  ['ward round checklist', /Ward round: preparation/],
  ['fever after tkr day 3', /TKR Complications|Fever/],
  ['which implant for intertrochanteric fracture', /Which Implant for Which Fracture|Proximal Femoral Nails Compared/],
  ['dynamic hip screw vs nail', /Proximal Femoral Nails Compared|DHS and DCS|Hip Fracture/],
  ['operate or conservative distal radius', /Distal Radius/],
  ['operate vs conservative clavicle fracture', /Clavicle Fracture/],
  ['which approach for acetabulum', /Approaches: Pelvis and Acetabulum|Acetabular Fractures/],
  ['what to do when patient has compartment syndrome', /Acute Compartment Syndrome/],
  ['dvt prophylaxis after tkr', /Clots After TKR and THR/],
  ['which classification for tibial plateau fracture', /Schatzker|Tibial Plateau Fracture/],
  ['how to read pelvis xray', /Pelvis|Hip X-ray/],
  ['knee pain in 60 year old', /The Painful Knee: Approach|Knee OA|Knee Osteoarthritis|TKR: When to Operate/],
  ['child limping', /Child with a Deformity or a Limp|Child’s Hip/],
  ['discharge advice after thr', /Post-op Orders After TKR and THR|Ready to go home/],
  ['when to do DAIR', /DAIR/],
  ['back pain red flags', /Low Back Pain|Cauda Equina|red flags/i],
  ['pre operative planning for thr', /Pre-operative THR planning|Templating/],
  ['intra op femur fracture while reaming', /THR: When It Goes Wrong|Troubleshooting|Periprosthetic/],
  ['wound gaping on day 5', /Open Wounds|Wound/],
  ['cast check what to see', /Casting checklist|Cast Care/],
  ['weight bearing after ankle fracture', /Ankle Fracture/],
  ['dislocated hip reduction how', /Hip dislocation|Hip Dislocation/],
  ['follow up schedule after fracture', /After Fracture Surgery/],
  ['which antibiotic for open fracture', /Open Fracture|Gustilo|Antibiotic/],
  ['night duty polytrauma', /On Call in Casualty|Primary Survey/],
  ['pin site infection', /Pin site infection/],
  ['nonunion what to do', /Nonunion/]
];

describe('duty search', () => {
  for (const [q, want] of CASES) {
    it(q, () => {
      const top = search(q).filter((h) => h.group !== 'Related').slice(0, 3).map((h) => h.title);
      expect(top.some((t) => want.test(t)), `${q} -> ${top.join(' | ')}`).toBe(true);
    });
  }
});
