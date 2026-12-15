import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import { ToastProvider } from './components/Toast.jsx';
import Home from './pages/Home.jsx';
import Projects from './pages/Projects.jsx';
import Freelance from './pages/Freelance.jsx';
import Status from './pages/Status.jsx';
import Stats from './pages/Stats.jsx';
import Playground from './pages/Playground.jsx';
import Legal from './pages/Legal.jsx';
import LegalDocument from './pages/LegalDocument.jsx';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname]);

  return null;
}

export default function App() {
  const { pathname } = useLocation();

  return (
    <ToastProvider>
      <a className="skip-link" href="#contenu">
        Aller au contenu
      </a>
      <ScrollToTop />
      <Header />
      <main id="contenu" key={pathname} className="page">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/freelance" element={<Freelance />} />
          <Route path="/status" element={<Status />} />
          <Route path="/stats" element={<Stats />} />
          <Route path="/playground" element={<Playground />} />
          <Route path="/legal" element={<Legal />} />
          <Route path="/legal/:slug" element={<LegalDocument />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </ToastProvider>
  );
}
