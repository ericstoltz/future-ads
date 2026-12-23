import * as React from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { useInitializeTheming } from "./utils/Theming";
import { useInitializeStore } from "./utils/Store";
import { TransitionProvider } from './utils/PageTransition';
import PlanningPage from './pages/PlanningPage';
import GoalsPage from './pages/GoalsPage';
import GeneratingPage from './pages/GeneratingPage';
import CampaignPage from './pages/CampaignPage';
import SpringCampaignPage from './pages/SpringCampaignPage';
import LaunchCampaignPage from './pages/LaunchCampaignPage';
import CoverPage from './pages/CoverPage';
import NewsfeedPage from './pages/NewsfeedPage';
import MediaPlanPage from './pages/MediaPlanPage';
import SelectMediaPlanPage from './pages/SelectMediaPlanPage';
import MediaPlanningPage from './pages/MediaPlanningPage';
import PerformancePage from './pages/PerformancePage';
import './pages/CoverPage.css';

const KEY_MAP: Record<string, { key: string; path: string }> = {
  '1': { key: '1', path: '/1-newsfeed' },
  '2': { key: '2', path: '/2-media-plan' },
  '3': { key: '3', path: '/6-plan' },
  '4': { key: '4', path: '/4-review' },
  '5': { key: '5', path: '/5-performance' },
  '6': { key: '6', path: '/7-goal' },
  '7': { key: '7', path: '/3-generation' },
  '0': { key: 'M', path: '/' },
  'm': { key: 'M', path: '/' },
  'M': { key: 'M', path: '/' },
  'r': { key: 'M', path: '/' },
  'R': { key: 'M', path: '/' },
};

function GlobalKeyNav({ onTrigger }: { onTrigger: (entry: { key: string; path: string }) => void }) {
  React.useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      const entry = KEY_MAP[e.key];
      if (entry) onTrigger(entry);
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onTrigger]);
  return null;
}

function AppInner() {
  const navigate = useNavigate();
  const [flash, setFlash] = React.useState<string | null>(null);

  const handleTrigger = React.useCallback((entry: { key: string; path: string }) => {
    setFlash(entry.key);
    setTimeout(() => {
      setFlash(null);
      navigate(entry.path);
    }, 550);
  }, [navigate]);

  return (
    <>
      <GlobalKeyNav onTrigger={handleTrigger} />
      <Routes>
        <Route path="/" element={<CoverPage onTrigger={handleTrigger} />} />
        <Route path="/1-newsfeed" element={<NewsfeedPage />} />
        <Route path="/2-media-plan" element={<MediaPlanPage />} />
        <Route path="/media-planning" element={<MediaPlanningPage />} />
        <Route path="/3-select-plan" element={<SelectMediaPlanPage />} />
        <Route path="/3-generation" element={<GeneratingPage />} />
        <Route path="/4-review" element={<CampaignPage />} />
        <Route path="/4-review-spring" element={<SpringCampaignPage />} />
        <Route path="/4-review-launch" element={<LaunchCampaignPage />} />
        <Route path="/5-performance" element={<PerformancePage />} />
        <Route path="/6-plan" element={<PlanningPage />} />
        <Route path="/7-goal" element={<GoalsPage />} />
      </Routes>
      {flash && (
        <div className="cover-key-overlay">
          <div className="cover-key-badge-large">{flash}</div>
        </div>
      )}
    </>
  );
}

export default function App() {
  useInitializeTheming('Walmart', ['Walmart'] as const);
  useInitializeStore();

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <TransitionProvider>
        <AppInner />
      </TransitionProvider>
    </BrowserRouter>
  );
}
