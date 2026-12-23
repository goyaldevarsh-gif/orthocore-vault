import { createContext, useContext, useState } from 'react';
import { stepKey } from '../content/packs/kit';
import { whyOf } from '../content/why';
import { haptic } from '../lib/storage';

/** The page being read. Reasons are looked up for this page, so equal short titles on other pages never mix. */
export const PageId = createContext<string | undefined>(undefined);
export const useWhy = () => { const page = useContext(PageId); return (text: string) => whyOf(page, text); };

/** A statement with a small "i" beside it when we hold its reason. Tapping opens the reason underneath. `id` is the key when the shown text differs from it. */
export function Fact({ text, id, lead = 0 }: { text: string; id?: string; /** Length of the opening words to show in bold on their own line. */ lead?: number }) {
  const why = useWhy()(id ?? text);
  const [open, setOpen] = useState(false);
  const rest = text.slice(lead).trimStart();
  const body = lead ? rest.charAt(0).toUpperCase() + rest.slice(1) : text;
  const head = lead > 0 && <b className="fact-lead">{text.slice(0, lead).replace(/:$/, '')}</b>;
  if (!why) return <>{head}{body}</>;
  const cut = body.lastIndexOf(' ');
  return (
    <>
      {head}{body.slice(0, cut + 1)}
      {/* The button stays on the same line as the last word. */}
      <span className="why-end">{body.slice(cut + 1)}<button type="button" className="why-i" aria-expanded={open} aria-label={`Why? ${text}`} onClick={() => { haptic(6); setOpen(!open); }}><i>i</i></button></span>
      {open && <span className="why-x"><b>Why?</b> {why}</span>}
    </>
  );
}

/** The text of a step. Its reason is stored under title and text together, or under the title alone in the older pages. */
export function StepText({ title, text }: { title: string; text: string }) {
  const why = useWhy();
  const key = stepKey(title, text);
  return <Fact text={text} id={why(key) ? key : title} />;
}
