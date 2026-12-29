/**
 * ACL tunnel and loop length tool. Every number is printed in an opened book:
 * AANA The Knee ch. 26 and 27 (Walker; Smith), Kim Knee Arthroscopy ch. 8 and Atlas of Knee Arthroscopy ch. 3.
 * The only arithmetic of our own is graft-in-tunnel = distance to the cortex minus loop length. It is labelled in the result.
 */
import type { Calculator, CalcResult, Values, Field } from './calculators';

const rd = (n: number) => Math.round(n);
const has = (v: Values, id: string) => v[id] !== undefined && !Number.isNaN(v[id]);
const num = (id: string, label: string, help: string, showIf?: (v: Values) => boolean): Field => ({ id, kind: 'number', label, unit: 'mm', step: 1, help, showIf });

export function aclTunnelLength(v: Values): CalcResult | null {
  if (v.mode === 1) {
    if (!has(v, 'len') || !has(v, 'ia') || !has(v, 'fem')) return null;
    const L = v.len as number, ia = v.ia as number, fem = v.fem as number;
    if (L <= 0 || ia <= 0 || fem <= 0) return null;
    const tib = L - ia - fem;
    const lines: string[] = [
      `Graft ${rd(L)} mm minus the gap in the joint ${rd(ia)} mm minus ${rd(fem)} mm in the femur leaves ${rd(tib)} mm for the tibial socket.`
    ];
    if (tib < 0) {
      return { value: 'Graft too short', headline: 'The graft does not reach the tibial socket', tone: 'warn', lines: [...lines, 'Make the femoral socket shallower, use a longer graft, or add to the graft. Do not tension it across the gap.'] };
    }
    const drill = tib + 5;
    lines.push(`Drill the tibial socket about ${rd(drill)} mm deep: the graft length it must hold plus 5 mm so you can still tension and the graft does not bottom out (AANA Knee ch. 27, the author’s steps and pearl 1).`);
    lines.push(`Check: femoral socket ${rd(fem)} + joint gap ${rd(ia)} + tibial socket ${rd(drill)} = ${rd(fem + ia + drill)} mm, which is ${rd(fem + ia + drill - L)} mm more than the graft. It must be at least 5 mm more.`);
    const warn: string[] = [];
    if (fem < 20) warn.push('Less than 20 mm of graft in the femur. The author keeps at least 20 mm of graft in both sockets (AANA Knee ch. 26 and 27).');
    if (tib < 20) warn.push('Less than 20 mm of graft in the tibial socket. Same minimum of 20 mm each side. A longer graft or a shallower femoral socket fixes this.');
    if (ia < 23 || ia > 26) lines.push('The joint gap is usually 23 to 26 mm (AANA Knee ch. 27). Measure it again if yours is far outside this.');
    if (L < 63 || L > 75) lines.push('The author’s grafts were 63 to 75 mm long (AANA Knee ch. 27). Yours is outside that range.');
    return { value: `Tibial socket ${rd(drill)} mm`, headline: warn.length ? warn[0] : 'Graft in each socket is at least 20 mm', tone: warn.length ? 'warn' : 'ok', lines: [...warn.slice(1), ...lines] };
  }
  if (v.mode === 2) {
    if (!has(v, 'dist') || !has(v, 'gin')) return null;
    const D = v.dist as number, g = v.gin as number;
    if (D <= 0 || g <= 0) return null;
    const lines: string[] = [];
    const warn: string[] = [];
    if (D < g + 7) warn.push(`The tunnel is ${rd(D)} mm and you want ${rd(g)} mm of graft in it. It needs at least ${rd(g + 7)} mm (graft in tunnel plus 7 mm so the button can leave and flip, AANA Knee ch. 26; Kim ch. 8 leaves 8 mm).`);
    if (g < 20) warn.push('Less than 20 mm of graft in the femoral tunnel. The author keeps at least 20 mm (AANA Knee ch. 26 and 27).');
    const maxLoop = D - Math.max(g, 20);
    lines.push(`Longest loop that still leaves ${rd(Math.max(g, 20))} mm of graft in the tunnel: ${rd(maxLoop)} mm. This is our arithmetic: graft in the tunnel is the distance to the cortex minus the loop. Kim ch. 8 says the same in words: the loop takes length away from the graft in the tunnel.`);
    lines.push('Choose the smallest loop that will still flip. Typical loops are 15 to 20 mm (Atlas ch. 3). A short loop lets the graft move less (bungee effect). If the tunnel is short and the graft thick, an adjustable loop copes better.');
    if (has(v, 'loop')) {
      const loop = v.loop as number;
      const inTun = D - loop;
      lines.unshift(`With a ${rd(loop)} mm loop, about ${rd(inTun)} mm of graft lies in the tunnel.`);
      if (inTun < 20) warn.push(`With this loop only about ${rd(inTun)} mm of graft would be in the tunnel, under the 20 mm minimum. Use a shorter loop, or an adjustable loop.`);
      if (loop > maxLoop && inTun >= 20) lines.push('This loop is longer than the figure above, so the graft in the tunnel falls under what you planned.');
    }
    lines.push('Ideal femoral tunnel length is 30 to 40 mm, with 8 mm left so the button can flip (Kim ch. 8). Atlas ch. 3 example: 34 mm to the cortex, a 25 mm tunnel and a 20 mm loop. The book gives no formula, so compare with your own system’s chart.');
    return { value: `Max loop ${rd(maxLoop)} mm`, headline: warn.length ? warn[0] : 'Tunnel and loop leave enough graft in the bone', tone: warn.length ? 'warn' : 'ok', lines: [...warn.slice(1), ...lines] };
  }
  return null;
}

