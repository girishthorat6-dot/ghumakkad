import { useEffect, useLayoutEffect } from 'react';

/**
 * Resets window scroll position immediately on route changes so every newly
 * opened page or nested route starts cleanly at the top.
 */
export function ScrollToTop({ pathname }) {
  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [pathname]);

  return null;
}
