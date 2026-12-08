import React from 'react';
import { DIAGRAM_CAPTION } from '../data/projects';

/**
 * Small labelled diagrams used in place of screenshots.
 * They are explicitly labelled as diagrams everywhere they appear, so
 * nothing here could be mistaken for a real application screenshot.
 */

const INK = '#0c0d10';
const CREAM = '#fdfbf7';
const RED = '#e11d24';

const base = {
  width: '100%',
  viewBox: '0 0 320 190',
  role: 'img' as const,
};

function Node({
  x,
  y,
  w,
  h,
  label,
  sub,
  fill = CREAM,
  stroke = INK,
  fontSize = 11,
}: {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  sub?: string;
  fill?: string;
  stroke?: string;
  fontSize?: number;
}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={8} fill={fill} stroke={stroke} strokeWidth="2.5" />
      <text x={x + w / 2} y={sub ? y + h / 2 - 4 : y + h / 2 + 1} textAnchor="middle" fontSize={fontSize} fontWeight={700} fill={INK}>
        {label}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 12} textAnchor="middle" fontSize="8.5" fill="#3a3b41">
          {sub}
        </text>
      )}
    </g>
  );
}

function Arrow({ x1, y1, x2, y2 }: { x1: number; y1: number; x2: number; y2: number }) {
  return (
    <path
      d={`M${x1},${y1} L${x2},${y2}`}
      stroke={INK}
      strokeWidth="2.2"
      strokeLinecap="round"
      markerEnd="url(#arrowhead)"
    />
  );
}

function Defs() {
  return (
    <defs>
      <marker id="arrowhead" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
        <path d="M0,0 L7,3.5 L0,7 Z" fill={INK} />
      </marker>
    </defs>
  );
}

export function DiagramIllustration({ kind }: { kind: string }) {
  return (
    <svg {...base}>
      <Defs />
      {kind === 'cine' && <CineDiagram />}
      {kind === 'sales' && <SalesDiagram />}
      {kind === 'sql' && <SqlDiagram />}
      {kind === 'vision' && <VisionDiagram />}
      {kind === 'meal' && <MealDiagram />}
      {kind === 'game' && <GameDiagram />}
      {kind === 'ledger' && <LedgerDiagram />}
      {kind === 'portfolio' && <PortfolioDiagram />}
    </svg>
  );
}

function CineDiagram() {
  return (
    <g>
      <Node x={14} y={30} w={80} h={46} label="Room" sub="Supabase" />
      <Node x={118} y={30} w={90} h={46} label="Sync + chat" sub="WebRTC" fill="#fff3b0" />
      <Node x={232} y={30} w={74} h={46} label="Players" sub="presence" />
      <Arrow x1={94} y1={53} x2={116} y2={53} />
      <Arrow x1={208} y1={53} x2={230} y2={53} />
      <Node x={118} y={120} w={90} h={46} label="Film" sub="host's copy" />
      <Arrow x1={163} y1={76} x2={163} y2={118} />
      <text x={170} y={100} fontSize="8.5" fill="#3a3b41">
        synced playback
      </text>
    </g>
  );
}

function SalesDiagram() {
  return (
    <g>
      <Node x={10} y={30} w={80} h={46} label="Data" sub="sales table" />
      <Node x={114} y={30} w={104} h={46} label="Prophet + XGBoost" sub="models" fill="#fff3b0" />
      <Node x={242} y={30} w={68} h={46} label="Flask" sub="API" />
      <Arrow x1={90} y1={53} x2={112} y2={53} />
      <Arrow x1={218} y1={53} x2={240} y2={53} />
      <Node x={114} y={120} w={104} h={46} label="Dashboard" sub="React / Chart.js" />
      <Arrow x1={166} y1={76} x2={166} y2={118} />
    </g>
  );
}

function SqlDiagram() {
  return (
    <g>
      <Node x={12} y={30} w={80} h={46} label="Your question" sub="plain English" />
      <Node x={116} y={30} w={96} h={46} label="AGNO + LLM" sub="writes SQL" fill="#fff3b0" />
      <Node x={240} y={30} w={68} h={46} label="DuckDB" sub="local" />
      <Arrow x1={92} y1={53} x2={114} y2={53} />
      <Arrow x1={212} y1={53} x2={238} y2={53} />
      <Node x={116} y={120} w={96} h={46} label="Results" sub="table" />
      <Arrow x1={164} y1={76} x2={164} y2={118} />
    </g>
  );
}

function VisionDiagram() {
  return (
    <g>
      <Node x={12} y={30} w={80} h={46} label="X-ray" sub="image" />
      <Node x={116} y={30} w={96} h={46} label="EfficientNetB0" sub="trained model" fill="#fff3b0" />
      <Node x={240} y={30} w={68} h={46} label="Label" sub="2 classes" />
      <Arrow x1={92} y1={53} x2={114} y2={53} />
      <Arrow x1={212} y1={53} x2={238} y2={53} />
      <text x={110} y={100} fontSize="9" fill="#3a3b41">
        educational only
      </text>
    </g>
  );
}

function MealDiagram() {
  return (
    <g>
      <Node x={10} y={30} w={80} h={46} label="Recipes" sub="TheMealDB" />
      <Node x={114} y={30} w={104} h={46} label="Weekly plan" sub="drag days" fill="#fff3b0" />
      <Node x={242} y={30} w={68} h={46} label="List" sub="shopping" />
      <Arrow x1={90} y1={53} x2={112} y2={53} />
      <Arrow x1={218} y1={53} x2={240} y2={53} />
      <text x={120} y={104} fontSize="8.5" fill="#3a3b41">
        live: discover page
      </text>
    </g>
  );
}

function GameDiagram() {
  return (
    <g>
      <Node x={14} y={60} w={84} h={46} label="Guess" sub="1–100" />
      <Node x={142} y={60} w={120} h={46} label="Check + count" sub="new attempt" fill="#fff3b0" />
      <Arrow x1={98} y1={83} x2={140} y2={83} />
    </g>
  );
}

function LedgerDiagram() {
  return (
    <g>
      <Node x={14} y={40} w={84} h={46} label="Add entry" sub="name, amount" />
      <Node x={142} y={40} w={96} h={46} label="Running total" sub="category" fill="#fff3b0" />
      <Node x={142} y={112} w={96} h={46} label="List" sub="stored locally" />
      <Arrow x1={98} y1={63} x2={140} y2={63} />
      <Arrow x1={190} y1={86} x2={190} y2={110} />
    </g>
  );
}

function PortfolioDiagram() {
  return (
    <g>
      <Node x={14} y={44} w={96} h={46} label="Pages" sub="home · work · about" fill="#fff3b0" />
      <Node x={142} y={44} w={110} h={46} label="Projects" sub="real links only" />
      <Node x={142} y={112} w={110} h={46} label="Character" sub="SVG + rope" />
      <Arrow x1={110} y1={67} x2={140} y2={67} />
      <Arrow x1={197} y1={90} x2={197} y2={110} />
    </g>
  );
}
