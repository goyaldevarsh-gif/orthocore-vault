import { useEffect, useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { toast } from '../components/ui';
import { TOPICS } from '../content';
import { displayName, saveProfile, useProfile } from '../lib/profile';
import { useXp } from '../lib/xp';
import { UpdateCheck } from '../components/UpdateCheck';
import { checkSummary, localChecks, refresh, setTopicStatus, signInEmail, signInGoogle, signOutTeam, teamStatus, useTeam } from '../lib/team';

function SignIn() {
  const team = useTeam();
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  if (!team.configured) return <p className="callout warn small"><Icon name="Info" /> <span>Sign-in is switched on in the online version of the app (GitHub Pages build). This copy runs on this device only.</span></p>;
  if (team.loading) return <p className="small muted">Checking sign-in…</p>;
  if (team.user) {
    return (
      <div className="row" style={{ justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
        <span className="small">Signed in as <b>{team.user.name ?? team.user.email}</b>{team.role ? ` · ${team.role}` : ''}</span>
        <button className="btn" onClick={() => signOutTeam()}><Icon name="LogOut" size={16} /> Sign out</button>
      </div>
    );
  }
  const link = async (e: FormEvent) => { e.preventDefault(); const err = await signInEmail(email.trim()); setMsg(err ?? `Link sent to ${email.trim()}. Open it on this phone.`); };
  return (
    <div className="stack" style={{ gap: 8 }}>
      <button className="btn primary" onClick={async () => { const err = await signInGoogle(); if (err) setMsg(err); }}><Icon name="LogIn" size={17} /> Continue with Google</button>
      <form className="row" style={{ gap: 8 }} onSubmit={link}>
        <input className="input grow" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email for a sign-in link" autoComplete="email" />
        <button className="btn" type="submit"><Icon name="Mail" size={16} /> Send</button>
      </form>
      {msg && <p className="small" role="status">{msg}</p>}
    </div>
  );
}

/** ☰ → My profile: who you are, how you are signed in, your progress, and the app version. */
export function ProfilePage() {
  const [p] = useProfile();
  const team = useTeam();
  const x = useXp();
  const [name, setName] = useState(p.name);
  const [inst, setInst] = useState(p.institution);
  const earned = x.medals.filter((m) => m.earned).length;
  const signedIn = !!team.user;
  return (
    <div className="stack">
      <h1>My profile</h1>
      <section className="card pad row" style={{ gap: 12 }}>
        <span className="avatar" aria-hidden>{(name.trim()[0] ?? 'D').toUpperCase()}</span>
        <span className="grow">
          <b>{displayName({ ...p, name }) || 'Doctor'}</b>
          <span className="small muted" style={{ display: 'block' }}>{inst.trim() || 'Hospital not set'}</span>
          <span className={`badge ${signedIn ? 'ok' : ''}`} style={{ marginTop: 4 }}>
            {signedIn ? `Signed in${team.role ? ` · ${team.role}` : ''}` : 'This device only'}
          </span>
        </span>
      </section>
      <section className="card pad stack">
        <h2>Details</h2>
        <label className="w-field">Your name<input value={name} onChange={(e) => setName(e.target.value)} maxLength={60} /></label>
        <label className="w-field">Hospital / institute<input value={inst} onChange={(e) => setInst(e.target.value)} maxLength={80} /></label>
        <button className="btn primary" onClick={() => { saveProfile({ name: name.trim(), institution: inst.trim() }); toast('Profile saved'); }}>Save</button>
      </section>
      <section className="card pad stack">
        <h2>Sign-in</h2>
        <p className="small muted" style={{ margin: 0 }}>
          {signedIn
            ? 'Your verification checks and Expert AI written answers are linked to this account.'
            : 'Optional. Signing in lets you verify topics with the team and get written Expert AI answers. Reading works without it.'}
        </p>
        <SignIn />
      </section>
      <section className="card pad stack">
        <h2>Your progress</h2>
        <div className="row" style={{ gap: 16, flexWrap: 'wrap' }}>
          <span className="small"><b>{x.xp}</b> XP</span>
          <span className="small"><b>{x.streak}</b> day streak</span>
          <span className="small"><b>{earned}</b>/{x.medals.length} medals</span>
        </div>
        <p className="tiny muted" style={{ margin: 0 }}>
          Progress, saved topics and recents are kept on this phone, whether or not you sign in. Signing in does not move them to another device yet.
        </p>
        <Link to="/progress" className="btn">See progress and medals</Link>
      </section>
      <UpdateCheck />
    </div>
  );
}

/** ☰ → Team verification: status of every topic, problems reported, and editor controls. */
export function TeamPage() {
  const team = useTeam();
  const [filter, setFilter] = useState<'all' | 'unverified' | 'problems'>('all');
  useEffect(() => { refresh(); }, []);
  const local = localChecks();
  const rows = TOPICS.map((t) => ({ t, st: teamStatus(team, t.id), sum: checkSummary(team, t.id), mine: local[t.id] }))
    .filter((r) => filter === 'all' || (filter === 'unverified' ? r.st?.status !== 'verified' : r.sum.problems.length > 0));
  const verified = TOPICS.filter((t) => teamStatus(team, t.id)?.status === 'verified').length;

  const undo = async (id: string) => {
    const err = await setTopicStatus(id, 'draft', 'Verification withdrawn');
    toast(err ?? 'Marked not verified');
  };
  const verify = async (id: string) => {
    const err = await setTopicStatus(id, 'verified', 'Verified from team page');
    toast(err ?? 'Marked verified');
  };

  return (
    <div className="stack">
      <h1 className="row"><Icon name="ShieldCheck" size={24} style={{ color: 'var(--teal)' }} /> Team verification</h1>
      <p className="muted" style={{ margin: 0 }}>Every topic starts as Not verified. Doctors check it against its cited sources; an editor&apos;s check marks it Verified for everyone.</p>
      <section className="card pad stack"><SignIn /></section>
      {team.error && <p className="callout warn small"><Icon name="Info" /> <span>{team.error}</span></p>}
      <div className="row" style={{ gap: 8, flexWrap: 'wrap' }}>
        <span className="badge ok">{verified}/{TOPICS.length} verified</span>
        {(['all', 'unverified', 'problems'] as const).map((f) => <button key={f} className={`chip${filter === f ? ' on' : ''}`} onClick={() => setFilter(f)}>{f === 'all' ? 'All' : f === 'unverified' ? 'Not verified' : 'Problems'}</button>)}
      </div>
      <div className="card list">
        {rows.map(({ t, st, sum, mine }) => (
          <div key={t.id} className="list-item" style={{ alignItems: 'flex-start' }}>
            <span className="grow">
              <Link to={`/topic/${t.id}#verify`} className="title">{t.title}</Link>
              <span className="tiny muted" style={{ display: 'block' }}>
                {st?.status === 'verified' ? `Verified${st.reviewerName ? ` by ${st.reviewerName}` : ''} · ${st.at.slice(0, 10)}` : 'Not verified'}
                {team.configured && ` · ${sum.matches} check${sum.matches === 1 ? '' : 's'}`}
                {mine && ` · you: ${mine.verdict === 'matches' ? 'matches' : 'problem'}${team.user ? '' : ' (on this phone)'}`}
              </span>
              {sum.problems.map((p) => <span key={p.uid} className="tiny" style={{ display: 'block', color: 'var(--red)' }}>⚑ {p.name ?? 'A doctor'}: {p.note}</span>)}
            </span>
            {team.isEditor && (st?.status === 'verified'
              ? <button className="btn" onClick={() => undo(t.id)}>Undo</button>
              : <button className="btn primary" onClick={() => verify(t.id)}>Verify</button>)}
          </div>
        ))}
        {!rows.length && <p className="pad small muted">Nothing here.</p>}
      </div>
    </div>
  );
}
