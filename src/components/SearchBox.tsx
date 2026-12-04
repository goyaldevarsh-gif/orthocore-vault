import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Icon } from './Icon';
import { suggest } from '../lib/search';

/** Universal search field with predictive suggestions. Enter opens full results. */
export function SearchBox({ initial = '', autoFocus = false, onChange, placeholder = 'Search fractures, procedures, scores…' }:
  { initial?: string; autoFocus?: boolean; onChange?: (q: string) => void; placeholder?: string }) {
  const [q, setQ] = useState(initial);
  const [focus, setFocus] = useState(false);
  const nav = useNavigate();
  const sugg = focus && !onChange ? suggest(q) : [];
  return (
    <div style={{ position: 'relative' }}>
      <form
        className="search"
        role="search"
        onSubmit={(e) => { e.preventDefault(); if (q.trim()) nav(`/search?q=${encodeURIComponent(q.trim())}`); }}
      >
        <Icon name="Search" />
        <input
          type="search" value={q} autoFocus={autoFocus} placeholder={placeholder} aria-label="Search all clinical content"
          onChange={(e) => { setQ(e.target.value); onChange?.(e.target.value); }}
          onFocus={() => setFocus(true)} onBlur={() => setTimeout(() => setFocus(false), 150)}
          enterKeyHint="search"
        />
        {q && <button type="button" className="icon-btn" style={{ width: 34, height: 34 }} aria-label="Clear" onClick={() => { setQ(''); onChange?.(''); }}><Icon name="X" size={18} /></button>}
      </form>
      {sugg.length > 0 && (
        <div className="card list suggest" style={{ position: 'absolute', left: 0, right: 0, zIndex: 25 }}>
          {sugg.map((s) => (
            <Link key={s.to + s.label} to={s.to} className="list-item small"><Icon name="Search" size={16} className="muted" /><span className="grow">{s.label}</span></Link>
          ))}
        </div>
      )}
    </div>
  );
}
