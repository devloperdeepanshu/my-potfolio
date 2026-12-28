import React, { useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Preloader from './components/common/Preloader';
import CustomCursor from './components/common/CustomCursor';
import SmoothScroll from './components/common/SmoothScroll';
import ScrollProgress from './components/common/ScrollProgress';
import HomePage from './pages/HomePage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import NotFoundPage from './pages/NotFoundPage';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}  x
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      >
        <Routes location={location}>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects/:slug" element={<ProjectDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  );
}

function App() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <SmoothScroll />
        <ScrollProgress />
        <div className="relative min-h-screen bg-[#070709] text-zinc-100">
          {/* Subtle tactile film grain overlay */}
          <div className="grain-overlay" aria-hidden="true" />

          {/* Custom desktop magnetic cursor */}
          <CustomCursor />

          {/* Fast editorial loading curtain (runs once on initial entry) */}
          {!introDone ? <Preloader onComplete={() => setIntroDone(true)} /> : null}

          <Navbar />
          <AnimatedRoutes />
          <Footer />
        </div>
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
