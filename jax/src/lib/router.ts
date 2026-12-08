import { useEffect, useState } from 'react';

/**
 * Tiny hash-based router for the JAX portfolio.
 * Three real pages plus a project detail page. No router dependency.
 */

export type Route =
  | { name: 'home'; href: string }
  | { name: 'work'; href: string }
  | { name: 'project'; id: string; href: string }
  | { name: 'about'; href: string };

const HOME = '#/';
const WORK = '#/work';
const ABOUT = '#/about';

export function parseRoute(hash: string): Route {
  const path = hash.replace(/^#/, '') || '/';
  if (path.startsWith('/project/')) {
    const id = decodeURIComponent(path.slice('/project/'.length));
    return { name: 'project', id, href: hash };
  }
  if (path === '/work') return { name: 'work', href: ROUTE.WORK };
  if (path === '/about') return { name: 'about', href: ROUTE.ABOUT };
  return { name: 'home', href: ROUTE.HOME };
}

export function navigate(to: string) {
  if (typeof window === 'undefined') return;
  if (window.location.hash === to) {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  window.location.hash = to;
  window.scrollTo({ top: 0, behavior: 'auto' });
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() =>
    typeof window === 'undefined' ? { name: 'home', href: ROUTE.HOME } : parseRoute(window.location.hash)
  );

  useEffect(() => {
    const onHash = () => {
      setRoute(parseRoute(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  return route;
}

export const ROUTE = { HOME, WORK, ABOUT } as const;
