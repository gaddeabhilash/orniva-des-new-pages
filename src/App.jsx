import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useEffect, lazy, Suspense } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { FaWhatsapp } from 'react-icons/fa';
import { motion } from 'framer-motion';
import { useSanityData } from './hooks/useSanityData';
import { SITE_SETTINGS_QUERY } from './lib/queries';
import { SITE_SETTINGS_FALLBACK } from './lib/fallbacks';

// ── Eagerly load Home (landing page — must be instant) ──
import Home from './pages/Home';

// ── Lazy load all other routes (code-split into separate chunks) ──
const Projects = lazy(() => import('./pages/Projects'));
const ProjectDetail = lazy(() => import('./pages/ProjectDetail'));
const Services = lazy(() => import('./pages/Services'));
const About = lazy(() => import('./pages/About'));
const Contact = lazy(() => import('./pages/Contact'));
const CostCalculator = lazy(() => import('./pages/CostCalculator'));
const ExploreDesigns = lazy(() => import('./pages/ExploreDesigns'));
const StudioPage = lazy(() => import('./pages/StudioPage'));

const NotFound = lazy(() => import('./pages/NotFound'));

// Minimal loading fallback — invisible to avoid CLS
const PageLoader = () => (
  <div
    style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
    aria-busy="true"
    aria-label="Loading page"
  >
    <div style={{ width: 32, height: 32, border: '2px solid #C5A47E', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 0.7s linear infinite' }} />
    <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
  </div>
);

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppContent() {
  const { pathname } = useLocation();
  const isExplorePage = pathname === '/explore-designs';
  const isStudioPage = pathname.startsWith('/studio');
  const hideChrome = isExplorePage || isStudioPage;
  const siteSettings = useSanityData(SITE_SETTINGS_QUERY, SITE_SETTINGS_FALLBACK);
  const whatsappUrl = siteSettings?.whatsappUrl || SITE_SETTINGS_FALLBACK.whatsappUrl;

  return (
    <div className={`flex flex-col min-h-screen ${isExplorePage ? 'bg-[#e5e5e5]' : 'bg-secondary/30'}`}>
      {!hideChrome && <Navbar />}
      <main className="flex-grow">
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/services" element={<Services />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/calculator" element={<CostCalculator />} />
            <Route path="/explore-designs" element={<ExploreDesigns />} />
            <Route path="/studio/*" element={<StudioPage />} />

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {!hideChrome && <Footer />}

      {/* Floating Contact Buttons (Independently Draggable) */}
      {!hideChrome && (
        <>
          {/* Floating WhatsApp Button */}
          <motion.div
            drag
            dragMomentum={false}
            className="fixed bottom-24 right-7 z-50 cursor-grab active:cursor-grabbing"
            style={{ touchAction: 'none' }}
          >
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Orniva Design Studio on WhatsApp"
              className="group flex items-center bg-[#25D366] text-white p-3 rounded-full shadow-[0_4px_14px_0_rgba(37,211,102,0.39)] hover:shadow-[0_6px_20px_rgba(37,211,102,0.23)] hover:bg-[#20bd5a] transition-all duration-300 ease-in-out w-[56px] h-[56px] md:hover:w-[240px] overflow-hidden pointer-events-auto"
              draggable="false" // Prevent native browser link dragging which conflicts with framer-motion drag
            >
              <div className="flex items-center justify-center shrink-0 w-8 h-8" aria-hidden="true">
                <FaWhatsapp size={30} className="text-white shrink-0 drop-shadow-sm" />
              </div>
              <div className="flex flex-col whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 ml-3" aria-hidden="true">
                <span className="font-bold text-sm leading-tight tracking-wide">WhatsApp Us</span>
                <span className="text-[11px] font-medium opacity-90 leading-tight mt-0.5">Quick Design Consultation</span>
              </div>
            </a>
          </motion.div>

          {/* Floating Tawk.to Live Chat Button */}
          <motion.div
            drag
            dragMomentum={false}
            className="fixed bottom-[160px] right-7 z-50 cursor-grab active:cursor-grabbing"
            style={{ touchAction: 'none' }}
          >
            <button
              onClick={() => window.Tawk_API && window.Tawk_API.toggle()}
              aria-label="Open Live Chat"
              className="group flex items-center bg-accent text-white p-3 rounded-full shadow-[0_4px_14px_0_rgba(197,164,126,0.39)] hover:shadow-[0_6px_20px_rgba(197,164,126,0.3)] hover:bg-[#b08d65] transition-all duration-300 ease-in-out w-[56px] h-[56px] md:hover:w-[240px] overflow-hidden pointer-events-auto"
            >
              <div className="flex items-center justify-center shrink-0 w-8 h-8" aria-hidden="true">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>
              </div>
              <div className="flex flex-col whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300 ml-3 text-left" aria-hidden="true">
                <span className="font-bold text-sm leading-tight tracking-wide text-black">Chat Bot</span>
                <span className="text-[11px] font-medium opacity-90 leading-tight mt-0.5 text-black">Ask us anything</span>
              </div>
            </button>
          </motion.div>
        </>
      )}
      <Analytics />
      <SpeedInsights />
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <AppContent />
    </Router>
  );
}
export default App;
