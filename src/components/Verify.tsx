import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from './Icon';
import { toast } from './ui';
import type { Topic } from '../content/types';
import { checkSummary, localChecks, submitCheck, teamStatus, useTeam } from '../lib/team';
import { useStored } from '../lib/storage';
import type { LocalCheck } from '../lib/team';

/** Effective status: a team editor's latest decision overrides the built-in draft flag. */
export function useTopicStatus(topic: Topic) {
  const team = useTeam();
  const r = teamStatus(team, topic.id);
  if (r?.status === 'verified') return { verified: true, by: r.reviewerName, on: r.at.slice(0, 10) };
  if (topic.review?.status === 'consultant-reviewed') return { verified: true, by: topic.review.reviewer ?? null, on: topic.review.reviewedOn ?? '' };
  return { verified: false, by: null, on: '' };
}

export function StatusBadge({ topic }: { topic: Topic }) {
  const s = useTopicStatus(topic);
  return s.verified
    ? <span className="badge ok"><Icon name="ShieldCheck" size={13} /> Verified{s.by ? ` · ${s.by}` : ''}{s.on ? ` · ${s.on}` : ''}</span>
    : <a href="#verify" className="badge draft" title="Written from cited sources; not yet verified by a doctor" onClick={(e) => { e.preventDefault(); document.getElementById('verify')?.scrollIntoView({ behavior: 'smooth', block: 'center' }); }}>
        <Icon name="AlertTriangle" size={13} /> Not verified · help verify
      </a>;
}

/**
 * "Verify this topic" (pattern from ObGynVault's ReaderCheckCard). A doctor compares the topic
 * with its cited sources and taps Matches source / Found a problem. Signed in: shared with the
 * team, and an editor's "Matches source" marks it Verified for everyone. Not signed in: kept on
 * this phone and can be sent to the team as a message.
 */
export function VerifyCard({ topic }: { topic: Topic }) {
  const team = useTeam();
  const st = useTopicStatus(topic);
  const s = checkSummary(team, topic.id);
  const [local] = useStored<Record<string, LocalCheck>>('verify.local', {});
  const mine = s.mine?.verdict ?? local[topic.id]?.verdict ?? null;
  const [mode, setMode] = useState<'idle' | 'problem'>('idle');
  const [note, setNote] = useState('');
  const [busy, setBusy] = useState(false);
  const signedIn = !!team.user;

  const send = async (verdict: 'matches' | 'problem') => {
    setBusy(true);
    const r = await submitCheck(topic.id, verdict, verdict === 'problem' ? note : '');
    setBusy(false);
    if (!r.ok) { toast(r.error); return; }
    setMode('idle'); setNote('');
    toast(r.verified ? 'Marked Verified for everyone.' : r.shared ? (verdict === 'matches' ? 'Thanks: your check is recorded for the team.' : 'Thanks: problem sent to the editors.') : 'Saved on this phone. Sign in to share it with the team.');
  };
  const shareText = () => {
    const c = localChecks()[topic.id];
    const text = `OrthoCore Vault check\nTopic: ${topic.title}\nVerdict: ${c?.verdict === 'problem' ? 'Found a problem' : 'Matches source'}${c?.note ? `\nNote: ${c.note}` : ''}\nLink: ${location.origin}${location.pathname}#/topic/${topic.id}`;
    if (navigator.share) navigator.share({ text }).catch(() => undefined);
    else window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  };

  return (
    <section className="card pad verify no-print" id="verify">
      <div className="row" style={{ alignItems: 'flex-start', gap: 12 }}>
        <span className="verify-ico"><Icon name={st.verified ? 'ShieldCheck' : 'Users'} size={20} /></span>
        <div className="grow small">
          <b className="verify-title">{st.verified ? 'Verified topic' : 'Verify this topic'}</b>
          <span className="muted" style={{ display: 'block' }}>
            {st.verified ? `Verified${st.by ? ` by ${st.by}` : ''}${st.on ? ` on ${st.on}` : ''}. Still found something? Report it.` : 'Not checked by a doctor yet. Compared it with the cited sources? Tap one.'}
          </span>
          {(team.configured && (s.matches > 0 || s.problems.length > 0)) && (
            <span className="tiny" style={{ display: 'block', fontWeight: 700, marginTop: 4 }}>
              Checked by {s.matches} doctor{s.matches === 1 ? '' : 's'}
              {s.problems.length > 0 && <span style={{ color: 'var(--red)' }}> · {s.problems.length} problem{s.problems.length === 1 ? '' : 's'} reported</span>}
            </span>
          )}
        </div>
      </div>

      {mode === 'problem' ? (
        <div className="stack" style={{ marginTop: 10, gap: 8 }}>
          <textarea className="note" style={{ minHeight: 90 }} value={note} onChange={(e) => setNote(e.target.value)} maxLength={600} autoFocus
            placeholder="What is wrong, and where in the source? e.g. Gustilo IIIA definition in section 2 differs from Gustilo 1984" />
          <div className="row" style={{ gap: 8 }}>
            <button className="btn danger grow" disabled={busy || !note.trim()} onClick={() => send('problem')}><Icon name="Send" size={16} /> Send problem</button>
            <button className="btn" onClick={() => setMode('idle')}>Cancel</button>
          </div>
        </div>
      ) : (
        <div className="verify-btns">
          <button className={`btn ${mine === 'matches' ? 'primary' : 'ok-soft'}`} disabled={busy} onClick={() => send('matches')} aria-pressed={mine === 'matches'}>
            <Icon name="CheckCircle2" size={17} /> {mine === 'matches' ? 'You checked it' : 'Matches source'}
          </button>
          <button className={`btn ${mine === 'problem' ? 'danger' : 'danger-soft'}`} onClick={() => setMode('problem')} aria-pressed={mine === 'problem'}>
            <Icon name="Flag" size={17} /> {mine === 'problem' ? 'You reported' : 'Found a problem'}
          </button>
        </div>
      )}

      <p className="tiny muted" style={{ margin: '8px 0 0' }}>
        {signedIn
          ? (team.isEditor ? 'You are an editor: “Matches source” marks this topic Verified for everyone (undo from ☰ → Team verification).' : 'Your check is shared with the team. Editors make the final verification.')
          : <>Not signed in: checks stay on this phone. <Link to="/profile">Sign in</Link> to share with your team{local[topic.id] ? <> or <button className="linklike" onClick={shareText}>send this check on WhatsApp</button></> : null}.</>}
      </p>
    </section>
  );
}
