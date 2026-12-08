import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ROUTE, navigate } from '../lib/router';
import { CharacterIllustration, type CharacterExpression } from '../character/CharacterIllustration';
import { useEnvironment, type EnvPhase } from './environment';
import { PROFILE } from '../data/profile';
import { GitHubIcon, LinkedInIcon, InstagramIcon, ArrowRight } from '../components/site/icons';

/* ------------------------------------------------------------------
   Home

   One screen, no scrolling. The composition is drawn on a 1600 × 900
   artboard scaled to fit the viewport. The environment (sky, sun/moon,
   stars, clouds) sits behind the artboard and cycles on its own; the
   artboard itself never moves.

   Character animation is driven by a single centralised state machine
   (see `mode` below). Environmental phase is the source of truth for
   the base behaviour; hover/click/wake layer on top with strict
   priority: click/navigation > wake > hover/focus > environment > idle.
   ------------------------------------------------------------------ */

export type HomeMode =
  | 'idle'
  | 'cursor'
  | 'excited'
  | 'relaxed'
  | 'sleepy'
  | 'sleeping'
  | 'stirring'
  | 'waking'
  | 'navigating';

const EXPRESSION: Record<HomeMode, CharacterExpression> = {
  idle: 'curious',
  cursor: 'curious',
  excited: 'excited',
  relaxed: 'relaxed',
  sleepy: 'sleepy',
  sleeping: 'sleepy',
  stirring: 'sleepy',
  waking: 'waking',
  navigating: 'excited',
};

/* A deterministic sprinkle of stars. */
const STARS = Array.from({ length: 38 }, (_, i) => {
  const r = (n: number) => {
    const x = Math.sin(i * 12.9898 + n * 78.233) * 43758.5453;
    return x - Math.floor(x);
  };
  return {
    left: 2 + r(1) * 96,
    top: 2 + r(2) * 44,
    size: 2 + r(3) * 3.5,
    delay: -r(4) * 6,
    duration: 3.2 + r(5) * 4,
  };
});

