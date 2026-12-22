import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Eraser } from 'lucide-react';
import { SpotlightReveal } from './SpotlightReveal';

const PROFILE_IMAGE = '/images/profile-cutout.png';

export const Hero: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const [hasDrawn, setHasDrawn] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const resize = () => {
      const rect = section.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.scale(dpr, dpr);
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
      }
    };

    resize();
    window.addEventListener('resize', resize);
    return () => window.removeEventListener('resize', resize);
  }, []);

  const getLocalPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    isDrawingRef.current = true;
    lastPointRef.current = getLocalPoint(e);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !lastPointRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    const pt = getLocalPoint(e);
    ctx.strokeStyle = 'rgba(27, 37, 75, 0.8)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.stroke();

    lastPointRef.current = pt;
    if (!hasDrawn) setHasDrawn(true);
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasDrawn(false);
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-screen min-h-[100dvh] w-full overflow-hidden paper-grid text-[#11131A] selection:bg-[#1B254B] selection:text-white pt-safe pb-safe flex flex-col justify-between"
      aria-label="Hero — Souvik Kundu Design & Engineering"
    >
      {/* Interactive Mouse-Controlled Portrait Cutout */}
      <div className="pointer-events-none opacity-80">
        <SpotlightReveal image={PROFILE_IMAGE} />
      </div>

      {/* Interactive Freehand Ink Canvas (Draw anywhere up here!) */}
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerLeave={handlePointerUp}
        className="absolute inset-0 z-20 w-full h-full cursor-crosshair touch-pan-y"
        aria-label="Interactive ink drawing canvas"
      />

      {/* Main Content */}
      <div className="relative z-30 pointer-events-none flex min-h-screen min-h-[100dvh] flex-col justify-between max-w-5xl mx-auto w-full px-6 sm:px-8 py-24 sm:py-28">
        {/* Top Meta Bar */}
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex flex-wrap items-center justify-between gap-4 text-xs text-[#6B7280]"
        >
          <span className="uppercase tracking-[0.2em] font-medium">
            Souvik Kundu &bull; B.Tech CSE 2028
          </span>
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full bg-white border border-[#E5E2DA] text-[#11131A] shadow-xs">
              CGPA <strong className="text-[#1B254B]">8.84 / 10</strong>
            </span>
            {hasDrawn && (
              <button
                type="button"
                onClick={clearCanvas}
                className="pointer-events-auto inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white hover:bg-[#F3F1EC] text-[#1B254B] border border-[#E5E2DA] transition-colors cursor-pointer shadow-xs"
              >
                <Eraser className="w-3 h-3" />
                <span>Clear ink</span>
              </button>
            )}
          </div>
        </motion.div>

        {/* Center Calligraphic Hero matching @ux_by_ayush reel */}
        <div className="my-auto py-8 max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-script text-2xl sm:text-3xl text-[#525866] mb-1"
          >
            hi, i&apos;m souvik
          </motion.p>

          {/* Self-writing calligraphic "portfolio" */}
          <div className="relative inline-block">
            <motion.h1
              initial={{ opacity: 0, clipPath: 'inset(0 100% 0 0)' }}
              whileInView={{ opacity: 1, clipPath: 'inset(0 0% 0 0)' }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
              className="font-calligraphy text-[5.2rem] sm:text-[7.5rem] md:text-[9rem] leading-[0.9] text-[#1B254B] font-bold tracking-tight select-none"
            >
              portfolio
            </motion.h1>

            {/* Ink flourish beneath "portfolio" */}
            <svg
              viewBox="0 0 420 26"
              fill="none"
              className="w-60 sm:w-80 md:w-96 h-5 mt-1 overflow-visible"
              aria-hidden="true"
            >
              <motion.path
                d="M4 16 C 95 4, 240 22, 412 6"
                stroke="#1B254B"
                strokeWidth="2.4"
                strokeLinecap="round"
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </div>

          <motion.h2
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="mt-5 text-2xl sm:text-4xl font-semibold text-[#11131A] leading-snug tracking-tight"
          >
            I build products people{' '}
            <span className="font-playfair italic font-normal text-[#1B254B]">
              want to use.
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.35 }}
            className="mt-3.5 text-sm sm:text-[15px] text-[#525866] max-w-lg leading-relaxed"
          >
            Computer Science Engineer &amp; full-stack developer. Messy problems in, calm and useful digital interfaces out. Building web apps, AI systems, and real-time software.
          </motion.p>

          {/* Dual Pill CTAs matching reel */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.45 }}
            className="mt-7 flex flex-wrap items-center gap-3 pointer-events-auto"
          >
            <motion.a
              href="#projects"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#11131A] hover:bg-[#1B254B] text-white text-xs sm:text-sm font-medium transition-all shadow-sm"
            >
              <span>See my work</span>
            </motion.a>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full border border-[#D4CFC4] bg-white hover:border-[#1B254B] text-[#11131A] text-xs sm:text-sm font-medium transition-all shadow-xs"
            >
              <span>Let&apos;s talk</span>
              <ArrowUpRight className="w-4 h-4 text-[#1B254B]" />
            </motion.a>
          </motion.div>
        </div>

        {/* Bottom Micro-copy matching reel */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="font-script text-lg sm:text-xl text-[#6B7280]"
        >
          psst... draw anywhere up here, then scroll. the pen keeps going.
        </motion.p>
      </div>
    </section>
  );
};
