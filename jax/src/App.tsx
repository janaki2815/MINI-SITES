import React, { useEffect, useState } from 'react';
import { parseRoute, navigate, ROUTE, type Route } from './lib/router';
import { HomePage } from './pages/Home';
import { WorkPage } from './pages/Work';
import { AboutPage } from './pages/About';
import { ALL_PROJECTS } from './data/projects';

/* ------------------------------------------------------------------
   App: route-aware shell. No audio anywhere — every interaction is
   silent by design.
   ------------------------------------------------------------------ */

function App() {
  const [route, setRoute] = useState<Route>(() =>
    typeof window === 'undefined' ? { name: 'home', href: ROUTE.HOME } : parseRoute(window.location.hash)
  );

  // Keep route state in sync with hash changes.
  useEffect(() => {
    const onHash = () => {
      setRoute(parseRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHash);
    if (!window.location.hash) {
      window.history.replaceState(null, '', ROUTE.HOME);
    }
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Keyboard: "w" for work, "a" for about, "h" for home (unless typing).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const key = e.key.toLowerCase();
      if (key === 'w') navigate(ROUTE.WORK);
      else if (key === 'a') navigate(ROUTE.ABOUT);
      else if (key === 'h') navigate(ROUTE.HOME);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  let page: React.ReactNode;
  switch (route.name) {
    case 'work':
      page = <WorkPage />;
      break;
    case 'project': {
      const project = ALL_PROJECTS.find((p) => p.id === route.id);
      page = project ? <WorkPage initialProject={project} /> : <WorkPage />;
      break;
    }
    case 'about':
      page = <AboutPage />;
      break;
    default:
      page = <HomePage />;
  }

  return <div className="app">{page}</div>;
}

export default App;
