import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Layout from '@/components/layout';
import HomePage from '@/pages/home';
import SearchPage from '@/pages/search';
import ProjectsPage from '@/pages/projects';
import ProjectDetailPage from '@/pages/project-detail';
import DashboardPage from '@/pages/dashboard';
import { ThemeProvider } from '@/components/theme-provider';

// Placeholder for Challenges Page if not explicitly defined yet, 
// or we can reuse the search page filtered for challenges
const ChallengesPage = () => <div className="p-10 text-center">Challenges Page Coming Soon</div>;

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <Router>
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:id" element={<ProjectDetailPage />} />
            <Route path="/challenges" element={<ChallengesPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
          </Routes>
        </Layout>
      </Router>
    </ThemeProvider>
  );
}

export default App;
