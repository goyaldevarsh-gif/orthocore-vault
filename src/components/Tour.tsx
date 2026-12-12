import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { setTourDone, useTourDone } from '../lib/daily';

const STEPS = [
  { sel: '[data-tour="search"]', title: 'Search first', text: 'Type a topic, a short form like NOF or DVT, or a word like “kamar dard”. Results appear as you type. The mic works too.' },
  { sel: '[data-tour="areas"]', title: 'Trauma and Cold', text: 'Every topic lives in one of these two doors: fractures and emergencies, or joints, spine and elective work.' },
  { sel: '[data-tour="small"]', title: 'Guidelines, Pathways, Evidence, Tools', text: 'Sources, step-by-step decisions, new papers, and calculators, scores and the splint finder.' },
  { sel: '[data-tour="menu"]', title: 'The menu', text: 'Everything else is here: Expert AI, My Library, Settings and What’s new. You can replay this tour from Settings.' },
  { sel: '[data-tour="ai"]', title: 'Ask AI', text: 'Stuck on a question? Ask Expert AI. It answers from the topics in this app, with sources.' }
] as const;

type Box = { top: number; left: number; width: number; height: number };

/** First-run tour: a short, skippable walk through Home. Shown once; replay from Settings. */
export function Tour() {
  const [done] = useTourDone();
  const [i, setI] = useState(0);
  const [box, setBox] = useState<Box | null>(null);
  const next = useRef<HTMLButtonElement>(null);
  // Targets exist only after Home has painted, so look for them after mount.
  const [steps, setSteps] = useState<readonly (typeof STEPS)[number][]>([]);
  useEffect(() => { const t = setTimeout(() => setSteps(STEPS.filter((s) => document.querySelector(s.sel))), 250); return () => clearTimeout(t); }, []);
  const step = steps[Math.min(i, steps.length - 1)];

  const measure = useCallback(() => {
    const el = step && document.querySelector(step.sel);
    if (!el) { setBox(null); return; }
    const r = el.getBoundingClientRect();
    setBox({ top: r.top - 6, left: r.left - 6, width: r.width + 12, height: r.height + 12 });
  }, [step]);

  useLayoutEffect(() => {
    if (done || !step) return;
    const el = document.querySelector(step.sel);
    el?.scrollIntoView({ block: 'center', behavior: 'instant' as ScrollBehavior });
    measure();
    const t = setTimeout(measure, 120);
    addEventListener('resize', measure);
    return () => { clearTimeout(t); removeEventListener('resize', measure); };
  }, [done, step, measure]);

  useEffect(() => { if (!done) next.current?.focus(); }, [done, i]);
  useEffect(() => {
    if (done) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setTourDone(true); };
    addEventListener('keydown', k);
    return () => removeEventListener('keydown', k);
  }, [done]);

  if (done || !step) return null;
  const last = i >= steps.length - 1;
  const low = !!box && box.top + box.height / 2 > innerHeight * 0.55;
  const finish = () => { setTourDone(true); setI(0); window.scrollTo(0, 0); };

  return (
    <div className="tour" role="dialog" aria-modal="true" aria-label="App tour">
      <div className="tour-block" />
      {box && <div className="tour-spot" style={{ top: box.top, left: box.left, width: box.width, height: box.height }} />}
      <div className={`tour-card${low ? ' top' : ''}`}>
        <div className="tour-step">{i + 1} of {steps.length}</div>
        <h2>{step.title}</h2>
        <p>{step.text}</p>
        <div className="tour-actions">
          <button className="linkbtn" onClick={finish}>Skip</button>
          <span className="spacer" />
          {i > 0 && <button className="btn" onClick={() => setI(i - 1)}>Back</button>}
          <button ref={next} className="btn primary" onClick={() => (last ? finish() : setI(i + 1))}>{last ? 'Got it' : 'Next'} {!last && <Icon name="ArrowRight" size={16} />}</button>
        </div>
      </div>
    </div>
  );
}
