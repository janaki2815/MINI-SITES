import { useEffect, useState, type RefObject } from 'react';

/* ------------------------------------------------------------------
   The homepage's environmental cycle.

   Night → sunrise → day → sunset → night, driven by one clock and
   written straight to CSS custom properties. Nothing here re-renders
   React per frame: the loop only touches style properties, and the
   phase (which the character uses to pick an expression) changes four
   times per cycle.

   Daytime returns the exact approved red. Night, sunrise and sunset
   tint the same scene instead of replacing it — the layout, character
   and typography never move.

   `?env=night|sunrise|day|sunset` pins a phase (used for screenshots
   and for anyone who wants a fixed scene).
   ------------------------------------------------------------------ */

export type EnvPhase = 'night' | 'sunrise' | 'day' | 'sunset';

interface Stop {
  t: number;
  a: string;
  b: string;
  phase: EnvPhase;
  stars: number;
  clouds: number;
  /** Ambient colour multiplied over the artwork, and how strongly. */
  wash: string;
  wo: number;
}

const DAY_A = '#e61c1c';
const DAY_B = '#e61c1c';

const MOONLIGHT = '#9aa6d8';

const STOPS: Stop[] = [
  { t: 0.0, a: '#0a1030', b: '#1a2350', phase: 'night', stars: 1, clouds: 0.55, wash: MOONLIGHT, wo: 0.42 },
  { t: 0.12, a: '#0a1030', b: '#1c2452', phase: 'night', stars: 1, clouds: 0.55, wash: MOONLIGHT, wo: 0.42 },
  { t: 0.2, a: '#43254e', b: '#d97352', phase: 'night', stars: 0.35, clouds: 0.5, wash: '#c9a2c4', wo: 0.36 },
  { t: 0.28, a: '#8a3a4b', b: '#f0a06a', phase: 'sunrise', stars: 0, clouds: 0.42, wash: '#ffcfa8', wo: 0.34 },
  { t: 0.34, a: '#d9583c', b: '#f6c793', phase: 'sunrise', stars: 0, clouds: 0.28, wash: '#ffe0bd', wo: 0.26 },
  { t: 0.41, a: DAY_A, b: DAY_B, phase: 'day', stars: 0, clouds: 0, wash: '#ffffff', wo: 0 },
  { t: 0.59, a: DAY_A, b: DAY_B, phase: 'day', stars: 0, clouds: 0, wash: '#ffffff', wo: 0 },
  { t: 0.67, a: '#cf3b22', b: '#f0a24e', phase: 'sunset', stars: 0, clouds: 0.3, wash: '#ffcb9e', wo: 0.24 },
  { t: 0.75, a: '#a8342b', b: '#e2703c', phase: 'sunset', stars: 0.15, clouds: 0.4, wash: '#f0a582', wo: 0.32 },
  { t: 0.84, a: '#3d2140', b: '#7a3a44', phase: 'night', stars: 0.6, clouds: 0.5, wash: '#b18fc4', wo: 0.4 },
  { t: 0.93, a: '#0d1334', b: '#1e2756', phase: 'night', stars: 1, clouds: 0.55, wash: MOONLIGHT, wo: 0.42 },
  { t: 1.0, a: '#0a1030', b: '#1a2350', phase: 'night', stars: 1, clouds: 0.55, wash: MOONLIGHT, wo: 0.42 },
];

/** Night is a long, calm stretch: one full cycle is a minute and a half. */
const CYCLE_MS = 90_000;
const SUN_START = 0.2;
const SUN_END = 0.8;

const LOCKED_T: Record<EnvPhase, number> = {
  night: 0.04,
  sunrise: 0.3,
  day: 0.5,
  sunset: 0.72,
};

