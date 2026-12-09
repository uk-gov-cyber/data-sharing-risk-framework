import {useEffect, useState} from 'react';

/**
 * Returns whether a media query matches, or `undefined` during server-side
 * rendering and before hydration.
 */
export default function useMediaQuery(query) {
  const [matches, setMatches] = useState(undefined);

  useEffect(() => {
    const mql = window.matchMedia(query);
    const update = () => setMatches(mql.matches);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, [query]);

  return matches;
}

// Matches the GOV.UK Frontend `tablet` breakpoint (641px)
export const TABLET_AND_UP = '(min-width: 40.0625em)';