export const ACL_CALCULATORS: Calculator[] = [
  {
    id: 'acl-tunnel-length', title: 'ACL tunnel and loop length', sub: 'Graft length, socket depth, joint gap and button loop: avoid a graft that bottoms out', group: 'sports', area: 'arthroscopy', tag: 'ACL surgery',
    fields: [
      { id: 'mode', kind: 'choice', label: 'Which set-up?', options: [
        { label: 'All-inside', sub: 'Two blind sockets, one at each end', value: 1 },
        { label: 'Button on the femur', sub: 'Femoral tunnel to the outer cortex, soft tissue graft', value: 2 }
      ] },
      num('len', 'Graft length (finished graft)', 'Measured on the graft board.', (v) => v.mode === 1),
      num('ia', 'Joint gap (intra-articular distance)', 'From the femoral socket edge to the tibial socket opening, with the measuring device. Usually 23 to 26 mm.', (v) => v.mode === 1),
      num('fem', 'Graft in the femoral socket', 'The femoral socket depth. Keep at least 20 mm.', (v) => v.mode === 1),
      num('dist', 'Distance from the femoral opening to the outer cortex', 'Measured with a depth gauge or a marked pin.', (v) => v.mode === 2),
      num('gin', 'Graft you want inside the femoral tunnel', 'Keep at least 20 mm.', (v) => v.mode === 2),
      num('loop', 'Loop length you are thinking of (optional)', 'Leave empty to see only the longest loop that works.', (v) => v.mode === 2)
    ],
    compute: aclTunnelLength, refs: ['aana-knee-ch26', 'aana-knee-ch27', 'kim-2021-ch8', 'atlas-knee-ch3'], topic: 'scopy-acl-length-guide',
    caveat: 'Planning aid from book rules, not a replacement for the chart of your own implant system. Measure again on the table.',
    check: [
      'All-inside rule read in AANA Knee ch. 27 (Smith), pearl 1 and the tibial socket steps: the sum of the femoral socket, the tibial socket and the joint gap must be at least 5 mm more than the graft, so it does not bottom out; the tibial socket is made 5 mm deeper than the graft length in it; joint gap usually 23 to 26 mm; graft 63 to 75 mm; at least 20 mm of graft in each socket. Read 2026-12-29.',
      'Button rule read in AANA Knee ch. 26 (Walker, Fu): drill the tunnel at least 7 mm deeper than the graft length in it so the button can leave and flip; keep at least 20 mm of graft in the femoral tunnel. Kim ch. 8 (Ryu, Wang): tunnel 30 to 40 mm, 8 mm left for the flip, and the loop takes length from the graft in the tunnel. Atlas ch. 3: smallest loop that flips, 15 to 20 mm.',
      'Our own arithmetic: graft in the tunnel = distance to the cortex minus loop length. The Atlas Fig. 3.18 example (34 mm to cortex, 25 mm tunnel, 20 mm loop) is quoted without a formula and does not fit this arithmetic exactly. Implant systems differ (button thickness, how the loop passes), so check the maker’s chart.'
    ]
  }
];
