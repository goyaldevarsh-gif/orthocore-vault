import { ClassificationsPage } from './pages/Classifications';
import { WhatsNewPage } from './pages/WhatsNew';
import { HashRouter, Route, Routes } from 'react-router-dom';
import { Shell } from './components/Shell';
import { HomePage } from './pages/Home';
import { LibraryPage, DepartmentPage } from './pages/Library';
import { TopicPage } from './pages/Topic';
import { SearchPage } from './pages/Search';
import { BookmarksPage } from './pages/Bookmarks';
import { MorePage, AboutPage, SourcesPage, ProgressPage, NotFound } from './pages/More';
import { SettingsPage } from './pages/Settings';
import { ToolsPage, ToolPage } from './pages/Tools';
import { WorkflowPage } from './pages/Workflow';
import { AiPage } from './pages/Ai';
import { WelcomePage } from './pages/Welcome';
import { TeamPage, ProfilePage } from './pages/Team';

export function App() {
  return (
    <HashRouter>
      <Routes>
        <Route element={<Shell />}>
          <Route index element={<HomePage />} />
          <Route path="library" element={<LibraryPage />} />
          <Route path="dept/:id" element={<DepartmentPage />} />
          <Route path="topic/:id" element={<TopicPage />} />
          <Route path="search" element={<SearchPage />} />
          <Route path="bookmarks" element={<BookmarksPage />} />
          <Route path="more" element={<MorePage />} />
          <Route path="settings" element={<SettingsPage />} />
          <Route path="tools" element={<ToolsPage />} />
          <Route path="tools/:id" element={<ToolPage />} />
          <Route path="workflow/:id" element={<WorkflowPage />} />
          <Route path="ai" element={<AiPage />} />
          <Route path="welcome" element={<WelcomePage />} />
          <Route path="team" element={<TeamPage />} />
          <Route path="profile" element={<ProfilePage />} />
          <Route path="progress" element={<ProgressPage />} />
          <Route path="sources" element={<SourcesPage />} />
          <Route path="classifications" element={<ClassificationsPage />} />
          <Route path="whats-new" element={<WhatsNewPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </HashRouter>
  );
}
