import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import Nav from './Nav';
import CursorDot from './CursorDot';
import PageLoader from './PageLoader';
import Footer from './Footer';
import Home from './route/Home';
import AdminPortal from './route/AdminPortal';

// Register ScrollTrigger globally
gsap.registerPlugin(ScrollTrigger);
gsap.defaults({ force3D: true });

function App() {
  const [revealStarted, setRevealStarted] = useState(false);
  const [loaderFinished, setLoaderFinished] = useState(false);
  const [showAdminPortal, setShowAdminPortal] = useState(false);

  // --------------------------------------------------------
  // THE LENIS & GSAP ENGINE (UPDATED FOR MAXIMUM SMOOTHNESS)
  // --------------------------------------------------------
  useEffect(() => {
    // 1. HARD LOCK NATIVE SCROLL (Bulletproof fallback)
    document.body.style.overflow = 'hidden';

    const lenis = new Lenis({
      lerp: 0.08,
      wheelMultiplier: 0.8,
      smoothWheel: true,
      smoothTouch: false,
    });

    window.lenis = lenis;

    // 2. PAUSE THE LENIS ENGINE IMMEDIATELY
    lenis.stop();

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    let resizeTimer;
    const resizeObserver = new ResizeObserver(() => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => ScrollTrigger.refresh(), 150);
    });
    resizeObserver.observe(document.body);

    return () => {
      clearTimeout(resizeTimer);
      lenis.destroy();
      delete window.lenis;
      gsap.ticker.remove(updateLenis);
      resizeObserver.disconnect();
    };
  }, []);

  // --------------------------------------------------------
  // WATCH FOR LOADER COMPLETION
  // --------------------------------------------------------
  useEffect(() => {
    if (loaderFinished) {
      // 3. UNLOCK NATIVE SCROLL AND RESTART LENIS
      document.body.style.overflow = '';
      if (window.lenis) {
        window.lenis.start();
      }
      ScrollTrigger.refresh();
    }
  }, [loaderFinished]);

  if (showAdminPortal) {
    return (
      <>
        <CursorDot />
        <AdminPortal
          onBack={() => {
            setShowAdminPortal(false);
            if (window.lenis) {
              window.lenis.start();
            }
            setTimeout(() => ScrollTrigger.refresh(), 100);
          }}
        />
      </>
    );
  }

  return (
    <>
      <CursorDot />
      <PageLoader
        targetSelector="#hero-reveal-frame"
        onRevealStart={() => setRevealStarted(true)}
        onComplete={() => setLoaderFinished(true)}
      />
      <Nav
        loaderFinished={loaderFinished}
        onAdminLoginClick={() => {
          if (window.lenis) {
            window.lenis.stop();
          }
          document.body.style.overflow = '';
          setShowAdminPortal(true);
        }}
      />
      <Home revealStarted={revealStarted} loaderFinished={loaderFinished} />
      <Footer />
    </>
  )
}

export default App;