import { useEffect, useState, type ReactNode } from 'react';
import { usePrefs, type Prefs, DEFAULT_PREFS } from '../state/prefs';
import { toast } from '../components/ui';

function Choice<K extends keyof Prefs>({ label, k, options, hint }: { label: string; k: K; options: { v: Prefs[K]; l: string }[]; hint?: ReactNode }) {
  const [p, set] = usePrefs();
  return (
    <div className="field" style={{ padding: '12px 0', borderTop: '1px solid var(--line)' }}>
      <b>{label}</b>
      <div className="seg" role="radiogroup" aria-label={label} style={{ alignSelf: 'flex-start', flexWrap: 'wrap' }}>
        {options.map((o) => (
          <button key={String(o.v)} role="radio" aria-checked={p[k] === o.v} className={p[k] === o.v ? 'on' : ''} onClick={() => set({ [k]: o.v } as Partial<Prefs>)}>{o.l}</button>
        ))}
      </div>
      {hint && <span className="small muted">{hint}</span>}
    </div>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <details className="card pad" open>
      <summary style={{ cursor: 'pointer', fontWeight: 800, fontSize: '1.05em' }}>{title}</summary>
      <div style={{ marginTop: 6 }}>{children}</div>
    </details>
  );
}

function StorageInfo() {
  const [usage, setUsage] = useState<string>('');
  const [online, setOnline] = useState(navigator.onLine);
  const [cached, setCached] = useState<boolean | null>(null);
  useEffect(() => {
    navigator.storage?.estimate?.().then((e) => {
      if (e.usage != null) setUsage(`${(e.usage / 1048576).toFixed(1)} MB`);
    }).catch(() => undefined);
    navigator.serviceWorker?.getRegistration().then((r) => setCached(!!r?.active)).catch(() => setCached(false));
    const up = () => setOnline(true); const down = () => setOnline(false);
    window.addEventListener('online', up); window.addEventListener('offline', down);
    return () => { window.removeEventListener('online', up); window.removeEventListener('offline', down); };
  }, []);
  const clear = async () => {
    if (!window.confirm('Clear downloaded app files? Your bookmarks, notes and settings stay. The app will need internet once to download again.')) return;
    try {
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
      const r = await navigator.serviceWorker?.getRegistration();
      await r?.unregister();
    } catch { /* ignore */ }
    toast('Cached files cleared. Reloading.');
    setTimeout(() => window.location.reload(), 600);
  };
  return (
    <div className="stack" style={{ padding: '12px 0 0', borderTop: '1px solid var(--line)' }}>
      <p className="small" style={{ margin: 0 }}>Connection: <b>{online ? 'online' : 'offline'}</b> · Offline copy: <b>{cached === null ? 'checking' : cached ? 'ready on this device' : 'not ready yet'}</b>{usage && <> · Storage used: <b>{usage}</b></>}</p>
      <button className="btn" onClick={clear}>Clear downloaded app files</button>
    </div>
  );
}

export function SettingsPage() {
  const [, set] = usePrefs();
  const erase = () => {
    if (!window.confirm('Erase bookmarks, notes, history and settings stored on this device? This cannot be undone.')) return;
    Object.keys(localStorage).filter((k) => k.startsWith('ocv.')).forEach((k) => localStorage.removeItem(k));
    toast('Data erased. Reloading.');
    setTimeout(() => window.location.reload(), 600);
  };
  return (
    <div className="stack">
      <h1>Settings</h1>
      <Group title="Reading & display">
        <Choice label="Font size" k="fontSize" options={[{ v: 'sm', l: 'Small' }, { v: 'md', l: 'Medium' }, { v: 'lg', l: 'Large' }, { v: 'xl', l: 'Extra large' }]} hint="Tables, diagrams and flowcharts scale with the text." />
        <Choice label="Heading size" k="headingSize" options={[{ v: 'sm', l: 'Smaller' }, { v: 'md', l: 'Standard' }, { v: 'lg', l: 'Larger' }]} />
        <Choice label="Line spacing" k="lineSpacing" options={[{ v: 'tight', l: 'Tight' }, { v: 'normal', l: 'Normal' }, { v: 'relaxed', l: 'Relaxed' }]} />
        <Choice label="Layout density" k="density" options={[{ v: 'comfortable', l: 'Comfortable' }, { v: 'compact', l: 'Compact' }]} />
      </Group>
      <Group title="Appearance">
        <Choice label="Theme" k="theme" options={[{ v: 'light', l: 'Light' }, { v: 'dark', l: 'Dark' }, { v: 'system', l: 'System' }]} />
      </Group>
      <Group title="Learning">
        <Choice label="Default reading mode" k="mode" options={[{ v: 'quick', l: '⚡ Quick' }, { v: 'detailed', l: '📖 Detailed' }]} hint="Quick shows the practical parts. Detailed shows everything. You can switch inside any topic." />
      </Group>
      <Group title="Content">
        <Choice label="Images" k="images" options={[{ v: 'show', l: 'Show' }, { v: 'tap', l: 'Tap to load' }]} hint="“Tap to load” saves data on slow hospital networks." />
        <Choice label="Source lines under sections" k="refs" options={[{ v: 'show', l: 'Show' }, { v: 'hide', l: 'Hide' }]} hint="Full references stay in Sources & image register." />
      </Group>
      <Group title="Accessibility">
        <Choice label="Contrast" k="contrast" options={[{ v: 'normal', l: 'Standard' }, { v: 'high', l: 'High' }]} />
      </Group>
      <Group title="Offline & storage">
        <StorageInfo />
      </Group>
      <Group title="Privacy & data">
        <p className="small">Everything you save (bookmarks, notes, history, progress) stays on this device unless you sign in. See About & help for the policy.</p>
        <button className="btn" onClick={erase}>Erase my data on this device</button>
      </Group>
      <div className="card pad">
        <b>Preview</b>
        <h2 style={{ marginTop: 8 }}>Compartment syndrome</h2>
        <p>Pain out of proportion to the injury and pain on passive stretch are early signs. Palpable pulses do not exclude it.</p>
      </div>
      <button className="btn" onClick={() => { if (window.confirm('Restore all display and reading settings to default?')) { set(DEFAULT_PREFS); toast('Settings reset'); } }}>Reset settings to default</button>
    </div>
  );
}
