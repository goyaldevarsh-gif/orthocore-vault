/**
 * TKR cut checks: bone left on the patella, and the joint line after the distal femoral cut.
 * Numbers are printed in Insall & Scott ch. 145 and 150, Campbell ch. 7, Scott ch. 2 and the Hip & Knee Book.
 */
import type { Calculator, CalcResult, Values, Field } from './calculators';

const rd1 = (n: number) => Math.round(n * 10) / 10;
const has = (v: Values, id: string) => v[id] !== undefined && !Number.isNaN(v[id]);
const num = (id: string, label: string, help: string, showIf: (v: Values) => boolean): Field => ({ id, kind: 'number', label, unit: 'mm', step: 0.5, help, showIf });

export function tkaCutCheck(v: Values): CalcResult | null {
  if (v.part === 1) {
    if (!has(v, 'pOrig') || !has(v, 'pCut') || !has(v, 'pButton')) return null;
    const orig = v.pOrig as number, cut = v.pCut as number, btn = v.pButton as number;
    if (orig <= 0 || cut < 0 || btn <= 0 || cut >= orig) return null;
    const left = orig - cut, total = left + btn, over = total - orig;
    const lines = [
      `Bone left: ${rd1(orig)} − ${rd1(cut)} = ${rd1(left)} mm. Leave at least 12 mm (Insall & Scott ch. 145; ch. 150 gives 10 to 15 mm).`,
      `Patella plus button: ${rd1(left)} + ${rd1(btn)} = ${rd1(total)} mm, against ${rd1(orig)} mm before. It should be equal, or 1 to 2 mm less (Insall & Scott ch. 145).`
    ];
    if (over > 0) lines.push(`${rd1(over)} mm thicker than before. Each extra 2 mm costs about 3 degrees of bending, and the patella tracks worse (Insall & Scott ch. 145).`);
    const warn: string[] = [];
    if (left < 12) warn.push(`Only ${rd1(left)} mm of bone is left, under the 12 mm minimum. The patella can fracture.`);
    if (over > 0) warn.push(`The patella is overstuffed by ${rd1(over)} mm.`);
    return { value: `Bone left ${rd1(left)} mm`, headline: warn.length ? warn[0] : 'Bone left and total thickness are in range', tone: warn.length ? 'warn' : 'ok', lines: [...warn.slice(1), ...lines] };
  }
  if (v.part === 2) {
    if (!has(v, 'fImp') || !has(v, 'fCut')) return null;
    const imp = v.fImp as number, cut = v.fCut as number;
    if (imp <= 0 || cut < 0) return null;
    const d = rd1(cut - imp);
    const lines = [
      d === 0 ? 'You removed the same thickness as the implant puts back, so the joint line stays where it was (Hip & Knee Book).' :
        d > 0 ? `You removed ${d} mm more than the implant replaces. The joint line rises about ${d} mm, so the patella sits relatively low (Hip & Knee Book).` :
          `You removed ${Math.abs(d)} mm less than the implant replaces. The joint line drops about ${Math.abs(d)} mm and the extension gap is tighter.`,
      'Campbell ch. 7: remove the thickness of the component, plus 2 mm for a PCL-substituting design. Scott ch. 2, for a 9 mm component: 7 mm if the PCL is kept, 9 mm if it is sacrificed.'
    ];
    const within = Math.abs(d) <= 2;
    return { value: d > 0 ? `+${d} mm` : `${d} mm`, headline: d === 0 ? 'Joint line unchanged' : within ? 'Within the 2 mm the books allow' : 'More than 2 mm from the implant thickness', tone: within ? 'ok' : 'warn', lines };
  }
  return null;
}

export const TKA_CUT_CALCULATORS: Calculator[] = [
  {
    id: 'tka-cut-check', title: 'TKR cut check: patella bone left and joint line', sub: 'Patellar remnant and overstuffing, or the distal femoral cut against the implant thickness', group: 'knee',
    fields: [
      { id: 'part', kind: 'choice', label: 'What are you checking?', options: [
        { label: 'Patella', sub: 'Bone left and total thickness', value: 1 },
        { label: 'Distal femoral cut', sub: 'Bone removed against implant thickness', value: 2 }
      ] },
      num('pOrig', 'Patella thickness before the cut', 'Average 22 to 24 mm in women and 24 to 26 mm in men (Scott).', (v) => v.part === 1),
      num('pCut', 'Thickness you removed', 'Measure the cut piece with a caliper.', (v) => v.part === 1),
      num('pButton', 'Button thickness', 'The patellar component. 8 to 10 mm in the Insall figure.', (v) => v.part === 1),
      num('fImp', 'Distal thickness of the femoral component', 'From the implant technique guide. 9 mm in the books’ example.', (v) => v.part === 2),
      num('fCut', 'Bone you removed from the distal femur', 'Measure the pieces with a caliper.', (v) => v.part === 2)
    ],
    compute: tkaCutCheck, refs: ['insall-6e-ch145', 'insall-6e-ch150', 'campbell-2021-ch7', 'scott-tka-3e-ch2', 'hkb-tka-techniques'], topic: 'tka-patella-final-checks',
    caveat: 'Check the figures against your own implant system. The femoral part ignores worn bone and cartilage.',
    check: [
      'Patella: at least 12 mm of bone left (Insall & Scott ch. 145; ch. 150 says 10 to 15 mm), patella plus button equal to the original or 1 to 2 mm less, each extra 2 mm costs about 3 degrees of bending. Read in tka-patella-final-checks sources on 2026-12-29.',
      'Femoral cut: remove the component thickness (Campbell ch. 7, plus 2 mm for a PS design; Scott ch. 2: 7 mm for a 9 mm component with the PCL kept, 9 mm if sacrificed). The Hip & Knee Book figure shows 2 mm more bone raises the joint line 2 mm. The 2 mm band in the tool is the spread of the two books.'
    ]
  }
];
