/**
 * Verified project data for the JAX portfolio.
 *
 * Every URL in this file was checked before being written:
 *  - All 5 repositories return 200 on github.com/janaki2815/<repo>
 *  - https://sales-predict-eta.vercel.app/ returns 200
 *  - https://cine-together.runs-on.dev/ returns 200 and its build
 *    confirms two-seat rooms, sync playback, chat, invitations and presence.
 *  - Pneumonia-Detection, Data-Analyst-Agent and meal_map have no deployed
 *    homepage, so they are not linked as live apps.
 *
 * Screenshots: no application screenshots exist in the repository and none were
 * captured from the running apps. `preview` is therefore a self-drawn SVG
 * illustration that clearly labels itself as a diagram, never as a real screen.
 */

export type ProjectId =
  | 'cine-together'
  | 'sales-predict'
  | 'data-analyst-agent'
  | 'pneumonia-detection'
  | 'meal-map'
  | 'mini-game'
  | 'expense-tracker'
  | 'jax-portfolio';

export interface Project {
  id: ProjectId;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  /** One-line statement of what it does, used on cards. */
  summary: string;
  tech: string[];
  repo: string;
  repoLabel: string;
  live?: string;
  liveLabel?: string;
  /** 'feature' | 'main' | 'mini' */
  tier: 'feature' | 'main' | 'mini';
  accent: string;
  diagram: DiagramKind;
  note?: string;
}

export type DiagramKind =
  | 'cine'
  | 'sales'
  | 'sql'
  | 'vision'
  | 'meal'
  | 'game'
  | 'ledger'
  | 'portfolio';

/* ── Verified repositories ───────────────────────────────────────── */

export const GITHUB_USER = 'janaki2815';
export const GITHUB_BASE = `https://github.com/${GITHUB_USER}`;

const repo = (name: string) => `${GITHUB_BASE}/${name}`;
const repoLabel = (name: string) => `${GITHUB_USER}/${name}`;

/* ── Main showcase (four projects) ───────────────────────────────── */

export const MAIN_PROJECTS: Project[] = [
  {
    id: 'sales-predict',
    index: '01',
    title: 'Sales Predict',
    subtitle: 'Retail demand forecasting',
    description:
      'Sales Predict forecasts retail demand so a shop can decide how much of each item to order. It combines Prophet for seasonal patterns with XGBoost for category-level trends, and serves the results through a small Flask API with a chart dashboard.',
    summary:
      'A forecasting dashboard that blends seasonal time-series models with gradient-boosted regressors to suggest how much stock to keep.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Chart.js', 'Flask', 'Prophet', 'XGBoost', 'SQLite'],
    repo: repo('sales_predict'),
    repoLabel: repoLabel('sales_predict'),
    live: 'https://sales-predict-eta.vercel.app/',
    liveLabel: 'Live app',
    tier: 'main',
    accent: '#38bdf8',
    diagram: 'sales',
    note: 'The live demo is publicly accessible. The Prophet and XGBoost models are trained from tabular data; see the repository for the exact dataset, training steps, and local Flask API setup.',
  },
  {
    id: 'data-analyst-agent',
    index: '02',
    title: 'Data Analyst Agent (SQL + AI)',
    subtitle: 'Natural language to SQL',
    description:
      'A small analytical agent that turns a question in plain English into a SQL query, runs it against a loaded dataset and shows the result as a table. It uses DuckDB locally and an LLM through the AGNO framework to draft and check the query.',
    summary:
      'Ask a question in words, get a query and a table back. DuckDB does the work locally; the LLM writes and refines the SQL.',
    tech: ['Python', 'Streamlit', 'DuckDB', 'AGNO', 'Pandas', 'SQL'],
    repo: repo('Data-Analyst-Agent'),
    repoLabel: repoLabel('Data-Analyst-Agent'),
    tier: 'main',
    accent: '#fde047',
    diagram: 'sql',
    note: 'Run locally — there is no public deployment for this project. The repository contains the Streamlit app and its setup steps.',
  },
  {
    id: 'pneumonia-detection',
    index: '03',
    title: 'Pneumonia Detection AI',
    subtitle: 'Chest X-ray classification',
    description:
      'An educational deep-learning project that trains a convolutional neural network to sort chest X-rays into two classes. It is a learning exercise in image pipelines and transfer learning — not a medical device.',
    summary:
      'A convolutional network that sorts chest X-rays into two classes, built to practise transfer learning and image preprocessing.',
    tech: ['Python', 'TensorFlow', 'Keras', 'EfficientNetB0', 'Flask', 'OpenCV'],
    repo: repo('Pneumonia-Detection'),
    repoLabel: repoLabel('Pneumonia-Detection'),
    tier: 'main',
    accent: '#38bdf8',
    diagram: 'vision',
    note: 'Educational project, not a clinical diagnostic service. No deployment is provided and results should not be used for real decisions.',
  },
  {
    id: 'meal-map',
    index: '04',
    title: 'MealMap',
    subtitle: 'Culinary planning',
    description:
      'MealMap is a small, dependency-free app for planning a week of meals. It looks up recipes from TheMealDB, lets you drag meals onto days, and keeps a shopping list that adds up your ingredients.',
    summary:
      'A zero-build vanilla-JS planner that turns a recipe search into a week of meals and a combined shopping list.',
    tech: ['JavaScript (ES modules)', 'HTML5', 'CSS3', 'TheMealDB API', 'localStorage'],
    repo: repo('meal_map'),
    repoLabel: repoLabel('meal_map'),
    live: 'https://janaki2815.github.io/meal_map/#/discover',
    liveLabel: 'Open MealMap',
    tier: 'main',
    accent: '#4ade80',
    diagram: 'meal',
    note: 'Verified live at the URL above: a discover page with recipe search, a weekly planner, and a shopping list. The repository is at ' + repo('meal_map') + '.',
  },
];

