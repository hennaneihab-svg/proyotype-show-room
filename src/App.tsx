import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CustomCursor } from './components/ui/CustomCursor';
import { HomePage } from './pages/HomePage';
import { ModelDetailPage } from './pages/ModelDetailPage';
import { useSmoothScroll } from './hooks/useSmoothScroll';

// Page transition wrapper
const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
  >
    {children}
  </motion.div>
);

// Animated routes component (needs to be inside BrowserRouter)
const AnimatedRoutes: React.FC = () => {
  const location = useLocation();
  useSmoothScroll();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route
          path="/"
          element={
            <PageTransition>
              <HomePage />
            </PageTransition>
          }
        />
        <Route
          path="/model/:id"
          element={
            <PageTransition>
              <ModelDetailPage />
            </PageTransition>
          }
        />
        {/* Fallback */}
        <Route
          path="*"
          element={
            <PageTransition>
              <div className="min-h-screen flex items-center justify-center bg-background">
                <div className="text-center">
                  <p className="font-display text-8xl text-gold/20 mb-4">404</p>
                  <p className="font-display text-3xl text-white/40 mb-8">PAGE INTROUVABLE</p>
                  <a href="/" className="text-gold hover:underline underline-offset-4 text-sm tracking-widest">
                    ← Retour à l'accueil
                  </a>
                </div>
              </div>
            </PageTransition>
          }
        />
      </Routes>
    </AnimatePresence>
  );
};

function App() {
  return (
    <BrowserRouter>
      {/* Custom cursor (desktop only) */}
      <div className="hidden md:block">
        <CustomCursor />
      </div>

      {/* Global cursor: none on desktop */}
      <style>{`
        @media (min-width: 768px) {
          * { cursor: none !important; }
        }
      `}</style>

      <Navbar />

      <main>
        <AnimatedRoutes />
      </main>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
