import type { Tally } from '../lib/progress';

/** A small ring: completed topics out of live topics. Pure SVG, no library. */
export function Ring({ t, size = 26 }: { t: Tally; size?: number }) {
  const r = 10, c = 2 * Math.PI * r, f = t.live ? t.done / t.live : 0;
  return (
    <svg className="ring" width={size} height={size} viewBox="0 0 26 26" role="img" aria-label={`${t.done} of ${t.live} topics completed`}>
      <circle cx="13" cy="13" r={r} className="ring-bg" />
      <circle cx="13" cy="13" r={r} className="ring-fg" strokeDasharray={`${f * c} ${c}`} transform="rotate(-90 13 13)" />
    </svg>
  );
}

/** One line: label, count and a bar. Used for the overall total. */
export function OverallBar({ t, label = 'Overall progress' }: { t: Tally; label?: string }) {
  return (
    <div className="ov-bar" role="group" aria-label={label}>
      <span className="ov-top"><b>{label}</b><span>{t.done}/{t.live} topics</span></span>
      <span className="cu-bar" role="img" aria-label={`${t.done} of ${t.live} topics completed`}><i style={{ width: `${t.live ? (100 * t.done) / t.live : 0}%` }} /></span>
    </div>
  );
}
