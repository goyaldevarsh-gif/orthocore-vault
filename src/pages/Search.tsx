import { Fragment, useEffect, useDeferredValue, useMemo, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { Icon } from '../components/Icon';
import { AREA_ORDER, GROUP_ORDER, didYouMean, highlightTerms, searchWithMeta, suggest, warmSearch, type Group, type Hit, type Kind } from '../lib/search';
import { TOPIC_MAP } from '../content';
import { useStore } from '../lib/store';
import { useStored } from '../lib/storage';

const TRY = ['lachman', 'tibial tray', 'pivot shift', 'gustilo', 'acl rehab', 'scaphoid cast', 'cup anteversion', 'frozen shoulder', 'DAS28', 'bohler angle', 'PJI', 'ghutne ka dard'];
const TYPES: [string, string, Group[]][] = [['topics', 'Topics', ['Conditions', 'Inside topics', 'Related']], ['tools', 'Tools', ['Tools']], ['pictures', 'Pictures', ['Pictures']], ['videos', 'Videos', ['Videos']]];
const GROUP_ICON: Record<Group, string> = { Conditions: 'Bone', Tools: 'Calculator', 'Inside topics': 'ListTree', Pictures: 'Image', Related: 'Layers', Videos: 'Video', Pathways: 'Route', Guidelines: 'BookOpen', Evidence: 'Microscope', Browse: 'Compass', References: 'FileText' };
const GROUP_LABEL: Record<Group, string> = { Conditions: 'Topics', Tools: 'Calculators, classifications, checklists', 'Inside topics': 'Answers in topics', Pictures: 'Pictures', Related: 'Related', Videos: 'Videos', Pathways: 'Pathways', Guidelines: 'Guidelines', Evidence: 'Evidence', Browse: 'Go to', References: 'Sources' };
const RECENT_KEY = 'recent.searches';

const AREA_CLS: Record<string, string> = { Arthroplasty: 'a1', Arthroscopy: 'a2', Trauma: 'a3', 'Sports Medicine': 'a4', Rehabilitation: 'a5' };
const AREA_SHORT: Record<string, string> = { 'Sports Medicine': 'Sports' };
const KIND_ICON: Partial<Record<Kind, string>> = { Figure: 'Image', Commandments: 'Star', Classification: 'ListTree', Checklist: 'CircleCheck' };

type Rec = { start: () => void; stop: () => void; lang: string; interimResults: boolean; onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void; onend: () => void; onerror: () => void };
const SpeechCtor: (new () => Rec) | undefined = typeof window === 'undefined' ? undefined
  : (window as unknown as { SpeechRecognition?: new () => Rec; webkitSpeechRecognition?: new () => Rec }).SpeechRecognition
    ?? (window as unknown as { webkitSpeechRecognition?: new () => Rec }).webkitSpeechRecognition;

/** Bold the parts of a title that match what was typed. */
function Mark({ text, terms }: { text: string; terms: string[] }) {
  if (!terms.length) return <>{text}</>;
  const esc = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|');
  const parts = text.split(new RegExp(`(\\b(?:${esc}))`, 'ig'));
  return <>{parts.map((p, i) => (i % 2 ? <mark key={i}>{p}</mark> : <Fragment key={i}>{p}</Fragment>))}</>;
}

/**
 * The search field with its results. Used by the search page, and by Home, where results open under the field
 * and the rest of Home steps aside while something is typed.
 */
export function SearchPanel({ home = false }: { home?: boolean }) {
  const nav = useNavigate();
  const [listening, setListening] = useState(false);
  const recRef = useRef<Rec | null>(null);
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  // The box answers every key at once; the results follow when the phone has a moment, so typing never stutters.
  const dq = useDeferredValue(q);
  const ref = useRef<HTMLInputElement>(null);
  const [active, setActive] = useState(0);
  const [area, setArea] = useState<string>('');
  const [type, setType] = useState<string>('');
  const [recentQ, setRecentQ] = useStored<string[]>(RECENT_KEY, []);
  useEffect(() => { if (!home) { ref.current?.focus(); warmSearch(); } }, [home]);
  const recent = useStore((s) => s.recent).filter((r) => TOPIC_MAP[r.id]).slice(0, 4);
  const saved = useStore((s) => s.saved).filter((id) => TOPIC_MAP[id]).slice(0, 4);
  const setQ = (v: string) => { setActive(0); setParams(v ? { q: v } : {}, { replace: true }); };
  const remember = () => {
    const t = q.trim();
    if (t.length >= 2) setRecentQ((r) => [t, ...r.filter((x) => x.toLowerCase() !== t.toLowerCase())].slice(0, 8));
  };
  const speak = () => {
    if (!SpeechCtor) return;
    if (listening) { recRef.current?.stop(); return; }
    const rec = new SpeechCtor();
    rec.lang = 'en-IN'; rec.interimResults = false;
    rec.onresult = (e) => { const t = e.results[0]?.[0]?.transcript; if (t) setQ(t.replace(/[.,]+$/, '')); };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recRef.current = rec; setListening(true); rec.start();
  };

  const loc = useLocation();
  useEffect(() => { if (!home && (loc.state as { mic?: boolean } | null)?.mic && SpeechCtor) speak(); /* eslint-disable-next-line */ }, []);

  const { hits: allHits, partial, meaning } = useMemo(() => searchWithMeta(dq), [dq]);
  const areaCounts = useMemo(() => AREA_ORDER.map((a) => [a, allHits.filter((h) => h.area === a).length] as const).filter(([, n]) => n > 0), [allHits]);
  const areaOn = areaCounts.some(([a]) => a === area) ? area : '';
  const areaHits = areaOn ? allHits.filter((h) => h.area === areaOn || h.group === 'Browse') : allHits;
  const typeCounts = useMemo(() => TYPES.map(([id, label, gs]) => [id, label, areaHits.filter((h) => gs.includes(h.group)).length] as const).filter(([, , n]) => n > 0), [areaHits]);
  const typeOn = typeCounts.some(([id]) => id === type) ? type : '';
  const hits = typeOn ? areaHits.filter((h) => TYPES.find(([id]) => id === typeOn)![2].includes(h.group) || h.group === 'Browse') : areaHits;
  const terms = useMemo(() => highlightTerms(dq), [dq]);
  const sugg = useMemo(() => (q.trim().length >= 2 ? suggest(q) : []), [q]);
  const dym = useMemo(() => (dq.trim().length >= 4 ? didYouMean(dq) : null), [dq]);
  // A topic or tool whose name was typed comes first. Otherwise the lines that answer the question do.
  const named: Hit | undefined = hits.find((h) => h.go) ?? (partial ? undefined : hits.find((h) => h.named && h.score >= 10 && h.group !== 'References'));
  // No page carries this name: the part of a topic that answers best is the place to go.
  const place: Hit | undefined = named || partial ? undefined : hits.find((h) => h.group === 'Inside topics' && h.line && h.score >= 28);
  const best = named ?? place;
  const rest = hits.filter((h) => h !== best);
  const order: Group[] = ['Inside topics', ...GROUP_ORDER.filter((g) => g !== 'Inside topics')];
  const groups = order.map((g) => [g, rest.filter((h) => h.group === g)] as const).filter(([, l]) => l.length);
  const flat: Hit[] = [...(best ? [best] : []), ...groups.flatMap(([, l]) => l)];
  const idx = Math.min(active, Math.max(0, flat.length - 1));

  useEffect(() => { document.getElementById('sr-active')?.scrollIntoView({ block: 'nearest' }); }, [idx, q]);

  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown' && flat.length) { e.preventDefault(); setActive((idx + 1) % flat.length); }
    else if (e.key === 'ArrowUp' && flat.length) { e.preventDefault(); setActive((idx - 1 + flat.length) % flat.length); }
    else if (e.key === 'Enter' && flat.length) { e.preventDefault(); remember(); nav(flat[idx].to, { state: { find: flat[idx].find } }); }
    else if (e.key === 'Escape' && q) { e.preventDefault(); setQ(''); }
  };
  const rowFor = (h: Hit, big = false): ReactNode => {
    const on = flat[idx] === h;
    return (
      <Link key={h.group + h.id} id={on ? 'sr-active' : undefined} to={h.to} state={h.find ? { find: h.find } : undefined} onClick={remember} role="option" aria-selected={on}
        className={`rowlink sr-row${big ? ' sr-best' : ''}${on ? ' on' : ''}${h.stub ? ' is-muted' : ''}`}>
        <span className="sr-ico"><Icon name={KIND_ICON[h.kind] ?? GROUP_ICON[h.group]} size={big ? 22 : 18} /></span>
        {h.go
          ? <span className="rowlink-body sr-ans"><b><Mark text={h.title} terms={terms} /></b><small>{h.area && <span className={`sr-area ${AREA_CLS[h.area] ?? ''}`}>{AREA_SHORT[h.area] ?? h.area}</span>}{h.sub}</small>{h.line && <small className="clamp">{h.line}</small>}</span>
          : h.line
          ? <span className="rowlink-body sr-ans"><b><Mark text={h.line} terms={terms} /></b><small>{h.area && <span className={`sr-area ${AREA_CLS[h.area] ?? ''}`}>{AREA_SHORT[h.area] ?? h.area}</span>}{h.sub} · {h.title}</small></span>
          : <span className="rowlink-body"><b><Mark text={h.title} terms={terms} /></b><small className="clamp"><span className="sr-kind">{h.kind}</span>{h.area && <span className={`sr-area ${AREA_CLS[h.area] ?? ''}`}>{AREA_SHORT[h.area] ?? h.area}</span>} {h.sub}</small></span>}
        <Icon name="ChevronRight" size={18} className="chev" />
      </Link>
    );
  };
  const chips = (list: string[]) => <div className="chips wrap">{list.map((s) => <button key={s} className="chip" onClick={() => setQ(s)}>{s}</button>)}</div>;

  return (
    <>
      <div className="search-bar big" data-tour={home ? 'search' : undefined}>
        <Icon name="Search" size={20} />
        <input ref={ref} value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={onKey} onFocus={warmSearch}
          placeholder={home ? 'Search anything in the app…' : 'HbA1c, flexion gap, Paprosky…'} aria-label="Search" enterKeyHint="go" role="combobox" aria-expanded={flat.length > 0} aria-controls="sr-list"
          autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} inputMode="search" />
        {SpeechCtor && <button className={`icon-btn${listening ? ' on' : ''}`} aria-label={listening ? 'Stop listening' : 'Search by voice'} aria-pressed={listening} onClick={speak}><Icon name="Mic" size={18} /></button>}
        {q && <button className="icon-btn" aria-label="Clear" onClick={() => { setQ(''); ref.current?.focus(); }}><Icon name="X" size={18} /></button>}
      </div>

      {!q && !home && (
        <>
          <p className="sr-hint">Topics, parts of topics, classifications, calculators, scores and checklists open from here. English, short forms and Hinglish all work.</p>
          {recentQ.length > 0 && (
            <>
              <div className="row between"><h2 className="h2">Recent searches</h2><button className="linkbtn" onClick={() => setRecentQ([])}>Clear</button></div>
              {chips(recentQ)}
            </>
          )}
          <h2 className="h2">Try</h2>
          {chips(TRY)}
          {[['Continue reading', recent.map((r) => r.id)], ['Bookmarked', saved]].map(([label, ids]) => (ids as string[]).length > 0 && (
            <div key={label as string}>
              <h2 className="h2">{label as string}</h2>
              <div className="list-card">
                {(ids as string[]).map((id) => (
                  <Link key={id} to={`/topic/${id}`} className="rowlink"><span className="rowlink-body"><b>{TOPIC_MAP[id].title}</b><small>{TOPIC_MAP[id].crumb}</small></span><Icon name="ChevronRight" size={18} className="chev" /></Link>
                ))}
              </div>
            </div>
          ))}
          <h2 className="h2">Browse</h2>
          <div className="sr-browse">
            <Link to="/curriculum" className="btn"><Icon name="Bone" size={16} /> All topics</Link>
            <Link to="/tools" className="btn"><Icon name="Calculator" size={16} /> Tools</Link>
          </div>
        </>
      )}

      {sugg.length > 0 && <div className="chips sr-sugg" role="group" aria-label="Suggestions">{sugg.map((x) => <button key={x} className="chip" onClick={() => setQ(x)}>{x}</button>)}</div>}
      {q && dym && <p className="sr-dym">Did you mean <button className="linkbtn" onClick={() => setQ(dym)}>{dym}</button>?</p>}

      {q && !hits.length && (
        <div className="sr-empty">
          <Icon name="Search" size={28} />
          <b>Nothing found for “{q}”</b>
          <span>Try one key word (acl, weber), a short form (DVT, TKA), a score name (lysholm) or a body part (ghutna, kandha).</span>
          {chips(['acl rehab', 'weber', 'lysholm', 'supracondylar', 'crutch height'])}
          <div className="sr-browse">
            <Link to={`/ai?q=${encodeURIComponent(q)}`} className="btn primary"><Icon name="Sparkles" size={16} /> Ask Expert AI</Link>
            <Link to="/curriculum" className="btn">All topics</Link>
          </div>
        </div>
      )}

      {q && hits.length > 0 && (
        <div id="sr-list" role="listbox" aria-label="Search results">
          <p className="sr-count" aria-live="polite">{partial ? `No result has every word. Closest matches (${hits.length}):` : `${hits.length} result${hits.length === 1 ? '' : 's'}`}<span className="sr-keys"> · ↑ ↓ then Enter</span></p>
          {areaCounts.length > 1 && (
            <div className="chips sr-areas" role="group" aria-label="Filter by area">
              <button className={`chip${areaOn ? '' : ' on'}`} aria-pressed={!areaOn} onClick={() => setArea('')}>All</button>
              {areaCounts.map(([a, n]) => <button key={a} className={`chip${areaOn === a ? ' on' : ''}`} aria-pressed={areaOn === a} onClick={() => setArea(a)}>{AREA_SHORT[a] ?? a} <span className="count">{n}</span></button>)}
            </div>
          )}
          {meaning && <div className="list-card sr-meaning"><div className="sr-label">Meaning</div><p><b>{meaning.key}</b>: {meaning.text}</p></div>}
          {typeCounts.length > 1 && (
            <div className="chips sr-areas" role="group" aria-label="Filter by type">
              <button className={`chip${typeOn ? '' : ' on'}`} aria-pressed={!typeOn} onClick={() => setType('')}>Everything</button>
              {typeCounts.map(([id, label, n]) => <button key={id} className={`chip${typeOn === id ? ' on' : ''}`} aria-pressed={typeOn === id} onClick={() => setType(id)}>{label} <span className="count">{n}</span></button>)}
            </div>
          )}
          {best && (<div className="list-card sr-bestcard"><div className="sr-label">{best.go ? 'Go to' : place ? 'Best place' : 'Top match'}</div>{rowFor(best, true)}</div>)}
          {groups.map(([g, list]) => (
            <div key={g}>
              <h2 className="h2">{g === 'Inside topics' && best?.go ? 'Also mentioned in' : GROUP_LABEL[g]} <span className="count">{list.length}</span></h2>
              <div className="list-card">{list.map((h) => rowFor(h))}</div>
            </div>
          ))}
          <p className="sr-ai">Not what you need? <Link to={`/ai?q=${encodeURIComponent(q)}`}>Ask Expert AI</Link></p>
        </div>
      )}
    </>
  );
}

export const SearchPage = () => <div className="page search-page"><SearchPanel /></div>;
