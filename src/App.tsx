import { lazy } from 'react';
import { Routes, Route } from 'react-router';
import { LazyMotion, MotionConfig, domAnimation } from 'motion/react';
import Layout from './components/Layout';
import { MARKETS, PRICE_GUIDE } from './data/site';

const Home = lazy(() => import('./pages/Home'));
const Services = lazy(() => import('./pages/Services'));
const ServiceDetail = lazy(() => import('./pages/ServiceDetail'));
const Pricing = lazy(() => import('./pages/Pricing'));
const Contact = lazy(() => import('./pages/Contact'));
const Market = lazy(() => import('./pages/Market'));
const PriceGuide = lazy(() => import('./pages/PriceGuide'));
const NotFound = lazy(() => import('./pages/NotFound'));

/**
 * The router around this sets the language prefix as its basename, so links stay prefix-free.
 * `strict` makes a full `motion.*` component throw: use `m.*`, which keeps the download small.
 */
export default function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="services" element={<Services />} />
            <Route path="services/:slug" element={<ServiceDetail />} />
            <Route path="pricing" element={<Pricing />} />
            <Route path="contact" element={<Contact />} />
            <Route path={MARKETS.france.path} element={<Market id="france" />} />
            <Route path={MARKETS.tunisie.path} element={<Market id="tunisie" />} />
            <Route path={PRICE_GUIDE.path} element={<PriceGuide />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </MotionConfig>
    </LazyMotion>
  );
}
