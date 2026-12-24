import { createContext, useContext } from 'react';
import { Icon } from './Icon';
import { haptic } from '../lib/storage';
import { partKey, useStars, type StarFig } from '../lib/stars';

/** The topic page being read, so that a figure knows where it came from. */
export const StarPage = createContext('');
export const useStarPage = () => useContext(StarPage);

function Btn({ on, label, onClick, cls = '' }: { on: boolean; label: string; onClick: () => void; cls?: string }) {
  return (
    <button type="button" className={`star-btn${on ? ' on' : ''} ${cls}`} aria-pressed={on} aria-label={on ? `Remove star: ${label}` : `Star: ${label}`} title={on ? 'Starred' : 'Mark as important'} onClick={(e) => { e.stopPropagation(); haptic(); onClick(); }}>
      <Icon name="Star" size={20} />
    </button>
  );
}

export function StarTopic({ id, title }: { id: string; title: string }) {
  const s = useStars();
  return <Btn on={s.topics.includes(id)} label={title} onClick={() => s.toggleTopic(id)} />;
}
export function StarPart({ page, anchor, title }: { page: string; anchor: string; title: string }) {
  const s = useStars();
  const k = partKey(page, anchor);
  return <Btn on={s.parts.includes(k)} label={title} onClick={() => s.togglePart(k)} cls="sm" />;
}
export function StarFigure({ fig }: { fig: StarFig }) {
  const s = useStars();
  return <Btn on={s.figs.some((f) => f.src === fig.src)} label="image" onClick={() => s.toggleFig(fig)} cls="fig" />;
}
