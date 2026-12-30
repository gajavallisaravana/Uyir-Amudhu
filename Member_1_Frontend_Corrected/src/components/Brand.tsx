import React, { useCallback, useEffect, useRef, useState } from 'react';

const BIRD_RECT = {
  leftPct: 14.186047,
  topPct: 15.517241,
  widthPct: 20.930233,
  heightPct: 24.630542,
};

const CLUSTERS = [
  { text: 'உ', cls: 'ua-cluster ua-lead ua-lead-u', word: 0 },
  { text: 'யி', cls: 'ua-cluster', word: 0 },
  { text: 'ர்', cls: 'ua-cluster', word: 0 },
  { text: 'அ', cls: 'ua-cluster ua-lead ua-lead-a', word: 1 },
  { text: 'மு', cls: 'ua-cluster', word: 1 },
  { text: 'து', cls: 'ua-cluster', word: 1 },
];

export function BrandEmblem({ className = 'w-10' }: { className?: string }) {
  return (
    <span className={`ua-emblem-frame ${className}`} aria-hidden="true">
      <img
        className="ua-emblem-base"
        src="/assets/logo/emblem_no_bird.png"
        alt=""
        width={430}
        height={406}
      />
      <img
        className="ua-emblem-bird"
        src="/assets/logo/bird.png"
        alt=""
        width={90}
        height={100}
      />
    </span>
  );
}

export function BrandTitle({
  as = 'span',
  className = '',
  animatedCount,
}: {
  as?: 'h1' | 'span' | 'p';
  className?: string;
  animatedCount?: number;
}) {
  const Tag = as;
  const word0 = CLUSTERS.filter((c) => c.word === 0);
  const word1 = CLUSTERS.filter((c) => c.word === 1);

  const renderCluster = (c: (typeof CLUSTERS)[number], idx: number) => {
    if (animatedCount === undefined) {
      return (
        <span key={idx} className={c.cls}>
          {c.text}
        </span>
      );
    }
    const shown = idx < animatedCount;
    return (
      <span
        key={idx}
        className={`${c.cls} ${shown ? 'ua-animate-cluster' : 'opacity-0'}`}
      >
        {c.text}
      </span>
    );
  };

  return (
    <Tag className={`ua-title ${className}`}>
      <span className="sr-only">உயிர் அமுது</span>
      <span className="ua-title-visual" aria-hidden="true">
        <span className="ua-word">{word0.map((c, i) => renderCluster(c, i))}</span>
        <span className="ua-word-gap" />
        <span className="ua-word">{word1.map((c, i) => renderCluster(c, i + 3))}</span>
      </span>
    </Tag>
  );
}

