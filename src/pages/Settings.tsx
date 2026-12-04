import type { ReactNode } from 'react';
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

export function SettingsPage() {
  const [, set] = usePrefs();
  return (
    <div className="stack">
      <h1>Reading &amp; Display</h1>
      <div className="card pad">
        <Choice label="Default reading mode" k="mode" options={[{ v: 'quick', l: '⚡ Quick' }, { v: 'detailed', l: '📖 Detailed' }]} hint="Remembered across sessions; switch any time inside a topic." />
        <Choice label="Font size" k="fontSize" options={[{ v: 'sm', l: 'Small' }, { v: 'md', l: 'Medium' }, { v: 'lg', l: 'Large' }, { v: 'xl', l: 'Extra large' }]} />
        <Choice label="Heading size" k="headingSize" options={[{ v: 'sm', l: 'Smaller' }, { v: 'md', l: 'Standard' }, { v: 'lg', l: 'Larger' }]} />
        <Choice label="Line spacing" k="lineSpacing" options={[{ v: 'tight', l: 'Tight' }, { v: 'normal', l: 'Normal' }, { v: 'relaxed', l: 'Relaxed' }]} />
        <Choice label="Reading density" k="density" options={[{ v: 'comfortable', l: 'Comfortable' }, { v: 'compact', l: 'Compact' }]} />
        <Choice label="Theme" k="theme" options={[{ v: 'light', l: 'Light' }, { v: 'dark', l: 'Dark' }, { v: 'system', l: 'System' }]} />
        <Choice label="Images" k="images" options={[{ v: 'show', l: 'Show' }, { v: 'tap', l: 'Tap to load' }]} hint="“Tap to load” saves data on slow hospital networks." />
      </div>
      <div className="card pad">
        <b>Preview</b>
        <h2 style={{ marginTop: 8 }}>Compartment syndrome</h2>
        <p>Pain out of proportion to the injury and pain on passive stretch are early signs. Palpable pulses do not exclude it.</p>
      </div>
      <button className="btn" onClick={() => { set(DEFAULT_PREFS); toast('Settings reset'); }}>Reset to defaults</button>
    </div>
  );
}
