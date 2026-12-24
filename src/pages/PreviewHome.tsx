import { useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { sectionAnchor, sectionTitle, TOPIC_MAP } from '../content';
import { CURRICULUM, GROUPS, topicsOf } from '../content/curriculum';
import { Icon } from '../components/Icon';
import { MenuButton } from '../components/Menu';
import { Ring } from '../components/ProgressRing';
import { useStore } from '../lib/store';
import { displayName, useProfile } from '../lib/profile';
import { useParts, useProgress } from '../lib/progress';
import { useStars } from '../lib/stars';

/**
 * PREVIEW ONLY, reached at /#/preview-home and linked nowhere.
 * A quieter Home: navy header with greeting, ☰ and the logo mark, one big search that overlaps the header edge,
 * three plain links, one Ask AI box, the four groups as a simple list, and a round mic.
 * To apply: in App.tsx change `<Route index element={<HomePage />} />` to `<PreviewHome />` (and Shell treats it as Home already).
 * To swap the logo: change LOGO below.
 */
const LOGO = './brand/mark-96.webp';

export default function PreviewHome() {
  const [profile] = useProfile();
  const { tally } = useProgress();
  const stopped = useParts();
  const seen = useStore((s) => s.recent).map((r) => r.id).filter((id) => TOPIC_MAP[id]);
  const cont = seen.map((id) => { const parts = TOPIC_MAP[id].sections ?? []; return { id, parts, at: parts.findIndex((s) => sectionAnchor(s) === stopped[id]) }; }).find((x) => x.at > 0);
  const stars = useStars();
  const starCount = stars.topics.length + stars.parts.length + stars.figs.length;
  useEffect(() => { document.title = 'OrthoCore Vault'; }, []);
  if (!profile.done) return <Navigate to="/welcome" replace />;
  const name = displayName(profile);
  const groups = GROUPS.filter((g) => CURRICULUM.some((s) => s.group === g.id));
  return (
    <div className="pv">
      <header className="pv-head">
        <div className="pv-top">
          <MenuButton />
          <span className="pv-hi">{name ? <>Welcome back<b>{name}</b></> : <b>Welcome</b>}</span>
        </div>
        <div className="pv-logo"><img src={LOGO} alt="" width={44} height={44} /><span>OrthoCore <b>Vault</b></span></div>
        <Link to="/search" className="pv-search" aria-label="Search"><Icon name="Search" size={22} /><span>Search topics, scores, figures</span><Icon name="Mic" size={20} /></Link>
      </header>

      <div className="pv-body">
        <nav className="pv-links" aria-label="Quick links">
          <Link to="/workspace">Continue</Link><i />
          <Link to="/starred">Starred{starCount ? ` · ${starCount}` : ''}</Link><i />
          <Link to="/tools">Tools</Link>
        </nav>

        {cont && (
          <Link to={`/topic/${cont.id}?s=${sectionAnchor(cont.parts[cont.at])}`} className="pv-cont">
            <small>Continue reading</small><b>{TOPIC_MAP[cont.id].title}</b><span>{sectionTitle(cont.parts[cont.at])}</span>
          </Link>
        )}

        <Link to="/ai" className="pv-ai"><Icon name="Sparkles" size={20} /><span>Ask any orthopaedic question…</span></Link>

        <section aria-label="Curriculum" className="pv-groups">
          {groups.map((g) => {
            const t = tally(CURRICULUM.filter((s) => s.group === g.id).flatMap(topicsOf));
            const first = CURRICULUM.find((s) => s.group === g.id)!;
            return (
              <Link key={g.id} to={`/section/${first.id}`} className="pv-group">
                <span className="pv-gico"><Icon name={g.icon} size={22} /></span>
                <span className="pv-gtxt"><b>{g.title}</b><small>{t.done} of {t.live} topics read</small></span>
                <Ring t={t} size={30} />
              </Link>
            );
          })}
          <Link to="/curriculum" className="pv-all">See the full curriculum</Link>
        </section>

        <Link to="/tools/xray" className="pv-xray"><Icon name="Ruler" size={18} />X-ray measure</Link>
      </div>
    </div>
  );
}
