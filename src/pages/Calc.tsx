import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { RefLink } from '../components/Blocks';
import { Icon } from '../components/Icon';
import { TermsBox } from '../components/TermsBox';
import { PageHead } from '../components/ui';
import { ZoomFigure } from '../components/Interactive';
import { CALC_MAP, type Field, type Values } from '../content/calculators';
import { TOPIC_MAP } from '../content';
import { topicsUsingCalc } from '../content/related';

function FieldView({ f, v, set }: { f: Field; v: Values; set: (id: string, n: number | undefined) => void }) {
  if (f.kind === 'number') {
    return (
      <label className="num calc-num">
        <span>{f.label}{f.help && <small className="muted">{f.help}</small>}</span>
        <span className="num-input">
          <input type="number" inputMode="decimal" step={f.step ?? 1} value={v[f.id] ?? ''}
            onChange={(e) => set(f.id, e.target.value === '' ? undefined : Number(e.target.value))} />
          <em>{f.unit}</em>
        </span>
      </label>
    );
  }
  const opts = f.kind === 'yesno' ? [{ label: 'Yes', value: 1 }, { label: 'No', value: 0 }] : f.options;
  return (
    <div className="calc-q" role="group" aria-label={f.label}>
      <p>{f.label}{f.help && <small className="muted"> {f.help}</small>}</p>
      <div className={f.kind === 'yesno' ? 'flow-opts' : 'calc-opts'}>
        {opts.map((o) => (
          <button key={o.label} type="button" className={v[f.id] === o.value ? 'on' : ''} aria-pressed={v[f.id] === o.value}
            onClick={() => set(f.id, v[f.id] === o.value ? undefined : o.value)}>
            <b>{o.label}</b>{'sub' in o && o.sub ? <small>{o.sub}</small> : null}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Answers kept while the app stays open, so leaving for the topic and coming back does not wipe the form. */
const remembered: Record<string, Values> = {};

export function resultText(title: string, r: { value?: string; headline: string; lines: string[] }) {
  return [`${title}${r.value ? `: ${r.value}` : ''}`, r.headline, ...r.lines.map((l) => `- ${l}`)].join('\n');
}

export function CalcPage() {
  const { id = '' } = useParams();
  const c = CALC_MAP[id];
  const [v, setV] = useState<Values>(() => remembered[id] ?? {});
  const [copied, setCopied] = useState('');
  useEffect(() => { if (id) remembered[id] = v; }, [id, v]);
  if (!c) return <Navigate to="/tools" replace />;
  const set = (k: string, n: number | undefined) => setV((old) => ({ ...old, [k]: n }));
  const shown = c.fields.filter((f) => !f.showIf || f.showIf(v));
  const r = c.compute(v);
  const usedIn = [...new Set([...(c.topic ? [c.topic] : []), ...topicsUsingCalc(c.id)])].filter((t) => TOPIC_MAP[t]);
  return (
    <div className="page">
      <PageHead eyebrow="Clinical tool" title={c.title} sub={c.sub} />
      <TermsBox content={c} />
      {c.figures?.map((f) => <ZoomFigure key={f.src} src={f.src} caption={f.caption} credit={f.credit} />)}
      <div className="tool">{shown.map((f) => <FieldView key={f.id} f={f} v={v} set={set} />)}</div>
      <div className={`flow-result tone-${r?.tone ?? 'ok'}${r ? '' : ' pending'}`} aria-live="polite">
        {r ? (
          <>
            {r.value && <div className="calc-value">{r.value}</div>}
            <p>{r.headline}</p>
            <ul className="blist">{r.lines.map((x) => <li key={x}>{x}</li>)}</ul>
          </>
        ) : <p className="muted">Answer every item to see the result.</p>}
        <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>{c.refs.map((x) => <RefLink key={x} id={x} />)}</div>
      </div>
      {c.caveat && <p className="tiny muted calc-caveat">{c.caveat}</p>}
      <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
        <button className="btn ghost" onClick={() => setV({})}>Reset</button>
        {r && <button className="btn ghost" onClick={async () => {
          try { await navigator.clipboard.writeText(resultText(c.title, r)); setCopied('Copied'); } catch { setCopied('Copy not allowed here'); }
          setTimeout(() => setCopied(''), 2000);
        }}><Icon name="FileText" size={16} /> Copy result</button>}
        {copied && <span className="small muted" role="status">{copied}</span>}
      </div>
      {usedIn.length > 0 && (
        <nav className="related" aria-label="Used in">
          <div className="related-title">Used in</div>
          <div className="related-row">{usedIn.map((t) => <Link key={t} to={`/topic/${t}`} className="related-chip k-topic">{TOPIC_MAP[t].title}</Link>)}</div>
        </nav>
      )}
      <p className="tiny muted">A decision aid, not a substitute for clinical judgement. Check against local protocol.</p>
    </div>
  );
}
