import { useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { useApp } from './store';
import Layout from './components/Layout';
import Login from './pages/Login';
import Home from './pages/Home';
import Modul from './pages/Modul';
import Media from './pages/Media';
import Quiz from './pages/Quiz';
import Profil from './pages/Profil';
import About from './pages/About';
import Glosarium from './pages/Glosarium';
import { OnboardingRoute } from './pages/Onboarding';

const ONBOARD_KEY = 'kader-siaga-tbc-onboarding-v1';

function LoadingScreen() {
  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 flex items-center justify-center px-4">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl px-6 py-5 shadow-sm text-center">
        <div className="w-10 h-10 mx-auto rounded-full border-2 border-teal-200 border-t-teal-600 animate-spin" />
        <p className="mt-3 text-sm font-medium text-slate-700 dark:text-slate-200">Memuat sesi akun...</p>
      </div>
    </div>
  );
}

function Protected() {
  const { state, authReady } = useApp();
  if (!authReady) return <LoadingScreen />;
  if (!state.session?.loggedIn) return <Navigate to="/login" replace />;
  return <Layout />;
}

function PublicOnly({ children }: { children: React.ReactNode }) {
  const { state, authReady } = useApp();
  if (!authReady) return <LoadingScreen />;
  if (state.session?.loggedIn) return <Navigate to="/" replace />;
  return <>{children}</>;
}

export default function App() {
  const [onboarded, setOnboarded] = useState(() => {
    try { return localStorage.getItem(ONBOARD_KEY) === 'done'; } catch { return false; }
  });
  const nav = useNavigate();

  const finishOnboarding = () => {
    try { localStorage.setItem(ONBOARD_KEY, 'done'); } catch {}
    setOnboarded(true);
    nav('/', { replace: true });
  };

  return (
    <Routes>
      <Route
        path="/onboarding"
        element={onboarded ? <OnboardingRoute onDone={() => nav('/', { replace: true })} defaultSlide={1} previewMode /> : <OnboardingRoute onDone={finishOnboarding} defaultSlide={0} />}
      />
      <Route
        path="/login"
        element={
          !onboarded ? <Navigate to="/onboarding" replace /> : <PublicOnly><Login /></PublicOnly>
        }
      />
      <Route
        element={!onboarded ? <Navigate to="/onboarding" replace /> : <Protected />}
      >
        <Route path="/" element={<Home />} />
        <Route path="/modul" element={<Modul />} />
        <Route path="/modul/:id" element={<Modul />} />
        <Route path="/media" element={<Media />} />
        <Route path="/kuis" element={<Quiz />} />
        <Route path="/profil" element={<Profil />} />
        <Route path="/tentang" element={<About />} />
        <Route path="/panduan" element={<Glosarium />} />
      </Route>
      <Route path="*" element={<Navigate to={onboarded ? '/' : '/onboarding'} replace />} />
    </Routes>
  );
}
