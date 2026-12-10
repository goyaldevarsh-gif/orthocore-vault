import { Link, useSearchParams } from 'react-router-dom';
import { TOPIC_MAP } from '../content';
import { TopicRow } from '../components/ui';
import { Icon } from '../components/Icon';
import { KEYS, useStored, type Recent } from '../lib/storage';
import type { Note } from './Topic';

const TABS = [
  { id: 'saved', label: 'Bookmarks' },
  { id: 'notes', label: 'Notes' },
  { id: 'recent', label: 'Recent' }
] as const;

const ago = (t: number) => {
  const m = Math.round((Date.now() - t) / 60000);
  if (m < 1) return 'just now';
  if (m < 60) return `${m} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  return `${Math.round(h / 24)} d ago`;
};

export function BookmarksPage() {
  const [params, setParams] = useSearchParams();
  const tab = (params.get('tab') ?? 'saved') as (typeof TABS)[number]['id'];
  const [bookmarks, setBookmarks] = useStored<string[]>(KEYS.bookmarks, []);
  const [notes] = useStored<Record<string, Note>>(KEYS.notes, {});
  const [recent, setRecent] = useStored<Recent[]>(KEYS.recentTopics, []);
  const noteList = Object.entries(notes).sort((a, b) => b[1].at - a[1].at);

  return (
    <div className="stack">
      <h1>My Vault</h1>
      <div className="seg" role="tablist" style={{ alignSelf: 'flex-start' }}>
        {TABS.map((t) => <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'on' : ''} onClick={() => setParams({ tab: t.id }, { replace: true })}>{t.label}</button>)}
      </div>
      {tab === 'saved' && (
        <div className="card list">
          {bookmarks.length === 0 && <div className="empty"><Icon name="Bookmark" size={28} /><p>No bookmarks yet. Tap “Bookmark” on any topic. All content is stored on your phone and works offline.</p></div>}
          {bookmarks.map((id) => TOPIC_MAP[id] && (
            <TopicRow key={id} topic={TOPIC_MAP[id]} right={
              <button className="icon-btn" aria-label={`Remove bookmark ${TOPIC_MAP[id].title}`} onClick={(e) => { e.preventDefault(); setBookmarks(bookmarks.filter((b) => b !== id)); }}><Icon name="Trash2" size={18} /></button>
            } />
          ))}
        </div>
      )}
      {tab === 'notes' && (
        <div className="card list">
          {noteList.length === 0 && <div className="empty"><Icon name="StickyNote" size={28} /><p>No notes yet. Use “Note” on a topic to keep your own pearls.</p></div>}
          {noteList.map(([id, n]) => TOPIC_MAP[id] && (
            <Link key={id} to={`/topic/${id}`} className="list-item">
              <span className="ico"><Icon name="StickyNote" size={19} /></span>
              <span className="grow"><span className="title">{TOPIC_MAP[id].title}</span><span className="small muted" style={{ display: 'block', whiteSpace: 'pre-wrap' }}>{n.text.length > 160 ? n.text.slice(0, 157) + '…' : n.text}</span><span className="tiny muted">{ago(n.at)}</span></span>
            </Link>
          ))}
        </div>
      )}
      {tab === 'recent' && (
        <>
          <div className="card list">
            {recent.length === 0 && <div className="empty">Nothing viewed yet.</div>}
            {recent.map((r) => TOPIC_MAP[r.id] && <TopicRow key={r.id} topic={TOPIC_MAP[r.id]} sub={`Viewed ${ago(r.at)}`} />)}
          </div>
          {recent.length > 0 && <button className="btn ghost" onClick={() => setRecent([])}>Clear history</button>}
        </>
      )}
    </div>
  );
}
