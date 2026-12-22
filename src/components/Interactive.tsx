import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Icon } from './Icon';
import { Fact } from './Why';
import { haptic } from '../lib/storage';
import { HOTSPOTS } from '../content/hotspots';

/**
 * Step-by-step walkthrough in the style of a surgical reference: one step open at a time.
 * Tap a step to open it, or press "Done, next step". Progress stays on this screen only.
 */
export function TickSteps({ items }: { items: { title: string; text?: string }[] }) {
  const [done, setDone] = useState<boolean[]>(() => items.map(() => false));
  const [open, setOpen] = useState(0);
  const n = done.filter(Boolean).length;
  const finish = (i: number) => {
    haptic();
    setDone((d) => d.map((v, j) => (j === i ? true : v)));
    setOpen(i + 1 < items.length ? i + 1 : -1);
  };
  const untick = (i: number) => setDone((d) => d.map((v, j) => (j === i ? false : v)));
  return (
    <div className="tick">
      <ol className="steps tick-steps">
        {items.map((s, i) => {
          const isOpen = open === i;
          return (
            <li key={i} className={`${done[i] ? 'done' : ''}${isOpen ? ' open' : ''}`}>
              <button type="button" className="tick-head" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
                <span className="tick-n">{done[i] ? <Icon name="Check" size={15} strokeWidth={3} /> : i + 1}</span>
                <b>{s.title}</b>
                {s.text && <Icon name="ChevronDown" size={18} className="tsec-chev" />}
              </button>
              {isOpen && (
                <div className="tick-detail">
                  {s.text && <p><Fact text={s.text} id={s.title} /></p>}
                  <div className="tick-actions">
                    {done[i]
                      ? <button type="button" className="tick-reset" onClick={() => untick(i)}>Mark not done</button>
                      : <button type="button" className="btn primary" onClick={() => finish(i)}>{i + 1 < items.length ? 'Done, next step' : 'Done'} <Icon name="ArrowRight" size={15} /></button>}
                  </div>
                </div>
              )}
            </li>
          );
        })}
      </ol>
      <div className="tick-foot" aria-live="polite">
        <span className="tick-bar"><i style={{ width: `${(n / items.length) * 100}%` }} /></span>
        <small>{n === items.length ? 'All steps done' : `${n} of ${items.length} done`}</small>
        {n > 0 && <button type="button" className="tick-reset" onClick={() => { setDone(items.map(() => false)); setOpen(0); }}>Reset</button>}
      </div>
    </div>
  );
}

/**
 * Figure that opens full screen on tap. If the figure has verified hotspots, tapping a panel or a
 * printed label explains it (text comes from the figure's own caption).
 */
export function ZoomFigure({ src, caption, credit }: { src: string; caption: string; credit: string }) {
  const [big, setBig] = useState(false);
  const [sel, setSel] = useState<number | null>(null);
  const spots = HOTSPOTS[src];
  useEffect(() => {
    if (!big) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setBig(false); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [big]);
  const hs = spots && sel !== null ? spots[sel] : null;
  return (
    <>
      <figure className="figure">
        {spots ? (
          <div className="figure-art hs-wrap">
            <img src={src} alt={caption} loading="lazy" />
            {spots.map((h, i) => (
              <button key={i} type="button" className={`hs hs-${h.kind ?? 'panel'}${sel === i ? ' on' : ''}`}
                style={{ left: `${h.x}%`, top: `${h.y}%`, width: `${h.w}%`, height: `${h.h}%` }}
                aria-label={`${h.title}: ${h.text}`} aria-pressed={sel === i}
                onClick={() => { haptic(); setSel(sel === i ? null : i); }}>
                <span className="hs-tag">{h.tag}</span>
              </button>
            ))}
            <button type="button" className="hs-zoom" aria-label={`Enlarge figure: ${caption}`} onClick={() => setBig(true)}><Icon name="Search" size={15} /></button>
          </div>
        ) : (
          <button type="button" className="figure-art zoomable" onClick={() => setBig(true)} aria-label={`Enlarge figure: ${caption}`}>
            <img src={src} alt={caption} loading="lazy" />
            <span className="zoom-hint"><Icon name="ScanLine" size={14} /><span className="zoom-txt"> Tap to enlarge</span></span>
          </button>
        )}
        {spots && (
          <div className={`hs-info${hs ? ' on' : ''}`} role="status" aria-live="polite">
            {hs ? <><b>{hs.title}</b><span>{hs.text}</span></> : <span><Icon name="Hand" size={14} /> Tap a {spots[0].kind === 'label' ? 'value' : 'panel'} on the picture to see what it shows.</span>}
          </div>
        )}
        <figcaption>{caption}<small className="credit">{credit}</small></figcaption>
      </figure>
      {big && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={caption} onClick={() => setBig(false)}>
          <button type="button" className="lightbox-x" aria-label="Close"><Icon name="X" size={22} /></button>
          <div className="lightbox-scroll"><img src={src} alt={caption} /></div>
          <p>{caption}<small>{credit}</small></p>
        </div>
      )}
    </>
  );
}

