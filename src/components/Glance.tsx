import { useState } from 'react';
import { Icon } from './Icon';
import { Fact } from './Why';
import type { Glance, Tone, VBlock } from '../content/visuals';
import type { Pathway } from '../content/types';

const t = (tone?: Tone) => `tone-${tone ?? 'info'}`;

function Title({ children }: { children: string }) { return <div className="g-title">{children}</div>; }

function Cards({ b }: { b: Extract<VBlock, { k: 'cards' }> }) {
  const [open, setOpen] = useState<string | null>(null);
  return (
    <div>
      <Title>{b.title}</Title>
      <div className="g-cards">
        {b.items.map((c) => {
          const can = !!c.more;
          const isOpen = open === c.title;
          const Tag = can ? 'button' : 'div';
          return (
            <Tag key={c.title} type={can ? 'button' : undefined} className={`g-card ${t(c.tone)}${isOpen ? ' open' : ''}`} onClick={can ? () => setOpen(isOpen ? null : c.title) : undefined} aria-expanded={can ? isOpen : undefined}>
              <span className="g-ico">{c.badge ? <b>{c.badge}</b> : <Icon name={c.icon} size={18} />}</span>
              <span className="g-card-body"><b>{c.title}</b><span>{c.text}</span>{isOpen && c.more && <em>{c.more}</em>}</span>
              {can && <Icon name="ChevronDown" size={16} className="g-more" />}
            </Tag>
          );
        })}
      </div>
    </div>
  );
}

function Flow({ b }: { b: Extract<VBlock, { k: 'flow' }> }) {
  return (
    <div>
      <Title>{b.title}</Title>
      <ol className="g-flow">
        {b.steps.map((s, i) => (
          <li key={i}>
            <div className="g-q"><span className="g-qn">{i + 1}</span><span><b>{s.q}</b>{s.note && <small>{s.note}</small>}</span></div>
            <div className="g-branches">
              {s.branches.map((br) => (
                <div key={br.label} className={`g-branch ${t(br.tone)}`}>
                  <b>{br.label}</b><span>{br.text}</span>
                </div>
              ))}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Block({ b }: { b: VBlock }) {
  switch (b.k) {
    case 'stats':
      return (
        <div>
          {b.title && <Title>{b.title}</Title>}
          <div className="g-stats">
            {b.items.map((s) => <div key={s.v + s.l} className={`g-stat ${t(s.tone)}`}><b>{s.v}</b><span><Fact text={s.l} /></span></div>)}
          </div>
        </div>
      );
    case 'timeline':
      return (
        <div>
          <Title>{b.title}</Title>
          <ol className="g-time">
            {b.items.map((s) => <li key={s.when + s.what} className={t(s.tone)}><span className="g-when">{s.when}</span><span>{s.what}</span></li>)}
          </ol>
        </div>
      );
    case 'dodont':
      return (
        <div className="g-dd">
          <div className="g-do"><div className="g-dd-h"><Icon name="Check" size={16} strokeWidth={3} /> Do</div><ul>{b.do.map((x) => <li key={x}><span><Fact text={x} /></span></li>)}</ul></div>
          <div className="g-dont"><div className="g-dd-h"><Icon name="X" size={16} strokeWidth={3} /> Don't</div><ul>{b.dont.map((x) => <li key={x}><span><Fact text={x} /></span></li>)}</ul></div>
        </div>
      );
    case 'flow': return <Flow b={b} />;
    case 'cards': return <Cards b={b} />;
    case 'sequence':
      return (
        <div>
          <Title>{b.title}</Title>
          <ol className="g-seq">{b.items.map((x, i) => <li key={x}><span className="g-seq-n">{i + 1}</span>{x}</li>)}</ol>
        </div>
      );
    case 'chips':
      return (
        <div>
          <Title>{b.title}</Title>
          <div className="g-chips">{b.items.map((x) => <span key={x} className={`g-chip ${t(b.tone)}`}>{x}</span>)}</div>
        </div>
      );
  }
}

/** Visual-first summary shown at the top of a flagship topic. */
export function GlanceView({ g }: { g: Glance }) {
  return (
    <section className="glance" aria-label="At a glance">
      <div className="g-tag"><Icon name="Sparkles" size={16} /><span>{g.tagline}</span></div>
      {g.blocks.map((b, i) => <Block key={i} b={b} />)}
      {g.from && <small className="g-from">Summarised from: {g.from}</small>}
    </section>
  );
}

/** Existing decision pathway drawn as a flowchart, built from the same data as the step-by-step page. */
export function PathTree({ p }: { p: Pathway }) {
  const byId = Object.fromEntries(p.nodes.map((n) => [n.id, n]));
  const seen = new Set<string>();
  const render = (id: string, depth: number): JSX.Element | null => {
    const n = byId[id];
    if (!n || depth > 8) return null;
    if (n.result) return <div className={`pt-result ${t(n.tone === 'warn' ? 'danger' : n.tone === 'op' ? 'op' : 'ok')}`}>{n.result}</div>;
    if (seen.has(id)) return null;
    seen.add(id);
    return (
      <div className="pt-node">
        <div className="pt-q">{n.q}</div>
        <ul className="pt-opts">
          {(n.options ?? []).map((o) => (
            <li key={o.label}><span className="pt-label">{o.label}</span>{render(o.to, depth + 1)}</li>
          ))}
        </ul>
      </div>
    );
  };
  return <div className="pt">{render(p.start, 0)}</div>;
}
