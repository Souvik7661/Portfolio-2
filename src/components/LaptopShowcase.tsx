import React, { useRef, useEffect } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

export const LaptopShowcase: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(containerRef, { amount: 0.4 });

  // Play the silent laptop-opening animation when scrolled into view
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (prefersReducedMotion) {
      video.pause();
      if (video.readyState >= 1) {
        video.currentTime = Math.max(0, (video.duration || 3) - 0.1);
      }
      return;
    }

    if (isInView) {
      video.currentTime = 0;
      video.muted = true;
      video.play().catch(() => {});
    } else {
      video.pause();
    }
  }, [isInView, prefersReducedMotion]);

  return (
    <section
      ref={containerRef}
      aria-label="Welcome to My Portfolio — Laptop Showcase"
      className="relative py-20 sm:py-28 bg-[#FAF8F4] border-t border-[#E5E2DA] overflow-hidden flex flex-col items-center justify-center min-h-screen"
    >
      <div className="relative z-10 max-w-4xl mx-auto px-4 w-full flex flex-col items-center justify-center">
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24, scale: 0.97, rotate: -1.5 }}
          whileInView={{ opacity: 1, y: 0, scale: 1, rotate: -0.75 }}
          whileHover={{ rotate: 0, scale: 1.01 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full max-w-[460px] sm:max-w-[520px] aspect-[4/5] rounded-2xl sm:rounded-3xl overflow-hidden border border-[#E5E2DA] bg-white p-2 shadow-[0_24px_60px_rgba(27,37,75,0.12)]"
        >
          {/* Masking tape accent matching reel stationery */}
          <div
            aria-hidden="true"
            className="masking-tape absolute -top-2 left-1/2 -translate-x-1/2 w-24 h-6 rounded-sm -rotate-2 z-20 pointer-events-none"
          />

          <div className="w-full h-full rounded-xl sm:rounded-2xl overflow-hidden bg-black">
            <video
              ref={videoRef}
              src="/laptop-welcome.mp4"
              poster="/images/laptop-welcome-poster.jpg"
              playsInline
              muted
              preload="auto"
              className="w-full h-full object-cover object-center pointer-events-none"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};
