import { CalcPage } from './pages/Calc';
import { ClassificationsPage, ClassificationPage } from './pages/Classifications';
import { ChecklistsPage, ChecklistPage } from './pages/Checklists';
import { VideosPage } from './pages/Videos';
import { ReviewPage } from './pages/Review';
import { HashRouter, Navigate, Route, Routes, useParams } from 'react-router-dom';
import { PAGE_REDIRECTS } from './content/packs/merges';
import { Shell } from './components/Shell';
import { HomePage } from './pages/Home';
import { ExplorePage } from './pages/Explore';
import { OverviewPage, ProgressPage, SectionPage } from './pages/Curriculum';
import { CategoryPage } from './pages/Category';
import { TopicPage } from './pages/Topic';
import { SearchPage } from './pages/Search';
import { GuidelinesPage } from './pages/Guidelines';
import { EvidencePage } from './pages/Evidence';
import { PathwaysPage, PathwayPage } from './pages/Pathways';
import { DutyHome, DutyPage, DutyStepPage } from './pages/Duty';
import { DecisionHome, DecisionPage } from './pages/Decisions';
import { LearnHome, LearnTrack } from './pages/LearnPath';
import { ToolsPage, DrfCheckTool } from './pages/Tools';
import { XrayTool } from './pages/XrayTool';
import { RehabTracker } from './pages/RehabTracker';
import { StarredPage } from './pages/Starred';
import { AboutPage, NotFound, SavedPage, SettingsPage, SourcesPage, WorkspacePage } from './pages/Misc';
import { ProfilePage, TeamPage } from './pages/Team';
import { WelcomePage } from './pages/Welcome';
import { InstallPage } from './pages/Install';
import { AiPage } from './pages/Ai';
import { WhatsNewPage } from './pages/WhatsNew';
import PreviewHome from './pages/PreviewHome';
import OpFlowPage, { OpFlowHome } from './pages/OpFlow';
import { FinderPage, FinderResultPage } from './pages/Finder';

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Shell />}>
          <Route index element={<PreviewHome />} />
          <Route path="preview-home" element={<Navigate to="/" replace />} />
          <Route path="old-home" element={<HomePage />} />
          <Route path="explore" element={<ExplorePage />} />
          <Route path="curriculum" element={<OverviewPage />} />
          <Route path="section/:id" element={<SectionPage />} />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="joints" element={<Navigate to="/curriculum" replace />} />
          <Route path="arthroplasty" element={<Navigate to="/curriculum" replace />} />
          <Route path="trauma" element={<Navigate to="/curriculum" replace />} />
          <Route path="cold" element={<Navigate to="/curriculum" replace />} />
          <Route path="c/:id" element={<CategoryPage />} />
          <Route path="topic/:id" element={<TopicRoute />} />
          <Route path="flow" element={<OpFlowHome />} />
          <Route path="flow/:id" element={<OpFlowPage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="guidelines" element={<GuidelinesPage />} />
          <Route path="evidence" element={<EvidencePage />} />
          <Route path="learn" element={<LearnHome />} />
          <Route path="learn/:track" element={<LearnTrack />} />
          <Route path="decisions" element={<DecisionHome />} />
          <Route path="decisions/:q" element={<DecisionPage />} />
          <Route path="duty" element={<DutyHome />} />
          <Route path="duty/:duty" element={<DutyPage />} />
          <Route path="duty/:duty/:step" element={<DutyStepPage />} />
          <Route path="pathways" element={<PathwaysPage />} />
          <Route path="pathways/:id" element={<PathwayPage />} />
          <Route path="finder" element={<FinderPage />} />
          <Route path="finder/:id" element={<FinderResultPage />} />
          <Route path="tools" element={<ToolsPage />} />
          <Route path="tools/drf-check" element={<DrfCheckTool />} />
          <Route path="tools/xray" element={<XrayTool />} />
          <Route path="tools/rehab-tracker" element={<RehabTracker />} />
          <Route path="tools/:id" element={<CalcPage />} />
          <Route path="videos" element={<VideosPage />} />
          <Route path="checklists" element={<ChecklistsPage />} />
          <Route path="checklists/:id" element={<ChecklistPage />} />
          <Route path="classifications" element={<ClassificationsPage />} />
          <Route path="classifications/:id" element={<ClassificationPage />} />
          <Route path="saved" element={<SavedPage />} />
          <Route path="starred" element={<StarredPage />} />
          <Route path="workspace" element={<WorkspacePage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="team" element={<TeamPage />} />
          <Route path="review" element={<ReviewPage />} />
          <Route path="install" element={<InstallPage />} />
          <Route path="welcome" element={<WelcomePage />} />
          <Route path="ai" element={<AiPage />} />
          <Route path="whats-new" element={<WhatsNewPage />} />
          <Route path="sources" element={<SourcesPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}

/** A page that was merged into another keeps working: its old address opens the page that now holds it. */
function TopicRoute() {
  const { id = '' } = useParams();
  const to = PAGE_REDIRECTS[id];
  return to ? <Navigate to={`/topic/${to}`} replace /> : <TopicPage />;
}
