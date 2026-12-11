import { Link, useParams } from 'react-router-dom';
import { EXAMS, EXAM_MAP } from '../content/exams';
import type { ExamTest } from '../content/exams';
import { REF_MAP, TOPIC_MAP } from '../content';
import { BlockView, RefLink } from '../components/Blocks';
import { Icon } from '../components/Icon';
import { PageHead } from '../components/ui';
import { ReadBar } from '../components/ReadBar';
import { setMode, useStore } from '../lib/store';
import { NotFound } from './Misc';

const GROUPS: ExamTest['group'][] = ['Look', 'Feel', 'Move', 'Special tests', 'Nerves and power', 'Child'];
const GROUP_HELP: Record<ExamTest['group'], string> = {
  Look: 'Watch first. Walking and standing tell you a lot before you touch the patient.',
  Feel: 'Find the tender spot and compare with the other side.',
  Move: 'Range of movement. Always compare with the normal side.',
  'Special tests': 'Specific tests. One test rarely settles the diagnosis, so use them together.',
  'Nerves and power': 'Strength, feeling and reflexes.',
  Child: 'Tests used in babies and children.'
};

export function ExamHubPage() {
  return (
    <div className="page stack">
      <PageHead back eyebrow="Examination" title="How to examine" sub="OPD examination guides. Each test shows how to do it, the abnormal finding, what it means and what to do next." />
      <div className="list-card">
        {EXAMS.map((e) => (
          <Link key={e.id} to={`/exam/${e.id}`} className="rowlink">
            <span className="rowlink-icon"><Icon name="Stethoscope" size={20} /></span>
            <span className="rowlink-body"><b>{e.title}</b><small>{e.summary} · {e.tests.length} tests</small></span>
            <Icon name="ChevronRight" size={18} className="chev" />
          </Link>
        ))}
      </div>
      <p className="small muted">Drawings and photographs are credited to the book they come from. Figures we could not source are marked "Figure needed". Each guide lists what to check on the Review checklist.</p>
    </div>
  );
}

function Detail({ t, open }: { t: ExamTest; open: boolean }) {
  const body = (
    <div className="stack exam-body">
      <p className="exam-pos"><b>Position.</b> {t.position}</p>
      {t.figures?.map((f) => <BlockView key={f.src} b={{ t: 'figure', src: f.src, caption: f.caption, credit: f.credit }} />)}
      {t.figneed?.map((f) => <BlockView key={f.what} b={{ t: 'figneed', what: f.what, suggest: f.suggest }} />)}
      <h4 className="exam-h">How to do it</h4>
      <BlockView b={{ t: 'steps', items: t.steps.map((s) => ({ title: s })) }} />
      <div className="exam-two">
        <div className="exam-box pos"><h4 className="exam-h">Abnormal (positive) finding</h4><p>{t.positive}</p></div>
        {t.normal && <div className="exam-box ok"><h4 className="exam-h">Normal</h4><p>{t.normal}</p></div>}
      </div>
      <h4 className="exam-h">What it means</h4>
      <ul className="blist">{t.means.map((m) => <li key={m}>{m}</li>)}</ul>
      <h4 className="exam-h">What to do next</h4>
      <ul className="blist">{t.next.map((m) => <li key={m}>{m}</li>)}</ul>
      {t.pitfalls.map((p) => <BlockView key={p} b={{ t: 'warn', text: p }} />)}
      {t.accuracy && <div className="callout evidence"><Icon name="Gauge" size={18} /><p><b>How reliable?</b> {t.accuracy.text} <RefLink id={t.accuracy.ref} /></p></div>}
      <p className="small muted">Source: <RefLink id={t.ref} /></p>
    </div>
  );
  if (open) return body;
  return <details className="exam-more"><summary>How to do it</summary>{body}</details>;
}

