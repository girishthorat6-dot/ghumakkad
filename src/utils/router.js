import { useCallback, useEffect, useState } from 'react';

/**
 * Lightweight hash-based router for Ghumakkad.
 * Supports routes like:
 *   /
 *   /destinations
 *   /destinations/:id
 *   /experiences
 *   /experiences/:id
 *   /hidden-gems
 *   /stories
 *   /stories/:id
 *   /about
 *   /explore
 */
export function parseHashRoute() {
  const raw = window.location.hash.replace(/^#/, '') || '/';
  const [pathPart, queryPart] = raw.split('?');
  const normalized = pathPart.startsWith('/') ? pathPart : `/${pathPart}`;
  const segments = normalized.split('/').filter(Boolean);
  const params = new URLSearchParams(queryPart || '');

  return {
    path: normalized,
    segments,
    query: Object.fromEntries(params.entries()),
  };
}

export function useHashRouter() {
  const [route, setRoute] = useState(parseHashRoute);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((to) => {
    const target = to.startsWith('/') ? to : `/${to}`;
    const nextHash = `#${target}`;
    if (window.location.hash === nextHash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = nextHash;
  }, []);

  return { route, navigate };
}
