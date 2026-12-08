import { Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { Navbar } from './components/layout/Navbar.jsx';
import { Footer } from './components/layout/Footer.jsx';
import { PageShell } from './components/layout/PageShell.jsx';
import { HomePage } from './pages/HomePage.jsx';
import { ServicesPage } from './pages/ServicesPage.jsx';
import { WorkOverviewPage } from './pages/WorkOverviewPage.jsx';
import { CategoryPage } from './pages/CategoryPage.jsx';
import { ProjectDetailPage } from './pages/ProjectDetailPage.jsx';
import { AboutPage } from './pages/AboutPage.jsx';
import { ContactPage } from './pages/ContactPage.jsx';
import { NotFoundPage } from './pages/NotFoundPage.jsx';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100dvh' }}>
        <Navbar />
        <PageShell>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/services" element={<ServicesPage />} />
            <Route path="/work" element={<WorkOverviewPage />} />
            <Route path="/work/:category" element={<CategoryPage />} />
            <Route path="/project/:slug" element={<ProjectDetailPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </PageShell>
        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
