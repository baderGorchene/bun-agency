import { Routes, Route } from 'react-router';
import { MotionConfig } from 'motion/react';
import Layout from './components/Layout';
import Home from './pages/Home';
import Services from './pages/Services';
import ServiceDetail from './pages/ServiceDetail';
import Work from './pages/Work';
import CaseStudyDetail from './pages/CaseStudyDetail';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';
import Market from './pages/Market';
import NotFound from './pages/NotFound';
import { MARKETS } from './data/site';

/** The router around this sets the language prefix as its basename, so links stay prefix-free. */
export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:slug" element={<ServiceDetail />} />
          <Route path="work" element={<Work />} />
          <Route path="work/:slug" element={<CaseStudyDetail />} />
          <Route path="pricing" element={<Pricing />} />
          <Route path="contact" element={<Contact />} />
          <Route path={MARKETS.france.path} element={<Market id="france" />} />
          <Route path={MARKETS.tunisie.path} element={<Market id="tunisie" />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </MotionConfig>
  );
}
