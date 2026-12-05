import { FEED } from '../content/whatsnew';
import { read, useStored, write } from './storage';

const KEY = 'news.seen';
export const markNewsSeen = () => write(KEY, FEED.map((f) => f.id));

/** Number of feed items not yet opened. A brand-new user starts with everything seen. */
export function useUnreadCount(): number {
  const [seen] = useStored<string[] | null>(KEY, null);
  if (!seen) return 0;
  const s = new Set(seen);
  return FEED.filter((f) => !s.has(f.id)).length;
}

/** First launch of this feature: a new user has nothing unread; an existing user sees everything added after the first release. */
export function initNewsSeen() {
  if (read<string[] | null>(KEY, null)) return;
  const existing = read<{ done?: boolean }>('profile', {}).done;
  write(KEY, existing ? ['f-casualty'] : FEED.map((f) => f.id));
}