/** Thin bar under the top bar showing how far down the topic the reader is. */
export function ScrollProgress() {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => {
      const h = document.documentElement;
      const max = h.scrollHeight - h.clientHeight;
      setP(max > 0 ? Math.min(1, Math.max(0, h.scrollTop / max)) : 0);
    };
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return <div className="scrollbar" aria-hidden="true"><i style={{ transform: `scaleX(${p})` }} /></div>;
}

/** A long paragraph shows two lines with "Read more", so that the picture stays the main thing on screen. */
export function ReadMoreP({ text }: { text: string }) {
  const [open, setOpen] = useState(false);
  if (text.length < 170) return <p>{text}</p>;
  return (
    <div className="rm">
      <p className={open ? '' : 'rm-clamp'}>{text}</p>
      <button type="button" className="rm-btn" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Show less' : 'Read more'}</button>
    </div>
  );
}

/** Where the opening words of a list item end: at an early colon, or after a short first sentence. 0 when there is no natural break. */
function leadOf(x: string) {
  const colon = x.indexOf(': ');
  if (colon > 0 && colon <= 60) return colon + 1;
  const m = x.match(/^[^.?!]{4,70}[.?!](?= [A-Z])/);
  return m ? m[0].length : 0;
}

/** A list as short cards: the point in bold, its detail underneath. */
export function ShortList({ items, ordered }: { items: string[]; ordered: boolean }) {
  const L = ordered ? 'ol' : 'ul';
  return (
    <L className="cards">
      {items.map((x, i) => <li key={i}><span className="cards-n" aria-hidden>{ordered ? i + 1 : <Icon name="Check" size={13} strokeWidth={3} />}</span><span className="cards-t"><Fact text={x} lead={leadOf(x)} /></span></li>)}
    </L>
  );
}

/** Several figures in one strip: swipe on a phone, arrows on a computer. */
export function Gallery({ children }: { children: ReactNode[] }) {
  const strip = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState(0);
  const n = children.length;
  const go = (i: number) => { const el = strip.current; if (el) el.scrollTo({ left: i * el.clientWidth }); };
  return (
    <div className="gal" role="group" aria-label={`${n} figures`}>
      <div className="gal-strip" ref={strip} tabIndex={0} aria-label="Figures, scroll sideways" onScroll={(e) => setAt(Math.round(e.currentTarget.scrollLeft / e.currentTarget.clientWidth))}>
        {children.map((c, i) => <div key={i} className="gal-item">{c}</div>)}
      </div>
      <div className="gal-bar">
        <button type="button" disabled={at === 0} onClick={() => go(at - 1)} aria-label="Previous figure"><Icon name="ChevronLeft" size={18} /></button>
        <span aria-live="polite">Figure {at + 1} of {n}</span>
        <button type="button" disabled={at === n - 1} onClick={() => go(at + 1)} aria-label="Next figure"><Icon name="ChevronRight" size={18} /></button>
      </div>
    </div>
  );
}
