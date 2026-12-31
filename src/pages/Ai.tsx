import { AI_DAILY_LIMIT, aiCountOne, aiLeftToday } from '../lib/aiQuota';
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Highlight } from '../components/ui';
import { REF_MAP } from '../content';
import { getBackend } from '../lib/backend';
import { checkCitations } from '../lib/aiCitations';
import { AI_SYSTEM, buildAiContext, contextSourceLabels, findPassages, type Passage } from '../lib/aiContext';
import { startTeam, useTeam } from '../lib/team';

const EXAMPLES = ['When should a distal radius fracture be fixed in a patient under 65?', 'Hamstring or patellar tendon graft for ACL reconstruction?', 'What are the MRI signs of an ACL tear?'];

interface Turn { q: string; passages: Passage[]; answer?: string; error?: string; loading?: boolean }

/** Minimal, safe rendering of the model's text: bullets, **bold**, [sources]. No HTML. */
function Answer({ text }: { text: string }) {
  const inline = (line: string): ReactNode[] => line.split(/(\*\*[^*]+\*\*|\[[^\]]+\])/g).map((part, i) => {
    if (/^\*\*[^*]+\*\*$/.test(part)) return <b key={i}>{part.slice(2, -2)}</b>;
    if (/^\[[^\]]+\]$/.test(part)) return <span key={i} className="cite">{part}</span>;
    return part;
  });
  const lines = text.split('\n').map((l) => l.trimEnd()).filter((l) => l.trim());
  const out: ReactNode[] = [];
  let list: ReactNode[] = [];
  const flush = () => { if (list.length) { out.push(<ul key={`u${out.length}`}>{list}</ul>); list = []; } };
  lines.forEach((l, i) => {
    const m = l.match(/^\s*(?:[-*•]|\d+[.)])\s+(.*)/);
    if (m) list.push(<li key={i}>{inline(m[1])}</li>);
    else { flush(); out.push(/^#+\s/.test(l) ? <h3 key={i}>{inline(l.replace(/^#+\s/, ''))}</h3> : <p key={i}>{inline(l)}</p>); }
  });
  flush();
  return <div className="ai-answer">{out}</div>;
}

/**
 * Expert AI — preview. Generated AI answers need a server (planned). Until then this screen
 * does not invent anything: it returns the exact cited passages from OrthoCore topics that
 * best match the question, each linked to its section and source.
 */
export function AiPage() {
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get('q') ?? '');
  const [turns, setTurns] = useState<Turn[]>([]);
  const team = useTeam();
  const [aiReady, setAiReady] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  useEffect(() => { startTeam(); input.current?.focus(); }, []);
  useEffect(() => { getBackend().then((b) => setAiReady(!!b?.aiReady)); }, []);
  const canWrite = team.configured && aiReady && !!team.user;
  const ask = async (e?: FormEvent, text = q) => {
    e?.preventDefault();
    const question = text.trim();
    if (!question) return;
    const passages = findPassages(question);
    setQ('');
    const capped = canWrite && aiLeftToday() === 0;
    if (!canWrite || capped) { setTurns((t) => [{ q: question, passages, error: capped ? `Daily limit of ${AI_DAILY_LIMIT} written answers reached. The cited passages below are still complete; written answers return tomorrow.` : undefined }, ...t]); return; }
    setTurns((t) => [{ q: question, passages, loading: true }, ...t]);
    const { context, topics } = buildAiContext(question);
    let answer: string | undefined; let error: string | undefined;
    if (!topics.length) answer = 'OrthoCore does not cover this yet.';
    else {
      const b = await getBackend();
      aiCountOne();
      const r = b ? await b.askAI(question, AI_SYSTEM(context)) : { error: 'unavailable' };
      if ('text' in r) {
        const c = checkCitations(r.text, contextSourceLabels(topics), context);
        if (!c.text || c.checked === c.removed) error = 'The written answer could not be matched to OrthoCore sources, so it is not shown. The cited passages below are exact text from the app.';
        else { answer = c.text; if (c.removed) answer += `\n\nNote: ${c.removed} statement${c.removed > 1 ? 's' : ''} without a matching OrthoCore source ${c.removed > 1 ? 'were' : 'was'} removed.`; }
      } else error = r.error;
    }
    setTurns((t) => t.map((x) => (x.q === question && x.loading ? { ...x, loading: false, answer, error } : x)));
  };
  return (
    <div className="stack">
      <h1 className="row"><Icon name="Sparkles" size={24} style={{ color: 'var(--teal)' }} /> Expert AI</h1>
      <p className="muted small" style={{ margin: 0 }}>Answers only from OrthoCore&apos;s cited topics, with the source after each point. Content is draft until verified by the team.</p>
      {!canWrite && (
        <div className="callout warn small">
          <Icon name="Info" />
          <div>{team.configured
            ? <>Written answers need sign-in. <Link to="/profile">Sign in</Link>. Until then Expert AI shows the exact matching passages from the app.</>
            : <>Written answers work in the online version (after sign-in). Here Expert AI shows the exact matching passages from the app; nothing is generated.</>}</div>
        </div>
      )}
      <form className="search" onSubmit={ask}>
        <Icon name="Sparkles" />
        <input ref={input} value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask a clinical question…" aria-label="Ask a clinical question" enterKeyHint="send" />
        <button className="btn primary" style={{ minHeight: 36 }} type="submit" disabled={!q.trim()}>Ask</button>
      </form>
      {!turns.length && (
        <div className="stack">
          <span className="small muted">Try:</span>
          {EXAMPLES.map((e) => <button key={e} className="chip" style={{ whiteSpace: 'normal', textAlign: 'left' }} onClick={() => ask(undefined, e)}>{e}</button>)}
        </div>
      )}
      {turns.map((t, i) => (
        <section key={turns.length - i} className="card pad stack">
          <div style={{ fontWeight: 800 }}>{t.q}</div>
          {t.loading && <p className="small muted" role="status" style={{ margin: 0 }}><Icon name="Sparkles" size={14} /> Reading OrthoCore topics…</p>}
          {t.answer && <Answer text={t.answer} />}
          {t.error && <p className="callout warn small" style={{ margin: 0 }}><Icon name="Info" /> <span>{t.error === 'offline' ? 'You are offline. Showing matching passages instead.' : t.error.startsWith('unavailable') ? 'Expert AI is busy or at today’s free limit. Showing matching passages instead.' : t.error}</span></p>}
          {(t.answer || t.error) && t.passages.length > 0 && <span className="tiny muted" style={{ fontWeight: 800, letterSpacing: '.05em' }}>READ IN THE APP</span>}
          {t.passages.length === 0 ? (
            <p className="muted small" style={{ margin: 0 }}>OrthoCore does not cover this yet. Try other words, or <Link to={`/search?q=${encodeURIComponent(t.q)}`}>search the library</Link>.</p>
          ) : t.passages.map((p, j) => (
            <Link key={j} to={`/topic/${p.topic.id}?s=${p.anchor}`} className="passage">
              <span className="tiny muted" style={{ fontWeight: 700 }}>{p.topic.title} › {p.section}</span>
              <span style={{ display: 'block', color: 'var(--text)' }}><Highlight text={p.text} q={t.q.replace(/\b(what|when|where|how|why|should|the|is|are|in|an|a|of|for|do|i)\b/gi, '')} /></span>
              <span className="tiny muted">Source: {p.refs.slice(0, 2).map((r) => REF_MAP[r]?.short).filter(Boolean).join('; ')}</span>
            </Link>
          ))}
        </section>
      ))}
    </div>
  );
}
