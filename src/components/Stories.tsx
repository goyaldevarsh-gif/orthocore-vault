import { useEffect, useRef, useState } from 'react';
import { Icon } from './Icon';
import { haptic } from '../lib/storage';
import { sectionTitle } from '../content';
import type { Topic } from '../content';

interface Card { kind: 'flag' | 'pearl'; text: string; from: string }

/** Red flags and pearls already written in the topic, one idea per card. Nothing new is written here. */
export function storyCards(topic: Topic): Card[] {
  const out: Card[] = [];
  const seen = new Set<string>();
  const add = (c: Card) => { const k = c.text.trim().toLowerCase(); if (!seen.has(k)) { seen.add(k); out.push(c); } };
  for (const f of topic.quickCard?.flags ?? []) add({ kind: 'flag', text: f, from: 'Quick card' });
  const blocks = (topic.sections ?? []).flatMap((s) => [...s.quick, ...(s.detailed ?? [])].map((b) => ({ b, s })));
  for (const { b, s } of blocks) if (b.t === 'warn') add({ kind: 'flag', text: b.text, from: sectionTitle(s) });
  for (const { b, s } of blocks) if (b.t === 'pearl') add({ kind: 'pearl', text: b.text, from: sectionTitle(s) });
  return out.filter((c) => c.text.length <= 340).slice(0, 12);
}

/** Swipeable cards with progress dots, like stories. */
export function Stories({ topic }: { topic: Topic }) {
  const cards = storyCards(topic);
  const [i, setI] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { setI(0); ref.current?.scrollTo({ left: 0 }); }, [topic.id]);
  if (cards.length < 3) return null;
  const go = (n: number) => {
    const el = ref.current; if (!el) return;
    const k = Math.max(0, Math.min(cards.length - 1, n));
    el.scrollTo({ left: k * el.clientWidth, behavior: 'smooth' });
  };
  const onScroll = () => {
    const el = ref.current; if (!el) return;
    const k = Math.round(el.scrollLeft / el.clientWidth);
    if (k !== i) { setI(k); haptic(6); }
  };
  return (
    <section className="stories" aria-label="Red flags and pearls">
      <div className="st-head"><Icon name="Sparkles" size={16} /><b>Red flags and pearls</b><small>{i + 1} / {cards.length} · swipe</small></div>
      <div className="st-track" ref={ref} onScroll={onScroll} tabIndex={0} aria-roledescription="carousel">
        {cards.map((c, k) => (
          <article key={k} className={`st-card ${c.kind}`} aria-label={`${k + 1} of ${cards.length}`}>
            <span className="st-badge"><Icon name={c.kind === 'flag' ? 'TriangleAlert' : 'Lightbulb'} size={16} /> {c.kind === 'flag' ? 'Red flag' : 'Pearl'}</span>
            <p>{c.text}</p>
            <small>{c.from}</small>
          </article>
        ))}
      </div>
      <div className="st-foot">
        <button type="button" className="st-nav" aria-label="Previous card" disabled={i === 0} onClick={() => go(i - 1)}><Icon name="ChevronLeft" size={18} /></button>
        <div className="st-dots" aria-hidden="true">{cards.map((_, k) => <i key={k} className={k === i ? 'on' : k < i ? 'seen' : ''} />)}</div>
        <button type="button" className="st-nav" aria-label="Next card" disabled={i === cards.length - 1} onClick={() => go(i + 1)}><Icon name="ChevronRight" size={18} /></button>
      </div>
    </section>
  );
}
