import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { TOPIC_MAP, sectionAnchor, sectionTitle } from '../content';
import { Icon } from '../components/Icon';
import { Empty, PageHead, RowLink, SectionTitle } from '../components/ui';
import { StarFigure } from '../components/Stars';
import { useStars, type StarFig } from '../lib/stars';

/** Everything the reader starred: topics, parts and images. Kept on this device only. */
export function StarredPage() {
  const s = useStars();
  const [open, setOpen] = useState<StarFig | null>(null);
  useEffect(() => {
    if (!open) return;
    const k = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open]);
  const topics = s.topics.filter((id) => TOPIC_MAP[id]);
  const parts = s.parts.flatMap((k) => {
    const [page, anchor] = k.split('#');
    const sec = TOPIC_MAP[page]?.sections?.find((x) => sectionAnchor(x) === anchor);
    return sec ? [{ k, page, anchor, title: sectionTitle(sec), topic: TOPIC_MAP[page].title }] : [];
  });
  const none = !topics.length && !parts.length && !s.figs.length;
  return (
    <div className="page">
      <PageHead title="Starred" sub="Your important topics, parts and images. Kept on this device only." />
      {none && <Empty icon="Star" title="Nothing starred yet" text="Tap the star on a topic, a part or a picture to keep it here." />}
      {topics.length > 0 && <><SectionTitle>Topics</SectionTitle><div className="list-card">{topics.map((id) => <RowLink key={id} to={`/topic/${id}`} icon="Star" title={TOPIC_MAP[id].title} sub={TOPIC_MAP[id].crumb} />)}</div></>}
      {parts.length > 0 && <><SectionTitle>Parts</SectionTitle><div className="list-card">{parts.map((p) => <RowLink key={p.k} to={`/topic/${p.page}?s=${p.anchor}`} icon="Star" title={p.title} sub={p.topic} />)}</div></>}
      {s.figs.length > 0 && (
        <>
          <SectionTitle>Images</SectionTitle>
          <ul className="star-grid">
            {s.figs.map((f) => (
              <li key={f.src}>
                <button type="button" onClick={() => setOpen(f)} aria-label={`Open image: ${f.caption}`}><img src={f.src} alt="" loading="lazy" /></button>
                <small>{f.caption}</small>
              </li>
            ))}
          </ul>
        </>
      )}
      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label={open.caption} onClick={() => setOpen(null)}>
          <button type="button" className="lightbox-x" aria-label="Close"><Icon name="X" size={22} /></button>
          <div className="lightbox-scroll"><img src={open.src} alt={open.caption} /></div>
          <p>{open.caption}<small>{open.credit}</small>
            <Link to={`/topic/${open.page}`} className="star-open" onClick={(e) => e.stopPropagation()}>Open its page: {TOPIC_MAP[open.page]?.title ?? open.page}</Link>
            <span onClick={(e) => e.stopPropagation()}><StarFigure fig={open} /></span>
          </p>
        </div>
      )}
    </div>
  );
}
