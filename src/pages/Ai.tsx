import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { Highlight } from '../components/ui';
import { findPassages, type Passage } from '../lib/search';
import { REF_MAP } from '../content';

const EXAMPLES = ['When should antibiotics be given in an open fracture?', 'Where do I place a pelvic binder?', 'What is the delta pressure threshold for compartment syndrome?'];

interface Turn { q: string; passages: Passage[] }

/**
 * Expert AI — preview. Generated AI answers need a server (planned). Until then this screen
 * does not invent anything: it returns the exact cited passages from OrthoCore topics that
 * best match the question, each linked to its section and source.
 */
export function AiPage() {
  const [q, setQ] = useState('');
  const [turns, setTurns] = useState<Turn[]>([]);
  const ask = (e?: FormEvent, text = q) => {
    e?.preventDefault();
    const question = text.trim();
    if (!question) return;
    setTurns((t) => [{ q: question, passages: findPassages(question) }, ...t]);
    setQ('');
  };
  return (
    <div className="stack">
      <h1 className="row"><Icon name="Sparkles" size={24} style={{ color: 'var(--teal)' }} /> Expert AI</h1>
      <div className="callout warn small">
        <Icon name="AlertTriangle" />
        <div><b>Preview.</b> Written AI answers are coming later (they need a server). For now Expert AI finds the exact passages in OrthoCore&apos;s cited topics that answer your question — nothing is generated or invented. Content is draft, awaiting consultant review.</div>
      </div>
      <form className="search" onSubmit={ask}>
        <Icon name="Sparkles" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Ask a clinical question…" aria-label="Ask a clinical question" enterKeyHint="send" />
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
          {t.passages.length === 0 ? (
            <p className="muted small" style={{ margin: 0 }}>OrthoCore does not cover this yet. Try other words, or <Link to={`/search?q=${encodeURIComponent(t.q)}`}>search the library</Link>.</p>
          ) : t.passages.map((p, j) => (
            <Link key={j} to={`/topic/${p.topic.id}?s=${p.anchor}`} className="passage">
              <span className="tiny muted" style={{ fontWeight: 700 }}>{p.topic.title} › {p.section}</span>
              <span style={{ display: 'block', color: 'var(--text)' }}><Highlight text={p.text} q={t.q.replace(/\b(what|when|where|how|why|should|the|is|are|in|an|a|of|for|do|i)\b/gi, '')} /></span>
              <span className="tiny muted">Source: {p.refs.slice(0, 2).map((r) => REF_MAP[r]?.citation.split('.')[0]).filter(Boolean).join('; ')}</span>
            </Link>
          ))}
        </section>
      ))}
    </div>
  );
}
