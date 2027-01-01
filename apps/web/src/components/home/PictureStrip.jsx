import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

const pictures = Array.from({ length: 21 }, (_, i) => `/images/showcase/showcase-${i + 1}.webp`);
const rows = [pictures.slice(0, 11), pictures.slice(11)];

// Two rows of stock photos that slide in opposite directions while the visitor scrolls. They are only decoration,
// so screen readers skip them. Many visitors tap them anyway; that opens the projects page.
const PictureStrip = () => {
  const section = useRef(null);
  const first = useRef(null);
  const second = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    let frame = 0;
    const slide = () => {
      frame = 0;
      if (!section.current) return; // the visitor is just leaving the page
      const moved = (window.innerHeight - section.current.getBoundingClientRect().top) * 0.3;
      first.current.style.transform = `translateX(${moved - 700}px)`;
      second.current.style.transform = `translateX(${-moved - 60}px)`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(slide);
    };

    slide();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section ref={section} aria-hidden="true" onClick={() => navigate('/portfolio-gallery')} className="cursor-pointer pt-10 pb-16 bg-white border-t border-[#B5D4F4] overflow-x-clip">
      <div className="flex flex-col gap-3">
        {[first, second].map((ref, row) => (
          <div key={row} ref={ref} className="flex gap-3" style={{ willChange: 'transform', transform: `translateX(${row === 0 ? -700 : -60}px)` }}>
            {[...rows[row], ...rows[row]].map((src, index) => (
              <img
                key={index}
                src={src}
                alt=""
                width="380"
                height="240"
                loading="lazy"
                decoding="async"
                className="flex-shrink-0 max-w-none rounded-2xl object-cover glow-cyan-subtle opacity-80 hover:opacity-100 transition-opacity"
              />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
};

export default PictureStrip;
