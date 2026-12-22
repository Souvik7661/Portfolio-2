import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  motion,
  useScroll,
  useVelocity,
  useReducedMotion,
} from 'framer-motion';

interface PenState {
  x: number;
  y: number;
  visible: boolean;
  speedTilt: number;
}

/**
 * 1:1 Scroll-Synced 3D Fountain Pen & Continuous Ink Line.
 *
 * Syncs directly to the user's scroll position (no spring rubber-banding)
 * and keeps path proportions compact so the pen moves at the exact calm
 * pace of the user's scrolling—never racing across the screen.
 */
export const FountainPenOverlay: React.FC<{
  containerRef: React.RefObject<HTMLDivElement | null>;
}> = ({ containerRef }) => {
  const prefersReducedMotion = useReducedMotion();
  const pathRef = useRef<SVGPathElement>(null);

  const [dims, setDims] = useState({ width: 1200, height: 4000 });
  const [pathD, setPathD] = useState('');
  const [pen, setPen] = useState<PenState>({
    x: 0,
    y: 0,
    visible: false,
    speedTilt: 0,
  });
  const [isScrolling, setIsScrolling] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 55%', 'end 92%'],
  });

  const scrollVelocity = useVelocity(scrollYProgress);

  // Build exact document-space SVG path aligned 1:1 with section vertical positions
  const rebuildPath = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    if (w === 0 || h === 0) return;

    setDims({ width: w, height: h });

    const getRelTop = (id: string, fallbackPct: number) => {
      const el = document.getElementById(id);
      if (!el) return h * fallbackPct;
      return el.getBoundingClientRect().top - rect.top;
    };

    const isMobile = w < 640;

    if (isMobile) {
      // Mobile: clean vertical ink line down the right margin (1:1 with scroll)
      const rx = w - 14;
      const startY = Math.max(80, getRelTop('hero', 0.02) + 110);
      const endY = Math.min(h - 60, getRelTop('contact', 0.88) + 240);
      setPathD(`M ${rx} ${startY} L ${rx} ${endY}`);
      return;
    }

    // Desktop: calm, proportional path down the left margin with gentle heading kicks
    // (avoids oversized horizontal detours so pen speed matches user scroll speed 1:1)
    const leftMargin = Math.max(24, Math.min(58, w * 0.04));
    const contentLeft = Math.max(leftMargin + 36, (w - 1024) / 2 + 24);
    const contentRight = Math.min(w - 36, contentLeft + Math.min(976, w - contentLeft * 2));

    const heroY = getRelTop('hero', 0.0) + 340;
    const aboutY = getRelTop('about', 0.22) + 165;
    const resumeY = getRelTop('resume', 0.38) + 165;
    const servicesY = getRelTop('services', 0.54) + 165;
    const projectsY = getRelTop('projects', 0.68) + 165;
    const githubY = getRelTop('github', 0.8) + 165;
    const contactY = getRelTop('contact', 0.9) + 190;

    const d = [
      // Hero: gentle curve out to left margin
      `M ${Math.min(w * 0.32, contentLeft + 180)} ${heroY}`,
      `C ${contentLeft + 60} ${heroY + 25}, ${leftMargin + 20} ${heroY + 45}, ${leftMargin} ${heroY + 110}`,

      // Down left margin to About with gentle curve toward heading
      `L ${leftMargin} ${aboutY - 28}`,
      `Q ${leftMargin + 48} ${aboutY}, ${leftMargin} ${aboutY + 28}`,

      // Down left margin to Journey (Resume) with gentle curve toward heading
      `L ${leftMargin} ${resumeY - 28}`,
      `Q ${leftMargin + 48} ${resumeY}, ${leftMargin} ${resumeY + 28}`,

      // Down left margin to Process (Services) with gentle curve toward heading
      `L ${leftMargin} ${servicesY - 28}`,
      `Q ${leftMargin + 48} ${servicesY}, ${leftMargin} ${servicesY + 28}`,

      // Smooth sweep across Selected Work (Projects), then down right edge
      `L ${leftMargin} ${projectsY - 36}`,
      `C ${leftMargin} ${projectsY}, ${leftMargin + 36} ${projectsY}, ${contentLeft} ${projectsY}`,
      `L ${contentRight - 36} ${projectsY}`,
      `C ${contentRight + 12} ${projectsY}, ${w - 30} ${projectsY + 24}, ${w - 30} ${projectsY + 75}`,

      // Down into Tools / On My Desk, sweeping left-to-right above hanging tools
      `L ${w - 30} ${githubY - 70}`,
      `C ${w - 30} ${githubY - 25}, ${leftMargin} ${githubY - 35}, ${leftMargin} ${githubY}`,
      `L ${contentRight - 24} ${githubY}`,
      `C ${contentRight + 12} ${githubY}, ${contentRight + 12} ${githubY + 40}, ${contentRight - 50} ${githubY + 68}`,

      // Smoothly sweep into Contact, loop under CTA, end just left of wax seal
      `C ${w * 0.52} ${contactY - 80}, ${leftMargin + 10} ${contactY - 70}, ${leftMargin} ${contactY - 12}`,
      `C ${leftMargin - 6} ${contactY + 42}, ${contentLeft + 60} ${contactY + 58}, ${contentLeft + 260} ${contactY + 50}`,
    ].join(' ');

    setPathD(d);
  }, [containerRef]);

  useEffect(() => {
    rebuildPath();
    const ro = new ResizeObserver(() => rebuildPath());
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener('resize', rebuildPath);
    const timer = setTimeout(rebuildPath, 500);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', rebuildPath);
      clearTimeout(timer);
    };
  }, [rebuildPath, containerRef]);

  // Lock pen directly 1:1 to scrollYProgress (exact user scroll speed)
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const updatePen = (p: number) => {
      const pathEl = pathRef.current;
      if (!pathEl || !pathD) return;

      const total = pathEl.getTotalLength();
      if (total <= 0) return;

      const clamped = Math.max(0, Math.min(1, p));
      const pt = pathEl.getPointAtLength(clamped * total);
      const vel = scrollVelocity.get();
      const speedTilt = Math.max(-8, Math.min(8, vel * 24));

      setPen({
        x: pt.x,
        y: pt.y,
        visible: p > 0.005,
        speedTilt,
      });

      const activelyMoving = Math.abs(vel) > 0.003;
      setIsScrolling(activelyMoving);
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => setIsScrolling(false), 180);
    };

    updatePen(scrollYProgress.get());
    const unsub = scrollYProgress.on('change', updatePen);
    return () => {
      unsub();
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [scrollYProgress, scrollVelocity, pathD]);

  if (prefersReducedMotion || !pathD) return null;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-40 overflow-hidden"
    >
      {/* Continuous Document-Space Ink Line synced 1:1 with scrollYProgress */}
      <svg
        width={dims.width}
        height={dims.height}
        viewBox={`0 0 ${dims.width} ${dims.height}`}
        className="w-full h-full overflow-visible"
      >
        <path
          d={pathD}
          fill="none"
          stroke="rgba(27,37,75,0.06)"
          strokeWidth="1.2"
        />

        <motion.path
          ref={pathRef}
          d={pathD}
          fill="none"
          stroke="#1B254B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pathLength: scrollYProgress }}
        />
      </svg>

      {/* 3D Fountain Pen — Nib pointing down-left, Barrel up-right (~38 deg) */}
      <div
        style={{
          left: `${pen.x}px`,
          top: `${pen.y}px`,
          opacity: pen.visible ? 1 : 0,
        }}
        className="absolute -translate-y-full transition-opacity duration-300 will-change-transform"
      >
        <motion.div
          animate={
            isScrolling
              ? {
                  y: [0, -1, 0],
                  rotate: pen.speedTilt,
                }
              : { y: [0, -4, 0], rotate: 0 }
          }
          transition={
            isScrolling
              ? { duration: 0.25, ease: 'easeOut' }
              : { duration: 2.6, repeat: Infinity, ease: 'easeInOut' }
          }
          className="relative origin-bottom-left"
        >
          {/* Soft paper contact shadow beneath nib & barrel */}
          <div
            className="absolute bottom-0 left-0 w-10 sm:w-16 h-2.5 sm:h-3 rounded-full bg-[#1B254B]/20 blur-sm -rotate-12 translate-y-1 translate-x-1"
            aria-hidden="true"
          />

          {/* Slender 3D Fountain Pen tilted ~38° (nib down-left, cap up-right) */}
          <svg
            width="105"
            height="135"
            viewBox="0 0 105 135"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-12 h-16 sm:w-20 sm:h-26 md:w-24 md:h-32 overflow-visible drop-shadow-[0_12px_18px_rgba(27,37,75,0.22)]"
          >
            <defs>
              <linearGradient id="slenderBarrel" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#141D3D" />
                <stop offset="35%" stopColor="#2D3F7A" />
                <stop offset="70%" stopColor="#19244A" />
                <stop offset="100%" stopColor="#0E152E" />
              </linearGradient>
              <linearGradient id="slenderGold" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#9A7B2C" />
                <stop offset="45%" stopColor="#F3D37A" />
                <stop offset="100%" stopColor="#85651D" />
              </linearGradient>
              <linearGradient id="slenderNib" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#F9E59E" />
                <stop offset="50%" stopColor="#D4AF37" />
                <stop offset="100%" stopColor="#8A6B1E" />
              </linearGradient>
            </defs>

            {/* Rotate +38deg around nib tip so nib is at bottom-left and barrel extends up-right */}
            <g transform="translate(4, 132) rotate(38) translate(-24, -144)">
              <path
                d="M19 6 C19 1, 29 1, 29 6 L32 88 L16 88 Z"
                fill="url(#slenderBarrel)"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="0.7"
              />
              <rect x="22.5" y="10" width="3" height="36" rx="1.5" fill="url(#slenderGold)" />
              <rect x="15.5" y="87" width="17" height="4" rx="1.2" fill="url(#slenderGold)" />
              <path
                d="M16.5 91 L31.5 91 L28.5 112 L19.5 112 Z"
                fill="#141D3D"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="0.5"
              />
              <rect x="19" y="110" width="10" height="2.5" rx="1" fill="url(#slenderGold)" />
              <path
                d="M19.8 112.5 L28.2 112.5 L30.5 127 L24 144 L17.5 127 Z"
                fill="url(#slenderNib)"
                stroke="#FFF3C4"
                strokeWidth="0.6"
              />
              <line x1="24" y1="126" x2="24" y2="144" stroke="#141D3D" strokeWidth="1.1" />
              <circle cx="24" cy="125" r="1.4" fill="#141D3D" />
            </g>
          </svg>

          {/* Ink Contact Point */}
          <div className="absolute bottom-0 left-[4px] w-2 h-2 -translate-x-1/2 translate-y-1/2 rounded-full bg-[#1B254B]" />
        </motion.div>
      </div>
    </div>
  );
};
