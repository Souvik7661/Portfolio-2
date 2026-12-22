import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useSpring, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowDown, RotateCcw } from 'lucide-react';

export const IntroVideo: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const ambientVideoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();

  // Approach B: Cinematic Gateway State
  const [hasEntered, setHasEntered] = useState(false);
  const [isEnded, setIsEnded] = useState(false);

  // Scroll Progress Hook for smooth transition into main screen
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 26,
    restDelta: 0.001,
  });

  // Dynamic Scroll Transforms: Smooth scaling and depth handoff into Hero
  const videoScale = useTransform(
    smoothProgress,
    [0, 0.45, 0.85, 1],
    prefersReducedMotion ? [1, 1, 1, 1] : [1, 0.96, 0.78, 0.65]
  );

  const videoY = useTransform(
    smoothProgress,
    [0, 0.6, 1],
    prefersReducedMotion ? [0, 0, 0] : [0, -10, -32]
  );

  const videoBorderRadius = useTransform(
    smoothProgress,
    [0, 0.35, 1],
    [16, 24, 38]
  );

  const videoOpacity = useTransform(
    smoothProgress,
    [0, 0.75, 0.95],
    [1, 1, 0]
  );

  // Disable browser scroll restoration to prevent landing halfway down on reload
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  // Direct User Activation: Launches unmuted video from 0:00 with full sound
  const handleEnter = () => {
    // Ensure viewport is at top of intro section so opacity is 100% and in view
    if (window.scrollY > 0) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
    setHasEntered(true);
    const video = videoRef.current;
    if (!video) return;
    video.muted = false;
    video.volume = 1.0;
    video.currentTime = 0;
    const playPromise = video.play();
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        console.warn('Playback error fallback to muted:', err);
        video.muted = true;
        video.play().catch(() => {});
      });
    }

    // Only play ambient background video on desktop/tablets (saves 50% GPU on mobile)
    if (ambientVideoRef.current && window.innerWidth >= 768) {
      ambientVideoRef.current.muted = true;
      ambientVideoRef.current.currentTime = 0;
      ambientVideoRef.current.play().catch(() => {});
    }
  };

  // Keyboard shortcut: Press Enter or Space to enter
  useEffect(() => {
    if (hasEntered) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleEnter();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [hasEntered]);

  // Video playback listeners
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const handleTimeUpdate = () => {
      const v = videoRef.current;
      if (!v) return;
      if (ambientVideoRef.current && Math.abs(ambientVideoRef.current.currentTime - v.currentTime) > 0.35) {
        ambientVideoRef.current.currentTime = v.currentTime;
      }
      if ((v.duration && v.currentTime >= v.duration - 0.35) || v.currentTime >= 9.4 || v.ended) {
        setIsEnded(true);
      }
    };

    const handleEnded = () => {
      setIsEnded(true);
    };

    const handlePlay = () => {
      if (ambientVideoRef.current && ambientVideoRef.current.paused && window.innerWidth >= 768) {
        ambientVideoRef.current.play().catch(() => {});
      }
    };

    const handlePause = () => {
      if (ambientVideoRef.current && !ambientVideoRef.current.paused) {
        ambientVideoRef.current.pause();
      }
    };

    video.addEventListener('timeupdate', handleTimeUpdate, { passive: true });
    video.addEventListener('ended', handleEnded);
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
    };
  }, []);

  // Pause video when scrolled past to Hero to save mobile battery & resources
  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (val) => {
      const video = videoRef.current;
      if (!video) return;
      if (val >= 0.92) {
        if (!video.paused) video.pause();
      } else if (hasEntered && !isEnded && video.paused) {
        video.play().catch(() => {});
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress, hasEntered, isEnded]);

  // Replay Video from start with full audio
  const handleReplay = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    const video = videoRef.current;
    if (!video) return;
    setIsEnded(false);
    video.currentTime = 0;
    video.muted = false;
    video.volume = 1.0;
    if (ambientVideoRef.current && window.innerWidth >= 768) {
      ambientVideoRef.current.currentTime = 0;
      ambientVideoRef.current.play().catch(() => {});
    }
    video.play().catch(() => {});
  };

  // Smooth scroll into main screen (#hero)
  const scrollToHero = () => {
    const heroEl = document.getElementById('hero');
    if (heroEl) {
      heroEl.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo({ top: window.innerHeight * 1.5, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="intro"
      ref={containerRef}
      className="relative w-full h-[150vh] sm:h-[180vh] paper-grid text-[#11131A] selection:bg-[#1B254B] selection:text-white"
      aria-label="Welcome Screen — Souvik Kundu"
    >
      {/* ── STICKY FULLSCREEN VIEWPORT: Welcoming Screen ── */}
      <div className="sticky top-0 h-screen h-[100dvh] w-full flex items-center justify-center overflow-hidden p-0 paper-grid">

        {/* ── PAPER & INK GATEWAY OVERLAY ── */}
        <AnimatePresence>
          {!hasEntered && (
            <motion.div
              key="cinematic-gate"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 1.03 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 z-50 flex items-center justify-center p-4 sm:p-8 paper-grid select-none"
            >
              {/* Subtle Paper Vignette */}
              <div
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'radial-gradient(circle at 50% 45%, rgba(27,37,75,0.05) 0%, rgba(250,248,244,0.85) 60%, #FAF8F4 100%)',
                }}
              />

              {/* Gate Center Showcase & CTA */}
              <div className="relative z-10 flex flex-col items-center text-center px-4 max-w-sm sm:max-w-md mx-auto">
                {/* Central Brand Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="mb-5 relative"
                >
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full p-1 bg-white border border-[#1B254B]/25 shadow-[0_12px_30px_rgba(27,37,75,0.12)]">
                    <img
                      src="/images/logo.png"
                      alt="Souvik Kundu"
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                </motion.div>

                {/* Subtitle */}
                <p className="text-[11px] sm:text-xs font-semibold text-[#6B7280] tracking-[0.22em] uppercase mb-2">
                  CREATIVE DEVELOPER &bull; CSE 2028
                </p>

                {/* Main Welcome Heading */}
                <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight text-[#11131A] mb-6">
                  Souvik{' '}
                  <span className="font-calligraphy text-[1.22em] text-[#1B254B] font-bold">
                    Kundu
                  </span>
                </h2>

                {/* Primary Enter Button */}
                <motion.button
                  id="enter-btn"
                  onClick={handleEnter}
                  initial={{ opacity: 0, scale: 0.92 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: 0.15 }}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="relative group inline-flex items-center gap-2.5 sm:gap-3 overflow-hidden bg-[#11131A] hover:bg-[#1B254B] px-8 py-3.5 sm:px-9 sm:py-4 rounded-full text-white text-xs sm:text-sm font-medium tracking-wide cursor-pointer shadow-[0_14px_30px_rgba(27,37,75,0.18)] transition-all duration-300 touch-manipulation"
                >
                  <span className="relative">Click to enter</span>
                  <ArrowRight size={15} className="relative group-hover:translate-x-1 transition-transform" />
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── PAPER AMBIENT ATMOSPHERE BEHIND VIDEO ── */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0 paper-grid">
          <video
            ref={ambientVideoRef}
            src="/intro.mp4"
            playsInline
            muted
            loop={false}
            aria-hidden="true"
            className="hidden md:block absolute inset-0 w-full h-full object-cover blur-3xl opacity-15 scale-105 pointer-events-none"
          />
        </div>

        {/* ── INTRO VIDEO FRAME (TAPED STATIONERY CARD) ── */}
        <motion.div
          style={{
            scale: videoScale,
            y: videoY,
            borderRadius: videoBorderRadius,
            opacity: videoOpacity,
          }}
          onClick={handleReplay}
          className="relative z-20 flex items-center justify-center select-none cursor-pointer"
        >
          <div className="relative aspect-[9/16] rounded-2xl md:rounded-3xl border border-[#E5E2DA] overflow-hidden shadow-[0_24px_60px_rgba(27,37,75,0.18)] bg-black flex items-center justify-center h-[86dvh] sm:h-[88vh] md:h-[90vh] max-h-[820px] max-w-[96vw] sm:max-w-none p-1.5 bg-white">
            <div className="w-full h-full rounded-xl md:rounded-2xl overflow-hidden bg-black">
              <video
                id="main-intro-video"
                ref={videoRef}
                src="/intro.mp4"
                poster="/images/intro-poster.jpg"
                playsInline
                preload="auto"
                className="h-full w-full object-cover pointer-events-none"
              />
            </div>
          </div>
        </motion.div>

        {/* ── ACTION WHEN VIDEO FINISHES ── */}
        {isEnded && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-6 sm:bottom-10 inset-x-0 z-40 flex flex-col sm:flex-row items-center justify-center gap-3 px-4 pointer-events-auto"
          >
            <button
              onClick={scrollToHero}
              className="cursor-pointer group inline-flex items-center gap-2.5 px-7 py-3 sm:py-3.5 rounded-full bg-[#11131A] hover:bg-[#1B254B] text-white text-xs sm:text-sm font-medium tracking-wide shadow-[0_12px_28px_rgba(27,37,75,0.22)] transition-all touch-manipulation"
              aria-label="Explore Portfolio"
            >
              <span>Explore Portfolio</span>
              <ArrowDown size={15} className="group-hover:translate-y-0.5 transition-transform animate-bounce" />
            </button>

            <button
              onClick={handleReplay}
              className="cursor-pointer inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-[#F3F1EC] text-[#11131A] text-xs font-medium border border-[#D4CFC4] shadow-sm transition-all touch-manipulation"
              aria-label="Replay intro video"
            >
              <RotateCcw size={13} />
              <span>Replay</span>
            </button>
          </motion.div>
        )}

      </div>
    </section>
  );
};
