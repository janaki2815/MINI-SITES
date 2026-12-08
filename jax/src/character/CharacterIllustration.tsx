import React, { useEffect, useRef } from 'react';

/* ------------------------------------------------------------------
   JAX — the mascot.

   One character, built from the approved homepage reference:
   oversized cream head, thick black outlines, three hair tufts,
   big round eyes with off-centre pupils, small hooked nose, freckles,
   shell ears and four paw-hands gripping a ledge.

   Everything that moves is its own layer so it can be animated
   independently: head (breathing), hair tufts (sway), pupils (gaze),
   eyelids (blink), paws (ledge / wave).

   Gaze is driven by the inherited CSS custom properties
   `--gaze-x` / `--gaze-y`, so a pointer move never re-renders React.
   ------------------------------------------------------------------ */

export type CharacterExpression = 'sleepy' | 'waking' | 'curious' | 'relaxed' | 'happy' | 'excited';
export type CharacterPose = 'ledge' | 'wave' | 'head';

interface CharacterProps {
  expression?: CharacterExpression;
  pose?: CharacterPose;
  className?: string;
  /** When true, eyes stay fully closed and blinking is suspended. */
  sleeping?: boolean;
  /** When false, pupils do not follow --gaze-x/y (used while sleeping). */
  tracking?: boolean;
  /** Shows a small yawn mouth. */
  yawning?: boolean;
}

const CREAM = '#fcf8ed';
const INK = '#0c0d10';

/* Head geometry, shared by every pose. Drawn in a 640 × 540 box;
   the ledge sits at y = 470. */
const HEAD_PATH =
  'M50 328C50 170 156 100 320 100S590 170 590 328C590 418 476 470 320 470S50 418 50 328Z';

const BROWS: Record<CharacterExpression, [string, string]> = {
  sleepy: ['M140 236C176 224 244 224 294 236', 'M500 236C464 224 396 224 346 236'],
  waking: ['M136 200C172 160 240 154 296 184', 'M504 200C468 160 400 154 344 184'],
  curious: ['M134 190C170 150 240 146 296 178', 'M506 212C470 190 402 180 344 190'],
  relaxed: ['M136 216C172 194 240 192 294 208', 'M504 216C468 194 400 192 346 208'],
  happy: ['M136 206C172 176 240 174 294 196', 'M504 206C468 176 400 174 346 196'],
  excited: ['M132 186C168 144 238 138 296 172', 'M508 186C472 144 402 138 344 172'],
};

const LID: Partial<Record<CharacterExpression, number>> = {
  sleepy: -92,
  waking: -166,
  relaxed: -178,
};

/* A paw: three knuckles plus a thumb, gripping over an edge. */
const PAW_PATH =
  'M8 46C2 22 20 6 38 16c8-14 28-14 38 0 16-12 32 0 30 22-2 24-22 40-54 40C26 78 10 64 8 46Z';

