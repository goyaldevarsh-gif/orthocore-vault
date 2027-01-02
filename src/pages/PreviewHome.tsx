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
 * Home. The previous Home is still at /#/old-home (route in App.tsx), for an easy way back.
 * A quieter Home: navy header with greeting, ☰ and the logo mark, one big search that overlaps the header edge,
 * three plain links, one Ask AI box, the four groups as a simple list, and a round mic.
 * To swap the logo: change LOGO below.
 */
const LOGO = './brand/mark.webp'; // 256px source: crisp on 3x phones at 44px (the 96px file was upscaled and looked soft)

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
          <MenuButton label />
          <span className="pv-hi">{name ? <>Welcome back<b>{name}</b></> : <b>Welcome</b>}</span>
        </div>
        <div className="pv-logo"><img src={LOGO} alt="" width={44} height={44} /><span>OrthoCore <b>Vault</b></span></div>
        <div className="pv-search">
          <Link to="/search" className="pv-sgo" aria-label="Search"><Icon name="Search" size={22} /><span>Search topics, scores…</span></Link>
          <Link to="/search" state={{ mic: true }} className="pv-mic" aria-label="Search by voice"><Icon name="Mic" size={20} /></Link>
        </div>
      </header>

      <div className="pv-body">
        <nav className="pv-links" aria-label="Quick links">
          <Link to="/workspace">Continue</Link><i />
          <Link to="/starred">Starred{starCount ? ` · ${starCount}` : ''}</Link><i />
          <Link to="/tools">Tools</Link><i />
          <Link to="/flow">Operations</Link>
        </nav>

        {cont && (
          <Link to={`/topic/${cont.id}?s=${sectionAnchor(cont.parts[cont.at])}`} className="pv-cont">
            <small>Continue reading</small><b>{TOPIC_MAP[cont.id].title}</b><span>{sectionTitle(cont.parts[cont.at])}</span>
          </Link>
        )}

        <Link to="/ai" className="pv-ai"><Icon name="Sparkles" size={20} /><span>Ask any question…</span></Link>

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
