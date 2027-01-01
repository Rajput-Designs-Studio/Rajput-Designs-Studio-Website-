import { useEffect, useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

const useBrowserLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// Opens every next page at its top, or at the part that the link names (/pricing#logo-design).
// The first page is left alone: the visitor may already be scrolling it.
const ScrollToTop = () => {
  const { pathname, hash } = useLocation();
  const shownPath = useRef(pathname);

  useBrowserLayoutEffect(() => {
    if (shownPath.current === pathname) return;
    shownPath.current = pathname;
    const part = hash && document.getElementById(hash.slice(1));
    if (part) part.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [pathname, hash]);

  return null;
};

export default ScrollToTop;
