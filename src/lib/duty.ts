/**
 * Duty words: what a resident types on call, in the ward or in OPD ("what to do in casualty for open fracture",
 * "operate or conservative distal radius", "knee pain in 60 year old"). Two small helpers for search:
 * stripDuty() takes out the filler of the question so the condition words decide; dutyIntents() names the
 * page(s) that answer a known duty question, to show first.
 */
const norm = (q: string) => q.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

const STRIP: [RegExp, string][] = [
  [/\b(what|how) (should i|do i|to) do( in| for| when| if)?( a| the| an)?( patient| pt| case)?( has| with| is| having| of)?\b/g, ' '],
  [/\b(operate|operative|surgery|surgical) (or|vs|versus|v) (conservative|conservatively|non ?operative|non ?operatively|non ?surgical|cast|plaster)\b/g, ' '],
  [/\b(conservative|non ?operative|non ?surgical) (or|vs|versus|v) (operate|operative|surgery|surgical)\b/g, ' '],
  [/\bnight duty\b/g, 'on call'], [/\bon duty\b/g, 'on call'],
  [/\bwhen to (operate|do surgery|fix)\b/g, ' ']
];

export function stripDuty(q: string): string {
  let n = ' ' + norm(q) + ' ';
  const before = n;
  for (const [re, to] of STRIP) n = n.replace(re, to);
  n = n.replace(/\s+/g, ' ').trim();
  if (n === before.trim() || n.split(' ').filter((w) => w.length > 2).length === 0) return q;
  return n.replace(/^(for|in|of|the|a|an|to|when|after|with)\s+/, '');
}

const OPD_SITE: [RegExp, string][] = [
  [/\bknee\b/, 'opd-ap-knee-guide'], [/\b(hip|groin)\b/, 'opd-ap-hip-guide'], [/\bshoulder\b/, 'opd-ap-shoulder-guide'], [/\belbow\b/, 'opd-ap-elbow-guide'],
  [/\b(wrist|hand|fingers?)\b/, 'opd-ap-wrist-hand-guide'], [/\b(heel|foot|ankle)\b/, 'opd-ap-foot-guide'], [/\b(back|lumbar|sciatica)\b/, 'opd-back-leg-pain-guide'], [/\bneck\b/, 'opd-neck-arm-pain-guide']
];

/** Ids of pages that answer this duty question, best first. Empty when it is not a duty question. */
export function dutyIntents(q: string): string[] {
  const n = norm(q), out: string[] = [];
  const add = (...ids: string[]) => { for (const i of ids) if (!out.includes(i)) out.push(i); };
  const has = (re: RegExp) => re.test(n);
  // Symptom with an age: the OPD approach page for that site, child pages for children.
  const age = n.match(/\b(\d{1,2}) ?(?:year|yr|yrs|y|yo|saal)\b/) || n.match(/\b(\d{1,2}) ?(?:year|yr|yrs|y) ?old\b/);
  const site = OPD_SITE.find(([re]) => re.test(n));
  if (site && (age || has(/\b(elderly|young|adult|child|old)\b/)) && has(/\b(pain|dard|ache)\b/) && !has(/\b(after|post|fracture|replacement|tkr|thr)\b/)) {
    const a = age ? +age[1] : null;
    if (a !== null && a < 16) add('opd-ap-child-guide');
    add(site[1]);
    if (a !== null && a >= 45 && has(/\bknee\b/)) add('knee-oa-nonoperative-guide');
    if (a !== null && a >= 45 && has(/\bhip\b/)) add('hip-oa-nonoperative-guide');
  }
  if (has(/\b(casualty|emergency|er|first hours?|on call)\b/) && has(/\bopen (fracture|fractures|wound)\b/)) add('trauma-open-fracture-guide');
  if (has(/\bantibiotics?\b/) && has(/\bopen (fracture|fractures)\b/)) add('trauma-open-fracture-guide');
  if (has(/\bcompartment syndrome\b/) && !has(/\b(forearm|thigh|foot|hand|calf|buttock|gluteal|both bones|arthroscopy|shoulder)\b/)) add('trauma-compartment-guide');
  if (has(/\bwhich (implant|nail|plate|screw)\b/) && has(/\b(fracture|femur|hip|tibia|humerus|forearm|ankle|trochanteric|intertrochanteric|subtrochanteric|neck of femur)\b/)) add('trauma-implant-by-fracture-guide');
  if (has(/\b(intra ?op|intraoperative|in theatre|on the table|during)\b/) && has(/\b(reaming|reamer|calcar|cup|stem|broach)\b|\bfemur fracture\b/) && !has(/\b(tkr|knee)\b/)) add('thr-troubleshooting-guide');
  if (has(/\bdischarge\b/) && has(/\b(thr|tkr|hip replacement|knee replacement|arthroplasty)\b/)) add('chk-safe-discharge');
  if (has(/\b(pelvis|pelvic)\b/) && has(/\b(x ?ray|xray|film|radiograph|ap view)\b/)) add('rad-pelvis-fluoro-guide');
  if (has(/\b(pre ?op|preoperative|before surgery)\b/) && has(/\borders?\b/) && has(/\b(fracture|femur|hip fracture|nof|tibia|humerus)\b/)) add('trauma-preop-orders-guide');
  if (has(/\b(post ?op|postoperative|after surgery)\b/) && has(/\b(orders?|plan|advice)\b/) && has(/\b(tkr|tka|thr|tha|knee replacement|hip replacement|arthroplasty|joint replacement)\b/)) add('arthroplasty-postop-orders-guide');
  return out;
}
