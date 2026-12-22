import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useVelocity,
  useReducedMotion,
} from 'framer-motion';

interface PenState {
  x: number;
  y: number;
  progress: number;
  visible: boolean;
  speedTilt: number;
}

/**
 * Scroll-linked 3D Fountain Pen & Continuous Ink Line.
 *
 * Matches the @ux_by_ayush reel:
 * - Desktop: Clean continuous ink line that sweeps out of Hero, runs down the left margin
 *   with small rounded notches at About / Journey / Process, sweeps horizontally under
 *   Selected Work, flows across Tools, and loops under Contact to finish beside the wax seal.
 * - Mobile (<640px): Clean vertical ink line running down the right edge.
 * - 3D Pen: Slender tapered barrel tilted ~38deg (nib pointing down-left, barrel up-right)
 *   with a soft contact shadow under the nib and a gentle hover motion.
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
    progress: 0,
    visible: false,
    speedTilt: 0,
  });
  const [isScrolling, setIsScrolling] = useState(false);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 65%', 'end 88%'],
  });

  // Slower, weighted spring so pen movement feels unhurried and tracks scroll speed
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 24,
    damping: 22,
    mass: 1.75,
    restDelta: 0.0003,
  });

  const progressVelocity = useVelocity(smoothProgress);

  // Build exact document-space SVG path aligned to the actual sections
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
      // Mobile: clean vertical ink line down the right margin
      const rx = w - 14;
      const startY = Math.max(80, getRelTop('hero', 0.02) + 110);
      const endY = Math.min(h - 60, getRelTop('contact', 0.88) + 240);
      setPathD(`M ${rx} ${startY} L ${rx} ${endY}`);
      return;
    }

    // Desktop: clean margin-guided path with section notches & horizontal sweeps
    const leftMargin = Math.max(24, Math.min(64, w * 0.042));
    const contentLeft = Math.max(leftMargin + 40, (w - 1152) / 2 + 24);
    const contentRight = Math.min(w - 36, contentLeft + Math.min(1104, w - contentLeft * 2));

    const heroY = getRelTop('hero', 0.0) + 340;
    const aboutY = getRelTop('about', 0.22) + 178;
    const resumeY = getRelTop('resume', 0.38) + 178;
    const servicesY = getRelTop('services', 0.54) + 178;
    const projectsY = getRelTop('projects', 0.68) + 178;
    const githubY = getRelTop('github', 0.8) + 178;
    const contactY = getRelTop('contact', 0.9) + 195;

    const d = [
      // Hero: sweep from beneath "portfolio" / CTAs out to the left margin
      `M ${Math.min(w * 0.44, contentLeft + 360)} ${heroY}`,
      `C ${contentLeft + 160} ${heroY + 28}, ${leftMargin + 30} ${heroY + 50}, ${leftMargin} ${heroY + 120}`,

      // Down left margin to About, sweep across to write the About heading, return to left margin
      `L ${leftMargin} ${aboutY - 35}`,
      `C ${leftMargin} ${aboutY}, ${leftMargin + 35} ${aboutY}, ${contentLeft} ${aboutY}`,
      `L ${contentLeft + 260} ${aboutY - 6}`,
      `C ${contentLeft + 140} ${aboutY + 18}, ${leftMargin + 20} ${aboutY + 26}, ${leftMargin} ${aboutY + 60}`,

      // Down left margin to Journey (Resume), sweep across to write the Journey heading
      `L ${leftMargin} ${resumeY - 35}`,
      `C ${leftMargin} ${resumeY}, ${leftMargin + 35} ${resumeY}, ${contentLeft} ${resumeY}`,
      `L ${contentLeft + 240} ${resumeY - 6}`,
      `C ${contentLeft + 130} ${resumeY + 18}, ${leftMargin + 20} ${resumeY + 26}, ${leftMargin} ${resumeY + 60}`,

      // Down left margin to Process (Services), sweep across to write the Process heading
      `L ${leftMargin} ${servicesY - 35}`,
      `C ${leftMargin} ${servicesY}, ${leftMargin + 35} ${servicesY}, ${contentLeft} ${servicesY}`,
      `L ${contentLeft + 250} ${servicesY - 6}`,
      `C ${contentLeft + 135} ${servicesY + 18}, ${leftMargin + 20} ${servicesY + 26}, ${leftMargin} ${servicesY + 60}`,

      // Curve into Selected Work (Projects) to write heading & sweep horizontally, then exit right
      `L ${leftMargin} ${projectsY - 40}`,
      `C ${leftMargin} ${projectsY}, ${leftMargin + 40} ${projectsY}, ${contentLeft} ${projectsY}`,
      `L ${contentRight - 40} ${projectsY}`,
      `C ${contentRight + 10} ${projectsY}, ${w - 28} ${projectsY + 24}, ${w - 28} ${projectsY + 80}`,

      // Curve from right down into Tools / On My Desk, sweeping left-to-right above hanging tools
      `L ${w - 28} ${githubY - 85}`,
      `C ${w - 28} ${githubY - 35}, ${leftMargin} ${githubY - 45}, ${leftMargin} ${githubY}`,
      `L ${contentRight - 20} ${githubY}`,
      `C ${contentRight + 16} ${githubY}, ${contentRight + 16} ${githubY + 45}, ${contentRight - 60} ${githubY + 75}`,

      // Sweep into Contact, write heading, loop under CTA, end left of wax seal
      `C ${w * 0.55} ${contactY - 95}, ${leftMargin + 10} ${contactY - 85}, ${leftMargin} ${contactY - 15}`,
      `C ${leftMargin - 8} ${contactY + 45}, ${contentLeft + 80} ${contactY + 65}, ${contentLeft + 340} ${contactY + 55}`,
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

  // Update pen coordinates along the exact SVG path
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const updatePen = (p: number) => {
      const pathEl = pathRef.current;
      if (!pathEl || !pathD) return;

      const total = pathEl.getTotalLength();
      if (total <= 0) return;

      const clamped = Math.max(0, Math.min(1, p));
      const pt = pathEl.getPointAtLength(clamped * total);
      const vel = progressVelocity.get();
      const speedTilt = Math.max(-10, Math.min(10, vel * 32));

      setPen({
        x: pt.x,
        y: pt.y,
        progress: clamped,
        visible: p > 0.005,
        speedTilt,
      });

      const activelyMoving = Math.abs(vel) > 0.004;
      setIsScrolling(activelyMoving);
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => setIsScrolling(false), 220);
    };

    updatePen(smoothProgress.get());
    const unsub = smoothProgress.on('change', updatePen);
    return () => {
      unsub();
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [smoothProgress, progressVelocity, pathD]);

  if (prefersReducedMotion || !pathD) return null;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-40 overflow-hidden"
    >
      {/* Continuous Document-Space Ink Line */}
      <svg
        width={dims.width}
        height={dims.height}
        viewBox={`0 0 ${dims.width} ${dims.height}`}
        className="w-full h-full overflow-visible"
      >
        <defs>
          <filter id="penInkGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Subtle guide track */}
        <path
          d={pathD}
          fill="none"
          stroke="rgba(27,37,75,0.06)"
          strokeWidth="1.2"
        />

        {/* Active self-writing ink line */}
        <motion.path
          ref={pathRef}
          d={pathD}
          fill="none"
          stroke="#1B254B"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ pathLength: smoothProgress }}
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
                  y: [0, -1.5, 0],
                  rotate: [pen.speedTilt, pen.speedTilt + 1.5, pen.speedTilt - 1, pen.speedTilt],
                }
              : { y: [0, -5, 0], rotate: 0 }
          }
          transition={
            isScrolling
              ? { duration: 0.35, repeat: Infinity, ease: 'easeInOut' }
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
              {/* Tapered Barrel */}
              <path
                d="M19 6 C19 1, 29 1, 29 6 L32 88 L16 88 Z"
                fill="url(#slenderBarrel)"
                stroke="rgba(255,255,255,0.25)"
                strokeWidth="0.7"
              />
              {/* Finial & Clip */}
              <rect x="22.5" y="10" width="3" height="36" rx="1.5" fill="url(#slenderGold)" />
              {/* Gold Collar Ring */}
              <rect x="15.5" y="87" width="17" height="4" rx="1.2" fill="url(#slenderGold)" />
              {/* Grip Section */}
              <path
                d="M16.5 91 L31.5 91 L28.5 112 L19.5 112 Z"
                fill="#141D3D"
                stroke="rgba(255,255,255,0.14)"
                strokeWidth="0.5"
              />
              <rect x="19" y="110" width="10" height="2.5" rx="1" fill="url(#slenderGold)" />
              {/* Pointed Metallic Nib */}
              <path
                d="M19.8 112.5 L28.2 112.5 L30.5 127 L24 144 L17.5 127 Z"
                fill="url(#slenderNib)"
                stroke="#FFF3C4"
                strokeWidth="0.6"
              />
              {/* Center Slit & Breather Hole */}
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
