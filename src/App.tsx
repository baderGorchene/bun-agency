import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Work from './pages/Work';
import CaseStudyDetail from './pages/CaseStudyDetail';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';
import NotFound from './pages/NotFound';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="services" element={<Services />} />
            <Route path="services/:slug" element={<ServiceDetail />} />
            <Route path="work" element={<Work />} />
            <Route path="work/:slug" element={<CaseStudyDetail />} />
            <Route path="pricing" element={<Pricing />} />
            <Route path="contact" element={<Contact />} />
            <Route path="portfolio" element={<Navigate to="/work" replace />} />
            <Route path="projects" element={<Navigate to="/work" replace />} />
            <Route path="case-studies" element={<Navigate to="/work" replace />} />
            <Route path="quote" element={<Navigate to="/pricing" replace />} />
            <Route path="book" element={<Navigate to="/contact" replace />} />
            <Route path="services/video" element={<Navigate to="/services/video-creation" replace />} />
            <Route path="services/aeo" element={<Navigate to="/services/ai-search-aeo" replace />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </MotionConfig>
  );
}
