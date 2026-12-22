import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { CopyrightFooter } from '../components/ui';
import { saveProfile, useProfile } from '../lib/profile';
import { isBackendConfigured } from '../lib/backend';
import { signInEmail, signInGoogle, startTeam, useTeam } from '../lib/team';

const GET = [
  { icon: 'Bone', text: 'Hip and knee: joint diseases and replacement' },
  { icon: 'ClipboardCheck', text: 'Guidelines with sources' },
  { icon: 'Calculator', text: 'Calculators, scores & classifications' },
  { icon: 'ScanLine', text: 'X-ray, CT & MRI reading' }
] as const;

function GoogleG() {
  return (
    <svg width="22" height="22" viewBox="0 0 48 48" aria-hidden="true">
      <path fill="#EA4335" d="M24 9.5c3.5 0 6.6 1.2 9.1 3.6l6.8-6.8C35.8 2.4 30.3 0 24 0 14.6 0 6.5 5.4 2.6 13.2l7.9 6.1C12.4 13.6 17.7 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.5 24.5c0-1.6-.1-3.1-.4-4.5H24v9h12.7c-.6 3-2.3 5.5-4.8 7.2l7.6 5.9c4.4-4.1 7-10.1 7-17.6z" />
      <path fill="#FBBC05" d="M10.5 28.7a14.5 14.5 0 010-9.4l-7.9-6.1a24 24 0 000 21.6l7.9-6.1z" />
      <path fill="#34A853" d="M24 48c6.5 0 11.9-2.1 15.9-5.8l-7.6-5.9c-2.1 1.4-4.9 2.3-8.3 2.3-6.3 0-11.6-4.1-13.5-9.8l-7.9 6.1C6.5 42.6 14.6 48 24 48z" />
    </svg>
  );
}

/**
 * First run, from the owner's onboarding designs: 1 Welcome → 2 What you get → 3 Save topics and sign in.
 * "Continue without signing in" then asks for a name once. Editable later from ☰ → My profile.
 */
export function WelcomePage() {
  const nav = useNavigate();
  const [profile] = useProfile();
  const [step, setStep] = useState(0);
  const team = useTeam();
  const [name, setName] = useState(profile.name);
  const [inst, setInst] = useState(profile.institution);
  const [email, setEmail] = useState('');
  const [showEmail, setShowEmail] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => { startTeam(); }, []);
  // Signed in (Google popup or email link) → finish.
  useEffect(() => {
    if (step === 2 && team.user) {
      saveProfile({ access: 'signed-in', done: true, name: name.trim() || team.user.name || '' });
      nav('/', { replace: true });
    }
  }, [step, team.user, name, nav]);

  const finishOnDevice = (e: FormEvent) => {
    e.preventDefault();
    saveProfile({ access: 'device', done: true, name: name.trim(), institution: inst.trim() });
    nav('/', { replace: true });
  };
  const google = async () => { setBusy(true); setMsg(null); const err = await signInGoogle(); setBusy(false); if (err) setMsg(err); };
  const link = async (e: FormEvent) => {
    e.preventDefault(); setBusy(true); setMsg(null);
    const err = await signInEmail(email.trim()); setBusy(false);
    setMsg(err ?? `Sign-in link sent to ${email.trim()}. Open it on this phone to finish.`);
  };

  const dots = (n: number) => <div className="w-dots" aria-hidden>{[0, 1, 2].map((i) => <span key={i} className={i === n ? 'on' : ''} />)}</div>;
  const logo = <img className="w-logo" src="./brand/logo-lockup.webp" alt="OrthoCore Vault: Master the Fundamentals. Practice with Evidence." />;

  if (step === 0) {
    return (
      <div className="welcome light ob ob1">
        {logo}
        <div className="ob-hero">
          <img className="ob-knee" src="./brand/onboard-knee.webp" alt="" aria-hidden="true" />
          <div className="ob-copy">
            <h1 className="ob-h1">Your orthopaedic knowledge vault</h1>
            <span className="ob-rule" />
            <p className="ob-sub">Guideline-based. Verified. To the point.</p>
          </div>
        </div>
        {dots(0)}
        <button className="w-cta ob-cta" onClick={() => setStep(1)}>Get started <Icon name="ArrowRight" size={20} /></button>
        <button className="w-link ob-link" onClick={() => setStep(2)}>I already have an account</button>
        <CopyrightFooter className="in-welcome" />
      </div>
    );
  }

  if (step === 1) {
    return (
      <div className="welcome light ob">
        {logo}
        <h2 className="ob-h2">What you get</h2>
        <span className="ob-rule left" />
        <ul className="ob-list">
          {GET.map((g) => (
            <li key={g.text}><span className="ob-ico"><Icon name={g.icon} size={26} strokeWidth={1.6} /></span><b>{g.text}</b></li>
          ))}
        </ul>
        {dots(1)}
        <button className="w-cta ob-cta" onClick={() => setStep(2)}>Next <Icon name="ArrowRight" size={20} /></button>
        <CopyrightFooter className="in-welcome" />
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className="welcome light ob">
        {logo}
        <img className="ob-sync" src="./brand/onboard-sync.webp" alt="" aria-hidden="true" />
        <h2 className="ob-h2 center">Save topics and pick up where you left off</h2>
        <span className="ob-rule" />
        <div className="ob-actions">
          <button className="ob-google" onClick={google} disabled={busy || !isBackendConfigured}><GoogleG /> Continue with Google</button>
          {!isBackendConfigured && <p className="ob-note">Google sign-in is switched on in the online version of the app. On this build, continue without signing in.</p>}
          {isBackendConfigured && !showEmail && <button className="w-link ob-mini" onClick={() => setShowEmail(true)}>Use an email link instead</button>}
          {isBackendConfigured && showEmail && (
            <form className="w-email" onSubmit={link}>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email for a sign-in link" autoComplete="email" />
              <button className="w-btn" type="submit" disabled={busy || !email.includes('@')}><Icon name="Mail" size={18} /> Send</button>
            </form>
          )}
          {msg && <p className="ob-note" role="status">{msg}</p>}
          <button className="w-link ob-plain" onClick={() => setStep(3)}>Continue without signing in</button>
        </div>
        <p className="ob-disc"><Icon name="Info" size={18} /> <span>Educational reference. Not a substitute for clinical judgement.</span></p>
        {dots(2)}
        <CopyrightFooter className="in-welcome" />
      </div>
    );
  }

  return (
    <form className="welcome light form" onSubmit={finishOnDevice}>
      <h2 className="w-h2">Tell us about you</h2>
      <p className="w-p">So OrthoCore can greet you by name. Stored on this phone only.</p>
      <label className="w-field">Your name
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Asha Verma" autoComplete="name" maxLength={60} />
      </label>
      <label className="w-field">Hospital / institute <span className="muted">(optional)</span>
        <input value={inst} onChange={(e) => setInst(e.target.value)} placeholder="e.g. AIIMS Jodhpur" autoComplete="organization" maxLength={80} />
      </label>
      <button className="w-cta" type="submit">Continue <Icon name="ArrowRight" size={20} /></button>
      <button type="button" className="w-link" onClick={() => setStep(2)}>Back</button>
    </form>
  );
}