function rgb(hex: string): [number, number, number] {
  const h = hex.replace('#', '');
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

function mix(a: string, b: string, k: number): string {
  const A = rgb(a);
  const B = rgb(b);
  return `rgb(${Math.round(A[0] + (B[0] - A[0]) * k)}, ${Math.round(A[1] + (B[1] - A[1]) * k)}, ${Math.round(
    A[2] + (B[2] - A[2]) * k,
  )})`;
}

function lerp(a: number, b: number, k: number): number {
  return a + (b - a) * k;
}

function segment(t: number): { k: number; s: Stop; e: Stop } {
  let i = 0;
  while (i < STOPS.length - 2 && t > STOPS[i + 1].t) i++;
  const s = STOPS[i];
  const e = STOPS[i + 1];
  const span = e.t - s.t || 1;
  const k = Math.min(1, Math.max(0, (t - s.t) / span));
  return { k, s, e };
}

export function phaseAt(t: number): EnvPhase {
  const { k, s, e } = segment(t);
  return k < 0.5 ? s.phase : e.phase;
}

function apply(el: HTMLElement, t: number) {
  const { k, s, e } = segment(t);
  el.style.setProperty('--sky-a', mix(s.a, e.a, k));
  el.style.setProperty('--sky-b', mix(s.b, e.b, k));
  el.style.setProperty('--stars-o', lerp(s.stars, e.stars, k).toFixed(3));
  el.style.setProperty('--cloud-o', lerp(s.clouds, e.clouds, k).toFixed(3));
  el.style.setProperty('--wash-c', mix(s.wash, e.wash, k));
  el.style.setProperty('--wash-o', lerp(s.wo, e.wo, k).toFixed(3));

  // Sun by day, moon by night. Both travel the open sky in the top-right
  // corner so they never collide with the wordmark or the mascot.
  let sunP = -1;
  let moonP = -1;
  if (t >= SUN_START && t <= SUN_END) {
    sunP = (t - SUN_START) / (SUN_END - SUN_START);
  } else {
    const wrapped = t < SUN_START ? t + 1 : t;
    moonP = (wrapped - SUN_END) / (1 + SUN_START - SUN_END);
  }

  const p = sunP >= 0 ? sunP : moonP;
  const edge = Math.min(1, Math.min(p, 1 - p) / 0.14);
  const x = 74 + p * 18;
  const y = 32 - p * 22 - Math.sin(Math.PI * p) * 5;

  // At high day the sky is the flat approved red: the sun moves through
  // the sunrise and sunset shoulders and leaves the midday scene alone.
  const step = (a: number, b: number, v: number) => {
    const k = Math.min(1, Math.max(0, (v - a) / (b - a)));
    return k * k * (3 - 2 * k);
  };
  const midday = step(0.34, 0.44, t) * (1 - step(0.58, 0.68, t));

  el.style.setProperty('--orb-x', `${x.toFixed(2)}%`);
  el.style.setProperty('--orb-y', `${y.toFixed(2)}%`);
  el.style.setProperty(
    '--sun-o',
    (sunP >= 0 ? Math.max(0, edge) * (1 - midday) : 0).toFixed(3),
  );
  el.style.setProperty('--moon-o', (moonP >= 0 ? Math.max(0, edge) : 0).toFixed(3));
}

export function useEnvironment(ref: RefObject<HTMLElement | null>): EnvPhase {
  const [phase, setPhase] = useState<EnvPhase>('day');

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const params = new URLSearchParams(window.location.search);
    const requested = params.get('env');
    if (requested && requested in LOCKED_T) {
      const t = LOCKED_T[requested as EnvPhase];
      apply(el, t);
      setPhase(phaseAt(t));
      return;
    }

    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches) {
      apply(el, LOCKED_T.day);
      setPhase('day');
      return;
    }

    let raf = 0;
    let last = '';
    const start = performance.now();

    const tick = (now: number) => {
      const t = ((now - start) / CYCLE_MS) % 1;
      apply(el, t);
      const next = phaseAt(t);
      if (next !== last) {
        last = next;
        setPhase(next);
      }
      raf = window.requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      if (document.hidden) {
        window.cancelAnimationFrame(raf);
        raf = 0;
      } else if (!raf) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    raf = window.requestAnimationFrame(tick);
    document.addEventListener('visibilitychange', onVisibility);

    return () => {
      window.cancelAnimationFrame(raf);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [ref]);

  return phase;
}