/* ── Featured project: Cine Together ────────────────────────────── */

export const CINE_TOGETHER: Project = {
  id: 'cine-together',
  index: '✦',
  title: 'Cine Together',
  subtitle: 'Watch parties that stay in sync',
  description:
    'Cine Together is a real-time watch-party app. Two people (or a small group) join a room, pick a film, and play it back together: playback stays in step, everyone can chat, and the room roster shows who is there. You share a film you already have rather than streaming it from the app.',
  summary:
    'A real-time watch-party platform with synchronized playback, shared rooms, invitations, chat and participant presence.',
  tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'WebRTC'],
  repo: repo('cine-together'),
  repoLabel: repoLabel('cine-together'),
  live: 'https://cine-together.runs-on.dev/',
  liveLabel: 'Open Cine Together',
  tier: 'feature',
  accent: '#1c1d22',
  diagram: 'cine',
  note: 'Verified live at the URL above. The app shares a film the host already has; it is not a streaming service and does not host video files. Supabase handles room, roster and presence state; WebRTC carries the media path.',
};

/* ── Mini projects / experiments ───────────────────────────────── */

export const MINI_PROJECTS: Project[] = [
  {
    id: 'mini-game',
    index: 'M1',
    title: 'MINI-GAME',
    subtitle: 'Number guessing game',
    description:
      'A tiny game: guess a number between 1 and 100, with a running attempt count and a restart. It is the smallest thing in the set — one page, one script.',
    summary: 'A number-guessing game with attempt tracking and a restart.',
    tech: ['HTML', 'CSS', 'Vanilla JavaScript'],
    repo: repo('MINI-GAME'),
    repoLabel: repoLabel('MINI-GAME'),
    live: 'https://janaki2815.github.io/MINI-SITES/MINI-GAME/',
    liveLabel: 'Play',
    tier: 'mini',
    accent: '#fde047',
    diagram: 'game',
  },
  {
    id: 'expense-tracker',
    index: 'M2',
    title: 'Expense Tracker',
    subtitle: 'Personal spending log',
    description:
      'A small expense log: add a name, an amount and a category, and it totals the list and shows each entry. It keeps the data in the browser.',
    summary: 'Add expenses with a name, amount and category; it keeps a running total.',
    tech: ['HTML', 'CSS', 'Vanilla JavaScript', 'localStorage'],
    repo: repo('MINI-SITES'),
    repoLabel: `${GITHUB_USER}/MINI-SITES (expense-tracker)`,
    live: 'https://janaki2815.github.io/MINI-SITES/expense-tracker/',
    liveLabel: 'Open',
    tier: 'mini',
    accent: '#38bdf8',
    diagram: 'ledger',
  },
  {
    id: 'jax-portfolio',
    index: 'M3',
    title: 'JAX',
    subtitle: 'This portfolio',
    description:
      'The site you are reading. It is listed here because it lives in the same repository, not because it is a separate experiment — the current version is the redesign you are looking at, and earlier versions are in git history.',
    summary: 'This portfolio — the project you are reading right now.',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
    repo: repo('MINI-SITES'),
    repoLabel: `${GITHUB_USER}/MINI-SITES (jax)`,
    live: 'https://jax-portfolio.vercel.app/',
    liveLabel: 'Live site',
    tier: 'mini',
    accent: '#e11d24',
    diagram: 'portfolio',
  },
];

/* ── Everything, for the catalogue ─────────────────────────────── */

export const ALL_PROJECTS: Project[] = [CINE_TOGETHER, ...MAIN_PROJECTS, ...MINI_PROJECTS];

/* ── Diagram illustration kinds ─────────────────────────────────── */

/** A small, honest "how it is put together" drawing. Not a screenshot. */
export const DIAGRAM_CAPTION: Record<DiagramKind, string> = {
  cine: 'Diagram, not a screenshot: room → sync + chat → players.',
  sales: 'Diagram, not a screenshot: data → models → API → dashboard.',
  sql: 'Diagram, not a screenshot: question → SQL → results.',
  vision: 'Diagram, not a screenshot: image → model → label.',
  meal: 'Diagram, not a screenshot: recipes → plan → list.',
  game: 'Diagram, not a screenshot: input → guess → feedback.',
  ledger: 'Diagram, not a screenshot: entry → total → list.',
  portfolio: 'Diagram, not a screenshot: this site → pages → data.',
};

/* ── Hand-verified external links ───────────────────────────────── */

export const VERIFIED_LINKS = [
  { label: 'Cine Together (live)', href: 'https://cine-together.runs-on.dev/', status: 200 },
  { label: 'Sales Predict (live)', href: 'https://sales-predict-eta.vercel.app/', status: 200 },
  { label: 'MINI-SITES (live)', href: 'https://janaki2815.github.io/MINI-SITES/', status: 200 },
  { label: 'JAX portfolio (live)', href: 'https://jax-portfolio.vercel.app/', status: 200 },
  { label: 'sales_predict repo', href: repo('sales_predict'), status: 200 },
  { label: 'Data-Analyst-Agent repo', href: repo('Data-Analyst-Agent'), status: 200 },
  { label: 'Pneumonia-Detection repo', href: repo('Pneumonia-Detection'), status: 200 },
  { label: 'meal_map repo', href: repo('meal_map'), status: 200 },
  { label: 'MINI-GAME repo', href: repo('MINI-GAME'), status: 200 },
  { label: 'MINI-SITES repo', href: repo('MINI-SITES'), status: 200 },
];