function Cloud({ className }: { className: string }) {
  return (
    <svg className={className} viewBox="0 0 220 92" aria-hidden="true">
      <path
        d="M24 76C10 76 2 66 2 55c0-12 10-21 22-20 2-15 16-25 30-21 8-12 26-14 36-4 12-8 28-4 33 8 14-4 28 4 29 17 13 2 20 12 17 22-3 10-13 15-25 15Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function HomePage() {
  const rootRef = useRef<HTMLDivElement>(null);
  const phase = useEnvironment(rootRef);

  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [navigating, setNavigating] = useState(false);
  const [waking, setWaking] = useState(false);
  const [stirring, setStirring] = useState(false);
  const [speech, setSpeech] = useState<string | null>(null);

  const navigatingRef = useRef(false);
  const stirTimer = useRef<number | null>(null);
  const wakeTimer = useRef<number | null>(null);
  const speechTimer = useRef<number | null>(null);
  const modeRef = useRef<HomeMode>('idle');

  /* Scale the artboard to the viewport. */
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const fit = () => {
      if (window.innerWidth <= 860) {
        el.style.removeProperty('--art-scale');
        return;
      }
      const scale = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
      el.style.setProperty('--art-scale', scale.toFixed(4));
    };
    fit();
    window.addEventListener('resize', fit);
    window.visualViewport?.addEventListener('resize', fit);
    const frame = el.querySelector('.home__frame');
    const observer = new ResizeObserver(fit);
    if (frame) observer.observe(frame);
    return () => {
      window.removeEventListener('resize', fit);
      window.visualViewport?.removeEventListener('resize', fit);
      observer.disconnect();
    };
  }, []);

  /* Eye tracking: write two custom properties, never React state.
     Suspended while sleeping so the mouse cannot disturb the sleeper. */
  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    let raf = 0;
    let px = 0.5;
    let py = 0.5;
    const flush = () => {
      raf = 0;
      if (modeRef.current === 'sleeping') return;
      const gx = Math.max(-1, Math.min(1, (px - 0.5) * 2)) * 8;
      const gy = Math.max(-1, Math.min(1, (py - 0.5) * 2)) * 6;
      el.style.setProperty('--gaze-x', `${gx.toFixed(2)}px`);
      el.style.setProperty('--gaze-y', `${gy.toFixed(2)}px`);
    };
    const onMove = (e: PointerEvent) => {
      px = e.clientX / window.innerWidth;
      py = e.clientY / window.innerHeight;
      if (!raf) raf = window.requestAnimationFrame(flush);
    };
    window.addEventListener('pointermove', onMove, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.cancelAnimationFrame(raf);
    };
  }, []);

  /* Derive the central mode. */
  const mode: HomeMode =
    navigating
      ? 'navigating'
      : phase === 'night'
      ? waking
        ? 'waking'
        : stirring
        ? 'stirring'
        : 'sleeping'
      : phase === 'sunrise'
      ? 'waking'
      : phase === 'sunset'
      ? hovered || focused
        ? 'excited'
        : 'relaxed'
      : hovered || focused
      ? 'excited'
      : 'idle';

  useEffect(() => {
    modeRef.current = mode;
    // reset gaze to centre when entering sleep
    if (mode === 'sleeping') {
      const el = rootRef.current;
      if (el) {
        el.style.setProperty('--gaze-x', '0px');
        el.style.setProperty('--gaze-y', '0px');
      }
    }
  }, [mode]);

  /* Speech bubble management. */
  useEffect(() => {
    if (speechTimer.current) window.clearTimeout(speechTimer.current);
    if (mode === 'excited' && (hovered || focused) && phase === 'day') {
      setSpeech('See my work!');
    } else if (navigating) {
      setSpeech("Let's go!");
    } else if (mode === 'stirring') {
      setSpeech(null);
    } else {
      setSpeech(null);
    }
    return () => {
      if (speechTimer.current) window.clearTimeout(speechTimer.current);
    };
  }, [mode, hovered, focused, navigating, phase]);

  /* Nighttime hover: subtle stir after a short delay; avoid flicker on rapid hover. */
  useEffect(() => {
    if (phase !== 'night' || navigating) return;
    if (hovered || focused) {
      if (stirTimer.current) window.clearTimeout(stirTimer.current);
      stirTimer.current = window.setTimeout(() => {
        if (!navigatingRef.current) setStirring(true);
      }, 160);
    } else {
      if (stirTimer.current) window.clearTimeout(stirTimer.current);
      stirTimer.current = window.setTimeout(() => setStirring(false), 120);
    }
    return () => {
      if (stirTimer.current) window.clearTimeout(stirTimer.current);
    };
  }, [hovered, focused, phase, navigating]);

  /* Wake-up sequence on nighttime click is handled in onExplore. */

  const onExplore = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      if (navigatingRef.current) return;
      navigatingRef.current = true;
      setNavigating(true);

      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (phase === 'night') {
        // immediate wake-up; environment stays night
        setWaking(true);
        setStirring(false);
        setSpeech("Let's go!");
      }

      if (reduced) {
        navigate(ROUTE.WORK);
        return;
      }

      window.setTimeout(() => navigate(ROUTE.WORK), 360);
    },
    [phase],
  );

  const onButtonEnter = useCallback(() => setHovered(true), []);
  const onButtonLeave = useCallback(() => setHovered(false), []);
  const onButtonFocus = useCallback(() => setFocused(true), []);
  const onButtonBlur = useCallback(() => setFocused(false), []);

  /* Cleanup timers on unmount. */
  useEffect(() => {
    return () => {
      if (stirTimer.current) window.clearTimeout(stirTimer.current);
      if (wakeTimer.current) window.clearTimeout(wakeTimer.current);
      if (speechTimer.current) window.clearTimeout(speechTimer.current);
    };
  }, []);

  const isSleeping = mode === 'sleeping';
  const showZzz = isSleeping;
  const showExcitedMarks = mode === 'excited' || mode === 'navigating';
  const showSpeech = speech !== null;

  return (
    <div
      className={`home is-mode-${mode}${navigating ? ' is-ducking' : ''}`}
      ref={rootRef}
    >
      <div className="home__sky" aria-hidden="true" />
      <div className="home__orb home__orb--moon" aria-hidden="true" />
      <div className="home__orb home__orb--sun" aria-hidden="true" />
      <div className="home__stars" aria-hidden="true">
        {STARS.map((s, i) => (
          <i
            key={i}
            style={{
              left: `${s.left}%`,
              top: `${s.top}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              animationDelay: `${s.delay}s`,
              animationDuration: `${s.duration}s`,
            }}
          />
        ))}
      </div>
      <div className="home__clouds" aria-hidden="true">
        <Cloud className="home__cloud home__cloud--1" />
        <Cloud className="home__cloud home__cloud--2" />
        <Cloud className="home__cloud home__cloud--3" />
      </div>

      <a className="home__skip" href="#home-main">
        Skip to content
      </a>

      <div className="home__frame">
        <main id="home-main" className="home__art" tabIndex={-1}>
          <div className="home__mark" aria-label="JAX">
            JAX<span aria-hidden="true">*</span>
          </div>

          <div className="home__sparks" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </div>

          <div className="home__flashes" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>

          <div className="home__burst" aria-hidden="true">
            <svg viewBox="0 0 100 100">
              <path
                d="M50 0 56 38 100 50 56 62 50 100 44 62 0 50 44 38Z"
                fill="#fcf8ed"
                stroke="#0c0d10"
                strokeWidth="4"
                strokeLinejoin="round"
              />
            </svg>
          </div>

          <svg className="home__arrow" viewBox="0 0 250 170" aria-hidden="true">
            <path
              d="M8 104C44 26 156 14 202 104"
              fill="none"
              stroke="#fcf8ed"
              strokeWidth="7"
              strokeLinecap="round"
              strokeDasharray="16 14"
            />
            <path
              d="M176 88 202 106 178 120"
              fill="none"
              stroke="#fcf8ed"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          <div className="home__stage">
            <div className="home__char">
              <CharacterIllustration
                pose="ledge"
                expression={EXPRESSION[mode]}
                sleeping={mode === 'sleeping'}
                yawning={mode === 'waking' || mode === 'stirring'}
              />
            </div>
            <div className="home__ledge" aria-hidden="true" />

            {/* Zzz during sleep */}
            {showZzz && (
              <div className="home__zzz" aria-hidden="true">
                <span className="home__zzz-glyph home__zzz-glyph--1">z</span>
                <span className="home__zzz-glyph home__zzz-glyph--2">z</span>
                <span className="home__zzz-glyph home__zzz-glyph--3">Z</span>
              </div>
            )}

            {/* Speech bubble */}
            {showSpeech && (
              <div className="home__speech" role="status" aria-live="polite">
                {speech}
              </div>
            )}

            {/* Excited marks */}
            {showExcitedMarks && (
              <div className="home__excited-marks" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
            )}
          </div>

          <a
            className="home__explore"
            href={ROUTE.WORK}
            onClick={onExplore}
            onPointerEnter={onButtonEnter}
            onPointerLeave={onButtonLeave}
            onFocus={onButtonFocus}
            onBlur={onButtonBlur}
          >
            <span>Explore my work</span>
            <ArrowRight size={26} />
          </a>

          <div className="home__socials">
            <a
              className="home__social"
              href={PROFILE.links.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub"
            >
              <GitHubIcon size={30} />
            </a>
            <a
              className="home__social"
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn"
            >
              <LinkedInIcon size={30} />
            </a>
            <a
              className="home__social"
              href={PROFILE.links.instagram}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="Instagram"
            >
              <InstagramIcon size={30} />
            </a>
          </div>

          <div className="home__diag" aria-hidden="true" />
        </main>

        <div className="home__wash" aria-hidden="true" />
      </div>

      <p className="sr-only">
        Portfolio of Boya Janaki Ramu — B.Tech Computer Science and Engineering (Data Science), graduated May
        2026. Explore the work page for projects, or the about page for the full background.
      </p>
    </div>
  );
}