export function BackdropAtmosphere({ softer = false }: { softer?: boolean }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0" aria-hidden="true">
      <div className="absolute inset-0 ua-bg-wash" />
      <svg
        className={`absolute inset-0 w-full h-full ua-pattern-mask ${softer ? 'opacity-65' : 'opacity-100'}`}
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern id={softer ? 'ua-tile-hero' : 'ua-tile-pre'} width="240" height="240" patternUnits="userSpaceOnUse">
            <g fill="none" stroke="#14264a" strokeOpacity="0.135" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
              <g transform="translate(26, 26)">
                <path d="M4 22 H40 C39 34 31 40 22 40 C13 40 5 34 4 22 Z" />
                <path d="M8 22 C11 13 33 13 36 22" />
                <path d="M16 14 C15 9 18 7 17 3" />
                <path d="M26 14 C25 9 28 7 27 3" />
              </g>
              <g transform="translate(152, 18) rotate(14 18 32)">
                <path d="M18 58 Q19 32 18 6" />
                <path d="M18 42 C10 38 9 31 14 27 C17 31 18 36 18 42 Z" />
                <path d="M18 42 C26 38 27 31 22 27 C19 31 18 36 18 42 Z" />
                <path d="M18 28 C10 24 9 17 14 13 C17 17 18 22 18 28 Z" />
                <path d="M18 28 C26 24 27 17 22 13 C19 17 18 22 18 28 Z" />
              </g>
              <g transform="translate(98, 102)">
                <path d="M4 34 Q18 22 36 6" />
                <path d="M14 24 C8 16 10 8 20 8 C20 16 18 22 14 24 Z" />
                <path d="M22 20 C30 22 36 28 30 34 C24 30 22 24 22 20 Z" />
              </g>
              <g transform="translate(30, 154)">
                <path d="M22 14 C14 10 6 16 6 26 C6 36 14 44 19 42 C21 41 23 41 25 42 C30 44 38 36 38 26 C38 16 30 10 22 14 Z" />
                <path d="M22 14 Q22 7 26 4" />
              </g>
              <g transform="translate(154, 156)">
                <path d="M22 40 C8 30 4 21 4 14 C4 8 9 4 14 4 C18 4 21 7 22 10 C23 7 26 4 30 4 C35 4 40 8 40 14 C40 21 36 30 22 40 Z" />
              </g>
            </g>
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${softer ? 'ua-tile-hero' : 'ua-tile-pre'})`} />
      </svg>
      <svg
        className="absolute bottom-0 left-0 right-0 w-full h-[clamp(76px,17vh,168px)]"
        viewBox="0 0 1440 190"
        preserveAspectRatio="none"
      >
        <path d="M0,118 C220,66 440,152 720,104 C1000,56 1220,136 1440,86 L1440,190 L0,190 Z" fill="#cfe4d2" fillOpacity={softer ? '0.52' : '0.72'} />
        <path d="M0,142 C280,102 520,174 820,126 C1100,82 1280,148 1440,118 L1440,190 L0,190 Z" fill="#f5e3b3" fillOpacity={softer ? '0.52' : '0.68'} />
        <path d="M0,162 C340,130 620,184 960,150 C1190,128 1340,162 1440,146 L1440,190 L0,190 Z" fill="#c2dcc7" fillOpacity={softer ? '0.48' : '0.68'} />
      </svg>
    </div>
  );
}

/**
 * Integrated Phase 0 Splash Preloader (§4.6).
 * Plays automatically once per session; Replay Intro restarts cleanly without overlap.
 * Escape closes anytime; prefers-reduced-motion holds finished static artwork for ~1.5s.
 */
export function IntroPreloader({
  open,
  runKey,
  onClose,
}: {
  open: boolean;
  runKey: number;
  onClose: () => void;
}) {
  const [closing, setClosing] = useState(false);
  const [landed, setLanded] = useState(false);
  const [revealedCount, setRevealedCount] = useState(0);
  const [isReduced, setIsReduced] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const birdRef = useRef<HTMLImageElement>(null);
  const timersRef = useRef<number[]>([]);

  const clearAllTimers = useCallback(() => {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
  }, []);

  const applyFlightPath = useCallback(() => {
    if (!stageRef.current || !birdRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const ew = rect.width || 260;
    const eh = rect.height || 246;
    const tx = ((BIRD_RECT.leftPct + BIRD_RECT.widthPct / 2) / 100) * ew;
    const ty = ((BIRD_RECT.topPct + BIRD_RECT.heightPct / 2) / 100) * eh;
    const vw = window.innerWidth || 1024;
    const sx = tx - Math.max(150, Math.min(vw * 0.42, ew * 1.45));
    const sy = ty - eh * 0.55;
    const c1x = sx + (tx - sx) * 0.28;
    const c1y = ty + eh * 0.46;
    const c2x = tx - ew * 0.34;
    const c2y = ty - eh * 0.38;
    birdRef.current.style.offsetPath = `path("M ${sx.toFixed(2)} ${sy.toFixed(2)} C ${c1x.toFixed(2)} ${c1y.toFixed(2)}, ${c2x.toFixed(2)} ${c2y.toFixed(2)}, ${tx.toFixed(2)} ${ty.toFixed(2)}")`;
  }, []);

  useEffect(() => {
    if (!open) return;
    clearAllTimers();
    document.body.classList.add('preloader-open');
    setClosing(false);

    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setIsReduced(reduced);

    if (reduced) {
      setLanded(true);
      setRevealedCount(6);
      timersRef.current.push(
        window.setTimeout(() => {
          setClosing(true);
          timersRef.current.push(window.setTimeout(onClose, 250));
        }, 1500)
      );
    } else {
      setLanded(false);
      setRevealedCount(0);
      applyFlightPath();

      timersRef.current.push(window.setTimeout(applyFlightPath, 760));
      timersRef.current.push(window.setTimeout(() => setLanded(true), 2620));

      const step = (3800 - 2600 - 420) / 5;
      for (let i = 0; i < 6; i++) {
        timersRef.current.push(
          window.setTimeout(() => setRevealedCount(i + 1), Math.round(2600 + i * step))
        );
      }

      timersRef.current.push(
        window.setTimeout(() => {
          setClosing(true);
          timersRef.current.push(window.setTimeout(onClose, 600));
        }, 4000)
      );
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        clearAllTimers();
        onClose();
      }
    };
    const onResize = () => applyFlightPath();

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      clearAllTimers();
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
      document.body.classList.remove('preloader-open');
    };
  }, [open, runKey, applyFlightPath, clearAllTimers, onClose]);

  if (!open) return null;

  const supportsOffset =
    typeof CSS !== 'undefined' &&
    typeof CSS.supports === 'function' &&
    CSS.supports('offset-path', 'path("M 0 0 L 10 10")');

  return (
    <div
      key={runKey}
      role="dialog"
      aria-modal="true"
      aria-label="உயிர் அமுது intro animation"
      className={`ua-preloader ${closing ? 'is-closing' : ''}`}
      data-testid="intro-preloader"
    >
      <BackdropAtmosphere />
      <div className="relative z-10 flex flex-col items-center justify-center gap-5 px-4 text-center">
        <div
          ref={stageRef}
          className="ua-emblem-frame w-[min(56vw,44vh,280px)]"
          aria-hidden="true"
        >
          <img
            className={`ua-emblem-base ${isReduced ? 'opacity-100' : 'ua-animate-base'}`}
            src="/assets/logo/emblem_no_bird.png"
            alt=""
            width={430}
            height={406}
          />
          <img
            ref={birdRef}
            className={`ua-emblem-bird ${
              isReduced || landed || !supportsOffset ? 'ua-bird-landed' : 'ua-animate-bird-offset'
            }`}
            src="/assets/logo/bird.png"
            alt=""
            width={90}
            height={100}
          />
        </div>
        <BrandTitle
          as="p"
          className="text-[clamp(1.75rem,6vw,3.1rem)] min-h-[1.5em]"
          animatedCount={isReduced ? undefined : revealedCount}
        />
      </div>
    </div>
  );
}
