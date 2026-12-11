import { useState } from 'react';
import { Icon } from './Icon';
import { setFs, setTheme, useStore } from '../lib/store';

/** Text for the Share sheet / clipboard: title plus the page link. */
export function shareText(title: string, url: string) {
  return `${title} (OrthoCore Vault)\n${url}`;
}

const THEMES = [['light', 'Day', 'Sun'], ['sepia', 'Comfort', 'BookOpen'], ['dark', 'Night', 'Moon']] as const;

export function ReadBar({ title }: { title: string }) {
  const fs = useStore((s) => s.fs);
  const theme = useStore((s) => s.theme);
  const [toast, setToast] = useState('');
  const flash = (m: string) => { setToast(m); setTimeout(() => setToast(''), 2000); };
  const share = async () => {
    const url = location.href;
    try {
      if (navigator.share) { await navigator.share({ title, text: `${title} (OrthoCore Vault)`, url }); return; }
    } catch (e) { if ((e as Error).name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(shareText(title, url)); flash('Link copied'); } catch { flash(url); }
  };
  const shown = theme === 'system' ? null : theme;
  return (
    <div className="readbar" role="toolbar" aria-label="Reading tools">
      <div className="rb-group" aria-label="Text size">
        <button aria-label="Smaller text" disabled={fs <= 0} onClick={() => setFs(fs - 1)}><span className="rb-a-s">A</span>−</button>
        <button aria-label="Reset text size" disabled={fs === 1} onClick={() => setFs(1)}>A</button>
        <button aria-label="Larger text" disabled={fs >= 4} onClick={() => setFs(fs + 1)}><span className="rb-a-l">A</span>+</button>
      </div>
      <span className="rb-sep" />
      <div className="rb-group" aria-label="Screen theme">
        {THEMES.map(([t, label, icon]) => (
          <button key={t} aria-label={`${label} theme`} aria-pressed={shown === t} className={shown === t ? 'on' : ''} onClick={() => setTheme(shown === t ? 'system' : t)}><Icon name={icon} size={17} /></button>
        ))}
      </div>
      <button className="rb-share" aria-label="Share this topic" onClick={share}><Icon name="Share2" size={17} /><span className="rb-share-label">Share</span></button>
      {toast && <div className="toast-mini" role="status">{toast}</div>}
    </div>
  );
}
