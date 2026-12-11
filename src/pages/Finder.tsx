import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { BlockView, RefLink } from '../components/Blocks';
import { PageHead, RowLink, SectionTitle } from '../components/ui';
import { TOPIC_MAP } from '../content';
import { DEVICE_MAP, INJURY_MAP, REGIONS, SAFETY_NET, injuriesFor, type Age, type Region } from '../content/immobilisation';
import { NotFound } from './Misc';

/**
 * ☰ → Essentials / Tools → "Which splint, cast or brace?".
 * Pick child or adult, the region, then the injury; the result gives the device,
 * position, duration, what to watch and a step-by-step application for each device.
 */
export function FinderPage() {
  const [p, setP] = useSearchParams();
  const age = (p.get('age') as Age | null) ?? undefined;
  const region = (p.get('r') as Region | null) ?? undefined;
  const regions = age ? REGIONS[age] : [];
  const picked = regions.find((r) => r.id === region);
  const set = (next: Record<string, string>) => setP(next, { replace: false });

  return (
    <div className="page stack">
      <PageHead eyebrow="Casts & Splints" title="Which splint, cast or brace?" sub="Pick the patient, the region and the injury. You get the support to use and how to apply it, step by step." />
      <div className="fd-crumb">
        <button className={`chip${age ? ' on' : ''}`} onClick={() => setP({})}>{age ? (age === 'adult' ? 'Adult' : 'Child') : '1 · Patient'}</button>
        {age && <button className={`chip${picked ? ' on' : ''}`} onClick={() => set({ age })}>{picked ? picked.title : '2 · Region'}</button>}
        {picked && <span className="chip">3 · Injury</span>}
      </div>

      {!age && (
        <div className="fd-grid">
          <button className="fd-card" onClick={() => set({ age: 'adult' })}><Icon name="User" size={22} /><b>Adult</b><small>Closed injuries, fracture clinic and Emergency Department</small></button>
          <button className="fd-card" onClick={() => set({ age: 'child' })}><Icon name="Baby" size={22} /><b>Child</b><small>Growing bones: elbow, forearm and wrist so far</small></button>
        </div>
      )}

      {age && !picked && (
        <div className="fd-grid">
          {regions.map((r) => (
            <button key={r.id} className="fd-card" onClick={() => set({ age, r: r.id })}><Icon name={r.icon} size={22} /><b>{r.title}</b><small>{r.sub}</small></button>
          ))}
        </div>
      )}

      {age && picked && (() => {
        const list = injuriesFor(age, picked.id);
        const areas = [...new Set(list.map((i) => i.area))];
        return areas.map((a) => (
          <div key={a}>
            <SectionTitle>{a}</SectionTitle>
            <div className="list-card">
              {list.filter((i) => i.area === a).map((i) => <RowLink key={i.id} to={`/finder/${i.id}`} title={i.name} sub={i.sub} badge={i.use.length ? undefined : 'No cast'} />)}
            </div>
          </div>
        ));
      })()}

      <p className="small muted">More injuries are added in steps. Every entry cites its source and is marked for consultant review. This is a learning aid, not a substitute for local protocol.</p>
      <Link className="btn ghost" to="/topic/casts-and-slabs">Open the Casts &amp; Splints guide</Link>
    </div>
  );
}

export function FinderResultPage() {
  const { id = '' } = useParams();
  const nav = useNavigate();
  const inj = INJURY_MAP[id];
  if (!inj) return <NotFound />;
  const topic = inj.topic ? TOPIC_MAP[inj.topic] : undefined;
  const devices = inj.use.map((d) => DEVICE_MAP[d]);
  const alts = (inj.alt ?? []).map((a) => ({ ...a, d: DEVICE_MAP[a.device] }));
  const shown = [...devices, ...alts.map((a) => a.d)];
  return (
    <div className="page stack">
      <PageHead eyebrow={`${inj.age === 'adult' ? 'Adult' : 'Child'} · ${inj.area}`} title={inj.name} sub={inj.sub} />
      <button className="btn ghost" style={{ alignSelf: 'flex-start' }} onClick={() => nav(`/finder?age=${inj.age}&r=${inj.region}`)}>
        <Icon name="ChevronLeft" size={16} /> Other injuries
      </button>

      <section className="card pad stack fd-answer" aria-label="Recommended support">
        <p className="drawer-label">Use</p>
        {devices.length ? (
          <div className="stack" style={{ gap: 6 }}>
            {devices.map((d) => <a key={d.id} href={`#dev-${d.id}`} className="fd-pick"><b>{d.name}</b><small>{d.what}</small></a>)}
          </div>
        ) : <p style={{ margin: 0 }}><b>No rigid cast or slab needed.</b></p>}
        {alts.length > 0 && (
          <>
            <p className="drawer-label">Or</p>
            {alts.map((a) => <a key={a.device} href={`#dev-${a.device}`} className="fd-pick alt"><b>{a.d.name}</b><small>{a.when}</small></a>)}
          </>
        )}
        <dl className="fd-facts">
          <dt>Position</dt><dd>{inj.position}</dd>
          <dt>How long</dt><dd>{inj.duration}</dd>
        </dl>
      </section>

      <div className="callout warn"><Icon name="TriangleAlert" size={18} /><div><b>Watch for</b><ul className="blist">{inj.watch.map((w) => <li key={w}>{w}</li>)}</ul></div></div>

      <section className="card pad stack">
        <p className="drawer-label">Review and follow-up</p>
        <ul className="blist" style={{ margin: 0 }}>{inj.review.map((r) => <li key={r}>{r}</li>)}</ul>
      </section>

      {shown.length > 0 && <SectionTitle>How to apply</SectionTitle>}
      {shown.filter((d, i) => shown.indexOf(d) === i).map((d) => (
        <section key={d.id} id={`dev-${d.id}`} className="card pad stack fd-device">
          <h2 className="h2" style={{ margin: 0 }}>{d.name}</h2>
          {d.materials && <p className="small"><b>You need:</b> {d.materials.join(' · ')}</p>}
          {d.how.map((b, i) => <BlockView key={i} b={b} />)}
          <p className="small muted" style={{ margin: 0 }}>Source: {d.refs.map((r) => <RefLink key={r} id={r} />)}</p>
        </section>
      ))}

      <SectionTitle>Safety net for every slab or cast</SectionTitle>
      <section className="card pad stack">{SAFETY_NET.map((b, i) => <BlockView key={i} b={b} />)}</section>

      {inj.flags && inj.flags.length > 0 && (
        <div className="callout evidence"><Icon name="CircleCheck" size={18} /><div><b>Check with your consultant</b><ul className="blist">{inj.flags.map((f) => <li key={f}>{f}</li>)}</ul></div></div>
      )}

      {topic && <RowLink to={`/topic/${topic.id}`} icon="BookOpen" title={`Full topic: ${topic.title}`} sub={topic.summary} />}
      <RowLink to="/topic/casts-and-slabs" icon="Layers" title="Casts & Splints guide" sub="Principles, slab dimensions, tight casts and removal" />
      <p className="small muted">Sources: {inj.refs.map((r) => <RefLink key={r} id={r} />)}. Draft: awaiting consultant review.</p>
    </div>
  );
}
