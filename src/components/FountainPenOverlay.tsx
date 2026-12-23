import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  motion,
  useScroll,
  useVelocity,
  useMotionValue,
  useReducedMotion,
} from 'framer-motion';

interface PenState {
  x: number;
  y: number;
  visible: boolean;
  speedTilt: number;
}

interface SegmentAnchor {
  y: number;
  len: number;
}

/**
 * Segment-Anchored 3D Fountain Pen & Continuous Ink Line.
 *
 * Maps each section's exact vertical position (Hero -> About -> Journey ->
 * Process -> Selected Work -> On My Desk -> Contact) to its exact position
 * along the SVG ink path, so as you scroll from one segment to the next,
 * the pen moves with you and arrives right at each segment in sequence.
 */
export const FountainPenOverlay: React.FC<{
  containerRef: React.RefObject<HTMLDivElement | null>;
}> = ({ containerRef }) => {
  const prefersReducedMotion = useReducedMotion();
  const pathRef = useRef<SVGPathElement>(null);
  const rawAnchorYsRef = useRef<number[]>([]);
  const anchorsRef = useRef<SegmentAnchor[]>([]);
  const totalLenRef = useRef(1);
  const containerTopDocRef = useRef(0);

  const [dims, setDims] = useState({ width: 1200, height: 4000 });
  const [pathD, setPathD] = useState('');
  const [pen, setPen] = useState<PenState>({
    x: 0,
    y: 0,
    visible: false,
    speedTilt: 0,
  });
  const [isScrolling, setIsScrolling] = useState(false);

  const inkProgress = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);

  // Build document-space SVG path and record each segment's Y-anchor
  const rebuildPath = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const rect = container.getBoundingClientRect();
    const w = rect.width;
    const h = rect.height;
    if (w === 0 || h === 0) return;

    containerTopDocRef.current = rect.top + window.scrollY;
    setDims({ width: w, height: h });

    const getRelTop = (id: string, fallbackPct: number) => {
      const el = document.getElementById(id);
      if (!el) return h * fallbackPct;
      return el.getBoundingClientRect().top - rect.top;
    };

    const isMobile = w < 640;

    const heroY = getRelTop('hero', 0.0) + (isMobile ? 200 : 260);
    const aboutY = getRelTop('about', 0.22) + (isMobile ? 145 : 165);
    const resumeY = getRelTop('resume', 0.38) + (isMobile ? 145 : 165);
    const servicesY = getRelTop('services', 0.54) + (isMobile ? 145 : 165);
    const projectsY = getRelTop('projects', 0.68) + (isMobile ? 145 : 165);
    const githubY = getRelTop('github', 0.8) + (isMobile ? 145 : 165);
    const contactY = getRelTop('contact', 0.9) + (isMobile ? 165 : 190);
    const endY = contactY + (isMobile ? 40 : 50);

    rawAnchorYsRef.current = [heroY, aboutY, resumeY, servicesY, projectsY, githubY, endY];

    // Unified curved path for both PC and Mobile (Android & iOS)
    const leftMargin = isMobile ? Math.max(12, w * 0.035) : Math.max(24, Math.min(58, w * 0.04));
    const rightEdge = isMobile ? w - 12 : w - 30;
    const contentLeft = isMobile
      ? leftMargin + 20
      : Math.max(leftMargin + 36, (w - 1024) / 2 + 24);
    const contentRight = isMobile
      ? w - 20
      : Math.min(w - 36, contentLeft + Math.min(976, w - contentLeft * 2));
    const kick = isMobile ? 28 : 48;
    const sweepPad = isMobile ? 18 : 36;

    const d = [
      // Segment 1: Hero
      `M ${isMobile ? Math.min(w * 0.52, contentLeft + 120) : Math.min(w * 0.32, contentLeft + 180)} ${heroY}`,
      `C ${contentLeft + (isMobile ? 30 : 60)} ${heroY + 25}, ${leftMargin + 15} ${heroY + 45}, ${leftMargin} ${heroY + 100}`,

      // Segment 2: About
      `L ${leftMargin} ${aboutY - 26}`,
      `Q ${leftMargin + kick} ${aboutY}, ${leftMargin} ${aboutY + 26}`,

      // Segment 3: Journey (Resume)
      `L ${leftMargin} ${resumeY - 26}`,
      `Q ${leftMargin + kick} ${resumeY}, ${leftMargin} ${resumeY + 26}`,

      // Segment 4: Process (Services)
      `L ${leftMargin} ${servicesY - 26}`,
      `Q ${leftMargin + kick} ${servicesY}, ${leftMargin} ${servicesY + 26}`,

      // Segment 5: Selected Work (Projects)
      `L ${leftMargin} ${projectsY - sweepPad}`,
      `C ${leftMargin} ${projectsY}, ${leftMargin + sweepPad} ${projectsY}, ${contentLeft} ${projectsY}`,
      `L ${contentRight - sweepPad} ${projectsY}`,
      `C ${contentRight + 8} ${projectsY}, ${rightEdge} ${projectsY + 22}, ${rightEdge} ${projectsY + 70}`,

      // Segment 6: On My Desk (GitHub / Tools)
      `L ${rightEdge} ${githubY - 65}`,
      `C ${rightEdge} ${githubY - 24}, ${leftMargin} ${githubY - 32}, ${leftMargin} ${githubY}`,
      `L ${contentRight - (isMobile ? 14 : 24)} ${githubY}`,
      `C ${contentRight + 8} ${githubY}, ${contentRight + 8} ${githubY + 36}, ${contentRight - (isMobile ? 28 : 50)} ${githubY + 62}`,

      // Segment 7: Contact
      `C ${w * 0.52} ${contactY - 75}, ${leftMargin + 8} ${contactY - 65}, ${leftMargin} ${contactY - 10}`,
      `C ${leftMargin - 4} ${contactY + 38}, ${contentLeft + (isMobile ? 30 : 60)} ${endY}, ${isMobile ? Math.min(w * 0.65, contentLeft + 160) : contentLeft + 260} ${endY}`,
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

  // Calibrate each segment's exact SVG path length whenever pathD or layout updates
  const calibrateAnchors = useCallback(() => {
    const pathEl = pathRef.current;
    const ys = rawAnchorYsRef.current;
    if (!pathEl || !pathD || ys.length < 2) return;

    const total = pathEl.getTotalLength();
    if (total <= 0) return;
    totalLenRef.current = total;

    const steps = 400;
    const samples: { len: number; y: number }[] = [];
    for (let i = 0; i <= steps; i++) {
      const len = (i / steps) * total;
      samples.push({ len, y: pathEl.getPointAtLength(len).y });
    }

    anchorsRef.current = ys.map((y, idx) => {
      if (idx === 0) return { y, len: 0 };
      if (idx === ys.length - 1) return { y, len: total };
      const match = samples.find((s) => s.y >= y);
      return { y, len: match ? match.len : total };
    });
  }, [pathD]);

  useEffect(() => {
    calibrateAnchors();
  }, [calibrateAnchors, dims]);

  // Piecewise segment-by-segment scroll sync (leads slightly ahead to introduce each segment)
  useEffect(() => {
    let timeoutId: ReturnType<typeof setTimeout> | null = null;

    const updatePen = (currentScrollY: number) => {
      const pathEl = pathRef.current;
      if (anchorsRef.current.length < 2) calibrateAnchors();
      const anchors = anchorsRef.current;
      const total = totalLenRef.current;
      if (!pathEl || anchors.length < 2 || total <= 0) return;

      // 56% down the viewport so the pen glides slightly ahead to introduce each segment
      const focusY = currentScrollY - containerTopDocRef.current + window.innerHeight * 0.56;

      const first = anchors[0];
      const last = anchors[anchors.length - 1];

      let targetLen = 0;
      if (focusY <= first.y) {
        targetLen = 0;
      } else if (focusY >= last.y) {
        targetLen = total;
      } else {
        for (let i = 0; i < anchors.length - 1; i++) {
          const a = anchors[i];
          const b = anchors[i + 1];
          if (focusY >= a.y && focusY <= b.y) {
            const span = Math.max(1, b.y - a.y);
            const t = (focusY - a.y) / span;
            targetLen = a.len + t * (b.len - a.len);
            break;
          }
        }
      }

      const progress = Math.max(0, Math.min(1, targetLen / total));
      inkProgress.set(progress);

      const pt = pathEl.getPointAtLength(targetLen);
      const vel = scrollVelocity.get();
      const speedTilt = Math.max(-8, Math.min(8, vel * 0.012));

      setPen({
        x: pt.x,
        y: pt.y,
        visible: focusY >= first.y - 80,
        speedTilt,
      });

      const activelyMoving = Math.abs(vel) > 15;
      setIsScrolling(activelyMoving);
      if (timeoutId) clearTimeout(timeoutId);
      timeoutId = setTimeout(() => setIsScrolling(false), 180);
    };

    updatePen(scrollY.get());
    const unsub = scrollY.on('change', updatePen);
    return () => {
      unsub();
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [scrollY, scrollVelocity, inkProgress, pathD, calibrateAnchors]);

  if (prefersReducedMotion || !pathD) return null;

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none z-40 overflow-hidden"
    >
      {/* Continuous Document-Space Ink Line anchored segment-by-segment */}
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
          style={{ pathLength: inkProgress }}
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