function TestCard({ t, n, detailed }: { t: ExamTest; n: number; detailed: boolean }) {
  return (
    <article className="exam-card" id={`t-${t.id}`}>
      <h3><span className="toc-num">{String(n).padStart(2, '0')}</span>{t.name}</h3>
      {t.alias && t.alias.length > 0 && <p className="small muted exam-alias">Also called: {t.alias.join(', ')}</p>}
      <dl className="exam-quick">
        <div><dt>Abnormal if</dt><dd>{t.quick.finding}</dd></div>
        <div><dt>It means</dt><dd>{t.quick.meaning}</dd></div>
        <div><dt>Next</dt><dd>{t.quick.next}</dd></div>
      </dl>
      <Detail t={t} open={detailed} />
    </article>
  );
}

export function ExamGuidePage() {
  const { id = '' } = useParams();
  const g = EXAM_MAP[id];
  const mode = useStore((s) => s.mode);
  if (!g) return <NotFound />;
  const detailed = mode === 'detailed';
  const topic = TOPIC_MAP[g.topic];
  let n = 0;
  const refIds = [...new Set(g.refs)];

  return (
    <div className="page stack exam">
      <PageHead back eyebrow="Examination guide" title={g.title} sub={g.summary} />
      <div className="badges">
        <span className="pill teal">Draft for consultant review</span>
        <span className="pill">Updated {g.updated}</span>
        {topic && <Link className="pill" to={`/topic/${g.topic}`}>Topic: {topic.title}</Link>}
      </div>

      <div className="mode">
        <div className="mode-label">Choose your reading mode</div>
        <div className="segmented" role="tablist">
          <button role="tab" aria-selected={!detailed} className={!detailed ? 'on' : ''} onClick={() => setMode('quick')}>
            <Icon name="Zap" size={16} /><span><b>Quick</b><small>Test, finding, meaning, next step</small></span>
          </button>
          <button role="tab" aria-selected={detailed} className={detailed ? 'on' : ''} onClick={() => setMode('detailed')}>
            <Icon name="BookOpen" size={16} /><span><b>Detailed</b><small>Full steps and figures</small></span>
          </button>
        </div>
      </div>

      <ReadBar title={g.title} />

      <section className="tsection">
        <h2><span className="toc-num">01</span>Order of the examination</h2>
        <BlockView b={{ t: 'steps', items: g.order.map((s) => ({ title: s })) }} />
        <div className="callout red"><Icon name="TriangleAlert" size={18} /><div><h4>Do not miss</h4><ul className="blist">{g.flags.map((f) => <li key={f}>{f}</li>)}</ul></div></div>
        {g.recs?.map((r) => <BlockView key={r.text} b={{ t: 'rec', org: r.org, strength: r.strength as never, text: r.text, ref: r.ref }} />)}
      </section>

      <section className="tsection">
        <h2><span className="toc-num">02</span>Tests</h2>
        {GROUPS.map((grp) => {
          const list = g.tests.filter((t) => t.group === grp);
          if (!list.length) return null;
          return (
            <div key={grp} className="stack">
              <h3 className="exam-group">{grp}</h3>
              <p className="small muted" style={{ margin: 0 }}>{GROUP_HELP[grp]}</p>
              {list.map((t) => <TestCard key={t.id} t={t} n={++n} detailed={detailed} />)}
            </div>
          );
        })}
      </section>

      <section className="tsection">
        <h2><span className="toc-num">03</span>Putting it together</h2>
        <BlockView b={{ t: 'table', head: ['You find', 'Think of', 'Next step'], rows: g.together.map((r) => [r.finding, r.points, r.next]) }} />
      </section>

      <section className="tsection">
        <h2><span className="toc-num">04</span>Sources and gaps</h2>
        <ol className="refs">
          {refIds.map((rid) => {
            const r = REF_MAP[rid];
            return <li key={rid}><span className={`kind k-${r.kind}`}>{r.kind}</span><span>{r.citation}</span></li>;
          })}
        </ol>
        {g.gaps.length > 0 && <div className="callout warn"><Icon name="FileText" size={18} /><div><b>Not yet sourced</b><ul className="blist">{g.gaps.map((x) => <li key={x}>{x}</li>)}</ul></div></div>}
      </section>
      <p className="disclaimer">Educational reference for clinicians. Findings are summarised in our own words from the cited books. Examination skill is learned at the bedside under supervision. <Link to="/sources">Sources &amp; methodology</Link>.</p>
    </div>
  );
}
