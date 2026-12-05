import { useEffect, useState, type FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { GRADES, saveProfile, useProfile, type Grade } from '../lib/profile';
import { isBackendConfigured } from '../lib/backend';
import { signInEmail, signInGoogle, startTeam, useTeam } from '../lib/team';
import { write } from '../lib/storage';

const SLIDES = [
  { icon: 'Siren', title: 'Manage emergencies with confidence', text: 'Stepwise, cited protocols for trauma, polytrauma and orthopaedic emergencies. Quick Mode for the bedside, Detailed Mode for the why.' },
  { icon: 'Stethoscope', title: 'Learn and perform the essentials', text: 'Casts, splints, traction, reductions and procedures, explained step by step with the principle behind each step.' },
  { icon: 'Route', title: 'From ward to OT, one companion', text: 'Casualty, ward, OPD and OT organised the way you work, with checklists, calculators and Expert AI that answers only from the app’s sources.' }
] as const;

/**
 * First run (from the owner's welcome designs): welcome → three intro slides → about you → sign in.
 * Asked once; editable later from ☰ → My profile.
 */
export function WelcomePage() {
  const nav = useNavigate();
  const [profile] = useProfile();
  const [step, setStep] = useState(0);
  const team = useTeam();
  const [name, setName] = useState(profile.name);
  const [grade, setGrade] = useState<Grade | null>(profile.grade);
  const [inst, setInst] = useState(profile.institution);
  const [email, setEmail] = useState('');
  const [msg, setMsg] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => { startTeam(); }, []);
  // Signed in (Google popup or email link) → finish.
  useEffect(() => {
    if (step === 5 && team.user) {
      saveProfile({ access: 'signed-in', done: true, name: name.trim() || team.user.name || '' });
      nav('/', { replace: true });
    }
  }, [step, team.user, name, nav]);

  const finishOnDevice = () => { saveProfile({ access: 'device', done: true }); nav('/', { replace: true }); };
  const saveAbout = (e: FormEvent) => {
    e.preventDefault();
    if (!grade) return;
    saveProfile({ name: name.trim(), grade, institution: inst.trim() });
    write('level', grade === 'JR1' ? 'JR1' : grade === 'JR2' ? 'JR2' : grade === 'JR3' ? 'JR3' : 'SR');
    setStep(5);
  };
  const google = async () => { setBusy(true); setMsg(null); const err = await signInGoogle(); setBusy(false); if (err) setMsg(err); };
  const link = async (e: FormEvent) => {
    e.preventDefault(); setBusy(true); setMsg(null);
    const err = await signInEmail(email.trim()); setBusy(false);
    setMsg(err ?? `Sign-in link sent to ${email.trim()}. Open it on this phone to finish.`);
  };

  if (step === 0) {
    return (
      <div className="welcome light">
        <img className="w-lockup" src="./icons/icon-192.png" alt="" width={84} height={84} />
        <h1 className="w-title">OrthoCore <span>Vault</span></h1>
        <p className="w-tag">The Orthopaedic Resident&apos;s Handbook</p>
        <img className="w-knee" src="./brand/welcome-knee.webp" alt="" />
        <p className="w-pillars">Learn <i>·</i> Manage <i>·</i> Operate <i>·</i> Master</p>
        <button className="w-cta" onClick={() => setStep(1)}>Get started <Icon name="ArrowRight" size={20} /></button>
        <p className="w-foot">A practical companion for <b>JR1 – SR in Orthopaedics</b></p>
      </div>
    );
  }

  if (step <= 3) {
    const s = SLIDES[step - 1];
    return (
      <div className="welcome light">
        <div className="w-top"><button className="w-skip" onClick={() => setStep(4)}>Skip <Icon name="ChevronRight" size={16} /></button></div>
        <div className="w-art"><Icon name={s.icon} size={64} /></div>
        <h2 className="w-h2">{s.title}</h2>
        <p className="w-p">{s.text}</p>
        <div className="w-dots" aria-hidden>{SLIDES.map((_, i) => <span key={i} className={i === step - 1 ? 'on' : ''} />)}</div>
        <button className="w-cta" onClick={() => setStep(step + 1)}>{step === 3 ? 'Get started' : 'Next'} <Icon name="ArrowRight" size={20} /></button>
      </div>
    );
  }

  if (step === 4) {
    return (
      <form className="welcome light form" onSubmit={saveAbout}>
        <h2 className="w-h2">Tell us about you</h2>
        <p className="w-p">So OrthoCore can greet you and suggest the right depth. Stored on this phone.</p>
        <label className="w-field">Your name
          <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Asha Verma" autoComplete="name" maxLength={60} />
        </label>
        <fieldset className="w-grades">
          <legend>Current role</legend>
          {GRADES.map((g) => (
            <button type="button" key={g.id} className={grade === g.id ? 'on' : ''} aria-pressed={grade === g.id} onClick={() => setGrade(g.id)}>
              <Icon name="GraduationCap" size={18} /> <span className="grow">{g.label}</span> {grade === g.id && <Icon name="CheckCircle2" size={18} />}
            </button>
          ))}
        </fieldset>
        <label className="w-field">Hospital / institute <span className="muted">(optional)</span>
          <input value={inst} onChange={(e) => setInst(e.target.value)} placeholder="e.g. AIIMS Jodhpur" autoComplete="organization" maxLength={80} />
        </label>
        <button className="w-cta" type="submit" disabled={!grade}>Continue <Icon name="ArrowRight" size={20} /></button>
      </form>
    );
  }

  return (
    <div className="welcome light form">
      <h2 className="w-h2">Sign in</h2>
      <p className="w-p">Signing in lets you verify topics with your team and use Expert AI written answers. Reading, search and calculators always work offline without signing in.</p>
      {isBackendConfigured ? (
        <>
          <button className="w-btn" onClick={google} disabled={busy}><Icon name="LogIn" size={18} /> Continue with Google</button>
          <form className="w-email" onSubmit={link}>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email for a sign-in link" autoComplete="email" />
            <button className="w-btn" type="submit" disabled={busy || !email.includes('@')}><Icon name="Mail" size={18} /> Send link</button>
          </form>
        </>
      ) : (
        <p className="callout warn small"><Icon name="Info" /> <span>Sign-in is switched on in the online version of the app. On this build you can continue on this device.</span></p>
      )}
      {msg && <p className="small" role="status">{msg}</p>}
      <button className="w-link" onClick={finishOnDevice}>Continue on this device only</button>
      <p className="w-foot">Educational reference for doctors. Not a substitute for consultant judgement or local protocols.</p>
    </div>
  );
}
