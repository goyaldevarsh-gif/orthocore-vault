import { useStored } from './storage';

/** Starred items, on this device only. Topics and parts are ids; an image keeps what is needed to show it again. */
export interface StarFig { src: string; caption: string; credit: string; page: string }
const T = 'stars.topics', P = 'stars.parts', F = 'stars.figs';
export const partKey = (page: string, anchor: string) => `${page}#${anchor}`;

const flip = (list: string[], v: string) => (list.includes(v) ? list.filter((x) => x !== v) : [v, ...list]);
export function useStars() {
  const [topics, setT] = useStored<string[]>(T, []);
  const [parts, setP] = useStored<string[]>(P, []);
  const [figs, setF] = useStored<StarFig[]>(F, []);
  return {
    topics, parts, figs,
    toggleTopic: (id: string) => setT((l) => flip(l, id)),
    togglePart: (k: string) => setP((l) => flip(l, k)),
    toggleFig: (f: StarFig) => setF((l) => (l.some((x) => x.src === f.src) ? l.filter((x) => x.src !== f.src) : [f, ...l]))
  };
}
