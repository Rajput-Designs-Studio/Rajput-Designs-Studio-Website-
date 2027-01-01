import React, { useEffect, useRef, useState } from 'react';
import { reducedMotion } from '@/lib/reducedMotion.js';

const WAITING_COLOR = '#5B6472'; // dark enough to read on the light blue background

// The words take on the full text colour one after another while the visitor scrolls.
function AnimatedText({ text, className = '', style = {} }) {
  const ref = useRef(null);
  const words = text.split(' ');
  const total = words.length;
  const [reached, setReached] = useState(total);

  useEffect(() => {
    if (reducedMotion()) return undefined;

    const update = () => {
      if (!ref.current) return; // the visitor is just leaving the page
      const { top, height } = ref.current.getBoundingClientRect();
      const progress = (window.innerHeight * 0.9 - top) / (window.innerHeight * 0.8 + height);
      setReached(Math.round(Math.min(Math.max(progress / 0.3, 0), 1) * total));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [total]);

  return (
    <p ref={ref} className={className} style={style}>
      {words.map((word, index) => (
        <span key={index} style={{ color: index < reached ? undefined : WAITING_COLOR, transition: 'color 0.3s' }}>
          {word}{' '}
        </span>
      ))}
    </p>
  );
}

export default AnimatedText;