function Paw({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) {
  return (
    <g className="jax-char__paw" transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d={PAW_PATH} fill={CREAM} stroke={INK} strokeWidth={12} strokeLinejoin="round" />
      <path d="M40 66C38 58 40 50 45 43" stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none" />
      <path d="M68 66C66 58 68 50 73 43" stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none" />
    </g>
  );
}

function Eye({ cx, ry, id, expression }: { cx: number; ry: number; id: string; expression: CharacterExpression }) {
  const cy = 300;
  const rx = 76;
  return (
    <g className="jax-char__eye">
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#fffdf7" />
      <g className="jax-char__pupils">
        <circle cx={cx + 26} cy={cy + 8} r={33} fill={INK} />
        <circle cx={cx + 13} cy={cy - 10} r={10} fill={CREAM} />
      </g>
      <clipPath id={id}>
        <ellipse cx={cx} cy={cy} rx={rx - 6} ry={ry - 6} />
      </clipPath>
      <g clipPath={`url(#${id})`}>
        <rect
          className="jax-char__lid"
          x={cx - rx - 6}
          y={cy - ry - 6}
          width={(rx + 6) * 2}
          height={(ry + 6) * 2}
          fill={CREAM}
          style={LID[expression] != null ? { transform: `translateY(${LID[expression]}px)` } : undefined}
        />
      </g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={INK} strokeWidth={14} />
    </g>
  );
}

function Head({ expression, idBase, yawning }: { expression: CharacterExpression; idBase: string; yawning?: boolean }) {
  const ry = expression === 'excited' ? 92 : 86;
  const [browL, browR] = BROWS[expression];
  return (
    <g className="jax-char__head">
      <g className="jax-char__tilt">
        {/* ears — drawn first so the head outline joins them cleanly */}
        <path
          d="M56 294C22 286 0 308 6 334c6 24 34 32 56 16"
          fill={CREAM}
          stroke={INK}
          strokeWidth={13}
          strokeLinejoin="round"
        />
        <path
          d="M60 314c-20 0-30 14-24 28 5 12 18 14 28 6"
          fill="none"
          stroke={INK}
          strokeWidth={9}
          strokeLinecap="round"
        />
        <path
          d="M584 294c34-8 56 14 50 40-6 24-34 32-56 16"
          fill={CREAM}
          stroke={INK}
          strokeWidth={13}
          strokeLinejoin="round"
        />
        <path
          d="M580 314c20 0 30 14 24 28-5 12-18 14-28 6"
          fill="none"
          stroke={INK}
          strokeWidth={9}
          strokeLinecap="round"
        />

        {/* three hair tufts, each on its own swing; the head is drawn
           over their bases so they grow out of the skull */}
        <g className="jax-char__tuft jax-char__tuft--1">
          <rect x={232} y={2} width={56} height={116} rx={28} fill={CREAM} stroke={INK} strokeWidth={13} transform="rotate(-13 260 108)" />
          <path d="M258 26c-8 28-6 54 2 72" stroke="#e61c1c" strokeWidth={9} strokeLinecap="round" fill="none" />
        </g>
        <g className="jax-char__tuft jax-char__tuft--2">
          <rect x={292} y={-16} width={56} height={128} rx={28} fill={CREAM} stroke={INK} strokeWidth={13} />
          <path d="M320 4c-2 30 0 58 6 76" stroke="#e61c1c" strokeWidth={9} strokeLinecap="round" fill="none" />
        </g>
        <g className="jax-char__tuft jax-char__tuft--3">
          <rect x={352} y={2} width={56} height={116} rx={28} fill={CREAM} stroke={INK} strokeWidth={13} transform="rotate(13 380 108)" />
          <path d="M382 26c8 28 6 54-2 72" stroke="#e61c1c" strokeWidth={9} strokeLinecap="round" fill="none" />
        </g>

        {/* head */}
        <path d={HEAD_PATH} fill={CREAM} stroke={INK} strokeWidth={15} strokeLinejoin="round" />

        {/* cheek curls */}
        <path
          d="M188 388c-16 4-22 22-10 30 10 7 22 0 18-11"
          fill="none"
          stroke={INK}
          strokeWidth={10}
          strokeLinecap="round"
        />
        <path
          d="M452 388c16 4 22 22 10 30-10 7-22 0-18-11"
          fill="none"
          stroke={INK}
          strokeWidth={10}
          strokeLinecap="round"
        />

        {/* freckles */}
        <g fill={INK}>
          <circle cx={214} cy={414} r={6.5} />
          <circle cx={236} cy={426} r={6.5} />
          <circle cx={258} cy={412} r={6.5} />
          <circle cx={426} cy={414} r={6.5} />
          <circle cx={404} cy={426} r={6.5} />
          <circle cx={382} cy={412} r={6.5} />
        </g>

        <Eye cx={230} ry={ry} id={`${idBase}-l`} expression={expression} />
        <Eye cx={410} ry={ry} id={`${idBase}-r`} expression={expression} />

        {/* brows */}
        <g stroke={INK} strokeWidth={15} strokeLinecap="round" fill="none">
          <path d={browL} />
          <path d={browR} />
        </g>

        {/* nose — a small hook between the eyes */}
        <path
          d="M338 340c5 21-5 37-20 36-12-1-16-13-8-22"
          fill="none"
          stroke={INK}
          strokeWidth={14}
          strokeLinecap="round"
        />

        {/* yawn */}
        {yawning && (
          <ellipse cx={320} cy={402} rx={26} ry={18} fill={INK} />
        )}
      </g>
    </g>
  );
}

function WaveBody() {
  return (
    <>
      {/* neck — short, tucked behind the head and shoulders */}
      <path d="M296 458h48v96h-48z" fill={CREAM} stroke={INK} strokeWidth={12} />
      {/* compact rounded upper body */}
      <path
        d="M150 820c0-150 70-236 170-236s170 86 170 236Z"
        fill={CREAM}
        stroke={INK}
        strokeWidth={14}
        strokeLinejoin="round"
      />
      {/* hanging arm */}
      <path d="M188 620c-24 46-30 92-26 138" stroke={INK} strokeWidth={70} strokeLinecap="round" fill="none" />
      <path d="M188 620c-24 46-30 92-26 138" stroke={CREAM} strokeWidth={50} strokeLinecap="round" fill="none" />
      <Paw x={118} y={732} r={-14} s={0.85} />
    </>
  );
}

function WaveArm() {
  return (
    <g className="jax-char__wave-arm">
      <path d="M452 620c40-40 62-86 66-138" stroke={INK} strokeWidth={70} strokeLinecap="round" fill="none" />
      <path d="M452 620c40-40 62-86 66-138" stroke={CREAM} strokeWidth={50} strokeLinecap="round" fill="none" />
      <OpenPalm x={472} y={418} r={18} s={0.9} />
    </g>
  );
}

/* Open palm for a friendly wave. */
function OpenPalm({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path
        d="M40 70C22 70 8 58 8 40c0-16 12-26 26-22 4-14 20-18 30-8 8-12 26-10 30 4 12-6 24 4 22 20-2 20-20 36-52 36-8 0-16-2-24-0Z"
        fill={CREAM}
        stroke={INK}
        strokeWidth={11}
        strokeLinejoin="round"
      />
      {/* fingers */}
      <path d="M18 30c-2-10 2-18 8-20" stroke={INK} strokeWidth={7} strokeLinecap="round" fill="none" />
      <path d="M34 22c-2-12 2-20 8-22" stroke={INK} strokeWidth={7} strokeLinecap="round" fill="none" />
      <path d="M52 20c0-12 4-20 10-22" stroke={INK} strokeWidth={7} strokeLinecap="round" fill="none" />
      <path d="M70 26c2-10 6-16 12-18" stroke={INK} strokeWidth={7} strokeLinecap="round" fill="none" />
    </g>
  );
}

export function CharacterIllustration({
  expression = 'relaxed',
  pose = 'head',
  className = '',
  sleeping = false,
  tracking = true,
  yawning = false,
}: CharacterProps) {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const idRef = useRef('');
  if (!idRef.current) idRef.current = `jx${Math.random().toString(36).slice(2, 8)}`;

  /* Blink at irregular intervals. The class toggles a CSS transition on
     the eyelid rects — no React state, no re-render. */
  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (motion.matches || sleeping) return;
    let close = 0;
    let open = 0;
    let alive = true;
    let paused = document.hidden;
    const loop = () => {
      if (!alive || paused) return;
      close = window.setTimeout(() => {
        if (paused || !alive) return;
        const el = svgRef.current;
        if (el) {
          el.classList.add('is-blinking');
          open = window.setTimeout(() => {
            el.classList.remove('is-blinking');
            loop();
          }, 150);
        }
      }, 2400 + Math.random() * 5200);
    };
    const onVis = () => {
      paused = document.hidden;
      if (!paused && alive) loop();
    };
    document.addEventListener('visibilitychange', onVis);
    loop();
    return () => {
      alive = false;
      document.removeEventListener('visibilitychange', onVis);
      window.clearTimeout(close);
      window.clearTimeout(open);
    };
  }, [sleeping]);

  /* Force lids closed while sleeping. */
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    if (sleeping) el.classList.add('is-sleeping');
    else el.classList.remove('is-sleeping');
  }, [sleeping]);

  const idBase = idRef.current;
  const head = <Head expression={expression} idBase={idBase} yawning={yawning} />;

  if (pose === 'wave') {
    return (
      <div className={`jax-char jax-char--wave jax-char--exp-${expression} ${className}`}>
        <svg
          ref={svgRef}
          viewBox="0 0 640 800"
          className="jax-char__layer"
          role="img"
          aria-label="JAX, the cartoon character from this portfolio, waving hello"
        >
          <WaveBody />
          {head}
          <WaveArm />
        </svg>
      </div>
    );
  }

  if (pose === 'ledge') {
    return (
      <div className={`jax-char jax-char--ledge jax-char--exp-${expression} ${className}`} aria-hidden="true">
        <svg viewBox="0 0 640 540" className="jax-char__layer jax-char__layer--head" aria-hidden="true">
          {head}
        </svg>
        <svg viewBox="0 0 640 540" className="jax-char__layer jax-char__layer--hands" aria-hidden="true">
          <Paw x={104} y={392} r={-7} s={1.1} />
          <Paw x={14} y={400} r={-15} s={1.06} />
          <Paw x={418} y={392} r={7} s={1.1} />
          <Paw x={506} y={400} r={15} s={1.06} />
        </svg>
      </div>
    );
  }

  return (
    <div className={`jax-char jax-char--head jax-char--exp-${expression} ${className}`}>
      <svg
        ref={svgRef}
        viewBox="0 0 640 540"
        className="jax-char__layer"
        role="img"
        aria-label="JAX, the cartoon character from this portfolio"
      >
        {head}
      </svg>
    </div>
  );
}
