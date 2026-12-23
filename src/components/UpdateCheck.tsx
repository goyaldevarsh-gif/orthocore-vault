import { useState } from 'react';
import { Icon } from './Icon';
import { toast } from './ui';
import { APP_VERSION, UPDATE_TEXT, checkForUpdate, updateNow, useUpdateReady } from '../lib/update';

/** "Check for updates" row: shows the running version and applies a waiting update. */
export function UpdateCheck() {
  const ready = useUpdateReady();
  const [busy, setBusy] = useState(false);
  const check = async () => {
    setBusy(true);
    const r = await checkForUpdate();
    setBusy(false);
    toast(UPDATE_TEXT[r]);
  };
  return (
    <div className="card pad row" style={{ justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' }}>
      <span className="small"><b>App version</b><span className="tiny muted" style={{ display: 'block' }}>{APP_VERSION}</span></span>
      {ready
        ? <button className="btn primary" onClick={() => updateNow()}><Icon name="RefreshCw" size={16} /> Update now</button>
        : <button className="btn" onClick={check} disabled={busy}><Icon name="RefreshCw" size={16} /> {busy ? 'Checking…' : 'Check for updates'}</button>}
    </div>
  );
}
