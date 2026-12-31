import React, { useEffect, useRef, useState } from 'react';
import { reducedMotion } from '@/lib/reducedMotion.js';

// Fades its content in when the visitor scrolls to it. Whatever is on the screen when the page opens
// is never hidden, so the first screen shows at once and everything stays visible without JavaScript.
function FadeIn({ children, delay = 0, duration = 0.4, x = 0, y = 20, className = '' }) {
  const ref = useRef(null);
  const [waiting, setWaiting] = useState(false);

  useEffect(() => {
    if (reducedMotion()) return undefined;

    const observer = new IntersectionObserver(([entry]) => {
      const below = !entry.isIntersecting && entry.boundingClientRect.top > 0;
      setWaiting(below);
      if (!below) observer.disconnect();
    });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const style = waiting
    ? { opacity: 0, transform: `translate(${x}px, ${y}px)` }
    : { transition: `opacity ${duration}s ease-out ${delay}s, transform ${duration}s ease-out ${delay}s` };

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  );
}

export default FadeIn;
