import { useState } from 'react';
import { WHY } from '../content/why';
import { haptic } from '../lib/storage';

/** A statement with a small "i" beside it when we hold its reason. Tapping opens the reason underneath. `id` is the key when the shown text differs from it. */
export function Fact({ text, id }: { text: string; id?: string }) {
  const why = WHY[id ?? text];
  const [open, setOpen] = useState(false);
  if (!why) return <>{text}</>;
  const cut = text.lastIndexOf(' ');
  return (
    <>
      {text.slice(0, cut + 1)}
      {/* The button stays on the same line as the last word. */}
      <span className="why-end">{text.slice(cut + 1)}<button type="button" className="why-i" aria-expanded={open} aria-label={`Why? ${text}`} onClick={() => { haptic(6); setOpen(!open); }}><i>i</i></button></span>
      {open && <span className="why-x"><b>Why?</b> {why}</span>}
    </>
  );
}
